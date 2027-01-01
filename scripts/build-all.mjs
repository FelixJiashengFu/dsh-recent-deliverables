import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..')

const steps = [
  { name: 'DSH Liquid Glass browser client (client.js)', cmd: 'node', args: ['scripts/build-dsh-client.mjs'], cwd: ROOT },
  { name: 'MCP App bundle (server + single-file UI + hook)', cmd: 'node', args: ['scripts/build.mjs'], cwd: join(ROOT, 'adapters', 'mcp-app') },
  { name: 'Antigravity plugin bundle', cmd: 'node', args: ['scripts/sync.mjs', '--no-install'], cwd: join(ROOT, 'adapters', 'antigravity-plugin') },
  { name: 'Claude .mcpb & Claude Code plugin', cmd: 'node', args: ['scripts/build.mjs'], cwd: join(ROOT, 'adapters', 'claude') },
  { name: 'VS Code / Qoder IDE .vsix', cmd: 'node', args: ['scripts/build.mjs'], cwd: join(ROOT, 'adapters', 'vscode') },
  { name: 'Standalone Desktop Companion', cmd: 'node', args: ['scripts/build.mjs'], cwd: join(ROOT, 'adapters', 'desktop') },
]

for (const step of steps) {
  console.log(`\n==> Building: ${step.name}`)
  execFileSync(step.cmd, step.args, { cwd: step.cwd, stdio: 'inherit' })
}

console.log('\nAll multi-platform builds completed successfully.')
