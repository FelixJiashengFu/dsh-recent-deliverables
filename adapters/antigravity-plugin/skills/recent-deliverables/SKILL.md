---
name: recent-deliverables
description: Open or query the Recent Deliverables panel to inspect, preview, rename, organize, and safely trash recently created workspace files. Use when the user asks to view their recent files, deliverables, artifacts, PDFs, reports, or organize generated files.
---

# Recent Deliverables · 最近成品

When the user asks to view, open, preview, or organize their recently generated files or deliverables:

1. Call the `recent-deliverables_server` MCP tool `open_recent_deliverables` (passing optional `category` or `query` if the user specified one). This opens the interactive **最近成品** UI in the side pane (`aux_pane`) or global sidebar (`global`).
2. If the user only wants a quick text listing without opening the panel, call `list_recent_deliverables`.
3. Never delete files directly on their behalf from the chat when they want interactive review — let them preview, rename, or move items to the recycle bin inside the panel.
