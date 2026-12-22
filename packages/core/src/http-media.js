import { createReadStream } from 'node:fs'
import { open } from 'node:fs/promises'

const BUFFER_READ_LIMIT = 1024 * 1024

/**
 * Hardened sandbox CSP for inline HTML/SVG previews.
 * Allows self-contained inline scripts, styles, data/blob images/fonts/media,
 * while blocking arbitrary outbound network exfiltration, navigation, and form posts.
 */
export const PREVIEW_SANDBOX_CSP =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' data:; img-src data: blob:; font-src data:; media-src data: blob:; connect-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'"

/**
 * Parse a single HTTP byte Range header (`bytes=start-end`, `bytes=start-`, `bytes=-suffix`).
 * @param {string|undefined} header
 * @param {number} size
 * @returns {{ start: number, end: number } | 'unsatisfiable' | null}
 */
export function parseByteRange(header, size) {
  if (typeof header !== 'string' || !header.trim() || !Number.isFinite(size)) return null
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim())
  if (!match) return null
  const [, rawStart, rawEnd] = match
  if (rawStart === '' && rawEnd === '') return null
  if (size <= 0) return 'unsatisfiable'
  if (rawStart === '') {
    const suffix = Number.parseInt(rawEnd, 10)
    if (!Number.isFinite(suffix) || suffix <= 0) return 'unsatisfiable'
    const start = Math.max(0, size - suffix)
    return { start, end: size - 1 }
  }
  const start = Number.parseInt(rawStart, 10)
  if (!Number.isFinite(start) || start >= size) return 'unsatisfiable'
  if (rawEnd === '') return { start, end: size - 1 }
  const end = Number.parseInt(rawEnd, 10)
  if (!Number.isFinite(end) || end < start) return 'unsatisfiable'
  return { start, end: Math.min(end, size - 1) }
}

/**
 * Stream a validated file over HTTP with ETag, 304, HEAD, Range (206),
 * fstat verification, hardened headers, and clean stream error/close teardown.
 *
 * @param {import('node:http').IncomingMessage} req
 * @param {import('node:http').ServerResponse} res
 * @param {string} targetPath
 * @param {{ mime: string, kind: string, ext: string, name?: string }} media
 */
export async function streamFileResponse(req, res, targetPath, media) {
  let handle
  let stream
  try {
    handle = await open(targetPath, 'r')
    const info = await handle.stat()
    if (!info.isFile()) {
      await handle.close().catch(() => {})
      res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ error: 'not-found' }))
      return
    }
    const size = info.size
    const etag = `W/"${info.ino}-${size}-${Math.round(info.mtimeMs)}"`
    const headers = {
      'content-type': media.mime || 'application/octet-stream',
      'cache-control': 'no-cache, private',
      'accept-ranges': 'bytes',
      'etag': etag,
      'x-content-type-options': 'nosniff',
    }
    if (media.kind === 'web' || media.ext === 'svg') {
      headers['content-security-policy'] = PREVIEW_SANDBOX_CSP
    }
    if (req.headers?.['if-none-match'] === etag && !req.headers?.range) {
      await handle.close().catch(() => {})
      res.writeHead(304, headers)
      res.end()
      return
    }

    const range = parseByteRange(req.headers?.range, size)
    if (range === 'unsatisfiable') {
      await handle.close().catch(() => {})
      res.writeHead(416, { ...headers, 'content-range': `bytes */${size}` })
      res.end()
      return
    }

    const status = range ? 206 : 200
    const start = range ? range.start : 0
    const end = range ? range.end : Math.max(0, size - 1)
    const length = size === 0 ? 0 : end - start + 1
    headers['content-length'] = String(length)
    if (range) headers['content-range'] = `bytes ${start}-${end}/${size}`

    if (String(req.method || 'GET').toUpperCase() === 'HEAD' || length === 0) {
      await handle.close().catch(() => {})
      handle = null
      res.writeHead(status, headers)
      res.end()
      return
    }

    // Small responses (<= 1 MiB) read directly from the verified FileHandle and close it
    // before writing — zero TOCTOU and zero FileHandle GC leaks on any Node version.
    if (length <= BUFFER_READ_LIMIT) {
      const buf = Buffer.allocUnsafe(length)
      let offset = 0
      while (offset < length) {
        const { bytesRead } = await handle.read(buf, offset, length - offset, start + offset)
        if (bytesRead === 0) break
        offset += bytesRead
      }
      await handle.close().catch(() => {})
      handle = null
      const body = offset === length ? buf : buf.subarray(0, offset)
      headers['content-length'] = String(body.length)
      res.writeHead(status, headers)
      res.end(body)
      return
    }

    await handle.close().catch(() => {})
    handle = null
    stream = createReadStream(targetPath, { start, end })
    let closed = false
    const cleanup = () => {
      if (closed) return
      closed = true
      if (stream && !stream.destroyed) stream.destroy()
    }
    res.once('close', cleanup)
    stream.once('error', () => {
      if (!res.headersSent) {
        res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' })
        res.end(JSON.stringify({ error: 'not-found' }))
      } else if (!res.writableEnded) {
        res.destroy()
      }
    })
    res.writeHead(status, headers)
    stream.pipe(res)
  } catch (err) {
    if (handle) await handle.close().catch(() => {})
    if (!res.headersSent) {
      const code = err?.code === 'ENOENT' ? 404 : err?.code === 'EACCES' ? 403 : 500
      res.writeHead(code, { 'content-type': 'application/json; charset=utf-8' })
      res.end(JSON.stringify({ error: code === 404 ? 'not-found' : code === 403 ? 'forbidden' : 'read-failed' }))
    } else if (!res.writableEnded) {
      res.destroy()
    }
  }
}
