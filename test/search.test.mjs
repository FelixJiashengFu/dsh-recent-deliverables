import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matchesSearchQuery, parseSearchQuery } from '../packages/ui/src/search.js'

const report = {
  name: 'Lab Report.pdf',
  path: 'D:\\My Files\\项目 一\\Lab Report.pdf',
  rootLabel: 'Research Group',
  description: '光谱 测量 🧪',
  tags: ['Final Draft', 'paper'],
  note: 'Approved by PI',
  origin: 'present',
  previewable: true,
  bytes: 2048,
  ext: 'pdf',
  mtime: new Date(2024, 1, 29, 15).getTime(),
}

function matches(query, item = report, pins) {
  return matchesSearchQuery(item, parseSearchQuery(query), pins)
}

test('quoted phrases match inside one field and only positive terms are highlighted', () => {
  const query = '"lab Report"  “光谱 测量 🧪”  tag:"Final Draft" in:"Research Group" -old -"other paper"'
  assert.equal(matches(query), true)
  assert.deepEqual(parseSearchQuery(query).terms, ['lab Report', '光谱 测量 🧪'])
  assert.equal(matches('lab report', { name: 'report from the lab' }), true)
  assert.equal(matches('"lab report"', { name: 'report from the lab' }), false)
  assert.equal(matches('"lab report"', { name: 'lab', note: 'report' }), false)
  assert.equal(matches('"final draft"', { tags: ['final', 'draft'] }), false)
  assert.equal(matches('tag:"final draft"', { tags: ['final', 'draft'] }), false)
  assert.equal(matches('"ext:pdf" "-draft"', { note: 'ext:pdf -draft' }), true)
  assert.equal(matches('"ext:pdf"'), false)
})

test('folder filters accept quoted Windows paths, trailing backslashes and Unicode', () => {
  assert.equal(matches('in:"D:\\My Files\\" ext:pdf'), true)
  assert.equal(matches('in:"d:/my files/项目 一"'), true)
  assert.equal(matches('in:"My Files" -in:"项目 一"'), false)
  assert.equal(matches('in:"My Files"', { path: '/My Other Files/report.pdf' }), false)
  assert.equal(matches('in:"\\\\host\\My Files\\"', { path: '\\\\host\\My Files\\a.txt' }), true)
})

test('each exclusion applies independently, including phrases, flags, tags and size', () => {
  assert.equal(matches('report -tmp -archive -tag:obsolete -in:trash'), true)
  assert.equal(matches('-tmp -draft'), false)
  assert.equal(matches('-"approved by"'), false)
  assert.equal(matches('-tag:archive -tag:"Final Draft"'), false)
  assert.equal(matches('-is:delivered'), false)
  assert.equal(matches('is:present is:previewable -is:pinned'), true)
  assert.equal(matches('-is:star', report, new Set([report.path])), false)
  assert.equal(matches('>=2kb -<2kb >10kb'), false)
  assert.equal(matches('>=2kb -<2kb ->2kb'), true)
  assert.equal(matches('-<=2kb'), false)
  assert.equal(matches('->=2KB'), false)
})

test('extension alternatives are OR, then negative filters narrow the results', () => {
  const query = 'ext:.PDF ext:md ext:tmp ext:md -ext:txt -ext:.TMP -tag:archive'
  assert.equal(matches(query), true)
  assert.equal(matches(query, { ext: 'MD' }), true)
  assert.equal(matches(query, { ext: 'tmp' }), false)
  assert.equal(matches(query, { ext: 'csv' }), false)
  assert.equal(matches(query, { ext: 'pdf', tags: ['archive'] }), false)
  assert.equal(matches('-ext:txt -ext:pdf'), false)
})

test('date range uses local midnights, with an inclusive start and exclusive end', () => {
  // These dates span a DST change in North America.
  const start = new Date(2026, 2, 8).getTime()
  const end = new Date(2026, 2, 9).getTime()
  const range = 'after:2026-03-08 before:2026-03-09'
  assert.equal(matches(range, { mtime: start - 1 }), false)
  assert.equal(matches(range, { mtime: start }), true)
  assert.equal(matches(range, { mtime: end - 1 }), true)
  assert.equal(matches(range, { mtime: end }), false)
  assert.equal(matches(range, {}), false)
  assert.equal(matches('AFTER:2024-02-29 before:2024-03-01 ext:pdf'), true)
  assert.equal(matches('-after:2024-02-29'), false)
  assert.equal(matches('-before:2024-02-29'), true)
  assert.equal(matches('after:2024-03-01 before:2024-02-28'), false)
})

test('invalid dates fall back to literal terms and an unfinished phrase remains usable', () => {
  for (const term of ['after:2025-02-29', 'before:2024-04-31', 'after:2024-13-01', 'after:2024-1', 'before:']) {
    assert.deepEqual(parseSearchQuery(term).terms, [term])
    assert.equal(matches(term, { description: term }), true)
    assert.equal(matches(term), false)
  }
  assert.equal(matches('"lab report'), true)
  assert.equal(matches('tag:"final dra'), true)
  assert.equal(matches('""   "'), true)
  assert.equal(matches('', {}), true)
  assert.equal(matches('-'), false)
  assert.equal(matches('-', { name: 'a-b.txt' }), true)
  assert.equal(matches("O'Brien", { note: "O'Brien" }), true)
})
