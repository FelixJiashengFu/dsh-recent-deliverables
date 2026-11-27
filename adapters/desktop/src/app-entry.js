import React from 'react'
import { createRoot } from 'react-dom/client'
import { createDeliverablesPanel, createHttpTransport } from '../../../packages/ui/src/index.js'

const DeliverablesPanel = createDeliverablesPanel(React)

const params = new URLSearchParams(window.location.search)
const token = params.get('token') || ''
const initialLayout = params.get('layout') === 'floating' ? 'floating' : 'embedded'
const transport = createHttpTransport('', token)

function DesktopRoot() {
  const [layout, setLayout] = React.useState(initialLayout)
  return React.createElement(DeliverablesPanel, {
    transport,
    layout,
    onLayoutChange: (next) => setLayout(next),
  })
}

createRoot(document.getElementById('root')).render(React.createElement(DesktopRoot))
