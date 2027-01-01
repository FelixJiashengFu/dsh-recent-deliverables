# Changelog

## 1.11.1 — 2026-12-31

- Open the project on GitHub from the Star link in the panel header or README. GitHub handles the final click. The panel never requests account access or fetches a star count.

## 1.11.0 — 2026-12-31

- Save up to 12 queries from the bookmark menu and apply them from the menu or command palette. Saved searches persist in host preferences. The panel waits for existing preferences before enabling edits.
- Search for quoted phrases and paths, exclude terms or filters with `-`, and filter by local modification dates with inclusive `after:` and exclusive `before:`. Highlights stay inline and search changes reset the list position.
- Filter CSV and TSV previews across visible columns with match counts, highlighting and sortable results. Preview limits are 500 data rows and 100 columns. A UTF-8 BOM and a final newline at the row limit are handled correctly.
- Avoid unintended browser downloads when opening a table. Distinguish a partial text preview from table row and column limits.
- Build all adapters without installing into the live Antigravity directory. Run `node adapters/antigravity-plugin/scripts/sync.mjs` separately to install. Package VSIX files without shell interpolation of Windows paths.
- Check version consistency in manifests and lockfiles. Exercise preferences through DSH, Desktop, MCP and VS Code. Report individual symlink skips on restricted Windows systems without masking other failures.

## 1.10.0 — 2026-12-21

Major workbench, rich-preview, performance, security, and cross-platform parity upgrade:

- **Rich zero-dependency inline previews (unified across `getFileUrl` and `readFile`)**:
  - **Markdown** safe React renderer (headings, bold/italic/strikethrough/inline code, fenced code blocks with copy button, blockquotes, task/ordered/bullet lists, GFM tables, safe links) with `Rendered / Source` pill toggle.
  - **CSV / TSV** quote-aware sortable table (`Table / Source` toggle, right-aligned numeric columns with `tabular-nums`, row/column counts, 500-row safety cap).
  - **JSON** collapsible syntax-colored tree viewer (`Tree / Source` toggle).
  - **Audio & Video** inline playback (`mp3`, `wav`, `m4a`, `aac`, `mp4`, `mov`, `webm`, `m4v`) backed by HTTP `Range` (`206 Partial Content`), `HEAD`, and `ETag` (`304 Not Modified`) streaming.
  - **Image zoom** (`−`, `Fit`, `+`) with checkerboard transparency backdrop for SVG/PNG/WebP.
  - **Prev / Next file navigation**, specific `CSV` / `TSV` / `JSON` / `MD` file-type badges, JS `middleEllipsis` path truncation (fixing the `direction: rtl` bidi bug), and lazy `fetchText` support for HTTP hosts.
- **Pinning, Tags/Notes, Sorting, Grouping, Density Views & Split Resizer**:
  - **Pin / Unpin** deliverables (`pinnedPaths` persisted in `ui-prefs.json`, survives renames, pruned on delete, floats pinned items to top, shows a dynamic `Pinned` chip).
  - **Per-file Tags & Notes** persisted atomically in `meta.json` with a unified tag composer inside the preview inspector.
  - **Sorting** (`Newest`, `Oldest`, `Name A–Z`, `Largest`, `Type`, `Delivered first`), **Grouping** (`Day`, `Type`, `Folder`, `None`), and **List / Compact / Grid** density views (Grid renders lazy image thumbnails and amber pushpin icons with aligned baselines).
  - **Draggable Split Workbench divider** (`splitRatio` persisted, double-click resets, arrow-key adjustable).
