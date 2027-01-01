import {
  AVATAR_IMAGE_TYPES,
  AVATAR_PRESETS,
  KIND_CODE,
  KIND_COLOR,
  detectLanguage,
  translate,
} from './i18n.js'
import { PANEL_CSS } from './styles.js'
import { PROJECT_REPOSITORY } from './repository.js'
import { MAX_SAVED_SEARCHES, MAX_SEARCH_LENGTH, normalizeSavedSearches } from '../../core/src/saved-searches.js'
import {
  blankOrganizer,
  categoryFilters,
  characterImage,
  clampPanelPosition,
  clockOf,
  dragAnchor,
  dragExcluded,
  fitPanelSize,
  formatBytes,
  inDirectory,
  localClock,
  matchesCategory,
  movedEntry,
  normalizeAvatar,
  normalizeUiState,
  outsidePanel,
  relativeTime,
  resizedPanelRect,
  selectionRange,
  weatherSymbol,
} from './helpers.js'
import {
  groupDeliverables,
  matchesSearchQuery,
  parseSearchQuery,
  sortDeliverables,
} from './search.js'
import {
  highlightMatches,
  middleEllipsis,
  renderCsvPreview,
  renderJsonPreview,
  renderMarkdownPreview,
} from './rich-preview.js'
import {
  GlassButton,
  GlassLayer,
  GlassSearchInput,
  GlassSegmentedTabs,
  GlassSurface,
  GlassSwitch,
  getFloatingPanelOptics,
} from './liquid-glass/primitives.tsx'

const POLL_MS = 20000
const COLLAPSED_POLL_MS = 60000
const WEATHER_MS = 20 * 60 * 1000
const ROW_BATCH = 100
const TOAST_MS = 3200
const FRESH_MS = 10 * 60 * 1000

const PLATFORM_COLOR = {
  weixin: '#07c160',
  wecom: '#2f7bd8',
  qq: '#12b7f5',
  feishu: '#3370ff',
  lark: '#00b6ad',
  dingtalk: '#1677ff',
  telegram: '#229ed9',
  discord: '#5865f2',
  slack: '#4a154b',
}

const ICON_PATHS = {
  star: 'M12 2.5 14.96 8.56 21.65 9.51 16.8 14.22 17.97 20.9 12 17.74 6.03 20.9 7.2 14.22 2.35 9.51 9.04 8.56Z',
  spark: 'M12 3.4l1.9 4.7 4.7 1.9-4.7 1.9L12 16.6l-1.9-4.7L5.4 10l4.7-1.9L12 3.4z',
  refresh: 'M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 4.5V11h-6.5',
  up: 'M6 14.5l6-6 6 6',
  edit: 'm15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z',
  check: 'm5 12 4 4L19 6',
  chevronDown: 'M6 9.5l6 6 6-6',
  send: 'M21.5 3.2L3.2 10.4l6.6 2.5 2.5 6.6L21.5 3.2zM9.8 12.9L20.4 3.3',
  close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  search: 'M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zM20 20l-4.2-4.2',
  external: 'M14 4h6v6M20 4l-9.2 9.2M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5',
  app: 'M12 3.5v10.5M8.2 7.3L12 3.5l3.8 3.8M5.5 13.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5.5',
  folder: 'M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 1.9h7.1a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7z',
  copy: 'M9 9.5h9.5V19H9zM15 6.5H5.5V16',
  trashCute: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v6M14 10v6M10 17q2 2 4 0',
  heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z',
  stack: 'M4.5 8.5L12 4.6l7.5 3.9L12 12.4zM4.5 12.6L12 16.5l7.5-3.9M4.5 16.4L12 20.3l7.5-3.9',
  attach: 'M21.4 11.1l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5',
  pane: 'M3.5 5.5h17v13h-17zM14.5 5.5v13',
  float: 'M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4',
  doc: 'M7 3.8h7.2L18.5 8v12.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1zM14 3.8V8.5h4.5M9.2 12.5h5.6M9.2 16h4',
  eye: 'M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  newChat: 'M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 20v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM12 8.8v4.8M9.6 11.2h4.8',
  pin: 'M12 17v5M9 4h6l-1 6 3 3H7l3-3z',
  bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
  plus: 'M5 12h14M12 5v14',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  command: 'M9 9V6a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2v-3',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3a2 2 0 0 0 2.8 2.8l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-2.8z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  compact: 'M4 7h16M4 11h16M4 15h16M4 19h16',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  chevronLeft: 'M14.5 6l-6 6 6 6',
  chevronRight: 'M9.5 6l6 6-6 6',
  forwardChat: 'M4 12h12m-4-4 4 4-4 4M18 5v14',
}

function stripEditorTempFields(preferences) {
  const copy = JSON.parse(JSON.stringify(preferences))
  if (Array.isArray(copy?.categories?.custom)) {
    for (const c of copy.categories.custom) delete c.extensionsText
  }
  return copy
}

function isAudioExt(ext) {
  return ['mp3', 'wav', 'm4a', 'aac', 'ogg', 'flac'].includes(String(ext || '').toLowerCase())
}

function isVideoExt(ext) {
  return ['mp4', 'mov', 'webm', 'm4v'].includes(String(ext || '').toLowerCase())
}

function usesTextPreview(item) {
  return item.kind === 'text' || item.kind === 'web' ||
    ['md', 'markdown', 'csv', 'tsv', 'json'].includes(String(item.ext || '').toLowerCase())
}

function badgeCodeOf(item) {
  const ext = String(item?.ext || '').toLowerCase()
  if (ext === 'csv') return 'CSV'
  if (ext === 'tsv') return 'TSV'
  if (ext === 'json') return 'JSON'
  if (ext === 'md' || ext === 'markdown') return 'MD'
  return KIND_CODE[item?.kind] || 'FILE'
}

function toFileUriForDrag(path) {
  const norm = String(path || '').replace(/\\/g, '/')
  const enc = norm.split('/').map((seg, i) => (i === 0 && /^[A-Za-z]:$/.test(seg) ? seg : encodeURIComponent(seg))).join('/')
  return /^[A-Za-z]:\//.test(norm) ? `file:///${enc}` : norm.startsWith('/') ? `file://${enc}` : `file:///${enc}`
}

function base64ToBlobUrl(base64, mime) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return URL.createObjectURL(new Blob([bytes], { type: mime }))
}

function copyViaFallback(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.left = '-9999px'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  } finally {
    area.remove()
  }
  return ok
}

/**
 * Create the reusable Recent Deliverables React component bound to a specific React instance.
 * Accepting `React` as a parameter avoids duplicate-React runtime issues across bundles.
 */
