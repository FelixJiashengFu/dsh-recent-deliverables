# Recent Deliverables · 最近成品

**做出来的文件，都在手边。** 一个基于 **Apple Liquid Glass（WebGL2 + 弹簧物理）** 打造的多平台成品工作台与悬浮面板，覆盖 **Antigravity、Claude（Desktop / Cowork / Code）、Qoder、VS Code / Cursor / Trae、独立桌面伴侣窗与 DeepSeek Harness (DSH)**，集中查看 PDF、网页、Office、图片与文本，支持实时分栏预览、直接改名、分类整理、附带进对话或一键用系统应用打开。

![Recent Deliverables 1.10.0：Apple Liquid Glass 质感、Antigravity 深度适配与多平台分栏工作台](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/hero.png)

[下载最新版](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest) · [安装说明](./INSTALL.md) · [多平台适配指南](./docs/MULTI_PLATFORM.md) · [更新记录](./CHANGELOG.md) · [English](#english)

## 多平台支持（Antigravity / Claude / Qoder / VS Code / 独立桌面 / DSH）

本仓库已提取共享核心（`packages/core`）与共享 React / Liquid Glass 界面（`packages/ui`），同步构建并支持以下 6 类宿主与运行形态（详细安装见 [多平台适配指南](./docs/MULTI_PLATFORM.md)）：

- **Antigravity**：`adapters/antigravity-plugin`（1.8.0 深度适配：`aux_pane` 右侧边栏 + `global` 全局分栏预览工作台、`Antigravity Artifacts` 自动归并、`present_deliverable` 显式交付、多文件附带进对话与 `hooks.json` 生命周期自动追踪）
- **Claude Desktop / Cowork / Code**：`adapters/claude`（`.mcpb` Desktop 扩展包与 `claude-plugin` 命令行插件；桌面端交互式 UI，纯终端自动降级文本清单）
- **Qoder**：`adapters/qoder-plugin`（原生本地插件 `recent-deliverables@local` + MCP 服务端）
- **VS Code / Cursor / Antigravity IDE / Trae**：`adapters/vscode`（`recent-deliverables-1.10.0.vsix` 侧边栏 Webview + 状态栏计数胶囊）
- **独立桌面悬浮窗（QoderWork / 通用）**：`adapters/desktop`（`127.0.0.1` 随机令牌鉴权服务 + Edge/Chrome `--app` 置顶独立窗口，支持平铺 / 悬浮胶囊切换）
- **DeepSeek Harness (DSH)**：根目录 `index.js`、`client.js`、`cordis.patch.yml` 保持向后兼容；1.9.0 起浮动面板同样使用 Apple Liquid Glass

## 1.10.0：富预览工作台、命令面板、重复检测与 60fps 液态玻璃飞跃

1.10.0 是一次覆盖核心引擎、液态玻璃渲染性能、预览体验与全平台安全性的重大升级：

- **全平台统一零依赖富预览**：Markdown 安全渲染（标题、表格、代码块一键复制、任务列表）、CSV/TSV 可排序表格（数字右对齐）、JSON 可折叠彩色树、音视频 `Range` 流式播放器、图片缩放与透明棋盘格背景、上一份/下一份切换、`middleEllipsis` 路径省略，以及 `CSV` / `TSV` / `JSON` / `MD` 专属徽章。
- **置顶、标签备注、排序分组与多视图**：支持任意文件置顶（顶部浮现 + 动态「已置顶」筛选）、标签与备注编辑、6 种排序（最新/最早/名称/大小/类型/交付优先）、4 种分组（按天/按类型/按目录/不分组）、`列表 / 紧凑 / 网格` 三种视图密度（网格模式展示图片缩略图）及可拖拽分栏比例。
- **命令面板（`⌘K` / `Ctrl+K`）与指令式搜索**：支持 `ext:pdf`、`is:present`、`is:pinned`、`in:folder`、`tag:xxx`、`>1mb` 搜索语法与 `<mark>` 高亮，列表完整键盘导航（`↑↓ / Enter / Space / F2 / P / ⌘C / ⌘A`）、HTML5 拖拽以及 `⋯` / 右键菜单。单击文件名直接预览，双击 / `F2` / 菜单重命名。
- **工作区工具弹窗（`Duplicates` / `History` / `Diagnostics`）**：两阶段 SHA-256 重复文件检测（优先保留置顶、交付及非副本原文件）、重命名/废纸篓历史与一键撤销重命名、系统健康诊断（Node/废纸篓后端/存储完整性/目录状态）；同步新增 `find_duplicate_deliverables`、`get_deliverable_diagnostics` 等 MCP 工具与 HTTP 路由。
- **60fps 液态玻璃修复与安全加固**：修复 `useGlassCanvas` 无依赖全量重绘、`engine.ts` 上下文恢复、`dom-snapshot` LRU 缓存与轻量 CSS 列表复选框；加固 Range/HEAD/ETag/CSP、VS Code `openInHost` 路径校验、Claude `activity.json` 目录一致性、URL 令牌擦除、大小写重命名及 Node 26 `FileHandle` 零泄漏读写。

## 1.9.0：DSH 也用上 Apple Liquid Glass

1.8.0 的液态玻璃只落在 Antigravity / Claude / Qoder / VS Code / 独立桌面几套适配里，DSH 的 `client.js` 仍是旧版实心面板。1.9.0 把同一套 WebGL2 折射 + 弹簧物理 UI 打包进 DSH：

- **浮动液态玻璃面板**：展开面板与收起胶囊是真实的玻璃表面，折射并透出后面的 DSH 界面；分段切换透镜、物理开关/复选框、水滴清空搜索框全部可用。
- **外观设置**：头像 → 「外观与语言」可选 **跟随宿主 / 浅色 / 深色** 与 **液态玻璃 / 轻磨砂**；「跟随宿主」实时跟随 DSH 的深浅色切换。
- **偏好保存到宿主**：新增 `GET/POST /api/recent-deliverables.prefs`，主题、材质、浮窗位置与大小保存到 `recent-deliverables/ui-prefs.json`；1.8.x 的浏览器本地设置首次启动时自动迁移。
- **保持原有能力**：IM 助理转发、宿主语言联动、点击面板外（含 iframe）自动收起、整理器、批量废纸篓与改名均不变。

## 1.8.0：Apple Liquid Glass 界面、分栏工作台与 Antigravity 深度适配

1.8.0 版本将交互控件与面板表面重构为真实的 **WebGL2 实时折射 + 阻尼弹簧物理引擎**（基于 [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/docs) 的 MIT 引擎适配），并与 Antigravity 工作流深度整合：

| 特性 / 操作 | 表现与效果 |
| --- | --- |
| **Apple Liquid Glass 引擎** | 分段切换透镜（`GlassLens`）、物理开关（`GlassSwitch`）、多选复选框（`GlassCheckbox`）、水滴清空搜索框（`GlassSearchInput`）与高光玻璃容器（`GlassSurface`）实时响应拖拽、按压与色彩折射 |
| **浅色 / 深色 / 极简磨砂** | 在设置中可切换「跟随宿主 / 浅色 / 深色」与「液态玻璃 / 极简磨砂」，全部外观偏好通过 `prefs-store` 持久化到 `ui-prefs.json` |
| **宽屏分栏工作台** | 非内联模式下视口宽度 `>= 780px` 自动开启左右分栏预览检查器；`< 780px` 窄侧栏自动弹性换行，预览弹窗与头部按钮不溢出 |
| **Antigravity Artifacts 归并** | 自动把各会话 `brain/<uuid>` 文件夹合并至统一的 `Antigravity Artifacts` 根目录，过滤 `scratch` / `tempmediaStorage` 等内部临时文件与无效 dotfile |
| **Hooks 扩展与热刷新** | `hooks.json` 覆盖 `SessionStart`、`PostToolUse`（`write_file` / `edit_file` / `replace_file_content` / `multi_replace_file_content` / `apply_edits` / `create_pdf` / `export` / `generate_image`）与 `Stop`；`activity.json` 变更即时失效刷新缓存 |
| **对话协作与 `present_deliverable`** | 模型可调用 `present_deliverable` 将关键成品标为「交付」；面板支持多选附带进下一轮对话（`attachToChat`）、一键发起「总结 / 审阅 / 新对话」或调用侧栏预览 |

![宽屏自动展开左右分栏预览工作台，浅色 / 深色 / 极简磨砂模式自由切换](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/workbench.png)

## 随手删改、原位多选与自然换行

| 操作 | 结果 |
| --- | --- |
| 点一下小垃圾桶 | 把这一份文件移到系统废纸篓 / 回收站 |
| 按住垃圾桶向下拖 | 连续选中多份文件，松手后统一移到废纸篓；边缘自动滚动 |
| 点「多选」 | 在原有提示区切换操作按钮，列表不被往下挤；复选框占用原文件图标位置，行高和文字宽度保持不变 |
| 轻触 / 悬停文件名，再点一下 | 文件名以半透明提示可编辑，直接输入新名字；Enter 保存、Esc 取消，失焦也会保存 |
| 点左上角图标 | 切换中文 / English、外观与语言、玻璃材质 / 深浅色，或选择自己的图标 / 卡通形象 |
| 点击浮窗外（DSH 悬浮模式） | 自动收成小胶囊，原来的按钮或输入仍正常响应 |

垃圾桶图案居中、左右对称，平时不挂爱心；**点击后冒出 7 颗圆润的小爱心泡泡**，向上飘散并消失，文件行移走后动画也能继续。系统开启「减少动态效果」时改为短暂淡入淡出。文件类型筛选条支持左右滚动，隐藏了会盖住按钮的滚动条。总数显示扫描范围内已收集到的真实文件数量，默认没有 40 或 200 条上限；后台收集交付记录时会显示整理提示。

![按住垃圾桶拖选，列表保持原位，再统一移到废纸篓](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/organize.png)

批量整理会显示选中数量；可取消选择，也可用「全选当前结果」处理搜索 / 筛选后的全部结果，包含还没渲染出来的行。移到废纸篓后计数立即更新；若一部分文件已改变或无法移动，会保留失败的选择并提示结果。只移动你选中的文件，不删除目录，不永久擦除；符号链接只移动链接本身，保留指向的文件。

重命名会改动磁盘上的真实文件名，保留文件内容。遇到同名目标会提示，**不会覆盖已有文件**；拒绝路径分隔符和 Windows 保留名。重命名后的交付文件会继续对应到原交付记录，本机重命名映射保存在数据目录的 `renames.json`，不修改会话日志。文件扩展名建议保留，以便系统继续识别文件类型。

长文件名、会话 / 目录名称、文件元信息和说明会根据可用宽度完整换行，不再强制省略或截断两行。“交付”标签保持横排，空间不足时整体换到下一行。转发 / 附带 / 打开 / 定位按钮放到文字下方，不再占住右侧文字宽度；垃圾桶仍在右侧。进入多选时文件行的高度、文字宽度和列表位置保持一致。

![窄窗口与宽窗口下的完整文字重排](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/reflow.png)

## 自动分类与目录，也保留你的编辑能力

展开界面后，点击 **按分类 / 按目录**（WebGL2 透镜分段开关）切换浏览方式；右侧的 **编辑分类与目录** 会打开独立的玻璃胶囊编辑面板。柔和展开动画、背景模糊与圆角卡片让编辑过程更清楚，保存 / 取消始终在底部可见；支持键盘焦点循环、Esc 取消和减少动态效果。

- **分类自动识别**：按扩展名归入 PDF、网页、文档、表格、演示、图片、音视频、压缩包、文本等类型，有文件的分类自动出现。新类型加入后，已有自定义名称与顺序继续保留。
- **分类手动调整**：编辑显示名称、上移 / 下移、显示 / 隐藏；也可创建自己的分类规则。扩展名用逗号分隔，可追加“文件名包含”关键词；同时填写时需同时满足，不区分大小写。同一文件可以属于多个分类，总数仍只计算一次。
- **目录自动发现**：从 Antigravity Artifacts、当前工作区、默认工作目录与宿主会话工作目录收集，不需要逐个填写。按目录浏览包含该目录下的文件。
- **目录手动调整**：改显示名称、排序、暂停 / 恢复收集、补充可读取的绝对目录路径。暂停父目录会覆盖其子目录，原配置中的排除目录仍然有效。移出手动目录只调整收集范围，原文件与目录保持原样。
- **保存后生效**：编辑中不改动列表；取消会丢弃本次修改。“恢复自动设置”也是先修改草稿，再点保存才生效。冲突、不可读目录或写入失败会明确提示，并保留修改。

整理偏好保存在数据目录的 `organizer.json`（Antigravity 默认在 `~/.gemini/antigravity/plugin_data/recent-deliverables/`，DSH 在插件数据目录 `recent-deliverables/`），与 UI 偏好（`ui-prefs.json`）分开。接口使用版本校验与原子写入防止并发编辑覆盖；列表刷新会忽略保存前的旧设置。目录修改不重命名磁盘目录，也不修改会话日志。

![自动识别与手动编辑，独立胶囊式整理界面](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/automatic.png)

## 四边四角都能调整大小（悬浮浮窗模式）

在悬浮浮窗模式（DSH 与独立桌面平铺浮窗）展开后，把鼠标移到 **上、下、左、右边缘或四个角**，出现缩放光标后按住拖动：单边改变宽或高，角落同时改变两者。拖动过程中对边保持固定，文件列表随可用空间滚动。

- 宽高保存在本机，刷新、重开页面、收成胶囊再展开都会恢复。
- 胶囊保留小巧尺寸，展开才使用保存的宽高。窗口暂时变小时自动限制到可见范围，窗口恢复后继续使用偏好的尺寸。
- **双击任意边缘或角落** 恢复默认大小；也可在设置 → **外观与语言** → **浮窗大小** 中恢复默认。
- 缩放手柄支持键盘：方向键移动边缘 10 像素，Shift + 方向键移动 30 像素，Home 恢复默认大小。指针调整过程中 Esc 取消本次缩放。
- 原来的标题栏拖动位置、双击标题栏复位仍可使用。最小尺寸保留操作空间，最大尺寸限制在窗口范围内。

![四边四角缩放，记住展开浮窗的宽高](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/resize.png)

## 当前所在地时间与自动天气

展开面板后，**标题栏右侧**以一排显示小巧的 **`23:53 ☀️`**，与语言、刷新、缩放 / 收起按钮排在一起。点击左上角图标 → **外观与语言**，三个液态玻璃物理开关分别控制：

| 开关 | 作用 |
| --- | --- |
| 文件时间 | 日期分组、文件修改时间和列表更新时间 |
| 当前所在地时间 | 当前电脑的时区时钟，每分钟独立更新，离线可用 |
| 自动天气 | 估算当前城市，按天气显示 ☀️、🌙、☁️、🌧️、🌨️、⛈️ 等图标 |

时钟更新独立于文件行，不会每分钟重新渲染整份文件列表；收成胶囊时停止刷新计时。设置保存在本机 `ui-prefs.json`。

开启天气开关后，通过 **[ipapi.co](https://ipapi.co/api/)** 按当前机器公网 IP 估算城市，再把取整到 0.1 度的近似坐标发给 **[Open-Meteo](https://open-meteo.com/en/docs)** 获取天气。返回前端的数据不含 IP、邮编或坐标；不读取设备精确定位，也不发送文件名、文件内容或会话。设置里显示识别出的城市，图标悬停可看天气和温度。VPN、代理或远程宿主可能改变识别城市；时钟始终跟随当前设备时区。

天气约每 20 分钟更新一次，并合并并发请求、缓存结果；关闭时不请求第三方服务。网络失败时保留时钟，提示天气暂不可用；已有旧天气会明确标注，支持重试。天气数据来自 Open-Meteo（[CC BY 4.0 与服务条款](https://open-meteo.com/en/terms)），自动 IP 城市来自 ipapi.co；Open-Meteo 免费 API 限非商业用途，商业集成需按其条款配置服务。

### 点击后的爱心泡泡

![实际点击后的爱心泡泡与固定位置选择栏演示，示例文件](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/heart-bubbles.gif)

## 你的形象、语言、主题与时间

![直接编辑文件名、文件时间开关、中英切换与本机卡通形象](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/personalize.png)

- 标题栏的 **EN / 中** 一键切换界面语言；设置里可选 **跟随宿主 / 中文 / English**，且与主面板共享实时同步。
- **外观与材质**：支持选择 **跟随 / 浅色 / 深色** 主题以及 **液态玻璃（Liquid）/ 极简磨砂（Frosted）** 渲染模式。
- **文件时间开关**：控制日期分组、文件相对时间和更新时间；隐藏时间后文件类型、大小和来源仍可见。
- **个性形象**：内置卡通表情，支持自定义表情 / 文字，或选取本机 PNG、JPG、WebP、GIF 图片（最大 2 MB）。图片不上传，可恢复默认蓝青液态玻璃图标。
- 悬浮模式下按标题栏或胶囊可拖动位置，双击标题栏复位；自己的预览窗和设置不会触发外部点击收起。

## 文件管理与渲染负担，分别做好

![首屏分批渲染、按需预览、不同刷新频率与磁盘空间说明](https://raw.githubusercontent.com/FelixJiashengFu/dsh-recent-deliverables/main/docs/images/lighter.png)

**整理文件与磁盘空间：** 搜索、类型筛选、直接改名和批量移到废纸篓，让工作区更好整理。移走文件后可从系统废纸篓 / 回收站恢复；**只有清空系统废纸篓 / 回收站后，才会释放相应磁盘空间**。插件不提供自动清空功能。

**减少一次性的界面渲染负担：** 首批最多渲染 100 个文件行，滚动时每次继续追加 100 行，也可点「继续显示」。文件总量完整统计；列表主要传输元数据，点开预览时才读取该文件内容。展开时约每 20 秒刷新，收成胶囊后约每 60 秒，页面重新聚焦或 `activity.json` 更新时也会立即刷新。

分批渲染减少首次创建的 DOM 行，持续滚动后已加载的行仍会保留；它不保证固定的 RAM 用量。完整列表元数据和扫描缓存仍占用内存，目前没有跨平台内存用量基准测试，因此不宣称某个具体的内存节省百分比。

## 安装与平台

支持 **Windows、macOS 与 Linux**（依赖 `trash` 调用系统回收站 / 废纸篓，需 Node.js **18.17.0+**）：

- **Antigravity / Claude Desktop / Qoder / VS Code / 独立桌面**：从 [GitHub Releases](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest) 获取 `recent-deliverables.mcpb` 或 `recent-deliverables-1.10.0.vsix`，或按 [多平台适配指南](./docs/MULTI_PLATFORM.md) 构建与本地同步（Antigravity 仓库已包含 `node scripts/build-all.mjs` 一键同步至 `~/.gemini/config/plugins/recent-deliverables/`）。
- **DeepSeek Harness (DSH)**：从 [GitHub Releases](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest) 下载 `dsh-recent-deliverables-1.10.0.tgz`，通过 `dsh plugin add` CLI 或解压至本地目录安装，详见 [INSTALL.md](./INSTALL.md)。若 npm 注册表尚未同步最新版，请优先使用 GitHub Releases 包；升级 DSH 插件后需**完全退出并重新打开 DSH**。

## 数据与计数范围

列表合并两个来源，按绝对路径去重，按修改时间从新到旧排列：

1. **声明过的成品**：包括 Antigravity / Claude Hooks 追踪到的生成事件、Agent 显式调用 `present_deliverable` / DSH `present` 工具写入的交付记录（附带说明、会话标题和来源）。
2. **工作目录中的文件**：扫描已注册工作区、Antigravity Artifacts（合并自 `brain/<uuid>`）、默认目录、可见会话目录和 `extraRoots`。默认扫描深度 5，跳过依赖、构建目录、系统内部临时目录（如 `scratch` / `tempmediaStorage`）和系统垃圾文件。

“没有条数上限”指扫描范围内的结果数量；计数仍受根目录、深度、扩展名和访问权限影响。默认不限制扫描条目、会话数量或会话年龄。可用「交付」筛选只查看显式交付或工具产出的重要成品。若主动设置 `maxItems`，`declaredSlots` 为交付文件保留位置，其余名额按修改时间填满。

## 配置

在共享核心（`createDeliverablesService`）或 DSH profile 的 `cordis.patch.yml` 里修改配置（省略即用默认值）：

| 键 | 默认 | 说明 |
| --- | --- | --- |
| `maxItems` | `0` | 0 表示不限条数；正数可主动限制显示总量 |
| `declaredSlots` | `12` | 给「交付」文件保留的席位（0–200） |
| `maxSessions` | `0` | 0 表示所有可见会话；正数限制最近会话数量。关闭交付来源请用 `includePresent: false` |
| `maxSessionAgeDays` | `0` | 只看最近多少天内活跃过的 Session（0 表示不限制） |
| `scanDepth` | `5` | 目录扫描深度（0–20） |
| `maxScanFiles` | `0` | 0 表示不限扫描条目；正数可主动限制扫描预算 |
| `cacheMs` | `15000` | 磁盘扫描缓存时间（当 `activity.json` 的 mtime 变化时即时热失效） |
| `includePresent` | `true` | 是否包含交付记录 |
| `includeFiles` | `true` | 是否包含文件扫描 |
| `extraRoots` | `[]` | 额外要扫描的绝对路径 |
| `ignoreRoots` | `[]` | 不扫描的绝对路径（其子目录也跳过） |
| `extensions` | 内置清单 | 覆盖文件扫描的扩展名清单，例如 `[pdf, html, docx]` |

## 接口、MCP 工具与文件边界

### 1. MCP App 工具（Antigravity / Claude / Qoder）

- **模型可见工具**：
  - `open_recent_deliverables`：在 `aux_pane` / `global` / `inline` 打开 Liquid Glass 面板，支持 `category`、`query`、`directory`、`mode`、`focusPath` 参数
  - `list_recent_deliverables`：免开 UI 直接以结构化文本与 JSON 查询列表（支持 `category`、`query`、`directory`、`limit`）
  - `present_deliverable`：将已生成的成品（`path`、`description`、`title`）显式登记到「交付」记录中
- **UI 专用工具（`visibility: ['app']`）**：`rd_list`、`rd_read_file`、`rd_open_file`、`rd_delete_file`、`rd_delete_batch`、`rd_rename_file`、`rd_get_organizer`、`rd_save_organizer`、`rd_get_weather`、`rd_get_ui_prefs`、`rd_save_ui_prefs`。

### 2. HTTP 接口（DSH 与独立桌面伴侣模式）

DSH 路由注册在宿主 Connection 鉴权围栏内；独立桌面伴侣仅监听 `127.0.0.1` 并通过随机令牌鉴权：

| 路由 | 用途 |
| --- | --- |
| `GET /api/recent-deliverables.list` | 列表、根目录、统计、能力及每份文件的操作令牌 |
| `GET /api/recent-deliverables.file?path=…` | 允许访问的文件内容 |
| `POST /api/recent-deliverables.open?path=…[&action=reveal]` | 系统打开或定位 |
| `POST /api/recent-deliverables.delete` | JSON `{path, token}`，移动一份未变化的文件 |
| `POST /api/recent-deliverables.delete-batch` | JSON `{files: [{path, token}]}`，每个请求最多 200 项，逐项返回结果；客户端自动分批 |
| `POST /api/recent-deliverables.rename` | JSON `{path, token, name}`，同目录中重命名，不覆盖目标 |
| `GET/POST /api/recent-deliverables.organizer` | 读取自动目录与整理偏好；JSON `{preferences, revision}` 保存名称、顺序、规则和收集范围 |
| `GET /api/recent-deliverables.weather` | 可选天气，缓存近似城市与当前天气；只在启用天气时调用 |

读取和打开前解析真实路径、检查目录边界；`..` 和符号链接不能绕过工作区限制。显式交付并列出的工作区外文件仍可使用。删除和改名核对列表令牌与文件身份，拒绝已更换的文件或链接；并发重复操作不会重复移动。HTML / SVG 预览处于沙盒中，不得访问宿主页面。扫描与读取均不改动原始文件；移到废纸篓失败时不会降级成永久删除。

<details>
<summary>转发到 IM 助理、账号与聊天管理（DSH 模式）</summary>

## 转发到 IM 助理

IM 助理（`@michengai/dsh-im-connect`）在 1.0.12 里撤掉了主动投递的 HTTP 接口 / `im-send` / Agent 工具，所以没有「直接推文件」的公开 API。本插件走的是它**仍然支持的投递链路**：

1. 点行尾最左边的纸飞机按钮，面板会读 IM 助理自己的 `GET /api/dsh-im-connect/channels`，把已绑定的聊天列出来（`muted` / `detached` 的不列，因为 IM 引擎不会投递到它们）。
2. 选一个聊天后，插件通过 Host 的 `session.prompt` Remote 往那个 IM 会话里排一条消息：要求助手**只调用 `present`** 宣布这个文件、不要改动文件。
3. IM 引擎监听所有 Session 的 `assistant/message`，把该回合 `present` 的文件经宿主文件服务读出来、用渠道的 `sendFile` 发到聊天（绝对路径即使不在 IM 会话的工作区内也能读，这是 `workspaceFiles` 的既有行为，已在源码里确认）。聊天里会收到该文件 + 一句「已发送」之类的确认。

代价与前提：

- 需要 IM 助理插件已安装、至少绑定过一个聊天（设置 → IM 助理 → 添加账号，并给它发一条消息）。
- 每次转发会产生一个**很小的模型回合**（几秒，用的是该渠道账号配置的模型/权限），因此不是零成本、也不是纯静默。
- Agent 侧的权限没有额外要求：`present` 是标准工具；文件读取走宿主服务，不需要沙盒写权限。
- 预览大窗里仍然保留「在新标签页打开」，所以换掉行内按钮不会丢功能。

## 管理助理（账号）与聊天

**账号 = 助理**。每个账号在自己的详情页里独立配置工作区、模型、权限、命令权限；转发面板里列出的每一条是**聊天**，由某个账号承载。

- **添加助理**：侧栏底部「设置」→「IM 助理」→ 渠道行右侧「添加账号」→ 扫码（微信 / 企业微信 / QQ）或填应用凭据（飞书 / Lark / Slack / Telegram / Discord）。连接成功后，**从你想收文件的那个聊天给助手发一条消息**，该聊天才会出现在转发面板里。
- **删除助理**：设置 → IM 助理 → 点开该账号进入详情 → 页面底部「诊断连接 / 重新连接 / **移除接入**」→ 点「移除接入」（红色按钮，二次确认）。只想暂停收发就关掉「接收」开关，配置保留。
- **删除聊天**：删账号不会自动清掉它名下的聊天绑定，所以旧聊天会留在转发面板并标成「助理已移除」。在转发面板里点这一条 → 再点一次「再点一次确认移除」，就会调用 IM 助理的 `sessions/remove` 解除绑定（DSH 会话记录本身不受影响）；也可以在 IM 助理的渠道会话列表里删除该会话。
- **为什么「删了还显示」**：账号存在 `~/.dsh/dsh-im-connect/channels.json`，聊天绑定存在同目录的 `sessions.json`，两份数据独立；删账号只清前者。
- **转发前提**：目标聊天背后的账号必须处于**已连接**状态。账号被移除或未连接时，面板会把该条标灰、标题划线并禁止转发。
- **排查**：`~/.dsh/dsh-im-connect/gateway.log` 有每个账号的启动 / 投递 / 模型错误。常见两类：
  - `凭据不足，无法启动渠道` → 该账号没有有效凭据，重新添加或补配置；
  - `no adapter registered for provider "xxx"` → 账号详情里的助手模型指向了宿主没有的供应商，换一个可用模型。

</details>

## 开发与验证

Node.js **18.17.0+**。DSH 根目录运行时依赖 `trash` 无需构建；多平台适配层使用 `esbuild` 打包为单文件网页 / 扩展产物。

```bash
npm ci --ignore-scripts
npm run build:all
npm test
npm run test:all
npm pack --dry-run
```

测试覆盖列表合并与无限计数、Antigravity `brain/<uuid>` 折叠、Hook 追踪、显式 `present_deliverable`、完整 UI 偏好持久化、语言/主题配置、拖选范围、失效操作令牌、批量部分成功、真实文件安全重命名、同名保护、符号链接边界、VS Code Webview RPC、MCP App stdio 通信与 Desktop 伴侣 API。CI 在 Windows、macOS、Linux 运行；`1.8.0` WebGL2 Liquid Glass 与宽/窄视口响应式界面已在 Windows Chrome / Edge 实机渲染验证。文档插图来自真实插件界面，排版保存在 `docs/images/`。

## 已知范围

- 文件扫描依赖修改时间，工作区下可能包含手动生成的临时文件；「交付」筛选更适合查看 Hook / `present_deliverable` 标记的最终成品。
- PDF、图片、网页和文本支持浏览器 / 侧栏直接预览；Office 等格式交给系统默认应用打开。
- 部分内置终端 CLI 宿主（如纯命令行模式 Claude Code）不支持渲染交互式 HTML 视图，此时 `list_recent_deliverables` 与 `open_recent_deliverables` 会自动返回结构化文件清单，或配合 `adapters/desktop` 独立浮窗使用。

## English

**Recent Deliverables** keeps files produced by AI coding agents and research workflows within reach — now refactored around a shared core (`packages/core`), shared React / Apple Liquid Glass UI (`packages/ui`), and native adapters for **Antigravity**, **Claude (Desktop / Cowork / Code)**, **Qoder**, **VS Code / Cursor / Antigravity IDE / Trae**, **Standalone Desktop Companion**, and **DeepSeek Harness (DSH)**.

Version **1.10.0** delivers a major workbench, rich-preview, performance, and security overhaul: unified zero-dependency **Markdown / sortable CSV & TSV / collapsible JSON / audio & video Range playback / zoomable image** previews across all hosts, **Pinning**, **per-file Tags & Notes** (`meta.json`), **Sorting / Grouping / List-Compact-Grid views**, a draggable **Split Workbench divider**, a **`⌘K` Command Palette**, **tokenized search** (`ext:`, `is:present`, `is:pinned`, `in:`, `tag:`, `>1mb`) with `<mark>` highlighting, full list keyboard navigation and context menu, a **Workspace Tools modal** (two-phase SHA-256 **Duplicates Finder**, **History / Undo Rename**, and **Health Diagnostics**), major **Liquid Glass 60fps fixes** (`useGlassCanvas`, WebGL context recovery, LRU snapshot cache, lightweight row checkboxes), and cross-platform security/correctness hardening (HTTP `Range`/`HEAD`/`ETag`/hardened CSP with zero-leak `FileHandle` handling, VS Code `openInHost` validation, Claude plugin `activity.json` path alignment, URL token stripping, case-only renames, and full a11y focus traps). Version **1.9.1** ships the DSH macOS window-drag exclusion fix (`data-window-drag-exclude` / `-webkit-app-region:no-drag`) along with stability fixes across shared UI, core, DSH, and Desktop Companion (fixing `filterMode` switching back to Categories, hoisting `OrganizerEditorModal` so background polls never wipe edits, end-to-end `?force=1` refresh, pausing clock/weather timers when collapsed, pruning deleted/renamed chat attachments, eliminating React `key` warnings in `client.js`, custom category matching for extensionless/dotfiles, leading-slash IM routes, and Desktop cookie/stream error handling). Version **1.9.0** brings the same Liquid Glass UI to the **DeepSeek Harness floating panel** (live WebGL2 refraction over the DSH window, Follow-Host / Light / Dark themes, Liquid / Frosted material, server-side preference storage with automatic migration, IM Assistant forwarding intact). Version **1.8.0** redesigned the interface with a real **WebGL2 refraction & damped-spring physics engine** (adapted from `liquidglass.onemorethink.dev`, MIT): segmented lens controls, spring-animated switches & checkboxes, a pill search bar with a budding droplet clear control, translucent Light / Dark themes plus a Frosted Glass mode, and responsive layouts that switch seamlessly from compact side-pane sheets (`< 780px`) to a **Global Split Workbench (`>= 780px`)** with inline sandboxed HTML/SVG/PDF/Markdown previews. For **Antigravity**, session-scoped `brain/<uuid>` folders collapse into a single `Antigravity Artifacts` root, internal `scratch` / `tempmediaStorage` noise is filtered out, `hooks.json` covers `apply_edits`, `create_pdf`, exports, image generation, and `Stop`, `activity.json` changes trigger immediate cache invalidation, and agents can register highlighted outputs with `present_deliverable`, attach multiple deliverables to the next chat turn, or trigger AI `Summarize` / `Review` / `New chat` actions.

Earlier capabilities remain intact across platforms: automatic file categories with custom extension/filename rules, automatically discovered and manually editable collection folders stored atomically in `organizer.json`, full UI preference persistence in `ui-prefs.json`, drag-to-select batch OS trash (`trash`) with heart bubbles, exclusive collision-safe inline rename tracked in `renames.json`, eight-handle floating resize, offline local timezone clock, optional approximate-IP Open-Meteo weather (non-commercial free API terms apply), first-100 batched row rendering, and bilingual Chinese/English localization.

Supports Windows, macOS, and Linux (Node.js **18.17.0+**). Multi-platform unit and integration suites (`npm test`, `npm run test:all`) run across all three OSes in CI, and the `1.8.0` WebGL2 Liquid Glass UI and Desktop/Antigravity bundles have been verified live in Chromium on Windows. Install prebuilt `.tgz`, `.vsix`, and `.mcpb` bundles from [GitHub Releases](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest) alongside [INSTALL.md](./INSTALL.md) and [docs/MULTI_PLATFORM.md](./docs/MULTI_PLATFORM.md).

## License

MIT — includes adapted WebGL2 & spring-physics Liquid Glass UI primitives from [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/docs) (MIT).
