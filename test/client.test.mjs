/**
 * Checks for the DSH browser half.
 *
 * The behaviour lives in shared ES modules (`packages/ui`, `adapters/dsh`), so
 * those are imported and tested directly. The committed `client.js` is a
 * module-loader bundle of them; it is evaluated here against a stubbed module
 * table and Context to prove the wiring (what it requires, what it registers)
 * and server-rendered with the real React to prove it renders.
 *
 * Run with: `node --test test/client.test.mjs` (after `npm run build:dsh`).
 */
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  characterImage,
  clampPanelPosition,
  dragAnchor,
  dragExcluded,
  fitPanelSize,
  inDirectory,
  normalizeAvatar,
  normalizeUiState,
  outsidePanel,
  resizedPanelRect,
  selectionRange,
  weatherSymbol,
  blankOrganizer,
  categoryFilters,
  matchesCategory,
} from '../packages/ui/src/helpers.js'
import { DICTIONARY, translate } from '../packages/ui/src/i18n.js'
import { createHttpTransport } from '../packages/ui/src/transport.js'
import { collectForwardTargets, forwardPrompt, IM_API_URL, IM_REMOVE_URL, PLATFORM_IDS } from '../adapters/dsh/src/forward.js'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const source = readFileSync(join(root, 'client.js'), 'utf8')

// ---------------------------------------------------------------------------
// 1. IM Assistant forwarding helpers
// ---------------------------------------------------------------------------

test('collectForwardTargets keeps chats and tags their assistant state', () => {
  const payload = {
    ok: true,
    channels: [
      { id: 'weixin', accounts: [{ id: 'weixin_abc', name: '微信账号 1', connected: true, status: '已连接' }] },
      { id: 'feishu', accounts: [{ id: 'feishu_def', name: '飞书账号 1', connected: false, status: '连接失败' }] },
    ],
    groups: [
      {
        id: 'weixin',
        label: '微信',
        sessions: [
          { sessionId: 'im:weixin_abc:dm:1:o9cq', channel: 'weixin_abc', kind: 'dm', title: '在么', muted: false, detached: false, updatedAt: '2026-10-23T20:30:00.000Z' },
          { sessionId: 'im:weixin_abc:group:2:room', channel: 'weixin_abc', kind: 'group', title: '家人群', muted: true },
          { sessionId: 'im:weixin_gone:dm:3:old', channel: 'weixin_gone', kind: 'dm', title: '旧聊天', updatedAt: '2026-10-01T10:00:00.000Z' },
        ],
      },
      {
        id: 'feishu',
        label: '飞书',
        sessions: [
          { sessionId: 'im:feishu_def:dm:4:oc_x', channel: 'feishu_def', kind: 'dm', title: ' 飞书私聊 ', detached: false, updatedAt: '2026-10-22T10:00:00.000Z' },
          { sessionId: 'im:feishu_def:dm:5:oc_y', channel: 'feishu_def', kind: 'dm', title: 'detached', detached: true, updatedAt: '2026-10-01T10:00:00.000Z' },
        ],
      },
      { id: 'not-a-platform', sessions: [{ sessionId: 'im:x:dm:1:2', kind: 'dm' }] },
    ],
  }
  const targets = collectForwardTargets(payload)
  assert.deepEqual(targets.map((target) => target.sessionId), ['im:weixin_abc:dm:1:o9cq', 'im:feishu_def:dm:4:oc_x', 'im:weixin_gone:dm:3:old'])
  assert.equal(targets[0].accountState, 'connected')
  assert.equal(targets[0].title, '在么')
  assert.equal(targets[1].accountState, 'offline', 'configured but not connected')
  assert.equal(targets[1].title, '飞书私聊', 'titles are trimmed')
  assert.equal(targets[2].accountState, 'missing', 'a chat whose assistant was removed')
  assert.ok(targets[0].updatedAt > targets[1].updatedAt)

  const withoutChannel = collectForwardTargets({ groups: [{ id: 'slack', sessions: [{ sessionId: 'im:s:dm:1:2', kind: 'dm', title: 'x' }] }] })
  assert.equal(withoutChannel[0].accountState, 'unknown', 'payloads without a channel stay usable')
  assert.deepEqual(collectForwardTargets(undefined), [])
  assert.deepEqual(collectForwardTargets({ ok: false }), [])
  assert.ok(PLATFORM_IDS.includes('weixin'))
})

