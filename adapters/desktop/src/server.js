import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { createDeliverablesService } from '../../../packages/core/src/service.js'
import { basenameOf } from '../../../packages/core/src/logic.js'
import { streamFileResponse } from '../../../packages/core/src/http-media.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const COOKIE_NAME = 'rd_session'
const APP_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; frame-src 'self' blob:; connect-src 'self'; object-src 'self' blob:; base-uri 'self'"

function sendJson(res, status, body, extraHeaders = {}) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    ...extraHeaders,
  })
  res.end(payload)
}

async function readJsonBody(req, maxBytes = 262144) {
  const chunks = []
  let total = 0
  for await (const chunk of req) {
    total += chunk.length
    if (total > maxBytes) {
      throw Object.assign(new Error('body-too-large'), { status: 413, code: 'body-too-large' })
    }
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text.trim()) return {}
  try {
    return JSON.parse(text)
  } catch {
    throw Object.assign(new Error('bad-json'), { status: 400, code: 'bad-json' })
  }
}

function parseCookies(header) {
  const out = {}
  if (typeof header !== 'string') return out
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx <= 0) continue
    const key = part.slice(0, idx).trim()
    const rawValue = part.slice(idx + 1).trim()
    try {
      out[key] = decodeURIComponent(rawValue)
    } catch {
      out[key] = rawValue
    }
  }
  return out
}

function tokensMatch(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length || a.length === 0) return false
  return timingSafeEqual(Buffer.from(a), Buffer.from(b))
}

function encodeFileName(value) {
  return encodeURIComponent(value).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
}

function defaultDesktopRoots(watchDirs = [], autoRoots = true) {
  const roots = []
  const seen = new Set()
  const home = resolve(homedir())
  const add = (dir, label) => {
    if (typeof dir !== 'string' || !dir.trim() || !isAbsolute(dir.trim())) return
    const full = resolve(dir.trim())
    const key = process.platform === 'win32' ? full.toLowerCase() : full
    if (seen.has(key) || full === home || full === dirname(full)) return
    if (!existsSync(full)) return
    seen.add(key)
    roots.push({ path: full, label: label || basenameOf(full) })
  }
  for (const d of watchDirs) add(d, '')
  if (!autoRoots) return roots
  add(join(home, 'Documents'), 'Documents')
  add(join(home, 'Downloads'), 'Downloads')
  add(join(home, 'Desktop'), 'Desktop')
  return roots
}

/**
 * Start the localhost-only, token-authenticated Desktop Companion HTTP server.
 */
