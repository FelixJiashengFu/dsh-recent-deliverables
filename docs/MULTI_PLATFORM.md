# Recent Deliverables · Multi-Platform Guide

将 `dsh-recent-deliverables` 拆分为共享核心（`packages/core`）与共享 React 界面（`packages/ui`），并为 **Antigravity、Claude（Desktop / Cowork / Code）、Qoder IDE / VS Code / Cursor、QoderWork 及独立桌面浮窗** 提供开箱即用的适配器。

---

## 架构总览

```text
packages/
├── core/                  # 跨平台文件扫描、分类、目录整理、原子重命名、回收站、活动追踪
└── ui/                    # 共享 React UI、胶囊编辑器、内嵌预览、Transport 抽象（floating / embedded）
adapters/
├── mcp-app/               # SEP-1865 MCP App 服务端 + 单文件 HTML + 生命周期 Hook 追踪器
├── antigravity-plugin/    # Antigravity 原生插件（aux_pane + global 入口 + hooks.json）
├── qoder-plugin/          # Qoder 原生本地插件（.qoder-plugin + .mcp.json + skills）
├── claude/                # Claude Desktop (.mcpb) 扩展包 & Claude Cowork/Code 插件
├── vscode/                # Qoder IDE / VS Code / Cursor / Trae 扩展 (.vsix)
└── desktop/               # 独立本地桌面悬浮伴侣窗（兼容 QoderWork / Claude Code CLI / 任意工具）
```

---

## 各平台安装与使用

### 1. Antigravity（已完成本地安装）
- 已同步安装至：`~/.gemini/config/plugins/recent-deliverables/`
- **入口**：
  - 右侧辅助栏（`aux_pane`）`+` 菜单 → **最近成品**
  - 左侧全局导航栏（`global`）→ **最近成品**
  - 对话中直接对 Agent 说「打开最近成品」
- **增强特性**：
  - `hooks.json` 自动记录 `write_file` / `edit_file` 产生的成品与工作区目录。
  - 支持直接用 Antigravity 原生侧边栏预览文件（`toggle-aux-pane`），或一键附加到下一轮对话上下文。

---

### 2. Claude Desktop / Claude Cowork / Claude Code
- **Claude Desktop 一键包（推荐）**：
  - 双击或拖入安装：`adapters/claude/dist/recent-deliverables.mcpb`
  - 或运行一键配置脚本自动写入桌面端配置：`node scripts/install-claude-desktop.mjs`
  - 手动配置参考：`adapters/claude/claude_desktop_config.snippet.json`。
- **Claude Cowork / Claude Code 插件**：
  - 插件目录：`adapters/claude/claude-plugin/`（包含 `.claude-plugin/plugin.json`、`marketplace.json`、`.mcp.json`、`hooks/hooks.json`）。
  - 可直接通过 CLI 安装：`claude plugin marketplace add ./adapters/claude/claude-plugin && claude plugin install recent-deliverables@recent-deliverables`。
  - 在 Claude Desktop / Cowork 中支持渲染交互式 UI（`inline` / `sidebar` / `fullscreen`）；在纯终端 Claude Code CLI 中自动降级为结构化文本列表。

---

### 3. Qoder（原生本地插件）与 VS Code / Cursor / Antigravity IDE / Trae
- **Qoder 原生本地插件**：
  - 先构建 `mcp-app`，再运行：`node adapters/qoder-plugin/scripts/install-qoder.mjs`
  - 会自动部署到 `~/.qoder/plugins/cache/local/recent-deliverables/1.7.0/` 并注册到 `installed_plugins_v2.json` 与 `settings.json`。
- **IDE 扩展安装包（`.vsix`）**：`adapters/vscode/dist/recent-deliverables-1.7.0.vsix`
- **安装方式**：
  - 在 VS Code / Cursor / Antigravity IDE / Trae / Qoder IDE 的扩展面板点击 `...` → **Install from VSIX...**（从 VSIX 安装），选择上述 `.vsix` 文件；
  - 或命令行执行：`code --install-extension adapters/vscode/dist/recent-deliverables-1.7.0.vsix`（Cursor / Trae 等对应替换为 `cursor` / `trae-cn`）。
- **特性**：
  - 左侧活动栏 **最近成品** 图标常驻侧边栏；
  - 底部状态栏显示实时成品计数胶囊，点击快速呼出；
  - 自动监听当前打开的工作区及新建/保存的交付文件，点击文件可直接在编辑器标签页内预览。

---

### 4. QoderWork / 终端 Agent / 通用独立桌面悬浮窗
适合 **QoderWork**、**终端版 Claude Code** 或需要跨所有工具统一使用的场景：
- **Windows 一键启动**：双击或运行 `adapters/desktop/start-desktop.cmd`
- **命令行启动**（跨平台）：
  ```bash
  node adapters/desktop/src/launch.mjs --always-on-top --watch=/path/to/workspace
  ```
- **特性**：
  - 自动拉起 Edge / Chrome 无边框独立应用窗口（`--app` 模式），支持 `--always-on-top` 置顶；
  - 右上角支持切换「平铺模式 / 悬浮胶囊模式」；
  - 仅监听 `127.0.0.1` 并通过随机令牌鉴权，默认自动发现 `~/.gemini/antigravity/scratch` 与 `~/.dsh` 目录，也可在面板内自定义添加任意目录。

---

### 5. DeepSeek Harness (DSH)
根目录保持对 DSH 的完全向后兼容：
- `index.js`、`client.js`、`cordis.patch.yml`、`package.json` 均可直接被 DSH 加载。

---

## 构建与全量测试

在仓库根目录执行：

```bash
# 重新构建全部平台产物（MCP App、Antigravity 插件、.mcpb、.vsix、Desktop）
npm.cmd run build:all

# 运行全部测试套件
npm.cmd run test:all
```
