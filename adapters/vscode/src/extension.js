import * as vscode from 'vscode'
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { createDeliverablesService } from '../../../packages/core/src/service.js'
import { recordActivity } from '../../../packages/core/src/activity-store.js'
import { kindOfPath } from '../../../packages/core/src/logic.js'

function getWebviewHtml(webview, extensionUri, hostLocale) {
  const scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(extensionUri, 'dist', 'webview.js'))
  const nonce = randomBytes(16).toString('hex')
  const csp = [
    "default-src 'none'",
    `img-src ${webview.cspSource} data: blob:`,
    `style-src 'unsafe-inline' ${webview.cspSource}`,
    `script-src 'nonce-${nonce}'`,
    "frame-src blob: data:",
    "object-src blob: data:",
  ].join('; ')

  return `<!doctype html>
<html lang="${hostLocale?.startsWith('zh') ? 'zh' : 'en'}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Recent Deliverables</title>
  <style>html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:transparent;}</style>
</head>
<body>
  <div id="root" data-locale="${String(hostLocale || 'en').replace(/"/g, '')}"></div>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`
}

export function activate(context) {
  const dataDir = context.globalStorageUri.fsPath
  const activityFile = join(dataDir, 'activity.json')

  const getAutoRoots = async () => {
    const roots = []
    for (const folder of vscode.workspace.workspaceFolders || []) {
      roots.push({ path: folder.uri.fsPath, label: folder.name })
    }
    const configured = vscode.workspace.getConfiguration('recentDeliverables').get('extraRoots', [])
    if (Array.isArray(configured)) {
      for (const dir of configured) {
        if (typeof dir === 'string' && dir.trim()) roots.push({ path: dir.trim(), label: '' })
      }
    }
    const scratch = join(homedir(), '.gemini', 'antigravity', 'scratch')
    if (roots.length === 0 && existsSync(scratch)) {
      roots.push({ path: scratch, label: 'Antigravity Scratch' })
    }
    return roots
  }

  const service = createDeliverablesService({
    dataDir,
    hostAdapter: {
      getAutoRoots,
      describeCapabilities: () => ({
        open: true,
        reveal: true,
        delete: true,
        rename: true,
        organizer: true,
        hostOpen: true,
      }),
    },
  })

  const statusItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 50)
  statusItem.command = 'recentDeliverables.focusSidebar'
  statusItem.tooltip = 'Recent Deliverables · 最近成品'
  context.subscriptions.push(statusItem)

  const refreshStatusBar = async () => {
    const show = vscode.workspace.getConfiguration('recentDeliverables').get('showStatusBar', true)
    if (!show) {
      statusItem.hide()
      return
    }
    try {
      const listed = await service.list()
      statusItem.text = `$(layers) 成品 ${listed.items.length}`
      statusItem.show()
    } catch {
      statusItem.text = '$(layers) 成品'
      statusItem.show()
    }
  }

  const activeWebviews = new Set()
  const notifyRefresh = () => {
    for (const view of activeWebviews) {
      try {
        view.postMessage({ type: 'rd:refresh' })
      } catch {}
    }
  }

  const wireWebview = (webview) => {
    activeWebviews.add(webview)
    webview.options = {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'dist')],
    }
    webview.html = getWebviewHtml(webview, context.extensionUri, vscode.env.language)

    const sub = webview.onDidReceiveMessage(async (msg) => {
      if (!msg || typeof msg.id !== 'string' || typeof msg.method !== 'string') return
      const reply = (payload) => {
        try {
          webview.postMessage({ id: msg.id, ...payload })
        } catch {}
      }
      try {
        const params = msg.params || {}
        let result
        switch (msg.method) {
          case 'list':
            result = await service.list({ force: Boolean(params.force) })
            void refreshStatusBar()
            break
          case 'readFile':
            result = await service.readFile(params.path)
            break
          case 'open':
            result = await service.open(params.path, params.action || 'open')
            break
          case 'openInHost':
            await vscode.commands.executeCommand('vscode.open', vscode.Uri.file(params.path))
            result = true
            break
          case 'deleteOne':
            result = await service.deleteOne(params.path, params.token)
            void refreshStatusBar()
            break
          case 'deleteBatch':
            result = await service.deleteBatch(params.files)
            void refreshStatusBar()
            break
          case 'rename':
            result = await service.rename(params.path, params.token, params.name)
            break
          case 'getOrganizer':
            result = await service.getOrganizer()
            break
          case 'saveOrganizer':
            result = await service.saveOrganizer(params.preferences, params.revision)
            void refreshStatusBar()
            break
          case 'getWeather':
            result = await service.getWeather()
            break
          case 'loadUiPrefs':
            result = await service.getUiPrefs()
            break
          case 'saveUiPrefs':
            await service.saveUiPrefs(params.patch)
            result = true
            break
          default:
            throw Object.assign(new Error(`Unknown method: ${msg.method}`), { status: 400 })
        }
        reply({ result })
      } catch (err) {
        reply({
          error: {
            message: err instanceof Error ? err.message : String(err),
            code: err?.code,
            status: err?.status,
            path: err?.path,
          },
        })
      }
    })

    return () => {
      activeWebviews.delete(webview)
      sub.dispose()
    }
  }

  const provider = {
    resolveWebviewView(webviewView) {
      const dispose = wireWebview(webviewView.webview)
      webviewView.onDidDispose(dispose)
    },
  }

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('recentDeliverables.sidebar', provider, {
      webviewOptions: { retainContextWhenHidden: true },
    }),
  )

  context.subscriptions.push(
    vscode.commands.registerCommand('recentDeliverables.focusSidebar', async () => {
      await vscode.commands.executeCommand('workbench.view.extension.recent-deliverables')
    }),
  )

  context.subscriptions.push(
    vscode.commands.registerCommand('recentDeliverables.openPanel', () => {
      const panel = vscode.window.createWebviewPanel(
        'recentDeliverables.panel',
        'Recent Deliverables · 最近成品',
        vscode.ViewColumn.Beside,
        { enableScripts: true, retainContextWhenHidden: true },
      )
      const dispose = wireWebview(panel.webview)
      panel.onDidDispose(dispose)
    }),
  )

  context.subscriptions.push(
    vscode.commands.registerCommand('recentDeliverables.refresh', () => {
      service.invalidate()
      notifyRefresh()
      void refreshStatusBar()
    }),
  )

  // Track newly created or saved deliverable files across workspace folders.
  const trackUri = async (uri) => {
    if (!uri || uri.scheme !== 'file') return
    if (kindOfPath(uri.fsPath) === null) return
    const folder = vscode.workspace.getWorkspaceFolder(uri)
    await recordActivity(activityFile, {
      roots: folder ? [{ path: folder.uri.fsPath, label: folder.name, source: 'vscode' }] : [],
      declared: [{ path: uri.fsPath, sessionTitle: folder?.name || '' }],
    }).catch(() => {})
    service.invalidate()
    notifyRefresh()
    void refreshStatusBar()
  }

  context.subscriptions.push(
    vscode.workspace.onDidCreateFiles((event) => {
      for (const uri of event.files) void trackUri(uri)
    }),
    vscode.workspace.onDidSaveTextDocument((doc) => {
      void trackUri(doc.uri)
    }),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('recentDeliverables')) {
        service.invalidate()
        notifyRefresh()
        void refreshStatusBar()
      }
    }),
  )

  void refreshStatusBar()
}

export function deactivate() {}
