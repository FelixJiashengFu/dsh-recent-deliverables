import { copyFile, cp, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const QODER_PLUGIN_SRC = resolve(HERE, '..')
const REPO_ROOT = resolve(QODER_PLUGIN_SRC, '..', '..')
const MCP_DIST = join(REPO_ROOT, 'adapters', 'mcp-app', 'dist')
const ICON_PNG = join(REPO_ROOT, 'adapters', 'claude', 'icon.png')

const QODER_HOME = join(homedir(), '.qoder')
const ROOT_PKG = JSON.parse(await readFile(join(REPO_ROOT, 'package.json'), 'utf8'))
const PLUGIN_VERSION = String(ROOT_PKG.version || '1.10.0')
const INSTALL_PATH = join(QODER_HOME, 'plugins', 'cache', 'local', 'recent-deliverables', PLUGIN_VERSION)
const DATA_PATH = join(QODER_HOME, 'plugins', 'data', 'recent-deliverables-local')
const INSTALLED_JSON = join(QODER_HOME, 'plugins', 'installed_plugins_v2.json')
const SETTINGS_JSON = join(QODER_HOME, 'settings.json')

async function updateJsonFile(filePath, mutator) {
  const backupPath = `${filePath}.bak-rd`
  if (existsSync(filePath) && !existsSync(backupPath)) {
    await copyFile(filePath, backupPath)
  }
  const raw = existsSync(filePath) ? await readFile(filePath, 'utf8') : '{}'
  const data = JSON.parse(raw)
  mutator(data)
  const serialized = JSON.stringify(data, null, 2) + '\n'
  // Validate round-trip before replacing.
  JSON.parse(serialized)
  const tmp = `${filePath}.${randomUUID()}.tmp`
  await mkdir(dirname(filePath), { recursive: true })
  try {
    await writeFile(tmp, serialized, 'utf8')
    await rename(tmp, filePath)
  } finally {
    await unlink(tmp).catch(() => {})
  }
}

await mkdir(INSTALL_PATH, { recursive: true })
await mkdir(DATA_PATH, { recursive: true })
await mkdir(join(INSTALL_PATH, 'assets'), { recursive: true })
await mkdir(join(INSTALL_PATH, 'dist'), { recursive: true })

await cp(join(QODER_PLUGIN_SRC, '.qoder-plugin'), join(INSTALL_PATH, '.qoder-plugin'), { recursive: true, force: true })
await cp(join(QODER_PLUGIN_SRC, '.mcp.json'), join(INSTALL_PATH, '.mcp.json'), { force: true })
await cp(join(QODER_PLUGIN_SRC, 'skills'), join(INSTALL_PATH, 'skills'), { recursive: true, force: true })
await cp(ICON_PNG, join(INSTALL_PATH, 'assets', 'icon.png'), { force: true })
await cp(join(REPO_ROOT, 'LICENSE'), join(INSTALL_PATH, 'LICENSE'), { force: true })

for (const file of ['server.mjs', 'app.html', 'hook-tracker.mjs']) {
  await cp(join(MCP_DIST, file), join(INSTALL_PATH, 'dist', file), { force: true })
}

const nowIso = new Date().toISOString()
await updateJsonFile(INSTALLED_JSON, (data) => {
  if (!data.version) data.version = 2
  if (!data.plugins || typeof data.plugins !== 'object') data.plugins = {}
  data.plugins['recent-deliverables@local'] = [
    {
      scope: 'user',
      installPath: INSTALL_PATH,
      version: PLUGIN_VERSION,
      installedAt: nowIso,
      appRowId: 'local:plugin:recent-deliverables',
      displayName: 'Recent Deliverables · 最近成品',
    },
  ]
})

await updateJsonFile(SETTINGS_JSON, (data) => {
  if (!data.enabledPlugins || typeof data.enabledPlugins !== 'object') data.enabledPlugins = {}
  data.enabledPlugins['recent-deliverables@local'] = true
})

console.log(`Installed Qoder local plugin at ${INSTALL_PATH}`)
