import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { randomUUID } from 'node:crypto'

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
  showClock: true,
  showWeather: true,
  themeMode: 'auto',
  glassStyle: 'liquid',
  avatar: { kind: 'default', value: '' },
})

const VALID_LANGUAGES = new Set(['auto', 'zh', 'en'])
const VALID_THEME_MODES = new Set(['auto', 'light', 'dark'])
const VALID_GLASS_STYLES = new Set(['liquid', 'frosted'])

/**
 * Normalize UI preferences before persisting or returning them.
 * @param {any} raw
 * @param {Partial<typeof DEFAULT_PREFS>} [defaults]
 */
export function normalizeUiPrefs(raw, defaults = {}) {
  const base = { ...DEFAULT_PREFS, ...(defaults && typeof defaults === 'object' ? defaults : {}) }
  const src = raw && typeof raw === 'object' ? raw : {}
  const collapsed = typeof src.collapsed === 'boolean' ? src.collapsed : base.collapsed === true
  const filter = typeof src.filter === 'string' && src.filter.length <= 96 ? src.filter : base.filter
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
      src.avatar.value.length <= 3 * 1024 * 1024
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
  let queue = Promise.resolve()

  const ready = (async () => {
    if (!file) return
    try {
      const parsed = JSON.parse(await readFile(file, 'utf8'))
      if (parsed?.version === 1) {
        prefs = normalizeUiPrefs(parsed.prefs, baseDefaults)
        storedFileExists = true
      }
    } catch {
      // Missing or invalid preference file simply falls back to defaults.
    }
  })()

  return {
    ready,
    hasFile: () => storedFileExists,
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
