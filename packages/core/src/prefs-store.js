import { copyFile, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { randomUUID } from 'node:crypto'
import { normalizeSavedSearches } from './saved-searches.js'

const DEFAULT_PREFS = Object.freeze({
  collapsed: false,
  filter: 'all',
  filterMode: 'categories',
  organizerMode: 'category',
  directory: null,
  right: null,
  top: null,
  size: null,
  language: 'auto',
  showTime: true,
  showClock: false,
  showWeather: false,
  themeMode: 'auto',
  glassStyle: 'liquid',
  sortBy: 'newest',
  groupBy: 'day',
  viewMode: 'list',
  splitRatio: 0.38,
  pinnedPaths: [],
  recentPaths: [],
  savedSearches: [],
  avatar: { kind: 'default', value: '' },
})

const VALID_LANGUAGES = new Set(['auto', 'zh', 'en'])
const VALID_THEME_MODES = new Set(['auto', 'light', 'dark'])
const VALID_GLASS_STYLES = new Set(['liquid', 'frosted'])
const VALID_SORT_BY = new Set(['newest', 'oldest', 'name', 'size', 'kind', 'presented'])
const VALID_GROUP_BY = new Set(['day', 'none', 'kind', 'directory'])
const VALID_VIEW_MODE = new Set(['list', 'compact', 'grid'])
const BUILTIN_FILTERS = new Set(['all', 'present', 'pinned', 'pdf', 'web', 'doc', 'sheet', 'slide', 'image', 'text', 'media', 'archive', 'other'])
const MAX_PINNED = 200
const MAX_RECENT = 10
const MAX_AVATAR_DATA_URL_LENGTH = 2_800_000

function normalizePathList(raw, cap) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const out = []
  for (const item of raw) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().slice(0, 4096)
    if (!trimmed || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= cap) break
  }
  return out
}

/**
 * Normalize UI preferences before persisting or returning them.
 * @param {any} raw
 * @param {Partial<typeof DEFAULT_PREFS>} [defaults]
 */
export function normalizeUiPrefs(raw, defaults = {}) {
  const base = { ...DEFAULT_PREFS, ...(defaults && typeof defaults === 'object' ? defaults : {}) }
  const src = raw && typeof raw === 'object' ? raw : {}
  const collapsed = typeof src.collapsed === 'boolean' ? src.collapsed : base.collapsed === true
  const filter =
    typeof src.filter === 'string' &&
    (BUILTIN_FILTERS.has(src.filter) || /^custom-[a-z0-9-]{1,80}$/.test(src.filter))
      ? src.filter
      : base.filter
  const filterMode =
    src.filterMode === 'directories'
      ? 'directories'
      : src.filterMode === 'categories'
        ? 'categories'
        : src.organizerMode === 'directory'
          ? 'directories'
          : 'categories'
  const organizerMode = filterMode === 'directories' ? 'directory' : 'category'
  const directory =
    typeof src.directory === 'string' && src.directory.trim().length > 0
      ? src.directory.trim().slice(0, 4096)
      : null
  const right = Number.isFinite(src.right) ? Math.round(src.right) : null
  const top = Number.isFinite(src.top) ? Math.round(src.top) : null
  const size =
    Number.isFinite(src.size?.width) &&
    src.size.width > 0 &&
    Number.isFinite(src.size?.height) &&
    src.size.height > 0
      ? {
          width: Math.min(10000, Math.round(src.size.width)),
          height: Math.min(10000, Math.round(src.size.height)),
        }
      : null
  const language = VALID_LANGUAGES.has(src.language) ? src.language : base.language
  const showTime = typeof src.showTime === 'boolean' ? src.showTime : base.showTime
  const showClock = typeof src.showClock === 'boolean' ? src.showClock : base.showClock
  const showWeather = typeof src.showWeather === 'boolean' ? src.showWeather : base.showWeather
  const themeMode = VALID_THEME_MODES.has(src.themeMode) ? src.themeMode : base.themeMode
  const glassStyle = VALID_GLASS_STYLES.has(src.glassStyle) ? src.glassStyle : base.glassStyle
  const sortBy = VALID_SORT_BY.has(src.sortBy) ? src.sortBy : base.sortBy
  const groupBy = VALID_GROUP_BY.has(src.groupBy) ? src.groupBy : base.groupBy
  const viewMode = VALID_VIEW_MODE.has(src.viewMode) ? src.viewMode : base.viewMode
  const splitRatio =
    Number.isFinite(src.splitRatio) && src.splitRatio >= 0.24 && src.splitRatio <= 0.68
      ? Math.round(src.splitRatio * 1000) / 1000
      : base.splitRatio
  const pinnedPaths = Array.isArray(src.pinnedPaths) ? normalizePathList(src.pinnedPaths, MAX_PINNED) : normalizePathList(base.pinnedPaths, MAX_PINNED)
  const recentPaths = Array.isArray(src.recentPaths) ? normalizePathList(src.recentPaths, MAX_RECENT) : normalizePathList(base.recentPaths, MAX_RECENT)

  let avatar = base.avatar
  if (src.avatar && typeof src.avatar === 'object') {
    if (
      (src.avatar.kind === 'emoji' || src.avatar.kind === 'preset') &&
      typeof src.avatar.value === 'string' &&
      src.avatar.value.trim().length > 0
    ) {
      avatar = { kind: 'emoji', value: src.avatar.value.trim().slice(0, 32) }
    } else if (
      src.avatar.kind === 'image' &&
      typeof src.avatar.value === 'string' &&
      /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(src.avatar.value) &&
      src.avatar.value.length <= MAX_AVATAR_DATA_URL_LENGTH
    ) {
      avatar = { kind: 'image', value: src.avatar.value }
    } else if (src.avatar.kind === 'default') {
      avatar = { kind: 'default', value: '' }
    }
  }

  return {
    collapsed,
    filter,
    filterMode,
    organizerMode,
    directory,
    right,
    top,
    size,
    language,
    showTime,
    showClock,
    showWeather,
    themeMode,
    glassStyle,
    sortBy,
    groupBy,
    viewMode,
    splitRatio,
    pinnedPaths,
    recentPaths,
    savedSearches: normalizeSavedSearches(Array.isArray(src.savedSearches) ? src.savedSearches : base.savedSearches),
    avatar,
  }
}

