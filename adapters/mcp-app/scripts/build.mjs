import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const PKG_DIR = resolve(HERE, '..')
const DIST_DIR = join(PKG_DIR, 'dist')

await rm(DIST_DIR, { recursive: true, force: true })
await mkdir(DIST_DIR, { recursive: true })

// 1. Bundle browser UI into a single self-contained HTML file (< 10 MiB, zero external scripts).
const uiBundle = await build({
  entryPoints: [join(PKG_DIR, 'src', 'app-entry.js')],
  bundle: true,
  write: false,
  minify: true,
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  nodePaths: [join(PKG_DIR, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
})

const jsCode = uiBundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')
const html = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '  <meta charset="utf-8">',
  '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '  <title>Recent Deliverables</title>',
  '  <style>html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}</style>',
  '</head>',
  '<body>',
  '  <div id="root"></div>',
  `  <script>${jsCode}</script>`,
  '</body>',
  '</html>',
].join('\n')

await writeFile(join(DIST_DIR, 'app.html'), html, 'utf8')

// 2. Bundle MCP stdio server into dist/server.mjs.
await build({
  entryPoints: [join(PKG_DIR, 'src', 'server.js')],
  bundle: true,
  outfile: join(DIST_DIR, 'server.mjs'),
  platform: 'node',
  format: 'esm',
  target: ['node18'],
  external: ['trash'],
  banner: {
    js: "import { createRequire as __rdCreateRequire } from 'node:module'; const require = __rdCreateRequire(import.meta.url);",
  },
})

// 3. Bundle lifecycle hook tracker into dist/hook-tracker.mjs.
await build({
  entryPoints: [join(PKG_DIR, 'src', 'hook-tracker.js')],
  bundle: true,
  outfile: join(DIST_DIR, 'hook-tracker.mjs'),
  platform: 'node',
  format: 'esm',
  target: ['node18'],
})

const htmlSizeKb = Math.round(Buffer.byteLength(html, 'utf8') / 1024)
const serverSizeKb = Math.round((await readFile(join(DIST_DIR, 'server.mjs'))).length / 1024)
console.log(`Built mcp-app dist/: app.html (${htmlSizeKb} KB), server.mjs (${serverSizeKb} KB), hook-tracker.mjs`)
