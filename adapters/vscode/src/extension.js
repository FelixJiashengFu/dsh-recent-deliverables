import * as vscode from 'vscode'
import { randomBytes } from 'node:crypto'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { homedir } from 'node:os'
import { createDeliverablesService } from '../../../packages/core/src/service.js'
import { PROJECT_REPOSITORY } from '../../../packages/ui/src/repository.js'
import { recordActivity, removeActivityPath, migrateActivityPath } from '../../../packages/core/src/activity-store.js'
import { basenameOf, isJunkFileName, isSkippedDirName, kindOfPath } from '../../../packages/core/src/logic.js'
import { sep } from 'node:path'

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

  const isZh = String(vscode.env.language || '').toLowerCase().startsWith('zh')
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
      statusItem.text = isZh
        ? `$(layers) 成品 ${listed.items.length}`
        : `$(layers) Deliverables ${listed.items.length}`
      statusItem.show()
    } catch {
      statusItem.text = isZh ? '$(layers) 成品' : '$(layers) Deliverables'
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
            result = await service.readFile(params.path, { includeDataUrl: false })
            break
          case 'open':
            result = await service.open(params.path, params.action || 'open')
            break
          case 'openProjectRepository':
            result = await vscode.env.openExternal(vscode.Uri.parse(PROJECT_REPOSITORY))
            break
          case 'openInHost': {
            const resolved = await service.resolveFile(params.path)
            await vscode.commands.executeCommand('vscode.open', vscode.Uri.file(resolved.path))
            result = true
            break
          }
          case 'getDiagnostics':
            result = await service.getDiagnostics()
            break
          case 'findDuplicates':
            result = await service.findDuplicates()
            break
          case 'getHistory':
            result = await service.getHistory()
            break
          case 'undoRename':
            result = await service.undoRename(params.id)
            void refreshStatusBar()
            break
          case 'setItemMeta':
            result = await service.setItemMeta(params.path, { tags: params.tags, note: params.note })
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

  let standalonePanel = null
  context.subscriptions.push(
    vscode.commands.registerCommand('recentDeliverables.openPanel', () => {
      if (standalonePanel) {
        standalonePanel.reveal(vscode.ViewColumn.Beside)
        return
      }
      const panel = vscode.window.createWebviewPanel(
        'recentDeliverables.panel',
        'Recent Deliverables · 最近成品',
        vscode.ViewColumn.Beside,
        {
          enableScripts: true,
          retainContextWhenHidden: true,
          localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'dist')],
        },
      )
      standalonePanel = panel
      const dispose = wireWebview(panel.webview)
      panel.onDidDispose(() => {
        if (standalonePanel === panel) standalonePanel = null
        dispose()
      })
    }),
  )

  context.subscriptions.push(
    vscode.commands.registerCommand('recentDeliverables.presentActiveFile', async () => {
      const active = vscode.window.activeTextEditor?.document?.uri
      if (!active || active.scheme !== 'file') return
      try {
        await service.presentDeliverable({ path: active.fsPath })
        notifyRefresh()
        void refreshStatusBar()
      } catch (err) {
        vscode.window.showWarningMessage(err instanceof Error ? err.message : String(err))
      }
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
  const isSkippablePath = (fsPath) => {
    if (isJunkFileName(basenameOf(fsPath))) return true
    const parts = String(fsPath || '').split(/[\\/]+/).slice(0, -1)
    return parts.some((part) => part && part !== ':' && !/^[A-Za-z]:$/.test(part) && isSkippedDirName(part))
  }

  let notifyTimer = null
  const scheduleRefresh = () => {
    if (notifyTimer) clearTimeout(notifyTimer)
    notifyTimer = setTimeout(() => {
      notifyTimer = null
      service.invalidate()
      notifyRefresh()
      void refreshStatusBar()
    }, 300)
  }
  context.subscriptions.push({ dispose: () => { if (notifyTimer) clearTimeout(notifyTimer) } })

  const trackUri = async (uri) => {
    if (!uri || uri.scheme !== 'file') return
    if (isSkippablePath(uri.fsPath)) return
    if (kindOfPath(uri.fsPath) === null) return
    const folder = vscode.workspace.getWorkspaceFolder(uri)
    if (folder) {
      const rel = uri.fsPath.slice(folder.uri.fsPath.length).replace(/^[\\/]+/, '')
      if (rel.split(sep).slice(0, -1).some((p) => p && isSkippedDirName(p))) return
    }
    await recordActivity(activityFile, {
      roots: folder ? [{ path: folder.uri.fsPath, label: folder.name, source: 'vscode' }] : [],
      declared: [{ path: uri.fsPath, sessionTitle: folder?.name || '' }],
    }).catch(() => {})
    scheduleRefresh()
  }

  context.subscriptions.push(
    vscode.workspace.onDidCreateFiles((event) => {
      for (const uri of event.files) void trackUri(uri)
    }),
    vscode.workspace.onDidSaveTextDocument((doc) => {
      void trackUri(doc.uri)
    }),
  )
  if (typeof vscode.workspace.onDidDeleteFiles === 'function') {
    context.subscriptions.push(
      vscode.workspace.onDidDeleteFiles((event) => {
        for (const uri of event.files) void removeActivityPath(activityFile, uri.fsPath).catch(() => {})
        scheduleRefresh()
      }),
    )
  }
  if (typeof vscode.workspace.onDidRenameFiles === 'function') {
    context.subscriptions.push(
      vscode.workspace.onDidRenameFiles((event) => {
        for (const pair of event.files) {
          void migrateActivityPath(activityFile, pair.oldUri.fsPath, pair.newUri.fsPath).catch(() => {})
        }
        scheduleRefresh()
      }),
    )
  }
  if (typeof vscode.workspace.onDidChangeWorkspaceFolders === 'function') {
    context.subscriptions.push(
      vscode.workspace.onDidChangeWorkspaceFolders(() => scheduleRefresh()),
    )
  }
  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('recentDeliverables')) {
        scheduleRefresh()
      }
    }),
  )

  void refreshStatusBar()
}

export function deactivate() {}
