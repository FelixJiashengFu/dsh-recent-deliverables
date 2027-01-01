import { dayKeyOf, dayLabel } from './helpers.js'
import { translate } from './i18n.js'

const SIZE_UNIT = { b: 1, kb: 1024, mb: 1024 * 1024, gb: 1024 * 1024 * 1024 }

function parseSizeExpr(raw) {
  const m = /^([<>]=?)(\d+(?:\.\d+)?)(b|kb|mb|gb)?$/i.exec(raw)
  if (!m) return null
  const value = Number.parseFloat(m[2])
  const unit = SIZE_UNIT[(m[3] || 'b').toLowerCase()] || 1
  if (!Number.isFinite(value)) return null
  return { op: m[1], bytes: value * unit }
}

// Keep backslashes literal, including the last one in a quoted Windows folder.
// An unfinished quote groups the rest of the input while the user is typing.
function* searchTokens(text) {
  let token = ''
  let quoted = false
  for (const char of text.replace(/[“”]/g, '"')) {
    if (char === '"') quoted = !quoted
    if (!quoted && /\s/.test(char)) {
      if (token) yield token
      token = ''
    } else {
      token += char
    }
  }
  if (token) yield token
}

function parseDateExpr(raw) {
  const match = /^(after|before):(\d{4})-(\d{2})-(\d{2})$/.exec(raw)
  if (!match) return null
  // Date-only ISO strings default to UTC. Use local midnight and reject
  // invalid dates which Date would silently roll over into the next month.
  const date = new Date(raw.slice(-10) + 'T00:00:00')
  if (date.getFullYear() !== +match[2] || date.getMonth() + 1 !== +match[3] || date.getDate() !== +match[4]) return null
  return { op: match[1], time: date.getTime() }
}

function emptyFilters() {
  return { terms: [], exts: [], isFlags: [], folders: [], tags: [], sizeChecks: [], dateChecks: [] }
}

const FLAGS = new Set(['present', 'delivered', 'pinned', 'pin', 'star', 'preview', 'previewable'])

