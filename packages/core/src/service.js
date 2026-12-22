import { lstat, readdir, readFile, realpath, stat } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'
import {
  ANTIGRAVITY_BRAIN_SKIP_DIRS,
  basenameOf,
  isAbsolutePath,
  isAntigravityBrainDir,
  isAntigravityInternalTempPath,
  isJunkFileName,
  isPathInside,
  isSkippedDirName,
  kindOfPath,
  mediaOfPath,
  mergeDeliverables,
  normalizeConfig,
  publicItem,
  toAbsolutePath,
  withoutTrailingSeparators,
} from './logic.js'
import { aliasKeyOf, entryKey, followAlias, loadAliases, prepareRename, saveAliases, validFileName } from './file-operations.js'
import { createOrganizerStore, directoryPath } from './organizer.js'
import { createWeatherService } from './weather.js'
import { detectTrashBackend, moveToTrash, openPath as defaultOpenPath, revealPath as defaultRevealPath } from './desktop.js'
import { loadActivity, migrateActivityPath, recordActivity, removeActivityPath } from './activity-store.js'
import { createPrefsStore } from './prefs-store.js'
import { createMetaStore } from './meta-store.js'
import { findDuplicateGroups } from './duplicates.js'

const MIN_ROOT_BUDGET = 200
const DEFAULT_READ_MAX_BYTES = 4 * 1024 * 1024
const MAX_SKIP_OVERHEAD = 20000

function fileSigOf(st) {
  if (!st) return ''
  return `${st.ino}:${st.size}:${st.mtimeMs}:${st.ctimeMs}`
}

function serviceError(code, status = 400, extra = {}) {
  return Object.assign(new Error(code), { code, status, ...extra })
}

function identityOf(link, target) {
  return [
    link.dev, link.ino, link.size, link.mtimeMs, link.ctimeMs, link.mode,
    target.dev, target.ino, target.size, target.mtimeMs, target.ctimeMs,
  ].join(':')
}

async function fileInfo(path) {
  try {
    const info = await stat(path)
    if (!info.isFile()) return null
    return { size: info.size, mtime: Math.round(info.mtimeMs) }
  } catch {
    return null
  }
}

async function fileRecord(path) {
  const link = await lstat(path)
  if (!link.isFile() && !link.isSymbolicLink()) return undefined
  const canonical = await realpath(path)
  const target = await stat(canonical)
  if (!target.isFile()) return undefined
  return {
    canonical,
    entryIdentity: entryKey(link),
    identity: identityOf(link, target),
    bytes: target.size,
    mtime: Math.round(target.mtimeMs),
  }
}

async function collectLiveFiles(candidates, roots, previousTickets) {
  const result = new Array(candidates.length)
  let cursor = 0
  await Promise.all(
    Array.from({ length: Math.min(8, candidates.length) }, async () => {
      for (;;) {
        const index = cursor++
        if (index >= candidates.length) return
        const item = candidates[index]
        try {
          const record = await fileRecord(item.path)
          if (!record || (item.origin !== 'present' && !roots.some((root) => isPathInside(root, record.canonical)))) {
            continue
          }
          const previous = previousTickets.get(item.path)
          const token = previous?.canonical === record.canonical && previous.identity === record.identity
            ? previous.token
            : randomUUID()
          result[index] = {
            ...item,
            ...record,
            deleteToken: token,
            ticket: {
              ...record,
              token,
              item: publicItem({ ...item, ...record, deleteToken: token }),
            },
          }
        } catch {
          // Missing or unreadable entries are omitted cleanly.
        }
      }
    }),
  )
  return result.filter(Boolean)
}

async function walkRoot(root, maxDepth, extensions, sink) {
  let canonicalRoot
  try {
    canonicalRoot = await realpath(root.path)
  } catch {
    return
  }
  const isBrain = isAntigravityBrainDir(canonicalRoot)
  let frontier = [{ dir: root.path, depth: 0 }]
  while (frontier.length > 0) {
    const next = []
    for (const node of frontier) {
      if (sink.exhausted()) return
      let entries
      try {
        entries = await readdir(node.dir, { withFileTypes: true })
        entries.sort((a, b) => a.name.localeCompare(b.name))
      } catch {
        continue
      }
      for (const entry of entries) {
        if (sink.exhausted()) return
        const entryName = entry.name
        if (sink.ignored(join(node.dir, entryName))) continue
        if (entry.isDirectory()) {
          sink.overheadTick()
          if (isBrain && ANTIGRAVITY_BRAIN_SKIP_DIRS.has(entryName)) continue
          if (!isSkippedDirName(entryName) && node.depth < maxDepth) {
            next.push({ dir: join(node.dir, entryName), depth: node.depth + 1 })
          }
          continue
        }
        if (isJunkFileName(entryName)) {
          sink.overheadTick()
          continue
        }
        if (!entry.isFile() && !entry.isSymbolicLink()) continue
        const kind = kindOfPath(entryName, extensions)
        if (kind === null) {
          sink.overheadTick()
          continue
        }
        sink.tick()
        const path = join(node.dir, entryName)
        let target
        try {
          target = await realpath(path)
        } catch {
          continue
        }
        if (!isPathInside(canonicalRoot, target) || sink.ignored(target)) continue
        const info = await fileInfo(path)
        if (info === null) continue
        sink.push({
          path,
          name: entryName,
          kind,
          bytes: info.size,
          mtime: info.mtime,
          origin: 'file',
          rootLabel: root.label,
        })
      }
    }
    frontier = next
  }
}

