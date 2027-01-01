import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const DIST = resolve(HERE, '..', 'dist')

test('MCP App server initializes, exposes Antigravity entrypoints, serves single-file HTML, and executes app-only CRUD tools', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-mcp-test-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  const dataDir = join(base, 'data')
  await mkdir(ws)
  await writeFile(join(ws, 'summary.md'), '# Summary\nDeliverable body')

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [join(DIST, 'server.mjs'), `--data-dir=${dataDir}`, '--host=antigravity', `--watch-dirs=${ws}`, '--no-auto-roots'],
  })
  const client = new Client({ name: 'test-client', version: '1.0.0' })
  t.after(() => client.close().catch(() => {}))

  await client.connect(transport)

  const tools = await client.listTools()
  const openTool = tools.tools.find((tool) => tool.name === 'open_recent_deliverables')
  assert.ok(openTool, 'open_recent_deliverables must be registered')
  assert.equal(openTool._meta?.ui?.resourceUri, 'ui://recent-deliverables/app.html')
  assert.deepEqual(openTool._meta?.['com.google.antigravity/ui']?.entrypoints, [
    { type: 'aux_pane', title: '最近成品' },
    { type: 'global', title: '最近成品' },
  ])

  const appOnly = tools.tools.filter((tool) => tool.name.startsWith('rd_'))
  assert.ok(appOnly.length >= 10)
  for (const tool of appOnly) {
    assert.deepEqual(tool._meta?.ui?.visibility, ['app'])
  }

  const res = await client.readResource({ uri: 'ui://recent-deliverables/app.html' })
  assert.equal(res.contents[0].mimeType, 'text/html;profile=mcp-app')
  const html = res.contents[0].text
  assert.ok(html.length > 5000 && Buffer.byteLength(html, 'utf8') < 10 * 1024 * 1024)
  assert.equal(/<script\s+src=/i.test(html), false, 'must have zero external script tags')

  const openRes = await client.callTool({
    name: 'open_recent_deliverables',
    arguments: { directory: ws, mode: 'directories', focusPath: join(ws, 'summary.md') },
  })
  assert.equal(openRes.isError, undefined)
  assert.equal(openRes.structuredContent.total, 1)
  assert.equal(openRes.structuredContent.initialDirectory, ws)
  assert.equal(openRes.structuredContent.initialMode, 'directories')
  assert.equal(openRes.structuredContent.focusPath, join(ws, 'summary.md'))

  const extraDoc = join(ws, 'brief.pdf')
  await writeFile(extraDoc, '%PDF-1.4')
  const presentRes = await client.callTool({
    name: 'present_deliverable',
    arguments: { path: extraDoc, description: 'Final executive brief', title: 'Exec brief' },
  })
  assert.equal(presentRes.isError, undefined)
  assert.equal(presentRes.structuredContent.presented, true)
  assert.equal(presentRes.structuredContent.item.origin, 'present')
  assert.equal(presentRes.structuredContent.item.description, 'Final executive brief')

  const listRes = await client.callTool({ name: 'rd_list', arguments: { force: true } })
  const listed = listRes.structuredContent
  assert.equal(listed.items.length, 2)
  assert.ok(Array.isArray(listed.roots) && listed.roots.length >= 1)
  const item = listed.items.find((i) => i.name === 'summary.md')
  assert.ok(item)

  const readRes = await client.callTool({ name: 'rd_read_file', arguments: { path: item.path } })
  assert.equal(readRes.structuredContent.text, '# Summary\nDeliverable body')

  const renameRes = await client.callTool({
    name: 'rd_rename_file',
    arguments: { path: item.path, token: item.deleteToken, name: 'final-summary.md' },
  })
  assert.equal(renameRes.structuredContent.renamed, true)
  assert.equal(renameRes.structuredContent.item.name, 'final-summary.md')

  const savePrefs = await client.callTool({
    name: 'rd_save_ui_prefs',
    arguments: { patch: { language: 'zh', showClock: false, savedSearches: ['ext:csv -draft'] } },
  })
  assert.equal(savePrefs.structuredContent.language, 'zh')
  const getPrefs = await client.callTool({ name: 'rd_get_ui_prefs', arguments: {} })
  assert.equal(getPrefs.structuredContent.showClock, false)
  assert.deepEqual(getPrefs.structuredContent.savedSearches, ['ext:csv -draft'])

  const orgRes = await client.callTool({ name: 'rd_get_organizer', arguments: {} })
  const org = orgRes.structuredContent
  const savedOrg = await client.callTool({
    name: 'rd_save_organizer',
    arguments: {
      preferences: {
        ...org.preferences,
        categories: {
          ...org.preferences.categories,
          custom: [{ id: 'custom-md', name: 'Markdown', extensions: ['md'], contains: '' }],
        },
      },
      revision: org.revision,
    },
  })
  assert.equal(savedOrg.structuredContent.preferences.categories.custom.length, 1)
})