/** Only positive free text goes in terms, which is also used for highlighting. */
export function parseSearchQuery(raw) {
  const parsed = { empty: true, ...emptyFilters(), excluded: null }
  for (const token of searchTokens(String(raw || ''))) {
    const negative = token.startsWith('-') && token.length > 1
    const body = negative ? token.slice(1) : token
    const part = body.replace(/"/g, '').trim()
    if (!part) continue
    parsed.empty = false
    if (negative && !parsed.excluded) parsed.excluded = emptyFilters()
    const group = negative ? parsed.excluded : parsed
    const lower = part.toLowerCase()
    if (body.startsWith('"')) {
      group.terms.push(part)
    } else if (lower.startsWith('ext:') && lower.length > 4) {
      group.exts.push(lower.slice(4).replace(/^\.+/, ''))
    } else if (lower.startsWith('is:') && FLAGS.has(lower.slice(3))) {
      group.isFlags.push(lower.slice(3))
    } else if (lower.startsWith('in:') && lower.length > 3) {
      group.folders.push(lower.slice(3).replace(/\\/g, '/'))
    } else if (lower.startsWith('tag:') && lower.length > 4) {
      group.tags.push(lower.slice(4))
    } else {
      const date = parseDateExpr(lower)
      const size = parseSizeExpr(lower)
      if (date) group.dateChecks.push(date)
      else if (size) group.sizeChecks.push(size)
      else group.terms.push(part)
    }
  }
  return parsed
}

function hasFlag(item, flag, pinnedSet) {
  if (flag === 'present' || flag === 'delivered') return item.origin === 'present'
  if (flag === 'pinned' || flag === 'pin' || flag === 'star') return Boolean(pinnedSet?.has(item.path))
  return Boolean(item.previewable)
}

function matchesSize(bytes, check) {
  if (check.op === '>') return bytes > check.bytes
  if (check.op === '>=') return bytes >= check.bytes
  if (check.op === '<') return bytes < check.bytes
  return bytes <= check.bytes
}

// Require each positive condition and reject each excluded one. Repeated
// extensions form one OR group, so -ext:pdf -ext:txt excludes both formats.
function matchesFilters(item, filters, pinnedSet, expected) {
  if (filters.exts.length && filters.exts.includes(String(item.ext || '').toLowerCase()) !== expected) return false
  for (const flag of filters.isFlags) {
    if (hasFlag(item, flag, pinnedSet) !== expected) return false
  }
  for (const check of filters.dateChecks) {
    const matches = Number.isFinite(item.mtime) && (check.op === 'after' ? item.mtime >= check.time : item.mtime < check.time)
    if (matches !== expected) return false
  }
  for (const check of filters.sizeChecks) {
    if (matchesSize(Number(item.bytes) || 0, check) !== expected) return false
  }
  if (filters.folders.length) {
    const path = String(item.path || '').toLowerCase().replace(/\\/g, '/')
    const label = String(item.rootLabel || '').toLowerCase().replace(/\\/g, '/')
    for (const folder of filters.folders) {
      if ((path.includes(folder) || label.includes(folder)) !== expected) return false
    }
  }
  const tags = Array.isArray(item.tags) ? item.tags : []
  for (const tag of filters.tags) {
    if (tags.some((t) => String(t).toLowerCase().includes(tag)) !== expected) return false
  }
  if (filters.terms.length) {
    // A phrase must occur in a single field, never across two adjacent tags.
    const fields = [item.name, item.description, item.sessionTitle, item.rootLabel, item.note, ...tags]
      .filter(Boolean)
      .map((value) => String(value).toLowerCase())
    for (const term of filters.terms) {
      const lower = term.toLowerCase()
      if (fields.some((field) => field.includes(lower)) !== expected) return false
    }
  }
  return true
}

export function matchesSearchQuery(item, parsed, pinnedSet) {
  if (!parsed || parsed.empty) return true
  return matchesFilters(item, parsed, pinnedSet, true)
    && (!parsed.excluded || matchesFilters(item, parsed.excluded, pinnedSet, false))
}

export function sortDeliverables(items, sortBy = 'newest', pinnedSet = null) {
  const list = Array.isArray(items) ? [...items] : []
  const isPin = (item) => (pinnedSet?.has(item.path) ? 1 : 0)
  list.sort((a, b) => {
    const pinDiff = isPin(b) - isPin(a)
    if (pinDiff !== 0) return pinDiff
    if (sortBy === 'oldest') return (a.mtime || 0) - (b.mtime || 0)
    if (sortBy === 'name') return String(a.name || '').localeCompare(String(b.name || ''))
    if (sortBy === 'size') return (b.bytes || 0) - (a.bytes || 0)
    if (sortBy === 'kind') {
      const k = String(a.kind || '').localeCompare(String(b.kind || ''))
      return k !== 0 ? k : (b.mtime || 0) - (a.mtime || 0)
    }
    if (sortBy === 'presented') {
      const p = (b.origin === 'present' ? 1 : 0) - (a.origin === 'present' ? 1 : 0)
      if (p !== 0) return p
    }
    return (b.mtime || 0) - (a.mtime || 0)
  })
  return list
}

export function groupDeliverables(items, groupBy = 'day', now, lang, showTime = true, pinnedSet = null) {
  const rows = []
  const effectiveGroup = groupBy === 'day' && !showTime ? 'none' : groupBy
  let lastKey = null
  const seenKeys = new Map()
  for (const item of items) {
    const pinned = pinnedSet?.has(item.path)
    let rawKey = 'all'
    let label = ''
    if (pinned && effectiveGroup !== 'none') {
      rawKey = 'pinned'
      label = translate(lang, 'group.pinned')
    } else if (effectiveGroup === 'day') {
      rawKey = `d-${dayKeyOf(item.mtime)}`
      label = dayLabel(item.mtime, now, lang)
    } else if (effectiveGroup === 'kind') {
      rawKey = `k-${item.kind || 'other'}`
      label = translate(lang, `kind.${item.kind || 'other'}`)
    } else if (effectiveGroup === 'directory') {
      rawKey = `dir-${item.rootLabel || 'other'}`
      label = item.rootLabel || translate(lang, 'filter.allDirs')
    }
    if (effectiveGroup !== 'none' && rawKey !== lastKey) {
      const seen = (seenKeys.get(rawKey) || 0) + 1
      seenKeys.set(rawKey, seen)
      rows.push({ kind: 'header', key: seen === 1 ? rawKey : `${rawKey}-${seen}`, label })
      lastKey = rawKey
    }
    rows.push({ kind: 'item', key: item.path, item })
  }
  return rows
}
