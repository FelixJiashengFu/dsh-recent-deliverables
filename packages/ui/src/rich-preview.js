/**
 * Zero-dependency inline preview renderers (Markdown, CSV/TSV, JSON tree),
 * search match highlighting, and safe middle-ellipsis path truncation.
 * All components take `h = React.createElement` so they work under DSH's
 * react-only runtime shim and every other host.
 */

export function middleEllipsis(value, maxLen = 68) {
  const str = String(value || '')
  if (str.length <= maxLen) return str
  const keepStart = Math.max(12, Math.floor((maxLen - 1) * 0.42))
  const keepEnd = Math.max(12, maxLen - 1 - keepStart)
  return `${str.slice(0, keepStart)}…${str.slice(-keepEnd)}`
}

export function highlightMatches(h, text, terms) {
  const source = String(text ?? '')
  if (!source || !Array.isArray(terms) || terms.length === 0) return source
  const escaped = terms
    .map((t) => String(t || '').trim())
    .filter((t) => t.length >= 1)
    .sort((a, b) => b.length - a.length)
    .slice(0, 8)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  if (escaped.length === 0) return source
  let re
  try {
    re = new RegExp(`(${escaped.join('|')})`, 'gi')
  } catch {
    return source
  }
  const parts = source.split(re)
  if (parts.length <= 1) return source
  return parts.map((part, idx) =>
    idx % 2 === 1
      ? h('mark', { key: idx, className: 'rd-mark' }, part)
      : part,
  )
}

function safeHref(raw) {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim()
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return trimmed
  return null
}

function renderInlineMarkdown(h, text, keyPrefix, onOpenLink) {
  const nodes = []
  const re = /(`[^`\n]+`|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g
  let last = 0
  let match
  let idx = 0
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const tok = match[0]
    const k = `${keyPrefix}-${idx++}`
    if (tok.startsWith('`')) {
      nodes.push(h('code', { key: k, className: 'rd-md-code' }, tok.slice(1, -1)))
    } else if (tok.startsWith('**')) {
      nodes.push(h('strong', { key: k }, tok.slice(2, -2)))
    } else if (tok.startsWith('~~')) {
      nodes.push(h('del', { key: k }, tok.slice(2, -2)))
    } else if (tok.startsWith('*')) {
      nodes.push(h('em', { key: k }, tok.slice(1, -1)))
    } else if (tok.startsWith('[')) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok)
      const href = m ? safeHref(m[2]) : null
      if (m && href) {
        nodes.push(
          h(
            'a',
            {
              key: k,
              className: 'rd-md-link',
              href,
              target: '_blank',
              rel: 'noopener noreferrer',
              onClick: onOpenLink
                ? (event) => {
                    event.preventDefault()
                    onOpenLink(href)
                  }
                : undefined,
            },
            m[1],
          ),
        )
      } else {
        nodes.push(tok)
      }
    }
    last = match.index + tok.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

/**
 * Render Markdown text as safe React elements (no dangerouslySetInnerHTML).
 */
