window.__ModuleLoader__.load({id:'dsh-recent-deliverables',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var oi=Object.create;var _n=Object.defineProperty;var si=Object.getOwnPropertyDescriptor;var ii=Object.getOwnPropertyNames;var li=Object.getPrototypeOf,di=Object.prototype.hasOwnProperty;var ci=(t,e)=>{for(var n in e)_n(t,n,{get:e[n],enumerable:!0})},vo=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of ii(e))!di.call(t,o)&&o!==n&&_n(t,o,{get:()=>e[o],enumerable:!(i=si(e,o))||i.enumerable});return t};var yo=(t,e,n)=>(n=t!=null?oi(li(t)):{},vo(e||!t||!t.__esModule?_n(n,"default",{value:t,enumerable:!0}):n,t)),ui=t=>vo(_n({},"__esModule",{value:!0}),t);var Pl={};ci(Pl,{apply:()=>Rl,inject:()=>Ll});module.exports=ui(Pl);var $n=yo(require("react"),1);var ko=["\u{1F431}","\u{1F436}","\u{1F430}","\u{1F98A}","\u{1F43C}","\u{1F916}","\u{1F984}","\u{1F438}"];var Xn=["image/png","image/jpeg","image/webp","image/gif"],An={pdf:"PDF",web:"HTML",doc:"DOC",sheet:"XLS",slide:"PPT",image:"IMG",text:"TXT",media:"AV",archive:"ZIP",other:"FILE"},Fr={pdf:"#e05a3f",web:"#3291ff",doc:"#4f7df3",sheet:"#2da468",slide:"#d9822b",image:"#8f67e8",text:"#6d7482",media:"#d14d8b",archive:"#9d8052",other:"#7e8592"},Vn=["pdf","web","doc","sheet","slide","image","text","media","archive","other"],wn={en:{"organizer.title":"Categories & folders","organizer.subtitle":"Automatically collected. Personally organized.","organizer.categories":"Categories","organizer.directories":"Folders","organizer.edit":"Edit categories and folders","organizer.autoOn":"Auto discovery on","organizer.loading":"Reading organizer settings\u2026","organizer.loadError":"Could not read organizer settings. Try again.","organizer.autoCategories":"Automatic types, with your own rules","organizer.categoryHint":"Files are grouped by type. Categories appear when they contain files. Rename, reorder or hide them, or add your own rules.","organizer.categoryName":"Category name","organizer.showCategory":"Show category","organizer.show":"Show","organizer.automatic":"Auto detected","organizer.custom":"Custom rule","organizer.up":"Move up","organizer.down":"Move down","organizer.extensions":"Extensions (comma separated)","organizer.contains":"Filename contains","organizer.removeCategory":"Remove this category rule","organizer.newCategory":"My PDFs","organizer.addCategory":"Add a custom category","organizer.autoDirectories":"Workspaces and session folders, discovered","organizer.directoryHint":"Follows discovered workspaces and folders automatically. Set display names, change the order, pause collection or add a folder.","organizer.directoryName":"Folder display name","organizer.manual":"Manually added","organizer.unavailable":"Unavailable for now","organizer.parentDisabled":"Parent folder is paused","organizer.collect":"Collect","organizer.removeDirectory":"Remove from collection","organizer.noDirectories":"No folders discovered yet. You can add one.","organizer.addDirectory":"Add a folder to collect","organizer.directoryPath":"Absolute folder path on this computer","organizer.directoryPlaceholder":"For example /Users/you/Projects or C:\\Projects","organizer.add":"Add","organizer.filesSafe":"These settings change collection and display names. Your original files and folders stay in place.","organizer.conflict":"Settings changed elsewhere. Reload them before saving your edits.","organizer.directoryError":"Could not read folder: {path}. Check the path and access permissions.","organizer.ruleError":"Enter a category name and at least one extension or filename keyword.","organizer.saveError":"Could not save. Your edits are still here. Try again.","organizer.reload":"Reload settings","organizer.saving":"Saving\u2026","organizer.unsaved":"Unsaved changes","organizer.autoHint":"Auto discovery stays on","organizer.reset":"Reset to automatic","organizer.cancel":"Cancel","organizer.save":"Save settings","organizer.saved":"Categories and folders updated","organizer.allDirectories":"All folders","organizer.filterTypes":"By category","organizer.filterDirectories":"By folder","resize.title":"Resize panel","resize.hint":"Drag any edge or corner \xB7 arrow keys adjust \xB7 double-click or Home resets size","resize.reset":"Reset panel size","resize.settings":"Panel size","resize.settingsHint":"Drag all four edges or corners. Size is saved on this device.","resize.n":"Top edge","resize.s":"Bottom edge","resize.w":"Left edge","resize.e":"Right edge","resize.nw":"Top-left corner","resize.ne":"Top-right corner","resize.sw":"Bottom-left corner","resize.se":"Bottom-right corner","settings.clock":"Current local time","settings.clockShow":"Show clock","settings.clockHide":"Hide clock","settings.clockHint":"Uses this computer\u2019s timezone. Works offline; independent from file times.","settings.weather":"Automatic weather","settings.weatherShow":"Show weather","settings.weatherHide":"Hide weather","settings.weatherHint":"Estimates this computer\u2019s city from its public IP using ipapi.co, then queries Open-Meteo. No precise device location or file data is sent.","weather.loading":"Finding nearby weather\u2026","weather.unavailable":"Weather is unavailable for now","weather.stale":"previous weather \xB7 refresh unavailable","weather.retry":"Retry weather","weather.auto":"Automatic city","clock.label":"Current time","weather.clear":"Clear","weather.partly":"Partly cloudy","weather.cloudy":"Overcast","weather.fog":"Fog","weather.drizzle":"Drizzle","weather.rain":"Rain","weather.freezing":"Freezing rain","weather.snow":"Snow","weather.showers":"Showers","weather.thunder":"Thunderstorm","weather.unknown":"Weather unavailable","select.allShort":"All","select.trashShort":"Move to trash",select:"Select files","select.cancel":"Cancel selection","select.row":"Select \u2014 {name}","select.count":"{n} selected","select.hint":"Hold the bin and drag down to select files","select.all":"Select all results","select.delete":"Move {n} to trash","select.done":"Moved {n} files to trash","select.partial":"Moved {n}; {failed} could not be moved. Refresh and try again.",rename:"Rename","rename.hint":"Click the name to rename \xB7 Enter to save \xB7 Esc to cancel","rename.input":"New filename \u2014 {name}","rename.done":"Filename updated","rename.exists":"That name already exists. Choose another name.","rename.invalid":"Enter a valid filename with an extension, without path separators.","rename.failed":"Could not rename: {message}","settings.time":"File times","settings.timeShow":"Show times","settings.timeHide":"Hide times","settings.timeHint":"Hide dates and timestamps for a cleaner list.",delete:"Move to trash","delete.busy":"Moving to trash\u2026","delete.done":"Moved to trash \u2661","delete.failed":"Could not move to trash: {message}","delete.changed":"This file changed. Refresh and try again.","delete.missing":"This file is already gone.",more:"Show more","more.count":"Showing {shown} of {total} files","scan.pending":"Collecting all files\u2026","settings.title":"Appearance & language","settings.open":"Customize character and language","settings.back":"Back to files","settings.language":"Language / \u8BED\u8A00","settings.auto":"Follow Host","settings.character":"Your character","settings.characterHint":"Choose a character, enter an emoji, or use your own cartoon image.","settings.default":"Original icon","settings.custom":"Custom emoji or text","settings.customPlaceholder":"For example: \u{1F42F}","settings.upload":"Choose an image","settings.uploadHint":"PNG, JPG, WebP or GIF \xB7 up to 2 MB \xB7 stored locally","settings.reset":"Reset character","settings.imageTooLarge":"Choose an image smaller than 2 MB.","settings.imageInvalid":"This image could not be read. Try PNG, JPG, WebP or GIF.","settings.notSaved":"Applied for now, but settings could not be saved.","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"Click outside to collapse into a capsule.","settings.uploading":"Reading image\u2026",title:"Deliverables",subtitle:"Files you produced most recently","github.star":"Open Recent Deliverables on GitHub, then click Star in the upper right","github.error":"Could not open GitHub. Copy the link and open it in your browser.",search:"Search files","search.clear":"Clear search","settings.theme":"Theme","settings.themeAuto":"Follow Host","settings.themeLight":"Light","settings.themeDark":"Dark","settings.glass":"Glass material","settings.glassLiquid":"Liquid Glass","settings.glassFrosted":"Frosted","settings.glassHint":"Liquid Glass renders live WebGL2 optical refraction and spring physics, or switches cleanly to lightweight frosted glass.","attached.count":"{n} attached to chat","attached.clear":"Clear","attached.toggle":"Attach / detach from chat context","ask.summarize":"Summarize","ask.review":"Review","ask.newChat":"New chat","ask.sentNewChat":"Started a new background conversation","workbench.selectPrompt":"Select a deliverable to preview","workbench.selectHint":"Click any PDF, webpage, image, or text file on the left to inspect it in full Liquid Glass clarity.","workbench.inspector":"Preview & Actions","filter.all":"All","filter.present":"Delivered","kind.pdf":"PDF","kind.web":"Web page","kind.doc":"Document","kind.sheet":"Spreadsheet","kind.slide":"Slides","kind.image":"Image","kind.text":"Text","kind.media":"Media","kind.archive":"Archive","kind.other":"File","origin.present":"Delivered","origin.file":"File","empty.title":"No deliverables yet","empty.hint":"Files your agent writes into a workspace show up here.","empty.filtered":"Nothing matches this filter.",loading:"Collecting deliverables\u2026","error.title":"Could not load deliverables",retry:"Retry",refresh:"Refresh",collapse:"Collapse",expand:"Show deliverables",preview:"Preview",open:"Open in default app",reveal:"Reveal in file manager",openInHost:"Open in Antigravity",attachToChat:"Attach to chat context",askAgent:"Ask agent about this file",attachedToChat:"Attached to next chat message",sentToAgent:"Sent to conversation",newTab:"Open in a new tab",copyPath:"Copy path",copied:"Path copied",copyText:"Copy text",copiedText:"Text copied",previewLoading:"Loading preview\u2026",previewTooLarge:"This file ({size}) is too large for inline preview. Open it with the host or system app.",previewCode:"Source",previewRendered:"Rendered",close:"Close",noPreview:"This file type has no inline preview. Open it in its own app instead.","toast.openFailed":"Could not open: {message}","toast.desktopUnavailable":"This environment cannot open files on the desktop","toast.notFound":"The file is no longer there","day.today":"Today","day.yesterday":"Yesterday","day.daysAgo":"{n} days ago","time.justNow":"just now","time.minutesAgo":"{n} min ago","footer.count":"{n} files","footer.roots":"{n} folders","footer.updated":"updated {time}","footer.loading":"scanning\u2026",dragHint:"Drag to move \xB7 double-click to reset",layoutToggle:"Switch floating / embedded view",forward:"Forward to IM Assistant","forward.title":"Forward to IM Assistant","forward.pick":"Pick a chat","forward.loading":"Reading IM chats\u2026","forward.error":"Could not read the IM Assistant","forward.empty":"No IM chat is bound yet. Add an account in Settings \u2192 IM Assistant and send it one message first.","forward.hint":"The IM Assistant delivers this file into the chat you pick.","forward.queued":"Handed to the IM Assistant: {title}","forward.copy":"Copy file path","forward.unavailable":"The IM Assistant is not reachable from this page","forward.retry":"Retry","forward.missingTag":"assistant removed","forward.offlineTag":"not connected","forward.remove":"Remove chat","forward.removeConfirm":"Click again to remove","forward.removed":"Chat removed from the IM list","forward.removeFailed":"Could not remove: {message}","forward.accountMissing":"That assistant was removed. Re-add it in Settings \u2192 IM Assistant first.","forward.accountOffline":"That assistant is not connected. Fix it in Settings \u2192 IM Assistant first.","forward.addHint":"New chats appear only after you message the assistant there.","kind.dm":"Direct message","kind.group":"Group","platform.weixin":"WeChat","platform.wecom":"WeCom","platform.qq":"QQ","platform.feishu":"Feishu","platform.lark":"Lark","platform.dingtalk":"DingTalk","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack","filter.pinned":"Pinned","filter.allDirs":"All folders","group.pinned":"Pinned",pin:"Pin",unpin:"Unpin","pinned.done":"Pinned to top","unpinned.done":"Unpinned","sort.label":"Sort","sort.newest":"Newest","sort.oldest":"Oldest","sort.name":"Name A\u2013Z","sort.size":"Largest","sort.kind":"Type","sort.presented":"Delivered first","group.label":"Group","group.day":"Day","group.kind":"Type","group.directory":"Folder","group.none":"None","view.list":"List","view.compact":"Compact","view.grid":"Grid","search.placeholder":"Search files, e.g. ext:pdf -draft","search.saved":"Saved searches","search.loading":"Loading saved searches\u2026","search.unavailable":"Unable to load saved searches. Reopen the panel to retry.","search.save":"Save current search","search.remove":"Remove saved search \u201C{value}\u201D","search.apply":"Search for \u201C{value}\u201D","search.full":"All {n} slots are in use. Remove a search to save another.","search.invalid":"Save a single line of up to {n} characters.","search.hint":"Type a query or try an example. Only searches you save are kept.","search.matches":"{shown} of {total}","search.resetFilters":"Clear search & filters","preview.table":"Table","preview.tree":"Tree","preview.prev":"Previous file","preview.next":"Next file","preview.zoomIn":"Zoom in","preview.zoomOut":"Zoom out","preview.zoomFit":"Fit","preview.truncated":"First 500 rows only","preview.truncatedColumns":"First 100 columns only","preview.partial":"Partial preview","preview.filterRows":"Filter rows","preview.clearFilter":"Clear row filter","preview.rowCount":"{shown} of {total} rows \xB7 {columns} cols","preview.noRows":"No matching rows","menu.more":"More actions","menu.copyName":"Copy filename","menu.copyMarkdown":"Copy Markdown link",copiedName:"Filename copied",copiedMarkdown:"Markdown link copied","meta.tags":"Tags","meta.tagsPlaceholder":"Add tag, Enter","meta.note":"Note","meta.notePlaceholder":"Add a short note for this deliverable\u2026","meta.save":"Save note","meta.saved":"Metadata saved","palette.title":"Command Palette","palette.placeholder":"Jump to file or run a command\u2026","palette.open":"Commands (\u2318K)","palette.empty":"No matching files or commands","palette.sectionActions":"Commands","palette.sectionFiles":"Files","palette.toggleTheme":"Cycle theme (Auto / Light / Dark)","palette.toggleGlass":"Toggle Liquid / Frosted glass","palette.toggleLang":"Switch language (EN / \u4E2D\u6587)","palette.openOrganizer":"Edit categories & folders","palette.openSettings":"Open appearance & settings","palette.openTools":"Duplicates, History & Diagnostics","palette.refresh":"Force refresh file list","tools.title":"Workspace Tools","tools.subtitle":"Find duplicates, undo renames, and inspect health","tools.open":"Tools & Diagnostics","tools.duplicates":"Duplicates","tools.history":"History","tools.diagnostics":"Diagnostics","tools.scanDup":"Scan duplicates","tools.dupEmpty":"No exact duplicate files detected.","tools.dupSummary":"{groups} duplicate groups \xB7 {waste} reclaimable","tools.dupSummaryOne":"{groups} duplicate group \xB7 {waste} reclaimable","tools.keep":"Keep","tools.keepHint":"Prefers pinned, delivered & original names","tools.trashDup":"Trash copy","footer.countOne":"{n} file","footer.rootsOne":"{n} folder","palette.hint":"\u2191\u2193 Navigate \xB7 Enter Open \xB7 Esc Close","tools.historyEmpty":"No recent rename or trash events yet.","tools.undo":"Undo","tools.undone":"Undone","tools.undoDone":"Filename restored","tools.renamed":"Renamed","tools.trashed":"Trashed","tools.copyDiag":"Copy diagnostics JSON","tools.diagCopied":"Diagnostics copied","tools.trashBackend":"Trash backend","tools.rootsOk":"Tracked roots","tools.stores":"Data stores","organizer.discardConfirm":"Discard unsaved category and folder changes?","split.resize":"Resize preview split","select.hiddenCleared":"Cleared {n} off-filter selections so hidden files are never trashed","error.connect":"Could not connect to host","delete.confirmBatch":"Move {n} visible files to the OS trash? (Recoverable)"},zh:{"organizer.title":"\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.subtitle":"\u81EA\u52A8\u6536\u96C6\uFF0C\u4E5F\u6309\u4F60\u7684\u4E60\u60EF\u6574\u7406","organizer.categories":"\u5206\u7C7B","organizer.directories":"\u76EE\u5F55","organizer.edit":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.autoOn":"\u81EA\u52A8\u8BC6\u522B\u4E2D","organizer.loading":"\u6B63\u5728\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u2026","organizer.loadError":"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.autoCategories":"\u7C7B\u578B\u81EA\u52A8\u5F52\u7C7B\uFF0C\u89C4\u5219\u7531\u4F60\u8865\u5145","organizer.categoryHint":"\u65B0\u6587\u4EF6\u81EA\u52A8\u6309\u7C7B\u578B\u5F52\u7C7B\u3002\u6709\u6587\u4EF6\u7684\u5206\u7C7B\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1B\u4F60\u53EF\u4EE5\u6539\u540D\u3001\u6392\u5E8F\u3001\u9690\u85CF\uFF0C\u4E5F\u53EF\u4EE5\u6DFB\u52A0\u81EA\u5DF1\u7684\u89C4\u5219\u3002","organizer.categoryName":"\u5206\u7C7B\u540D\u79F0","organizer.showCategory":"\u663E\u793A\u5206\u7C7B","organizer.show":"\u663E\u793A","organizer.automatic":"\u81EA\u52A8\u8BC6\u522B","organizer.custom":"\u81EA\u5B9A\u4E49\u89C4\u5219","organizer.up":"\u4E0A\u79FB","organizer.down":"\u4E0B\u79FB","organizer.extensions":"\u6269\u5C55\u540D\uFF08\u9017\u53F7\u5206\u9694\uFF09","organizer.contains":"\u6587\u4EF6\u540D\u5305\u542B","organizer.removeCategory":"\u79FB\u9664\u8FD9\u6761\u5206\u7C7B\u89C4\u5219","organizer.newCategory":"\u6211\u7684 PDF","organizer.addCategory":"\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5206\u7C7B","organizer.autoDirectories":"\u81EA\u52A8\u53D1\u73B0\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u76EE\u5F55","organizer.directoryHint":"\u81EA\u52A8\u8DDF\u968F\u5DE5\u4F5C\u533A\u548C\u5DF2\u8BB0\u5F55\u76EE\u5F55\u3002\u4F60\u53EF\u4EE5\u6539\u663E\u793A\u540D\u79F0\u3001\u8C03\u6574\u987A\u5E8F\u3001\u6682\u505C\u6536\u96C6\uFF0C\u6216\u8865\u5145\u4E00\u4E2A\u76EE\u5F55\u3002","organizer.directoryName":"\u76EE\u5F55\u663E\u793A\u540D\u79F0","organizer.manual":"\u624B\u52A8\u6DFB\u52A0","organizer.unavailable":"\u6682\u65F6\u4E0D\u53EF\u7528","organizer.parentDisabled":"\u4E0A\u7EA7\u76EE\u5F55\u5DF2\u6682\u505C\u6536\u96C6","organizer.collect":"\u6536\u96C6","organizer.removeDirectory":"\u79FB\u51FA\u6536\u96C6\u8303\u56F4","organizer.noDirectories":"\u8FD8\u6CA1\u6709\u53D1\u73B0\u76EE\u5F55\uFF0C\u53EF\u4EE5\u5148\u6DFB\u52A0\u4E00\u4E2A\u3002","organizer.addDirectory":"\u8865\u5145\u6536\u96C6\u76EE\u5F55","organizer.directoryPath":"\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84","organizer.directoryPlaceholder":"\u4F8B\u5982 /Users/\u4F60/\u9879\u76EE \u6216 C:\\\u9879\u76EE","organizer.add":"\u6DFB\u52A0","organizer.filesSafe":"\u8FD9\u91CC\u53EA\u8C03\u6574\u9762\u677F\u7684\u6536\u96C6\u8303\u56F4\u548C\u663E\u793A\u540D\u79F0\uFF0C\u539F\u6587\u4EF6\u4E0E\u76EE\u5F55\u4FDD\u6301\u539F\u6837\u3002","organizer.conflict":"\u8BBE\u7F6E\u5DF2\u5728\u53E6\u4E00\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF0C\u518D\u4FDD\u5B58\u4F60\u7684\u4FEE\u6539\u3002","organizer.directoryError":"\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\uFF1A{path}\u3002\u8BF7\u68C0\u67E5\u8DEF\u5F84\u548C\u8BBF\u95EE\u6743\u9650\u3002","organizer.ruleError":"\u8BF7\u586B\u5199\u5206\u7C7B\u540D\u79F0\uFF0C\u4EE5\u53CA\u6269\u5C55\u540D\u6216\u6587\u4EF6\u540D\u5173\u952E\u8BCD\u3002","organizer.saveError":"\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\uFF0C\u4FEE\u6539\u4ECD\u5728\u8FD9\u91CC\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.reload":"\u91CD\u65B0\u8BFB\u53D6","organizer.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","organizer.unsaved":"\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","organizer.autoHint":"\u81EA\u52A8\u8BC6\u522B\u6301\u7EED\u5F00\u542F","organizer.reset":"\u6062\u590D\u81EA\u52A8\u8BBE\u7F6E","organizer.cancel":"\u53D6\u6D88","organizer.save":"\u4FDD\u5B58\u8BBE\u7F6E","organizer.saved":"\u5206\u7C7B\u4E0E\u76EE\u5F55\u5DF2\u66F4\u65B0","organizer.allDirectories":"\u5168\u90E8\u76EE\u5F55","organizer.filterTypes":"\u6309\u5206\u7C7B","organizer.filterDirectories":"\u6309\u76EE\u5F55","resize.title":"\u8C03\u6574\u6D6E\u7A97\u5927\u5C0F","resize.hint":"\u62D6\u52A8\u8FB9\u7F18\u6216\u89D2\u843D\u8C03\u6574 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u6216 Home \u6062\u590D\u5C3A\u5BF8","resize.reset":"\u6062\u590D\u9ED8\u8BA4\u5927\u5C0F","resize.settings":"\u6D6E\u7A97\u5927\u5C0F","resize.settingsHint":"\u56DB\u8FB9\u548C\u56DB\u89D2\u90FD\u53EF\u4EE5\u62D6\u52A8\uFF0C\u5BBD\u9AD8\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002","resize.n":"\u4E0A\u8FB9","resize.s":"\u4E0B\u8FB9","resize.w":"\u5DE6\u8FB9","resize.e":"\u53F3\u8FB9","resize.nw":"\u5DE6\u4E0A\u89D2","resize.ne":"\u53F3\u4E0A\u89D2","resize.sw":"\u5DE6\u4E0B\u89D2","resize.se":"\u53F3\u4E0B\u89D2","settings.clock":"\u5F53\u524D\u6240\u5728\u5730\u65F6\u95F4","settings.clockShow":"\u663E\u793A\u65F6\u949F","settings.clockHide":"\u4E0D\u663E\u793A\u65F6\u949F","settings.clockHint":"\u8DDF\u968F\u8FD9\u53F0\u7535\u8111\u7684\u65F6\u533A\uFF0C\u79BB\u7EBF\u4E5F\u53EF\u663E\u793A\uFF0C\u4E0E\u6587\u4EF6\u65F6\u95F4\u5206\u5F00\u8BBE\u7F6E\u3002","settings.weather":"\u81EA\u52A8\u5929\u6C14","settings.weatherShow":"\u663E\u793A\u5929\u6C14","settings.weatherHide":"\u4E0D\u663E\u793A\u5929\u6C14","settings.weatherHint":"\u901A\u8FC7 ipapi.co \u6309\u672C\u673A\u516C\u7F51 IP \u4F30\u7B97\u57CE\u5E02\uFF0C\u518D\u5411 Open-Meteo \u67E5\u8BE2\u5929\u6C14\uFF1B\u4E0D\u8BFB\u53D6\u7CBE\u786E\u5B9A\u4F4D\uFF0C\u4E0D\u53D1\u9001\u6587\u4EF6\u6570\u636E\u3002","weather.loading":"\u6B63\u5728\u8BC6\u522B\u9644\u8FD1\u5929\u6C14\u2026","weather.unavailable":"\u5929\u6C14\u6682\u65F6\u4E0D\u53EF\u7528","weather.stale":"\u4E0A\u6B21\u5929\u6C14\uFF0C\u6682\u65F6\u65E0\u6CD5\u66F4\u65B0","weather.retry":"\u91CD\u8BD5\u5929\u6C14","weather.auto":"\u81EA\u52A8\u8BC6\u522B\u57CE\u5E02","clock.label":"\u5F53\u524D\u65F6\u95F4","weather.clear":"\u6674","weather.partly":"\u591A\u4E91","weather.cloudy":"\u9634","weather.fog":"\u96FE","weather.drizzle":"\u6BDB\u6BDB\u96E8","weather.rain":"\u96E8","weather.freezing":"\u51BB\u96E8","weather.snow":"\u96EA","weather.showers":"\u9635\u96E8","weather.thunder":"\u96F7\u96E8","weather.unknown":"\u5929\u6C14\u672A\u77E5","select.allShort":"\u5168\u9009","select.trashShort":"\u79FB\u5230\u5E9F\u7EB8\u7BD3",select:"\u591A\u9009","select.cancel":"\u53D6\u6D88\u9009\u62E9","select.row":"\u9009\u62E9 \u2014 {name}","select.count":"\u5DF2\u9009 {n} \u4E2A","select.hint":"\u6309\u4F4F\u5C0F\u5783\u573E\u6876\u5411\u4E0B\u62D6\u52A8\uFF0C\u5373\u53EF\u8FDE\u7EED\u9009\u62E9","select.all":"\u5168\u9009\u5F53\u524D\u7ED3\u679C","select.delete":"\u5C06 {n} \u4E2A\u79FB\u5230\u5E9F\u7EB8\u7BD3","select.done":"\u5DF2\u5C06 {n} \u4E2A\u6587\u4EF6\u6536\u8FDB\u5E9F\u7EB8\u7BD3","select.partial":"\u5DF2\u79FB\u8D70 {n} \u4E2A\uFF0C\u53E6\u6709 {failed} \u4E2A\u672A\u6210\u529F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002",rename:"\u91CD\u547D\u540D","rename.hint":"\u70B9\u6587\u4EF6\u540D\u91CD\u547D\u540D \xB7 Enter \u4FDD\u5B58 \xB7 Esc \u53D6\u6D88","rename.input":"\u65B0\u6587\u4EF6\u540D \u2014 {name}","rename.done":"\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","rename.exists":"\u5DF2\u6709\u540C\u540D\u6587\u4EF6\uFF0C\u8BF7\u6362\u4E00\u4E2A\u540D\u5B57\u3002","rename.invalid":"\u8BF7\u8F93\u5165\u6709\u6548\u6587\u4EF6\u540D\uFF0C\u4FDD\u7559\u6269\u5C55\u540D\uFF0C\u4E0D\u8981\u5305\u542B\u8DEF\u5F84\u5206\u9694\u7B26\u3002","rename.failed":"\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}","settings.time":"\u6587\u4EF6\u65F6\u95F4","settings.timeShow":"\u663E\u793A\u65F6\u95F4","settings.timeHide":"\u4E0D\u663E\u793A\u65F6\u95F4","settings.timeHint":"\u9690\u85CF\u65E5\u671F\u3001\u76F8\u5BF9\u65F6\u95F4\u548C\u66F4\u65B0\u65F6\u95F4\uFF0C\u8BA9\u5217\u8868\u66F4\u6E05\u723D\u3002",delete:"\u79FB\u5230\u5E9F\u7EB8\u7BD3","delete.busy":"\u6B63\u5728\u6536\u8FDB\u5E9F\u7EB8\u7BD3\u2026","delete.done":"\u5DF2\u6536\u8FDB\u5E9F\u7EB8\u7BD3 \u2661","delete.failed":"\u79FB\u5230\u5E9F\u7EB8\u7BD3\u5931\u8D25\uFF1A{message}","delete.changed":"\u6587\u4EF6\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u8BD5\u3002","delete.missing":"\u8FD9\u4E2A\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86\u3002",more:"\u7EE7\u7EED\u663E\u793A","more.count":"\u5DF2\u663E\u793A {shown} / {total} \u4E2A\u6587\u4EF6","scan.pending":"\u6B63\u5728\u6536\u96C6\u5168\u90E8\u6587\u4EF6\u2026","settings.title":"\u5916\u89C2\u4E0E\u8BED\u8A00","settings.open":"\u81EA\u5B9A\u4E49\u5361\u901A\u5F62\u8C61\u4E0E\u8BED\u8A00","settings.back":"\u8FD4\u56DE\u6587\u4EF6","settings.language":"\u8BED\u8A00 / Language","settings.auto":"\u8DDF\u968F\u5BBF\u4E3B","settings.character":"\u6211\u7684\u5361\u901A\u5F62\u8C61","settings.characterHint":"\u9009\u62E9\u4E00\u4E2A\u5F62\u8C61\u3001\u8F93\u5165\u8868\u60C5\uFF0C\u6216\u4F7F\u7528\u81EA\u5DF1\u7684\u5361\u901A\u56FE\u7247\u3002","settings.default":"\u539F\u59CB\u56FE\u6807","settings.custom":"\u81EA\u5B9A\u4E49\u8868\u60C5\u6216\u6587\u5B57","settings.customPlaceholder":"\u4F8B\u5982\uFF1A\u{1F42F}","settings.upload":"\u9009\u62E9\u56FE\u7247","settings.uploadHint":"PNG\u3001JPG\u3001WebP \u6216 GIF \xB7 \u6700\u5927 2 MB \xB7 \u4EC5\u4FDD\u5B58\u5728\u672C\u673A","settings.reset":"\u6062\u590D\u539F\u59CB\u56FE\u6807","settings.imageTooLarge":"\u8BF7\u9009\u62E9\u5C0F\u4E8E 2 MB \u7684\u56FE\u7247\u3002","settings.imageInvalid":"\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u5C1D\u8BD5 PNG\u3001JPG\u3001WebP \u6216 GIF\u3002","settings.notSaved":"\u672C\u6B21\u5DF2\u5E94\u7528\uFF0C\u4F46\u672A\u80FD\u4FDD\u5B58\u8FD9\u9879\u8BBE\u7F6E\u3002","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"\u70B9\u51FB\u6D6E\u7A97\u5916\u5373\u53EF\u6536\u6210\u80F6\u56CA\u3002","settings.uploading":"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247\u2026",title:"\u6700\u8FD1\u6210\u54C1",subtitle:"\u6700\u8FD1\u505A\u51FA\u6765\u7684\u6587\u4EF6","github.star":"\u6253\u5F00\u300C\u6700\u8FD1\u6210\u54C1\u300D\u7684 GitHub \u4ED3\u5E93\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u7684 Star \u652F\u6301\u9879\u76EE","github.error":"\u672A\u80FD\u6253\u5F00 GitHub\uFF0C\u8BF7\u590D\u5236\u94FE\u63A5\u5E76\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u3002",search:"\u641C\u7D22\u6587\u4EF6\u540D","search.clear":"\u6E05\u9664\u641C\u7D22","settings.theme":"\u754C\u9762\u5916\u89C2","settings.themeAuto":"\u8DDF\u968F\u5BBF\u4E3B","settings.themeLight":"\u6D45\u8272","settings.themeDark":"\u6DF1\u8272","settings.glass":"\u73BB\u7483\u8D28\u611F","settings.glassLiquid":"\u6DB2\u6001\u73BB\u7483","settings.glassFrosted":"\u8F7B\u78E8\u7802","settings.glassHint":"\u6DB2\u6001\u73BB\u7483\u542F\u7528 WebGL2 \u5B9E\u65F6\u6298\u5C04\u4E0E\u5F39\u7C27\u7269\u7406\uFF1B\u4E5F\u53EF\u968F\u65F6\u5207\u4E3A\u8F7B\u91CF\u78E8\u7802\u73BB\u7483\u3002","attached.count":"\u5DF2\u9644\u52A0 {n} \u4EFD\u5230\u5BF9\u8BDD","attached.clear":"\u6E05\u7A7A","attached.toggle":"\u9644\u52A0\u6216\u53D6\u6D88\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587","ask.summarize":"\u603B\u7ED3","ask.review":"\u5BA1\u9605","ask.newChat":"\u65B0\u5BF9\u8BDD","ask.sentNewChat":"\u5DF2\u5728\u540E\u53F0\u53D1\u8D77\u65B0\u5BF9\u8BDD","workbench.selectPrompt":"\u9009\u62E9\u4E00\u4EFD\u6210\u54C1\u5F00\u59CB\u9884\u89C8","workbench.selectHint":"\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u610F PDF\u3001\u7F51\u9875\u3001\u56FE\u7247\u6216\u6587\u6863\uFF0C\u5373\u53EF\u5728\u53F3\u4FA7\u6DB2\u6001\u73BB\u7483\u5DE5\u4F5C\u533A\u5373\u65F6\u9884\u89C8\u4E0E\u64CD\u4F5C\u3002","workbench.inspector":"\u9884\u89C8\u4E0E\u64CD\u4F5C","filter.all":"\u5168\u90E8","filter.present":"\u4EA4\u4ED8","kind.pdf":"PDF","kind.web":"\u7F51\u9875","kind.doc":"\u6587\u6863","kind.sheet":"\u8868\u683C","kind.slide":"\u6F14\u793A","kind.image":"\u56FE\u7247","kind.text":"\u6587\u672C","kind.media":"\u97F3\u89C6\u9891","kind.archive":"\u538B\u7F29\u5305","kind.other":"\u6587\u4EF6","origin.present":"\u4EA4\u4ED8","origin.file":"\u6587\u4EF6","empty.title":"\u8FD8\u6CA1\u6709\u6210\u54C1","empty.hint":"agent \u5728\u5DE5\u4F5C\u533A\u91CC\u5199\u51FA\u7684\u6587\u4EF6\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","empty.filtered":"\u8FD9\u4E2A\u7B5B\u9009\u4E0B\u6CA1\u6709\u6587\u4EF6\u3002",loading:"\u6B63\u5728\u6574\u7406\u6210\u54C1\u2026","error.title":"\u52A0\u8F7D\u6210\u54C1\u5931\u8D25",retry:"\u91CD\u8BD5",refresh:"\u5237\u65B0",collapse:"\u6536\u8D77",expand:"\u5C55\u5F00\u6700\u8FD1\u6210\u54C1",preview:"\u9884\u89C8",open:"\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00",reveal:"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A",openInHost:"\u5728 Antigravity \u4E2D\u6253\u5F00",attachToChat:"\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587",askAgent:"\u8BA9 Agent \u5904\u7406\u6B64\u6587\u4EF6",attachedToChat:"\u5DF2\u9644\u52A0\u5230\u4E0B\u4E00\u6761\u6D88\u606F\u4E0A\u4E0B\u6587",sentToAgent:"\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD",newTab:"\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236\u8DEF\u5F84",copyText:"\u590D\u5236\u6587\u672C",copiedText:"\u5DF2\u590D\u5236\u6587\u672C",previewLoading:"\u6B63\u5728\u52A0\u8F7D\u9884\u89C8\u2026",previewTooLarge:"\u8BE5\u6587\u4EF6\uFF08{size}\uFF09\u8F83\u5927\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF0C\u8BF7\u5728\u5BBF\u4E3B\u6216\u7CFB\u7EDF\u5E94\u7528\u4E2D\u6253\u5F00\u3002",previewCode:"\u6E90\u7801",previewRendered:"\u6E32\u67D3",close:"\u5173\u95ED",noPreview:"\u8FD9\u79CD\u6587\u4EF6\u6CA1\u6709\u5185\u5D4C\u9884\u89C8\uFF0C\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00\u5427\u3002","toast.openFailed":"\u6253\u5F00\u5931\u8D25\uFF1A{message}","toast.desktopUnavailable":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5728\u684C\u9762\u4E0A\u6253\u5F00\u6587\u4EF6","toast.notFound":"\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86","day.today":"\u4ECA\u5929","day.yesterday":"\u6628\u5929","day.daysAgo":"{n} \u5929\u524D","time.justNow":"\u521A\u521A","time.minutesAgo":"{n} \u5206\u949F\u524D","footer.count":"{n} \u4EF6","footer.roots":"{n} \u4E2A\u76EE\u5F55","footer.updated":"{time} \u66F4\u65B0","footer.loading":"\u626B\u63CF\u4E2D\u2026",dragHint:"\u62D6\u52A8\u53EF\u79FB\u52A8 \xB7 \u53CC\u51FB\u590D\u4F4D",layoutToggle:"\u5207\u6362\u6D6E\u7A97 / \u5E73\u94FA\u6A21\u5F0F",forward:"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.title":"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.pick":"\u9009\u62E9\u804A\u5929","forward.loading":"\u6B63\u5728\u8BFB\u53D6 IM \u804A\u5929\u2026","forward.error":"\u8BFB\u53D6 IM \u52A9\u7406\u5931\u8D25","forward.empty":"\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4EFB\u4F55 IM \u804A\u5929\u3002\u5148\u5230 \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u6DFB\u52A0\u8D26\u53F7\uFF0C\u5E76\u7ED9\u5B83\u53D1\u4E00\u6761\u6D88\u606F\u3002","forward.hint":"\u7531 IM \u52A9\u7406\u628A\u8FD9\u4EFD\u6587\u4EF6\u53D1\u5230\u4F60\u9009\u7684\u804A\u5929\u3002","forward.queued":"\u5DF2\u4EA4\u7ED9 IM \u52A9\u7406\uFF1A{title}","forward.copy":"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","forward.unavailable":"\u5F53\u524D\u9875\u9762\u8FDE\u4E0D\u4E0A IM \u52A9\u7406","forward.retry":"\u91CD\u8BD5","forward.missingTag":"\u52A9\u7406\u5DF2\u79FB\u9664","forward.offlineTag":"\u672A\u8FDE\u63A5","forward.remove":"\u79FB\u9664\u804A\u5929","forward.removeConfirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u79FB\u9664","forward.removed":"\u5DF2\u4ECE IM \u5217\u8868\u79FB\u9664\u8BE5\u804A\u5929","forward.removeFailed":"\u79FB\u9664\u5931\u8D25\uFF1A{message}","forward.accountMissing":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5DF2\u79FB\u9664\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u91CD\u65B0\u6DFB\u52A0\u3002","forward.accountOffline":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5F53\u524D\u672A\u8FDE\u63A5\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u4FEE\u590D\u3002","forward.addHint":"\u65B0\u7684\u804A\u5929\u4E0D\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1A\u5148\u5728\u90A3\u8FB9\u7ED9\u52A9\u624B\u53D1\u4E00\u6761\u6D88\u606F\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6709\u3002","kind.dm":"\u79C1\u804A","kind.group":"\u7FA4\u804A","platform.weixin":"\u5FAE\u4FE1","platform.wecom":"\u4F01\u4E1A\u5FAE\u4FE1","platform.qq":"QQ","platform.feishu":"\u98DE\u4E66","platform.lark":"Lark","platform.dingtalk":"\u9489\u9489","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack","filter.pinned":"\u5DF2\u7F6E\u9876","filter.allDirs":"\u5168\u90E8\u76EE\u5F55","group.pinned":"\u5DF2\u7F6E\u9876",pin:"\u7F6E\u9876",unpin:"\u53D6\u6D88\u7F6E\u9876","pinned.done":"\u5DF2\u7F6E\u9876\u5230\u5217\u8868\u9876\u90E8","unpinned.done":"\u5DF2\u53D6\u6D88\u7F6E\u9876","sort.label":"\u6392\u5E8F","sort.newest":"\u6700\u65B0","sort.oldest":"\u6700\u65E9","sort.name":"\u540D\u79F0 A\u2013Z","sort.size":"\u6700\u5927","sort.kind":"\u7C7B\u578B","sort.presented":"\u4EA4\u4ED8\u4F18\u5148","group.label":"\u5206\u7EC4","group.day":"\u6309\u5929","group.kind":"\u6309\u7C7B\u578B","group.directory":"\u6309\u76EE\u5F55","group.none":"\u4E0D\u5206\u7EC4","view.list":"\u5217\u8868","view.compact":"\u7D27\u51D1","view.grid":"\u7F51\u683C","search.placeholder":"\u641C\u7D22\u6587\u4EF6\uFF0C\u5982 ext:pdf -\u8349\u7A3F","search.saved":"\u5DF2\u4FDD\u5B58\u7684\u641C\u7D22","search.loading":"\u6B63\u5728\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u641C\u7D22\u2026","search.unavailable":"\u672A\u80FD\u8BFB\u53D6\u5DF2\u4FDD\u5B58\u7684\u641C\u7D22\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u9762\u677F\u540E\u518D\u8BD5\u3002","search.save":"\u4FDD\u5B58\u5F53\u524D\u641C\u7D22","search.remove":"\u79FB\u9664\u5DF2\u4FDD\u5B58\u7684\u641C\u7D22\u201C{value}\u201D","search.apply":"\u641C\u7D22\u201C{value}\u201D","search.full":"\u5DF2\u4FDD\u5B58 {n} \u6761\u641C\u7D22\uFF0C\u79FB\u9664\u4E00\u6761\u540E\u53EF\u7EE7\u7EED\u4FDD\u5B58\u3002","search.invalid":"\u8BF7\u4F7F\u7528\u4E0D\u8D85\u8FC7 {n} \u4E2A\u5B57\u7B26\u7684\u5355\u884C\u641C\u7D22\u6761\u4EF6\u3002","search.hint":"\u8F93\u5165\u641C\u7D22\u6761\u4EF6\u6216\u8BD5\u8BD5\u4E0B\u65B9\u793A\u4F8B\u3002\u53EA\u6709\u624B\u52A8\u4FDD\u5B58\u7684\u641C\u7D22\u624D\u4F1A\u4FDD\u7559\u3002","search.matches":"{shown} / {total}","search.resetFilters":"\u6E05\u7A7A\u641C\u7D22\u4E0E\u7B5B\u9009","preview.table":"\u8868\u683C","preview.tree":"\u6811\u5F62","preview.prev":"\u4E0A\u4E00\u4EFD\u6587\u4EF6","preview.next":"\u4E0B\u4E00\u4EFD\u6587\u4EF6","preview.zoomIn":"\u653E\u5927","preview.zoomOut":"\u7F29\u5C0F","preview.zoomFit":"\u9002\u5E94","preview.truncated":"\u4EC5\u9650\u524D 500 \u884C","preview.truncatedColumns":"\u4EC5\u9650\u524D 100 \u5217","preview.partial":"\u4EC5\u9884\u89C8\u90E8\u5206\u5185\u5BB9","preview.filterRows":"\u7B5B\u9009\u8868\u683C\u884C","preview.clearFilter":"\u6E05\u9664\u8868\u683C\u7B5B\u9009","preview.rowCount":"\u663E\u793A {shown} / {total} \u884C \xB7 {columns} \u5217","preview.noRows":"\u6CA1\u6709\u5339\u914D\u7684\u884C","menu.more":"\u66F4\u591A\u64CD\u4F5C","menu.copyName":"\u590D\u5236\u6587\u4EF6\u540D","menu.copyMarkdown":"\u590D\u5236 Markdown \u94FE\u63A5",copiedName:"\u5DF2\u590D\u5236\u6587\u4EF6\u540D",copiedMarkdown:"\u5DF2\u590D\u5236 Markdown \u94FE\u63A5","meta.tags":"\u6807\u7B7E","meta.tagsPlaceholder":"\u8F93\u5165\u6807\u7B7E\u540E\u56DE\u8F66","meta.note":"\u5907\u6CE8","meta.notePlaceholder":"\u7ED9\u8FD9\u4EFD\u6210\u54C1\u5199\u4E00\u53E5\u5907\u6CE8\u2026","meta.save":"\u4FDD\u5B58\u5907\u6CE8","meta.saved":"\u6807\u7B7E\u4E0E\u5907\u6CE8\u5DF2\u4FDD\u5B58","palette.title":"\u547D\u4EE4\u9762\u677F","palette.placeholder":"\u641C\u7D22\u6587\u4EF6\u6216\u6267\u884C\u5FEB\u6377\u547D\u4EE4\u2026","palette.open":"\u547D\u4EE4\u9762\u677F (\u2318K)","palette.empty":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6\u6216\u547D\u4EE4","palette.sectionActions":"\u5FEB\u6377\u547D\u4EE4","palette.sectionFiles":"\u6587\u4EF6\u8DF3\u8F6C","palette.toggleTheme":"\u5207\u6362\u4E3B\u9898\uFF08\u8DDF\u968F / \u6D45\u8272 / \u6DF1\u8272\uFF09","palette.toggleGlass":"\u5207\u6362\u6DB2\u6001\u73BB\u7483 / \u8F7B\u78E8\u7802","palette.toggleLang":"\u5207\u6362\u754C\u9762\u8BED\u8A00\uFF08\u4E2D / EN\uFF09","palette.openOrganizer":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","palette.openSettings":"\u6253\u5F00\u5916\u89C2\u4E0E\u8BBE\u7F6E","palette.openTools":"\u6253\u5F00\u91CD\u590D\u68C0\u6D4B\u3001\u5386\u53F2\u4E0E\u8BCA\u65AD","palette.refresh":"\u5F3A\u5236\u5237\u65B0\u6587\u4EF6\u5217\u8868","tools.title":"\u5DE5\u4F5C\u533A\u5DE5\u5177","tools.subtitle":"\u68C0\u6D4B\u91CD\u590D\u6587\u4EF6\u3001\u64A4\u9500\u91CD\u547D\u540D\u4E0E\u8FD0\u884C\u5065\u5EB7\u8BCA\u65AD","tools.open":"\u5DE5\u5177\u4E0E\u8BCA\u65AD","tools.duplicates":"\u91CD\u590D\u6587\u4EF6","tools.history":"\u64CD\u4F5C\u5386\u53F2","tools.diagnostics":"\u5065\u5EB7\u8BCA\u65AD","tools.scanDup":"\u5F00\u59CB\u68C0\u6D4B\u91CD\u590D\u6587\u4EF6","tools.dupEmpty":"\u672A\u68C0\u6D4B\u5230\u5B8C\u5168\u76F8\u540C\u7684\u91CD\u590D\u6587\u4EF6\u3002","tools.dupSummary":"\u5171 {groups} \u7EC4\u91CD\u590D \xB7 \u53EF\u91CA\u653E\u7EA6 {waste}","tools.dupSummaryOne":"\u5171 {groups} \u7EC4\u91CD\u590D \xB7 \u53EF\u91CA\u653E\u7EA6 {waste}","tools.keep":"\u4FDD\u7559","tools.keepHint":"\u4F18\u5148\u4FDD\u7559\u5DF2\u7F6E\u9876\u3001\u5DF2\u4EA4\u4ED8\u4E0E\u975E\u526F\u672C\u539F\u6587\u4EF6","tools.trashDup":"\u79FB\u5230\u5E9F\u7EB8\u7BD3","footer.countOne":"{n} \u4EF6","footer.rootsOne":"{n} \u4E2A\u76EE\u5F55","palette.hint":"\u2191\u2193 \u9009\u62E9 \xB7 Enter \u6267\u884C \xB7 Esc \u5173\u95ED","tools.historyEmpty":"\u6682\u65E0\u91CD\u547D\u540D\u6216\u5E9F\u7EB8\u7BD3\u64CD\u4F5C\u8BB0\u5F55\u3002","tools.undo":"\u64A4\u9500","tools.undone":"\u5DF2\u64A4\u9500","tools.undoDone":"\u5DF2\u6062\u590D\u539F\u6587\u4EF6\u540D","tools.renamed":"\u91CD\u547D\u540D","tools.trashed":"\u79FB\u5165\u5E9F\u7EB8\u7BD3","tools.copyDiag":"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F JSON","tools.diagCopied":"\u5DF2\u590D\u5236\u8BCA\u65AD\u4FE1\u606F","tools.trashBackend":"\u5E9F\u7EB8\u7BD3\u540E\u7AEF","tools.rootsOk":"\u76D1\u63A7\u76EE\u5F55","tools.stores":"\u5B58\u50A8\u5065\u5EB7","organizer.discardConfirm":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5206\u7C7B\u4E0E\u76EE\u5F55\u4FEE\u6539\uFF1F","split.resize":"\u62D6\u52A8\u8C03\u6574\u5206\u680F\u6BD4\u4F8B","select.hiddenCleared":"\u5DF2\u81EA\u52A8\u6E05\u9664 {n} \u4E2A\u5F53\u524D\u7B5B\u9009\u5916\u7684\u9009\u4E2D\u9879\uFF0C\u907F\u514D\u8BEF\u5220\u9690\u85CF\u6587\u4EF6","error.connect":"\u65E0\u6CD5\u8FDE\u63A5\u5230\u5BBF\u4E3B","delete.confirmBatch":"\u5C06\u5F53\u524D\u53EF\u89C1\u7684 {n} \u4E2A\u6587\u4EF6\u79FB\u5230\u7CFB\u7EDF\u5E9F\u7EB8\u7BD3\uFF1F\uFF08\u53EF\u6062\u590D\uFF09"}};function vn(t){if(typeof t=="string"&&t.trim())return t.trim().toLowerCase().startsWith("zh")?"zh":"en";try{let e=Array.isArray(navigator.languages)&&navigator.languages.length>0?navigator.languages:[navigator.language];return String(e[0]||"en").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Yt(t,e,n){let i=wn[t]||wn.en,o=typeof i[e]=="string"?i[e]:wn.en[e]||e;return n===void 0?o:o.replace(/\{(\w+)\}/g,(s,u)=>u in n?String(n[u]):s)}var jn=`
.rd-root .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
:where([data-glass-host]){position:relative;isolation:isolate}
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}

.rd-root{
  position:fixed;top:var(--dsh-frame-overlay-top,24px);right:16px;z-index:40;
  display:flex;flex-direction:column;align-items:flex-end;gap:8px;
  color-scheme:light;
  font-family:var(--font-sans,var(--dsw-font-family,var(--vscode-font-family,-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif)));
  font-size:12px;line-height:1.45;color:var(--rd-ink);-webkit-font-smoothing:antialiased;
  --rd-bg-base:#eef1f7;
  --rd-ink:#1d1d1f;
  --rd-ink-2:#444854;
  --rd-ink-3:#5f636e;
  --rd-surface:rgba(255,255,255,0.68);
  --rd-surface-strong:rgba(255,255,255,0.86);
  --rd-canvas:rgba(255,255,255,0.48);
  --rd-chip:rgba(255,255,255,0.82);
  --rd-line:rgba(15,23,42,0.09);
  --rd-rim:rgba(255,255,255,0.9);
  --rd-hover:rgba(255,255,255,0.66);
  --rd-accent:#0088ff;
  --rd-accent-2:#3291ff;
  --rd-danger:#ff383c;
  --rd-ease:cubic-bezier(.22,1,.36,1);
  --rd-spring:cubic-bezier(.34,1.56,.64,1);
  --rd-spring:linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1);
  --rd-open:.26s;
}
@media (prefers-color-scheme:dark){
  .rd-root:not([data-theme="light"]){
    color-scheme:dark;
    --rd-bg-base:#101218;
    --rd-ink:#f5f5f7;
    --rd-ink-2:#b6b8c2;
    --rd-ink-3:#8d8d95;
    --rd-surface:rgba(30,32,40,0.68);
    --rd-surface-strong:rgba(38,40,50,0.84);
    --rd-canvas:rgba(255,255,255,0.06);
    --rd-chip:rgba(255,255,255,0.14);
    --rd-line:rgba(255,255,255,0.13);
    --rd-rim:rgba(255,255,255,0.22);
    --rd-hover:rgba(255,255,255,0.09);
    --rd-accent:#3291ff;
    --rd-accent-2:#5aa9ff;
    --rd-danger:#ff453a;
  }
}
.rd-root[data-theme="dark"], body.vscode-dark .rd-root, body.vscode-high-contrast .rd-root{
  color-scheme:dark;
  --rd-bg-base:#101218;
  --rd-ink:#f5f5f7;
  --rd-ink-2:#b6b8c2;
  --rd-ink-3:#8d8d95;
  --rd-surface:rgba(30,32,40,0.68);
  --rd-surface-strong:rgba(38,40,50,0.84);
  --rd-canvas:rgba(255,255,255,0.06);
  --rd-chip:rgba(255,255,255,0.14);
  --rd-line:rgba(255,255,255,0.13);
  --rd-rim:rgba(255,255,255,0.22);
  --rd-hover:rgba(255,255,255,0.09);
  --rd-accent:#3291ff;
  --rd-accent-2:#5aa9ff;
  --rd-danger:#ff453a;
}

.rd-root[data-layout="embedded"]{
  position:relative;top:auto;right:auto;left:auto;z-index:1;
  width:100%;height:100vh;height:100dvh;align-items:stretch;gap:0;
}
.rd-root[data-layout="embedded"][data-surface="inline"]{
  height:min(540px,var(--rd-inline-max-h,540px));
  max-height:var(--rd-inline-max-h,540px);
}

.rd-panel{
  position:relative;box-sizing:border-box;
  width:var(--rd-panel-width,356px);height:var(--rd-panel-height,auto);
  min-width:min(300px,calc(100vw - 16px));min-height:min(300px,calc(100vh - 16px));
  max-width:calc(100vw - 16px);max-height:var(--rd-panel-max-height,min(68vh,590px));
  display:flex;flex-direction:column;
  background-color:var(--rd-bg-base);
  border:1px solid var(--rd-line);border-radius:24px;
  box-shadow:0 24px 56px -18px rgba(10,16,32,0.34),0 4px 14px -4px rgba(10,16,32,0.12),inset 0 1px 0 var(--rd-rim);
  animation:rd-in var(--rd-open) var(--rd-ease);
}
.rd-root[data-layout="floating"] .rd-panel{
  background:rgba(246,249,255,0.72);
  border:1px solid rgba(255,255,255,0.72);
  backdrop-filter:blur(26px) saturate(185%);
  -webkit-backdrop-filter:blur(26px) saturate(185%);
}
.rd-root[data-layout="floating"][data-theme="dark"] .rd-panel{
  background:rgba(20,23,31,0.70);
  border:1px solid rgba(255,255,255,0.16);
}
.rd-panel-shadow{
  position:absolute;inset:0;border-radius:inherit;z-index:-2;pointer-events:none;
  box-shadow:0 26px 64px -18px rgba(10,16,32,0.36),0 4px 16px -4px rgba(10,16,32,0.14);
}
.rd-root[data-theme="dark"] .rd-panel-shadow{
  box-shadow:0 28px 68px -16px rgba(0,0,0,0.62),0 6px 18px -4px rgba(0,0,0,0.34);
}
.rd-panel-shell{
  container:rd-panel / inline-size;
  position:relative;z-index:1;flex:1;min-height:0;display:flex;flex-direction:column;
  border-radius:inherit;overflow:hidden;
}
.rd-root[data-layout="embedded"] .rd-panel{
  width:100%;height:100%;min-width:0;min-height:0;max-width:none;max-height:none;
  border-radius:0;border:0;box-shadow:none;animation:none;overflow:hidden;
}
.rd-root[data-surface="inline"] .rd-panel{
  border-radius:22px;border:1px solid var(--rd-line);
  box-shadow:0 16px 40px -18px rgba(10,16,32,0.22),inset 0 1px 0 var(--rd-rim);
}

.rd-ambient{
  position:absolute;inset:0;pointer-events:none;z-index:0;
  background:
    radial-gradient(62% 52% at 12% 0%, rgba(50,145,255,0.20), transparent 68%),
    radial-gradient(56% 48% at 92% 10%, rgba(139,92,246,0.14), transparent 70%),
    radial-gradient(50% 42% at 62% 96%, rgba(14,165,233,0.12), transparent 68%);
}
.rd-root[data-layout="floating"] .rd-ambient{opacity:0.55}
.rd-root[data-theme="dark"] .rd-ambient, body.vscode-dark .rd-ambient, body.vscode-high-contrast .rd-ambient{
  background:
    radial-gradient(64% 52% at 12% 0%, rgba(50,145,255,0.22), transparent 70%),
    radial-gradient(58% 50% at 92% 8%, rgba(124,92,255,0.16), transparent 72%),
    radial-gradient(48% 42% at 64% 96%, rgba(14,165,233,0.11), transparent 70%);
}
.rd-panel-body{
  position:relative;z-index:1;flex:1;min-height:0;display:flex;flex-direction:column;
}

/* Header */
.rd-head{
  display:flex;align-items:center;gap:10px;padding:12px 13px 10px;
  cursor:grab;touch-action:none;user-select:none;
}
.rd-root[data-layout="embedded"] .rd-head{cursor:default}
.rd-root[data-dragging="true"] .rd-head,.rd-root[data-dragging="true"] .rd-pill{cursor:grabbing}
.rd-root[data-dragging="true"]{animation:none}
.rd-root,.rd-root *{-webkit-app-region:no-drag}

.rd-mark:not(mark){
  flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;
  color:#fff;
  background:linear-gradient(145deg,#5ac8fa,#3291ff 58%,#0b5ed7);
  box-shadow:0 4px 12px -4px rgba(50,145,255,0.55),inset 0 1px 0 rgba(255,255,255,0.5);
}
.rd-mark-button{border:0;padding:0;cursor:pointer;font:inherit;overflow:hidden;transition:transform .2s var(--rd-ease),box-shadow .2s var(--rd-ease)}
.rd-mark-button:hover{transform:scale(1.05);box-shadow:0 6px 16px -4px rgba(50,145,255,0.65),0 0 0 2px color-mix(in srgb,var(--rd-accent) 32%,transparent)}
.rd-mark-button:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-avatar-image{width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block}
.rd-avatar-emoji{font-size:19px;line-height:1;overflow:hidden;max-width:100%;text-overflow:ellipsis;white-space:nowrap}

.rd-pill-mark{width:22px;height:22px;border-radius:7px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,#5ac8fa,#3291ff);overflow:hidden;flex:none}
.rd-pill-mark .rd-avatar-emoji{font-size:14px}
.rd-pill-n{font-size:10.5px;font-weight:700;color:var(--rd-accent);font-variant-numeric:tabular-nums}
.rd-fresh{width:6px;height:6px;border-radius:50%;background:var(--rd-accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--rd-accent) 22%,transparent);flex:none}

.rd-heading{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-title{font-size:14.5px;font-weight:650;letter-spacing:-.015em;color:var(--rd-ink);display:flex;align-items:center;gap:6px}
.rd-title-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rd-count{
  flex:none;font-size:10.5px;font-weight:650;font-variant-numeric:tabular-nums;
  color:var(--rd-accent);
  background:color-mix(in srgb,var(--rd-accent) 13%,var(--rd-surface));
  border:1px solid color-mix(in srgb,var(--rd-accent) 20%,transparent);
  border-radius:999px;padding:1px 7px;line-height:1.45;
}
.rd-sub{font-size:10.5px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.rd-head-actions{flex:none;display:flex;align-items:center;gap:3px}
.rd-head .rd-star{
  display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:none;box-sizing:border-box;
  min-height:28px;padding:0 9px;margin-right:3px;border-radius:999px;
  color:var(--rd-ink);background:var(--rd-surface);border:1px solid var(--rd-line);
  font:inherit;font-size:11.5px;font-weight:600;line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer;
}
.rd-star svg{fill:#ffcf54;stroke:#976005;stroke-width:1.5}
.rd-root[data-theme="dark"] .rd-star svg{stroke:#ffcf54}
.rd-head .rd-star:hover{background:var(--rd-surface-strong);border-color:#c98b16}
.rd-head .rd-star:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
@container rd-panel (max-width:460px){
  .rd-star-platform{display:none}
  .rd-head{gap:7px}
  .rd-head .rd-star{padding-inline:7px;margin-right:0}
  .rd-head:has(.rd-now){display:grid;grid-template-columns:auto minmax(0,1fr) auto;row-gap:1px}
  .rd-head:has(.rd-now) .rd-mark-button{grid-area:1 / 1 / 3 / 2}
  .rd-head:has(.rd-now) .rd-sub{display:none}
  .rd-head:has(.rd-now) .rd-head-actions{grid-area:1 / 3 / 3 / 4}
  .rd-head .rd-now{grid-area:2 / 2;justify-self:start;background:none;border:0;min-height:0;padding:0;box-shadow:none}
}
@container rd-panel (max-width:335px){
  .rd-head{gap:5px;padding-inline:9px}
  .rd-head-actions{gap:1px}
}
@container rd-panel (max-width:312px){
  .rd-head .rd-star{width:28px;padding:0}
  .rd-star > span{display:none}
}
.rd-now{
  display:inline-flex;align-items:center;gap:5px;min-height:22px;padding:0 7px;
  border-radius:999px;background:var(--rd-surface);border:1px solid var(--rd-line);
  font-size:10px;color:var(--rd-ink-2);font-variant-numeric:tabular-nums;white-space:nowrap;
  box-shadow:inset 0 1px 0 var(--rd-rim);
}
.rd-now time{font-weight:600;color:var(--rd-ink)}
.rd-weather-emoji{font-size:12px;line-height:14px}
.rd-weather-emoji[data-stale="true"]{opacity:.55}

.rd-icon{
  flex:none;width:28px;height:28px;display:grid;place-items:center;
  border:1px solid transparent;border-radius:999px;background:transparent;
  color:var(--rd-ink-2);cursor:pointer;
  transition:background .18s var(--rd-ease),color .18s var(--rd-ease),transform .18s var(--rd-ease),border-color .18s var(--rd-ease);
}
.rd-icon:hover{background:var(--rd-surface-strong);border-color:var(--rd-line);color:var(--rd-ink)}
.rd-icon:active{transform:scale(0.94)}
.rd-icon:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-icon[data-spinning="true"] svg{animation:rd-spin 1s linear infinite}
.rd-lang{width:auto;min-width:28px;padding:0 7px;font-size:10px;font-weight:700;font-family:inherit}

/* Liquid Glass Button Primitives */
.rd-gbtn{
  position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;
  border-radius:999px;font:inherit;font-weight:600;white-space:nowrap;cursor:pointer;
  user-select:none;outline:none;text-decoration:none;flex:none;
  transition:transform .18s var(--rd-ease),opacity .18s var(--rd-ease),background-color .18s var(--rd-ease);
}
.rd-gbtn:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-gbtn:disabled{opacity:.42;cursor:not-allowed}
.rd-gbtn-xs{height:26px;padding:0 10px;font-size:11px;gap:4px}
.rd-gbtn-sm{height:30px;padding:0 13px;font-size:11.5px;gap:6px}
.rd-gbtn-md{height:36px;padding:0 16px;font-size:12.5px;gap:7px}
.rd-gbtn-clear{
  border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);
  color:var(--rd-ink);
  box-shadow:0 2px 8px rgba(0,0,0,0.06),inset 0 1px 0 var(--rd-rim);
  backdrop-filter:blur(10px);
}
.rd-gbtn-clear:hover:not(:disabled){background:var(--rd-chip)}
.rd-gbtn-clear[data-glass-tone="light"]{color:#1d1d1f}
.rd-gbtn-clear[data-glass-tone="dark"]{color:#f5f5f7}
.rd-gbtn-tinted{
  border:1px solid rgba(255,255,255,0.22);
  background:#0088ff;
  color:#ffffff;
  box-shadow:0 6px 18px -6px rgba(0,136,255,0.55);
}
.rd-gbtn-tinted:hover:not(:disabled){background:#1a94ff}
.rd-gbtn-danger{
  border:1px solid rgba(255,255,255,0.22);
  background:#ff383c;
  color:#ffffff;
  box-shadow:0 6px 18px -6px rgba(255,56,60,0.5);
}
.rd-gbtn-danger:hover:not(:disabled){background:#ff4c50}
.rd-gbtn-pill{
  height:36px;padding:0 13px 0 9px;gap:7px;
  border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);
  color:var(--rd-ink);
  box-shadow:0 12px 30px -12px rgba(10,16,32,0.34),inset 0 1px 0 var(--rd-rim);
  backdrop-filter:blur(14px);
  cursor:grab;touch-action:none;
}
.rd-gbtn-pill[data-glass-tone="light"]{color:#1d1d1f}
.rd-gbtn-pill[data-glass-tone="dark"]{color:#f5f5f7}

/* Liquid Glass Segmented Tabs (powered by GlassLens) */
.rd-gseg{
  position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:2px;
  padding:3px;border-radius:999px;
  background:rgba(15,23,42,0.065);
  border:1px solid rgba(15,23,42,0.05);
}
.rd-root[data-theme="dark"] .rd-gseg, body.vscode-dark .rd-gseg, body.vscode-high-contrast .rd-gseg{
  background:rgba(255,255,255,0.08);
  border-color:rgba(255,255,255,0.08);
}
.rd-gseg-full{display:flex;width:100%}
.rd-gseg-full .rd-gseg-item{flex:1}
.rd-gseg-item{
  position:relative;display:inline-flex;align-items:center;justify-content:center;
  border:0;background:transparent;border-radius:999px;cursor:pointer;
  color:var(--rd-ink-3);font:inherit;font-weight:600;white-space:nowrap;
  user-select:none;outline:none;transition:color .2s var(--rd-ease);
}
.rd-gseg-xs .rd-gseg-item{height:24px;padding:0 10px;font-size:10.5px}
.rd-gseg-sm .rd-gseg-item{height:28px;padding:0 12px;font-size:11px}
.rd-gseg-md .rd-gseg-item{height:32px;padding:0 14px;font-size:11.5px}
.rd-gseg-item:hover:not(:disabled){color:var(--rd-ink)}
.rd-gseg-item.is-selected{color:var(--rd-ink)}
.rd-gseg[data-glass-traveling] .rd-gseg-item.is-selected{color:var(--rd-ink-3)}
.rd-gseg[data-glass-moving] .rd-gseg-item{transition:none}
.rd-gseg-item:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-gseg-hl{
  position:absolute;inset:0;border-radius:999px;
  background:#ffffff;
  box-shadow:0 2px 8px rgba(0,0,0,0.08),0 1px 2px rgba(0,0,0,0.04);
}
.rd-root[data-theme="dark"] .rd-gseg-hl, body.vscode-dark .rd-gseg-hl, body.vscode-high-contrast .rd-gseg-hl{
  background:rgba(255,255,255,0.16);
  box-shadow:0 2px 10px rgba(0,0,0,0.34),inset 0 1px 0 rgba(255,255,255,0.18);
}
.rd-gseg[data-glass-moving] .rd-gseg-hl{opacity:0}
.rd-gseg-label{position:relative;z-index:20;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.rd-gseg-icon{display:inline-flex;align-items:center}
.rd-gseg-count{font-size:9.5px;opacity:.65;font-weight:600}

/* Liquid Glass Search Field with budding droplet */
.rd-search-bar{position:relative;display:flex;align-items:center;gap:6px;min-width:0}
.rd-search-bar .rd-gsearch{flex:1;min-width:0}
.rd-search-bar .rd-gsearch:focus-within{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-search-bar .rd-bookmark{width:34px;height:34px;border-color:var(--rd-line);background:var(--rd-surface)}
.rd-bookmark[aria-expanded="true"],.rd-bookmark[data-saved="true"]{color:var(--rd-accent);background:var(--rd-surface-strong)}
.rd-bookmark[data-saved="true"] svg{fill:currentColor}
.rd-saved{
  box-sizing:border-box;position:absolute;z-index:35;top:calc(100% + 5px);right:0;width:100%;max-width:390px;
  max-height:min(48vh,280px,var(--rd-search-room,180px));overflow:auto;overscroll-behavior:contain;padding:8px;
  background:var(--rd-bg-base);border:1px solid var(--rd-line);border-radius:16px;
  box-shadow:0 12px 32px -8px rgba(10,16,32,.26),inset 0 1px 0 var(--rd-rim);
}
.rd-saved-heading,.rd-query-row,.rd-query-action,.rd-search-examples{display:flex;align-items:center;gap:6px}
.rd-saved-heading{justify-content:space-between;font-weight:650;padding:3px 8px 6px}
.rd-saved-heading span{font-size:10.5px;color:var(--rd-ink-3);font-variant-numeric:tabular-nums}
.rd-search-hint{color:var(--rd-ink-2);font-size:11px;padding:3px 8px 6px}
.rd-query-action{
  flex:1;min-width:0;max-width:100%;padding:7px 8px;border:0;background:transparent;border-radius:9px;
  font:inherit;cursor:pointer;color:var(--rd-ink);text-align:left;
}
.rd-query-action svg{flex:none}
.rd-query-action span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-query-action:hover{background:var(--rd-hover)}
.rd-query-action:focus-visible{outline:2px solid var(--rd-accent);outline-offset:-1px}
.rd-query-action[aria-current="true"],.rd-save-current{font-weight:600;background:var(--rd-surface-strong)}
.rd-save-current{width:100%;margin-bottom:4px}
.rd-query-action[aria-current="true"] svg,.rd-save-current svg{color:var(--rd-accent)}
.rd-search-examples{flex-wrap:wrap;border-top:1px solid var(--rd-line);margin-top:5px;padding:7px 2px 1px}
.rd-gsearch{
  position:relative;display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;
  height:34px;padding:0 12px;border-radius:999px;cursor:text;
  border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);
  color:var(--rd-ink);
  box-shadow:0 2px 10px -4px rgba(10,16,32,0.10),inset 0 1px 0 var(--rd-rim);
  backdrop-filter:blur(10px);
}
.rd-gsearch[data-glass-tone="light"]{color:#1d1d1f}
.rd-gsearch[data-glass-tone="dark"]{color:#f5f5f7}
.rd-gsearch-start{display:inline-flex;flex:none;color:var(--rd-ink-3);pointer-events:none}
.rd-gsearch-input{
  flex:1;min-width:0;height:100%;border:0;background:transparent;color:inherit;
  font:inherit;font-size:12px;font-weight:500;outline:none;padding:0;
}
.rd-gsearch-input::placeholder{color:var(--rd-ink-3);font-weight:400}
.rd-gsearch-spacer{flex:none;margin-left:-4px;transition:width .3s cubic-bezier(.2,.8,.2,1)}
.rd-gsearch-drop{
  position:absolute;right:0;top:50%;transform:translateY(-50%);
  width:34px;height:34px;border:0;padding:0;border-radius:999px;background:transparent;
  color:inherit;display:grid;place-items:center;cursor:pointer;pointer-events:none;outline:none;
}
.rd-gsearch-drop.is-out{pointer-events:auto}
.rd-gsearch-drop:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-gsearch-cross{
  display:grid;place-items:center;opacity:0;transform:scale(0.4);filter:blur(6px);
  transition:opacity .16s ease,transform .22s ease,filter .22s ease;
}
.rd-gsearch-drop.is-out .rd-gsearch-cross{
  opacity:.74;transform:scale(1);filter:blur(0);transition-delay:140ms;transition-duration:.28s;
}

/* Liquid Glass Switch & Checkbox */
.rd-gswitch{
  position:relative;display:inline-flex;align-items:center;flex:none;border:0;padding:0;margin:0;
  background:transparent;border-radius:999px;cursor:pointer;touch-action:none;outline:none;
}
.rd-gswitch:disabled{opacity:.4;cursor:not-allowed}
.rd-gswitch:focus-visible{outline:2px solid var(--rd-accent);outline-offset:3px}
.rd-gswitch-canvas{position:absolute;pointer-events:none;max-width:none}
.rd-gswitch.is-frosted .rd-gswitch-fallback{
  width:100%;height:100%;border-radius:999px;background:rgba(120,120,128,0.28);
  border:1px solid var(--rd-line);position:relative;transition:background .2s var(--rd-ease);
}
.rd-gswitch.is-frosted .rd-gswitch-fallback::after{
  content:"";position:absolute;top:2px;left:2px;width:calc(50% - 2px);height:calc(100% - 4px);
  border-radius:999px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.2);transition:transform .2s var(--rd-ease);
}
.rd-gswitch.is-frosted.is-on .rd-gswitch-fallback{background:var(--rd-accent);border-color:transparent}
.rd-gswitch.is-frosted.is-on .rd-gswitch-fallback::after{transform:translateX(100%)}

.rd-gcheck{
  position:relative;display:grid;place-items:center;flex:none;border:0;padding:0;margin:0;
  background:transparent;border-radius:7px;cursor:pointer;outline:none;
}
.rd-gcheck:disabled{opacity:.45;cursor:not-allowed}
.rd-gcheck:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-gcheck-canvas{position:absolute;pointer-events:none;max-width:none}
.rd-gcheck.is-frosted .rd-gcheck-fallback{
  width:100%;height:100%;border-radius:7px;border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);display:grid;place-items:center;transition:all .16s ease;
}
.rd-gcheck.is-frosted.is-checked .rd-gcheck-fallback{
  background:var(--rd-accent);border-color:var(--rd-accent);
}
.rd-gcheck.is-frosted.is-checked .rd-gcheck-fallback::after{
  content:"";display:block;width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg);margin-top:-2px;
}

/* Liquid Glass Surface (Cards, Dialogs, Modals, Toasts) */
.rd-gsurface{
  position:relative;display:flex;flex-direction:column;border-radius:26px;
  box-sizing:border-box;min-width:0;max-width:100%;
  border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);
  backdrop-filter:blur(14px) saturate(150%);
  -webkit-backdrop-filter:blur(14px) saturate(150%);
}
.rd-gsurface[data-glass-tone="light"]{color:#1d1d1f}
.rd-gsurface[data-glass-tone="dark"]{color:#f5f5f7}
.rd-gsurface-shadow{
  position:absolute;inset:0;border-radius:inherit;z-index:-2;pointer-events:none;
  box-shadow:0 24px 60px -16px rgba(10,16,32,0.34),0 6px 18px -6px rgba(10,16,32,0.14);
}
.rd-gsurface-inner{
  position:relative;z-index:1;flex:1;display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;box-sizing:border-box;
  border-radius:inherit;overflow:hidden;
}

/* Toolbar & Chips */
.rd-tools{padding:0 13px 9px;display:flex;flex-direction:column;gap:8px}
.rd-filter-top{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.rd-filter-edit{
  min-width:0;display:inline-flex;align-items:center;gap:4px;border:0;padding:4px 8px;
  border-radius:999px;background:transparent;color:var(--rd-ink-3);font:inherit;font-size:10.5px;font-weight:550;
  cursor:pointer;white-space:nowrap;transition:background .18s var(--rd-ease),color .18s var(--rd-ease);
}
.rd-filter-edit svg{flex:none}
.rd-filter-edit:hover{background:var(--rd-surface);color:var(--rd-accent)}
.rd-filter-edit:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}

.rd-root .rd-chips-wrap{position:relative;display:flex;align-items:center;min-width:0}
.rd-root .rd-chips{
  flex:1;min-width:0;display:flex;gap:5px;overflow-x:auto;overflow-y:hidden;
  scrollbar-width:none!important;padding:1px 10px 2px 1px;-ms-overflow-style:none;
  mask-image:linear-gradient(to right,transparent,#000 10px,#000 calc(100% - 16px),transparent);
  -webkit-mask-image:linear-gradient(to right,transparent,#000 10px,#000 calc(100% - 16px),transparent);
}
.rd-root .rd-chips::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
.rd-chip{
  flex:none;height:26px;padding:0 10px;border-radius:999px;
  border:1px solid var(--rd-line);background:var(--rd-surface);
  color:var(--rd-ink-2);font:inherit;font-size:11px;font-weight:550;cursor:pointer;
  white-space:nowrap;display:inline-flex;align-items:center;gap:4px;
  box-shadow:inset 0 1px 0 var(--rd-rim);
  transition:background .18s var(--rd-ease),color .18s var(--rd-ease),border-color .18s var(--rd-ease),transform .18s var(--rd-ease);
}
.rd-chip:hover{background:var(--rd-surface-strong);color:var(--rd-ink)}
.rd-chip[aria-pressed="true"]{
  background:color-mix(in srgb,var(--rd-accent) 16%,var(--rd-surface-strong));
  border-color:color-mix(in srgb,var(--rd-accent) 42%,transparent);
  color:var(--rd-accent);font-weight:650;
}
.rd-chip:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-chip-n{font-size:9.5px;opacity:.72}

/* Context Attachment Pill Bar (Antigravity) */
.rd-context-bar{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:5px 10px;border-radius:14px;
  background:color-mix(in srgb,var(--rd-accent) 12%,var(--rd-surface-strong));
  border:1px solid color-mix(in srgb,var(--rd-accent) 26%,transparent);
  color:var(--rd-ink);font-size:10.5px;
  box-shadow:inset 0 1px 0 var(--rd-rim);
}
.rd-context-bar-label{display:inline-flex;align-items:center;gap:6px;min-width:0;font-weight:600;color:var(--rd-accent)}

/* Selection Slot */
.rd-selection-slot{position:relative;box-sizing:border-box;height:32px;min-height:32px;flex:none}
.rd-select-toggle,.rd-select-bar{position:absolute;inset:0;box-sizing:border-box;display:flex;align-items:center;gap:6px;min-width:0}
.rd-select-toggle{justify-content:space-between}
.rd-select-hint{font-size:10px;color:var(--rd-ink-3);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rd-select-bar{
  padding:3px 6px 3px 10px;border-radius:999px;
  background:color-mix(in srgb,var(--rd-accent) 10%,var(--rd-surface-strong));
  border:1px solid color-mix(in srgb,var(--rd-accent) 24%,transparent);
  font-size:10.5px;white-space:nowrap;overflow:hidden;
}
.rd-select-bar strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--rd-accent);font-weight:650}

/* Master-Detail Split Workbench */
.rd-workbench-grid{
  flex:1;min-height:0;display:grid;
  grid-template-columns:minmax(330px,400px) minmax(0,1fr);
  gap:12px;padding:2px 13px 12px;
}
.rd-workbench-left{
  min-width:0;min-height:0;display:flex;flex-direction:column;
  border-radius:22px;background:var(--rd-surface);
  border:1px solid var(--rd-line);
  box-shadow:0 8px 28px -14px rgba(10,16,32,0.18),inset 0 1px 0 var(--rd-rim);
  overflow:hidden;padding-top:10px;
}
.rd-workbench-right{min-width:0;min-height:0;display:flex;flex-direction:column}
.rd-inspector-surface{width:100%;height:100%;border-radius:22px}
.rd-inspector-empty{
  flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:12px;padding:32px;text-align:center;
}
.rd-inspector-orb{
  width:52px;height:52px;border-radius:16px;display:grid;place-items:center;
  color:#fff;background:linear-gradient(145deg,#5ac8fa,#3291ff);
  box-shadow:0 10px 26px -8px rgba(50,145,255,0.55),inset 0 1px 0 rgba(255,255,255,0.5);
}
.rd-inspector-title{font-size:15px;font-weight:650;color:var(--rd-ink);margin:0}
.rd-inspector-hint{font-size:11.5px;line-height:1.6;color:var(--rd-ink-3);max-width:300px;margin:0}

/* File List & Glass Rows */
.rd-list{
  flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;
  border-top:1px solid var(--rd-line);padding:6px 6px 8px;
  scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--rd-ink-3) 36%,transparent) transparent;
}
.rd-list::-webkit-scrollbar{width:7px}
.rd-list::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--rd-ink-3) 30%,transparent);border-radius:999px;border:2px solid transparent;background-clip:content-box}
.rd-day{font-size:10px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--rd-ink-3);padding:9px 10px 4px}

.rd-row{
  position:relative;display:grid;grid-template-columns:minmax(0,1fr) 28px;
  gap:4px 8px;align-items:start;
  padding:8px 9px 8px 10px;border-radius:14px;margin:2px 0;
  border:1px solid transparent;
  transition:background .18s var(--rd-ease),border-color .18s var(--rd-ease),box-shadow .18s var(--rd-ease);
}
.rd-row:hover{
  background:var(--rd-hover);
  border-color:var(--rd-line);
  box-shadow:0 4px 16px -10px rgba(10,16,32,0.18),inset 0 1px 0 var(--rd-rim);
}
.rd-row[data-active="true"]{
  background:color-mix(in srgb,var(--rd-accent) 12%,var(--rd-surface-strong));
  border-color:color-mix(in srgb,var(--rd-accent) 32%,transparent);
  box-shadow:0 6px 18px -10px rgba(50,145,255,0.28),inset 0 1px 0 var(--rd-rim);
}
.rd-row[data-selected="true"]{
  background:color-mix(in srgb,var(--rd-accent) 14%,var(--rd-surface-strong));
  border-color:color-mix(in srgb,var(--rd-accent) 34%,transparent);
}

.rd-main{
  grid-column:1;grid-row:1;flex:1;min-width:0;display:flex;align-items:flex-start;gap:10px;
  background:none;border:none;padding:0;margin:0;font:inherit;color:inherit;text-align:left;
}
.rd-tile{
  flex:none;width:31px;height:31px;margin-top:2px;border:0;padding:0;cursor:pointer;border-radius:10px;
  display:grid;place-items:center;
  font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,monospace);
  font-size:8.5px;font-weight:750;letter-spacing:.02em;
  color:var(--rd-hue,var(--rd-ink-2));
  background:linear-gradient(155deg,color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 20%,transparent),color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 10%,transparent));
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.45),inset 0 0 0 1px color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 24%,transparent);
  transition:transform .16s var(--rd-ease);
}
.rd-tile:hover{transform:scale(1.06)}
.rd-tile:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-check-slot{
  position:absolute;left:15.5px;top:15.5px;z-index:2;
}
.rd-list[data-select-mode="true"] .rd-tile{visibility:hidden}
.rd-list[data-select-mode="true"] .rd-actions{visibility:hidden;pointer-events:none}
.rd-list[data-sweeping="true"]{user-select:none;touch-action:none}

.rd-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.rd-name-line{display:flex;align-items:flex-start;flex-wrap:wrap;min-width:0;gap:3px 6px}
.rd-name{
  font-size:12.5px;font-weight:580;color:var(--rd-ink);letter-spacing:-.01em;
  white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere;line-height:1.45;
}
.rd-name-button{
  flex:1 1 110px;display:block;min-width:0;max-width:100%;border:0;background:transparent;padding:0;
  cursor:text;text-align:left;font:inherit;font-size:12.5px;font-weight:580;transition:opacity .16s ease;
}
.rd-name-button:hover,.rd-name-button:focus-visible{opacity:.68}
.rd-name-button:focus-visible{outline:1px solid var(--rd-accent);outline-offset:2px;border-radius:4px}
.rd-rename{
  box-sizing:border-box;width:100%;min-width:0;border:1px solid var(--rd-accent);border-radius:8px;
  background:var(--rd-surface-strong);color:var(--rd-ink);font:inherit;font-size:12px;padding:3px 7px;outline:none;
}
.rd-badge{
  flex:none;white-space:nowrap;min-width:max-content;display:inline-flex;align-items:center;
  line-height:17px;margin-top:1px;font-size:9.5px;font-weight:650;letter-spacing:.01em;
  color:var(--rd-accent);border-radius:999px;padding:0 7px;
  background:color-mix(in srgb,var(--rd-accent) 13%,var(--rd-surface));
  border:1px solid color-mix(in srgb,var(--rd-accent) 24%,transparent);
}
.rd-details{
  display:block;width:100%;min-width:0;background:none;border:0;margin:0;padding:0;
  color:inherit;text-align:left;cursor:pointer;font:inherit;
}
.rd-details:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px;border-radius:6px}
.rd-meta{font-size:10px;color:var(--rd-ink-3);display:block;white-space:normal;overflow:visible;overflow-wrap:anywhere;line-height:1.5}
.rd-meta-part:not(:first-child)::before{content:' \xB7 ';white-space:pre;opacity:.65}
.rd-desc{font-size:11px;line-height:1.45;color:var(--rd-ink-2);display:block;white-space:normal;overflow:visible;overflow-wrap:anywhere;margin-top:2px}

.rd-actions{
  grid-column:1;grid-row:2;margin-left:35px;flex:none;display:flex;align-items:center;gap:2px;
  opacity:.72;min-height:26px;transition:opacity .18s var(--rd-ease);
}
.rd-row:hover .rd-actions,.rd-row:focus-within .rd-actions,.rd-row[data-active="true"] .rd-actions{opacity:1}
.rd-mini{
  flex:none;width:26px;height:26px;display:grid;place-items:center;
  border:1px solid transparent;border-radius:8px;background:transparent;
  color:var(--rd-ink-3);cursor:pointer;
  transition:background .16s var(--rd-ease),color .16s var(--rd-ease),border-color .16s var(--rd-ease);
}
.rd-mini:hover:not(:disabled){background:var(--rd-surface-strong);border-color:var(--rd-line);color:var(--rd-ink)}
.rd-mini[data-attached="true"]{
  color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 14%,transparent);
  border-color:color-mix(in srgb,var(--rd-accent) 30%,transparent);
}
.rd-mini:disabled{opacity:.38;cursor:default}
.rd-mini:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}

.rd-delete{
  grid-column:2;grid-row:1;margin:2px 0 0;align-self:start;box-sizing:border-box;padding:0;line-height:0;
  position:relative;flex:none;display:grid;place-items:center;width:28px;height:28px;
  border:1px solid color-mix(in srgb,#f472b6 26%,var(--rd-line));border-radius:10px;
  background:color-mix(in srgb,#f472b6 10%,var(--rd-surface));
  color:#e05a88;cursor:pointer;touch-action:none;user-select:none;
  box-shadow:inset 0 1px 0 var(--rd-rim);
  transition:transform .18s ease,background .18s ease;
}
.rd-delete svg{display:block;place-self:center}
.rd-delete:hover:not(:disabled){background:color-mix(in srgb,#f472b6 22%,var(--rd-surface));transform:scale(1.04)}
.rd-delete:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-delete:disabled{opacity:.42;cursor:wait;transform:none}

/* Settings View */
.rd-settings{padding:2px 14px 16px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;flex:1;min-height:0}
.rd-settings-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:2px}
.rd-settings-title{font-weight:650;font-size:14px;color:var(--rd-ink)}
.rd-settings-card{
  display:flex;flex-direction:column;gap:10px;padding:12px 13px;border-radius:18px;
  background:var(--rd-surface);border:1px solid var(--rd-line);box-shadow:inset 0 1px 0 var(--rd-rim);
}
.rd-settings-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.rd-settings-label{font-size:11.5px;font-weight:600;color:var(--rd-ink)}
.rd-settings-hint{font-size:10.5px;color:var(--rd-ink-3);line-height:1.55;margin:0}
.rd-settings-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rd-avatar-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.rd-settings-choice{
  border:1px solid var(--rd-line);border-radius:12px;background:var(--rd-surface-strong);
  color:var(--rd-ink-2);font:inherit;cursor:pointer;padding:6px 10px;
  transition:border-color .16s ease,background .16s ease,transform .16s ease;
}
.rd-settings-choice:hover{background:var(--rd-chip)}
.rd-settings-choice[aria-pressed="true"]{
  border-color:var(--rd-accent);color:var(--rd-accent);
  background:color-mix(in srgb,var(--rd-accent) 13%,var(--rd-surface-strong));
}
.rd-settings-choice:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-avatar-choice{height:40px;display:grid;place-items:center;font-size:21px;padding:0}
.rd-settings-custom{
  box-sizing:border-box;width:100%;height:34px;border-radius:12px;
  border:1px solid var(--rd-line);background:var(--rd-surface-strong);
  color:var(--rd-ink);font:inherit;font-size:13px;padding:0 11px;outline:none;
}
.rd-settings-custom:focus{border-color:var(--rd-accent)}

/* Heart Bubbles */
.rd-heart-layer{position:absolute;inset:0;pointer-events:none;overflow:visible;z-index:110}
.rd-heart-burst{position:absolute;width:0;height:0;pointer-events:none}
.rd-heart{position:absolute;left:-7px;top:-8px;width:14px;height:14px;color:#e7a0b7;opacity:0;animation:rd-heart-pop 1.15s cubic-bezier(.2,.65,.3,1) both;animation-delay:var(--rd-heart-delay)}
.rd-heart svg{display:block;fill:currentColor;stroke:#f5c9d7;filter:drop-shadow(0 1px 2px #50304025)}
@keyframes rd-heart-pop{0%{opacity:0;transform:translate(0,0) scale(.35)}15%{opacity:.95}75%{opacity:.65}100%{opacity:0;transform:translate(var(--rd-heart-x),var(--rd-heart-y)) scale(.75) rotate(var(--rd-heart-rotate))}}
@keyframes rd-heart-fade{0%,100%{opacity:0}35%,65%{opacity:.85}}

/* Status, Empty, Footer, Links */
.rd-more{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;color:var(--rd-ink-3);font-size:10.5px}
.rd-empty{padding:28px 22px 32px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;justify-content:center}
.rd-empty-icon{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,#5ac8fa,#3291ff);box-shadow:0 8px 20px -8px rgba(50,145,255,0.5)}
.rd-empty-title{font-size:14px;font-weight:650;color:var(--rd-ink)}
.rd-empty-hint{font-size:11px;line-height:1.6;color:var(--rd-ink-3);max-width:240px}
.rd-status{padding:28px 20px;text-align:center;font-size:11.5px;color:var(--rd-ink-3);display:flex;flex-direction:column;align-items:center;gap:10px;flex:1;justify-content:center}
.rd-spinner{width:15px;height:15px;border-radius:50%;border:1.8px solid color-mix(in srgb,var(--rd-ink-3) 26%,transparent);border-top-color:var(--rd-accent);animation:rd-spin .85s linear infinite}
.rd-spinner.sm{width:12px;height:12px;border-width:1.5px}
.rd-link{border:none;background:none;font:inherit;font-size:11px;font-weight:600;color:var(--rd-accent);cursor:pointer;padding:3px 7px;border-radius:999px;transition:background .16s ease}
.rd-link:hover{background:color-mix(in srgb,var(--rd-accent) 11%,transparent)}
.rd-link:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;border:1px solid var(--rd-line);background:var(--rd-surface-strong);color:var(--rd-ink);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:background .18s var(--rd-ease)}
.rd-btn:hover:not(:disabled){background:var(--rd-chip)}
.rd-btn:disabled{opacity:.42;cursor:not-allowed}
.rd-btn:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}

.rd-foot{
  flex:none;display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap;min-width:0;
  padding:7px 13px;border-top:1px solid var(--rd-line);
  font-size:10.5px;color:var(--rd-ink-3);
  background:color-mix(in srgb,var(--rd-surface) 75%,transparent);
}
.rd-foot-text{display:flex;align-items:center;gap:6px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-dot{width:2.5px;height:2.5px;border-radius:50%;background:currentColor;opacity:.55;flex:none}
.rd-root-link{border:0;padding:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:color-mix(in srgb,currentColor 34%,transparent)}
.rd-root-link:hover,.rd-root-link:focus-visible{color:var(--rd-accent)}

.rd-weather-details{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:10.5px;line-height:1.5;color:var(--rd-ink-2)}
.rd-weather-sources{display:flex;align-items:center;gap:10px;font-size:10px}
.rd-weather-sources a{color:var(--rd-accent);text-decoration:none}
.rd-weather-sources a:hover{text-decoration:underline}

/* IM Assistant Forward Sheet (DSH) */
.rd-sheet{
  position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;
  background:color-mix(in srgb,var(--rd-bg-base) 76%,transparent);
  backdrop-filter:blur(22px) saturate(170%);-webkit-backdrop-filter:blur(22px) saturate(170%);
  border-radius:inherit;overflow:hidden;
  animation:rd-in var(--rd-open) var(--rd-ease);
}
.rd-sheet-head{
  flex:none;display:flex;align-items:center;gap:8px;padding:12px 13px 10px;
}
.rd-sheet-title{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-sheet-title-text{font-size:13.5px;font-weight:650;color:var(--rd-ink)}
.rd-sheet-file{font-size:10.5px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-flip{transform:rotate(90deg)}
.rd-sheet-body{
  flex:1;min-height:0;overflow-y:auto;border-top:1px solid var(--rd-line);padding:6px 6px 4px;
  scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--rd-ink-3) 36%,transparent) transparent;
}
.rd-targets{display:flex;flex-direction:column;gap:3px;padding:2px}
.rd-target{
  display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid transparent;border-radius:13px;
  background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;
  transition:background .16s var(--rd-ease),border-color .16s var(--rd-ease);
}
.rd-target:hover:not(:disabled){background:var(--rd-hover);border-color:var(--rd-line)}
.rd-target:disabled{opacity:.5;cursor:default}
.rd-target[data-state="offline"] .rd-target-title{color:var(--rd-ink-2)}
.rd-target[data-state="missing"] .rd-target-title{color:var(--rd-ink-3);text-decoration:line-through}
.rd-target-arm{font-size:10px;font-weight:600;color:var(--rd-danger);letter-spacing:.01em}
.rd-sheet-notes{display:flex;flex-direction:column;gap:2px;padding:4px 6px}
.rd-target:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-dot-lg{
  flex:none;width:9px;height:9px;border-radius:50%;
  background:var(--rd-hue,var(--rd-ink-3));
  box-shadow:0 0 0 3px color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 18%,transparent);
}
.rd-target-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-target-title{font-size:12.5px;font-weight:580;color:var(--rd-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-target-meta{font-size:10px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-sheet-hint{margin:2px 6px 6px;font-size:10.5px;line-height:1.5;color:var(--rd-ink-3)}
.rd-sheet-error{margin:4px 12px 8px;font-size:11px;line-height:1.5;color:var(--rd-danger);overflow-wrap:anywhere}
.rd-sheet-foot{
  flex:none;display:flex;justify-content:flex-end;padding:7px 12px;border-top:1px solid var(--rd-line);
  background:color-mix(in srgb,var(--rd-surface) 75%,transparent);
}
.rd-error-detail{font-size:10.5px;color:var(--rd-ink-3);max-width:260px;overflow-wrap:anywhere}

/* Floating Toast */
.rd-toast-wrap{
  position:fixed;bottom:52px;right:18px;z-index:140;max-width:min(340px,calc(100vw - 36px));
  pointer-events:none;
}
.rd-toast{
  border-radius:999px!important;pointer-events:auto;
  animation:rd-toast-in .5s var(--rd-spring) both;
}
.rd-toast .rd-gsurface-inner{
  padding:8px 15px;font-size:11.5px;font-weight:600;flex-direction:row;align-items:center;gap:6px;
}

/* Preview Modal & Split Inspector */
.rd-backdrop{
  position:fixed;inset:0;z-index:115;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;
  background:rgba(220,228,242,0.46);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  animation:rd-fade .2s ease both;
}
.rd-frame{flex:1;width:100%;height:100%;border:0;background:#fff}
.rd-root[data-theme="dark"] .rd-frame.rd-frame-pdf, body.vscode-dark .rd-frame.rd-frame-pdf{background:#181a20}
.rd-root[data-theme="dark"] .rd-backdrop, body.vscode-dark .rd-backdrop, body.vscode-high-contrast .rd-backdrop{
  background:rgba(8,10,16,0.56);
}
.rd-root[data-layout="embedded"] .rd-backdrop{padding:10px}
.rd-modal{
  width:min(1020px,100%);height:min(84vh,860px);max-width:100%;max-height:100%;min-width:0;box-sizing:border-box;
  animation:rd-dialog-in .56s var(--rd-spring) both;
}
.rd-root[data-layout="embedded"] .rd-modal{width:100%;height:100%;max-width:100%;max-height:100%;min-width:0}
.rd-modal-head{
  flex:none;display:flex;align-items:center;gap:10px;padding:11px 12px 11px 15px;min-width:0;max-width:100%;box-sizing:border-box;
  border-bottom:1px solid var(--rd-line);
}
.rd-modal-tile{
  flex:none;width:28px;height:28px;border-radius:9px;display:grid;place-items:center;
  font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:8px;font-weight:750;
  color:var(--rd-hue);background:color-mix(in srgb,var(--rd-hue) 16%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rd-hue) 24%,transparent);
}
.rd-modal-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-modal-name{font-size:13px;font-weight:650;color:var(--rd-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-modal-path{font-size:10.5px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:left}
.rd-modal-actions{flex:none;display:flex;align-items:center;gap:4px;flex-wrap:wrap;min-width:0;max-width:100%}
.rd-modal-agent-bar{
  flex:none;display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;
  padding:7px 14px;border-bottom:1px solid var(--rd-line);
  background:color-mix(in srgb,var(--rd-surface) 60%,transparent);
}
.rd-modal-body{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;background:color-mix(in srgb,var(--rd-bg-base) 55%,transparent);overflow:hidden}
.rd-preview-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 14px;border-bottom:1px solid var(--rd-line);background:var(--rd-surface);font-size:10.5px;color:var(--rd-ink-3)}
.rd-text-preview{flex:1;min-height:0;margin:0;padding:15px 17px;overflow:auto;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);font-size:11.5px;line-height:1.6;color:var(--rd-ink);white-space:pre-wrap;word-break:break-word}
.rd-frame{flex:1;width:100%;height:100%;border:0;background:#fff}
.rd-image-wrap{flex:1;min-height:0;overflow:auto;display:grid;place-items:center;padding:18px}
.rd-image{max-width:100%;max-height:100%;display:block;border-radius:10px;box-shadow:0 12px 34px -16px rgba(10,16,32,0.45);background:var(--rd-surface)}
.rd-nopreview{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center}
.rd-nopreview-icon{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,#5ac8fa,#3291ff)}
.rd-nopreview-text{font-size:13px;color:var(--rd-ink-2);max-width:340px;line-height:1.6}
.rd-nopreview-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}

/* Floating Resize Handles */
.rd-resize-layer{position:absolute;inset:0;pointer-events:none;z-index:60}
.rd-resize-handle{position:absolute;box-sizing:border-box;display:block;border:0;background:transparent;padding:0;margin:0;touch-action:none;user-select:none;pointer-events:auto;border-radius:6px}
.rd-resize-handle:hover,.rd-resize-handle:focus-visible{background:color-mix(in srgb,var(--rd-accent) 20%,transparent)}
.rd-resize-handle:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-resize-n,.rd-resize-s{height:10px;left:14px;right:14px;cursor:ns-resize}
.rd-resize-n{top:-5px}.rd-resize-s{bottom:-5px}
.rd-resize-e,.rd-resize-w{width:10px;top:14px;bottom:14px;cursor:ew-resize}
.rd-resize-e{right:-5px}.rd-resize-w{left:-5px}
.rd-resize-nw,.rd-resize-ne,.rd-resize-sw,.rd-resize-se{width:16px;height:16px}
.rd-resize-nw{left:-5px;top:-5px;cursor:nwse-resize}.rd-resize-ne{right:-5px;top:-5px;cursor:nesw-resize}
.rd-resize-sw{left:-5px;bottom:-5px;cursor:nesw-resize}.rd-resize-se{right:-5px;bottom:-5px;cursor:nwse-resize}
.rd-resize-se::after{content:'';position:absolute;width:7px;height:7px;right:5px;bottom:5px;border-right:1.5px solid var(--rd-ink-3);border-bottom:1.5px solid var(--rd-ink-3);border-radius:0 0 3px 0;opacity:.65}
.rd-resize-guard{display:none;position:fixed;inset:0;z-index:100;cursor:var(--rd-resize-cursor,default);background:transparent;touch-action:none}
.rd-root[data-resizing="true"] .rd-resize-guard{display:block}
.rd-root[data-resizing="true"] .rd-panel{user-select:none}
.rd-root[data-resizing="true"] .rd-resize-handle{background:transparent}

/* Organizer Capsule Modal */
.rd-editor-backdrop{
  position:fixed;inset:0;z-index:120;display:grid;place-items:center;box-sizing:border-box;padding:20px;
  background:rgba(220,228,242,0.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  animation:rd-fade .22s ease both;
}
.rd-root[data-theme="dark"] .rd-editor-backdrop, body.vscode-dark .rd-editor-backdrop, body.vscode-high-contrast .rd-editor-backdrop{
  background:rgba(8,10,16,0.54);
}
.rd-root[data-layout="embedded"] .rd-editor-backdrop{padding:10px}
.rd-editor{
  position:relative;box-sizing:border-box;width:min(600px,100%);max-height:min(780px,calc(100dvh - 40px));
  border-radius:32px!important;
  animation:rd-dialog-in .58s var(--rd-spring) both;
  color:var(--rd-ink);font-size:12px;line-height:1.5;
}
.rd-root[data-layout="embedded"] .rd-editor{max-height:calc(100dvh - 20px);border-radius:26px!important}
.rd-editor-cap{position:absolute;width:36px;height:3.5px;top:9px;left:calc(50% - 18px);border-radius:99px;background:color-mix(in srgb,var(--rd-ink-3) 34%,transparent);z-index:2}
.rd-editor-head{display:flex;align-items:center;gap:12px;padding:22px 20px 14px}
.rd-editor-orb{
  width:40px;height:40px;display:grid;place-items:center;flex:none;border-radius:14px;color:#fff;
  background:linear-gradient(145deg,#5ac8fa,#3291ff);
  box-shadow:0 8px 20px -6px rgba(50,145,255,0.52),inset 0 1px 0 rgba(255,255,255,0.5);
}
.rd-editor-heading{flex:1;min-width:0}
.rd-editor-heading h2{font:650 17px/1.35 inherit;letter-spacing:-.02em;margin:0 0 3px}
.rd-editor-heading p{font-size:11px;color:var(--rd-ink-3);margin:0}
.rd-editor-navigation{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 20px 14px;flex-wrap:wrap}
.rd-editor-auto{display:inline-flex;gap:5px;align-items:center;font-size:10.5px;font-weight:600;color:var(--rd-accent);white-space:nowrap}
.rd-editor-body{padding:0 20px 18px;min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--rd-line) transparent}
.rd-editor-intro{padding:2px 0 12px}
.rd-editor-intro h3{font-size:12.5px;font-weight:650;margin:0 0 4px}
.rd-editor-intro p,.rd-editor-note{font-size:10.5px;line-height:1.7;color:var(--rd-ink-3);margin:0}
.rd-editor-cards{display:flex;flex-direction:column;gap:8px}
.rd-editor-card{
  padding:12px;border-radius:18px;background:var(--rd-surface);border:1px solid var(--rd-line);
  box-shadow:inset 0 1px 0 var(--rd-rim);min-width:0;
}
.rd-editor-card-row{display:flex;align-items:center;gap:9px;min-width:0}
.rd-editor-type{
  flex:none;display:grid;place-items:center;box-sizing:border-box;width:32px;height:34px;border-radius:11px;
  font:700 8px/1 var(--font-mono,ui-monospace,monospace);
  color:var(--rd-hue,var(--rd-accent));
  background:color-mix(in srgb,var(--rd-hue,var(--rd-accent)) 14%,transparent);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rd-hue,var(--rd-accent)) 22%,transparent);
}
.rd-editor-card-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.rd-editor-name{box-sizing:border-box;min-width:0;width:100%;font:inherit;font-size:12.5px;font-weight:600;color:var(--rd-ink);border:1px solid transparent;border-radius:8px;background:transparent;padding:2px 5px;outline:none}
.rd-editor-name:hover{background:var(--rd-hover)}
.rd-editor-name:focus{background:var(--rd-surface-strong);border-color:var(--rd-accent)}
.rd-editor-caption{color:var(--rd-ink-3);font-size:9.5px;padding-left:5px}
.rd-editor-toggle-label{display:flex;align-items:center;gap:7px;flex:none;font-size:10.5px;color:var(--rd-ink-2);cursor:pointer}
.rd-editor-order{display:flex;gap:1px;flex:none}
.rd-editor-icon{display:grid;place-items:center;flex:none;width:26px;height:28px;border:0;border-radius:8px;background:transparent;color:var(--rd-ink-3);cursor:pointer}
.rd-editor-icon:hover:not(:disabled){background:var(--rd-hover);color:var(--rd-ink)}
.rd-editor button:disabled{opacity:.4;cursor:default}
.rd-editor button:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-editor-path{font:10px/1.6 var(--font-mono,ui-monospace,monospace);color:var(--rd-ink-3);overflow-wrap:anywhere;white-space:normal;margin:9px 4px 0}
.rd-editor-card>.rd-link{margin:8px 4px 0;font-size:10.5px}
.rd-editor-rules{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:12px 4px 2px}
.rd-editor-rules label,.rd-editor-path-add{display:flex;flex-direction:column;gap:6px;font-size:10.5px;color:var(--rd-ink-2);min-width:0}
.rd-editor-rules>.rd-link{grid-column:1/-1;justify-self:start}
.rd-editor-field{
  box-sizing:border-box;width:100%;min-width:0;height:34px;border-radius:12px;
  border:1px solid var(--rd-line);background:var(--rd-surface-strong);color:var(--rd-ink);
  font:inherit;font-size:11.5px;padding:0 10px;outline:none;
}
.rd-editor-field:focus{border-color:var(--rd-accent)}
.rd-editor-field::placeholder{color:var(--rd-ink-3);opacity:.7}
.rd-editor-path-add{margin:16px 0 10px}
.rd-editor-path-form{display:flex;align-items:center;gap:8px}
.rd-editor-add{
  width:100%;margin-top:10px;padding:12px;border:1px dashed color-mix(in srgb,var(--rd-accent) 42%,var(--rd-line));
  border-radius:16px;background:transparent;color:var(--rd-accent);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;
}
.rd-editor-add:hover{background:color-mix(in srgb,var(--rd-accent) 8%,transparent)}
.rd-editor-loading{min-height:180px;display:flex;justify-content:center;align-items:center;gap:10px;color:var(--rd-ink-3);flex-wrap:wrap}
.rd-editor-error{flex:none;max-height:90px;overflow:auto;font-size:11px;line-height:1.65;padding:10px 20px;color:var(--rd-danger);border-top:1px solid var(--rd-line);overflow-wrap:anywhere}
.rd-editor-error .rd-link{margin-left:8px;font-size:10.5px}
.rd-editor-footer{
  display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;
  padding:13px 20px 16px;border-top:1px solid var(--rd-line);
  background:color-mix(in srgb,var(--rd-surface) 70%,transparent);
}
.rd-editor-save-state{flex:1;font-size:10.5px;color:var(--rd-ink-3);min-width:90px}

@keyframes rd-in{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
@keyframes rd-fade{from{opacity:0}to{opacity:1}}
@keyframes rd-dialog-in{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes rd-toast-in{from{opacity:0;transform:translateY(12px) scale(.92)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes rd-spin{to{transform:rotate(360deg)}}

@media(prefers-reduced-motion:reduce){
  .rd-heart{animation:rd-heart-fade .3s linear both;animation-delay:0s}
  .rd-panel,.rd-backdrop,.rd-modal,.rd-toast,.rd-editor,.rd-editor-backdrop{animation:none!important}
  .rd-spinner,.rd-icon[data-spinning="true"] svg{animation-duration:2.4s}
  .rd-delete:hover{transform:none}
}
@media(max-width:580px){
  .rd-modal-head{flex-wrap:wrap;gap:6px 8px;padding:9px 10px 9px 12px}
  .rd-modal-text{flex:1 1 160px;min-width:0}
  .rd-modal-actions{margin-left:auto;max-width:100%}
}
@media(max-width:480px){
  .rd-editor-backdrop{padding:10px}
  .rd-editor{max-height:calc(100dvh - 20px);border-radius:24px!important}
  .rd-editor-head{padding:20px 16px 12px;gap:9px}
  .rd-editor-heading h2{font-size:15.5px}
  .rd-editor-navigation{margin:0 16px 12px;gap:6px}
  .rd-editor-body{padding:0 16px 14px}
  .rd-editor-card{padding:10px}
  .rd-editor-card-row{gap:6px}
  .rd-editor-type{width:26px;font-size:7px}
  .rd-editor-toggle-label{font-size:0;gap:0}
  .rd-editor-icon{width:22px}
  .rd-editor-rules{grid-template-columns:1fr}
  .rd-editor-footer{padding:12px 16px 14px;gap:7px}
  .rd-editor-save-state{flex-basis:100%}
}
@media (max-width:640px){
  .rd-root:not([data-layout="embedded"]){right:10px}
  .rd-root:not([data-layout="embedded"]) .rd-panel{width:var(--rd-panel-width,min(340px,calc(100vw - 20px)))}
}

/* v1.10.0 Workbench Enhancements */
mark.rd-mark{background:color-mix(in srgb,#f59e0b 32%,transparent);color:inherit;border-radius:3px;padding:0 1px}
.rd-toolbar-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.rd-select-native{
  height:25px;border-radius:999px;border:1px solid var(--rd-line);
  background:var(--rd-surface);color:var(--rd-ink-2);font:inherit;font-size:10.5px;font-weight:550;
  padding:0 9px;cursor:pointer;outline:none;max-width:128px;width:auto;
}
.rd-select-native:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-view-switch{display:inline-flex;align-items:center;gap:1px;padding:2px;border-radius:999px;background:rgba(15,23,42,0.06);border:1px solid var(--rd-line);margin-left:auto}
.rd-root[data-theme="dark"] .rd-view-switch, body.vscode-dark .rd-view-switch{background:rgba(255,255,255,0.07)}
.rd-view-btn{
  width:24px;height:21px;border:0;border-radius:999px;background:transparent;color:var(--rd-ink-3);
  display:grid;place-items:center;cursor:pointer;padding:0;transition:all .16s var(--rd-ease);
}
.rd-view-btn:hover{color:var(--rd-ink)}
.rd-view-btn[aria-pressed="true"]{background:var(--rd-surface-strong);color:var(--rd-accent);box-shadow:0 1px 4px rgba(0,0,0,0.12)}
.rd-view-btn:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-match-count{font-size:10.5px;color:var(--rd-ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}
.rd-kbd-hint{
  display:inline-flex;align-items:center;gap:3px;height:24px;padding:0 8px;border-radius:999px;
  border:1px solid var(--rd-line);background:var(--rd-surface);color:var(--rd-ink-3);
  font:inherit;font-size:10px;font-weight:600;cursor:pointer;white-space:nowrap;
}
.rd-kbd-hint:hover{color:var(--rd-ink);background:var(--rd-surface-strong)}
.rd-kbd-hint:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}

/* Lightweight CSS checkbox for bulk list rows (avoids 100+ WebGL2 canvases) */
.rd-gcheck-lite{
  width:20px;height:20px;border-radius:7px;border:1.5px solid var(--rd-line);
  background:var(--rd-surface-strong);display:grid;place-items:center;padding:0;margin:0;
  cursor:pointer;box-sizing:border-box;transition:all .15s var(--rd-ease);
}
.rd-gcheck-lite[aria-checked="true"]{background:var(--rd-accent);border-color:var(--rd-accent)}
.rd-gcheck-lite[aria-checked="true"]::after{
  content:"";display:block;width:5px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg);margin-top:-2px;
}
.rd-gcheck-lite:disabled{opacity:.4;cursor:not-allowed}
.rd-gcheck-lite:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}

/* Row pinning, tags, keyboard active, compact & grid views */
.rd-row[data-kb-active="true"]{outline:1.5px solid color-mix(in srgb,var(--rd-accent) 65%,transparent);outline-offset:-1.5px}
.rd-pin-badge{
  display:inline-flex;align-items:center;gap:2px;font-size:9.5px;font-weight:650;
  color:#d97706;background:color-mix(in srgb,#f59e0b 14%,transparent);
  border:1px solid color-mix(in srgb,#f59e0b 28%,transparent);
  border-radius:999px;padding:0 6px;line-height:17px;flex:none;
}
.rd-tag-row{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
.rd-tag{
  display:inline-flex;align-items:center;gap:3px;font-size:10px;line-height:17px;
  padding:0 7px;border-radius:999px;background:color-mix(in srgb,var(--rd-accent) 10%,var(--rd-surface));
  border:1px solid color-mix(in srgb,var(--rd-accent) 20%,transparent);color:var(--rd-ink-2);
}
.rd-tag button{border:0;background:transparent;color:inherit;cursor:pointer;padding:0;line-height:1;font-size:11px;opacity:.7}
.rd-tag button:hover{opacity:1;color:var(--rd-danger)}
.rd-name-button{cursor:pointer}
.rd-mini[data-pinned="true"]{color:#d97706}
.rd-list[data-view="compact"] .rd-row{padding:5px 8px;gap:2px 6px}
.rd-list[data-view="compact"] .rd-tile{width:24px;height:24px;border-radius:7px;font-size:7.5px;margin-top:1px}
.rd-list[data-view="compact"] .rd-desc{display:none}
.rd-list[data-view="compact"] .rd-actions{margin-left:34px;min-height:22px}
.rd-list[data-view="grid"] .rd-grid-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;padding:4px 2px;align-items:stretch}
.rd-grid-card{
  position:relative;display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:14px;height:100%;box-sizing:border-box;
  border:1px solid var(--rd-line);background:var(--rd-surface);cursor:pointer;text-align:left;
  font:inherit;color:inherit;transition:background .16s var(--rd-ease),transform .16s var(--rd-ease),border-color .16s var(--rd-ease);
}
.rd-grid-card:hover{background:var(--rd-surface-strong);transform:translateY(-1px)}
.rd-grid-card[data-active="true"]{border-color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 10%,var(--rd-surface-strong))}
.rd-grid-thumb{
  height:80px;border-radius:10px;overflow:hidden;display:grid;place-items:center;
  background:color-mix(in srgb,var(--rd-hue,var(--rd-accent)) 12%,var(--rd-canvas));
  color:var(--rd-hue,var(--rd-accent));font:750 11px/1 var(--font-mono,ui-monospace,monospace);
}
.rd-grid-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.rd-grid-name{font-size:11.5px;font-weight:600;line-height:1.35;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rd-grid-pin{display:inline-flex;align-items:center;color:#d97706;margin-right:3px;vertical-align:-1px}
.rd-grid-meta{font-size:10px;color:var(--rd-ink-3);margin-top:auto;padding-top:2px}

/* Split workbench draggable divider */
.rd-workbench-grid{grid-template-columns:var(--rd-split-left,360px) 8px minmax(0,1fr);gap:0 4px}
.rd-split-divider{
  position:relative;cursor:col-resize;border-radius:999px;margin:14px 0;
  background:transparent;transition:background .15s ease;touch-action:none;border:0;padding:0;
}
.rd-split-divider::after{
  content:"";position:absolute;left:3px;top:35%;bottom:35%;width:2px;border-radius:999px;
  background:var(--rd-line);transition:background .15s ease;
}
.rd-split-divider:hover::after,.rd-split-divider:focus-visible::after{background:var(--rd-accent)}
.rd-split-divider:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}

/* Rich inline previewers (Markdown, CSV, JSON, Media, Image Zoom) */
.rd-md-preview{flex:1;min-height:0;overflow:auto;padding:18px 22px;color:var(--rd-ink);font-size:13px;line-height:1.68;user-select:text}
.rd-md-h{margin:1.1em 0 .45em;font-weight:680;line-height:1.3;letter-spacing:-.015em}
.rd-md-h1{font-size:1.5em;margin-top:0;padding-bottom:6px;border-bottom:1px solid var(--rd-line)}
.rd-md-h2{font-size:1.25em}.rd-md-h3{font-size:1.08em}
.rd-md-p{margin:.55em 0}
.rd-md-code{font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:.9em;padding:1px 5px;border-radius:5px;background:color-mix(in srgb,var(--rd-ink) 8%,transparent)}
.rd-md-pre-wrap{margin:.7em 0;border:1px solid var(--rd-line);border-radius:12px;overflow:hidden;background:color-mix(in srgb,var(--rd-bg-base) 70%,var(--rd-surface))}
.rd-md-pre-head{display:flex;align-items:center;justify-content:space-between;padding:4px 10px;border-bottom:1px solid var(--rd-line);font-size:10px;color:var(--rd-ink-3);font-family:var(--font-mono,ui-monospace,monospace)}
.rd-md-copy{border:0;background:transparent;color:var(--rd-accent);font:inherit;font-size:10px;font-weight:600;cursor:pointer;padding:2px 6px;border-radius:6px}
.rd-md-copy:hover{background:color-mix(in srgb,var(--rd-accent) 12%,transparent)}
.rd-md-pre{margin:0;padding:11px 13px;overflow:auto;font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:11.5px;line-height:1.55}
.rd-md-quote{margin:.6em 0;padding:6px 12px;border-left:3px solid var(--rd-accent);color:var(--rd-ink-2);background:color-mix(in srgb,var(--rd-accent) 6%,transparent);border-radius:0 8px 8px 0}
.rd-md-list{margin:.5em 0;padding-left:22px}
.rd-md-task{list-style:none;margin-left:-16px}
.rd-md-link{color:var(--rd-accent);text-decoration:underline;text-underline-offset:2px}
.rd-md-hr{border:0;border-top:1px solid var(--rd-line);margin:1.2em 0}
.rd-csv-preview{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.rd-csv-meta{flex:none;padding:6px 14px;font-size:10.5px;color:var(--rd-ink-2);border-bottom:1px solid var(--rd-line);display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;font-variant-numeric:tabular-nums}
.rd-csv-filter{display:flex;align-items:center;gap:6px;flex:1 1 132px;min-width:0}
.rd-csv-filter .rd-meta-input{min-width:0;width:100%}
.rd-table .rd-csv-empty{text-align:center;padding:16px 8px;color:var(--rd-ink-2)}
.rd-table-wrap{flex:1;min-height:0;overflow:auto;padding:8px 12px}
.rd-table{border-collapse:collapse;width:100%;font-size:11.5px}
.rd-table th,.rd-table td{border:1px solid var(--rd-line);padding:5px 9px;text-align:left;vertical-align:top;max-width:260px;overflow-wrap:anywhere}
.rd-table th{position:sticky;top:0;background:var(--rd-surface-strong);font-weight:650;z-index:1}
.rd-table .is-num{text-align:right;font-variant-numeric:tabular-nums}
.rd-table th.is-num .rd-th-btn{text-align:right}
.rd-th-sort{opacity:.42;font-size:9.5px}
.rd-th-btn{border:0;background:transparent;color:inherit;font:inherit;font-weight:650;cursor:pointer;padding:0;text-align:left;width:100%}
.rd-json-preview{flex:1;min-height:0;overflow:auto;padding:12px 16px;font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:11.5px;line-height:1.6}
.rd-json-line{white-space:pre-wrap;word-break:break-word}
.rd-json-toggle{display:block;width:100%;text-align:left;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;padding:0}
.rd-json-toggle:hover{background:color-mix(in srgb,var(--rd-accent) 8%,transparent);border-radius:4px}
.rd-json-caret{display:inline-block;width:13px;color:var(--rd-ink-3)}
.rd-json-key{color:#2563eb}.rd-root[data-theme="dark"] .rd-json-key{color:#7dd3fc}
.rd-json-str{color:#047857}.rd-root[data-theme="dark"] .rd-json-str{color:#6ee7b7}
.rd-json-num{color:#b45309}.rd-root[data-theme="dark"] .rd-json-num{color:#fcd34d}
.rd-json-bool{color:#7c3aed}.rd-root[data-theme="dark"] .rd-json-bool{color:#c4b5fd}
.rd-json-null,.rd-json-brace{color:var(--rd-ink-3)}
.rd-media-wrap{flex:1;min-height:0;display:grid;place-items:center;padding:24px;overflow:auto}
.rd-media-wrap video,.rd-media-wrap audio{max-width:100%;max-height:100%;border-radius:12px;outline:none}
.rd-image-wrap.is-checker{background-image:conic-gradient(rgba(128,128,128,0.12) 25%,transparent 0 50%,rgba(128,128,128,0.12) 0 75%,transparent 0);background-size:16px 16px}
.rd-image-zoom{transition:transform .16s ease;transform-origin:center center}
.rd-meta-editor{flex:none;display:flex;flex-direction:column;gap:6px;padding:8px 14px;border-top:1px solid var(--rd-line);background:color-mix(in srgb,var(--rd-surface) 65%,transparent)}
.rd-meta-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.rd-meta-input{
  flex:1;min-width:110px;height:26px;border-radius:8px;border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);color:var(--rd-ink);font:inherit;font-size:11px;padding:0 8px;outline:none;
}
.rd-meta-input:focus{border-color:var(--rd-accent)}
.rd-tag-composer{
  flex:1;min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap;
  min-height:28px;padding:2px 6px;border-radius:9px;border:1px solid var(--rd-line);
  background:var(--rd-surface-strong);
}
.rd-tag-composer:focus-within{border-color:var(--rd-accent)}
.rd-tag-composer .rd-meta-input{border:0;background:transparent;height:22px;padding:0 3px;min-width:90px}
.rd-mode-pill{
  border:1px solid color-mix(in srgb,var(--rd-accent) 28%,var(--rd-line));
  background:color-mix(in srgb,var(--rd-accent) 10%,var(--rd-surface-strong));
  color:var(--rd-accent);font:inherit;font-size:10.5px;font-weight:600;
  border-radius:999px;padding:2px 9px;cursor:pointer;
}
.rd-mode-pill:hover{background:color-mix(in srgb,var(--rd-accent) 18%,var(--rd-surface-strong))}

/* Row overflow / context menu */
.rd-ctx-menu{
  position:fixed;z-index:160;min-width:180px;max-width:240px;padding:5px;border-radius:14px;
  border:1px solid var(--rd-line);background:var(--rd-surface-strong);
  backdrop-filter:blur(20px) saturate(170%);-webkit-backdrop-filter:blur(20px) saturate(170%);
  box-shadow:0 18px 44px -14px rgba(10,16,32,0.36);display:flex;flex-direction:column;gap:1px;
  animation:rd-fade .12s ease both;
}
.rd-ctx-item{
  display:flex;align-items:center;gap:8px;padding:7px 10px;border:0;border-radius:9px;
  background:transparent;color:var(--rd-ink);font:inherit;font-size:11.5px;text-align:left;cursor:pointer;
}
.rd-ctx-item:hover:not(:disabled){background:color-mix(in srgb,var(--rd-accent) 12%,transparent);color:var(--rd-accent)}
.rd-ctx-item.is-danger:hover:not(:disabled){background:color-mix(in srgb,var(--rd-danger) 12%,transparent);color:var(--rd-danger)}
.rd-ctx-item:disabled{opacity:.4;cursor:not-allowed}
.rd-ctx-sep{height:1px;background:var(--rd-line);margin:3px 6px}

/* Command Palette & Workspace Tools Modal */
.rd-palette{width:min(540px,100%);max-height:min(560px,calc(100dvh - 40px));border-radius:26px!important;animation:rd-dialog-in .4s var(--rd-spring) both}
.rd-palette-input-wrap{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--rd-line)}
.rd-palette-input{flex:1;border:0;background:transparent;color:var(--rd-ink);font:inherit;font-size:13.5px;outline:none}
.rd-palette-list{
  flex:1;min-height:0;overflow-y:auto;padding:6px 6px 12px;display:flex;flex-direction:column;gap:2px;
  mask-image:linear-gradient(to bottom,#000 calc(100% - 14px),transparent);
  -webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 14px),transparent);
}
.rd-palette-foot{
  flex:none;display:flex;align-items:center;justify-content:flex-end;gap:10px;
  padding:7px 14px;border-top:1px solid var(--rd-line);font-size:10.5px;color:var(--rd-ink-3);
}
.rd-palette-sec{font-size:10px;font-weight:650;letter-spacing:.06em;text-transform:uppercase;color:var(--rd-ink-3);padding:8px 10px 3px}
.rd-palette-item{
  flex:none;min-width:0;overflow-wrap:anywhere;
  display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;border:0;border-radius:10px;
  background:transparent;color:var(--rd-ink);font:inherit;font-size:12px;text-align:left;cursor:pointer;
}
.rd-palette-item:hover,.rd-palette-item[data-active="true"]{background:color-mix(in srgb,var(--rd-accent) 14%,transparent);color:var(--rd-accent)}
.rd-palette-sub{font-size:10px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}
.rd-tool-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border-radius:12px;border:1px solid var(--rd-line);background:var(--rd-surface)}
.rd-tool-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.rd-tool-title{font-size:12px;font-weight:600;color:var(--rd-ink);overflow-wrap:anywhere;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.rd-tool-sub{font-size:10.5px;color:var(--rd-ink-3);overflow-wrap:anywhere}
.rd-keep-badge{
  display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:650;
  color:#047857;background:color-mix(in srgb,#10b981 14%,transparent);border:1px solid color-mix(in srgb,#10b981 26%,transparent);
}
.rd-root[data-theme="dark"] .rd-keep-badge{color:#6ee7b7}
.rd-danger-link{color:var(--rd-danger)}
.rd-danger-link:hover{background:color-mix(in srgb,var(--rd-danger) 12%,transparent)}
.rd-diag-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}
.rd-diag-kv{padding:9px 11px;border-radius:12px;border:1px solid var(--rd-line);background:var(--rd-surface);display:flex;flex-direction:column;gap:3px}
.rd-diag-kv.is-wide{grid-column:1/-1}
.rd-store-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.rd-store-pill{
  display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:600;
  background:var(--rd-surface-strong);border:1px solid var(--rd-line);
}
.rd-diag-k{font-size:10px;color:var(--rd-ink-3)}
.rd-diag-v{font-size:12px;font-weight:650;color:var(--rd-ink);overflow-wrap:anywhere}
.rd-ok-pill{color:#059669;font-weight:650}.rd-err-pill{color:var(--rd-danger);font-weight:650}

`;var Sa="https://github.com/FelixJiashengFu/dsh-recent-deliverables";function qn(t){let e=new Set;if(Array.isArray(t))for(let n of t){if(typeof n!="string")continue;let i=n.trim();if(!(!i||i.length>256||/[\u0000-\u001f\u007f]/.test(i))&&(e.add(i),e.size===12))break}return[...e]}function nn(t){if(!Number.isFinite(t)||t<=0)return"";let e=["B","KB","MB","GB","TB"],n=t,i=0;for(;n>=1024&&i<e.length-1;)n/=1024,i+=1;let o=i===0||n>=100?0:1;return`${n.toFixed(o)} ${e[i]}`}function Mo(t){return t<10?`0${t}`:String(t)}function Dn(t){let e=new Date(t);return new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()}function Yn(t){let e=new Date(t);return`${Mo(e.getHours())}:${Mo(e.getMinutes())}`}function Ca(t,e,n){let i=Math.round((Dn(e)-Dn(t))/864e5);if(i<=0)return Yt(n,"day.today");if(i===1)return Yt(n,"day.yesterday");if(i<7)return Yt(n,"day.daysAgo",{n:i});let o=new Date(t);return n==="zh"?`${o.getMonth()+1}\u6708${o.getDate()}\u65E5`:o.toLocaleDateString("en",{month:"short",day:"numeric"})}function yn(t,e,n){if(!Number.isFinite(t)||t<=0)return"";let i=Math.max(0,e-t);if(i<6e4)return Yt(n,"time.justNow");if(i<36e5)return Yt(n,"time.minutesAgo",{n:Math.floor(i/6e4)});let o=Math.round((Dn(e)-Dn(t))/864e5);return o<=0?Yn(t):o===1?`${Yt(n,"day.yesterday")} ${Yn(t)}`:Ca(t,e,n)}function Co(t){return String(Dn(t))}function za(t,e){if(e==null)return!0;if(t==null||typeof t.closest!="function")return!1;let n=t.closest('button, input, textarea, select, a, [contenteditable="true"]');return n!==null&&n!==e}function zo(t,e,n){return{right:t.right-e,top:t.top+n}}function Kn(t,e,n,i){let s=Number.isFinite(i?.width)?i.width:window.innerWidth,u=Number.isFinite(i?.height)?i.height:window.innerHeight,w=Math.max(8,s-e-8),z=Math.max(8,u-n-8);return{right:Math.min(Math.max(t.right,8),w),top:Math.min(Math.max(t.top,8),z)}}function Jn(t,e){let n=Number.isFinite(e?.width)?e.width:window.innerWidth,i=Number.isFinite(e?.height)?e.height:window.innerHeight,o=Math.max(1,n-16),s=Math.max(1,i-16);return{width:Math.round(Math.min(o,Math.max(Math.min(300,o),t.width))),height:Math.round(Math.min(s,Math.max(Math.min(280,s),t.height)))}}function Ea(t,e,n,i,o){let s=Number.isFinite(o?.width)?o.width:window.innerWidth,u=Number.isFinite(o?.height)?o.height:window.innerHeight,w=Jn({width:0,height:0},{width:s,height:u}),z=t.left,h=t.top,a=t.left+t.width,b=t.top+t.height;return e.includes("w")&&(z=Math.min(a-w.width,Math.max(8,z+n))),e.includes("e")&&(a=Math.max(z+w.width,Math.min(s-8,a+n))),e.includes("n")&&(h=Math.min(b-w.height,Math.max(8,h+i))),e.includes("s")&&(b=Math.max(h+w.height,Math.min(u-8,b+i))),{left:z,top:h,right:s-a,width:a-z,height:b-h}}function Eo(t,e,n,i){let o=new Set(i);for(let s=Math.max(0,Math.min(e,n));s<=Math.min(t.length-1,Math.max(e,n));s+=1)o.add(t[s]);return o}function kn(t){return(t?.kind==="emoji"||t?.kind==="preset")&&typeof t.value=="string"&&t.value.trim()?{kind:"emoji",value:t.value.trim().slice(0,32)}:t?.kind==="image"&&typeof t.value=="string"&&t.value.length<=28e5&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(t.value)?{kind:"image",value:t.value}:{kind:"default",value:""}}var fi=["newest","oldest","name","size","kind","presented"],hi=["day","none","kind","directory"],gi=["list","compact","grid"];function So(t,e){if(!Array.isArray(t))return[];let n=new Set,i=[];for(let o of t){if(typeof o!="string")continue;let s=o.trim().slice(0,4096);if(!(!s||n.has(s))&&(n.add(s),i.push(s),i.length>=e))break}return i}function Qr(t){let e=t!==null&&typeof t=="object"?t:{},n=typeof e.filter=="string"?e.filter:"all",i=n==="all"||n==="present"||n==="pinned"||Vn.includes(n)||/^custom-[a-z0-9-]{1,80}$/.test(n);return{collapsed:e.collapsed===!0,filter:i?n:"all",filterMode:e.filterMode==="directories"?"directories":e.filterMode==="categories"?"categories":e.organizerMode==="directory"?"directories":"categories",directory:typeof e.directory=="string"?e.directory.slice(0,4096):null,right:Number.isFinite(e.right)?e.right:null,top:Number.isFinite(e.top)?e.top:null,size:Number.isFinite(e.size?.width)&&e.size.width>0&&Number.isFinite(e.size?.height)&&e.size.height>0?{width:Math.min(1e4,Math.round(e.size.width)),height:Math.min(1e4,Math.round(e.size.height))}:null,showTime:e.showTime!==!1,showClock:e.showClock===!0,showWeather:e.showWeather===!0,language:e.language==="zh"||e.language==="en"?e.language:"auto",themeMode:e.themeMode==="light"||e.themeMode==="dark"?e.themeMode:"auto",glassStyle:e.glassStyle==="frosted"?"frosted":"liquid",sortBy:fi.includes(e.sortBy)?e.sortBy:"newest",groupBy:hi.includes(e.groupBy)?e.groupBy:"day",viewMode:gi.includes(e.viewMode)?e.viewMode:"list",splitRatio:Number.isFinite(e.splitRatio)&&e.splitRatio>=.24&&e.splitRatio<=.68?Math.round(e.splitRatio*1e3)/1e3:.38,pinnedPaths:So(e.pinnedPaths,200),recentPaths:So(e.recentPaths,10),savedSearches:qn(e.savedSearches),avatar:kn(e.avatar)}}function Ta(t,e){return!e||!t?.target||typeof t.composedPath=="function"&&t.composedPath().includes(e)?!1:!e.contains(t.target)}function To(t){return new Promise((e,n)=>{if(!t||!Xn.includes(t.type)){n(new Error("imageInvalid"));return}if(t.size>2097152){n(new Error("imageTooLarge"));return}let i=new FileReader;i.onerror=()=>n(new Error("imageInvalid")),i.onload=()=>{let o=kn({kind:"image",value:i.result});if(o.kind!=="image"){n(new Error("imageInvalid"));return}let s=new Image;s.onerror=()=>n(new Error("imageInvalid")),s.onload=()=>{!s.naturalWidth||!s.naturalHeight?n(new Error("imageInvalid")):e(o)},s.src=o.value},i.readAsDataURL(t)})}function No(t,e){return t===0?{emoji:e?"\u2600\uFE0F":"\u{1F319}",key:"clear"}:t===1||t===2?{emoji:e?"\u{1F324}\uFE0F":"\u2601\uFE0F",key:"partly"}:t===3?{emoji:"\u2601\uFE0F",key:"cloudy"}:[45,48].includes(t)?{emoji:"\u{1F32B}\uFE0F",key:"fog"}:[51,53,55].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"drizzle"}:[56,57,66,67].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"freezing"}:[61,63,65].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"rain"}:[71,73,75,77,85,86].includes(t)?{emoji:"\u{1F328}\uFE0F",key:"snow"}:[80,81,82].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"showers"}:[95,96,97,99].includes(t)?{emoji:"\u26C8\uFE0F",key:"thunder"}:{emoji:"\u2014",key:"unknown"}}function Lo(t,e){return new Intl.DateTimeFormat(e==="zh"?"zh-CN":"en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(t))}function Zn(){return{categories:{names:[],hidden:[],order:[],custom:[]},directories:{extra:[],disabled:[],names:[],order:[]}}}function Na(t,e,n=null){if(!e||e.key==="all")return!0;if(e.key==="present")return t.origin==="present";if(e.key==="pinned")return!!n?.has(t.path);if(!e.custom)return t.kind===e.key;let i="";if(typeof t.ext=="string")i=t.ext.toLowerCase();else{let o=String(t.name||""),s=o.lastIndexOf(".");s>0&&s<o.length-1&&(i=o.slice(s+1).toLowerCase())}return(!e.custom.extensions.length||e.custom.extensions.includes(i))&&(!e.custom.contains||String(t.name||"").toLowerCase().includes(e.custom.contains.toLowerCase()))}function Qn(t,e){if(!e)return!0;let n=s=>String(s||"").replace(/\\/g,"/").replace(/\/+$/,"")||"/",i=n(t.path),o=n(e);return(/^[A-Za-z]:/.test(o)||o.startsWith("//"))&&(i=i.toLowerCase(),o=o.toLowerCase()),o==="/"?i.startsWith("/"):i===o||i.startsWith(`${o}/`)}function La(t,e,n,i=!1,o=null){let s=e?.categories||Zn().categories,u=new Map(s.names.map(h=>[h.id,h.label])),w=new Map(s.order.map((h,a)=>[h,a]));return(o&&o.size>0&&!i?["all","pinned","present",...Vn]:["all","present",...Vn]).map(h=>({key:h,label:u.get(h)||Yt(n,h==="all"?"filter.all":h==="present"?"filter.present":h==="pinned"?"filter.pinned":`kind.${h}`)})).concat(s.custom.map(h=>({key:h.id,label:u.get(h.id)||h.name,custom:h}))).map((h,a)=>({...h,defaultRank:a,count:t.filter(b=>Na(b,h,o)).length})).filter(h=>i||!s.hidden.includes(h.key)&&(h.count>0||h.key==="all"||h.custom)).sort((h,a)=>(w.get(h.key)??1e3+h.defaultRank)-(w.get(a.key)??1e3+a.defaultRank))}function Ra(t,e,n){let i=[...t],o=i.indexOf(e),s=o+n;return o>=0&&s>=0&&s<i.length&&([i[o],i[s]]=[i[s],i[o]]),i}var mi={b:1,kb:1024,mb:1024*1024,gb:1024*1024*1024};function bi(t){let e=/^([<>]=?)(\d+(?:\.\d+)?)(b|kb|mb|gb)?$/i.exec(t);if(!e)return null;let n=Number.parseFloat(e[2]),i=mi[(e[3]||"b").toLowerCase()]||1;return Number.isFinite(n)?{op:e[1],bytes:n*i}:null}function*xi(t){let e="",n=!1;for(let i of t.replace(/[“”]/g,'"'))i==='"'&&(n=!n),!n&&/\s/.test(i)?(e&&(yield e),e=""):e+=i;e&&(yield e)}function wi(t){let e=/^(after|before):(\d{4})-(\d{2})-(\d{2})$/.exec(t);if(!e)return null;let n=new Date(t.slice(-10)+"T00:00:00");return n.getFullYear()!==+e[2]||n.getMonth()+1!==+e[3]||n.getDate()!==+e[4]?null:{op:e[1],time:n.getTime()}}function Ro(){return{terms:[],exts:[],isFlags:[],folders:[],tags:[],sizeChecks:[],dateChecks:[]}}var vi=new Set(["present","delivered","pinned","pin","star","preview","previewable"]);function Ao(t){let e={empty:!0,...Ro(),excluded:null};for(let n of xi(String(t||""))){let i=n.startsWith("-")&&n.length>1,o=i?n.slice(1):n,s=o.replace(/"/g,"").trim();if(!s)continue;e.empty=!1,i&&!e.excluded&&(e.excluded=Ro());let u=i?e.excluded:e,w=s.toLowerCase();if(o.startsWith('"'))u.terms.push(s);else if(w.startsWith("ext:")&&w.length>4)u.exts.push(w.slice(4).replace(/^\.+/,""));else if(w.startsWith("is:")&&vi.has(w.slice(3)))u.isFlags.push(w.slice(3));else if(w.startsWith("in:")&&w.length>3)u.folders.push(w.slice(3).replace(/\\/g,"/"));else if(w.startsWith("tag:")&&w.length>4)u.tags.push(w.slice(4));else{let z=wi(w),h=bi(w);z?u.dateChecks.push(z):h?u.sizeChecks.push(h):u.terms.push(s)}}return e}function yi(t,e,n){return e==="present"||e==="delivered"?t.origin==="present":e==="pinned"||e==="pin"||e==="star"?!!n?.has(t.path):!!t.previewable}function ki(t,e){return e.op===">"?t>e.bytes:e.op===">="?t>=e.bytes:e.op==="<"?t<e.bytes:t<=e.bytes}function Po(t,e,n,i){if(e.exts.length&&e.exts.includes(String(t.ext||"").toLowerCase())!==i)return!1;for(let s of e.isFlags)if(yi(t,s,n)!==i)return!1;for(let s of e.dateChecks)if((Number.isFinite(t.mtime)&&(s.op==="after"?t.mtime>=s.time:t.mtime<s.time))!==i)return!1;for(let s of e.sizeChecks)if(ki(Number(t.bytes)||0,s)!==i)return!1;if(e.folders.length){let s=String(t.path||"").toLowerCase().replace(/\\/g,"/"),u=String(t.rootLabel||"").toLowerCase().replace(/\\/g,"/");for(let w of e.folders)if((s.includes(w)||u.includes(w))!==i)return!1}let o=Array.isArray(t.tags)?t.tags:[];for(let s of e.tags)if(o.some(u=>String(u).toLowerCase().includes(s))!==i)return!1;if(e.terms.length){let s=[t.name,t.description,t.sessionTitle,t.rootLabel,t.note,...o].filter(Boolean).map(u=>String(u).toLowerCase());for(let u of e.terms){let w=u.toLowerCase();if(s.some(z=>z.includes(w))!==i)return!1}}return!0}function Do(t,e,n){return!e||e.empty?!0:Po(t,e,n,!0)&&(!e.excluded||Po(t,e.excluded,n,!1))}function Bo(t,e="newest",n=null){let i=Array.isArray(t)?[...t]:[],o=s=>n?.has(s.path)?1:0;return i.sort((s,u)=>{let w=o(u)-o(s);if(w!==0)return w;if(e==="oldest")return(s.mtime||0)-(u.mtime||0);if(e==="name")return String(s.name||"").localeCompare(String(u.name||""));if(e==="size")return(u.bytes||0)-(s.bytes||0);if(e==="kind"){let z=String(s.kind||"").localeCompare(String(u.kind||""));return z!==0?z:(u.mtime||0)-(s.mtime||0)}if(e==="presented"){let z=(u.origin==="present"?1:0)-(s.origin==="present"?1:0);if(z!==0)return z}return(u.mtime||0)-(s.mtime||0)}),i}function Fo(t,e="day",n,i,o=!0,s=null){let u=[],w=e==="day"&&!o?"none":e,z=null,h=new Map;for(let a of t){let b=s?.has(a.path),y="all",M="";if(b&&w!=="none"?(y="pinned",M=Yt(i,"group.pinned")):w==="day"?(y=`d-${Co(a.mtime)}`,M=Ca(a.mtime,n,i)):w==="kind"?(y=`k-${a.kind||"other"}`,M=Yt(i,`kind.${a.kind||"other"}`)):w==="directory"&&(y=`dir-${a.rootLabel||"other"}`,M=a.rootLabel||Yt(i,"filter.allDirs")),w!=="none"&&y!==z){let S=(h.get(y)||0)+1;h.set(y,S),u.push({kind:"header",key:S===1?y:`${y}-${S}`,label:M}),z=y}u.push({kind:"item",key:a.path,item:a})}return u}function ea(t,e=68){let n=String(t||"");if(n.length<=e)return n;let i=Math.max(12,Math.floor((e-1)*.42)),o=Math.max(12,e-1-i);return`${n.slice(0,i)}\u2026${n.slice(-o)}`}function ta(t,e,n){let i=String(e??"");if(!i||!Array.isArray(n)||n.length===0)return i;let o=n.map(w=>String(w||"").trim()).filter(w=>w.length>=1).sort((w,z)=>z.length-w.length).slice(0,8).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));if(o.length===0)return i;let s;try{s=new RegExp(`(${o.join("|")})`,"gi")}catch{return i}let u=i.split(s);return u.length<=1?i:u.map((w,z)=>z%2===1?t("mark",{key:z,className:"rd-mark"},w):w)}function Mi(t){if(typeof t!="string")return null;let e=t.trim();return/^https?:\/\//i.test(e)||/^mailto:/i.test(e)?e:null}function ln(t,e,n,i){let o=[],s=/(`[^`\n]+`|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g,u=0,w,z=0;for(;(w=s.exec(e))!==null;){w.index>u&&o.push(e.slice(u,w.index));let h=w[0],a=`${n}-${z++}`;if(h.startsWith("`"))o.push(t("code",{key:a,className:"rd-md-code"},h.slice(1,-1)));else if(h.startsWith("**"))o.push(t("strong",{key:a},h.slice(2,-2)));else if(h.startsWith("~~"))o.push(t("del",{key:a},h.slice(2,-2)));else if(h.startsWith("*"))o.push(t("em",{key:a},h.slice(1,-1)));else if(h.startsWith("[")){let b=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(h),y=b?Mi(b[2]):null;b&&y?o.push(t("a",{key:a,className:"rd-md-link",href:y,target:"_blank",rel:"noopener noreferrer",onClick:i?M=>{M.preventDefault(),i(y)}:void 0},b[1])):o.push(h)}u=w.index+h.length}return u<e.length&&o.push(e.slice(u)),o}function Oo(t){return t.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(e=>e.trim())}function Io(t,e,{onOpenLink:n,onCopy:i}={}){let o=String(e||"").replace(/\r\n?/g,`
`).split(`
`),s=[],u=0,w=0;for(;u<o.length;){let z=o[u];if(!z.trim()){u+=1;continue}let h=/^```([^\s`]*)/.exec(z.trim());if(h){let S=h[1]||"",k=[];for(u+=1;u<o.length&&!o[u].trim().startsWith("```");)k.push(o[u]),u+=1;u<o.length&&(u+=1);let H=k.join(`
`);s.push(t("div",{key:`b-${w++}`,className:"rd-md-pre-wrap"},t("div",{className:"rd-md-pre-head"},t("span",null,S||"code"),i?t("button",{type:"button",className:"rd-md-copy",onClick:()=>i(H)},"Copy"):null),t("pre",{className:"rd-md-pre"},t("code",null,H))));continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(z.trim())){s.push(t("hr",{key:`b-${w++}`,className:"rd-md-hr"})),u+=1;continue}let a=/^(#{1,6})\s+(.*)$/.exec(z);if(a){let S=a[1].length,k=`h${S}`;s.push(t(k,{key:`b-${w++}`,className:`rd-md-h rd-md-h${S}`},...ln(t,a[2],`h-${w}`,n))),u+=1;continue}if(z.includes("|")&&u+1<o.length&&/^\s*\|?[\s:-]+\|[\s|:-]*\|?\s*$/.test(o[u+1])){let S=Oo(z);u+=2;let k=[];for(;u<o.length&&o[u].includes("|")&&o[u].trim();)k.push(Oo(o[u])),u+=1;s.push(t("div",{key:`b-${w++}`,className:"rd-table-wrap"},t("table",{className:"rd-table"},t("thead",null,t("tr",null,...S.map((H,I)=>t("th",{key:I},...ln(t,H,`th-${w}-${I}`,n))))),t("tbody",null,...k.slice(0,300).map((H,I)=>t("tr",{key:I},...S.map((L,D)=>t("td",{key:D},...ln(t,H[D]??"",`td-${w}-${I}-${D}`,n)))))))));continue}if(z.trimStart().startsWith(">")){let S=[];for(;u<o.length&&o[u].trimStart().startsWith(">");)S.push(o[u].replace(/^\s*>\s?/,"")),u+=1;s.push(t("blockquote",{key:`b-${w++}`,className:"rd-md-quote"},...ln(t,S.join(" "),`q-${w}`,n)));continue}let b=/^\s*[-*+]\s+(.*)$/.exec(z),y=/^\s*\d+\.\s+(.*)$/.exec(z);if(b||y){let S=!!y,k=[],H=S?/^\s*\d+\.\s+(.*)$/:/^\s*[-*+]\s+(.*)$/;for(;u<o.length;){let I=H.exec(o[u]);if(!I)break;k.push(I[1]),u+=1}s.push(t(S?"ol":"ul",{key:`b-${w++}`,className:"rd-md-list"},...k.map((I,L)=>{let D=/^\[( |x|X)\]\s+(.*)$/.exec(I);return D&&!S?t("li",{key:L,className:"rd-md-task"},t("span",{"aria-hidden":"true"},D[1].toLowerCase()==="x"?"\u2611 ":"\u2610 "),...ln(t,D[2],`li-${w}-${L}`,n)):t("li",{key:L},...ln(t,I,`li-${w}-${L}`,n))})));continue}let M=[];for(;u<o.length&&o[u].trim()&&!/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|(-{3,}|\*{3,}|_{3,})$)/.test(o[u]);)M.push(o[u]),u+=1;s.push(t("p",{key:`b-${w++}`,className:"rd-md-p"},...ln(t,M.join(" "),`p-${w}`,n)))}return t("div",{className:"rd-md-preview"},...s)}function Si(t,e=",",n=500){let i=String(t||"").replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`),o=[],s=[],u="",w=!1;for(let z=0;z<i.length;z+=1){let h=i[z];if(w){h==='"'?i[z+1]==='"'?(u+='"',z+=1):w=!1:u+=h;continue}if(h==='"'&&u.length===0)w=!0;else if(h===e)s.push(u),u="";else if(h===`
`){if(s.push(u),u="",s.some(a=>a.length>0)&&o.push(s),s=[],o.length>n+1)break}else u+=h}return(u.length>0||s.length>0)&&(s.push(u),s.some(z=>z.length>0)&&o.push(s)),{headers:o[0]||[],rows:o.slice(1,n+1),truncated:o.length>n+1}}var Ci=100;function zi(t,e){let n=Si(t,e==="tsv"?"	":","),i=n.headers.slice(0,Ci),o=n.rows.map(u=>u.slice(0,i.length)),s=i.map((u,w)=>{let z=o.slice(0,50).map(h=>String(h[w]??"").trim()).filter(Boolean);return z.length>0&&z.every(h=>/^-?\d+(?:\.\d+)?%?$/.test(h))});return{headers:i,rows:o,numericCols:s,truncated:n.truncated,wide:n.headers.length>i.length}}function Ei({React:t,h:e,text:n,ext:i,sortState:o,onSort:s,t:u}){let[w,z]=t.useState(""),h=t.useRef(null),a=t.useMemo(()=>zi(n,i),[n,i]),{numericCols:b}=a,y=o?.col??-1,M=o?.dir==="desc"?-1:1,S=w.trim(),k=t.useMemo(()=>{let H=S?new RegExp(S.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"iu"):null,I=H?a.rows.filter(L=>L.some(D=>H.test(D))):[...a.rows];return y>=0&&I.sort((L,D)=>{let K=L[y]??"",O=D[y]??"",Q=Number(K),J=Number(O);return K!==""&&O!==""&&Number.isFinite(Q)&&Number.isFinite(J)?(Q-J)*M:K.localeCompare(O)*M}),I.map((L,D)=>e("tr",{key:D},...a.headers.map((K,O)=>{let Q=L[O]??"",J=H?.exec(Q),ie={key:O,className:b[O]?"is-num":void 0};return J?e("td",ie,Q.slice(0,J.index),e("mark",{className:"rd-mark"},J[0]),Q.slice(J.index+J[0].length)):e("td",ie,Q)})))},[a,S,y,M,e]);return a.headers.length===0?e("pre",{className:"rd-text-preview"},n):e("div",{className:"rd-csv-preview"},e("div",{className:"rd-csv-meta"},e("div",{className:"rd-csv-filter"},e("input",{className:"rd-meta-input",type:"text",role:"searchbox",ref:h,value:w,maxLength:256,placeholder:u("preview.filterRows"),"aria-label":u("preview.filterRows"),onChange:H=>z(H.target.value)}),w?e("button",{type:"button",className:"rd-link",title:u("preview.clearFilter"),"aria-label":u("preview.clearFilter"),onClick:()=>{z(""),h.current?.focus()}},"\xD7"):null),e("span",{role:"status"},[u("preview.rowCount",{shown:k.length,total:a.rows.length,columns:a.headers.length}),a.truncated&&u("preview.truncated"),a.wide&&u("preview.truncatedColumns")].filter(Boolean).join(" \xB7 "))),e("div",{className:"rd-table-wrap"},e("table",{className:"rd-table rd-table-csv"},e("thead",null,e("tr",null,...a.headers.map((H,I)=>e("th",{key:I,className:b[I]?"is-num":void 0,"aria-sort":y===I?M===1?"ascending":"descending":void 0},e("button",{type:"button",className:"rd-th-btn",onClick:()=>s?.(I)},H||`Col ${I+1}`,e("span",{className:"rd-th-sort","aria-hidden":"true"},y===I?M===1?" \u2191":" \u2193":" \u2195")))))),e("tbody",null,S&&k.length===0?e("tr",null,e("td",{className:"rd-csv-empty",colSpan:a.headers.length},u("preview.noRows"))):k))))}function Go(t,e,n,i,o,{React:s,t:u,fileKey:w}){return t(Ei,{key:w,React:s,h:t,text:e,ext:n,sortState:i,onSort:o,t:u})}function $o({h:t,name:e,value:n,depth:i,path:o,collapsedMap:s,onToggle:u}){if(!(n!==null&&typeof n=="object")){let S=n===null?"rd-json-null":typeof n=="boolean"?"rd-json-bool":typeof n=="number"?"rd-json-num":"rd-json-str";return t("div",{className:"rd-json-line",style:{paddingLeft:`${i*14}px`}},e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,t("span",{className:S},JSON.stringify(n)))}let z=Array.isArray(n),h=z?n.map((S,k)=>k):Object.keys(n),a=i>=2||h.length>40,b=s[o]!==void 0?s[o]:a,y=z?"[":"{",M=z?"]":"}";return h.length===0?t("div",{className:"rd-json-line",style:{paddingLeft:`${i*14}px`}},e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,`${y}${M}`):t("div",null,t("button",{type:"button",className:"rd-json-toggle",style:{paddingLeft:`${i*14}px`},onClick:()=>u(o,!b)},t("span",{className:"rd-json-caret"},b?"\u25B8":"\u25BE"),e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,t("span",{className:"rd-json-brace"},b?`${y} \u2026 ${h.length} ${M}`:y)),b?null:h.slice(0,200).map(S=>t($o,{key:`${o}.${S}`,h:t,name:z?null:S,value:n[S],depth:i+1,path:`${o}.${S}`,collapsedMap:s,onToggle:u})),b?null:t("div",{className:"rd-json-line",style:{paddingLeft:`${i*14}px`}},h.length>200?t("span",{className:"rd-json-null"},`\u2026 (${h.length-200} more) `):null,M))}function Ho(t,e,n,i){let o;try{o=JSON.parse(e)}catch{return t("pre",{className:"rd-text-preview"},e)}return t("div",{className:"rd-json-preview"},t($o,{h:t,name:null,value:o,depth:0,path:"$",collapsedMap:n||{},onToggle:i}))}var Mr=require("react");var $t=require("react");var Bn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function an(t,e){let n=[],i=0,o=0;for(let s=0;s<t.length;s++){let u=t[s];u==="("?i++:u===")"?i--:u===e&&i===0&&(n.push(t.slice(o,s)),o=s+1)}return n.push(t.slice(o)),n.map(s=>s.trim()).filter(Boolean)}var Fn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function Mn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Fn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Da(t,e,n){let[i,o,s,u]=an(t," ");return u?[i==="right"?e-Mn(o,e):Mn(o,e),s==="bottom"?n-Mn(u,n):Mn(u,n)]:((i==="top"||i==="bottom"||o==="left"||o==="right")&&([i,o]=[o,i]),[Mn(i,e),Mn(o,n)])}var Uo=new WeakMap;function Sn(t,e=""){let n=Uo.get(t);if(n&&n.key===e)return n.ok;let i=!1;try{let o=document.createElement("canvas");o.width=o.height=1;let s=o.getContext("2d",{willReadFrequently:!0});s&&(s.drawImage(t,0,0,1,1),s.getImageData(0,0,1,1),i=!0)}catch{}return Uo.set(t,{key:e,ok:i}),i}var Pa=new WeakMap;function Ba(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Pa.get(t);if(!n){let i=n=new Set;Pa.set(t,i),t.addEventListener("load",()=>{Pa.delete(t),i.forEach(o=>o())},{once:!0})}return n.add(e),!1}var Ti=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},dn=new Map;function Ko(t){let e=dn.get(t);if(e)return dn.delete(t),dn.set(t,e),e;if(dn.size>=200){let n=dn.keys().next().value;n!==void 0&&dn.delete(n)}return e=new Image,Ti(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,dn.set(t,e),e}function Wo(t,e,n,i,o,s,u){let w=u.objectFit,z=o.w,h=o.h;if(w!=="fill"){let M=Math.min(o.w/n,o.h/i),S=w==="cover"?Math.max(o.w/n,o.h/i):w==="none"?1:w==="scale-down"?Math.min(1,M):M;z=n*S,h=i*S}let[a,b]=Da(u.objectPosition,o.w-z,o.h-h),y=s>0||z>o.w+.5||h>o.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(o.x,o.y,o.w,o.h,s),t.clip()),t.drawImage(e,o.x+a,o.y+b,z,h),y&&t.restore()}var _o=new WeakMap,Xo=!1;function Ni(t,e,n,i,o,s){if(Xo)return;let u=`${n}|${s}|${Math.round(i.w)}x${Math.round(i.h)}`,w=_o.get(e);if(!w||w.key!==u){let z=e.cloneNode(!0),h=[e,...e.querySelectorAll("*")],a=[z,...z.querySelectorAll("*")];h.forEach((y,M)=>{let S=getComputedStyle(y),k=a[M];k.removeAttribute("class"),k.style.fill=S.fill,k.style.stroke=S.stroke,k.style.animation="none"}),z.setAttribute("xmlns","http://www.w3.org/2000/svg"),z.setAttribute("width",String(i.w)),z.setAttribute("height",String(i.h)),z.style.color=n;let b=new Image;b.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(z))}`,w={key:u,image:b},_o.set(e,w)}Ba(w.image,o)&&(Sn(w.image)?t.drawImage(w.image,i.x,i.y,i.w,i.h):Xo=!0)}function Vo(t,e){let n=[];for(let i of t){let o=an(i," "),s=[];for(;o.length&&/^-?[\d.]+(%|px)$/.test(o[o.length-1]);)s.unshift(o.pop());if(!o.length)continue;let u=o.join(" ").replace(/currentcolor/gi,e);s.length||n.push({color:u,at:null,px:!1});for(let w of s)n.push({color:u,at:parseFloat(w),px:w.endsWith("px")})}return n.length>1?n:null}function Li(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!i)return null;let o=!!i[1],s=an(i[3],","),u=s[0]??"",w=u.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),z=w===""&&u!=="";if(i[2]==="linear"){let S=Math.PI,k="",H=z;if(/^to\s/.test(w)){let L=/top/.test(w)?"t":/bottom/.test(w)?"b":"",D=/left/.test(w)?"l":/right/.test(w)?"r":"";L&&D?k=L+D:S={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[L||D]??Math.PI,H=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(w)){let L=parseFloat(w);S=w.endsWith("turn")?L*Math.PI*2:w.endsWith("grad")?L*Math.PI/200:w.endsWith("rad")?L:L*Math.PI/180,H=!0}let I=Vo(H?s.slice(1):s,e);return I&&{kind:"linear",repeating:o,stops:I,angle:S,corner:k}}let h=z||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(w),[a="",b="center"]=h?w.split(/\s*\bat\s+/):[],y=a.match(/-?[\d.]+(px|%)/g)??[],M=Vo(h?s.slice(1):s,e);return M&&{kind:"radial",repeating:o,stops:M,circle:/circle/.test(a)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(a)?.[0]??"farthest-corner",size:y,at:b}}var cn=new Map;function Ri(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,i=cn.get(n);if(i)return cn.delete(n),cn.set(n,i),i;if(cn.size>=300){let o=cn.keys().next().value;o!==void 0&&cn.delete(o)}return i=an(e,",").map(o=>Li(o,t.color)),cn.set(n,i),i}function jo(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function qo(t,e,n,i=1){let o=t.map(a=>a.at===null?null:a.px?a.at/Math.max(e,1e-6):a.at/100);o[0]===null&&(o[0]=0),o[o.length-1]===null&&(o[o.length-1]=1);for(let a=1;a<o.length;a++){if(o[a]===null){let b=a;for(;o[b]===null;)b++;let y=o[a-1],M=Math.max(o[b],y);for(let S=a;S<b;S++)o[S]=y+(M-y)*(S-a+1)/(b-a+1)}o[a]=Math.max(o[a],o[a-1])}let s=[];t.forEach((a,b)=>{let y=o[b],M=t[b-1],S=t[b+1],k=!Bn(a.color),H=k&&!!M&&Bn(M.color),I=k&&!!S&&Bn(S.color);H&&s.push([y,jo(M.color)]),I&&s.push([y,jo(S.color)]),!H&&!I&&s.push([y,a.color])});let u=s[0][0],w=s[s.length-1][0],z=w-u;if(n&&z>1e-4){let a=Math.floor(-u/z),b=Math.ceil((i-u)/z)-a;if(b>200)return null;let y=s;s=[];for(let M=a;M<a+b;M++)for(let[S,k]of y)s.push([S+M*z,k]);u+=a*z,w=u+b*z}let h=Math.max(w-u,.02/Math.max(e,1e-6));return{from:u,to:u+h,stops:s.map(([a,b])=>[Math.min(1,Math.max(0,(a-u)/h)),b])}}function Pi(t,e,n,i){if(e.kind==="linear"){let S=e.angle;if(e.corner){let Q=Math.atan2(i,n);S={tr:Q,br:Math.PI-Q,bl:Math.PI+Q,tl:-Q}[e.corner]??Q}let k=Math.sin(S),H=Math.cos(S),I=Math.abs(n*k)+Math.abs(i*H),L=qo(e.stops,I,e.repeating);if(!L)return;let D=Q=>n/2+k*I*(Q-.5),K=Q=>i/2-H*I*(Q-.5),O=t.createLinearGradient(D(L.from),K(L.from),D(L.to),K(L.to));for(let[Q,J]of L.stops)O.addColorStop(Q,J);t.fillStyle=O,t.fillRect(0,0,n,i);return}let[o,s]=Da(e.at,n,i),u=[Math.abs(o),Math.abs(n-o)],w=[Math.abs(s),Math.abs(i-s)],z=e.extent.startsWith("closest")?Math.min:Math.max,h=z(...u),a=z(...w);if(e.size.length?(h=Fn(e.size[0],n),a=e.size[1]?Fn(e.size[1],i):h):e.circle?h=a=e.extent.endsWith("corner")?Math.hypot(h,a):z(h,a):e.extent.endsWith("corner")&&(h*=Math.SQRT2,a*=Math.SQRT2),h<.01||a<.01)return;let b=qo(e.stops,h,e.repeating,Math.hypot(Math.max(...u)/h,Math.max(...w)/a));if(!b)return;let y=Math.max(0,h*b.from),M=t.createRadialGradient(0,0,y,0,0,Math.max(h*b.to,y+.001));for(let[S,k]of b.stops)M.addColorStop(S,k);t.save(),t.translate(o,s),t.scale(1,a/h),t.fillStyle=M,t.fillRect(-o,-s*h/a,n,i*h/a),t.restore()}function Ai(t,e,n,i,o){let s=Ri(e),u=an(e.backgroundSize,","),w=an(e.backgroundPosition,","),z=an(e.backgroundRepeat,",");for(let h=s.length-1;h>=0;h--){let a=s[h];if(!a)continue;let b=null,y=n.w,M=n.h;if(a.kind==="url"){if(b=Ko(a.src),!Ba(b,o)||!Sn(b))continue;y=b.naturalWidth,M=b.naturalHeight}let S=u[h%u.length]??"auto";if(S==="cover"||S==="contain"){let N=(S==="cover"?Math.max:Math.min)(n.w/y,n.h/M);y*=N,M*=N}else{let[N="auto",g="auto"]=an(S," "),U=y/M;N!=="auto"&&(y=Fn(N,n.w)),g!=="auto"&&(M=Fn(g,n.h)),b&&N!=="auto"&&g==="auto"&&(M=y/U),b&&N==="auto"&&g!=="auto"&&(y=M*U)}if(!(y>=.5&&M>=.5))continue;let[k,H]=Da(w[h%w.length]??"0% 0%",n.w-y,n.h-M),I=z[h%z.length]??"repeat",[L,D=L]=I.split(" "),K=I!=="repeat-y"&&L!=="no-repeat",O=I!=="repeat-x"&&D!=="no-repeat",Q=n.x+k,J=n.y+H,ie=K?Math.floor((i.x-Q)/y):0,ue=K?Math.floor((i.x+i.w-Q-.01)/y):0,X=O?Math.floor((i.y-J)/M):0,p=O?Math.floor((i.y+i.h-J-.01)/M):0;if(!((ue-ie+1)*(p-X+1)>400))try{for(let N=X;N<=p;N++)for(let g=ie;g<=ue;g++)t.save(),t.translate(Q+g*y,J+N*M),b?t.drawImage(b,0,0,y,M):Pi(t,a,y,M),t.restore()}catch{t.restore()}}}function Di(t,e,n,i,o,s,u,w){let z=e.textContent??"",h=z.replace(/\s+/g," ").trim();if(!h)return;w.selectNodeContents(e);let a=[...w.getClientRects()].filter(D=>D.width>.5);if(!a.some(u))return;let b=n.textTransform;b==="uppercase"?h=h.toLocaleUpperCase(s):b==="lowercase"?h=h.toLocaleLowerCase(s):b==="capitalize"&&(h=h.replace(/(^|\s)(\S)/g,(D,K,O)=>K+O.toUpperCase()));let y=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let M=t.measureText("Hg\xC4\xB0\xC5\x9F"),S=M.fontBoundingBoxAscent,k=M.fontBoundingBoxDescent,H=t.measureText(" ").width,I=h.split(" "),L=0;a.forEach((D,K)=>{let O="";if(K===a.length-1)O=I.slice(L).join(" ");else for(;L<I.length;){let ie=O?`${O} ${I[L]}`:I[L];if(O&&t.measureText(ie).width>D.width+1)break;O=ie,L++}if(!O||!u(D))return;let Q=K===0&&!y&&/^\s/.test(z)&&D.width-t.measureText(O).width>H*.5?H:0,J=D.top-o+(D.height-(S+k))/2+S;t.fillText(O,D.left-i+Q,J)})}var en;function Bi(t,e,n,i){let o=t.getTransform(),s=o.a,u=o.d,w=Math.max(0,Math.floor(e.x*s+o.e)),z=Math.max(0,Math.floor(e.y*u+o.f)),h=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*s+o.e))-w,a=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*u+o.f))-z;if(h<1||a<1)return;let b=Math.ceil(i*s*3);en??=document.createElement("canvas"),en.width=h+2*b,en.height=a+2*b;let y=en.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,w,z,h,a,b,b,h,a),y.drawImage(en,b,b,1,a,0,b,b,a),y.drawImage(en,b+h-1,b,1,a,b+h,b,b,a),y.drawImage(en,0,b,h+2*b,1,0,0,h+2*b,b),y.drawImage(en,0,b+a-1,h+2*b,1,0,b+a,h+2*b,b),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(w,z,h,a),t.filter=`blur(${i*s}px)`,t.drawImage(en,w-b,z-b),t.restore())}function Fi(t,e){let n=t.position!=="static",i=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return i?[i<0?0:3,i]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Oi(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let k=new Path2D;return k.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),k}let i=/^inset\((.*)\)$/s.exec(t);if(!i)return null;let[o,s=""]=i[1].split(/\s+round\s+/),u=(k,H)=>k.endsWith("%")?parseFloat(k)/100*H:parseFloat(k)||0,w=o.trim().split(/\s+/),z=u(w[0],e.h),h=u(w[1]??w[0],e.w),a=u(w[2]??w[0],e.h),b=u(w[3]??w[1]??w[0],e.w),y=Math.max(0,e.w-b-h),M=Math.max(0,e.h-z-a),S=new Path2D;return S.roundRect(e.x+b,e.y+z,y,M,Math.min(s?u(s.trim().split(/\s+/)[0],Math.min(y,M)):0,y/2,M/2)),S}var Yo=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Aa;function Ii(t){if(Aa?.of===t)return Aa.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Aa={of:t,is:e},e}function Fa(t,e,n){let{origin:i,region:o,pinnedIn:s,skip:u,onStale:w,cacheKey:z=document.documentElement.className,found:h}=n,a=i.left,b=i.top,y=[],M=L=>!o||L.right>o.left&&L.left<o.right&&L.bottom>o.top&&L.top<o.bottom,S=Ii(document.documentElement.lang),k=document.createRange(),H=(L,D,K=!1,O=getComputedStyle(L),Q)=>{if(u?.(L)||O.display==="none"||O.visibility==="hidden")return;let J=D*Number(O.opacity);if(J<.01)return;if(!K&&L!==e&&(O.position==="fixed"||O.position==="sticky")){y.push({element:L,opacity:D}),h?.pinned.push(L);return}let ie=()=>{let N=/flex|grid/.test(O.display),g=[];for(let U of L.childNodes){if(!(U instanceof Element)){g.push({node:U,childStyle:null,layer:1,z:0});continue}let $=getComputedStyle(U),ee;if($.position!=="fixed"&&$.position!=="sticky"&&$.display!=="contents"&&(ee=U.getBoundingClientRect(),Yo(ee)||!M(ee)))continue;let[Z,oe]=Fi($,N);g.push({node:U,childStyle:$,layer:Z,z:oe,rect:ee})}g.sort((U,$)=>U.layer-$.layer||U.z-$.z);for(let{node:U,childStyle:$,rect:ee}of g)$?H(U,J,!1,$,ee):U.nodeType===Node.TEXT_NODE&&(t.globalAlpha=J,Di(t,U,O,a,b,S,M,k))};if(O.display==="contents"){ie();return}let ue=Q??L.getBoundingClientRect();if(Yo(ue)||!M(ue))return;if(h){if(K)h.touched=!0;else if(!h.loose){let N=L.style;h.loose=O.animationName!=="none"||O.backgroundImage!=="none"&&O.backgroundAttachment.includes("fixed")||!!N&&!!(N.transform||N.translate||N.rotate||N.scale)}}let X={x:ue.left-a,y:ue.top-b,w:ue.width,h:ue.height},p=Oi(O.clipPath,X);p&&(t.save(),t.clip(p));try{I(L,O,ue,X,J,ie)}finally{p&&t.restore()}},I=(L,D,K,O,Q,J)=>{let ie=Math.min(parseFloat(D.borderTopLeftRadius)||0,K.width/2,K.height/2),ue=/blur\(([\d.]+)px\)/.exec(D.backdropFilter);ue&&Bi(t,O,ie,Number(ue[1])),t.globalAlpha=Q;let X=D.backgroundClip!=="text";if(X&&Bn(D.backgroundColor)&&(t.beginPath(),t.roundRect(O.x,O.y,O.w,O.h,ie),t.fillStyle=D.backgroundColor,t.fill()),X&&D.backgroundImage!=="none"){let g={...O};o&&(g.x=Math.max(O.x,o.left-a),g.y=Math.max(O.y,o.top-b),g.w=Math.min(O.x+O.w,o.right-a)-g.x,g.h=Math.min(O.y+O.h,o.bottom-b)-g.y);let U=D.backgroundAttachment.includes("fixed")?{x:-a,y:-b,w:innerWidth,h:innerHeight}:O;t.save(),t.beginPath(),t.roundRect(O.x,O.y,O.w,O.h,ie),t.clip(),Ai(t,D,U,g,w),t.restore()}let p=parseFloat(D.borderTopWidth)||0;if(p>0&&D.borderTopStyle!=="none"&&Bn(D.borderTopColor)&&(t.beginPath(),t.roundRect(O.x+p/2,O.y+p/2,O.w-p,O.h-p,Math.max(0,ie-p/2)),t.lineWidth=p,t.strokeStyle=D.borderTopColor,t.setLineDash(D.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),L instanceof SVGSVGElement){Ni(t,L,D.color,O,w,z);return}if(L instanceof HTMLCanvasElement){L.width&&L.height&&Sn(L)&&t.drawImage(L,O.x,O.y,O.w,O.h);return}if(L instanceof HTMLImageElement){let g=L.currentSrc||L.src;if(!g)return;let U=L.complete&&L.naturalWidth&&Sn(L,g)?L:Ko(g);Ba(U,w)&&Sn(U,g)&&Wo(t,U,U.naturalWidth,U.naturalHeight,O,ie,D);return}if(L instanceof HTMLVideoElement){L.readyState>=2&&L.videoWidth&&Sn(L,L.currentSrc)&&Wo(t,L,L.videoWidth,L.videoHeight,O,ie,D);return}let N=L!==e&&D.overflow!=="visible"&&L!==document.body&&L!==document.documentElement;N&&(t.save(),t.beginPath(),t.roundRect(O.x,O.y,O.w,O.h,ie),t.clip()),J(),N&&t.restore()};H(e,1);for(let L=0;L<y.length;L++){if(s){let D=y[L].element.getBoundingClientRect();if(!(D.right>s.left&&D.left<s.right&&D.bottom>s.top&&D.top<s.bottom))continue}H(y[L].element,y[L].opacity,!0)}t.globalAlpha=1}function ra(t,e,n,i,o){Fa(t,e,{...o,origin:n,region:{left:n.left-i,top:n.top-i,right:n.left+n.width+i,bottom:n.top+n.height+i}})}function Ut(t,e,{omega:n,zeta:i},o){let s=t.x-e;if(i>.9995){let z=t.v+n*s,h=Math.exp(-n*o);t.x=e+(s+z*o)*h,t.v=(t.v-n*z*o)*h}else{let z=n*Math.sqrt(1-i*i),h=(t.v+i*n*s)/z,a=Math.exp(-i*n*o),b=Math.cos(z*o),y=Math.sin(z*o),M=(s*b+h*y)*a;t.x=e+M,t.v=a*z*(h*b-s*y)-i*n*M}let u=Math.max(1,Math.abs(e)),w=Math.abs(t.x-e)<5e-4*u&&Math.abs(t.v)<.005*u;return w&&(t.x=e,t.v=0),!w}var On={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ke={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Ia={...On,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Gi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Jo={...On,stack:3.5,hold:.5},Vl={...Ia,stack:Jo.stack,hold:Jo.hold},Ve={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},cr={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},ht={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Wr={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Ga(t){return Wr.on?Math.min(Math.max(Wr.reach*t,Wr.reachMin),Math.max(Wr.reachMin,Wr.reachMax)):0}var Ir={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},In=new WeakSet;var es=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Zo(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var tt=(t,e,n)=>t+(e-t)*n,xe=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Or=(t,e,n)=>{let i=xe((n-t)/(e-t));return i*i*(3-2*i)},un=(t,e,n)=>[tt(t[0],e[0],n),tt(t[1],e[1],n),tt(t[2],e[2],n)],ts=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,$i=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function na(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if($i(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Cn=120,Qo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Hi=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Ui=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, \xC3\x97 this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (\xC3\x97 its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + \xCE\xA3 r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function Wi(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let n=(l,f)=>{let R=e.createShader(l);return R?(e.shaderSource(R,f),e.compileShader(R),R):null},i=n(e.VERTEX_SHADER,Hi),o=n(e.FRAGMENT_SHADER,Ui),s=e.createProgram();if(!i||!o||!s)return null;if(e.attachShader(s,i),e.attachShader(s,o),e.linkProgram(s),!e.getProgramParameter(s,e.LINK_STATUS)){for(let l of[i,o])e.getShaderParameter(l,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(l));return null}e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let u=e.getAttribLocation(s,"a");e.enableVertexAttribArray(u),e.vertexAttribPointer(u,2,e.FLOAT,!1,0,0);let w=()=>{let l=document.createElement("canvas");return{canvas:l,ctx:l.getContext("2d")}},z=l=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,l?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},h=l=>{let f=e.createTexture();return e.bindTexture(e.TEXTURE_2D,f),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),z(l),l&&e.generateMipmap(e.TEXTURE_2D),f},a=w(),b=(l,f,R,C)=>{let v=f.width,E=f.height;if(!l.tex||l.w!==v||l.h!==E?(l.tex&&e.deleteTexture(l.tex),l.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,l.tex),z(R),e.texStorage2D(e.TEXTURE_2D,R?Math.floor(Math.log2(Math.max(v,E)))+1:1,e.RGBA8,v,E),l.w=v,l.h=E,C=null):e.bindTexture(e.TEXTURE_2D,l.tex),C&&a.ctx){let F=Math.min(v,Math.max(a.canvas.width,C.w)),V=Math.min(E,Math.max(a.canvas.height,C.h));(a.canvas.width!==F||a.canvas.height!==V)&&(a.canvas.width=F,a.canvas.height=V),C={x:Math.min(C.x,v-F),y:Math.min(C.y,E-V),w:F,h:V};let _=a.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(f,C.x,C.y,C.w,C.h,0,0,C.w,C.h),e.texSubImage2D(e.TEXTURE_2D,0,C.x,E-C.y-C.h,e.RGBA,e.UNSIGNED_BYTE,a.canvas)}else C=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,f);return R&&e.generateMipmap(e.TEXTURE_2D),C??null},y=w(),M=w();if(!y.ctx||!M.ctx)return null;let S=12,k=new Map,H=0,I=(l,f)=>{let R=w();return R.canvas.width=l,R.canvas.height=f,R},L=(l,f,R,C)=>{let v=`${l}x${f}|${R}x${C}`,E=k.get(v);if(!E){if(k.size>=S){let F="",V=1/0;for(let[ne,G]of k)G.used<V&&([F,V]=[ne,G.used]);let _=k.get(F);for(let ne of _?[_.back,_.front]:[])ne&&(ne.canvas.width=ne.canvas.height=0);k.delete(F)}k.set(v,E={back:I(l,f),front:null,used:0})}return R&&!E.front&&(E.front=I(R,C)),E.used=++H,E},D={most:2},K=(l,f)=>{let R=l.refraction;if(!R||l.blob?.material||xe(R.blurMix??1)<1)return 0;let C=Math.max(0,R.blur??0)*Math.min(1,Math.max(.05,l.tune?.frostEdge??1))*f;return C>0?xe(Math.floor(Math.log2(C*.8)-.5),0,D.most):0},O=new Map,Q=w();if(!Q.ctx)return null;let J=[],ie=new Map,ue=.5,X=400,p=2e3,N=!1,g=!1,U={back:h(!0),front:h(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,U.front),e.activeTexture(e.TEXTURE0);let $=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(s,"uBack"),0),e.uniform1i(e.getUniformLocation(s,"uFront"),1),e.uniform1i(e.getUniformLocation(s,"uAround"),2);let ee={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(s,"uFrostPic"),3);let Z=e.getUniformLocation(s,"uFrostPass"),oe=0,A={tex:null,fbo:null,w:0,h:0,broken:!1},te=(l,f)=>{if(A.broken)return!1;if(A.tex&&A.w>=l&&A.h>=f)return!0;let R=Math.max(A.w,l),C=Math.max(A.h,f);return A.tex&&e.deleteTexture(A.tex),A.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,A.tex),z(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,R,C),A.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,A.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A.tex,0),A.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),A.w=R,A.h=C,!A.broken},Ee=new Map,At=l=>(Ee.has(l)||Ee.set(l,e.getUniformLocation(s,l)),Ee.get(l)??null),Ie=[],Xe=[],kt=[],W=(l,f,R,C,v)=>{Xe.push(l),kt.push(R===void 0?1:C===void 0?2:v===void 0?3:4),Ie.push(f,R??0,C??0,v??0)},Vt=new Map,rt=()=>{for(let l=0;l<Xe.length;l++){let f=l*4,R=Ie[f],C=Ie[f+1],v=Ie[f+2],E=Ie[f+3],F=Vt.get(Xe[l]);if(F&&F[0]===R&&F[1]===C&&F[2]===v&&F[3]===E)continue;F?[F[0],F[1],F[2],F[3]]=[R,C,v,E]:Vt.set(Xe[l],F=[R,C,v,E]);let V=At(Xe[l]);kt[l]===1?e.uniform1f(V,R):kt[l]===2?e.uniform2f(V,R,C):kt[l]===3?e.uniform3f(V,R,C,v):e.uniform4f(V,R,C,v,E)}},or=new WeakMap,nt=new Set,Te=window.matchMedia("(prefers-reduced-motion: reduce)"),We=!1,T=document.createElement("canvas");T.width=T.height=1;let B=T.getContext("2d",{willReadFrequently:!0}),Pe=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,se=new Map,Ge=l=>{if(!B)return[1,1,1,1];let f=Pe.test(l)&&!/currentcolor/i.test(l),R=f?se.get(l):void 0;if(R)return[R[0],R[1],R[2],R[3]];let C=document.createElement("span");C.style.color=l,document.body.appendChild(C);let v=getComputedStyle(C).color;C.remove(),B.clearRect(0,0,1,1),B.fillStyle=v,B.fillRect(0,0,1,1);let[E,F,V,_]=B.getImageData(0,0,1,1).data;return f&&(se.size>400&&se.clear(),se.set(l,[E/255,F/255,V/255,_/255])),[E/255,F/255,V/255,_/255]},we={x:0,y:0,active:!1,moved:!1,mix:0},ve={x:0,y:0,over:null,id:-1},Ae=new Map,Kt=!1,q=l=>l.canvas.parentElement,ye=l=>!!l.blob&&Math.abs(ve.x-(l.sx-l.bodyX+l.blob.x))<=l.blob.hx&&Math.abs(ve.y-(l.sy+l.blob.y))<=l.blob.hy,le=(l,f)=>{if((Math.abs(ve.x-f.sx)>f.hx||Math.abs(ve.y-f.sy)>f.hy)&&!ye(f))return!1;if(f.free)return!0;let R=q(l);return!!R&&ve.over instanceof Node&&R.contains(ve.over)&&!R.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ce=l=>{let f=q(l);for(let[R,C]of Ae){let v=q(R);if(R!==l&&!C.free&&R.visible&&f&&v&&v!==f&&f.contains(v)&&le(R,C))return!1}return!0},$e=(l,f,R)=>{let C=Ae.get(l);if(!C)return!1;let v=C.press||C.key,E=Ve.on&&v?Ve.press:0;if(R){let F=C.glow.x!==E;return C.glow.x=E,C.glow.v=0,F}return Ut(C.glow,E,v?{omega:2*Math.PI/Math.max(Ve.rise,.01),zeta:xe(1-Ve.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ve.fade,.01),zeta:1},f)},je=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",Be=new Map,Wt=(l,f=!1)=>{if(f)return{...Wt(l),...Gi};if(l<=0)return On;if(l>=1)return Ia;let R={...On};for(let C of Object.keys(R))R[C]=tt(On[C],Ia[C],l);return R},Dt=(l,f,R,C,v,E=!1,F=!1)=>{let V=q(l);if(!V)return null;let _=Be.get(l);_||Be.set(l,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let ne=V.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=f===void 0?0:xe(f-(ne.left+ne.width/2),-ne.width/2,ne.width/2),_.y=R===void 0?0:xe(R-(ne.top+ne.height/2),-ne.height/2,ne.height/2),_.choice=!!C,_.halo=E,_.brief=F,_.height=(C??v??V).offsetHeight,_.small=C?0:1-Or(2,2.4,(v??V).offsetWidth/Math.max(_.height,1));let G=Wt(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(C?G.select:1),G.stack),_.hold=G.hold,He(),_},st=(l,f,R)=>{let C=Be.get(l);if(!C)return!1;if(R){let ne=C.glow.x!==0;return C.glow.x=C.glow.v=C.spread.x=C.spread.v=C.hold=0,ne}let v=C.by!==-1||C.key||C.hold>0,E=C.hold>0;C.hold=Math.max(0,C.hold-f);let F=Wt(C.small,C.brief),V=Ut(C.glow,v?C.level:0,{omega:v?F.riseSpeed:F.fadeSpeed,zeta:1},f),_=Ut(C.spread,v||C.glow.x>.004?1:0,{omega:F.spreadSpeed,zeta:1},f);return E||V||_&&C.glow.x>.004},Mt=l=>{let f=Be.get(l);if(!f||f.glow.x<=.004)return;let R=Wt(f.small,f.brief),C=Math.max(.5,l.grow??1),v=xe(f.spread.x),E=f.choice?R.selectReach+R.selectSpread*v:R.reach+R.spread*v;return{x:f.x/C,y:f.y/C,r:f.height*E,amount:Math.max(0,f.glow.x)*R.amount,blob:1,halo:f.halo?{around:"body",amount:R.halo}:void 0}},Bt=new Map,mr=l=>{let f=Bt.get(l);return f||Bt.set(l,f={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),f},tr=(l,f)=>{let R=l.getBoundingClientRect();return{x:R.left+R.width/2-f.x.x,y:R.top+R.height/2-f.y.x}},lr=(l,f)=>{f.by=null,l.held=!1},St=(l,f,R)=>{let C=Bt.get(l);if(!C&&l.grow===void 0)return!1;let v=q(l);if(!v)return!1;let E=C??mr(l);E.by&&(l.pull!==!0||!ht.on)&&lr(l,E);let F=1,V=1,_=!1;if(R)E.x.x=E.x.v=E.y.x=E.y.v=E.driftX=E.driftY=0;else if(E.by||E.x.x!==0||E.y.x!==0||E.x.v!==0||E.y.v!==0||E.driftX!==0||E.driftY!==0){let Je=Math.max(v.offsetWidth,1),Lt=Math.max(v.offsetHeight,1),at=Math.max(Je,Lt),bt=at<=ht.smallUntil,Le=0,lt=0,pe=E.by;if(pe){let be=tr(v,E),Gt=bt?pe.nowX-pe.x-(be.x-pe.cx):pe.nowX-xe(pe.nowX,be.x-Je/2,be.x+Je/2),Ne=bt?pe.nowY-pe.y-(be.y-pe.cy):pe.nowY-xe(pe.nowY,be.y-Lt/2,be.y+Lt/2),d=bt?ht.smallReach+ht.smallReachPerPx*at:Math.min(ht.reachMax,ht.reach+ht.reachPerPx*at);Le=Zo(Gt,d,ht.resistance),lt=Zo(Ne,d,ht.resistance),f>0&&(E.driftX+=((be.x-pe.lastX)/f-E.driftX)*Math.min(1,f*ht.driftIn),E.driftY+=((be.y-pe.lastY)/f-E.driftY)*Math.min(1,f*ht.driftIn)),pe.lastX=be.x,pe.lastY=be.y}else E.driftX=Math.abs(E.driftX)<1?0:E.driftX*Math.exp(-f*ht.driftOut),E.driftY=Math.abs(E.driftY)<1?0:E.driftY*Math.exp(-f*ht.driftOut);let Ze=pe?{omega:2*Math.PI/(ht.follow+ht.followPerPx*pe.size),zeta:1}:{omega:2*Math.PI/ht.release,zeta:1-ht.releaseBounce},Rt=Ut(E.x,Le,Ze,f),dt=Ut(E.y,lt,Ze,f),yt=bt?ht.smallStretchMax:ht.stretchMax,Ce=(be,Gt,Ne)=>Math.min(yt,ht.stretch*Math.abs(be.x)/Gt+ht.stretchPerSpeed*Math.abs(be.v)+ht.stretchPerDrift*Math.abs(Ne)),Se=Ce(E.x,Je,E.driftX),ge=Ce(E.y,Lt,E.driftY);F=(1+Se)/Math.sqrt(1+ge),V=(1+ge)/Math.sqrt(1+Se),_=!!pe||Rt||dt||E.driftX!==0||E.driftY!==0}let ne=Math.abs(E.x.x)>.01||Math.abs(E.y.x)>.01,G=`${E.x.x.toFixed(3)}px`,me=`${E.y.x.toFixed(3)}px`,fe=ne?E.own?`calc(${E.own[0]} + ${G}) calc(${E.own[1]??"0px"} + ${me})`:`${G} ${me}`:"",ae=l.grow??1,Fe=Math.abs(F-1)<1e-4&&Math.abs(V-1)<1e-4,pt=Fe?ae===1?"":ae.toFixed(4):`${(ae*F).toFixed(5)} ${(ae*V).toFixed(5)}`;(fe!==E.moved||pt!==E.scaled)&&(_=!0),fe!==E.moved&&(v.style.translate=E.moved=fe),pt!==E.scaled&&(v.style.scale=E.scaled=pt);let he=l.pulled??(l.pulled={x:0,y:0,sx:1,sy:1});return he.x=ne?E.x.x:0,he.y=ne?E.y.x:0,he.sx=Fe?1:F,he.sy=Fe?1:V,_},_e=l=>{let f=we.x-l.screenX,R=we.y-l.screenY,C=Math.hypot(f,R),v=l.cursorLight?we.mix:0;return{aim:v>0&&C>.5?Math.round(Math.atan2(R,f)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:v}},Jt=(l,f)=>{let R=Ve.on&&f.pointerLight!==!1?xe(l.glow.x):0;if(R<=0)return null;let C=.2126*f.surface[0]+.7152*f.surface[1]+.0722*f.surface[2],v=l.onBlob&&l.blob?Math.max(l.blob.hx,l.blob.hy):Math.max(f.hx,f.hy),E=xe(Ve.size*2*v,Ve.sizeMin,Math.max(Ve.sizeMin,Ve.sizeMax));return[l.x,l.y,E,R*xe(tt(Ve.strengthDark,Ve.strength,Or(.25,.6,C)))]},mt=4,ut=Array.from({length:mt},(l,f)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(R=>`${R}[${f}]`)),jt=Array.from({length:mt},(l,f)=>`uNearPair[${f}]`),Ft=ut[0].length*4+2,sr=l=>l.refraction?l.strength*Math.max(0,l.tune?.mirror??1)*xe((1-l.refraction.frost)/.4):0,gn=l=>{let f=l.reflection?xe(l.reflection.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)):0;return{deep:Math.max(.01,Ke.depth)*Math.max(1,Math.min(l.hx,l.hy,f||1/0)),reach:sr(l)>0&&l.reflection?f:0,soft:Math.max(0,Ke.soft)*f}},et=new Map,_r=new Set,br=!1,Xr=(l,f)=>{let R=q(l);if(!R||!f||f.width<2||f.height<2)return null;let C=f.scale&&f.scale>0?f.scale:1,v=Math.max(0,Math.min(f.radius,f.hx-.5,f.hy-.5)),E=f.refraction?(f.band??0)*f.unit:0;return{v:l,m:f,host:R,g:C,sx:f.screenX,sy:f.screenY,x:f.screenX+f.bodyX*C,y:f.screenY,hx:Math.max(f.hx,.5*f.unit)*C,hy:Math.max(f.hy,.5*f.unit)*C,r:v*C,fr:Math.min(Math.max(v,E),Math.max(0,Math.min(f.hx,f.hy)-.5))*C,rest:Cn*f.unit*C,du:f.unit*C}},$r=(l,f,R,C,v)=>{let E=1/l.du,F=f.m,V=F.refraction,_=F.border?Math.max(0,F.borderWidth??1):0,ne=F.border??F.color;v.push((f.x-l.sx)*E,(f.y-l.sy)*E,f.hx*E,f.hy*E),v.push(f.r*E,f.fr*E,Math.max(R*E,.001),Math.max(F.bevel,2)*f.du*E),v.push(F.color[0],F.color[1],F.color[2],V?xe(V.frost):0),v.push(ne[0],ne[1],ne[2],_>0?xe(F.borderAlpha??1):0),v.push((V?.refract??0)*f.du*E,V?1:0,_*f.g*E,_e(F).aim),v.push(F.shadow*F.strength,F.shadowSoftness*f.du*E,F.shadowOffset*f.du*E,f.du*E);let G=gn(F),me=sr(l.m);v.push(G.deep*f.g*E,G.reach*f.g*E,G.soft*f.g*E,me>0?sr(F)/me:0);let fe=F.glow??Mt(f.v);fe?v.push((f.sx+fe.x*f.g-l.sx)*E,(f.sy+fe.y*f.g-l.sy)*E,fe.r*f.g*E,Math.max(0,fe.amount)):v.push(0,0,1,0);let ae=Ae.get(f.v),Fe=ae?Jt(ae,F):null;Fe?v.push((f.sx+Fe[0]*f.g-l.sx)*E,(f.sy+Fe[1]*f.g-l.sy)*E,Fe[2]*f.g*E,Fe[3]):v.push(0,0,1,0),v.push(l.host.compareDocumentPosition(f.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,C)},Me=l=>{let f=[],R=new Set;for(let F of nt){if(F.button!==!0||!F.visible)continue;R.add(F);let V=l.get(F);V===void 0&&l.set(F,V=F.lens(!1));let _=Xr(F,V);_&&f.push(_)}_r=R;let C=new Set,v=new Set,E=new Set;for(let F of f){let V=[];for(let fe of f){if(fe===F||F.host.contains(fe.host)||fe.host.contains(F.host))continue;let ae=Ga(Math.min(F.rest,fe.rest));if(ae<=0)continue;let Fe=Math.max(Math.abs(fe.x-F.x)-F.hx-fe.hx,Math.abs(fe.y-F.y)-F.hy-fe.hy),pt=ae*(1-Or(.5,1,Fe/ae));pt>.05&&V.push({b:fe,gap:Fe,k:pt,join:(1-Or(ae/4,ae/2,Fe))*xe(Wr.light)})}V.sort((fe,ae)=>fe.gap-ae.gap);let _=[],ne=[];for(let{b:fe,k:ae,join:Fe}of V.slice(0,mt))$r(F,fe,ae,Fe,_),ne.push(fe.host);let G=et.get(F.v);((G?.length??0)!==_.length||_.some((fe,ae)=>fe!==G[ae]))&&C.add(F.v),_.length?(et.set(F.v,_),E.add(F.v)):et.delete(F.v);let me=F.v.near??[];(me.length!==ne.length||ne.some(fe=>!me.includes(fe)))&&(F.v.near=ne.length?ne:void 0,v.add(F.v))}for(let F of[...et.keys()])E.has(F)||(et.delete(F),C.add(F));return{changed:C,regrouped:v}},Ct={grain:32,most:.85},Ot=(l,f,R,C,v,E)=>{let F=f.refraction;if(!F?.part||E||(F.blur??0)>0||(F.radial??0)>0||F.bezel&&F.bezel.depth>0||F.magnify<=-1||f.blob||f.droplet&&f.droplet.r>0||f.droplets?.length||l.button===!0&&Wr.on&&et.get(l)?.length)return null;let V=f.unit,_=F.magnify>=0?1:1/(1+F.magnify),ne=Math.max(f.hx,V/2)+2,G=Math.max(f.hy,V/2)+2,me=Math.abs(F.refract)*(1+.35*Math.abs(F.dispersion))*V,fe=Math.max(F.blurCenter,F.blurEdge)+Math.log2(Math.max(V*R/2.27,.001)),ae=2**(Math.ceil(Math.max(fe,0))+2)+4,Fe=(at,bt,Le)=>{let lt=Math.max(0,Math.floor(xe(at*R,0,Le)-ae)),pe=Math.min(Le,Math.ceil(xe(bt*R,0,Le)+ae)),Ze=Math.min(Le,Math.ceil((pe-lt)/Ct.grain)*Ct.grain);return[Math.max(0,Math.min(lt,Le-Ze)),Ze]},[pt,he]=Fe(f.cx+Math.min(0,_*(f.bodyX-ne))-me,f.cx+Math.max(0,_*(f.bodyX+ne))+me,C),[Je,Lt]=Fe(f.cy-_*G-me,f.cy+_*G+me,v);return he*Lt<Ct.most*C*v?{x:pt,y:Je,w:he,h:Lt}:null},zt=(l,f)=>!l||!!f&&l.x<=f.x&&l.y<=f.y&&l.x+l.w>=f.x+f.w&&l.y+l.h>=f.y+f.h,_t={pad:3,most:.85},rr=(l,f,R,C,v,E)=>{if(v||E||l.blob||l.droplet&&l.droplet.r>0||l.droplets?.length)return null;let F=l.unit,V=Math.max(l.hx/F,.5),_=Math.max(l.hy/F,.5),ne=V,G=_,me=_;if(l.shadow*l.strength>0){let at=l.shadowSoftness,bt=l.shadowOffset;if(!(at>0)||!Number.isFinite(bt))return null;ne=V+1.5*at,G=_+Math.max(0,at-bt,1.5*at-1.6*bt),me=_+Math.max(0,at+bt,1.5*at+1.6*bt)}let fe=F*f,ae=(l.cx+l.bodyX)/F,Fe=l.cy/F,pt=Math.max(0,Math.floor((ae-ne)*fe)-_t.pad),he=Math.min(R,Math.ceil((ae+ne)*fe)+_t.pad),Je=Math.max(0,Math.floor((Fe-G)*fe)-_t.pad),Lt=Math.min(C,Math.ceil((Fe+me)*fe)+_t.pad);return he>pt&&Lt>Je&&(he-pt)*(Lt-Je)<_t.most*R*C?{x:pt,y:Je,w:he-pt,h:Lt-Je}:null},pr=(l,f,R,C)=>{let v=C!==void 0?C:l.lens(f),E=or.get(l);if(E||or.set(l,E={sent:[],box:""}),!v||v.width<2||v.height<2){l.ctx.clearRect(0,0,l.canvas.width,l.canvas.height),E.sent.length=0;return}let F=`${v.left}|${v.top}|${v.width}|${v.height}`;if(F!==E.box){E.box=F;let re=l.canvas.style;re.left=`${v.left}px`,re.top=`${v.top}px`,re.width=`${v.width}px`,re.height=`${v.height}px`}let V=Math.min(window.devicePixelRatio||1,2),_=Math.max(2,Math.round(v.width*V)),ne=Math.max(2,Math.round(v.height*V));(l.canvas.width!==_||l.canvas.height!==ne)&&(l.canvas.width=_,l.canvas.height=ne,E.sent.length=0);let G=v.unit,me=v.refraction,fe=!0,ae,Fe,pt=!!me&&me.paint.length>1,he=K(v,V),Je=me?.part?Ot(l,v,V,_,ne,he):null;if(me){ae=O.get(l),ae||O.set(l,ae={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let re=performance.now(),Pt=ae.w===_&&ae.h===ne&&ae.skip===he,ot=zt(ae.held,Je);if(fe=!R&&Pt&&ot&&re-ae.at<$,!fe){let ft=he?Math.max(2,Math.ceil(_/2**he)):_,Dr=he?Math.max(2,Math.ceil(ne/2**he)):ne,Zt=L(ft,Dr,pt?_:0,pt?ne:0);Zt.back.ctx.setTransform(1,0,0,1,0,0),Zt.back.ctx.clearRect(0,0,ft,Dr),he?Zt.back.ctx.setTransform(ft/v.width,0,0,Dr/v.height,0,0):Zt.back.ctx.setTransform(V,0,0,V,0,0),pt&&Zt.front&&(Zt.front.ctx.setTransform(1,0,0,1,0,0),Zt.front.ctx.clearRect(0,0,_,ne),Zt.front.ctx.setTransform(V,0,0,V,0,0)),fe=me.paint(Zt.back.ctx,(Zt.front??M).ctx)===!1&&Pt&&ot,fe||(Fe=Zt,ae.w=_,ae.h=ne,ae.skip=he,ae.at=re)}}Ie.length=Xe.length=kt.length=0;let Lt=me?xe((1-me.frost)/.4):0,at=v.strength*Math.max(0,v.tune?.mirror??1)*Lt,bt=at>.001?v.reflection:void 0;if(f&&v.reflection&&!bt){let re=ie.get(l);re&&(re.due=!0)}let Le;if(bt){let re=ie.get(l);re||ie.set(l,re={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let Pt=re,ot=xe(bt.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)),ft=Math.max(2,Math.ceil((v.width+2*ot)*ue)),Dr=Math.max(2,Math.ceil((v.height+2*ot)*ue)),Zt=performance.now();if((f||bt.live&&R||re.w!==ft||re.h!==Dr||re.reach!==ot)&&(re.due=!0),re.due&&re.w&&N&&!bt.live&&Zt-re.at<p)re.busy=!0;else if(re.due&&re.w&&Zt-re.at<X)re.timer||(re.timer=window.setTimeout(()=>{Pt.timer=0,ie.get(l)===Pt&&(l.repaint=!0,He())},X-(Zt-re.at)));else if(re.due){re.due=!1,(Q.canvas.width!==ft||Q.canvas.height!==Dr)&&(Q.canvas.width=ft,Q.canvas.height=Dr);let vr=Q.ctx;vr.setTransform(1,0,0,1,0,0),vr.clearRect(0,0,ft,Dr),vr.setTransform(ue,0,0,ue,ot*ue,ot*ue),bt.paint(vr,ot),Le=re,re.w=ft,re.h=Dr,re.at=Zt,re.left=v.left,re.top=v.top,re.reach=ot,J.push(re),fe=!1}W("uAroundBox",(re.left-v.left-re.reach)/G,(re.top-v.top-re.reach)/G,re.w/ue/G,re.h/ue/G),W("uAroundScale",ue*G),W("uReach",ot/G)}else W("uAroundBox",0,0,1,1),W("uAroundScale",1),W("uReach",0);W("uTextured",me?1:0),W("uRefract",me?.refract??0),W("uMag",me?.magnify??0),W("uDisp",me?.dispersion??0),W("uBlurCenter",me?.blurCenter??0),W("uBlurEdge",me?.blurEdge??0),W("uBlurShift",Math.log2(Math.max(G*V/2.27,.001))),W("uFrost",me?.frost??0),W("uBackSkip",he),W("uFrostBlur",Math.max(0,me?.blur??0)/G),W("uFrostMix",xe(me?.blurMix??1));let lt=Math.max(0,me?.radial??0);W("uRadial",lt*window.innerWidth/G,lt*window.innerHeight/G);let pe=me?.bezel&&me.bezel.depth>0?me.bezel:void 0;W("uBezel",pe?pe.depth/G:0,pe?pe.bend/G:0,pe?xe(pe.zoom??1,.25,8):1,pe?Math.max(0,pe.split??0):0),W("uBezelShine",pe?xe(pe.shine??0):0),W("uCssPx",1/G),W("uSize",_,ne),W("uUnit",G*V),W("uDevicePx",1/(G*V)),W("uCenter",v.cx/G,v.cy/G),W("uHalf",Math.max(v.hx/G,.5),Math.max(v.hy/G,.5));let Ze=Math.max(0,Math.min(v.radius,v.hx-.5,v.hy-.5)/G);W("uRadius",Ze);let Rt=me?pe?pe.depth/G:v.band??0:0;W("uBand",Rt);let dt=re=>Math.min(Math.max(re,Rt),Math.max(0,(Math.min(v.hx,v.hy)-.5)/G));W("uFieldRadius",dt(Ze));let[yt,Ce,Se,ge]=v.corners?v.corners.map(re=>Math.max(0,Math.min(re,v.hx-.5,v.hy-.5)/G)):[Ze,Ze,Ze,Ze];W("uCorners",yt,Ce,Se,ge),W("uFieldCorners",dt(yt),dt(Ce),dt(Se),dt(ge)),W("uBodyX",v.bodyX/G),W("uDrop",(v.droplet?.x??0)/G,(v.droplet?.r??0)/G,(v.droplet?.k??0)/G);let be=v.droplets,Gt=be?Math.min(Qo.length,be.length):0;W("uDropCount",Gt);for(let re=0;re<Gt;re++)W(Qo[re],be[re].x/G,be[re].y/G,be[re].r/G,be[re].k/G);let Ne=v.blob;W("uBlob",(Ne?.x??0)/G,(Ne?.y??0)/G,(Ne?.hx??0)/G,(Ne?.hy??0)/G),W("uBlobShape",(Ne?.r??0)/G,(Ne?.k??0)/G),W("uBlobNeck",(Ne?.neck?.x??0)/G,(Ne?.neck?.w??0)/G),W("uBlobFade",Ne?.fade?.amount??0,Ne?.fade?.reach??.5);let d=Ne?.material;W("uBlobMat",xe(d?.frost??0),Math.max(0,d?.blur??0)/G,Math.max(.05,d?.bendCurve??1.6),.35*Math.max(.05,d?.bendDepth??1)),W("uBlobLine",Math.max(0,d?.borderWidth??0)/G,xe(d?.borderAlpha??0),d?1:0,xe(d?.borderShade??1));let de=d?.color??v.color;W("uBlobLook",de[0],de[1],de[2],Math.max(0,d?.saturation??v.tune?.saturation??1)),W("uBevel",Math.max(v.bevel,2));let ze=v.tune??{};W("uRim",.55*v.strength*(ze.rim??1)),W("uCaustic",.08*v.strength*(ze.caustic??1)),W("uInner",.1*v.strength*(ze.inner??1)),W("uTopRefl",.3*v.strength*(ze.reflection??1)),W("uTopBase",.02*v.strength*(ze.reflection??1)),W("uRimWidth",Math.max(.05,ze.rimWidth??1)),W("uFresnel",.02*(ze.fresnel??1));let xt=v.reflection?xe(v.reflection.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)):0,Pr=Math.max(.01,Ke.depth)*Math.max(1,Math.min(v.hx,v.hy,xt||1/0))/G;W("uMirror",xe(Ke.line)*at,Ke.band*at,Pr,xe(Ke.dim)),W("uSoft",Math.max(0,Ke.soft)*xt/G);let Re=Math.max(Ke.near+Ke.mid+Ke.far,.001);W("uSeen",Ke.near/Re,Ke.mid/Re,Ke.far/Re,Math.max(0,Ke.gain)),W("uBounce",Math.max(0,Ke.bounce),xe(Ke.tint)*Lt),W("uFall",Math.max(.05,Ke.fall)),W("uUnder",Math.max(0,Ke.under),Math.max(Ke.under+.001,Ke.underFull)),W("uBendCurve",Math.max(.05,ze.bendCurve??1.6)),W("uEdgeBand",.35*Math.max(.05,ze.bendDepth??1)),W("uSaturation",Math.max(0,ze.saturation??1)),W("uFrostEdge",Math.max(.05,ze.frostEdge??1)),W("uShadow",v.shadow*v.strength),W("uShadowSoft",v.shadowSoftness),W("uShadowOffset",v.shadowOffset),W("uShadowFlush",v.shadowFlush?1:0),W("uSurface",...v.surface),W("uColor",...v.color),W("uEdgeClear",v.edgeClear),W("uBorder",...v.border??v.color);let xr=v.outline&&v.outline.alpha>0?Math.max(0,v.outline.width):0;W("uBorderWidth",v.border?(Math.max(0,v.borderWidth??1)+xr)/G:0),W("uOutline",...v.outline?.color??v.color,xr?xe(v.outline.alpha):0),W("uOutlineWidth",xr/G),W("uBorderAlpha",xe(v.borderAlpha??1));let{aim:Cr,mix:mn}=_e(v);W("uLightDir",Math.cos(Cr),Math.sin(Cr)),W("uLightMix",mn);let ar=v.glow??Mt(l);W("uGlow",(ar?.x??0)/G,(ar?.y??0)/G,(ar?.r??0)/G,Math.max(0,ar?.amount??0)),W("uGlowHalo",ar?.halo?ar.halo.around==="blob"&&Ne?2:1:0,xe(ar?.halo?.amount??0)),W("uGlowBlob",xe(ar?.blob??1));let Qe=Ae.get(l),wr=v.lightOf&&v.lightOf!==l?Ae.get(v.lightOf):void 0;if(wr)Qe={...wr,x:wr.x+wr.sx-wr.bodyX-v.screenX,y:wr.y+wr.sy-v.screenY};else if(Ve.on&&v.pointerLight!==!1){if(!Qe){let Pt=q(l);Qe={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Pt&&getComputedStyle(Pt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ae.set(l,Qe)}Qe.sx=v.screenX+v.bodyX,Qe.sy=v.screenY,Qe.hx=v.hx,Qe.hy=v.hy,Qe.bodyX=v.bodyX,Qe.blob=Ne?{x:Ne.x,y:Ne.y,hx:Ne.hx,hy:Ne.hy}:null;let re=Qe.press||ve.id!==-1&&le(l,Qe)&&ce(l);re!==Qe.press&&(Kt=!0,re&&(Qe.x=ve.x-v.screenX,Qe.y=ve.y-v.screenY,Qe.onBlob=ye(Qe)&&(Math.abs(ve.x-Qe.sx)>Qe.hx||Math.abs(ve.y-Qe.sy)>Qe.hy))),Qe.press=re}let Ar=Qe?Jt(Qe,v):null;Ar?W("uLight",Ar[0]/G,Ar[1]/G,Ar[2]/G,Ar[3]):W("uLight",0,0,1,0);let dr=l.button===!0&&Wr.on?et.get(l):void 0,qr=dr?Math.min(mt,dr.length/Ft):0;W("uNearCount",qr),qr&&W("uNearFade",Math.max(.01,Wr.lightFade));for(let re=0;re<qr;re++){let Pt=ut[re];for(let ot=0;ot<Pt.length;ot++){let ft=re*Ft+ot*4;W(Pt[ot],dr[ft],dr[ft+1],dr[ft+2],dr[ft+3])}W(jt[re],dr[re*Ft+Ft-2],dr[re*Ft+Ft-1])}if(fe&&E.sent.length===Ie.length&&Ie.every((re,Pt)=>re===E.sent[Pt]))return;E.sent=Ie.slice(),t.width<_||t.height<ne?(t.width=Math.max(t.width,_),t.height=Math.max(t.height,ne)):nt.size<=1&&(t.width>Math.max(_*2,1024)||t.height>Math.max(ne*2,1024))&&(t.width=Math.max(_,256),t.height=Math.max(ne,256)),e.viewport(0,0,_,ne),e.activeTexture(e.TEXTURE0),ae&&Fe?ae.held=b(ae.back,Fe.back.canvas,!0,Je):e.bindTexture(e.TEXTURE_2D,ae?.back.tex??U.back),e.activeTexture(e.TEXTURE1),ae&&Fe?.front&&pt?b(ae.front,Fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,pt&&ae?.front.tex||U.front),e.activeTexture(e.TEXTURE2),Le?b(Le.pic,Q.canvas,!0):e.bindTexture(e.TEXTURE_2D,bt&&ie.get(l)?.pic.tex||U.back),rt();let Ht=me&&!Ne?.material?Math.max(0,me.blur??0)*Math.min(1,Math.max(.05,ze.frostEdge??1))*V:0,wt=Ht>=ee.sigma&&4*v.hx*v.hy*V*V>=ee.area?Math.min(ee.most,Math.floor(Ht/ee.texel)):0,Yr=wt>=2?Math.ceil(_/wt)+1:0,Kr=wt>=2?Math.ceil(ne/wt)+1:0;if(wt>=2&&te(Yr,Kr)){let re=1/(wt*A.w),Pt=1/(wt*A.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,U.front),e.bindFramebuffer(e.FRAMEBUFFER,A.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Yr,Kr),e.uniform4f(Z,1,wt,re,Pt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,_,ne),e.bindTexture(e.TEXTURE_2D,A.tex),e.uniform4f(Z,2,wt,re,Pt),oe=2}else oe&&(e.uniform4f(Z,0,1,0,0),oe=0);let qt=rr(v,V,_,ne,qr,!!ar?.halo);qt&&(e.enable(e.SCISSOR_TEST),e.scissor(qt.x,ne-qt.y-qt.h,qt.w,qt.h)),e.drawArrays(e.TRIANGLES,0,3),l.ctx.clearRect(0,0,_,ne),qt?(e.disable(e.SCISSOR_TEST),l.ctx.drawImage(t,qt.x,t.height-ne+qt.y,qt.w,qt.h,qt.x,qt.y,qt.w,qt.h)):l.ctx.drawImage(t,0,t.height-ne,_,ne,0,0,_,ne),l.drawn?.()},hr=new Set,it=l=>{let f=!1;for(let R of[...hr])R(l)?f=!0:hr.delete(R);return f},Et=!1,Lr=0,nr=l=>{let f=Lr?Math.min((l-Lr)/1e3,.03333333333333333):.016666666666666666;Lr=l,Et=it(f),Et?requestAnimationFrame(nr):Lr=0},qe=()=>{Et||!hr.size||(Et=!0,requestAnimationFrame(nr))},It=0,Tt=0,Hr=l=>{if(It=0,We)return;let f=Tt?Math.min((l-Tt)/1e3,1/30):1/60;Tt=l;let R=Te.matches,C=we.active&&!R?1:0,v=we.mix;we.mix+=(C-we.mix)*Math.min(1,f*6),Math.abs(we.mix-C)<.002&&(we.mix=C);let E=we.moved||we.mix!==v;we.moved=!1;let F=we.mix!==C;N=g||F,it(f)&&(F=N=!0);let V=Wr.on;if(!V&&et.size){for(let G of et.keys())G.near=void 0,G.dirty=!0;et.clear()}let _=[],ne=br;br=!1;for(let G of nt){let me=G.step(f,R),fe=St(G,f,R),ae=me||fe,Fe=$e(G,f,R),pt=st(G,f,R),he=Fe||pt;(ae||he)&&(F=N=!0);let Je=V&&G.button===!0;if(Je&&G.visible!==_r.has(G)&&(ne=!0),!G.visible)continue;let Lt=G.repaint===!0;if(ae||he||G.dirty||Lt||E){let at=G.dirty;G.dirty=!1,G.repaint=!1,Je?_.push({v:G,refresh:at,repaint:ae||at||Lt}):pr(G,at,ae||at||Lt)}}if(V&&(_.length||ne)){let G=new Map;for(let ae of _)G.set(ae.v,ae.v.lens(ae.refresh));let{changed:me,regrouped:fe}=Me(G);for(let ae of _)pr(ae.v,ae.refresh,ae.repaint||fe.has(ae.v),G.get(ae.v));for(let ae of me)ae.visible&&!_.some(Fe=>Fe.v===ae)&&pr(ae,!1,fe.has(ae),G.get(ae))}if(Kt&&(F=!0),Kt=!1,F)for(let G of J)G.busy=!0;if(J.length=0,g=F,F)He();else{It||(Tt=0);let G=!1;for(let[me,fe]of ie)fe.busy&&(fe.busy=!1,fe.due=!0,fe.at=0,me.repaint=!0,G=!0);G&&He()}},He=()=>{!It&&!We&&(It=requestAnimationFrame(Hr))},Nt=()=>{for(let l of nt)l.dirty=!0;He()};window.addEventListener("pointermove",l=>{l.pointerType==="mouse"&&(we.x=l.clientX,we.y=l.clientY,we.active=!0,we.moved=!0,He())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{we.active=!1,we.moved=!0,He()}),window.addEventListener("pointerdown",l=>{if(!ht.on||l.button!==0||Te.matches||!(l.target instanceof Node)||In.has(l))return;let f=null,R=null;for(let E of nt){let F=q(E);if(!(E.pull!==!0||!F||!F.contains(l.target)||F.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Bt.get(E)?.by)return;(!R||R.contains(F))&&(f=E,R=F)}}if(!f||!R)return;let C=mr(f);if(!C.moved){let E=getComputedStyle(R).translate;C.own=!E||E==="none"?null:E.split(" ")}let v=tr(R,C);C.by={id:l.pointerId,x:l.clientX,y:l.clientY,nowX:l.clientX,nowY:l.clientY,cx:v.x,cy:v.y,lastX:v.x,lastY:v.y,size:Math.max(R.offsetWidth,R.offsetHeight)},C.driftX=C.driftY=0,f.held=!0,He()},{passive:!0,capture:!0}),window.addEventListener("pointermove",l=>{for(let f of Bt.values())f.by?.id===l.pointerId&&(f.by.nowX=l.clientX,f.by.nowY=l.clientY,He())},{passive:!0,capture:!0});let Vr=l=>{for(let[f,R]of Bt)R.by?.id===l.pointerId&&(lr(f,R),He())};window.addEventListener("pointerup",Vr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Vr,{passive:!0,capture:!0});let jr=()=>{we.moved=!0,He()};window.addEventListener("pointermove",l=>{!Ve.on||l.pointerId!==ve.id||(ve.x=l.clientX,ve.y=l.clientY,ve.over=l.target,jr())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{!Ve.on||l.button!==0||In.has(l)||(ve.x=l.clientX,ve.y=l.clientY,ve.over=l.target,ve.id=l.pointerId,jr())},{passive:!0,capture:!0});let gr=l=>{if(l.pointerId===ve.id){ve.id=-1;for(let f of Ae.values())f.press=!1;jr()}};window.addEventListener("pointerup",gr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",gr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",l=>{if(l.button!==0||In.has(l)||!(l.target instanceof Node))return;let f=l.target instanceof Element?l.target.closest(je):null,R=f&&!f.matches('[data-disabled], [aria-disabled="true"]')?f:null,C=null,v=null;for(let F of nt){let V=q(F);!V||V.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(F.button===!0?!(F.pressArea??V).contains(l.target):!R||F.choices===!1||!F.visible||!V.contains(R))||(!v||v.contains(V))&&(C=F,v=V)}let E=C&&Dt(C,l.clientX,l.clientY,C.button===!0?void 0:R??void 0);E&&(E.by=l.pointerId)},{passive:!0,capture:!0});let Ur=l=>{for(let f of Be.values())f.by===l.pointerId&&(f.by=-1,He())};window.addEventListener("pointerup",Ur,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Ur,{passive:!0,capture:!0});let Rr=l=>{if(l.key!==" "&&l.key!=="Enter")return;let f=l.type==="keydown";if(f&&l.repeat)return;if(!f){for(let V of Be.values())V.key=!1;return He()}let R=document.activeElement;if(!R)return;let C=R.closest(je),v=C&&!C.matches('[data-disabled], [aria-disabled="true"]')?C:null,E=null,F=null;for(let V of nt){let _=q(V);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(V.button===!0){if(!R.contains(V.canvas))continue;let ne=Dt(V);ne&&(ne.key=!0)}else v&&V.choices!==!1&&V.visible&&_.contains(v)&&(!F||F.contains(_))&&(E=V,F=_)}if(E&&v){let V=v.getBoundingClientRect(),_=Dt(E,V.left+V.width/2,V.top+V.height/2,v);_&&(_.key=!0)}He()};window.addEventListener("keydown",Rr,!0),window.addEventListener("keyup",Rr,!0),window.addEventListener("focusout",()=>{for(let l of Be.values())l.key=!1;He()},!0);let Sr=l=>{if(l.key!==" "&&l.key!=="Enter")return;let f=l.type==="keydown";if(f&&(!Ve.on||l.repeat))return;let R=document.activeElement;for(let[C,v]of Ae){let E=f&&!v.free&&!!R&&R.contains(C.canvas);E&&!v.key&&!v.press&&(v.x=v.bodyX,v.y=0),v.key=E}He()};return window.addEventListener("keydown",Sr,!0),window.addEventListener("keyup",Sr,!0),window.addEventListener("focusout",()=>{for(let l of Ae.values())l.key=!1;He()},!0),new MutationObserver(Nt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),document.body&&new MutationObserver(Nt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Nt),window.addEventListener("resize",Nt,{passive:!0}),t.addEventListener("webglcontextlost",l=>{l.preventDefault(),We=!0;for(let f of nt)f.lost(),f.ctx.clearRect(0,0,f.canvas.width,f.canvas.height);for(let[f,R]of Bt){let C=q(f);f.held=!1,C&&R.moved&&(C.style.translate=""),C&&R.scaled&&(C.style.scale="")}Bt.clear(),qe()}),t.addEventListener("webglcontextrestored",()=>{We=!1,Nt(),He()}),{add:l=>{nt.add(l),br=!0,He()},remove:l=>{nt.delete(l),Ae.delete(l),Be.delete(l),l.button===!0&&(br=!0,He()),et.delete(l),_r.delete(l),l.near=void 0;let f=Bt.get(l);if(f){Bt.delete(l),l.held=!1;let v=q(l);v&&f.moved&&(v.style.translate=""),v&&f.scaled&&(v.style.scale="")}let R=ie.get(l);R&&(ie.delete(l),clearTimeout(R.timer),e.deleteTexture(R.pic.tex));let C=O.get(l);C&&(O.delete(l),e.deleteTexture(C.back.tex),e.deleteTexture(C.front.tex))},wake:He,light:(l,f)=>{l.button===!0||f?.press?Dt(l,void 0,void 0,void 0,f?.on,f?.press===!0&&l.button!==!0,f?.brief):Dt(l,void 0,void 0,f?.on??q(l)??void 0,void 0,!1,f?.brief)},lit:l=>(Be.get(l)?.glow.x??0)>.004||(Ae.get(l)?.glow.x??0)>.004,drive:l=>(hr.add(l),We?qe():He(),()=>{hr.delete(l)}),resolveColor:Ge}}var Oa;function aa(){return typeof window>"u"?null:(Oa===void 0&&(Oa=Wi()),Oa)}var oa=yo(require("react")),pn=oa.default.Fragment;function Oe(t,e,n){let i=e?n!==void 0?{...e,key:n}:e:n!==void 0?{key:n}:null;return oa.default.createElement(t,i)}function Er(t,e,n){if(e&&Array.isArray(e.children)){let{children:i,...o}=e,s=n!==void 0?{...o,key:n}:o;return oa.default.createElement(t,s,...i)}return Oe(t,e,n)}var rs=1.08,_i=1.04,ns=.08,Xi=6,Vi=.25,as=new WeakMap;var os=.16,ss=.15,sa={x:24,y:20},Gn={amount:.5,in:30,out:5,even:4,back:12},ia={after:120,apart:50},is=0,ds=0;function ji(t,e){let n=()=>{let i=Math.max(is,ds+ia.after)-performance.now();if(i>0)return t(window.setTimeout(n,i));is=performance.now()+ia.apart,t(0),e()};t(window.setTimeout(n,ia.after))}var $a=24,Ha=128,ls=`
${es}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function Wa(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((o,s)=>Wa(o,e[s]));if(!(0,$t.isValidElement)(t)||!(0,$t.isValidElement)(e)||t.type!==e.type||t.key!==e.key)return!1;let n=t.props,i=e.props;for(let o of new Set([...Object.keys(n),...Object.keys(i)])){let s=n[o],u=i[o];if(o==="children"){if(!Wa(s,u))return!1}else if((o==="icon"||(s===null||typeof s!="object")&&typeof s!="function"||(u===null||typeof u!="object")&&typeof u!="function")&&!Object.is(s,u)&&!(typeof s=="function"&&typeof u=="function"))return!1}return!0}function la({children:t}){let[e,n]=(0,$t.useState)({look:t,turn:0}),i=Array.isArray(t);if(!i&&!Wa(e.look,t)&&n({look:t,turn:e.turn+1}),i)return Oe(pn,{children:t.map((o,s)=>Oe(la,{children:o},s))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return Oe(pn,{children:t});if(typeof t=="string"||typeof t=="number"){let o=String(t);return Er(pn,{children:[Oe("span",{"aria-hidden":!0,children:Array.from(o,(s,u)=>Oe("span",{"data-glass-letter":"",style:{"--glass-c":u},children:s},u))},e.turn),Oe("span",{className:"sr-only",children:o})]})}return Oe("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}var Ua=!1;function _a(){return(0,$t.useEffect)(()=>{if(typeof document>"u")return;if(document.getElementById("rd-liquid-glass-css")){Ua=!0;return}let t=document.createElement("style");t.id="rd-liquid-glass-css",t.textContent=ls,document.head.appendChild(t),Ua=!0},[]),Ua||typeof document<"u"?null:Oe("style",{id:"rd-liquid-glass-css",children:ls})}function zn({material:t="clear",droplet:e="none",tint:n=.6,blur:i=0,backdrop:o,live:s=!1,slack:u=0,except:w,trigger:z,disabled:h=!1,swell:a=!0,pulse:b,pulseHold:y,pull:M=!0,restHeight:S,optics:k}){let H=(0,$t.useRef)(null),I=(0,$t.useRef)(e);I.current=e;let L=Math.max(0,typeof u=="number"?u:u.x??0),D=Math.max(0,typeof u=="number"?u:u.y??0),K=typeof u=="object"&&!!u.fixedWidth,O=(0,$t.useRef)({tint:n,blur:i,optics:k,restHeight:S});O.current={tint:n,blur:i,optics:k,restHeight:S};let Q=(0,$t.useRef)(null);(0,$t.useEffect)(()=>Q.current?.(),[e,n,i,k,S]);let J=(0,$t.useRef)(null),ie=(0,$t.useRef)(y);ie.current=y;let ue=(0,$t.useRef)(null),X=(0,$t.useRef)(e);(0,$t.useEffect)(()=>{let N=X.current;X.current=e,N!==e&&N!=="none"&&e!=="none"&&ue.current?.()},[e]);let p=(0,$t.useRef)(b);return(0,$t.useEffect)(()=>{Object.is(p.current,b)||(p.current=b,J.current?.())},[b]),(0,$t.useEffect)(()=>{let N=H.current,g=N?.parentElement,U=N?.getContext("2d"),$=h?null:aa();if(!N||!g||!U||!$)return;let ee=t==="clear",Z=0,oe=0,A=!1,te=null,Ee=null,At=[1,1,1],Ie=[[1,1,1],[1,1,1]],Xe=null,kt=1,W=null,Vt=!1,rt=1,or=!1,nt=!1,Te=!1,We=!1,T=!1,B={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Pe={x:0,v:0},se={x:0,v:0},Ge={x:0,v:0},we={x:1,v:0},ve={x:0,v:0},Ae=[],Kt=[],q=(Me,Ct,Ot,zt)=>{let _t=`${Ct.toFixed(1)}|${Ot.toFixed(3)}|${zt.toFixed(3)}`;if(Kt[Me]===_t)return;Kt[Me]=_t;let rr=Ae[Me].el.style;rr.setProperty("--glass-drop-x",`${Ct.toFixed(1)}px`),rr.setProperty("--glass-drop-size",Ot.toFixed(3)),rr.setProperty("--glass-drop-out",zt.toFixed(3))},ye=0,le=0,ce=[],$e=0,je=0,Be=0,Wt=!1,Dt=()=>{Wt=!1,We?(se.v+=sa.x,Ge.v+=sa.y):Be=os},st=0,Mt=0,Bt="",mr="",tr="",lr=Me=>{Bt!==Me&&(Bt=Me,Me?g.style.setProperty("--glass-bend",Me):g.style.removeProperty("--glass-bend"))},St=()=>1+2*Xi/Math.max(Z,1),_e={canvas:N,ctx:U,dirty:!0,visible:!1,button:a,pull:M&&a,grow:1,step:(Me,Ct)=>{if(Ct){Pe.x=se.x=Ge.x=Pe.v=se.v=Ge.v=0,ve.x=A&&I.current==="apart"?1:0,ve.v=0;for(let He of ce)He.x=ve.x,He.v=0;return $e=ve.x?0:1,Mt=We?1:0,je=Be=st=0,Wt=!1,lr(""),we.x=1,_e.grow=1,rt!==1&&(_e.dirty=!0),rt=1,!1}let Ot=je>0;je=Math.max(0,je-Me);let zt=Be>0;Be=Math.max(0,Be-Me);let _t=We||Ot||zt?1:0,rr=Te||a&&_e.held===!0||Ot,pr=rr?Math.min(rs,St()):_t?Math.min(_i,St()):1,hr=Ut(Pe,rr?1:0,cr.press,Me),it=Ut(se,_t,cr.hoverX,Me),Et=Ut(Ge,_t,cr.hoverY,Me),Lr=Ut(we,pr,cr.press,Me),nr=I.current==="apart"&&_e.visible&&!Te,qe=Ae.length>0,It=A?Ut(ve,nr?1:0,qe?nr?cr.budBody:cr.budIn:nr?cr.dropletOut:cr.dropletIn,Me):!1;le=qe&&nr?le+Me:0;for(let He=0;He<Ae.length;He++){let Nt=nr&&le>=Ir.wait+(He?Ir.lead+(He-1)*Ir.stagger:0);(Ut(ce[He]??={x:0,v:0},Nt?1:0,Nt?cr.budOut:cr.budIn,Me)||nr&&!Nt)&&(It=!0)}$e=xe($e+(nr?-1:1)*Me*12),Wt&&(nr||ve.x<ss)&&Dt(),st=xe(st+((Ot?1:0)-st)*Math.min(1,Me*(Ot?Gn.in:Gn.out))),!Ot&&st<.004&&(st=0),Mt=xe(Mt+(_t-Mt)*Math.min(1,Me*(_t>Mt?Gn.even:Gn.back)));let Tt=st*Gn.amount*2*ns;lr(st?`${(1+Tt*(se.x-Mt)*oe/Math.max(Z,1)).toFixed(4)} ${(1+Tt*(Ge.x-Mt)).toFixed(4)}`:""),_e.grow=we.x;let Hr=1-rt>.004;return rt=Hr?rt+(1-rt)*Math.min(1,Me*14):1,hr||it||Et||Lr||It||Ot||zt||Wt||st>0||Hr||ee&&s&&_e.visible},lens:Me=>{if(Me){Z=g.offsetWidth,oe=g.offsetHeight;let Le=getComputedStyle(g),lt=Ce=>Ce.endsWith("%")?Math.min(Z,oe)*parseFloat(Ce)/100:parseFloat(Ce)||0,pe=lt(Le.borderTopLeftRadius);te=pe>=Math.min(Z,oe)/2-.5?null:pe;let Ze=[pe,lt(Le.borderTopRightRadius),lt(Le.borderBottomRightRadius),lt(Le.borderBottomLeftRadius)];Ee=te!==null&&Ze.some(Ce=>Math.abs(Ce-pe)>.01)?Ze:null;let Rt=A,dt=I.current==="none"?[]:[...g.children].filter(Ce=>Ce.hasAttribute("data-glass-drop"));A=dt.length>0,Ae=dt.length>1?dt.map(Ce=>({x:Ce.offsetLeft+g.clientLeft+Ce.offsetWidth/2-Z/2,y:Ce.offsetTop+g.clientTop+Ce.offsetHeight/2-oe/2,r:Ce.offsetWidth/2,el:Ce})).sort((Ce,Se)=>Ce.x-Se.x).slice(0,4):[],Kt.length=0,ye=Ae.length?Math.max(0,Z/2-(Ae[0].x-Ae[0].r-Math.max(0,Ae[1].x-Ae[1].r-Ae[0].x-Ae[0].r))):0,A!==Rt&&$.wake();let yt=$.resolveColor(na(g.parentElement));if(At=[yt[0],yt[1],yt[2]],ee){let Ce=O.current.optics,Se=.2126*At[0]+.7152*At[1]+.0722*At[2],ge=Ce?.tintColor||getComputedStyle(g).getPropertyValue("--glass-tint").trim()||(Se>.5?"":Ce?.dark?.tintColor??""),be=ge?$.resolveColor(ge):null,Gt=be?[be[0],be[1],be[2]]:Se>.5?[1,1,1]:[0,0,0],Ne=.2126*Gt[0]+.7152*Gt[1]+.0722*Gt[2]>.5?"light":"dark";g.dataset.glassTone!==Ne&&(g.dataset.glassTone=Ne),Vt=Ne==="dark",Ie=[Gt,Gt];let d=Vt?{...Ce,...Ce?.dark}:Ce,de=d?.borderColor&&(d.borderAlpha??0)>0?$.resolveColor(d.borderColor):null;Xe=de?[[de[0],de[1],de[2]],[de[0],de[1],de[2]]]:null,kt=de?xe((d?.borderAlpha??0)*de[3]):1;let ze=(d?.outlineAlpha??0)>0?$.resolveColor(d?.outlineColor||"#000000"):null;W=ze?{color:[ze[0],ze[1],ze[2]],alpha:xe((d?.outlineAlpha??0)*ze[3])}:null,rt=1,nt=!0}else{let Ce="glassReady"in g.dataset,Se=g.style.transition;g.style.transition="none",Ce&&delete g.dataset.glassReady;let ge=getComputedStyle(g),be=$.resolveColor(ge.backgroundColor),Gt=ge.borderTopStyle==="solid"&&parseFloat(ge.borderTopWidth)||0,Ne=$.resolveColor(ge.borderTopColor),d=ge.backgroundImage!=="none"||ge.borderTopStyle!=="solid"&&ge.borderTopStyle!=="none";Ce&&(g.dataset.glassReady="",getComputedStyle(g).backgroundColor),g.style.transition=Se;let de=un(At,[be[0],be[1],be[2]],be[3]),ze=Gt>0&&Ne[3]>.02?un(de,[Ne[0],Ne[1],Ne[2]],Ne[3]):null;or=d||be[3]<.02&&!ze;let xt=nt?un(Ie[0],Ie[1],rt):de,Pr=nt&&Xe?un(Xe[0],Xe[1],rt):ze??de,Re=nt&&(xt.some((xr,Cr)=>Math.abs(xr-de[Cr])>.004)||!!Xe!=!!ze);Ie=[xt,de],Xe=ze?[Pr,ze]:null,rt=Re?0:1,nt=!0,Re&&$.wake()}}if(Z<2||oe<2)return null;if(or)return T&&(T=!1,delete g.dataset.glassReady),null;let Ct=xe(Pe.x,-.12,1.15),Ot=Math.max(.5,we.x),zt=tt(1,Math.min(rs,St()),Ct)/Ot,_t=oe*ns/Ot,rr=Ae.length>0,pr=A?xe(ve.x,0,rr?1.2:1.06):0,hr=rr?ye*pr:oe*(1+Vi)*pr,it=Math.max(1,O.current.restHeight??oe),Et=oe/2*zt+_t*Ge.x,Lr=(Z/2-oe/2)*zt+_t*tt(se.x-Ge.x,se.x*.5,Or(0,.15,pr)),nr=rr?Math.ceil((Ae[Ae.length-1].x-(Z/2-ye))*Ir.overshoot)+2:0,qe=Math.max(Z/2*zt+_t*se.x,!rr&&pr>.001?Lr+Et:0),It=_e.pulled?.sx??1,Tt=_e.pulled?.sy??1,Hr=It===1&&Tt===1?0:Math.max(Z,oe)<=ht.smallUntil?ht.smallStretchMax:ht.stretchMax,He=a?Math.ceil(Ga(oe)/4)+3:0,Nt=O.current.optics,Vr=(Nt?.shadow??1)>0,jr=(a?34:34*.6)*Math.max(.05,Nt?.shadowSoftness??1)*1.5,gr=((a?22:22*.5)*Math.max(0,Nt?.shadowOffset??1)*1.6+jr)/Cn,Ur=Vr&&(Nt?.shadowSoftness??1)>1?Math.ceil(it*jr/Cn)+8:0,Rr=Nt?.bendMode!=="bezel"?0:Nt.bendDepth===void 0?Math.min(.3*Math.min(Z,oe),36):xe(Nt.bendDepth)*Math.min(Z,oe)/2,Sr=Rr>0?{depth:Rr,bend:(Nt?.refraction??2)*.5*Rr,zoom:Nt?.zoom,split:.2*Math.max(0,Nt?.dispersion??.6),shine:Nt?.rimShine}:void 0,l=Sr&&Sr.bend<0?Math.ceil(-Sr.bend)+2:0,f=Math.max(8,Math.ceil(qe*(1+Hr)-Z/2+2),He,nr,Ur,l),R=Math.max(10,Math.ceil(Et*(1+Hr)-oe/2+2),He,Math.ceil(Ur/3),l),C=Math.max(Vr?Math.round(it*Math.max(.8,gr+.08)+4)+(Ur?8:0):R,l),v=R+(L>0||D>0?($a-(Math.ceil(oe)+R+C)%$a)%$a:0),E=L>0&&!K?(Ha-(Math.ceil(Z)+2*f)%Ha)%Ha:0,F=`${f+Z/2}px ${v+oe/2}px`,V=It===1&&Tt===1?"":`${(1/It).toFixed(6)} ${(1/Tt).toFixed(6)}`;(V!==mr||V&&F!==tr)&&(N.style.transformOrigin=tr=F,N.style.scale=mr=V);let _=g.getBoundingClientRect(),ne=xe(Pe.x),G=it/Cn,me=tt(Cn*.42,62,ne),fe=te===null?999:te*(Et/(oe/2)),ae=Ee?Ee.map(Le=>Le*(Et/(oe/2))):void 0,{tint:Fe,blur:pt,optics:he}=O.current,Je=Math.max(xe(he?.light??1,0,3),1e-4),Lt=oe*.34*Tt*Or(0,.15,pr)*(1-Or(.8,1,pr)),at=Math.hypot(Et*Tt,hr*zt*It/2)-Et*Tt,bt=rr?Ae.flatMap((Le,lt)=>{let pe=Math.min(ce[lt]?.x??0,1+Ir.overshoot),Ze=tt(Ir.seed,1,Or(0,Math.min(1,Ir.grown+lt*Ir.grownStep),pe)),Rt=tt(tt(Ae[0].x,Le.x,xe(Ir.from)),Le.x,pe);if(q(lt,Rt-Le.x,Ze,xe(pe)),pe<=.001)return[];let dt=it*Ir.softness*Or(0,.15,pe)*(1-Or(.8,1,pe));return[{x:Rt,y:Le.y,r:Le.r*Ze,k:dt*(1-.6*$e)}]}):void 0;return{left:-f-g.clientLeft,top:-v-g.clientTop,width:Z+2*f+E,height:oe+v+C,unit:G,cx:f+Z/2,cy:v+oe/2,hx:((Z/2-hr/2)*zt+_t*se.x)*It,hy:Et*Tt,radius:fe,corners:ae,bodyX:-hr/2*zt*It,droplets:bt,droplet:!rr&&pr>.001?{x:Lr*It,r:Et*Tt,k:tt(Lt,Math.min(Lt,4*at),$e)}:void 0,bevel:(te===null?me:Math.min(me,fe/G*1.2))*Math.max(.05,he?.bevel??1),band:te===null||A?void 0:me*.35*Math.max(.05,he?.bendDepth??1),shadow:.12*tt(.55,1,ne)*Math.max(0,he?.shadow??1)/Je,shadowSoftness:34*tt(.6,1,ne)*Math.max(.05,he?.shadowSoftness??1),shadowOffset:22*tt(.5,1,ne)*Math.max(0,he?.shadowOffset??1),shadowFlush:he?.shadowFlush,strength:Je,tune:he&&{rim:he.rim,rimWidth:he.rimWidth,fresnel:he.fresnel,inner:he.inner,reflection:he.reflection,caustic:he.caustic,mirror:he.mirror,bendCurve:he.bendCurve,bendDepth:he.bendDepth,saturation:he.saturation,frostEdge:he.frostEdge},color:un(Ie[0],Ie[1],rt),border:Xe?un(Xe[0],Xe[1],rt):void 0,borderAlpha:ee?kt:void 0,borderWidth:ee?he?.borderWidth:void 0,outline:ee&&W?{...W,width:Math.max(0,he?.outlineWidth??1)}:void 0,surface:At,edgeClear:.2,cursorLight:he?.cursorLight??!0,pointerLight:!0,reflection:ee?{height:it,live:s,paint:(Le,lt)=>{let pe=g.getBoundingClientRect(),Ze={left:pe.left+(pe.width-Z)/2-f,top:pe.top+(pe.height-oe)/2-v,width:Z+2*f+E,height:oe+v+C};ra(Le,(o?g.closest(o):null)??document.body,Ze,lt,{skip:Rt=>Rt===g||Rt.hasAttribute("data-glass-skip")||!!w&&Rt.matches(w),onStale:mt})}}:void 0,refraction:ee?{paint:Le=>{Le.translate(f,v);let lt=ts(At),pe=lt!==B.fill;B.fill=lt,Le.fillStyle=lt,Le.fillRect(-f,-v,Z+2*f+E,oe+v+C);let Ze=(o?g.closest(o):null)??document.body,Rt=g.getBoundingClientRect(),dt=Rt.left+(Rt.width-Z)/2,yt=Rt.top+(Rt.height-oe)/2,Ce=Le.canvas,Se=`${Ce.width}:${Ce.height}:${Math.round(dt*2)}:${Math.round(yt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,ge=performance.now();B.ctx||(B.ctx=B.canvas.getContext("2d"));let be={left:dt-f,top:yt-v,right:dt+Z+f,bottom:yt+oe+C},Gt=dt-B.lx+scrollX-B.sx,Ne=yt-B.ly+scrollY-B.sy,d=B.pinned.filter(Ht=>{let wt=Ht.getBoundingClientRect();return wt.width>0&&wt.height>0&&wt.right>be.left&&wt.left<be.right&&wt.bottom>be.top&&wt.top<be.bottom}),de=scrollX===B.sx&&scrollY===B.sy?d.every(Ht=>B.painted.includes(Ht)):B.rigid&&!d.length&&!B.pins.some(Ht=>Ht.right>Gt-f&&Ht.left<Gt+Z+f&&Ht.bottom>Ne-v&&Ht.top<Ne+oe+C),ze=!s&&de&&B.size===`${Ce.width}:${Ce.height}`&&Math.abs(Gt)<.05&&Math.abs(Ne)<.05,xt=Le.getTransform(),Pr=Se!==B.key,Re=!s&&B.ex+B.ey>0&&de&&xt.a===B.a&&xt.d===B.d&&Gt-f>B.box.left-.05&&Ne-v>B.box.top-.05&&Gt+Z+f<B.box.right+.05&&Ne+oe+C<B.box.bottom+.05,xr=B.scrolled;B.scrolled=!1,B.near!==_e.near&&(B.near=_e.near,B.stale=!0);let Cr=ge-B.at>(s?12:120),mn=ze&&xr,ar=!!B.ctx&&(B.stale||(Re?pe:Pr&&!ze||Cr&&!mn));if(clearTimeout(B.timer),B.timer=0,B.ctx&&ar){B.stale=!1,B.key=Se,B.at=ge,B.size=`${Ce.width}:${Ce.height}`,B.lx=dt,B.ly=yt,B.sx=scrollX,B.sy=scrollY;let Ht=s?0:L,wt=s?0:D,Yr=Math.round(Ht*xt.a),Kr=Math.round(wt*xt.d);B.ex=Yr,B.ey=Kr,B.a=xt.a,B.d=xt.d,B.e=xt.e,B.f=xt.f,B.box={left:-f-Ht,top:-v-wt,right:Z+f+Ht,bottom:oe+C+wt};let qt={left:be.left-Ht,top:be.top-wt,right:be.right+Ht,bottom:be.bottom+wt};(B.canvas.width!==Ce.width+2*Yr||B.canvas.height!==Ce.height+2*Kr)&&(B.canvas.width=Ce.width+2*Yr,B.canvas.height=Ce.height+2*Kr);let re=B.ctx;re.setTransform(1,0,0,1,0,0),re.clearRect(0,0,B.canvas.width,B.canvas.height),re.setTransform(xt.a,xt.b,xt.c,xt.d,xt.e+Yr,xt.f+Kr);let Pt={pinned:[],touched:!1,loose:!1};Fa(re,Ze,{origin:{left:dt,top:yt},region:qt,pinnedIn:be,skip:ot=>ot===g||ot.hasAttribute("data-glass-skip")||!!_e.near?.includes(ot)||!!w&&ot.matches(w),onStale:()=>{B.stale=!0,_e.dirty=!0,$.wake()},found:Pt}),B.pinned=Pt.pinned,B.rigid=!Pt.loose,B.painted=[],B.pins=[];for(let ot of Pt.touched?Pt.pinned:[]){let ft=ot.getBoundingClientRect();ft.width>0&&ft.height>0&&ft.right>be.left&&ft.left<be.right&&ft.bottom>be.top&&ft.top<be.bottom&&(B.painted.push(ot),B.pins.push({left:ft.left-dt,top:ft.top-yt,right:ft.right-dt,bottom:ft.bottom-yt}))}}Le.save(),Le.setTransform(1,0,0,1,0,0);let Qe=Re&&!ar,wr=Qe?-Math.round(B.ex+B.a*Gt+B.e-xt.e):-B.ex,Ar=Qe?-Math.round(B.ey+B.d*Ne+B.f-xt.f):-B.ey;Le.drawImage(B.canvas,wr,Ar),Le.restore(),(Qe?!ze||!xr&&ge-B.at>ia.after:mn&&Cr&&!ar)&&ji(Ht=>B.timer=Ht,()=>{B.stale=!0,_e.repaint=!0,$.wake()});let dr=`${Ce.width}:${Ce.height}:${wr}:${Ar}`,qr=dr!==B.read;return B.read=dr,Qe&&qr&&(ds=ge),ar||pe||qr},refract:tt(44,37,ne)*Math.max(0,he?.refraction??1),magnify:Math.max(0,he?.magnify??0),dispersion:Math.max(0,he?.dispersion??.12),blurCenter:Math.max(0,he?.clearBlur??.35),blurEdge:Math.max(0,he?.clearBlurEdge??2.2),frost:xe(Vt?he?.dark?.tint??Fe:Fe),blur:pt,blurMix:he?.frostMix,radial:he?.bendMode==="radial"?.065*Math.max(0,he?.refraction??1):void 0,bezel:Sr}:void 0,screenX:_.left+_.width/2,screenY:_.top+_.height/2,scale:_.width/Math.max(Z*It,.001)}},drawn:()=>{T||(T=!0,g.dataset.glassReady="")},lost:()=>{delete g.dataset.glassReady,_e.grow=1}},Jt=()=>g.matches(":disabled, [aria-disabled='true']"),mt=()=>{_e.dirty=!0,$.wake()};Q.current=mt,ue.current=()=>{!a||g.matches(":disabled")||(A&&I.current==="merged"&&ve.x>=ss?Wt=!0:Dt(),mt())},J.current=()=>{!a||g.matches(":disabled")||(We&&(se.v+=sa.x,Ge.v+=sa.y),je=Math.max(0,ie.current??os),$.light(_e),mt())},as.set(g,()=>{$.light(_e),mt()});let ut=()=>as.delete(g),jt=()=>{!a||Jt()||(Te=!0,$.wake())},Ft=()=>{Te=!1,$.wake()},sr=Me=>{!a||Me.pointerType!=="mouse"||Jt()||(We=!0,mt())},gn=()=>{Te=!1,We=!1,mt()},et=(z?g.closest(z):null)??g;et!==g&&(_e.pressArea=et),et.addEventListener("pointerdown",jt),et.addEventListener("pointerup",Ft),et.addEventListener("pointercancel",Ft),et.addEventListener("pointerenter",sr),et.addEventListener("pointerleave",gn);let _r=new IntersectionObserver(([Me])=>{_e.visible=Me.isIntersecting,mt()});_r.observe(g);let br=new ResizeObserver(mt);br.observe(g),g.addEventListener("glass-measure",mt);let Xr=new MutationObserver(mt);Xr.observe(g,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let $r=Me=>{let Ct=Me.target instanceof Element?Me.target:null;if(!Ct)B.scrolled=!0;else if(Ct.contains(g))B.stale=!0;else{let Ot=Ct.getBoundingClientRect(),zt=N.getBoundingClientRect();if(!(Ot.right>zt.left&&Ot.left<zt.right&&Ot.bottom>zt.top&&Ot.top<zt.bottom))return}_e.repaint=!0,$.wake()};return ee&&addEventListener("scroll",$r,{passive:!0,capture:!0}),$.add(_e),()=>{$.remove(_e),clearTimeout(B.timer),U.clearRect(0,0,N.width,N.height),_r.disconnect(),br.disconnect(),g.removeEventListener("glass-measure",mt),Xr.disconnect(),removeEventListener("scroll",$r,{capture:!0}),et.removeEventListener("pointerdown",jt),et.removeEventListener("pointerup",Ft),et.removeEventListener("pointercancel",Ft),et.removeEventListener("pointerenter",sr),et.removeEventListener("pointerleave",gn),delete g.dataset.glassReady,delete g.dataset.glassTone,g.style.removeProperty("--glass-bend");for(let Me of Ae)for(let Ct of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Me.el.style.removeProperty(Ct);N.style.scale="",Q.current=null,J.current=null,ue.current=null,ut()}},[t,o,s,L,D,K,w,z,h,a,M]),Er(pn,{children:[Oe(_a,{}),Oe("canvas",{ref:H,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var En=require("react");var Xa=80,da=Xa*1.35/120,qi=.12,Yi=.35,Ki=100,Ji=80;function cs(t,e,n){let i=getComputedStyle(t).borderTopLeftRadius;return i.endsWith("%")?Math.min(e,n)*parseFloat(i)/100:parseFloat(i)||0}var us=new WeakMap;function ps(t,e,n,i,o,s,u,w){let z=us.get(e);z||us.set(e,z=new Map);let h=z.get(n);if(!h){let a=e.cloneNode(!0);a.removeAttribute("class"),a.setAttribute("xmlns","http://www.w3.org/2000/svg"),a.setAttribute("width",String(s)),a.setAttribute("height",String(u)),a.style.color=n,h=new Image,h.onload=w,h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(a))}`,z.set(n,h)}h.complete&&h.naturalWidth&&t.drawImage(h,i,o,s,u)}var fs=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Zi(t,e,n,i,o,s){let u=n.getBoundingClientRect(),w;try{w=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let z=h=>{if(h instanceof HTMLCanvasElement||h.hasAttribute("data-glass-highlight"))return;let a=getComputedStyle(h);if(a.display==="none"||a.visibility==="hidden")return;let b=h.getBoundingClientRect(),y=b.left-u.left,M=b.top-u.top;if(h instanceof SVGSVGElement){if(b.width<1||b.height<1)return;ps(t,h,o(a.color),y,M,b.width,b.height,s),ps(e,h,i,y,M,b.width,b.height,s);return}if(a.display!=="contents"&&b.width>1&&b.height>1){let S=Math.min(parseFloat(a.borderTopLeftRadius)||0,b.width/2,b.height/2);fs(a.backgroundColor)&&(t.beginPath(),t.roundRect(y,M,b.width,b.height,S),t.fillStyle=a.backgroundColor,t.fill());let k=parseFloat(a.borderTopWidth)||0;k>0&&a.borderTopStyle!=="none"&&fs(a.borderTopColor)&&(t.beginPath(),t.roundRect(y+k/2,M+k/2,b.width-k,b.height-k,Math.max(0,S-k/2)),t.lineWidth=k,t.strokeStyle=a.borderTopColor,t.stroke())}for(let S of h.childNodes)if(S instanceof Element)z(S);else if(S.nodeType===Node.TEXT_NODE&&S.textContent?.trim()){let k=document.createRange();k.selectNodeContents(S);let H=k.getBoundingClientRect();if(H.width<1)continue;let I=S.textContent.trim(),L=a.textTransform==="uppercase"?I.toLocaleUpperCase(w):a.textTransform==="lowercase"?I.toLocaleLowerCase(w):I;for(let[D,K]of[[t,o(a.color)],[e,i]]){D.font=`${a.fontStyle} ${a.fontWeight} ${a.fontSize} ${a.fontFamily}`,D.letterSpacing=a.letterSpacing==="normal"?"0px":a.letterSpacing,D.textAlign="left",D.textBaseline="alphabetic";let O=D.measureText(L);D.fillStyle=K,D.fillText(L,H.left-u.left,H.top-u.top+(H.height-O.fontBoundingBoxAscent-O.fontBoundingBoxDescent)/2+O.fontBoundingBoxAscent)}}};z(n)}function hs({value:t,disabled:e=!1}){let n=(0,En.useRef)(null),i=(0,En.useRef)(null);return(0,En.useEffect)(()=>{let o=n.current,s=o?.parentElement,u=o?.getContext("2d"),w=e?null:aa();if(!o||!s||!u||!w)return;let z=window.matchMedia("(prefers-reduced-motion: reduce)"),h=null,a=!1,b=!1,y=-1,M=!1,S=null,k=null,H=!1,I=!1,L=0,D=0,K=null,O=[0,0,0],Q=[1,1,1],J="white",ie=[1,1,1],ue=q=>{let[ye,le,ce]=q.map($e=>$e<=.04045?$e/12.92:(($e+.055)/1.055)**2.4);return .2126*ye+.7152*le+.0722*ce},X=q=>{let ye=w.resolveColor(q),le=ue([0,1,2].map($e=>tt(ie[$e],ye[$e],ye[3]))),ce=ue(ie);return(Math.max(le,ce)+.05)/(Math.min(le,ce)+.05)},p=q=>X(J)>=X(q)?J:q,N={x:0,v:0},g={x:0,v:0},U={x:0,v:0},$={x:0,v:0},ee={x:0,v:0},Z={x:0,v:0},oe={x:1,v:0},A=q=>{N.x=q.x,g.x=q.y,U.x=q.w,$.x=q.h,ee.x=q.r??Math.min(q.w,q.h)/2,N.v=g.v=U.v=$.v=ee.v=0},te=()=>[...s.querySelectorAll('[role="radio"], [role="tab"]')].map(q=>{let ye=s.getBoundingClientRect(),le=q.getBoundingClientRect();return{el:q,x:le.left-ye.left+le.width/2,y:le.top-ye.top+le.height/2,w:le.width,h:le.height}}),Ee=(q,ye)=>{let le=null,ce=1/0;for(let $e of te()){let je=Math.abs($e.x-q)+Math.abs($e.y-ye)*4;je<ce&&(ce=je,le=$e)}return le},At=null,Ie=()=>{a=!1,Z.x=Z.v=0,H=I=!1,oe.x=1,oe.v=0,K?.cancel(),K=null,h&&A(h),delete s.dataset.glassMoving,delete s.dataset.glassTraveling,W.dirty=!0,At!==null&&clearTimeout(At),At=setTimeout(()=>{At=null;let q=s.querySelector("[data-glass-highlight]")?.parentElement;!a&&q&&s.isConnected&&(J=getComputedStyle(q).color)},400)},Xe=!1,kt=()=>{a||!h||(A(h),a=!0)},W={canvas:o,ctx:u,dirty:!1,visible:!1,step:(q,ye)=>{if(!a||!h)return!1;if(ye)return Ie(),!1;let le=h;if(S!==null){let lr=te(),St=Ee(S,k??g.x);if(St&&lr.length){let _e=lr.map(Jt=>Jt.x);le={x:xe(S,Math.min(..._e),Math.max(..._e)),y:St.y,w:St.w,h:St.h,r:h.r}}}else H&&(le={x:N.x,y:g.x,w:U.x,h:$.x,r:h.r});let ce=S!==null?cr.drag:cr.slide,$e=Ut(N,le.x,ce,q),je=Ut(g,le.y,ce,q),Be=Ut(U,le.w,ce,q),Wt=Ut($,le.h,ce,q),Dt=le.r!==null&&Ut(ee,le.r,ce,q),st=S===null&&Math.hypot(N.x-le.x,g.x-le.y)>h.w*.06;Xe&&!st&&!b&&!H&&!I&&w.light(W,{brief:!0}),Xe=st;let Mt=b||st||H;!Mt||I?delete s.dataset.glassTraveling:"glassMoving"in s.dataset&&(s.dataset.glassTraveling="");let Bt=Ut(Z,Mt?1:0,cr.press,q),mr=Ut(oe,I?0:1,cr.press,q);if(I&&oe.x<.02)return Ie(),!1;let tr=$e||je||Be||Wt||Bt||Dt||mr;return!tr&&!b&&!H&&!w.lit(W)&&Ie(),tr},lens:()=>{if(!a||!h)return null;let q=xe(oe.x,0,1.15);if(q<.02)return null;let ye=xe(Z.x,-.12,1.15),le=xe(Z.x),ce=1-le,$e=16,je=Math.max(h.h,$.x),Be=Math.round(je*.3+6),Wt=Math.round(je*1.1+8),Dt=s.getBoundingClientRect(),st=$.x/Xa*q,Mt=1+Yi*ye,Bt=U.x/2*(1+qi*ye)*q,mr=$.x/2*Mt*q,tr=tt(Xa*.42,62*da,le),lr=h.r===null,St=lr?999:Math.min(ee.x*Mt*q,Bt,mr);return{left:-$e,top:-Be,width:s.offsetWidth+2*$e,height:s.offsetHeight+Be+Wt,unit:st,cx:$e+N.x,cy:Be+g.x,hx:Bt,hy:mr,radius:St,bodyX:0,bevel:lr?tr:Math.min(tr,St/st*1.2),band:lr?void 0:tr*.35,shadow:.12*tt(.55,1,le),shadowSoftness:34*da*tt(.6,1,le),shadowOffset:22*da*tt(.5,1,le),strength:le,color:O,surface:Q,edgeClear:0,refraction:{paint:(_e,Jt)=>{_e.translate($e,Be),Jt.translate($e,Be),Zi(_e,Jt,s,J,p,()=>{W.dirty=!0,w.wake()})},refract:tt(6,37,le)*da*tt(.06,1,le),magnify:.12*le,dispersion:.12*le,blurCenter:tt(.35,4,ce),blurEdge:tt(2.2,4,ce),frost:ce},cursorLight:!0,pointerLight:!0,reflection:{height:je,paint:(_e,Jt)=>{ra(_e,document.body,{left:Dt.left-$e,top:Dt.top-Be,width:s.offsetWidth+2*$e,height:s.offsetHeight+Be+Wt},Jt,{skip:mt=>mt===o||mt.hasAttribute("data-glass-skip"),onStale:()=>{W.dirty=!0,w.wake()}})}},screenX:Dt.left+N.x,screenY:Dt.top+g.x}},drawn:()=>{!a||"glassMoving"in s.dataset||(s.dataset.glassMoving="",s.dataset.glassTraveling="")},lost:()=>{clearTimeout(L),clearTimeout(D),b=!1,y=-1,S=k=null,Ie()}},Vt=()=>{let q=s.querySelector("[data-glass-highlight]"),ye=q?.parentElement;if(!q||!ye)return null;let le=s.getBoundingClientRect(),ce=ye.getBoundingClientRect();if(ce.width<2||ce.height<2)return null;let $e=w.resolveColor(getComputedStyle(q).backgroundColor);O=[$e[0],$e[1],$e[2]];let je=w.resolveColor(na(s.parentElement));Q=[je[0],je[1],je[2]];let Be=w.resolveColor(getComputedStyle(s).backgroundColor);ie=[tt(je[0],Be[0],Be[3]),tt(je[1],Be[1],Be[3]),tt(je[2],Be[2],Be[3])];let Wt=getComputedStyle(ye);a||(J=Wt.color);let Dt=cs(q,ce.width,ce.height);(Wt.overflowX!=="visible"||Wt.overflowY!=="visible")&&(Dt=Math.max(Dt,cs(ye,ce.width,ce.height)));let st=ce.width,Mt=ce.height;return{x:ce.left-le.left+st/2,y:ce.top-le.top+Mt/2,w:st,h:Mt,r:Dt>=Math.min(st,Mt)/2-.5?null:Dt}},rt=q=>{let ye=J,le=h,ce=Vt();if(!(ce&&le&&Math.abs(ce.x-le.x)<.5&&Math.abs(ce.y-le.y)<.5&&Math.abs(ce.w-le.w)<.5&&Math.abs(ce.h-le.h)<.5&&ce.r===le.r)){if(H&&(H=I=!1,clearTimeout(D),K?.cancel(),K=null),!q||M||!ce||!le||!W.visible||z.matches){h=ce,a&&!b&&Ie();return}J=ye,kt(),h=ce,w.wake()}};i.current=rt,rt(!1);let or=0,nt=0,Te=!1,We=q=>q.clientX-s.getBoundingClientRect().left,T=()=>{if(L=0,!b||a||!h||!W.visible)return;let q=S??or,ye=Ee(q,nt);if(!ye)return;let le=te().map($e=>$e.x);A({x:xe(q,Math.min(...le),Math.max(...le)),y:ye.y,w:ye.w,h:ye.h,r:h.r}),oe.x=oe.v=0,Z.x=1,Z.v=0,H=a=!0,S=q,k=nt;let ce=s.querySelector("[data-glass-highlight]");K=ce?.animate([{opacity:getComputedStyle(ce).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,w.wake()},B=()=>{D=0,!(!H||b)&&(I=!0,K?.reverse(),w.wake())},Pe=q=>{if(q.pointerId!==y)return;let ye=We(q);!Te&&Math.abs(ye-or)<4||(Te=!0,S=ye,L&&(clearTimeout(L),T()),w.wake())},se=q=>{if(q.pointerId===y){if(y=-1,removeEventListener("pointermove",Pe),removeEventListener("pointerup",se),removeEventListener("pointercancel",se),clearTimeout(L),L=0,b=!1,Te&&S!==null&&q.type==="pointerup"){let ye=Ee(S,k??g.x);ye&&!ye.el.querySelector("[data-glass-highlight]")?(ye.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),ye.el.click()):H=!1}H&&(q.type==="pointercancel"?B():D=window.setTimeout(B,Ji)),S=k=null,w.wake()}},Ge=q=>{if(M=!1,q.button!==0||y!==-1||z.matches||!h||!W.visible)return;let ye=q.target instanceof Element?q.target.closest('[role="radio"], [role="tab"]'):null;if(!ye)return;clearTimeout(L),clearTimeout(D),I&&Ie(),b=!0,y=q.pointerId,Te=!1,or=We(q),nt=q.clientY-s.getBoundingClientRect().top,!a&&!ye.querySelector("[data-glass-highlight]")&&!ye.matches(':disabled, [aria-disabled="true"], [data-disabled]')?L=window.setTimeout(T,Ki):kt(),addEventListener("pointermove",Pe),addEventListener("pointerup",se),addEventListener("pointercancel",se),w.wake()},we=()=>{M=!0};s.addEventListener("pointerdown",Ge),s.addEventListener("keydown",we,{capture:!0});let ve=s.style.touchAction;s.style.touchAction="pan-y";let Ae=new IntersectionObserver(([q])=>{W.visible=q.isIntersecting});Ae.observe(s);let Kt=new ResizeObserver(()=>{a||rt(!1)});return Kt.observe(s),w.add(W),()=>{w.remove(W),u.clearRect(0,0,o.width,o.height),Ae.disconnect(),Kt.disconnect(),s.removeEventListener("pointerdown",Ge),s.removeEventListener("keydown",we,{capture:!0}),removeEventListener("pointermove",Pe),removeEventListener("pointerup",se),removeEventListener("pointercancel",se),clearTimeout(L),clearTimeout(D),K?.cancel(),s.style.touchAction=ve,i.current=null,delete s.dataset.glassMoving,delete s.dataset.glassTraveling}},[e]),(0,En.useEffect)(()=>{i.current?.(!0)},[t]),Er(pn,{children:[Oe(_a,{}),Oe("canvas",{ref:n,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}function Va(t,e,n,i,o,s){let u=Math.max(0,Math.min(s,i/2,o/2));t.beginPath(),t.roundRect(e,n,Math.max(i,0),Math.max(o,0),u)}function gs(t,e){let{x:n,y:i,length:o,height:s,fillEnd:u}=e;Va(t,n,i-s/2,o,s,s/2),t.fillStyle=e.track,t.fill();let w=Math.max(n+s,u);u<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Va(t,n,i-s/2,w-n,s,s/2),t.fillStyle=e.accent,t.fill(),t.restore())}function ms(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function ca(t,e,n,i,o){let s=t.x-e;if(i>.9995){let w=t.v+n*s,z=Math.exp(-n*o);t.x=e+(s+w*o)*z,t.v=(t.v-n*w*o)*z}else{let w=n*Math.sqrt(1-i*i),z=(t.v+i*n*s)/w,h=Math.exp(-i*n*o),a=Math.cos(w*o),b=Math.sin(w*o),y=(s*a+z*b)*h;t.x=e+y,t.v=h*w*(z*a-s*b)-i*n*y}let u=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return u&&(t.x=e,t.v=0),!u}var ja={omega:16,zeta:.6};var Tr=(t,e,n)=>t+(e-t)*n,ua=t=>Math.max(0,Math.min(1,t)),qa={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function bs(t,e,n,i,o=qa){let s=Math.max(-.12,Math.min(1.15,t)),u=ua(t),w=Tr(e.w/2,n.w/2,s),z=Tr(e.h/2,n.h/2,s),h=i*(1-u),a=1-h;return{hx:w,hy:z,radius:Math.min(Tr(e.h/2,o.cornerRadius,u),Math.min(w,z)-1),bevel:Math.max(Tr(e.h*.42,o.bevelWidth,u),2),refract:Tr(o.restRefraction,o.refraction,u)*Tr(.06,1,a),mag:o.magnification*u,disp:o.dispersion*a,blurCenter:Tr(o.blurCenter,o.frostBlur,h),blurEdge:Tr(o.blurEdge,o.frostBlur,h),frost:h,rim:o.rimIntensity*Tr(.04,1,a),caustic:o.causticStrength*a,inner:o.innerShading*a,topRefl:o.topReflection*a,shadowOpacity:o.shadowOpacity*Tr(.55,1,u)*a,shadowSoftness:o.shadowSoftness*Tr(.6,1,u),shadowOffset:o.shadowOffset*Tr(.5,1,u)}}var Gr=require("react");var xs={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function ws(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var Qi=2.27;function el(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var tl=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),rl=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,nl=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  sdfDir = normalize( vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) ) );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( ( local.y / 30.0 ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,vs=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function ys(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function ks(t){let e=t.closest("[data-theme]")?.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Ya(t,e){let[n,i,o]=ws(e);t[0]=n,t[1]=i,t[2]=o}async function al(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,i=0,o=0,s,u=new Float32Array(0),w=!1;function z(){let p=(Z,oe)=>{let A=n.createShader(Z);return n.shaderSource(A,oe),n.compileShader(A),A},N=p(n.VERTEX_SHADER,rl),g=p(n.FRAGMENT_SHADER,nl),U=n.createProgram();if(n.attachShader(U,N),n.attachShader(U,g),n.bindAttribLocation(U,0,"aPos"),n.bindAttribLocation(U,1,"aUv"),n.linkProgram(U),!n.getProgramParameter(U,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let Z of[N,g])n.getShaderParameter(Z,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(Z));throw new Error("The glass shader did not link")}n.useProgram(U),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,tl,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let $=n.getUniformBlockIndex(U,"Lens");n.uniformBlockBinding(U,$,0);let ee=n.getActiveUniforms(U,n.getUniformIndices(U,[...vs]),n.UNIFORM_OFFSET);return s=Object.fromEntries(vs.map((Z,oe)=>[Z,ee[oe]/4])),u=new Float32Array(n.getActiveUniformBlockParameter(U,$,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,u.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(U,"uBack"),0),n.uniform1i(n.getUniformLocation(U,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}w=z();function h(p,N,g,U){return n.activeTexture(n.TEXTURE0+N),p?n.bindTexture(n.TEXTURE_2D,p):(p=n.createTexture(),n.bindTexture(n.TEXTURE_2D,p),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,U?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,g),U&&n.generateMipmap(n.TEXTURE_2D),p}let a=new Set,b=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,M=()=>{y||(y=requestAnimationFrame(X))};t.addEventListener("webglcontextlost",p=>{p.preventDefault(),w=!1}),t.addEventListener("webglcontextrestored",()=>{for(let p of a)p.bgTex=p.fgTex=null,p.dirty=!0;i=t.width,o=t.height,w=z(),M()});let S=new IntersectionObserver(p=>{for(let N of p)for(let g of a)g.canvas===N.target&&(g.visible=N.isIntersecting,g.visible&&(g.dirty=!0));M()}),k=()=>{a.forEach(p=>p.dirty=!0),M()};new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(k).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function H(p,N){let g=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(N.width*g)),$=Math.max(2,Math.round(N.height*g));if(!(U===p.devW&&$===p.devH&&g===p.dpr)){p.devW=U,p.devH=$,p.dpr=g,p.canvas.width=U,p.canvas.height=$;for(let ee of[p.bgCanvas,p.fgCanvas])ee.width=U,ee.height=$}}let I={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",p=>{I.x=p.clientX,I.y=p.clientY,I.active=!0,I.moved=!0,M()},{passive:!0}),window.addEventListener("scroll",()=>{I.moved=!0,M()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{I.active=!1,I.moved=!0,M()});for(let p of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(p,M,{passive:!0,capture:!0});let L={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",p=>{!Ve.on||p.pointerId!==L.id||(L.x=p.clientX,L.y=p.clientY,L.over=p.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",p=>{!Ve.on||p.button!==0||In.has(p)||(L.x=p.clientX,L.y=p.clientY,L.over=p.target,L.id=p.pointerId)},{passive:!0,capture:!0});let D=p=>{if(p.pointerId===L.id){L.id=-1;for(let N of a)N.light.press=!1}};window.addEventListener("pointerup",D,{passive:!0,capture:!0}),window.addEventListener("pointercancel",D,{passive:!0,capture:!0});let K=p=>{if(p.key!==" "&&p.key!=="Enter")return;let N=p.type==="keydown";if(N&&(!Ve.on||p.repeat))return;let g=document.activeElement;for(let U of a){let $=U.canvas.parentElement,ee=N&&!!g&&!!$&&($.contains(g)||g.contains($));ee&&!U.light.key&&!U.light.press&&(U.light.x=U.light.y=0),U.light.key=ee}M()};window.addEventListener("keydown",K,!0),window.addEventListener("keyup",K,!0),window.addEventListener("focusout",()=>{for(let p of a)p.light.key=!1;M()},!0);function O(p,N,g,U){let $=p.light,ee=p.u.light;if(!Ve.on&&$.glow.x===0&&ee[3]===0)return{changed:!1,moving:!1};if(Ve.on&&p.lensHx>0&&L.id!==-1&&!$.press){let kt=p.canvas.getBoundingClientRect(),W=kt.left+p.lensX*N.unit,Vt=kt.top+p.lensY*N.unit,rt=p.canvas.parentElement;Math.abs(L.x-W)<=p.lensHx*N.unit&&Math.abs(L.y-Vt)<=p.lensHy*N.unit&&rt&&L.over instanceof Node&&rt.contains(L.over)&&!rt.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&($.press=!0,$.x=L.x-W,$.y=L.y-Vt)}let Z=$.press||$.key,oe=Ve.on&&Z?Ve.press:0,A=!1;U?($.glow.x=oe,$.glow.v=0):A=Ut($.glow,oe,Z?{omega:2*Math.PI/Math.max(Ve.rise,.01),zeta:Math.min(1,Math.max(.05,1-Ve.riseBounce))}:{omega:2*Math.PI/Math.max(Ve.fade,.01),zeta:1},g);let te=Math.min(1,Math.max(0,$.glow.x)),Ee=ks(p.canvas)==="dark"?Ve.strengthDark:Ve.strength,At=Math.min(Math.max(Ve.sizeMin,Ve.sizeMax),Math.max(Ve.sizeMin,Ve.size*2*Math.max(p.lensHx,p.lensHy)*N.unit)),Ie=te>0?[$.x/N.unit,$.y/N.unit,At/N.unit,te*Math.min(1,Math.max(0,Ee))]:[0,0,1,0],Xe=Ie[0]!==ee[0]||Ie[1]!==ee[1]||Ie[2]!==ee[2]||Ie[3]!==ee[3];if(Xe)for(let kt=0;kt<4;kt++)ee[kt]=Ie[kt];return{changed:Xe,moving:A}}function Q(p,N){let g=p.canvas.getBoundingClientRect(),U=I.x-(g.left+p.lensX*N.unit),$=I.y-(g.top+p.lensY*N.unit),Z=Math.hypot(U,$)>.5?Math.round(Math.atan2($,U)*(360/Math.PI)):p.aim,oe=N.cursorLight?I.mix:0,A=oe===p.u.lightMix&&(oe===0||Z===p.aim);return Z!==p.aim&&(p.aim=Z,p.u.lightDir[0]=Math.cos(Z*Math.PI/360),p.u.lightDir[1]=Math.sin(Z*Math.PI/360)),p.u.lightMix=oe,!A}function J(p){if(!w||!p.bgTex||!p.fgTex)return;(i<p.devW||o<p.devH)&&(i=t.width=Math.max(i,p.devW),o=t.height=Math.max(o,p.devH)),n.viewport(0,o-p.devH,p.devW,p.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,p.fgTex);let N=p.u;u.set(N.size,s.uSize),u[s.uUnit]=N.unit,u[s.uDevicePx]=N.devicePx,u[s.uBlurShift]=N.blurShift,u.set(N.center,s.uCenter),u.set(N.half,s.uHalf),u[s.uRadius]=N.radius,u[s.uBevel]=N.bevel,u[s.uRefract]=N.refract,u[s.uMag]=N.mag,u[s.uDisp]=N.disp,u[s.uBlurC]=N.blurC,u[s.uBlurE]=N.blurE,u[s.uFrost]=N.frost,u[s.uRim]=N.rim,u[s.uCaustic]=N.caustic,u[s.uInner]=N.inner,u[s.uTopRefl]=N.topRefl,u[s.uShOp]=N.shOp,u[s.uShSoft]=N.shSoft,u[s.uShOff]=N.shOff,u.set(N.stretch,s.uStretch),u.set(N.shift,s.uShift),u.set(N.frostCenter,s.uFrostCenter),u.set(N.frostEdge,s.uFrostEdge),u.set(N.surface,s.uSurface),u[s.uLensOn]=N.lensOn,u.set(N.lightDir,s.uLightDir),u[s.uLightMix]=N.lightMix,u.set(N.light,s.uLight),u[s.uFgHide]=N.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,u),n.drawArrays(n.TRIANGLES,0,6),p.ctx.clearRect(0,0,p.devW,p.devH),p.ctx.drawImage(t,0,0,p.devW,p.devH,0,0,p.devW,p.devH)}function ie(p,N){let g=performance.now(),U=p.spec();H(p,U);let $=ks(p.canvas),ee=xs[$],Z=p.bgCanvas.getContext("2d"),oe=p.fgCanvas.getContext("2d");for(let Ee of[Z,oe])Ee.setTransform(1,0,0,1,0,0),Ee.clearRect(0,0,p.devW,p.devH),Ee.setTransform(p.dpr,0,0,p.dpr,0,0);let A=U.draw(Z,oe,ee,$);w&&(p.bgTex=h(p.bgTex,0,p.bgCanvas,!0),p.fgTex=h(p.fgTex,1,p.fgCanvas,!1));let te=p.u;te.size[0]=p.devW,te.size[1]=p.devH,te.unit=U.unit*p.dpr,te.devicePx=1/(U.unit*p.dpr),te.blurShift=Math.log2(Math.max(U.unit*p.dpr/Qi,.001)),te.center[0]=A.x,te.center[1]=A.y,te.half[0]=Math.max(A.hx,.5),te.half[1]=Math.max(A.hy,.5),te.radius=Math.max(0,Math.min(A.radius,Math.min(A.hx,A.hy)-.5)),te.bevel=Math.max(A.bevel,1),te.refract=A.refract,te.mag=A.mag,te.disp=A.disp,te.blurC=A.blurCenter,te.blurE=A.blurEdge,te.frost=A.frost,te.rim=A.rim,te.caustic=A.caustic,te.inner=A.inner,te.topRefl=A.topRefl,te.shOp=A.shadowOpacity,te.shSoft=A.shadowSoftness,te.shOff=A.shadowOffset,te.stretch[0]=A.stretchX,te.stretch[1]=A.stretchY,te.shift[0]=A.shiftX,te.shift[1]=0,Ya(te.frostCenter,A.frostCenter??ee.frostCenter),Ya(te.frostEdge,A.frostEdge??ee.frostEdge),(N||!p.surface)&&(p.surface=getComputedStyle(p.canvas).getPropertyValue("--glass-surface").trim()||ee.surface),Ya(te.surface,p.surface.startsWith("#")?p.surface:ee.surface),te.lensOn=A.visible===!1?0:1,te.fgHide=U.fgUnderLens??0,p.lensX=A.x,p.lensY=A.y,p.lensHx=A.visible===!1?0:A.hx*A.stretchX,p.lensHy=A.visible===!1?0:A.hy*A.stretchY,Q(p,U),J(p),p.renders++,p.renderMs+=performance.now()-g}let ue=0;function X(p){y=0;let N=ue?Math.min((p-ue)/1e3,1/30):1/60;ue=p;let g=I.active?1:0,U=I.mix;I.mix=b.matches?g:I.mix+(g-I.mix)*Math.min(1,N*6),Math.abs(I.mix-g)<.002&&(I.mix=g);let $=I.moved||I.mix!==U;I.moved=!1;let ee=I.mix!==g;for(let Z of a){let oe=Z.spec(),A=oe.step?.(N,b.matches)??!1;if(A&&(ee=!0),!Z.visible)continue;let te=O(Z,oe,N,b.matches);if(te.moving&&(ee=!0),A||Z.dirty||oe.alwaysRender){let Ee=Z.dirty;Z.dirty=!1,ie(Z,Ee),oe.alwaysRender&&(ee=!0)}else if($&&Z.devW>0){let Ee=Z.spec();(Ee.cursorLight&&Q(Z,Ee)||te.changed)&&J(Z)}else te.changed&&Z.devW>0&&J(Z)}ee?y=requestAnimationFrame(X):ue=0}return M(),{async createView(p,N){let g={canvas:p,ctx:p.getContext("2d",{willReadFrequently:!1}),spec:N,bgCanvas:ys(),fgCanvas:ys(),bgTex:null,fgTex:null,u:el(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return a.add(g),S.observe(p),H(g,N()),M(),{invalidate:()=>{g.dirty=!0,M()},stats:()=>({renders:g.renders,ms:g.renderMs}),dispose:()=>{a.delete(g),S.unobserve(p),n.deleteTexture(g.bgTex),n.deleteTexture(g.fgTex)}}}}}var Ms=null;function Ss(){return Ms??=al(),Ms}function Cs(t){let e=(0,Gr.useRef)(null),n=(0,Gr.useRef)(t);n.current=t;let i=(0,Gr.useRef)(null);(0,Gr.useEffect)(()=>{let z=e.current;if(!z)return;let h=!1;return Promise.resolve(Ss()).then(a=>a.createView(z,()=>n.current)).then(a=>{h?a.dispose():i.current=a}).catch(a=>console.warn("Liquid glass renderer unavailable",a)),()=>{h=!0,i.current?.dispose(),i.current=null}},[]);let o=(0,Gr.useRef)(null),s="";try{s=JSON.stringify(t,(z,h)=>typeof h=="function"?void 0:h)}catch{s=""}(0,Gr.useEffect)(()=>{(o.current===null||o.current!==s)&&(o.current=s,i.current?.invalidate())},[s]);let u=(0,Gr.useCallback)(()=>i.current?.invalidate(),[]),w=(0,Gr.useCallback)(()=>i.current?.stats()??{renders:0,ms:0},[]);return{canvasRef:e,invalidate:u,stats:w}}function ol(t,e){if(!t&&!e)return;let n=t==="dark"?{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24,dark:{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24}}:t==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}}:{};return{...n,...e,...n.dark||e?.dark?{dark:{...n.dark,...e?.dark}}:{}}}var gt=(0,Mr.forwardRef)(function({children:e,variant:n="clear",size:i="sm",icon:o,iconPosition:s="start",material:u,tint:w,blur:z,pull:h=!0,swell:a=!0,swap:b=!0,glassDisabled:y=!1,theme:M,optics:S,className:k="",type:H="button",...I},L){let D=u??(n==="tinted"||n==="danger"?"tinted":"clear"),K=w??(D==="clear"?n==="pill"?.72:.62:void 0),O=z??(D==="clear"?2.5:0),Q=(0,Mr.useMemo)(()=>ol(M,S),[M,S]),J=o?b?Oe(la,{children:o}):o:null,ie=e!=null&&e!==!1?b?Oe(la,{children:e}):e:null;return Er("button",{ref:L,type:H,"data-glass-host":"","data-glass-variant":n,className:`rd-gbtn rd-gbtn-${n} rd-gbtn-${i} ${k}`.trim(),...I,children:[Oe(zn,{material:D,tint:K,blur:O,pull:h,swell:a,disabled:y,optics:Q},M||"auto"),s==="start"&&J,ie,s==="end"&&J]})});function hn({options:t,value:e,onValueChange:n,role:i="radiogroup",size:o="sm",glassDisabled:s=!1,className:u="",fullWidth:w=!1,...z}){let h=(0,Mr.useRef)(null),a=y=>{let M=t.filter(D=>!D.disabled);if(M.length===0)return;let S=Math.max(0,M.findIndex(D=>D.value===e)),k=-1;if(y.key==="ArrowRight"||y.key==="ArrowDown"?k=(S+1)%M.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?k=(S-1+M.length)%M.length:y.key==="Home"?k=0:y.key==="End"&&(k=M.length-1),k<0)return;y.preventDefault();let H=M[k];n(H.value);let I=h.current?.querySelectorAll('[data-seg-option="true"]');(I?Array.from(I).find(D=>D.dataset.segValue===H.value):null)?.focus()},b=i==="tablist"?"tab":"radio";return Er("div",{ref:h,role:i,"aria-label":z["aria-label"],"data-glass-host":"",onKeyDown:a,className:`rd-gseg rd-gseg-${o} ${w?"rd-gseg-full":""} ${u}`.trim(),children:[Oe(hs,{value:e,disabled:s}),t.map(y=>{let M=y.value===e;return Er("button",{type:"button",role:b,"data-seg-option":"true","data-seg-value":y.value,"aria-selected":b==="tab"?M:void 0,"aria-checked":b==="radio"?M:void 0,tabIndex:M?0:-1,disabled:y.disabled,title:y.title,"aria-label":y["aria-label"],onClick:()=>{y.disabled||n(y.value)},className:`rd-gseg-item ${M?"is-selected":""}`,children:[M&&Oe("span",{"aria-hidden":"true","data-glass-highlight":"",className:"rd-gseg-hl"}),Er("span",{className:"rd-gseg-label",children:[y.icon&&Oe("span",{className:"rd-gseg-icon",children:y.icon}),Oe("span",{children:y.label}),y.count!==void 0&&Oe("span",{className:"rd-gseg-count",children:y.count})]})]},y.value)})]})}var Ka={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0};function zs({value:t,onValueChange:e,placeholder:n,clearLabel:i="Clear",start:o,glassDisabled:s=!1,theme:u,className:w="","aria-label":z,onKeyDown:h}){let a=(0,Mr.useRef)(null),b=t.length>0,y=(0,Mr.useMemo)(()=>u==="dark"?{...Ka,tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.22,outlineColor:"#000000",outlineAlpha:.28,dark:{tintColor:"#252834",tint:.7,borderColor:"#ffffff",borderAlpha:.22}}:u==="light"?{...Ka,tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",tint:.74,borderColor:"#000000",borderAlpha:.08}}:Ka,[u]);return Er("div",{"data-glass-host":"",className:`rd-gsearch ${b?"has-value":""} ${w}`.trim(),onClick:M=>{M.target!==a.current&&!M.target?.closest?.("[data-glass-drop]")&&a.current?.focus()},children:[Oe(zn,{material:"clear",tint:u==="dark"?.7:.74,blur:3.5,swell:!1,pull:!1,droplet:b?"apart":"merged",disabled:s,optics:y},u||"auto"),o&&Oe("span",{className:"rd-gsearch-start","aria-hidden":"true",children:o}),Oe("input",{ref:a,type:"text",name:"rd-search",role:"searchbox",className:"rd-gsearch-input",value:t,placeholder:n,"aria-label":z||n,onChange:M=>e(M.target.value),onKeyDown:M=>{if(M.key==="Escape"&&b){M.preventDefault(),M.stopPropagation(),e("");return}h?.(M)}}),Oe("span",{"aria-hidden":"true",className:"rd-gsearch-spacer",style:{width:b?36:0}}),Oe("button",{type:"button","data-glass-drop":"","aria-label":i,"aria-hidden":!b||void 0,tabIndex:b?0:-1,className:`rd-gsearch-drop ${b?"is-out":""}`,onClick:M=>{M.stopPropagation(),e(""),a.current?.focus()},children:Oe("span",{"aria-hidden":"true",className:"rd-gsearch-cross",children:Oe("svg",{viewBox:"0 0 24 24",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",children:Oe("path",{d:"M7 7l10 10M17 7 7 17"})})})})]})}var Nr={w:137,h:60},fn={w:81,h:51},Es=(Nr.h-fn.h)/2,kr={x:42,top:34,bottom:84},sl={sm:20,md:24},Ja={speed:.11,window:80};function il({checked:t,sim:e,unit:n,w:i,h:o,travel:s,color:u}){let{canvasRef:w}=Cs({width:(Nr.w+kr.x*2)*n,height:(Nr.h+kr.top+kr.bottom)*n,unit:n,cursorLight:!0,step(z,h){let a=e.current,b=a.dragPos??(t?1:0);if(h)return a.pos={x:b,v:0},a.press={x:a.pressed?1:0,v:0},!1;let y=a.dragPos===null&&Math.abs(a.pos.x-b)>.08,M=a.dragPos!==null?ca(a.pos,b,40,1,z):ca(a.pos,b,15,.7,z),S=ca(a.press,a.pressed||y?1:0,ja.omega,ja.zeta,z);return M||S},draw(z,h,a){let b=e.current;gs(z,{x:kr.x*n,y:(kr.top+Nr.h/2)*n,length:i,height:o,fillEnd:(kr.x+Nr.w)*n,track:a.track,accent:u??a.accent,fillOpacity:ua(b.pos.x)});let y=1.55,M=fn.h*y/120,S={...ms(qa,M),refraction:26,cornerRadius:999};return{...bs(b.press.x,fn,{w:fn.w*y,h:fn.h*y},1,S),x:kr.x+Es+fn.w/2+b.pos.x*s,y:kr.top+Nr.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}});return Oe("canvas",{ref:w,"aria-hidden":"true",className:"rd-gswitch-canvas",style:{left:-kr.x*n,top:-kr.top*n,width:(Nr.w+kr.x*2)*n,height:(Nr.h+kr.top+kr.bottom)*n}})}function Tn({checked:t,onChange:e,disabled:n=!1,size:i="sm",color:o,glassDisabled:s=!1,"aria-label":u,className:w=""}){let z=sl[i]/Nr.h,h=Nr.w*z,a=Nr.h*z,b=Nr.w-fn.w-Es*2,y=(0,Mr.useRef)({pos:{x:t?1:0,v:0},press:{x:0,v:0},pressed:!1,dragPos:null}),M=(0,Mr.useRef)(null),S=(0,Mr.useRef)(!1),k=D=>D.clientX-D.currentTarget.getBoundingClientRect().left,H=D=>{if(!(n||D.button!==0||M.current)){try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}y.current.pressed=!0,M.current={id:D.pointerId,startX:k(D),startPos:t?1:0,moved:!1,trail:[{x:k(D),t:D.timeStamp}]}}},I=D=>{let K=M.current;if(!K||D.pointerId!==K.id)return;for(K.trail.push({x:k(D),t:D.timeStamp});K.trail.length>2&&D.timeStamp-K.trail[0].t>Ja.window;)K.trail.shift();let O=k(D)-K.startX;!K.moved&&Math.abs(O)<3||(K.moved=!0,y.current.dragPos=ua(K.startPos+O/(b*z)))},L=D=>{let K=M.current;if(K&&D.pointerId!==K.id)return;M.current=null;let O=y.current;if(O.pressed=!1,!K)return;if(D.type==="pointercancel"){O.dragPos=null;return}let Q=K.trail[0],J=D.timeStamp-Q.t,ie=J>0&&J<=Ja.window*2?(k(D)-Q.x)/J:0,ue=K.moved?Math.abs(ie)>=Ja.speed?ie>0:(O.dragPos??0)>.5:!t;O.dragPos=null,S.current=!0,e(ue)};return Oe("button",{type:"button",role:"switch","aria-checked":t,"aria-label":u,disabled:n,onPointerDown:H,onPointerMove:I,onPointerUp:L,onPointerCancel:L,onClick:()=>{if(S.current){S.current=!1;return}n||e(!t)},className:`rd-gswitch ${t?"is-on":""} ${s?"is-frosted":""} ${w}`.trim(),style:{width:h,height:a},children:s?Oe("span",{"aria-hidden":"true",className:"rd-gswitch-fallback"}):Oe(il,{checked:t,sim:y,unit:z,w:h,h:a,travel:b,color:o})})}var ll={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17}},Za={bendMode:"radial",borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#1a1c22",tint:.64,borderColor:"#ffffff",borderAlpha:.55}},on=(0,Mr.forwardRef)(function({children:e,variant:n="pane",theme:i,tint:o,blur:s,live:u=!1,glassDisabled:w=!1,optics:z,className:h="",innerClassName:a="",style:b,...y},M){let S=n==="card"?i==="dark"?.64:.82:n==="toast"?i==="dark"?.66:.78:i==="dark"?.68:.84,k=n==="card"?3:10.25,H=o??S,I=s??k,L=(0,Mr.useMemo)(()=>{let D=n==="card"?ll:Za,K=i==="dark"?{tintColor:D.dark?.tintColor??"#1e212a",borderColor:D.dark?.borderColor??"#ffffff",borderAlpha:D.dark?.borderAlpha??.45}:i==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}:{},O=i==="light"?{tintColor:"#ffffff",tint:H,borderColor:"#000000",borderAlpha:.08}:{...D.dark,tint:o??D.dark?.tint,...z?.dark};return{...D,...K,...z,dark:O}},[n,i,z,o,H]);return Er("div",{ref:M,"data-glass-host":"","data-glass-surface":n,className:`rd-gsurface rd-gsurface-${n} ${h}`.trim(),style:b,...y,children:[Oe(zn,{material:"clear",tint:H,blur:I,live:u,swell:!1,pull:!1,disabled:w,optics:L},i||"auto"),Oe("span",{"aria-hidden":"true",className:"rd-gsurface-shadow"}),Oe("div",{className:`rd-gsurface-inner ${a}`.trim(),children:e})]})});function Ts(t){return t==="dark"?{...Za,saturation:1.45,tintColor:"#171a22",borderColor:"#ffffff",borderAlpha:.36,borderWidth:.6,frostMix:.86,frostEdge:1.15,dark:{tintColor:"#171a22",tint:.56,borderColor:"#ffffff",borderAlpha:.36}}:{...Za,saturation:1.45,tintColor:"#f7f9ff",borderColor:"#000000",borderAlpha:.08,borderWidth:.4,frostMix:.88,frostEdge:1.15,dark:{tintColor:"#f7f9ff",tint:.66,borderColor:"#000000",borderAlpha:.08}}}var cl=2e4,ul=6e4,Ns=1200*1e3,pa=100,pl=3200,fl=600*1e3,hl={weixin:"#07c160",wecom:"#2f7bd8",qq:"#12b7f5",feishu:"#3370ff",lark:"#00b6ad",dingtalk:"#1677ff",telegram:"#229ed9",discord:"#5865f2",slack:"#4a154b"},gl={star:"M12 2.5 14.96 8.56 21.65 9.51 16.8 14.22 17.97 20.9 12 17.74 6.03 20.9 7.2 14.22 2.35 9.51 9.04 8.56Z",spark:"M12 3.4l1.9 4.7 4.7 1.9-4.7 1.9L12 16.6l-1.9-4.7L5.4 10l4.7-1.9L12 3.4z",refresh:"M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 4.5V11h-6.5",up:"M6 14.5l6-6 6 6",edit:"m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z",check:"m5 12 4 4L19 6",chevronDown:"M6 9.5l6 6 6-6",send:"M21.5 3.2L3.2 10.4l6.6 2.5 2.5 6.6L21.5 3.2zM9.8 12.9L20.4 3.3",close:"M6.5 6.5l11 11M17.5 6.5l-11 11",search:"M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zM20 20l-4.2-4.2",external:"M14 4h6v6M20 4l-9.2 9.2M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5",app:"M12 3.5v10.5M8.2 7.3L12 3.5l3.8 3.8M5.5 13.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5.5",folder:"M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 1.9h7.1a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7z",copy:"M9 9.5h9.5V19H9zM15 6.5H5.5V16",trashCute:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v6M14 10v6M10 17q2 2 4 0",heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",stack:"M4.5 8.5L12 4.6l7.5 3.9L12 12.4zM4.5 12.6L12 16.5l7.5-3.9M4.5 16.4L12 20.3l7.5-3.9",attach:"M21.4 11.1l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5",pane:"M3.5 5.5h17v13h-17zM14.5 5.5v13",float:"M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",doc:"M7 3.8h7.2L18.5 8v12.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1zM14 3.8V8.5h4.5M9.2 12.5h5.6M9.2 16h4",eye:"M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",newChat:"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 20v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM12 8.8v4.8M9.6 11.2h4.8",pin:"M12 17v5M9 4h6l-1 6 3 3H7l3-3z",bookmark:"M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z",plus:"M5 12h14M12 5v14",more:"M5 12h.01M12 12h.01M19 12h.01",command:"M9 9V6a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2v-3",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3a2 2 0 0 0 2.8 2.8l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-2.8z",list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",compact:"M4 7h16M4 11h16M4 15h16M4 19h16",grid:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",chevronLeft:"M14.5 6l-6 6 6 6",chevronRight:"M9.5 6l6 6-6 6",forwardChat:"M4 12h12m-4-4 4 4-4 4M18 5v14"};function eo(t){let e=JSON.parse(JSON.stringify(t));if(Array.isArray(e?.categories?.custom))for(let n of e.categories.custom)delete n.extensionsText;return e}function ml(t){return["mp3","wav","m4a","aac","ogg","flac"].includes(String(t||"").toLowerCase())}function Ls(t){return t.kind==="text"||t.kind==="web"||["md","markdown","csv","tsv","json"].includes(String(t.ext||"").toLowerCase())}function to(t){let e=String(t?.ext||"").toLowerCase();return e==="csv"?"CSV":e==="tsv"?"TSV":e==="json"?"JSON":e==="md"||e==="markdown"?"MD":An[t?.kind]||"FILE"}function ro(t){let e=String(t||"").replace(/\\/g,"/"),n=e.split("/").map((i,o)=>o===0&&/^[A-Za-z]:$/.test(i)?i:encodeURIComponent(i)).join("/");return/^[A-Za-z]:\//.test(e)?`file:///${n}`:e.startsWith("/")?`file://${n}`:`file:///${n}`}function bl(t,e){let n=atob(t),i=new Uint8Array(n.length);for(let o=0;o<n.length;o+=1)i[o]=n.charCodeAt(o);return URL.createObjectURL(new Blob([i],{type:e}))}function xl(t){let e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.opacity="0",document.body.appendChild(e),e.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}finally{e.remove()}return n}function no(t){let e=t.createElement;function n({name:h,size:a=16,className:b}){let y=gl[h];return y===void 0?null:e("svg",{className:b,width:a,height:a,viewBox:"0 0 24 24",fill:h==="spark"?"currentColor":"none",stroke:h==="spark"?"none":"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},e("path",{d:y}))}function i({query:h,setQuery:a,saved:b,prefsStatus:y,onSave:M,t:S,resolvedTheme:k,glassDisabled:H}){let[I,L]=t.useState(!1),D=t.useRef(null),K=t.useRef(null),O=h.trim(),Q=b.includes(O);t.useEffect(()=>{if(!I)return;let X=D.current,p=X.closest(".rd-workbench-left, .rd-panel-body"),N=()=>{let $=Math.min(window.innerHeight,p?.getBoundingClientRect().bottom??window.innerHeight),ee=Math.max(0,$-X.getBoundingClientRect().bottom-12);X.style.setProperty("--rd-search-room",ee+"px")};N();let g=typeof ResizeObserver<"u"?new ResizeObserver(N):null;p&&g?.observe(p),window.addEventListener("resize",N);let U=$=>{Ta($,D.current)&&L(!1)};return document.addEventListener("pointerdown",U,!0),document.addEventListener("focusin",U,!0),()=>{g?.disconnect(),window.removeEventListener("resize",N),document.removeEventListener("pointerdown",U,!0),document.removeEventListener("focusin",U,!0)}},[I]);let J=X=>{a(X),L(!1),D.current?.querySelector("input")?.focus()},ie=X=>{M(X),K.current?.focus()},ue=b.length>=12?S("search.full",{n:12}):qn([O]).length?"":S("search.invalid",{n:256});return e("div",{className:"rd-search-bar",ref:D,onKeyDownCapture:X=>{I&&X.key==="Escape"&&!X.isComposing&&(X.preventDefault(),X.stopPropagation(),L(!1),K.current?.focus())}},e(zs,{value:h,onValueChange:a,placeholder:S("search.placeholder"),clearLabel:S("search.clear"),"aria-label":S("search"),theme:k,glassDisabled:H,start:e(n,{name:"search",size:13})}),e("button",{type:"button",className:"rd-icon rd-bookmark",ref:K,title:S("search.saved"),"aria-label":S("search.saved"),"aria-expanded":I,"data-saved":Q,onClick:()=>L(!I)},e(n,{name:"bookmark",size:17})),I&&e("div",{className:"rd-saved",role:"group","aria-label":S("search.saved")},e("div",{className:"rd-saved-heading"},S("search.saved"),e("span",null,b.length+" / "+12)),y!=="ready"&&e("div",{className:"rd-search-hint",role:"status"},S(y==="loading"?"search.loading":"search.unavailable")),y==="ready"&&O&&!Q&&(ue?e("div",{className:"rd-search-hint",role:"status"},ue):e("button",{type:"button",className:"rd-query-action rd-save-current",onClick:()=>ie([O,...b])},e(n,{name:"plus",size:14}),S("search.save"))),...(y==="ready"?b:[]).map(X=>e("div",{className:"rd-query-row",key:X},e("button",{type:"button",className:"rd-query-action",title:X,"aria-current":O===X,onClick:()=>J(X)},e(n,{name:O===X?"check":"search",size:13}),e("span",null,X)),e("button",{type:"button",className:"rd-icon",title:S("search.remove",{value:X}),"aria-label":S("search.remove",{value:X}),onClick:()=>ie(b.filter(p=>p!==X))},e(n,{name:"close",size:13})))),y==="ready"&&!b.length&&e("div",{className:"rd-search-hint"},S("search.hint")),e("div",{className:"rd-search-examples"},...["ext:pdf -draft","is:pinned","is:present"].map(X=>e("button",{key:X,type:"button",className:"rd-chip",onClick:()=>J(X)},X)))))}function o({avatar:h,size:a=20}){return h?.kind==="image"?e("img",{src:h.value,alt:"",className:"rd-avatar-image"}):h?.kind==="emoji"?e("span",{className:"rd-avatar-emoji","aria-hidden":"true"},h.value):e(n,{name:"stack",size:a})}function s(h,a){t.useEffect(()=>{if(!a)return;let b=y=>{if(y.key!=="Tab")return;let M=h.current;if(!M)return;let S=[...M.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter(I=>I.offsetParent!==null);if(S.length===0)return;let k=S[0],H=S[S.length-1];y.shiftKey&&(document.activeElement===k||!M.contains(document.activeElement))?(y.preventDefault(),H.focus()):!y.shiftKey&&document.activeElement===H&&(y.preventDefault(),k.focus())};return window.addEventListener("keydown",b,!0),()=>window.removeEventListener("keydown",b,!0)},[h,a])}function u({commands:h,items:a,resolvedTheme:b,glassDisabled:y,t:M,onClose:S,onSelectFile:k}){let[H,I]=t.useState(""),[L,D]=t.useState(0),K=t.useRef(null),O=t.useRef(null);s(O,!0),t.useEffect(()=>{let p=document.activeElement;return K.current?.focus(),()=>{p?.isConnected&&p.focus?.()}},[]);let Q=H.trim().toLowerCase(),J=h.filter(p=>!Q||`${p.label} ${p.keywords||""}`.toLowerCase().includes(Q)),ie=Q?a.filter(p=>`${p.name} ${p.rootLabel||""} ${p.description||""}`.toLowerCase().includes(Q)).slice(0,12):a.slice(0,6),ue=[...J.map(p=>({kind:"cmd",key:`c-${p.id}`,...p})),...ie.map(p=>({kind:"file",key:`f-${p.path}`,item:p}))];t.useEffect(()=>D(0),[H]),t.useEffect(()=>{O.current?.querySelector('.rd-palette-item[data-active="true"]')?.scrollIntoView?.({block:"nearest"})},[L,H]);let X=p=>{p&&(S(),p.kind==="cmd"?p.run():k(p.item))};return e("div",{className:"rd-editor-backdrop",onPointerDown:p=>{p.target===p.currentTarget&&S()}},e(on,{variant:"pane",theme:b,glassDisabled:y,className:"rd-palette",role:"dialog","aria-modal":"true","aria-label":M("palette.title"),ref:O},e("div",{className:"rd-palette-input-wrap"},e(n,{name:"search",size:15}),e("input",{ref:K,type:"text",className:"rd-palette-input",value:H,placeholder:M("palette.placeholder"),onChange:p=>I(p.target.value),onKeyDown:p=>{p.key==="Escape"?(p.preventDefault(),p.stopPropagation(),S()):p.key==="ArrowDown"?(p.preventDefault(),D(N=>Math.min(Math.max(0,ue.length-1),N+1))):p.key==="ArrowUp"?(p.preventDefault(),D(N=>Math.max(0,N-1))):p.key==="Enter"&&(p.preventDefault(),X(ue[L]))}}),e("button",{type:"button",className:"rd-icon","aria-label":M("close"),onClick:S},e(n,{name:"close",size:14}))),e("div",{className:"rd-palette-list",role:"listbox"},ue.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-hint"},M("palette.empty"))):[J.length>0?e("div",{key:"sec-c",className:"rd-palette-sec"},M("palette.sectionActions")):null,...J.map((p,N)=>e("button",{key:`c-${p.id}`,type:"button",className:"rd-palette-item","data-active":L===N,onMouseEnter:()=>D(N),onClick:()=>X(ue[N])},e("span",null,p.label),p.shortcut?e("span",{className:"rd-palette-sub"},p.shortcut):null)),ie.length>0?e("div",{key:"sec-f",className:"rd-palette-sec"},M("palette.sectionFiles")):null,...ie.map((p,N)=>{let g=J.length+N;return e("button",{key:`f-${p.path}`,type:"button",className:"rd-palette-item","data-active":L===g,onMouseEnter:()=>D(g),onClick:()=>X(ue[g])},e("span",null,p.name),e("span",{className:"rd-palette-sub"},p.rootLabel||An[p.kind]||""))})]),e("div",{className:"rd-palette-foot"},e("span",null,M("palette.hint")))))}function w({initialTab:h="duplicates",transport:a,resolvedTheme:b,glassDisabled:y,activeLang:M,nowTick:S,t:k,onClose:H,onPreviewFile:I,onTrashCopy:L,onUndoDone:D,onCopy:K}){let[O,Q]=t.useState(h),[J,ie]=t.useState({status:"idle",data:null,error:null}),[ue,X]=t.useState({status:"idle",entries:[],error:null,busyId:null}),[p,N]=t.useState({status:"idle",data:null,error:null}),g=t.useRef(null);s(g,!0),t.useEffect(()=>{let A=document.activeElement,te=Ee=>{Ee.key==="Escape"&&(Ee.preventDefault(),Ee.stopPropagation(),H())};return window.addEventListener("keydown",te,!0),g.current?.querySelector("button")?.focus(),()=>{window.removeEventListener("keydown",te,!0),A?.isConnected&&A.focus?.()}},[H]);let U=t.useCallback(async()=>{if(typeof a.findDuplicates=="function"){ie({status:"loading",data:null,error:null});try{ie({status:"ready",data:await a.findDuplicates(),error:null})}catch(A){ie({status:"error",data:null,error:A instanceof Error?A.message:String(A)})}}},[a]),$=t.useCallback(async()=>{if(typeof a.getHistory=="function"){X(A=>({...A,status:"loading",error:null}));try{let A=await a.getHistory();X({status:"ready",entries:A?.entries||[],error:null,busyId:null})}catch(A){X({status:"error",entries:[],error:A instanceof Error?A.message:String(A),busyId:null})}}},[a]),ee=t.useCallback(async()=>{if(typeof a.getDiagnostics=="function"){N({status:"loading",data:null,error:null});try{N({status:"ready",data:await a.getDiagnostics(),error:null})}catch(A){N({status:"error",data:null,error:A instanceof Error?A.message:String(A)})}}},[a]);t.useEffect(()=>{O==="duplicates"&&J.status==="idle"&&U(),O==="history"&&ue.status==="idle"&&$(),O==="diagnostics"&&p.status==="idle"&&ee()},[O,J.status,ue.status,p.status,U,$,ee]);let Z=async A=>{if(typeof a.undoRename=="function"){X(te=>({...te,busyId:A.id}));try{await a.undoRename(A.id),D?.(),await $()}catch(te){X(Ee=>({...Ee,busyId:null,error:te instanceof Error?te.message:String(te)}))}}},oe=[...typeof a.findDuplicates=="function"?[{value:"duplicates",label:k("tools.duplicates")}]:[],...typeof a.getHistory=="function"?[{value:"history",label:k("tools.history")}]:[],...typeof a.getDiagnostics=="function"?[{value:"diagnostics",label:k("tools.diagnostics")}]:[]];return e("div",{className:"rd-editor-backdrop",onPointerDown:A=>{A.target===A.currentTarget&&H()}},e(on,{variant:"pane",theme:b,glassDisabled:y,className:"rd-editor",role:"dialog","aria-modal":"true","aria-label":k("tools.title"),ref:g},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(n,{name:"wrench",size:19})),e("div",{className:"rd-editor-heading"},e("h2",null,k("tools.title")),e("p",null,k("tools.subtitle"))),e("button",{type:"button",className:"rd-editor-icon","aria-label":k("close"),onClick:H},e(n,{name:"close",size:14}))),oe.length>0?e("div",{className:"rd-editor-navigation"},e(hn,{role:"tablist","aria-label":k("tools.title"),size:"sm",glassDisabled:y,value:O,onValueChange:Q,options:oe})):null,e("div",{className:"rd-editor-body"},O==="duplicates"?J.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"}),k("loading")):J.status==="error"?e("div",{className:"rd-editor-loading"},J.error):!J.data||J.data.groups.length===0?e("div",{className:"rd-editor-loading"},k("tools.dupEmpty")):e("div",{className:"rd-editor-cards"},e("p",{className:"rd-editor-note"},k(J.data.groups.length===1?"tools.dupSummaryOne":"tools.dupSummary",{groups:J.data.groups.length,waste:nn(J.data.wastedBytes)||"0 B"})," \xB7 ",k("tools.keepHint")),...J.data.groups.map(A=>e("div",{key:A.id,className:"rd-editor-card"},e("div",{className:"rd-editor-intro"},e("h3",null,`${A.files.length}\xD7 \xB7 ${nn(A.bytes)}`)),e("div",{className:"rd-editor-cards"},...A.files.map((te,Ee)=>e("div",{key:te.path,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},te.name,Ee===0?e("span",{className:"rd-keep-badge"},k("tools.keep")):null),e("span",{className:"rd-tool-sub"},ea(te.path,56))),e("button",{type:"button",className:"rd-link",onClick:()=>{H(),I(te)}},k("preview")),Ee>0&&te.deleteToken?e("button",{type:"button",className:"rd-link rd-danger-link",onClick:async()=>{await L(te),U()}},k("tools.trashDup")):null)))))):O==="history"?ue.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"})):ue.entries.length===0?e("div",{className:"rd-editor-loading"},k("tools.historyEmpty")):e("div",{className:"rd-editor-cards"},...ue.entries.map(A=>e("div",{key:A.id,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},A.action==="rename"?`${k("tools.renamed")}: ${A.oldName||"?"} \u2192 ${A.name}`:`${k("tools.trashed")}: ${A.name}`),e("span",{className:"rd-tool-sub"},yn(A.at,S,M)," \xB7 ",ea(A.path,52))),A.action==="rename"?A.undone?e("span",{className:"rd-tool-sub"},k("tools.undone")):e("button",{type:"button",className:"rd-link",disabled:ue.busyId===A.id,onClick:()=>{Z(A)}},k("tools.undo")):null))):p.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"})):p.data?e(t.Fragment,null,e("div",{className:"rd-diag-grid"},e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},"Node"),e("span",{className:"rd-diag-v"},`${p.data.nodeVersion} (${p.data.platform}/${p.data.arch})`)),e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},k("tools.trashBackend")),e("span",{className:"rd-diag-v"},p.data.trashBackend)),e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},k("tools.rootsOk")),e("span",{className:"rd-diag-v"},`${p.data.roots.filter(A=>A.available).length} / ${p.data.roots.length}`)),e("div",{className:"rd-diag-kv is-wide"},e("span",{className:"rd-diag-k"},k("tools.stores")),e("div",{className:"rd-store-pills"},...Object.entries(p.data.stores||{}).map(([A,te])=>e("span",{key:A,className:"rd-store-pill"},`${A}: `,e("span",{className:te?.ok?"rd-ok-pill":"rd-err-pill"},te?.ok?"OK":"ERR")))))),e("div",{className:"rd-editor-cards"},...p.data.roots.map(A=>e("div",{key:A.path,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},A.label),e("span",{className:"rd-tool-sub"},A.path)),e("span",{className:A.available?"rd-ok-pill":"rd-err-pill"},A.available?"OK":"MISSING"))))):e("div",{className:"rd-editor-loading"},p.error||"\u2014")),e("footer",{className:"rd-editor-footer"},O==="duplicates"?e(gt,{variant:"clear",size:"sm",theme:b,glassDisabled:y,onClick:()=>{U()}},k("tools.scanDup")):null,O==="diagnostics"&&p.data?e(gt,{variant:"clear",size:"sm",theme:b,glassDisabled:y,onClick:()=>{K(JSON.stringify(p.data,null,2),"tools.diagCopied")}},k("tools.copyDiag")):null,e(gt,{variant:"tinted",size:"sm",theme:b,glassDisabled:y,onClick:H},k("close")))))}function z({initialTab:h,items:a,transport:b,activeLang:y,resolvedTheme:M,glassDisabled:S,t:k,onClose:H,onSaved:I}){let[L,D]=t.useState(h),[K,O]=t.useState(null),[Q,J]=t.useState(Zn),[ie,ue]=t.useState("loading"),[X,p]=t.useState(null),[N,g]=t.useState(""),U=t.useRef(null),$=t.useRef(!0),ee=ie==="saving",Z=T=>JSON.parse(JSON.stringify(T));s(U,!0);let oe=async()=>{ue("loading"),p(null);try{let T=await b.getOrganizer();if(!T?.preferences)throw new Error("organizer.loadError");if(!$.current)return;O(T),J(Z(T.preferences)),g(""),ue("ready")}catch{$.current&&(p(k("organizer.loadError")),ue("error"))}};t.useEffect(()=>($.current=!0,oe(),()=>{$.current=!1}),[]),t.useEffect(()=>{let T=document.activeElement;return U.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus(),()=>{T?.isConnected&&T.focus?.()}},[]);let A=!!(K&&(JSON.stringify(eo(K.preferences))!==JSON.stringify(eo(Q))||N.trim())),te=t.useCallback(()=>{ee||A&&typeof window<"u"&&typeof window.confirm=="function"&&!window.confirm(k("organizer.discardConfirm"))||H()},[ee,A,H,k]);t.useEffect(()=>{let T=B=>{B.key==="Escape"&&(B.stopPropagation(),B.preventDefault(),te())};return window.addEventListener("keydown",T,!0),()=>window.removeEventListener("keydown",T,!0)},[te]);let Ee=T=>J(B=>{let Pe=Z(B);return T(Pe),Pe}),At=(T,B)=>Ee(Pe=>{Pe.categories.names=Pe.categories.names.filter(Ge=>Ge.id!==T).concat({id:T,label:B});let se=Pe.categories.custom.find(Ge=>Ge.id===T);se&&(se.name=B)}),Ie=(T,B)=>Ee(Pe=>{Pe.directories.names=Pe.directories.names.filter(se=>se.path!==T).concat({path:T,label:B})}),Xe=()=>{let T=N.trim();T&&(Ee(B=>{B.directories.extra.includes(T)||B.directories.extra.push(T)}),g(""),p(null))},kt=async()=>{if(ie!=="ready"||!K)return;let T=eo(Q);N.trim()&&!T.directories.extra.includes(N.trim())&&T.directories.extra.push(N.trim()),ue("saving"),p(null);try{let B=await b.saveOrganizer(T,K.revision);await I(B),$.current&&H()}catch(B){if(!$.current)return;let Pe=B?.code||"",se=Pe==="organizer-conflict"?"organizer.conflict":["directory-unavailable","invalid-directory"].includes(Pe)?"organizer.directoryError":["invalid-category","empty-category-rule","invalid-extension"].includes(Pe)?"organizer.ruleError":"organizer.saveError";p(k(se,{path:B?.path||""})),ue("ready")}},W=La(a,Q,y,!0),Vt=new Map(Q.directories.order.map((T,B)=>[T,B])),rt=new Map((K?.directories||[]).map(T=>[T.path,T])),or=[...(K?.directories||[]).filter(T=>T.source!=="manual"),...Q.directories.extra.map(T=>rt.get(T)||{path:T,label:T.split(/[/\\]/).filter(Boolean).pop()||T,source:"manual",available:!0})].filter((T,B,Pe)=>Pe.findIndex(se=>se.path===T.path)===B).sort((T,B)=>(Vt.get(T.path)??1e5)-(Vt.get(B.path)??1e5)),nt=(T,B)=>Ee(Pe=>{Pe.categories.order=Ra(W.map(se=>se.key),T,B)}),Te=(T,B)=>Ee(Pe=>{Pe.directories.order=Ra(or.map(se=>se.path),T,B)}),We=(T,B,Pe,se=!1)=>e("button",{type:"button",className:"rd-editor-icon",title:B,"aria-label":B,disabled:ee||se,onClick:Pe},e(n,{name:T,size:14}));return e("div",{className:"rd-editor-backdrop",onPointerDown:T=>{T.target===T.currentTarget&&te()}},e(on,{variant:"pane",theme:M,glassDisabled:S,className:"rd-editor",role:"dialog","aria-modal":"true","aria-labelledby":"rd-organizer-title",ref:U},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(n,{name:"stack",size:20})),e("div",{className:"rd-editor-heading"},e("h2",{id:"rd-organizer-title"},k("organizer.title")),e("p",null,k("organizer.subtitle"))),We("close",k("close"),te)),e("div",{className:"rd-editor-navigation"},e(hn,{role:"tablist","aria-label":k("organizer.title"),size:"sm",glassDisabled:S,value:L,onValueChange:T=>{ee||D(T)},options:[{value:"categories",label:k("organizer.categories"),id:"rd-org-tab-categories","aria-controls":"rd-org-panel"},{value:"directories",label:k("organizer.directories"),id:"rd-org-tab-directories","aria-controls":"rd-org-panel"}]}),e("span",{className:"rd-editor-auto"},e(n,{name:"spark",size:12}),k("organizer.autoOn"))),e("div",{className:"rd-editor-body",id:"rd-org-panel",role:"tabpanel","aria-labelledby":`rd-org-tab-${L}`,"aria-busy":ee},ie==="loading"?e("div",{className:"rd-editor-loading",role:"status"},e("span",{className:"rd-spinner"}),k("organizer.loading")):K?L==="categories"?e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,k("organizer.autoCategories")),e("p",null,k("organizer.categoryHint"))),e("div",{className:"rd-editor-cards"},W.map((T,B)=>{let Pe=Q.categories.names.find(se=>se.id===T.key)?.label??T.label;return e("div",{className:"rd-editor-card",key:T.key},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type",style:{"--rd-hue":Fr[T.key]||Fr.other}},T.custom?"\uFF0B":An[T.key]||"ALL"),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:48,disabled:ee,value:Pe,"aria-label":`${k("organizer.categoryName")} \u2014 ${T.key}`,onChange:se=>At(T.key,se.target.value)}),e("span",{className:"rd-editor-caption"},k(T.custom?"organizer.custom":"organizer.automatic")," \xB7 ",k("footer.count",{n:T.count}))),e("div",{className:"rd-editor-toggle-label"},e(Tn,{size:"sm",glassDisabled:S,disabled:ee||T.key==="all",checked:!Q.categories.hidden.includes(T.key),"aria-label":`${k("organizer.showCategory")} \u2014 ${T.key}`,onChange:se=>Ee(Ge=>{Ge.categories.hidden=Ge.categories.hidden.filter(we=>we!==T.key),se||Ge.categories.hidden.push(T.key)})})),e("div",{className:"rd-editor-order"},We("up",`${k("organizer.up")} \u2014 ${T.key}`,()=>nt(T.key,-1),B===0),We("chevronDown",`${k("organizer.down")} \u2014 ${T.key}`,()=>nt(T.key,1),B===W.length-1))),T.custom?e("div",{className:"rd-editor-rules"},e("label",null,k("organizer.extensions"),e("input",{type:"text",className:"rd-editor-field",disabled:ee,value:T.custom.extensionsText??T.custom.extensions.join(", "),placeholder:"pdf, docx",onChange:se=>Ee(Ge=>{let we=Ge.categories.custom.find(ve=>ve.id===T.key);we.extensionsText=se.target.value,we.extensions=se.target.value.split(/[,，\s]+/).map(ve=>ve.replace(/^\./,"").toLowerCase()).filter(Boolean)})})),e("label",null,k("organizer.contains"),e("input",{type:"text",className:"rd-editor-field",disabled:ee,value:T.custom.contains,maxLength:120,onChange:se=>Ee(Ge=>{Ge.categories.custom.find(we=>we.id===T.key).contains=se.target.value})})),e("button",{type:"button",className:"rd-link",disabled:ee,onClick:()=>Ee(se=>{se.categories.custom=se.categories.custom.filter(Ge=>Ge.id!==T.key),se.categories.names=se.categories.names.filter(Ge=>Ge.id!==T.key),se.categories.order=se.categories.order.filter(Ge=>Ge!==T.key),se.categories.hidden=se.categories.hidden.filter(Ge=>Ge!==T.key)})},k("organizer.removeCategory"))):null)})),e("button",{type:"button",className:"rd-editor-add",disabled:ee,onClick:()=>Ee(T=>{T.categories.custom.push({id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:k("organizer.newCategory"),extensions:["pdf"],contains:""})})},"+ ",k("organizer.addCategory"))):e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,k("organizer.autoDirectories")),e("p",null,k("organizer.directoryHint"))),e("div",{className:"rd-editor-cards"},or.map((T,B)=>{let Pe=Q.directories.names.find(we=>we.path===T.path)?.label??T.autoLabel??T.label,se=Q.directories.disabled.some(we=>we!==T.path&&Qn({path:T.path},we)),Ge=!T.profileBlocked&&!se&&!Q.directories.disabled.includes(T.path);return e("div",{className:"rd-editor-card",key:T.path},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type"},e(n,{name:"folder",size:17})),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:64,disabled:ee,value:Pe,"aria-label":`${k("organizer.directoryName")} \u2014 ${T.path}`,onChange:we=>Ie(T.path,we.target.value)}),e("span",{className:"rd-editor-caption"},k(T.source==="manual"?"organizer.manual":"organizer.automatic"),T.available===!1?` \xB7 ${k("organizer.unavailable")}`:"",se?` \xB7 ${k("organizer.parentDisabled")}`:"")),e("div",{className:"rd-editor-toggle-label"},e(Tn,{size:"sm",glassDisabled:S,disabled:ee||se||T.profileBlocked,checked:Ge,"aria-label":`${k("organizer.collect")} \u2014 ${Pe}`,onChange:we=>Ee(ve=>{ve.directories.disabled=ve.directories.disabled.filter(Ae=>Ae!==T.path),we||ve.directories.disabled.push(T.path)})})),e("div",{className:"rd-editor-order"},We("up",`${k("organizer.up")} \u2014 ${T.path}`,()=>Te(T.path,-1),B===0),We("chevronDown",`${k("organizer.down")} \u2014 ${T.path}`,()=>Te(T.path,1),B===or.length-1))),e("p",{className:"rd-editor-path"},T.path),T.source==="manual"?e("button",{type:"button",className:"rd-link",disabled:ee,onClick:()=>Ee(we=>{we.directories.extra=we.directories.extra.filter(ve=>ve!==T.path),we.directories.names=we.directories.names.filter(ve=>ve.path!==T.path),we.directories.disabled=we.directories.disabled.filter(ve=>ve!==T.path)})},k("organizer.removeDirectory")):null)})),or.length===0?e("p",{className:"rd-editor-note"},k("organizer.noDirectories")):null,e("label",{className:"rd-editor-path-add"},k("organizer.addDirectory"),e("span",{className:"rd-editor-path-form"},e("input",{type:"text",className:"rd-editor-field",disabled:ee,value:N,placeholder:k("organizer.directoryPlaceholder"),onChange:T=>g(T.target.value),onKeyDown:T=>{T.key==="Enter"&&(T.preventDefault(),Xe())}}),e(gt,{variant:"clear",size:"sm",theme:M,glassDisabled:S,disabled:ee||!N.trim(),onClick:Xe},k("organizer.add")))),e("p",{className:"rd-editor-note"},k("organizer.filesSafe"))):e("div",{className:"rd-editor-loading",role:"alert"},X,e(gt,{variant:"clear",size:"sm",theme:M,glassDisabled:S,onClick:oe},k("retry")))),X&&K?e("div",{className:"rd-editor-error",role:"alert"},X,e("button",{type:"button",className:"rd-link",disabled:ee,onClick:oe},k("organizer.reload"))):null,e("footer",{className:"rd-editor-footer"},e("span",{className:"rd-editor-save-state",role:"status"},k(ee?"organizer.saving":A?"organizer.unsaved":"organizer.autoHint")),e("button",{type:"button",className:"rd-link",disabled:ee||!K,onClick:()=>{J(Zn()),g(""),p(null)}},k("organizer.reset")),e(gt,{variant:"clear",size:"sm",theme:M,glassDisabled:S,disabled:ee,onClick:te},k("organizer.cancel")),e(gt,{variant:"tinted",size:"sm",theme:M,glassDisabled:S,disabled:ie!=="ready"||!K,icon:ee?e("span",{className:"rd-spinner sm"}):e(n,{name:"check",size:13}),onClick:kt},k(ee?"organizer.saving":"organizer.save")))))}return function({transport:a,layout:b="embedded",onLayoutChange:y,hostLocale:M,theme:S,hostName:k,surfaceMode:H,maxInlineHeight:I,onLanguageChange:L,translateOverride:D,initialFilter:K,initialQuery:O,initialDirectory:Q,initialMode:J,focusPath:ie,refreshSignal:ue}){let X=b==="floating",[p,N]=t.useState({status:"idle",items:[],roots:[],organizer:null,stats:null,capabilities:{open:!0,reveal:!0},error:null,loadedAt:0,refreshing:!1}),[g,U]=t.useState(()=>Qr({...K?{filter:K}:{},...Q?{directory:Q}:{},...J?{filterMode:J}:{}})),[$,ee]=t.useState(()=>vn(M)),[Z,oe]=t.useState(()=>{try{return typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)")?.matches}catch{return!1}}),[A,te]=t.useState(()=>typeof window<"u"&&!X?window.innerWidth:360),[Ee,At]=t.useState(null),[Ie,Xe]=t.useState(!1),[kt,W]=t.useState(!1),[Vt,rt]=t.useState(()=>typeof O=="string"?O:""),[or,nt]=t.useState("loading"),[Te,We]=t.useState(null),[T,B]=t.useState({status:"idle",data:null,blobUrl:null,view:"rendered",error:null}),[Pe,se]=t.useState(null),[Ge,we]=t.useState(null),[ve,Ae]=t.useState(!1),[Kt,q]=t.useState(()=>new Set),[ye,le]=t.useState(()=>new Set),[ce,$e]=t.useState(!1),[je,Be]=t.useState(null),[Wt,Dt]=t.useState([]),[st,Mt]=t.useState(pa),[Bt,mr]=t.useState(null),[tr,lr]=t.useState({status:"idle",data:null}),[St,_e]=t.useState(Date.now),[Jt,mt]=t.useState(null),[ut,jt]=t.useState(null),[Ft,sr]=t.useState(null),[gn,et]=t.useState(!1),[_r,br]=t.useState(null),[Xr,$r]=t.useState(null),[Me,Ct]=t.useState(-1),[Ot,zt]=t.useState(1),[_t,rr]=t.useState({col:-1,dir:"asc"}),[pr,hr]=t.useState({}),[it,Et]=t.useState({path:"",tagInput:"",tags:[],note:"",saving:!1}),[Lr,nr]=t.useState(""),qe=t.useRef(null),It=t.useRef(null),Tt=t.useRef(null),Hr=t.useRef(null),He=t.useRef(null),Nt=t.useRef(null),Vr=t.useRef(null),jr=t.useRef(null),gr=t.useRef(null),Ur=t.useRef(!1),Rr=t.useRef(new Set),Sr=t.useRef(0),l=t.useRef(null),f=t.useRef(null),R=t.useRef(null),C=t.useRef(0),v=t.useRef(null),E=t.useRef(0),F=t.useRef(typeof ie=="string"?ie:""),V=t.useRef(new Set),_=t.useRef(new Map),ne=t.useRef(new Map),G=t.useRef(0),me=t.useRef(null),fe=t.useRef(!1),ae=t.useRef(!1),Fe=t.useRef(null),pt=t.useRef(0),he=t.useRef(tr),Je=t.useRef(ye),Lt=t.useRef({initialFilter:K,initialDirectory:Q,initialMode:J});Lt.current={initialFilter:K,initialDirectory:Q,initialMode:J},he.current=tr,Je.current=ye;let at=t.useRef(null),bt=t.useRef(new Set),Le=t.useRef(null),lt=t.useRef(!1),pe=t.useRef(null),Ze=t.useRef(null),Rt=t.useRef(!1),dt=t.useRef(g.size),yt=t.useRef(Jt),Ce=t.useRef(p);Ce.current=p,dt.current=g.size,yt.current=Jt;let Se=g.themeMode==="auto"?S==="dark"||S==="light"?S:Z?"dark":"light":g.themeMode,ge=g.glassStyle==="frosted",be=!X&&A>=780&&H!=="inline",Gt=t.useMemo(()=>Ts(Se),[Se]),Ne=t.useCallback(()=>{if(typeof window>"u"||typeof window.requestAnimationFrame!="function"){try{It.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}return}l.current===null&&(l.current=window.requestAnimationFrame(()=>{l.current=null;try{It.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}}))},[]),d=t.useCallback((r,c)=>{if(g.language==="auto"&&typeof D=="function"){let m=D(r,c);if(typeof m=="string"&&m.length>0)return m}return Yt($,r,c)},[$,g.language,D]),de=t.useCallback(r=>{mr(r),at.current!==null&&window.clearTimeout(at.current),at.current=window.setTimeout(()=>mr(null),pl)},[]);t.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=window.matchMedia("(prefers-color-scheme: dark)"),c=()=>oe(r.matches);return c(),r.addEventListener?.("change",c),()=>r.removeEventListener?.("change",c)},[]),t.useEffect(()=>{X||typeof document>"u"||(document.documentElement.dataset.theme=Se,document.documentElement.classList.toggle("dark",Se==="dark"))},[X,Se]),t.useEffect(()=>{let r=It.current;if(!r||X||typeof ResizeObserver!="function")return;let c=()=>te(r.getBoundingClientRect().width);c();let m=new ResizeObserver(c);return m.observe(r),()=>m.disconnect()},[X,g.collapsed]),t.useEffect(()=>{let r=vn(M),c=g.language==="auto"?r:g.language;ee(c),L?.(c)},[M,g.language,L]),t.useEffect(()=>{typeof O=="string"&&O.length>0&&rt(O),typeof K=="string"&&K.length>0&&U(r=>({...r,filter:K,filterMode:"categories"})),typeof Q=="string"&&Q.length>0&&U(r=>({...r,directory:Q,filterMode:"directories"})),(J==="categories"||J==="directories")&&U(r=>({...r,filterMode:J})),typeof ie=="string"&&ie.length>0&&(F.current=ie)},[K,O,Q,J,ie]),t.useEffect(()=>{let r=F.current;if(!r||p.items.length===0)return;let c=r.toLowerCase(),m=p.items.find(x=>x.path===r||x.path.toLowerCase()===c);m&&(F.current="",We(m))},[p.items]),t.useEffect(()=>{let r=!1;if(typeof a.loadUiPrefs!="function"){nt("ready");return}return nt("loading"),Promise.resolve().then(()=>a.loadUiPrefs()).then(c=>{if(r)return;if(!c){nt("error");return}let m=Qr(c),x=Lt.current;U(P=>{let j={...m};for(let Ue of Rr.current)j[Ue]=P[Ue];return{...j,...x.initialFilter?{filter:x.initialFilter,filterMode:"categories"}:{},...x.initialDirectory?{directory:x.initialDirectory,filterMode:"directories"}:{},...x.initialMode?{filterMode:x.initialMode}:{},collapsed:X?j.collapsed:!1}}),nt("ready"),m.avatar?.kind==="emoji"&&nr(m.avatar.value),m.right!==null&&m.top!==null&&!Rr.current.has("right")&&!Rr.current.has("top")&&mt({right:m.right,top:m.top})}).catch(()=>{r||nt("error")}),()=>{r=!0}},[a,X]);let ze=t.useCallback(async(r=!1)=>{if(me.current)return r?(fe.current=!0,me.current.then(()=>{if(fe.current&&!ae.current)return ze(!0)})):me.current;if(fe.current=!1,ae.current)return;N(x=>x.items.length>0?{...x,refreshing:!0}:{...x,status:"loading",refreshing:!1,error:null});let c=G.current,m=(async()=>{try{let x=await a.list({force:r});if(ae.current)return;let P=Array.isArray(x?.items)?x.items:[],j=_.current,Ue=ne.current,ke=P.filter(Y=>!j.has(Y.path)||typeof Y.deleteToken=="string"&&Y.deleteToken!==j.get(Y.path));for(let[Y,ct]of Ue){if(ct.version<=c){Ue.delete(Y);continue}!ke.some(Qt=>Qt.path===ct.item.path)&&j.get(ct.item.path)!==ct.item.deleteToken&&ke.push(ct.item)}let vt=x?.stats?{...x.stats,shown:ke.length}:null;if(N(Y=>{let ct=c<G.current?Y.roots:x?.roots||x?.organizer?.directories||[],Qt=c<G.current?Y.organizer:x?.organizer||null;return Y.status==="ready"&&Y.items.length===ke.length&&Y.organizer?.revision===Qt?.revision&&Y.stats?.presentPending===vt?.presentPending&&Y.items.every((yr,er)=>{let Br=ke[er];return Br&&yr.path===Br.path&&yr.mtime===Br.mtime&&yr.bytes===Br.bytes&&yr.origin===Br.origin&&yr.deleteToken===Br.deleteToken&&yr.note===Br.note&&JSON.stringify(yr.tags||[])===JSON.stringify(Br.tags||[])})?Y.refreshing?{...Y,refreshing:!1}:Y:{status:"ready",items:ke,stats:vt,roots:ct,organizer:Qt,capabilities:x?.capabilities??{open:!0,reveal:!0},error:null,loadedAt:Date.now(),refreshing:!1}}),vt?.presentPending===!0){if(v.current===null&&E.current<8){let Y=E.current===0?1200:Math.min(6e3,1200*(E.current+1));v.current=window.setTimeout(()=>{v.current=null,E.current+=1,ze()},Y)}}else E.current=0,v.current!==null&&(window.clearTimeout(v.current),v.current=null)}catch(x){if(ae.current)return;N(P=>({...P,status:P.items.length>0?"ready":"error",error:x instanceof Error?x.message:String(x),refreshing:!1}))}finally{me.current=null}})();return me.current=m,m},[a]);t.useEffect(()=>{ze()},[ze,ue]),t.useEffect(()=>{let r=null,c=!1,m=()=>{c||(r=window.setTimeout(()=>{(typeof document>"u"||document.visibilityState!=="hidden")&&ze(),m()},X&&g.collapsed?ul:cl))};m();let x=()=>{let j=Date.now();j-Sr.current<5e3||(Sr.current=j,ze())},P=()=>{if(document.visibilityState==="visible"){let j=Date.now();if(j-Sr.current<5e3)return;Sr.current=j,ze()}};return window.addEventListener("focus",x),document.addEventListener("visibilitychange",P),()=>{c=!0,r!==null&&window.clearTimeout(r),window.removeEventListener("focus",x),document.removeEventListener("visibilitychange",P)}},[ze,X,g.collapsed]);let xt=t.useCallback(async(r=!1)=>{if(typeof a.getWeather!="function")return;if(Fe.current)return Fe.current;let c=he.current;if(!(!r&&pt.current&&Date.now()-pt.current<(c.status==="error"||c.data?.stale?6e4:Ns)))return pt.current=Date.now(),lr(m=>({...m,status:"loading"})),Fe.current=(async()=>{try{let m=await a.getWeather();if(ae.current)return;if(typeof m?.city!="string"||!Number.isInteger(m?.code)||!Number.isFinite(m?.temperature))throw new Error("weather-unavailable");lr({status:"ready",data:m})}catch{if(ae.current)return;lr(m=>({status:"error",data:m.data?{...m.data,stale:!0}:null}))}finally{Fe.current=null}})(),Fe.current},[a]);t.useEffect(()=>{if(!g.showClock||X&&g.collapsed)return;let r=null,c=()=>{r!==null&&window.clearTimeout(r),_e(Date.now()),document.visibilityState!=="hidden"&&(r=window.setTimeout(c,6e4-Date.now()%6e4+30))};return c(),window.addEventListener("focus",c),document.addEventListener("visibilitychange",c),()=>{r!==null&&window.clearTimeout(r),window.removeEventListener("focus",c),document.removeEventListener("visibilitychange",c)}},[g.showClock,X,g.collapsed]),t.useEffect(()=>{if(!g.showWeather||X&&g.collapsed)return;let r=()=>{document.visibilityState!=="hidden"&&xt()};r();let c=window.setInterval(r,Ns);return window.addEventListener("focus",r),document.addEventListener("visibilitychange",r),()=>{window.clearInterval(c),window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[g.showWeather,X,g.collapsed,xt]),t.useEffect(()=>{Mt(pa),Ct(-1),Tt.current&&(Tt.current.scrollTop=0)},[g.filter,g.directory,g.filterMode,Vt]),t.useEffect(()=>{if(!X||g.collapsed)return;let r=x=>{pe.current||Ze.current||Le.current||!Ta(x,qe.current)||(U(P=>({...P,collapsed:!0})),a.saveUiPrefs?.({collapsed:!0}),Xe(!1),At(null),et(!1),br(null),$r(null),We(null),Ae(!1),q(new Set),gr.current=null,Be(null),C.current+=1,jt(null),sr(null))},c=null,m=()=>{c!==null&&window.clearTimeout(c),c=window.setTimeout(()=>{let x=document.activeElement;x?.tagName==="IFRAME"&&!qe.current?.contains(x)&&r({target:x})},0)};return document.addEventListener("pointerdown",r,!0),window.addEventListener("blur",m),()=>{document.removeEventListener("pointerdown",r,!0),window.removeEventListener("blur",m),c!==null&&window.clearTimeout(c)}},[X,g.collapsed,a]),t.useEffect(()=>{if(!Ie)return;let r=c=>{c.key==="Escape"&&(c.stopPropagation(),Xe(!1),Vr.current?.focus())};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[Ie]),t.useEffect(()=>{if(zt(1),rr({col:-1,dir:"asc"}),hr({}),Te===null){Et({path:"",tagInput:"",tags:[],note:"",saving:!1}),B(x=>(x.blobUrl&&URL.revokeObjectURL(x.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}Et({path:Te.path,tagInput:"",tags:Array.isArray(Te.tags)?[...Te.tags]:[],note:typeof Te.note=="string"?Te.note:"",saving:!1});let r=typeof a.getFileUrl=="function";if(Te.previewable!==!0){B(x=>(x.blobUrl&&URL.revokeObjectURL(x.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}if(r){if(!Ls(Te)||typeof a.fetchText!="function"){B(P=>(P.blobUrl&&URL.revokeObjectURL(P.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}let x=!1;return B(P=>(P.blobUrl&&URL.revokeObjectURL(P.blobUrl),{status:"loading",data:null,blobUrl:null,view:"rendered",error:null})),Promise.resolve(a.fetchText(Te.path)).then(P=>{x||B({status:"ready",path:Te.path,data:{kind:Te.kind,ext:Te.ext,bytes:Te.bytes,text:P.text,truncated:P.truncated},blobUrl:null,view:"rendered",error:null})}).catch(()=>{x||B({path:Te.path,status:"error",data:null,blobUrl:null,view:"rendered",error:null})}),()=>{x=!0}}if(typeof a.readFile!="function")return;let c=!1,m=null;return B(x=>(x.blobUrl&&URL.revokeObjectURL(x.blobUrl),{status:"loading",data:null,blobUrl:null,view:"rendered",error:null})),Promise.resolve(a.readFile(Te.path)).then(x=>{c||(x?.kind==="pdf"&&x?.base64&&(m=bl(x.base64,"application/pdf")),B({path:Te.path,status:"ready",data:x,blobUrl:m,view:"rendered",error:null}))}).catch(x=>{c||B({status:"error",path:Te.path,data:null,blobUrl:null,view:"rendered",error:x instanceof Error?x.message:String(x)})}),()=>{c=!0,m&&URL.revokeObjectURL(m)}},[Te?.path,Te?.previewable,Te?.kind,Te?.ext,a]),s(Nt,Te!==null&&!be),t.useEffect(()=>{let r=c=>{if((c.metaKey||c.ctrlKey)&&c.key.toLowerCase()==="k"){if(X&&g.collapsed)return;c.preventDefault(),c.stopPropagation(),et(m=>!m)}};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[X,g.collapsed]),t.useEffect(()=>{if(!Xr)return;let r=()=>$r(null),c=m=>{m.key==="Escape"&&r()};return window.addEventListener("pointerdown",r),window.addEventListener("keydown",c),window.addEventListener("scroll",r,!0),window.addEventListener("resize",r),()=>{window.removeEventListener("pointerdown",r),window.removeEventListener("keydown",c),window.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r)}},[Xr]),t.useEffect(()=>{if(Te===null)return;let r=m=>{m.key==="Escape"&&!be&&(m.stopPropagation(),We(null))};if(window.addEventListener("keydown",r,!0),be)return()=>window.removeEventListener("keydown",r,!0);let c=document.activeElement;return He.current!==null&&He.current.focus(),()=>{window.removeEventListener("keydown",r,!0),c!==null&&typeof c.focus=="function"&&c.focus()}},[Te,be]),t.useEffect(()=>{if(ut===null)return;let r=c=>{c.key==="Escape"&&(c.stopPropagation(),C.current+=1,jt(null),sr(null))};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[ut!==null]),t.useEffect(()=>(ae.current=!1,()=>{ae.current=!0,at.current!==null&&window.clearTimeout(at.current),v.current!==null&&window.clearTimeout(v.current),l.current!==null&&window.cancelAnimationFrame(l.current),f.current!==null&&window.clearTimeout(f.current),R.current?.cleanup?.(),Le.current?.cleanup(),Ze.current?.cleanup();for(let r of bt.current)window.clearTimeout(r)}),[]),t.useEffect(()=>{X&&Ne()},[X,Se,ge,g.collapsed,Ie,Ne]),t.useLayoutEffect(()=>{let r=qe.current;if(!(!r||!X)){if(Jt===null){r.style.right="",r.style.top="",r.style.left="";return}r.style.right=`${Jt.right}px`,r.style.top=`${Jt.top}px`,r.style.left="auto"}},[Jt,X]);let Pr=r=>{let c=qe.current;if(!c||!X)return;if(!r){c.style.removeProperty("--rd-panel-width"),c.style.removeProperty("--rd-panel-height"),c.style.removeProperty("--rd-panel-max-height");return}let m=Jn(r);c.style.setProperty("--rd-panel-width",`${m.width}px`),c.style.setProperty("--rd-panel-height",`${m.height}px`),c.style.setProperty("--rd-panel-max-height","calc(100vh - 16px)")};t.useLayoutEffect(()=>{let r=qe.current;if(!r||!X)return;let c=()=>{if(Ze.current||pe.current)return;Pr(dt.current);let x=r.getBoundingClientRect(),P=yt.current??{right:window.innerWidth-x.right,top:x.top},j=Kn(P,x.width,x.height);Math.abs(j.right-P.right)<1&&Math.abs(j.top-P.top)<1||(r.style.right=`${j.right}px`,r.style.top=`${j.top}px`,r.style.left="auto",yt.current=j,mt(j),a.saveUiPrefs?.({right:j.right,top:j.top}))};c(),window.addEventListener("resize",c);let m=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return m?.observe(r),()=>{window.removeEventListener("resize",c),m?.disconnect()}},[X,g.collapsed,Ie,g.language,g.size,g.showClock,g.showWeather,a]);let Re=t.useCallback(r=>{for(let c of Object.keys(r||{}))Rr.current.add(c);U(c=>({...c,...r})),Promise.resolve(a.saveUiPrefs?.(r)).then(c=>{c===!1&&de(d("settings.notSaved"))}).catch(()=>de(d("settings.notSaved")))},[a,de,d]),xr=t.useCallback(r=>{let c=Array.isArray(g.pinnedPaths)?g.pinnedPaths:[],m=c.includes(r.path),x=m?c.filter(P=>P!==r.path):[r.path,...c].slice(0,200);Re({pinnedPaths:x}),de(d(m?"unpinned.done":"pinned.done"))},[g.pinnedPaths,Re,de,d]),Cr=async(r,c,m)=>{if(typeof a.setItemMeta=="function"){Et(x=>({...x,saving:!0}));try{let x=await a.setItemMeta(r.path,{tags:c,note:m});N(P=>({...P,items:P.items.map(j=>j.path===r.path?{...j,tags:x?.tags||c,note:x?.note??m}:j)})),We(P=>P?.path===r.path?{...P,tags:x?.tags||c,note:x?.note??m}:P),Et(P=>({...P,tags:x?.tags||c,note:x?.note??m,saving:!1})),de(d("meta.saved"))}catch(x){Et(P=>({...P,saving:!1})),de(d("toast.openFailed",{message:x instanceof Error?x.message:String(x)}))}}},mn=r=>{if(!be||r.button!==0)return;r.preventDefault();let c=r.currentTarget.parentElement;if(!c)return;let m=c.getBoundingClientRect(),x=Ue=>{let ke=Math.min(.65,Math.max(.24,(Ue.clientX-m.left)/Math.max(1,m.width)));c.style.setProperty("--rd-split-left",`${Math.round(ke*m.width)}px`)},P=Ue=>{j();let ke=Math.min(.65,Math.max(.24,(Ue.clientX-m.left)/Math.max(1,m.width)));Re({splitRatio:Math.round(ke*1e3)/1e3})},j=()=>{window.removeEventListener("pointermove",x),window.removeEventListener("pointerup",P),window.removeEventListener("pointercancel",P),R.current=null};R.current={cleanup:j},window.addEventListener("pointermove",x),window.addEventListener("pointerup",P),window.addEventListener("pointercancel",P)},ar=r=>{Re({language:r==="zh"||r==="en"?r:"auto"})},Qe=async r=>{let c=r.target.files?.[0];if(r.target.value="",!!c){W(!0);try{let m=await To(c);Re({avatar:m})}catch(m){de(d(m?.message==="imageTooLarge"?"settings.imageTooLarge":"settings.imageInvalid"))}finally{W(!1)}}},wr=r=>{if(!X||r.pointerType==="mouse"&&r.button!==0||za(r.target,r.currentTarget))return;Rt.current=!1;let c=qe.current;if(!c)return;let m=c.getBoundingClientRect();pe.current={pointerId:r.pointerId,startX:r.clientX,startY:r.clientY,right:window.innerWidth-m.right,top:m.top,width:m.width,height:m.height,moved:!1,next:void 0,handle:r.currentTarget,fromPill:r.currentTarget?.dataset?.dragPill==="true"};try{r.currentTarget.setPointerCapture?.(r.pointerId)}catch{}},Ar=r=>{let c=pe.current;if(!c||r.pointerId!==c.pointerId)return;let m=r.clientX-c.startX,x=r.clientY-c.startY;if(!c.moved){if(Math.abs(m)<3&&Math.abs(x)<3)return;c.moved=!0,qe.current&&(qe.current.dataset.dragging="true")}r.preventDefault();let P=Kn(zo(c,m,x),c.width,c.height);c.next=P,qe.current&&(qe.current.style.right=`${P.right}px`,qe.current.style.top=`${P.top}px`,qe.current.style.left="auto"),Ne()},dr=r=>{let c=pe.current;if(!(!c||r.pointerId!==c.pointerId)){pe.current=null;try{c.handle.releasePointerCapture?.(r.pointerId)}catch{}qe.current&&delete qe.current.dataset.dragging,!(!c.moved||c.next===void 0)&&(Rt.current=c.fromPill===!0,yt.current=c.next,mt(c.next),Ne(),a.saveUiPrefs?.({right:c.next.right,top:c.next.top}))}},qr=()=>{yt.current=null,mt(null),a.saveUiPrefs?.({right:null,top:null}),qe.current&&(qe.current.style.right="",qe.current.style.top=""),Ne()},Ht=r=>{let c=Jn(r),m=Kn({right:r.right,top:r.top},c.width,c.height);dt.current=c,yt.current=m,Pr(c),qe.current&&(qe.current.style.right=`${m.right}px`,qe.current.style.top=`${m.top}px`,qe.current.style.left="auto"),U(x=>({...x,size:c})),mt(m),Ne(),a.saveUiPrefs?.({size:c,right:m.right,top:m.top})},wt=()=>{dt.current=null,Pr(null),U(r=>({...r,size:null})),Ne(),a.saveUiPrefs?.({size:null})},Yr=(r,c)=>{if(!X||r.button!==0||Ze.current||pe.current||Le.current)return;let m=It.current,x=qe.current;if(!m||!x)return;r.preventDefault(),r.stopPropagation();let P=m.getBoundingClientRect(),j={id:r.pointerId,handle:r.currentTarget,x:r.clientX,y:r.clientY,start:{left:P.left,top:P.top,width:P.width,height:P.height},originalSize:dt.current,originalPosition:yt.current,next:null,cleanup:null},Ue={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"}[c];x.dataset.resizing="true",x.style.setProperty("--rd-resize-cursor",Ue);let ke=ir=>{ir.pointerId===j.id&&(ir.preventDefault(),j.next=Ea(j.start,c,ir.clientX-j.x,ir.clientY-j.y),Pr(j.next),x.style.right=`${j.next.right}px`,x.style.top=`${j.next.top}px`,x.style.left="auto",Ne())},vt=ir=>{Ze.current===j&&(j.cleanup(),ir&&j.next?Ht(j.next):(Pr(j.originalSize),x.style.right=j.originalPosition?`${j.originalPosition.right}px`:"",x.style.top=j.originalPosition?`${j.originalPosition.top}px`:"",x.style.left=j.originalPosition?"auto":""))},Y=ir=>{ir.pointerId===j.id&&vt(!0)},ct=ir=>{ir.key==="Escape"&&(ir.preventDefault(),ir.stopPropagation(),vt(!1))},Qt=()=>vt(!0);j.cleanup=()=>{window.removeEventListener("pointermove",ke),window.removeEventListener("pointerup",Y),window.removeEventListener("pointercancel",Y),window.removeEventListener("keydown",ct,!0),window.removeEventListener("blur",Qt),window.removeEventListener("resize",Qt),delete x.dataset.resizing,x.style.removeProperty("--rd-resize-cursor");try{j.handle.releasePointerCapture?.(j.id)}catch{}Ze.current===j&&(Ze.current=null)},Ze.current=j;try{j.handle.setPointerCapture?.(j.id)}catch{}window.addEventListener("pointermove",ke,{passive:!1}),window.addEventListener("pointerup",Y),window.addEventListener("pointercancel",Y),window.addEventListener("keydown",ct,!0),window.addEventListener("blur",Qt),window.addEventListener("resize",Qt)},Kr=(r,c)=>{if(r.key==="Home"){r.preventDefault(),wt();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r.key))return;r.preventDefault();let m=It.current?.getBoundingClientRect();if(!m)return;let x=r.shiftKey?30:10,P=/[we]/.test(c)?r.key==="ArrowLeft"?-x:r.key==="ArrowRight"?x:0:0,j=/[ns]/.test(c)?r.key==="ArrowUp"?-x:r.key==="ArrowDown"?x:0:0;(P||j)&&Ht(Ea(m,c,P,j))},qt=()=>{if(!X)return;Rt.current=!1;let r=!g.collapsed;Re({collapsed:r}),r?(Xe(!1),At(null),et(!1),br(null),$r(null),We(null),Ae(!1),q(new Set),gr.current=null,Be(null),C.current+=1,jt(null),sr(null)):ze()},re=r=>Re(g.filterMode==="directories"?{directory:r||null}:{filter:r}),Pt=r=>Re({filterMode:r,filter:"all",directory:null}),ot=r=>{Xe(!1),At(r)},ft=t.useCallback(async r=>{G.current+=1;let c=(r.directories||[]).filter(P=>P.enabled);N(P=>({...P,organizer:{preferences:r.preferences,revision:r.revision,error:r.error},roots:c}));let m=new Set(r.preferences?.categories?.hidden||[]),x=new Set((r.preferences?.categories?.custom||[]).map(P=>P.id));U(P=>{let j=P.filter==="all"||P.filter==="present"||P.filter==="pinned"||!m.has(P.filter)&&(!P.filter.startsWith("custom-")||x.has(P.filter)),Ue=!P.directory||c.some(ke=>ke.path===P.directory);return{...P,filter:j?P.filter:"all",directory:Ue?P.directory:null}}),await ze(!0),de(d("organizer.saved"))},[ze,de,d]),Dr=t.useCallback(()=>At(null),[]),Zt=async(r,c)=>{let m=`${c}:${r.path}`;se(m);try{return await a.open(r.path,c),!0}catch(x){return x?.status===409?de(d("toast.desktopUnavailable")):x?.status===403||x?.status===404?(de(d("toast.notFound")),ze()):de(d("toast.openFailed",{message:x instanceof Error?x.message:String(x)})),!1}finally{se(null)}},vr=r=>Zt(r,"open"),ha=r=>Zt(r,"reveal"),bn=async r=>{if(typeof a.openInHost!="function")return;let c=`host:${r.path}`;se(c);try{await a.openInHost(r)===!1&&await vr(r)}catch(m){de(d("toast.openFailed",{message:m instanceof Error?m.message:String(m)}))}finally{se(null)}},so=async r=>{if(typeof a.attachToChat!="function")return;let c=new Set(ye);c.delete(r.path)||c.add(r.path),le(c);let m=Ce.current.items.filter(x=>c.has(x.path));try{await a.attachToChat(m.length>0?m:[]),de(c.size>0?d("attached.count",{n:c.size}):d("attached.clear"))}catch(x){de(d("toast.openFailed",{message:x instanceof Error?x.message:String(x)}))}},Gs=async()=>{if(le(new Set),typeof a.attachToChat=="function")try{await a.attachToChat([])}catch{}},Nn=async(r,c="inspect",m="current")=>{if(typeof a.askAgent=="function")try{await a.askAgent(r,c,m),de(d(m==="new"?"ask.sentNewChat":"sentToAgent"))}catch(x){de(d("toast.openFailed",{message:x instanceof Error?x.message:String(x)}))}},io=()=>{C.current+=1,jt(null),sr(null)},ga=async r=>{if(typeof a.listForwardTargets!="function")return;let c=C.current+1;C.current=c,sr(null),jt({item:r,phase:"loading",targets:[],active:null,error:null});try{let m=await a.listForwardTargets();if(C.current!==c)return;jt({item:r,phase:"ready",targets:m,active:null,error:null})}catch(m){if(C.current!==c)return;jt({item:r,phase:"error",targets:[],active:null,error:m instanceof Error?m.message:String(m)})}},$s=async r=>{if(!ut||ut.active!==null||typeof a.sendForward!="function")return;let c=ut.item,m=C.current,x=r.title&&r.title.length>0?`${d(`platform.${r.platform}`)} \xB7 ${r.title}`:`${d(`platform.${r.platform}`)} \xB7 ${d(`kind.${r.kind}`)}`;jt(P=>P&&{...P,active:r.sessionId,error:null});try{if(await a.sendForward(c,r,$),C.current!==m)return;io(),de(d("forward.queued",{title:x}))}catch(P){if(C.current!==m)return;jt(j=>j&&{...j,active:null,error:P instanceof Error?P.message:String(P)})}},Hs=async r=>{if(!ut||ut.active!==null||Ft&&Ft.sessionId===r.sessionId&&Ft.busy)return;if(!Ft||Ft.sessionId!==r.sessionId||!Ft.confirmed){sr({sessionId:r.sessionId,confirmed:!0,busy:!1});return}if(typeof a.removeForwardTarget!="function")return;let c=C.current;sr({sessionId:r.sessionId,confirmed:!0,busy:!0}),jt(m=>m&&{...m,error:null});try{if(await a.removeForwardTarget(r.sessionId),C.current!==c)return;sr(null),jt(m=>m&&{...m,targets:m.targets.filter(x=>x.sessionId!==r.sessionId),error:null}),de(d("forward.removed"))}catch(m){if(C.current!==c)return;sr(null),jt(x=>x&&{...x,error:d("forward.removeFailed",{message:m instanceof Error?m.message:String(m)})})}},lo=r=>{let c=qe.current;if(!c||!r)return;let m=c.getBoundingClientRect(),x=r.getBoundingClientRect(),P=m.width/c.offsetWidth||1,j=m.height/c.offsetHeight||1,Ue={id:`${Date.now()}-${Math.random()}`,x:(x.x+x.width/2-m.x)/P,y:(x.y+x.height/2-m.y)/j};Dt(vt=>[...vt.slice(-5),Ue]);let ke=window.setTimeout(()=>{Dt(vt=>vt.filter(Y=>Y.id!==Ue.id)),bt.current.delete(ke)},1600);bt.current.add(ke)},ma=async r=>{if(!(ce||!r.deleteToken||V.current.has(r.path))){V.current.add(r.path),we(r.path);try{let c=await a.deleteOne(r.path,r.deleteToken);if(!c?.deleted)throw new Error(c?.message||c?.error||"trash-failed");if(G.current+=1,_.current.set(r.path,r.deleteToken),N(m=>{let x=m.items.filter(P=>P.path!==r.path);return{...m,items:x,stats:m.stats?{...m.stats,shown:x.length}:null}}),q(m=>{if(!m.has(r.path))return m;let x=new Set(m);return x.delete(r.path),x}),(g.pinnedPaths||[]).includes(r.path)&&Re({pinnedPaths:(g.pinnedPaths||[]).filter(m=>m!==r.path)}),Je.current.has(r.path)){let m=new Set(Je.current);if(m.delete(r.path),Je.current=m,le(m),typeof a.attachToChat=="function"){let x=Ce.current.items.filter(P=>P.path!==r.path&&m.has(P.path));Promise.resolve(a.attachToChat(x)).catch(()=>{})}}We(m=>m?.path===r.path?null:m),jt(m=>m?.item?.path!==r.path?m:(C.current+=1,null)),sr(null),de(d("delete.done")),ze(!0)}catch(c){c?.status===409||c?.status===403?de(d("delete.changed")):c?.status===404?de(d("delete.missing")):de(d("delete.failed",{message:c instanceof Error?c.message:String(c)})),ze(!0)}finally{V.current.delete(r.path),we(c=>c===r.path?null:c)}}},ba=r=>{if(ce||!r.deleteToken||V.current.has(r.path))return;Ur.current=!0;let c={item:r,name:r.name,busy:!1};gr.current=c,Be(c)},xa=()=>{gr.current=null,Be(null)},co=async()=>{let r=gr.current;if(!(!r||r.busy)){if(r.name===r.item.name){xa();return}if(!r.name.trim()){de(d("rename.invalid"));return}r.busy=!0,Be({...r});try{let c=await a.rename(r.item.path,r.item.deleteToken,r.name);if(!c?.item)throw new Error("rename-failed");if(ne.current.set(r.item.path,{version:++G.current,item:c.item}),_.current.set(r.item.path,r.item.deleteToken),N(m=>({...m,items:m.items.map(x=>x.path===r.item.path?c.item:x)})),q(m=>{let x=new Set(m);return x.delete(r.item.path)&&x.add(c.item.path),x}),(g.pinnedPaths||[]).includes(r.item.path)&&Re({pinnedPaths:(g.pinnedPaths||[]).map(m=>m===r.item.path?c.item.path:m)}),Je.current.has(r.item.path)){let m=new Set(Je.current);if(m.delete(r.item.path),m.add(c.item.path),Je.current=m,le(m),typeof a.attachToChat=="function"){let x=Ce.current.items.map(P=>P.path===r.item.path?c.item:P).filter(P=>m.has(P.path));Promise.resolve(a.attachToChat(x)).catch(()=>{})}}We(m=>m?.path===r.item.path?c.item:m),jt(m=>m?.item?.path!==r.item.path?m:(C.current+=1,null)),gr.current===r&&xa(),de(d("rename.done")),ze(!0)}catch(c){c?.code==="name-exists"?de(d("rename.exists")):c?.code==="bad-name"?de(d("rename.invalid")):c?.status===409||c?.status===403?de(d("delete.changed")):de(d("rename.failed",{message:c instanceof Error?c.message:String(c)})),r.busy=!1,gr.current===r&&Be({...r})}}},wa=r=>q(c=>{let m=new Set(c);return m.delete(r)||m.add(r),m}),uo=()=>{Ae(!1),q(new Set)},Us=async()=>{if(ce)return;let r=Ye.filter(x=>Kt.has(x.path)&&x.deleteToken);if(!r.length||r.length>1&&typeof window<"u"&&typeof window.confirm=="function"&&!window.confirm(d("delete.confirmBatch",{n:r.length})))return;$e(!0);let c=0,m=new Set;try{for(let x=0;x<r.length;x+=100){let P=r.slice(x,x+100),j=await a.deleteBatch(P.map(ke=>({path:ke.path,token:ke.deleteToken})));if(!Array.isArray(j?.results))throw new Error("batch-failed");let Ue=new Map(P.map(ke=>[ke.path,ke.deleteToken]));for(let ke of j.results)ke.deleted&&Ue.has(ke.path)&&(m.add(ke.path),_.current.set(ke.path,Ue.get(ke.path)),c+=1)}if(m.size>0){G.current+=1,N(P=>{let j=P.items.filter(Ue=>!m.has(Ue.path));return{...P,items:j,stats:P.stats?{...P.stats,shown:j.length}:null}});let x=new Set([...Je.current].filter(P=>!m.has(P)));if(x.size!==Je.current.size&&(Je.current=x,le(x),typeof a.attachToChat=="function")){let P=Ce.current.items.filter(j=>!m.has(j.path)&&x.has(j.path));Promise.resolve(a.attachToChat(P)).catch(()=>{})}}c===r.length?(uo(),de(d("select.done",{n:c}))):de(d("select.partial",{n:c,failed:r.length-c}))}catch(x){de(c?d("select.partial",{n:c,failed:r.length-c}):d("delete.failed",{message:x instanceof Error?x.message:String(x)}))}finally{q(x=>new Set([...x].filter(P=>!m.has(P)))),We(x=>x?.path&&m.has(x.path)?null:x),jt(x=>!x?.item?.path||!m.has(x.item.path)?x:(C.current+=1,null)),$e(!1),ze(!0)}},Jr=async(r,c="copied")=>{try{await navigator.clipboard.writeText(r),de(d(c))}catch{xl(r)?de(d(c)):de(d("toast.openFailed",{message:"clipboard"}))}},tn=r=>{be||r.previewable===!0?We(r):typeof a.openInHost=="function"?bn(r):vr(r)},Xt=p.items,zr=t.useMemo(()=>new Set(Array.isArray(g.pinnedPaths)?g.pinnedPaths:[]),[g.pinnedPaths]),Ln=t.useMemo(()=>Ao(Vt),[Vt]),va=t.useMemo(()=>{let r={all:Xt.length,present:0,byKind:Object.create(null)};for(let c of Xt)c.origin==="present"&&(r.present+=1),r.byKind[c.kind]=(r.byKind[c.kind]||0)+1;return r},[Xt]),ya=t.useMemo(()=>La(Xt,p.organizer?.preferences,$,!1,zr),[Xt,p.organizer?.preferences,$,zr]),ka=ya.find(r=>r.key===g.filter)||ya.find(r=>r.key==="all"),po=t.useMemo(()=>p.roots.length>0?p.roots:(p.organizer?.directories||[]).filter(r=>r.enabled!==!1),[p.roots,p.organizer?.directories]),fo=t.useMemo(()=>[{key:"",label:d("organizer.allDirectories"),count:Xt.length},...po.map(r=>({key:r.path,label:r.label,count:Xt.filter(c=>Qn(c,r.path)).length}))],[po,Xt,d]),Hn=fo.some(r=>r.key===g.directory)?g.directory:null,Ye=t.useMemo(()=>{let r=Xt.filter(c=>(g.filterMode==="directories"?!Qn(c,Hn):!Na(c,ka,zr))?!1:Do(c,Ln,zr));return Bo(r,g.sortBy||"newest",zr)},[Xt,g.filterMode,Hn,ka,Ln,zr,g.sortBy]),Ws=g.filterMode==="directories"?fo:ya;t.useEffect(()=>{if(Kt.size===0)return;let r=new Set(Ye.map(x=>x.path)),c=0,m=new Set;for(let x of Kt)r.has(x)?m.add(x):c+=1;c>0&&(q(m),de(d("select.hiddenCleared",{n:c})))},[Ye,Kt,de,d]);let _s=()=>{rt(""),Re({filter:"all",directory:null})},Xs=(r,c,m)=>{if(r.button!==0||ce||je?.busy)return;lt.current=!1;let x={id:r.pointerId,x:r.clientX,y:r.clientY,anchor:m,paths:Ye.map(Y=>Y.path),base:new Set(Kt),moved:!1,frame:null,cleanup:null},P=r.currentTarget,j=Y=>{let ct=Tt.current;if(!ct)return;let Qt=ct.getBoundingClientRect(),yr=document.elementFromPoint(Math.min(Qt.right-12,Math.max(Qt.left+12,x.x)),Math.min(Qt.bottom-8,Math.max(Qt.top+8,Y)))?.closest?.("[data-rd-index]");if(!yr)return;let er=Number(yr.dataset.rdIndex);q(Eo(x.paths,x.anchor,er,x.base))},Ue=()=>{if(Le.current!==x||!x.moved)return;let Y=Tt.current;if(Y){let ct=Y.getBoundingClientRect(),Qt=x.y<ct.top+34?-9:x.y>ct.bottom-34?9:0;Qt&&(Y.scrollTop+=Qt,j(x.y))}x.frame=window.requestAnimationFrame(Ue)},ke=Y=>{Y.pointerId===x.id&&(x.x=Y.clientX,x.y=Y.clientY,!x.moved&&Math.hypot(Y.clientX-r.clientX,Y.clientY-r.clientY)>5&&(x.moved=!0,Ae(!0),Tt.current?.setAttribute("data-sweeping","true"),x.frame=window.requestAnimationFrame(Ue)),x.moved&&(Y.preventDefault(),j(Y.clientY)))},vt=Y=>{Y.pointerId===x.id&&(x.moved&&(lt.current=!0,Y.preventDefault()),x.cleanup())};x.cleanup=()=>{window.removeEventListener("pointermove",ke),window.removeEventListener("pointerup",vt),window.removeEventListener("pointercancel",vt),x.frame!==null&&window.cancelAnimationFrame(x.frame),Tt.current?.removeAttribute("data-sweeping"),Le.current===x&&(Le.current=null);try{P.releasePointerCapture?.(x.id)}catch{}},Le.current?.cleanup(),Le.current=x;try{P.setPointerCapture?.(x.id)}catch{}window.addEventListener("pointermove",ke,{passive:!1}),window.addEventListener("pointerup",vt),window.addEventListener("pointercancel",vt)},ho=(r=!1)=>{let c=tr.data,m=c?No(c.code,c.isDay):null,x=c?`${c.city} \xB7 ${d(`weather.${m.key}`)} \xB7 ${Math.round(c.temperature)}\xB0C${c.stale?` \xB7 ${d("weather.stale")}`:""}`:d(tr.status==="error"?"weather.unavailable":"weather.loading");return r?g.showWeather?e("div",{className:"rd-weather-details",role:"status"},e("span",null,c?`${d("weather.auto")}: ${x}`:x),tr.status==="error"||c?.stale?e("button",{type:"button",className:"rd-link",onClick:()=>{xt(!0)}},d("weather.retry")):null):null:!g.showClock&&!g.showWeather?null:e("span",{className:"rd-now"},g.showClock?e("time",{dateTime:new Date(St).toISOString(),title:`${d("clock.label")} \xB7 ${Intl.DateTimeFormat().resolvedOptions().timeZone}`},Lo(St,$)):null,g.showWeather?e("span",{className:"rd-weather-emoji",role:"img","aria-label":x,title:`${x} \xB7 Open-Meteo`,"data-stale":!!c?.stale},m?m.emoji:"\u2026"):null)},Vs=()=>e("div",{className:"rd-settings",id:"rd-settings",role:"group","aria-label":d("settings.title")},e("div",{className:"rd-settings-top"},e("span",{className:"rd-settings-title"},d("settings.title")),e("button",{type:"button",className:"rd-link",onClick:()=>{Xe(!1),Vr.current?.focus()}},d("settings.back"))),e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("settings.language")),e(hn,{role:"radiogroup","aria-label":d("settings.language"),size:"xs",fullWidth:!0,glassDisabled:ge,value:g.language,onValueChange:ar,options:[{value:"auto",label:d("settings.auto")},{value:"zh",label:"\u4E2D\u6587"},{value:"en",label:"English"}]}),e("span",{className:"rd-settings-label"},d("settings.theme")),e(hn,{role:"radiogroup","aria-label":d("settings.theme"),size:"xs",fullWidth:!0,glassDisabled:ge,value:g.themeMode,onValueChange:r=>Re({themeMode:r}),options:[{value:"auto",label:d("settings.themeAuto")},{value:"light",label:d("settings.themeLight")},{value:"dark",label:d("settings.themeDark")}]}),e("span",{className:"rd-settings-label"},d("settings.glass")),e(hn,{role:"radiogroup","aria-label":d("settings.glass"),size:"xs",fullWidth:!0,glassDisabled:ge,value:g.glassStyle,onValueChange:r=>Re({glassStyle:r}),options:[{value:"liquid",label:d("settings.glassLiquid")},{value:"frosted",label:d("settings.glassFrosted")}]}),e("p",{className:"rd-settings-hint"},d("settings.glassHint"))),e("div",{className:"rd-settings-card"},e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.time")),e(Tn,{size:"sm",glassDisabled:ge,checked:g.showTime,"aria-label":d("settings.time"),onChange:r=>Re({showTime:r})})),e("p",{className:"rd-settings-hint"},d("settings.timeHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.clock")),e(Tn,{size:"sm",glassDisabled:ge,checked:g.showClock,"aria-label":d("settings.clock"),onChange:r=>Re({showClock:r})})),e("p",{className:"rd-settings-hint"},d("settings.clockHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.weather")),e(Tn,{size:"sm",glassDisabled:ge,checked:g.showWeather,"aria-label":d("settings.weather"),onChange:r=>Re({showWeather:r})})),e("p",{className:"rd-settings-hint"},d("settings.weatherHint")),ho(!0),e("div",{className:"rd-weather-sources"},e("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noopener noreferrer"},"Weather: Open-Meteo"),e("a",{href:"https://ipapi.co/",target:"_blank",rel:"noopener noreferrer"},"Location: ipapi.co"))),X?e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("resize.settings")),e("p",{className:"rd-settings-hint"},d("resize.settingsHint")),e("div",{className:"rd-settings-actions"},e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:wt},d("resize.reset")))):null,e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("settings.character")),e("p",{className:"rd-settings-hint"},d("settings.characterHint")),e("div",{className:"rd-avatar-grid",role:"group","aria-label":d("settings.character")},e("button",{type:"button",className:"rd-settings-choice rd-avatar-choice",title:d("settings.default"),"aria-label":d("settings.default"),"aria-pressed":g.avatar.kind==="default",onClick:()=>{nr(""),Re({avatar:kn(null)})}},e(n,{name:"stack",size:19})),ko.map(r=>e("button",{key:r,type:"button",className:"rd-settings-choice rd-avatar-choice","aria-label":`${d("settings.character")} ${r}`,"aria-pressed":g.avatar.kind==="emoji"&&g.avatar.value===r,onClick:()=>{nr(r),Re({avatar:{kind:"emoji",value:r}})}},r))),e("label",{className:"rd-settings-label",htmlFor:"rd-avatar-custom"},d("settings.custom")),e("input",{id:"rd-avatar-custom",type:"text",className:"rd-settings-custom",maxLength:32,value:Lr||(g.avatar.kind==="emoji"?g.avatar.value:""),placeholder:d("settings.customPlaceholder"),onChange:r=>{let c=r.target.value;nr(c);let m=kn({kind:"emoji",value:c});U(x=>({...x,avatar:m})),f.current!==null&&window.clearTimeout(f.current),f.current=window.setTimeout(()=>{f.current=null,Re({avatar:m})},300)}}),e("div",{className:"rd-settings-actions"},e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,disabled:kt,onClick:()=>jr.current?.click()},d(kt?"settings.uploading":"settings.upload")),e("button",{type:"button",className:"rd-link",onClick:()=>Re({avatar:kn(null)})},d("settings.reset"))),e("input",{type:"file",accept:Xn.join(","),hidden:!0,ref:jr,onChange:Qe}),e("p",{className:"rd-settings-hint"},d("settings.uploadHint"))),X?e("p",{className:"rd-settings-hint"},d("settings.outsideHint")):null),Ma=(r,c)=>{r.preventDefault(),r.stopPropagation();let m=typeof window<"u"?window.innerWidth:800,x=typeof window<"u"?window.innerHeight:600,P=r.currentTarget?.getBoundingClientRect?.(),j=Number.isFinite(r.clientX)&&r.clientX>0?r.clientX:P?P.left:m/2,Ue=Number.isFinite(r.clientY)&&r.clientY>0?r.clientY:P?P.bottom+4:x/2;$r({item:c,x:Math.max(8,Math.min(m-210,j)),y:Math.max(8,Math.min(x-300,Ue))})},js=()=>{if(!Xr)return null;let{item:r,x:c,y:m}=Xr,x=zr.has(r.path),P=()=>$r(null),j=`[${r.name}](${ro(r.path)})`;return e("div",{className:"rd-ctx-menu",role:"menu",style:{left:`${c}px`,top:`${m}px`},onPointerDown:Ue=>Ue.stopPropagation()},e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),tn(r)}},e(n,{name:"eye",size:13}),d("preview")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:p.capabilities?.open===!1,onClick:()=>{P(),vr(r)}},e(n,{name:"app",size:13}),d("open")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:p.capabilities?.reveal===!1,onClick:()=>{P(),ha(r)}},e(n,{name:"folder",size:13}),d("reveal")),e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),xr(r)}},e(n,{name:"pin",size:13}),d(x?"unpin":"pin")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:!r.deleteToken||ce,onClick:()=>{P(),ba(r)}},e(n,{name:"edit",size:13}),d("rename")),e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),Jr(r.path,"copied")}},e(n,{name:"copy",size:13}),d("copyPath")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),Jr(r.name,"copiedName")}},e(n,{name:"doc",size:13}),d("menu.copyName")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),Jr(j,"copiedMarkdown")}},e(n,{name:"attach",size:13}),d("menu.copyMarkdown")),typeof a.listForwardTargets=="function"?e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),ga(r)}},e(n,{name:"forwardChat",size:13}),d("forward")):null,typeof a.askAgent=="function"?e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{P(),Nn(r,"inspect","current")}},e(n,{name:"send",size:13}),d("askAgent")):null,e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item is-danger",disabled:!r.deleteToken||ce,onClick:()=>{P(),ma(r)}},e(n,{name:"trashCute",size:13}),d("delete")))},qs=(r,c)=>{let m=Fr[r.kind]||Fr.other,x=typeof a.getFileUrl=="function"&&r.kind==="image"?a.getFileUrl(r.path):null,P=zr.has(r.path);return e("button",{key:r.path,type:"button",role:"listitem",className:"rd-grid-card","data-rd-index":c,"data-active":Te?.path===r.path,draggable:!0,onDragStart:j=>{try{j.dataTransfer.setData("text/plain",r.path),j.dataTransfer.setData("text/uri-list",ro(r.path))}catch{}},onContextMenu:j=>Ma(j,r),onClick:()=>{Ct(c),tn(r)}},e("div",{className:"rd-grid-thumb",style:{"--rd-hue":m}},x?e("img",{src:x,alt:r.name,loading:"lazy"}):to(r)),e("span",{className:"rd-grid-name"},P?e("span",{className:"rd-grid-pin","aria-hidden":"true"},e(n,{name:"pin",size:11})):null,ta(e,r.name,Ln.terms)),e("span",{className:"rd-grid-meta"},[nn(r.bytes),g.showTime?yn(r.mtime,St,$):""].filter(Boolean).join(" \xB7 ")))},Ys=(r,c)=>{let m=Fr[r.kind]||Fr.other,x=[d(`kind.${r.kind}`),nn(r.bytes),g.showTime?yn(r.mtime,St,$):""].filter(Y=>typeof Y=="string"&&Y.length>0);r.origin==="present"&&typeof r.sessionTitle=="string"&&r.sessionTitle.length>0?x.push(r.sessionTitle):typeof r.rootLabel=="string"&&r.rootLabel.length>0&&x.push(r.rootLabel);let P=Pe!==null&&Pe.endsWith(`:${r.path}`)?Pe:null,j=ye.has(r.path),Ue=Te?.path===r.path,ke=zr.has(r.path),vt=Kt.has(r.path);return e("div",{className:"rd-row",role:"listitem",key:r.path,"data-rd-index":c,"data-selected":vt,"data-active":Ue,"data-kb-active":Me===c,draggable:je?.item.path!==r.path,onDragStart:Y=>{try{Y.dataTransfer.setData("text/plain",r.path),Y.dataTransfer.setData("text/uri-list",ro(r.path))}catch{}},onContextMenu:Y=>Ma(Y,r)},ve?e("div",{className:"rd-check-slot"},e("button",{type:"button",role:"checkbox",className:"rd-gcheck-lite","aria-checked":vt?"true":"false",disabled:ce||!r.deleteToken,"aria-label":d("select.row",{name:r.name}),onClick:Y=>{Y.stopPropagation(),wa(r.path)}})):null,e("div",{className:"rd-main"},e("button",{type:"button",className:"rd-tile",style:{"--rd-hue":m},title:d("preview"),"aria-label":`${d("preview")} \u2014 ${r.name}`,onClick:()=>{Ct(c),tn(r)}},to(r)),e("div",{className:"rd-text"},e("div",{className:"rd-name-line"},je?.item.path===r.path?e("input",{type:"text",className:"rd-rename","aria-label":d("rename.input",{name:r.name}),value:je.name,disabled:je.busy,ref:Y=>{if(Y&&Ur.current){Ur.current=!1,Y.focus();let ct=Y.value.lastIndexOf(".");Y.setSelectionRange(0,ct>0?ct:Y.value.length)}},onChange:Y=>{let ct={...gr.current,name:Y.target.value};gr.current=ct,Be(ct)},onBlur:()=>{co()},onKeyDown:Y=>{Y.key==="Enter"&&!Y.nativeEvent.isComposing&&Y.keyCode!==229?(Y.preventDefault(),co()):Y.key==="Escape"&&(Y.preventDefault(),Y.stopPropagation(),xa())}}):e("button",{type:"button",className:"rd-name rd-name-button",title:`${r.path}`,disabled:ce,onClick:()=>{Ct(c),tn(r)},onDoubleClick:Y=>{Y.stopPropagation(),r.deleteToken&&ba(r)}},ta(e,r.name,Ln.terms)),ke?e("span",{className:"rd-pin-badge"},d("filter.pinned")):null,r.origin==="present"?e("span",{className:"rd-badge"},d("origin.present")):null),e("button",{type:"button",className:"rd-details",onClick:()=>{Ct(c),tn(r)},title:r.path},e("span",{className:"rd-meta"},x.map((Y,ct)=>e("span",{key:ct,className:"rd-meta-part"},Y))),r.description?e("span",{className:"rd-desc"},ta(e,r.description,Ln.terms)):null),Array.isArray(r.tags)&&r.tags.length>0?e("div",{className:"rd-tag-row"},...r.tags.map(Y=>e("span",{key:Y,className:"rd-tag"},Y))):null)),e("span",{className:"rd-actions"},e("button",{className:"rd-mini",type:"button","data-pinned":ke?"true":"false",title:d(ke?"unpin":"pin"),"aria-label":`${d(ke?"unpin":"pin")} \u2014 ${r.name}`,onClick:()=>xr(r)},e(n,{name:"pin",size:13})),typeof a.listForwardTargets=="function"?e("button",{className:"rd-mini",type:"button",title:d("forward"),"aria-label":`${d("forward")} \u2014 ${r.name}`,onClick:()=>{ga(r)}},e(n,{name:"forwardChat",size:13})):null,typeof a.openInHost=="function"?e("button",{className:"rd-mini",type:"button",disabled:P!==null,title:d("openInHost"),"aria-label":`${d("openInHost")} \u2014 ${r.name}`,onClick:()=>{bn(r)}},e(n,{name:"pane",size:13})):null,typeof a.attachToChat=="function"?e("button",{className:"rd-mini",type:"button","data-attached":j?"true":"false",title:d("attached.toggle"),"aria-label":`${d("attachToChat")} \u2014 ${r.name}`,onClick:()=>{so(r)}},e(n,{name:"attach",size:13})):null,typeof a.askAgent=="function"?e("button",{className:"rd-mini",type:"button",title:d("askAgent"),"aria-label":`${d("askAgent")} \u2014 ${r.name}`,onClick:()=>{Nn(r,"inspect","current")}},e(n,{name:"send",size:13})):null,e("button",{className:"rd-mini",type:"button",disabled:p.capabilities?.open===!1||P!==null,title:d("open"),"aria-label":`${d("open")} \u2014 ${r.name}`,onClick:()=>{vr(r)}},e(n,{name:"app",size:13})),e("button",{className:"rd-mini",type:"button",disabled:p.capabilities?.reveal===!1||P!==null,title:d("reveal"),"aria-label":`${d("reveal")} \u2014 ${r.name}`,onClick:()=>{ha(r)}},e(n,{name:"folder",size:13})),e("button",{className:"rd-mini",type:"button",title:d("menu.more"),"aria-label":`${d("menu.more")} \u2014 ${r.name}`,onClick:Y=>Ma(Y,r)},e(n,{name:"more",size:13}))),e("button",{type:"button",className:"rd-delete",title:`${d(Ge===r.path?"delete.busy":"delete")} \u2014 ${r.name}`,"aria-label":ve?d("select.row",{name:r.name}):`${d("delete")} \u2014 ${r.name}`,"aria-pressed":ve?vt:void 0,disabled:ce||je?.item.path===r.path||!r.deleteToken||V.current.has(r.path),onPointerDown:Y=>Xs(Y,r,c),onClick:Y=>{if(Y.stopPropagation(),Y.detail>0&&lt.current){lt.current=!1;return}ve?wa(r.path):(lo(Y.currentTarget),ma(r))}},Ge===r.path?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):e(n,{name:"trashCute",size:16})))},go=(r,{inlineInspector:c=!1}={})=>{let m=Fr[r.kind]||Fr.other,x=[d(`kind.${r.kind}`),nn(r.bytes),g.showTime?yn(r.mtime,St,$):""].filter(De=>typeof De=="string"&&De.length>0).join(" \xB7 "),P=typeof a.getFileUrl=="function"?a.getFileUrl(r.path):null,j=ye.has(r.path),Ue=zr.has(r.path),ke=String(r.ext||"").toLowerCase(),vt=Ye.findIndex(De=>De.path===r.path),Y=vt>0?Ye[vt-1]:null,ct=vt>=0&&vt<Ye.length-1?Ye[vt+1]:null,Qt=De=>{typeof a.openExternalLink=="function"?a.openExternalLink(De):window.open(De,"_blank","noopener,noreferrer")},ir=De=>{let fr=ke==="md"||ke==="markdown",rn=ke==="csv"||ke==="tsv",Pn=ke==="json",wo=r.kind==="web",ni=rn?T.view==="rendered"?"previewCode":"preview.table":Pn?T.view==="rendered"?"previewCode":"preview.tree":T.view==="rendered"?"previewCode":"previewRendered",xn;return wo?xn=T.view==="code"?e("pre",{className:"rd-text-preview"},De):P?e("iframe",{className:"rd-frame",sandbox:"allow-scripts allow-popups allow-forms allow-modals",src:P,title:r.name}):e("iframe",{className:"rd-frame",sandbox:"allow-scripts",srcDoc:De,title:r.name}):fr?xn=T.view==="code"?e("pre",{className:"rd-text-preview"},De):Io(e,De,{onOpenLink:Qt,onCopy:Zr=>{Jr(Zr,"copiedText")}}):rn?xn=T.view==="code"?e("pre",{className:"rd-text-preview"},De):Go(e,De,ke,_t,Zr=>rr(Wn=>({col:Zr,dir:Wn.col===Zr&&Wn.dir==="asc"?"desc":"asc"})),{React:t,t:d,fileKey:r.path}):Pn?xn=T.view==="code"?e("pre",{className:"rd-text-preview"},De):Ho(e,De,pr,(Zr,Wn)=>hr(ai=>({...ai,[Zr]:Wn}))):xn=e("pre",{className:"rd-text-preview"},De),e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,nn(r.bytes)||r.name,T.data?.truncated?` \xB7 ${d("preview.partial")}`:""),e("div",{style:{display:"flex",gap:"6px"}},wo||fr||rn||Pn?e("button",{type:"button",className:"rd-mode-pill",onClick:()=>B(Zr=>({...Zr,view:Zr.view==="rendered"?"code":"rendered"}))},d(ni)):null,e("button",{type:"button",className:"rd-link",onClick:()=>{Jr(De,"copiedText")}},d("copyText")))),xn)},yr=De=>e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,`${Math.round(Ot*100)}%`),e("div",{style:{display:"flex",gap:"4px"}},e("button",{type:"button",className:"rd-link","aria-label":d("preview.zoomOut"),onClick:()=>zt(fr=>Math.max(.25,Math.round((fr-.25)*100)/100))},"\u2212"),e("button",{type:"button",className:"rd-link",onClick:()=>zt(1)},d("preview.zoomFit")),e("button",{type:"button",className:"rd-link","aria-label":d("preview.zoomIn"),onClick:()=>zt(fr=>Math.min(4,Math.round((fr+.25)*100)/100))},"+"))),e("div",{className:`rd-image-wrap${ke==="svg"||ke==="png"||ke==="webp"?" is-checker":""}`},e("img",{className:"rd-image rd-image-zoom",src:De,alt:r.name,title:r.name,style:Ot===1?void 0:{transform:`scale(${Ot})`}}))),er,Br=r.previewable===!0&&(P?Ls(r)&&typeof a.fetchText=="function":typeof a.readFile=="function");if(Br&&T.path!==r.path)er=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,d("previewLoading")));else if(r.kind==="media"){let De=P||T.data?.dataUrl;De?er=e("div",{className:"rd-media-wrap"},ml(ke)?e("audio",{controls:!0,src:De,preload:"metadata"}):e("video",{controls:!0,src:De,preload:"metadata"})):T.status==="loading"&&(er=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,d("previewLoading"))))}else P?r.kind==="image"?er=yr(P):Br?typeof T.data?.text=="string"&&(er=ir(T.data.text)):r.previewable===!0&&(er=e("iframe",{className:`rd-frame${r.kind==="pdf"?" rd-frame-pdf":""}`,src:P,title:r.name,...r.kind==="web"?{sandbox:"allow-scripts allow-popups allow-forms allow-modals"}:{}})):r.previewable===!0&&(T.status==="loading"?er=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,d("previewLoading"))):T.status==="error"?er=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-text"},T.error||d("noPreview"))):T.data?.tooLarge?er=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("previewTooLarge",{size:nn(T.data.bytes)})),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{bn(r)}},d("openInHost")):null,e(gt,{variant:"tinted",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{vr(r)}},d("open")))):T.data?.kind==="image"&&T.data?.dataUrl?er=yr(T.data.dataUrl):typeof T.data?.text=="string"?er=ir(T.data.text):T.data?.kind==="pdf"&&T.blobUrl&&(er=e("object",{className:"rd-frame",data:T.blobUrl,type:"application/pdf","aria-label":r.name},e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{bn(r)}},d("openInHost")):null,e(gt,{variant:"tinted",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{vr(r)}},d("open")))))));er||(er=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon","aria-hidden":"true"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{bn(r)}},d("openInHost")):null,e(gt,{variant:"tinted",size:"sm",theme:Se,glassDisabled:ge,disabled:p.capabilities?.open===!1,onClick:()=>{vr(r)}},d("open")))));let ri=typeof a.askAgent=="function"||typeof a.attachToChat=="function"||typeof a.openInHost=="function";return e(t.Fragment,null,e("div",{className:"rd-modal-head"},e("span",{className:"rd-modal-tile",style:{"--rd-hue":m},"aria-hidden":"true"},to(r)),e("span",{className:"rd-modal-text"},e("span",{className:"rd-modal-name"},r.name),e("span",{className:"rd-modal-path",title:r.path},ea(r.path,72))),e("span",{className:"rd-modal-actions"},e("button",{className:"rd-mini",type:"button",disabled:!Y,title:d("preview.prev"),"aria-label":d("preview.prev"),onClick:()=>Y&&We(Y)},e(n,{name:"chevronLeft",size:14})),e("button",{className:"rd-mini",type:"button",disabled:!ct,title:d("preview.next"),"aria-label":d("preview.next"),onClick:()=>ct&&We(ct)},e(n,{name:"chevronRight",size:14})),e("button",{className:"rd-mini",type:"button","data-pinned":Ue?"true":"false",title:d(Ue?"unpin":"pin"),"aria-label":d(Ue?"unpin":"pin"),onClick:()=>xr(r)},e(n,{name:"pin",size:14})),P?e("button",{className:"rd-mini",type:"button",title:d("newTab"),"aria-label":d("newTab"),onClick:()=>window.open(P,"_blank","noopener,noreferrer")},e(n,{name:"external",size:14})):null,e("button",{className:"rd-mini",type:"button",title:d("copyPath"),"aria-label":d("copyPath"),onClick:()=>{Jr(r.path,"copied")}},e(n,{name:"copy",size:14})),e("button",{className:"rd-mini",type:"button",disabled:p.capabilities?.open===!1,title:d("open"),"aria-label":d("open"),onClick:()=>{vr(r)}},e(n,{name:"app",size:14})),e("button",{className:"rd-mini",type:"button",disabled:p.capabilities?.reveal===!1,title:d("reveal"),"aria-label":d("reveal"),onClick:()=>{ha(r)}},e(n,{name:"folder",size:14})),c?null:e("button",{className:"rd-mini",type:"button",ref:De=>{He.current=De},title:d("close"),"aria-label":d("close"),onClick:()=>We(null)},e(n,{name:"close",size:14})))),ri?e("div",{className:"rd-modal-agent-bar"},typeof a.openInHost=="function"?e(gt,{variant:"clear",size:"xs",theme:Se,glassDisabled:ge,icon:e(n,{name:"pane",size:12}),onClick:()=>{bn(r)}},d("openInHost")):null,typeof a.attachToChat=="function"?e(gt,{variant:j?"tinted":"clear",size:"xs",theme:Se,glassDisabled:ge,icon:e(n,{name:"attach",size:12}),onClick:()=>{so(r)}},d("attachToChat")):null,typeof a.askAgent=="function"?[e(gt,{key:"sum",variant:"clear",size:"xs",theme:Se,glassDisabled:ge,icon:e(n,{name:"doc",size:12}),onClick:()=>{Nn(r,"summarize","current")}},d("ask.summarize")),e(gt,{key:"rev",variant:"clear",size:"xs",theme:Se,glassDisabled:ge,icon:e(n,{name:"eye",size:12}),onClick:()=>{Nn(r,"review","current")}},d("ask.review")),e(gt,{key:"new",variant:"clear",size:"xs",theme:Se,glassDisabled:ge,icon:e(n,{name:"newChat",size:12}),onClick:()=>{Nn(r,"inspect","new")}},d("ask.newChat"))]:null):null,e("div",{className:"rd-modal-body"},er),typeof a.setItemMeta=="function"&&it.path===r.path?e("div",{className:"rd-meta-editor"},e("div",{className:"rd-meta-row"},e("div",{className:"rd-tag-composer"},...it.tags.map(De=>e("span",{key:De,className:"rd-tag"},De,e("button",{type:"button","aria-label":`Remove ${De}`,onClick:()=>{let fr=it.tags.filter(rn=>rn!==De);Cr(r,fr,it.note)}},"\xD7"))),e("input",{type:"text",className:"rd-meta-input",placeholder:d("meta.tagsPlaceholder"),value:it.tagInput,maxLength:32,onChange:De=>Et(fr=>({...fr,tagInput:De.target.value})),onKeyDown:De=>{if(De.key==="Enter"&&it.tagInput.trim()){De.preventDefault();let fr=it.tagInput.trim(),rn=it.tags.includes(fr)?it.tags:[...it.tags,fr].slice(0,10);Et(Pn=>({...Pn,tagInput:"",tags:rn})),Cr(r,rn,it.note)}}}))),e("div",{className:"rd-meta-row"},e("input",{type:"text",className:"rd-meta-input",placeholder:d("meta.notePlaceholder"),value:it.note,maxLength:500,onChange:De=>Et(fr=>({...fr,note:De.target.value})),onKeyDown:De=>{De.key==="Enter"&&(De.preventDefault(),Cr(r,it.tags,it.note))}}),e("button",{type:"button",className:"rd-link",disabled:it.saving,onClick:()=>{Cr(r,it.tags,it.note)}},d("meta.save")))):null,e("div",{className:"rd-foot"},e("span",{className:"rd-foot-text"},x),e("span",{className:"rd-foot-text"},(r.sessionTitle?`${d("origin.present")}: ${r.sessionTitle}`:"")||r.rootLabel||"")))},Ks=r=>e("div",{className:"rd-backdrop",onPointerDown:c=>{c.target===c.currentTarget&&We(null)}},e(on,{variant:"pane",theme:Se,glassDisabled:ge,className:"rd-modal",role:"dialog","aria-modal":"true","aria-label":r.name,ref:Nt},go(r,{inlineInspector:!1}))),mo={className:"rd-root","data-window-drag-exclude":"true","data-layout":X?"floating":"embedded","data-theme":Se,...H?{"data-surface":H}:{},...k?{"data-host":k}:{},...be?{"data-workbench":"split"}:{},...H==="inline"&&Number.isFinite(I)?{style:{"--rd-inline-max-h":`${Math.min(620,Math.max(260,I))}px`}}:{},ref:qe};if(X&&g.collapsed){let r=Xt.some(c=>Number.isFinite(c.mtime)&&St-c.mtime<fl);return e("div",{...mo,"data-rd-root":"collapsed"},e("style",{key:"rd-style"},jn),e(gt,{variant:"pill",size:"md",pull:!1,theme:Se,glassDisabled:ge,className:"rd-pill","data-drag-pill":"true",onClick:()=>{if(Rt.current){Rt.current=!1;return}qt()},onPointerDown:wr,onPointerMove:Ar,onPointerUp:dr,onPointerCancel:dr,title:d("expand"),"aria-label":`${d("expand")} (${va.all})`},e("span",{className:"rd-pill-mark"},e(o,{avatar:g.avatar,size:13})),e("span",null,d("title")),e("span",{className:"rd-pill-n"},String(va.all)),r?e("span",{className:"rd-fresh","aria-hidden":"true"}):null),Bt!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(on,{variant:"toast",theme:Se,glassDisabled:ge,className:"rd-toast",role:"status"},e(n,{name:"check",size:13}),Bt)):null)}let Rn=g.viewMode||"list",Js=t.useMemo(()=>Fo(Ye.slice(0,st),g.groupBy||"day",St,$,g.showTime,zr),[Ye,st,g.groupBy,St,$,g.showTime,zr]),Un=[];if(Rn==="grid"){let r=Ye.slice(0,st);Un.push(e("div",{className:"rd-grid-items",key:"grid-wrap"},...r.map((c,m)=>qs(c,m))))}else{let r=0;for(let c of Js)c.kind==="header"?Un.push(e("div",{className:"rd-day",role:"presentation",key:c.key},c.label)):Un.push(Ys(c.item,r++))}let sn=p.stats,bo=typeof a.findDuplicates=="function"||typeof a.getHistory=="function"||typeof a.getDiagnostics=="function",Zs=Vt.trim().length>0||(g.filterMode==="directories"?!!Hn:g.filter!=="all"),Qs=[{id:"refresh",label:d("palette.refresh"),keywords:"reload sync",run:()=>{ze(!0)}},{id:"theme",label:d("palette.toggleTheme"),keywords:"dark light auto",run:()=>Re({themeMode:g.themeMode==="auto"?"light":g.themeMode==="light"?"dark":"auto"})},{id:"glass",label:d("palette.toggleGlass"),keywords:"liquid frosted",run:()=>Re({glassStyle:g.glassStyle==="frosted"?"liquid":"frosted"})},{id:"lang",label:d("palette.toggleLang"),keywords:"chinese english zh en",run:()=>ar($==="zh"?"en":"zh")},{id:"organizer",label:d("palette.openOrganizer"),keywords:"categories folders rules",run:()=>ot(g.filterMode)},{id:"settings",label:d("palette.openSettings"),keywords:"avatar clock weather",run:()=>Xe(!0)},...bo?[{id:"tools",label:d("palette.openTools"),keywords:"duplicates history undo diagnostics",run:()=>br("duplicates")}]:[],{id:"sort-size",label:`${d("sort.label")}: ${d("sort.size")}`,keywords:"sort largest",run:()=>Re({sortBy:"size"})},{id:"sort-newest",label:`${d("sort.label")}: ${d("sort.newest")}`,keywords:"sort time",run:()=>Re({sortBy:"newest"})},{id:"view-grid",label:`${d("view.grid")}`,keywords:"layout cards",run:()=>Re({viewMode:"grid"})},{id:"view-list",label:`${d("view.list")}`,keywords:"layout rows",run:()=>Re({viewMode:"list"})},...g.savedSearches.map(r=>({id:"search-"+r,label:d("search.apply",{value:r}),keywords:"search saved",run:()=>rt(r)}))],ei=r=>{je||r.target?.tagName==="INPUT"||r.target?.tagName==="TEXTAREA"||Ye.length!==0&&(r.key==="ArrowDown"?(r.preventDefault(),Ct(c=>Math.min(Ye.length-1,c+1))):r.key==="ArrowUp"?(r.preventDefault(),Ct(c=>Math.max(0,c-1))):r.key==="Enter"&&Me>=0&&Ye[Me]?(r.preventDefault(),tn(Ye[Me])):r.key===" "&&Me>=0&&Ye[Me]?(r.preventDefault(),Ae(!0),wa(Ye[Me].path)):r.key==="F2"&&Me>=0&&Ye[Me]?.deleteToken?(r.preventDefault(),ba(Ye[Me])):(r.key==="p"||r.key==="P")&&Me>=0&&Ye[Me]?(r.preventDefault(),xr(Ye[Me])):(r.metaKey||r.ctrlKey)&&r.key.toLowerCase()==="c"&&Me>=0&&Ye[Me]?window.getSelection?.()?.toString()||(r.preventDefault(),Jr(Ye[Me].path,"copied")):(r.metaKey||r.ctrlKey)&&r.key.toLowerCase()==="a"&&(r.preventDefault(),Ae(!0),q(new Set(Ye.map(c=>c.path)))))},xo=e(t.Fragment,null,e("div",{className:"rd-tools"},e(i,{query:Vt,setQuery:rt,saved:g.savedSearches,prefsStatus:or,t:d,resolvedTheme:Se,glassDisabled:ge,onSave:r=>Re({savedSearches:r})}),e("div",{className:"rd-filter-top"},e(hn,{role:"radiogroup","aria-label":d("organizer.title"),size:"xs",glassDisabled:ge,value:g.filterMode,onValueChange:Pt,options:[{value:"categories",label:d("organizer.filterTypes")},{value:"directories",label:d("organizer.filterDirectories")}]}),e("button",{type:"button",className:"rd-filter-edit",title:d("organizer.edit"),onClick:()=>ot(g.filterMode)},e(n,{name:"edit",size:12}),d("organizer.edit"))),e("div",{className:"rd-chips-wrap"},e("div",{className:"rd-chips",role:"group","aria-label":d("title"),ref:Hr,onWheel:r=>{let c=Hr.current;!c||Math.abs(r.deltaY)<=Math.abs(r.deltaX)||c.scrollWidth>c.clientWidth&&(c.scrollLeft+=r.deltaY,r.preventDefault())}},Ws.map(r=>e("button",{key:r.key,type:"button",className:"rd-chip","aria-pressed":(g.filterMode==="directories"?(Hn||"")===r.key:ka?.key===r.key)?"true":"false",onClick:()=>re(r.key)},r.label,e("span",{className:"rd-chip-n"},String(r.count)))))),e("div",{className:"rd-toolbar-row"},e("select",{className:"rd-select-native","aria-label":d("sort.label"),value:g.sortBy||"newest",onChange:r=>Re({sortBy:r.target.value})},...["newest","oldest","name","size","kind","presented"].map(r=>e("option",{key:r,value:r},d(`sort.${r}`)))),e("select",{className:"rd-select-native","aria-label":d("group.label"),value:g.groupBy||"day",onChange:r=>Re({groupBy:r.target.value})},...["day","kind","directory","none"].map(r=>e("option",{key:r,value:r},d(`group.${r}`)))),Zs?e("span",{className:"rd-match-count"},d("search.matches",{shown:Ye.length,total:Xt.length})):null,e("div",{className:"rd-view-switch",role:"group","aria-label":d("view.list")},e("button",{type:"button",className:"rd-view-btn",title:d("view.list"),"aria-label":d("view.list"),"aria-pressed":Rn==="list",onClick:()=>Re({viewMode:"list"})},e(n,{name:"list",size:12})),e("button",{type:"button",className:"rd-view-btn",title:d("view.compact"),"aria-label":d("view.compact"),"aria-pressed":Rn==="compact",onClick:()=>Re({viewMode:"compact"})},e(n,{name:"compact",size:12})),e("button",{type:"button",className:"rd-view-btn",title:d("view.grid"),"aria-label":d("view.grid"),"aria-pressed":Rn==="grid",onClick:()=>Re({viewMode:"grid"})},e(n,{name:"grid",size:12})))),ye.size>0&&typeof a.attachToChat=="function"?e("div",{className:"rd-context-bar",role:"status"},e("span",{className:"rd-context-bar-label"},e(n,{name:"attach",size:12}),d("attached.count",{n:ye.size})),e("button",{type:"button",className:"rd-link",onClick:()=>{Gs()}},d("attached.clear"))):null,e("div",{className:"rd-selection-slot"},ve?e("div",{className:"rd-select-bar",role:"group","aria-label":d("select")},e("strong",{role:"status"},d("select.count",{n:Ye.filter(r=>Kt.has(r.path)).length})),e("button",{type:"button",className:"rd-link",disabled:ce,title:d("select.all"),onClick:()=>q(new Set(Ye.map(r=>r.path)))},d("select.allShort")),e("button",{type:"button",className:"rd-icon",disabled:ce,title:d("select.cancel"),"aria-label":d("select.cancel"),onClick:uo},e(n,{name:"close",size:13})),e(gt,{variant:"danger",size:"xs",theme:Se,glassDisabled:ge,disabled:ce||!Ye.some(r=>Kt.has(r.path)),onClick:r=>{lo(r.currentTarget),Us()}},ce?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):d("select.trashShort"))):e("div",{className:"rd-select-toggle"},e("span",{className:"rd-select-hint"},d("select.hint")),e("button",{type:"button",className:"rd-link",disabled:ce,onClick:()=>Ae(!0)},d("select"))))),(p.status==="loading"||p.status==="idle")&&Xt.length===0?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,d("loading"))):p.status==="error"?e("div",{className:"rd-status",role:"alert"},e(n,{name:"spark",size:18}),e("span",null,d("error.title")),e("span",{style:{opacity:.7}},p.error||""),e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{ze(!0)}},d("retry"))):Ye.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(n,{name:"spark",size:18})),e("span",{className:"rd-empty-title"},Xt.length===0?d("empty.title"):d("empty.filtered")),e("span",{className:"rd-empty-hint"},Xt.length===0?d("empty.hint"):""),Xt.length===0?e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>ot("directories")},d("organizer.addDirectory")):e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:_s},d("search.resetFilters"))):e("div",{className:"rd-list",role:"list",tabIndex:0,ref:Tt,"data-select-mode":ve,"data-view":Rn,onKeyDown:ei,onScroll:r=>{let c=r.currentTarget;c.scrollHeight-c.scrollTop-c.clientHeight<160&&Mt(m=>Math.min(Ye.length,m+pa))}},Un,st<Ye.length?e("div",{className:"rd-more"},e("span",null,d("more.count",{shown:st,total:Ye.length})),e("button",{className:"rd-link",type:"button",onClick:()=>Mt(r=>r+pa)},d("more"))):null),e("footer",{className:"rd-foot"},e("span",{className:"rd-foot-text"},(p.status==="loading"||p.status==="idle")&&Xt.length===0?d("footer.loading"):[d((sn?.shown??Xt.length)===1?"footer.countOne":"footer.count",{n:sn?.shown??Xt.length}),sn!==null&&sn.roots>0?e("span",{className:"rd-dot",key:"d1"}):null,e("button",{type:"button",key:"roots",className:"rd-root-link",title:d("organizer.edit"),onClick:()=>ot("directories")},d((sn?.roots||0)===1?"footer.rootsOne":"footer.roots",{n:sn?.roots||0}))]),e("button",{type:"button",className:"rd-icon","aria-label":d("palette.open"),title:d("palette.open"),onClick:()=>et(!0)},e(n,{name:"command",size:13})),bo?e("button",{type:"button",className:"rd-icon","aria-label":d("tools.open"),title:d("tools.open"),onClick:()=>br("duplicates")},e(n,{name:"wrench",size:13})):null,e("span",{className:"rd-foot-text"},g.showTime&&p.loadedAt>0?d("footer.updated",{time:Yn(p.loadedAt)}):""))),ti=()=>{if(ut===null)return null;let r=ut.item,c=ut.targets.map(m=>{let x=ut.active===m.sessionId,P=m.accountState==="missing"||m.accountState==="offline",j=Ft!==null&&Ft.sessionId===m.sessionId&&Ft.confirmed===!0,Ue=m.accountState==="missing"?"var(--rd-danger)":m.accountState==="offline"?"#b26a00":hl[m.platform]||Fr.other,ke=[d(`platform.${m.platform}`),d(`kind.${m.kind}`),g.showTime?yn(m.updatedAt,St,$):""].filter(Boolean);return m.accountState==="missing"?ke.push(d("forward.missingTag")):m.accountState==="offline"&&ke.push(d("forward.offlineTag")),e("button",{key:m.sessionId,type:"button",className:"rd-target","data-state":m.accountState,"aria-label":P?`${d("forward.remove")} \u2014 ${m.title||d(`platform.${m.platform}`)}`:void 0,disabled:ut.active!==null||Ft!==null&&Ft.busy===!0,onClick:()=>P?void Hs(m):void $s(m)},e("span",{className:"rd-dot-lg",style:{"--rd-hue":Ue},"aria-hidden":"true"}),e("span",{className:"rd-target-text"},e("span",{className:"rd-target-title"},m.title||d(`platform.${m.platform}`)),e("span",{className:"rd-target-meta"},ke.join(" \xB7 ")),j?e("span",{className:"rd-target-arm"},d("forward.removeConfirm")):null),x?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):P?e(n,{name:"close",size:12}):e(n,{name:"send",size:12}))});return e("div",{className:"rd-sheet",role:"group","aria-label":d("forward.title")},e("div",{className:"rd-sheet-head"},e("button",{className:"rd-icon",type:"button",title:d("close"),"aria-label":d("close"),onClick:io},e(n,{name:"chevronDown",size:15,className:"rd-flip"})),e("span",{className:"rd-sheet-title"},e("span",{className:"rd-sheet-title-text"},d("forward.title")),e("span",{className:"rd-sheet-file",title:r.path},r.name))),e("div",{className:"rd-sheet-body"},ut.phase==="loading"?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,d("forward.loading"))):ut.phase==="error"?e("div",{className:"rd-status",role:"alert"},e(n,{name:"send",size:18}),e("span",null,d("forward.error")),e("span",{className:"rd-error-detail"},ut.error||""),e(gt,{variant:"clear",size:"sm",theme:Se,glassDisabled:ge,onClick:()=>{ga(r)}},d("forward.retry"))):ut.targets.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(n,{name:"send",size:17})),e("span",{className:"rd-empty-hint"},d("forward.empty"))):e("div",{className:"rd-targets"},c),ut.phase==="ready"&&ut.targets.length>0?e("div",{className:"rd-sheet-notes"},e("p",{className:"rd-sheet-hint"},d("forward.hint")),e("p",{className:"rd-sheet-hint"},d("forward.addHint"))):null,ut.phase==="ready"&&ut.error!==null?e("p",{className:"rd-sheet-error",role:"alert"},ut.error):null),e("div",{className:"rd-sheet-foot"},e("button",{className:"rd-link",type:"button",onClick:()=>{Jr(r.path,"copied")}},d("forward.copy"))))};return e("div",{...mo,"data-rd-root":"expanded"},e("style",{key:"rd-style"},jn),e("section",{className:"rd-panel",role:"region","aria-label":d("title"),ref:It,...X?{"data-glass-host":""}:{}},X?e(zn,{material:"clear",tint:Se==="dark"?.56:.66,blur:12,swell:!1,pull:!1,disabled:ge,optics:Gt}):null,X?e("span",{"aria-hidden":"true",className:"rd-panel-shadow"}):null,e("div",{className:"rd-panel-shell"},e("div",{className:"rd-ambient","aria-hidden":"true"}),e("div",{className:"rd-panel-body"},e("header",{className:"rd-head",title:X?d("dragHint"):void 0,onPointerDown:wr,onPointerMove:Ar,onPointerUp:dr,onPointerCancel:dr,onDoubleClick:r=>{X&&!za(r.target,r.currentTarget)&&qr()}},e("button",{className:"rd-mark rd-mark-button",type:"button",ref:Vr,title:d("settings.open"),"aria-label":d("settings.open"),"aria-expanded":Ie,"aria-controls":"rd-settings",onClick:()=>Xe(r=>!r)},e(o,{avatar:g.avatar,size:15})),e("span",{className:"rd-heading"},e("span",{className:"rd-title"},e("span",{className:"rd-title-text"},d("title")),e("span",{className:"rd-count"},String(va.all))),e("span",{className:"rd-sub"},d(sn?.presentPending?"scan.pending":"subtitle"))),ho(!1),e("span",{className:"rd-head-actions"},e("a",{className:"rd-star",href:Sa,target:"_blank",rel:"noopener noreferrer",draggable:!1,title:d("github.star"),"aria-label":d("github.star"),onClick:async r=>{if(!(!a.openProjectRepository&&!a.openExternalLink)){r.preventDefault();try{(a.openProjectRepository?await a.openProjectRepository():await a.openExternalLink(Sa))===!1&&de(d("github.error"))}catch{de(d("github.error"))}}}},e(n,{name:"star",size:14}),e("span",null,e("span",{className:"rd-star-platform"},"GitHub "),"Star")),e("button",{className:"rd-icon rd-lang",type:"button",title:d($==="zh"?"settings.switchEnglish":"settings.switchChinese"),"aria-label":d($==="zh"?"settings.switchEnglish":"settings.switchChinese"),onClick:()=>ar($==="zh"?"en":"zh")},$==="zh"?"EN":"\u4E2D"),typeof y=="function"?e("button",{className:"rd-icon",type:"button",title:d("layoutToggle"),"aria-label":d("layoutToggle"),onClick:()=>y(X?"embedded":"floating")},e(n,{name:"float",size:13})):null,e("button",{className:"rd-icon",type:"button",title:d("refresh"),"aria-label":d("refresh"),"data-spinning":p.refreshing?"true":"false",onClick:()=>{ze(!0)}},e(n,{name:"refresh",size:14})),X?e("button",{className:"rd-icon",type:"button",title:d("collapse"),"aria-label":d("collapse"),onClick:qt},e(n,{name:"chevronDown",size:15})):null)),Ie?Vs():be?e("div",{className:"rd-workbench-grid",style:{"--rd-split-left":`${Math.round(Math.min(.65,Math.max(.24,g.splitRatio||.38))*Math.max(780,A))}px`}},e("div",{className:"rd-workbench-left"},xo),e("button",{type:"button",className:"rd-split-divider",role:"separator","aria-orientation":"vertical","aria-label":d("split.resize"),title:d("split.resize"),onPointerDown:mn,onDoubleClick:()=>Re({splitRatio:.38}),onKeyDown:r=>{r.key==="ArrowLeft"?(r.preventDefault(),Re({splitRatio:Math.max(.24,Math.round(((g.splitRatio||.38)-.03)*100)/100)})):r.key==="ArrowRight"&&(r.preventDefault(),Re({splitRatio:Math.min(.65,Math.round(((g.splitRatio||.38)+.03)*100)/100)}))}}),e("div",{className:"rd-workbench-right","aria-label":d("workbench.inspector")},e(on,{variant:"card",theme:Se,glassDisabled:ge,className:"rd-inspector-surface"},Te!==null?go(Te,{inlineInspector:!0}):e("div",{className:"rd-inspector-empty"},e("span",{className:"rd-inspector-orb","aria-hidden":"true"},e(n,{name:"spark",size:22})),e("h3",{className:"rd-inspector-title"},d("workbench.selectPrompt")),e("p",{className:"rd-inspector-hint"},d("workbench.selectHint")))))):xo,ut!==null?ti():null))),Bt!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(on,{variant:"toast",theme:Se,glassDisabled:ge,className:"rd-toast",role:"status"},e(n,{name:"check",size:13}),Bt)):null,Te!==null&&!be?Ks(Te):null,js(),gn?e(u,{commands:Qs,items:Xt,resolvedTheme:Se,glassDisabled:ge,t:d,onClose:()=>et(!1),onSelectFile:r=>tn(r)}):null,_r!==null?e(w,{initialTab:_r,transport:a,resolvedTheme:Se,glassDisabled:ge,activeLang:$,nowTick:St,t:d,onClose:()=>br(null),onPreviewFile:r=>tn(r),onTrashCopy:r=>ma(r),onUndoDone:()=>{de(d("tools.undoDone")),ze(!0)},onCopy:Jr}):null,Ee!==null?e(z,{initialTab:Ee,items:Xt,transport:a,activeLang:$,resolvedTheme:Se,glassDisabled:ge,t:d,onClose:Dr,onSaved:ft}):null,X&&Te===null&&Ee===null?e("div",{className:"rd-resize-layer",role:"group","aria-label":d("resize.title")},["n","s","w","e","nw","ne","sw","se"].map(r=>e("button",{type:"button",key:r,className:`rd-resize-handle rd-resize-${r}`,"aria-label":`${d("resize.title")} \u2014 ${d(`resize.${r}`)}`,title:d("resize.hint"),onPointerDown:c=>Yr(c,r),onKeyDown:c=>Kr(c,r),onDoubleClick:wt}))):null,e("div",{className:"rd-resize-guard","aria-hidden":"true"}),e("div",{className:"rd-heart-layer","aria-hidden":"true"},Wt.map(r=>e("span",{key:r.id,className:"rd-heart-burst",style:{left:r.x,top:r.y}},[-26,-16,-7,8,18,28,2].map((c,m)=>e("span",{key:m,className:"rd-heart",style:{"--rd-heart-x":`${c}px`,"--rd-heart-y":`${-45-m%3*15}px`,"--rd-heart-delay":`${m*25}ms`,"--rd-heart-rotate":`${c/2}deg`}},e(n,{name:"heart",size:14})))))))}}var wl="rd.recent-deliverables.v1";function ao(t="",e="",n={}){let i=typeof n?.storageKey=="string"&&n.storageKey?n.storageKey:wl,o=Array.isArray(n?.legacyStorageKeys)?n.legacyStorageKeys:[],s=t?t.replace(/\/+$/,""):"",u=b=>`${s}/${b.replace(/^\/+/,"")}`,w=(b={})=>({...e?{"x-rd-token":e}:{},...b});async function z(b,y={}){let M=await fetch(u(b),{credentials:"same-origin",cache:"no-store",...y,headers:w(y.headers||{})}),S=null;try{S=await M.json()}catch{S=null}if(!M.ok){let k=new Error(S?.message||S?.error||`HTTP ${M.status}`);throw k.status=M.status,k.code=S?.error,k.path=S?.path,k}return{response:M,data:S}}async function h(b,y={}){let{data:M}=await z(b,y);return M}function a(){try{let b=window.localStorage.getItem(i);if(b){let y=JSON.parse(b);if(y&&typeof y=="object")return y}for(let y of o){if(!y||y===i)continue;let M=window.localStorage.getItem(y);if(!M)continue;let S=JSON.parse(M);if(S&&typeof S=="object"){try{window.localStorage.setItem(i,JSON.stringify(Qr(S)))}catch{}return S}}}catch{}return null}return{list:({force:b}={})=>h(b?"api/recent-deliverables.list?force=1":"api/recent-deliverables.list"),getFileUrl:b=>`${u("api/recent-deliverables.file")}?path=${encodeURIComponent(b)}${e?`&token=${encodeURIComponent(e)}`:""}`,open:async(b,y="open")=>{let M=`api/recent-deliverables.open?path=${encodeURIComponent(b)}${y==="reveal"?"&action=reveal":""}`,S=await fetch(u(M),{method:"POST",credentials:"same-origin",headers:w()});if(S.status===204||S.ok)return{opened:!0};let k=null;try{k=await S.json()}catch{k=null}let H=new Error(k?.message||k?.error||`HTTP ${S.status}`);throw H.status=S.status,H.code=k?.error,H},deleteOne:(b,y)=>h("api/recent-deliverables.delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:b,token:y})}),deleteBatch:b=>h("api/recent-deliverables.delete-batch",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({files:b})}),rename:(b,y,M)=>h("api/recent-deliverables.rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:b,token:y,name:M})}),getOrganizer:()=>h("api/recent-deliverables.organizer"),saveOrganizer:(b,y)=>h("api/recent-deliverables.organizer",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({preferences:b,revision:y})}),getWeather:()=>h("api/recent-deliverables.weather"),getDiagnostics:()=>h("api/recent-deliverables.diagnostics"),findDuplicates:()=>h("api/recent-deliverables.duplicates"),getHistory:()=>h("api/recent-deliverables.history"),undoRename:b=>h("api/recent-deliverables.undo-rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:b})}),setItemMeta:(b,y)=>h("api/recent-deliverables.meta",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:b,...y})}),fetchText:async(b,{maxBytes:y=2*1024*1024}={})=>{let M=`${u("api/recent-deliverables.file")}?path=${encodeURIComponent(b)}${e?`&token=${encodeURIComponent(e)}`:""}`,S=await fetch(M,{credentials:"same-origin",cache:"no-store",headers:w({range:`bytes=0-${Math.max(1,y-1)}`})});if(!S.ok&&S.status!==206)throw new Error(`HTTP ${S.status}`);let k=await S.text(),H=S.headers.get("content-range"),I=H?Number.parseInt(H.split("/")[1]||"0",10):k.length;return{text:k,truncated:Number.isFinite(I)&&I>y}},async loadUiPrefs(){let b=a();try{let{response:y,data:M}=await z("api/recent-deliverables.prefs");if(y?.headers?.get?.("x-rd-prefs-initialized")==="0"&&b!==null){let H=Qr(b);try{await h("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(H)})}catch{}return H}let k=Qr({...b||{},...M||{}});try{window.localStorage.setItem(i,JSON.stringify(k))}catch{}return k}catch{return Qr(b)}},async saveUiPrefs(b){let y=!1;try{let M=Qr(a());window.localStorage.setItem(i,JSON.stringify({...M,...b})),y=!0}catch{y=!1}try{return await h("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)}),!0}catch{return y}}}}var Rs="/api/dsh-im-connect/channels",Ps="/api/dsh-im-connect/sessions/remove",vl=["weixin","wecom","qq","feishu","lark","dingtalk","telegram","discord","slack"];function As(t){let e=new Map;for(let i of Array.isArray(t?.channels)?t.channels:[])for(let o of Array.isArray(i?.accounts)?i.accounts:[])o===null||typeof o!="object"||typeof o.id!="string"||e.set(o.id,{name:typeof o.name=="string"?o.name:"",connected:o.connected===!0,status:typeof o.status=="string"?o.status:""});let n=[];for(let i of Array.isArray(t?.groups)?t.groups:[]){let o=typeof i?.id=="string"?i.id:"";if(vl.includes(o))for(let s of Array.isArray(i?.sessions)?i.sessions:[]){if(s===null||typeof s!="object"||typeof s.sessionId!="string"||s.sessionId.length===0||s.muted===!0||s.detached===!0)continue;let u=typeof s.channel=="string"?s.channel:"",w=u===""?void 0:e.get(u);n.push({sessionId:s.sessionId,platform:o,kind:s.kind==="group"?"group":"dm",title:typeof s.title=="string"?s.title.trim():"",updatedAt:typeof s.updatedAt=="string"&&Date.parse(s.updatedAt)||0,channelId:u,accountName:w===void 0?"":w.name,accountStatus:w===void 0?"":w.status,accountState:u===""||w===void 0?u===""?"unknown":"missing":w.connected===!0?"connected":"offline"})}}return n.sort((i,o)=>o.updatedAt-i.updatedAt),n}function Ds(t,e="zh"){let n=JSON.stringify(t);return e==="zh"?`\u3010\u8F6C\u53D1\u6210\u54C1\u3011\u628A\u8FD9\u4E2A\u5DF2\u7ECF\u5B58\u5728\u7684\u6587\u4EF6\u53D1\u9001\u5230\u672C\u5BF9\u8BDD\uFF1A
\u53EA\u8C03\u7528 present \u5DE5\u5177\uFF0C\u53C2\u6570\u4E3A {"files":[{"path":${n},"description":"\u8F6C\u53D1\u6210\u54C1"}]}\u3002
\u4E0D\u8981\u4FEE\u6539\u3001\u79FB\u52A8\u6216\u65B0\u5EFA\u4EFB\u4F55\u6587\u4EF6\uFF1B\u5B8C\u6210\u540E\u53EA\u56DE\u590D\u4E00\u53E5\u300C\u5DF2\u53D1\u9001\u300D\u3002
\u6587\u4EF6\uFF1A${t}`:`[Forward deliverable] Send this existing file into this conversation:
Call only the present tool with {"files":[{"path":${n},"description":"Forwarded deliverable"}]}.
Do not modify, move, or create any file; reply with a short "sent".
File: ${t}`}var Fs="recent-deliverables",yl="rd.recent-deliverables.v1",kl=["dsh.recent-deliverables.v1"],Os="data-ds-dark-theme",ur={context:null,sessionRemote:null,locale:null,hostLocale:"",themeService:null,hostTheme:void 0},oo=new Set,Is=()=>{for(let t of[...oo])try{t()}catch{}};function Ml(){return vn(ur.hostLocale||void 0)}function Sl(){try{let t=ur.themeService?.getSnapshot?.()?.active?.colorScheme;if(t==="dark"||t==="light")return t}catch{}if(typeof document<"u"&&document.body)return document.body.hasAttribute(Os)?"dark":"light"}function fa(){let t=Sl();t!==ur.hostTheme&&(ur.hostTheme=t,Is())}function Cl(t,e){let n=ur.locale;if(!(n===null||typeof n.bind!="function"))try{let i=n.bind(Fs)(t,e);return typeof i=="string"&&i!==t?i:void 0}catch{return}}async function Bs(t){try{return await t.json()}catch{return null}}function zl(){return{...ao("","",{storageKey:yl,legacyStorageKeys:kl}),async listForwardTargets(){let e=await fetch(Rs,{credentials:"same-origin",cache:"no-store"});if(e.status===404)throw new Error(Yt(Ml(),"forward.unavailable"));if(!e.ok)throw new Error(`HTTP ${e.status}`);let n=await Bs(e);if(n?.ok!==!0)throw new Error(typeof n?.error=="string"?n.error:"not-ok");return As(n)},async sendForward(e,n,i){let o=i==="en"?"en":"zh";if(n.accountState==="missing")throw new Error(Yt(o,"forward.accountMissing"));if(n.accountState==="offline")throw new Error(Yt(o,"forward.accountOffline"));let s=ur.context,u=ur.sessionRemote??(typeof s?.get=="function"?s.get("remote.session")??s.get("remote")?.session:void 0)??null;if(u==null||typeof u.prompt!="function")throw new Error(Yt(o,"forward.unavailable"));let w=`recent-deliverables-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;await u.prompt({requestId:w,sessionId:n.sessionId,mode:"queue",content:[{type:"text",text:Ds(e.path,o)}]},new AbortController().signal)},async removeForwardTarget(e){let n=await fetch(Ps,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json","x-dsh-im-connect-client":"1"},body:JSON.stringify({sessionId:e})});if(!n.ok)throw new Error(`HTTP ${n.status}`);let i=await Bs(n);if(i?.ok!==!0)throw new Error(typeof i?.error=="string"?i.error:"not-ok")}}}var El=no($n.default),Tl=zl();function Nl(){let[,t]=$n.default.useReducer(e=>e+1,0);return $n.default.useEffect(()=>(oo.add(t),()=>{oo.delete(t)}),[]),$n.default.createElement(El,{transport:Tl,layout:"floating",hostName:"dsh",hostLocale:ur.hostLocale||void 0,theme:ur.hostTheme,translateOverride:Cl})}var Ll=["slots"];function Rl(t){if(ur.context=t,t.inject(["remote"],e=>{let n=e.remote?.session;n!=null&&(ur.sessionRemote=n)}),t.inject(["remote.session"],e=>{let n=e["remote.session"];n!=null&&(ur.sessionRemote=n)}),t.inject(["locale"],e=>{let n=e.locale;ur.locale=n;let i=()=>{try{ur.hostLocale=String(n.getSnapshot?.().active||"")}catch{ur.hostLocale=""}Is()};e.effect(()=>n.subscribe(i),"recent-deliverables: locale sync"),e.effect(()=>{try{return n.register(Fs,wn)}catch{return()=>{}}},"recent-deliverables: dictionaries"),i()}),t.inject(["theme"],e=>{ur.themeService=e.theme;try{let n=e.theme?.subscribe?.(fa);typeof n=="function"&&e.effect(()=>n,"recent-deliverables: theme sync")}catch{}fa()}),typeof document<"u"&&document.body&&typeof MutationObserver=="function"){let e=new MutationObserver(fa);e.observe(document.body,{attributes:!0,attributeFilter:[Os]}),t.effect(()=>()=>e.disconnect(),"recent-deliverables: theme observer")}fa(),t.slots.inject("shell.overlay",()=>t.slots.register({name:"shell.overlay",id:"recent-deliverables",order:25},Nl))}

return module.exports;}})
