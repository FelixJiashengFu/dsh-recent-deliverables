import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { RESOURCE_MIME_TYPE, registerAppResource, registerAppTool } from '@modelcontextprotocol/ext-apps/server'
import { createDeliverablesService } from '../../../packages/core/src/service.js'
import { resolveDefaultDataDir } from '../../../packages/core/src/activity-store.js'
import { basenameOf, expandHome, isPathInside } from '../../../packages/core/src/logic.js'

const APP_URI = 'ui://recent-deliverables/app.html'
const APP_VERSION = '1.10.0'
const HERE = dirname(fileURLToPath(import.meta.url))

function parseArgs(argv) {
  let explicitDataDir = process.env.PLUGIN_DATA || process.env.RECENT_DELIVERABLES_DATA_DIR || ''
  const result = {
    dataDir: '',
    host: 'generic',
    watchDirs: [],
    autoRoots: true,
  }
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]
    if (arg.startsWith('--data-dir=')) explicitDataDir = arg.slice('--data-dir='.length)
    else if (arg === '--data-dir' && argv[i + 1]) explicitDataDir = argv[++i]
    else if (arg.startsWith('--host=')) result.host = arg.slice('--host='.length)
    else if (arg === '--host' && argv[i + 1]) result.host = argv[++i]
    else if (arg.startsWith('--watch-dirs=')) result.watchDirs.push(arg.slice('--watch-dirs='.length))
    else if (arg === '--watch-dirs' && argv[i + 1]) result.watchDirs.push(argv[++i])
    else if (arg === '--no-auto-roots') result.autoRoots = false
  }
  if (explicitDataDir) {
    result.dataDir = resolveDefaultDataDir(result.host, explicitDataDir)
  } else if (result.host === 'qoder') {
    result.dataDir = join(homedir(), '.qoder', 'plugins', 'data', 'recent-deliverables-local')
  } else if (result.host === 'claude') {
    result.dataDir = resolveDefaultDataDir('claude')
  } else {
    result.dataDir = resolveDefaultDataDir('')
  }
  if (process.env.RECENT_DELIVERABLES_DIRS) {
    result.watchDirs.push(process.env.RECENT_DELIVERABLES_DIRS)
  }
  return result
}

function splitDirList(values) {
  const dirs = []
  for (const raw of values) {
    if (typeof raw !== 'string') continue
    // Ignore unresolved template variables such as ${user_config.watch_dirs}.
    if (/^\$\{.+\}$/.test(raw.trim())) continue
    for (const part of raw.split(/[,;\n]+/)) {
      const trimmed = expandHome(part.trim())
      if (!trimmed || !isAbsolute(trimmed)) continue
      dirs.push(resolve(trimmed))
    }
  }
  return [...new Set(dirs)]
}

function discoverDefaultRoots(host, cliDirs, autoRoots = true) {
  const roots = []
  const seen = new Set()
  const home = resolve(homedir())
  const pluginsDir = resolve(join(home, '.gemini', 'config', 'plugins'))
  const add = (dir, label) => {
    if (!dir) return
    const full = resolve(dir)
    const key = process.platform === 'win32' ? full.toLowerCase() : full
    if (seen.has(key)) return
    // Avoid scanning the entire user profile root or drive root by default.
    if (full === home || full === dirname(full)) return
    if (!existsSync(full)) return
    seen.add(key)
    roots.push({ path: full, label: label || basenameOf(full) })
  }

  for (const dir of cliDirs) add(dir, '')
  if (!autoRoots) return roots

  const cwd = process.cwd()
  const cwdLower = process.platform === 'win32' ? cwd.toLowerCase() : cwd
  const pluginsLower = process.platform === 'win32' ? pluginsDir.toLowerCase() : pluginsDir
  if (cwd && cwd !== home && cwd !== dirname(cwd) && !cwdLower.startsWith(pluginsLower)) {
    add(cwd, basenameOf(cwd))
  }

  if (host === 'antigravity') {
    add(join(home, '.gemini', 'antigravity', 'scratch'), 'Antigravity Scratch')
    add(join(home, '.gemini', 'antigravity', 'brain'), 'Antigravity Artifacts')
  } else if (host === 'generic') {
    add(join(home, '.gemini', 'antigravity', 'scratch'), 'Antigravity Scratch')
  }
  if (host === 'claude') {
    if (roots.length === 0) {
      for (const [dir, label] of [
        [join(home, 'Claude'), 'Claude'],
        [join(home, 'Documents'), 'Documents'],
        [join(home, 'Downloads'), 'Downloads'],
        [join(home, 'Desktop'), 'Desktop'],
      ]) {
        if (existsSync(dir)) add(dir, label)
      }
    }
  }
  return roots
}