export function renderMarkdownPreview(h, text, { onOpenLink, onCopy } = {}) {
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n')
  const blocks = []
  let i = 0
  let key = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) {
      i += 1
      continue
    }

    // Fenced code block
    const fence = /^```([^\s`]*)/.exec(line.trim())
    if (fence) {
      const lang = fence[1] || ''
      const codeLines = []
      i += 1
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i += 1
      }
      if (i < lines.length) i += 1
      const codeText = codeLines.join('\n')
      blocks.push(
        h(
          'div',
          { key: `b-${key++}`, className: 'rd-md-pre-wrap' },
          h(
            'div',
            { className: 'rd-md-pre-head' },
            h('span', null, lang || 'code'),
            onCopy
              ? h('button', { type: 'button', className: 'rd-md-copy', onClick: () => onCopy(codeText) }, 'Copy')
              : null,
          ),
          h('pre', { className: 'rd-md-pre' }, h('code', null, codeText)),
        ),
      )
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
      blocks.push(h('hr', { key: `b-${key++}`, className: 'rd-md-hr' }))
      i += 1
      continue
    }

    // Headings
    const heading = /^(#{1,6})\s+(.*)$/.exec(line)
    if (heading) {
      const level = heading[1].length
      const tag = `h${level}`
      blocks.push(
        h(tag, { key: `b-${key++}`, className: `rd-md-h rd-md-h${level}` }, ...renderInlineMarkdown(h, heading[2], `h-${key}`, onOpenLink)),
      )
      i += 1
      continue
    }

    // GFM Table
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]*\|?\s*$/.test(lines[i + 1])
    ) {
      const headers = splitTableRow(line)
      i += 2
      const rows = []
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]))
        i += 1
      }
      blocks.push(
        h(
          'div',
          { key: `b-${key++}`, className: 'rd-table-wrap' },
          h(
            'table',
            { className: 'rd-table' },
            h('thead', null, h('tr', null, ...headers.map((c, ci) => h('th', { key: ci }, ...renderInlineMarkdown(h, c, `th-${key}-${ci}`, onOpenLink))))),
            h(
              'tbody',
              null,
              ...rows.slice(0, 300).map((row, ri) =>
                h('tr', { key: ri }, ...headers.map((_, ci) => h('td', { key: ci }, ...renderInlineMarkdown(h, row[ci] ?? '', `td-${key}-${ri}-${ci}`, onOpenLink)))),
              ),
            ),
          ),
        ),
      )
      continue
    }

    // Blockquote
    if (line.trimStart().startsWith('>')) {
      const quoteLines = []
      while (i < lines.length && lines[i].trimStart().startsWith('>')) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''))
        i += 1
      }
      blocks.push(
        h('blockquote', { key: `b-${key++}`, className: 'rd-md-quote' }, ...renderInlineMarkdown(h, quoteLines.join(' '), `q-${key}`, onOpenLink)),
      )
      continue
    }

    // Lists
    const ulMatch = /^\s*[-*+]\s+(.*)$/.exec(line)
    const olMatch = /^\s*\d+\.\s+(.*)$/.exec(line)
    if (ulMatch || olMatch) {
      const ordered = Boolean(olMatch)
      const items = []
      const itemRe = ordered ? /^\s*\d+\.\s+(.*)$/ : /^\s*[-*+]\s+(.*)$/
      while (i < lines.length) {
        const m = itemRe.exec(lines[i])
        if (!m) break
        items.push(m[1])
        i += 1
      }
      blocks.push(
        h(
          ordered ? 'ol' : 'ul',
          { key: `b-${key++}`, className: 'rd-md-list' },
          ...items.map((entry, li) => {
            const task = /^\[( |x|X)\]\s+(.*)$/.exec(entry)
            if (task && !ordered) {
              return h(
                'li',
                { key: li, className: 'rd-md-task' },
                h('span', { 'aria-hidden': 'true' }, task[1].toLowerCase() === 'x' ? '☑ ' : '☐ '),
                ...renderInlineMarkdown(h, task[2], `li-${key}-${li}`, onOpenLink),
              )
            }
            return h('li', { key: li }, ...renderInlineMarkdown(h, entry, `li-${key}-${li}`, onOpenLink))
          }),
        ),
      )
      continue
    }

    // Paragraph
    const para = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|(-{3,}|\*{3,}|_{3,})$)/.test(lines[i])
    ) {
      para.push(lines[i])
      i += 1
    }
    blocks.push(
      h('p', { key: `b-${key++}`, className: 'rd-md-p' }, ...renderInlineMarkdown(h, para.join(' '), `p-${key}`, onOpenLink)),
    )
  }

  return h('div', { className: 'rd-md-preview' }, ...blocks)
}

/**
 * Quote-aware CSV/TSV parser (capped safely for UI responsiveness).
 */
