import { execFileSync } from 'node:child_process'
import { cp, mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

const HERE = dirname(fileURLToPath(import.meta.url))
const CLAUDE_DIR = resolve(HERE, '..')
const MCP_DIST = resolve(CLAUDE_DIR, '..', 'mcp-app', 'dist')
const STAGE_DIR = join(CLAUDE_DIR, 'dist', 'mcpb-stage')
const MCPB_OUT = join(CLAUDE_DIR, 'dist', 'recent-deliverables.mcpb')
const CODE_PLUGIN_DIST = join(CLAUDE_DIR, 'claude-plugin', 'dist')

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i += 1) {
    c ^= buf[i]
    for (let k = 0; k < 8; k += 1) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
    }
  }
  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const tag = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([tag, data])), 0)
  return Buffer.concat([len, tag, data, crc])
}

/** Generate a clean 128x128 RGBA PNG icon matching the Apple Liquid Glass sapphire palette. */
function makeIconPng(size = 128) {
  const rows = []
  const cx = size / 2
  const cy = size / 2
  for (let y = 0; y < size; y += 1) {
    const row = Buffer.alloc(1 + size * 4)
    row[0] = 0
    for (let x = 0; x < size; x += 1) {
      const off = 1 + x * 4
      const dx = Math.abs(x - cx)
      const dy = Math.abs(y - cy)
      const inOuter = dx < 54 && dy < 54 && !(dx > 36 && dy > 36 && Math.hypot(dx - 36, dy - 36) > 18)
      if (!inOuter) continue
      const t = (x + y) / (2 * size)
      let r = Math.round(90 - t * 76)
      let g = Math.round(200 - t * 120)
      let b = Math.round(250 - t * 90)
      let a = 255

      const inBackCard = x >= 24 && x <= 82 && y >= 28 && y <= 92
      const inFrontCard = x >= 38 && x <= 100 && y >= 38 && y <= 98
      const inLines =
        (y >= 54 && y <= 59 && x >= 52 && x <= 88) ||
        (y >= 67 && y <= 72 && x >= 52 && x <= 80) ||
        (y >= 80 && y <= 85 && x >= 52 && x <= 71)
      const inSpark = Math.abs(x - 94) + Math.abs(y - 30) <= 9

      if (inSpark) {
        r = 255; g = 255; b = 255; a = 250
      } else if (inLines) {
        r = 16; g = 74; b = 158; a = 235
      } else if (inFrontCard) {
        r = 242; g = 248; b = 255; a = 245
      } else if (inBackCard) {
        r = 175; g = 218; b = 255; a = 215
      }
      row[off] = r; row[off + 1] = g; row[off + 2] = b; row[off + 3] = a
    }
    rows.push(row)
  }

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6 // RGBA
  const idat = deflateSync(Buffer.concat(rows))
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

await rm(STAGE_DIR, { recursive: true, force: true })
await mkdir(join(STAGE_DIR, 'server'), { recursive: true })
await mkdir(CODE_PLUGIN_DIST, { recursive: true })

const iconPng = makeIconPng(128)
await writeFile(join(CLAUDE_DIR, 'icon.png'), iconPng)
await writeFile(join(STAGE_DIR, 'icon.png'), iconPng)
await cp(join(CLAUDE_DIR, 'manifest.json'), join(STAGE_DIR, 'manifest.json'))
await cp(join(MCP_DIST, 'server.mjs'), join(STAGE_DIR, 'server', 'server.mjs'))
await cp(join(MCP_DIST, 'app.html'), join(STAGE_DIR, 'server', 'app.html'))

for (const f of ['server.mjs', 'app.html', 'hook-tracker.mjs']) {
  await cp(join(MCP_DIST, f), join(CODE_PLUGIN_DIST, f))
}

const pyZip = [
  'import os, zipfile',
  `src = ${JSON.stringify(STAGE_DIR)}`,
  `out = ${JSON.stringify(MCPB_OUT)}`,
  'with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:',
  '  for root, _, files in os.walk(src):',
  '    for name in sorted(files):',
  '      full = os.path.join(root, name)',
  '      rel = os.path.relpath(full, src).replace("\\\\", "/")',
  '      zf.write(full, rel)',
].join('\n')

execFileSync(process.platform === 'win32' ? 'python' : 'python3', ['-c', pyZip], { stdio: 'inherit' })
console.log(`Built Claude MCPB archive at ${MCPB_OUT}`)
