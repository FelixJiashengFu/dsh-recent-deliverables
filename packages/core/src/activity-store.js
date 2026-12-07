import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'
import {
  basenameOf,
  collapseAntigravityBrainRoot,
  isAntigravityInternalTempPath,
  isJunkFileName,
  isPathInside,
  withoutTrailingSeparators,
} from './logic.js'

const MAX_ROOTS = 64
const MAX_DECLARED = 500

function normalizePath(value) {
  if (typeof value !== 'string' || value.trim().length === 0) return ''
  const trimmed = withoutTrailingSeparators(value.trim())
  if (!isAbsolute(trimmed)) return ''
  return withoutTrailingSeparators(resolve(trimmed))
}

function emptyActivity() {
  return { version: 1, roots: [], declared: [] }
}

function sanitizeActivity(raw) {
  if (!raw || typeof raw !== 'object') return emptyActivity()
  const rootMap = new Map()
  const keyOf = (p) => (process.platform === 'win32' ? p.toLowerCase() : p)
  for (const entry of Array.isArray(raw.roots) ? raw.roots : []) {
    const rawPath = normalizePath(entry?.path)
    if (!rawPath) continue
    const collapsed = collapseAntigravityBrainRoot(rawPath)
    const path = collapsed ? normalizePath(collapsed.path) : rawPath
    if (!path) continue
    const key = keyOf(path)
    const updatedAt = Number.isFinite(entry.updatedAt) ? entry.updatedAt : Date.now()
    const prev = rootMap.get(key)
    if (prev && (prev.updatedAt || 0) >= updatedAt) continue
    rootMap.set(key, {
      path,
      label: collapsed
        ? collapsed.label
        : (typeof entry.label === 'string' && entry.label.trim() ? entry.label.trim().slice(0, 80) : basenameOf(path)),
      source: collapsed
        ? 'antigravity-artifacts'
        : (typeof entry.source === 'string' ? entry.source.slice(0, 40) : 'hook'),
      updatedAt,
    })
  }
  const declared = []
  const seenFiles = new Set()
  for (const entry of Array.isArray(raw.declared) ? raw.declared : []) {
    const path = normalizePath(entry?.path)
    const key = keyOf(path)
    if (!path || seenFiles.has(key)) continue
    const name = typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim() : basenameOf(path)
    if (isJunkFileName(name) || isAntigravityInternalTempPath(path)) continue
    seenFiles.add(key)
    declared.push({
      path,
      name,
      origin: 'present',
      description: typeof entry.description === 'string' ? entry.description.trim().slice(0, 240) : '',
      sessionId: typeof entry.sessionId === 'string' ? entry.sessionId.slice(0, 128) : '',
      sessionTitle: typeof entry.sessionTitle === 'string' ? entry.sessionTitle.slice(0, 120) : '',
      presentedAt: Number.isSafeInteger(entry.presentedAt) ? entry.presentedAt : Date.now(),
      updatedAt: Number.isFinite(entry.updatedAt) ? entry.updatedAt : Date.now(),
    })
  }
  return {
    version: 1,
    roots: [...rootMap.values()].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, MAX_ROOTS),
    declared: declared.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, MAX_DECLARED),
  }
}

/**
 * Load recorded workspace roots and declared/written deliverables from disk.
 * @param {string|null|undefined} file
 */
export async function loadActivity(file) {
  if (!file) return emptyActivity()
  try {
    const data = JSON.parse(await readFile(file, 'utf8'))
    return sanitizeActivity(data)
  } catch (err) {
    if (err.code === 'ENOENT') return emptyActivity()
    return emptyActivity()
  }
}

/**
 * Atomically merge newly observed roots or deliverable file paths into `activity.json`.
 * Designed to be safe when called from short-lived hook subprocesses.
 * @param {string|null|undefined} file
 * @param {{ roots?: Array<{ path: string, label?: string, source?: string }>, declared?: Array<{ path: string, name?: string, sessionId?: string, sessionTitle?: string, presentedAt?: number }> }} event
 */
export async function recordActivity(file, event = {}) {
  if (!file) return emptyActivity()
  const now = Date.now()
  const current = await loadActivity(file)

  const rootMap = new Map()
  const keyOf = (p) => (process.platform === 'win32' ? p.toLowerCase() : p)

  for (const r of current.roots) rootMap.set(keyOf(r.path), r)
  for (const r of Array.isArray(event.roots) ? event.roots : []) {
    const rawPath = normalizePath(typeof r === 'string' ? r : r?.path)
    if (!rawPath) continue
    const collapsed = collapseAntigravityBrainRoot(rawPath)
    const path = collapsed ? normalizePath(collapsed.path) : rawPath
    if (!path) continue
    const key = keyOf(path)
    const prev = rootMap.get(key)
    const label = collapsed
      ? collapsed.label
      : (typeof r === 'object' && typeof r.label === 'string' && r.label.trim()
          ? r.label.trim().slice(0, 80)
          : prev?.label || basenameOf(path))
    rootMap.set(key, {
      path,
      label,
      source: collapsed
        ? 'antigravity-artifacts'
        : ((typeof r === 'object' && typeof r.source === 'string' ? r.source : prev?.source) || 'hook'),
      updatedAt: now,
    })
  }

  const declaredMap = new Map()
  for (const d of current.declared) declaredMap.set(keyOf(d.path), d)
  for (const d of Array.isArray(event.declared) ? event.declared : []) {
    const path = normalizePath(typeof d === 'string' ? d : d?.path)
    if (!path) continue
    // Never record internal metadata files inside the plugin data dir or Antigravity scratch/temp dirs.
    if (isPathInside(dirname(file), path) || isAntigravityInternalTempPath(path)) continue
    const obj = typeof d === 'object' && d ? d : {}
    const name = typeof obj.name === 'string' && obj.name.trim() ? obj.name.trim() : basenameOf(path)
    if (isJunkFileName(name)) continue
    const key = keyOf(path)
    const prev = declaredMap.get(key)
    declaredMap.set(key, {
      path,
      name,
      origin: 'present',
      description: typeof obj.description === 'string' && obj.description.trim()
        ? obj.description.trim().slice(0, 240)
        : (prev?.description || ''),
      sessionId: typeof obj.sessionId === 'string' && obj.sessionId ? obj.sessionId.slice(0, 128) : (prev?.sessionId || ''),
      sessionTitle: typeof obj.sessionTitle === 'string' && obj.sessionTitle ? obj.sessionTitle.slice(0, 120) : (prev?.sessionTitle || ''),
      presentedAt: Number.isSafeInteger(obj.presentedAt) ? obj.presentedAt : (prev?.presentedAt || now),
      updatedAt: now,
    })
  }

  const next = sanitizeActivity({
    version: 1,
    roots: [...rootMap.values()].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, MAX_ROOTS),
    declared: [...declaredMap.values()].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, MAX_DECLARED),
  })

  await mkdir(dirname(file), { recursive: true, mode: 0o700 })
  const temp = `${file}.${randomUUID()}.tmp`
  try {
    await writeFile(temp, JSON.stringify(next, null, 2), { mode: 0o600 })
    await rename(temp, file)
  } finally {
    await unlink(temp).catch(() => {})
  }
  return next
}