function resolveAppHtmlPath() {
  if (process.env.RECENT_DELIVERABLES_APP_HTML && existsSync(process.env.RECENT_DELIVERABLES_APP_HTML)) {
    return process.env.RECENT_DELIVERABLES_APP_HTML
  }
  const sibling = join(HERE, 'app.html')
  if (existsSync(sibling)) return sibling
  return resolve(HERE, '..', 'dist', 'app.html')
}

function okResult(data, textOverride) {
  return {
    content: [{ type: 'text', text: textOverride ?? JSON.stringify(data) }],
    structuredContent: data,
  }
}

function errResult(err) {
  const payload = {
    error: err?.code || 'internal',
    status: err?.status || 500,
    path: err?.path,
    message: err instanceof Error ? err.message : String(err),
  }
  return {
    isError: true,
    content: [{ type: 'text', text: JSON.stringify(payload) }],
  }
}

function summarizeListMarkdown(listed, { category, query, directory, limit = 20 } = {}) {
  let items = listed.items || []
  if (directory) {
    items = items.filter((i) => isPathInside(directory, i.path))
  }
  if (category && category !== 'all') {
    if (category === 'present') items = items.filter((i) => i.origin === 'present')
    else items = items.filter((i) => i.kind === category)
  }
  if (query) {
    const q = query.toLowerCase()
    items = items.filter((i) => `${i.name} ${i.description || ''} ${i.rootLabel || ''}`.toLowerCase().includes(q))
  }
  const shown = items.slice(0, limit)
  if (shown.length === 0) {
    return `No matching deliverables found across ${listed.stats?.roots ?? 0} tracked folders.`
  }
  const lines = shown.map((item, idx) => {
    const size = item.bytes > 0 ? ` (${Math.max(1, Math.round(item.bytes / 1024))} KB)` : ''
    const tag = item.origin === 'present' ? ' [Delivered]' : ''
    return `${idx + 1}. **${item.name}**${tag}${size} — \`${item.path}\``
  })
  return `Found **${items.length}** deliverables across ${listed.stats?.roots ?? 0} folders (showing ${shown.length}):\n\n${lines.join('\n')}`
}

const args = parseArgs(process.argv.slice(2))
const cliDirs = splitDirList(args.watchDirs)

const service = createDeliverablesService({
  dataDir: args.dataDir,
  hostAdapter: {
    getAutoRoots: async () => discoverDefaultRoots(args.host, cliDirs, args.autoRoots),
    describeCapabilities: () => ({
      open: true,
      reveal: true,
      delete: true,
      rename: true,
      organizer: true,
      hostOpen: args.host === 'antigravity',
    }),
  },
})

const server = new McpServer({
  name: 'recent-deliverables',
  version: APP_VERSION,
})

registerAppResource(
  server,
  'Recent Deliverables UI',
  APP_URI,
  {
    description: 'Interactive Recent Deliverables file panel, preview modal, and organizer editor.',
    _meta: {
      ui: {
        prefersBorder: false,
      },
    },
  },
  async () => {
    const htmlPath = resolveAppHtmlPath()
    const html = await readFile(htmlPath, 'utf8')
    return {
      contents: [
        {
          uri: APP_URI,
          mimeType: RESOURCE_MIME_TYPE,
          text: html,
          _meta: {
            ui: {
              prefersBorder: false,
            },
          },
        },
      ],
    }
  },
)

