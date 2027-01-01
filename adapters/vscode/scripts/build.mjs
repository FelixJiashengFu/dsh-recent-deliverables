import { execFileSync } from 'node:child_process'
import { cp, mkdir, readFile, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const EXT_DIR = resolve(HERE, '..')
const DIST_DIR = join(EXT_DIR, 'dist')
const MEDIA_DIR = join(EXT_DIR, 'media')

await rm(DIST_DIR, { recursive: true, force: true })
await mkdir(DIST_DIR, { recursive: true })
await mkdir(MEDIA_DIR, { recursive: true })

await cp(resolve(EXT_DIR, '..', '..', 'icon.svg'), join(MEDIA_DIR, 'icon.svg'))
await cp(resolve(EXT_DIR, '..', 'claude', 'icon.png'), join(MEDIA_DIR, 'icon.png'))
await cp(resolve(EXT_DIR, '..', '..', 'LICENSE'), join(EXT_DIR, 'LICENSE'))

await build({
  entryPoints: [join(EXT_DIR, 'src', 'extension.js')],
  bundle: true,
  outfile: join(DIST_DIR, 'extension.cjs'),
  platform: 'node',
  format: 'cjs',
  target: ['node18'],
  external: ['vscode', 'trash'],
})

await build({
  entryPoints: [join(EXT_DIR, 'src', 'webview-entry.js')],
  bundle: true,
  minify: true,
  outfile: join(DIST_DIR, 'webview.js'),
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  nodePaths: [join(EXT_DIR, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
})

const { version } = JSON.parse(await readFile(join(EXT_DIR, 'package.json'), 'utf8'))
const vsixOut = join(DIST_DIR, `recent-deliverables-${version}.vsix`)
// Avoid passing Windows paths (possibly containing spaces) through a command shell.
const isWindows = process.platform === 'win32'
const npmBin = /npm-cli\.js$/i.test(process.env.npm_execpath || '')
  ? dirname(process.env.npm_execpath)
  : join(dirname(process.execPath), 'node_modules', 'npm', 'bin')
const args = ['--yes', '@vscode/vsce', 'package', '--no-dependencies', '--out', vsixOut]
if (isWindows) args.unshift(join(npmBin, 'npx-cli.js'))
execFileSync(isWindows ? process.execPath : 'npx', args, { cwd: EXT_DIR, stdio: 'inherit' })

console.log(`Built VSIX at ${vsixOut}`)
