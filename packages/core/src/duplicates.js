import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { open } from 'node:fs/promises'

const PARTIAL_HASH_BYTES = 64 * 1024
const DEFAULT_MAX_FILES = 600
const DEFAULT_MAX_BYTES = 256 * 1024 * 1024

async function partialHash(path) {
  const handle = await open(path, 'r')
  try {
    const buffer = Buffer.allocUnsafe(PARTIAL_HASH_BYTES)
    const { bytesRead } = await handle.read(buffer, 0, PARTIAL_HASH_BYTES, 0)
    return createHash('sha256').update(buffer.subarray(0, bytesRead)).digest('hex')
  } finally {
    await handle.close().catch(() => {})
  }
}

async function fullHash(path) {
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256')
    const stream = createReadStream(path)
    stream.on('data', (chunk) => hash.update(chunk))
    stream.once('error', reject)
    stream.once('end', () => resolve(hash.digest('hex')))
  })
}

/**
 * Find exact-content duplicate files using a bounded two-phase strategy:
 * 1) group by byte size, 2) partial 64 KiB SHA-256, 3) full SHA-256.
 *
 * @param {Array<{ path: string, name: string, bytes: number, mtime: number, kind?: string, origin?: string, rootLabel?: string, deleteToken?: string }>} items
 * @param {{ maxFiles?: number, maxBytes?: number }} [options]
 */
function looksLikeCopyName(name) {
  return /(?:[-_\s]copy\b|\(\d+\)|\b副本\b)/i.test(String(name || ''))
}

export async function findDuplicateGroups(items, { maxFiles = DEFAULT_MAX_FILES, maxBytes = DEFAULT_MAX_BYTES, pinnedPaths = [] } = {}) {
  const pinnedSet = new Set(Array.isArray(pinnedPaths) ? pinnedPaths : [])
  const bySize = new Map()
  for (const item of Array.isArray(items) ? items : []) {
    if (!item || typeof item.path !== 'string' || !Number.isFinite(item.bytes) || item.bytes <= 0) continue
    if (item.bytes > maxBytes) continue
    const list = bySize.get(item.bytes) || []
    list.push(item)
    bySize.set(item.bytes, list)
  }

  let hashedFiles = 0
  let skipped = false
  const byPartial = new Map()
  for (const [size, group] of bySize) {
    if (group.length < 2) continue
    for (const item of group) {
      if (hashedFiles >= maxFiles) {
        skipped = true
        break
      }
      hashedFiles += 1
      try {
        const digest = await partialHash(item.path)
        const key = `${size}:${digest}`
        const bucket = byPartial.get(key) || []
        bucket.push({ item, partialDigest: digest })
        byPartial.set(key, bucket)
      } catch {
        // Ignore transiently unreadable files.
      }
    }
    if (skipped) break
  }

  const byFull = new Map()
  for (const group of byPartial.values()) {
    if (group.length < 2) continue
    for (const { item, partialDigest } of group) {
      try {
        const digest = item.bytes <= PARTIAL_HASH_BYTES ? partialDigest : await fullHash(item.path)
        const bucket = byFull.get(digest) || []
        bucket.push(item)
        byFull.set(digest, bucket)
      } catch {
        // Ignore unreadable files.
      }
    }
  }

  const groups = []
  let wastedBytes = 0
  for (const [hash, files] of byFull) {
    if (files.length < 2) continue
    // Prefer pinned files, then delivered files, then original (non-"-copy") names, then newest mtime.
    const sorted = [...files].sort((a, b) => {
      const pinDiff = (pinnedSet.has(b.path) ? 1 : 0) - (pinnedSet.has(a.path) ? 1 : 0)
      if (pinDiff !== 0) return pinDiff
      if ((a.origin === 'present') !== (b.origin === 'present')) return a.origin === 'present' ? -1 : 1
      const copyDiff = (looksLikeCopyName(a.name) ? 1 : 0) - (looksLikeCopyName(b.name) ? 1 : 0)
      if (copyDiff !== 0) return copyDiff
      return (b.mtime || 0) - (a.mtime || 0)
    })
    const size = sorted[0].bytes
    const waste = size * (sorted.length - 1)
    wastedBytes += waste
    groups.push({
      id: hash.slice(0, 16),
      bytes: size,
      wastedBytes: waste,
      files: sorted.map((f) => ({
        path: f.path,
        name: f.name,
        bytes: f.bytes,
        mtime: f.mtime,
        kind: f.kind || 'other',
        origin: f.origin || 'file',
        ...(f.rootLabel ? { rootLabel: f.rootLabel } : {}),
        ...(f.deleteToken ? { deleteToken: f.deleteToken } : {}),
      })),
    })
  }
  groups.sort((a, b) => b.wastedBytes - a.wastedBytes)
  return { groups, wastedBytes, scannedCandidates: hashedFiles, truncated: skipped }
}
