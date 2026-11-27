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
    declared: [{ path: doc, sessionId: 'conv-1', sessionTitle: 'Deck session' }],
  })
  const loaded = await loadActivity(file)
  assert.equal(loaded.roots.length, 1)
  assert.equal(loaded.declared.length, 1)
  assert.equal(loaded.declared[0].origin, 'present')
})

test('prefs-store normalizes and persists UI preferences', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-prefs-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const file = join(base, 'ui-prefs.json')

  const store1 = createPrefsStore(file)
  const saved = await store1.save({ language: 'zh', filter: 'pdf', showClock: false })
  assert.equal(saved.language, 'zh')
  assert.equal(saved.filter, 'pdf')
  assert.equal(saved.showClock, false)

  const store2 = createPrefsStore(file)
  const loaded = await store2.get()
  assert.deepEqual(loaded, saved)
})
