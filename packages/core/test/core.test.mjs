import assert from 'node:assert/strict'
import { access, mkdtemp, mkdir, rename, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { createDeliverablesService } from '../src/service.js'
import { loadActivity, recordActivity } from '../src/activity-store.js'
import { createPrefsStore } from '../src/prefs-store.js'

test('DeliverablesService lists, reads, renames, organizes, and trashes deliverables', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-core-'))
  t.after(() => rm(base, { recursive: true, force: true }))

  const ws = join(base, 'workspace')
  const dataDir = join(base, 'data')
  await mkdir(ws)
  await writeFile(join(ws, 'report.md'), '# Report\nHello world')
  await writeFile(join(ws, 'chart.html'), '<html><body>Chart</body></html>')

  const trashed = []
  const opened = []
  const service = createDeliverablesService({
    config: { cacheMs: 0 },
    dataDir,
    hostAdapter: {
      getAutoRoots: async () => [{ path: ws, label: 'TestWS' }],
      openPath: async (path, action) => opened.push({ path, action }),
    },
    trashFile: async (paths) => {
      for (const p of Array.isArray(paths) ? paths : [paths]) {
        const dest = join(base, `trashed-${trashed.length}-${Date.now()}`)
        await rename(p, dest)
        trashed.push(dest)
      }
    },
  })

  const listed = await service.list()
  assert.equal(listed.items.length, 2)
  assert.equal(listed.stats.roots, 1)
  assert.equal(listed.roots.length, 1)
  assert.equal(listed.roots[0].label, 'TestWS')

  const report = listed.items.find((i) => i.name === 'report.md')
  assert.ok(report)
  const readRes = await service.readFile(report.path)
  assert.equal(readRes.kind, 'text')
  assert.equal(readRes.text, '# Report\nHello world')

  await service.open(report.path, 'reveal')
  assert.equal(opened.length, 1)
  assert.equal(opened[0].action, 'reveal')

  const renamed = await service.rename(report.path, report.deleteToken, 'final-report.md')
  assert.equal(renamed.renamed, true)
  assert.equal(renamed.item.name, 'final-report.md')
  await assert.rejects(access(report.path))

  const org = await service.getOrganizer()
  assert.equal(org.directories.length, 1)
  const savedOrg = await service.saveOrganizer(
    {
      ...org.preferences,
      categories: {
        ...org.preferences.categories,
        custom: [{ id: 'custom-final', name: 'Final', extensions: ['md'], contains: 'final' }],
      },
    },
    org.revision,
  )
  assert.equal(savedOrg.preferences.categories.custom.length, 1)
  await assert.rejects(
    () => service.saveOrganizer(org.preferences, org.revision),
    (err) => err.code === 'organizer-conflict',
  )

  const afterList = await service.list({ force: true })
  const renamedItem = afterList.items.find((i) => i.name === 'final-report.md')
  assert.ok(renamedItem)
  const delRes = await service.deleteOne(renamedItem.path, renamedItem.deleteToken)
  assert.equal(delRes.deleted, true)
  assert.equal(trashed.length, 1)
})

test('activity-store merges roots and declared deliverables atomically', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-act-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const file = join(base, 'data', 'activity.json')
  const ws = join(base, 'proj')
  await mkdir(ws)
  const doc = join(ws, 'deck.pdf')
  await writeFile(doc, '%PDF-1.4')

  await recordActivity(file, {
    roots: [{ path: ws, label: 'proj', source: 'antigravity' }],
    declared: [{ path: doc, description: 'Quarterly deck', sessionId: 'conv-1', sessionTitle: 'Deck session' }],
  })
  const loaded = await loadActivity(file)
  assert.equal(loaded.roots.length, 1)
  assert.equal(loaded.declared.length, 1)
  assert.equal(loaded.declared[0].origin, 'present')
  assert.equal(loaded.declared[0].description, 'Quarterly deck')
})

