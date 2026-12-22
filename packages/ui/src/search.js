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

/**
 * Parse search text into structured tokens (`ext:`, `is:`, `in:`, `tag:`, `>1mb`)
 * plus free-text AND terms for highlighting and matching.
 */
export function parseSearchQuery(raw) {
  const str = String(raw || '').trim()
  if (!str) return { empty: true, terms: [], exts: [], isFlags: [], folders: [], tags: [], sizeChecks: [] }
  const parts = str.split(/\s+/).filter(Boolean)
  const terms = []
  const exts = []
  const isFlags = []
  const folders = []
  const tags = []
  const sizeChecks = []

  for (const part of parts) {
    const lower = part.toLowerCase()
    if (lower.startsWith('ext:') && lower.length > 4) {
      exts.push(lower.slice(4).replace(/^\.+/, ''))
    } else if (lower.startsWith('is:') && lower.length > 3) {
      isFlags.push(lower.slice(3))
    } else if (lower.startsWith('in:') && lower.length > 3) {
      folders.push(lower.slice(3))
    } else if (lower.startsWith('tag:') && lower.length > 4) {
      tags.push(lower.slice(4))
    } else {
      const size = parseSizeExpr(lower)
      if (size) sizeChecks.push(size)
      else terms.push(part)
    }
  }
  return {
    empty: false,
    terms,
    exts,
    isFlags,
    folders,
    tags,
    sizeChecks,
  }
}

export function matchesSearchQuery(item, parsed, pinnedSet) {
  if (!parsed || parsed.empty) return true
  if (parsed.exts.length > 0) {
    const ext = String(item.ext || '').toLowerCase()
    if (!parsed.exts.includes(ext)) return false
  }
  for (const flag of parsed.isFlags) {
    if (flag === 'present' || flag === 'delivered') {
      if (item.origin !== 'present') return false
    } else if (flag === 'pinned' || flag === 'pin' || flag === 'star') {
      if (!pinnedSet?.has(item.path)) return false
    } else if (flag === 'preview' || flag === 'previewable') {
      if (!item.previewable) return false
    }
  }
  for (const folder of parsed.folders) {
    const hay = `${item.rootLabel || ''} ${item.path || ''}`.toLowerCase()
    if (!hay.includes(folder)) return false
  }
  for (const tag of parsed.tags) {
    const itemTags = Array.isArray(item.tags) ? item.tags.map((t) => String(t).toLowerCase()) : []
    if (!itemTags.some((t) => t.includes(tag))) return false
  }
  for (const check of parsed.sizeChecks) {
    const b = Number(item.bytes) || 0
    if (check.op === '>' && !(b > check.bytes)) return false
    if (check.op === '>=' && !(b >= check.bytes)) return false
    if (check.op === '<' && !(b < check.bytes)) return false
    if (check.op === '<=' && !(b <= check.bytes)) return false
  }
  if (parsed.terms.length > 0) {
    const haystack = [
      item.name,
      item.description,
      item.sessionTitle,
      item.rootLabel,
      item.note,
      Array.isArray(item.tags) ? item.tags.join(' ') : '',
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    for (const term of parsed.terms) {
      if (!haystack.includes(term.toLowerCase())) return false
    }
  }
  return true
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