/**
 * Create a serialized, atomic JSON preference store for sandboxed UIs
 * (MCP Apps / VS Code Webview / Desktop Companion / DSH).
 * @param {string|null|undefined} file
 * @param {{ defaults?: Partial<typeof DEFAULT_PREFS> }} [options]
 */
export function createPrefsStore(file, options = {}) {
  const baseDefaults = options?.defaults && typeof options.defaults === 'object' ? options.defaults : {}
  let prefs = normalizeUiPrefs(undefined, baseDefaults)
  let storedFileExists = false
  let loadError = null
  let queue = Promise.resolve()

  const ready = (async () => {
    if (!file) return
    try {
      const parsed = JSON.parse(await readFile(file, 'utf8'))
      if (parsed?.version === 1) {
        prefs = normalizeUiPrefs(parsed.prefs, baseDefaults)
        storedFileExists = true
      }
    } catch (err) {
      if (err?.code !== 'ENOENT') {
        loadError = err?.message || 'corrupt-prefs'
        await copyFile(file, `${file}.corrupt-${Date.now()}`).catch(() => {})
      }
    }
  })()

  return {
    ready,
    hasFile: () => storedFileExists,
    getLoadError: () => loadError,
    async get() {
      await ready
      return prefs
    },
    async save(patch) {
      let release
      const previous = queue
      queue = new Promise((res) => { release = res })
      await previous
      try {
        await ready
        const next = normalizeUiPrefs({ ...prefs, ...(patch && typeof patch === 'object' ? patch : {}) }, baseDefaults)
        if (file) {
          await mkdir(dirname(file), { recursive: true, mode: 0o700 })
          const temp = `${file}.${randomUUID()}.tmp`
          try {
            await writeFile(temp, JSON.stringify({ version: 1, prefs: next }), { mode: 0o600 })
            await rename(temp, file)
            storedFileExists = true
          } finally {
            await unlink(temp).catch(() => {})
          }
        }
        prefs = next
        return prefs
      } finally {
        release()
      }
    },
  }
}
