/**
 * Recent Deliverables — DeepSeek Harness browser half.
 *
 * Registers one floating panel into the frame-wide `shell.overlay` slot. The
 * panel is the shared Apple Liquid Glass UI (`packages/ui`): WebGL2 refraction,
 * spring-physics controls, Light / Dark / Follow-Host themes and a Frosted
 * fallback. This file only wires it into DSH: Host routes, the locale and theme
 * services, the `session` Remote used to forward files to the IM Assistant.
 *
 * React is the only runtime dependency, taken from the host module table.
 */
import React from 'react'
import { DICTIONARY, createDeliverablesPanel, createHttpTransport, detectLanguage, translate } from '../../../packages/ui/src/index.js'
import { IM_API_URL, IM_REMOVE_URL, collectForwardTargets, forwardPrompt } from './forward.js'

const NAME_SPACE = 'recent-deliverables'
const STORAGE_KEY = 'rd.recent-deliverables.v1'
const LEGACY_STORAGE_KEYS = ['dsh.recent-deliverables.v1']
const DARK_ATTRIBUTE = 'data-ds-dark-theme'

/** Services that arrive after activation; the panel reads them lazily. */
const runtime = {
  context: null,
  sessionRemote: null,
  locale: null,
  hostLocale: '',
  themeService: null,
  hostTheme: undefined,
}
const listeners = new Set()
const notify = () => {
  for (const listener of [...listeners]) {
    try {
      listener()
    } catch {
      // A broken subscriber must not stop the others.
    }
  }
}

function currentLanguage() {
  return detectLanguage(runtime.hostLocale || undefined)
}

function readHostTheme() {
  try {
    const scheme = runtime.themeService?.getSnapshot?.()?.active?.colorScheme
    if (scheme === 'dark' || scheme === 'light') return scheme
  } catch {
    // Fall through to the DOM signal.
  }
  if (typeof document !== 'undefined' && document.body) {
    return document.body.hasAttribute(DARK_ATTRIBUTE) ? 'dark' : 'light'
  }
  return undefined
}

function refreshHostTheme() {
  const next = readHostTheme()
  if (next !== runtime.hostTheme) {
    runtime.hostTheme = next
    notify()
  }
}

/** Host-locale lookup used only while the panel language is "follow host". */
function translateOverride(key, params) {
  const locale = runtime.locale
  if (locale === null || typeof locale.bind !== 'function') return undefined
  try {
    const value = locale.bind(NAME_SPACE)(key, params)
    return typeof value === 'string' && value !== key ? value : undefined
  } catch {
    return undefined
  }
}

async function readJson(response) {
  try {
    return await response.json()
  } catch {
    return null
  }
}