export function parseDelimitedRows(text, delimiter = ',', maxRows = 500) {
  const src = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const rows = []
  let row = []
  let field = ''
  let inQuotes = false

  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i]
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"'
          i += 1
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
      continue
    }
    if (ch === '"' && field.length === 0) {
      inQuotes = true
    } else if (ch === delimiter) {
      row.push(field)
      field = ''
    } else if (ch === '\n') {
      row.push(field)
      field = ''
      if (row.some((c) => c.length > 0)) rows.push(row)
      row = []
      // A trailing newline after exactly maxRows records does not imply
      // truncation. Look for one further non-empty record.
      if (rows.length > maxRows + 1) break
    } else {
      field += ch
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field)
    if (row.some((c) => c.length > 0)) rows.push(row)
  }
  return { headers: rows[0] || [], rows: rows.slice(1, maxRows + 1), truncated: rows.length > maxRows + 1 }
}

const MAX_PREVIEW_COLUMNS = 100

function prepareTable(text, ext) {
  const parsed = parseDelimitedRows(text, ext === 'tsv' ? '\t' : ',')
  const headers = parsed.headers.slice(0, MAX_PREVIEW_COLUMNS)
  const rows = parsed.rows.map((row) => row.slice(0, headers.length))
  const numericCols = headers.map((_, ci) => {
    const sample = rows.slice(0, 50).map((r) => String(r[ci] ?? '').trim()).filter(Boolean)
    return sample.length > 0 && sample.every((v) => /^-?\d+(?:\.\d+)?%?$/.test(v))
  })
  return { headers, rows, numericCols, truncated: parsed.truncated, wide: parsed.headers.length > headers.length }
}

function CsvPreview({ React, h, text, ext, sortState, onSort, t }) {
  const [filter, setFilter] = React.useState('')
  const inputRef = React.useRef(null)
  const parsed = React.useMemo(() => prepareTable(text, ext), [text, ext])
  const { numericCols } = parsed
  const col = sortState?.col ?? -1
  const dir = sortState?.dir === 'desc' ? -1 : 1
  const query = filter.trim()
  const body = React.useMemo(() => {
    const match = query ? new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'iu') : null
    const rows = match ? parsed.rows.filter((row) => row.some((cell) => match.test(cell))) : [...parsed.rows]
    if (col >= 0) rows.sort((a, b) => {
      const av = a[col] ?? ''
      const bv = b[col] ?? ''
      const an = Number(av)
      const bn = Number(bv)
      if (av !== '' && bv !== '' && Number.isFinite(an) && Number.isFinite(bn)) return (an - bn) * dir
      return av.localeCompare(bv) * dir
    })
    // Highlight only the first hit per cell, even for long repetitive fields.
    return rows.map((row, ri) => h('tr', { key: ri }, ...parsed.headers.map((_, ci) => {
      const value = row[ci] ?? ''
      const hit = match?.exec(value)
      const props = { key: ci, className: numericCols[ci] ? 'is-num' : undefined }
      if (!hit) return h('td', props, value)
      return h('td', props, value.slice(0, hit.index), h('mark', { className: 'rd-mark' }, hit[0]), value.slice(hit.index + hit[0].length))
    })))
  }, [parsed, query, col, dir, h])

  if (parsed.headers.length === 0) return h('pre', { className: 'rd-text-preview' }, text)
  return h(
    'div',
    { className: 'rd-csv-preview' },
    h(
      'div',
      { className: 'rd-csv-meta' },
      h('div', { className: 'rd-csv-filter' },
        h('input', {
          className: 'rd-meta-input',
          type: 'text',
          role: 'searchbox',
          ref: inputRef,
          value: filter,
          maxLength: 256,
          placeholder: t('preview.filterRows'),
          'aria-label': t('preview.filterRows'),
          onChange: (e) => setFilter(e.target.value),
        }),
        filter ? h('button', {
          type: 'button',
          className: 'rd-link',
          title: t('preview.clearFilter'),
          'aria-label': t('preview.clearFilter'),
          onClick: () => { setFilter(''); inputRef.current?.focus() },
        }, '×') : null,
      ),
      h('span', { role: 'status' },
        [
          t('preview.rowCount', { shown: body.length, total: parsed.rows.length, columns: parsed.headers.length }),
          parsed.truncated && t('preview.truncated'),
          parsed.wide && t('preview.truncatedColumns'),
        ].filter(Boolean).join(' · '),
      ),
    ),
    h(
      'div',
      { className: 'rd-table-wrap' },
      h(
        'table',
        { className: 'rd-table rd-table-csv' },
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            ...parsed.headers.map((header, idx) =>
              h(
                'th',
                {
                  key: idx,
                  className: numericCols[idx] ? 'is-num' : undefined,
                  'aria-sort': col === idx ? (dir === 1 ? 'ascending' : 'descending') : undefined,
                },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'rd-th-btn',
                    onClick: () => onSort?.(idx),
                  },
                  header || `Col ${idx + 1}`,
                  h('span', { className: 'rd-th-sort', 'aria-hidden': 'true' }, col === idx ? (dir === 1 ? ' ↑' : ' ↓') : ' ↕'),
                ),
              ),
            ),
          ),
        ),
        h(
          'tbody',
          null,
          query && body.length === 0
            ? h('tr', null, h('td', { className: 'rd-csv-empty', colSpan: parsed.headers.length }, t('preview.noRows')))
            : body,
        ),
      ),
    ),
  )
}

