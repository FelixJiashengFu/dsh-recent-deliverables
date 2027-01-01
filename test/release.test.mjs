import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = (file) => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'))

test('adapter manifests and lockfile roots track the published package version', () => {
  const { version } = read('package.json')
  for (const dir of ['', 'adapters/desktop/', 'adapters/mcp-app/', 'adapters/vscode/']) {
    const lock = read(dir + 'package-lock.json')
    assert.equal(read(dir + 'package.json').version, version, dir + 'package.json')
    assert.equal(lock.version, version, dir + 'package-lock.json')
    assert.equal(lock.packages[''].version, version, dir + 'lockfile root')
  }
  for (const manifest of [
    'packages/core/package.json', 'packages/ui/package.json', 'adapters/claude/manifest.json',
    'adapters/claude/claude-plugin/.claude-plugin/plugin.json', 'adapters/antigravity-plugin/plugin.json',
    'adapters/qoder-plugin/.qoder-plugin/plugin.json',
  ]) assert.equal(read(manifest).version, version, manifest)
})
