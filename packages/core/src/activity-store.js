import { copyFile, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'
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
const WRITE_QUEUES = new Map()

/**
 * Shared default data directory resolver so MCP servers and hook trackers always
 * read and write the exact same `activity.json` regardless of host.
 * @param {string} [hostName]
 * @param {string} [explicitDir]
 */
export function resolveDefaultDataDir(hostName = '', explicitDir = '') {
  if (explicitDir && String(explicitDir).trim()) return resolve(String(explicitDir).trim())
  if (process.env.RECENT_DELIVERABLES_DATA_DIR) return resolve(process.env.RECENT_DELIVERABLES_DATA_DIR)
  if (process.env.PLUGIN_DATA) return resolve(process.env.PLUGIN_DATA)
  if (process.env.CLAUDE_PLUGIN_DATA) return resolve(process.env.CLAUDE_PLUGIN_DATA)
  const safeHost = String(hostName || '').toLowerCase().replace(/[^a-z0-9_-]/g, '')
  return safeHost ? join(homedir(), '.recent-deliverables', safeHost) : join(homedir(), '.recent-deliverables')
}

function enqueueFile(file, task) {
  const key = resolve(file)
  const prev = WRITE_QUEUES.get(key) || Promise.resolve()
  const run = prev.then(task, task)
  WRITE_QUEUES.set(key, run.catch(() => {}))
  return run
}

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
    if (err?.code === 'ENOENT') return emptyActivity()
    return emptyActivity()
  }
}

async function writeActivityAtomic(file, next) {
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

async function loadActivitySafeForWrite(file) {
  try {
    const data = JSON.parse(await readFile(file, 'utf8'))
    return sanitizeActivity(data)
  } catch (err) {
    if (err?.code !== 'ENOENT') {
      await copyFile(file, `${file}.corrupt-${Date.now()}`).catch(() => {})
    }
    return emptyActivity()
  }
}

/**
 * Remove a trashed/deleted path from `activity.json` so recreating a file at that
 * path will not resurrect stale delivery metadata.
 * @param {string|null|undefined} file
 * @param {string} targetPath
 */
export async function removeActivityPath(file, targetPath) {
  if (!file || !targetPath) return emptyActivity()
  const keyOf = (p) => (process.platform === 'win32' ? p.toLowerCase() : p)
  const targetKey = keyOf(normalizePath(targetPath))
  if (!targetKey) return emptyActivity()
  return enqueueFile(file, async () => {
    const current = await loadActivitySafeForWrite(file)
    const declared = current.declared.filter((d) => keyOf(d.path) !== targetKey)
    if (declared.length === current.declared.length) return current
    return writeActivityAtomic(file, { ...current, declared })
  })
}

/**
 * Update a declared entry's path in `activity.json` after a rename.
 * @param {string|null|undefined} file
 * @param {string} oldPath
 * @param {string} newPath
 */
export async function migrateActivityPath(file, oldPath, newPath) {
  if (!file || !oldPath || !newPath || oldPath === newPath) return emptyActivity()
  const keyOf = (p) => (process.platform === 'win32' ? p.toLowerCase() : p)
  const oldKey = keyOf(normalizePath(oldPath))
  const nextPath = normalizePath(newPath)
  if (!oldKey || !nextPath) return emptyActivity()
  return enqueueFile(file, async () => {
    const current = await loadActivitySafeForWrite(file)
    let changed = false
    const declared = current.declared.map((d) => {
      if (keyOf(d.path) !== oldKey) return d
      changed = true
      return { ...d, path: nextPath, name: basenameOf(nextPath), updatedAt: Date.now() }
    })
    if (!changed) return current
    return writeActivityAtomic(file, sanitizeActivity({ ...current, declared }))
  })
}

/**
 * Atomically merge newly observed roots or deliverable file paths into `activity.json`.
 * Designed to be safe when called concurrently from hooks or in-process callers.
 * @param {string|null|undefined} file
 * @param {{ roots?: Array<{ path: string, label?: string, source?: string }>, declared?: Array<{ path: string, name?: string, sessionId?: string, sessionTitle?: string, presentedAt?: number }> }} event
 */
export async function recordActivity(file, event = {}) {
  if (!file) return emptyActivity()
  return enqueueFile(file, async () => {
    const now = Date.now()
    const current = await loadActivitySafeForWrite(file)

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

    return writeActivityAtomic(file, next)
  })
}
