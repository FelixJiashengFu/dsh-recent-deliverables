import { execFile, spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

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
      },
    )
    return
  }
  if (process.platform === 'darwin') {
    await execFileAsync('open', [full])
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
    await execFileAsync('open', ['-R', full])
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
    )
    return
  }
  await execFileAsync('gio', ['trash', '--', ...list])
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
