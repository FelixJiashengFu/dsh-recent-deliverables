# 安装 · Install 1.11.0

给 **DeepSeek Harness Desktop / Web 插件系统** 及多平台客户端（Antigravity、Claude、Qoder、VS Code / Cursor、独立桌面端）使用。支持 Windows、macOS 与 Linux；需要宿主 Node.js 18.17.0+。插件依赖 `trash` 调用系统废纸篓 / 回收站，安装时需要获取 npm 依赖。

> 如需在 **Antigravity / Claude Desktop / Qoder / VS Code / 独立桌面悬浮窗** 上安装 `recent-deliverables`（含 `.mcpb`、`.vsix` 与 Antigravity 插件），请优先查看 [多平台适配指南](./docs/MULTI_PLATFORM.md)。

## 从 npm 安装或升级 DSH 插件

现行包是 [dsh-recent-deliverables](https://www.npmjs.com/package/dsh-recent-deliverables)。如果使用其他配置，请把以下命令中的 `desktop` 换成自己的 profile 名称。

```bash
dsh plugin --profile desktop add dsh-recent-deliverables@latest --ignore-scripts
```

需要复现这个版本时，将 `@latest` 改为 `@1.11.0`。升级完成后完全退出并重新打开 DSH。

### 迁移旧包

仅当 DSH 插件列表中仍有 `@jiashengfu/dsh-recent-deliverables` 时，先运行下方命令移除旧条目，再执行上方安装命令。已使用无作用域包名的用户可直接升级。保留原有的 `recent-deliverables` 数据目录。

```bash
dsh plugin --profile desktop remove @jiashengfu/dsh-recent-deliverables
```

## 从发布包安装（DeepSeek Harness）

从 [GitHub Releases](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest) 下载 `dsh-recent-deliverables-1.11.0.tgz`（同页也提供 IDE 用的 `recent-deliverables-1.11.0.vsix` 与 Claude Desktop 用的 `recent-deliverables.mcpb`）。若 npm 未同步最新版，直接使用对应的 Release 发布包即可。

**方式 A：DSH CLI 安装压缩包**

将示例中的路径替换成自己下载的文件路径：

macOS / Linux：

```bash
dsh plugin --profile desktop add 'dsh-recent-deliverables@file:/绝对路径/dsh-recent-deliverables-1.11.0.tgz' --ignore-scripts --registry=https://registry.npmjs.org/
```

Windows PowerShell：

```powershell
dsh plugin --profile desktop add 'dsh-recent-deliverables@file:C:/Users/你的用户名/Downloads/dsh-recent-deliverables-1.11.0.tgz' --ignore-scripts --registry=https://registry.npmjs.org/
```

桌面版的 CLI 可能需要使用应用内附带的 `dsh` 可执行文件。`--profile desktop` 换成当前使用的 profile。

**方式 B：解压成本地目录，在图形界面添加**

1. 把 tgz 解压到一个固定目录；里面的 `package/` 文件夹包含 `package.json`，可以改名为 `dsh-recent-deliverables`。
2. 在该文件夹打开终端 / PowerShell，先运行 `npm install --omit=dev --ignore-scripts`，安装依赖。
3. DSH → 设置 → 插件 → 添加插件，在输入框中填这个**包含 package.json 的文件夹的绝对路径**。例如 macOS 的 `/Users/你的用户名/Plugins/dsh-recent-deliverables`，或 Windows 的 `C:\Users\你的用户名\Plugins\dsh-recent-deliverables`。
4. 安装源可以保留 npm 官方源；它用于获取依赖，本地目录不用改成自定义源。
5. **完全退出，再重新打开 DSH。**

本地目录方式会链接到源目录，安装后请保留该文件夹。若通过 CLI 链接目录，使用显式包名与 link 形式，避免已有依赖规格干扰：

```bash
dsh plugin --profile desktop add 'dsh-recent-deliverables@link:/绝对路径/dsh-recent-deliverables' --ignore-scripts --registry=https://registry.npmjs.org/
```

## 验证升级

- 设置 → 插件中版本为 **1.11.0**，页面右上角或宿主侧边栏 / 独立工作台出现成品界面。
- 所有版本（含 DSH 悬浮面板）都支持 **Apple Liquid Glass（WebGL2 折射与弹簧物理）**；DSH 里点左上角头像 → 「外观与语言」可选 **跟随宿主 / 浅色 / 深色** 与 **液态玻璃 / 轻磨砂**，外观与浮窗位置、大小保存到 DSH 数据目录的 `recent-deliverables/ui-prefs.json`；从 1.8.x 升级时原有设置（位置、尺寸、头像、语言等）自动迁移。
- 展开后有「按分类 / 按目录」和「编辑分类与目录」；编辑会打开独立的圆角胶囊面板，设置在保存后生效。
- 缩窄浮窗时，长文件名、说明和元信息会完整换行，「交付」标签保持横排。
- 小垃圾桶居中，点击后才冒出几颗爱心泡泡；按住向下拖时，操作栏在原位切换，列表不会下跳。点「移到废纸篓」执行批量整理。
- 单击文件名预览，双击或按 F2 改名。Enter 保存、Esc 取消。同名时会提示。
- 搜索框右侧有书签按钮，可保存 `ext:pdf -草稿`，重启后可从书签菜单调用。打开 CSV 或 TSV 可在预览中筛选数据行。
- 展开浮窗后，四边和四角可以拖动缩放；刷新或收成胶囊再展开会记住宽高。双击边缘 / 角落，或在设置中点「恢复默认大小」。
- 开启的时间和天气会在标题栏右侧横向一排显示。
- 点左上角头像，在「外观与语言」中分别开关文件时间、当前时钟和自动天气；语言和头像仍可自定义。时钟和天气默认关闭，开启后显示在展开浮窗的顶部。天气按 DSH 所在电脑公网 IP 估算城市，不要求手填；设置中可查看识别的城市。
- Windows 的删除进入系统回收站，Mac 进入废纸篓。清空前可恢复，清空后才释放磁盘空间。
- 「转发到 IM 助理」需要另装 `@michengai/dsh-im-connect` 并绑定聊天，其余功能独立使用。

## 卸载

DSH 设置 → 插件 → `dsh-recent-deliverables` → 卸载；或 `dsh plugin --profile desktop remove dsh-recent-deliverables`。卸载插件不会删除成品文件。通过本地链接安装的，卸载后可移除插件源目录。

## English

To update DSH, run `dsh plugin --profile desktop add dsh-recent-deliverables@latest --ignore-scripts` and restart DSH. If the deprecated `@jiashengfu/dsh-recent-deliverables` is still installed, remove that entry first with the migration command above. Keep the plugin data folder.

Download `dsh-recent-deliverables-1.11.0.tgz` (or `recent-deliverables-1.11.0.vsix` / `recent-deliverables.mcpb` for VS Code-compatible IDEs and Claude Desktop) from [Releases](https://github.com/FelixJiashengFu/dsh-recent-deliverables/releases/latest). For Antigravity, Claude, Qoder, VS Code, and Standalone Desktop setup instructions, see [docs/MULTI_PLATFORM.md](./docs/MULTI_PLATFORM.md). Install the DSH package with the DSH CLI using the explicit `dsh-recent-deliverables@file:/absolute/path/dsh-recent-deliverables-1.11.0.tgz` spec above.

For a local directory install, extract the package into a permanent folder, run `npm install --omit=dev --ignore-scripts` there, then add that folder's absolute path in DSH Settings → Plugins. Keep the folder in place. Fully quit and reopen DSH after upgrading.

Windows and macOS are supported; core CI tests run on both and Linux. The runtime uses the `trash` package's platform helpers and requires Node.js 18.17.0 or newer.