function createDshTransport() {
  const base = createHttpTransport('', '', { storageKey: STORAGE_KEY, legacyStorageKeys: LEGACY_STORAGE_KEYS })
  return {
    ...base,

    /** Chats the IM Assistant has bound, as picker targets. */
    async listForwardTargets() {
      const response = await fetch(IM_API_URL, { credentials: 'same-origin', cache: 'no-store' })
      if (response.status === 404) throw new Error(translate(currentLanguage(), 'forward.unavailable'))
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const payload = await readJson(response)
      if (payload?.ok !== true) throw new Error(typeof payload?.error === 'string' ? payload.error : 'not-ok')
      return collectForwardTargets(payload)
    },

    /** Queue a tiny turn in the IM-bound Session so the assistant `present`s the file. */
    async sendForward(item, target, language) {
      const lang = language === 'en' ? 'en' : 'zh'
      if (target.accountState === 'missing') throw new Error(translate(lang, 'forward.accountMissing'))
      if (target.accountState === 'offline') throw new Error(translate(lang, 'forward.accountOffline'))
      const ctx = runtime.context
      const remote =
        runtime.sessionRemote ??
        (typeof ctx?.get === 'function' ? ctx.get('remote.session') ?? ctx.get('remote')?.session : undefined) ??
        null
      if (remote === null || remote === undefined || typeof remote.prompt !== 'function') {
        throw new Error(translate(lang, 'forward.unavailable'))
      }
      const requestId = `recent-deliverables-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
      await remote.prompt(
        {
          requestId,
          sessionId: target.sessionId,
          mode: 'queue',
          content: [{ type: 'text', text: forwardPrompt(item.path, lang) }],
        },
        new AbortController().signal,
      )
    },

    /** Drop a stale chat binding through the IM Assistant's own management route. */
    async removeForwardTarget(sessionId) {
      const response = await fetch(IM_REMOVE_URL, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json', 'x-dsh-im-connect-client': '1' },
        body: JSON.stringify({ sessionId }),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const payload = await readJson(response)
      if (payload?.ok !== true) throw new Error(typeof payload?.error === 'string' ? payload.error : 'not-ok')
    },
  }
}

const DeliverablesPanel = createDeliverablesPanel(React)
const transport = createDshTransport()

function Panel() {
  const [, force] = React.useReducer((value) => value + 1, 0)
  React.useEffect(() => {
    listeners.add(force)
    return () => {
      listeners.delete(force)
    }
  }, [])
  return React.createElement(DeliverablesPanel, {
    transport,
    layout: 'floating',
    hostName: 'dsh',
    hostLocale: runtime.hostLocale || undefined,
    theme: runtime.hostTheme,
    translateOverride,
  })
}

export const inject = ['slots']

export function apply(ctx) {
  runtime.context = ctx

  // The Host `session` Remote namespace enqueues a turn in an IM-bound Session.
  // Both lookups are optional: without them the forward sheet reports the
  // missing service instead of breaking the panel.
  ctx.inject(['remote'], (scope) => {
    const namespace = scope.remote?.session
    if (namespace !== undefined && namespace !== null) runtime.sessionRemote = namespace
  })
  ctx.inject(['remote.session'], (scope) => {
    const direct = scope['remote.session']
    if (direct !== undefined && direct !== null) runtime.sessionRemote = direct
  })

  // Optional locale service: register the namespace and repaint on switches.
  ctx.inject(['locale'], (scope) => {
    const locale = scope.locale
    runtime.locale = locale
    const sync = () => {
      try {
        runtime.hostLocale = String(locale.getSnapshot?.().active || '')
      } catch {
        runtime.hostLocale = ''
      }
      notify()
    }
    scope.effect(() => locale.subscribe(sync), 'recent-deliverables: locale sync')
    scope.effect(() => {
      try {
        return locale.register(NAME_SPACE, DICTIONARY)
      } catch {
        // A duplicate mount already registered this namespace.
        return () => {}
      }
    }, 'recent-deliverables: dictionaries')
    sync()
  })

  // Optional theme service, with the presenter's body attribute and the system
  // preference as fallbacks, so "Follow Host" tracks DSH's light/dark switch.
  ctx.inject(['theme'], (scope) => {
    runtime.themeService = scope.theme
    try {
      const unsubscribe = scope.theme?.subscribe?.(refreshHostTheme)
      if (typeof unsubscribe === 'function') scope.effect(() => unsubscribe, 'recent-deliverables: theme sync')
    } catch {
      // The attribute observer below still covers theme changes.
    }
    refreshHostTheme()
  })
  if (typeof document !== 'undefined' && document.body && typeof MutationObserver === 'function') {
    const observer = new MutationObserver(refreshHostTheme)
    observer.observe(document.body, { attributes: true, attributeFilter: [DARK_ATTRIBUTE] })
    ctx.effect(() => () => observer.disconnect(), 'recent-deliverables: theme observer')
  }
  refreshHostTheme()

  ctx.slots.inject('shell.overlay', () =>
    ctx.slots.register({ name: 'shell.overlay', id: 'recent-deliverables', order: 25 }, Panel),
  )
}
