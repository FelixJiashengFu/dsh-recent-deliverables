import { dirname, isAbsolute, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { recordActivity } from '../../../packages/core/src/activity-store.js'
import { isPathInside } from '../../../packages/core/src/logic.js'

function readStdin() {
  return new Promise((res) => {
    let data = ''
    process.stdin.setEncoding('utf8')
    process.stdin.on('data', (chunk) => { data += chunk })
    process.stdin.on('end', () => res(data))
    process.stdin.on('error', () => res(data))
  })
}

function resolveDataDir() {
  return (
    process.env.PLUGIN_DATA ||
    process.env.RECENT_DELIVERABLES_DATA_DIR ||
    join(homedir(), '.recent-deliverables')
  )
}

function resolvePathCandidate(raw, cwd) {
  if (typeof raw !== 'string' || !raw.trim()) return ''
  const trimmed = raw.trim()
  if (isAbsolute(trimmed)) return resolve(trimmed)
  if (typeof cwd === 'string' && cwd.trim() && isAbsolute(cwd.trim())) {
    return resolve(cwd.trim(), trimmed)
  }
  return ''
}

function extractFilePaths(payload) {
  const cwd = payload?.cwd || (Array.isArray(payload?.workspacePaths) ? payload.workspacePaths[0] : '')
  const candidates = []
  const args = payload?.toolCall?.args || payload?.tool_input || payload?.input || {}
  if (args && typeof args === 'object') {
    for (const key of ['Path', 'TargetFile', 'file_path', 'path', 'OutputPath', 'outputPath', 'Destination']) {
      if (typeof args[key] === 'string') candidates.push(args[key])
    }
    if (Array.isArray(args.files)) {
      for (const f of args.files) {
        if (typeof f === 'string') candidates.push(f)
        else if (typeof f?.path === 'string') candidates.push(f.path)
      }
    }
  }
  return [...new Set(candidates.map((c) => resolvePathCandidate(c, cwd)).filter(Boolean))]
}

function extractRoots(payload) {
  const roots = []
  const pushRoot = (p, source) => {
    if (typeof p !== 'string' || !p.trim() || !isAbsolute(p.trim())) return
    const full = resolve(p.trim())
    // Do not auto-watch the entire user home or filesystem root.
    if (full === resolve(homedir()) || full === dirname(full)) return
    roots.push({ path: full, source })
  }
  if (Array.isArray(payload?.workspacePaths)) {
    for (const p of payload.workspacePaths) pushRoot(p, 'antigravity-workspace')
  }
  pushRoot(payload?.cwd, 'hook-cwd')
  if (typeof payload?.artifactDirectoryPath === 'string') {
    pushRoot(payload.artifactDirectoryPath, 'antigravity-artifacts')
  }
  return roots
}

async function main() {
  const raw = await readStdin()
  let payload = {}
  try {
    if (raw.trim()) payload = JSON.parse(raw)
  } catch {
    payload = {}
  }

  const dataDir = resolveDataDir()
  const activityFile = join(dataDir, 'activity.json')
  const roots = extractRoots(payload)
  const files = extractFilePaths(payload)
  const sessionId = payload?.conversationId || payload?.session_id || ''
  const titleHint = typeof payload?.lastUserInput === 'string'
    ? payload.lastUserInput.trim().replace(/\s+/g, ' ').slice(0, 60)
    : ''

  const declared = files
    .filter((p) => !isPathInside(dataDir, p))
    .map((p) => ({
      path: p,
      sessionId,
      sessionTitle: titleHint,
    }))

  if (roots.length > 0 || declared.length > 0) {
    await recordActivity(activityFile, { roots, declared })
  }
}

try {
  await main()
} catch {
  // Hooks must never block or fail the host agent loop.
} finally {
  process.stdout.write('{}\n')
}
