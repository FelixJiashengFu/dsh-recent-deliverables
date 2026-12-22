import { dirname, isAbsolute, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { recordActivity, resolveDefaultDataDir } from '../../../packages/core/src/activity-store.js'
import {
  basenameOf,
  collapseAntigravityBrainRoot,
  isAntigravityInternalTempPath,
  isJunkFileName,
  isPathInside,
  kindOfPath,
} from '../../../packages/core/src/logic.js'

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
  let host = ''
  let explicit = ''
  for (let i = 2; i < process.argv.length; i += 1) {
    const arg = process.argv[i]
    if (arg.startsWith('--host=')) host = arg.slice('--host='.length)
    else if (arg === '--host' && process.argv[i + 1]) host = process.argv[++i]
    else if (arg.startsWith('--data-dir=')) explicit = arg.slice('--data-dir='.length)
    else if (arg === '--data-dir' && process.argv[i + 1]) explicit = process.argv[++i]
  }
  if (explicit || process.env.PLUGIN_DATA || process.env.RECENT_DELIVERABLES_DATA_DIR || process.env.CLAUDE_PLUGIN_DATA) {
    return resolveDefaultDataDir(host, explicit)
  }
  return resolveDefaultDataDir(host === 'claude' ? 'claude' : '')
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
    for (const key of [
      'Path',
      'TargetFile',
      'file_path',
      'path',
      'OutputPath',
      'outputPath',
      'output_path',
      'Destination',
      'filename',
      'filePath',
    ]) {
      if (typeof args[key] === 'string') candidates.push(args[key])
    }
    if (Array.isArray(args.files)) {
      for (const f of args.files) {
        if (typeof f === 'string') candidates.push(f)
        else if (typeof f?.path === 'string') candidates.push(f.path)
      }
    }
    if (Array.isArray(args.edits)) {
      for (const edit of args.edits) {
        if (typeof edit?.path === 'string') candidates.push(edit.path)
      }
    }
  }
  return [...new Set(candidates.map((c) => resolvePathCandidate(c, cwd)).filter(Boolean))]
}

function extractArtifactMeta(payload) {
  const args = payload?.toolCall?.args || payload?.tool_input || payload?.input || {}
  const artifactMeta = args && typeof args === 'object' ? args.ArtifactMetadata : null
  const isExplicitArtifact = Boolean(artifactMeta && typeof artifactMeta === 'object')
  const description =
    typeof artifactMeta?.Summary === 'string'
      ? artifactMeta.Summary.trim().replace(/\s+/g, ' ').slice(0, 220)
      : ''
  return { isExplicitArtifact, description }
}

function extractRoots(payload) {
  const roots = []
  const pushRoot = (p, source, explicitLabel = '') => {
    if (typeof p !== 'string' || !p.trim() || !isAbsolute(p.trim())) return
    const full = resolve(p.trim())
    // Do not auto-watch the entire user home or filesystem root.
    if (full === resolve(homedir()) || full === dirname(full)) return
    roots.push({ path: full, ...(explicitLabel ? { label: explicitLabel } : {}), source })
  }
  if (Array.isArray(payload?.workspacePaths)) {
    for (const p of payload.workspacePaths) pushRoot(p, 'antigravity-workspace')
  }
  pushRoot(payload?.cwd, 'hook-cwd')
  if (typeof payload?.artifactDirectoryPath === 'string') {
    const collapsed = collapseAntigravityBrainRoot(payload.artifactDirectoryPath)
    if (collapsed) {
      pushRoot(collapsed.path, 'antigravity-artifacts', collapsed.label)
    } else {
      pushRoot(payload.artifactDirectoryPath, 'antigravity-artifacts')
    }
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
  const { isExplicitArtifact, description } = extractArtifactMeta(payload)
  const sessionId = payload?.conversationId || payload?.session_id || ''
  // Avoid leaking raw user prompts into file metadata; prefer explicit title or workspace folder name.
  const titleHint = typeof payload?.sessionTitle === 'string' && payload.sessionTitle.trim()
    ? payload.sessionTitle.trim().slice(0, 80)
    : (roots[0]?.label ? String(roots[0].label).slice(0, 80) : '')

  const declared = files
    .filter((p) => {
      if (isPathInside(dataDir, p) || isAntigravityInternalTempPath(p)) return false
      if (isJunkFileName(basenameOf(p))) return false
      return isExplicitArtifact || kindOfPath(p) !== null
    })
    .map((p) => ({
      path: p,
      description,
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
