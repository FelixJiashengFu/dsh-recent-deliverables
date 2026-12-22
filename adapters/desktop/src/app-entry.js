import React from 'react'
import { createRoot } from 'react-dom/client'
import { createDeliverablesPanel, createHttpTransport } from '../../../packages/ui/src/index.js'

const DeliverablesPanel = createDeliverablesPanel(React)

const params = new URLSearchParams(window.location.search)
const token = params.get('token') || ''
const initialLayout = params.get('layout') === 'floating' ? 'floating' : 'embedded'
if (token && window.history?.replaceState) {
  params.delete('token')
  const qs = params.toString()
  window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`)
}
// Auth cookie (`HttpOnly; SameSite=Strict`) was already set on `/` navigation; omit token from preview URLs.
const transport = createHttpTransport('', '')

function DesktopRoot() {
  const [layout, setLayout] = React.useState(initialLayout)
  return React.createElement(DeliverablesPanel, {
    transport,
    layout,
    hostName: 'desktop',
    onLayoutChange: (next) => setLayout(next),
  })
}

createRoot(document.getElementById('root')).render(React.createElement(DesktopRoot))
