import React from 'react'
import { createRoot } from 'react-dom/client'
import { createDeliverablesPanel } from '../../../packages/ui/src/index.js'

const vscode = acquireVsCodeApi()
const DeliverablesPanel = createDeliverablesPanel(React)

let seq = 0
const pending = new Map()
const refreshListeners = new Set()

window.addEventListener('message', (event) => {
  const msg = event.data
  if (!msg || typeof msg !== 'object') return
  if (msg.type === 'rd:refresh') {
    for (const fn of refreshListeners) fn()
    return
  }
  if (typeof msg.id === 'string' && pending.has(msg.id)) {
    const entry = pending.get(msg.id)
    pending.delete(msg.id)
    if (msg.error) {
      const err = new Error(msg.error.message || 'rpc-failed')
      err.code = msg.error.code
      err.status = msg.error.status
      err.path = msg.error.path
      entry.reject(err)
    } else {
      entry.resolve(msg.result)
    }
  }
})

function rpc(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = `rd-${++seq}`
    pending.set(id, { resolve, reject })
    vscode.postMessage({ id, method, params })
  })
}

const transport = {
  list: ({ force } = {}) => rpc('list', { force: Boolean(force) }),
  readFile: (path) => rpc('readFile', { path }),
  open: (path, action = 'open') => rpc('open', { path, action }),
  openInHost: (item) => rpc('openInHost', { path: item.path }),
  deleteOne: (path, token) => rpc('deleteOne', { path, token }),
  deleteBatch: (files) => rpc('deleteBatch', { files }),
  rename: (path, token, name) => rpc('rename', { path, token, name }),
  getOrganizer: () => rpc('getOrganizer'),
  saveOrganizer: (preferences, revision) => rpc('saveOrganizer', { preferences, revision }),
  getWeather: () => rpc('getWeather'),
  loadUiPrefs: () => rpc('loadUiPrefs'),
  saveUiPrefs: (patch) => rpc('saveUiPrefs', { patch }),
}

function detectTheme() {
  const cls = document.body.classList
  return cls.contains('vscode-dark') || cls.contains('vscode-high-contrast') ? 'dark' : 'light'
}

function VsCodeRoot({ locale }) {
  const [theme, setTheme] = React.useState(detectTheme)
  const [refreshSignal, setRefreshSignal] = React.useState(0)

  React.useEffect(() => {
    const fn = () => setRefreshSignal((n) => n + 1)
    refreshListeners.add(fn)
    const observer = new MutationObserver(() => setTheme(detectTheme()))
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => {
      refreshListeners.delete(fn)
      observer.disconnect()
    }
  }, [])

  return React.createElement(DeliverablesPanel, {
    transport,
    layout: 'embedded',
    hostLocale: locale,
    theme,
    refreshSignal,
  })
}

const rootEl = document.getElementById('root')
const locale = rootEl?.dataset?.locale || navigator.language
createRoot(rootEl).render(React.createElement(VsCodeRoot, { locale }))
