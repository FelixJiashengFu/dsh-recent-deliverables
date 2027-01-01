import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { startDesktopServer } from '../src/server.js'

test('Desktop Companion server authenticates requests and serves deliverables REST API', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-desktop-test-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  const dataDir = join(base, 'data')
  await mkdir(ws)
  await writeFile(join(ws, 'notes.md'), '# Desktop Note')

  const instance = await startDesktopServer({
    dataDir,
    watchDirs: [ws],
    autoRoots: false,
  })
  t.after(() => instance.close())

  // Unauthenticated requests must be rejected, including malformed cookie encodings.
  const unauth = await fetch(`${instance.baseUrl}/api/recent-deliverables.list`)
  assert.equal(unauth.status, 401)
  const badCookie = await fetch(`${instance.baseUrl}/api/recent-deliverables.list`, {
    headers: { cookie: 'other=%E0%A4%A; rd_session=bad%' },
  })
  assert.equal(badCookie.status, 401)

  const headers = { 'x-rd-token': instance.token }

  const htmlRes = await fetch(instance.launchUrl)
  assert.equal(htmlRes.status, 200)
  assert.ok((await htmlRes.text()).includes('<div id="root"></div>'))

  const listRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.list`, { headers })
  assert.equal(listRes.status, 200)
  const listed = await listRes.json()
  assert.equal(listed.items.length, 1)
  const item = listed.items[0]

  const fileRes = await fetch(
    `${instance.baseUrl}/api/recent-deliverables.file?path=${encodeURIComponent(item.path)}`,
    { headers },
  )
  assert.equal(fileRes.status, 200)
  assert.equal(await fileRes.text(), '# Desktop Note')

  const renameRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.rename`, {
    method: 'POST',
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify({ path: item.path, token: item.deleteToken, name: 'renamed-note.md' }),
  })
  assert.equal(renameRes.status, 200)
  const renamed = await renameRes.json()
  assert.equal(renamed.item.name, 'renamed-note.md')

  const prefsRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.prefs`, {
    method: 'POST',
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify({ language: 'zh', showClock: false, savedSearches: ['ext:tsv -草稿'] }),
  })
  assert.equal(prefsRes.status, 200)
  const prefs = await prefsRes.json()
  assert.equal(prefs.language, 'zh')
  assert.equal(prefs.showClock, false)

  const orgRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.organizer`, { headers })
  assert.equal(orgRes.status, 200)
  const org = await orgRes.json()
  assert.equal(org.directories.length, 1)

  // v1.10.0: Range streaming, HEAD, ETag 304, POST-only open, prefs init header, and tools routes.
  const rangeRes = await fetch(
    `${instance.baseUrl}/api/recent-deliverables.file?path=${encodeURIComponent(renamed.item.path)}`,
    { headers: { ...headers, range: 'bytes=0-6' } },
  )
  assert.equal(rangeRes.status, 206)
  assert.equal(await rangeRes.text(), '# Deskt')
  const etag = rangeRes.headers.get('etag')
  assert.ok(etag)

  const notMod = await fetch(
    `${instance.baseUrl}/api/recent-deliverables.file?path=${encodeURIComponent(renamed.item.path)}`,
    { headers: { ...headers, 'if-none-match': etag } },
  )
  assert.equal(notMod.status, 304)

  const headRes = await fetch(
    `${instance.baseUrl}/api/recent-deliverables.file?path=${encodeURIComponent(renamed.item.path)}`,
    { method: 'HEAD', headers },
  )
  assert.equal(headRes.status, 200)
  assert.equal(await headRes.text(), '')

  const badOpen = await fetch(
    `${instance.baseUrl}/api/recent-deliverables.open?path=${encodeURIComponent(renamed.item.path)}`,
    { method: 'GET', headers },
  )
  assert.equal(badOpen.status, 405)

  const prefsGet = await fetch(`${instance.baseUrl}/api/recent-deliverables.prefs`, { headers })
  assert.equal(prefsGet.headers.get('x-rd-prefs-initialized'), '1')
  assert.deepEqual((await prefsGet.json()).savedSearches, ['ext:tsv -草稿'])

  const metaRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.meta`, {
    method: 'POST',
    headers: { ...headers, 'content-type': 'application/json' },
    body: JSON.stringify({ path: renamed.item.path, tags: ['desktop'], note: 'Verified' }),
  })
  assert.equal(metaRes.status, 200)
  assert.deepEqual((await metaRes.json()).tags, ['desktop'])

  const diagRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.diagnostics`, { headers })
  assert.equal(diagRes.status, 200)
  assert.equal((await diagRes.json()).nodeVersion, process.version)

  const dupRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.duplicates`, { headers })
  assert.equal(dupRes.status, 200)
  assert.equal((await dupRes.json()).groups.length, 0)

  const histRes = await fetch(`${instance.baseUrl}/api/recent-deliverables.history`, { headers })
  assert.equal(histRes.status, 200)
  assert.ok((await histRes.json()).entries.length >= 1)
})
