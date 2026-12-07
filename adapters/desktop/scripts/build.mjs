import { mkdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const DESKTOP_DIR = resolve(HERE, '..')
const DIST_DIR = join(DESKTOP_DIR, 'dist')

await rm(DIST_DIR, { recursive: true, force: true })
await mkdir(DIST_DIR, { recursive: true })

const bundle = await build({
  entryPoints: [join(DESKTOP_DIR, 'src', 'app-entry.js')],
  bundle: true,
  write: false,
  minify: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  nodePaths: [join(DESKTOP_DIR, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
})

const jsCode = bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const html = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '  <meta charset="utf-8">',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '  <title>Recent Deliverables · 最近成品</title>',
  '  <style>html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}</style>',
  '</head>',
  '<body>',
  '  <div id="root"></div>',
  `  <script>${jsCode}</script>`,
  '</body>',
  '</html>',
].join('\n')

await writeFile(join(DIST_DIR, 'index.html'), html, 'utf8')
console.log(`Built desktop dist/index.html (${Math.round(Buffer.byteLength(html, 'utf8') / 1024)} KB)`)
