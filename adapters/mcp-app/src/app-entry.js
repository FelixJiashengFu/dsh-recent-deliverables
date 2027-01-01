import React from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'
import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps'
import { createDeliverablesPanel } from '../../../packages/ui/src/index.js'

const DeliverablesPanel = createDeliverablesPanel(React)

function detectInitialTheme() {
  try {
    return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function syncDocumentTheme(theme) {
  if (typeof document === 'undefined' || (theme !== 'light' && theme !== 'dark')) return
  document.documentElement.dataset.theme = theme
  document.documentElement.classList.toggle('dark', theme === 'dark')
  try {
    applyDocumentTheme(theme)
  } catch {
    // Ignore when ext-apps theme helper rejects non-standard contexts.
  }
}

function detectSurfaceMode(ctx, caps) {
  const maxH = ctx?.containerDimensions?.maxHeight
  if (Number.isFinite(maxH) && maxH > 0) return 'inline'
  if (caps?.message || caps?.updateModelContext) return 'aux_pane'
  return 'global'
}

function toFileUrl(filePath) {
  const normalized = String(filePath || '').replace(/\\/g, '/')
  const encodeSegs = (raw) =>
    raw
      .split('/')
      .map((seg, idx) => (idx === 0 && /^[A-Za-z]:$/.test(seg) ? seg : encodeURIComponent(seg)))
      .join('/')
  if (/^[A-Za-z]:\//.test(normalized)) {
    return `file:///${encodeSegs(normalized)}`
  }
  if (normalized.startsWith('/')) {
    return `file://${encodeSegs(normalized)}`
  }
  return `file:///${encodeSegs(normalized)}`
}

function extractResultData(res) {
  if (res?.isError) {
    const errText = res?.content?.find((c) => c.type === 'text')?.text || 'tool-failed'
    let parsed = null
    try {
      parsed = JSON.parse(errText)
    } catch {
      parsed = null
    }
    const err = new Error(parsed?.message || parsed?.error || errText)
    err.status = parsed?.status
    err.code = parsed?.error
    err.path = parsed?.path
    throw err
  }
  if (res?.structuredContent !== undefined) return res.structuredContent
  const textBlock = res?.content?.find((c) => c.type === 'text')?.text
  if (typeof textBlock === 'string') {
    try {
      return JSON.parse(textBlock)
    } catch {
      return { text: textBlock }
    }
  }
  return {}
}

function buildAgentPrompt(item, intent = 'inspect', lang = 'en') {
  const isZh = lang === 'zh'
  if (intent === 'summarize') {
    return isZh
      ? `请阅读并总结这份成品文件的核心内容、关键数据与结论：${item.path}`
      : `Please read and summarize the key points, findings, and structure of this deliverable: ${item.path}`
  }
  if (intent === 'review') {
    return isZh
      ? `请审阅这份成品文件，检查格式、内容准确性与可改进之处：${item.path}`
      : `Please review this deliverable for accuracy, formatting, and potential improvements: ${item.path}`
  }
  return isZh
    ? `请查看并处理这份成品文件：${item.path}`
    : `Please inspect and help me work with this deliverable: ${item.path}`
}

function createMcpTransport(app, caps, surfaceMode, getLang) {
  const callTool = async (name, args = {}) => {
    const res = await app.callServerTool({ name, arguments: args })
    return extractResultData(res)
  }

  let toggleAuxSupported = surfaceMode !== 'global'

  const transport = {
    list: ({ force } = {}) => callTool('rd_list', { force: Boolean(force) }),
    readFile: async (path) => {
      const data = await callTool('rd_read_file', { path, compact: true })
      if (data && !data.dataUrl && data.base64 && data.mime) {
        data.dataUrl = `data:${String(data.mime).split(';')[0]};base64,${data.base64}`
      }
      return data
    },
    open: (path, action = 'open') => callTool('rd_open_file', { path, action }),
    deleteOne: (path, token) => callTool('rd_delete_file', { path, token }),
    deleteBatch: (files) => callTool('rd_delete_batch', { files }),
    rename: (path, token, name) => callTool('rd_rename_file', { path, token, name }),
    getOrganizer: () => callTool('rd_get_organizer', {}),
    saveOrganizer: (preferences, revision) => callTool('rd_save_organizer', { preferences, revision }),
    getWeather: () => callTool('rd_get_weather', {}),
    getDiagnostics: () => callTool('rd_get_diagnostics', {}),
    findDuplicates: () => callTool('rd_find_duplicates', {}),
    getHistory: () => callTool('rd_get_history', {}),
    undoRename: (id) => callTool('rd_undo_rename', { id }),
    setItemMeta: (path, patch) => callTool('rd_set_meta', { path, ...patch }),
    loadUiPrefs: () => callTool('rd_get_ui_prefs', {}),
    saveUiPrefs: async (patch) => {
      await callTool('rd_save_ui_prefs', { patch })
      return true
    },
  }

  if (surfaceMode !== 'global') {
    transport.openInHost = async (item) => {
      if (!toggleAuxSupported) return false
      try {
        const res = await app.request(
          {
            method: 'com.google.antigravity/toggle-aux-pane',
            params: { tabType: 'fileView', uri: toFileUrl(item.path) },
          },
          z.object({ isError: z.boolean().optional() }).passthrough(),
        )
        return res?.isError !== true
      } catch (err) {
        if (err && (err.code === -32601 || String(err.message || '').includes('-32601'))) {
          toggleAuxSupported = false
        }
        return false
      }
    }
  }

  if (caps?.updateModelContext) {
    transport.attachToChat = async (itemsOrItem) => {
      const list = Array.isArray(itemsOrItem)
        ? itemsOrItem
        : itemsOrItem
          ? [itemsOrItem]
          : []
      if (list.length === 0) {
        await app.updateModelContext({ content: [] })
        return
      }
      await app.updateModelContext({
        content: list.map((item) => ({
          type: 'text',
          text: `Deliverable attached by user: ${item.name} (${item.path})`,
        })),
      })
    }
  }

  if (caps?.message) {
    transport.askAgent = async (item, intent = 'inspect', target = 'current') => {
      const prompt = buildAgentPrompt(item, intent, getLang())
      const payload = {
        role: 'user',
        content: [{ type: 'text', text: prompt }],
      }
      if (target === 'new') {
        payload._meta = { 'com.google.antigravity/message': { target: 'new' } }
      }
      return app.sendMessage(payload)
    }
  }

  if (caps?.openLinks) {
    transport.openExternalLink = async (url) => {
      if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return false
      const result = await app.openLink({ url })
      return !result?.isError
    }
  }

  return transport
}

function McpAppRoot({ app }) {
  const initialTheme = React.useMemo(detectInitialTheme, [])
  const langRef = React.useRef(
    typeof navigator !== 'undefined' && String(navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en',
  )

  const [hostState, setHostState] = React.useState({
    ready: false,
    connectError: null,
    theme: initialTheme,
    locale: undefined,
    surfaceMode: 'aux_pane',
    maxInlineHeight: undefined,
    initialFilter: undefined,
    initialQuery: undefined,
    initialDirectory: undefined,
    initialMode: undefined,
    focusPath: undefined,
    refreshSignal: 0,
    transport: null,
  })

  React.useEffect(() => {
    syncDocumentTheme(initialTheme)
  }, [initialTheme])

  React.useEffect(() => {
    let mounted = true
    const applyCtx = (ctx) => {
      if (!ctx) return
      if (ctx.theme) syncDocumentTheme(ctx.theme)
      if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
      if (ctx.locale) {
        langRef.current = String(ctx.locale).toLowerCase().startsWith('zh') ? 'zh' : 'en'
      }
      if (mounted) {
        setHostState((prev) => ({
          ...prev,
          theme: ctx.theme || prev.theme,
          locale: ctx.locale || prev.locale,
          maxInlineHeight: ctx.containerDimensions?.maxHeight ?? prev.maxInlineHeight,
        }))
      }
    }

    // Register all handlers before connecting so initial tool input/result isn't missed.
    app.ontoolinput = ({ arguments: args }) => {
      if (!mounted || !args) return
      setHostState((prev) => ({
        ...prev,
        initialFilter: typeof args.category === 'string' ? args.category : '',
        initialQuery: typeof args.query === 'string' ? args.query : '',
        initialDirectory: typeof args.directory === 'string' ? args.directory : '',
        initialMode: typeof args.mode === 'string' ? args.mode : '',
        focusPath: typeof args.focusPath === 'string' ? args.focusPath : '',
      }))
    }
    app.ontoolresult = (result) => {
      if (!mounted) return
      const sc = result?.structuredContent
      setHostState((prev) => ({
        ...prev,
        initialFilter: typeof sc?.initialFilter === 'string' ? sc.initialFilter : '',
        initialQuery: typeof sc?.initialQuery === 'string' ? sc.initialQuery : '',
        initialDirectory: typeof sc?.initialDirectory === 'string' ? sc.initialDirectory : '',
        initialMode: typeof sc?.initialMode === 'string' ? sc.initialMode : '',
        focusPath: typeof sc?.focusPath === 'string' ? sc.focusPath : '',
        refreshSignal: prev.refreshSignal + 1,
      }))
    }
    app.onhostcontextchanged = applyCtx

    app
      .connect()
      .then(() => {
        if (!mounted) return
        const ctx = app.getHostContext()
        const caps = app.getHostCapabilities()
        const surfaceMode = detectSurfaceMode(ctx, caps)
        applyCtx(ctx)
        setHostState((prev) => ({
          ...prev,
          ready: true,
          connectError: null,
          theme: ctx?.theme || prev.theme,
          locale: ctx?.locale || prev.locale,
          surfaceMode,
          maxInlineHeight: ctx?.containerDimensions?.maxHeight,
          transport: createMcpTransport(app, caps, surfaceMode, () => langRef.current),
        }))
      })
      .catch((err) => {
        console.error('MCP App connect failed:', err)
        if (mounted) {
          setHostState((prev) => ({
            ...prev,
            connectError: err instanceof Error ? err.message : String(err),
          }))
        }
      })

    return () => {
      mounted = false
    }
  }, [app])

  if (!hostState.ready || !hostState.transport) {
    const isDark = hostState.theme === 'dark'
    return React.createElement(
      'div',
      {
        style: {
          display: 'grid',
          placeItems: 'center',
          height: '100vh',
          background: isDark
            ? 'radial-gradient(circle at 20% 10%, rgba(50,145,255,0.16), transparent 55%), #101218'
            : 'radial-gradient(circle at 20% 10%, rgba(50,145,255,0.14), transparent 55%), #eceff5',
          fontFamily: 'var(--font-sans, system-ui, -apple-system, sans-serif)',
          fontSize: '12px',
          color: isDark ? 'rgba(245,245,247,0.72)' : 'rgba(29,29,31,0.68)',
        },
      },
      React.createElement(
        'div',
        {
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 18px',
            borderRadius: '999px',
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.68)',
            border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.08)',
            backdropFilter: 'blur(14px)',
            boxShadow: isDark ? '0 14px 32px rgba(0,0,0,0.4)' : '0 14px 32px rgba(0,0,0,0.08)',
          },
        },
        hostState.connectError
          ? (langRef.current === 'zh' ? `连接宿主失败：${hostState.connectError}` : `Failed to connect to host: ${hostState.connectError}`)
          : (langRef.current === 'zh' ? '正在打开最近成品…' : 'Loading Recent Deliverables…'),
      ),
    )
  }

  return React.createElement(DeliverablesPanel, {
    transport: hostState.transport,
    layout: 'embedded',
    hostName: 'antigravity',
    surfaceMode: hostState.surfaceMode,
    maxInlineHeight: hostState.maxInlineHeight,
    hostLocale: hostState.locale,
    theme: hostState.theme,
    onLanguageChange: (lang) => { langRef.current = lang },
    initialFilter: hostState.initialFilter,
    initialQuery: hostState.initialQuery,
    initialDirectory: hostState.initialDirectory,
    initialMode: hostState.initialMode,
    focusPath: hostState.focusPath,
    refreshSignal: hostState.refreshSignal,
  })
}

const app = new App({ name: 'Recent Deliverables', version: '1.11.1' }, {})
const rootEl = document.getElementById('root')
createRoot(rootEl).render(React.createElement(McpAppRoot, { app }))
