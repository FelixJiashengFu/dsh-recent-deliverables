import { existsSync } from 'node:fs'
import { execFileSync, spawn } from 'node:child_process'
import { join } from 'node:path'
import { startDesktopServer } from './server.js'
import { openPath } from '../../../packages/core/src/desktop.js'

function parseArgs(argv) {
  const opts = {
    port: 0,
    watchDirs: [],
    noBrowser: false,
    alwaysOnTop: false,
    layout: 'embedded',
  }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg.startsWith('--port=')) opts.port = Number(arg.slice('--port='.length)) || 0
    else if (arg === '--port' && argv[i + 1]) opts.port = Number(argv[++i]) || 0
    else if (arg.startsWith('--watch=')) opts.watchDirs.push(arg.slice('--watch='.length))
    else if (arg === '--watch' && argv[i + 1]) opts.watchDirs.push(argv[++i])
    else if (arg === '--no-browser') opts.noBrowser = true
    else if (arg === '--always-on-top') opts.alwaysOnTop = true
    else if (arg.startsWith('--layout=')) opts.layout = arg.slice('--layout='.length) === 'floating' ? 'floating' : 'embedded'
  }
  return opts
}

function findChromiumBrowser() {
  if (process.platform === 'win32') {
    const candidates = [
      join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft\\Edge\\Application\\msedge.exe'),
      join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft\\Edge\\Application\\msedge.exe'),
      join(process.env.ProgramFiles || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
      join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
    ]
    return candidates.find((p) => existsSync(p)) || null
  }
  if (process.platform === 'darwin') {
    const candidates = [
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ]
    return candidates.find((p) => existsSync(p)) || null
  }
  if (process.platform === 'linux') {
    for (const cmd of ['microsoft-edge', 'google-chrome', 'chromium', 'chromium-browser']) {
      try {
        const found = execFileSync('which', [cmd], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
        if (found && existsSync(found)) return found
      } catch {}
    }
  }
  return null
}

function pinWindowsTopmost(pid) {
  if (process.platform !== 'win32' || !pid) return
  const script = [
    '$code = @"',
    'using System;',
    'using System.Runtime.InteropServices;',
    'public class WinTop {',
    '  [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);',
    '}',
    '"@',
    'Add-Type -TypeDefinition $code',
    'Start-Sleep -Milliseconds 1200',
    `$p = Get-Process -Id ${pid} -ErrorAction SilentlyContinue`,
    'if ($p -and $p.MainWindowHandle -ne 0) {',
    '  [WinTop]::SetWindowPos($p.MainWindowHandle, [IntPtr](-1), 0, 0, 0, 0, 0x0001 -bor 0x0002) | Out-Null',
    '}',
  ].join('\n')
  const ps = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  })
  ps.unref()
}

const opts = parseArgs(process.argv.slice(2))
const instance = await startDesktopServer({
  port: opts.port,
  watchDirs: opts.watchDirs,
})

const targetUrl = `${instance.launchUrl}&layout=${opts.layout}`
console.log(`Recent Deliverables Desktop running at: ${targetUrl}`)

if (!opts.noBrowser) {
  const browser = findChromiumBrowser()
  if (browser) {
    const child = spawn(
      browser,
      [`--app=${targetUrl}`, '--window-size=410,680'],
      { detached: true, stdio: 'ignore' },
    )
    child.unref()
    if (opts.alwaysOnTop) pinWindowsTopmost(child.pid)
  } else {
    await openPath(targetUrl).catch(() => {})
  }
}

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, async () => {
    await instance.close()
    process.exit(0)
  })
}