test('forwardPrompt embeds a JSON argument that parses for a spaced path', () => {
  const path = '/Volumes/大盘盘是我哒/Happy/thermo6/problem 6.pdf'
  for (const language of ['zh', 'en']) {
    const prompt = forwardPrompt(path, language)
    assert.ok(prompt.includes('present'), 'the prompt names the present tool')
    const json = prompt.match(/\{"files":\[\{.*?\}\]\}/s)?.[0]
    assert.ok(json !== undefined && json.length > 0, 'the prompt embeds a JSON argument')
    assert.equal(JSON.parse(json).files[0].path, path)
  }
  assert.deepEqual(JSON.parse(forwardPrompt(path, 'zh').match(/\{"files":\[\{.*?\}\]\}/s)[0]).files, [{ path, description: '转发成品' }])
})

// ---------------------------------------------------------------------------
// 2. Pure helpers shared with every host
// ---------------------------------------------------------------------------

test('dragExcluded lets the pill drag itself but not header controls', () => {
  const header = { id: 'header' }
  const pill = { id: 'pill' }
  const button = { id: 'button' }
  const targetOf = (closestResult) => ({ closest: () => closestResult })
  assert.equal(dragExcluded(targetOf(pill), pill), false)
  assert.equal(dragExcluded(targetOf(button), header), true)
  assert.equal(dragExcluded(targetOf(null), header), false)
  assert.equal(dragExcluded(targetOf(null), null), true)
  assert.equal(dragExcluded({}, header), false)
})

test('dragAnchor translates pointer movement into the top-right anchor', () => {
  assert.deepEqual(dragAnchor({ right: 16, top: 68 }, 0, 0), { right: 16, top: 68 })
  assert.deepEqual(dragAnchor({ right: 16, top: 68 }, 100, 50), { right: -84, top: 118 })
  assert.deepEqual(dragAnchor({ right: 200, top: 500 }, -120, -40), { right: 320, top: 460 })
})

test('clampPanelPosition keeps the top-right anchor on screen', () => {
  const viewport = { width: 1200, height: 900 }
  assert.deepEqual(clampPanelPosition({ right: 16, top: 68 }, 336, 500, viewport), { right: 16, top: 68 })
  assert.deepEqual(clampPanelPosition({ right: -50, top: -20 }, 336, 500, viewport), { right: 8, top: 8 })
  assert.deepEqual(clampPanelPosition({ right: 5000, top: 5000 }, 336, 500, viewport), { right: 856, top: 392 })
  assert.deepEqual(clampPanelPosition({ right: 300, top: 10 }, 2000, 100, viewport), { right: 8, top: 10 })
})

test('old preferences migrate without losing the filter or drag anchor', () => {
  const old = normalizeUiState({ collapsed: true, filter: 'pdf', right: 20, top: 30 })
  assert.equal(old.collapsed, true)
  assert.equal(old.filter, 'pdf')
  assert.equal(old.right, 20)
  assert.equal(old.top, 30)
  assert.equal(old.size, null)
  assert.deepEqual(normalizeUiState({ size: { width: 480, height: 620 } }).size, { width: 480, height: 620 })
  for (const size of [{ width: -1, height: 400 }, { width: 400, height: Infinity }, { width: '400', height: 300 }]) {
    assert.equal(normalizeUiState({ size }).size, null)
  }
  assert.equal(old.language, 'auto')
  assert.equal(old.showTime, true)
  assert.equal(old.showClock, false)
  assert.equal(old.showWeather, false)
  assert.equal(old.themeMode, 'auto')
  assert.equal(old.glassStyle, 'liquid')
  assert.equal(normalizeUiState({ showClock: true, showWeather: true, showTime: false }).showClock, true)
  assert.equal(normalizeUiState({ showTime: false }).showTime, false)
  assert.deepEqual(old.avatar, { kind: 'default', value: '' })
  assert.equal(normalizeUiState({ language: 'zh' }).language, 'zh')
  assert.equal(normalizeUiState({ language: 'invalid', filter: 'invalid' }).language, 'auto')
  assert.equal(normalizeUiState({ themeMode: 'dark' }).themeMode, 'dark')
  assert.equal(normalizeUiState({ themeMode: 'sepia' }).themeMode, 'auto')
  assert.equal(normalizeUiState({ glassStyle: 'frosted' }).glassStyle, 'frosted')
  assert.equal(normalizeUiState({ glassStyle: 'jelly' }).glassStyle, 'liquid')
  assert.equal(normalizeUiState({ filterMode: 'categories', organizerMode: 'directory' }).filterMode, 'categories')
  assert.equal(normalizeUiState({ organizerMode: 'directory' }).filterMode, 'directories')
})