- **Command Palette (`⌘K` / `Ctrl+K`), Tokenized Search, Keyboard Nav & Context Menu**:
  - Spotlight-style Command Palette jumping to files or running actions (refresh, cycle theme, toggle glass material, switch language, organizer, settings, tools, sort/view presets) with keyboard hint footer.
  - Tokenized search (`ext:pdf`, `is:present`, `is:pinned`, `in:folder`, `tag:foo`, `>1mb` / `<100kb`) with `<mark>` match highlighting, match counts, and one-click filter reset.
  - Full `.rd-list` keyboard navigation (`↑`/`↓`, `Enter`, `Space`, `F2`, `P`, `⌘/Ctrl+C`, `⌘/Ctrl+A`), HTML5 drag-out (`text/plain` + `text/uri-list`), and `⋯` / right-click context menu (`Copy filename`, `Copy Markdown link`, `Pin`, `Rename`, `Forward`, `Ask Agent`, `Trash`).
  - **Single-click filename opens preview**; double-click / `F2` / menu triggers rename. Safe selection automatically prunes off-filter items and confirms multi-file trash.
- **Workspace Tools Modal (`Duplicates` / `History` / `Diagnostics`) & New MCP/HTTP APIs**:
  - Two-phase SHA-256 **Duplicate Finder** (`find_duplicate_deliverables`, `GET /api/recent-deliverables.duplicates`) prioritizing pinned, delivered, and non-`-copy` originals for keep recommendations.
  - Bounded rename/trash **History** with one-click **Undo Rename** (`POST /api/recent-deliverables.undo-rename`).
  - **Health Diagnostics** (`get_deliverable_diagnostics`, `GET /api/recent-deliverables.diagnostics`) reporting Node/platform, trash backend probe, store integrity, scan stats, and root availability.
- **Liquid Glass 60fps Performance & Lifecycle Fixes**:
  - Fixed `useGlassCanvas` dependency-free `useEffect` that previously invalidated and re-uploaded 100+ WebGL2 textures on every React render.
  - Replaced bulk-row WebGL checkboxes with lightweight CSS checkboxes, removed `resolvedTheme` from React `key`s, rAF-coalesced `measureGlass()` during drag/resize, fixed `engine.ts` `webglcontextlost`/`webglcontextrestored` recovery + `document.body` guard + oversized buffer shrink, switched `dom-snapshot.ts` caches to bounded LRU, fixed `glass-lens.tsx` unmount timer cleanup, and deduplicated `GlassStyles` across React 18 & 19.
- **Core, Security & Multi-Platform Parity Hardening**:
  - Shared `packages/core/src/http-media.js` (`Range`/`HEAD`/`ETag`, hardened `PREVIEW_SANDBOX_CSP`, `FileHandle`-buffered reads `<= 1 MiB` + native stream for large files — zero GC fd leaks on Node 24/26).
  - Shared `resolveDefaultDataDir(host)` fixing the Claude Code plugin `activity.json` path mismatch; serialized `activity-store.js` writes with corrupt-file backup and rename/delete migration; case-only rename support; DEL/bidi filename validation; Windows drive-root `isPathInside` and case-insensitive `isSkippedDirName` fixes; `~` expansion in config/`--watch-dirs`; subprocess timeouts + Linux freedesktop trash fallback; `presentDeliverable` junk/temp/blocked guards; `force: true` & rename/delete serialization fixes; scan overhead cap so dotfiles never starve BFS.
  - Hardened VS Code `openInHost` with `service.resolveFile()` validation, single-panel reuse, i18n status bar, `presentActiveFile` command, `view/title` toolbar menus, RPC timeouts, delete/rename/folder listeners, and junk filtering in `trackUri`.
  - Fixed Desktop Companion URL token stripping (`history.replaceState`), `APP_CSP`, `POST`-only `.open`, `x-rd-prefs-initialized` header, `204` `/favicon.ico`, `server.closeAllConnections?.()`, non-`.dsh` default roots, and Linux Chromium discovery in `launch.mjs`.
  - Fixed MCP App `toFileUrl` encoding (`#`/`?`/`%`), connection error UI, `compact: true` `readFile` avoiding duplicate `base64`+`dataUrl` IPC payloads, and `hook-tracker.js` avoiding raw `lastUserInput` prompt leakage.
  - Fixed DSH `index.js` `POST`-only `.open`, session `cwd` readability in `isKnownPath`, UTF-8 byte body limits, `originalPath` cleanup on delete, and hardened preview CSP.
  - Complete a11y polish (`useFocusTrap`, missing `aria-label`s, linked `tablist`/`tabpanel` IDs, `role="presentation"` group headers, `vscode-high-contrast` coverage, CSS `--rd-spring` fallback, and Organizer `extensionsText` dirty-diff + unsaved-changes confirmation).

