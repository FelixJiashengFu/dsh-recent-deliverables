import { lstat, readdir, readFile, realpath, stat } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'
import {
  ANTIGRAVITY_BRAIN_SKIP_DIRS,
  basenameOf,
  isAbsolutePath,
  isAntigravityBrainDir,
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
import { entryKey, followAlias, loadAliases, prepareRename, saveAliases, validFileName } from './file-operations.js'
import { createOrganizerStore, directoryPath } from './organizer.js'
import { createWeatherService } from './weather.js'
import { moveToTrash, openPath as defaultOpenPath, revealPath as defaultRevealPath } from './desktop.js'
import { loadActivity, recordActivity } from './activity-store.js'
import { createPrefsStore } from './prefs-store.js'

const MIN_ROOT_BUDGET = 200
const DEFAULT_READ_MAX_BYTES = 4 * 1024 * 1024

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
      } catch {
        continue
      }
      for (const entry of entries) {
        if (sink.exhausted()) return
        sink.tick()
        const entryName = entry.name
        if (sink.ignored(join(node.dir, entryName))) continue
        if (entry.isDirectory()) {
          if (isBrain && ANTIGRAVITY_BRAIN_SKIP_DIRS.has(entryName)) continue
          if (!isSkippedDirName(entryName) && node.depth < maxDepth) {
            next.push({ dir: join(node.dir, entryName), depth: node.depth + 1 })
          }
          continue
        }
        if (isJunkFileName(entryName)) continue
        if (!entry.isFile() && !entry.isSymbolicLink()) continue
        const kind = kindOfPath(entryName, extensions)
        if (kind === null) continue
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

  const organizer = createOrganizerStore(organizerFile)
  const prefsStore = createPrefsStore(prefsFile)
  const weather = createWeatherService({ fetch: fetchWeather, signal })

  const state = {
    baseOptions,
    options: baseOptions,
    organizer,
    organizerState: organizer.snapshot(),
    aliases: new Map(),
    aliasError: null,
    renameQueue: Promise.resolve(),
    list: { at: 0, value: null },
    activityMtimeMs: 0,
    building: null,
    files: { at: 0, rootsKey: '', items: [], visited: 0, truncated: false },
    servable: new Set(),
    deleteTickets: new Map(),
    deleting: new Set(),
    pendingNames: new Set(),
    revision: 0,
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

  function invalidateFiles() {
    state.revision += 1
    state.list = { at: 0, value: null }
    state.files.at = 0
  }

  function forgetRemoved(path, canonical) {
    state.deleteTickets.delete(path)
    state.servable.delete(canonical)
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
    const rootsKey = JSON.stringify({ roots, ignored: options.ignoreRoots })
    if (state.files.at > 0 && now - state.files.at < options.cacheMs && state.files.rootsKey === rootsKey) {
      return state.files.items
    }
    const items = []
    let visited = 0
    let truncated = false
    const budget = options.maxScanFiles > 0 ? options.maxScanFiles : Infinity
    const perRoot = Math.max(MIN_ROOT_BUDGET, Math.ceil(budget / Math.max(roots.length, 1)))
    const ignored = await blockedPaths()

    for (const root of roots) {
      if (visited >= budget) {
        truncated = true
        break
      }
      const share = Math.min(perRoot, budget - visited)
      let used = 0
      await walkRoot(root, options.scanDepth, options.extensions, {
        exhausted: () => used >= share || Boolean(signal?.aborted),
        ignored: (p) => ignored.some((parent) => isPathInside(parent, p)),
        tick: () => {
          used += 1
          visited += 1
        },
        push: (item) => items.push(item),
      })
      if (used >= share) truncated = true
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
    }
    if (typeof hostAdapter.describeCapabilities === 'function') {
      return { ...base, ...hostAdapter.describeCapabilities() }
    }
    return base
  }

  async function buildList() {
    await Promise.all([aliasesReady, organizerReady])
    const started = Date.now()
    const revision = state.revision
    const options = state.options
    const actStat = activityFile ? await stat(activityFile).catch(() => null) : null
    if (actStat) state.activityMtimeMs = actStat.mtimeMs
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
    const items = merged.items.map(publicItem).filter(Boolean)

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

    async list({ force = false } = {}) {
      if (force) {
        state.revision += 1
        state.list = { at: 0, value: null }
        state.files.at = 0
      } else if (activityFile) {
        const actStat = await stat(activityFile).catch(() => null)
        if (actStat && actStat.mtimeMs !== state.activityMtimeMs) {
          state.activityMtimeMs = actStat.mtimeMs
          invalidateFiles()
        }
      }
      for (;;) {
        const cached = state.list.value
        if (cached !== null && Date.now() - state.list.at < state.options.cacheMs) return cached
        const building = state.building ?? (state.building = buildList())
        try {
          const built = await building
          if (built.revision !== state.revision) continue
          state.list = { at: Date.now(), value: built.value }
          return built.value
        } catch (err) {
          if (state.list.value !== null) return state.list.value
          throw err
        } finally {
          if (state.building === building) state.building = null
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

    async readFile(requestedPath, { maxBytes = DEFAULT_READ_MAX_BYTES } = {}) {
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
      if (resolved.kind === 'image' || resolved.kind === 'pdf' || !isText) {
        payload.base64 = buffer.toString('base64')
        payload.dataUrl = `data:${resolved.mime.split(';')[0]};base64,${payload.base64}`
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
        invalidateFiles()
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
      if (state.deleting.has(targetPath)) throw serviceError('file-busy', 409)

      state.deleting.add(targetPath)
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
          if (followAlias(state.aliases, source) === targetPath) nextAliases.set(source, dest)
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
        const item = publicItem({
          ...ticket.item,
          ...record,
          path: dest,
          name: nextName,
          kind: kindOfPath(dest, state.options.extensions) ?? 'other',
          deleteToken: nextToken,
        })
        state.deleteTickets.set(dest, { ...record, token: nextToken, item })
        state.servable.add(record.canonical)
        invalidateFiles()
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

    async saveUiPrefs(patch) {
      return prefsStore.save(patch)
    },

    async presentDeliverable({ path: requestedPath, description = '', sessionId = '', sessionTitle = '' } = {}) {
      const requested = typeof requestedPath === 'string' ? requestedPath.trim() : ''
      if (!isAbsolutePath(requested)) throw serviceError('bad-path', 400)
      let record
      try {
        record = await fileRecord(requested)
      } catch {
        throw serviceError('not-found', 404)
      }
      if (!record) throw serviceError('not-found', 404)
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
      if (actStat) state.activityMtimeMs = actStat.mtimeMs
      invalidateFiles()
      const token = randomUUID()
      const item = publicItem({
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
      })
      state.servable.add(record.canonical)
      state.deleteTickets.set(requested, { ...record, token, item })
      return { presented: true, item }
    },

    invalidate() {
      invalidateFiles()
    },
  }
}
