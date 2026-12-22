import { copyFile, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { randomUUID } from 'node:crypto'

const MAX_META_ENTRIES = 1000
const MAX_TAGS_PER_ITEM = 10
const MAX_TAG_LEN = 32
const MAX_NOTE_LEN = 500
const MAX_HISTORY_ENTRIES = 120

function keyOf(path) {
  return process.platform === 'win32' ? String(path || '').toLowerCase() : String(path || '')
}

function emptyMeta() {
  return { version: 1, items: {}, history: [] }
}

/**
 * Normalize per-file tags array (trimmed, deduplicated, length-capped).
 * @param {any} raw
 */
export function normalizeTags(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const out = []
  for (const entry of raw) {
    if (typeof entry !== 'string') continue
    const clean = entry.trim().replace(/\s+/g, ' ').slice(0, MAX_TAG_LEN)
    if (!clean) continue
    const lower = clean.toLowerCase()
    if (seen.has(lower)) continue
    seen.add(lower)
    out.push(clean)
    if (out.length >= MAX_TAGS_PER_ITEM) break
  }
  return out
}

/**
 * Normalize a single file note string.
 * @param {any} raw
 */
export function normalizeNote(raw) {
  if (typeof raw !== 'string') return ''
  return raw.replace(/\r\n?/g, '\n').trim().slice(0, MAX_NOTE_LEN)
}

function sanitizeHistoryEntry(entry) {
  if (!entry || typeof entry !== 'object') return null
  if (entry.action !== 'rename' && entry.action !== 'trash') return null
  if (typeof entry.path !== 'string' || !entry.path) return null
  return {
    id: typeof entry.id === 'string' && entry.id ? entry.id.slice(0, 64) : randomUUID(),
    action: entry.action,
    path: entry.path.slice(0, 4096),
    name: typeof entry.name === 'string' ? entry.name.slice(0, 255) : '',
    ...(typeof entry.oldPath === 'string' && entry.oldPath ? { oldPath: entry.oldPath.slice(0, 4096) } : {}),
    ...(typeof entry.oldName === 'string' && entry.oldName ? { oldName: entry.oldName.slice(0, 255) } : {}),
    ...(Number.isFinite(entry.bytes) ? { bytes: Math.max(0, Math.round(entry.bytes)) } : {}),
    at: Number.isFinite(entry.at) ? entry.at : Date.now(),
    undone: entry.undone === true,
  }
}

function sanitizeStore(raw) {
  if (!raw || typeof raw !== 'object') return emptyMeta()
  const items = {}
  if (raw.items && typeof raw.items === 'object') {
    const entries = Object.entries(raw.items)
      .filter(([p, v]) => typeof p === 'string' && p.length > 0 && v && typeof v === 'object')
      .map(([p, v]) => [
        p,
        {
          tags: normalizeTags(v.tags),
          note: normalizeNote(v.note),
          updatedAt: Number.isFinite(v.updatedAt) ? v.updatedAt : 0,
        },
      ])
      .filter(([, v]) => v.tags.length > 0 || v.note.length > 0)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
      .slice(0, MAX_META_ENTRIES)
    for (const [p, v] of entries) items[p] = v
  }
  const history = Array.isArray(raw.history)
    ? raw.history.map(sanitizeHistoryEntry).filter(Boolean).slice(0, MAX_HISTORY_ENTRIES)
    : []
  return { version: 1, items, history }
}

/**
 * Atomic JSON store for per-file metadata (tags, notes) and bounded action history (rename/trash).
 * @param {string|null|undefined} file
 */
export function createMetaStore(file) {
  let state = emptyMeta()
  let loadError = null
  let queue = Promise.resolve()

  const ready = (async () => {
    if (!file) return
    try {
      const parsed = JSON.parse(await readFile(file, 'utf8'))
      state = sanitizeStore(parsed)
    } catch (err) {
      if (err?.code !== 'ENOENT') {
        loadError = err?.message || 'corrupt-meta'
        await copyFile(file, `${file}.corrupt-${Date.now()}`).catch(() => {})
      }
    }
  })()

  async function persist(next) {
    if (file) {
      await mkdir(dirname(file), { recursive: true, mode: 0o700 })
      const temp = `${file}.${randomUUID()}.tmp`
      try {
        await writeFile(temp, JSON.stringify(next), { mode: 0o600 })
        await rename(temp, file)
      } finally {
        await unlink(temp).catch(() => {})
      }
    }
    state = next
    loadError = null
    return next
  }

  function enqueue(mutator) {
    let release
    const prev = queue
    queue = new Promise((res) => { release = res })
    return prev
      .then(async () => {
        await ready
        const next = mutator(state)
        if (next) await persist(next)
        return state
      })
      .finally(() => release())
  }

  return {
    ready,
    getLoadError: () => loadError,
    getSync(path) {
      const targetKey = keyOf(path)
      if (state.items[path]) return state.items[path]
      if (process.platform === 'win32') {
        for (const [k, v] of Object.entries(state.items)) {
          if (keyOf(k) === targetKey) return v
        }
      }
      return null
    },
    async getHistory() {
      await ready
      return [...state.history]
    },
    async setItemMeta(path, patch = {}) {
      if (typeof path !== 'string' || !path) return null
      let saved = null
      await enqueue((current) => {
        const prevEntry = current.items[path] || { tags: [], note: '', updatedAt: 0 }
        const tags = patch.tags !== undefined ? normalizeTags(patch.tags) : prevEntry.tags
        const note = patch.note !== undefined ? normalizeNote(patch.note) : prevEntry.note
        const nextItems = { ...current.items }
        if (tags.length === 0 && note.length === 0) {
          delete nextItems[path]
          saved = { tags: [], note: '', updatedAt: Date.now() }
        } else {
          saved = { tags, note, updatedAt: Date.now() }
          nextItems[path] = saved
        }
        return sanitizeStore({ ...current, items: nextItems })
      })
      return saved
    },
    async migratePath(oldPath, newPath) {
      if (!oldPath || !newPath || oldPath === newPath) return
      await enqueue((current) => {
        const oldKey = keyOf(oldPath)
        let matchKey = null
        for (const k of Object.keys(current.items)) {
          if (keyOf(k) === oldKey) {
            matchKey = k
            break
          }
        }
        if (!matchKey) return null
        const nextItems = { ...current.items }
        const value = nextItems[matchKey]
        delete nextItems[matchKey]
        nextItems[newPath] = { ...value, updatedAt: Date.now() }
        return sanitizeStore({ ...current, items: nextItems })
      })
    },
    async prunePath(path) {
      if (!path) return
      await enqueue((current) => {
        const targetKey = keyOf(path)
        let found = false
        const nextItems = { ...current.items }
        for (const k of Object.keys(nextItems)) {
          if (keyOf(k) === targetKey) {
            delete nextItems[k]
            found = true
          }
        }
        if (!found) return null
        return { ...current, items: nextItems }
      })
    },
    async recordHistory(entry) {
      const normalized = sanitizeHistoryEntry(entry)
      if (!normalized) return null
      await enqueue((current) => ({
        ...current,
        history: [normalized, ...current.history].slice(0, MAX_HISTORY_ENTRIES),
      }))
      return normalized
    },
    async markHistoryUndone(id) {
      if (!id) return
      await enqueue((current) => {
        const index = current.history.findIndex((item) => item.id === id)
        if (index === -1) return null
        const history = [...current.history]
        history[index] = { ...history[index], undone: true }
        return { ...current, history }
      })
    },
    async findHistory(id) {
      await ready
      return state.history.find((item) => item.id === id) || null
    },
  }
}
