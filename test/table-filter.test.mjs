import assert from 'node:assert/strict'
import test from 'node:test'
import { translate } from '../packages/ui/src/i18n.js'
import { parseDelimitedRows, renderCsvPreview } from '../packages/ui/src/rich-preview.js'

// Exercise the host-injected renderer and its controls without installing React in DSH.
const h = (type, props, ...children) => ({ type, props, children: children.flat() })
const contents = (node) => typeof node === 'string' ? node : node.children.map(contents).join('')
const find = (node, type) => typeof node === 'object' && node
  ? [ ...(node.type === type ? [node] : []), ...node.children.flatMap((child) => find(child, type)) ]
  : []

function makePreview(text, ext = 'csv', lang = 'en') {
  let query = ''
  let sort
  const t = (key, params) => translate(lang, key, params)
  const React = {
    useMemo: (fn) => fn(),
    useState: () => [query, (next) => { query = next }],
    useRef: () => ({ current: null }),
  }
  const onSort = (col) => { sort = { col, dir: sort?.col === col && sort.dir === 'asc' ? 'desc' : 'asc' } }
  return (value) => {
    const view = renderCsvPreview(h, text, ext, sort, onSort, { React, t, fileKey: 'sample.' + ext })
    assert.equal(view.props.key, 'sample.' + ext)
    const render = () => view.type(view.props)
    if (value !== undefined) find(render(), 'input')[0].props.onChange({ target: { value } })
    const tree = render()
    return {
      status: contents(find(tree, 'span').find((node) => node.props.role === 'status')),
      filter: find(tree, 'input')[0].props,
      clear: find(tree, 'button').find((node) => node.props['aria-label'] === t('preview.clearFilter'))?.props,
      rows: find(tree, 'tbody')[0].children.map((tr) => tr.children.map(contents)),
      headers: find(tree, 'th'),
      marks: find(tree, 'mark').map(contents),
    }
  }
}

test('CSV: a BOM, multiline quoted fields and trailing newlines do not distort the row cap', () => {
  const exact = '\uFEFF"name",note\r\nA,"ab\r\ncd"\r\nB,z\r\n\r\n'
  assert.deepEqual(parseDelimitedRows(exact, ',', 2), {
    headers: ['name', 'note'],
    rows: [['A', 'ab\ncd'], ['B', 'z']],
    truncated: false,
  })
  for (const end of ['C,w', 'C,w\n', 'C,w\nD,x\n']) {
    const over = parseDelimitedRows(exact + end, ',', 2)
    assert.equal(over.truncated, true)
    assert.equal(over.rows.length, 2)
  }
})

test('CSV: literal filters, numeric sorting, live counts and clear work together', () => {
  const preview = makePreview('name,size\n"A[1], A[1]",10\nB,1\na[1],2\nA1,9')
  const filtered = preview('  a[1] ')
  assert.equal(filtered.filter['aria-label'], 'Filter rows')
  assert.equal(filtered.status, '2 of 4 rows · 2 cols')
  assert.deepEqual(filtered.marks, ['A[1]', 'a[1]'])
  filtered.headers[1].children[0].props.onClick()
  const sorted = preview()
  assert.equal(sorted.headers[1].props['aria-sort'], 'ascending')
  assert.deepEqual(sorted.rows, [['a[1]', '2'], ['A[1], A[1]', '10']])
  sorted.headers[1].children[0].props.onClick()
  const reversed = preview()
  assert.equal(reversed.headers[1].props['aria-sort'], 'descending')
  assert.deepEqual(reversed.rows, [...sorted.rows].reverse())
  reversed.clear.onClick()
  assert.deepEqual(preview().rows.map((row) => row[1]), ['10', '9', '2', '1'])
  assert.equal(preview().clear, undefined)
})

test('TSV: filter every visible column, excluding the header and unrendered cells', () => {
  const preview = makePreview('产品\t单位\n梨\t个\n水\t"毫升\t公升"\n茶\t杯\t毫升', 'tsv', 'zh')
  assert.deepEqual(preview('毫升').rows, [['水', '毫升\t公升']])
  assert.equal(preview().status, '显示 1 / 3 行 · 2 列')
  assert.deepEqual(preview('单位').rows, [['没有匹配的行']])
  assert.equal(preview('  ').rows.length, 3)
})

test('CSV: preview truncation is visible and the search only covers the rendered region', () => {
  const first500 = 'heading\n' + 'row\n'.repeat(500)
  assert.equal(makePreview(first500)().status, '500 of 500 rows · 1 cols')
  assert.equal(makePreview(first500 + 'hidden')('hidden').status, '0 of 500 rows · 1 cols · First 500 rows only')
  const wide = makePreview('h,'.repeat(100) + 'h\n' + 'v,'.repeat(100) + 'hidden')('hidden')
  assert.equal(wide.headers.length, 100)
  assert.match(wide.status, /First 100 columns only/)
  assert.deepEqual(wide.rows, [['No matching rows']])
})
