import React from 'react'
import { createRoot } from 'react-dom/client'
import { z } from 'zod'
import { App, applyDocumentTheme, applyHostStyleVariables } from '@modelcontextprotocol/ext-apps'
import { createDeliverablesPanel } from '../../../packages/ui/src/index.js'

const DeliverablesPanel = createDeliverablesPanel(React)

function toFileUrl(filePath) {
  const normalized = String(filePath || '').replace(/\\/g, '/')
  if (/^[A-Za-z]:\//.test(normalized)) {
    return encodeURI(`file:///${normalized}`)
  }
  if (normalized.startsWith('/')) {
    return encodeURI(`file://${normalized}`)
  }
  return encodeURI(`file:///${normalized}`)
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

function createMcpTransport(app, caps) {
  const callTool = async (name, args = {}) => {
    const res = await app.callServerTool({ name, arguments: args })
    return extractResultData(res)
  }

  let toggleAuxSupported = true

  const transport = {
    list: ({ force } = {}) => callTool('rd_list', { force: Boolean(force) }),
    readFile: (path) => callTool('rd_read_file', { path }),
    open: (path, action = 'open') => callTool('rd_open_file', { path, action }),
    deleteOne: (path, token) => callTool('rd_delete_file', { path, token }),
    deleteBatch: (files) => callTool('rd_delete_batch', { files }),
    rename: (path, token, name) => callTool('rd_rename_file', { path, token, name }),
    getOrganizer: () => callTool('rd_get_organizer', {}),
    saveOrganizer: (preferences, revision) => callTool('rd_save_organizer', { preferences, revision }),
    getWeather: () => callTool('rd_get_weather', {}),
    loadUiPrefs: () => callTool('rd_get_ui_prefs', {}),
    saveUiPrefs: async (patch) => {
      await callTool('rd_save_ui_prefs', { patch })
      return true
    },
    openInHost: async (item) => {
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
    },
  }

  if (caps?.updateModelContext) {
    transport.attachToChat = async (item) => {
      await app.updateModelContext({
        content: [
          {
            type: 'text',
            text: `Deliverable selected by user: ${item.name} (${item.path})`,
          },
        ],
      })
    }
  }

  if (caps?.message) {
    transport.askAgent = async (item) => {
      await app.sendMessage({
        role: 'user',
        content: [
          {
            type: 'text',
            text: `请查看并处理这份成品文件：${item.path}`,
          },
        ],
      })
    }
  }

  return transport
}

function McpAppRoot({ app }) {
  const [hostState, setHostState] = React.useState({
    ready: false,
    theme: 'light',
    locale: undefined,
    initialFilter: undefined,
    initialQuery: undefined,
    refreshSignal: 0,
    transport: null,
  })

  React.useEffect(() => {
    let mounted = true
    const applyCtx = (ctx) => {
      if (!ctx) return
      if (ctx.theme) applyDocumentTheme(ctx.theme)
      if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables)
      if (mounted) {
        setHostState((prev) => ({
          ...prev,
          theme: ctx.theme || prev.theme,
          locale: ctx.locale || prev.locale,
        }))
      }
    }

    // Register all handlers before connecting so initial tool input/result isn't missed.
    app.ontoolinput = ({ arguments: args }) => {
      if (!mounted || !args) return
      setHostState((prev) => ({
        ...prev,
        initialFilter: typeof args.category === 'string' ? args.category : prev.initialFilter,
        initialQuery: typeof args.query === 'string' ? args.query : prev.initialQuery,
      }))
    }
    app.ontoolresult = (result) => {
      if (!mounted) return
      const sc = result?.structuredContent
      setHostState((prev) => ({
        ...prev,
        initialFilter: typeof sc?.initialFilter === 'string' && sc.initialFilter ? sc.initialFilter : prev.initialFilter,
        initialQuery: typeof sc?.initialQuery === 'string' && sc.initialQuery ? sc.initialQuery : prev.initialQuery,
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
        applyCtx(ctx)
        setHostState((prev) => ({
          ...prev,
          ready: true,
          theme: ctx?.theme || prev.theme,
          locale: ctx?.locale || prev.locale,
          transport: createMcpTransport(app, caps),
        }))
      })
      .catch((err) => {
        console.error('MCP App connect failed:', err)
      })

    return () => {
      mounted = false
    }
  }, [app])

  if (!hostState.ready || !hostState.transport) {
    return React.createElement(
      'div',
      {
        style: {
          display: 'grid',
          placeItems: 'center',
          height: '100vh',
          fontFamily: 'system-ui, sans-serif',
          fontSize: '12px',
          color: '#888',
        },
      },
      'Loading Recent Deliverables…',
    )
  }

  return React.createElement(DeliverablesPanel, {
    transport: hostState.transport,
    layout: 'embedded',
    hostLocale: hostState.locale,
    theme: hostState.theme,
    initialFilter: hostState.initialFilter,
    initialQuery: hostState.initialQuery,
    refreshSignal: hostState.refreshSignal,
  })
}

const app = new App({ name: 'Recent Deliverables', version: '1.7.0' }, {})
const rootEl = document.getElementById('root')
createRoot(rootEl).render(React.createElement(McpAppRoot, { app }))