test('character preferences accept local images and emoji but reject external URLs and SVG', () => {
  assert.deepEqual(normalizeAvatar({ kind: 'emoji', value: '🐱' }), { kind: 'emoji', value: '🐱' })
  assert.equal(normalizeAvatar({ kind: 'emoji', value: '  ' }).kind, 'default')
  assert.equal(normalizeAvatar({ kind: 'image', value: 'data:image/png;base64,YQ==' }).kind, 'image')
  for (const value of ['https://example.com/image.png', 'data:image/svg+xml;base64,YQ==', 'javascript:alert(1)']) {
    assert.equal(normalizeAvatar({ kind: 'image', value }).kind, 'default')
  }
  assert.equal(normalizeAvatar({ kind: 'image', value: 'data:image/png;base64,' + 'a'.repeat(2800000) }).kind, 'default')
})

test('outside clicks exclude owned controls, previews, shadow paths and missing refs', () => {
  const inside = {}
  const external = {}
  const panelRoot = { contains: (target) => target === inside }
  assert.equal(outsidePanel({ target: inside }, panelRoot), false)
  assert.equal(outsidePanel({ target: external }, panelRoot), true)
  assert.equal(outsidePanel({ target: external, composedPath: () => [external, panelRoot] }, panelRoot), false)
  assert.equal(outsidePanel({ target: external }, null), false)
  assert.equal(outsidePanel({}, panelRoot), false)
})

test('explicit language selection resolves through the shared dictionary', () => {
  assert.equal(translate('en', 'title'), 'Deliverables')
  assert.equal(translate('zh', 'title'), '最近成品')
  assert.equal(translate('en', 'footer.count', { n: 12 }), '12 files')
  assert.equal(translate('zh', 'forward.title'), '转发到 IM 助理')
  assert.equal(translate('en', 'platform.weixin'), 'WeChat')
  for (const language of ['en', 'zh']) {
    for (const key of ['settings.theme', 'settings.glass', 'settings.glassLiquid', 'settings.glassFrosted', 'forward.removeConfirm', 'kind.dm']) {
      assert.ok(typeof DICTIONARY[language][key] === 'string', `${language} defines ${key}`)
    }
  }
})

test('image selection rejects oversized and unsupported files before reading them', async () => {
  await assert.rejects(characterImage({ type: 'image/png', size: 2 * 1024 * 1024 + 1 }), /imageTooLarge/)
  await assert.rejects(characterImage({ type: 'image/svg+xml', size: 10 }), /imageInvalid/)
  await assert.rejects(characterImage(null), /imageInvalid/)
})

test('sweep selection covers forward and backward ranges while keeping earlier choices', () => {
  const paths = ['a', 'b', 'c', 'd', 'e']
  assert.deepEqual([...selectionRange(paths, 1, 3, new Set(['e']))], ['e', 'b', 'c', 'd'])
  assert.deepEqual([...selectionRange(paths, 3, 1, new Set())], ['b', 'c', 'd'])
  assert.deepEqual([...selectionRange(paths, 0, 99, new Set())], paths)
})

test('weather symbols distinguish day, night, rain, snow, storms and unknown data', () => {
  assert.equal(weatherSymbol(0, true).emoji, '☀️')
  assert.equal(weatherSymbol(0, false).emoji, '🌙')
  assert.equal(weatherSymbol(61, true).key, 'rain')
  assert.equal(weatherSymbol(75, false).key, 'snow')
  assert.equal(weatherSymbol(97, true).key, 'thunder')
  assert.equal(weatherSymbol(null, true).key, 'unknown')
  assert.equal(weatherSymbol(999, true).emoji, '—')
})

test('preferred panel size is bounded by usable viewport and retains room for controls', () => {
  assert.deepEqual(fitPanelSize({ width: 520, height: 640 }, { width: 1200, height: 900 }), { width: 520, height: 640 })
  assert.deepEqual(fitPanelSize({ width: 20, height: 20 }, { width: 1200, height: 900 }), { width: 300, height: 280 })
  assert.deepEqual(fitPanelSize({ width: 5000, height: 5000 }, { width: 1000, height: 700 }), { width: 984, height: 684 })
  assert.deepEqual(fitPanelSize({ width: 520, height: 640 }, { width: 280, height: 240 }), { width: 264, height: 224 })
})

