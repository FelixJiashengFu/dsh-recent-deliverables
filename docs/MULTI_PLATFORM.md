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

### 1. Antigravity
- 先按下文构建，再运行 `node adapters/antigravity-plugin/scripts/sync.mjs`，将插件安装到 `~/.gemini/config/plugins/recent-deliverables/`
- **入口**：
  - 右侧辅助栏（`aux_pane`）`+` 菜单 → **最近成品**
  - 左侧全局导航栏（`global`）→ **最近成品**（宽屏自动切换左右分栏预览工作台）
  - 对话中直接对 Agent 说「打开最近成品」，支持 `category` / `query` / `directory` / `mode` / `focusPath`
- **Antigravity 深度特性**：
  - **Apple Liquid Glass 界面**：基于 WebGL2 实时折射、色散、边缘弯曲与阻尼弹簧物理重构搜索栏（水滴清除按钮）、分段切换透镜（`GlassLens`）、物理开关与复选框、玻璃浮窗与弹层，并支持在设置中切换浅色/深色与轻量磨砂模式。
  - **智能目录归并与热更新**：`hooks.json` 覆盖 `SessionStart`、`PostToolUse`（含 `write_file` / `edit_file` / `apply_edits` / `create_pdf` 等）与 `Stop` 钩子；自动将各会话 `brain/<uuid>` 归并到统一的 **Antigravity Artifacts** 根目录并过滤 `scratch` / `tempmediaStorage` 临时文件，`activity.json` 变更后列表即时失效刷新。
  - **工作区联动**：支持通过 `present_deliverable` 显式登记重要成品、一键多文件附加到下一轮对话上下文（`updateModelContext`）、快速向当前或新建后台对话发起「总结 / 审阅 / 新对话」（`sendMessage`），以及调用原生侧边栏预览文件（`toggle-aux-pane`）。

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
  - 会自动部署到 `~/.qoder/plugins/cache/local/recent-deliverables/1.11.1/` 并注册到 `installed_plugins_v2.json` 与 `settings.json`。
- **IDE 扩展安装包（`.vsix`）**：`adapters/vscode/dist/recent-deliverables-1.11.1.vsix`
- **安装方式**：
  - 在 VS Code / Cursor / Antigravity IDE / Trae / Qoder IDE 的扩展面板点击 `...` → **Install from VSIX...**（从 VSIX 安装），选择上述 `.vsix` 文件；
  - 或命令行执行：`code --install-extension adapters/vscode/dist/recent-deliverables-1.11.1.vsix`（Cursor / Trae 等对应替换为 `cursor` / `trae-cn`）。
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
- 1.9.0 起，根目录 `client.js` 由 `adapters/dsh/src/client-entry.js` 与共享的 `packages/ui`（Apple Liquid Glass）通过 `npm run build:dsh` 打包生成并随仓库提交，安装无需构建；DSH 的 IM 助理转发、宿主语言与主题联动保持不变。

---

## 构建与全量测试

构建需要 Node.js（建议 24）、npm 和 Python 3。从 1.11.0 起，`build:all` 只生成构建产物。需要同步本机 Antigravity 时，按上文单独运行安装脚本。

在仓库根目录执行：

```bash
# 重新构建全部平台产物（MCP App、Antigravity 插件、.mcpb、.vsix、Desktop）
npm ci --ignore-scripts
npm ci --ignore-scripts --prefix adapters/mcp-app
npm ci --ignore-scripts --prefix adapters/desktop
npm ci --ignore-scripts --prefix adapters/vscode
npm run build:all

# 运行全部测试套件
npm run test:all
```