/**
 * Create a framework-agnostic Recent Deliverables backend service used by
 * MCP App, VS Code / Qoder IDE, Desktop Companion, and tests.
 *
 * @param {object} [options]
 * @param {object} [options.config]
 * @param {string|null} [options.dataDir]
 * @param {object} [options.hostAdapter]
 * @param {Function} [options.trashFile]
 * @param {Function} [options.fetchWeather]
 * @param {AbortSignal} [options.signal]
 */
export function createDeliverablesService({
  config = {},
  dataDir = join(homedir(), '.recent-deliverables'),
  hostAdapter = {},
  trashFile,
  fetchWeather,
  signal,
} = {}) {
  const baseOptions = normalizeConfig(config)
  const organizerFile = dataDir === null ? null : join(dataDir, 'organizer.json')
  const renameMapFile = dataDir === null ? null : join(dataDir, 'renames.json')
  const activityFile = dataDir === null ? null : join(dataDir, 'activity.json')
  const prefsFile = dataDir === null ? null : join(dataDir, 'ui-prefs.json')
  const metaFile = dataDir === null ? null : join(dataDir, 'meta.json')

  const organizer = createOrganizerStore(organizerFile)
  const prefsStore = createPrefsStore(prefsFile)
  const metaStore = createMetaStore(metaFile)
  const weather = createWeatherService({ fetch: fetchWeather, signal })
  const listeners = new Set()

  const state = {
    baseOptions,
    options: baseOptions,
    organizer,
    organizerState: organizer.snapshot(),
    aliases: new Map(),
    aliasError: null,
    renameQueue: Promise.resolve(),
    list: { at: 0, value: null },
    activitySig: '',
    building: null,
    files: { at: 0, rootsKey: '', items: [], visited: 0, truncated: false },
    servable: new Set(),
    deleteTickets: new Map(),
    deleting: new Set(),
    pendingNames: new Set(),
    revision: 0,
  }

  function emitChange(event = { type: 'list-changed' }) {
    for (const fn of listeners) {
      try { fn(event) } catch {}
    }
  }

  const applyOrganizer = () => {
    state.organizerState = organizer.snapshot()
    const directories = state.organizerState.preferences.directories
    state.options = {
      ...state.baseOptions,
      extraRoots: [...state.baseOptions.extraRoots, ...directories.extra],
      ignoreRoots: [...state.baseOptions.ignoreRoots, ...directories.disabled],
    }
  }
  applyOrganizer()

  const organizerReady = organizer.ready.then(applyOrganizer)
  const aliasesReady = loadAliases(renameMapFile)
    .then((aliases) => { state.aliases = aliases })
    .catch((err) => { state.aliasError = err.message })

  function invalidateFiles(reason = 'change') {
    state.revision += 1
    state.list = { at: 0, value: null }
    state.files.at = 0
    emitChange({ type: 'list-changed', reason, revision: state.revision })
  }

  function forgetRemoved(path, canonical) {
    state.deleteTickets.delete(path)
    state.servable.delete(canonical)
  }

  async function pruneAliasForPath(targetPath) {
    const targetKey = aliasKeyOf(targetPath)
    let changed = false
    const nextAliases = new Map(state.aliases)
    for (const [k, v] of nextAliases) {
      if (aliasKeyOf(k) === targetKey || aliasKeyOf(v) === targetKey || aliasKeyOf(followAlias(state.aliases, k)) === targetKey) {
        nextAliases.delete(k)
        changed = true
      }
    }
    if (!changed) return
    await saveAliases(renameMapFile, nextAliases).catch(() => {})
    state.aliases = nextAliases
  }

  function withItemMeta(item, canonical = '') {
    if (!item) return undefined
    const meta = metaStore.getSync(item.path) || (canonical ? metaStore.getSync(canonical) : null)
    if (!meta || (meta.tags.length === 0 && !meta.note)) return item
    return {
      ...item,
      ...(meta.tags.length > 0 ? { tags: meta.tags } : {}),
      ...(meta.note ? { note: meta.note } : {}),
    }
  }

  async function blockedPaths() {
    const values = state.options.ignoreRoots.map((p) => toAbsolutePath(p, '')).filter(Boolean)
    const resolved = await Promise.all(values.map((p) => realpath(p).catch(() => null)))
    return [...new Set([...values, ...resolved.filter(Boolean)])]
  }

  async function resolveRoots(options) {
    const roots = new Map()
    const ignored = options.ignoreRoots.map((v) => withoutTrailingSeparators(toAbsolutePath(v, '')))
    const add = (value, label) => {
      if (typeof value !== 'string' || value.trim().length === 0) return
      const path = withoutTrailingSeparators(value.trim())
      if (!isAbsolutePath(path)) return
      if (ignored.some((blocked) => blocked.length > 0 && (path === blocked || isPathInside(blocked, path)))) return
      if (roots.has(path)) {
        const current = roots.get(path)
        if (current.autoLabel && typeof label === 'string' && label.trim().length > 0) {
          current.label = label.trim()
          current.autoLabel = false
        }
        return
      }
      const named = typeof label === 'string' && label.trim().length > 0
      roots.set(path, { path, label: named ? label.trim() : basenameOf(path), autoLabel: !named })
    }

    if (typeof hostAdapter.getAutoRoots === 'function') {
      try {
        for (const root of (await hostAdapter.getAutoRoots()) || []) {
          add(typeof root === 'string' ? root : root?.path, typeof root === 'object' ? root?.label : '')
        }
      } catch {
        // Host root discovery failure must not break the service.
      }
    }

    const activity = await loadActivity(activityFile)
    for (const root of activity.roots) add(root.path, root.label)
    for (const extra of options.extraRoots) add(extra, '')
    return [...roots.values()].map(({ path, label }) => ({ path, label }))
  }

  async function configuredRoots(includeDisabled = false) {
    const preferences = state.organizerState.preferences.directories
    const options = includeDisabled ? { ...state.options, ignoreRoots: [] } : state.options
    const names = new Map(preferences.names.map((item) => [item.path, item.label]))
    const ranks = new Map(preferences.order.map((path, index) => [path, index]))
    const manual = new Set(preferences.extra)
    const automatic = new Set(
      (await resolveRoots({ ...state.baseOptions, ignoreRoots: [] })).map((root) => directoryPath(root.path)),
    )
    return (await resolveRoots(options))
      .map((root) => {
        const path = directoryPath(root.path)
        const inherited = preferences.disabled.some((parent) => parent !== path && isPathInside(parent, path))
        const profileBlocked = state.baseOptions.ignoreRoots.some((parent) =>
          isPathInside(toAbsolutePath(parent, ''), path),
        )
        return {
          path,
          label: names.get(path) || root.label,
          autoLabel: root.label,
          source: manual.has(path) && !automatic.has(path) ? 'manual' : 'auto',
          enabled: !profileBlocked && !preferences.disabled.some((parent) => isPathInside(parent, path)),
          inheritedDisabled: inherited,
          profileBlocked,
        }
      })
      .sort((a, b) => (ranks.get(a.path) ?? 100000) - (ranks.get(b.path) ?? 100000))
  }

  async function scanRoots(roots) {
    const options = state.options
    const now = Date.now()
    const rootsKey = JSON.stringify({
      roots,
      ignored: options.ignoreRoots,
      scanDepth: options.scanDepth,
      maxScanFiles: options.maxScanFiles,
      extensions: [...options.extensions].sort(),
    })
    if (state.files.at > 0 && now - state.files.at < options.cacheMs && state.files.rootsKey === rootsKey) {
      return state.files.items
    }
    const items = []
    let visited = 0
    let truncated = false
    const budget = options.maxScanFiles > 0 ? options.maxScanFiles : Infinity
    const ignored = await blockedPaths()

    for (let i = 0; i < roots.length; i += 1) {
      const root = roots[i]
      if (visited >= budget) {
        truncated = true
        break
      }
      const remainingRoots = Math.max(1, roots.length - i)
      const share = Number.isFinite(budget)
        ? Math.max(MIN_ROOT_BUDGET, Math.ceil((budget - visited) / remainingRoots))
        : Infinity
      let used = 0
      let overhead = 0
      await walkRoot(root, options.scanDepth, options.extensions, {
        exhausted: () => used >= share || overhead >= MAX_SKIP_OVERHEAD || Boolean(signal?.aborted),
        ignored: (p) => ignored.some((parent) => isPathInside(parent, p)),
        overheadTick: () => {
          overhead += 1
        },
        tick: () => {
          used += 1
          visited += 1
        },
        push: (item) => items.push(item),
      })
      if (used >= share || overhead >= MAX_SKIP_OVERHEAD) truncated = true
    }

    state.files = { at: Date.now(), rootsKey, items, visited, truncated }
    return items
  }

  function describeCapabilities() {
    const base = {
      open: true,
      reveal: true,
      delete: true,
      rename: true,
      organizer: true,
      trash: true,
      desktop: true,
      meta: true,
      duplicates: true,
      diagnostics: true,
      history: true,
      undoRename: true,
    }
    if (typeof hostAdapter.describeCapabilities === 'function') {
      return { ...base, ...hostAdapter.describeCapabilities() }
    }
    return base
  }

  async function buildList() {
    await Promise.all([aliasesReady, organizerReady, metaStore.ready])
    const started = Date.now()
    const revision = state.revision
    const options = state.options
    const actStat = activityFile ? await stat(activityFile).catch(() => null) : null
    if (actStat) state.activitySig = fileSigOf(actStat)
    const roots = await configuredRoots(false)
    const files = options.includeFiles ? await scanRoots(roots) : []

    let rawDeclared = []
    if (options.includePresent) {
      const activity = await loadActivity(activityFile)
      const hostDeclared = typeof hostAdapter.getDeclaredItems === 'function'
        ? ((await hostAdapter.getDeclaredItems().catch(() => [])) || [])
        : []
      rawDeclared = [...hostDeclared, ...activity.declared]
    }

    const declared = await Promise.all(
      rawDeclared.map(async (item) => {
        if (!item || typeof item.path !== 'string') return null
        const original = item.originalPath || item.path
        let path = followAlias(state.aliases, original)
        if (path !== original && (await fileInfo(path)) === null) path = original
        return {
          ...item,
          path,
          name: basenameOf(path),
          kind: kindOfPath(path, options.extensions) ?? 'other',
          origin: 'present',
        }
      }),
    )

    const renamed = [...new Set([...state.aliases.values()].map((p) => followAlias(state.aliases, p)))].map((p) => ({
      path: p,
      name: basenameOf(p),
      kind: kindOfPath(p, options.extensions) ?? 'other',
      origin: 'file',
      mtime: 0,
    }))

    const candidates = mergeDeliverables(
      declared.filter(Boolean),
      [...renamed, ...files],
      0,
      options.declaredSlots,
    ).items.filter((item) => !state.pendingNames.has(item.path))

    const canonicalRoots = (
      await Promise.all(roots.map((root) => realpath(root.path).catch(() => undefined)))
    ).filter(Boolean)
    const blocked = await blockedPaths()

    const live = (await collectLiveFiles(candidates, canonicalRoots, state.deleteTickets)).filter(
      (item) => !blocked.some((p) => isPathInside(p, item.path) || isPathInside(p, item.canonical)),
    )

    const merged = mergeDeliverables(
      live.filter((item) => item.origin === 'present'),
      live.filter((item) => item.origin !== 'present'),
      options.maxItems,
      options.declaredSlots,
    )
    const items = merged.items.map((item) => withItemMeta(publicItem(item), item.canonical)).filter(Boolean)

    if (revision === state.revision) {
      state.servable = new Set(merged.items.map((item) => item.canonical))
      state.deleteTickets = new Map(merged.items.map((item) => [item.path, item.ticket]))
    }

    return {
      revision,
      value: {
        items,
        roots: roots.map(({ path, label, source }) => ({ path, label, source })),
        stats: {
          ...merged.counts,
          roots: roots.length,
          scanVisited: state.files.visited,
          scanTruncated: state.files.truncated,
          presentPending: false,
          builtAt: Date.now(),
          durationMs: Date.now() - started,
        },
        organizer: state.organizerState,
        capabilities: describeCapabilities(),
      },
    }
  }

  async function isKnownPath(canonicalTarget) {
    await organizerReady
    if ((await blockedPaths()).some((parent) => isPathInside(parent, canonicalTarget))) return false
    if (state.servable.has(canonicalTarget)) return true
    const roots = await configuredRoots(false)
    for (const root of roots) {
      try {
        if (isPathInside(await realpath(root.path), canonicalTarget)) return true
      } catch {
        // Missing root grants no access.
      }
    }
    return false
  }

  async function resolveKnownTarget(requestedPath) {
    const requested = typeof requestedPath === 'string' ? requestedPath.trim() : ''
    if (!isAbsolutePath(requested)) throw serviceError('bad-path', 400)
    let target
    try {
      target = await realpath(requested)
    } catch {
      throw serviceError('not-found', 404)
    }
    if (!(await isKnownPath(target))) throw serviceError('forbidden', 403)
    const info = await fileInfo(target)
    if (info === null) throw serviceError('not-found', 404)
    return { target, info }
  }

  return {
    dataDir,

    subscribe(listener) {
      if (typeof listener !== 'function') return () => {}
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },

    async list({ force = false } = {}) {
      if (force) {
        state.revision += 1
        state.list = { at: 0, value: null }
        state.files.at = 0
      } else if (activityFile) {
        const actStat = await stat(activityFile).catch(() => null)
        const nextSig = fileSigOf(actStat)
        if (nextSig && nextSig !== state.activitySig) {
          state.activitySig = nextSig
          invalidateFiles('activity')
        }
      }
      for (;;) {
        const cached = state.list.value
        if (!force && cached !== null && Date.now() - state.list.at < state.options.cacheMs) return cached
        const targetRev = state.revision
        const building =
          force || !state.building || state.buildingRev !== targetRev
            ? (() => {
                const promise = buildList()
                state.building = promise
                state.buildingRev = targetRev
                return promise
              })()
            : state.building
        try {
          const built = await building
          if (built.revision !== state.revision) {
            force = false
            continue
          }
          state.list = { at: Date.now(), value: built.value }
          return built.value
        } catch (err) {
          if (state.list.value !== null) return state.list.value
          throw err
        } finally {
          if (state.building === building) {
            state.building = null
            state.buildingRev = -1
          }
        }
      }
    },

    async resolveFile(requestedPath) {
      const { target, info } = await resolveKnownTarget(requestedPath)
      const media = mediaOfPath(target)
      return {
        path: target,
        name: basenameOf(target),
        bytes: info.size,
        ...media,
      }
    },

    async readFile(requestedPath, { maxBytes = DEFAULT_READ_MAX_BYTES, includeDataUrl = true } = {}) {
      const resolved = await this.resolveFile(requestedPath)
      if (resolved.bytes > maxBytes) {
        return {
          ...resolved,
          tooLarge: true,
          maxBytes,
        }
      }
      const buffer = await readFile(resolved.path)
      const isText =
        resolved.kind === 'text' ||
        resolved.kind === 'web' ||
        resolved.ext === 'svg' ||
        resolved.ext === 'csv' ||
        resolved.ext === 'tsv' ||
        resolved.ext === 'json'
      const payload = {
        ...resolved,
        tooLarge: false,
      }
      if (isText) payload.text = buffer.toString('utf8')
      if (resolved.kind === 'image' || resolved.kind === 'pdf' || resolved.kind === 'media' || !isText) {
        payload.base64 = buffer.toString('base64')
        if (includeDataUrl) {
          payload.dataUrl = `data:${resolved.mime.split(';')[0]};base64,${payload.base64}`
        }
      }
      return payload
    },

    async open(requestedPath, action = 'open') {
      const { target } = await resolveKnownTarget(requestedPath)
      const mode = action === 'reveal' ? 'reveal' : 'open'
      if (typeof hostAdapter.openPath === 'function') {
        await hostAdapter.openPath(target, mode)
      } else if (mode === 'reveal') {
        await defaultRevealPath(target)
      } else {
        await defaultOpenPath(target)
      }
      return { opened: true, path: target, action: mode }
    },

    async deleteOne(path, token) {
      const target = typeof path === 'string' ? path : ''
      const ticket = state.deleteTickets.get(target)
      if (!ticket || typeof token !== 'string' || token !== ticket.token) {
        throw serviceError('not-listed', 403)
      }
      if (state.deleting.has(target)) throw serviceError('delete-busy', 409)
      state.deleting.add(target)
      try {
        let current
        try {
          current = await fileRecord(target)
        } catch {
          throw serviceError('not-found', 404)
        }
        const blocked = await blockedPaths()
        if (blocked.some((p) => isPathInside(p, target) || (current && isPathInside(p, current.canonical)))) {
          throw serviceError('not-listed', 403)
        }
        if (!current || current.canonical !== ticket.canonical || current.identity !== ticket.identity) {
          throw serviceError('file-changed', 409)
        }
        await moveToTrash(target, trashFile)
        forgetRemoved(target, ticket.canonical)
        await Promise.all([
          pruneAliasForPath(target),
          removeActivityPath(activityFile, target).catch(() => {}),
          metaStore.prunePath(target).catch(() => {}),
          ...(ticket.canonical && ticket.canonical !== target ? [metaStore.prunePath(ticket.canonical).catch(() => {})] : []),
          metaStore.recordHistory({
            action: 'trash',
            path: target,
            name: ticket.item?.name || basenameOf(target),
            bytes: current.bytes,
            at: Date.now(),
          }).catch(() => {}),
        ])
        invalidateFiles('delete')
        return { deleted: true, path: target, recoverable: true }
      } catch (err) {
        if (err.status) throw err
        throw serviceError('trash-failed', 502, { message: err instanceof Error ? err.message : String(err) })
      } finally {
        state.deleting.delete(target)
      }
    },

    async deleteBatch(files) {
      if (!Array.isArray(files) || files.length === 0 || files.length > 200) {
        throw serviceError('bad-batch', 400)
      }
      const results = []
      const ready = []
      const seen = new Set()
      const blocked = await blockedPaths()

      for (const file of files) {
        const path = typeof file?.path === 'string' ? file.path : ''
        if (seen.has(path)) continue
        seen.add(path)
        const ticket = state.deleteTickets.get(path)
        if (!ticket || typeof file?.token !== 'string' || file.token !== ticket.token) {
          results.push({ path, deleted: false, status: 403, error: 'not-listed' })
          continue
        }
        if (state.deleting.has(path)) {
          results.push({ path, deleted: false, status: 409, error: 'delete-busy' })
          continue
        }
        state.deleting.add(path)
        try {
          const current = await fileRecord(path)
          if (blocked.some((p) => isPathInside(p, path) || (current && isPathInside(p, current.canonical)))) {
            state.deleting.delete(path)
            results.push({ path, deleted: false, status: 403, error: 'not-listed' })
            continue
          }
          if (!current || current.canonical !== ticket.canonical || current.identity !== ticket.identity) {
            state.deleting.delete(path)
            results.push({ path, deleted: false, status: 409, error: 'file-changed' })
            continue
          }
          ready.push({ path, ticket })
        } catch {
          state.deleting.delete(path)
          results.push({ path, deleted: false, status: 404, error: 'not-found' })
        }
      }

      let trashError
      try {
        if (ready.length) await moveToTrash(ready.map((f) => f.path), trashFile)
      } catch (err) {
        trashError = err instanceof Error ? err.message : String(err)
      }

      for (const { path, ticket } of ready) {
        try {
          let gone = false
          try {
            await lstat(path)
          } catch (err) {
            if (err.code === 'ENOENT') gone = true
            else throw err
          }
          if (gone) {
            forgetRemoved(path, ticket.canonical)
            await Promise.all([
              pruneAliasForPath(path),
              removeActivityPath(activityFile, path).catch(() => {}),
              metaStore.prunePath(path).catch(() => {}),
              ...(ticket.canonical && ticket.canonical !== path ? [metaStore.prunePath(ticket.canonical).catch(() => {})] : []),
              metaStore.recordHistory({
                action: 'trash',
                path,
                name: ticket.item?.name || basenameOf(path),
                bytes: ticket.bytes,
                at: Date.now(),
              }).catch(() => {}),
            ])
            results.push({ path, deleted: true, status: 200, recoverable: true })
          } else {
            results.push({
              path,
              deleted: false,
              status: 502,
              error: 'trash-failed',
              message: trashError || 'File remains at its original path',
            })
          }
        } catch (err) {
          results.push({ path, deleted: false, status: 502, error: 'trash-failed', message: err.message })
        } finally {
          state.deleting.delete(path)
        }
      }

      if (results.some((item) => item.deleted)) invalidateFiles()
      return { results, deleted: results.filter((item) => item.deleted).length }
    },

    async rename(path, token, nextName) {
      const targetPath = typeof path === 'string' ? path : ''
      const ticket = state.deleteTickets.get(targetPath)
      if (!ticket || typeof token !== 'string' || token !== ticket.token) {
        throw serviceError('not-listed', 403)
      }
      if (!validFileName(nextName)) throw serviceError('bad-name', 400)
      const dest = join(dirname(targetPath), nextName)
      if (dest === targetPath) return { renamed: true, path: targetPath, item: ticket.item }
      if (state.deleting.has(targetPath) || state.deleting.has(dest)) throw serviceError('file-busy', 409)

      state.deleting.add(targetPath)
      state.deleting.add(dest)
      const previous = state.renameQueue
      let release
      state.renameQueue = new Promise((res) => { release = res })
      await previous

      let prepared
      let aliasesSaved = false
      let oldAliases
      try {
        await aliasesReady
        oldAliases = state.aliases
        if (state.aliasError) throw serviceError('rename-storage', 503, { message: state.aliasError })
        const current = await fileRecord(targetPath)
        const blocked = await blockedPaths()
        if (blocked.some((p) => isPathInside(p, targetPath) || (current && isPathInside(p, current.canonical)))) {
          throw serviceError('not-listed', 403)
        }
        if (!current || current.canonical !== ticket.canonical || current.identity !== ticket.identity) {
          throw serviceError('file-changed', 409)
        }
        state.pendingNames.add(dest)
        prepared = await prepareRename(targetPath, dest, ticket.entryIdentity)
        const nextAliases = new Map(state.aliases)
        for (const [source] of nextAliases) {
          if (aliasKeyOf(followAlias(state.aliases, source)) === aliasKeyOf(targetPath)) nextAliases.set(source, dest)
        }
        nextAliases.delete(dest)
        nextAliases.set(targetPath, dest)
        await saveAliases(renameMapFile, nextAliases)
        aliasesSaved = true
        await prepared.commit()
        prepared = null
        state.aliases = nextAliases
        forgetRemoved(targetPath, ticket.canonical)
        const record = await fileRecord(dest)
        const nextToken = randomUUID()
        await Promise.all([
          metaStore.migratePath(targetPath, dest).catch(() => {}),
          ...(ticket.canonical && ticket.canonical !== targetPath ? [metaStore.migratePath(ticket.canonical, record.canonical).catch(() => {})] : []),
          migrateActivityPath(activityFile, targetPath, dest).catch(() => {}),
          metaStore.recordHistory({
            action: 'rename',
            path: dest,
            name: nextName,
            oldPath: targetPath,
            oldName: ticket.item?.name || basenameOf(targetPath),
            bytes: record.bytes,
            at: Date.now(),
          }).catch(() => {}),
        ])
        const item = withItemMeta(publicItem({
          ...ticket.item,
          ...record,
          path: dest,
          name: nextName,
          kind: kindOfPath(dest, state.options.extensions) ?? 'other',
          deleteToken: nextToken,
        }), record.canonical)
        state.deleteTickets.set(dest, { ...record, token: nextToken, item })
        state.servable.add(record.canonical)
        invalidateFiles('rename')
        return { renamed: true, oldPath: targetPath, path: dest, item }
      } catch (err) {
        if (prepared) {
          await prepared.rollback().catch(() => {})
          if (aliasesSaved) await saveAliases(renameMapFile, oldAliases).catch(() => {})
        }
        if (err.status) throw err
        const status = err.code === 'EEXIST' || err.code === 'FILE_CHANGED' ? 409 : err.code === 'ENOENT' ? 404 : 502
        const code = err.code === 'EEXIST' ? 'name-exists' : err.code === 'FILE_CHANGED' ? 'file-changed' : 'rename-failed'
        throw serviceError(code, status, { message: err.message })
      } finally {
        state.pendingNames.delete(dest)
        state.deleting.delete(targetPath)
        state.deleting.delete(dest)
        release()
      }
    },

    async getOrganizer() {
      await organizerReady
      const roots = await configuredRoots(true)
      const directories = await Promise.all(
        roots.map(async (root) => ({
          ...root,
          available: await stat(root.path).then((info) => info.isDirectory()).catch(() => false),
        })),
      )
      return { ...state.organizerState, directories }
    },

    async saveOrganizer(preferences, expectedRevision) {
      await organizerReady
      await organizer.save(preferences, expectedRevision)
      applyOrganizer()
      state.servable.clear()
      state.deleteTickets.clear()
      invalidateFiles()
      return this.getOrganizer()
    },

    async getWeather() {
      return weather.get()
    },

    async getUiPrefs() {
      return prefsStore.get()
    },

    async hasUiPrefsFile() {
      await prefsStore.ready
      return prefsStore.hasFile()
    },

    async saveUiPrefs(patch) {
      return prefsStore.save(patch)
    },

    async presentDeliverable({ path: requestedPath, description = '', sessionId = '', sessionTitle = '' } = {}) {
      const requested = typeof requestedPath === 'string' ? requestedPath.trim() : ''
      if (!isAbsolutePath(requested)) throw serviceError('bad-path', 400)
      if (isJunkFileName(basenameOf(requested)) || isAntigravityInternalTempPath(requested)) {
        throw serviceError('forbidden', 403)
      }
      if (dataDir && isPathInside(dataDir, requested)) throw serviceError('forbidden', 403)
      let record
      try {
        record = await fileRecord(requested)
      } catch {
        throw serviceError('not-found', 404)
      }
      if (!record) throw serviceError('not-found', 404)
      const blocked = await blockedPaths()
      if (blocked.some((p) => isPathInside(p, requested) || isPathInside(p, record.canonical))) {
        throw serviceError('forbidden', 403)
      }
      const cleanDesc = typeof description === 'string' ? description.trim().slice(0, 240) : ''
      const cleanTitle = typeof sessionTitle === 'string' ? sessionTitle.trim().slice(0, 120) : ''
      const cleanSession = typeof sessionId === 'string' ? sessionId.trim().slice(0, 128) : ''
      const presentedAt = Date.now()
      await recordActivity(activityFile, {
        declared: [
          {
            path: requested,
            description: cleanDesc,
            sessionId: cleanSession,
            sessionTitle: cleanTitle,
            presentedAt,
          },
        ],
      })
      const actStat = activityFile ? await stat(activityFile).catch(() => null) : null
      if (actStat) state.activitySig = fileSigOf(actStat)
      invalidateFiles('present')
      const token = randomUUID()
      const item = withItemMeta(publicItem({
        path: requested,
        name: basenameOf(requested),
        kind: kindOfPath(requested, state.options.extensions) ?? 'other',
        origin: 'present',
        description: cleanDesc,
        sessionId: cleanSession,
        sessionTitle: cleanTitle,
        presentedAt,
        ...record,
        deleteToken: token,
      }), record.canonical)
      state.servable.add(record.canonical)
      state.deleteTickets.set(requested, { ...record, token, item })
      return { presented: true, item }
    },

    async setItemMeta(requestedPath, patch = {}) {
      const { target } = await resolveKnownTarget(requestedPath)
      const saved = await metaStore.setItemMeta(target, patch)
      if (requestedPath !== target && metaStore.getSync(requestedPath)) {
        await metaStore.setItemMeta(requestedPath, patch)
      }
      invalidateFiles('meta')
      return { path: target, ...saved }
    },

    async getHistory() {
      return { entries: await metaStore.getHistory() }
    },

    async undoRename(historyId) {
      const entry = await metaStore.findHistory(historyId)
      if (!entry || entry.action !== 'rename' || entry.undone || !entry.oldName) {
        throw serviceError('history-not-found', 404)
      }
      const listed = await this.list()
      const item = listed.items.find((row) => aliasKeyOf(row.path) === aliasKeyOf(entry.path))
      if (!item || !item.deleteToken) {
        throw serviceError('not-found', 404)
      }
      const renamed = await this.rename(item.path, item.deleteToken, entry.oldName)
      await metaStore.markHistoryUndone(historyId)
      return renamed
    },

    async findDuplicates(opts = {}) {
      const [listed, prefs] = await Promise.all([this.list(), prefsStore.get()])
      return findDuplicateGroups(listed.items, { pinnedPaths: prefs?.pinnedPaths || [], ...opts })
    },

    async getDiagnostics() {
      await Promise.all([aliasesReady, organizerReady, metaStore.ready, prefsStore.ready])
      const roots = await configuredRoots(true)
      const rootChecks = await Promise.all(
        roots.map(async (r) => ({
          path: r.path,
          label: r.label,
          source: r.source,
          enabled: r.enabled,
          available: await stat(r.path).then((s) => s.isDirectory()).catch(() => false),
        })),
      )
      const trashBackend = await detectTrashBackend()
      const actStat = activityFile ? await stat(activityFile).catch(() => null) : null
      return {
        nodeVersion: process.version,
        platform: process.platform,
        arch: process.arch,
        dataDir,
        trashBackend,
        stores: {
          aliases: state.aliasError ? { ok: false, error: state.aliasError } : { ok: true, count: state.aliases.size },
          prefs: prefsStore.getLoadError() ? { ok: false, error: prefsStore.getLoadError() } : { ok: true },
          meta: metaStore.getLoadError() ? { ok: false, error: metaStore.getLoadError() } : { ok: true },
          activity: actStat ? { ok: true, updatedAt: Math.round(actStat.mtimeMs), bytes: actStat.size } : { ok: true, exists: false },
        },
        scan: {
          visited: state.files.visited,
          truncated: state.files.truncated,
          cachedItems: state.list.value?.items?.length ?? 0,
          builtAt: state.list.value?.stats?.builtAt ?? null,
          depth: state.options.scanDepth,
          maxScanFiles: state.options.maxScanFiles,
        },
        roots: rootChecks,
      }
    },

    invalidate() {
      invalidateFiles('manual')
    },
  }
}
