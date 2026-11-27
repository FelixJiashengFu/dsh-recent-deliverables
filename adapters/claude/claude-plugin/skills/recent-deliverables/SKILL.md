---
name: recent-deliverables
description: Open or list recently produced deliverables across tracked workspaces using the Recent Deliverables MCP App.
---

When the user asks to view, inspect, preview, or organize recent deliverables:

1. Call `open_recent_deliverables` (optionally passing `category` or `query`) so supporting hosts like Claude Desktop / Cowork render the interactive MCP App panel.
2. In terminal-only Claude Code sessions, or when only a text summary is needed, call `list_recent_deliverables`.