test('all eight resize handles keep the opposite edges anchored and stop at limits', () => {
  const start = { left: 100, top: 80, width: 400, height: 400 }
  const viewport = { width: 1000, height: 800 }
  assert.deepEqual(resizedPanelRect(start, 'e', 120, 0, viewport), { left: 100, top: 80, right: 380, width: 520, height: 400 })
  assert.deepEqual(resizedPanelRect(start, 'w', -60, 0, viewport), { left: 40, top: 80, right: 500, width: 460, height: 400 })
  assert.deepEqual(resizedPanelRect(start, 'n', 0, -50, viewport), { left: 100, top: 30, right: 500, width: 400, height: 450 })
  assert.deepEqual(resizedPanelRect(start, 's', 0, 100, viewport), { left: 100, top: 80, right: 500, width: 400, height: 500 })
  assert.deepEqual(resizedPanelRect(start, 'nw', -100, -100, viewport), { left: 8, top: 8, right: 500, width: 492, height: 472 })
  assert.deepEqual(resizedPanelRect(start, 'ne', 200, -30, viewport), { left: 100, top: 50, right: 300, width: 600, height: 430 })
  assert.deepEqual(resizedPanelRect(start, 'sw', -40, 120, viewport), { left: 60, top: 80, right: 500, width: 440, height: 520 })
  assert.deepEqual(resizedPanelRect(start, 'se', 100, 50, viewport), { left: 100, top: 80, right: 400, width: 500, height: 450 })
  const small = resizedPanelRect(start, 'nw', 5000, 5000, viewport)
  assert.equal(small.width, 300)
  assert.equal(small.height, 280)
  const large = resizedPanelRect(start, 'se', 5000, 5000, viewport)
  assert.equal(large.right, 8)
  assert.equal(large.top + large.height, 792)
})

test('automatic categories keep new types and support explicit custom rules and overrides', () => {
  const prefs = blankOrganizer()
  prefs.categories.custom = [{ id: 'custom-papers', name: 'Final papers', extensions: ['pdf'], contains: 'final' }]
  prefs.categories.names = [{ id: 'pdf', label: 'Papers' }]
  prefs.categories.order = ['custom-papers', 'all', 'pdf']
  prefs.categories.hidden = ['image']
  const items = [
    { name: 'FINAL.PDF', ext: 'pdf', kind: 'pdf' },
    { name: 'draft.pdf', ext: 'pdf', kind: 'pdf' },
    { name: 'final.txt', ext: 'txt', kind: 'text' },
    { name: 'photo.png', ext: 'png', kind: 'image' },
  ]
  const filters = categoryFilters(items, prefs, 'en')
  assert.equal(filters[0].key, 'custom-papers')
  assert.equal(filters[0].count, 1)
  assert.equal(filters.find((item) => item.key === 'pdf').label, 'Papers')
  assert.equal(filters.some((item) => item.key === 'image'), false)
  assert.equal(filters.some((item) => item.key === 'text'), true)
  assert.equal(categoryFilters([...items, { name: 'table.xlsx', kind: 'sheet' }], prefs, 'en').some((item) => item.key === 'sheet'), true)
  const readmeRule = { key: 'custom-readme', custom: { extensions: ['readme'], contains: '' } }
  assert.equal(matchesCategory({ name: 'README', ext: '', kind: 'other' }, readmeRule), false)
  assert.equal(matchesCategory({ name: 'README', kind: 'other' }, readmeRule), false)
  assert.equal(matchesCategory({ name: '.env', kind: 'other' }, { key: 'custom-env', custom: { extensions: ['env'], contains: '' } }), false)
  assert.equal(matchesCategory({ name: 'notes.readme', kind: 'other' }, readmeRule), true)
})

test('directory filters keep sibling prefixes distinct and match Windows drive paths', () => {
  assert.equal(inDirectory({ path: '/projects/one/report.pdf' }, '/projects/one/'), true)
  assert.equal(inDirectory({ path: '/projects/one-other/report.pdf' }, '/projects/one'), false)
  assert.equal(inDirectory({ path: 'C:/Projects/REPORT.pdf' }, 'c:/projects'), true)
  assert.equal(inDirectory({ path: '/outside/report.pdf' }, null), true)
})

