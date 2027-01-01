import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { createPrefsStore, normalizeUiPrefs } from '../packages/core/src/prefs-store.js'
import { normalizeUiState } from '../packages/ui/src/helpers.js'

test('browser and host accept the same bounded, single-line saved searches', () => {
  const values = [' ext:pdf ', null, 'ext:pdf', '', 'a\nb', 'draft\tv2', 0,
    'x'.repeat(256) + ' -draft', 'x'.repeat(256), 'tag:"项目 A" -draft']
  const extra = Array.from({ length: 20 }, (_, i) => 'report ' + i)
  for (const normalize of [normalizeUiPrefs, normalizeUiState]) {
    assert.deepEqual(normalize({}).savedSearches, [])
    assert.deepEqual(normalize({ savedSearches: 'not an array' }).savedSearches, [])
    assert.deepEqual(normalize({ savedSearches: [...values, ...extra] }).savedSearches,
      ['ext:pdf', 'x'.repeat(256), 'tag:"项目 A" -draft', ...extra.slice(0, 9)])
  }
})

test('saved searches survive an upgrade, reopening and unrelated edits without storing typed queries', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'rd-queries-'))
  t.after(() => rm(base, { recursive: true, force: true }))
  const file = join(base, 'ui-prefs.json')
  await writeFile(file, JSON.stringify({ version: 1, prefs: { themeMode: 'dark', pinnedPaths: ['/a.pdf'] } }))
  const store = createPrefsStore(file)
  assert.deepEqual((await store.get()).savedSearches, [])
  const savedSearches = ['"final report" -draft', 'after:2026-12-01 ext:csv']
  await store.save({ savedSearches })
  await store.save({ language: 'zh', query: 'unsaved' })
  const reopened = createPrefsStore(file)
  const state = await reopened.get()
  assert.deepEqual(state.savedSearches, savedSearches)
  assert.equal(state.query, undefined)
  assert.deepEqual(state.pinnedPaths, ['/a.pdf'])
  assert.equal(state.themeMode, 'dark')
  await reopened.save({ savedSearches: [] })
  assert.deepEqual((await createPrefsStore(file).get()).savedSearches, [])
})