registerAppTool(
  server,
  'open_recent_deliverables',
  {
    title: 'Recent Deliverables · 最近成品',
    description: 'Open the interactive Liquid Glass Recent Deliverables panel to browse, filter, preview, rename, organize, and safely trash generated files.',
    inputSchema: {
      category: z.string().optional().describe('Optional initial category filter (all, present, pdf, web, doc, sheet, slide, image, text, media, archive).'),
      query: z.string().optional().describe('Optional initial search query.'),
      directory: z.string().optional().describe('Optional initial workspace/folder path to filter by.'),
      mode: z.enum(['categories', 'directories']).optional().describe('Optional initial filter mode (categories or directories).'),
      focusPath: z.string().optional().describe('Optional absolute file path to highlight/preview on open.'),
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: '最近成品' },
          { type: 'global', title: '最近成品' },
        ],
      },
    },
  },
  async ({ category, query, directory, mode, focusPath } = {}) => {
    try {
      const listed = await service.list()
      const summary = summarizeListMarkdown(listed, { category, query, directory, limit: 15 })
      return {
        content: [{ type: 'text', text: summary }],
        structuredContent: {
          initialFilter: category || '',
          initialQuery: query || '',
          initialDirectory: directory || '',
          initialMode: mode || '',
          focusPath: focusPath || '',
          host: args.host,
          total: listed.items.length,
          roots: listed.stats?.roots ?? 0,
        },
      }
    } catch (err) {
      return errResult(err)
    }
  },
)

server.registerTool(
  'list_recent_deliverables',
  {
    title: 'List Recent Deliverables',
    description: 'List recently generated deliverable files across tracked workspaces and folders without opening the UI.',
    inputSchema: {
      category: z.string().optional(),
      query: z.string().optional(),
      directory: z.string().optional(),
      limit: z.number().int().min(1).max(200).optional(),
    },
  },
  async ({ category, query, directory, limit = 30 } = {}) => {
    try {
      const listed = await service.list()
      const text = summarizeListMarkdown(listed, { category, query, directory, limit })
      let filtered = listed.items
      if (directory) {
        filtered = filtered.filter((i) => isPathInside(directory, i.path))
      }
      if (category && category !== 'all') {
        filtered = category === 'present'
          ? filtered.filter((i) => i.origin === 'present')
          : filtered.filter((i) => i.kind === category)
      }
      if (query) {
        const q = query.toLowerCase()
        filtered = filtered.filter((i) => `${i.name} ${i.description || ''} ${i.rootLabel || ''}`.toLowerCase().includes(q))
      }
      return okResult({
        items: filtered.slice(0, limit).map(({ deleteToken, ...rest }) => rest),
        total: filtered.length,
        roots: listed.stats?.roots ?? 0,
      }, text)
    } catch (err) {
      return errResult(err)
    }
  },
)

server.registerTool(
  'present_deliverable',
  {
    title: 'Present Deliverable',
    description: 'Explicitly register a finished deliverable file (PDF, report, webpage, image, etc.) so it stands out under Delivered in Recent Deliverables.',
    inputSchema: {
      path: z.string().describe('Absolute path to the generated deliverable file.'),
      description: z.string().optional().describe('Short summary of what this deliverable contains.'),
      title: z.string().optional().describe('Optional task or session label.'),
    },
  },
  async ({ path, description, title } = {}) => {
    try {
      const res = await service.presentDeliverable({ path, description, sessionTitle: title })
      return okResult(
        res,
        `Registered deliverable **${res.item.name}** (\`${res.item.path}\`) in Recent Deliverables.`,
      )
    } catch (err) {
      return errResult(err)
    }
  },
)

function registerAppOnlyTool(name, description, inputSchema, handler) {
  registerAppTool(
    server,
    name,
    {
      title: name,
      description,
      inputSchema,
      _meta: {
        ui: {
          resourceUri: APP_URI,
          visibility: ['app'],
        },
      },
    },
    async (input) => {
      try {
        const data = await handler(input || {})
        return okResult(data)
      } catch (err) {
        return errResult(err)
      }
    },
  )
}

registerAppOnlyTool('rd_list', 'Fetch full deliverables list for the UI.', { force: z.boolean().optional() }, ({ force }) =>
  service.list({ force }),
)

registerAppOnlyTool(
  'rd_read_file',
  'Read preview content for a listed file.',
  { path: z.string(), compact: z.boolean().optional() },
  ({ path, compact }) => service.readFile(path, { includeDataUrl: !compact }),
)

registerAppOnlyTool('rd_get_diagnostics', 'Inspect service health, stores, trash backend, and roots.', {}, () =>
  service.getDiagnostics(),
)

