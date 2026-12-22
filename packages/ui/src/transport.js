import { normalizeUiState } from './helpers.js'

const STORAGE_KEY = 'rd.recent-deliverables.v1'

/**
 * Create an HTTP transport for DSH or the Standalone Desktop Companion.
 * @param {string} [baseUrl]
 * @param {string} [authToken]
 * @param {{ storageKey?: string, legacyStorageKeys?: string[] }} [options]
 */
export function createHttpTransport(baseUrl = '', authToken = '', options = {}) {
  const storageKey = typeof options?.storageKey === 'string' && options.storageKey ? options.storageKey : STORAGE_KEY
  const legacyStorageKeys = Array.isArray(options?.legacyStorageKeys) ? options.legacyStorageKeys : []
  const prefix = baseUrl ? baseUrl.replace(/\/+$/, '') : ''
  const url = (path) => `${prefix}/${path.replace(/^\/+/, '')}`
  const headers = (extra = {}) => ({
    ...(authToken ? { 'x-rd-token': authToken } : {}),
    ...extra,
  })

  async function requestResponse(path, init = {}) {
    const response = await fetch(url(path), {
      credentials: 'same-origin',
      cache: 'no-store',
      ...init,
      headers: headers(init.headers || {}),
    })
    let data = null
    try {
      data = await response.json()
    } catch {
      data = null
    }
    if (!response.ok) {
      const err = new Error(data?.message || data?.error || `HTTP ${response.status}`)
      err.status = response.status
      err.code = data?.error
      err.path = data?.path
      throw err
    }
    return { response, data }
  }

  async function requestJson(path, init = {}) {
    const { data } = await requestResponse(path, init)
    return data
  }

  function readLocalPrefs() {
    try {
      const currentRaw = window.localStorage.getItem(storageKey)
      if (currentRaw) {
        const parsed = JSON.parse(currentRaw)
        if (parsed && typeof parsed === 'object') return parsed
      }
      for (const legacyKey of legacyStorageKeys) {
        if (!legacyKey || legacyKey === storageKey) continue
        const legacyRaw = window.localStorage.getItem(legacyKey)
        if (!legacyRaw) continue
        const parsed = JSON.parse(legacyRaw)
        if (parsed && typeof parsed === 'object') {
          try {
            window.localStorage.setItem(storageKey, JSON.stringify(normalizeUiState(parsed)))
          } catch {}
          return parsed
        }
      }
    } catch {
      // Ignore storage access errors.
    }
    return null
  }

  return {
    list: ({ force } = {}) => requestJson(force ? 'api/recent-deliverables.list?force=1' : 'api/recent-deliverables.list'),
    getFileUrl: (path) =>
      `${url('api/recent-deliverables.file')}?path=${encodeURIComponent(path)}${authToken ? `&token=${encodeURIComponent(authToken)}` : ''}`,
    open: async (path, action = 'open') => {
      const query = `api/recent-deliverables.open?path=${encodeURIComponent(path)}${action === 'reveal' ? '&action=reveal' : ''}`
      const response = await fetch(url(query), {
        method: 'POST',
        credentials: 'same-origin',
        headers: headers(),
      })
      if (response.status === 204 || response.ok) return { opened: true }
      let body = null
      try {
        body = await response.json()
      } catch {
        body = null
      }
      const err = new Error(body?.message || body?.error || `HTTP ${response.status}`)
      err.status = response.status
      err.code = body?.error
      throw err
    },
    deleteOne: (path, token) =>
      requestJson('api/recent-deliverables.delete', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path, token }),
      }),
    deleteBatch: (files) =>
      requestJson('api/recent-deliverables.delete-batch', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ files }),
      }),
    rename: (path, token, name) =>
      requestJson('api/recent-deliverables.rename', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path, token, name }),
      }),
    getOrganizer: () => requestJson('api/recent-deliverables.organizer'),
    saveOrganizer: (preferences, revision) =>
      requestJson('api/recent-deliverables.organizer', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ preferences, revision }),
      }),
    getWeather: () => requestJson('api/recent-deliverables.weather'),
    getDiagnostics: () => requestJson('api/recent-deliverables.diagnostics'),
    findDuplicates: () => requestJson('api/recent-deliverables.duplicates'),
    getHistory: () => requestJson('api/recent-deliverables.history'),
    undoRename: (id) =>
      requestJson('api/recent-deliverables.undo-rename', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id }),
      }),
    setItemMeta: (path, patch) =>
      requestJson('api/recent-deliverables.meta', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ path, ...patch }),
      }),
    fetchText: async (path, { maxBytes = 2 * 1024 * 1024 } = {}) => {
      const targetUrl = `${url('api/recent-deliverables.file')}?path=${encodeURIComponent(path)}${authToken ? `&token=${encodeURIComponent(authToken)}` : ''}`
      const response = await fetch(targetUrl, {
        credentials: 'same-origin',
        cache: 'no-store',
        headers: headers({ range: `bytes=0-${Math.max(1, maxBytes - 1)}` }),
      })
      if (!response.ok && response.status !== 206) {
        throw new Error(`HTTP ${response.status}`)
      }
      const text = await response.text()
      const totalHeader = response.headers.get('content-range')
      const total = totalHeader ? Number.parseInt(totalHeader.split('/')[1] || '0', 10) : text.length
      return { text, truncated: Number.isFinite(total) && total > maxBytes }
    },
    async loadUiPrefs() {
      const localRaw = readLocalPrefs()
      try {
        const { response, data } = await requestResponse('api/recent-deliverables.prefs')
        const initialized = response?.headers?.get?.('x-rd-prefs-initialized')
        if (initialized === '0' && localRaw !== null) {
          const migrated = normalizeUiState(localRaw)
          try {
            await requestJson('api/recent-deliverables.prefs', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify(migrated),
            })
          } catch {}
          return migrated
        }
        const merged = normalizeUiState({ ...(localRaw || {}), ...(data || {}) })
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(merged))
        } catch {}
        return merged
      } catch {
        return normalizeUiState(localRaw)
      }
    },
    async saveUiPrefs(patch) {
      let localOk = false
      try {
        const current = normalizeUiState(readLocalPrefs())
        window.localStorage.setItem(storageKey, JSON.stringify({ ...current, ...patch }))
        localOk = true
      } catch {
        localOk = false
      }
      try {
        await requestJson('api/recent-deliverables.prefs', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(patch),
        })
        return true
      } catch {
        return localOk
      }
    },
  }
}