test('hook-tracker records Antigravity and Claude Code PostToolUse events safely', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-hook-test-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'proj')
  const dataDir = join(base, 'plugin-data')
  const brainDir = join(base, '.gemini', 'antigravity', 'brain')
  const brainConv = join(brainDir, 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee')
  await mkdir(ws)
  await mkdir(join(brainConv, 'scratch'), { recursive: true })
  const f1 = join(ws, 'a.pdf')
  const f2 = join(ws, 'b.md')
  const f3 = join(ws, 'report.html')
  const artifactDoc = join(brainConv, 'walkthrough.md')
  const scratchTemp = join(brainConv, 'scratch', 'draft.md')
  const dotGitignore = join(ws, '.gitignore')
  await writeFile(f1, 'pdf')
  await writeFile(f2, 'md')
  await writeFile(f3, '<html></html>')
  await writeFile(artifactDoc, '# Walkthrough')
  await writeFile(scratchTemp, '# Scratch')
  await writeFile(dotGitignore, 'node_modules')

  const runHook = (payload) =>
    new Promise((resolvePromise, rejectPromise) => {
      const child = spawn(process.execPath, [join(DIST, 'hook-tracker.mjs')], {
        env: { ...process.env, PLUGIN_DATA: dataDir },
      })
      let out = ''
      child.stdout.on('data', (d) => { out += d })
      child.on('error', rejectPromise)
      child.on('close', (code) => resolvePromise({ code, out: out.trim() }))
      child.stdin.end(JSON.stringify(payload))
    })

  const r1 = await runHook({
    hookEventName: 'PostToolUse',
    conversationId: 'conv-1',
    workspacePaths: [ws],
    artifactDirectoryPath: brainConv,
    cwd: ws,
    lastUserInput: 'Generate a PDF report',
    toolCall: { name: 'write_file', args: { TargetFile: f1, ArtifactMetadata: { Summary: 'Executive report PDF' } } },
  })
  assert.equal(r1.code, 0)
  assert.equal(r1.out, '{}')

  const r2 = await runHook({
    session_id: 'claude-sess-1',
    cwd: ws,
    tool_name: 'Write',
    tool_input: { file_path: 'b.md' },
  })
  assert.equal(r2.code, 0)
  assert.equal(r2.out, '{}')

  const r3 = await runHook({
    hookEventName: 'PostToolUse',
    conversationId: 'conv-1',
    workspacePaths: [ws],
    artifactDirectoryPath: brainConv,
    cwd: ws,
    toolCall: {
      name: 'apply_edits',
      args: {
        edits: [{ path: f3 }, { path: dotGitignore }, { path: scratchTemp }],
      },
    },
  })
  assert.equal(r3.code, 0)
  assert.equal(r3.out, '{}')

  const activity = JSON.parse(await readFile(join(dataDir, 'activity.json'), 'utf8'))
  assert.equal(activity.roots.length, 2)
  const brainRoot = activity.roots.find((r) => r.path === brainDir)
  assert.ok(brainRoot, 'Antigravity brain UUID should collapse into parent brain directory')
  assert.equal(brainRoot.label, 'Antigravity Artifacts')
  assert.equal(activity.declared.length, 3)
  const pdfDeclared = activity.declared.find((d) => d.path === f1)
  assert.equal(pdfDeclared.description, 'Executive report PDF')
  assert.equal(activity.declared.some((d) => d.path === dotGitignore), false)
  assert.equal(activity.declared.some((d) => d.path === scratchTemp), false)
})