## 1.9.1 — 2026-12-19

- **DSH window drag fix** (`8ce5400`, now shipped in a Release): declare `data-window-drag-exclude="true"` on `.rd-root` and `-webkit-app-region:no-drag` on `.rd-root, .rd-root *` so DSH 0.2.2-rc.1 no longer lets the macOS window drag band swallow pointer clicks on the floating pill or panel.
- **Filter mode persistence fix**: explicit `filterMode` (`'categories'` / `'directories'`) now takes precedence over legacy `organizerMode` in both `packages/core/src/prefs-store.js` and `packages/ui/src/helpers.js`, fixing the bug where switching back from Directories to Categories reverted after reload.
- **Organizer modal stability**: hoist `OrganizerEditorModal` out of `DeliverablesPanel`'s render body so background polls, clock ticks, weather updates, and toasts no longer unmount the modal and wipe unsaved edits.
- **Force refresh end-to-end**: forward `force=1` from `createHttpTransport.list`, bypass list and filesystem scan caches on `?force=1` in both DSH (`index.js`) and `DeliverablesService.list({ force: true })`, and queue a forced follow-up reload in `panel.js` when a load is already in flight.
- **Collapsed polling & lifecycle hygiene**: pause clock and weather timers while the floating panel is collapsed (restoring v1.5.0 behavior), keep weather state in a ref to prevent interval/listener churn, and guard async list/weather callbacks after unmount.
- **Delete/rename state consistency**: prune deleted files from `attachedPaths` and `selected` (syncing `attachToChat` on delete/rename), use functional updaters for `preview` and `forward` to avoid stale closures, bump `mutationVersionRef` on deletes, select full names for extensionless/dotfiles during inline rename, and make day divider keys unique even during non-monotonic rename transitions.
- **React JSX shim & IM routes**: spread static sibling `children` in `jsxs` inside `scripts/build-dsh-client.mjs` (eliminating all 9 React `key` warnings in `client.js`), and add a leading `/` to `IM_API_URL` and `IM_REMOVE_URL` in `adapters/dsh/src/forward.js`.
- **Custom category matching & Desktop Companion robustness**: fix `matchesCategory` so extensionless files (`README`) and dotfiles (`.env`) are not misclassified as extensions; guard `decodeURIComponent` in Desktop Companion `parseCookies` and attach `open`/`error`/`close` handlers to file download streams.

## 1.9.0 — 2026-12-08

- Bring the Apple Liquid Glass UI (WebGL2 refraction, damped-spring controls, `GlassLens` segmented tabs, droplet search) to the **DeepSeek Harness** floating panel. The root `client.js` is now generated from `adapters/dsh/src/client-entry.js` and the shared `packages/ui` by `npm run build:dsh` (also part of `npm run build:all`); it only requires `react` from the host.
- Add Light / Dark / Follow-Host themes (live DSH `ctx.theme` / `data-ds-dark-theme` sync) and Liquid / Frosted material to DSH, with host-locale lookup while the language is "follow host".
- Add `GET/POST /api/recent-deliverables.prefs` to the DSH host, persisting theme, material, language, avatar, clock/weather, filters and floating position/size in `recent-deliverables/ui-prefs.json`. Existing 1.8.x browser-local settings migrate automatically on first load.
- Shared UI: floating panel is a glass host with its own clipping shell, `presentPending` follow-up refresh, IM Assistant forwarding sheet (DSH only), click-into-iframe auto-collapse, weather source attribution; glass controls follow the resolved panel theme. Removed a global `html,body` style that leaked into host pages.
- Build scripts: VS Code `.vsix` name follows `package.json`, and `npx`/`python3` are chosen per platform.

## 1.8.0 — 2026-12-06

