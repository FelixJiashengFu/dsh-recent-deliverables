import {
  AVATAR_IMAGE_TYPES,
  AVATAR_PRESETS,
  KIND_CODE,
  KIND_COLOR,
  detectLanguage,
  translate,
} from './i18n.js'
import { PANEL_CSS } from './styles.js'
import {
  blankOrganizer,
  categoryFilters,
  characterImage,
  clampPanelPosition,
  clockOf,
  dayKeyOf,
  dayLabel,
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
  GlassButton,
  GlassCheckbox,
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

  function Character({ avatar, size = 20 }) {
    if (avatar?.kind === 'image') return h('img', { src: avatar.value, alt: '', className: 'rd-avatar-image' })
    if (avatar?.kind === 'emoji') return h('span', { className: 'rd-avatar-emoji', 'aria-hidden': 'true' }, avatar.value)
    return h(Icon, { name: 'stack', size })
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

    React.useEffect(() => {
      const key = (event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          event.preventDefault()
          if (!busy) onClose()
        }
      }
      window.addEventListener('keydown', key, true)
      return () => window.removeEventListener('keydown', key, true)
    }, [busy, onClose])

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
      const preferences = clone(draft)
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
    const dirty = data && (JSON.stringify(data.preferences) !== JSON.stringify(draft) || Boolean(newPath.trim()))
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
      { className: 'rd-editor-backdrop', onPointerDown: (event) => { if (event.target === event.currentTarget && !busy) onClose() } },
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
          iconButton('close', t('close'), onClose),
        ),
        h(
          'div',
          { className: 'rd-editor-navigation' },
          h(GlassSegmentedTabs, {
            key: 'organizer-tabs-' + resolvedTheme,
            role: 'tablist',
            'aria-label': t('organizer.title'),
            size: 'sm',
            glassDisabled,
            value: tab,
            onValueChange: (next) => { if (!busy) setTab(next) },
            options: [
              { value: 'categories', label: t('organizer.categories') },
              { value: 'directories', label: t('organizer.directories') },
            ],
          }),
          h('span', { className: 'rd-editor-auto' }, h(Icon, { name: 'spark', size: 12 }), t('organizer.autoOn')),
        ),
        h(
          'div',
          { className: 'rd-editor-body', role: 'tabpanel', 'aria-busy': busy },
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
                              h('input', { type: 'text', className: 'rd-editor-name', maxLength: 64, disabled: busy, value: name, onChange: (event) => setDirectoryName(root.path, event.target.value) }),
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
          h(GlassButton, { variant: 'clear', size: 'sm', theme: resolvedTheme, glassDisabled, disabled: busy, onClick: onClose }, t('organizer.cancel')),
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

    const rootRef = React.useRef(null)
    const panelRef = React.useRef(null)
    const listRef = React.useRef(null)
    const closeRef = React.useRef(null)
    const settingsButtonRef = React.useRef(null)
    const avatarFileRef = React.useRef(null)
    const renameRef = React.useRef(null)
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
      try {
        panelRef.current?.dispatchEvent?.(new Event('glass-measure'))
      } catch {}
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
      if (typeof transport.loadUiPrefs !== 'function') return undefined
      Promise.resolve(transport.loadUiPrefs())
        .then((loaded) => {
          if (cancelled || !loaded) return
          const normalized = normalizeUiState(loaded)
          const overrides = initialOverridesRef.current
          setUi((current) => ({
            ...normalized,
            ...(overrides.initialFilter ? { filter: overrides.initialFilter, filterMode: 'categories' } : {}),
            ...(overrides.initialDirectory ? { directory: overrides.initialDirectory, filterMode: 'directories' } : {}),
            ...(overrides.initialMode ? { filterMode: overrides.initialMode } : {}),
            collapsed: isFloating ? normalized.collapsed : false,
          }))
          if (normalized.right !== null && normalized.top !== null) {
            setPosition({ right: normalized.right, top: normalized.top })
          }
        })
        .catch(() => {})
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
          setSnapshot((prev) => ({
            status: 'ready',
            items,
            stats,
            roots: loadVersion < mutationVersionRef.current ? prev.roots : payload?.roots || payload?.organizer?.directories || [],
            organizer: loadVersion < mutationVersionRef.current ? prev.organizer : payload?.organizer || null,
            capabilities: payload?.capabilities ?? { open: true, reveal: true },
            error: null,
            loadedAt: Date.now(),
            refreshing: false,
          }))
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
      const onFocus = () => void loadList()
      const onVisible = () => {
        if (document.visibilityState === 'visible') void loadList()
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

    React.useEffect(() => setRowLimit(ROW_BATCH), [ui.filter, ui.directory, ui.filterMode, query])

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

    // Load preview content when using CSP-safe readFile transport.
    React.useEffect(() => {
      if (preview === null) {
        setPreviewState((prev) => {
          if (prev.blobUrl) URL.revokeObjectURL(prev.blobUrl)
          return { status: 'idle', data: null, blobUrl: null, view: 'rendered', error: null }
        })
        return undefined
      }
      if (typeof transport.getFileUrl === 'function' || preview.previewable !== true || typeof transport.readFile !== 'function') {
        return undefined
      }
      let cancelled = false
      let createdBlobUrl = null
      setPreviewState({ status: 'loading', data: null, blobUrl: null, view: 'rendered', error: null })
      Promise.resolve(transport.readFile(preview.path))
        .then((data) => {
          if (cancelled) return
          if (data?.kind === 'pdf' && data?.base64) {
            createdBlobUrl = base64ToBlobUrl(data.base64, 'application/pdf')
          }
          setPreviewState({ status: 'ready', data, blobUrl: createdBlobUrl, view: 'rendered', error: null })
        })
        .catch((err) => {
          if (cancelled) return
          setPreviewState({
            status: 'error',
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
    }, [preview, transport])

    React.useEffect(() => {
      if (preview === null || isSplitWorkbench) return undefined
      const onKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          setPreview(null)
        }
      }
      window.addEventListener('keydown', onKeyDown, true)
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
      setUi((current) => ({ ...current, ...patch }))
      Promise.resolve(transport.saveUiPrefs?.(patch))
        .then((ok) => {
          if (ok === false) showToast(t('settings.notSaved'))
        })
        .catch(() => showToast(t('settings.notSaved')))
    }, [transport, showToast, t])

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
      setSnapshot((prev) => ({
        ...prev,
        organizer: { preferences: value.preferences, revision: value.revision, error: value.error },
        roots: (value.directories || []).filter((root) => root.enabled),
      }))
      updatePreference({ filter: 'all', directory: null })
      await loadList(true)
      showToast(t('organizer.saved'))
    }, [loadList, showToast, t, updatePreference])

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
      const files = snapshot.items.filter((item) => selected.has(item.path) && item.deleteToken)
      if (!files.length) return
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
    const counts = { all: items.length, present: 0, byKind: Object.create(null) }
    for (const item of items) {
      if (item.origin === 'present') counts.present += 1
      counts.byKind[item.kind] = (counts.byKind[item.kind] || 0) + 1
    }

    const categories = categoryFilters(items, snapshot.organizer?.preferences, activeLang)
    const activeCategory = categories.find((filter) => filter.key === ui.filter) || categories.find((filter) => filter.key === 'all')
    const rawRoots = snapshot.roots.length > 0
      ? snapshot.roots
      : (snapshot.organizer?.directories || []).filter((root) => root.enabled !== false)
    const directories = [
      { key: '', label: t('organizer.allDirectories'), count: items.length },
      ...rawRoots.map((root) => ({
        key: root.path,
        label: root.label,
        count: items.filter((item) => inDirectory(item, root.path)).length,
      })),
    ]
    const directory = directories.some((root) => root.key === ui.directory) ? ui.directory : null
    const normalizedQuery = query.trim().toLowerCase()
    const visible = items.filter((item) => {
      if (ui.filterMode === 'directories' ? !inDirectory(item, directory) : !matchesCategory(item, activeCategory)) {
        return false
      }
      if (normalizedQuery.length === 0) return true
      const haystack = `${item.name} ${item.description || ''} ${item.sessionTitle || ''} ${item.rootLabel || ''}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
    const filters = ui.filterMode === 'directories' ? directories : categories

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
          h('button', { type: 'button', className: 'rd-link', onClick: () => setSettingsOpen(false) }, t('settings.back')),
        ),
        h(
          'div',
          { className: 'rd-settings-card' },
          h('span', { className: 'rd-settings-label' }, t('settings.language')),
          h(GlassSegmentedTabs, {
            key: 'settings.language-' + resolvedTheme,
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
            key: 'settings.theme-' + resolvedTheme,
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
            key: 'settings.glass-' + resolvedTheme,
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
            h('button', { type: 'button', className: 'rd-settings-choice rd-avatar-choice', title: t('settings.default'), 'aria-pressed': ui.avatar.kind === 'default', onClick: () => updatePreference({ avatar: normalizeAvatar(null) }) }, h(Icon, { name: 'stack', size: 19 })),
            AVATAR_PRESETS.map((emoji) =>
              h('button', { key: emoji, type: 'button', className: 'rd-settings-choice rd-avatar-choice', 'aria-pressed': ui.avatar.kind === 'emoji' && ui.avatar.value === emoji, onClick: () => updatePreference({ avatar: { kind: 'emoji', value: emoji } }) }, emoji),
            ),
          ),
          h('label', { className: 'rd-settings-label', htmlFor: 'rd-avatar-custom' }, t('settings.custom')),
          h('input', {
            id: 'rd-avatar-custom',
            type: 'text',
            className: 'rd-settings-custom',
            maxLength: 32,
            value: ui.avatar.kind === 'emoji' ? ui.avatar.value : '',
            placeholder: t('settings.customPlaceholder'),
            onChange: (event) => updatePreference({ avatar: normalizeAvatar({ kind: 'emoji', value: event.target.value }) }),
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

      return h(
        'div',
        {
          className: 'rd-row',
          role: 'listitem',
          key: item.path,
          'data-rd-index': index,
          'data-selected': selected.has(item.path),
          'data-active': isActive,
        },
        selectionMode
          ? h(
              'div',
              { className: 'rd-check-slot' },
              h(GlassCheckbox, {
                size: 20,
                glassDisabled,
                checked: selected.has(item.path),
                disabled: batchBusy,
                'aria-label': t('select.row', { name: item.name }),
                onChange: () => toggleSelection(item.path),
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
              onClick: () => activate(item),
            },
            KIND_CODE[item.kind] || 'FILE',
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
                      if (node && document.activeElement !== node && !renaming.busy) {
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
                      if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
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
                      title: `${item.path} · ${t('rename.hint')}`,
                      'aria-label': `${t('rename')} — ${item.name}`,
                      disabled: batchBusy,
                      onClick: () => startRename(item),
                    },
                    item.name,
                  ),
              item.origin === 'present' ? h('span', { className: 'rd-badge' }, t('origin.present')) : null,
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'rd-details',
                onClick: () => activate(item),
                title: item.path,
              },
              h('span', { className: 'rd-meta' }, meta.map((part, partIndex) => h('span', { key: partIndex, className: 'rd-meta-part' }, part))),
              item.description ? h('span', { className: 'rd-desc' }, item.description) : null,
            ),
          ),
        ),
        h(
          'span',
          { className: 'rd-actions' },
          typeof transport.listForwardTargets === 'function'
            ? h('button', { className: 'rd-mini', type: 'button', title: t('forward'), 'aria-label': `${t('forward')} — ${item.name}`, onClick: () => void openForward(item) }, h(Icon, { name: 'send', size: 13 }))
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
          h('button', { className: 'rd-mini', type: 'button', title: t('copyPath'), 'aria-label': `${t('copyPath')} — ${item.name}`, onClick: () => void copyTextValue(item.path, 'copied') }, h(Icon, { name: 'copy', size: 13 })),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'rd-delete',
            title: `${t(deleting === item.path ? 'delete.busy' : 'delete')} — ${item.name}`,
            'aria-label': selectionMode ? t('select.row', { name: item.name }) : `${t('delete')} — ${item.name}`,
            'aria-pressed': selectionMode ? selected.has(item.path) : undefined,
            disabled: batchBusy || renaming?.item.path === item.path || !item.deleteToken || deletingRef.current.has(item.path),
            onPointerDown: (event) => startSweep(event, item, index),
            onClick: (event) => {
              event.stopPropagation()
              if (event.detail > 0 && sweepClickRef.current) {
                sweepClickRef.current = false
                return
              }
              bubbleHearts(event.currentTarget)
              if (selectionMode) toggleSelection(item.path)
              else void deleteItem(item)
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

      let body
      if (fileUrl) {
        if (item.kind === 'image') {
          body = h('div', { className: 'rd-image-wrap' }, h('img', { className: 'rd-image', src: fileUrl, alt: item.name, title: item.name }))
        } else if (item.previewable === true) {
          body = h('iframe', {
            className: 'rd-frame',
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
          body = h('div', { className: 'rd-image-wrap' }, h('img', { className: 'rd-image', src: previewState.data.dataUrl, alt: item.name, title: item.name }))
        } else if (previewState.data?.kind === 'web' && typeof previewState.data?.text === 'string') {
          body = h(
            React.Fragment,
            null,
            h(
              'div',
              { className: 'rd-preview-bar' },
              h('span', null, item.name),
              h(
                'div',
                { style: { display: 'flex', gap: '6px' } },
                h('button', { type: 'button', className: 'rd-link', onClick: () => setPreviewState((s) => ({ ...s, view: s.view === 'rendered' ? 'code' : 'rendered' })) }, t(previewState.view === 'rendered' ? 'previewCode' : 'previewRendered')),
                h('button', { type: 'button', className: 'rd-link', onClick: () => void copyTextValue(previewState.data.text, 'copiedText') }, t('copyText')),
              ),
            ),
            previewState.view === 'code'
              ? h('pre', { className: 'rd-text-preview' }, previewState.data.text)
              : h('iframe', { className: 'rd-frame', sandbox: 'allow-scripts', srcDoc: previewState.data.text, title: item.name }),
          )
        } else if (typeof previewState.data?.text === 'string') {
          body = h(
            React.Fragment,
            null,
            h(
              'div',
              { className: 'rd-preview-bar' },
              h('span', null, formatBytes(previewState.data.bytes)),
              h('button', { type: 'button', className: 'rd-link', onClick: () => void copyTextValue(previewState.data.text, 'copiedText') }, t('copyText')),
            ),
            h('pre', { className: 'rd-text-preview' }, previewState.data.text),
          )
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
          h('span', { className: 'rd-modal-tile', style: { '--rd-hue': hue }, 'aria-hidden': 'true' }, KIND_CODE[item.kind] || 'FILE'),
          h('span', { className: 'rd-modal-text' }, h('span', { className: 'rd-modal-name' }, item.name), h('span', { className: 'rd-modal-path', title: item.path }, item.path)),
          h(
            'span',
            { className: 'rd-modal-actions' },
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
              h(GlassSurface, { variant: 'toast', theme: resolvedTheme, glassDisabled, className: 'rd-toast', role: 'status' }, toast),
            )
          : null,
      )
    }

    const rows = []
    let lastDay = ''
    for (let index = 0; index < Math.min(visible.length, rowLimit); index += 1) {
      const item = visible[index]
      const day = dayKeyOf(item.mtime)
      if (ui.showTime && day !== lastDay) {
        lastDay = day
        rows.push(h('div', { className: 'rd-day', key: `day-${day}-${index}` }, dayLabel(item.mtime, nowTick, activeLang)))
      }
      rows.push(renderRow(item, index))
    }

    const stats = snapshot.stats

    const listPaneContent = h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'rd-tools' },
        h(GlassSearchInput, {
          value: query,
          onValueChange: setQuery,
          placeholder: t('search'),
          clearLabel: t('search.clear'),
          'aria-label': t('search'),
          theme: resolvedTheme,
          glassDisabled,
          start: h(Icon, { name: 'search', size: 13 }),
        }),
        h(
          'div',
          { className: 'rd-filter-top' },
          h(GlassSegmentedTabs, {
            key: `filter-mode-${resolvedTheme}`,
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
          { className: 'rd-chips', role: 'group', 'aria-label': t('title') },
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
                h('strong', { role: 'status' }, t('select.count', { n: items.filter((item) => selected.has(item.path)).length })),
                h('button', { type: 'button', className: 'rd-link', disabled: batchBusy, title: t('select.all'), onClick: () => setSelected(new Set(visible.map((item) => item.path))) }, t('select.allShort')),
                h('button', { type: 'button', className: 'rd-icon', disabled: batchBusy, title: t('select.cancel'), onClick: cancelSelection }, h(Icon, { name: 'close', size: 13 })),
                h(
                  GlassButton,
                  {
                    variant: 'danger',
                    size: 'xs',
                    theme: resolvedTheme,
                    glassDisabled,
                    disabled: batchBusy || !items.some((item) => selected.has(item.path)),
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
                  : null,
              )
            : h(
                'div',
                {
                  className: 'rd-list',
                  role: 'list',
                  tabIndex: 0,
                  ref: listRef,
                  'data-select-mode': selectionMode,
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
                t('footer.count', { n: stats?.shown ?? items.length }),
                stats !== null && stats.roots > 0 ? h('span', { className: 'rd-dot', key: 'd1' }) : null,
                h('button', { type: 'button', key: 'roots', className: 'rd-root-link', title: t('organizer.edit'), onClick: () => openOrganizer('directories') }, t('footer.roots', { n: stats?.roots || 0 })),
              ],
        ),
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
              key: `panel-${resolvedTheme}`,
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
              h(
                'span',
                { className: 'rd-head-actions' },
                renderAmbientStatus(false),
                h(
                  'button',
                  {
                    className: 'rd-icon rd-lang',
                    type: 'button',
                    title: t(activeLang === 'zh' ? 'settings.switchEnglish' : 'settings.switchChinese'),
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
                    { className: 'rd-workbench-grid' },
                    h('div', { className: 'rd-workbench-left' }, listPaneContent),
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
            h(GlassSurface, { variant: 'toast', theme: resolvedTheme, glassDisabled, className: 'rd-toast', role: 'status' }, toast),
          )
        : null,
      preview !== null && !isSplitWorkbench ? renderPreviewModal(preview) : null,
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
