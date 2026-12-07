import { mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { randomUUID } from 'node:crypto'

const DEFAULT_PREFS = Object.freeze({
  filter: 'all',
  filterMode: 'categories',
  organizerMode: 'category',
  directory: null,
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
 */
export function normalizeUiPrefs(raw) {
  const src = raw && typeof raw === 'object' ? raw : {}
  const filter = typeof src.filter === 'string' && src.filter.length <= 96 ? src.filter : DEFAULT_PREFS.filter
  const filterMode =
    src.filterMode === 'directories' || src.organizerMode === 'directory'
      ? 'directories'
      : 'categories'
  const organizerMode = filterMode === 'directories' ? 'directory' : 'category'
  const directory =
    typeof src.directory === 'string' && src.directory.trim().length > 0
      ? src.directory.trim().slice(0, 4096)
      : null
  const language = VALID_LANGUAGES.has(src.language) ? src.language : 'auto'
  const showTime = typeof src.showTime === 'boolean' ? src.showTime : DEFAULT_PREFS.showTime
  const showClock = typeof src.showClock === 'boolean' ? src.showClock : DEFAULT_PREFS.showClock
  const showWeather = typeof src.showWeather === 'boolean' ? src.showWeather : DEFAULT_PREFS.showWeather
  const themeMode = VALID_THEME_MODES.has(src.themeMode) ? src.themeMode : DEFAULT_PREFS.themeMode
  const glassStyle = VALID_GLASS_STYLES.has(src.glassStyle) ? src.glassStyle : DEFAULT_PREFS.glassStyle

  let avatar = DEFAULT_PREFS.avatar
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
    filter,
    filterMode,
    organizerMode,
    directory,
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
 * (MCP Apps / VS Code Webview / Desktop Companion).
 * @param {string|null|undefined} file
 */
export function createPrefsStore(file) {
  let prefs = normalizeUiPrefs()
  let queue = Promise.resolve()

  const ready = (async () => {
    if (!file) return
    try {
      const parsed = JSON.parse(await readFile(file, 'utf8'))
      if (parsed?.version === 1) prefs = normalizeUiPrefs(parsed.prefs)
    } catch {
      // Missing or invalid preference file simply falls back to defaults.
    }
  })()

  return {
    ready,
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
        const next = normalizeUiPrefs({ ...prefs, ...(patch && typeof patch === 'object' ? patch : {}) })
        if (file) {
          await mkdir(dirname(file), { recursive: true, mode: 0o700 })
          const temp = `${file}.${randomUUID()}.tmp`
          try {
            await writeFile(temp, JSON.stringify({ version: 1, prefs: next }), { mode: 0o600 })
            await rename(temp, file)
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
