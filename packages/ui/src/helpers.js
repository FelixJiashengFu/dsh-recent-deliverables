import { AVATAR_IMAGE_TYPES, AVATAR_MAX_BYTES, KIND_CODE, KIND_COLOR, KIND_FILTERS, translate } from './i18n.js'
import { normalizeSavedSearches } from '../../core/src/saved-searches.js'

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  const digits = unit === 0 ? 0 : value >= 100 ? 0 : 1
  return `${value.toFixed(digits)} ${units[unit]}`
}

function pad(value) {
  return value < 10 ? `0${value}` : String(value)
}

export function startOfDay(time) {
  const date = new Date(time)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

export function clockOf(time) {
  const date = new Date(time)
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function dayLabel(time, now, lang) {
  const days = Math.round((startOfDay(now) - startOfDay(time)) / 86400000)
  if (days <= 0) return translate(lang, 'day.today')
  if (days === 1) return translate(lang, 'day.yesterday')
  if (days < 7) return translate(lang, 'day.daysAgo', { n: days })
  const date = new Date(time)
  if (lang === 'zh') return `${date.getMonth() + 1}月${date.getDate()}日`
  return date.toLocaleDateString('en', { month: 'short', day: 'numeric' })
}

export function relativeTime(time, now, lang) {
  if (!Number.isFinite(time) || time <= 0) return ''
  const delta = Math.max(0, now - time)
  if (delta < 60000) return translate(lang, 'time.justNow')
  if (delta < 3600000) return translate(lang, 'time.minutesAgo', { n: Math.floor(delta / 60000) })
  const days = Math.round((startOfDay(now) - startOfDay(time)) / 86400000)
  if (days <= 0) return clockOf(time)
  if (days === 1) return `${translate(lang, 'day.yesterday')} ${clockOf(time)}`
  return dayLabel(time, now, lang)
}

export function dayKeyOf(time) {
  return String(startOfDay(time))
}

export function dragExcluded(target, handle) {
  if (handle === null || handle === undefined) return true
  if (target === null || target === undefined || typeof target.closest !== 'function') return false
  const interactive = target.closest('button, input, textarea, select, a, [contenteditable="true"]')
  return interactive !== null && interactive !== handle
}

export function dragAnchor(start, dx, dy) {
  return { right: start.right - dx, top: start.top + dy }
}

export function clampPanelPosition(candidate, width, height, viewport) {
  const margin = 8
  const vw = Number.isFinite(viewport?.width) ? viewport.width : window.innerWidth
  const vh = Number.isFinite(viewport?.height) ? viewport.height : window.innerHeight
  const maxRight = Math.max(margin, vw - width - margin)
  const maxTop = Math.max(margin, vh - height - margin)
  return {
    right: Math.min(Math.max(candidate.right, margin), maxRight),
    top: Math.min(Math.max(candidate.top, margin), maxTop),
  }
}

export function fitPanelSize(size, viewport) {
  const vw = Number.isFinite(viewport?.width) ? viewport.width : window.innerWidth
  const vh = Number.isFinite(viewport?.height) ? viewport.height : window.innerHeight
  const maxWidth = Math.max(1, vw - 16)
  const maxHeight = Math.max(1, vh - 16)
  return {
    width: Math.round(Math.min(maxWidth, Math.max(Math.min(300, maxWidth), size.width))),
    height: Math.round(Math.min(maxHeight, Math.max(Math.min(280, maxHeight), size.height))),
  }
}

export function resizedPanelRect(start, edge, dx, dy, viewport) {
  const vw = Number.isFinite(viewport?.width) ? viewport.width : window.innerWidth
  const vh = Number.isFinite(viewport?.height) ? viewport.height : window.innerHeight
  const minimum = fitPanelSize({ width: 0, height: 0 }, { width: vw, height: vh })
  let left = start.left
  let top = start.top
  let right = start.left + start.width
  let bottom = start.top + start.height
  if (edge.includes('w')) left = Math.min(right - minimum.width, Math.max(8, left + dx))
  if (edge.includes('e')) right = Math.max(left + minimum.width, Math.min(vw - 8, right + dx))
  if (edge.includes('n')) top = Math.min(bottom - minimum.height, Math.max(8, top + dy))
  if (edge.includes('s')) bottom = Math.max(top + minimum.height, Math.min(vh - 8, bottom + dy))
  return { left, top, right: vw - right, width: right - left, height: bottom - top }
}

export function selectionRange(paths, start, end, base) {
  const next = new Set(base)
  for (let index = Math.max(0, Math.min(start, end)); index <= Math.min(paths.length - 1, Math.max(start, end)); index += 1) {
    next.add(paths[index])
  }
  return next
}

export function normalizeAvatar(value) {
  if (
    (value?.kind === 'emoji' || value?.kind === 'preset') &&
    typeof value.value === 'string' &&
    value.value.trim()
  ) {
    return { kind: 'emoji', value: value.value.trim().slice(0, 32) }
  }
  if (
    value?.kind === 'image' &&
    typeof value.value === 'string' &&
    value.value.length <= 2800000 &&
    /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(value.value)
  ) {
    return { kind: 'image', value: value.value }
  }
  return { kind: 'default', value: '' }
}

const VALID_SORT_BY = ['newest', 'oldest', 'name', 'size', 'kind', 'presented']
const VALID_GROUP_BY = ['day', 'none', 'kind', 'directory']
const VALID_VIEW_MODE = ['list', 'compact', 'grid']

function normalizePathArray(value, cap) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const out = []
  for (const item of value) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().slice(0, 4096)
    if (!trimmed || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= cap) break
  }
  return out
}