// ---------------------------------------------------------------------------
// 3. Transport: server-side preferences and migration of 1.8.x local settings
// ---------------------------------------------------------------------------

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial))
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    dump: () => Object.fromEntries(data),
  }
}

async function withBrowser(storage, fetchStub, run) {
  const previous = { window: globalThis.window, fetch: globalThis.fetch }
  globalThis.window = { localStorage: storage }
  globalThis.fetch = fetchStub
  try {
    return await run()
  } finally {
    globalThis.window = previous.window
    globalThis.fetch = previous.fetch
  }
}

test('1.8.x local settings migrate to a fresh server store and reach the panel', async () => {
  const legacy = { collapsed: true, right: 40, top: 90, size: { width: 520, height: 600 }, language: 'en', showClock: true, avatar: { kind: 'emoji', value: '🐱' } }
  const storage = memoryStorage({ 'dsh.recent-deliverables.v1': JSON.stringify(legacy) })
  const posts = []
  const stub = async (url, init = {}) => {
    if (init.method === 'POST') {
      posts.push(JSON.parse(init.body))
      return Response.json({ ok: true })
    }
    return Response.json({ language: 'auto' }, { headers: { 'x-rd-prefs-initialized': '0' } })
  }
  await withBrowser(storage, stub, async () => {
    const transport = createHttpTransport('', '', { storageKey: 'rd.recent-deliverables.v1', legacyStorageKeys: ['dsh.recent-deliverables.v1'] })
    const loaded = await transport.loadUiPrefs()
    assert.equal(loaded.language, 'en')
    assert.equal(loaded.collapsed, true)
    assert.deepEqual(loaded.size, { width: 520, height: 600 })
    assert.deepEqual(loaded.avatar, { kind: 'emoji', value: '🐱' })
    assert.equal(posts.length, 1, 'the migrated settings are seeded to the host once')
    assert.equal(posts[0].language, 'en')
    assert.ok('rd.recent-deliverables.v1' in storage.dump(), 'the new storage key is written')
  })
})

test('an initialized server store wins and local storage is only a fallback', async () => {
  const storage = memoryStorage({ 'rd.recent-deliverables.v1': JSON.stringify({ language: 'en', themeMode: 'light' }) })
  const stub = async () => Response.json({ language: 'zh', themeMode: 'dark', glassStyle: 'frosted' }, { headers: { 'x-rd-prefs-initialized': '1' } })
  await withBrowser(storage, stub, async () => {
    const transport = createHttpTransport('', '', { storageKey: 'rd.recent-deliverables.v1' })
    const loaded = await transport.loadUiPrefs()
    assert.equal(loaded.language, 'zh')
    assert.equal(loaded.themeMode, 'dark')
    assert.equal(loaded.glassStyle, 'frosted')
  })
  const offline = memoryStorage({ 'rd.recent-deliverables.v1': JSON.stringify({ themeMode: 'light' }) })
  await withBrowser(offline, async () => { throw new Error('offline') }, async () => {
    const transport = createHttpTransport('', '', { storageKey: 'rd.recent-deliverables.v1' })
    assert.equal((await transport.loadUiPrefs()).themeMode, 'light')
  })
})

// ---------------------------------------------------------------------------
// 4. The committed client.js bundle
// ---------------------------------------------------------------------------

const reactStub = {
  createElement: () => null,
  Fragment: Symbol('Fragment'),
  forwardRef: (render) => render,
  isValidElement: () => false,
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useReducer: (_reducer, initial) => [initial, () => {}],
  useRef: (value) => ({ current: value }),
  useEffect: () => {},
  useLayoutEffect: () => {},
  useMemo: (factory) => factory(),
  useCallback: (callback) => callback,
  useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
  useContext: () => undefined,
  createContext: (value) => ({ value }),
  memo: (component) => component,
}

