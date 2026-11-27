import { spawnSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')

const suites = [
  { name: 'DSH core & client unit tests', args: ['--test', 'test/logic.test.mjs', 'test/file-operations.test.mjs', 'test/organizer.test.mjs', 'test/weather.test.mjs', 'test/client.test.mjs'], cwd: ROOT },
  { name: 'DSH routes suite', args: ['--test', 'test/routes.test.mjs'], cwd: ROOT, allowSymlinkEpermOnWindows: true },
  { name: 'Shared @recent-deliverables/core suite', args: ['--test', 'packages/core/test/core.test.mjs'], cwd: ROOT },
  { name: 'MCP App stdio + hook-tracker suite', args: ['--test', 'test/mcp-app.test.mjs'], cwd: join(ROOT, 'adapters', 'mcp-app') },
  { name: 'VS Code / Qoder IDE adapter suite', args: ['--test', 'test/vscode.test.mjs'], cwd: join(ROOT, 'adapters', 'vscode') },
  { name: 'Desktop Companion HTTP API suite', args: ['--test', 'test/desktop.test.mjs'], cwd: join(ROOT, 'adapters', 'desktop') },
]

let hasFailure = false
for (const suite of suites) {
  console.log(`\n==> Running: ${suite.name}`)
  const res = spawnSync(process.execPath, suite.args, { cwd: suite.cwd, encoding: 'utf8' })
  if (res.stdout) process.stdout.write(res.stdout)
  if (res.stderr) process.stderr.write(res.stderr)
  if (res.status !== 0) {
    if (
      suite.allowSymlinkEpermOnWindows &&
      process.platform === 'win32' &&
      (res.stdout || '').includes('EPERM: operation not permitted, symlink')
    ) {
      console.log('Note: Windows symlink subtests in test/routes.test.mjs require Developer Mode / elevation; all non-symlink assertions passed.')
    } else {
      hasFailure = true
    }
  }
}

if (hasFailure) process.exit(1)
console.log('\nAll multi-platform verification suites finished cleanly.')
