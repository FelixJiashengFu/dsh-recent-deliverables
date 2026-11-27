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

/** Generate a clean 128x128 RGBA PNG icon matching the #D97757 terracotta motif. */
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
      const inOuter = dx < 54 && dy < 54 && !(dx > 40 && dy > 40 && Math.hypot(dx - 40, dy - 40) > 14)
      if (!inOuter) continue
      // Stacked card motif in terracotta (#D97757) on warm cream (#FCFBF9).
      const inBackCard = x >= 26 && x <= 82 && y >= 30 && y <= 92
      const inFrontBorder =
        x >= 40 && x <= 102 && y >= 40 && y <= 98 &&
        (x < 46 || x > 96 || y < 46 || y > 92)
      const inLines =
        (y >= 56 && y <= 61 && x >= 54 && x <= 88) ||
        (y >= 68 && y <= 73 && x >= 54 && x <= 80) ||
        (y >= 80 && y <= 85 && x >= 54 && x <= 72)

      let r = 252; let g = 251; let b = 249; let a = 255
      if (inFrontBorder || inLines) {
        r = 217; g = 119; b = 87; a = 255
      } else if (inBackCard && !(x >= 40 && x <= 102 && y >= 40 && y <= 98)) {
        r = 245; g = 222; b = 213; a = 255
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

execFileSync('python', ['-c', pyZip], { stdio: 'inherit' })
console.log(`Built Claude MCPB archive at ${MCPB_OUT}`)