test('activity-store collapses Antigravity brain UUIDs and filters scratch/dotfile junk', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-brain-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const file = join(base, 'data', 'activity.json')
  const brainDir = join(base, '.gemini', 'antigravity', 'brain')
  const uuid1 = join(brainDir, '11111111-1111-4111-8111-111111111111')
  const uuid2 = join(brainDir, '22222222-2222-4222-8222-222222222222')
  const artifact = join(uuid1, 'final-plan.md')
  const scratchJunk = join(uuid1, 'scratch', 'tmp.md')
  const dotJunk = join(uuid2, '.DS_Store')

  await recordActivity(file, {
    roots: [
      { path: uuid1, source: 'antigravity-artifacts' },
      { path: uuid2, source: 'antigravity-artifacts' },
    ],
    declared: [
      { path: artifact, description: 'Final plan' },
      { path: scratchJunk, description: 'Ignore me' },
      { path: dotJunk },
    ],
  })

  const loaded = await loadActivity(file)
  assert.equal(loaded.roots.length, 1)
  assert.equal(loaded.roots[0].path, brainDir)
  assert.equal(loaded.roots[0].label, 'Antigravity Artifacts')
  assert.equal(loaded.declared.length, 1)
  assert.equal(loaded.declared[0].path, artifact)
  assert.equal(loaded.declared[0].description, 'Final plan')
})

test('DeliverablesService hot-reloads on activity.json change and supports presentDeliverable', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-hot-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  const extra = join(base, 'extra')
  const dataDir = join(base, 'data')
  await mkdir(ws)
  await mkdir(extra)
  const f1 = join(ws, 'first.md')
  const f2 = join(extra, 'delivered.pdf')
  await writeFile(f1, 'one')
  await writeFile(f2, '%PDF-1.4')

  const service = createDeliverablesService({
    config: { cacheMs: 60000 },
    dataDir,
    hostAdapter: { getAutoRoots: async () => [{ path: ws, label: 'WS' }] },
  })

  const initial = await service.list()
  assert.equal(initial.items.length, 1)

  const presented = await service.presentDeliverable({
    path: f2,
    description: 'Presented PDF',
    sessionTitle: 'Release review',
  })
  assert.equal(presented.presented, true)
  assert.equal(presented.item.origin, 'present')
  assert.equal(presented.item.description, 'Presented PDF')

  // Simulate an external hook-tracker write to activity.json and verify hot invalidation even with cacheMs=60000.
  const f3 = join(ws, 'second.html')
  await writeFile(f3, '<html>hi</html>')
  await new Promise((r) => setTimeout(r, 25))
  await recordActivity(join(dataDir, 'activity.json'), {
    declared: [{ path: f3, description: 'Hook tracked' }],
  })
  const refreshed = await service.list()
  assert.ok(refreshed.items.some((i) => i.path === f2 && i.origin === 'present'))
  assert.ok(refreshed.items.some((i) => i.path === f3 && i.origin === 'present'))
})

test('prefs-store normalizes and persists full UI preferences and migrates legacy preset avatar', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-prefs-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const file = join(base, 'ui-prefs.json')

  const store1 = createPrefsStore(file)
  const saved = await store1.save({
    language: 'zh',
    filter: 'pdf',
    filterMode: 'directories',
    directory: 'C:\\Projects\\Demo',
    showTime: false,
    showClock: false,
    themeMode: 'dark',
    glassStyle: 'frosted',
    avatar: { kind: 'preset', value: '🦊' },
  })
  assert.equal(saved.language, 'zh')
  assert.equal(saved.filter, 'pdf')
  assert.equal(saved.filterMode, 'directories')
  assert.equal(saved.organizerMode, 'directory')
  assert.equal(saved.directory, 'C:\\Projects\\Demo')
  assert.equal(saved.showTime, false)
  assert.equal(saved.showClock, false)
  assert.equal(saved.themeMode, 'dark')
  assert.equal(saved.glassStyle, 'frosted')
  assert.deepEqual(saved.avatar, { kind: 'emoji', value: '🦊' })

  const store2 = createPrefsStore(file)
  const loaded = await store2.get()
  assert.deepEqual(loaded, saved)

  // Explicit filterMode must win over legacy organizerMode persisted from directories mode.
  const backToCategories = await store2.save({ filterMode: 'categories' })
  assert.equal(backToCategories.filterMode, 'categories')
  assert.equal(backToCategories.organizerMode, 'category')
})

test('DeliverablesService list({ force: true }) bypasses filesystem scan cache', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-force-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  await mkdir(ws)
  await writeFile(join(ws, 'one.md'), '1')
  const service = createDeliverablesService({
    config: { cacheMs: 60000 },
    dataDir: join(base, 'data'),
    hostAdapter: { getAutoRoots: async () => [{ path: ws, label: 'WS' }] },
  })
  assert.equal((await service.list()).items.length, 1)
  await writeFile(join(ws, 'two.md'), '2')
  assert.equal((await service.list()).items.length, 1)
  assert.equal((await service.list({ force: true })).items.length, 2)
})