export function createDeliverablesPanel(React) {
  const h = React.createElement

  function Icon({ name, size = 16, className }) {
    const path = ICON_PATHS[name]
    if (path === undefined) return null
    return h(
      'svg',
      {
        className,
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: name === 'spark' ? 'currentColor' : 'none',
        stroke: name === 'spark' ? 'none' : 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('path', { d: path }),
    )
  }

  function SearchBar({ query, setQuery, saved, prefsStatus, onSave, t, resolvedTheme, glassDisabled }) {
    const [open, setOpen] = React.useState(false)
    const bar = React.useRef(null)
    const toggle = React.useRef(null)
    const current = query.trim()
    const alreadySaved = saved.includes(current)

    React.useEffect(() => {
      if (!open) return
      const anchor = bar.current
      const panel = anchor.closest('.rd-workbench-left, .rd-panel-body')
      const fit = () => {
        const bottom = Math.min(window.innerHeight, panel?.getBoundingClientRect().bottom ?? window.innerHeight)
        const room = Math.max(0, bottom - anchor.getBoundingClientRect().bottom - 12)
        anchor.style.setProperty('--rd-search-room', room + 'px')
      }
      fit()
      const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null
      if (panel) observer?.observe(panel)
      window.addEventListener('resize', fit)
      const dismiss = (event) => {
        if (outsidePanel(event, bar.current)) setOpen(false)
      }
      document.addEventListener('pointerdown', dismiss, true)
      document.addEventListener('focusin', dismiss, true)
      return () => {
        observer?.disconnect()
        window.removeEventListener('resize', fit)
        document.removeEventListener('pointerdown', dismiss, true)
        document.removeEventListener('focusin', dismiss, true)
      }
    }, [open])

    const apply = (value) => {
      setQuery(value)
      setOpen(false)
      bar.current?.querySelector('input')?.focus()
    }
    const change = (next) => {
      onSave(next)
      toggle.current?.focus()
    }
    const limit = saved.length >= MAX_SAVED_SEARCHES
      ? t('search.full', { n: MAX_SAVED_SEARCHES })
      : !normalizeSavedSearches([current]).length
        ? t('search.invalid', { n: MAX_SEARCH_LENGTH })
        : ''
    return h(
      'div',
      {
        className: 'rd-search-bar', ref: bar,
        onKeyDownCapture: (event) => {
          if (open && event.key === 'Escape' && !event.isComposing) {
            event.preventDefault()
            event.stopPropagation()
            setOpen(false)
            toggle.current?.focus()
          }
        },
      },
      h(GlassSearchInput, {
        value: query, onValueChange: setQuery, placeholder: t('search.placeholder'),
        clearLabel: t('search.clear'), 'aria-label': t('search'), theme: resolvedTheme,
        glassDisabled, start: h(Icon, { name: 'search', size: 13 }),
      }),
      h('button', {
        type: 'button', className: 'rd-icon rd-bookmark', ref: toggle,
        title: t('search.saved'), 'aria-label': t('search.saved'), 'aria-expanded': open,
        'data-saved': alreadySaved, onClick: () => setOpen(!open),
      }, h(Icon, { name: 'bookmark', size: 17 })),
      open && h('div', { className: 'rd-saved', role: 'group', 'aria-label': t('search.saved') },
        h('div', { className: 'rd-saved-heading' }, t('search.saved'),
          h('span', null, saved.length + ' / ' + MAX_SAVED_SEARCHES)),
        prefsStatus !== 'ready' && h('div', { className: 'rd-search-hint', role: 'status' },
          t(prefsStatus === 'loading' ? 'search.loading' : 'search.unavailable')),
        prefsStatus === 'ready' && current && !alreadySaved && (limit
          ? h('div', { className: 'rd-search-hint', role: 'status' }, limit)
          : h('button', {
              type: 'button', className: 'rd-query-action rd-save-current',
              onClick: () => change([current, ...saved]),
            }, h(Icon, { name: 'plus', size: 14 }), t('search.save'))),
        ...(prefsStatus === 'ready' ? saved : []).map((value) =>
          h('div', { className: 'rd-query-row', key: value },
            h('button', {
              type: 'button', className: 'rd-query-action', title: value,
              'aria-current': current === value, onClick: () => apply(value),
            }, h(Icon, { name: current === value ? 'check' : 'search', size: 13 }), h('span', null, value)),
            h('button', {
              type: 'button', className: 'rd-icon', title: t('search.remove', { value }),
              'aria-label': t('search.remove', { value }), onClick: () => change(saved.filter((q) => q !== value)),
            }, h(Icon, { name: 'close', size: 13 })),
          ),
        ),
        prefsStatus === 'ready' && !saved.length && h('div', { className: 'rd-search-hint' }, t('search.hint')),
        h('div', { className: 'rd-search-examples' },
          ...['ext:pdf -draft', 'is:pinned', 'is:present'].map((value) =>
            h('button', { key: value, type: 'button', className: 'rd-chip', onClick: () => apply(value) }, value))),
      ),
    )
  }

  function Character({ avatar, size = 20 }) {
    if (avatar?.kind === 'image') return h('img', { src: avatar.value, alt: '', className: 'rd-avatar-image' })
    if (avatar?.kind === 'emoji') return h('span', { className: 'rd-avatar-emoji', 'aria-hidden': 'true' }, avatar.value)
    return h(Icon, { name: 'stack', size })
  }

  function useFocusTrap(containerRef, active) {
    React.useEffect(() => {
      if (!active) return undefined
      const onKey = (event) => {
        if (event.key !== 'Tab') return
        const node = containerRef.current
        if (!node) return
        const focusable = [...node.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')]
          .filter((el) => el.offsetParent !== null)
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && (document.activeElement === first || !node.contains(document.activeElement))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
      window.addEventListener('keydown', onKey, true)
      return () => window.removeEventListener('keydown', onKey, true)
    }, [containerRef, active])
  }

  function CommandPaletteModal({ commands, items, resolvedTheme, glassDisabled, t, onClose, onSelectFile }) {
    const [text, setText] = React.useState('')
    const [activeIdx, setActiveIdx] = React.useState(0)
    const inputRef = React.useRef(null)
    const dialogRef = React.useRef(null)
    useFocusTrap(dialogRef, true)

    React.useEffect(() => {
      const prev = document.activeElement
      inputRef.current?.focus()
      return () => { if (prev?.isConnected) prev.focus?.() }
    }, [])

    const q = text.trim().toLowerCase()
    const matchedCmds = commands.filter((c) => !q || `${c.label} ${c.keywords || ''}`.toLowerCase().includes(q))
    const matchedFiles = q
      ? items.filter((item) => `${item.name} ${item.rootLabel || ''} ${item.description || ''}`.toLowerCase().includes(q)).slice(0, 12)
      : items.slice(0, 6)
    const flat = [
      ...matchedCmds.map((c) => ({ kind: 'cmd', key: `c-${c.id}`, ...c })),
      ...matchedFiles.map((f) => ({ kind: 'file', key: `f-${f.path}`, item: f })),
    ]

    React.useEffect(() => setActiveIdx(0), [text])
    React.useEffect(() => {
      const active = dialogRef.current?.querySelector('.rd-palette-item[data-active="true"]')
      active?.scrollIntoView?.({ block: 'nearest' })
    }, [activeIdx, text])

    const runEntry = (entry) => {
      if (!entry) return
      onClose()
      if (entry.kind === 'cmd') entry.run()
      else onSelectFile(entry.item)
    }

    return h(
      'div',
      { className: 'rd-editor-backdrop', onPointerDown: (e) => { if (e.target === e.currentTarget) onClose() } },
      h(
        GlassSurface,
        {
          variant: 'pane',
          theme: resolvedTheme,
          glassDisabled,
          className: 'rd-palette',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': t('palette.title'),
          ref: dialogRef,
        },
        h(
          'div',
          { className: 'rd-palette-input-wrap' },
          h(Icon, { name: 'search', size: 15 }),
          h('input', {
            ref: inputRef,
            type: 'text',
            className: 'rd-palette-input',
            value: text,
            placeholder: t('palette.placeholder'),
            onChange: (e) => setText(e.target.value),
            onKeyDown: (e) => {
              if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose() }
              else if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx((i) => Math.min(Math.max(0, flat.length - 1), i + 1)) }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx((i) => Math.max(0, i - 1)) }
              else if (e.key === 'Enter') { e.preventDefault(); runEntry(flat[activeIdx]) }
            },
          }),
          h('button', { type: 'button', className: 'rd-icon', 'aria-label': t('close'), onClick: onClose }, h(Icon, { name: 'close', size: 14 })),
        ),
        h(
          'div',
          { className: 'rd-palette-list', role: 'listbox' },
          flat.length === 0
            ? h('div', { className: 'rd-empty' }, h('span', { className: 'rd-empty-hint' }, t('palette.empty')))
            : [
                matchedCmds.length > 0 ? h('div', { key: 'sec-c', className: 'rd-palette-sec' }, t('palette.sectionActions')) : null,
                ...matchedCmds.map((c, idx) =>
                  h(
                    'button',
                    {
                      key: `c-${c.id}`,
                      type: 'button',
                      className: 'rd-palette-item',
                      'data-active': activeIdx === idx,
                      onMouseEnter: () => setActiveIdx(idx),
                      onClick: () => runEntry(flat[idx]),
                    },
                    h('span', null, c.label),
                    c.shortcut ? h('span', { className: 'rd-palette-sub' }, c.shortcut) : null,
                  ),
                ),
                matchedFiles.length > 0 ? h('div', { key: 'sec-f', className: 'rd-palette-sec' }, t('palette.sectionFiles')) : null,
                ...matchedFiles.map((item, fi) => {
                  const idx = matchedCmds.length + fi
                  return h(
                    'button',
                    {
                      key: `f-${item.path}`,
                      type: 'button',
                      className: 'rd-palette-item',
                      'data-active': activeIdx === idx,
                      onMouseEnter: () => setActiveIdx(idx),
                      onClick: () => runEntry(flat[idx]),
                    },
                    h('span', null, item.name),
                    h('span', { className: 'rd-palette-sub' }, item.rootLabel || KIND_CODE[item.kind] || ''),
                  )
                }),
              ],
        ),
        h('div', { className: 'rd-palette-foot' }, h('span', null, t('palette.hint'))),
      ),
    )
  }

  function WorkspaceToolsModal({
    initialTab = 'duplicates',
    transport,
    resolvedTheme,
    glassDisabled,
    activeLang,
    nowTick,
    t,
    onClose,
    onPreviewFile,
    onTrashCopy,
    onUndoDone,
    onCopy,
  }) {
    const [tab, setTab] = React.useState(initialTab)
    const [dupState, setDupState] = React.useState({ status: 'idle', data: null, error: null })
    const [histState, setHistState] = React.useState({ status: 'idle', entries: [], error: null, busyId: null })
    const [diagState, setDiagState] = React.useState({ status: 'idle', data: null, error: null })
    const dialogRef = React.useRef(null)
    useFocusTrap(dialogRef, true)

    React.useEffect(() => {
      const prev = document.activeElement
      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose() }
      }
      window.addEventListener('keydown', onKey, true)
      dialogRef.current?.querySelector('button')?.focus()
      return () => {
        window.removeEventListener('keydown', onKey, true)
        if (prev?.isConnected) prev.focus?.()
      }
    }, [onClose])

    const runDupScan = React.useCallback(async () => {
      if (typeof transport.findDuplicates !== 'function') return
      setDupState({ status: 'loading', data: null, error: null })
      try {
        setDupState({ status: 'ready', data: await transport.findDuplicates(), error: null })
      } catch (err) {
        setDupState({ status: 'error', data: null, error: err instanceof Error ? err.message : String(err) })
      }
    }, [transport])

    const loadHistory = React.useCallback(async () => {
      if (typeof transport.getHistory !== 'function') return
      setHistState((s) => ({ ...s, status: 'loading', error: null }))
      try {
        const res = await transport.getHistory()
        setHistState({ status: 'ready', entries: res?.entries || [], error: null, busyId: null })
      } catch (err) {
        setHistState({ status: 'error', entries: [], error: err instanceof Error ? err.message : String(err), busyId: null })
      }
    }, [transport])

    const loadDiagnostics = React.useCallback(async () => {
      if (typeof transport.getDiagnostics !== 'function') return
      setDiagState({ status: 'loading', data: null, error: null })
      try {
        setDiagState({ status: 'ready', data: await transport.getDiagnostics(), error: null })
      } catch (err) {
        setDiagState({ status: 'error', data: null, error: err instanceof Error ? err.message : String(err) })
      }
    }, [transport])

    React.useEffect(() => {
      if (tab === 'duplicates' && dupState.status === 'idle') void runDupScan()
      if (tab === 'history' && histState.status === 'idle') void loadHistory()
      if (tab === 'diagnostics' && diagState.status === 'idle') void loadDiagnostics()
    }, [tab, dupState.status, histState.status, diagState.status, runDupScan, loadHistory, loadDiagnostics])

    const undoEntry = async (entry) => {
      if (typeof transport.undoRename !== 'function') return
      setHistState((s) => ({ ...s, busyId: entry.id }))
      try {
        await transport.undoRename(entry.id)
        onUndoDone?.()
        await loadHistory()
      } catch (err) {
        setHistState((s) => ({ ...s, busyId: null, error: err instanceof Error ? err.message : String(err) }))
      }
    }

    const tabs = [
      ...(typeof transport.findDuplicates === 'function' ? [{ value: 'duplicates', label: t('tools.duplicates') }] : []),
      ...(typeof transport.getHistory === 'function' ? [{ value: 'history', label: t('tools.history') }] : []),
      ...(typeof transport.getDiagnostics === 'function' ? [{ value: 'diagnostics', label: t('tools.diagnostics') }] : []),
    ]

    return h(
      'div',
      { className: 'rd-editor-backdrop', onPointerDown: (e) => { if (e.target === e.currentTarget) onClose() } },
      h(
        GlassSurface,
        {
          variant: 'pane',
          theme: resolvedTheme,
          glassDisabled,
          className: 'rd-editor',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': t('tools.title'),
          ref: dialogRef,
        },
        h('div', { className: 'rd-editor-cap', 'aria-hidden': 'true' }),
        h(
          'header',
          { className: 'rd-editor-head' },
          h('span', { className: 'rd-editor-orb' }, h(Icon, { name: 'wrench', size: 19 })),
          h('div', { className: 'rd-editor-heading' }, h('h2', null, t('tools.title')), h('p', null, t('tools.subtitle'))),
          h('button', { type: 'button', className: 'rd-editor-icon', 'aria-label': t('close'), onClick: onClose }, h(Icon, { name: 'close', size: 14 })),
        ),
        tabs.length > 0
          ? h(
              'div',
              { className: 'rd-editor-navigation' },
              h(GlassSegmentedTabs, {
                role: 'tablist',
                'aria-label': t('tools.title'),
                size: 'sm',
                glassDisabled,
                value: tab,
                onValueChange: setTab,
                options: tabs,
              }),
            )
          : null,
        h(
          'div',
          { className: 'rd-editor-body' },
          tab === 'duplicates'
            ? dupState.status === 'loading'
              ? h('div', { className: 'rd-editor-loading' }, h('span', { className: 'rd-spinner' }), t('loading'))
              : dupState.status === 'error'
                ? h('div', { className: 'rd-editor-loading' }, dupState.error)
                : !dupState.data || dupState.data.groups.length === 0
                  ? h('div', { className: 'rd-editor-loading' }, t('tools.dupEmpty'))
                  : h(
                      'div',
                      { className: 'rd-editor-cards' },
                      h('p', { className: 'rd-editor-note' }, t(dupState.data.groups.length === 1 ? 'tools.dupSummaryOne' : 'tools.dupSummary', { groups: dupState.data.groups.length, waste: formatBytes(dupState.data.wastedBytes) || '0 B' }), ' · ', t('tools.keepHint')),
                      ...dupState.data.groups.map((group) =>
                        h(
                          'div',
                          { key: group.id, className: 'rd-editor-card' },
                          h('div', { className: 'rd-editor-intro' }, h('h3', null, `${group.files.length}× · ${formatBytes(group.bytes)}`)),
                          h(
                            'div',
                            { className: 'rd-editor-cards' },
                            ...group.files.map((f, idx) =>
                              h(
                                'div',
                                { key: f.path, className: 'rd-tool-row' },
                                h(
                                  'div',
                                  { className: 'rd-tool-main' },
                                  h('span', { className: 'rd-tool-title' }, f.name, idx === 0 ? h('span', { className: 'rd-keep-badge' }, t('tools.keep')) : null),
                                  h('span', { className: 'rd-tool-sub' }, middleEllipsis(f.path, 56)),
                                ),
                                h('button', { type: 'button', className: 'rd-link', onClick: () => { onClose(); onPreviewFile(f) } }, t('preview')),
                                idx > 0 && f.deleteToken
                                  ? h('button', { type: 'button', className: 'rd-link rd-danger-link', onClick: async () => { await onTrashCopy(f); void runDupScan() } }, t('tools.trashDup'))
                                  : null,
                              ),
                            ),
                          ),
                        ),
                      ),
                    )
            : tab === 'history'
              ? histState.status === 'loading'
                ? h('div', { className: 'rd-editor-loading' }, h('span', { className: 'rd-spinner' }))
                : histState.entries.length === 0
                  ? h('div', { className: 'rd-editor-loading' }, t('tools.historyEmpty'))
                  : h(
                      'div',
                      { className: 'rd-editor-cards' },
                      ...histState.entries.map((entry) =>
                        h(
                          'div',
                          { key: entry.id, className: 'rd-tool-row' },
                          h(
                            'div',
                            { className: 'rd-tool-main' },
                            h(
                              'span',
                              { className: 'rd-tool-title' },
                              entry.action === 'rename'
                                ? `${t('tools.renamed')}: ${entry.oldName || '?'} → ${entry.name}`
                                : `${t('tools.trashed')}: ${entry.name}`,
                            ),
                            h('span', { className: 'rd-tool-sub' }, relativeTime(entry.at, nowTick, activeLang), ' · ', middleEllipsis(entry.path, 52)),
                          ),
                          entry.action === 'rename'
                            ? entry.undone
                              ? h('span', { className: 'rd-tool-sub' }, t('tools.undone'))
                              : h('button', { type: 'button', className: 'rd-link', disabled: histState.busyId === entry.id, onClick: () => void undoEntry(entry) }, t('tools.undo'))
                            : null,
                        ),
                      ),
                    )
              : diagState.status === 'loading'
                ? h('div', { className: 'rd-editor-loading' }, h('span', { className: 'rd-spinner' }))
                : diagState.data
                  ? h(
                      React.Fragment,
                      null,
                      h(
                        'div',
                        { className: 'rd-diag-grid' },
                        h('div', { className: 'rd-diag-kv' }, h('span', { className: 'rd-diag-k' }, 'Node'), h('span', { className: 'rd-diag-v' }, `${diagState.data.nodeVersion} (${diagState.data.platform}/${diagState.data.arch})`)),
                        h('div', { className: 'rd-diag-kv' }, h('span', { className: 'rd-diag-k' }, t('tools.trashBackend')), h('span', { className: 'rd-diag-v' }, diagState.data.trashBackend)),
                        h('div', { className: 'rd-diag-kv' }, h('span', { className: 'rd-diag-k' }, t('tools.rootsOk')), h('span', { className: 'rd-diag-v' }, `${diagState.data.roots.filter((r) => r.available).length} / ${diagState.data.roots.length}`)),
                        h('div', { className: 'rd-diag-kv is-wide' }, h('span', { className: 'rd-diag-k' }, t('tools.stores')), h('div', { className: 'rd-store-pills' }, ...Object.entries(diagState.data.stores || {}).map(([k, v]) => h('span', { key: k, className: 'rd-store-pill' }, `${k}: `, h('span', { className: v?.ok ? 'rd-ok-pill' : 'rd-err-pill' }, v?.ok ? 'OK' : 'ERR'))))),
                      ),
                      h(
                        'div',
                        { className: 'rd-editor-cards' },
                        ...diagState.data.roots.map((r) =>
                          h(
                            'div',
                            { key: r.path, className: 'rd-tool-row' },
                            h('div', { className: 'rd-tool-main' }, h('span', { className: 'rd-tool-title' }, r.label), h('span', { className: 'rd-tool-sub' }, r.path)),
                            h('span', { className: r.available ? 'rd-ok-pill' : 'rd-err-pill' }, r.available ? 'OK' : 'MISSING'),
                          ),
                        ),
                      ),
                    )
                  : h('div', { className: 'rd-editor-loading' }, diagState.error || '—'),
        ),
        h(
          'footer',
          { className: 'rd-editor-footer' },
          tab === 'duplicates'
            ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void runDupScan() }, t('tools.scanDup'))
            : null,
          tab === 'diagnostics' && diagState.data
            ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void onCopy(JSON.stringify(diagState.data, null, 2), 'tools.diagCopied') }, t('tools.copyDiag'))
            : null,
          h(GlassButton, { variant: 'tinted', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: onClose }, t('close')),
        ),
      ),
    )
  }

  function OrganizerEditorModal({
    initialTab,
    items,
    transport,
    activeLang,
    resolvedTheme,
    glassDisabled,
    t,
    onClose,
    onSaved,
  }) {
    const [tab, setTab] = React.useState(initialTab)
    const [data, setData] = React.useState(null)
    const [draft, setDraft] = React.useState(blankOrganizer)
    const [phase, setPhase] = React.useState('loading')
    const [error, setError] = React.useState(null)
    const [newPath, setNewPath] = React.useState('')
    const dialogRef = React.useRef(null)
    const alive = React.useRef(true)
    const busy = phase === 'saving'
    const clone = (value) => JSON.parse(JSON.stringify(value))
    useFocusTrap(dialogRef, true)

    const load = async () => {
      setPhase('loading')
      setError(null)
      try {
        const value = await transport.getOrganizer()
        if (!value?.preferences) throw new Error('organizer.loadError')
        if (!alive.current) return
        setData(value)
        setDraft(clone(value.preferences))
        setNewPath('')
        setPhase('ready')
      } catch {
        if (alive.current) {
          setError(t('organizer.loadError'))
          setPhase('error')
        }
      }
    }

    React.useEffect(() => {
      alive.current = true
      void load()
      return () => { alive.current = false }
    }, [])

    React.useEffect(() => {
      const previous = document.activeElement
      dialogRef.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus()
      return () => {
        if (previous?.isConnected) previous.focus?.()
      }
    }, [])

    const dirty = Boolean(
      data &&
      (JSON.stringify(stripEditorTempFields(data.preferences)) !== JSON.stringify(stripEditorTempFields(draft)) ||
        Boolean(newPath.trim())),
    )

    const requestClose = React.useCallback(() => {
      if (busy) return
      if (dirty && typeof window !== 'undefined' && typeof window.confirm === 'function') {
        if (!window.confirm(t('organizer.discardConfirm'))) return
      }
      onClose()
    }, [busy, dirty, onClose, t])

    React.useEffect(() => {
      const key = (event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          event.preventDefault()
          requestClose()
        }
      }
      window.addEventListener('keydown', key, true)
      return () => window.removeEventListener('keydown', key, true)
    }, [requestClose])

    const edit = (action) => setDraft((current) => { const next = clone(current); action(next); return next })
    const setName = (id, label) => edit((next) => {
      next.categories.names = next.categories.names.filter((item) => item.id !== id).concat({ id, label })
      const custom = next.categories.custom.find((item) => item.id === id)
      if (custom) custom.name = label
    })
    const setDirectoryName = (path, label) => edit((next) => {
      next.directories.names = next.directories.names.filter((item) => item.path !== path).concat({ path, label })
    })
    const addPath = () => {
      const path = newPath.trim()
      if (!path) return
      edit((next) => { if (!next.directories.extra.includes(path)) next.directories.extra.push(path) })
      setNewPath('')
      setError(null)
    }
    const save = async () => {
      if (phase !== 'ready' || !data) return
      const preferences = stripEditorTempFields(draft)
      if (newPath.trim() && !preferences.directories.extra.includes(newPath.trim())) {
        preferences.directories.extra.push(newPath.trim())
      }
      setPhase('saving')
      setError(null)
      try {
        const value = await transport.saveOrganizer(preferences, data.revision)
        await onSaved(value)
        if (alive.current) onClose()
      } catch (err) {
        if (!alive.current) return
        const code = err?.code || ''
        const key =
          code === 'organizer-conflict'
            ? 'organizer.conflict'
            : ['directory-unavailable', 'invalid-directory'].includes(code)
              ? 'organizer.directoryError'
              : ['invalid-category', 'empty-category-rule', 'invalid-extension'].includes(code)
                ? 'organizer.ruleError'
                : 'organizer.saveError'
        setError(t(key, { path: err?.path || '' }))
        setPhase('ready')
      }
    }

    const editorFilters = categoryFilters(items, draft, activeLang, true)
    const ranks = new Map(draft.directories.order.map((path, index) => [path, index]))
    const known = new Map((data?.directories || []).map((root) => [root.path, root]))
    const roots = [
      ...(data?.directories || []).filter((root) => root.source !== 'manual'),
      ...draft.directories.extra.map(
        (path) =>
          known.get(path) || {
            path,
            label: path.split(/[/\\]/).filter(Boolean).pop() || path,
            source: 'manual',
            available: true,
          },
      ),
    ]
      .filter((root, index, all) => all.findIndex((item) => item.path === root.path) === index)
      .sort((a, b) => (ranks.get(a.path) ?? 100000) - (ranks.get(b.path) ?? 100000))
    const reorderCategory = (id, delta) => edit((next) => {
      next.categories.order = movedEntry(editorFilters.map((filter) => filter.key), id, delta)
    })
    const reorderDirectory = (path, delta) => edit((next) => {
      next.directories.order = movedEntry(roots.map((root) => root.path), path, delta)
    })
    const iconButton = (name, label, action, disabled = false) =>
      h('button', { type: 'button', className: 'rd-editor-icon', title: label, 'aria-label': label, disabled: busy || disabled, onClick: action }, h(Icon, { name, size: 14 }))

    return h(
      'div',
      { className: 'rd-editor-backdrop', onPointerDown: (event) => { if (event.target === event.currentTarget) requestClose() } },
      h(
        GlassSurface,
        {
          variant: 'pane',
          theme: resolvedTheme,
          glassDisabled,
          className: 'rd-editor',
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'rd-organizer-title',
          ref: dialogRef,
        },
        h('div', { className: 'rd-editor-cap', 'aria-hidden': 'true' }),
        h(
          'header',
          { className: 'rd-editor-head' },
          h('span', { className: 'rd-editor-orb' }, h(Icon, { name: 'stack', size: 20 })),
          h('div', { className: 'rd-editor-heading' }, h('h2', { id: 'rd-organizer-title' }, t('organizer.title')), h('p', null, t('organizer.subtitle'))),
          iconButton('close', t('close'), requestClose),
        ),
        h(
          'div',
          { className: 'rd-editor-navigation' },
          h(GlassSegmentedTabs, {
            role: 'tablist',
            'aria-label': t('organizer.title'),
            size: 'sm',
            glassDisabled,
            value: tab,
            onValueChange: (next) => { if (!busy) setTab(next) },
            options: [
              { value: 'categories', label: t('organizer.categories'), id: 'rd-org-tab-categories', 'aria-controls': 'rd-org-panel' },
              { value: 'directories', label: t('organizer.directories'), id: 'rd-org-tab-directories', 'aria-controls': 'rd-org-panel' },
            ],
          }),
          h('span', { className: 'rd-editor-auto' }, h(Icon, { name: 'spark', size: 12 }), t('organizer.autoOn')),
        ),
        h(
          'div',
          { className: 'rd-editor-body', id: 'rd-org-panel', role: 'tabpanel', 'aria-labelledby': `rd-org-tab-${tab}`, 'aria-busy': busy },
          phase === 'loading'
            ? h('div', { className: 'rd-editor-loading', role: 'status' }, h('span', { className: 'rd-spinner' }), t('organizer.loading'))
            : !data
              ? h(
                  'div',
                  { className: 'rd-editor-loading', role: 'alert' },
                  error,
                  h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: load }, t('retry')),
                )
              : tab === 'categories'
                ? h(
                    React.Fragment,
                    null,
                    h('div', { className: 'rd-editor-intro' }, h('h3', null, t('organizer.autoCategories')), h('p', null, t('organizer.categoryHint'))),
                    h(
                      'div',
                      { className: 'rd-editor-cards' },
                      editorFilters.map((filter, index) => {
                        const name = draft.categories.names.find((item) => item.id === filter.key)?.label ?? filter.label
                        return h(
                          'div',
                          { className: 'rd-editor-card', key: filter.key },
                          h(
                            'div',
                            { className: 'rd-editor-card-row' },
                            h('span', { className: 'rd-editor-type', style: { '--rd-hue': KIND_COLOR[filter.key] || KIND_COLOR.other } }, filter.custom ? '＋' : KIND_CODE[filter.key] || 'ALL'),
                            h(
                              'div',
                              { className: 'rd-editor-card-main' },
                              h('input', { type: 'text', className: 'rd-editor-name', maxLength: 48, disabled: busy, value: name, 'aria-label': `${t('organizer.categoryName')} — ${filter.key}`, onChange: (event) => setName(filter.key, event.target.value) }),
                              h('span', { className: 'rd-editor-caption' }, t(filter.custom ? 'organizer.custom' : 'organizer.automatic'), ' · ', t('footer.count', { n: filter.count })),
                            ),
                            h(
                              'div',
                              { className: 'rd-editor-toggle-label' },
                              h(GlassSwitch, {
                                size: 'sm',
                                glassDisabled,
                                disabled: busy || filter.key === 'all',
                                checked: !draft.categories.hidden.includes(filter.key),
                                'aria-label': `${t('organizer.showCategory')} — ${filter.key}`,
                                onChange: (checked) =>
                                  edit((next) => {
                                    next.categories.hidden = next.categories.hidden.filter((id) => id !== filter.key)
                                    if (!checked) next.categories.hidden.push(filter.key)
                                  }),
                              }),
                            ),
                            h(
                              'div',
                              { className: 'rd-editor-order' },
                              iconButton('up', `${t('organizer.up')} — ${filter.key}`, () => reorderCategory(filter.key, -1), index === 0),
                              iconButton('chevronDown', `${t('organizer.down')} — ${filter.key}`, () => reorderCategory(filter.key, 1), index === editorFilters.length - 1),
                            ),
                          ),
                          filter.custom
                            ? h(
                                'div',
                                { className: 'rd-editor-rules' },
                                h(
                                  'label',
                                  null,
                                  t('organizer.extensions'),
                                  h('input', {
                                    type: 'text',
                                    className: 'rd-editor-field',
                                    disabled: busy,
                                    value: filter.custom.extensionsText ?? filter.custom.extensions.join(', '),
                                    placeholder: 'pdf, docx',
                                    onChange: (event) =>
                                      edit((next) => {
                                        const custom = next.categories.custom.find((item) => item.id === filter.key)
                                        custom.extensionsText = event.target.value
                                        custom.extensions = event.target.value.split(/[,，\s]+/).map((ext) => ext.replace(/^\./, '').toLowerCase()).filter(Boolean)
                                      }),
                                  }),
                                ),
                                h(
                                  'label',
                                  null,
                                  t('organizer.contains'),
                                  h('input', {
                                    type: 'text',
                                    className: 'rd-editor-field',
                                    disabled: busy,
                                    value: filter.custom.contains,
                                    maxLength: 120,
                                    onChange: (event) => edit((next) => { next.categories.custom.find((item) => item.id === filter.key).contains = event.target.value }),
                                  }),
                                ),
                                h(
                                  'button',
                                  {
                                    type: 'button',
                                    className: 'rd-link',
                                    disabled: busy,
                                    onClick: () =>
                                      edit((next) => {
                                        next.categories.custom = next.categories.custom.filter((item) => item.id !== filter.key)
                                        next.categories.names = next.categories.names.filter((item) => item.id !== filter.key)
                                        next.categories.order = next.categories.order.filter((id) => id !== filter.key)
                                        next.categories.hidden = next.categories.hidden.filter((id) => id !== filter.key)
                                      }),
                                  },
                                  t('organizer.removeCategory'),
                                ),
                              )
                            : null,
                        )
                      }),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'rd-editor-add',
                        disabled: busy,
                        onClick: () =>
                          edit((next) => {
                            next.categories.custom.push({
                              id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
                              name: t('organizer.newCategory'),
                              extensions: ['pdf'],
                              contains: '',
                            })
                          }),
                      },
                      '+ ',
                      t('organizer.addCategory'),
                    ),
                  )
                : h(
                    React.Fragment,
                    null,
                    h('div', { className: 'rd-editor-intro' }, h('h3', null, t('organizer.autoDirectories')), h('p', null, t('organizer.directoryHint'))),
                    h(
                      'div',
                      { className: 'rd-editor-cards' },
                      roots.map((root, index) => {
                        const name = draft.directories.names.find((item) => item.path === root.path)?.label ?? root.autoLabel ?? root.label
                        const inherited = draft.directories.disabled.some((path) => path !== root.path && inDirectory({ path: root.path }, path))
                        const enabled = !root.profileBlocked && !inherited && !draft.directories.disabled.includes(root.path)
                        return h(
                          'div',
                          { className: 'rd-editor-card', key: root.path },
                          h(
                            'div',
                            { className: 'rd-editor-card-row' },
                            h('span', { className: 'rd-editor-type' }, h(Icon, { name: 'folder', size: 17 })),
                            h(
                              'div',
                              { className: 'rd-editor-card-main' },
                              h('input', { type: 'text', className: 'rd-editor-name', maxLength: 64, disabled: busy, value: name, 'aria-label': `${t('organizer.directoryName')} — ${root.path}`, onChange: (event) => setDirectoryName(root.path, event.target.value) }),
                              h('span', { className: 'rd-editor-caption' }, t(root.source === 'manual' ? 'organizer.manual' : 'organizer.automatic'), root.available === false ? ` · ${t('organizer.unavailable')}` : '', inherited ? ` · ${t('organizer.parentDisabled')}` : ''),
                            ),
                            h(
                              'div',
                              { className: 'rd-editor-toggle-label' },
                              h(GlassSwitch, {
                                size: 'sm',
                                glassDisabled,
                                disabled: busy || inherited || root.profileBlocked,
                                checked: enabled,
                                'aria-label': `${t('organizer.collect')} — ${name}`,
                                onChange: (checked) =>
                                  edit((next) => {
                                    next.directories.disabled = next.directories.disabled.filter((path) => path !== root.path)
                                    if (!checked) next.directories.disabled.push(root.path)
                                  }),
                              }),
                            ),
                            h(
                              'div',
                              { className: 'rd-editor-order' },
                              iconButton('up', `${t('organizer.up')} — ${root.path}`, () => reorderDirectory(root.path, -1), index === 0),
                              iconButton('chevronDown', `${t('organizer.down')} — ${root.path}`, () => reorderDirectory(root.path, 1), index === roots.length - 1),
                            ),
                          ),
                          h('p', { className: 'rd-editor-path' }, root.path),
                          root.source === 'manual'
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'rd-link',
                                  disabled: busy,
                                  onClick: () =>
                                    edit((next) => {
                                      next.directories.extra = next.directories.extra.filter((path) => path !== root.path)
                                      next.directories.names = next.directories.names.filter((item) => item.path !== root.path)
                                      next.directories.disabled = next.directories.disabled.filter((path) => path !== root.path)
                                    }),
                                },
                                t('organizer.removeDirectory'),
                              )
                            : null,
                        )
                      }),
                    ),
                    roots.length === 0 ? h('p', { className: 'rd-editor-note' }, t('organizer.noDirectories')) : null,
                    h(
                      'label',
                      { className: 'rd-editor-path-add' },
                      t('organizer.addDirectory'),
                      h(
                        'span',
                        { className: 'rd-editor-path-form' },
                        h('input', {
                          type: 'text',
                          className: 'rd-editor-field',
                          disabled: busy,
                          value: newPath,
                          placeholder: t('organizer.directoryPlaceholder'),
                          onChange: (event) => setNewPath(event.target.value),
                          onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); addPath() } },
                        }),
                        h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, disabled: busy || !newPath.trim(), onClick: addPath }, t('organizer.add')),
                      ),
                    ),
                    h('p', { className: 'rd-editor-note' }, t('organizer.filesSafe')),
                  ),
        ),
        error && data ? h('div', { className: 'rd-editor-error', role: 'alert' }, error, h('button', { type: 'button', className: 'rd-link', disabled: busy, onClick: load }, t('organizer.reload'))) : null,
        h(
          'footer',
          { className: 'rd-editor-footer' },
          h('span', { className: 'rd-editor-save-state', role: 'status' }, t(busy ? 'organizer.saving' : dirty ? 'organizer.unsaved' : 'organizer.autoHint')),
          h('button', { type: 'button', className: 'rd-link', disabled: busy || !data, onClick: () => { setDraft(blankOrganizer()); setNewPath(''); setError(null) } }, t('organizer.reset')),
          h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, disabled: busy, onClick: requestClose }, t('organizer.cancel')),
          h(
            GlassButton,
            {
              variant: 'tinted',
              size: 'sm',
              theme: resolvedTheme,
              glassDisabled,
              disabled: phase !== 'ready' || !data,
              icon: busy ? h('span', { className: 'rd-spinner sm' }) : h(Icon, { name: 'check', size: 13 }),
              onClick: save,
            },
            t(busy ? 'organizer.saving' : 'organizer.save'),
          ),
        ),
      ),
    )
  }

  return function DeliverablesPanel({
    transport,
    layout = 'embedded',
    onLayoutChange,
    hostLocale,
    theme,
    hostName,
    surfaceMode,
    maxInlineHeight,
    onLanguageChange,
    translateOverride,
    initialFilter,
    initialQuery,
    initialDirectory,
    initialMode,
    focusPath,
    refreshSignal,
  }) {
    const isFloating = layout === 'floating'

    const [snapshot, setSnapshot] = React.useState({
      status: 'idle',
      items: [],
      roots: [],
      organizer: null,
      stats: null,
      capabilities: { open: true, reveal: true },
      error: null,
      loadedAt: 0,
      refreshing: false,
    })

    const [ui, setUi] = React.useState(() =>
      normalizeUiState({
        ...(initialFilter ? { filter: initialFilter } : {}),
        ...(initialDirectory ? { directory: initialDirectory } : {}),
        ...(initialMode ? { filterMode: initialMode } : {}),
      }),
    )
    const [activeLang, setActiveLang] = React.useState(() => detectLanguage(hostLocale))
    const [systemDark, setSystemDark] = React.useState(() => {
      try {
        return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
      } catch {
        return false
      }
    })
    const [panelWidth, setPanelWidth] = React.useState(() =>
      typeof window !== 'undefined' && !isFloating ? window.innerWidth : 360,
    )
    const [organizerTab, setOrganizerTab] = React.useState(null)
    const [settingsOpen, setSettingsOpen] = React.useState(false)
    const [avatarLoading, setAvatarLoading] = React.useState(false)
    const [query, setQuery] = React.useState(() => (typeof initialQuery === 'string' ? initialQuery : ''))
    const [prefsStatus, setPrefsStatus] = React.useState('loading')
    const [preview, setPreview] = React.useState(null)
    const [previewState, setPreviewState] = React.useState({ status: 'idle', data: null, blobUrl: null, view: 'rendered', error: null })
    const [pending, setPending] = React.useState(null)
    const [deleting, setDeleting] = React.useState(null)
    const [selectionMode, setSelectionMode] = React.useState(false)
    const [selected, setSelected] = React.useState(() => new Set())
    const [attachedPaths, setAttachedPaths] = React.useState(() => new Set())
    const [batchBusy, setBatchBusy] = React.useState(false)
    const [renaming, setRenaming] = React.useState(null)
    const [heartBursts, setHeartBursts] = React.useState([])
    const [rowLimit, setRowLimit] = React.useState(ROW_BATCH)
    const [toast, setToast] = React.useState(null)
    const [weatherSnap, setWeatherSnap] = React.useState({ status: 'idle', data: null })
    const [nowTick, setNowTick] = React.useState(Date.now)
    const [position, setPosition] = React.useState(null)
    const [forward, setForward] = React.useState(null)
    const [removingForward, setRemovingForward] = React.useState(null)
    const [paletteOpen, setPaletteOpen] = React.useState(false)
    const [toolsTab, setToolsTab] = React.useState(null)
    const [ctxMenu, setCtxMenu] = React.useState(null)
    const [kbIndex, setKbIndex] = React.useState(-1)
    const [imgZoom, setImgZoom] = React.useState(1)
    const [csvSort, setCsvSort] = React.useState({ col: -1, dir: 'asc' })
    const [jsonCollapsed, setJsonCollapsed] = React.useState({})
    const [metaDraft, setMetaDraft] = React.useState({ path: '', tagInput: '', tags: [], note: '', saving: false })
    const [avatarDraft, setAvatarDraft] = React.useState('')

    const rootRef = React.useRef(null)
    const panelRef = React.useRef(null)
    const listRef = React.useRef(null)
    const chipsRef = React.useRef(null)
    const closeRef = React.useRef(null)
    const previewDialogRef = React.useRef(null)
    const settingsButtonRef = React.useRef(null)
    const avatarFileRef = React.useRef(null)
    const renameRef = React.useRef(null)
    const justStartedRenameRef = React.useRef(false)
    const dirtyPrefKeysRef = React.useRef(new Set())
    const lastFocusRefreshRef = React.useRef(0)
    const glassRafRef = React.useRef(null)
    const avatarSaveTimerRef = React.useRef(null)
    const splitDragRef = React.useRef(null)
    const forwardTokenRef = React.useRef(0)
    const followUpTimerRef = React.useRef(null)
    const followUpCountRef = React.useRef(0)
    const pendingFocusRef = React.useRef(typeof focusPath === 'string' ? focusPath : '')
    const deletingRef = React.useRef(new Set())
    const removedTokensRef = React.useRef(new Map())
    const pendingRenamesRef = React.useRef(new Map())
    const mutationVersionRef = React.useRef(0)
    const inFlightLoadRef = React.useRef(null)
    const pendingForceRef = React.useRef(false)
    const unmountedRef = React.useRef(false)
    const weatherInFlightRef = React.useRef(null)
    const weatherLastTryRef = React.useRef(0)
    const weatherSnapRef = React.useRef(weatherSnap)
    const attachedPathsRef = React.useRef(attachedPaths)
    const initialOverridesRef = React.useRef({ initialFilter, initialDirectory, initialMode })
    initialOverridesRef.current = { initialFilter, initialDirectory, initialMode }
    weatherSnapRef.current = weatherSnap
    attachedPathsRef.current = attachedPaths
    const toastTimerRef = React.useRef(null)
    const heartTimersRef = React.useRef(new Set())
    const sweepRef = React.useRef(null)
    const sweepClickRef = React.useRef(false)
    const dragStateRef = React.useRef(null)
    const resizeStateRef = React.useRef(null)
    const suppressClickRef = React.useRef(false)
    const sizeRef = React.useRef(ui.size)
    const positionRef = React.useRef(position)
    const snapshotRef = React.useRef(snapshot)
    snapshotRef.current = snapshot
    sizeRef.current = ui.size
    positionRef.current = position

    const resolvedTheme =
      ui.themeMode === 'auto'
        ? (theme === 'dark' || theme === 'light' ? theme : systemDark ? 'dark' : 'light')
        : ui.themeMode
    const glassDisabled = ui.glassStyle === 'frosted'
    const isSplitWorkbench = !isFloating && panelWidth >= 780 && surfaceMode !== 'inline'
    const floatingPanelOptics = React.useMemo(() => getFloatingPanelOptics(resolvedTheme), [resolvedTheme])

    const measureGlass = React.useCallback(() => {
      if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
        try { panelRef.current?.dispatchEvent?.(new Event('glass-measure')) } catch {}
        return
      }
      if (glassRafRef.current !== null) return
      glassRafRef.current = window.requestAnimationFrame(() => {
        glassRafRef.current = null
        try { panelRef.current?.dispatchEvent?.(new Event('glass-measure')) } catch {}
      })
    }, [])

    const t = React.useCallback(
      (key, params) => {
        if (ui.language === 'auto' && typeof translateOverride === 'function') {
          const overridden = translateOverride(key, params)
          if (typeof overridden === 'string' && overridden.length > 0) return overridden
        }
        return translate(activeLang, key, params)
      },
      [activeLang, ui.language, translateOverride],
    )

    const showToast = React.useCallback((message) => {
      setToast(message)
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
      toastTimerRef.current = window.setTimeout(() => setToast(null), TOAST_MS)
    }, [])

    React.useEffect(() => {
      if (typeof window === 'undefined' || !window.matchMedia) return undefined
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      const sync = () => setSystemDark(mq.matches)
      sync()
      mq.addEventListener?.('change', sync)
      return () => mq.removeEventListener?.('change', sync)
    }, [])

    React.useEffect(() => {
      if (isFloating || typeof document === 'undefined') return
      document.documentElement.dataset.theme = resolvedTheme
      document.documentElement.classList.toggle('dark', resolvedTheme === 'dark')
    }, [isFloating, resolvedTheme])

    React.useEffect(() => {
      const node = panelRef.current
      if (!node || isFloating || typeof ResizeObserver !== 'function') return undefined
      const measure = () => setPanelWidth(node.getBoundingClientRect().width)
      measure()
      const ro = new ResizeObserver(measure)
      ro.observe(node)
      return () => ro.disconnect()
    }, [isFloating, ui.collapsed])

    React.useEffect(() => {
      const hostLang = detectLanguage(hostLocale)
      const nextLang = ui.language === 'auto' ? hostLang : ui.language
      setActiveLang(nextLang)
      onLanguageChange?.(nextLang)
    }, [hostLocale, ui.language, onLanguageChange])

    React.useEffect(() => {
      if (typeof initialQuery === 'string' && initialQuery.length > 0) setQuery(initialQuery)
      if (typeof initialFilter === 'string' && initialFilter.length > 0) {
        setUi((current) => ({ ...current, filter: initialFilter, filterMode: 'categories' }))
      }
      if (typeof initialDirectory === 'string' && initialDirectory.length > 0) {
        setUi((current) => ({ ...current, directory: initialDirectory, filterMode: 'directories' }))
      }
      if (initialMode === 'categories' || initialMode === 'directories') {
        setUi((current) => ({ ...current, filterMode: initialMode }))
      }
      if (typeof focusPath === 'string' && focusPath.length > 0) {
        pendingFocusRef.current = focusPath
      }
    }, [initialFilter, initialQuery, initialDirectory, initialMode, focusPath])

    React.useEffect(() => {
      const target = pendingFocusRef.current
      if (!target || snapshot.items.length === 0) return
      const lower = target.toLowerCase()
      const match = snapshot.items.find((item) => item.path === target || item.path.toLowerCase() === lower)
      if (match) {
        pendingFocusRef.current = ''
        setPreview(match)
      }
    }, [snapshot.items])

    React.useEffect(() => {
      let cancelled = false
      if (typeof transport.loadUiPrefs !== 'function') {
        setPrefsStatus('ready')
        return undefined
      }
      // A save replaces the whole array. Never send it while the initial read is pending.
      setPrefsStatus('loading')
      Promise.resolve().then(() => transport.loadUiPrefs())
        .then((loaded) => {
          if (cancelled) return
          if (!loaded) {
            setPrefsStatus('error')
            return
          }
          const normalized = normalizeUiState(loaded)
          const overrides = initialOverridesRef.current
          setUi((current) => {
            const merged = { ...normalized }
            for (const key of dirtyPrefKeysRef.current) {
              merged[key] = current[key]
            }
            return {
              ...merged,
              ...(overrides.initialFilter ? { filter: overrides.initialFilter, filterMode: 'categories' } : {}),
              ...(overrides.initialDirectory ? { directory: overrides.initialDirectory, filterMode: 'directories' } : {}),
              ...(overrides.initialMode ? { filterMode: overrides.initialMode } : {}),
              collapsed: isFloating ? merged.collapsed : false,
            }
          })
          setPrefsStatus('ready')
          if (normalized.avatar?.kind === 'emoji') setAvatarDraft(normalized.avatar.value)
          if (normalized.right !== null && normalized.top !== null && !dirtyPrefKeysRef.current.has('right') && !dirtyPrefKeysRef.current.has('top')) {
            setPosition({ right: normalized.right, top: normalized.top })
          }
        })
        .catch(() => { if (!cancelled) setPrefsStatus('error') })
      return () => { cancelled = true }
    }, [transport, isFloating])

    const loadList = React.useCallback(async (force = false) => {
      if (inFlightLoadRef.current) {
        if (!force) return inFlightLoadRef.current
        pendingForceRef.current = true
        return inFlightLoadRef.current.then(() => {
          if (pendingForceRef.current && !unmountedRef.current) return loadList(true)
          return undefined
        })
      }
      pendingForceRef.current = false
      if (unmountedRef.current) return undefined
      setSnapshot((prev) =>
        prev.items.length > 0
          ? { ...prev, refreshing: true }
          : { ...prev, status: 'loading', refreshing: false, error: null },
      )
      const loadVersion = mutationVersionRef.current
      const promise = (async () => {
        try {
          const payload = await transport.list({ force })
          if (unmountedRef.current) return
          const incoming = Array.isArray(payload?.items) ? payload.items : []
          const removedTokens = removedTokensRef.current
          const pendingRenames = pendingRenamesRef.current
          const items = incoming.filter(
            (item) =>
              !removedTokens.has(item.path) ||
              (typeof item.deleteToken === 'string' && item.deleteToken !== removedTokens.get(item.path)),
          )
          for (const [path, update] of pendingRenames) {
            if (update.version <= loadVersion) {
              pendingRenames.delete(path)
              continue
            }
            if (
              !items.some((item) => item.path === update.item.path) &&
              removedTokens.get(update.item.path) !== update.item.deleteToken
            ) {
              items.push(update.item)
            }
          }
          const stats = payload?.stats ? { ...payload.stats, shown: items.length } : null
          setSnapshot((prev) => {
            const nextRoots = loadVersion < mutationVersionRef.current ? prev.roots : payload?.roots || payload?.organizer?.directories || []
            const nextOrg = loadVersion < mutationVersionRef.current ? prev.organizer : payload?.organizer || null
            const sameItems =
              prev.status === 'ready' &&
              prev.items.length === items.length &&
              prev.organizer?.revision === nextOrg?.revision &&
              prev.stats?.presentPending === stats?.presentPending &&
              prev.items.every((old, idx) => {
                const cur = items[idx]
                return cur && old.path === cur.path && old.mtime === cur.mtime && old.bytes === cur.bytes && old.origin === cur.origin && old.deleteToken === cur.deleteToken && old.note === cur.note && JSON.stringify(old.tags || []) === JSON.stringify(cur.tags || [])
              })
            if (sameItems) return prev.refreshing ? { ...prev, refreshing: false } : prev
            return {
              status: 'ready',
              items,
              stats,
              roots: nextRoots,
              organizer: nextOrg,
              capabilities: payload?.capabilities ?? { open: true, reveal: true },
              error: null,
              loadedAt: Date.now(),
              refreshing: false,
            }
          })
          if (stats?.presentPending === true) {
            if (followUpTimerRef.current === null && followUpCountRef.current < 8) {
              const delay = followUpCountRef.current === 0 ? 1200 : Math.min(6000, 1200 * (followUpCountRef.current + 1))
              followUpTimerRef.current = window.setTimeout(() => {
                followUpTimerRef.current = null
                followUpCountRef.current += 1
                void loadList()
              }, delay)
            }
          } else {
            followUpCountRef.current = 0
            if (followUpTimerRef.current !== null) {
              window.clearTimeout(followUpTimerRef.current)
              followUpTimerRef.current = null
            }
          }
        } catch (err) {
          if (unmountedRef.current) return
          setSnapshot((prev) => ({
            ...prev,
            status: prev.items.length > 0 ? 'ready' : 'error',
            error: err instanceof Error ? err.message : String(err),
            refreshing: false,
          }))
        } finally {
          inFlightLoadRef.current = null
        }
      })()
      inFlightLoadRef.current = promise
      return promise
    }, [transport])

    React.useEffect(() => {
      void loadList()
    }, [loadList, refreshSignal])

    React.useEffect(() => {
      let timer = null
      let disposed = false
      const schedule = () => {
        if (disposed) return
        timer = window.setTimeout(() => {
          if (typeof document === 'undefined' || document.visibilityState !== 'hidden') {
            void loadList()
          }
          schedule()
        }, isFloating && ui.collapsed ? COLLAPSED_POLL_MS : POLL_MS)
      }
      schedule()
      const onFocus = () => {
        const now = Date.now()
        if (now - lastFocusRefreshRef.current < 5000) return
        lastFocusRefreshRef.current = now
        void loadList()
      }
      const onVisible = () => {
        if (document.visibilityState === 'visible') {
          const now = Date.now()
          if (now - lastFocusRefreshRef.current < 5000) return
          lastFocusRefreshRef.current = now
          void loadList()
        }
      }
      window.addEventListener('focus', onFocus)
      document.addEventListener('visibilitychange', onVisible)
      return () => {
        disposed = true
        if (timer !== null) window.clearTimeout(timer)
        window.removeEventListener('focus', onFocus)
        document.removeEventListener('visibilitychange', onVisible)
      }
    }, [loadList, isFloating, ui.collapsed])

    const loadWeather = React.useCallback(async (force = false) => {
      if (typeof transport.getWeather !== 'function') return
      if (weatherInFlightRef.current) return weatherInFlightRef.current
      const currentWeather = weatherSnapRef.current
      if (
        !force &&
        weatherLastTryRef.current &&
        Date.now() - weatherLastTryRef.current < (currentWeather.status === 'error' || currentWeather.data?.stale ? 60000 : WEATHER_MS)
      ) {
        return
      }
      weatherLastTryRef.current = Date.now()
      setWeatherSnap((prev) => ({ ...prev, status: 'loading' }))
      weatherInFlightRef.current = (async () => {
        try {
          const data = await transport.getWeather()
          if (unmountedRef.current) return
          if (typeof data?.city !== 'string' || !Number.isInteger(data?.code) || !Number.isFinite(data?.temperature)) {
            throw new Error('weather-unavailable')
          }
          setWeatherSnap({ status: 'ready', data })
        } catch {
          if (unmountedRef.current) return
          setWeatherSnap((prev) => ({
            status: 'error',
            data: prev.data ? { ...prev.data, stale: true } : null,
          }))
        } finally {
          weatherInFlightRef.current = null
        }
      })()
      return weatherInFlightRef.current
    }, [transport])

    React.useEffect(() => {
      if (!ui.showClock || (isFloating && ui.collapsed)) return undefined
      let timer = null
      const tick = () => {
        if (timer !== null) window.clearTimeout(timer)
        setNowTick(Date.now())
        if (document.visibilityState !== 'hidden') {
          timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 30)
        }
      }
      tick()
      window.addEventListener('focus', tick)
      document.addEventListener('visibilitychange', tick)
      return () => {
        if (timer !== null) window.clearTimeout(timer)
        window.removeEventListener('focus', tick)
        document.removeEventListener('visibilitychange', tick)
      }
    }, [ui.showClock, isFloating, ui.collapsed])

    React.useEffect(() => {
      if (!ui.showWeather || (isFloating && ui.collapsed)) return undefined
      const refresh = () => {
        if (document.visibilityState !== 'hidden') void loadWeather()
      }
      refresh()
      const timer = window.setInterval(refresh, WEATHER_MS)
      window.addEventListener('focus', refresh)
      document.addEventListener('visibilitychange', refresh)
      return () => {
        window.clearInterval(timer)
        window.removeEventListener('focus', refresh)
        document.removeEventListener('visibilitychange', refresh)
      }
    }, [ui.showWeather, isFloating, ui.collapsed, loadWeather])

    React.useEffect(() => {
      setRowLimit(ROW_BATCH)
      setKbIndex(-1)
      if (listRef.current) listRef.current.scrollTop = 0
    }, [ui.filter, ui.directory, ui.filterMode, query])

    // Floating-only outside-click collapse.
    React.useEffect(() => {
      if (!isFloating || ui.collapsed) return undefined
      const onOutside = (event) => {
        if (dragStateRef.current || resizeStateRef.current || sweepRef.current || !outsidePanel(event, rootRef.current)) {
          return
        }
        setUi((current) => ({ ...current, collapsed: true }))
        void transport.saveUiPrefs?.({ collapsed: true })
        setSettingsOpen(false)
        setOrganizerTab(null)
        setPaletteOpen(false)
        setToolsTab(null)
        setCtxMenu(null)
        setPreview(null)
        setSelectionMode(false)
        setSelected(new Set())
        renameRef.current = null
        setRenaming(null)
        forwardTokenRef.current += 1
        setForward(null)
        setRemovingForward(null)
      }
      // Pointer events inside another iframe never reach this document; the
      // window blur that follows a click into one is the only signal.
      let frameTimer = null
      const onFrameFocus = () => {
        if (frameTimer !== null) window.clearTimeout(frameTimer)
        frameTimer = window.setTimeout(() => {
          const focused = document.activeElement
          if (focused?.tagName === 'IFRAME' && !rootRef.current?.contains(focused)) onOutside({ target: focused })
        }, 0)
      }
      document.addEventListener('pointerdown', onOutside, true)
      window.addEventListener('blur', onFrameFocus)
      return () => {
        document.removeEventListener('pointerdown', onOutside, true)
        window.removeEventListener('blur', onFrameFocus)
        if (frameTimer !== null) window.clearTimeout(frameTimer)
      }
    }, [isFloating, ui.collapsed, transport])

    React.useEffect(() => {
      if (!settingsOpen) return undefined
      const onKey = (event) => {
        if (event.key !== 'Escape') return
        event.stopPropagation()
        setSettingsOpen(false)
        settingsButtonRef.current?.focus()
      }
      window.addEventListener('keydown', onKey, true)
      return () => window.removeEventListener('keydown', onKey, true)
    }, [settingsOpen])

    // Reset per-file preview controls & load preview content for both readFile and getFileUrl transports.
    React.useEffect(() => {
      setImgZoom(1)
      setCsvSort({ col: -1, dir: 'asc' })
      setJsonCollapsed({})
      if (preview === null) {
        setMetaDraft({ path: '', tagInput: '', tags: [], note: '', saving: false })
        setPreviewState((prev) => {
          if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
          return { status: 'idle', data: null, blobUrl: null, view: 'rendered', error: null }
        })
        return undefined
      }
      setMetaDraft({
        path: preview.path,
        tagInput: '',
        tags: Array.isArray(preview.tags) ? [...preview.tags] : [],
        note: typeof preview.note === 'string' ? preview.note : '',
        saving: false,
      })
      const hasUrl = typeof transport.getFileUrl === 'function'
      if (preview.previewable !== true) {
        setPreviewState((prev) => {
          if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
          return { status: 'idle', data: null, blobUrl: null, view: 'rendered', error: null }
        })
        return undefined
      }
      if (hasUrl) {
        if (!usesTextPreview(preview) || typeof transport.fetchText !== 'function') {
          setPreviewState((prev) => {
            if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
            return { status: 'idle', data: null, blobUrl: null, view: 'rendered', error: null }
          })
          return undefined
        }
        let cancelled = false
        setPreviewState((prev) => {
          if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
          return { status: 'loading', data: null, blobUrl: null, view: 'rendered', error: null }
        })
        Promise.resolve(transport.fetchText(preview.path))
          .then((res) => {
            if (cancelled) return
            setPreviewState({
              status: 'ready',
              path: preview.path,
              data: { kind: preview.kind, ext: preview.ext, bytes: preview.bytes, text: res.text, truncated: res.truncated },
              blobUrl: null,
              view: 'rendered',
              error: null,
            })
          })
          .catch(() => {
            if (!cancelled) setPreviewState({ path: preview.path, status: 'error', data: null, blobUrl: null, view: 'rendered', error: null })
          })
        return () => { cancelled = true }
      }
      if (typeof transport.readFile !== 'function') return undefined
      let cancelled = false
      let createdBlobUrl = null
      setPreviewState((prev) => {
        if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
        return { status: 'loading', data: null, blobUrl: null, view: 'rendered', error: null }
      })
      Promise.resolve(transport.readFile(preview.path))
        .then((data) => {
          if (cancelled) return
          if (data?.kind === 'pdf' && data?.base64) {
            createdBlobUrl = base64ToBlobUrl(data.base64, 'application/pdf')
          }
          setPreviewState({ path: preview.path, status: 'ready', data, blobUrl: createdBlobUrl, view: 'rendered', error: null })
        })
        .catch((err) => {
          if (cancelled) return
          setPreviewState({
            status: 'error',
            path: preview.path,
            data: null,
            blobUrl: null,
            view: 'rendered',
            error: err instanceof Error ? err.message : String(err),
          })
        })
      return () => {
        cancelled = true
        if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl)
      }
    }, [preview?.path, preview?.previewable, preview?.kind, preview?.ext, transport])

    useFocusTrap(previewDialogRef, preview !== null && !isSplitWorkbench)

    // Global Cmd/Ctrl+K Command Palette & Escape closing.
    React.useEffect(() => {
      const onGlobalKey = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
          if (isFloating && ui.collapsed) return
          event.preventDefault()
          event.stopPropagation()
          setPaletteOpen((open) => !open)
        }
      }
      window.addEventListener('keydown', onGlobalKey, true)
      return () => window.removeEventListener('keydown', onGlobalKey, true)
    }, [isFloating, ui.collapsed])

    React.useEffect(() => {
      if (!ctxMenu) return undefined
      const dismiss = () => setCtxMenu(null)
      const onKey = (e) => { if (e.key === 'Escape') dismiss() }
      window.addEventListener('pointerdown', dismiss)
      window.addEventListener('keydown', onKey)
      window.addEventListener('scroll', dismiss, true)
      window.addEventListener('resize', dismiss)
      return () => {
        window.removeEventListener('pointerdown', dismiss)
        window.removeEventListener('keydown', onKey)
        window.removeEventListener('scroll', dismiss, true)
        window.removeEventListener('resize', dismiss)
      }
    }, [ctxMenu])

    React.useEffect(() => {
      if (preview === null) return undefined
      const onKeyDown = (event) => {
        if (event.key === 'Escape' && !isSplitWorkbench) {
          event.stopPropagation()
          setPreview(null)
        }
      }
      window.addEventListener('keydown', onKeyDown, true)
      if (isSplitWorkbench) {
        return () => window.removeEventListener('keydown', onKeyDown, true)
      }
      const focused = document.activeElement
      if (closeRef.current !== null) closeRef.current.focus()
      return () => {
        window.removeEventListener('keydown', onKeyDown, true)
        if (focused !== null && typeof focused.focus === 'function') focused.focus()
      }
    }, [preview, isSplitWorkbench])

    React.useEffect(() => {
      if (forward === null) return undefined
      const onKey = (event) => {
        if (event.key !== 'Escape') return
        event.stopPropagation()
        forwardTokenRef.current += 1
        setForward(null)
        setRemovingForward(null)
      }
      window.addEventListener('keydown', onKey, true)
      return () => window.removeEventListener('keydown', onKey, true)
    }, [forward !== null])

    React.useEffect(() => {
      unmountedRef.current = false
      return () => {
        unmountedRef.current = true
        if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
        if (followUpTimerRef.current !== null) window.clearTimeout(followUpTimerRef.current)
        if (glassRafRef.current !== null) window.cancelAnimationFrame(glassRafRef.current)
        if (avatarSaveTimerRef.current !== null) window.clearTimeout(avatarSaveTimerRef.current)
        splitDragRef.current?.cleanup?.()
        sweepRef.current?.cleanup()
        resizeStateRef.current?.cleanup()
        for (const timer of heartTimersRef.current) window.clearTimeout(timer)
      }
    }, [])

    React.useEffect(() => {
      if (!isFloating) return
      measureGlass()
    }, [isFloating, resolvedTheme, glassDisabled, ui.collapsed, settingsOpen, measureGlass])

    React.useLayoutEffect(() => {
      const node = rootRef.current
      if (!node || !isFloating) return
      if (position === null) {
        node.style.right = ''
        node.style.top = ''
        node.style.left = ''
        return
      }
      node.style.right = `${position.right}px`
      node.style.top = `${position.top}px`
      node.style.left = 'auto'
    }, [position, isFloating])

    const applyPanelSize = (preferred) => {
      const node = rootRef.current
      if (!node || !isFloating) return
      if (!preferred) {
        node.style.removeProperty('--rd-panel-width')
        node.style.removeProperty('--rd-panel-height')
        node.style.removeProperty('--rd-panel-max-height')
        return
      }
      const size = fitPanelSize(preferred)
      node.style.setProperty('--rd-panel-width', `${size.width}px`)
      node.style.setProperty('--rd-panel-height', `${size.height}px`)
      node.style.setProperty('--rd-panel-max-height', 'calc(100vh - 16px)')
    }

    React.useLayoutEffect(() => {
      const node = rootRef.current
      if (!node || !isFloating) return undefined
      const clamp = () => {
        if (resizeStateRef.current || dragStateRef.current) return
        applyPanelSize(sizeRef.current)
        const rect = node.getBoundingClientRect()
        const base = positionRef.current ?? { right: window.innerWidth - rect.right, top: rect.top }
        const next = clampPanelPosition(base, rect.width, rect.height)
        if (Math.abs(next.right - base.right) < 1 && Math.abs(next.top - base.top) < 1) return
        node.style.right = `${next.right}px`
        node.style.top = `${next.top}px`
        node.style.left = 'auto'
        positionRef.current = next
        setPosition(next)
        void transport.saveUiPrefs?.({ right: next.right, top: next.top })
      }
      clamp()
      window.addEventListener('resize', clamp)
      const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(clamp) : null
      observer?.observe(node)
      return () => {
        window.removeEventListener('resize', clamp)
        observer?.disconnect()
      }
    }, [isFloating, ui.collapsed, settingsOpen, ui.language, ui.size, ui.showClock, ui.showWeather, transport])

    const updatePreference = React.useCallback((patch) => {
      for (const key of Object.keys(patch || {})) dirtyPrefKeysRef.current.add(key)
      setUi((current) => ({ ...current, ...patch }))
      Promise.resolve(transport.saveUiPrefs?.(patch))
        .then((ok) => {
          if (ok === false) showToast(t('settings.notSaved'))
        })
        .catch(() => showToast(t('settings.notSaved')))
    }, [transport, showToast, t])

    const togglePin = React.useCallback((item) => {
      const currentPins = Array.isArray(ui.pinnedPaths) ? ui.pinnedPaths : []
      const exists = currentPins.includes(item.path)
      const next = exists
        ? currentPins.filter((p) => p !== item.path)
        : [item.path, ...currentPins].slice(0, 200)
      updatePreference({ pinnedPaths: next })
      showToast(t(exists ? 'unpinned.done' : 'pinned.done'))
    }, [ui.pinnedPaths, updatePreference, showToast, t])

    const saveItemMeta = async (item, nextTags, nextNote) => {
      if (typeof transport.setItemMeta !== 'function') return
      setMetaDraft((s) => ({ ...s, saving: true }))
      try {
        const res = await transport.setItemMeta(item.path, { tags: nextTags, note: nextNote })
        setSnapshot((prev) => ({
          ...prev,
          items: prev.items.map((entry) =>
            entry.path === item.path
              ? { ...entry, tags: res?.tags || nextTags, note: res?.note ?? nextNote }
              : entry,
          ),
        }))
        setPreview((curr) => (curr?.path === item.path ? { ...curr, tags: res?.tags || nextTags, note: res?.note ?? nextNote } : curr))
        setMetaDraft((s) => ({ ...s, tags: res?.tags || nextTags, note: res?.note ?? nextNote, saving: false }))
        showToast(t('meta.saved'))
      } catch (err) {
        setMetaDraft((s) => ({ ...s, saving: false }))
        showToast(t('toast.openFailed', { message: err instanceof Error ? err.message : String(err) }))
      }
    }

    const startSplitResize = (event) => {
      if (!isSplitWorkbench || event.button !== 0) return
      event.preventDefault()
      const grid = event.currentTarget.parentElement
      if (!grid) return
      const rect = grid.getBoundingClientRect()
      const move = (e) => {
        const ratio = Math.min(0.65, Math.max(0.24, (e.clientX - rect.left) / Math.max(1, rect.width)))
        grid.style.setProperty('--rd-split-left', `${Math.round(ratio * rect.width)}px`)
      }
      const finish = (e) => {
        cleanup()
        const ratio = Math.min(0.65, Math.max(0.24, (e.clientX - rect.left) / Math.max(1, rect.width)))
        updatePreference({ splitRatio: Math.round(ratio * 1000) / 1000 })
      }
      const cleanup = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', finish)
        splitDragRef.current = null
      }
      splitDragRef.current = { cleanup }
      window.addEventListener('pointermove', move)
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', finish)
    }

    const changeLanguage = (language) => {
      const next = language === 'zh' || language === 'en' ? language : 'auto'
      updatePreference({ language: next })
    }

    const uploadCharacter = async (event) => {
      const file = event.target.files?.[0]
      event.target.value = ''
      if (!file) return
      setAvatarLoading(true)
      try {
        const avatar = await characterImage(file)
        updatePreference({ avatar })
      } catch (err) {
        showToast(t(err?.message === 'imageTooLarge' ? 'settings.imageTooLarge' : 'settings.imageInvalid'))
      } finally {
        setAvatarLoading(false)
      }
    }

    const onDragStart = (event) => {
      if (!isFloating) return
      if (event.pointerType === 'mouse' && event.button !== 0) return
      if (dragExcluded(event.target, event.currentTarget)) return
      suppressClickRef.current = false
      const node = rootRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      dragStateRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        right: window.innerWidth - rect.right,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        moved: false,
        next: undefined,
        handle: event.currentTarget,
        fromPill: event.currentTarget?.dataset?.dragPill === 'true',
      }
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId)
      } catch {}
    }

    const onDragMove = (event) => {
      const state = dragStateRef.current
      if (!state || event.pointerId !== state.pointerId) return
      const dx = event.clientX - state.startX
      const dy = event.clientY - state.startY
      if (!state.moved) {
        if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return
        state.moved = true
        if (rootRef.current) rootRef.current.dataset.dragging = 'true'
      }
      event.preventDefault()
      const next = clampPanelPosition(dragAnchor(state, dx, dy), state.width, state.height)
      state.next = next
      if (rootRef.current) {
        rootRef.current.style.right = `${next.right}px`
        rootRef.current.style.top = `${next.top}px`
        rootRef.current.style.left = 'auto'
      }
      measureGlass()
    }

    const onDragEnd = (event) => {
      const state = dragStateRef.current
      if (!state || event.pointerId !== state.pointerId) return
      dragStateRef.current = null
      try {
        state.handle.releasePointerCapture?.(event.pointerId)
      } catch {}
      if (rootRef.current) delete rootRef.current.dataset.dragging
      if (!state.moved || state.next === undefined) return
      suppressClickRef.current = state.fromPill === true
      positionRef.current = state.next
      setPosition(state.next)
      measureGlass()
      void transport.saveUiPrefs?.({ right: state.next.right, top: state.next.top })
    }

    const resetPosition = () => {
      positionRef.current = null
      setPosition(null)
      void transport.saveUiPrefs?.({ right: null, top: null })
      if (rootRef.current) {
        rootRef.current.style.right = ''
        rootRef.current.style.top = ''
      }
      measureGlass()
    }

    const commitPanelRect = (rect) => {
      const size = fitPanelSize(rect)
      const next = clampPanelPosition({ right: rect.right, top: rect.top }, size.width, size.height)
      sizeRef.current = size
      positionRef.current = next
      applyPanelSize(size)
      if (rootRef.current) {
        rootRef.current.style.right = `${next.right}px`
        rootRef.current.style.top = `${next.top}px`
        rootRef.current.style.left = 'auto'
      }
      setUi((current) => ({ ...current, size }))
      setPosition(next)
      measureGlass()
      void transport.saveUiPrefs?.({ size, right: next.right, top: next.top })
    }

    const resetSize = () => {
      sizeRef.current = null
      applyPanelSize(null)
      setUi((current) => ({ ...current, size: null }))
      measureGlass()
      void transport.saveUiPrefs?.({ size: null })
    }

    const startResize = (event, edge) => {
      if (!isFloating || event.button !== 0 || resizeStateRef.current || dragStateRef.current || sweepRef.current) return
      const panel = panelRef.current
      const node = rootRef.current
      if (!panel || !node) return
      event.preventDefault()
      event.stopPropagation()
      const rect = panel.getBoundingClientRect()
      const state = {
        id: event.pointerId,
        handle: event.currentTarget,
        x: event.clientX,
        y: event.clientY,
        start: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
        originalSize: sizeRef.current,
        originalPosition: positionRef.current,
        next: null,
        cleanup: null,
      }
      const cursor = {
        n: 'ns-resize',
        s: 'ns-resize',
        e: 'ew-resize',
        w: 'ew-resize',
        nw: 'nwse-resize',
        se: 'nwse-resize',
        ne: 'nesw-resize',
        sw: 'nesw-resize',
      }[edge]
      node.dataset.resizing = 'true'
      node.style.setProperty('--rd-resize-cursor', cursor)
      const move = (next) => {
        if (next.pointerId !== state.id) return
        next.preventDefault()
        state.next = resizedPanelRect(state.start, edge, next.clientX - state.x, next.clientY - state.y)
        applyPanelSize(state.next)
        node.style.right = `${state.next.right}px`
        node.style.top = `${state.next.top}px`
        node.style.left = 'auto'
        measureGlass()
      }
      const finish = (commit) => {
        if (resizeStateRef.current !== state) return
        state.cleanup()
        if (commit && state.next) commitPanelRect(state.next)
        else {
          applyPanelSize(state.originalSize)
          node.style.right = state.originalPosition ? `${state.originalPosition.right}px` : ''
          node.style.top = state.originalPosition ? `${state.originalPosition.top}px` : ''
          node.style.left = state.originalPosition ? 'auto' : ''
        }
      }
      const end = (next) => { if (next.pointerId === state.id) finish(true) }
      const key = (next) => { if (next.key === 'Escape') { next.preventDefault(); next.stopPropagation(); finish(false) } }
      const interrupted = () => finish(true)
      state.cleanup = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', end)
        window.removeEventListener('pointercancel', end)
        window.removeEventListener('keydown', key, true)
        window.removeEventListener('blur', interrupted)
        window.removeEventListener('resize', interrupted)
        delete node.dataset.resizing
        node.style.removeProperty('--rd-resize-cursor')
        try { state.handle.releasePointerCapture?.(state.id) } catch {}
        if (resizeStateRef.current === state) resizeStateRef.current = null
      }
      resizeStateRef.current = state
      try { state.handle.setPointerCapture?.(state.id) } catch {}
      window.addEventListener('pointermove', move, { passive: false })
      window.addEventListener('pointerup', end)
      window.addEventListener('pointercancel', end)
      window.addEventListener('keydown', key, true)
      window.addEventListener('blur', interrupted)
      window.addEventListener('resize', interrupted)
    }

    const resizeWithKeys = (event, edge) => {
      if (event.key === 'Home') { event.preventDefault(); resetSize(); return }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
      event.preventDefault()
      const rect = panelRef.current?.getBoundingClientRect()
      if (!rect) return
      const step = event.shiftKey ? 30 : 10
      const dx = /[we]/.test(edge) ? (event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0) : 0
      const dy = /[ns]/.test(edge) ? (event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0) : 0
      if (dx || dy) commitPanelRect(resizedPanelRect(rect, edge, dx, dy))
    }

    const toggleCollapsed = () => {
      if (!isFloating) return
      suppressClickRef.current = false
      const next = !ui.collapsed
      updatePreference({ collapsed: next })
      if (next) {
        setSettingsOpen(false)
        setOrganizerTab(null)
        setPaletteOpen(false)
        setToolsTab(null)
        setCtxMenu(null)
        setPreview(null)
        setSelectionMode(false)
        setSelected(new Set())
        renameRef.current = null
        setRenaming(null)
        forwardTokenRef.current += 1
        setForward(null)
        setRemovingForward(null)
      } else {
        void loadList()
      }
    }

    const selectFilter = (filter) =>
      updatePreference(ui.filterMode === 'directories' ? { directory: filter || null } : { filter })
    const switchFilterMode = (filterMode) => updatePreference({ filterMode, filter: 'all', directory: null })
    const openOrganizer = (tab) => {
      setSettingsOpen(false)
      setOrganizerTab(tab)
    }

    const saveOrganizerResult = React.useCallback(async (value) => {
      mutationVersionRef.current += 1
      const nextRoots = (value.directories || []).filter((root) => root.enabled)
      setSnapshot((prev) => ({
        ...prev,
        organizer: { preferences: value.preferences, revision: value.revision, error: value.error },
        roots: nextRoots,
      }))
      const hidden = new Set(value.preferences?.categories?.hidden || [])
      const customIds = new Set((value.preferences?.categories?.custom || []).map((c) => c.id))
      setUi((current) => {
        const filterStillValid =
          current.filter === 'all' ||
          current.filter === 'present' ||
          current.filter === 'pinned' ||
          (!hidden.has(current.filter) && (!current.filter.startsWith('custom-') || customIds.has(current.filter)))
        const dirStillValid = !current.directory || nextRoots.some((r) => r.path === current.directory)
        return {
          ...current,
          filter: filterStillValid ? current.filter : 'all',
          directory: dirStillValid ? current.directory : null,
        }
      })
      await loadList(true)
      showToast(t('organizer.saved'))
    }, [loadList, showToast, t])

    const closeOrganizer = React.useCallback(() => setOrganizerTab(null), [])

    const runPathAction = async (item, action) => {
      const key = `${action}:${item.path}`
      setPending(key)
      try {
        await transport.open(item.path, action)
        return true
      } catch (err) {
        if (err?.status === 409) showToast(t('toast.desktopUnavailable'))
        else if (err?.status === 403 || err?.status === 404) {
          showToast(t('toast.notFound'))
          void loadList()
        } else {
          showToast(t('toast.openFailed', { message: err instanceof Error ? err.message : String(err) }))
        }
        return false
      } finally {
        setPending(null)
      }
    }

    const openNative = (item) => runPathAction(item, 'open')
    const reveal = (item) => runPathAction(item, 'reveal')

    const openInHost = async (item) => {
      if (typeof transport.openInHost !== 'function') return
      const key = `host:${item.path}`
      setPending(key)
      try {
        const res = await transport.openInHost(item)
        if (res === false) await openNative(item)
      } catch (err) {
        showToast(t('toast.openFailed', { message: err instanceof Error ? err.message : String(err) }))
      } finally {
        setPending(null)
      }
    }

    const toggleAttachToChat = async (item) => {
      if (typeof transport.attachToChat !== 'function') return
      const next = new Set(attachedPaths)
      if (!next.delete(item.path)) next.add(item.path)
      setAttachedPaths(next)
      const list = snapshotRef.current.items.filter((entry) => next.has(entry.path))
      try {
        await transport.attachToChat(list.length > 0 ? list : [])
        showToast(next.size > 0 ? t('attached.count', { n: next.size }) : t('attached.clear'))
      } catch (err) {
        showToast(t('toast.openFailed', { message: err instanceof Error ? err.message : String(err) }))
      }
    }

    const clearAttached = async () => {
      setAttachedPaths(new Set())
      if (typeof transport.attachToChat !== 'function') return
      try {
        await transport.attachToChat([])
      } catch {}
    }

    const handleAskAgent = async (item, intent = 'inspect', target = 'current') => {
      if (typeof transport.askAgent !== 'function') return
      try {
        await transport.askAgent(item, intent, target)
        showToast(t(target === 'new' ? 'ask.sentNewChat' : 'sentToAgent'))
      } catch (err) {
        showToast(t('toast.openFailed', { message: err instanceof Error ? err.message : String(err) }))
      }
    }

    const closeForward = () => {
      forwardTokenRef.current += 1
      setForward(null)
      setRemovingForward(null)
    }

    const openForward = async (item) => {
      if (typeof transport.listForwardTargets !== 'function') return
      const token = forwardTokenRef.current + 1
      forwardTokenRef.current = token
      setRemovingForward(null)
      setForward({ item, phase: 'loading', targets: [], active: null, error: null })
      try {
        const targets = await transport.listForwardTargets()
        if (forwardTokenRef.current !== token) return
        setForward({ item, phase: 'ready', targets, active: null, error: null })
      } catch (err) {
        if (forwardTokenRef.current !== token) return
        setForward({
          item,
          phase: 'error',
          targets: [],
          active: null,
          error: err instanceof Error ? err.message : String(err),
        })
      }
    }

    const sendForward = async (target) => {
      if (!forward || forward.active !== null || typeof transport.sendForward !== 'function') return
      const item = forward.item
      const token = forwardTokenRef.current
      const title =
        target.title && target.title.length > 0
          ? `${t(`platform.${target.platform}`)} · ${target.title}`
          : `${t(`platform.${target.platform}`)} · ${t(`kind.${target.kind}`)}`
      setForward((prev) => (prev ? { ...prev, active: target.sessionId, error: null } : prev))
      try {
        await transport.sendForward(item, target, activeLang)
        if (forwardTokenRef.current !== token) return
        closeForward()
        showToast(t('forward.queued', { title }))
      } catch (err) {
        if (forwardTokenRef.current !== token) return
        setForward((prev) =>
          prev
            ? {
                ...prev,
                active: null,
                error: err instanceof Error ? err.message : String(err),
              }
            : prev,
        )
      }
    }

    const removeForwardTarget = async (target) => {
      if (!forward || forward.active !== null) return
      if (removingForward && removingForward.sessionId === target.sessionId && removingForward.busy) return
      if (!removingForward || removingForward.sessionId !== target.sessionId || !removingForward.confirmed) {
        setRemovingForward({ sessionId: target.sessionId, confirmed: true, busy: false })
        return
      }
      if (typeof transport.removeForwardTarget !== 'function') return
      const token = forwardTokenRef.current
      setRemovingForward({ sessionId: target.sessionId, confirmed: true, busy: true })
      setForward((prev) => (prev ? { ...prev, error: null } : prev))
      try {
        await transport.removeForwardTarget(target.sessionId)
        if (forwardTokenRef.current !== token) return
        setRemovingForward(null)
        setForward((prev) =>
          prev
            ? { ...prev, targets: prev.targets.filter((entry) => entry.sessionId !== target.sessionId), error: null }
            : prev,
        )
        showToast(t('forward.removed'))
      } catch (err) {
        if (forwardTokenRef.current !== token) return
        setRemovingForward(null)
        setForward((prev) =>
          prev
            ? {
                ...prev,
                error: t('forward.removeFailed', { message: err instanceof Error ? err.message : String(err) }),
              }
            : prev,
        )
      }
    }

    const bubbleHearts = (button) => {
      const root = rootRef.current
      if (!root || !button) return
      const r = root.getBoundingClientRect()
      const b = button.getBoundingClientRect()
      const scaleX = r.width / root.offsetWidth || 1
      const scaleY = r.height / root.offsetHeight || 1
      const burst = {
        id: `${Date.now()}-${Math.random()}`,
        x: (b.x + b.width / 2 - r.x) / scaleX,
        y: (b.y + b.height / 2 - r.y) / scaleY,
      }
      setHeartBursts((current) => [...current.slice(-5), burst])
      const timer = window.setTimeout(() => {
        setHeartBursts((current) => current.filter((item) => item.id !== burst.id))
        heartTimersRef.current.delete(timer)
      }, 1600)
      heartTimersRef.current.add(timer)
    }

    const deleteItem = async (item) => {
      if (batchBusy || !item.deleteToken || deletingRef.current.has(item.path)) return
      deletingRef.current.add(item.path)
      setDeleting(item.path)
      try {
        const body = await transport.deleteOne(item.path, item.deleteToken)
        if (!body?.deleted) throw new Error(body?.message || body?.error || 'trash-failed')
        mutationVersionRef.current += 1
        removedTokensRef.current.set(item.path, item.deleteToken)
        setSnapshot((prev) => {
          const items = prev.items.filter((entry) => entry.path !== item.path)
          return { ...prev, items, stats: prev.stats ? { ...prev.stats, shown: items.length } : null }
        })
        setSelected((current) => {
          if (!current.has(item.path)) return current
          const next = new Set(current)
          next.delete(item.path)
          return next
        })
        if ((ui.pinnedPaths || []).includes(item.path)) {
          updatePreference({ pinnedPaths: (ui.pinnedPaths || []).filter((p) => p !== item.path) })
        }
        if (attachedPathsRef.current.has(item.path)) {
          const nextAttached = new Set(attachedPathsRef.current)
          nextAttached.delete(item.path)
          attachedPathsRef.current = nextAttached
          setAttachedPaths(nextAttached)
          if (typeof transport.attachToChat === 'function') {
            const remaining = snapshotRef.current.items.filter((entry) => entry.path !== item.path && nextAttached.has(entry.path))
            void Promise.resolve(transport.attachToChat(remaining)).catch(() => {})
          }
        }
        setPreview((current) => (current?.path === item.path ? null : current))
        setForward((current) => {
          if (current?.item?.path !== item.path) return current
          forwardTokenRef.current += 1
          return null
        })
        setRemovingForward(null)
        showToast(t('delete.done'))
        void loadList(true)
      } catch (err) {
        if (err?.status === 409 || err?.status === 403) showToast(t('delete.changed'))
        else if (err?.status === 404) showToast(t('delete.missing'))
        else showToast(t('delete.failed', { message: err instanceof Error ? err.message : String(err) }))
        void loadList(true)
      } finally {
        deletingRef.current.delete(item.path)
        setDeleting((current) => (current === item.path ? null : current))
      }
    }

    const startRename = (item) => {
      if (batchBusy || !item.deleteToken || deletingRef.current.has(item.path)) return
      justStartedRenameRef.current = true
      const edit = { item, name: item.name, busy: false }
      renameRef.current = edit
      setRenaming(edit)
    }

    const cancelRename = () => {
      renameRef.current = null
      setRenaming(null)
    }

    const commitRename = async () => {
      const edit = renameRef.current
      if (!edit || edit.busy) return
      if (edit.name === edit.item.name) {
        cancelRename()
        return
      }
      if (!edit.name.trim()) {
        showToast(t('rename.invalid'))
        return
      }
      edit.busy = true
      setRenaming({ ...edit })
      try {
        const body = await transport.rename(edit.item.path, edit.item.deleteToken, edit.name)
        if (!body?.item) throw new Error('rename-failed')
        pendingRenamesRef.current.set(edit.item.path, {
          version: ++mutationVersionRef.current,
          item: body.item,
        })
        removedTokensRef.current.set(edit.item.path, edit.item.deleteToken)
        setSnapshot((prev) => ({
          ...prev,
          items: prev.items.map((old) => (old.path === edit.item.path ? body.item : old)),
        }))
        setSelected((current) => {
          const next = new Set(current)
          if (next.delete(edit.item.path)) next.add(body.item.path)
          return next
        })
        if ((ui.pinnedPaths || []).includes(edit.item.path)) {
          updatePreference({ pinnedPaths: (ui.pinnedPaths || []).map((p) => (p === edit.item.path ? body.item.path : p)) })
        }
        if (attachedPathsRef.current.has(edit.item.path)) {
          const nextAttached = new Set(attachedPathsRef.current)
          nextAttached.delete(edit.item.path)
          nextAttached.add(body.item.path)
          attachedPathsRef.current = nextAttached
          setAttachedPaths(nextAttached)
          if (typeof transport.attachToChat === 'function') {
            const list = snapshotRef.current.items
              .map((entry) => (entry.path === edit.item.path ? body.item : entry))
              .filter((entry) => nextAttached.has(entry.path))
            void Promise.resolve(transport.attachToChat(list)).catch(() => {})
          }
        }
        setPreview((current) => (current?.path === edit.item.path ? body.item : current))
        setForward((current) => {
          if (current?.item?.path !== edit.item.path) return current
          forwardTokenRef.current += 1
          return null
        })
        if (renameRef.current === edit) cancelRename()
        showToast(t('rename.done'))
        void loadList(true)
      } catch (err) {
        if (err?.code === 'name-exists') showToast(t('rename.exists'))
        else if (err?.code === 'bad-name') showToast(t('rename.invalid'))
        else if (err?.status === 409 || err?.status === 403) showToast(t('delete.changed'))
        else showToast(t('rename.failed', { message: err instanceof Error ? err.message : String(err) }))
        edit.busy = false
        if (renameRef.current === edit) setRenaming({ ...edit })
      }
    }

    const toggleSelection = (path) =>
      setSelected((current) => {
        const next = new Set(current)
        if (!next.delete(path)) next.add(path)
        return next
      })

    const cancelSelection = () => {
      setSelectionMode(false)
      setSelected(new Set())
    }

    const deleteSelected = async () => {
      if (batchBusy) return
      const files = visible.filter((item) => selected.has(item.path) && item.deleteToken)
      if (!files.length) return
      if (files.length > 1 && typeof window !== 'undefined' && typeof window.confirm === 'function') {
        if (!window.confirm(t('delete.confirmBatch', { n: files.length }))) return
      }
      setBatchBusy(true)
      let removed = 0
      const successes = new Set()
      try {
        for (let at = 0; at < files.length; at += 100) {
          const batch = files.slice(at, at + 100)
          const body = await transport.deleteBatch(batch.map((item) => ({ path: item.path, token: item.deleteToken })))
          if (!Array.isArray(body?.results)) throw new Error('batch-failed')
          const tokens = new Map(batch.map((item) => [item.path, item.deleteToken]))
          for (const result of body.results) {
            if (result.deleted && tokens.has(result.path)) {
              successes.add(result.path)
              removedTokensRef.current.set(result.path, tokens.get(result.path))
              removed += 1
            }
          }
        }
        if (successes.size > 0) {
          mutationVersionRef.current += 1
          setSnapshot((prev) => {
            const items = prev.items.filter((item) => !successes.has(item.path))
            return { ...prev, items, stats: prev.stats ? { ...prev.stats, shown: items.length } : null }
          })
          const nextAttached = new Set([...attachedPathsRef.current].filter((path) => !successes.has(path)))
          if (nextAttached.size !== attachedPathsRef.current.size) {
            attachedPathsRef.current = nextAttached
            setAttachedPaths(nextAttached)
            if (typeof transport.attachToChat === 'function') {
              const remaining = snapshotRef.current.items.filter((entry) => !successes.has(entry.path) && nextAttached.has(entry.path))
              void Promise.resolve(transport.attachToChat(remaining)).catch(() => {})
            }
          }
        }
        if (removed === files.length) {
          cancelSelection()
          showToast(t('select.done', { n: removed }))
        } else {
          showToast(t('select.partial', { n: removed, failed: files.length - removed }))
        }
      } catch (err) {
        showToast(
          removed
            ? t('select.partial', { n: removed, failed: files.length - removed })
            : t('delete.failed', { message: err instanceof Error ? err.message : String(err) }),
        )
      } finally {
        setSelected((current) => new Set([...current].filter((path) => !successes.has(path))))
        setPreview((current) => (current?.path && successes.has(current.path) ? null : current))
        setForward((current) => {
          if (!current?.item?.path || !successes.has(current.item.path)) return current
          forwardTokenRef.current += 1
          return null
        })
        setBatchBusy(false)
        void loadList(true)
      }
    }

    const copyTextValue = async (value, toastKey = 'copied') => {
      try {
        await navigator.clipboard.writeText(value)
        showToast(t(toastKey))
      } catch {
        if (copyViaFallback(value)) showToast(t(toastKey))
        else showToast(t('toast.openFailed', { message: 'clipboard' }))
      }
    }

    const activate = (item) => {
      if (isSplitWorkbench || item.previewable === true) setPreview(item)
      else if (typeof transport.openInHost === 'function') void openInHost(item)
      else void openNative(item)
    }

    const items = snapshot.items
    const pinnedSet = React.useMemo(() => new Set(Array.isArray(ui.pinnedPaths) ? ui.pinnedPaths : []), [ui.pinnedPaths])
    const parsedSearch = React.useMemo(() => parseSearchQuery(query), [query])
    const counts = React.useMemo(() => {
      const c = { all: items.length, present: 0, byKind: Object.create(null) }
      for (const item of items) {
        if (item.origin === 'present') c.present += 1
        c.byKind[item.kind] = (c.byKind[item.kind] || 0) + 1
      }
      return c
    }, [items])

    const categories = React.useMemo(
      () => categoryFilters(items, snapshot.organizer?.preferences, activeLang, false, pinnedSet),
      [items, snapshot.organizer?.preferences, activeLang, pinnedSet],
    )
    const activeCategory = categories.find((filter) => filter.key === ui.filter) || categories.find((filter) => filter.key === 'all')
    const rawRoots = React.useMemo(
      () =>
        snapshot.roots.length > 0
          ? snapshot.roots
          : (snapshot.organizer?.directories || []).filter((root) => root.enabled !== false),
      [snapshot.roots, snapshot.organizer?.directories],
    )
    const directories = React.useMemo(
      () => [
        { key: '', label: t('organizer.allDirectories'), count: items.length },
        ...rawRoots.map((root) => ({
          key: root.path,
          label: root.label,
          count: items.filter((item) => inDirectory(item, root.path)).length,
        })),
      ],
      [rawRoots, items, t],
    )
    const directory = directories.some((root) => root.key === ui.directory) ? ui.directory : null
    const visible = React.useMemo(() => {
      const matched = items.filter((item) => {
        if (ui.filterMode === 'directories' ? !inDirectory(item, directory) : !matchesCategory(item, activeCategory, pinnedSet)) {
          return false
        }
        return matchesSearchQuery(item, parsedSearch, pinnedSet)
      })
      return sortDeliverables(matched, ui.sortBy || 'newest', pinnedSet)
    }, [items, ui.filterMode, directory, activeCategory, parsedSearch, pinnedSet, ui.sortBy])
    const filters = ui.filterMode === 'directories' ? directories : categories

    // Prune off-filter selections so hidden files can never be trashed accidentally.
    React.useEffect(() => {
      if (selected.size === 0) return
      const visibleSet = new Set(visible.map((entry) => entry.path))
      let hiddenCount = 0
      const kept = new Set()
      for (const path of selected) {
        if (visibleSet.has(path)) kept.add(path)
        else hiddenCount += 1
      }
      if (hiddenCount > 0) {
        setSelected(kept)
        showToast(t('select.hiddenCleared', { n: hiddenCount }))
      }
    }, [visible, selected, showToast, t])

    const clearAllFilters = () => {
      setQuery('')
      updatePreference({ filter: 'all', directory: null })
    }

    const startSweep = (event, _item, index) => {
      if (event.button !== 0 || batchBusy || renaming?.busy) return
      sweepClickRef.current = false
      const pointer = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        anchor: index,
        paths: visible.map((entry) => entry.path),
        base: new Set(selected),
        moved: false,
        frame: null,
        cleanup: null,
      }
      const handle = event.currentTarget
      const paint = (clientY) => {
        const list = listRef.current
        if (!list) return
        const rect = list.getBoundingClientRect()
        const hit = document.elementFromPoint(
          Math.min(rect.right - 12, Math.max(rect.left + 12, pointer.x)),
          Math.min(rect.bottom - 8, Math.max(rect.top + 8, clientY)),
        )
        const row = hit?.closest?.('[data-rd-index]')
        if (!row) return
        const end = Number(row.dataset.rdIndex)
        setSelected(selectionRange(pointer.paths, pointer.anchor, end, pointer.base))
      }
      const scroll = () => {
        if (sweepRef.current !== pointer || !pointer.moved) return
        const list = listRef.current
        if (list) {
          const rect = list.getBoundingClientRect()
          const speed = pointer.y < rect.top + 34 ? -9 : pointer.y > rect.bottom - 34 ? 9 : 0
          if (speed) {
            list.scrollTop += speed
            paint(pointer.y)
          }
        }
        pointer.frame = window.requestAnimationFrame(scroll)
      }
      const move = (next) => {
        if (next.pointerId !== pointer.id) return
        pointer.x = next.clientX
        pointer.y = next.clientY
        if (!pointer.moved && Math.hypot(next.clientX - event.clientX, next.clientY - event.clientY) > 5) {
          pointer.moved = true
          setSelectionMode(true)
          listRef.current?.setAttribute('data-sweeping', 'true')
          pointer.frame = window.requestAnimationFrame(scroll)
        }
        if (pointer.moved) {
          next.preventDefault()
          paint(next.clientY)
        }
      }
      const finish = (next) => {
        if (next.pointerId !== pointer.id) return
        if (pointer.moved) {
          sweepClickRef.current = true
          next.preventDefault()
        }
        pointer.cleanup()
      }
      pointer.cleanup = () => {
        window.removeEventListener('pointermove', move)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', finish)
        if (pointer.frame !== null) window.cancelAnimationFrame(pointer.frame)
        listRef.current?.removeAttribute('data-sweeping')
        if (sweepRef.current === pointer) sweepRef.current = null
        try {
          handle.releasePointerCapture?.(pointer.id)
        } catch {}
      }
      sweepRef.current?.cleanup()
      sweepRef.current = pointer
      try {
        handle.setPointerCapture?.(pointer.id)
      } catch {}
      window.addEventListener('pointermove', move, { passive: false })
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', finish)
    }

    const renderAmbientStatus = (details = false) => {
      const data = weatherSnap.data
      const symbol = data ? weatherSymbol(data.code, data.isDay) : null
      const label = data
        ? `${data.city} · ${t(`weather.${symbol.key}`)} · ${Math.round(data.temperature)}°C${data.stale ? ` · ${t('weather.stale')}` : ''}`
        : t(weatherSnap.status === 'error' ? 'weather.unavailable' : 'weather.loading')
      if (details) {
        return ui.showWeather
          ? h(
              'div',
              { className: 'rd-weather-details', role: 'status' },
              h('span', null, data ? `${t('weather.auto')}: ${label}` : label),
              weatherSnap.status === 'error' || data?.stale
                ? h('button', { type: 'button', className: 'rd-link', onClick: () => void loadWeather(true) }, t('weather.retry'))
                : null,
            )
          : null
      }
      if (!ui.showClock && !ui.showWeather) return null
      return h(
        'span',
        { className: 'rd-now' },
        ui.showClock
          ? h(
              'time',
              {
                dateTime: new Date(nowTick).toISOString(),
                title: `${t('clock.label')} · ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
              },
              localClock(nowTick, activeLang),
            )
          : null,
        ui.showWeather
          ? h(
              'span',
              {
                className: 'rd-weather-emoji',
                role: 'img',
                'aria-label': label,
                title: `${label} · Open-Meteo`,
                'data-stale': Boolean(data?.stale),
              },
              symbol ? symbol.emoji : '…',
            )
          : null,
      )
    }

    const renderSettings = () =>
      h(
        'div',
        { className: 'rd-settings', id: 'rd-settings', role: 'group', 'aria-label': t('settings.title') },
        h(
          'div',
          { className: 'rd-settings-top' },
          h('span', { className: 'rd-settings-title' }, t('settings.title')),
          h('button', { type: 'button', className: 'rd-link', onClick: () => { setSettingsOpen(false); settingsButtonRef.current?.focus() } }, t('settings.back')),
        ),
        h(
          'div',
          { className: 'rd-settings-card' },
          h('span', { className: 'rd-settings-label' }, t('settings.language')),
          h(GlassSegmentedTabs, {
            role: 'radiogroup',
            'aria-label': t('settings.language'),
            size: 'xs',
            fullWidth: true,
            glassDisabled,
            value: ui.language,
            onValueChange: changeLanguage,
            options: [
              { value: 'auto', label: t('settings.auto') },
              { value: 'zh', label: '中文' },
              { value: 'en', label: 'English' },
            ],
          }),
          h('span', { className: 'rd-settings-label' }, t('settings.theme')),
          h(GlassSegmentedTabs, {
            role: 'radiogroup',
            'aria-label': t('settings.theme'),
            size: 'xs',
            fullWidth: true,
            glassDisabled,
            value: ui.themeMode,
            onValueChange: (themeMode) => updatePreference({ themeMode }),
            options: [
              { value: 'auto', label: t('settings.themeAuto') },
              { value: 'light', label: t('settings.themeLight') },
              { value: 'dark', label: t('settings.themeDark') },
            ],
          }),
          h('span', { className: 'rd-settings-label' }, t('settings.glass')),
          h(GlassSegmentedTabs, {
            role: 'radiogroup',
            'aria-label': t('settings.glass'),
            size: 'xs',
            fullWidth: true,
            glassDisabled,
            value: ui.glassStyle,
            onValueChange: (glassStyle) => updatePreference({ glassStyle }),
            options: [
              { value: 'liquid', label: t('settings.glassLiquid') },
              { value: 'frosted', label: t('settings.glassFrosted') },
            ],
          }),
          h('p', { className: 'rd-settings-hint' }, t('settings.glassHint')),
        ),
        h(
          'div',
          { className: 'rd-settings-card' },
          h(
            'div',
            { className: 'rd-settings-row' },
            h('span', { className: 'rd-settings-label' }, t('settings.time')),
            h(GlassSwitch, {
              size: 'sm',
              glassDisabled,
              checked: ui.showTime,
              'aria-label': t('settings.time'),
              onChange: (showTime) => updatePreference({ showTime }),
            }),
          ),
          h('p', { className: 'rd-settings-hint' }, t('settings.timeHint')),
          h(
            'div',
            { className: 'rd-settings-row' },
            h('span', { className: 'rd-settings-label' }, t('settings.clock')),
            h(GlassSwitch, {
              size: 'sm',
              glassDisabled,
              checked: ui.showClock,
              'aria-label': t('settings.clock'),
              onChange: (showClock) => updatePreference({ showClock }),
            }),
          ),
          h('p', { className: 'rd-settings-hint' }, t('settings.clockHint')),
          h(
            'div',
            { className: 'rd-settings-row' },
            h('span', { className: 'rd-settings-label' }, t('settings.weather')),
            h(GlassSwitch, {
              size: 'sm',
              glassDisabled,
              checked: ui.showWeather,
              'aria-label': t('settings.weather'),
              onChange: (showWeather) => updatePreference({ showWeather }),
            }),
          ),
          h('p', { className: 'rd-settings-hint' }, t('settings.weatherHint')),
          renderAmbientStatus(true),
          h(
            'div',
            { className: 'rd-weather-sources' },
            h('a', { href: 'https://open-meteo.com/', target: '_blank', rel: 'noopener noreferrer' }, 'Weather: Open-Meteo'),
            h('a', { href: 'https://ipapi.co/', target: '_blank', rel: 'noopener noreferrer' }, 'Location: ipapi.co'),
          ),
        ),
        isFloating
          ? h(
              'div',
              { className: 'rd-settings-card' },
              h('span', { className: 'rd-settings-label' }, t('resize.settings')),
              h('p', { className: 'rd-settings-hint' }, t('resize.settingsHint')),
              h('div', { className: 'rd-settings-actions' }, h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: resetSize }, t('resize.reset'))),
            )
          : null,
        h(
          'div',
          { className: 'rd-settings-card' },
          h('span', { className: 'rd-settings-label' }, t('settings.character')),
          h('p', { className: 'rd-settings-hint' }, t('settings.characterHint')),
          h(
            'div',
            { className: 'rd-avatar-grid', role: 'group', 'aria-label': t('settings.character') },
            h('button', { type: 'button', className: 'rd-settings-choice rd-avatar-choice', title: t('settings.default'), 'aria-label': t('settings.default'), 'aria-pressed': ui.avatar.kind === 'default', onClick: () => { setAvatarDraft(''); updatePreference({ avatar: normalizeAvatar(null) }) } }, h(Icon, { name: 'stack', size: 19 })),
            AVATAR_PRESETS.map((emoji) =>
              h('button', { key: emoji, type: 'button', className: 'rd-settings-choice rd-avatar-choice', 'aria-label': `${t('settings.character')} ${emoji}`, 'aria-pressed': ui.avatar.kind === 'emoji' && ui.avatar.value === emoji, onClick: () => { setAvatarDraft(emoji); updatePreference({ avatar: { kind: 'emoji', value: emoji } }) } }, emoji),
            ),
          ),
          h('label', { className: 'rd-settings-label', htmlFor: 'rd-avatar-custom' }, t('settings.custom')),
          h('input', {
            id: 'rd-avatar-custom',
            type: 'text',
            className: 'rd-settings-custom',
            maxLength: 32,
            value: avatarDraft || (ui.avatar.kind === 'emoji' ? ui.avatar.value : ''),
            placeholder: t('settings.customPlaceholder'),
            onChange: (event) => {
              const val = event.target.value
              setAvatarDraft(val)
              const nextAvatar = normalizeAvatar({ kind: 'emoji', value: val })
              setUi((current) => ({ ...current, avatar: nextAvatar }))
              if (avatarSaveTimerRef.current !== null) window.clearTimeout(avatarSaveTimerRef.current)
              avatarSaveTimerRef.current = window.setTimeout(() => {
                avatarSaveTimerRef.current = null
                updatePreference({ avatar: nextAvatar })
              }, 300)
            },
          }),
          h(
            'div',
            { className: 'rd-settings-actions' },
            h(
              GlassButton,
              {
                variant: 'clear',
                size: 'sm',
                theme: resolvedTheme,
                glassDisabled,
                disabled: avatarLoading,
                onClick: () => avatarFileRef.current?.click(),
              },
              t(avatarLoading ? 'settings.uploading' : 'settings.upload'),
            ),
            h('button', { type: 'button', className: 'rd-link', onClick: () => updatePreference({ avatar: normalizeAvatar(null) }) }, t('settings.reset')),
          ),
          h('input', { type: 'file', accept: AVATAR_IMAGE_TYPES.join(','), hidden: true, ref: avatarFileRef, onChange: uploadCharacter }),
          h('p', { className: 'rd-settings-hint' }, t('settings.uploadHint')),
        ),
        isFloating ? h('p', { className: 'rd-settings-hint' }, t('settings.outsideHint')) : null,
      )

    const openCtxMenuAt = (event, item) => {
      event.preventDefault()
      event.stopPropagation()
      const vw = typeof window !== 'undefined' ? window.innerWidth : 800
      const vh = typeof window !== 'undefined' ? window.innerHeight : 600
      const rect = event.currentTarget?.getBoundingClientRect?.()
      const rawX = Number.isFinite(event.clientX) && event.clientX > 0 ? event.clientX : rect ? rect.left : vw / 2
      const rawY = Number.isFinite(event.clientY) && event.clientY > 0 ? event.clientY : rect ? rect.bottom + 4 : vh / 2
      setCtxMenu({
        item,
        x: Math.max(8, Math.min(vw - 210, rawX)),
        y: Math.max(8, Math.min(vh - 300, rawY)),
      })
    }

    const renderContextMenu = () => {
      if (!ctxMenu) return null
      const { item, x, y } = ctxMenu
      const isPinned = pinnedSet.has(item.path)
      const close = () => setCtxMenu(null)
      const mdLink = `[${item.name}](${toFileUriForDrag(item.path)})`
      return h(
        'div',
        {
          className: 'rd-ctx-menu',
          role: 'menu',
          style: { left: `${x}px`, top: `${y}px` },
          onPointerDown: (e) => e.stopPropagation(),
        },
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); activate(item) } }, h(Icon, { name: 'eye', size: 13 }), t('preview')),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', disabled: snapshot.capabilities?.open === false, onClick: () => { close(); void openNative(item) } }, h(Icon, { name: 'app', size: 13 }), t('open')),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', disabled: snapshot.capabilities?.reveal === false, onClick: () => { close(); void reveal(item) } }, h(Icon, { name: 'folder', size: 13 }), t('reveal')),
        h('div', { className: 'rd-ctx-sep' }),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); togglePin(item) } }, h(Icon, { name: 'pin', size: 13 }), t(isPinned ? 'unpin' : 'pin')),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', disabled: !item.deleteToken || batchBusy, onClick: () => { close(); startRename(item) } }, h(Icon, { name: 'edit', size: 13 }), t('rename')),
        h('div', { className: 'rd-ctx-sep' }),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); void copyTextValue(item.path, 'copied') } }, h(Icon, { name: 'copy', size: 13 }), t('copyPath')),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); void copyTextValue(item.name, 'copiedName') } }, h(Icon, { name: 'doc', size: 13 }), t('menu.copyName')),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); void copyTextValue(mdLink, 'copiedMarkdown') } }, h(Icon, { name: 'attach', size: 13 }), t('menu.copyMarkdown')),
        typeof transport.listForwardTargets === 'function'
          ? h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); void openForward(item) } }, h(Icon, { name: 'forwardChat', size: 13 }), t('forward'))
          : null,
        typeof transport.askAgent === 'function'
          ? h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item', onClick: () => { close(); void handleAskAgent(item, 'inspect', 'current') } }, h(Icon, { name: 'send', size: 13 }), t('askAgent'))
          : null,
        h('div', { className: 'rd-ctx-sep' }),
        h('button', { type: 'button', role: 'menuitem', className: 'rd-ctx-item is-danger', disabled: !item.deleteToken || batchBusy, onClick: () => { close(); void deleteItem(item) } }, h(Icon, { name: 'trashCute', size: 13 }), t('delete')),
      )
    }

    const renderGridCard = (item, index) => {
      const hue = KIND_COLOR[item.kind] || KIND_COLOR.other
      const fileUrl = typeof transport.getFileUrl === 'function' && item.kind === 'image' ? transport.getFileUrl(item.path) : null
      const isPinned = pinnedSet.has(item.path)
      return h(
        'button',
        {
          key: item.path,
          type: 'button',
          role: 'listitem',
          className: 'rd-grid-card',
          'data-rd-index': index,
          'data-active': preview?.path === item.path,
          draggable: true,
          onDragStart: (e) => {
            try {
              e.dataTransfer.setData('text/plain', item.path)
              e.dataTransfer.setData('text/uri-list', toFileUriForDrag(item.path))
            } catch {}
          },
          onContextMenu: (e) => openCtxMenuAt(e, item),
          onClick: () => { setKbIndex(index); activate(item) },
        },
        h(
          'div',
          { className: 'rd-grid-thumb', style: { '--rd-hue': hue } },
          fileUrl
            ? h('img', { src: fileUrl, alt: item.name, loading: 'lazy' })
            : badgeCodeOf(item),
        ),
        h('span', { className: 'rd-grid-name' }, isPinned ? h('span', { className: 'rd-grid-pin', 'aria-hidden': 'true' }, h(Icon, { name: 'pin', size: 11 })) : null, highlightMatches(h, item.name, parsedSearch.terms)),
        h('span', { className: 'rd-grid-meta' }, [formatBytes(item.bytes), ui.showTime ? relativeTime(item.mtime, nowTick, activeLang) : ''].filter(Boolean).join(' · ')),
      )
    }

    const renderRow = (item, index) => {
      const hue = KIND_COLOR[item.kind] || KIND_COLOR.other
      const meta = [
        t(`kind.${item.kind}`),
        formatBytes(item.bytes),
        ui.showTime ? relativeTime(item.mtime, nowTick, activeLang) : '',
      ].filter((part) => typeof part === 'string' && part.length > 0)
      if (item.origin === 'present' && typeof item.sessionTitle === 'string' && item.sessionTitle.length > 0) {
        meta.push(item.sessionTitle)
      } else if (typeof item.rootLabel === 'string' && item.rootLabel.length > 0) {
        meta.push(item.rootLabel)
      }
      const action = pending !== null && pending.endsWith(`:${item.path}`) ? pending : null
      const isAttached = attachedPaths.has(item.path)
      const isActive = preview?.path === item.path
      const isPinned = pinnedSet.has(item.path)
      const isSelected = selected.has(item.path)

      return h(
        'div',
        {
          className: 'rd-row',
          role: 'listitem',
          key: item.path,
          'data-rd-index': index,
          'data-selected': isSelected,
          'data-active': isActive,
          'data-kb-active': kbIndex === index,
          draggable: renaming?.item.path !== item.path,
          onDragStart: (e) => {
            try {
              e.dataTransfer.setData('text/plain', item.path)
              e.dataTransfer.setData('text/uri-list', toFileUriForDrag(item.path))
            } catch {}
          },
          onContextMenu: (e) => openCtxMenuAt(e, item),
        },
        selectionMode
          ? h(
              'div',
              { className: 'rd-check-slot' },
              h('button', {
                type: 'button',
                role: 'checkbox',
                className: 'rd-gcheck-lite',
                'aria-checked': isSelected ? 'true' : 'false',
                disabled: batchBusy || !item.deleteToken,
                'aria-label': t('select.row', { name: item.name }),
                onClick: (e) => {
                  e.stopPropagation()
                  toggleSelection(item.path)
                },
              }),
            )
          : null,
        h(
          'div',
          { className: 'rd-main' },
          h(
            'button',
            {
              type: 'button',
              className: 'rd-tile',
              style: { '--rd-hue': hue },
              title: t('preview'),
              'aria-label': `${t('preview')} — ${item.name}`,
              onClick: () => { setKbIndex(index); activate(item) },
            },
            badgeCodeOf(item),
          ),
          h(
            'div',
            { className: 'rd-text' },
            h(
              'div',
              { className: 'rd-name-line' },
              renaming?.item.path === item.path
                ? h('input', {
                    type: 'text',
                    className: 'rd-rename',
                    'aria-label': t('rename.input', { name: item.name }),
                    value: renaming.name,
                    disabled: renaming.busy,
                    ref: (node) => {
                      if (node && justStartedRenameRef.current) {
                        justStartedRenameRef.current = false
                        node.focus()
                        const dot = node.value.lastIndexOf('.')
                        node.setSelectionRange(0, dot > 0 ? dot : node.value.length)
                      }
                    },
                    onChange: (event) => {
                      const next = { ...renameRef.current, name: event.target.value }
                      renameRef.current = next
                      setRenaming(next)
                    },
                    onBlur: () => void commitRename(),
                    onKeyDown: (event) => {
                      if (event.key === 'Enter' && !event.nativeEvent.isComposing && event.keyCode !== 229) {
                        event.preventDefault()
                        void commitRename()
                      } else if (event.key === 'Escape') {
                        event.preventDefault()
                        event.stopPropagation()
                        cancelRename()
                      }
                    },
                  })
                : h(
                    'button',
                    {
                      type: 'button',
                      className: 'rd-name rd-name-button',
                      title: `${item.path}`,
                      disabled: batchBusy,
                      onClick: () => { setKbIndex(index); activate(item) },
                      onDoubleClick: (e) => {
                        e.stopPropagation()
                        if (item.deleteToken) startRename(item)
                      },
                    },
                    highlightMatches(h, item.name, parsedSearch.terms),
                  ),
              isPinned ? h('span', { className: 'rd-pin-badge' }, t('filter.pinned')) : null,
              item.origin === 'present' ? h('span', { className: 'rd-badge' }, t('origin.present')) : null,
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'rd-details',
                onClick: () => { setKbIndex(index); activate(item) },
                title: item.path,
              },
              h('span', { className: 'rd-meta' }, meta.map((part, partIndex) => h('span', { key: partIndex, className: 'rd-meta-part' }, part))),
              item.description ? h('span', { className: 'rd-desc' }, highlightMatches(h, item.description, parsedSearch.terms)) : null,
            ),
            Array.isArray(item.tags) && item.tags.length > 0
              ? h('div', { className: 'rd-tag-row' }, ...item.tags.map((tag) => h('span', { key: tag, className: 'rd-tag' }, tag)))
              : null,
          ),
        ),
        h(
          'span',
          { className: 'rd-actions' },
          h('button', { className: 'rd-mini', type: 'button', 'data-pinned': isPinned ? 'true' : 'false', title: t(isPinned ? 'unpin' : 'pin'), 'aria-label': `${t(isPinned ? 'unpin' : 'pin')} — ${item.name}`, onClick: () => togglePin(item) }, h(Icon, { name: 'pin', size: 13 })),
          typeof transport.listForwardTargets === 'function'
            ? h('button', { className: 'rd-mini', type: 'button', title: t('forward'), 'aria-label': `${t('forward')} — ${item.name}`, onClick: () => void openForward(item) }, h(Icon, { name: 'forwardChat', size: 13 }))
            : null,
          typeof transport.openInHost === 'function'
            ? h('button', { className: 'rd-mini', type: 'button', disabled: action !== null, title: t('openInHost'), 'aria-label': `${t('openInHost')} — ${item.name}`, onClick: () => void openInHost(item) }, h(Icon, { name: 'pane', size: 13 }))
            : null,
          typeof transport.attachToChat === 'function'
            ? h('button', { className: 'rd-mini', type: 'button', 'data-attached': isAttached ? 'true' : 'false', title: t('attached.toggle'), 'aria-label': `${t('attachToChat')} — ${item.name}`, onClick: () => void toggleAttachToChat(item) }, h(Icon, { name: 'attach', size: 13 }))
            : null,
          typeof transport.askAgent === 'function'
            ? h('button', { className: 'rd-mini', type: 'button', title: t('askAgent'), 'aria-label': `${t('askAgent')} — ${item.name}`, onClick: () => void handleAskAgent(item, 'inspect', 'current') }, h(Icon, { name: 'send', size: 13 }))
            : null,
          h('button', { className: 'rd-mini', type: 'button', disabled: snapshot.capabilities?.open === false || action !== null, title: t('open'), 'aria-label': `${t('open')} — ${item.name}`, onClick: () => void openNative(item) }, h(Icon, { name: 'app', size: 13 })),
          h('button', { className: 'rd-mini', type: 'button', disabled: snapshot.capabilities?.reveal === false || action !== null, title: t('reveal'), 'aria-label': `${t('reveal')} — ${item.name}`, onClick: () => void reveal(item) }, h(Icon, { name: 'folder', size: 13 })),
          h('button', { className: 'rd-mini', type: 'button', title: t('menu.more'), 'aria-label': `${t('menu.more')} — ${item.name}`, onClick: (e) => openCtxMenuAt(e, item) }, h(Icon, { name: 'more', size: 13 })),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rd-delete',
            title: `${t(deleting === item.path ? 'delete.busy' : 'delete')} — ${item.name}`,
            'aria-label': selectionMode ? t('select.row', { name: item.name }) : `${t('delete')} — ${item.name}`,
            'aria-pressed': selectionMode ? isSelected : undefined,
            disabled: batchBusy || renaming?.item.path === item.path || !item.deleteToken || deletingRef.current.has(item.path),
            onPointerDown: (event) => startSweep(event, item, index),
            onClick: (event) => {
              event.stopPropagation()
              if (event.detail > 0 && sweepClickRef.current) {
                sweepClickRef.current = false
                return
              }
              if (selectionMode) {
                toggleSelection(item.path)
              } else {
                bubbleHearts(event.currentTarget)
                void deleteItem(item)
              }
            },
          },
          deleting === item.path ? h('span', { className: 'rd-spinner sm', 'aria-hidden': 'true' }) : h(Icon, { name: 'trashCute', size: 16 }),
        ),
      )
    }

    const renderPreviewSurfaceContent = (item, { inlineInspector = false } = {}) => {
      const hue = KIND_COLOR[item.kind] || KIND_COLOR.other
      const meta = [
        t(`kind.${item.kind}`),
        formatBytes(item.bytes),
        ui.showTime ? relativeTime(item.mtime, nowTick, activeLang) : '',
      ].filter((part) => typeof part === 'string' && part.length > 0).join(' · ')
      const fileUrl = typeof transport.getFileUrl === 'function' ? transport.getFileUrl(item.path) : null
      const isAttached = attachedPaths.has(item.path)
      const isPinned = pinnedSet.has(item.path)
      const ext = String(item.ext || '').toLowerCase()
      const currentIdx = visible.findIndex((entry) => entry.path === item.path)
      const prevItem = currentIdx > 0 ? visible[currentIdx - 1] : null
      const nextItem = currentIdx >= 0 && currentIdx < visible.length - 1 ? visible[currentIdx + 1] : null
      const openSafeLink = (href) => {
        if (typeof transport.openExternalLink === 'function') void transport.openExternalLink(href)
        else window.open(href, '_blank', 'noopener,noreferrer')
      }

      const renderRichTextBody = (text) => {
        const isMd = ext === 'md' || ext === 'markdown'
        const isCsv = ext === 'csv' || ext === 'tsv'
        const isJson = ext === 'json'
        const isWeb = item.kind === 'web'
        const toggleLabel = isCsv
          ? (previewState.view === 'rendered' ? 'previewCode' : 'preview.table')
          : isJson
            ? (previewState.view === 'rendered' ? 'previewCode' : 'preview.tree')
            : (previewState.view === 'rendered' ? 'previewCode' : 'previewRendered')

        let inner
        if (isWeb) {
          inner = previewState.view === 'code'
            ? h('pre', { className: 'rd-text-preview' }, text)
            : fileUrl
              ? h('iframe', { className: 'rd-frame', sandbox: 'allow-scripts allow-popups allow-forms allow-modals', src: fileUrl, title: item.name })
              : h('iframe', { className: 'rd-frame', sandbox: 'allow-scripts', srcDoc: text, title: item.name })
        } else if (isMd) {
          inner = previewState.view === 'code'
            ? h('pre', { className: 'rd-text-preview' }, text)
            : renderMarkdownPreview(h, text, { onOpenLink: openSafeLink, onCopy: (code) => void copyTextValue(code, 'copiedText') })
        } else if (isCsv) {
          inner = previewState.view === 'code'
            ? h('pre', { className: 'rd-text-preview' }, text)
            : renderCsvPreview(
                h,
                text,
                ext,
                csvSort,
                (col) => setCsvSort((s) => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' })),
                { React, t, fileKey: item.path },
              )
        } else if (isJson) {
          inner = previewState.view === 'code'
            ? h('pre', { className: 'rd-text-preview' }, text)
            : renderJsonPreview(h, text, jsonCollapsed, (path, next) => setJsonCollapsed((m) => ({ ...m, [path]: next })))
        } else {
          inner = h('pre', { className: 'rd-text-preview' }, text)
        }

        return h(
          React.Fragment,
          null,
          h(
            'div',
            { className: 'rd-preview-bar' },
            h('span', null, formatBytes(item.bytes) || item.name, previewState.data?.truncated ? ` · ${t('preview.partial')}` : ''),
            h(
              'div',
              { style: { display: 'flex', gap: '6px' } },
              isWeb || isMd || isCsv || isJson
                ? h('button', { type: 'button', className: 'rd-mode-pill', onClick: () => setPreviewState((s) => ({ ...s, view: s.view === 'rendered' ? 'code' : 'rendered' })) }, t(toggleLabel))
                : null,
              h('button', { type: 'button', className: 'rd-link', onClick: () => void copyTextValue(text, 'copiedText') }, t('copyText')),
            ),
          ),
          inner,
        )
      }

      const renderImageBody = (src) =>
        h(
          React.Fragment,
          null,
          h(
            'div',
            { className: 'rd-preview-bar' },
            h('span', null, `${Math.round(imgZoom * 100)}%`),
            h(
              'div',
              { style: { display: 'flex', gap: '4px' } },
              h('button', { type: 'button', className: 'rd-link', 'aria-label': t('preview.zoomOut'), onClick: () => setImgZoom((z) => Math.max(0.25, Math.round((z - 0.25) * 100) / 100)) }, '−'),
              h('button', { type: 'button', className: 'rd-link', onClick: () => setImgZoom(1) }, t('preview.zoomFit')),
              h('button', { type: 'button', className: 'rd-link', 'aria-label': t('preview.zoomIn'), onClick: () => setImgZoom((z) => Math.min(4, Math.round((z + 0.25) * 100) / 100)) }, '+'),
            ),
          ),
          h(
            'div',
            { className: `rd-image-wrap${ext === 'svg' || ext === 'png' || ext === 'webp' ? ' is-checker' : ''}` },
            h('img', {
              className: 'rd-image rd-image-zoom',
              src,
              alt: item.name,
              title: item.name,
              style: imgZoom === 1 ? undefined : { transform: `scale(${imgZoom})` },
            }),
          ),
        )

      let body
      // An iframe with a CSV/TSV URL starts a browser download even if replaced
      // on the next render. Wait for this file's text, including on first paint.
      const usesAsyncPreview = item.previewable === true && (fileUrl
        ? usesTextPreview(item) && typeof transport.fetchText === 'function'
        : typeof transport.readFile === 'function')
      if (usesAsyncPreview && previewState.path !== item.path) {
        body = h('div', { className: 'rd-status', role: 'status' }, h('span', { className: 'rd-spinner' }), h('span', null, t('previewLoading')))
      } else if (item.kind === 'media') {
        const mediaSrc = fileUrl || previewState.data?.dataUrl
        if (mediaSrc) {
          body = h(
            'div',
            { className: 'rd-media-wrap' },
            isAudioExt(ext)
              ? h('audio', { controls: true, src: mediaSrc, preload: 'metadata' })
              : h('video', { controls: true, src: mediaSrc, preload: 'metadata' }),
          )
        } else if (previewState.status === 'loading') {
          body = h('div', { className: 'rd-status', role: 'status' }, h('span', { className: 'rd-spinner' }), h('span', null, t('previewLoading')))
        }
      } else if (fileUrl) {
        if (item.kind === 'image') {
          body = renderImageBody(fileUrl)
        } else if (usesAsyncPreview) {
          if (typeof previewState.data?.text === 'string') body = renderRichTextBody(previewState.data.text)
        } else if (item.previewable === true) {
          body = h('iframe', {
            className: `rd-frame${item.kind === 'pdf' ? ' rd-frame-pdf' : ''}`,
            src: fileUrl,
            title: item.name,
            ...(item.kind === 'web' ? { sandbox: 'allow-scripts allow-popups allow-forms allow-modals' } : {}),
          })
        }
      } else if (item.previewable === true) {
        if (previewState.status === 'loading') {
          body = h('div', { className: 'rd-status', role: 'status' }, h('span', { className: 'rd-spinner' }), h('span', null, t('previewLoading')))
        } else if (previewState.status === 'error') {
          body = h('div', { className: 'rd-nopreview' }, h('span', { className: 'rd-nopreview-text' }, previewState.error || t('noPreview')))
        } else if (previewState.data?.tooLarge) {
          body = h(
            'div',
            { className: 'rd-nopreview' },
            h('span', { className: 'rd-nopreview-icon' }, h(Icon, { name: 'stack', size: 20 })),
            h('span', { className: 'rd-nopreview-text' }, t('previewTooLarge', { size: formatBytes(previewState.data.bytes) })),
            h(
              'div',
              { className: 'rd-nopreview-actions' },
              typeof transport.openInHost === 'function'
                ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openInHost(item) }, t('openInHost'))
                : null,
              h(GlassButton, { variant: 'tinted', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openNative(item) }, t('open')),
            ),
          )
        } else if (previewState.data?.kind === 'image' && previewState.data?.dataUrl) {
          body = renderImageBody(previewState.data.dataUrl)
        } else if (typeof previewState.data?.text === 'string') {
          body = renderRichTextBody(previewState.data.text)
        } else if (previewState.data?.kind === 'pdf' && previewState.blobUrl) {
          body = h(
            'object',
            { className: 'rd-frame', data: previewState.blobUrl, type: 'application/pdf', 'aria-label': item.name },
            h(
              'div',
              { className: 'rd-nopreview' },
              h('span', { className: 'rd-nopreview-icon' }, h(Icon, { name: 'stack', size: 20 })),
              h('span', { className: 'rd-nopreview-text' }, t('noPreview')),
              h(
                'div',
                { className: 'rd-nopreview-actions' },
                typeof transport.openInHost === 'function'
                  ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openInHost(item) }, t('openInHost'))
                  : null,
                h(GlassButton, { variant: 'tinted', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openNative(item) }, t('open')),
              ),
            ),
          )
        }
      }

      if (!body) {
        body = h(
          'div',
          { className: 'rd-nopreview' },
          h('span', { className: 'rd-nopreview-icon', 'aria-hidden': 'true' }, h(Icon, { name: 'stack', size: 20 })),
          h('span', { className: 'rd-nopreview-text' }, t('noPreview')),
          h(
            'div',
            { className: 'rd-nopreview-actions' },
            typeof transport.openInHost === 'function'
              ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openInHost(item) }, t('openInHost'))
              : null,
            h(GlassButton, { variant: 'tinted', size: 'sm', theme: resolvedTheme, glassDisabled, disabled: snapshot.capabilities?.open === false, onClick: () => void openNative(item) }, t('open')),
          ),
        )
      }

      const hasAgentBar =
        typeof transport.askAgent === 'function' ||
        typeof transport.attachToChat === 'function' ||
        typeof transport.openInHost === 'function'

      return h(
        React.Fragment,
        null,
        h(
          'div',
          { className: 'rd-modal-head' },
          h('span', { className: 'rd-modal-tile', style: { '--rd-hue': hue }, 'aria-hidden': 'true' }, badgeCodeOf(item)),
          h('span', { className: 'rd-modal-text' }, h('span', { className: 'rd-modal-name' }, item.name), h('span', { className: 'rd-modal-path', title: item.path }, middleEllipsis(item.path, 72))),
          h(
            'span',
            { className: 'rd-modal-actions' },
            h('button', { className: 'rd-mini', type: 'button', disabled: !prevItem, title: t('preview.prev'), 'aria-label': t('preview.prev'), onClick: () => prevItem && setPreview(prevItem) }, h(Icon, { name: 'chevronLeft', size: 14 })),
            h('button', { className: 'rd-mini', type: 'button', disabled: !nextItem, title: t('preview.next'), 'aria-label': t('preview.next'), onClick: () => nextItem && setPreview(nextItem) }, h(Icon, { name: 'chevronRight', size: 14 })),
            h('button', { className: 'rd-mini', type: 'button', 'data-pinned': isPinned ? 'true' : 'false', title: t(isPinned ? 'unpin' : 'pin'), 'aria-label': t(isPinned ? 'unpin' : 'pin'), onClick: () => togglePin(item) }, h(Icon, { name: 'pin', size: 14 })),
            fileUrl
              ? h('button', { className: 'rd-mini', type: 'button', title: t('newTab'), 'aria-label': t('newTab'), onClick: () => window.open(fileUrl, '_blank', 'noopener,noreferrer') }, h(Icon, { name: 'external', size: 14 }))
              : null,
            h('button', { className: 'rd-mini', type: 'button', title: t('copyPath'), 'aria-label': t('copyPath'), onClick: () => void copyTextValue(item.path, 'copied') }, h(Icon, { name: 'copy', size: 14 })),
            h('button', { className: 'rd-mini', type: 'button', disabled: snapshot.capabilities?.open === false, title: t('open'), 'aria-label': t('open'), onClick: () => void openNative(item) }, h(Icon, { name: 'app', size: 14 })),
            h('button', { className: 'rd-mini', type: 'button', disabled: snapshot.capabilities?.reveal === false, title: t('reveal'), 'aria-label': t('reveal'), onClick: () => void reveal(item) }, h(Icon, { name: 'folder', size: 14 })),
            !inlineInspector
              ? h('button', { className: 'rd-mini', type: 'button', ref: (node) => { closeRef.current = node }, title: t('close'), 'aria-label': t('close'), onClick: () => setPreview(null) }, h(Icon, { name: 'close', size: 14 }))
              : null,
          ),
        ),
        hasAgentBar
          ? h(
              'div',
              { className: 'rd-modal-agent-bar' },
              typeof transport.openInHost === 'function'
                ? h(GlassButton, { variant: 'clear', size: 'xs', theme: resolvedTheme, glassDisabled, icon: h(Icon, { name: 'pane', size: 12 }), onClick: () => void openInHost(item) }, t('openInHost'))
                : null,
              typeof transport.attachToChat === 'function'
                ? h(
                    GlassButton,
                    {
                      variant: isAttached ? 'tinted' : 'clear',
                      size: 'xs',
                      theme: resolvedTheme,
                      glassDisabled,
                      icon: h(Icon, { name: 'attach', size: 12 }),
                      onClick: () => void toggleAttachToChat(item),
                    },
                    t('attachToChat'),
                  )
                : null,
              typeof transport.askAgent === 'function'
                ? [
                    h(GlassButton, { key: 'sum', variant: 'clear', size: 'xs', theme: resolvedTheme, glassDisabled, icon: h(Icon, { name: 'doc', size: 12 }), onClick: () => void handleAskAgent(item, 'summarize', 'current') }, t('ask.summarize')),
                    h(GlassButton, { key: 'rev', variant: 'clear', size: 'xs', theme: resolvedTheme, glassDisabled, icon: h(Icon, { name: 'eye', size: 12 }), onClick: () => void handleAskAgent(item, 'review', 'current') }, t('ask.review')),
                    h(GlassButton, { key: 'new', variant: 'clear', size: 'xs', theme: resolvedTheme, glassDisabled, icon: h(Icon, { name: 'newChat', size: 12 }), onClick: () => void handleAskAgent(item, 'inspect', 'new') }, t('ask.newChat')),
                  ]
                : null,
            )
          : null,
        h('div', { className: 'rd-modal-body' }, body),
        typeof transport.setItemMeta === 'function' && metaDraft.path === item.path
          ? h(
              'div',
              { className: 'rd-meta-editor' },
              h(
                'div',
                { className: 'rd-meta-row' },
                h(
                  'div',
                  { className: 'rd-tag-composer' },
                  ...metaDraft.tags.map((tag) =>
                    h(
                      'span',
                      { key: tag, className: 'rd-tag' },
                      tag,
                      h('button', {
                        type: 'button',
                        'aria-label': `Remove ${tag}`,
                        onClick: () => {
                          const next = metaDraft.tags.filter((x) => x !== tag)
                          void saveItemMeta(item, next, metaDraft.note)
                        },
                      }, '×'),
                    ),
                  ),
                  h('input', {
                    type: 'text',
                    className: 'rd-meta-input',
                    placeholder: t('meta.tagsPlaceholder'),
                    value: metaDraft.tagInput,
                    maxLength: 32,
                    onChange: (e) => setMetaDraft((s) => ({ ...s, tagInput: e.target.value })),
                    onKeyDown: (e) => {
                      if (e.key === 'Enter' && metaDraft.tagInput.trim()) {
                        e.preventDefault()
                        const added = metaDraft.tagInput.trim()
                        const next = metaDraft.tags.includes(added) ? metaDraft.tags : [...metaDraft.tags, added].slice(0, 10)
                        setMetaDraft((s) => ({ ...s, tagInput: '', tags: next }))
                        void saveItemMeta(item, next, metaDraft.note)
                      }
                    },
                  }),
                ),
              ),
              h(
                'div',
                { className: 'rd-meta-row' },
                h('input', {
                  type: 'text',
                  className: 'rd-meta-input',
                  placeholder: t('meta.notePlaceholder'),
                  value: metaDraft.note,
                  maxLength: 500,
                  onChange: (e) => setMetaDraft((s) => ({ ...s, note: e.target.value })),
                  onKeyDown: (e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      void saveItemMeta(item, metaDraft.tags, metaDraft.note)
                    }
                  },
                }),
                h('button', { type: 'button', className: 'rd-link', disabled: metaDraft.saving, onClick: () => void saveItemMeta(item, metaDraft.tags, metaDraft.note) }, t('meta.save')),
              ),
            )
          : null,
        h(
          'div',
          { className: 'rd-foot' },
          h('span', { className: 'rd-foot-text' }, meta),
          h('span', { className: 'rd-foot-text' }, (item.sessionTitle ? `${t('origin.present')}: ${item.sessionTitle}` : '') || item.rootLabel || ''),
        ),
      )
    }

    const renderPreviewModal = (item) =>
      h(
        'div',
        { className: 'rd-backdrop', onPointerDown: (event) => { if (event.target === event.currentTarget) setPreview(null) } },
        h(
          GlassSurface,
          {
            variant: 'pane',
            theme: resolvedTheme,
            glassDisabled,
            className: 'rd-modal',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': item.name,
            ref: previewDialogRef,
          },
          renderPreviewSurfaceContent(item, { inlineInspector: false }),
        ),
      )

    const rootProps = {
      className: 'rd-root',
      'data-window-drag-exclude': 'true',
      'data-layout': isFloating ? 'floating' : 'embedded',
      'data-theme': resolvedTheme,
      ...(surfaceMode ? { 'data-surface': surfaceMode } : {}),
      ...(hostName ? { 'data-host': hostName } : {}),
      ...(isSplitWorkbench ? { 'data-workbench': 'split' } : {}),
      ...(surfaceMode === 'inline' && Number.isFinite(maxInlineHeight)
        ? { style: { '--rd-inline-max-h': `${Math.min(620, Math.max(260, maxInlineHeight))}px` } }
        : {}),
      ref: rootRef,
    }

    if (isFloating && ui.collapsed) {
      const fresh = items.some((item) => Number.isFinite(item.mtime) && nowTick - item.mtime < FRESH_MS)
      return h(
        'div',
        { ...rootProps, 'data-rd-root': 'collapsed' },
        h('style', { key: 'rd-style' }, PANEL_CSS),
        h(
          GlassButton,
          {
            variant: 'pill',
            size: 'md',
            pull: false,
            theme: resolvedTheme,
            glassDisabled,
            className: 'rd-pill',
            'data-drag-pill': 'true',
            onClick: () => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false
                return
              }
              toggleCollapsed()
            },
            onPointerDown: onDragStart,
            onPointerMove: onDragMove,
            onPointerUp: onDragEnd,
            onPointerCancel: onDragEnd,
            title: t('expand'),
            'aria-label': `${t('expand')} (${counts.all})`,
          },
          h('span', { className: 'rd-pill-mark' }, h(Character, { avatar: ui.avatar, size: 13 })),
          h('span', null, t('title')),
          h('span', { className: 'rd-pill-n' }, String(counts.all)),
          fresh ? h('span', { className: 'rd-fresh', 'aria-hidden': 'true' }) : null,
        ),
        toast !== null
          ? h(
              'div',
              { className: 'rd-toast-wrap', key: 'toast' },
              h(GlassSurface, { variant: 'toast', theme: resolvedTheme, glassDisabled, className: 'rd-toast', role: 'status' }, h(Icon, { name: 'check', size: 13 }), toast),
            )
          : null,
      )
    }

    const viewMode = ui.viewMode || 'list'
    const groupedEntries = React.useMemo(
      () => groupDeliverables(visible.slice(0, rowLimit), ui.groupBy || 'day', nowTick, activeLang, ui.showTime, pinnedSet),
      [visible, rowLimit, ui.groupBy, nowTick, activeLang, ui.showTime, pinnedSet],
    )
    const rows = []
    if (viewMode === 'grid') {
      const gridItems = visible.slice(0, rowLimit)
      rows.push(
        h('div', { className: 'rd-grid-items', key: 'grid-wrap' }, ...gridItems.map((item, idx) => renderGridCard(item, idx))),
      )
    } else {
      let itemIdx = 0
      for (const entry of groupedEntries) {
        if (entry.kind === 'header') {
          rows.push(h('div', { className: 'rd-day', role: 'presentation', key: entry.key }, entry.label))
        } else {
          rows.push(renderRow(entry.item, itemIdx++))
        }
      }
    }

    const stats = snapshot.stats
    const hasTools =
      typeof transport.findDuplicates === 'function' ||
      typeof transport.getHistory === 'function' ||
      typeof transport.getDiagnostics === 'function'
    const hasActiveFilter = query.trim().length > 0 || (ui.filterMode === 'directories' ? Boolean(directory) : ui.filter !== 'all')

    const paletteCommands = [
      { id: 'refresh', label: t('palette.refresh'), keywords: 'reload sync', run: () => void loadList(true) },
      { id: 'theme', label: t('palette.toggleTheme'), keywords: 'dark light auto', run: () => updatePreference({ themeMode: ui.themeMode === 'auto' ? 'light' : ui.themeMode === 'light' ? 'dark' : 'auto' }) },
      { id: 'glass', label: t('palette.toggleGlass'), keywords: 'liquid frosted', run: () => updatePreference({ glassStyle: ui.glassStyle === 'frosted' ? 'liquid' : 'frosted' }) },
      { id: 'lang', label: t('palette.toggleLang'), keywords: 'chinese english zh en', run: () => changeLanguage(activeLang === 'zh' ? 'en' : 'zh') },
      { id: 'organizer', label: t('palette.openOrganizer'), keywords: 'categories folders rules', run: () => openOrganizer(ui.filterMode) },
      { id: 'settings', label: t('palette.openSettings'), keywords: 'avatar clock weather', run: () => setSettingsOpen(true) },
      ...(hasTools ? [{ id: 'tools', label: t('palette.openTools'), keywords: 'duplicates history undo diagnostics', run: () => setToolsTab('duplicates') }] : []),
      { id: 'sort-size', label: `${t('sort.label')}: ${t('sort.size')}`, keywords: 'sort largest', run: () => updatePreference({ sortBy: 'size' }) },
      { id: 'sort-newest', label: `${t('sort.label')}: ${t('sort.newest')}`, keywords: 'sort time', run: () => updatePreference({ sortBy: 'newest' }) },
      { id: 'view-grid', label: `${t('view.grid')}`, keywords: 'layout cards', run: () => updatePreference({ viewMode: 'grid' }) },
      { id: 'view-list', label: `${t('view.list')}`, keywords: 'layout rows', run: () => updatePreference({ viewMode: 'list' }) },
      ...ui.savedSearches.map((value) => ({
        id: 'search-' + value, label: t('search.apply', { value }), keywords: 'search saved',
        run: () => setQuery(value),
      })),
    ]

    const onListKeyDown = (event) => {
      if (renaming || event.target?.tagName === 'INPUT' || event.target?.tagName === 'TEXTAREA') return
      if (visible.length === 0) return
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setKbIndex((i) => Math.min(visible.length - 1, i + 1))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setKbIndex((i) => Math.max(0, i - 1))
      } else if (event.key === 'Enter' && kbIndex >= 0 && visible[kbIndex]) {
        event.preventDefault()
        activate(visible[kbIndex])
      } else if (event.key === ' ' && kbIndex >= 0 && visible[kbIndex]) {
        event.preventDefault()
        setSelectionMode(true)
        toggleSelection(visible[kbIndex].path)
      } else if (event.key === 'F2' && kbIndex >= 0 && visible[kbIndex]?.deleteToken) {
        event.preventDefault()
        startRename(visible[kbIndex])
      } else if ((event.key === 'p' || event.key === 'P') && kbIndex >= 0 && visible[kbIndex]) {
        event.preventDefault()
        togglePin(visible[kbIndex])
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'c' && kbIndex >= 0 && visible[kbIndex]) {
        const sel = window.getSelection?.()?.toString()
        if (!sel) {
          event.preventDefault()
          void copyTextValue(visible[kbIndex].path, 'copied')
        }
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'a') {
        event.preventDefault()
        setSelectionMode(true)
        setSelected(new Set(visible.map((e) => e.path)))
      }
    }

    const listPaneContent = h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'rd-tools' },
        h(SearchBar, {
          query, setQuery, saved: ui.savedSearches, prefsStatus, t, resolvedTheme, glassDisabled,
          onSave: (savedSearches) => updatePreference({ savedSearches }),
        }),
        h(
          'div',
          { className: 'rd-filter-top' },
          h(GlassSegmentedTabs, {
            role: 'radiogroup',
            'aria-label': t('organizer.title'),
            size: 'xs',
            glassDisabled,
            value: ui.filterMode,
            onValueChange: switchFilterMode,
            options: [
              { value: 'categories', label: t('organizer.filterTypes') },
              { value: 'directories', label: t('organizer.filterDirectories') },
            ],
          }),
          h(
            'button',
            { type: 'button', className: 'rd-filter-edit', title: t('organizer.edit'), onClick: () => openOrganizer(ui.filterMode) },
            h(Icon, { name: 'edit', size: 12 }),
            t('organizer.edit'),
          ),
        ),
        h(
          'div',
          { className: 'rd-chips-wrap' },
          h(
            'div',
            {
              className: 'rd-chips',
              role: 'group',
              'aria-label': t('title'),
              ref: chipsRef,
              onWheel: (e) => {
                const el = chipsRef.current
                if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
                if (el.scrollWidth > el.clientWidth) {
                  el.scrollLeft += e.deltaY
                  e.preventDefault()
                }
              },
            },
            filters.map((filter) =>
              h(
                'button',
                {
                  key: filter.key,
                  type: 'button',
                  className: 'rd-chip',
                  'aria-pressed': (ui.filterMode === 'directories' ? (directory || '') === filter.key : activeCategory?.key === filter.key) ? 'true' : 'false',
                  onClick: () => selectFilter(filter.key),
                },
                filter.label,
                h('span', { className: 'rd-chip-n' }, String(filter.count)),
              ),
            ),
          ),
        ),
        h(
          'div',
          { className: 'rd-toolbar-row' },
          h(
            'select',
            {
              className: 'rd-select-native',
              'aria-label': t('sort.label'),
              value: ui.sortBy || 'newest',
              onChange: (e) => updatePreference({ sortBy: e.target.value }),
            },
            ...['newest', 'oldest', 'name', 'size', 'kind', 'presented'].map((opt) =>
              h('option', { key: opt, value: opt }, t(`sort.${opt}`)),
            ),
          ),
          h(
            'select',
            {
              className: 'rd-select-native',
              'aria-label': t('group.label'),
              value: ui.groupBy || 'day',
              onChange: (e) => updatePreference({ groupBy: e.target.value }),
            },
            ...['day', 'kind', 'directory', 'none'].map((opt) =>
              h('option', { key: opt, value: opt }, t(`group.${opt}`)),
            ),
          ),
          hasActiveFilter
            ? h('span', { className: 'rd-match-count' }, t('search.matches', { shown: visible.length, total: items.length }))
            : null,
          h(
            'div',
            { className: 'rd-view-switch', role: 'group', 'aria-label': t('view.list') },
            h('button', { type: 'button', className: 'rd-view-btn', title: t('view.list'), 'aria-label': t('view.list'), 'aria-pressed': viewMode === 'list', onClick: () => updatePreference({ viewMode: 'list' }) }, h(Icon, { name: 'list', size: 12 })),
            h('button', { type: 'button', className: 'rd-view-btn', title: t('view.compact'), 'aria-label': t('view.compact'), 'aria-pressed': viewMode === 'compact', onClick: () => updatePreference({ viewMode: 'compact' }) }, h(Icon, { name: 'compact', size: 12 })),
            h('button', { type: 'button', className: 'rd-view-btn', title: t('view.grid'), 'aria-label': t('view.grid'), 'aria-pressed': viewMode === 'grid', onClick: () => updatePreference({ viewMode: 'grid' }) }, h(Icon, { name: 'grid', size: 12 })),
          ),
        ),
        attachedPaths.size > 0 && typeof transport.attachToChat === 'function'
          ? h(
              'div',
              { className: 'rd-context-bar', role: 'status' },
              h('span', { className: 'rd-context-bar-label' }, h(Icon, { name: 'attach', size: 12 }), t('attached.count', { n: attachedPaths.size })),
              h('button', { type: 'button', className: 'rd-link', onClick: () => void clearAttached() }, t('attached.clear')),
            )
          : null,
        h(
          'div',
          { className: 'rd-selection-slot' },
          selectionMode
            ? h(
                'div',
                { className: 'rd-select-bar', role: 'group', 'aria-label': t('select') },
                h('strong', { role: 'status' }, t('select.count', { n: visible.filter((item) => selected.has(item.path)).length })),
                h('button', { type: 'button', className: 'rd-link', disabled: batchBusy, title: t('select.all'), onClick: () => setSelected(new Set(visible.map((item) => item.path))) }, t('select.allShort')),
                h('button', { type: 'button', className: 'rd-icon', disabled: batchBusy, title: t('select.cancel'), 'aria-label': t('select.cancel'), onClick: cancelSelection }, h(Icon, { name: 'close', size: 13 })),
                h(
                  GlassButton,
                  {
                    variant: 'danger',
                    size: 'xs',
                    theme: resolvedTheme,
                    glassDisabled,
                    disabled: batchBusy || !visible.some((item) => selected.has(item.path)),
                    onClick: (event) => {
                      bubbleHearts(event.currentTarget)
                      void deleteSelected()
                    },
                  },
                  batchBusy ? h('span', { className: 'rd-spinner sm', 'aria-hidden': 'true' }) : t('select.trashShort'),
                ),
              )
            : h(
                'div',
                { className: 'rd-select-toggle' },
                h('span', { className: 'rd-select-hint' }, t('select.hint')),
                h('button', { type: 'button', className: 'rd-link', disabled: batchBusy, onClick: () => setSelectionMode(true) }, t('select')),
              ),
        ),
      ),
      (snapshot.status === 'loading' || snapshot.status === 'idle') && items.length === 0
        ? h('div', { className: 'rd-status', role: 'status' }, h('span', { className: 'rd-spinner', 'aria-hidden': 'true' }), h('span', null, t('loading')))
        : snapshot.status === 'error'
          ? h(
              'div',
              { className: 'rd-status', role: 'alert' },
              h(Icon, { name: 'spark', size: 18 }),
              h('span', null, t('error.title')),
              h('span', { style: { opacity: 0.7 } }, snapshot.error || ''),
              h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void loadList(true) }, t('retry')),
            )
          : visible.length === 0
            ? h(
                'div',
                { className: 'rd-empty' },
                h('span', { className: 'rd-empty-icon', 'aria-hidden': 'true' }, h(Icon, { name: 'spark', size: 18 })),
                h('span', { className: 'rd-empty-title' }, items.length === 0 ? t('empty.title') : t('empty.filtered')),
                h('span', { className: 'rd-empty-hint' }, items.length === 0 ? t('empty.hint') : ''),
                items.length === 0
                  ? h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => openOrganizer('directories') }, t('organizer.addDirectory'))
                  : h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: clearAllFilters }, t('search.resetFilters')),
              )
            : h(
                'div',
                {
                  className: 'rd-list',
                  role: 'list',
                  tabIndex: 0,
                  ref: listRef,
                  'data-select-mode': selectionMode,
                  'data-view': viewMode,
                  onKeyDown: onListKeyDown,
                  onScroll: (event) => {
                    const node = event.currentTarget
                    if (node.scrollHeight - node.scrollTop - node.clientHeight < 160) {
                      setRowLimit((current) => Math.min(visible.length, current + ROW_BATCH))
                    }
                  },
                },
                rows,
                rowLimit < visible.length
                  ? h(
                      'div',
                      { className: 'rd-more' },
                      h('span', null, t('more.count', { shown: rowLimit, total: visible.length })),
                      h('button', { className: 'rd-link', type: 'button', onClick: () => setRowLimit((current) => current + ROW_BATCH) }, t('more')),
                    )
                  : null,
              ),
      h(
        'footer',
        { className: 'rd-foot' },
        h(
          'span',
          { className: 'rd-foot-text' },
          (snapshot.status === 'loading' || snapshot.status === 'idle') && items.length === 0
            ? t('footer.loading')
            : [
                t((stats?.shown ?? items.length) === 1 ? 'footer.countOne' : 'footer.count', { n: stats?.shown ?? items.length }),
                stats !== null && stats.roots > 0 ? h('span', { className: 'rd-dot', key: 'd1' }) : null,
                h('button', { type: 'button', key: 'roots', className: 'rd-root-link', title: t('organizer.edit'), onClick: () => openOrganizer('directories') }, t((stats?.roots || 0) === 1 ? 'footer.rootsOne' : 'footer.roots', { n: stats?.roots || 0 })),
              ],
        ),
        h('button', { type: 'button', className: 'rd-icon', 'aria-label': t('palette.open'), title: t('palette.open'), onClick: () => setPaletteOpen(true) }, h(Icon, { name: 'command', size: 13 })),
        hasTools
          ? h('button', { type: 'button', className: 'rd-icon', 'aria-label': t('tools.open'), title: t('tools.open'), onClick: () => setToolsTab('duplicates') }, h(Icon, { name: 'wrench', size: 13 }))
          : null,
        h('span', { className: 'rd-foot-text' }, ui.showTime && snapshot.loadedAt > 0 ? t('footer.updated', { time: clockOf(snapshot.loadedAt) }) : ''),
      ),
    )

    const renderForwardSheet = () => {
      if (forward === null) return null
      const item = forward.item
      const rows = forward.targets.map((target) => {
        const busy = forward.active === target.sessionId
        const stale = target.accountState === 'missing' || target.accountState === 'offline'
        const armed = removingForward !== null && removingForward.sessionId === target.sessionId && removingForward.confirmed === true
        const hue =
          target.accountState === 'missing'
            ? 'var(--rd-danger)'
            : target.accountState === 'offline'
              ? '#b26a00'
              : PLATFORM_COLOR[target.platform] || KIND_COLOR.other
        const meta = [
          t(`platform.${target.platform}`),
          t(`kind.${target.kind}`),
          ui.showTime ? relativeTime(target.updatedAt, nowTick, activeLang) : '',
        ].filter(Boolean)
        if (target.accountState === 'missing') meta.push(t('forward.missingTag'))
        else if (target.accountState === 'offline') meta.push(t('forward.offlineTag'))
        return h(
          'button',
          {
            key: target.sessionId,
            type: 'button',
            className: 'rd-target',
            'data-state': target.accountState,
            'aria-label': stale ? `${t('forward.remove')} — ${target.title || t(`platform.${target.platform}`)}` : undefined,
            disabled: forward.active !== null || (removingForward !== null && removingForward.busy === true),
            onClick: () => (stale ? void removeForwardTarget(target) : void sendForward(target)),
          },
          h('span', { className: 'rd-dot-lg', style: { '--rd-hue': hue }, 'aria-hidden': 'true' }),
          h(
            'span',
            { className: 'rd-target-text' },
            h('span', { className: 'rd-target-title' }, target.title || t(`platform.${target.platform}`)),
            h('span', { className: 'rd-target-meta' }, meta.join(' · ')),
            armed ? h('span', { className: 'rd-target-arm' }, t('forward.removeConfirm')) : null,
          ),
          busy
            ? h('span', { className: 'rd-spinner sm', 'aria-hidden': 'true' })
            : stale
              ? h(Icon, { name: 'close', size: 12 })
              : h(Icon, { name: 'send', size: 12 }),
        )
      })
      return h(
        'div',
        { className: 'rd-sheet', role: 'group', 'aria-label': t('forward.title') },
        h(
          'div',
          { className: 'rd-sheet-head' },
          h(
            'button',
            { className: 'rd-icon', type: 'button', title: t('close'), 'aria-label': t('close'), onClick: closeForward },
            h(Icon, { name: 'chevronDown', size: 15, className: 'rd-flip' }),
          ),
          h(
            'span',
            { className: 'rd-sheet-title' },
            h('span', { className: 'rd-sheet-title-text' }, t('forward.title')),
            h('span', { className: 'rd-sheet-file', title: item.path }, item.name),
          ),
        ),
        h(
          'div',
          { className: 'rd-sheet-body' },
          forward.phase === 'loading'
            ? h('div', { className: 'rd-status', role: 'status' }, h('span', { className: 'rd-spinner', 'aria-hidden': 'true' }), h('span', null, t('forward.loading')))
            : forward.phase === 'error'
              ? h(
                  'div',
                  { className: 'rd-status', role: 'alert' },
                  h(Icon, { name: 'send', size: 18 }),
                  h('span', null, t('forward.error')),
                  h('span', { className: 'rd-error-detail' }, forward.error || ''),
                  h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, onClick: () => void openForward(item) }, t('forward.retry')),
                )
              : forward.targets.length === 0
                ? h(
                    'div',
                    { className: 'rd-empty' },
                    h('span', { className: 'rd-empty-icon', 'aria-hidden': 'true' }, h(Icon, { name: 'send', size: 17 })),
                    h('span', { className: 'rd-empty-hint' }, t('forward.empty')),
                  )
                : h('div', { className: 'rd-targets' }, rows),
          forward.phase === 'ready' && forward.targets.length > 0
            ? h(
                'div',
                { className: 'rd-sheet-notes' },
                h('p', { className: 'rd-sheet-hint' }, t('forward.hint')),
                h('p', { className: 'rd-sheet-hint' }, t('forward.addHint')),
              )
            : null,
          forward.phase === 'ready' && forward.error !== null
            ? h('p', { className: 'rd-sheet-error', role: 'alert' }, forward.error)
            : null,
        ),
        h(
          'div',
          { className: 'rd-sheet-foot' },
          h('button', { className: 'rd-link', type: 'button', onClick: () => void copyTextValue(item.path, 'copied') }, t('forward.copy')),
        ),
      )
    }

    return h(
      'div',
      { ...rootProps, 'data-rd-root': 'expanded' },
      h('style', { key: 'rd-style' }, PANEL_CSS),
      h(
        'section',
        {
          className: 'rd-panel',
          role: 'region',
          'aria-label': t('title'),
          ref: panelRef,
          ...(isFloating ? { 'data-glass-host': '' } : {}),
        },
        isFloating
          ? h(GlassLayer, {
              material: 'clear',
              tint: resolvedTheme === 'dark' ? 0.56 : 0.66,
              blur: 12,
              swell: false,
              pull: false,
              disabled: glassDisabled,
              optics: floatingPanelOptics,
            })
          : null,
        isFloating ? h('span', { 'aria-hidden': 'true', className: 'rd-panel-shadow' }) : null,
        h(
          'div',
          { className: 'rd-panel-shell' },
          h('div', { className: 'rd-ambient', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'rd-panel-body' },
            h(
              'header',
              {
                className: 'rd-head',
                title: isFloating ? t('dragHint') : undefined,
                onPointerDown: onDragStart,
                onPointerMove: onDragMove,
                onPointerUp: onDragEnd,
                onPointerCancel: onDragEnd,
                onDoubleClick: (event) => {
                  if (isFloating && !dragExcluded(event.target, event.currentTarget)) resetPosition()
                },
              },
              h(
                'button',
                {
                  className: 'rd-mark rd-mark-button',
                  type: 'button',
                  ref: settingsButtonRef,
                  title: t('settings.open'),
                  'aria-label': t('settings.open'),
                  'aria-expanded': settingsOpen,
                  'aria-controls': 'rd-settings',
                  onClick: () => setSettingsOpen((open) => !open),
                },
                h(Character, { avatar: ui.avatar, size: 15 }),
              ),
              h(
                'span',
                { className: 'rd-heading' },
                h(
                  'span',
                  { className: 'rd-title' },
                  h('span', { className: 'rd-title-text' }, t('title')),
                  h('span', { className: 'rd-count' }, String(counts.all)),
                ),
                h('span', { className: 'rd-sub' }, t(stats?.presentPending ? 'scan.pending' : 'subtitle')),
              ),
              renderAmbientStatus(false),
              h(
                'span',
                { className: 'rd-head-actions' },
                h(
                  'a',
                  {
                    className: 'rd-star',
                    href: PROJECT_REPOSITORY,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    draggable: false,
                    title: t('github.star'),
                    'aria-label': t('github.star'),
                    onClick: async (event) => {
                      if (!transport.openProjectRepository && !transport.openExternalLink) return
                      event.preventDefault()
                      try {
                        const opened = transport.openProjectRepository
                          ? await transport.openProjectRepository()
                          : await transport.openExternalLink(PROJECT_REPOSITORY)
                        if (opened === false) showToast(t('github.error'))
                      } catch {
                        showToast(t('github.error'))
                      }
                    },
                  },
                  h(Icon, { name: 'star', size: 14 }),
                  h('span', null, h('span', { className: 'rd-star-platform' }, 'GitHub '), 'Star'),
                ),
                h(
                  'button',
                  {
                    className: 'rd-icon rd-lang',
                    type: 'button',
                    title: t(activeLang === 'zh' ? 'settings.switchEnglish' : 'settings.switchChinese'),
                    'aria-label': t(activeLang === 'zh' ? 'settings.switchEnglish' : 'settings.switchChinese'),
                    onClick: () => changeLanguage(activeLang === 'zh' ? 'en' : 'zh'),
                  },
                  activeLang === 'zh' ? 'EN' : '中',
                ),
                typeof onLayoutChange === 'function'
                  ? h(
                      'button',
                      {
                        className: 'rd-icon',
                        type: 'button',
                        title: t('layoutToggle'),
                        'aria-label': t('layoutToggle'),
                        onClick: () => onLayoutChange(isFloating ? 'embedded' : 'floating'),
                      },
                      h(Icon, { name: 'float', size: 13 }),
                    )
                  : null,
                h(
                  'button',
                  {
                    className: 'rd-icon',
                    type: 'button',
                    title: t('refresh'),
                    'aria-label': t('refresh'),
                    'data-spinning': snapshot.refreshing ? 'true' : 'false',
                    onClick: () => void loadList(true),
                  },
                  h(Icon, { name: 'refresh', size: 14 }),
                ),
                isFloating
                  ? h(
                      'button',
                      {
                        className: 'rd-icon',
                        type: 'button',
                        title: t('collapse'),
                        'aria-label': t('collapse'),
                        onClick: toggleCollapsed,
                      },
                      h(Icon, { name: 'chevronDown', size: 15 }),
                    )
                  : null,
              ),
            ),
            settingsOpen
              ? renderSettings()
              : isSplitWorkbench
                ? h(
                    'div',
                    {
                      className: 'rd-workbench-grid',
                      style: { '--rd-split-left': `${Math.round(Math.min(0.65, Math.max(0.24, ui.splitRatio || 0.38)) * Math.max(780, panelWidth))}px` },
                    },
                    h('div', { className: 'rd-workbench-left' }, listPaneContent),
                    h('button', {
                      type: 'button',
                      className: 'rd-split-divider',
                      role: 'separator',
                      'aria-orientation': 'vertical',
                      'aria-label': t('split.resize'),
                      title: t('split.resize'),
                      onPointerDown: startSplitResize,
                      onDoubleClick: () => updatePreference({ splitRatio: 0.38 }),
                      onKeyDown: (e) => {
                        if (e.key === 'ArrowLeft') { e.preventDefault(); updatePreference({ splitRatio: Math.max(0.24, Math.round(((ui.splitRatio || 0.38) - 0.03) * 100) / 100) }) }
                        else if (e.key === 'ArrowRight') { e.preventDefault(); updatePreference({ splitRatio: Math.min(0.65, Math.round(((ui.splitRatio || 0.38) + 0.03) * 100) / 100) }) }
                      },
                    }),
                    h(
                      'div',
                      { className: 'rd-workbench-right', 'aria-label': t('workbench.inspector') },
                      h(
                        GlassSurface,
                        { variant: 'card', theme: resolvedTheme, glassDisabled, className: 'rd-inspector-surface' },
                        preview !== null
                          ? renderPreviewSurfaceContent(preview, { inlineInspector: true })
                          : h(
                              'div',
                              { className: 'rd-inspector-empty' },
                              h('span', { className: 'rd-inspector-orb', 'aria-hidden': 'true' }, h(Icon, { name: 'spark', size: 22 })),
                              h('h3', { className: 'rd-inspector-title' }, t('workbench.selectPrompt')),
                              h('p', { className: 'rd-inspector-hint' }, t('workbench.selectHint')),
                            ),
                      ),
                    ),
                  )
                : listPaneContent,
            forward !== null ? renderForwardSheet() : null,
          ),
        ),
      ),
      toast !== null
        ? h(
            'div',
            { className: 'rd-toast-wrap', key: 'toast' },
            h(GlassSurface, { variant: 'toast', theme: resolvedTheme, glassDisabled, className: 'rd-toast', role: 'status' }, h(Icon, { name: 'check', size: 13 }), toast),
          )
        : null,
      preview !== null && !isSplitWorkbench ? renderPreviewModal(preview) : null,
      renderContextMenu(),
      paletteOpen
        ? h(CommandPaletteModal, {
            commands: paletteCommands,
            items,
            resolvedTheme,
            glassDisabled,
            t,
            onClose: () => setPaletteOpen(false),
            onSelectFile: (item) => activate(item),
          })
        : null,
      toolsTab !== null
        ? h(WorkspaceToolsModal, {
            initialTab: toolsTab,
            transport,
            resolvedTheme,
            glassDisabled,
            activeLang,
            nowTick,
            t,
            onClose: () => setToolsTab(null),
            onPreviewFile: (file) => activate(file),
            onTrashCopy: (file) => deleteItem(file),
            onUndoDone: () => { showToast(t('tools.undoDone')); void loadList(true) },
            onCopy: copyTextValue,
          })
        : null,
      organizerTab !== null
        ? h(OrganizerEditorModal, {
            initialTab: organizerTab,
            items,
            transport,
            activeLang,
            resolvedTheme,
            glassDisabled,
            t,
            onClose: closeOrganizer,
            onSaved: saveOrganizerResult,
          })
        : null,
      isFloating && preview === null && organizerTab === null
        ? h(
            'div',
            { className: 'rd-resize-layer', role: 'group', 'aria-label': t('resize.title') },
            ['n', 's', 'w', 'e', 'nw', 'ne', 'sw', 'se'].map((edge) =>
              h('button', {
                type: 'button',
                key: edge,
                className: `rd-resize-handle rd-resize-${edge}`,
                'aria-label': `${t('resize.title')} — ${t(`resize.${edge}`)}`,
                title: t('resize.hint'),
                onPointerDown: (event) => startResize(event, edge),
                onKeyDown: (event) => resizeWithKeys(event, edge),
                onDoubleClick: resetSize,
              }),
            ),
          )
        : null,
      h('div', { className: 'rd-resize-guard', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'rd-heart-layer', 'aria-hidden': 'true' },
        heartBursts.map((burst) =>
          h(
            'span',
            { key: burst.id, className: 'rd-heart-burst', style: { left: burst.x, top: burst.y } },
            [-26, -16, -7, 8, 18, 28, 2].map((x, index) =>
              h(
                'span',
                {
                  key: index,
                  className: 'rd-heart',
                  style: {
                    '--rd-heart-x': `${x}px`,
                    '--rd-heart-y': `${-45 - (index % 3) * 15}px`,
                    '--rd-heart-delay': `${index * 25}ms`,
                    '--rd-heart-rotate': `${x / 2}deg`,
                  },
                },
                h(Icon, { name: 'heart', size: 14 }),
              ),
            ),
          ),
        ),
      ),
    )
  }
}
