import { copyFile, mkdir, readdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(HERE, '..')
const SERVER_MJS = join(REPO_ROOT, 'adapters', 'mcp-app', 'dist', 'server.mjs')

async function findClaudeDesktopConfig() {
  const home = homedir()
  if (process.platform === 'darwin') {
    const p = join(home, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json')
    if (existsSync(p)) return p
    return p
  }
  if (process.platform === 'linux') {
    const p = join(process.env.XDG_CONFIG_HOME || join(home, '.config'), 'Claude', 'claude_desktop_config.json')
    return p
  }
  const localAppData = process.env.LOCALAPPDATA || join(home, 'AppData', 'Local')
  const claudeDataDir = join(localAppData, 'Claude-Data')
  if (existsSync(claudeDataDir)) {
    const entries = await readdir(claudeDataDir, { withFileTypes: true }).catch(() => [])
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      const candidate = join(claudeDataDir, entry.name, 'claude_desktop_config.json')
      if (existsSync(candidate)) return candidate
    }
  }
  const appData = process.env.APPDATA || join(home, 'AppData', 'Roaming')
  return join(appData, 'Claude', 'claude_desktop_config.json')
}

const CONFIG_PATH = await findClaudeDesktopConfig()
if (!existsSync(CONFIG_PATH)) {
  throw new Error(`Claude Desktop config not found at ${CONFIG_PATH}`)
}

const backupPath = `${CONFIG_PATH}.bak-rd`
if (!existsSync(backupPath)) {
  await copyFile(CONFIG_PATH, backupPath)
}

const data = JSON.parse(await readFile(CONFIG_PATH, 'utf8'))
if (!data.mcpServers || typeof data.mcpServers !== 'object') {
  data.mcpServers = {}
}

const watchDirs = [join(homedir(), 'Claude'), join(homedir(), 'Desktop')].filter((d) => existsSync(d)).join(',')
const dataDir = join(homedir(), '.recent-deliverables', 'claude-desktop')
await mkdir(dataDir, { recursive: true })

data.mcpServers['recent-deliverables'] = {
  command: 'node',
  args: [
    SERVER_MJS,
    '--host=claude',
    `--data-dir=${dataDir}`,
    ...(watchDirs ? [`--watch-dirs=${watchDirs}`] : []),
  ],
}

const serialized = JSON.stringify(data, null, 2)
JSON.parse(serialized)
const tmp = `${CONFIG_PATH}.${randomUUID()}.tmp`
await mkdir(dirname(CONFIG_PATH), { recursive: true })
try {
  await writeFile(tmp, serialized, 'utf8')
  await rename(tmp, CONFIG_PATH)
} finally {
  await unlink(tmp).catch(() => {})
}

console.log(`Updated Claude Desktop config: ${CONFIG_PATH}`)