- Extract shared core (`packages/core`) and React workbench UI (`packages/ui`) to support **Antigravity**, **Claude Desktop / Cowork / Code** (`.mcpb` and CLI plugin), **Qoder**, **VS Code / Cursor / Antigravity IDE / Trae** (`.vsix`), **Standalone Desktop Companion**, and **DeepSeek Harness (DSH)**.
- Redesign the UI with an **Apple Liquid Glass (WebGL2 + damped spring physics)** engine (`GlassLayer`, `GlassLens`, `GlassSwitch`, `GlassCheckbox`, `GlassSearchInput` with budding clear droplet, `GlassButton`, `GlassSurface`) and refreshed sapphire/cyan Liquid Glass icons. Add Light / Dark / Auto themes and Liquid / Frosted glass styles with full local preference persistence (`prefs-store`).
- Deeply adapt for **Antigravity**: collapse session-scoped `brain/<uuid>` roots into a unified `Antigravity Artifacts` root, filter `scratch`/`tempmediaStorage`/dotfile noise, hot-invalidate list caches when `activity.json` changes, expand `hooks.json` (`apply_edits`, `create_pdf`, exports, image generation, and `Stop`), add the model-visible `present_deliverable` tool, expose `roots` and `directory`/`mode`/`focusPath` parameters, sync host theme and language, support multi-file chat attachments, AI `Summarize`/`Review`/`New chat` actions, and wide (`>= 780px`) Split Workbench previews.
- Fix narrow-viewport preview modal horizontal overflow (`box-sizing: border-box`, `min-width: 0`, Flexbox backdrop centering, `<= 580px` wrap breakpoint) and verify WebGL2 rendering cleanly in Chromium across wide and narrow viewports.
- Expand unit/integration test suites (`npm run test:all`) covering Antigravity brain collapsing, `prefs-store`, `present_deliverable`, MCP App stdio, VS Code extension webview RPC, and Standalone Desktop HTTP API, and sync updated `1.8.0` multi-platform documentation and showcase imagery.

## 1.7.0 — 2026-10-25

- Reflow complete filenames, descriptions and metadata into the available width. Keep delivery badges horizontal and place row actions below the text, with unchanged selection geometry.
- Discover categories by file type and folders from DSH workspaces, the default directory and session working directories. Switch between category and folder browsing.
- Add an animated capsule organizer with draft/save/cancel, keyboard focus management, reduced motion and narrow-viewport layouts. Rename, reorder or hide categories, and create extension/filename rules while automatic types continue to appear.
- Edit folder display names and order, pause/resume collection or add/remove a manual collection folder. Preserve original files, respect parent/profile exclusions and revoke old file tickets when scope changes.
- Persist organizer preferences atomically in `recent-deliverables/organizer.json`, validate readable added directories, reject conflicting edits and protect saved settings from stale list responses.
- Include updated bilingual documentation and actual UI promotional images. GitHub release assets are available independently of npm registry publication.

## 1.6.0 — 2026-10-25

- Place the local clock and weather together in one horizontal row at the right of the header, beside the existing actions. Keep the title/count from overlapping them in Chinese and English.
- Add eight resize handles: all four edges and all four corners. Preserve opposite edges while resizing and update dimensions imperatively during pointer movement.
- Persist preferred expanded width/height with the existing local UI settings. Preserve compact capsule size, restore expanded dimensions on reopen, fit smaller viewports without overwriting preferred dimensions, and track content-size changes.
- Add double-click/keyboard Home reset and an Appearance & language reset button. Support arrow-key adjustments, Shift for larger steps, Escape cancellation, pointer capture and cleanup on interruption.
- Add viewport, edge-anchor, corner/minimum/maximum and preference migration tests; verify all eight handles, reload/capsule persistence, narrow-window recovery, keyboard controls and stable selection in the browser.
- Refresh the feature images and add a before/after size illustration.

## 1.5.0 — 2026-10-25