export function renderCsvPreview(h, text, ext, sortState, onSort, { React, t, fileKey }) {
  return h(CsvPreview, { key: fileKey, React, h, text, ext, sortState, onSort, t })
}

function JsonNode({ h, name, value, depth, path, collapsedMap, onToggle }) {
  const isObj = value !== null && typeof value === 'object'
  if (!isObj) {
    const cls =
      value === null
        ? 'rd-json-null'
        : typeof value === 'boolean'
          ? 'rd-json-bool'
          : typeof value === 'number'
            ? 'rd-json-num'
            : 'rd-json-str'
    return h(
      'div',
      { className: 'rd-json-line', style: { paddingLeft: `${depth * 14}px` } },
      name !== null ? h('span', { className: 'rd-json-key' }, `${JSON.stringify(name)}: `) : null,
      h('span', { className: cls }, JSON.stringify(value)),
    )
  }
  const isArr = Array.isArray(value)
  const keys = isArr ? value.map((_, i) => i) : Object.keys(value)
  const defaultCollapsed = depth >= 2 || keys.length > 40
  const isCollapsed = collapsedMap[path] !== undefined ? collapsedMap[path] : defaultCollapsed
  const openChar = isArr ? '[' : '{'
  const closeChar = isArr ? ']' : '}'
  if (keys.length === 0) {
    return h(
      'div',
      { className: 'rd-json-line', style: { paddingLeft: `${depth * 14}px` } },
      name !== null ? h('span', { className: 'rd-json-key' }, `${JSON.stringify(name)}: `) : null,
      `${openChar}${closeChar}`,
    )
  }
  return h(
    'div',
    null,
    h(
      'button',
      {
        type: 'button',
        className: 'rd-json-toggle',
        style: { paddingLeft: `${depth * 14}px` },
        onClick: () => onToggle(path, !isCollapsed),
      },
      h('span', { className: 'rd-json-caret' }, isCollapsed ? '▸' : '▾'),
      name !== null ? h('span', { className: 'rd-json-key' }, `${JSON.stringify(name)}: `) : null,
      h('span', { className: 'rd-json-brace' }, isCollapsed ? `${openChar} … ${keys.length} ${closeChar}` : openChar),
    ),
    isCollapsed
      ? null
      : keys.slice(0, 200).map((k) =>
          h(JsonNode, {
            key: `${path}.${k}`,
            h,
            name: isArr ? null : k,
            value: isArr ? value[k] : value[k],
            depth: depth + 1,
            path: `${path}.${k}`,
            collapsedMap,
            onToggle,
          }),
        ),
    isCollapsed
      ? null
      : h(
          'div',
          { className: 'rd-json-line', style: { paddingLeft: `${depth * 14}px` } },
          keys.length > 200 ? h('span', { className: 'rd-json-null' }, `… (${keys.length - 200} more) `) : null,
          closeChar,
        ),
  )
}

export function renderJsonPreview(h, text, collapsedMap, onToggle) {
  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    return h('pre', { className: 'rd-text-preview' }, text)
  }
  return h(
    'div',
    { className: 'rd-json-preview' },
    h(JsonNode, { h, name: null, value: parsed, depth: 0, path: '$', collapsedMap: collapsedMap || {}, onToggle }),
  )
}