export function normalizeUiState(value) {
  const parsed = value !== null && typeof value === 'object' ? value : {}
  const filter = typeof parsed.filter === 'string' ? parsed.filter : 'all'
  const allowed =
    filter === 'all' ||
    filter === 'present' ||
    filter === 'pinned' ||
    KIND_FILTERS.includes(filter) ||
    /^custom-[a-z0-9-]{1,80}$/.test(filter)
  return {
    collapsed: parsed.collapsed === true,
    filter: allowed ? filter : 'all',
    filterMode:
      parsed.filterMode === 'directories'
        ? 'directories'
        : parsed.filterMode === 'categories'
          ? 'categories'
          : parsed.organizerMode === 'directory'
            ? 'directories'
            : 'categories',
    directory: typeof parsed.directory === 'string' ? parsed.directory.slice(0, 4096) : null,
    right: Number.isFinite(parsed.right) ? parsed.right : null,
    top: Number.isFinite(parsed.top) ? parsed.top : null,
    size:
      Number.isFinite(parsed.size?.width) &&
      parsed.size.width > 0 &&
      Number.isFinite(parsed.size?.height) &&
      parsed.size.height > 0
        ? {
            width: Math.min(10000, Math.round(parsed.size.width)),
            height: Math.min(10000, Math.round(parsed.size.height)),
          }
        : null,
    showTime: parsed.showTime !== false,
    showClock: parsed.showClock === true,
    showWeather: parsed.showWeather === true,
    language: parsed.language === 'zh' || parsed.language === 'en' ? parsed.language : 'auto',
    themeMode: parsed.themeMode === 'light' || parsed.themeMode === 'dark' ? parsed.themeMode : 'auto',
    glassStyle: parsed.glassStyle === 'frosted' ? 'frosted' : 'liquid',
    sortBy: VALID_SORT_BY.includes(parsed.sortBy) ? parsed.sortBy : 'newest',
    groupBy: VALID_GROUP_BY.includes(parsed.groupBy) ? parsed.groupBy : 'day',
    viewMode: VALID_VIEW_MODE.includes(parsed.viewMode) ? parsed.viewMode : 'list',
    splitRatio:
      Number.isFinite(parsed.splitRatio) && parsed.splitRatio >= 0.24 && parsed.splitRatio <= 0.68
        ? Math.round(parsed.splitRatio * 1000) / 1000
        : 0.38,
    pinnedPaths: normalizePathArray(parsed.pinnedPaths, 200),
    recentPaths: normalizePathArray(parsed.recentPaths, 10),
    savedSearches: normalizeSavedSearches(parsed.savedSearches),
    avatar: normalizeAvatar(parsed.avatar),
  }
}

export function outsidePanel(event, root) {
  if (!root || !event?.target) return false
  if (typeof event.composedPath === 'function' && event.composedPath().includes(root)) return false
  return !root.contains(event.target)
}

export function characterImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !AVATAR_IMAGE_TYPES.includes(file.type)) {
      reject(new Error('imageInvalid'))
      return
    }
    if (file.size > AVATAR_MAX_BYTES) {
      reject(new Error('imageTooLarge'))
      return
    }
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('imageInvalid'))
    reader.onload = () => {
      const avatar = normalizeAvatar({ kind: 'image', value: reader.result })
      if (avatar.kind !== 'image') {
        reject(new Error('imageInvalid'))
        return
      }
      const image = new Image()
      image.onerror = () => reject(new Error('imageInvalid'))
      image.onload = () => {
        if (!image.naturalWidth || !image.naturalHeight) reject(new Error('imageInvalid'))
        else resolve(avatar)
      }
      image.src = avatar.value
    }
    reader.readAsDataURL(file)
  })
}

