import { normalizeUiState } from './helpers.js'

const STORAGE_KEY = 'rd.recent-deliverables.v1'

/**
 * Create an HTTP transport for DSH or the Standalone Desktop Companion.
 * @param {string} [baseUrl]
 * @param {string} [authToken]
 */
export function createHttpTransport(baseUrl = '', authToken = '') {
  const prefix = baseUrl ? baseUrl.replace(/\/+$/, '') : ''
  const url = (path) => `${prefix}/${path.replace(/^\/+/, '')}`
  const headers = (extra = {}) => ({
    ...(authToken ? { 'x-rd-token': authToken } : {}),
    ...extra,
  })

  async function requestJson(path, init = {}) {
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
    return data
  }

  return {
    list: () => requestJson('api/recent-deliverables.list'),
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
    async loadUiPrefs() {
      try {
        const res = await requestJson('api/recent-deliverables.prefs')
        return normalizeUiState(res)
      } catch {
        try {
          return normalizeUiState(JSON.parse(window.localStorage.getItem(STORAGE_KEY)))
        } catch {
          return normalizeUiState(null)
        }
      }
    },
    async saveUiPrefs(patch) {
      let localOk = false
      try {
        const current = normalizeUiState(JSON.parse(window.localStorage.getItem(STORAGE_KEY)))
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...patch }))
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