function materialize(react = reactStub, options = {}) {
  let entry = null
  const requested = []
  const injected = []
  let registration = null
  const loader = {
    load(definition) {
      assert.equal(definition.id, 'dsh-recent-deliverables')
      entry = definition.factory((name) => {
        requested.push(name)
        if (name === 'react') return react
        throw new Error(`unexpected require(${name})`)
      })
    },
  }
  const windowStub = { __ModuleLoader__: loader, localStorage: memoryStorage(), matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }) }
  const navigatorStub = { language: 'zh-CN', languages: ['zh-CN'], clipboard: { writeText: async () => {} } }
  new Function('window', 'navigator', source)(windowStub, navigatorStub)
  assert.ok(entry !== null, 'factory ran')

  const effects = []
  const scopeFor = (dependencies) => ({
    effect: (factory) => { effects.push(factory); return () => {} },
    ...(dependencies.includes('locale')
      ? { locale: { getSnapshot: () => ({ active: 'zh' }), subscribe: () => () => {}, register: () => () => {}, bind: () => (key) => key } }
      : {}),
    ...(dependencies.includes('theme') ? { theme: { getSnapshot: () => ({ active: { colorScheme: 'dark' } }), subscribe: () => () => {} } } : {}),
    ...(dependencies.includes('remote.session') && options.remoteSession !== undefined ? { 'remote.session': options.remoteSession } : {}),
  })
  const context = {
    get: () => undefined,
    effect: (factory) => { effects.push(factory); return () => {} },
    inject: (dependencies, callback) => {
      injected.push(dependencies)
      callback(scopeFor(dependencies))
      return { dispose: () => {} }
    },
    slots: {
      inject: (_key, callback) => { callback(); return () => {} },
      register: (slot, component) => { registration = { slot, component }; return () => {} },
    },
  }
  return { entry, context, requested, injected, registration: () => registration }
}