export function weatherSymbol(code, isDay) {
  if (code === 0) return { emoji: isDay ? '☀️' : '🌙', key: 'clear' }
  if (code === 1 || code === 2) return { emoji: isDay ? '🌤️' : '☁️', key: 'partly' }
  if (code === 3) return { emoji: '☁️', key: 'cloudy' }
  if ([45, 48].includes(code)) return { emoji: '🌫️', key: 'fog' }
  if ([51, 53, 55].includes(code)) return { emoji: '🌦️', key: 'drizzle' }
  if ([56, 57, 66, 67].includes(code)) return { emoji: '🌧️', key: 'freezing' }
  if ([61, 63, 65].includes(code)) return { emoji: '🌧️', key: 'rain' }
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { emoji: '🌨️', key: 'snow' }
  if ([80, 81, 82].includes(code)) return { emoji: '🌦️', key: 'showers' }
  if ([95, 96, 97, 99].includes(code)) return { emoji: '⛈️', key: 'thunder' }
  return { emoji: '—', key: 'unknown' }
}

export function localClock(now, language) {
  return new Intl.DateTimeFormat(language === 'zh' ? 'zh-CN' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(now))
}

export function blankOrganizer() {
  return {
    categories: { names: [], hidden: [], order: [], custom: [] },
    directories: { extra: [], disabled: [], names: [], order: [] },
  }
}

export function matchesCategory(item, filter, pinnedSet = null) {
  if (!filter || filter.key === 'all') return true
  if (filter.key === 'present') return item.origin === 'present'
  if (filter.key === 'pinned') return Boolean(pinnedSet?.has(item.path))
  if (!filter.custom) return item.kind === filter.key
  let ext = ''
  if (typeof item.ext === 'string') {
    ext = item.ext.toLowerCase()
  } else {
    const name = String(item.name || '')
    const dot = name.lastIndexOf('.')
    if (dot > 0 && dot < name.length - 1) ext = name.slice(dot + 1).toLowerCase()
  }
  return (
    (!filter.custom.extensions.length || filter.custom.extensions.includes(ext)) &&
    (!filter.custom.contains || String(item.name || '').toLowerCase().includes(filter.custom.contains.toLowerCase()))
  )
}

export function inDirectory(item, directory) {
  if (!directory) return true
  const clean = (value) => String(value || '').replace(/\\/g, '/').replace(/\/+$/, '') || '/'
  let path = clean(item.path)
  let root = clean(directory)
  if (/^[A-Za-z]:/.test(root) || root.startsWith('//')) {
    path = path.toLowerCase()
    root = root.toLowerCase()
  }
  return root === '/' ? path.startsWith('/') : path === root || path.startsWith(`${root}/`)
}

export function categoryFilters(items, preferences, lang, includeEmpty = false, pinnedSet = null) {
  const config = preferences?.categories || blankOrganizer().categories
  const names = new Map(config.names.map((item) => [item.id, item.label]))
  const ranks = new Map(config.order.map((id, index) => [id, index]))
  const baseKeys = pinnedSet && pinnedSet.size > 0 && !includeEmpty
    ? ['all', 'pinned', 'present', ...KIND_FILTERS]
    : ['all', 'present', ...KIND_FILTERS]
  return baseKeys
    .map((key) => ({
      key,
      label:
        names.get(key) ||
        translate(
          lang,
          key === 'all' ? 'filter.all' : key === 'present' ? 'filter.present' : key === 'pinned' ? 'filter.pinned' : `kind.${key}`,
        ),
    }))
    .concat(config.custom.map((custom) => ({ key: custom.id, label: names.get(custom.id) || custom.name, custom })))
    .map((filter, index) => ({
      ...filter,
      defaultRank: index,
      count: items.filter((item) => matchesCategory(item, filter, pinnedSet)).length,
    }))
    .filter((filter) => includeEmpty || (!config.hidden.includes(filter.key) && (filter.count > 0 || filter.key === 'all' || filter.custom)))
    .sort((a, b) => (ranks.get(a.key) ?? (1000 + a.defaultRank)) - (ranks.get(b.key) ?? (1000 + b.defaultRank)))
}

export function movedEntry(values, value, delta) {
  const next = [...values]
  const index = next.indexOf(value)
  const target = index + delta
  if (index >= 0 && target >= 0 && target < next.length) {
    [next[index], next[target]] = [next[target], next[index]]
  }
  return next
}

export { KIND_CODE, KIND_COLOR }