registerAppOnlyTool('rd_find_duplicates', 'Find exact duplicate deliverables by SHA-256.', {}, () =>
  service.findDuplicates(),
)

registerAppOnlyTool('rd_get_history', 'Load recent rename and trash history.', {}, () =>
  service.getHistory(),
)

registerAppOnlyTool(
  'rd_undo_rename',
  'Undo a recorded rename operation safely.',
  { id: z.string() },
  ({ id }) => service.undoRename(id),
)

registerAppOnlyTool(
  'rd_set_meta',
  'Update tags and notes for a deliverable.',
  { path: z.string(), tags: z.array(z.string()).optional(), note: z.string().optional() },
  ({ path, tags, note }) => service.setItemMeta(path, { tags, note }),
)

server.registerTool(
  'find_duplicate_deliverables',
  {
    title: 'Find Duplicate Deliverables',
    description: 'Detect exact-content duplicate files across tracked deliverables using SHA-256 and report wasted space.',
    inputSchema: {},
  },
  async () => {
    try {
      const res = await service.findDuplicates()
      const mb = (res.wastedBytes / (1024 * 1024)).toFixed(2)
      const text = res.groups.length === 0
        ? 'No exact duplicate deliverables found.'
        : `Found **${res.groups.length}** duplicate groups (~${mb} MB reclaimable):\n\n` +
          res.groups.slice(0, 10).map((g, i) => `${i + 1}. ${g.files.length} copies (${Math.max(1, Math.round(g.bytes / 1024))} KB each): ${g.files.map((f) => `\`${f.name}\``).join(', ')}`).join('\n')
      return okResult(res, text)
    } catch (err) {
      return errResult(err)
    }
  },
)

server.registerTool(
  'get_deliverable_diagnostics',
  {
    title: 'Recent Deliverables Diagnostics',
    description: 'Check plugin health, store integrity, trash backend availability, scan stats, and tracked roots.',
    inputSchema: {},
  },
  async () => {
    try {
      const res = await service.getDiagnostics()
      const okRoots = res.roots.filter((r) => r.available).length
      return okResult(
        res,
        `Node ${res.nodeVersion} · trash backend: \`${res.trashBackend}\` · roots available: ${okRoots}/${res.roots.length} · cached items: ${res.scan.cachedItems}.`,
      )
    } catch (err) {
      return errResult(err)
    }
  },
)

registerAppOnlyTool(
  'rd_open_file',
  'Open or reveal a listed file with the desktop OS.',
  { path: z.string(), action: z.enum(['open', 'reveal']).optional() },
  ({ path, action }) => service.open(path, action || 'open'),
)

registerAppOnlyTool(
  'rd_delete_file',
  'Move a listed file to the OS trash.',
  { path: z.string(), token: z.string() },
  ({ path, token }) => service.deleteOne(path, token),
)

registerAppOnlyTool(
  'rd_delete_batch',
  'Move multiple listed files to the OS trash.',
  { files: z.array(z.object({ path: z.string(), token: z.string() })) },
  ({ files }) => service.deleteBatch(files),
)

registerAppOnlyTool(
  'rd_rename_file',
  'Rename a listed file safely.',
  { path: z.string(), token: z.string(), name: z.string() },
  ({ path, token, name }) => service.rename(path, token, name),
)

registerAppOnlyTool('rd_get_organizer', 'Load organizer preferences and roots.', {}, () =>
  service.getOrganizer(),
)

registerAppOnlyTool(
  'rd_save_organizer',
  'Save organizer preferences with optimistic concurrency.',
  { preferences: z.record(z.string(), z.any()), revision: z.string() },
  ({ preferences, revision }) => service.saveOrganizer(preferences, revision),
)

registerAppOnlyTool('rd_get_weather', 'Fetch approximate-city weather.', {}, () =>
  service.getWeather(),
)

registerAppOnlyTool('rd_get_ui_prefs', 'Load saved UI preferences.', {}, () =>
  service.getUiPrefs(),
)

registerAppOnlyTool(
  'rd_save_ui_prefs',
  'Persist UI preferences.',
  { patch: z.record(z.string(), z.any()) },
  ({ patch }) => service.saveUiPrefs(patch),
)

const transport = new StdioServerTransport()
await server.connect(transport)