- Keep batch actions inside the original fixed-height hint area. Overlay checkboxes on file tiles and preserve action spacing so list position, row heights and filename widths remain stable while selecting.
- Center the trash icon with explicit zero padding. Remove the persistent heart; clicking releases seven rounded heart bubbles in a separate overlay that survives row removal. Honor reduced motion and bound animation nodes and cleanup timers.
- Add independent, locally persisted switches for current local time and automatic weather, separate from file timestamps. The local clock follows the browser computer timezone, ticks independently each minute and works offline.
- Add optional host-IP city estimation via ipapi.co and current Open-Meteo weather, with coarse coordinates, no file data, shared requests, 20-minute caching, failure backoff and labeled stale data. Display city and attribution in settings. Clock/weather default off and pause their polling when collapsed.
- Map day/night, clouds, rain, snow, fog and thunderstorm codes to emoji; keep unknown/failed weather distinct from clear weather.
- Update feature images, add an actual heart-animation GIF, and document automatic-location accuracy, data flow and provider terms.

## 1.4.0 — 2026-10-25

- Replace the basket with a centered, symmetric little trash bin and keep only one heart at the upper right.
- Add pointer drag selection from a trash icon, automatic edge scrolling, checkboxes, selection counts and select-all for filtered results. Batch trash runs in chunks, updates counts immediately, and reports per-file partial failures.
- Add direct inline filename editing: translucent hover, Enter/blur to save, Escape to cancel. Perform an exclusive real-file rename without overwriting existing destinations, validate portable names, preserve symlinks, and roll back if rename metadata cannot be saved.
- Persist local rename mappings so renamed declared files remain associated with their deliverable history after reload; keep renamed files without recognized extensions visible.
- Add a persistent show/hide-times preference for date groups, relative file times and updated timestamps. Keep existing language, avatar and position preferences.
- Hide the overlapping horizontal chip scrollbar with scoped styles while retaining horizontal scrolling and keyboard access.
- Add four promotional images based on the actual UI, rewrite the README and cross-platform installation guide, and explain file organization, recoverable trash, first-batch rendering and on-demand previews without unmeasured RAM claims.
- Fix a background-fold race that could mark a list complete before including freshly collected declarations.
- Expand CI to Windows, macOS and Linux; add batch, rename, rollback, alias, portable-name and stale-response regressions.

## 1.3.0 — 2026-10-25

- Remove default file-count, scan-entry, session-count and session-age caps. Show the full current count; append long lists as users scroll, with no fixed display ceiling.
- Add a permanently visible, symmetric smiling basket to every file row. One click moves the selected unchanged file to OS trash and updates the count immediately.
- Authorize deletion with a per-file list ticket and filesystem identity; reject stale replacements, unlisted paths, directories, malformed requests and duplicate deletions. Trash links without deleting their targets, and never fall back to permanent removal.
- Invalidate list/scan caches after deletion, retry scans crossing a deletion, and keep stale client responses from restoring deleted rows. Restored files can reappear.
- Add unlimited-count, old-session, recoverable-delete, concurrency and stale-response regressions. Verify native macOS trash/restore with a temporary file.

## 1.2.0 — 2026-10-25

- Automatically collapse the expanded panel when clicking outside, including outside iframes, without swallowing the underlying action. Keep owned previews and settings interactive.
- Add a per-panel Chinese/English switch and a follow-DSH preference, persisted locally and independent from the host language.
- Make the top-left icon open appearance settings with cartoon emoji presets, custom emoji/text, local PNG/JPG/WebP/GIF images (up to 2 MB), and reset. Use the same character in the panel and capsule.
- Preserve existing filters and drag anchors while migrating preferences; validate local avatar data and report storage or image errors.
- Add client preference and interaction regressions; verify the actual React UI in a browser.

## 1.1.2 — 2026-10-25

- Resolve file and desktop-open targets before checking workspace boundaries, blocking parent traversal and out-of-root symlinks.
- Exclude out-of-root symlinks from filesystem scans; retain canonical targets for explicitly presented outside deliverables.
- Fill spare list capacity with remaining declarations instead of treating reserved slots as a display limit.
- Add route and list regression tests, CI, and a publish-time test gate.
- Correct the minimum Node.js version to 18.17.0 for AbortSignal.any.
