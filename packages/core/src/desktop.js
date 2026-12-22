import { execFile, spawn } from 'node:child_process'
import { mkdir, rename, stat, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const COMMAND_TIMEOUT_MS = 15000

async function linuxFreedesktopTrash(paths) {
  const base = process.env.XDG_DATA_HOME || join(homedir(), '.local', 'share')
  const filesDir = join(base, 'Trash', 'files')
  const infoDir = join(base, 'Trash', 'info')
  await mkdir(filesDir, { recursive: true })
  await mkdir(infoDir, { recursive: true })
  const pad = (n) => String(n).padStart(2, '0')
  const now = new Date()
  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  for (const raw of paths) {
    const src = resolve(raw)
    const name = basename(src)
    let targetName = name
    for (let i = 1; i < 1000; i += 1) {
      const candidate = join(filesDir, targetName)
      const exists = await stat(candidate).then(() => true).catch(() => false)
      if (!exists) break
      targetName = `${name}.${i}`
    }
    const encoded = src.split('/').map(encodeURIComponent).join('/')
    const info = `[Trash Info]\nPath=${encoded}\nDeletionDate=${stamp}\n`
    await writeFile(join(infoDir, `${targetName}.trashinfo`), info, { mode: 0o600 })
    await rename(src, join(filesDir, targetName))
  }
}

/**
 * Probe which trash backend is currently available on this system (for diagnostics).
 */
export async function detectTrashBackend() {
  try {
    await import('trash')
    return 'npm:trash'
  } catch {
    if (process.platform === 'win32') return 'win32:recycle-bin'
    if (process.platform === 'darwin') return 'darwin:finder'
    try {
      await execFileAsync('gio', ['--version'], { timeout: 3000 })
      return 'linux:gio'
    } catch {
      return 'linux:freedesktop-fallback'
    }
  }
}

function runDetached(command, args) {
  return new Promise((res, rej) => {
    const child = spawn(command, args, {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    })
    child.once('error', rej)
    child.once('spawn', () => {
      child.unref()
      res()
    })
  })
}

/**
 * Open a file using the operating system's default application.
 * @param {string} targetPath
 */
export async function openPath(targetPath) {
  const full = resolve(targetPath)
  if (process.platform === 'win32') {
    await execFileAsync(
      'powershell.exe',
      [
        '-NoProfile',
        '-NonInteractive',
        '-Command',
        'Start-Process -LiteralPath $env:RD_TARGET_PATH',
      ],
      {
        env: { ...process.env, RD_TARGET_PATH: full },
        windowsHide: true,
        timeout: COMMAND_TIMEOUT_MS,
      },
    )
    return
  }
  if (process.platform === 'darwin') {
    await execFileAsync('open', [full], { timeout: COMMAND_TIMEOUT_MS })
    return
  }
  await runDetached('xdg-open', [full])
}

/**
 * Reveal a file inside the operating system's native file manager.
 * @param {string} targetPath
 */
export async function revealPath(targetPath) {
  const full = resolve(targetPath)
  if (process.platform === 'win32') {
    await runDetached('explorer.exe', [`/select,${full}`])
    return
  }
  if (process.platform === 'darwin') {
    await execFileAsync('open', ['-R', full], { timeout: COMMAND_TIMEOUT_MS })
    return
  }
  await runDetached('xdg-open', [dirname(full)])
}

async function nativeTrash(paths) {
  const list = paths.map((p) => resolve(p))
  if (list.length === 0) return
  if (process.platform === 'win32') {
    const script = [
      'Add-Type -AssemblyName Microsoft.VisualBasic',
      '$items = ConvertFrom-Json -InputObject $env:RD_TRASH_JSON',
      'foreach ($p in $items) {',
      '  $item = Get-Item -LiteralPath $p -Force -ErrorAction Stop',
      '  if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {',
      '    [IO.File]::Delete($p)',
      '  } else {',
      "    [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile($p, 'OnlyErrorDialogs', 'SendToRecycleBin')",
      '  }',
      '}',
    ].join('\n')
    await execFileAsync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', script],
      {
        env: { ...process.env, RD_TRASH_JSON: JSON.stringify(list) },
        windowsHide: true,
        timeout: COMMAND_TIMEOUT_MS,
      },
    )
    return
  }
  if (process.platform === 'darwin') {
    const applescript = list
      .map((_, i) => `tell application "Finder" to delete POSIX file (item ${i + 1} of argv)`)
      .join('\n')
    await execFileAsync(
      'osascript',
      ['-e', 'on run argv', ...applescript.split('\n').flatMap((line) => ['-e', line]), '-e', 'end run', ...list],
      { timeout: COMMAND_TIMEOUT_MS },
    )
    return
  }
  try {
    await execFileAsync('gio', ['trash', '--', ...list], { timeout: COMMAND_TIMEOUT_MS })
  } catch (err) {
    if (err?.code === 'ENOENT') {
      await linuxFreedesktopTrash(list)
      return
    }
    throw err
  }
}

/**
 * Move one or more files to the OS trash / recycle bin.
 * Uses an injected trash implementation or the `trash` package when available,
 * and falls back to native OS recycle-bin commands in standalone bundles.
 * @param {string|string[]} targetPaths
 * @param {Function} [customTrashFn]
 */
export async function moveToTrash(targetPaths, customTrashFn) {
  const list = Array.isArray(targetPaths) ? targetPaths : [targetPaths]
  if (list.length === 0) return
  if (typeof customTrashFn === 'function') {
    await customTrashFn(Array.isArray(targetPaths) ? list : list[0], { glob: false })
    return
  }
  try {
    const mod = await import('trash')
    const trashFn = mod.default || mod
    await trashFn(list, { glob: false })
    return
  } catch {
    // Standalone bundles (e.g., esbuild single-file server, .mcpb, .vsix)
    // do not always carry trash's platform helper binary on disk.
    await nativeTrash(list)
  }
}
