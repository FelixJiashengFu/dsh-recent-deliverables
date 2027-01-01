import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')
const rootTests = readdirSync(join(ROOT, 'test'), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.test.mjs'))
  .map((entry) => join('test', entry.name))
  .sort()
if (!rootTests.length) throw new Error('No test/*.test.mjs files found')

const suites = [
  { name: 'DSH tests', args: ['--test', ...rootTests], cwd: ROOT },
  { name: 'Shared @recent-deliverables/core suite', args: ['--test', 'packages/core/test/core.test.mjs'], cwd: ROOT },
  { name: 'MCP App stdio + hook-tracker suite', args: ['--test', 'test/mcp-app.test.mjs'], cwd: join(ROOT, 'adapters', 'mcp-app') },
  { name: 'VS Code / Qoder IDE adapter suite', args: ['--test', 'test/vscode.test.mjs'], cwd: join(ROOT, 'adapters', 'vscode') },
  { name: 'Desktop Companion HTTP API suite', args: ['--test', 'test/desktop.test.mjs'], cwd: join(ROOT, 'adapters', 'desktop') },
]

let hasFailure = false
for (const suite of suites) {
  console.log(`\n==> Running: ${suite.name}`)
  const res = spawnSync(process.execPath, suite.args, { cwd: suite.cwd, stdio: 'inherit' })
  if (res.error) console.error(res.error)
  if (res.status !== 0) hasFailure = true
}

if (hasFailure) process.exit(1)
console.log('\nAll multi-platform verification suites finished cleanly.')
