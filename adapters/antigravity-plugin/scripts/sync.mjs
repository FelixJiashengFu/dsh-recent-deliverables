import { cp, mkdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const PLUGIN_DIR = resolve(HERE, '..')
const MCP_DIST = resolve(PLUGIN_DIR, '..', 'mcp-app', 'dist')
const ROOT_ICON = resolve(PLUGIN_DIR, '..', '..', 'icon.svg')
const TARGET_LIVE = join(homedir(), '.gemini', 'config', 'plugins', 'recent-deliverables')
const NO_INSTALL = process.argv.includes('--no-install')

await mkdir(join(PLUGIN_DIR, 'dist'), { recursive: true })
await mkdir(join(PLUGIN_DIR, 'assets'), { recursive: true })

for (const file of ['server.mjs', 'app.html', 'hook-tracker.mjs']) {
  await cp(join(MCP_DIST, file), join(PLUGIN_DIR, 'dist', file), { force: true })
}
await cp(ROOT_ICON, join(PLUGIN_DIR, 'assets', 'logo.svg'), { force: true })

if (NO_INSTALL) {
  console.log(`Synced Antigravity plugin dist to ${PLUGIN_DIR} (--no-install)`)
  process.exit(0)
}

// Sync live plugin into ~/.gemini/config/plugins/recent-deliverables in place
// (Antigravity may hold an active handle on the directory or running server.mjs).
await mkdir(TARGET_LIVE, { recursive: true })
for (const item of ['plugin.json', 'mcp_config.json', 'hooks.json', 'assets', 'skills']) {
  await cp(join(PLUGIN_DIR, item), join(TARGET_LIVE, item), { recursive: true, force: true })
}
await mkdir(join(TARGET_LIVE, 'dist'), { recursive: true })
for (const file of ['app.html', 'hook-tracker.mjs', 'server.mjs']) {
  try {
    await cp(join(PLUGIN_DIR, 'dist', file), join(TARGET_LIVE, 'dist', file), { force: true })
  } catch (err) {
    if (err.code === 'EBUSY' || err.code === 'EPERM') {
      console.warn(`Skipped locked live file ${file} (running in Antigravity); restart MCP server to update.`)
    } else {
      throw err
    }
  }
}

console.log(`Synced Antigravity plugin to ${PLUGIN_DIR} and ${TARGET_LIVE}`)
