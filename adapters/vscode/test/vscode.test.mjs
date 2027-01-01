import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdtemp, mkdir, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const EXT_BUNDLE = resolve(HERE, '..', 'dist', 'extension.cjs')

test('VS Code / Qoder IDE extension bundle activates, resolves webview, and handles RPC messages', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-vscode-test-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  const storage = join(base, 'storage')
  await mkdir(ws)
  await writeFile(join(ws, 'spec.md'), '# Spec\nContent')

  const require = createRequire(import.meta.url)
  const Module = require('node:module')
  const originalLoad = Module._load

  let registeredProvider = null
  let messageHandler = null
  const posted = []
  const openedUris = []
  const externalLinks = []

  const fakeVscode = {
    Uri: {
      parse: (url) => new URL(url),
      file: (fsPath) => ({ scheme: 'file', fsPath }),
      joinPath: (baseUri, ...parts) => ({ scheme: 'vscode-webview', fsPath: join(baseUri.fsPath, ...parts) }),
    },
    ViewColumn: { Beside: 2 },
    StatusBarAlignment: { Right: 2 },
    env: { language: 'zh-CN', openExternal: async (uri) => { externalLinks.push(uri.href); return true } },
    workspace: {
      workspaceFolders: [{ uri: { fsPath: ws }, name: 'TestProject' }],
      getConfiguration: () => ({ get: (_k, def) => def }),
      getWorkspaceFolder: () => ({ uri: { fsPath: ws }, name: 'TestProject' }),
      onDidCreateFiles: () => ({ dispose() {} }),
      onDidSaveTextDocument: () => ({ dispose() {} }),
      onDidChangeConfiguration: () => ({ dispose() {} }),
    },
    window: {
      createStatusBarItem: () => ({ text: '', command: '', tooltip: '', show() {}, hide() {}, dispose() {} }),
      registerWebviewViewProvider: (_id, provider) => {
        registeredProvider = provider
        return { dispose() {} }
      },
      createWebviewPanel: () => ({ webview: {}, onDidDispose() {} }),
    },
    commands: {
      registerCommand: () => ({ dispose() {} }),
      executeCommand: async (cmd, arg) => {
        if (cmd === 'vscode.open') openedUris.push(arg)
      },
    },
  }

  Module._load = function patched(request, parent, isMain) {
    if (request === 'vscode') return fakeVscode
    return originalLoad.call(this, request, parent, isMain)
  }
  t.after(() => { Module._load = originalLoad })

  const ext = require(EXT_BUNDLE)
  ext.activate({
    globalStorageUri: { fsPath: storage },
    extensionUri: { fsPath: resolve(HERE, '..') },
    subscriptions: [],
  })

  assert.ok(registeredProvider, 'WebviewViewProvider must register')

  const webview = {
    options: {},
    html: '',
    cspSource: 'vscode-webview://test',
    asWebviewUri: (uri) => `vscode-webview://test/${uri.fsPath}`,
    onDidReceiveMessage: (fn) => {
      messageHandler = fn
      return { dispose() {} }
    },
    postMessage: (msg) => posted.push(msg),
  }

  registeredProvider.resolveWebviewView({ webview, onDidDispose() {} })
  assert.ok(webview.html.includes('Content-Security-Policy'))
  assert.ok(webview.html.includes('webview.js'))

  await messageHandler({ id: '1', method: 'list', params: { force: true } })
  const listMsg = posted.find((m) => m.id === '1')
  assert.ok(listMsg?.result?.items)
  assert.equal(listMsg.result.items.length, 1)

  const item = listMsg.result.items[0]
  await messageHandler({ id: '2', method: 'readFile', params: { path: item.path } })
  const readMsg = posted.find((m) => m.id === '2')
  assert.equal(readMsg.result.text, '# Spec\nContent')

  await messageHandler({ id: '3', method: 'openInHost', params: { path: item.path } })
  assert.equal(openedUris.length, 1)
  assert.equal(openedUris[0].fsPath, await realpath(item.path))

  // Exercise an existing file outside the workspace on every OS.
  const outside = join(base, 'outside.md')
  await writeFile(outside, 'Outside the workspace')
  await messageHandler({ id: '4', method: 'openInHost', params: { path: outside } })
  const deniedMsg = posted.find((m) => m.id === '4')
  assert.equal(deniedMsg?.error?.status, 403)
  assert.equal(openedUris.length, 1)

  const savedSearches = ['"project notes" -draft']
  await messageHandler({ id: '5', method: 'saveUiPrefs', params: { patch: { savedSearches } } })
  await messageHandler({ id: '6', method: 'loadUiPrefs' })
  assert.deepEqual(posted.find((m) => m.id === '6')?.result?.savedSearches, savedSearches)
  assert.deepEqual(externalLinks, [])
  await messageHandler({ id: '7', method: 'openProjectRepository', params: { url: 'https://example.com/' } })
  assert.deepEqual(externalLinks, ['https://github.com/FelixJiashengFu/dsh-recent-deliverables'])
  assert.equal(posted.find((m) => m.id === '7')?.result, true)
})
