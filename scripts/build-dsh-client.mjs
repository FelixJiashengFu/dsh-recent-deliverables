/**
 * Build the DeepSeek Harness browser half (`client.js`) from
 * `adapters/dsh/src/client-entry.js` and the shared `packages/ui`.
 *
 * The bundle is wrapped in the `window.__ModuleLoader__.load` registration the
 * host loader expects. React comes from the host module table, so the only
 * runtime `require` is `react`: `react/jsx-runtime` is shimmed onto it.
 * The built `client.js` is committed: installing the package must not need a
 * build step.
 */
import { writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const ENTRY = join(ROOT, 'adapters', 'dsh', 'src', 'client-entry.js')
const OUT = join(ROOT, 'client.js')

const JSX_SHIM = `
import React from 'react'
export const Fragment = React.Fragment
export function jsx(type, props, key) {
  const next = props ? (key !== undefined ? { ...props, key } : props) : (key !== undefined ? { key } : null)
  return React.createElement(type, next)
}
export function jsxs(type, props, key) {
  if (props && Array.isArray(props.children)) {
    const { children, ...rest } = props
    const next = key !== undefined ? { ...rest, key } : rest
    return React.createElement(type, next, ...children)
  }
  return jsx(type, props, key)
}
export const jsxDEV = jsx
`

const jsxRuntimeShim = {
  name: 'jsx-runtime-shim',
  setup(builder) {
    builder.onResolve({ filter: /^react\/jsx(-dev)?-runtime$/ }, (args) => ({ path: args.path, namespace: 'jsx-shim' }))
    builder.onLoad({ filter: /.*/, namespace: 'jsx-shim' }, () => ({ contents: JSX_SHIM, loader: 'js', resolveDir: ROOT }))
  },
}

const result = await build({
  entryPoints: [ENTRY],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'automatic',
  minify: true,
  external: ['react'],
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [jsxRuntimeShim],
  write: false,
  logLevel: 'warning',
})

const bundle = result.outputFiles[0].text
const required = [...new Set([...bundle.matchAll(/require\((["'])([^"']+)\1\)/g)].map((match) => match[2]))]
const unexpected = required.filter((name) => name !== 'react')
if (unexpected.length > 0) {
  throw new Error(`build-dsh-client: unexpected runtime require(${unexpected.join(', ')}); only "react" is provided by the host.`)
}

const wrapped =
  "window.__ModuleLoader__.load({id:'dsh-recent-deliverables',factory:(require)=>{\n" +
  'var module={exports:{}};var exports=module.exports;\n' +
  bundle +
  '\nreturn module.exports;}})\n'

writeFileSync(OUT, wrapped, 'utf8')
console.log(`build-dsh-client: client.js ${(Buffer.byteLength(wrapped) / 1024).toFixed(1)} KiB (requires: ${required.join(', ') || 'none'})`)
