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

test('v1.10.0: meta tags/notes, undoRename, findDuplicates, getDiagnostics, and junk guard', async (t) => {
  const { parseByteRange } = await import('../src/http-media.js')
  const { resolveDefaultDataDir } = await import('../src/activity-store.js')
  const { validFileName } = await import('../src/file-operations.js')
  const { expandHome } = await import('../src/logic.js')

  const base = await mkdtemp(join(tmpdir(), 'rd-v110-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const ws = join(base, 'ws')
  const dataDir = join(base, 'data')
  await mkdir(ws)
  const fA = join(ws, 'alpha.md')
  const fB = join(ws, 'alpha-copy.md')
  const fC = join(ws, 'unique.md')
  await writeFile(fA, '# Same content\n'.repeat(20))
  await writeFile(fB, '# Same content\n'.repeat(20))
  await writeFile(fC, '# Different content')

  const service = createDeliverablesService({
    config: { cacheMs: 0 },
    dataDir,
    hostAdapter: { getAutoRoots: async () => [{ path: ws, label: 'WS' }] },
  })

  // Metadata tags/notes
  const meta = await service.setItemMeta(fA, { tags: ['paper', 'final', 'paper'], note: 'Ready to share' })
  assert.deepEqual(meta.tags, ['paper', 'final'])
  assert.equal(meta.note, 'Ready to share')

  const listed = await service.list({ force: true })
  const alpha = listed.items.find((i) => i.path === fA)
  assert.deepEqual(alpha.tags, ['paper', 'final'])
  assert.equal(alpha.note, 'Ready to share')

  // Duplicate detection
  const dup = await service.findDuplicates()
  assert.equal(dup.groups.length, 1)
  assert.equal(dup.groups[0].files.length, 2)
  assert.ok(dup.wastedBytes > 0)

  // Rename migrates meta + history supports undoRename
  const renamed = await service.rename(fA, alpha.deleteToken, 'alpha-renamed.md')
  assert.deepEqual(renamed.item.tags, ['paper', 'final'])
  const hist = await service.getHistory()
  const entry = hist.entries.find((e) => e.action === 'rename' && e.name === 'alpha-renamed.md')
  assert.ok(entry)
  const undone = await service.undoRename(entry.id)
  assert.equal(undone.item.name, 'alpha.md')

  // Diagnostics
  const diag = await service.getDiagnostics()
  assert.equal(diag.nodeVersion, process.version)
  assert.ok(diag.trashBackend)
  assert.equal(diag.stores.meta.ok, true)
  assert.equal(diag.roots.filter((r) => r.available).length, 1)

  // Junk guard on presentDeliverable
  const junkFile = join(ws, '.DS_Store')
  await writeFile(junkFile, 'junk')
  await assert.rejects(() => service.presentDeliverable({ path: junkFile }), (e) => e.code === 'forbidden')

  // Concurrent recordActivity writes do not lose updates
  const actFile = join(dataDir, 'concurrent-activity.json')
  await Promise.all([
    recordActivity(actFile, { declared: [{ path: fA, description: 'one' }] }),
    recordActivity(actFile, { declared: [{ path: fB, description: 'two' }] }),
    recordActivity(actFile, { declared: [{ path: fC, description: 'three' }] }),
  ])
  const act = await loadActivity(actFile)
  assert.equal(act.declared.length, 3)

  // Byte ranges, filename bidi/DEL guard, shared dataDir, expandHome
  assert.deepEqual(parseByteRange('bytes=0-3', 10), { start: 0, end: 3 })
  assert.deepEqual(parseByteRange('bytes=-4', 10), { start: 6, end: 9 })
  assert.deepEqual(parseByteRange('bytes=7-', 10), { start: 7, end: 9 })
  assert.equal(parseByteRange('bytes=12-20', 10), 'unsatisfiable')
  assert.equal(validFileName('evil\u202epdf.exe'), false)
  assert.equal(validFileName('bad\u007fname.txt'), false)
  assert.ok(resolveDefaultDataDir('claude').endsWith('claude'))
  assert.ok(expandHome('~/demo').endsWith('demo'))
})

test('v1.10.0: prefs-store defaults align with UI and persist sorting/grouping/pinning', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-prefs-v110-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const store = createPrefsStore(join(base, 'ui-prefs.json'))
  const defaults = await store.get()
  assert.equal(defaults.showClock, false)
  assert.equal(defaults.showWeather, false)
  const saved = await store.save({
    sortBy: 'size',
    groupBy: 'kind',
    viewMode: 'grid',
    splitRatio: 0.45,
    pinnedPaths: ['/tmp/a.pdf', '/tmp/a.pdf', '/tmp/b.md'],
  })
  assert.equal(saved.sortBy, 'size')
  assert.equal(saved.groupBy, 'kind')
  assert.equal(saved.viewMode, 'grid')
  assert.equal(saved.splitRatio, 0.45)
  assert.deepEqual(saved.pinnedPaths, ['/tmp/a.pdf', '/tmp/b.md'])
})