export async function startDesktopServer({
  port = 0,
  host = '127.0.0.1',
  dataDir = join(homedir(), '.recent-deliverables', 'desktop'),
  watchDirs = [],
  autoRoots = true,
  token = randomBytes(24).toString('hex'),
  trashFile,
  htmlPath = resolve(HERE, '..', 'dist', 'index.html'),
} = {}) {
  const service = createDeliverablesService({
    dataDir,
    trashFile,
    hostAdapter: {
      getAutoRoots: async () => defaultDesktopRoots(watchDirs, autoRoots),
      describeCapabilities: () => ({
        open: true,
        reveal: true,
        delete: true,
        rename: true,
        organizer: true,
      }),
    },
  })

  const server = createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', `http://${host}`)
      const pathname = reqUrl.pathname
      if (pathname === '/favicon.ico' && req.method === 'GET') {
        res.writeHead(204, { 'cache-control': 'public, max-age=86400' })
        res.end()
        return
      }
      const queryToken = reqUrl.searchParams.get('token') || ''
      const headerToken = req.headers['x-rd-token'] || ''
      const cookieToken = parseCookies(req.headers.cookie)[COOKIE_NAME] || ''

      const authed =
        tokensMatch(queryToken, token) ||
        tokensMatch(String(headerToken), token) ||
        tokensMatch(cookieToken, token)

      if (!authed) {
        sendJson(res, 401, { error: 'unauthorized' })
        return
      }

      if (pathname === '/' && req.method === 'GET') {
        let html
        try {
          html = await readFile(htmlPath, 'utf8')
        } catch {
          html = '<!doctype html><html><body><div id="root"></div><p>Desktop UI not built. Run build script first.</p></body></html>'
        }
        const headers = {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
          'referrer-policy': 'no-referrer',
          'content-security-policy': APP_CSP,
        }
        if (tokensMatch(queryToken, token)) {
          headers['set-cookie'] = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/`
        }
        res.writeHead(200, headers)
        res.end(html)
        return
      }

      if (pathname === '/api/recent-deliverables.list' && req.method === 'GET') {
        const force = reqUrl.searchParams.get('force') === '1'
        sendJson(res, 200, await service.list({ force }))
        return
      }

      if (pathname === '/api/recent-deliverables.file' && (req.method === 'GET' || req.method === 'HEAD')) {
        const filePath = (reqUrl.searchParams.get('path') ?? '').trim()
        const resolved = await service.resolveFile(filePath)
        await streamFileResponse(req, res, resolved.path, resolved)
        return
      }

      if (pathname === '/api/recent-deliverables.open') {
        if (req.method !== 'POST') {
          sendJson(res, 405, { error: 'method-not-allowed' })
          return
        }
        const filePath = (reqUrl.searchParams.get('path') ?? '').trim()
        const action = reqUrl.searchParams.get('action') === 'reveal' ? 'reveal' : 'open'
        await service.open(filePath, action)
        res.writeHead(204, { 'cache-control': 'no-store' })
        res.end()
        return
      }

      if (pathname === '/api/recent-deliverables.delete' && req.method === 'POST') {
        const body = await readJsonBody(req, 16384)
        sendJson(res, 200, await service.deleteOne(body?.path, body?.token))
        return
      }

      if (pathname === '/api/recent-deliverables.delete-batch' && req.method === 'POST') {
        const body = await readJsonBody(req)
        sendJson(res, 200, await service.deleteBatch(body?.files))
        return
      }

      if (pathname === '/api/recent-deliverables.rename' && req.method === 'POST') {
        const body = await readJsonBody(req, 16384)
        sendJson(res, 200, await service.rename(body?.path, body?.token, body?.name))
        return
      }

      if (pathname === '/api/recent-deliverables.organizer') {
        if (req.method === 'GET') {
          sendJson(res, 200, await service.getOrganizer())
          return
        }
        if (req.method === 'POST') {
          const body = await readJsonBody(req)
          sendJson(res, 200, await service.saveOrganizer(body?.preferences, body?.revision))
          return
        }
      }

      if (pathname === '/api/recent-deliverables.weather' && req.method === 'GET') {
        try {
          sendJson(res, 200, await service.getWeather())
        } catch {
          sendJson(res, 503, { error: 'weather-unavailable' })
        }
        return
      }

      if (pathname === '/api/recent-deliverables.prefs') {
        if (req.method === 'GET') {
          const prefs = await service.getUiPrefs()
          const initialized = await service.hasUiPrefsFile()
          sendJson(res, 200, prefs, { 'x-rd-prefs-initialized': initialized ? '1' : '0' })
          return
        }
        if (req.method === 'POST') {
          const body = await readJsonBody(req)
          sendJson(res, 200, await service.saveUiPrefs(body))
          return
        }
      }

      if (pathname === '/api/recent-deliverables.diagnostics' && req.method === 'GET') {
        sendJson(res, 200, await service.getDiagnostics())
        return
      }

      if (pathname === '/api/recent-deliverables.duplicates' && req.method === 'GET') {
        sendJson(res, 200, await service.findDuplicates())
        return
      }

      if (pathname === '/api/recent-deliverables.history' && req.method === 'GET') {
        sendJson(res, 200, await service.getHistory())
        return
      }

      if (pathname === '/api/recent-deliverables.undo-rename' && req.method === 'POST') {
        const body = await readJsonBody(req, 4096)
        sendJson(res, 200, await service.undoRename(body?.id))
        return
      }

      if (pathname === '/api/recent-deliverables.meta' && req.method === 'POST') {
        const body = await readJsonBody(req, 16384)
        sendJson(res, 200, await service.setItemMeta(body?.path, { tags: body?.tags, note: body?.note }))
        return
      }

      if (pathname === '/api/recent-deliverables.present' && req.method === 'POST') {
        const body = await readJsonBody(req, 16384)
        sendJson(res, 200, await service.presentDeliverable(body))
        return
      }

      sendJson(res, 404, { error: 'not-found' })
    } catch (err) {
      sendJson(res, err?.status || 500, {
        error: err?.code || 'internal',
        ...(err?.path ? { path: err.path } : {}),
        message: err instanceof Error ? err.message : String(err),
      })
    }
  })

  await new Promise((resolvePromise, rejectPromise) => {
    server.once('error', rejectPromise)
    server.listen(port, host, () => resolvePromise())
  })

  const address = server.address()
  const actualPort = typeof address === 'object' && address ? address.port : port
  const baseUrl = `http://${host}:${actualPort}`

  return {
    server,
    port: actualPort,
    token,
    baseUrl,
    launchUrl: `${baseUrl}/?token=${encodeURIComponent(token)}`,
    close: () =>
      new Promise((res) => {
        server.close(() => res())
        server.closeAllConnections?.()
      }),
  }
}