test('built client.js only needs react and keeps host CSS clean', () => {
  const harness = materialize()
  assert.deepEqual([...new Set(harness.requested)], ['react'])
  assert.ok(!/require\(["']react\/jsx-runtime["']\)/.test(source))
  assert.ok(!/require\(["']react-dom/.test(source))
  assert.ok(!source.includes('html,body{'), 'no global html/body rule leaks into the DSH page')
  for (const marker of ['data-glass-host', 'webgl2', 'glassStyle', 'themeMode', 'api/dsh-im-connect/channels', 'api/recent-deliverables.prefs']) {
    assert.ok(source.includes(marker), `bundle contains ${marker}`)
  }
  assert.equal(IM_API_URL, '/api/dsh-im-connect/channels')
  assert.equal(IM_REMOVE_URL, '/api/dsh-im-connect/sessions/remove')
})

test('client factory registers one shell.overlay entry and requests services optionally', () => {
  const harness = materialize()
  assert.deepEqual(harness.entry.inject, ['slots'])
  assert.equal(typeof harness.entry.apply, 'function')
  harness.entry.apply(harness.context)
  const registered = harness.registration()
  assert.ok(registered !== null, 'a slot registration happened')
  assert.equal(registered.slot.name, 'shell.overlay')
  assert.equal(registered.slot.id, 'recent-deliverables')
  assert.equal(typeof registered.component, 'function')
  const dependencies = harness.injected.map((list) => list.join(','))
  for (const wanted of ['remote.session', 'locale', 'theme']) {
    assert.ok(dependencies.some((value) => value.includes(wanted)), `${wanted} is requested optionally`)
  }
})

test('apply tolerates a missing or present remote.session namespace', () => {
  const without = materialize()
  assert.doesNotThrow(() => without.entry.apply(without.context))
  const withRemote = materialize(reactStub, { remoteSession: { prompt: async () => ({ accepted: true }) } })
  assert.doesNotThrow(() => withRemote.entry.apply(withRemote.context))
  assert.equal(withRemote.registration().slot.id, 'recent-deliverables')
})

test('transport forwards force=1 on forced list refreshes', async () => {
  const urls = []
  await withBrowser(memoryStorage(), async (url) => {
    urls.push(String(url))
    return Response.json({ items: [] })
  }, async () => {
    const transport = createHttpTransport('', '')
    await transport.list()
    await transport.list({ force: true })
  })
  assert.deepEqual(urls, ['/api/recent-deliverables.list', '/api/recent-deliverables.list?force=1'])
})

test('the registered panel server-renders as a floating liquid-glass surface', async (t) => {
  const reactRoot = join(root, 'adapters', 'mcp-app', 'node_modules')
  if (!existsSync(join(reactRoot, 'react-dom'))) return t.skip('react-dom is not installed (run npm ci in adapters/mcp-app)')
  const require = createRequire(join(reactRoot, 'noop.js'))
  const React = require('react')
  const { renderToString } = require('react-dom/server')
  const harness = materialize(React)
  harness.entry.apply(harness.context)
  const html = renderToString(React.createElement(harness.registration().component))
  assert.ok(html.includes('class="rd-root"'), 'panel root renders')
  assert.ok(html.includes('data-layout="floating"'))
  assert.ok(html.includes('data-host="dsh"'))
  assert.ok(html.includes('data-glass-host'), 'the panel is a glass host')
  assert.ok(html.includes('rd-panel-shell'))
  assert.ok(html.includes('data-theme="dark"'), 'follow-host theme comes from the DSH theme service')
  assert.ok(html.includes('rd-gsearch'), 'liquid-glass search field renders')
  assert.ok(html.includes('rd-bookmark'), 'saved searches are available in the committed browser client')
  assert.match(html, /<a class="rd-star" href="https:\/\/github\.com\/FelixJiashengFu\/dsh-recent-deliverables" target="_blank" rel="noopener noreferrer"/)
  assert.match(html, /aria-label="[^"]*GitHub[^"]*Star[^"]*"/)
  assert.ok(!html.includes('html,body{'))
})

test('v1.10.0: tokenized search, sorting, grouping, CSV parser, middleEllipsis, and i18n parity', async () => {
  const { parseSearchQuery, matchesSearchQuery, sortDeliverables, groupDeliverables } = await import('../packages/ui/src/search.js')
  const { parseDelimitedRows, middleEllipsis } = await import('../packages/ui/src/rich-preview.js')
  const { DICTIONARY } = await import('../packages/ui/src/i18n.js')

  const parsed = parseSearchQuery('ext:pdf is:pinned tag:paper >1kb report')
  const items = [
    { path: '/ws/a/report.pdf', name: 'Final report.pdf', ext: 'pdf', kind: 'pdf', bytes: 4096, mtime: 200, origin: 'present', tags: ['paper'] },
    { path: '/ws/b/small.pdf', name: 'Small report.pdf', ext: 'pdf', kind: 'pdf', bytes: 100, mtime: 300, origin: 'file', tags: ['draft'] },
    { path: '/ws/c/note.md', name: 'note.md', ext: 'md', kind: 'text', bytes: 8192, mtime: 100, origin: 'file' },
  ]
  const pinnedSet = new Set(['/ws/a/report.pdf'])
  assert.equal(items.filter((i) => matchesSearchQuery(i, parsed, pinnedSet)).length, 1)

  const sortedBySize = sortDeliverables(items, 'size', pinnedSet)
  assert.equal(sortedBySize[0].path, '/ws/a/report.pdf') // pinned always floats first
  assert.equal(sortedBySize[1].path, '/ws/c/note.md')

  const grouped = groupDeliverables(sortedBySize, 'kind', Date.now(), 'en', true, pinnedSet)
  assert.equal(grouped[0].kind, 'header')
  assert.equal(grouped[0].key, 'pinned')

  const csv = parseDelimitedRows('name,note\n"Alice, A.","She said ""hi"""\nBob,ok', ',')
  assert.deepEqual(csv.headers, ['name', 'note'])
  assert.deepEqual(csv.rows[0], ['Alice, A.', 'She said "hi"'])
  assert.equal(csv.rows[1][0], 'Bob')

  const short = middleEllipsis('/Users/very/long/project/directory/structure/final-report-2026.pdf', 36)
  assert.ok(short.includes('…'))
  assert.ok(short.endsWith('.pdf'))
  assert.ok(short.length <= 36)

  // Every en key must have a zh counterpart.
  for (const key of Object.keys(DICTIONARY.en)) {
    assert.equal(typeof DICTIONARY.zh[key], 'string', `missing zh key: ${key}`)
  }

  // normalizeUiState preserves v1.10.0 fields & categoryFilters surfaces pinned only when populated.
  const ui = normalizeUiState({ sortBy: 'size', groupBy: 'kind', viewMode: 'grid', splitRatio: 0.44, pinnedPaths: ['/a.pdf', '/a.pdf'] })
  assert.equal(ui.sortBy, 'size')
  assert.equal(ui.groupBy, 'kind')
  assert.equal(ui.viewMode, 'grid')
  assert.equal(ui.splitRatio, 0.44)
  assert.deepEqual(ui.pinnedPaths, ['/a.pdf'])
  assert.equal(categoryFilters(items, null, 'en', false, new Set()).some((c) => c.key === 'pinned'), false)
  assert.equal(categoryFilters(items, null, 'en', false, pinnedSet).some((c) => c.key === 'pinned'), true)
})
