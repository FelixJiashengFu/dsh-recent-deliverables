---
name: recent-deliverables
description: Open, register, or query the Recent Deliverables Liquid Glass panel to inspect, preview, attach to chat, rename, organize, and safely trash recently created workspace and artifact files. Use when the user asks to view their recent files, deliverables, artifacts, PDFs, reports, or organize generated files.
---

# Recent Deliverables · 最近成品

When the user asks to view, open, preview, or organize their recently generated files or deliverables:

1. Call the `recent-deliverables_server` MCP tool `open_recent_deliverables` (passing optional `category`, `query`, `directory`, `mode`, or `focusPath` if the user specified one). This opens the interactive Liquid Glass **最近成品** UI in the side pane (`aux_pane`), inline view, or split workbench in the global sidebar (`global`).
2. If you just produced an important final artifact (PDF, report, chart, HTML page, document) and want it highlighted under **Delivered / 交付**, call `present_deliverable` with its absolute `path` and a brief `description`.
3. If the user only wants a quick text listing without opening the panel, call `list_recent_deliverables`.
4. Never delete files directly on their behalf from the chat when they want interactive review — let them preview, rename, attach to context, or move items to the recycle bin inside the panel.
