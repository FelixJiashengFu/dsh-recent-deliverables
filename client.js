window.__ModuleLoader__.load({id:'dsh-recent-deliverables',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var Ys=Object.create;var Wn=Object.defineProperty;var Ks=Object.getOwnPropertyDescriptor;var Js=Object.getOwnPropertyNames;var Zs=Object.getPrototypeOf,Qs=Object.prototype.hasOwnProperty;var ei=(t,e)=>{for(var n in e)Wn(t,n,{get:e[n],enumerable:!0})},fo=(t,e,n,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Js(e))!Qs.call(t,a)&&a!==n&&Wn(t,a,{get:()=>e[a],enumerable:!(o=Ks(e,a))||o.enumerable});return t};var ho=(t,e,n)=>(n=t!=null?Ys(Zs(t)):{},fo(e||!t||!t.__esModule?Wn(n,"default",{value:t,enumerable:!0}):n,t)),ti=t=>fo(Wn({},"__esModule",{value:!0}),t);var fl={};ei(fl,{apply:()=>pl,inject:()=>ul});module.exports=ti(fl);var $n=ho(require("react"),1);var go=["\u{1F431}","\u{1F436}","\u{1F430}","\u{1F98A}","\u{1F43C}","\u{1F916}","\u{1F984}","\u{1F438}"];var _n=["image/png","image/jpeg","image/webp","image/gif"],Pn={pdf:"PDF",web:"HTML",doc:"DOC",sheet:"XLS",slide:"PPT",image:"IMG",text:"TXT",media:"AV",archive:"ZIP",other:"FILE"},Ar={pdf:"#e05a3f",web:"#3291ff",doc:"#4f7df3",sheet:"#2da468",slide:"#d9822b",image:"#8f67e8",text:"#6d7482",media:"#d14d8b",archive:"#9d8052",other:"#7e8592"},Xn=["pdf","web","doc","sheet","slide","image","text","media","archive","other"],xn={en:{"organizer.title":"Categories & folders","organizer.subtitle":"Automatically collected. Personally organized.","organizer.categories":"Categories","organizer.directories":"Folders","organizer.edit":"Edit categories and folders","organizer.autoOn":"Auto discovery on","organizer.loading":"Reading organizer settings\u2026","organizer.loadError":"Could not read organizer settings. Try again.","organizer.autoCategories":"Automatic types, with your own rules","organizer.categoryHint":"Files are grouped by type. Categories appear when they contain files. Rename, reorder or hide them, or add your own rules.","organizer.categoryName":"Category name","organizer.showCategory":"Show category","organizer.show":"Show","organizer.automatic":"Auto detected","organizer.custom":"Custom rule","organizer.up":"Move up","organizer.down":"Move down","organizer.extensions":"Extensions (comma separated)","organizer.contains":"Filename contains","organizer.removeCategory":"Remove this category rule","organizer.newCategory":"My PDFs","organizer.addCategory":"Add a custom category","organizer.autoDirectories":"Workspaces and session folders, discovered","organizer.directoryHint":"Follows discovered workspaces and folders automatically. Set display names, change the order, pause collection or add a folder.","organizer.directoryName":"Folder display name","organizer.manual":"Manually added","organizer.unavailable":"Unavailable for now","organizer.parentDisabled":"Parent folder is paused","organizer.collect":"Collect","organizer.removeDirectory":"Remove from collection","organizer.noDirectories":"No folders discovered yet. You can add one.","organizer.addDirectory":"Add a folder to collect","organizer.directoryPath":"Absolute folder path on this computer","organizer.directoryPlaceholder":"For example /Users/you/Projects or C:\\Projects","organizer.add":"Add","organizer.filesSafe":"These settings change collection and display names. Your original files and folders stay in place.","organizer.conflict":"Settings changed elsewhere. Reload them before saving your edits.","organizer.directoryError":"Could not read folder: {path}. Check the path and access permissions.","organizer.ruleError":"Enter a category name and at least one extension or filename keyword.","organizer.saveError":"Could not save. Your edits are still here. Try again.","organizer.reload":"Reload settings","organizer.saving":"Saving\u2026","organizer.unsaved":"Unsaved changes","organizer.autoHint":"Auto discovery stays on","organizer.reset":"Reset to automatic","organizer.cancel":"Cancel","organizer.save":"Save settings","organizer.saved":"Categories and folders updated","organizer.allDirectories":"All folders","organizer.filterTypes":"By category","organizer.filterDirectories":"By folder","resize.title":"Resize panel","resize.hint":"Drag any edge or corner \xB7 arrow keys adjust \xB7 double-click or Home resets size","resize.reset":"Reset panel size","resize.settings":"Panel size","resize.settingsHint":"Drag all four edges or corners. Size is saved on this device.","resize.n":"Top edge","resize.s":"Bottom edge","resize.w":"Left edge","resize.e":"Right edge","resize.nw":"Top-left corner","resize.ne":"Top-right corner","resize.sw":"Bottom-left corner","resize.se":"Bottom-right corner","settings.clock":"Current local time","settings.clockShow":"Show clock","settings.clockHide":"Hide clock","settings.clockHint":"Uses this computer\u2019s timezone. Works offline; independent from file times.","settings.weather":"Automatic weather","settings.weatherShow":"Show weather","settings.weatherHide":"Hide weather","settings.weatherHint":"Estimates this computer\u2019s city from its public IP using ipapi.co, then queries Open-Meteo. No precise device location or file data is sent.","weather.loading":"Finding nearby weather\u2026","weather.unavailable":"Weather is unavailable for now","weather.stale":"previous weather \xB7 refresh unavailable","weather.retry":"Retry weather","weather.auto":"Automatic city","clock.label":"Current time","weather.clear":"Clear","weather.partly":"Partly cloudy","weather.cloudy":"Overcast","weather.fog":"Fog","weather.drizzle":"Drizzle","weather.rain":"Rain","weather.freezing":"Freezing rain","weather.snow":"Snow","weather.showers":"Showers","weather.thunder":"Thunderstorm","weather.unknown":"Weather unavailable","select.allShort":"All","select.trashShort":"Move to trash",select:"Select files","select.cancel":"Cancel selection","select.row":"Select \u2014 {name}","select.count":"{n} selected","select.hint":"Hold the bin and drag down to select files","select.all":"Select all results","select.delete":"Move {n} to trash","select.done":"Moved {n} files to trash","select.partial":"Moved {n}; {failed} could not be moved. Refresh and try again.",rename:"Rename","rename.hint":"Click the name to rename \xB7 Enter to save \xB7 Esc to cancel","rename.input":"New filename \u2014 {name}","rename.done":"Filename updated","rename.exists":"That name already exists. Choose another name.","rename.invalid":"Enter a valid filename with an extension, without path separators.","rename.failed":"Could not rename: {message}","settings.time":"File times","settings.timeShow":"Show times","settings.timeHide":"Hide times","settings.timeHint":"Hide dates and timestamps for a cleaner list.",delete:"Move to trash","delete.busy":"Moving to trash\u2026","delete.done":"Moved to trash \u2661","delete.failed":"Could not move to trash: {message}","delete.changed":"This file changed. Refresh and try again.","delete.missing":"This file is already gone.",more:"Show more","more.count":"Showing {shown} of {total} files","scan.pending":"Collecting all files\u2026","settings.title":"Appearance & language","settings.open":"Customize character and language","settings.back":"Back to files","settings.language":"Language / \u8BED\u8A00","settings.auto":"Follow Host","settings.character":"Your character","settings.characterHint":"Choose a character, enter an emoji, or use your own cartoon image.","settings.default":"Original icon","settings.custom":"Custom emoji or text","settings.customPlaceholder":"For example: \u{1F42F}","settings.upload":"Choose an image","settings.uploadHint":"PNG, JPG, WebP or GIF \xB7 up to 2 MB \xB7 stored locally","settings.reset":"Reset character","settings.imageTooLarge":"Choose an image smaller than 2 MB.","settings.imageInvalid":"This image could not be read. Try PNG, JPG, WebP or GIF.","settings.notSaved":"Applied for now, but settings could not be saved.","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"Click outside to collapse into a capsule.","settings.uploading":"Reading image\u2026",title:"Deliverables",subtitle:"Files you produced most recently",search:"Search files","search.clear":"Clear search","settings.theme":"Theme","settings.themeAuto":"Follow Host","settings.themeLight":"Light","settings.themeDark":"Dark","settings.glass":"Glass material","settings.glassLiquid":"Liquid Glass","settings.glassFrosted":"Frosted","settings.glassHint":"Liquid Glass renders live WebGL2 optical refraction and spring physics, or switches cleanly to lightweight frosted glass.","attached.count":"{n} attached to chat","attached.clear":"Clear","attached.toggle":"Attach / detach from chat context","ask.summarize":"Summarize","ask.review":"Review","ask.newChat":"New chat","ask.sentNewChat":"Started a new background conversation","workbench.selectPrompt":"Select a deliverable to preview","workbench.selectHint":"Click any PDF, webpage, image, or text file on the left to inspect it in full Liquid Glass clarity.","workbench.inspector":"Preview & Actions","filter.all":"All","filter.present":"Delivered","kind.pdf":"PDF","kind.web":"Web page","kind.doc":"Document","kind.sheet":"Spreadsheet","kind.slide":"Slides","kind.image":"Image","kind.text":"Text","kind.media":"Media","kind.archive":"Archive","kind.other":"File","origin.present":"Delivered","origin.file":"File","empty.title":"No deliverables yet","empty.hint":"Files your agent writes into a workspace show up here.","empty.filtered":"Nothing matches this filter.",loading:"Collecting deliverables\u2026","error.title":"Could not load deliverables",retry:"Retry",refresh:"Refresh",collapse:"Collapse",expand:"Show deliverables",preview:"Preview",open:"Open in default app",reveal:"Reveal in file manager",openInHost:"Open in Antigravity",attachToChat:"Attach to chat context",askAgent:"Ask agent about this file",attachedToChat:"Attached to next chat message",sentToAgent:"Sent to conversation",newTab:"Open in a new tab",copyPath:"Copy path",copied:"Path copied",copyText:"Copy text",copiedText:"Text copied",previewLoading:"Loading preview\u2026",previewTooLarge:"This file ({size}) is too large for inline preview. Open it with the host or system app.",previewCode:"Source",previewRendered:"Rendered",close:"Close",noPreview:"This file type has no inline preview. Open it in its own app instead.","toast.openFailed":"Could not open: {message}","toast.desktopUnavailable":"This environment cannot open files on the desktop","toast.notFound":"The file is no longer there","day.today":"Today","day.yesterday":"Yesterday","day.daysAgo":"{n} days ago","time.justNow":"just now","time.minutesAgo":"{n} min ago","footer.count":"{n} files","footer.roots":"{n} folders","footer.updated":"updated {time}","footer.loading":"scanning\u2026",dragHint:"Drag to move \xB7 double-click to reset",layoutToggle:"Switch floating / embedded view",forward:"Forward to IM Assistant","forward.title":"Forward to IM Assistant","forward.pick":"Pick a chat","forward.loading":"Reading IM chats\u2026","forward.error":"Could not read the IM Assistant","forward.empty":"No IM chat is bound yet. Add an account in Settings \u2192 IM Assistant and send it one message first.","forward.hint":"The IM Assistant delivers this file into the chat you pick.","forward.queued":"Handed to the IM Assistant: {title}","forward.copy":"Copy file path","forward.unavailable":"The IM Assistant is not reachable from this page","forward.retry":"Retry","forward.missingTag":"assistant removed","forward.offlineTag":"not connected","forward.remove":"Remove chat","forward.removeConfirm":"Click again to remove","forward.removed":"Chat removed from the IM list","forward.removeFailed":"Could not remove: {message}","forward.accountMissing":"That assistant was removed. Re-add it in Settings \u2192 IM Assistant first.","forward.accountOffline":"That assistant is not connected. Fix it in Settings \u2192 IM Assistant first.","forward.addHint":"New chats appear only after you message the assistant there.","kind.dm":"Direct message","kind.group":"Group","platform.weixin":"WeChat","platform.wecom":"WeCom","platform.qq":"QQ","platform.feishu":"Feishu","platform.lark":"Lark","platform.dingtalk":"DingTalk","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack","filter.pinned":"Pinned","filter.allDirs":"All folders","group.pinned":"Pinned",pin:"Pin",unpin:"Unpin","pinned.done":"Pinned to top","unpinned.done":"Unpinned","sort.label":"Sort","sort.newest":"Newest","sort.oldest":"Oldest","sort.name":"Name A\u2013Z","sort.size":"Largest","sort.kind":"Type","sort.presented":"Delivered first","group.label":"Group","group.day":"Day","group.kind":"Type","group.directory":"Folder","group.none":"None","view.list":"List","view.compact":"Compact","view.grid":"Grid","search.placeholder":"Search\u2026 (ext:pdf is:pinned >1mb)","search.matches":"{shown} of {total}","search.resetFilters":"Clear search & filters","preview.table":"Table","preview.tree":"Tree","preview.prev":"Previous file","preview.next":"Next file","preview.zoomIn":"Zoom in","preview.zoomOut":"Zoom out","preview.zoomFit":"Fit","preview.truncated":"showing first 500 rows","menu.more":"More actions","menu.copyName":"Copy filename","menu.copyMarkdown":"Copy Markdown link",copiedName:"Filename copied",copiedMarkdown:"Markdown link copied","meta.tags":"Tags","meta.tagsPlaceholder":"Add tag, Enter","meta.note":"Note","meta.notePlaceholder":"Add a short note for this deliverable\u2026","meta.save":"Save note","meta.saved":"Metadata saved","palette.title":"Command Palette","palette.placeholder":"Jump to file or run a command\u2026","palette.open":"Commands (\u2318K)","palette.empty":"No matching files or commands","palette.sectionActions":"Commands","palette.sectionFiles":"Files","palette.toggleTheme":"Cycle theme (Auto / Light / Dark)","palette.toggleGlass":"Toggle Liquid / Frosted glass","palette.toggleLang":"Switch language (EN / \u4E2D\u6587)","palette.openOrganizer":"Edit categories & folders","palette.openSettings":"Open appearance & settings","palette.openTools":"Duplicates, History & Diagnostics","palette.refresh":"Force refresh file list","tools.title":"Workspace Tools","tools.subtitle":"Find duplicates, undo renames, and inspect health","tools.open":"Tools & Diagnostics","tools.duplicates":"Duplicates","tools.history":"History","tools.diagnostics":"Diagnostics","tools.scanDup":"Scan duplicates","tools.dupEmpty":"No exact duplicate files detected.","tools.dupSummary":"{groups} duplicate groups \xB7 {waste} reclaimable","tools.dupSummaryOne":"{groups} duplicate group \xB7 {waste} reclaimable","tools.keep":"Keep","tools.keepHint":"Prefers pinned, delivered & original names","tools.trashDup":"Trash copy","footer.countOne":"{n} file","footer.rootsOne":"{n} folder","palette.hint":"\u2191\u2193 Navigate \xB7 Enter Open \xB7 Esc Close","tools.historyEmpty":"No recent rename or trash events yet.","tools.undo":"Undo","tools.undone":"Undone","tools.undoDone":"Filename restored","tools.renamed":"Renamed","tools.trashed":"Trashed","tools.copyDiag":"Copy diagnostics JSON","tools.diagCopied":"Diagnostics copied","tools.trashBackend":"Trash backend","tools.rootsOk":"Tracked roots","tools.stores":"Data stores","organizer.discardConfirm":"Discard unsaved category and folder changes?","split.resize":"Resize preview split","select.hiddenCleared":"Cleared {n} off-filter selections so hidden files are never trashed","error.connect":"Could not connect to host","delete.confirmBatch":"Move {n} visible files to the OS trash? (Recoverable)"},zh:{"organizer.title":"\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.subtitle":"\u81EA\u52A8\u6536\u96C6\uFF0C\u4E5F\u6309\u4F60\u7684\u4E60\u60EF\u6574\u7406","organizer.categories":"\u5206\u7C7B","organizer.directories":"\u76EE\u5F55","organizer.edit":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.autoOn":"\u81EA\u52A8\u8BC6\u522B\u4E2D","organizer.loading":"\u6B63\u5728\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u2026","organizer.loadError":"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.autoCategories":"\u7C7B\u578B\u81EA\u52A8\u5F52\u7C7B\uFF0C\u89C4\u5219\u7531\u4F60\u8865\u5145","organizer.categoryHint":"\u65B0\u6587\u4EF6\u81EA\u52A8\u6309\u7C7B\u578B\u5F52\u7C7B\u3002\u6709\u6587\u4EF6\u7684\u5206\u7C7B\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1B\u4F60\u53EF\u4EE5\u6539\u540D\u3001\u6392\u5E8F\u3001\u9690\u85CF\uFF0C\u4E5F\u53EF\u4EE5\u6DFB\u52A0\u81EA\u5DF1\u7684\u89C4\u5219\u3002","organizer.categoryName":"\u5206\u7C7B\u540D\u79F0","organizer.showCategory":"\u663E\u793A\u5206\u7C7B","organizer.show":"\u663E\u793A","organizer.automatic":"\u81EA\u52A8\u8BC6\u522B","organizer.custom":"\u81EA\u5B9A\u4E49\u89C4\u5219","organizer.up":"\u4E0A\u79FB","organizer.down":"\u4E0B\u79FB","organizer.extensions":"\u6269\u5C55\u540D\uFF08\u9017\u53F7\u5206\u9694\uFF09","organizer.contains":"\u6587\u4EF6\u540D\u5305\u542B","organizer.removeCategory":"\u79FB\u9664\u8FD9\u6761\u5206\u7C7B\u89C4\u5219","organizer.newCategory":"\u6211\u7684 PDF","organizer.addCategory":"\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5206\u7C7B","organizer.autoDirectories":"\u81EA\u52A8\u53D1\u73B0\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u76EE\u5F55","organizer.directoryHint":"\u81EA\u52A8\u8DDF\u968F\u5DE5\u4F5C\u533A\u548C\u5DF2\u8BB0\u5F55\u76EE\u5F55\u3002\u4F60\u53EF\u4EE5\u6539\u663E\u793A\u540D\u79F0\u3001\u8C03\u6574\u987A\u5E8F\u3001\u6682\u505C\u6536\u96C6\uFF0C\u6216\u8865\u5145\u4E00\u4E2A\u76EE\u5F55\u3002","organizer.directoryName":"\u76EE\u5F55\u663E\u793A\u540D\u79F0","organizer.manual":"\u624B\u52A8\u6DFB\u52A0","organizer.unavailable":"\u6682\u65F6\u4E0D\u53EF\u7528","organizer.parentDisabled":"\u4E0A\u7EA7\u76EE\u5F55\u5DF2\u6682\u505C\u6536\u96C6","organizer.collect":"\u6536\u96C6","organizer.removeDirectory":"\u79FB\u51FA\u6536\u96C6\u8303\u56F4","organizer.noDirectories":"\u8FD8\u6CA1\u6709\u53D1\u73B0\u76EE\u5F55\uFF0C\u53EF\u4EE5\u5148\u6DFB\u52A0\u4E00\u4E2A\u3002","organizer.addDirectory":"\u8865\u5145\u6536\u96C6\u76EE\u5F55","organizer.directoryPath":"\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84","organizer.directoryPlaceholder":"\u4F8B\u5982 /Users/\u4F60/\u9879\u76EE \u6216 C:\\\u9879\u76EE","organizer.add":"\u6DFB\u52A0","organizer.filesSafe":"\u8FD9\u91CC\u53EA\u8C03\u6574\u9762\u677F\u7684\u6536\u96C6\u8303\u56F4\u548C\u663E\u793A\u540D\u79F0\uFF0C\u539F\u6587\u4EF6\u4E0E\u76EE\u5F55\u4FDD\u6301\u539F\u6837\u3002","organizer.conflict":"\u8BBE\u7F6E\u5DF2\u5728\u53E6\u4E00\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF0C\u518D\u4FDD\u5B58\u4F60\u7684\u4FEE\u6539\u3002","organizer.directoryError":"\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\uFF1A{path}\u3002\u8BF7\u68C0\u67E5\u8DEF\u5F84\u548C\u8BBF\u95EE\u6743\u9650\u3002","organizer.ruleError":"\u8BF7\u586B\u5199\u5206\u7C7B\u540D\u79F0\uFF0C\u4EE5\u53CA\u6269\u5C55\u540D\u6216\u6587\u4EF6\u540D\u5173\u952E\u8BCD\u3002","organizer.saveError":"\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\uFF0C\u4FEE\u6539\u4ECD\u5728\u8FD9\u91CC\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.reload":"\u91CD\u65B0\u8BFB\u53D6","organizer.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","organizer.unsaved":"\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","organizer.autoHint":"\u81EA\u52A8\u8BC6\u522B\u6301\u7EED\u5F00\u542F","organizer.reset":"\u6062\u590D\u81EA\u52A8\u8BBE\u7F6E","organizer.cancel":"\u53D6\u6D88","organizer.save":"\u4FDD\u5B58\u8BBE\u7F6E","organizer.saved":"\u5206\u7C7B\u4E0E\u76EE\u5F55\u5DF2\u66F4\u65B0","organizer.allDirectories":"\u5168\u90E8\u76EE\u5F55","organizer.filterTypes":"\u6309\u5206\u7C7B","organizer.filterDirectories":"\u6309\u76EE\u5F55","resize.title":"\u8C03\u6574\u6D6E\u7A97\u5927\u5C0F","resize.hint":"\u62D6\u52A8\u8FB9\u7F18\u6216\u89D2\u843D\u8C03\u6574 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u6216 Home \u6062\u590D\u5C3A\u5BF8","resize.reset":"\u6062\u590D\u9ED8\u8BA4\u5927\u5C0F","resize.settings":"\u6D6E\u7A97\u5927\u5C0F","resize.settingsHint":"\u56DB\u8FB9\u548C\u56DB\u89D2\u90FD\u53EF\u4EE5\u62D6\u52A8\uFF0C\u5BBD\u9AD8\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002","resize.n":"\u4E0A\u8FB9","resize.s":"\u4E0B\u8FB9","resize.w":"\u5DE6\u8FB9","resize.e":"\u53F3\u8FB9","resize.nw":"\u5DE6\u4E0A\u89D2","resize.ne":"\u53F3\u4E0A\u89D2","resize.sw":"\u5DE6\u4E0B\u89D2","resize.se":"\u53F3\u4E0B\u89D2","settings.clock":"\u5F53\u524D\u6240\u5728\u5730\u65F6\u95F4","settings.clockShow":"\u663E\u793A\u65F6\u949F","settings.clockHide":"\u4E0D\u663E\u793A\u65F6\u949F","settings.clockHint":"\u8DDF\u968F\u8FD9\u53F0\u7535\u8111\u7684\u65F6\u533A\uFF0C\u79BB\u7EBF\u4E5F\u53EF\u663E\u793A\uFF0C\u4E0E\u6587\u4EF6\u65F6\u95F4\u5206\u5F00\u8BBE\u7F6E\u3002","settings.weather":"\u81EA\u52A8\u5929\u6C14","settings.weatherShow":"\u663E\u793A\u5929\u6C14","settings.weatherHide":"\u4E0D\u663E\u793A\u5929\u6C14","settings.weatherHint":"\u901A\u8FC7 ipapi.co \u6309\u672C\u673A\u516C\u7F51 IP \u4F30\u7B97\u57CE\u5E02\uFF0C\u518D\u5411 Open-Meteo \u67E5\u8BE2\u5929\u6C14\uFF1B\u4E0D\u8BFB\u53D6\u7CBE\u786E\u5B9A\u4F4D\uFF0C\u4E0D\u53D1\u9001\u6587\u4EF6\u6570\u636E\u3002","weather.loading":"\u6B63\u5728\u8BC6\u522B\u9644\u8FD1\u5929\u6C14\u2026","weather.unavailable":"\u5929\u6C14\u6682\u65F6\u4E0D\u53EF\u7528","weather.stale":"\u4E0A\u6B21\u5929\u6C14\uFF0C\u6682\u65F6\u65E0\u6CD5\u66F4\u65B0","weather.retry":"\u91CD\u8BD5\u5929\u6C14","weather.auto":"\u81EA\u52A8\u8BC6\u522B\u57CE\u5E02","clock.label":"\u5F53\u524D\u65F6\u95F4","weather.clear":"\u6674","weather.partly":"\u591A\u4E91","weather.cloudy":"\u9634","weather.fog":"\u96FE","weather.drizzle":"\u6BDB\u6BDB\u96E8","weather.rain":"\u96E8","weather.freezing":"\u51BB\u96E8","weather.snow":"\u96EA","weather.showers":"\u9635\u96E8","weather.thunder":"\u96F7\u96E8","weather.unknown":"\u5929\u6C14\u672A\u77E5","select.allShort":"\u5168\u9009","select.trashShort":"\u79FB\u5230\u5E9F\u7EB8\u7BD3",select:"\u591A\u9009","select.cancel":"\u53D6\u6D88\u9009\u62E9","select.row":"\u9009\u62E9 \u2014 {name}","select.count":"\u5DF2\u9009 {n} \u4E2A","select.hint":"\u6309\u4F4F\u5C0F\u5783\u573E\u6876\u5411\u4E0B\u62D6\u52A8\uFF0C\u5373\u53EF\u8FDE\u7EED\u9009\u62E9","select.all":"\u5168\u9009\u5F53\u524D\u7ED3\u679C","select.delete":"\u5C06 {n} \u4E2A\u79FB\u5230\u5E9F\u7EB8\u7BD3","select.done":"\u5DF2\u5C06 {n} \u4E2A\u6587\u4EF6\u6536\u8FDB\u5E9F\u7EB8\u7BD3","select.partial":"\u5DF2\u79FB\u8D70 {n} \u4E2A\uFF0C\u53E6\u6709 {failed} \u4E2A\u672A\u6210\u529F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002",rename:"\u91CD\u547D\u540D","rename.hint":"\u70B9\u6587\u4EF6\u540D\u91CD\u547D\u540D \xB7 Enter \u4FDD\u5B58 \xB7 Esc \u53D6\u6D88","rename.input":"\u65B0\u6587\u4EF6\u540D \u2014 {name}","rename.done":"\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","rename.exists":"\u5DF2\u6709\u540C\u540D\u6587\u4EF6\uFF0C\u8BF7\u6362\u4E00\u4E2A\u540D\u5B57\u3002","rename.invalid":"\u8BF7\u8F93\u5165\u6709\u6548\u6587\u4EF6\u540D\uFF0C\u4FDD\u7559\u6269\u5C55\u540D\uFF0C\u4E0D\u8981\u5305\u542B\u8DEF\u5F84\u5206\u9694\u7B26\u3002","rename.failed":"\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}","settings.time":"\u6587\u4EF6\u65F6\u95F4","settings.timeShow":"\u663E\u793A\u65F6\u95F4","settings.timeHide":"\u4E0D\u663E\u793A\u65F6\u95F4","settings.timeHint":"\u9690\u85CF\u65E5\u671F\u3001\u76F8\u5BF9\u65F6\u95F4\u548C\u66F4\u65B0\u65F6\u95F4\uFF0C\u8BA9\u5217\u8868\u66F4\u6E05\u723D\u3002",delete:"\u79FB\u5230\u5E9F\u7EB8\u7BD3","delete.busy":"\u6B63\u5728\u6536\u8FDB\u5E9F\u7EB8\u7BD3\u2026","delete.done":"\u5DF2\u6536\u8FDB\u5E9F\u7EB8\u7BD3 \u2661","delete.failed":"\u79FB\u5230\u5E9F\u7EB8\u7BD3\u5931\u8D25\uFF1A{message}","delete.changed":"\u6587\u4EF6\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u8BD5\u3002","delete.missing":"\u8FD9\u4E2A\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86\u3002",more:"\u7EE7\u7EED\u663E\u793A","more.count":"\u5DF2\u663E\u793A {shown} / {total} \u4E2A\u6587\u4EF6","scan.pending":"\u6B63\u5728\u6536\u96C6\u5168\u90E8\u6587\u4EF6\u2026","settings.title":"\u5916\u89C2\u4E0E\u8BED\u8A00","settings.open":"\u81EA\u5B9A\u4E49\u5361\u901A\u5F62\u8C61\u4E0E\u8BED\u8A00","settings.back":"\u8FD4\u56DE\u6587\u4EF6","settings.language":"\u8BED\u8A00 / Language","settings.auto":"\u8DDF\u968F\u5BBF\u4E3B","settings.character":"\u6211\u7684\u5361\u901A\u5F62\u8C61","settings.characterHint":"\u9009\u62E9\u4E00\u4E2A\u5F62\u8C61\u3001\u8F93\u5165\u8868\u60C5\uFF0C\u6216\u4F7F\u7528\u81EA\u5DF1\u7684\u5361\u901A\u56FE\u7247\u3002","settings.default":"\u539F\u59CB\u56FE\u6807","settings.custom":"\u81EA\u5B9A\u4E49\u8868\u60C5\u6216\u6587\u5B57","settings.customPlaceholder":"\u4F8B\u5982\uFF1A\u{1F42F}","settings.upload":"\u9009\u62E9\u56FE\u7247","settings.uploadHint":"PNG\u3001JPG\u3001WebP \u6216 GIF \xB7 \u6700\u5927 2 MB \xB7 \u4EC5\u4FDD\u5B58\u5728\u672C\u673A","settings.reset":"\u6062\u590D\u539F\u59CB\u56FE\u6807","settings.imageTooLarge":"\u8BF7\u9009\u62E9\u5C0F\u4E8E 2 MB \u7684\u56FE\u7247\u3002","settings.imageInvalid":"\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u5C1D\u8BD5 PNG\u3001JPG\u3001WebP \u6216 GIF\u3002","settings.notSaved":"\u672C\u6B21\u5DF2\u5E94\u7528\uFF0C\u4F46\u672A\u80FD\u4FDD\u5B58\u8FD9\u9879\u8BBE\u7F6E\u3002","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"\u70B9\u51FB\u6D6E\u7A97\u5916\u5373\u53EF\u6536\u6210\u80F6\u56CA\u3002","settings.uploading":"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247\u2026",title:"\u6700\u8FD1\u6210\u54C1",subtitle:"\u6700\u8FD1\u505A\u51FA\u6765\u7684\u6587\u4EF6",search:"\u641C\u7D22\u6587\u4EF6\u540D","search.clear":"\u6E05\u9664\u641C\u7D22","settings.theme":"\u754C\u9762\u5916\u89C2","settings.themeAuto":"\u8DDF\u968F\u5BBF\u4E3B","settings.themeLight":"\u6D45\u8272","settings.themeDark":"\u6DF1\u8272","settings.glass":"\u73BB\u7483\u8D28\u611F","settings.glassLiquid":"\u6DB2\u6001\u73BB\u7483","settings.glassFrosted":"\u8F7B\u78E8\u7802","settings.glassHint":"\u6DB2\u6001\u73BB\u7483\u542F\u7528 WebGL2 \u5B9E\u65F6\u6298\u5C04\u4E0E\u5F39\u7C27\u7269\u7406\uFF1B\u4E5F\u53EF\u968F\u65F6\u5207\u4E3A\u8F7B\u91CF\u78E8\u7802\u73BB\u7483\u3002","attached.count":"\u5DF2\u9644\u52A0 {n} \u4EFD\u5230\u5BF9\u8BDD","attached.clear":"\u6E05\u7A7A","attached.toggle":"\u9644\u52A0\u6216\u53D6\u6D88\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587","ask.summarize":"\u603B\u7ED3","ask.review":"\u5BA1\u9605","ask.newChat":"\u65B0\u5BF9\u8BDD","ask.sentNewChat":"\u5DF2\u5728\u540E\u53F0\u53D1\u8D77\u65B0\u5BF9\u8BDD","workbench.selectPrompt":"\u9009\u62E9\u4E00\u4EFD\u6210\u54C1\u5F00\u59CB\u9884\u89C8","workbench.selectHint":"\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u610F PDF\u3001\u7F51\u9875\u3001\u56FE\u7247\u6216\u6587\u6863\uFF0C\u5373\u53EF\u5728\u53F3\u4FA7\u6DB2\u6001\u73BB\u7483\u5DE5\u4F5C\u533A\u5373\u65F6\u9884\u89C8\u4E0E\u64CD\u4F5C\u3002","workbench.inspector":"\u9884\u89C8\u4E0E\u64CD\u4F5C","filter.all":"\u5168\u90E8","filter.present":"\u4EA4\u4ED8","kind.pdf":"PDF","kind.web":"\u7F51\u9875","kind.doc":"\u6587\u6863","kind.sheet":"\u8868\u683C","kind.slide":"\u6F14\u793A","kind.image":"\u56FE\u7247","kind.text":"\u6587\u672C","kind.media":"\u97F3\u89C6\u9891","kind.archive":"\u538B\u7F29\u5305","kind.other":"\u6587\u4EF6","origin.present":"\u4EA4\u4ED8","origin.file":"\u6587\u4EF6","empty.title":"\u8FD8\u6CA1\u6709\u6210\u54C1","empty.hint":"agent \u5728\u5DE5\u4F5C\u533A\u91CC\u5199\u51FA\u7684\u6587\u4EF6\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","empty.filtered":"\u8FD9\u4E2A\u7B5B\u9009\u4E0B\u6CA1\u6709\u6587\u4EF6\u3002",loading:"\u6B63\u5728\u6574\u7406\u6210\u54C1\u2026","error.title":"\u52A0\u8F7D\u6210\u54C1\u5931\u8D25",retry:"\u91CD\u8BD5",refresh:"\u5237\u65B0",collapse:"\u6536\u8D77",expand:"\u5C55\u5F00\u6700\u8FD1\u6210\u54C1",preview:"\u9884\u89C8",open:"\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00",reveal:"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A",openInHost:"\u5728 Antigravity \u4E2D\u6253\u5F00",attachToChat:"\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587",askAgent:"\u8BA9 Agent \u5904\u7406\u6B64\u6587\u4EF6",attachedToChat:"\u5DF2\u9644\u52A0\u5230\u4E0B\u4E00\u6761\u6D88\u606F\u4E0A\u4E0B\u6587",sentToAgent:"\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD",newTab:"\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236\u8DEF\u5F84",copyText:"\u590D\u5236\u6587\u672C",copiedText:"\u5DF2\u590D\u5236\u6587\u672C",previewLoading:"\u6B63\u5728\u52A0\u8F7D\u9884\u89C8\u2026",previewTooLarge:"\u8BE5\u6587\u4EF6\uFF08{size}\uFF09\u8F83\u5927\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF0C\u8BF7\u5728\u5BBF\u4E3B\u6216\u7CFB\u7EDF\u5E94\u7528\u4E2D\u6253\u5F00\u3002",previewCode:"\u6E90\u7801",previewRendered:"\u6E32\u67D3",close:"\u5173\u95ED",noPreview:"\u8FD9\u79CD\u6587\u4EF6\u6CA1\u6709\u5185\u5D4C\u9884\u89C8\uFF0C\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00\u5427\u3002","toast.openFailed":"\u6253\u5F00\u5931\u8D25\uFF1A{message}","toast.desktopUnavailable":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5728\u684C\u9762\u4E0A\u6253\u5F00\u6587\u4EF6","toast.notFound":"\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86","day.today":"\u4ECA\u5929","day.yesterday":"\u6628\u5929","day.daysAgo":"{n} \u5929\u524D","time.justNow":"\u521A\u521A","time.minutesAgo":"{n} \u5206\u949F\u524D","footer.count":"{n} \u4EF6","footer.roots":"{n} \u4E2A\u76EE\u5F55","footer.updated":"{time} \u66F4\u65B0","footer.loading":"\u626B\u63CF\u4E2D\u2026",dragHint:"\u62D6\u52A8\u53EF\u79FB\u52A8 \xB7 \u53CC\u51FB\u590D\u4F4D",layoutToggle:"\u5207\u6362\u6D6E\u7A97 / \u5E73\u94FA\u6A21\u5F0F",forward:"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.title":"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.pick":"\u9009\u62E9\u804A\u5929","forward.loading":"\u6B63\u5728\u8BFB\u53D6 IM \u804A\u5929\u2026","forward.error":"\u8BFB\u53D6 IM \u52A9\u7406\u5931\u8D25","forward.empty":"\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4EFB\u4F55 IM \u804A\u5929\u3002\u5148\u5230 \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u6DFB\u52A0\u8D26\u53F7\uFF0C\u5E76\u7ED9\u5B83\u53D1\u4E00\u6761\u6D88\u606F\u3002","forward.hint":"\u7531 IM \u52A9\u7406\u628A\u8FD9\u4EFD\u6587\u4EF6\u53D1\u5230\u4F60\u9009\u7684\u804A\u5929\u3002","forward.queued":"\u5DF2\u4EA4\u7ED9 IM \u52A9\u7406\uFF1A{title}","forward.copy":"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","forward.unavailable":"\u5F53\u524D\u9875\u9762\u8FDE\u4E0D\u4E0A IM \u52A9\u7406","forward.retry":"\u91CD\u8BD5","forward.missingTag":"\u52A9\u7406\u5DF2\u79FB\u9664","forward.offlineTag":"\u672A\u8FDE\u63A5","forward.remove":"\u79FB\u9664\u804A\u5929","forward.removeConfirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u79FB\u9664","forward.removed":"\u5DF2\u4ECE IM \u5217\u8868\u79FB\u9664\u8BE5\u804A\u5929","forward.removeFailed":"\u79FB\u9664\u5931\u8D25\uFF1A{message}","forward.accountMissing":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5DF2\u79FB\u9664\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u91CD\u65B0\u6DFB\u52A0\u3002","forward.accountOffline":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5F53\u524D\u672A\u8FDE\u63A5\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u4FEE\u590D\u3002","forward.addHint":"\u65B0\u7684\u804A\u5929\u4E0D\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1A\u5148\u5728\u90A3\u8FB9\u7ED9\u52A9\u624B\u53D1\u4E00\u6761\u6D88\u606F\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6709\u3002","kind.dm":"\u79C1\u804A","kind.group":"\u7FA4\u804A","platform.weixin":"\u5FAE\u4FE1","platform.wecom":"\u4F01\u4E1A\u5FAE\u4FE1","platform.qq":"QQ","platform.feishu":"\u98DE\u4E66","platform.lark":"Lark","platform.dingtalk":"\u9489\u9489","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack","filter.pinned":"\u5DF2\u7F6E\u9876","filter.allDirs":"\u5168\u90E8\u76EE\u5F55","group.pinned":"\u5DF2\u7F6E\u9876",pin:"\u7F6E\u9876",unpin:"\u53D6\u6D88\u7F6E\u9876","pinned.done":"\u5DF2\u7F6E\u9876\u5230\u5217\u8868\u9876\u90E8","unpinned.done":"\u5DF2\u53D6\u6D88\u7F6E\u9876","sort.label":"\u6392\u5E8F","sort.newest":"\u6700\u65B0","sort.oldest":"\u6700\u65E9","sort.name":"\u540D\u79F0 A\u2013Z","sort.size":"\u6700\u5927","sort.kind":"\u7C7B\u578B","sort.presented":"\u4EA4\u4ED8\u4F18\u5148","group.label":"\u5206\u7EC4","group.day":"\u6309\u5929","group.kind":"\u6309\u7C7B\u578B","group.directory":"\u6309\u76EE\u5F55","group.none":"\u4E0D\u5206\u7EC4","view.list":"\u5217\u8868","view.compact":"\u7D27\u51D1","view.grid":"\u7F51\u683C","search.placeholder":"\u641C\u7D22\u2026\uFF08\u652F\u6301 ext:pdf is:pinned >1mb\uFF09","search.matches":"{shown} / {total}","search.resetFilters":"\u6E05\u7A7A\u641C\u7D22\u4E0E\u7B5B\u9009","preview.table":"\u8868\u683C","preview.tree":"\u6811\u5F62","preview.prev":"\u4E0A\u4E00\u4EFD\u6587\u4EF6","preview.next":"\u4E0B\u4E00\u4EFD\u6587\u4EF6","preview.zoomIn":"\u653E\u5927","preview.zoomOut":"\u7F29\u5C0F","preview.zoomFit":"\u9002\u5E94","preview.truncated":"\u4EC5\u5C55\u793A\u524D 500 \u884C","menu.more":"\u66F4\u591A\u64CD\u4F5C","menu.copyName":"\u590D\u5236\u6587\u4EF6\u540D","menu.copyMarkdown":"\u590D\u5236 Markdown \u94FE\u63A5",copiedName:"\u5DF2\u590D\u5236\u6587\u4EF6\u540D",copiedMarkdown:"\u5DF2\u590D\u5236 Markdown \u94FE\u63A5","meta.tags":"\u6807\u7B7E","meta.tagsPlaceholder":"\u8F93\u5165\u6807\u7B7E\u540E\u56DE\u8F66","meta.note":"\u5907\u6CE8","meta.notePlaceholder":"\u7ED9\u8FD9\u4EFD\u6210\u54C1\u5199\u4E00\u53E5\u5907\u6CE8\u2026","meta.save":"\u4FDD\u5B58\u5907\u6CE8","meta.saved":"\u6807\u7B7E\u4E0E\u5907\u6CE8\u5DF2\u4FDD\u5B58","palette.title":"\u547D\u4EE4\u9762\u677F","palette.placeholder":"\u641C\u7D22\u6587\u4EF6\u6216\u6267\u884C\u5FEB\u6377\u547D\u4EE4\u2026","palette.open":"\u547D\u4EE4\u9762\u677F (\u2318K)","palette.empty":"\u6CA1\u6709\u5339\u914D\u7684\u6587\u4EF6\u6216\u547D\u4EE4","palette.sectionActions":"\u5FEB\u6377\u547D\u4EE4","palette.sectionFiles":"\u6587\u4EF6\u8DF3\u8F6C","palette.toggleTheme":"\u5207\u6362\u4E3B\u9898\uFF08\u8DDF\u968F / \u6D45\u8272 / \u6DF1\u8272\uFF09","palette.toggleGlass":"\u5207\u6362\u6DB2\u6001\u73BB\u7483 / \u8F7B\u78E8\u7802","palette.toggleLang":"\u5207\u6362\u754C\u9762\u8BED\u8A00\uFF08\u4E2D / EN\uFF09","palette.openOrganizer":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","palette.openSettings":"\u6253\u5F00\u5916\u89C2\u4E0E\u8BBE\u7F6E","palette.openTools":"\u6253\u5F00\u91CD\u590D\u68C0\u6D4B\u3001\u5386\u53F2\u4E0E\u8BCA\u65AD","palette.refresh":"\u5F3A\u5236\u5237\u65B0\u6587\u4EF6\u5217\u8868","tools.title":"\u5DE5\u4F5C\u533A\u5DE5\u5177","tools.subtitle":"\u68C0\u6D4B\u91CD\u590D\u6587\u4EF6\u3001\u64A4\u9500\u91CD\u547D\u540D\u4E0E\u8FD0\u884C\u5065\u5EB7\u8BCA\u65AD","tools.open":"\u5DE5\u5177\u4E0E\u8BCA\u65AD","tools.duplicates":"\u91CD\u590D\u6587\u4EF6","tools.history":"\u64CD\u4F5C\u5386\u53F2","tools.diagnostics":"\u5065\u5EB7\u8BCA\u65AD","tools.scanDup":"\u5F00\u59CB\u68C0\u6D4B\u91CD\u590D\u6587\u4EF6","tools.dupEmpty":"\u672A\u68C0\u6D4B\u5230\u5B8C\u5168\u76F8\u540C\u7684\u91CD\u590D\u6587\u4EF6\u3002","tools.dupSummary":"\u5171 {groups} \u7EC4\u91CD\u590D \xB7 \u53EF\u91CA\u653E\u7EA6 {waste}","tools.dupSummaryOne":"\u5171 {groups} \u7EC4\u91CD\u590D \xB7 \u53EF\u91CA\u653E\u7EA6 {waste}","tools.keep":"\u4FDD\u7559","tools.keepHint":"\u4F18\u5148\u4FDD\u7559\u5DF2\u7F6E\u9876\u3001\u5DF2\u4EA4\u4ED8\u4E0E\u975E\u526F\u672C\u539F\u6587\u4EF6","tools.trashDup":"\u79FB\u5230\u5E9F\u7EB8\u7BD3","footer.countOne":"{n} \u4EF6","footer.rootsOne":"{n} \u4E2A\u76EE\u5F55","palette.hint":"\u2191\u2193 \u9009\u62E9 \xB7 Enter \u6267\u884C \xB7 Esc \u5173\u95ED","tools.historyEmpty":"\u6682\u65E0\u91CD\u547D\u540D\u6216\u5E9F\u7EB8\u7BD3\u64CD\u4F5C\u8BB0\u5F55\u3002","tools.undo":"\u64A4\u9500","tools.undone":"\u5DF2\u64A4\u9500","tools.undoDone":"\u5DF2\u6062\u590D\u539F\u6587\u4EF6\u540D","tools.renamed":"\u91CD\u547D\u540D","tools.trashed":"\u79FB\u5165\u5E9F\u7EB8\u7BD3","tools.copyDiag":"\u590D\u5236\u8BCA\u65AD\u4FE1\u606F JSON","tools.diagCopied":"\u5DF2\u590D\u5236\u8BCA\u65AD\u4FE1\u606F","tools.trashBackend":"\u5E9F\u7EB8\u7BD3\u540E\u7AEF","tools.rootsOk":"\u76D1\u63A7\u76EE\u5F55","tools.stores":"\u5B58\u50A8\u5065\u5EB7","organizer.discardConfirm":"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u5206\u7C7B\u4E0E\u76EE\u5F55\u4FEE\u6539\uFF1F","split.resize":"\u62D6\u52A8\u8C03\u6574\u5206\u680F\u6BD4\u4F8B","select.hiddenCleared":"\u5DF2\u81EA\u52A8\u6E05\u9664 {n} \u4E2A\u5F53\u524D\u7B5B\u9009\u5916\u7684\u9009\u4E2D\u9879\uFF0C\u907F\u514D\u8BEF\u5220\u9690\u85CF\u6587\u4EF6","error.connect":"\u65E0\u6CD5\u8FDE\u63A5\u5230\u5BBF\u4E3B","delete.confirmBatch":"\u5C06\u5F53\u524D\u53EF\u89C1\u7684 {n} \u4E2A\u6587\u4EF6\u79FB\u5230\u7CFB\u7EDF\u5E9F\u7EB8\u7BD3\uFF1F\uFF08\u53EF\u6062\u590D\uFF09"}};function wn(t){if(typeof t=="string"&&t.trim())return t.trim().toLowerCase().startsWith("zh")?"zh":"en";try{let e=Array.isArray(navigator.languages)&&navigator.languages.length>0?navigator.languages:[navigator.language];return String(e[0]||"en").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Xt(t,e,n){let o=xn[t]||xn.en,a=typeof o[e]=="string"?o[e]:xn.en[e]||e;return n===void 0?a:a.replace(/\{(\w+)\}/g,(i,f)=>f in n?String(n[f]):i)}var Vn=`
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

.rd-mark{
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
.rd-mark{background:color-mix(in srgb,#f59e0b 32%,transparent);color:inherit;border-radius:3px;padding:0 1px}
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
.rd-csv-meta{flex:none;padding:6px 14px;font-size:10.5px;color:var(--rd-ink-3);border-bottom:1px solid var(--rd-line)}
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

`;function rn(t){if(!Number.isFinite(t)||t<=0)return"";let e=["B","KB","MB","GB","TB"],n=t,o=0;for(;n>=1024&&o<e.length-1;)n/=1024,o+=1;let a=o===0||n>=100?0:1;return`${n.toFixed(a)} ${e[o]}`}function mo(t){return t<10?`0${t}`:String(t)}function An(t){let e=new Date(t);return new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()}function jn(t){let e=new Date(t);return`${mo(e.getHours())}:${mo(e.getMinutes())}`}function ya(t,e,n){let o=Math.round((An(e)-An(t))/864e5);if(o<=0)return Xt(n,"day.today");if(o===1)return Xt(n,"day.yesterday");if(o<7)return Xt(n,"day.daysAgo",{n:o});let a=new Date(t);return n==="zh"?`${a.getMonth()+1}\u6708${a.getDate()}\u65E5`:a.toLocaleDateString("en",{month:"short",day:"numeric"})}function vn(t,e,n){if(!Number.isFinite(t)||t<=0)return"";let o=Math.max(0,e-t);if(o<6e4)return Xt(n,"time.justNow");if(o<36e5)return Xt(n,"time.minutesAgo",{n:Math.floor(o/6e4)});let a=Math.round((An(e)-An(t))/864e5);return a<=0?jn(t):a===1?`${Xt(n,"day.yesterday")} ${jn(t)}`:ya(t,e,n)}function xo(t){return String(An(t))}function ka(t,e){if(e==null)return!0;if(t==null||typeof t.closest!="function")return!1;let n=t.closest('button, input, textarea, select, a, [contenteditable="true"]');return n!==null&&n!==e}function wo(t,e,n){return{right:t.right-e,top:t.top+n}}function qn(t,e,n,o){let i=Number.isFinite(o?.width)?o.width:window.innerWidth,f=Number.isFinite(o?.height)?o.height:window.innerHeight,w=Math.max(8,i-e-8),S=Math.max(8,f-n-8);return{right:Math.min(Math.max(t.right,8),w),top:Math.min(Math.max(t.top,8),S)}}function Yn(t,e){let n=Number.isFinite(e?.width)?e.width:window.innerWidth,o=Number.isFinite(e?.height)?e.height:window.innerHeight,a=Math.max(1,n-16),i=Math.max(1,o-16);return{width:Math.round(Math.min(a,Math.max(Math.min(300,a),t.width))),height:Math.round(Math.min(i,Math.max(Math.min(280,i),t.height)))}}function Ma(t,e,n,o,a){let i=Number.isFinite(a?.width)?a.width:window.innerWidth,f=Number.isFinite(a?.height)?a.height:window.innerHeight,w=Yn({width:0,height:0},{width:i,height:f}),S=t.left,s=t.top,u=t.left+t.width,h=t.top+t.height;return e.includes("w")&&(S=Math.min(u-w.width,Math.max(8,S+n))),e.includes("e")&&(u=Math.max(S+w.width,Math.min(i-8,u+n))),e.includes("n")&&(s=Math.min(h-w.height,Math.max(8,s+o))),e.includes("s")&&(h=Math.max(s+w.height,Math.min(f-8,h+o))),{left:S,top:s,right:i-u,width:u-S,height:h-s}}function vo(t,e,n,o){let a=new Set(o);for(let i=Math.max(0,Math.min(e,n));i<=Math.min(t.length-1,Math.max(e,n));i+=1)a.add(t[i]);return a}function yn(t){return(t?.kind==="emoji"||t?.kind==="preset")&&typeof t.value=="string"&&t.value.trim()?{kind:"emoji",value:t.value.trim().slice(0,32)}:t?.kind==="image"&&typeof t.value=="string"&&t.value.length<=28e5&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(t.value)?{kind:"image",value:t.value}:{kind:"default",value:""}}var ni=["newest","oldest","name","size","kind","presented"],ai=["day","none","kind","directory"],oi=["list","compact","grid"];function bo(t,e){if(!Array.isArray(t))return[];let n=new Set,o=[];for(let a of t){if(typeof a!="string")continue;let i=a.trim().slice(0,4096);if(!(!i||n.has(i))&&(n.add(i),o.push(i),o.length>=e))break}return o}function Jr(t){let e=t!==null&&typeof t=="object"?t:{},n=typeof e.filter=="string"?e.filter:"all",o=n==="all"||n==="present"||n==="pinned"||Xn.includes(n)||/^custom-[a-z0-9-]{1,80}$/.test(n);return{collapsed:e.collapsed===!0,filter:o?n:"all",filterMode:e.filterMode==="directories"?"directories":e.filterMode==="categories"?"categories":e.organizerMode==="directory"?"directories":"categories",directory:typeof e.directory=="string"?e.directory.slice(0,4096):null,right:Number.isFinite(e.right)?e.right:null,top:Number.isFinite(e.top)?e.top:null,size:Number.isFinite(e.size?.width)&&e.size.width>0&&Number.isFinite(e.size?.height)&&e.size.height>0?{width:Math.min(1e4,Math.round(e.size.width)),height:Math.min(1e4,Math.round(e.size.height))}:null,showTime:e.showTime!==!1,showClock:e.showClock===!0,showWeather:e.showWeather===!0,language:e.language==="zh"||e.language==="en"?e.language:"auto",themeMode:e.themeMode==="light"||e.themeMode==="dark"?e.themeMode:"auto",glassStyle:e.glassStyle==="frosted"?"frosted":"liquid",sortBy:ni.includes(e.sortBy)?e.sortBy:"newest",groupBy:ai.includes(e.groupBy)?e.groupBy:"day",viewMode:oi.includes(e.viewMode)?e.viewMode:"list",splitRatio:Number.isFinite(e.splitRatio)&&e.splitRatio>=.24&&e.splitRatio<=.68?Math.round(e.splitRatio*1e3)/1e3:.38,pinnedPaths:bo(e.pinnedPaths,200),recentPaths:bo(e.recentPaths,10),avatar:yn(e.avatar)}}function yo(t,e){return!e||!t?.target||typeof t.composedPath=="function"&&t.composedPath().includes(e)?!1:!e.contains(t.target)}function ko(t){return new Promise((e,n)=>{if(!t||!_n.includes(t.type)){n(new Error("imageInvalid"));return}if(t.size>2097152){n(new Error("imageTooLarge"));return}let o=new FileReader;o.onerror=()=>n(new Error("imageInvalid")),o.onload=()=>{let a=yn({kind:"image",value:o.result});if(a.kind!=="image"){n(new Error("imageInvalid"));return}let i=new Image;i.onerror=()=>n(new Error("imageInvalid")),i.onload=()=>{!i.naturalWidth||!i.naturalHeight?n(new Error("imageInvalid")):e(a)},i.src=a.value},o.readAsDataURL(t)})}function Mo(t,e){return t===0?{emoji:e?"\u2600\uFE0F":"\u{1F319}",key:"clear"}:t===1||t===2?{emoji:e?"\u{1F324}\uFE0F":"\u2601\uFE0F",key:"partly"}:t===3?{emoji:"\u2601\uFE0F",key:"cloudy"}:[45,48].includes(t)?{emoji:"\u{1F32B}\uFE0F",key:"fog"}:[51,53,55].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"drizzle"}:[56,57,66,67].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"freezing"}:[61,63,65].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"rain"}:[71,73,75,77,85,86].includes(t)?{emoji:"\u{1F328}\uFE0F",key:"snow"}:[80,81,82].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"showers"}:[95,96,97,99].includes(t)?{emoji:"\u26C8\uFE0F",key:"thunder"}:{emoji:"\u2014",key:"unknown"}}function So(t,e){return new Intl.DateTimeFormat(e==="zh"?"zh-CN":"en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(t))}function Kn(){return{categories:{names:[],hidden:[],order:[],custom:[]},directories:{extra:[],disabled:[],names:[],order:[]}}}function Sa(t,e,n=null){if(!e||e.key==="all")return!0;if(e.key==="present")return t.origin==="present";if(e.key==="pinned")return!!n?.has(t.path);if(!e.custom)return t.kind===e.key;let o="";if(typeof t.ext=="string")o=t.ext.toLowerCase();else{let a=String(t.name||""),i=a.lastIndexOf(".");i>0&&i<a.length-1&&(o=a.slice(i+1).toLowerCase())}return(!e.custom.extensions.length||e.custom.extensions.includes(o))&&(!e.custom.contains||String(t.name||"").toLowerCase().includes(e.custom.contains.toLowerCase()))}function Jn(t,e){if(!e)return!0;let n=i=>String(i||"").replace(/\\/g,"/").replace(/\/+$/,"")||"/",o=n(t.path),a=n(e);return(/^[A-Za-z]:/.test(a)||a.startsWith("//"))&&(o=o.toLowerCase(),a=a.toLowerCase()),a==="/"?o.startsWith("/"):o===a||o.startsWith(`${a}/`)}function Ca(t,e,n,o=!1,a=null){let i=e?.categories||Kn().categories,f=new Map(i.names.map(s=>[s.id,s.label])),w=new Map(i.order.map((s,u)=>[s,u]));return(a&&a.size>0&&!o?["all","pinned","present",...Xn]:["all","present",...Xn]).map(s=>({key:s,label:f.get(s)||Xt(n,s==="all"?"filter.all":s==="present"?"filter.present":s==="pinned"?"filter.pinned":`kind.${s}`)})).concat(i.custom.map(s=>({key:s.id,label:f.get(s.id)||s.name,custom:s}))).map((s,u)=>({...s,defaultRank:u,count:t.filter(h=>Sa(h,s,a)).length})).filter(s=>o||!i.hidden.includes(s.key)&&(s.count>0||s.key==="all"||s.custom)).sort((s,u)=>(w.get(s.key)??1e3+s.defaultRank)-(w.get(u.key)??1e3+u.defaultRank))}function za(t,e,n){let o=[...t],a=o.indexOf(e),i=a+n;return a>=0&&i>=0&&i<o.length&&([o[a],o[i]]=[o[i],o[a]]),o}var si={b:1,kb:1024,mb:1024*1024,gb:1024*1024*1024};function ii(t){let e=/^([<>]=?)(\d+(?:\.\d+)?)(b|kb|mb|gb)?$/i.exec(t);if(!e)return null;let n=Number.parseFloat(e[2]),o=si[(e[3]||"b").toLowerCase()]||1;return Number.isFinite(n)?{op:e[1],bytes:n*o}:null}function Co(t){let e=String(t||"").trim();if(!e)return{empty:!0,terms:[],exts:[],isFlags:[],folders:[],tags:[],sizeChecks:[]};let n=e.split(/\s+/).filter(Boolean),o=[],a=[],i=[],f=[],w=[],S=[];for(let s of n){let u=s.toLowerCase();if(u.startsWith("ext:")&&u.length>4)a.push(u.slice(4).replace(/^\.+/,""));else if(u.startsWith("is:")&&u.length>3)i.push(u.slice(3));else if(u.startsWith("in:")&&u.length>3)f.push(u.slice(3));else if(u.startsWith("tag:")&&u.length>4)w.push(u.slice(4));else{let h=ii(u);h?S.push(h):o.push(s)}}return{empty:!1,terms:o,exts:a,isFlags:i,folders:f,tags:w,sizeChecks:S}}function zo(t,e,n){if(!e||e.empty)return!0;if(e.exts.length>0){let o=String(t.ext||"").toLowerCase();if(!e.exts.includes(o))return!1}for(let o of e.isFlags)if(o==="present"||o==="delivered"){if(t.origin!=="present")return!1}else if(o==="pinned"||o==="pin"||o==="star"){if(!n?.has(t.path))return!1}else if((o==="preview"||o==="previewable")&&!t.previewable)return!1;for(let o of e.folders)if(!`${t.rootLabel||""} ${t.path||""}`.toLowerCase().includes(o))return!1;for(let o of e.tags)if(!(Array.isArray(t.tags)?t.tags.map(i=>String(i).toLowerCase()):[]).some(i=>i.includes(o)))return!1;for(let o of e.sizeChecks){let a=Number(t.bytes)||0;if(o.op===">"&&!(a>o.bytes)||o.op===">="&&!(a>=o.bytes)||o.op==="<"&&!(a<o.bytes)||o.op==="<="&&!(a<=o.bytes))return!1}if(e.terms.length>0){let o=[t.name,t.description,t.sessionTitle,t.rootLabel,t.note,Array.isArray(t.tags)?t.tags.join(" "):""].filter(Boolean).join(" ").toLowerCase();for(let a of e.terms)if(!o.includes(a.toLowerCase()))return!1}return!0}function Eo(t,e="newest",n=null){let o=Array.isArray(t)?[...t]:[],a=i=>n?.has(i.path)?1:0;return o.sort((i,f)=>{let w=a(f)-a(i);if(w!==0)return w;if(e==="oldest")return(i.mtime||0)-(f.mtime||0);if(e==="name")return String(i.name||"").localeCompare(String(f.name||""));if(e==="size")return(f.bytes||0)-(i.bytes||0);if(e==="kind"){let S=String(i.kind||"").localeCompare(String(f.kind||""));return S!==0?S:(f.mtime||0)-(i.mtime||0)}if(e==="presented"){let S=(f.origin==="present"?1:0)-(i.origin==="present"?1:0);if(S!==0)return S}return(f.mtime||0)-(i.mtime||0)}),o}function To(t,e="day",n,o,a=!0,i=null){let f=[],w=e==="day"&&!a?"none":e,S=null,s=new Map;for(let u of t){let h=i?.has(u.path),y="all",M="";if(h&&w!=="none"?(y="pinned",M=Xt(o,"group.pinned")):w==="day"?(y=`d-${xo(u.mtime)}`,M=ya(u.mtime,n,o)):w==="kind"?(y=`k-${u.kind||"other"}`,M=Xt(o,`kind.${u.kind||"other"}`)):w==="directory"&&(y=`dir-${u.rootLabel||"other"}`,M=u.rootLabel||Xt(o,"filter.allDirs")),w!=="none"&&y!==S){let m=(s.get(y)||0)+1;s.set(y,m),f.push({kind:"header",key:m===1?y:`${y}-${m}`,label:M}),S=y}f.push({kind:"item",key:u.path,item:u})}return f}function Zn(t,e=68){let n=String(t||"");if(n.length<=e)return n;let o=Math.max(12,Math.floor((e-1)*.42)),a=Math.max(12,e-1-o);return`${n.slice(0,o)}\u2026${n.slice(-a)}`}function Qn(t,e,n){let o=String(e??"");if(!o||!Array.isArray(n)||n.length===0)return o;let a=n.map(w=>String(w||"").trim()).filter(w=>w.length>=1).sort((w,S)=>S.length-w.length).slice(0,8).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));if(a.length===0)return o;let i;try{i=new RegExp(`(${a.join("|")})`,"gi")}catch{return o}let f=o.split(i);return f.length<=1?o:f.map((w,S)=>S%2===1?t("mark",{key:S,className:"rd-mark"},w):w)}function li(t){if(typeof t!="string")return null;let e=t.trim();return/^https?:\/\//i.test(e)||/^mailto:/i.test(e)?e:null}function dn(t,e,n,o){let a=[],i=/(`[^`\n]+`|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g,f=0,w,S=0;for(;(w=i.exec(e))!==null;){w.index>f&&a.push(e.slice(f,w.index));let s=w[0],u=`${n}-${S++}`;if(s.startsWith("`"))a.push(t("code",{key:u,className:"rd-md-code"},s.slice(1,-1)));else if(s.startsWith("**"))a.push(t("strong",{key:u},s.slice(2,-2)));else if(s.startsWith("~~"))a.push(t("del",{key:u},s.slice(2,-2)));else if(s.startsWith("*"))a.push(t("em",{key:u},s.slice(1,-1)));else if(s.startsWith("[")){let h=/^\[([^\]]+)\]\(([^)]+)\)$/.exec(s),y=h?li(h[2]):null;h&&y?a.push(t("a",{key:u,className:"rd-md-link",href:y,target:"_blank",rel:"noopener noreferrer",onClick:o?M=>{M.preventDefault(),o(y)}:void 0},h[1])):a.push(s)}f=w.index+s.length}return f<e.length&&a.push(e.slice(f)),a}function No(t){return t.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(e=>e.trim())}function Lo(t,e,{onOpenLink:n,onCopy:o}={}){let a=String(e||"").replace(/\r\n?/g,`
`).split(`
`),i=[],f=0,w=0;for(;f<a.length;){let S=a[f];if(!S.trim()){f+=1;continue}let s=/^```([^\s`]*)/.exec(S.trim());if(s){let m=s[1]||"",N=[];for(f+=1;f<a.length&&!a[f].trim().startsWith("```");)N.push(a[f]),f+=1;f<a.length&&(f+=1);let J=N.join(`
`);i.push(t("div",{key:`b-${w++}`,className:"rd-md-pre-wrap"},t("div",{className:"rd-md-pre-head"},t("span",null,m||"code"),o?t("button",{type:"button",className:"rd-md-copy",onClick:()=>o(J)},"Copy"):null),t("pre",{className:"rd-md-pre"},t("code",null,J))));continue}if(/^(-{3,}|\*{3,}|_{3,})$/.test(S.trim())){i.push(t("hr",{key:`b-${w++}`,className:"rd-md-hr"})),f+=1;continue}let u=/^(#{1,6})\s+(.*)$/.exec(S);if(u){let m=u[1].length,N=`h${m}`;i.push(t(N,{key:`b-${w++}`,className:`rd-md-h rd-md-h${m}`},...dn(t,u[2],`h-${w}`,n))),f+=1;continue}if(S.includes("|")&&f+1<a.length&&/^\s*\|?[\s:-]+\|[\s|:-]*\|?\s*$/.test(a[f+1])){let m=No(S);f+=2;let N=[];for(;f<a.length&&a[f].includes("|")&&a[f].trim();)N.push(No(a[f])),f+=1;i.push(t("div",{key:`b-${w++}`,className:"rd-table-wrap"},t("table",{className:"rd-table"},t("thead",null,t("tr",null,...m.map((J,X)=>t("th",{key:X},...dn(t,J,`th-${w}-${X}`,n))))),t("tbody",null,...N.slice(0,300).map((J,X)=>t("tr",{key:X},...m.map((A,R)=>t("td",{key:R},...dn(t,J[R]??"",`td-${w}-${X}-${R}`,n)))))))));continue}if(S.trimStart().startsWith(">")){let m=[];for(;f<a.length&&a[f].trimStart().startsWith(">");)m.push(a[f].replace(/^\s*>\s?/,"")),f+=1;i.push(t("blockquote",{key:`b-${w++}`,className:"rd-md-quote"},...dn(t,m.join(" "),`q-${w}`,n)));continue}let h=/^\s*[-*+]\s+(.*)$/.exec(S),y=/^\s*\d+\.\s+(.*)$/.exec(S);if(h||y){let m=!!y,N=[],J=m?/^\s*\d+\.\s+(.*)$/:/^\s*[-*+]\s+(.*)$/;for(;f<a.length;){let X=J.exec(a[f]);if(!X)break;N.push(X[1]),f+=1}i.push(t(m?"ol":"ul",{key:`b-${w++}`,className:"rd-md-list"},...N.map((X,A)=>{let R=/^\[( |x|X)\]\s+(.*)$/.exec(X);return R&&!m?t("li",{key:A,className:"rd-md-task"},t("span",{"aria-hidden":"true"},R[1].toLowerCase()==="x"?"\u2611 ":"\u2610 "),...dn(t,R[2],`li-${w}-${A}`,n)):t("li",{key:A},...dn(t,X,`li-${w}-${A}`,n))})));continue}let M=[];for(;f<a.length&&a[f].trim()&&!/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+\.\s|(-{3,}|\*{3,}|_{3,})$)/.test(a[f]);)M.push(a[f]),f+=1;i.push(t("p",{key:`b-${w++}`,className:"rd-md-p"},...dn(t,M.join(" "),`p-${w}`,n)))}return t("div",{className:"rd-md-preview"},...i)}function di(t,e=",",n=500){let o=String(t||"").replace(/\r\n?/g,`
`),a=[],i=[],f="",w=!1,S=!1;for(let s=0;s<o.length;s+=1){let u=o[s];if(w){u==='"'?o[s+1]==='"'?(f+='"',s+=1):w=!1:f+=u;continue}if(u==='"'&&f.length===0)w=!0;else if(u===e)i.push(f),f="";else if(u===`
`){if(i.push(f),f="",i.some(h=>h.length>0)&&a.push(i),i=[],a.length>=n+1){S=!0;break}}else f+=u}return!S&&(f.length>0||i.length>0)&&(i.push(f),i.some(s=>s.length>0)&&a.push(i)),{headers:a[0]||[],rows:a.slice(1),truncated:S}}function Ro(t,e,n,o,a,i){let w=di(e,n==="tsv"?"	":",",500);if(w.headers.length===0)return t("pre",{className:"rd-text-preview"},e);let S=o?.col??-1,s=o?.dir==="desc"?-1:1,u=S>=0?[...w.rows].sort((y,M)=>{let m=y[S]??"",N=M[S]??"",J=Number(m),X=Number(N);return m!==""&&N!==""&&Number.isFinite(J)&&Number.isFinite(X)?(J-X)*s:String(m).localeCompare(String(N))*s}):w.rows,h=w.headers.map((y,M)=>{let m=w.rows.slice(0,50).map(N=>String(N[M]??"").trim()).filter(Boolean);return m.length>0&&m.every(N=>/^-?\d+(?:\.\d+)?%?$/.test(N))});return t("div",{className:"rd-csv-preview"},t("div",{className:"rd-csv-meta"},`${w.rows.length} ${w.rows.length===1?"row":"rows"} \xD7 ${w.headers.length} ${w.headers.length===1?"col":"cols"}`,w.truncated&&i?` \xB7 ${i}`:""),t("div",{className:"rd-table-wrap"},t("table",{className:"rd-table rd-table-csv"},t("thead",null,t("tr",null,...w.headers.map((y,M)=>t("th",{key:M,className:h[M]?"is-num":void 0},t("button",{type:"button",className:"rd-th-btn",onClick:()=>a?.(M)},y||`Col ${M+1}`,t("span",{className:"rd-th-sort","aria-hidden":"true"},S===M?s===1?" \u2191":" \u2193":" \u2195")))))),t("tbody",null,...u.map((y,M)=>t("tr",{key:M},...w.headers.map((m,N)=>t("td",{key:N,className:h[N]?"is-num":void 0},y[N]??""))))))))}function Po({h:t,name:e,value:n,depth:o,path:a,collapsedMap:i,onToggle:f}){if(!(n!==null&&typeof n=="object")){let m=n===null?"rd-json-null":typeof n=="boolean"?"rd-json-bool":typeof n=="number"?"rd-json-num":"rd-json-str";return t("div",{className:"rd-json-line",style:{paddingLeft:`${o*14}px`}},e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,t("span",{className:m},JSON.stringify(n)))}let S=Array.isArray(n),s=S?n.map((m,N)=>N):Object.keys(n),u=o>=2||s.length>40,h=i[a]!==void 0?i[a]:u,y=S?"[":"{",M=S?"]":"}";return s.length===0?t("div",{className:"rd-json-line",style:{paddingLeft:`${o*14}px`}},e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,`${y}${M}`):t("div",null,t("button",{type:"button",className:"rd-json-toggle",style:{paddingLeft:`${o*14}px`},onClick:()=>f(a,!h)},t("span",{className:"rd-json-caret"},h?"\u25B8":"\u25BE"),e!==null?t("span",{className:"rd-json-key"},`${JSON.stringify(e)}: `):null,t("span",{className:"rd-json-brace"},h?`${y} \u2026 ${s.length} ${M}`:y)),h?null:s.slice(0,200).map(m=>t(Po,{key:`${a}.${m}`,h:t,name:S?null:m,value:n[m],depth:o+1,path:`${a}.${m}`,collapsedMap:i,onToggle:f})),h?null:t("div",{className:"rd-json-line",style:{paddingLeft:`${o*14}px`}},s.length>200?t("span",{className:"rd-json-null"},`\u2026 (${s.length-200} more) `):null,M))}function Ao(t,e,n,o){let a;try{a=JSON.parse(e)}catch{return t("pre",{className:"rd-text-preview"},e)}return t("div",{className:"rd-json-preview"},t(Po,{h:t,name:null,value:a,depth:0,path:"$",collapsedMap:n||{},onToggle:o}))}var xr=require("react");var At=require("react");var Dn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function nn(t,e){let n=[],o=0,a=0;for(let i=0;i<t.length;i++){let f=t[i];f==="("?o++:f===")"?o--:f===e&&o===0&&(n.push(t.slice(a,i)),a=i+1)}return n.push(t.slice(a)),n.map(i=>i.trim()).filter(Boolean)}var Bn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function kn(t,e){if(!t)return e/2;let n=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return n?e*Number(n[1])/100+(n[2]==="-"?-1:1)*Number(n[3]):/^-?[\d.]/.test(t)?Bn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Na(t,e,n){let[o,a,i,f]=nn(t," ");return f?[o==="right"?e-kn(a,e):kn(a,e),i==="bottom"?n-kn(f,n):kn(f,n)]:((o==="top"||o==="bottom"||a==="left"||a==="right")&&([o,a]=[a,o]),[kn(o,e),kn(a,n)])}var Do=new WeakMap;function Mn(t,e=""){let n=Do.get(t);if(n&&n.key===e)return n.ok;let o=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let i=a.getContext("2d",{willReadFrequently:!0});i&&(i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),o=!0)}catch{}return Do.set(t,{key:e,ok:o}),o}var Ea=new WeakMap;function La(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let n=Ea.get(t);if(!n){let o=n=new Set;Ea.set(t,o),t.addEventListener("load",()=>{Ea.delete(t),o.forEach(a=>a())},{once:!0})}return n.add(e),!1}var ci=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},cn=new Map;function Uo(t){let e=cn.get(t);if(e)return cn.delete(t),cn.set(t,e),e;if(cn.size>=200){let n=cn.keys().next().value;n!==void 0&&cn.delete(n)}return e=new Image,ci(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,cn.set(t,e),e}function Bo(t,e,n,o,a,i,f){let w=f.objectFit,S=a.w,s=a.h;if(w!=="fill"){let M=Math.min(a.w/n,a.h/o),m=w==="cover"?Math.max(a.w/n,a.h/o):w==="none"?1:w==="scale-down"?Math.min(1,M):M;S=n*m,s=o*m}let[u,h]=Na(f.objectPosition,a.w-S,a.h-s),y=i>0||S>a.w+.5||s>a.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,i),t.clip()),t.drawImage(e,a.x+u,a.y+h,S,s),y&&t.restore()}var Fo=new WeakMap,Io=!1;function ui(t,e,n,o,a,i){if(Io)return;let f=`${n}|${i}|${Math.round(o.w)}x${Math.round(o.h)}`,w=Fo.get(e);if(!w||w.key!==f){let S=e.cloneNode(!0),s=[e,...e.querySelectorAll("*")],u=[S,...S.querySelectorAll("*")];s.forEach((y,M)=>{let m=getComputedStyle(y),N=u[M];N.removeAttribute("class"),N.style.fill=m.fill,N.style.stroke=m.stroke,N.style.animation="none"}),S.setAttribute("xmlns","http://www.w3.org/2000/svg"),S.setAttribute("width",String(o.w)),S.setAttribute("height",String(o.h)),S.style.color=n;let h=new Image;h.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(S))}`,w={key:f,image:h},Fo.set(e,w)}La(w.image,a)&&(Mn(w.image)?t.drawImage(w.image,o.x,o.y,o.w,o.h):Io=!0)}function Oo(t,e){let n=[];for(let o of t){let a=nn(o," "),i=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)i.unshift(a.pop());if(!a.length)continue;let f=a.join(" ").replace(/currentcolor/gi,e);i.length||n.push({color:f,at:null,px:!1});for(let w of i)n.push({color:f,at:parseFloat(w),px:w.endsWith("px")})}return n.length>1?n:null}function pi(t,e){let n=/^url\((['"]?)(.*)\1\)$/.exec(t);if(n)return{kind:"url",src:n[2]};let o=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!o)return null;let a=!!o[1],i=nn(o[3],","),f=i[0]??"",w=f.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),S=w===""&&f!=="";if(o[2]==="linear"){let m=Math.PI,N="",J=S;if(/^to\s/.test(w)){let A=/top/.test(w)?"t":/bottom/.test(w)?"b":"",R=/left/.test(w)?"l":/right/.test(w)?"r":"";A&&R?N=A+R:m={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[A||R]??Math.PI,J=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(w)){let A=parseFloat(w);m=w.endsWith("turn")?A*Math.PI*2:w.endsWith("grad")?A*Math.PI/200:w.endsWith("rad")?A:A*Math.PI/180,J=!0}let X=Oo(J?i.slice(1):i,e);return X&&{kind:"linear",repeating:a,stops:X,angle:m,corner:N}}let s=S||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(w),[u="",h="center"]=s?w.split(/\s*\bat\s+/):[],y=u.match(/-?[\d.]+(px|%)/g)??[],M=Oo(s?i.slice(1):i,e);return M&&{kind:"radial",repeating:a,stops:M,circle:/circle/.test(u)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:y,at:h}}var un=new Map;function fi(t){let e=t.backgroundImage,n=/currentcolor/i.test(e)?`${e}|${t.color}`:e,o=un.get(n);if(o)return un.delete(n),un.set(n,o),o;if(un.size>=300){let a=un.keys().next().value;a!==void 0&&un.delete(a)}return o=nn(e,",").map(a=>pi(a,t.color)),un.set(n,o),o}function $o(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let n=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return n?`${n[1]} / 0)`:t}function Go(t,e,n,o=1){let a=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let u=1;u<a.length;u++){if(a[u]===null){let h=u;for(;a[h]===null;)h++;let y=a[u-1],M=Math.max(a[h],y);for(let m=u;m<h;m++)a[m]=y+(M-y)*(m-u+1)/(h-u+1)}a[u]=Math.max(a[u],a[u-1])}let i=[];t.forEach((u,h)=>{let y=a[h],M=t[h-1],m=t[h+1],N=!Dn(u.color),J=N&&!!M&&Dn(M.color),X=N&&!!m&&Dn(m.color);J&&i.push([y,$o(M.color)]),X&&i.push([y,$o(m.color)]),!J&&!X&&i.push([y,u.color])});let f=i[0][0],w=i[i.length-1][0],S=w-f;if(n&&S>1e-4){let u=Math.floor(-f/S),h=Math.ceil((o-f)/S)-u;if(h>200)return null;let y=i;i=[];for(let M=u;M<u+h;M++)for(let[m,N]of y)i.push([m+M*S,N]);f+=u*S,w=f+h*S}let s=Math.max(w-f,.02/Math.max(e,1e-6));return{from:f,to:f+s,stops:i.map(([u,h])=>[Math.min(1,Math.max(0,(u-f)/s)),h])}}function hi(t,e,n,o){if(e.kind==="linear"){let m=e.angle;if(e.corner){let ne=Math.atan2(o,n);m={tr:ne,br:Math.PI-ne,bl:Math.PI+ne,tl:-ne}[e.corner]??ne}let N=Math.sin(m),J=Math.cos(m),X=Math.abs(n*N)+Math.abs(o*J),A=Go(e.stops,X,e.repeating);if(!A)return;let R=ne=>n/2+N*X*(ne-.5),re=ne=>o/2-J*X*(ne-.5),F=t.createLinearGradient(R(A.from),re(A.from),R(A.to),re(A.to));for(let[ne,le]of A.stops)F.addColorStop(ne,le);t.fillStyle=F,t.fillRect(0,0,n,o);return}let[a,i]=Na(e.at,n,o),f=[Math.abs(a),Math.abs(n-a)],w=[Math.abs(i),Math.abs(o-i)],S=e.extent.startsWith("closest")?Math.min:Math.max,s=S(...f),u=S(...w);if(e.size.length?(s=Bn(e.size[0],n),u=e.size[1]?Bn(e.size[1],o):s):e.circle?s=u=e.extent.endsWith("corner")?Math.hypot(s,u):S(s,u):e.extent.endsWith("corner")&&(s*=Math.SQRT2,u*=Math.SQRT2),s<.01||u<.01)return;let h=Go(e.stops,s,e.repeating,Math.hypot(Math.max(...f)/s,Math.max(...w)/u));if(!h)return;let y=Math.max(0,s*h.from),M=t.createRadialGradient(0,0,y,0,0,Math.max(s*h.to,y+.001));for(let[m,N]of h.stops)M.addColorStop(m,N);t.save(),t.translate(a,i),t.scale(1,u/s),t.fillStyle=M,t.fillRect(-a,-i*s/u,n,o*s/u),t.restore()}function gi(t,e,n,o,a){let i=fi(e),f=nn(e.backgroundSize,","),w=nn(e.backgroundPosition,","),S=nn(e.backgroundRepeat,",");for(let s=i.length-1;s>=0;s--){let u=i[s];if(!u)continue;let h=null,y=n.w,M=n.h;if(u.kind==="url"){if(h=Uo(u.src),!La(h,a)||!Mn(h))continue;y=h.naturalWidth,M=h.naturalHeight}let m=f[s%f.length]??"auto";if(m==="cover"||m==="contain"){let b=(m==="cover"?Math.max:Math.min)(n.w/y,n.h/M);y*=b,M*=b}else{let[b="auto",E="auto"]=nn(m," "),G=y/M;b!=="auto"&&(y=Bn(b,n.w)),E!=="auto"&&(M=Bn(E,n.h)),h&&b!=="auto"&&E==="auto"&&(M=y/G),h&&b==="auto"&&E!=="auto"&&(y=M*G)}if(!(y>=.5&&M>=.5))continue;let[N,J]=Na(w[s%w.length]??"0% 0%",n.w-y,n.h-M),X=S[s%S.length]??"repeat",[A,R=A]=X.split(" "),re=X!=="repeat-y"&&A!=="no-repeat",F=X!=="repeat-x"&&R!=="no-repeat",ne=n.x+N,le=n.y+J,ce=re?Math.floor((o.x-ne)/y):0,Y=re?Math.floor((o.x+o.w-ne-.01)/y):0,O=F?Math.floor((o.y-le)/M):0,k=F?Math.floor((o.y+o.h-le-.01)/M):0;if(!((Y-ce+1)*(k-O+1)>400))try{for(let b=O;b<=k;b++)for(let E=ce;E<=Y;E++)t.save(),t.translate(ne+E*y,le+b*M),h?t.drawImage(h,0,0,y,M):hi(t,u,y,M),t.restore()}catch{t.restore()}}}function mi(t,e,n,o,a,i,f,w){let S=e.textContent??"",s=S.replace(/\s+/g," ").trim();if(!s)return;w.selectNodeContents(e);let u=[...w.getClientRects()].filter(R=>R.width>.5);if(!u.some(f))return;let h=n.textTransform;h==="uppercase"?s=s.toLocaleUpperCase(i):h==="lowercase"?s=s.toLocaleLowerCase(i):h==="capitalize"&&(s=s.replace(/(^|\s)(\S)/g,(R,re,F)=>re+F.toUpperCase()));let y=n.direction==="rtl";t.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=n.letterSpacing==="normal"?"0px":n.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=n.color,t.textBaseline="alphabetic";let M=t.measureText("Hg\xC4\xB0\xC5\x9F"),m=M.fontBoundingBoxAscent,N=M.fontBoundingBoxDescent,J=t.measureText(" ").width,X=s.split(" "),A=0;u.forEach((R,re)=>{let F="";if(re===u.length-1)F=X.slice(A).join(" ");else for(;A<X.length;){let ce=F?`${F} ${X[A]}`:X[A];if(F&&t.measureText(ce).width>R.width+1)break;F=ce,A++}if(!F||!f(R))return;let ne=re===0&&!y&&/^\s/.test(S)&&R.width-t.measureText(F).width>J*.5?J:0,le=R.top-a+(R.height-(m+N))/2+m;t.fillText(F,R.left-o+ne,le)})}var Zr;function bi(t,e,n,o){let a=t.getTransform(),i=a.a,f=a.d,w=Math.max(0,Math.floor(e.x*i+a.e)),S=Math.max(0,Math.floor(e.y*f+a.f)),s=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*i+a.e))-w,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*f+a.f))-S;if(s<1||u<1)return;let h=Math.ceil(o*i*3);Zr??=document.createElement("canvas"),Zr.width=s+2*h,Zr.height=u+2*h;let y=Zr.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,w,S,s,u,h,h,s,u),y.drawImage(Zr,h,h,1,u,0,h,h,u),y.drawImage(Zr,h+s-1,h,1,u,h+s,h,h,u),y.drawImage(Zr,0,h,s+2*h,1,0,0,s+2*h,h),y.drawImage(Zr,0,h+u-1,s+2*h,1,0,h+u,s+2*h,h),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,n),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(w,S,s,u),t.filter=`blur(${o*i}px)`,t.drawImage(Zr,w-h,S-h),t.restore())}function xi(t,e){let n=t.position!=="static",o=(n||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return o?[o<0?0:3,o]:[n||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function wi(t,e){if(!t||t==="none")return null;let n=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(n){let N=new Path2D;return N.addPath(new Path2D(n[1]),new DOMMatrix().translate(e.x,e.y)),N}let o=/^inset\((.*)\)$/s.exec(t);if(!o)return null;let[a,i=""]=o[1].split(/\s+round\s+/),f=(N,J)=>N.endsWith("%")?parseFloat(N)/100*J:parseFloat(N)||0,w=a.trim().split(/\s+/),S=f(w[0],e.h),s=f(w[1]??w[0],e.w),u=f(w[2]??w[0],e.h),h=f(w[3]??w[1]??w[0],e.w),y=Math.max(0,e.w-h-s),M=Math.max(0,e.h-S-u),m=new Path2D;return m.roundRect(e.x+h,e.y+S,y,M,Math.min(i?f(i.trim().split(/\s+/)[0],Math.min(y,M)):0,y/2,M/2)),m}var Ho=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Ta;function vi(t){if(Ta?.of===t)return Ta.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Ta={of:t,is:e},e}function Ra(t,e,n){let{origin:o,region:a,pinnedIn:i,skip:f,onStale:w,cacheKey:S=document.documentElement.className,found:s}=n,u=o.left,h=o.top,y=[],M=A=>!a||A.right>a.left&&A.left<a.right&&A.bottom>a.top&&A.top<a.bottom,m=vi(document.documentElement.lang),N=document.createRange(),J=(A,R,re=!1,F=getComputedStyle(A),ne)=>{if(f?.(A)||F.display==="none"||F.visibility==="hidden")return;let le=R*Number(F.opacity);if(le<.01)return;if(!re&&A!==e&&(F.position==="fixed"||F.position==="sticky")){y.push({element:A,opacity:R}),s?.pinned.push(A);return}let ce=()=>{let b=/flex|grid/.test(F.display),E=[];for(let G of A.childNodes){if(!(G instanceof Element)){E.push({node:G,childStyle:null,layer:1,z:0});continue}let V=getComputedStyle(G),pe;if(V.position!=="fixed"&&V.position!=="sticky"&&V.display!=="contents"&&(pe=G.getBoundingClientRect(),Ho(pe)||!M(pe)))continue;let[Z,B]=xi(V,b);E.push({node:G,childStyle:V,layer:Z,z:B,rect:pe})}E.sort((G,V)=>G.layer-V.layer||G.z-V.z);for(let{node:G,childStyle:V,rect:pe}of E)V?J(G,le,!1,V,pe):G.nodeType===Node.TEXT_NODE&&(t.globalAlpha=le,mi(t,G,F,u,h,m,M,N))};if(F.display==="contents"){ce();return}let Y=ne??A.getBoundingClientRect();if(Ho(Y)||!M(Y))return;if(s){if(re)s.touched=!0;else if(!s.loose){let b=A.style;s.loose=F.animationName!=="none"||F.backgroundImage!=="none"&&F.backgroundAttachment.includes("fixed")||!!b&&!!(b.transform||b.translate||b.rotate||b.scale)}}let O={x:Y.left-u,y:Y.top-h,w:Y.width,h:Y.height},k=wi(F.clipPath,O);k&&(t.save(),t.clip(k));try{X(A,F,Y,O,le,ce)}finally{k&&t.restore()}},X=(A,R,re,F,ne,le)=>{let ce=Math.min(parseFloat(R.borderTopLeftRadius)||0,re.width/2,re.height/2),Y=/blur\(([\d.]+)px\)/.exec(R.backdropFilter);Y&&bi(t,F,ce,Number(Y[1])),t.globalAlpha=ne;let O=R.backgroundClip!=="text";if(O&&Dn(R.backgroundColor)&&(t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,ce),t.fillStyle=R.backgroundColor,t.fill()),O&&R.backgroundImage!=="none"){let E={...F};a&&(E.x=Math.max(F.x,a.left-u),E.y=Math.max(F.y,a.top-h),E.w=Math.min(F.x+F.w,a.right-u)-E.x,E.h=Math.min(F.y+F.h,a.bottom-h)-E.y);let G=R.backgroundAttachment.includes("fixed")?{x:-u,y:-h,w:innerWidth,h:innerHeight}:F;t.save(),t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,ce),t.clip(),gi(t,R,G,E,w),t.restore()}let k=parseFloat(R.borderTopWidth)||0;if(k>0&&R.borderTopStyle!=="none"&&Dn(R.borderTopColor)&&(t.beginPath(),t.roundRect(F.x+k/2,F.y+k/2,F.w-k,F.h-k,Math.max(0,ce-k/2)),t.lineWidth=k,t.strokeStyle=R.borderTopColor,t.setLineDash(R.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),A instanceof SVGSVGElement){ui(t,A,R.color,F,w,S);return}if(A instanceof HTMLCanvasElement){A.width&&A.height&&Mn(A)&&t.drawImage(A,F.x,F.y,F.w,F.h);return}if(A instanceof HTMLImageElement){let E=A.currentSrc||A.src;if(!E)return;let G=A.complete&&A.naturalWidth&&Mn(A,E)?A:Uo(E);La(G,w)&&Mn(G,E)&&Bo(t,G,G.naturalWidth,G.naturalHeight,F,ce,R);return}if(A instanceof HTMLVideoElement){A.readyState>=2&&A.videoWidth&&Mn(A,A.currentSrc)&&Bo(t,A,A.videoWidth,A.videoHeight,F,ce,R);return}let b=A!==e&&R.overflow!=="visible"&&A!==document.body&&A!==document.documentElement;b&&(t.save(),t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,ce),t.clip()),le(),b&&t.restore()};J(e,1);for(let A=0;A<y.length;A++){if(i){let R=y[A].element.getBoundingClientRect();if(!(R.right>i.left&&R.left<i.right&&R.bottom>i.top&&R.top<i.bottom))continue}J(y[A].element,y[A].opacity,!0)}t.globalAlpha=1}function ea(t,e,n,o,a){Ra(t,e,{...a,origin:n,region:{left:n.left-o,top:n.top-o,right:n.left+n.width+o,bottom:n.top+n.height+o}})}function $t(t,e,{omega:n,zeta:o},a){let i=t.x-e;if(o>.9995){let S=t.v+n*i,s=Math.exp(-n*a);t.x=e+(i+S*a)*s,t.v=(t.v-n*S*a)*s}else{let S=n*Math.sqrt(1-o*o),s=(t.v+o*n*i)/S,u=Math.exp(-o*n*a),h=Math.cos(S*a),y=Math.sin(S*a),M=(i*h+s*y)*u;t.x=e+M,t.v=u*S*(s*h-i*y)-o*n*M}let f=Math.max(1,Math.abs(e)),w=Math.abs(t.x-e)<5e-4*f&&Math.abs(t.v)<.005*f;return w&&(t.x=e,t.v=0),!w}var Fn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Ke={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},Aa={...Fn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},yi={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Wo={...Fn,stack:3.5,hold:.5},Sl={...Aa,stack:Wo.stack,hold:Wo.hold},je={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},sr={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},bt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Hr={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Da(t){return Hr.on?Math.min(Math.max(Hr.reach*t,Hr.reachMin),Math.max(Hr.reachMin,Hr.reachMax)):0}var Br={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},In=new WeakSet;var Vo=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function _o(t,e,n=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*n/e+1)):0}var at=(t,e,n)=>t+(e-t)*n,ve=(t,e=0,n=1)=>Math.max(e,Math.min(n,t)),Dr=(t,e,n)=>{let o=ve((n-t)/(e-t));return o*o*(3-2*o)},pn=(t,e,n)=>[at(t[0],e[0],n),at(t[1],e[1],n),at(t[2],e[2],n)],jo=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,ki=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function ta(t){for(let e=t;e;e=e.parentElement){let n=getComputedStyle(e).backgroundColor;if(ki(n))return n}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Sn=120,Xo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],Mi=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,Si=`#version 300 es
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
`;function Ci(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let n=(d,p)=>{let T=e.createShader(d);return T?(e.shaderSource(T,p),e.compileShader(T),T):null},o=n(e.VERTEX_SHADER,Mi),a=n(e.FRAGMENT_SHADER,Si),i=e.createProgram();if(!o||!a||!i)return null;if(e.attachShader(i,o),e.attachShader(i,a),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){for(let d of[o,a])e.getShaderParameter(d,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(d));return null}e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let f=e.getAttribLocation(i,"a");e.enableVertexAttribArray(f),e.vertexAttribPointer(f,2,e.FLOAT,!1,0,0);let w=()=>{let d=document.createElement("canvas");return{canvas:d,ctx:d.getContext("2d")}},S=d=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,d?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},s=d=>{let p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),S(d),d&&e.generateMipmap(e.TEXTURE_2D),p},u=w(),h=(d,p,T,C)=>{let x=p.width,z=p.height;if(!d.tex||d.w!==x||d.h!==z?(d.tex&&e.deleteTexture(d.tex),d.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,d.tex),S(T),e.texStorage2D(e.TEXTURE_2D,T?Math.floor(Math.log2(Math.max(x,z)))+1:1,e.RGBA8,x,z),d.w=x,d.h=z,C=null):e.bindTexture(e.TEXTURE_2D,d.tex),C&&u.ctx){let P=Math.min(x,Math.max(u.canvas.width,C.w)),j=Math.min(z,Math.max(u.canvas.height,C.h));(u.canvas.width!==P||u.canvas.height!==j)&&(u.canvas.width=P,u.canvas.height=j),C={x:Math.min(C.x,x-P),y:Math.min(C.y,z-j),w:P,h:j};let _=u.ctx;_.globalCompositeOperation="copy",_.imageSmoothingEnabled=!1,_.drawImage(p,C.x,C.y,C.w,C.h,0,0,C.w,C.h),e.texSubImage2D(e.TEXTURE_2D,0,C.x,z-C.y-C.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else C=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,p);return T&&e.generateMipmap(e.TEXTURE_2D),C??null},y=w(),M=w();if(!y.ctx||!M.ctx)return null;let m=12,N=new Map,J=0,X=(d,p)=>{let T=w();return T.canvas.width=d,T.canvas.height=p,T},A=(d,p,T,C)=>{let x=`${d}x${p}|${T}x${C}`,z=N.get(x);if(!z){if(N.size>=m){let P="",j=1/0;for(let[te,H]of N)H.used<j&&([P,j]=[te,H.used]);let _=N.get(P);for(let te of _?[_.back,_.front]:[])te&&(te.canvas.width=te.canvas.height=0);N.delete(P)}N.set(x,z={back:X(d,p),front:null,used:0})}return T&&!z.front&&(z.front=X(T,C)),z.used=++J,z},R={most:2},re=(d,p)=>{let T=d.refraction;if(!T||d.blob?.material||ve(T.blurMix??1)<1)return 0;let C=Math.max(0,T.blur??0)*Math.min(1,Math.max(.05,d.tune?.frostEdge??1))*p;return C>0?ve(Math.floor(Math.log2(C*.8)-.5),0,R.most):0},F=new Map,ne=w();if(!ne.ctx)return null;let le=[],ce=new Map,Y=.5,O=400,k=2e3,b=!1,E=!1,G={back:s(!0),front:s(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,G.front),e.activeTexture(e.TEXTURE0);let V=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(i,"uBack"),0),e.uniform1i(e.getUniformLocation(i,"uFront"),1),e.uniform1i(e.getUniformLocation(i,"uAround"),2);let pe={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(i,"uFrostPic"),3);let Z=e.getUniformLocation(i,"uFrostPass"),B=0,W={tex:null,fbo:null,w:0,h:0,broken:!1},ee=(d,p)=>{if(W.broken)return!1;if(W.tex&&W.w>=d&&W.h>=p)return!0;let T=Math.max(W.w,d),C=Math.max(W.h,p);return W.tex&&e.deleteTexture(W.tex),W.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,W.tex),S(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,T,C),W.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,W.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,W.tex,0),W.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),W.w=T,W.h=C,!W.broken},ot=new Map,Mt=d=>(ot.has(d)||ot.set(d,e.getUniformLocation(i,d)),ot.get(d)??null),Fe=[],pt=[],wt=[],U=(d,p,T,C,x)=>{pt.push(d),wt.push(T===void 0?1:C===void 0?2:x===void 0?3:4),Fe.push(p,T??0,C??0,x??0)},Qt=new Map,me=()=>{for(let d=0;d<pt.length;d++){let p=d*4,T=Fe[p],C=Fe[p+1],x=Fe[p+2],z=Fe[p+3],P=Qt.get(pt[d]);if(P&&P[0]===T&&P[1]===C&&P[2]===x&&P[3]===z)continue;P?[P[0],P[1],P[2],P[3]]=[T,C,x,z]:Qt.set(pt[d],P=[T,C,x,z]);let j=Mt(pt[d]);wt[d]===1?e.uniform1f(j,T):wt[d]===2?e.uniform2f(j,T,C):wt[d]===3?e.uniform3f(j,T,C,x):e.uniform4f(j,T,C,x,z)}},ft=new WeakMap,Te=new Set,Ze=window.matchMedia("(prefers-reduced-motion: reduce)"),D=!1,ye=document.createElement("canvas");ye.width=ye.height=1;let I=ye.getContext("2d",{willReadFrequently:!0}),Se=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ze=new Map,De=d=>{if(!I)return[1,1,1,1];let p=Se.test(d)&&!/currentcolor/i.test(d),T=p?ze.get(d):void 0;if(T)return[T[0],T[1],T[2],T[3]];let C=document.createElement("span");C.style.color=d,document.body.appendChild(C);let x=getComputedStyle(C).color;C.remove(),I.clearRect(0,0,1,1),I.fillStyle=x,I.fillRect(0,0,1,1);let[z,P,j,_]=I.getImageData(0,0,1,1).data;return p&&(ze.size>400&&ze.clear(),ze.set(d,[z/255,P/255,j/255,_/255])),[z/255,P/255,j/255,_/255]},Ee={x:0,y:0,active:!1,moved:!1,mix:0},Le={x:0,y:0,over:null,id:-1},Ie=new Map,ar=!1,q=d=>d.canvas.parentElement,Ne=d=>!!d.blob&&Math.abs(Le.x-(d.sx-d.bodyX+d.blob.x))<=d.blob.hx&&Math.abs(Le.y-(d.sy+d.blob.y))<=d.blob.hy,oe=(d,p)=>{if((Math.abs(Le.x-p.sx)>p.hx||Math.abs(Le.y-p.sy)>p.hy)&&!Ne(p))return!1;if(p.free)return!0;let T=q(d);return!!T&&Le.over instanceof Node&&T.contains(Le.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')},we=d=>{let p=q(d);for(let[T,C]of Ie){let x=q(T);if(T!==d&&!C.free&&T.visible&&p&&x&&x!==p&&p.contains(x)&&oe(T,C))return!1}return!0},Ue=(d,p,T)=>{let C=Ie.get(d);if(!C)return!1;let x=C.press||C.key,z=je.on&&x?je.press:0;if(T){let P=C.glow.x!==z;return C.glow.x=z,C.glow.v=0,P}return $t(C.glow,z,x?{omega:2*Math.PI/Math.max(je.rise,.01),zeta:ve(1-je.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(je.fade,.01),zeta:1},p)},ht=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",He=new Map,Rt=(d,p=!1)=>{if(p)return{...Rt(d),...yi};if(d<=0)return Fn;if(d>=1)return Aa;let T={...Fn};for(let C of Object.keys(T))T[C]=at(Fn[C],Aa[C],d);return T},St=(d,p,T,C,x,z=!1,P=!1)=>{let j=q(d);if(!j)return null;let _=He.get(d);_||He.set(d,_={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let te=j.getBoundingClientRect();_.glow.x<.08&&(_.spread.x=_.spread.v=0),_.x=p===void 0?0:ve(p-(te.left+te.width/2),-te.width/2,te.width/2),_.y=T===void 0?0:ve(T-(te.top+te.height/2),-te.height/2,te.height/2),_.choice=!!C,_.halo=z,_.brief=P,_.height=(C??x??j).offsetHeight,_.small=C?0:1-Dr(2,2.4,(x??j).offsetWidth/Math.max(_.height,1));let H=Rt(_.small,_.brief);return _.level=Math.min(Math.max(_.glow.x,0)+(C?H.select:1),H.stack),_.hold=H.hold,We(),_},Ct=(d,p,T)=>{let C=He.get(d);if(!C)return!1;if(T){let te=C.glow.x!==0;return C.glow.x=C.glow.v=C.spread.x=C.spread.v=C.hold=0,te}let x=C.by!==-1||C.key||C.hold>0,z=C.hold>0;C.hold=Math.max(0,C.hold-p);let P=Rt(C.small,C.brief),j=$t(C.glow,x?C.level:0,{omega:x?P.riseSpeed:P.fadeSpeed,zeta:1},p),_=$t(C.spread,x||C.glow.x>.004?1:0,{omega:P.spreadSpeed,zeta:1},p);return z||j||_&&C.glow.x>.004},vt=d=>{let p=He.get(d);if(!p||p.glow.x<=.004)return;let T=Rt(p.small,p.brief),C=Math.max(.5,d.grow??1),x=ve(p.spread.x),z=p.choice?T.selectReach+T.selectSpread*x:T.reach+T.spread*x;return{x:p.x/C,y:p.y/C,r:p.height*z,amount:Math.max(0,p.glow.x)*T.amount,blob:1,halo:p.halo?{around:"body",amount:T.halo}:void 0}},Dt=new Map,Gt=d=>{let p=Dt.get(d);return p||Dt.set(d,p={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),p},pr=(d,p)=>{let T=d.getBoundingClientRect();return{x:T.left+T.width/2-p.x.x,y:T.top+T.height/2-p.y.x}},Vt=(d,p)=>{p.by=null,d.held=!1},jt=(d,p,T)=>{let C=Dt.get(d);if(!C&&d.grow===void 0)return!1;let x=q(d);if(!x)return!1;let z=C??Gt(d);z.by&&(d.pull!==!0||!bt.on)&&Vt(d,z);let P=1,j=1,_=!1;if(T)z.x.x=z.x.v=z.y.x=z.y.v=z.driftX=z.driftY=0;else if(z.by||z.x.x!==0||z.y.x!==0||z.x.v!==0||z.y.v!==0||z.driftX!==0||z.driftY!==0){let Tt=Math.max(x.offsetWidth,1),Qe=Math.max(x.offsetHeight,1),dt=Math.max(Tt,Qe),et=dt<=bt.smallUntil,Re=0,it=0,he=z.by;if(he){let l=pr(x,z),de=et?he.nowX-he.x-(l.x-he.cx):he.nowX-ve(he.nowX,l.x-Tt/2,l.x+Tt/2),ue=et?he.nowY-he.y-(l.y-he.cy):he.nowY-ve(he.nowY,l.y-Qe/2,l.y+Qe/2),nt=et?bt.smallReach+bt.smallReachPerPx*dt:Math.min(bt.reachMax,bt.reach+bt.reachPerPx*dt);Re=_o(de,nt,bt.resistance),it=_o(ue,nt,bt.resistance),p>0&&(z.driftX+=((l.x-he.lastX)/p-z.driftX)*Math.min(1,p*bt.driftIn),z.driftY+=((l.y-he.lastY)/p-z.driftY)*Math.min(1,p*bt.driftIn)),he.lastX=l.x,he.lastY=l.y}else z.driftX=Math.abs(z.driftX)<1?0:z.driftX*Math.exp(-p*bt.driftOut),z.driftY=Math.abs(z.driftY)<1?0:z.driftY*Math.exp(-p*bt.driftOut);let tt=he?{omega:2*Math.PI/(bt.follow+bt.followPerPx*he.size),zeta:1}:{omega:2*Math.PI/bt.release,zeta:1-bt.releaseBounce},Nt=$t(z.x,Re,tt,p),ge=$t(z.y,it,tt,p),ke=et?bt.smallStretchMax:bt.stretchMax,Me=(l,de,ue)=>Math.min(ke,bt.stretch*Math.abs(l.x)/de+bt.stretchPerSpeed*Math.abs(l.v)+bt.stretchPerDrift*Math.abs(ue)),tr=Me(z.x,Tt,z.driftX),rt=Me(z.y,Qe,z.driftY);P=(1+tr)/Math.sqrt(1+rt),j=(1+rt)/Math.sqrt(1+tr),_=!!he||Nt||ge||z.driftX!==0||z.driftY!==0}let te=Math.abs(z.x.x)>.01||Math.abs(z.y.x)>.01,H=`${z.x.x.toFixed(3)}px`,xe=`${z.y.x.toFixed(3)}px`,fe=te?z.own?`calc(${z.own[0]} + ${H}) calc(${z.own[1]??"0px"} + ${xe})`:`${H} ${xe}`:"",ae=d.grow??1,Pe=Math.abs(P-1)<1e-4&&Math.abs(j-1)<1e-4,yt=Pe?ae===1?"":ae.toFixed(4):`${(ae*P).toFixed(5)} ${(ae*j).toFixed(5)}`;(fe!==z.moved||yt!==z.scaled)&&(_=!0),fe!==z.moved&&(x.style.translate=z.moved=fe),yt!==z.scaled&&(x.style.scale=z.scaled=yt);let ie=d.pulled??(d.pulled={x:0,y:0,sx:1,sy:1});return ie.x=te?z.x.x:0,ie.y=te?z.y.x:0,ie.sx=Pe?1:P,ie.sy=Pe?1:j,_},be=d=>{let p=Ee.x-d.screenX,T=Ee.y-d.screenY,C=Math.hypot(p,T),x=d.cursorLight?Ee.mix:0;return{aim:x>0&&C>.5?Math.round(Math.atan2(T,p)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:x}},lt=(d,p)=>{let T=je.on&&p.pointerLight!==!1?ve(d.glow.x):0;if(T<=0)return null;let C=.2126*p.surface[0]+.7152*p.surface[1]+.0722*p.surface[2],x=d.onBlob&&d.blob?Math.max(d.blob.hx,d.blob.hy):Math.max(p.hx,p.hy),z=ve(je.size*2*x,je.sizeMin,Math.max(je.sizeMin,je.sizeMax));return[d.x,d.y,z,T*ve(at(je.strengthDark,je.strength,Dr(.25,.6,C)))]},qe=4,lr=Array.from({length:qe},(d,p)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(T=>`${T}[${p}]`)),mn=Array.from({length:qe},(d,p)=>`uNearPair[${p}]`),er=lr[0].length*4+2,Ur=d=>d.refraction?d.strength*Math.max(0,d.tune?.mirror??1)*ve((1-d.refraction.frost)/.4):0,Ir=d=>{let p=d.reflection?ve(d.reflection.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)):0;return{deep:Math.max(.01,Ke.depth)*Math.max(1,Math.min(d.hx,d.hy,p||1/0)),reach:Ur(d)>0&&d.reflection?p:0,soft:Math.max(0,Ke.soft)*p}},st=new Map,wr=new Set,Et=!1,Er=(d,p)=>{let T=q(d);if(!T||!p||p.width<2||p.height<2)return null;let C=p.scale&&p.scale>0?p.scale:1,x=Math.max(0,Math.min(p.radius,p.hx-.5,p.hy-.5)),z=p.refraction?(p.band??0)*p.unit:0;return{v:d,m:p,host:T,g:C,sx:p.screenX,sy:p.screenY,x:p.screenX+p.bodyX*C,y:p.screenY,hx:Math.max(p.hx,.5*p.unit)*C,hy:Math.max(p.hy,.5*p.unit)*C,r:x*C,fr:Math.min(Math.max(x,z),Math.max(0,Math.min(p.hx,p.hy)-.5))*C,rest:Sn*p.unit*C,du:p.unit*C}},Qr=(d,p,T,C,x)=>{let z=1/d.du,P=p.m,j=P.refraction,_=P.border?Math.max(0,P.borderWidth??1):0,te=P.border??P.color;x.push((p.x-d.sx)*z,(p.y-d.sy)*z,p.hx*z,p.hy*z),x.push(p.r*z,p.fr*z,Math.max(T*z,.001),Math.max(P.bevel,2)*p.du*z),x.push(P.color[0],P.color[1],P.color[2],j?ve(j.frost):0),x.push(te[0],te[1],te[2],_>0?ve(P.borderAlpha??1):0),x.push((j?.refract??0)*p.du*z,j?1:0,_*p.g*z,be(P).aim),x.push(P.shadow*P.strength,P.shadowSoftness*p.du*z,P.shadowOffset*p.du*z,p.du*z);let H=Ir(P),xe=Ur(d.m);x.push(H.deep*p.g*z,H.reach*p.g*z,H.soft*p.g*z,xe>0?Ur(P)/xe:0);let fe=P.glow??vt(p.v);fe?x.push((p.sx+fe.x*p.g-d.sx)*z,(p.sy+fe.y*p.g-d.sy)*z,fe.r*p.g*z,Math.max(0,fe.amount)):x.push(0,0,1,0);let ae=Ie.get(p.v),Pe=ae?lt(ae,P):null;Pe?x.push((p.sx+Pe[0]*p.g-d.sx)*z,(p.sy+Pe[1]*p.g-d.sy)*z,Pe[2]*p.g*z,Pe[3]):x.push(0,0,1,0),x.push(d.host.compareDocumentPosition(p.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,C)},Oe=d=>{let p=[],T=new Set;for(let P of Te){if(P.button!==!0||!P.visible)continue;T.add(P);let j=d.get(P);j===void 0&&d.set(P,j=P.lens(!1));let _=Er(P,j);_&&p.push(_)}wr=T;let C=new Set,x=new Set,z=new Set;for(let P of p){let j=[];for(let fe of p){if(fe===P||P.host.contains(fe.host)||fe.host.contains(P.host))continue;let ae=Da(Math.min(P.rest,fe.rest));if(ae<=0)continue;let Pe=Math.max(Math.abs(fe.x-P.x)-P.hx-fe.hx,Math.abs(fe.y-P.y)-P.hy-fe.hy),yt=ae*(1-Dr(.5,1,Pe/ae));yt>.05&&j.push({b:fe,gap:Pe,k:yt,join:(1-Dr(ae/4,ae/2,Pe))*ve(Hr.light)})}j.sort((fe,ae)=>fe.gap-ae.gap);let _=[],te=[];for(let{b:fe,k:ae,join:Pe}of j.slice(0,qe))Qr(P,fe,ae,Pe,_),te.push(fe.host);let H=st.get(P.v);((H?.length??0)!==_.length||_.some((fe,ae)=>fe!==H[ae]))&&C.add(P.v),_.length?(st.set(P.v,_),z.add(P.v)):st.delete(P.v);let xe=P.v.near??[];(xe.length!==te.length||te.some(fe=>!xe.includes(fe)))&&(P.v.near=te.length?te:void 0,x.add(P.v))}for(let P of[...st.keys()])z.has(P)||(st.delete(P),C.add(P));return{changed:C,regrouped:x}},Jt={grain:32,most:.85},Bt=(d,p,T,C,x,z)=>{let P=p.refraction;if(!P?.part||z||(P.blur??0)>0||(P.radial??0)>0||P.bezel&&P.bezel.depth>0||P.magnify<=-1||p.blob||p.droplet&&p.droplet.r>0||p.droplets?.length||d.button===!0&&Hr.on&&st.get(d)?.length)return null;let j=p.unit,_=P.magnify>=0?1:1/(1+P.magnify),te=Math.max(p.hx,j/2)+2,H=Math.max(p.hy,j/2)+2,xe=Math.abs(P.refract)*(1+.35*Math.abs(P.dispersion))*j,fe=Math.max(P.blurCenter,P.blurEdge)+Math.log2(Math.max(j*T/2.27,.001)),ae=2**(Math.ceil(Math.max(fe,0))+2)+4,Pe=(dt,et,Re)=>{let it=Math.max(0,Math.floor(ve(dt*T,0,Re)-ae)),he=Math.min(Re,Math.ceil(ve(et*T,0,Re)+ae)),tt=Math.min(Re,Math.ceil((he-it)/Jt.grain)*Jt.grain);return[Math.max(0,Math.min(it,Re-tt)),tt]},[yt,ie]=Pe(p.cx+Math.min(0,_*(p.bodyX-te))-xe,p.cx+Math.max(0,_*(p.bodyX+te))+xe,C),[Tt,Qe]=Pe(p.cy-_*H-xe,p.cy+_*H+xe,x);return ie*Qe<Jt.most*C*x?{x:yt,y:Tt,w:ie,h:Qe}:null},Ht=(d,p)=>!d||!!p&&d.x<=p.x&&d.y<=p.y&&d.x+d.w>=p.x+p.w&&d.y+d.h>=p.y+p.h,Ft={pad:3,most:.85},Ve=(d,p,T,C,x,z)=>{if(x||z||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length)return null;let P=d.unit,j=Math.max(d.hx/P,.5),_=Math.max(d.hy/P,.5),te=j,H=_,xe=_;if(d.shadow*d.strength>0){let dt=d.shadowSoftness,et=d.shadowOffset;if(!(dt>0)||!Number.isFinite(et))return null;te=j+1.5*dt,H=_+Math.max(0,dt-et,1.5*dt-1.6*et),xe=_+Math.max(0,dt+et,1.5*dt+1.6*et)}let fe=P*p,ae=(d.cx+d.bodyX)/P,Pe=d.cy/P,yt=Math.max(0,Math.floor((ae-te)*fe)-Ft.pad),ie=Math.min(T,Math.ceil((ae+te)*fe)+Ft.pad),Tt=Math.max(0,Math.floor((Pe-H)*fe)-Ft.pad),Qe=Math.min(C,Math.ceil((Pe+xe)*fe)+Ft.pad);return ie>yt&&Qe>Tt&&(ie-yt)*(Qe-Tt)<Ft.most*T*C?{x:yt,y:Tt,w:ie-yt,h:Qe-Tt}:null},It=(d,p,T,C)=>{let x=C!==void 0?C:d.lens(p),z=ft.get(d);if(z||ft.set(d,z={sent:[],box:""}),!x||x.width<2||x.height<2){d.ctx.clearRect(0,0,d.canvas.width,d.canvas.height),z.sent.length=0;return}let P=`${x.left}|${x.top}|${x.width}|${x.height}`;if(P!==z.box){z.box=P;let Q=d.canvas.style;Q.left=`${x.left}px`,Q.top=`${x.top}px`,Q.width=`${x.width}px`,Q.height=`${x.height}px`}let j=Math.min(window.devicePixelRatio||1,2),_=Math.max(2,Math.round(x.width*j)),te=Math.max(2,Math.round(x.height*j));(d.canvas.width!==_||d.canvas.height!==te)&&(d.canvas.width=_,d.canvas.height=te,z.sent.length=0);let H=x.unit,xe=x.refraction,fe=!0,ae,Pe,yt=!!xe&&xe.paint.length>1,ie=re(x,j),Tt=xe?.part?Bt(d,x,j,_,te,ie):null;if(xe){ae=F.get(d),ae||F.set(d,ae={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let Q=performance.now(),Lt=ae.w===_&&ae.h===te&&ae.skip===ie,mt=Ht(ae.held,Tt);if(fe=!T&&Lt&&mt&&Q-ae.at<V,!fe){let Xe=ie?Math.max(2,Math.ceil(_/2**ie)):_,gr=ie?Math.max(2,Math.ceil(te/2**ie)):te,Pt=A(Xe,gr,yt?_:0,yt?te:0);Pt.back.ctx.setTransform(1,0,0,1,0,0),Pt.back.ctx.clearRect(0,0,Xe,gr),ie?Pt.back.ctx.setTransform(Xe/x.width,0,0,gr/x.height,0,0):Pt.back.ctx.setTransform(j,0,0,j,0,0),yt&&Pt.front&&(Pt.front.ctx.setTransform(1,0,0,1,0,0),Pt.front.ctx.clearRect(0,0,_,te),Pt.front.ctx.setTransform(j,0,0,j,0,0)),fe=xe.paint(Pt.back.ctx,(Pt.front??M).ctx)===!1&&Lt&&mt,fe||(Pe=Pt,ae.w=_,ae.h=te,ae.skip=ie,ae.at=Q)}}Fe.length=pt.length=wt.length=0;let Qe=xe?ve((1-xe.frost)/.4):0,dt=x.strength*Math.max(0,x.tune?.mirror??1)*Qe,et=dt>.001?x.reflection:void 0;if(p&&x.reflection&&!et){let Q=ce.get(d);Q&&(Q.due=!0)}let Re;if(et){let Q=ce.get(d);Q||ce.set(d,Q={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let Lt=Q,mt=ve(et.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)),Xe=Math.max(2,Math.ceil((x.width+2*mt)*Y)),gr=Math.max(2,Math.ceil((x.height+2*mt)*Y)),Pt=performance.now();if((p||et.live&&T||Q.w!==Xe||Q.h!==gr||Q.reach!==mt)&&(Q.due=!0),Q.due&&Q.w&&b&&!et.live&&Pt-Q.at<k)Q.busy=!0;else if(Q.due&&Q.w&&Pt-Q.at<O)Q.timer||(Q.timer=window.setTimeout(()=>{Lt.timer=0,ce.get(d)===Lt&&(d.repaint=!0,We())},O-(Pt-Q.at)));else if(Q.due){Q.due=!1,(ne.canvas.width!==Xe||ne.canvas.height!==gr)&&(ne.canvas.width=Xe,ne.canvas.height=gr);let sn=ne.ctx;sn.setTransform(1,0,0,1,0,0),sn.clearRect(0,0,Xe,gr),sn.setTransform(Y,0,0,Y,mt*Y,mt*Y),et.paint(sn,mt),Re=Q,Q.w=Xe,Q.h=gr,Q.at=Pt,Q.left=x.left,Q.top=x.top,Q.reach=mt,le.push(Q),fe=!1}U("uAroundBox",(Q.left-x.left-Q.reach)/H,(Q.top-x.top-Q.reach)/H,Q.w/Y/H,Q.h/Y/H),U("uAroundScale",Y*H),U("uReach",mt/H)}else U("uAroundBox",0,0,1,1),U("uAroundScale",1),U("uReach",0);U("uTextured",xe?1:0),U("uRefract",xe?.refract??0),U("uMag",xe?.magnify??0),U("uDisp",xe?.dispersion??0),U("uBlurCenter",xe?.blurCenter??0),U("uBlurEdge",xe?.blurEdge??0),U("uBlurShift",Math.log2(Math.max(H*j/2.27,.001))),U("uFrost",xe?.frost??0),U("uBackSkip",ie),U("uFrostBlur",Math.max(0,xe?.blur??0)/H),U("uFrostMix",ve(xe?.blurMix??1));let it=Math.max(0,xe?.radial??0);U("uRadial",it*window.innerWidth/H,it*window.innerHeight/H);let he=xe?.bezel&&xe.bezel.depth>0?xe.bezel:void 0;U("uBezel",he?he.depth/H:0,he?he.bend/H:0,he?ve(he.zoom??1,.25,8):1,he?Math.max(0,he.split??0):0),U("uBezelShine",he?ve(he.shine??0):0),U("uCssPx",1/H),U("uSize",_,te),U("uUnit",H*j),U("uDevicePx",1/(H*j)),U("uCenter",x.cx/H,x.cy/H),U("uHalf",Math.max(x.hx/H,.5),Math.max(x.hy/H,.5));let tt=Math.max(0,Math.min(x.radius,x.hx-.5,x.hy-.5)/H);U("uRadius",tt);let Nt=xe?he?he.depth/H:x.band??0:0;U("uBand",Nt);let ge=Q=>Math.min(Math.max(Q,Nt),Math.max(0,(Math.min(x.hx,x.hy)-.5)/H));U("uFieldRadius",ge(tt));let[ke,Me,tr,rt]=x.corners?x.corners.map(Q=>Math.max(0,Math.min(Q,x.hx-.5,x.hy-.5)/H)):[tt,tt,tt,tt];U("uCorners",ke,Me,tr,rt),U("uFieldCorners",ge(ke),ge(Me),ge(tr),ge(rt)),U("uBodyX",x.bodyX/H),U("uDrop",(x.droplet?.x??0)/H,(x.droplet?.r??0)/H,(x.droplet?.k??0)/H);let l=x.droplets,de=l?Math.min(Xo.length,l.length):0;U("uDropCount",de);for(let Q=0;Q<de;Q++)U(Xo[Q],l[Q].x/H,l[Q].y/H,l[Q].r/H,l[Q].k/H);let ue=x.blob;U("uBlob",(ue?.x??0)/H,(ue?.y??0)/H,(ue?.hx??0)/H,(ue?.hy??0)/H),U("uBlobShape",(ue?.r??0)/H,(ue?.k??0)/H),U("uBlobNeck",(ue?.neck?.x??0)/H,(ue?.neck?.w??0)/H),U("uBlobFade",ue?.fade?.amount??0,ue?.fade?.reach??.5);let nt=ue?.material;U("uBlobMat",ve(nt?.frost??0),Math.max(0,nt?.blur??0)/H,Math.max(.05,nt?.bendCurve??1.6),.35*Math.max(.05,nt?.bendDepth??1)),U("uBlobLine",Math.max(0,nt?.borderWidth??0)/H,ve(nt?.borderAlpha??0),nt?1:0,ve(nt?.borderShade??1));let ct=nt?.color??x.color;U("uBlobLook",ct[0],ct[1],ct[2],Math.max(0,nt?.saturation??x.tune?.saturation??1)),U("uBevel",Math.max(x.bevel,2));let se=x.tune??{};U("uRim",.55*x.strength*(se.rim??1)),U("uCaustic",.08*x.strength*(se.caustic??1)),U("uInner",.1*x.strength*(se.inner??1)),U("uTopRefl",.3*x.strength*(se.reflection??1)),U("uTopBase",.02*x.strength*(se.reflection??1)),U("uRimWidth",Math.max(.05,se.rimWidth??1)),U("uFresnel",.02*(se.fresnel??1));let gt=x.reflection?ve(x.reflection.height*Ke.reach,Ke.reachMin,Math.max(Ke.reachMin,Ke.reachMax)):0,$r=Math.max(.01,Ke.depth)*Math.max(1,Math.min(x.hx,x.hy,gt||1/0))/H;U("uMirror",ve(Ke.line)*dt,Ke.band*dt,$r,ve(Ke.dim)),U("uSoft",Math.max(0,Ke.soft)*gt/H);let Rr=Math.max(Ke.near+Ke.mid+Ke.far,.001);U("uSeen",Ke.near/Rr,Ke.mid/Rr,Ke.far/Rr,Math.max(0,Ke.gain)),U("uBounce",Math.max(0,Ke.bounce),ve(Ke.tint)*Qe),U("uFall",Math.max(.05,Ke.fall)),U("uUnder",Math.max(0,Ke.under),Math.max(Ke.under+.001,Ke.underFull)),U("uBendCurve",Math.max(.05,se.bendCurve??1.6)),U("uEdgeBand",.35*Math.max(.05,se.bendDepth??1)),U("uSaturation",Math.max(0,se.saturation??1)),U("uFrostEdge",Math.max(.05,se.frostEdge??1)),U("uShadow",x.shadow*x.strength),U("uShadowSoft",x.shadowSoftness),U("uShadowOffset",x.shadowOffset),U("uShadowFlush",x.shadowFlush?1:0),U("uSurface",...x.surface),U("uColor",...x.color),U("uEdgeClear",x.edgeClear),U("uBorder",...x.border??x.color);let yr=x.outline&&x.outline.alpha>0?Math.max(0,x.outline.width):0;U("uBorderWidth",x.border?(Math.max(0,x.borderWidth??1)+yr)/H:0),U("uOutline",...x.outline?.color??x.color,yr?ve(x.outline.alpha):0),U("uOutlineWidth",yr/H),U("uBorderAlpha",ve(x.borderAlpha??1));let{aim:Xr,mix:on}=be(x);U("uLightDir",Math.cos(Xr),Math.sin(Xr)),U("uLightMix",on);let rr=x.glow??vt(d);U("uGlow",(rr?.x??0)/H,(rr?.y??0)/H,(rr?.r??0)/H,Math.max(0,rr?.amount??0)),U("uGlowHalo",rr?.halo?rr.halo.around==="blob"&&ue?2:1:0,ve(rr?.halo?.amount??0)),U("uGlowBlob",ve(rr?.blob??1));let _e=Ie.get(d),kr=x.lightOf&&x.lightOf!==d?Ie.get(x.lightOf):void 0;if(kr)_e={...kr,x:kr.x+kr.sx-kr.bodyX-x.screenX,y:kr.y+kr.sy-x.screenY};else if(je.on&&x.pointerLight!==!1){if(!_e){let Lt=q(d);_e={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!Lt&&getComputedStyle(Lt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Ie.set(d,_e)}_e.sx=x.screenX+x.bodyX,_e.sy=x.screenY,_e.hx=x.hx,_e.hy=x.hy,_e.bodyX=x.bodyX,_e.blob=ue?{x:ue.x,y:ue.y,hx:ue.hx,hy:ue.hy}:null;let Q=_e.press||Le.id!==-1&&oe(d,_e)&&we(d);Q!==_e.press&&(ar=!0,Q&&(_e.x=Le.x-x.screenX,_e.y=Le.y-x.screenY,_e.onBlob=Ne(_e)&&(Math.abs(Le.x-_e.sx)>_e.hx||Math.abs(Le.y-_e.sy)>_e.hy))),_e.press=Q}let Pr=_e?lt(_e,x):null;Pr?U("uLight",Pr[0]/H,Pr[1]/H,Pr[2]/H,Pr[3]):U("uLight",0,0,1,0);let cr=d.button===!0&&Hr.on?st.get(d):void 0,Vr=cr?Math.min(qe,cr.length/er):0;U("uNearCount",Vr),Vr&&U("uNearFade",Math.max(.01,Hr.lightFade));for(let Q=0;Q<Vr;Q++){let Lt=lr[Q];for(let mt=0;mt<Lt.length;mt++){let Xe=Q*er+mt*4;U(Lt[mt],cr[Xe],cr[Xe+1],cr[Xe+2],cr[Xe+3])}U(mn[Q],cr[Q*er+er-2],cr[Q*er+er-1])}if(fe&&z.sent.length===Fe.length&&Fe.every((Q,Lt)=>Q===z.sent[Lt]))return;z.sent=Fe.slice(),t.width<_||t.height<te?(t.width=Math.max(t.width,_),t.height=Math.max(t.height,te)):Te.size<=1&&(t.width>Math.max(_*2,1024)||t.height>Math.max(te*2,1024))&&(t.width=Math.max(_,256),t.height=Math.max(te,256)),e.viewport(0,0,_,te),e.activeTexture(e.TEXTURE0),ae&&Pe?ae.held=h(ae.back,Pe.back.canvas,!0,Tt):e.bindTexture(e.TEXTURE_2D,ae?.back.tex??G.back),e.activeTexture(e.TEXTURE1),ae&&Pe?.front&&yt?h(ae.front,Pe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,yt&&ae?.front.tex||G.front),e.activeTexture(e.TEXTURE2),Re?h(Re.pic,ne.canvas,!0):e.bindTexture(e.TEXTURE_2D,et&&ce.get(d)?.pic.tex||G.back),me();let Ut=xe&&!ue?.material?Math.max(0,xe.blur??0)*Math.min(1,Math.max(.05,se.frostEdge??1))*j:0,zt=Ut>=pe.sigma&&4*x.hx*x.hy*j*j>=pe.area?Math.min(pe.most,Math.floor(Ut/pe.texel)):0,jr=zt>=2?Math.ceil(_/zt)+1:0,qr=zt>=2?Math.ceil(te/zt)+1:0;if(zt>=2&&ee(jr,qr)){let Q=1/(zt*W.w),Lt=1/(zt*W.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,G.front),e.bindFramebuffer(e.FRAMEBUFFER,W.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,jr,qr),e.uniform4f(Z,1,zt,Q,Lt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,_,te),e.bindTexture(e.TEXTURE_2D,W.tex),e.uniform4f(Z,2,zt,Q,Lt),B=2}else B&&(e.uniform4f(Z,0,1,0,0),B=0);let Ot=Ve(x,j,_,te,Vr,!!rr?.halo);Ot&&(e.enable(e.SCISSOR_TEST),e.scissor(Ot.x,te-Ot.y-Ot.h,Ot.w,Ot.h)),e.drawArrays(e.TRIANGLES,0,3),d.ctx.clearRect(0,0,_,te),Ot?(e.disable(e.SCISSOR_TEST),d.ctx.drawImage(t,Ot.x,t.height-te+Ot.y,Ot.w,Ot.h,Ot.x,Ot.y,Ot.w,Ot.h)):d.ctx.drawImage(t,0,t.height-te,_,te,0,0,_,te),d.drawn?.()},fr=new Set,dr=d=>{let p=!1;for(let T of[...fr])T(d)?p=!0:fr.delete(T);return p},$e=!1,or=0,qt=d=>{let p=or?Math.min((d-or)/1e3,.03333333333333333):.016666666666666666;or=d,$e=dr(p),$e?requestAnimationFrame(qt):or=0},Or=()=>{$e||!fr.size||($e=!0,requestAnimationFrame(qt))},_t=0,Yt=0,Tr=d=>{if(_t=0,D)return;let p=Yt?Math.min((d-Yt)/1e3,1/30):1/60;Yt=d;let T=Ze.matches,C=Ee.active&&!T?1:0,x=Ee.mix;Ee.mix+=(C-Ee.mix)*Math.min(1,p*6),Math.abs(Ee.mix-C)<.002&&(Ee.mix=C);let z=Ee.moved||Ee.mix!==x;Ee.moved=!1;let P=Ee.mix!==C;b=E||P,dr(p)&&(P=b=!0);let j=Hr.on;if(!j&&st.size){for(let H of st.keys())H.near=void 0,H.dirty=!0;st.clear()}let _=[],te=Et;Et=!1;for(let H of Te){let xe=H.step(p,T),fe=jt(H,p,T),ae=xe||fe,Pe=Ue(H,p,T),yt=Ct(H,p,T),ie=Pe||yt;(ae||ie)&&(P=b=!0);let Tt=j&&H.button===!0;if(Tt&&H.visible!==wr.has(H)&&(te=!0),!H.visible)continue;let Qe=H.repaint===!0;if(ae||ie||H.dirty||Qe||z){let dt=H.dirty;H.dirty=!1,H.repaint=!1,Tt?_.push({v:H,refresh:dt,repaint:ae||dt||Qe}):It(H,dt,ae||dt||Qe)}}if(j&&(_.length||te)){let H=new Map;for(let ae of _)H.set(ae.v,ae.v.lens(ae.refresh));let{changed:xe,regrouped:fe}=Oe(H);for(let ae of _)It(ae.v,ae.refresh,ae.repaint||fe.has(ae.v),H.get(ae.v));for(let ae of xe)ae.visible&&!_.some(Pe=>Pe.v===ae)&&It(ae,!1,fe.has(ae),H.get(ae))}if(ar&&(P=!0),ar=!1,P)for(let H of le)H.busy=!0;if(le.length=0,E=P,P)We();else{_t||(Yt=0);let H=!1;for(let[xe,fe]of ce)fe.busy&&(fe.busy=!1,fe.due=!0,fe.at=0,xe.repaint=!0,H=!0);H&&We()}},We=()=>{!_t&&!D&&(_t=requestAnimationFrame(Tr))},Je=()=>{for(let d of Te)d.dirty=!0;We()};window.addEventListener("pointermove",d=>{d.pointerType==="mouse"&&(Ee.x=d.clientX,Ee.y=d.clientY,Ee.active=!0,Ee.moved=!0,We())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Ee.active=!1,Ee.moved=!0,We()}),window.addEventListener("pointerdown",d=>{if(!bt.on||d.button!==0||Ze.matches||!(d.target instanceof Node)||In.has(d))return;let p=null,T=null;for(let z of Te){let P=q(z);if(!(z.pull!==!0||!P||!P.contains(d.target)||P.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(Dt.get(z)?.by)return;(!T||T.contains(P))&&(p=z,T=P)}}if(!p||!T)return;let C=Gt(p);if(!C.moved){let z=getComputedStyle(T).translate;C.own=!z||z==="none"?null:z.split(" ")}let x=pr(T,C);C.by={id:d.pointerId,x:d.clientX,y:d.clientY,nowX:d.clientX,nowY:d.clientY,cx:x.x,cy:x.y,lastX:x.x,lastY:x.y,size:Math.max(T.offsetWidth,T.offsetHeight)},C.driftX=C.driftY=0,p.held=!0,We()},{passive:!0,capture:!0}),window.addEventListener("pointermove",d=>{for(let p of Dt.values())p.by?.id===d.pointerId&&(p.by.nowX=d.clientX,p.by.nowY=d.clientY,We())},{passive:!0,capture:!0});let Wr=d=>{for(let[p,T]of Dt)T.by?.id===d.pointerId&&(Vt(p,T),We())};window.addEventListener("pointerup",Wr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Wr,{passive:!0,capture:!0});let Nr=()=>{Ee.moved=!0,We()};window.addEventListener("pointermove",d=>{!je.on||d.pointerId!==Le.id||(Le.x=d.clientX,Le.y=d.clientY,Le.over=d.target,Nr())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",d=>{!je.on||d.button!==0||In.has(d)||(Le.x=d.clientX,Le.y=d.clientY,Le.over=d.target,Le.id=d.pointerId,Nr())},{passive:!0,capture:!0});let _r=d=>{if(d.pointerId===Le.id){Le.id=-1;for(let p of Ie.values())p.press=!1;Nr()}};window.addEventListener("pointerup",_r,{passive:!0,capture:!0}),window.addEventListener("pointercancel",_r,{passive:!0,capture:!0}),window.addEventListener("pointerdown",d=>{if(d.button!==0||In.has(d)||!(d.target instanceof Node))return;let p=d.target instanceof Element?d.target.closest(ht):null,T=p&&!p.matches('[data-disabled], [aria-disabled="true"]')?p:null,C=null,x=null;for(let P of Te){let j=q(P);!j||j.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(P.button===!0?!(P.pressArea??j).contains(d.target):!T||P.choices===!1||!P.visible||!j.contains(T))||(!x||x.contains(j))&&(C=P,x=j)}let z=C&&St(C,d.clientX,d.clientY,C.button===!0?void 0:T??void 0);z&&(z.by=d.pointerId)},{passive:!0,capture:!0});let vr=d=>{for(let p of He.values())p.by===d.pointerId&&(p.by=-1,We())};window.addEventListener("pointerup",vr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",vr,{passive:!0,capture:!0});let hr=d=>{if(d.key!==" "&&d.key!=="Enter")return;let p=d.type==="keydown";if(p&&d.repeat)return;if(!p){for(let j of He.values())j.key=!1;return We()}let T=document.activeElement;if(!T)return;let C=T.closest(ht),x=C&&!C.matches('[data-disabled], [aria-disabled="true"]')?C:null,z=null,P=null;for(let j of Te){let _=q(j);if(!(!_||_.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(j.button===!0){if(!T.contains(j.canvas))continue;let te=St(j);te&&(te.key=!0)}else x&&j.choices!==!1&&j.visible&&_.contains(x)&&(!P||P.contains(_))&&(z=j,P=_)}if(z&&x){let j=x.getBoundingClientRect(),_=St(z,j.left+j.width/2,j.top+j.height/2,x);_&&(_.key=!0)}We()};window.addEventListener("keydown",hr,!0),window.addEventListener("keyup",hr,!0),window.addEventListener("focusout",()=>{for(let d of He.values())d.key=!1;We()},!0);let Lr=d=>{if(d.key!==" "&&d.key!=="Enter")return;let p=d.type==="keydown";if(p&&(!je.on||d.repeat))return;let T=document.activeElement;for(let[C,x]of Ie){let z=p&&!x.free&&!!T&&T.contains(C.canvas);z&&!x.key&&!x.press&&(x.x=x.bodyX,x.y=0),x.key=z}We()};return window.addEventListener("keydown",Lr,!0),window.addEventListener("keyup",Lr,!0),window.addEventListener("focusout",()=>{for(let d of Ie.values())d.key=!1;We()},!0),new MutationObserver(Je).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),document.body&&new MutationObserver(Je).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Je),window.addEventListener("resize",Je,{passive:!0}),t.addEventListener("webglcontextlost",d=>{d.preventDefault(),D=!0;for(let p of Te)p.lost(),p.ctx.clearRect(0,0,p.canvas.width,p.canvas.height);for(let[p,T]of Dt){let C=q(p);p.held=!1,C&&T.moved&&(C.style.translate=""),C&&T.scaled&&(C.style.scale="")}Dt.clear(),Or()}),t.addEventListener("webglcontextrestored",()=>{D=!1,Je(),We()}),{add:d=>{Te.add(d),Et=!0,We()},remove:d=>{Te.delete(d),Ie.delete(d),He.delete(d),d.button===!0&&(Et=!0,We()),st.delete(d),wr.delete(d),d.near=void 0;let p=Dt.get(d);if(p){Dt.delete(d),d.held=!1;let x=q(d);x&&p.moved&&(x.style.translate=""),x&&p.scaled&&(x.style.scale="")}let T=ce.get(d);T&&(ce.delete(d),clearTimeout(T.timer),e.deleteTexture(T.pic.tex));let C=F.get(d);C&&(F.delete(d),e.deleteTexture(C.back.tex),e.deleteTexture(C.front.tex))},wake:We,light:(d,p)=>{d.button===!0||p?.press?St(d,void 0,void 0,void 0,p?.on,p?.press===!0&&d.button!==!0,p?.brief):St(d,void 0,void 0,p?.on??q(d)??void 0,void 0,!1,p?.brief)},lit:d=>(He.get(d)?.glow.x??0)>.004||(Ie.get(d)?.glow.x??0)>.004,drive:d=>(fr.add(d),D?Or():We(),()=>{fr.delete(d)}),resolveColor:De}}var Pa;function ra(){return typeof window>"u"?null:(Pa===void 0&&(Pa=Ci()),Pa)}var na=ho(require("react")),fn=na.default.Fragment;function Ge(t,e,n){let o=e?n!==void 0?{...e,key:n}:e:n!==void 0?{key:n}:null;return na.default.createElement(t,o)}function Sr(t,e,n){if(e&&Array.isArray(e.children)){let{children:o,...a}=e,i=n!==void 0?{...a,key:n}:a;return na.default.createElement(t,i,...o)}return Ge(t,e,n)}var qo=1.08,zi=1.04,Yo=.08,Ei=6,Ti=.25,Ko=new WeakMap;var Jo=.16,Zo=.15,aa={x:24,y:20},On={amount:.5,in:30,out:5,even:4,back:12},oa={after:120,apart:50},Qo=0,ts=0;function Ni(t,e){let n=()=>{let o=Math.max(Qo,ts+oa.after)-performance.now();if(o>0)return t(window.setTimeout(n,o));Qo=performance.now()+oa.apart,t(0),e()};t(window.setTimeout(n,oa.after))}var Ba=24,Fa=128,es=`
${Vo}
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
`;function Oa(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((a,i)=>Oa(a,e[i]));if(!(0,At.isValidElement)(t)||!(0,At.isValidElement)(e)||t.type!==e.type||t.key!==e.key)return!1;let n=t.props,o=e.props;for(let a of new Set([...Object.keys(n),...Object.keys(o)])){let i=n[a],f=o[a];if(a==="children"){if(!Oa(i,f))return!1}else if((a==="icon"||(i===null||typeof i!="object")&&typeof i!="function"||(f===null||typeof f!="object")&&typeof f!="function")&&!Object.is(i,f)&&!(typeof i=="function"&&typeof f=="function"))return!1}return!0}function sa({children:t}){let[e,n]=(0,At.useState)({look:t,turn:0}),o=Array.isArray(t);if(!o&&!Oa(e.look,t)&&n({look:t,turn:e.turn+1}),o)return Ge(fn,{children:t.map((a,i)=>Ge(sa,{children:a},i))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return Ge(fn,{children:t});if(typeof t=="string"||typeof t=="number"){let a=String(t);return Sr(fn,{children:[Ge("span",{"aria-hidden":!0,children:Array.from(a,(i,f)=>Ge("span",{"data-glass-letter":"",style:{"--glass-c":f},children:i},f))},e.turn),Ge("span",{className:"sr-only",children:a})]})}return Ge("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}var Ia=!1;function $a(){return(0,At.useEffect)(()=>{if(typeof document>"u")return;if(document.getElementById("rd-liquid-glass-css")){Ia=!0;return}let t=document.createElement("style");t.id="rd-liquid-glass-css",t.textContent=es,document.head.appendChild(t),Ia=!0},[]),Ia||typeof document<"u"?null:Ge("style",{id:"rd-liquid-glass-css",children:es})}function Cn({material:t="clear",droplet:e="none",tint:n=.6,blur:o=0,backdrop:a,live:i=!1,slack:f=0,except:w,trigger:S,disabled:s=!1,swell:u=!0,pulse:h,pulseHold:y,pull:M=!0,restHeight:m,optics:N}){let J=(0,At.useRef)(null),X=(0,At.useRef)(e);X.current=e;let A=Math.max(0,typeof f=="number"?f:f.x??0),R=Math.max(0,typeof f=="number"?f:f.y??0),re=typeof f=="object"&&!!f.fixedWidth,F=(0,At.useRef)({tint:n,blur:o,optics:N,restHeight:m});F.current={tint:n,blur:o,optics:N,restHeight:m};let ne=(0,At.useRef)(null);(0,At.useEffect)(()=>ne.current?.(),[e,n,o,N,m]);let le=(0,At.useRef)(null),ce=(0,At.useRef)(y);ce.current=y;let Y=(0,At.useRef)(null),O=(0,At.useRef)(e);(0,At.useEffect)(()=>{let b=O.current;O.current=e,b!==e&&b!=="none"&&e!=="none"&&Y.current?.()},[e]);let k=(0,At.useRef)(h);return(0,At.useEffect)(()=>{Object.is(k.current,h)||(k.current=h,le.current?.())},[h]),(0,At.useEffect)(()=>{let b=J.current,E=b?.parentElement,G=b?.getContext("2d"),V=s?null:ra();if(!b||!E||!G||!V)return;let pe=t==="clear",Z=0,B=0,W=!1,ee=null,ot=null,Mt=[1,1,1],Fe=[[1,1,1],[1,1,1]],pt=null,wt=1,U=null,Qt=!1,me=1,ft=!1,Te=!1,Ze=!1,D=!1,ye=!1,I={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Se={x:0,v:0},ze={x:0,v:0},De={x:0,v:0},Ee={x:1,v:0},Le={x:0,v:0},Ie=[],ar=[],q=(Oe,Jt,Bt,Ht)=>{let Ft=`${Jt.toFixed(1)}|${Bt.toFixed(3)}|${Ht.toFixed(3)}`;if(ar[Oe]===Ft)return;ar[Oe]=Ft;let Ve=Ie[Oe].el.style;Ve.setProperty("--glass-drop-x",`${Jt.toFixed(1)}px`),Ve.setProperty("--glass-drop-size",Bt.toFixed(3)),Ve.setProperty("--glass-drop-out",Ht.toFixed(3))},Ne=0,oe=0,we=[],Ue=0,ht=0,He=0,Rt=!1,St=()=>{Rt=!1,D?(ze.v+=aa.x,De.v+=aa.y):He=Jo},Ct=0,vt=0,Dt="",Gt="",pr="",Vt=Oe=>{Dt!==Oe&&(Dt=Oe,Oe?E.style.setProperty("--glass-bend",Oe):E.style.removeProperty("--glass-bend"))},jt=()=>1+2*Ei/Math.max(Z,1),be={canvas:b,ctx:G,dirty:!0,visible:!1,button:u,pull:M&&u,grow:1,step:(Oe,Jt)=>{if(Jt){Se.x=ze.x=De.x=Se.v=ze.v=De.v=0,Le.x=W&&X.current==="apart"?1:0,Le.v=0;for(let We of we)We.x=Le.x,We.v=0;return Ue=Le.x?0:1,vt=D?1:0,ht=He=Ct=0,Rt=!1,Vt(""),Ee.x=1,be.grow=1,me!==1&&(be.dirty=!0),me=1,!1}let Bt=ht>0;ht=Math.max(0,ht-Oe);let Ht=He>0;He=Math.max(0,He-Oe);let Ft=D||Bt||Ht?1:0,Ve=Ze||u&&be.held===!0||Bt,It=Ve?Math.min(qo,jt()):Ft?Math.min(zi,jt()):1,fr=$t(Se,Ve?1:0,sr.press,Oe),dr=$t(ze,Ft,sr.hoverX,Oe),$e=$t(De,Ft,sr.hoverY,Oe),or=$t(Ee,It,sr.press,Oe),qt=X.current==="apart"&&be.visible&&!Ze,Or=Ie.length>0,_t=W?$t(Le,qt?1:0,Or?qt?sr.budBody:sr.budIn:qt?sr.dropletOut:sr.dropletIn,Oe):!1;oe=Or&&qt?oe+Oe:0;for(let We=0;We<Ie.length;We++){let Je=qt&&oe>=Br.wait+(We?Br.lead+(We-1)*Br.stagger:0);($t(we[We]??={x:0,v:0},Je?1:0,Je?sr.budOut:sr.budIn,Oe)||qt&&!Je)&&(_t=!0)}Ue=ve(Ue+(qt?-1:1)*Oe*12),Rt&&(qt||Le.x<Zo)&&St(),Ct=ve(Ct+((Bt?1:0)-Ct)*Math.min(1,Oe*(Bt?On.in:On.out))),!Bt&&Ct<.004&&(Ct=0),vt=ve(vt+(Ft-vt)*Math.min(1,Oe*(Ft>vt?On.even:On.back)));let Yt=Ct*On.amount*2*Yo;Vt(Ct?`${(1+Yt*(ze.x-vt)*B/Math.max(Z,1)).toFixed(4)} ${(1+Yt*(De.x-vt)).toFixed(4)}`:""),be.grow=Ee.x;let Tr=1-me>.004;return me=Tr?me+(1-me)*Math.min(1,Oe*14):1,fr||dr||$e||or||_t||Bt||Ht||Rt||Ct>0||Tr||pe&&i&&be.visible},lens:Oe=>{if(Oe){Z=E.offsetWidth,B=E.offsetHeight;let Re=getComputedStyle(E),it=Me=>Me.endsWith("%")?Math.min(Z,B)*parseFloat(Me)/100:parseFloat(Me)||0,he=it(Re.borderTopLeftRadius);ee=he>=Math.min(Z,B)/2-.5?null:he;let tt=[he,it(Re.borderTopRightRadius),it(Re.borderBottomRightRadius),it(Re.borderBottomLeftRadius)];ot=ee!==null&&tt.some(Me=>Math.abs(Me-he)>.01)?tt:null;let Nt=W,ge=X.current==="none"?[]:[...E.children].filter(Me=>Me.hasAttribute("data-glass-drop"));W=ge.length>0,Ie=ge.length>1?ge.map(Me=>({x:Me.offsetLeft+E.clientLeft+Me.offsetWidth/2-Z/2,y:Me.offsetTop+E.clientTop+Me.offsetHeight/2-B/2,r:Me.offsetWidth/2,el:Me})).sort((Me,tr)=>Me.x-tr.x).slice(0,4):[],ar.length=0,Ne=Ie.length?Math.max(0,Z/2-(Ie[0].x-Ie[0].r-Math.max(0,Ie[1].x-Ie[1].r-Ie[0].x-Ie[0].r))):0,W!==Nt&&V.wake();let ke=V.resolveColor(ta(E.parentElement));if(Mt=[ke[0],ke[1],ke[2]],pe){let Me=F.current.optics,tr=.2126*Mt[0]+.7152*Mt[1]+.0722*Mt[2],rt=Me?.tintColor||getComputedStyle(E).getPropertyValue("--glass-tint").trim()||(tr>.5?"":Me?.dark?.tintColor??""),l=rt?V.resolveColor(rt):null,de=l?[l[0],l[1],l[2]]:tr>.5?[1,1,1]:[0,0,0],ue=.2126*de[0]+.7152*de[1]+.0722*de[2]>.5?"light":"dark";E.dataset.glassTone!==ue&&(E.dataset.glassTone=ue),Qt=ue==="dark",Fe=[de,de];let nt=Qt?{...Me,...Me?.dark}:Me,ct=nt?.borderColor&&(nt.borderAlpha??0)>0?V.resolveColor(nt.borderColor):null;pt=ct?[[ct[0],ct[1],ct[2]],[ct[0],ct[1],ct[2]]]:null,wt=ct?ve((nt?.borderAlpha??0)*ct[3]):1;let se=(nt?.outlineAlpha??0)>0?V.resolveColor(nt?.outlineColor||"#000000"):null;U=se?{color:[se[0],se[1],se[2]],alpha:ve((nt?.outlineAlpha??0)*se[3])}:null,me=1,Te=!0}else{let Me="glassReady"in E.dataset,tr=E.style.transition;E.style.transition="none",Me&&delete E.dataset.glassReady;let rt=getComputedStyle(E),l=V.resolveColor(rt.backgroundColor),de=rt.borderTopStyle==="solid"&&parseFloat(rt.borderTopWidth)||0,ue=V.resolveColor(rt.borderTopColor),nt=rt.backgroundImage!=="none"||rt.borderTopStyle!=="solid"&&rt.borderTopStyle!=="none";Me&&(E.dataset.glassReady="",getComputedStyle(E).backgroundColor),E.style.transition=tr;let ct=pn(Mt,[l[0],l[1],l[2]],l[3]),se=de>0&&ue[3]>.02?pn(ct,[ue[0],ue[1],ue[2]],ue[3]):null;ft=nt||l[3]<.02&&!se;let gt=Te?pn(Fe[0],Fe[1],me):ct,$r=Te&&pt?pn(pt[0],pt[1],me):se??ct,Rr=Te&&(gt.some((yr,Xr)=>Math.abs(yr-ct[Xr])>.004)||!!pt!=!!se);Fe=[gt,ct],pt=se?[$r,se]:null,me=Rr?0:1,Te=!0,Rr&&V.wake()}}if(Z<2||B<2)return null;if(ft)return ye&&(ye=!1,delete E.dataset.glassReady),null;let Jt=ve(Se.x,-.12,1.15),Bt=Math.max(.5,Ee.x),Ht=at(1,Math.min(qo,jt()),Jt)/Bt,Ft=B*Yo/Bt,Ve=Ie.length>0,It=W?ve(Le.x,0,Ve?1.2:1.06):0,fr=Ve?Ne*It:B*(1+Ti)*It,dr=Math.max(1,F.current.restHeight??B),$e=B/2*Ht+Ft*De.x,or=(Z/2-B/2)*Ht+Ft*at(ze.x-De.x,ze.x*.5,Dr(0,.15,It)),qt=Ve?Math.ceil((Ie[Ie.length-1].x-(Z/2-Ne))*Br.overshoot)+2:0,Or=Math.max(Z/2*Ht+Ft*ze.x,!Ve&&It>.001?or+$e:0),_t=be.pulled?.sx??1,Yt=be.pulled?.sy??1,Tr=_t===1&&Yt===1?0:Math.max(Z,B)<=bt.smallUntil?bt.smallStretchMax:bt.stretchMax,We=u?Math.ceil(Da(B)/4)+3:0,Je=F.current.optics,Wr=(Je?.shadow??1)>0,Nr=(u?34:34*.6)*Math.max(.05,Je?.shadowSoftness??1)*1.5,_r=((u?22:22*.5)*Math.max(0,Je?.shadowOffset??1)*1.6+Nr)/Sn,vr=Wr&&(Je?.shadowSoftness??1)>1?Math.ceil(dr*Nr/Sn)+8:0,hr=Je?.bendMode!=="bezel"?0:Je.bendDepth===void 0?Math.min(.3*Math.min(Z,B),36):ve(Je.bendDepth)*Math.min(Z,B)/2,Lr=hr>0?{depth:hr,bend:(Je?.refraction??2)*.5*hr,zoom:Je?.zoom,split:.2*Math.max(0,Je?.dispersion??.6),shine:Je?.rimShine}:void 0,d=Lr&&Lr.bend<0?Math.ceil(-Lr.bend)+2:0,p=Math.max(8,Math.ceil(Or*(1+Tr)-Z/2+2),We,qt,vr,d),T=Math.max(10,Math.ceil($e*(1+Tr)-B/2+2),We,Math.ceil(vr/3),d),C=Math.max(Wr?Math.round(dr*Math.max(.8,_r+.08)+4)+(vr?8:0):T,d),x=T+(A>0||R>0?(Ba-(Math.ceil(B)+T+C)%Ba)%Ba:0),z=A>0&&!re?(Fa-(Math.ceil(Z)+2*p)%Fa)%Fa:0,P=`${p+Z/2}px ${x+B/2}px`,j=_t===1&&Yt===1?"":`${(1/_t).toFixed(6)} ${(1/Yt).toFixed(6)}`;(j!==Gt||j&&P!==pr)&&(b.style.transformOrigin=pr=P,b.style.scale=Gt=j);let _=E.getBoundingClientRect(),te=ve(Se.x),H=dr/Sn,xe=at(Sn*.42,62,te),fe=ee===null?999:ee*($e/(B/2)),ae=ot?ot.map(Re=>Re*($e/(B/2))):void 0,{tint:Pe,blur:yt,optics:ie}=F.current,Tt=Math.max(ve(ie?.light??1,0,3),1e-4),Qe=B*.34*Yt*Dr(0,.15,It)*(1-Dr(.8,1,It)),dt=Math.hypot($e*Yt,fr*Ht*_t/2)-$e*Yt,et=Ve?Ie.flatMap((Re,it)=>{let he=Math.min(we[it]?.x??0,1+Br.overshoot),tt=at(Br.seed,1,Dr(0,Math.min(1,Br.grown+it*Br.grownStep),he)),Nt=at(at(Ie[0].x,Re.x,ve(Br.from)),Re.x,he);if(q(it,Nt-Re.x,tt,ve(he)),he<=.001)return[];let ge=dr*Br.softness*Dr(0,.15,he)*(1-Dr(.8,1,he));return[{x:Nt,y:Re.y,r:Re.r*tt,k:ge*(1-.6*Ue)}]}):void 0;return{left:-p-E.clientLeft,top:-x-E.clientTop,width:Z+2*p+z,height:B+x+C,unit:H,cx:p+Z/2,cy:x+B/2,hx:((Z/2-fr/2)*Ht+Ft*ze.x)*_t,hy:$e*Yt,radius:fe,corners:ae,bodyX:-fr/2*Ht*_t,droplets:et,droplet:!Ve&&It>.001?{x:or*_t,r:$e*Yt,k:at(Qe,Math.min(Qe,4*dt),Ue)}:void 0,bevel:(ee===null?xe:Math.min(xe,fe/H*1.2))*Math.max(.05,ie?.bevel??1),band:ee===null||W?void 0:xe*.35*Math.max(.05,ie?.bendDepth??1),shadow:.12*at(.55,1,te)*Math.max(0,ie?.shadow??1)/Tt,shadowSoftness:34*at(.6,1,te)*Math.max(.05,ie?.shadowSoftness??1),shadowOffset:22*at(.5,1,te)*Math.max(0,ie?.shadowOffset??1),shadowFlush:ie?.shadowFlush,strength:Tt,tune:ie&&{rim:ie.rim,rimWidth:ie.rimWidth,fresnel:ie.fresnel,inner:ie.inner,reflection:ie.reflection,caustic:ie.caustic,mirror:ie.mirror,bendCurve:ie.bendCurve,bendDepth:ie.bendDepth,saturation:ie.saturation,frostEdge:ie.frostEdge},color:pn(Fe[0],Fe[1],me),border:pt?pn(pt[0],pt[1],me):void 0,borderAlpha:pe?wt:void 0,borderWidth:pe?ie?.borderWidth:void 0,outline:pe&&U?{...U,width:Math.max(0,ie?.outlineWidth??1)}:void 0,surface:Mt,edgeClear:.2,cursorLight:ie?.cursorLight??!0,pointerLight:!0,reflection:pe?{height:dr,live:i,paint:(Re,it)=>{let he=E.getBoundingClientRect(),tt={left:he.left+(he.width-Z)/2-p,top:he.top+(he.height-B)/2-x,width:Z+2*p+z,height:B+x+C};ea(Re,(a?E.closest(a):null)??document.body,tt,it,{skip:Nt=>Nt===E||Nt.hasAttribute("data-glass-skip")||!!w&&Nt.matches(w),onStale:qe})}}:void 0,refraction:pe?{paint:Re=>{Re.translate(p,x);let it=jo(Mt),he=it!==I.fill;I.fill=it,Re.fillStyle=it,Re.fillRect(-p,-x,Z+2*p+z,B+x+C);let tt=(a?E.closest(a):null)??document.body,Nt=E.getBoundingClientRect(),ge=Nt.left+(Nt.width-Z)/2,ke=Nt.top+(Nt.height-B)/2,Me=Re.canvas,tr=`${Me.width}:${Me.height}:${Math.round(ge*2)}:${Math.round(ke*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,rt=performance.now();I.ctx||(I.ctx=I.canvas.getContext("2d"));let l={left:ge-p,top:ke-x,right:ge+Z+p,bottom:ke+B+C},de=ge-I.lx+scrollX-I.sx,ue=ke-I.ly+scrollY-I.sy,nt=I.pinned.filter(Ut=>{let zt=Ut.getBoundingClientRect();return zt.width>0&&zt.height>0&&zt.right>l.left&&zt.left<l.right&&zt.bottom>l.top&&zt.top<l.bottom}),ct=scrollX===I.sx&&scrollY===I.sy?nt.every(Ut=>I.painted.includes(Ut)):I.rigid&&!nt.length&&!I.pins.some(Ut=>Ut.right>de-p&&Ut.left<de+Z+p&&Ut.bottom>ue-x&&Ut.top<ue+B+C),se=!i&&ct&&I.size===`${Me.width}:${Me.height}`&&Math.abs(de)<.05&&Math.abs(ue)<.05,gt=Re.getTransform(),$r=tr!==I.key,Rr=!i&&I.ex+I.ey>0&&ct&&gt.a===I.a&&gt.d===I.d&&de-p>I.box.left-.05&&ue-x>I.box.top-.05&&de+Z+p<I.box.right+.05&&ue+B+C<I.box.bottom+.05,yr=I.scrolled;I.scrolled=!1,I.near!==be.near&&(I.near=be.near,I.stale=!0);let Xr=rt-I.at>(i?12:120),on=se&&yr,rr=!!I.ctx&&(I.stale||(Rr?he:$r&&!se||Xr&&!on));if(clearTimeout(I.timer),I.timer=0,I.ctx&&rr){I.stale=!1,I.key=tr,I.at=rt,I.size=`${Me.width}:${Me.height}`,I.lx=ge,I.ly=ke,I.sx=scrollX,I.sy=scrollY;let Ut=i?0:A,zt=i?0:R,jr=Math.round(Ut*gt.a),qr=Math.round(zt*gt.d);I.ex=jr,I.ey=qr,I.a=gt.a,I.d=gt.d,I.e=gt.e,I.f=gt.f,I.box={left:-p-Ut,top:-x-zt,right:Z+p+Ut,bottom:B+C+zt};let Ot={left:l.left-Ut,top:l.top-zt,right:l.right+Ut,bottom:l.bottom+zt};(I.canvas.width!==Me.width+2*jr||I.canvas.height!==Me.height+2*qr)&&(I.canvas.width=Me.width+2*jr,I.canvas.height=Me.height+2*qr);let Q=I.ctx;Q.setTransform(1,0,0,1,0,0),Q.clearRect(0,0,I.canvas.width,I.canvas.height),Q.setTransform(gt.a,gt.b,gt.c,gt.d,gt.e+jr,gt.f+qr);let Lt={pinned:[],touched:!1,loose:!1};Ra(Q,tt,{origin:{left:ge,top:ke},region:Ot,pinnedIn:l,skip:mt=>mt===E||mt.hasAttribute("data-glass-skip")||!!be.near?.includes(mt)||!!w&&mt.matches(w),onStale:()=>{I.stale=!0,be.dirty=!0,V.wake()},found:Lt}),I.pinned=Lt.pinned,I.rigid=!Lt.loose,I.painted=[],I.pins=[];for(let mt of Lt.touched?Lt.pinned:[]){let Xe=mt.getBoundingClientRect();Xe.width>0&&Xe.height>0&&Xe.right>l.left&&Xe.left<l.right&&Xe.bottom>l.top&&Xe.top<l.bottom&&(I.painted.push(mt),I.pins.push({left:Xe.left-ge,top:Xe.top-ke,right:Xe.right-ge,bottom:Xe.bottom-ke}))}}Re.save(),Re.setTransform(1,0,0,1,0,0);let _e=Rr&&!rr,kr=_e?-Math.round(I.ex+I.a*de+I.e-gt.e):-I.ex,Pr=_e?-Math.round(I.ey+I.d*ue+I.f-gt.f):-I.ey;Re.drawImage(I.canvas,kr,Pr),Re.restore(),(_e?!se||!yr&&rt-I.at>oa.after:on&&Xr&&!rr)&&Ni(Ut=>I.timer=Ut,()=>{I.stale=!0,be.repaint=!0,V.wake()});let cr=`${Me.width}:${Me.height}:${kr}:${Pr}`,Vr=cr!==I.read;return I.read=cr,_e&&Vr&&(ts=rt),rr||he||Vr},refract:at(44,37,te)*Math.max(0,ie?.refraction??1),magnify:Math.max(0,ie?.magnify??0),dispersion:Math.max(0,ie?.dispersion??.12),blurCenter:Math.max(0,ie?.clearBlur??.35),blurEdge:Math.max(0,ie?.clearBlurEdge??2.2),frost:ve(Qt?ie?.dark?.tint??Pe:Pe),blur:yt,blurMix:ie?.frostMix,radial:ie?.bendMode==="radial"?.065*Math.max(0,ie?.refraction??1):void 0,bezel:Lr}:void 0,screenX:_.left+_.width/2,screenY:_.top+_.height/2,scale:_.width/Math.max(Z*_t,.001)}},drawn:()=>{ye||(ye=!0,E.dataset.glassReady="")},lost:()=>{delete E.dataset.glassReady,be.grow=1}},lt=()=>E.matches(":disabled, [aria-disabled='true']"),qe=()=>{be.dirty=!0,V.wake()};ne.current=qe,Y.current=()=>{!u||E.matches(":disabled")||(W&&X.current==="merged"&&Le.x>=Zo?Rt=!0:St(),qe())},le.current=()=>{!u||E.matches(":disabled")||(D&&(ze.v+=aa.x,De.v+=aa.y),ht=Math.max(0,ce.current??Jo),V.light(be),qe())},Ko.set(E,()=>{V.light(be),qe()});let lr=()=>Ko.delete(E),mn=()=>{!u||lt()||(Ze=!0,V.wake())},er=()=>{Ze=!1,V.wake()},Ur=Oe=>{!u||Oe.pointerType!=="mouse"||lt()||(D=!0,qe())},Ir=()=>{Ze=!1,D=!1,qe()},st=(S?E.closest(S):null)??E;st!==E&&(be.pressArea=st),st.addEventListener("pointerdown",mn),st.addEventListener("pointerup",er),st.addEventListener("pointercancel",er),st.addEventListener("pointerenter",Ur),st.addEventListener("pointerleave",Ir);let wr=new IntersectionObserver(([Oe])=>{be.visible=Oe.isIntersecting,qe()});wr.observe(E);let Et=new ResizeObserver(qe);Et.observe(E),E.addEventListener("glass-measure",qe);let Er=new MutationObserver(qe);Er.observe(E,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Qr=Oe=>{let Jt=Oe.target instanceof Element?Oe.target:null;if(!Jt)I.scrolled=!0;else if(Jt.contains(E))I.stale=!0;else{let Bt=Jt.getBoundingClientRect(),Ht=b.getBoundingClientRect();if(!(Bt.right>Ht.left&&Bt.left<Ht.right&&Bt.bottom>Ht.top&&Bt.top<Ht.bottom))return}be.repaint=!0,V.wake()};return pe&&addEventListener("scroll",Qr,{passive:!0,capture:!0}),V.add(be),()=>{V.remove(be),clearTimeout(I.timer),G.clearRect(0,0,b.width,b.height),wr.disconnect(),Et.disconnect(),E.removeEventListener("glass-measure",qe),Er.disconnect(),removeEventListener("scroll",Qr,{capture:!0}),st.removeEventListener("pointerdown",mn),st.removeEventListener("pointerup",er),st.removeEventListener("pointercancel",er),st.removeEventListener("pointerenter",Ur),st.removeEventListener("pointerleave",Ir),delete E.dataset.glassReady,delete E.dataset.glassTone,E.style.removeProperty("--glass-bend");for(let Oe of Ie)for(let Jt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Oe.el.style.removeProperty(Jt);b.style.scale="",ne.current=null,le.current=null,Y.current=null,lr()}},[t,a,i,A,R,re,w,S,s,u,M]),Sr(fn,{children:[Ge($a,{}),Ge("canvas",{ref:J,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var zn=require("react");var Ga=80,ia=Ga*1.35/120,Li=.12,Ri=.35,Pi=100,Ai=80;function rs(t,e,n){let o=getComputedStyle(t).borderTopLeftRadius;return o.endsWith("%")?Math.min(e,n)*parseFloat(o)/100:parseFloat(o)||0}var ns=new WeakMap;function as(t,e,n,o,a,i,f,w){let S=ns.get(e);S||ns.set(e,S=new Map);let s=S.get(n);if(!s){let u=e.cloneNode(!0);u.removeAttribute("class"),u.setAttribute("xmlns","http://www.w3.org/2000/svg"),u.setAttribute("width",String(i)),u.setAttribute("height",String(f)),u.style.color=n,s=new Image,s.onload=w,s.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(u))}`,S.set(n,s)}s.complete&&s.naturalWidth&&t.drawImage(s,o,a,i,f)}var os=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Di(t,e,n,o,a,i){let f=n.getBoundingClientRect(),w;try{w=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let S=s=>{if(s instanceof HTMLCanvasElement||s.hasAttribute("data-glass-highlight"))return;let u=getComputedStyle(s);if(u.display==="none"||u.visibility==="hidden")return;let h=s.getBoundingClientRect(),y=h.left-f.left,M=h.top-f.top;if(s instanceof SVGSVGElement){if(h.width<1||h.height<1)return;as(t,s,a(u.color),y,M,h.width,h.height,i),as(e,s,o,y,M,h.width,h.height,i);return}if(u.display!=="contents"&&h.width>1&&h.height>1){let m=Math.min(parseFloat(u.borderTopLeftRadius)||0,h.width/2,h.height/2);os(u.backgroundColor)&&(t.beginPath(),t.roundRect(y,M,h.width,h.height,m),t.fillStyle=u.backgroundColor,t.fill());let N=parseFloat(u.borderTopWidth)||0;N>0&&u.borderTopStyle!=="none"&&os(u.borderTopColor)&&(t.beginPath(),t.roundRect(y+N/2,M+N/2,h.width-N,h.height-N,Math.max(0,m-N/2)),t.lineWidth=N,t.strokeStyle=u.borderTopColor,t.stroke())}for(let m of s.childNodes)if(m instanceof Element)S(m);else if(m.nodeType===Node.TEXT_NODE&&m.textContent?.trim()){let N=document.createRange();N.selectNodeContents(m);let J=N.getBoundingClientRect();if(J.width<1)continue;let X=m.textContent.trim(),A=u.textTransform==="uppercase"?X.toLocaleUpperCase(w):u.textTransform==="lowercase"?X.toLocaleLowerCase(w):X;for(let[R,re]of[[t,a(u.color)],[e,o]]){R.font=`${u.fontStyle} ${u.fontWeight} ${u.fontSize} ${u.fontFamily}`,R.letterSpacing=u.letterSpacing==="normal"?"0px":u.letterSpacing,R.textAlign="left",R.textBaseline="alphabetic";let F=R.measureText(A);R.fillStyle=re,R.fillText(A,J.left-f.left,J.top-f.top+(J.height-F.fontBoundingBoxAscent-F.fontBoundingBoxDescent)/2+F.fontBoundingBoxAscent)}}};S(n)}function ss({value:t,disabled:e=!1}){let n=(0,zn.useRef)(null),o=(0,zn.useRef)(null);return(0,zn.useEffect)(()=>{let a=n.current,i=a?.parentElement,f=a?.getContext("2d"),w=e?null:ra();if(!a||!i||!f||!w)return;let S=window.matchMedia("(prefers-reduced-motion: reduce)"),s=null,u=!1,h=!1,y=-1,M=!1,m=null,N=null,J=!1,X=!1,A=0,R=0,re=null,F=[0,0,0],ne=[1,1,1],le="white",ce=[1,1,1],Y=q=>{let[Ne,oe,we]=q.map(Ue=>Ue<=.04045?Ue/12.92:((Ue+.055)/1.055)**2.4);return .2126*Ne+.7152*oe+.0722*we},O=q=>{let Ne=w.resolveColor(q),oe=Y([0,1,2].map(Ue=>at(ce[Ue],Ne[Ue],Ne[3]))),we=Y(ce);return(Math.max(oe,we)+.05)/(Math.min(oe,we)+.05)},k=q=>O(le)>=O(q)?le:q,b={x:0,v:0},E={x:0,v:0},G={x:0,v:0},V={x:0,v:0},pe={x:0,v:0},Z={x:0,v:0},B={x:1,v:0},W=q=>{b.x=q.x,E.x=q.y,G.x=q.w,V.x=q.h,pe.x=q.r??Math.min(q.w,q.h)/2,b.v=E.v=G.v=V.v=pe.v=0},ee=()=>[...i.querySelectorAll('[role="radio"], [role="tab"]')].map(q=>{let Ne=i.getBoundingClientRect(),oe=q.getBoundingClientRect();return{el:q,x:oe.left-Ne.left+oe.width/2,y:oe.top-Ne.top+oe.height/2,w:oe.width,h:oe.height}}),ot=(q,Ne)=>{let oe=null,we=1/0;for(let Ue of ee()){let ht=Math.abs(Ue.x-q)+Math.abs(Ue.y-Ne)*4;ht<we&&(we=ht,oe=Ue)}return oe},Mt=null,Fe=()=>{u=!1,Z.x=Z.v=0,J=X=!1,B.x=1,B.v=0,re?.cancel(),re=null,s&&W(s),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,U.dirty=!0,Mt!==null&&clearTimeout(Mt),Mt=setTimeout(()=>{Mt=null;let q=i.querySelector("[data-glass-highlight]")?.parentElement;!u&&q&&i.isConnected&&(le=getComputedStyle(q).color)},400)},pt=!1,wt=()=>{u||!s||(W(s),u=!0)},U={canvas:a,ctx:f,dirty:!1,visible:!1,step:(q,Ne)=>{if(!u||!s)return!1;if(Ne)return Fe(),!1;let oe=s;if(m!==null){let Vt=ee(),jt=ot(m,N??E.x);if(jt&&Vt.length){let be=Vt.map(lt=>lt.x);oe={x:ve(m,Math.min(...be),Math.max(...be)),y:jt.y,w:jt.w,h:jt.h,r:s.r}}}else J&&(oe={x:b.x,y:E.x,w:G.x,h:V.x,r:s.r});let we=m!==null?sr.drag:sr.slide,Ue=$t(b,oe.x,we,q),ht=$t(E,oe.y,we,q),He=$t(G,oe.w,we,q),Rt=$t(V,oe.h,we,q),St=oe.r!==null&&$t(pe,oe.r,we,q),Ct=m===null&&Math.hypot(b.x-oe.x,E.x-oe.y)>s.w*.06;pt&&!Ct&&!h&&!J&&!X&&w.light(U,{brief:!0}),pt=Ct;let vt=h||Ct||J;!vt||X?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let Dt=$t(Z,vt?1:0,sr.press,q),Gt=$t(B,X?0:1,sr.press,q);if(X&&B.x<.02)return Fe(),!1;let pr=Ue||ht||He||Rt||Dt||St||Gt;return!pr&&!h&&!J&&!w.lit(U)&&Fe(),pr},lens:()=>{if(!u||!s)return null;let q=ve(B.x,0,1.15);if(q<.02)return null;let Ne=ve(Z.x,-.12,1.15),oe=ve(Z.x),we=1-oe,Ue=16,ht=Math.max(s.h,V.x),He=Math.round(ht*.3+6),Rt=Math.round(ht*1.1+8),St=i.getBoundingClientRect(),Ct=V.x/Ga*q,vt=1+Ri*Ne,Dt=G.x/2*(1+Li*Ne)*q,Gt=V.x/2*vt*q,pr=at(Ga*.42,62*ia,oe),Vt=s.r===null,jt=Vt?999:Math.min(pe.x*vt*q,Dt,Gt);return{left:-Ue,top:-He,width:i.offsetWidth+2*Ue,height:i.offsetHeight+He+Rt,unit:Ct,cx:Ue+b.x,cy:He+E.x,hx:Dt,hy:Gt,radius:jt,bodyX:0,bevel:Vt?pr:Math.min(pr,jt/Ct*1.2),band:Vt?void 0:pr*.35,shadow:.12*at(.55,1,oe),shadowSoftness:34*ia*at(.6,1,oe),shadowOffset:22*ia*at(.5,1,oe),strength:oe,color:F,surface:ne,edgeClear:0,refraction:{paint:(be,lt)=>{be.translate(Ue,He),lt.translate(Ue,He),Di(be,lt,i,le,k,()=>{U.dirty=!0,w.wake()})},refract:at(6,37,oe)*ia*at(.06,1,oe),magnify:.12*oe,dispersion:.12*oe,blurCenter:at(.35,4,we),blurEdge:at(2.2,4,we),frost:we},cursorLight:!0,pointerLight:!0,reflection:{height:ht,paint:(be,lt)=>{ea(be,document.body,{left:St.left-Ue,top:St.top-He,width:i.offsetWidth+2*Ue,height:i.offsetHeight+He+Rt},lt,{skip:qe=>qe===a||qe.hasAttribute("data-glass-skip"),onStale:()=>{U.dirty=!0,w.wake()}})}},screenX:St.left+b.x,screenY:St.top+E.x}},drawn:()=>{!u||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(A),clearTimeout(R),h=!1,y=-1,m=N=null,Fe()}},Qt=()=>{let q=i.querySelector("[data-glass-highlight]"),Ne=q?.parentElement;if(!q||!Ne)return null;let oe=i.getBoundingClientRect(),we=Ne.getBoundingClientRect();if(we.width<2||we.height<2)return null;let Ue=w.resolveColor(getComputedStyle(q).backgroundColor);F=[Ue[0],Ue[1],Ue[2]];let ht=w.resolveColor(ta(i.parentElement));ne=[ht[0],ht[1],ht[2]];let He=w.resolveColor(getComputedStyle(i).backgroundColor);ce=[at(ht[0],He[0],He[3]),at(ht[1],He[1],He[3]),at(ht[2],He[2],He[3])];let Rt=getComputedStyle(Ne);u||(le=Rt.color);let St=rs(q,we.width,we.height);(Rt.overflowX!=="visible"||Rt.overflowY!=="visible")&&(St=Math.max(St,rs(Ne,we.width,we.height)));let Ct=we.width,vt=we.height;return{x:we.left-oe.left+Ct/2,y:we.top-oe.top+vt/2,w:Ct,h:vt,r:St>=Math.min(Ct,vt)/2-.5?null:St}},me=q=>{let Ne=le,oe=s,we=Qt();if(!(we&&oe&&Math.abs(we.x-oe.x)<.5&&Math.abs(we.y-oe.y)<.5&&Math.abs(we.w-oe.w)<.5&&Math.abs(we.h-oe.h)<.5&&we.r===oe.r)){if(J&&(J=X=!1,clearTimeout(R),re?.cancel(),re=null),!q||M||!we||!oe||!U.visible||S.matches){s=we,u&&!h&&Fe();return}le=Ne,wt(),s=we,w.wake()}};o.current=me,me(!1);let ft=0,Te=0,Ze=!1,D=q=>q.clientX-i.getBoundingClientRect().left,ye=()=>{if(A=0,!h||u||!s||!U.visible)return;let q=m??ft,Ne=ot(q,Te);if(!Ne)return;let oe=ee().map(Ue=>Ue.x);W({x:ve(q,Math.min(...oe),Math.max(...oe)),y:Ne.y,w:Ne.w,h:Ne.h,r:s.r}),B.x=B.v=0,Z.x=1,Z.v=0,J=u=!0,m=q,N=Te;let we=i.querySelector("[data-glass-highlight]");re=we?.animate([{opacity:getComputedStyle(we).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,w.wake()},I=()=>{R=0,!(!J||h)&&(X=!0,re?.reverse(),w.wake())},Se=q=>{if(q.pointerId!==y)return;let Ne=D(q);!Ze&&Math.abs(Ne-ft)<4||(Ze=!0,m=Ne,A&&(clearTimeout(A),ye()),w.wake())},ze=q=>{if(q.pointerId===y){if(y=-1,removeEventListener("pointermove",Se),removeEventListener("pointerup",ze),removeEventListener("pointercancel",ze),clearTimeout(A),A=0,h=!1,Ze&&m!==null&&q.type==="pointerup"){let Ne=ot(m,N??E.x);Ne&&!Ne.el.querySelector("[data-glass-highlight]")?(Ne.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),Ne.el.click()):J=!1}J&&(q.type==="pointercancel"?I():R=window.setTimeout(I,Ai)),m=N=null,w.wake()}},De=q=>{if(M=!1,q.button!==0||y!==-1||S.matches||!s||!U.visible)return;let Ne=q.target instanceof Element?q.target.closest('[role="radio"], [role="tab"]'):null;if(!Ne)return;clearTimeout(A),clearTimeout(R),X&&Fe(),h=!0,y=q.pointerId,Ze=!1,ft=D(q),Te=q.clientY-i.getBoundingClientRect().top,!u&&!Ne.querySelector("[data-glass-highlight]")&&!Ne.matches(':disabled, [aria-disabled="true"], [data-disabled]')?A=window.setTimeout(ye,Pi):wt(),addEventListener("pointermove",Se),addEventListener("pointerup",ze),addEventListener("pointercancel",ze),w.wake()},Ee=()=>{M=!0};i.addEventListener("pointerdown",De),i.addEventListener("keydown",Ee,{capture:!0});let Le=i.style.touchAction;i.style.touchAction="pan-y";let Ie=new IntersectionObserver(([q])=>{U.visible=q.isIntersecting});Ie.observe(i);let ar=new ResizeObserver(()=>{u||me(!1)});return ar.observe(i),w.add(U),()=>{w.remove(U),f.clearRect(0,0,a.width,a.height),Ie.disconnect(),ar.disconnect(),i.removeEventListener("pointerdown",De),i.removeEventListener("keydown",Ee,{capture:!0}),removeEventListener("pointermove",Se),removeEventListener("pointerup",ze),removeEventListener("pointercancel",ze),clearTimeout(A),clearTimeout(R),re?.cancel(),i.style.touchAction=Le,o.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[e]),(0,zn.useEffect)(()=>{o.current?.(!0)},[t]),Sr(fn,{children:[Ge($a,{}),Ge("canvas",{ref:n,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}function Ha(t,e,n,o,a,i){let f=Math.max(0,Math.min(i,o/2,a/2));t.beginPath(),t.roundRect(e,n,Math.max(o,0),Math.max(a,0),f)}function is(t,e){let{x:n,y:o,length:a,height:i,fillEnd:f}=e;Ha(t,n,o-i/2,a,i,i/2),t.fillStyle=e.track,t.fill();let w=Math.max(n+i,f);f<=n||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Ha(t,n,o-i/2,w-n,i,i/2),t.fillStyle=e.accent,t.fill(),t.restore())}function ls(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function la(t,e,n,o,a){let i=t.x-e;if(o>.9995){let w=t.v+n*i,S=Math.exp(-n*a);t.x=e+(i+w*a)*S,t.v=(t.v-n*w*a)*S}else{let w=n*Math.sqrt(1-o*o),S=(t.v+o*n*i)/w,s=Math.exp(-o*n*a),u=Math.cos(w*a),h=Math.sin(w*a),y=(i*u+S*h)*s;t.x=e+y,t.v=s*w*(S*u-i*h)-o*n*y}let f=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return f&&(t.x=e,t.v=0),!f}var Ua={omega:16,zeta:.6};var Cr=(t,e,n)=>t+(e-t)*n,da=t=>Math.max(0,Math.min(1,t)),Wa={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function ds(t,e,n,o,a=Wa){let i=Math.max(-.12,Math.min(1.15,t)),f=da(t),w=Cr(e.w/2,n.w/2,i),S=Cr(e.h/2,n.h/2,i),s=o*(1-f),u=1-s;return{hx:w,hy:S,radius:Math.min(Cr(e.h/2,a.cornerRadius,f),Math.min(w,S)-1),bevel:Math.max(Cr(e.h*.42,a.bevelWidth,f),2),refract:Cr(a.restRefraction,a.refraction,f)*Cr(.06,1,u),mag:a.magnification*f,disp:a.dispersion*u,blurCenter:Cr(a.blurCenter,a.frostBlur,s),blurEdge:Cr(a.blurEdge,a.frostBlur,s),frost:s,rim:a.rimIntensity*Cr(.04,1,u),caustic:a.causticStrength*u,inner:a.innerShading*u,topRefl:a.topReflection*u,shadowOpacity:a.shadowOpacity*Cr(.55,1,f)*u,shadowSoftness:a.shadowSoftness*Cr(.6,1,f),shadowOffset:a.shadowOffset*Cr(.5,1,f)}}var Fr=require("react");var cs={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function us(t){let e=t.replace("#",""),n=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var Bi=2.27;function Fi(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ii=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),Oi=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,$i=`#version 300 es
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
`,ps=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function fs(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function hs(t){let e=t.closest("[data-theme]")?.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function _a(t,e){let[n,o,a]=us(e);t[0]=n,t[1]=o,t[2]=a}async function Gi(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let n=e,o=0,a=0,i,f=new Float32Array(0),w=!1;function S(){let k=(Z,B)=>{let W=n.createShader(Z);return n.shaderSource(W,B),n.compileShader(W),W},b=k(n.VERTEX_SHADER,Oi),E=k(n.FRAGMENT_SHADER,$i),G=n.createProgram();if(n.attachShader(G,b),n.attachShader(G,E),n.bindAttribLocation(G,0,"aPos"),n.bindAttribLocation(G,1,"aUv"),n.linkProgram(G),!n.getProgramParameter(G,n.LINK_STATUS)){if(n.isContextLost())return!1;for(let Z of[b,E])n.getShaderParameter(Z,n.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",n.getShaderInfoLog(Z));throw new Error("The glass shader did not link")}n.useProgram(G),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,Ii,n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,16,0),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,2,n.FLOAT,!1,16,8);let V=n.getUniformBlockIndex(G,"Lens");n.uniformBlockBinding(G,V,0);let pe=n.getActiveUniforms(G,n.getUniformIndices(G,[...ps]),n.UNIFORM_OFFSET);return i=Object.fromEntries(ps.map((Z,B)=>[Z,pe[B]/4])),f=new Float32Array(n.getActiveUniformBlockParameter(G,V,n.UNIFORM_BLOCK_DATA_SIZE)/4),n.bindBufferBase(n.UNIFORM_BUFFER,0,n.createBuffer()),n.bufferData(n.UNIFORM_BUFFER,f.byteLength,n.DYNAMIC_DRAW),n.uniform1i(n.getUniformLocation(G,"uBack"),0),n.uniform1i(n.getUniformLocation(G,"uFront"),1),n.disable(n.BLEND),n.disable(n.DEPTH_TEST),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.NONE),!0}w=S();function s(k,b,E,G){return n.activeTexture(n.TEXTURE0+b),k?n.bindTexture(n.TEXTURE_2D,k):(k=n.createTexture(),n.bindTexture(n.TEXTURE_2D,k),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,G?n.LINEAR_MIPMAP_LINEAR:n.LINEAR)),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,E),G&&n.generateMipmap(n.TEXTURE_2D),k}let u=new Set,h=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,M=()=>{y||(y=requestAnimationFrame(O))};t.addEventListener("webglcontextlost",k=>{k.preventDefault(),w=!1}),t.addEventListener("webglcontextrestored",()=>{for(let k of u)k.bgTex=k.fgTex=null,k.dirty=!0;o=t.width,a=t.height,w=S(),M()});let m=new IntersectionObserver(k=>{for(let b of k)for(let E of u)E.canvas===b.target&&(E.visible=b.isIntersecting,E.visible&&(E.dirty=!0));M()}),N=()=>{u.forEach(k=>k.dirty=!0),M()};new MutationObserver(N).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(N).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function J(k,b){let E=Math.min(window.devicePixelRatio||1,2),G=Math.max(2,Math.round(b.width*E)),V=Math.max(2,Math.round(b.height*E));if(!(G===k.devW&&V===k.devH&&E===k.dpr)){k.devW=G,k.devH=V,k.dpr=E,k.canvas.width=G,k.canvas.height=V;for(let pe of[k.bgCanvas,k.fgCanvas])pe.width=G,pe.height=V}}let X={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",k=>{X.x=k.clientX,X.y=k.clientY,X.active=!0,X.moved=!0,M()},{passive:!0}),window.addEventListener("scroll",()=>{X.moved=!0,M()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{X.active=!1,X.moved=!0,M()});for(let k of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(k,M,{passive:!0,capture:!0});let A={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",k=>{!je.on||k.pointerId!==A.id||(A.x=k.clientX,A.y=k.clientY,A.over=k.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",k=>{!je.on||k.button!==0||In.has(k)||(A.x=k.clientX,A.y=k.clientY,A.over=k.target,A.id=k.pointerId)},{passive:!0,capture:!0});let R=k=>{if(k.pointerId===A.id){A.id=-1;for(let b of u)b.light.press=!1}};window.addEventListener("pointerup",R,{passive:!0,capture:!0}),window.addEventListener("pointercancel",R,{passive:!0,capture:!0});let re=k=>{if(k.key!==" "&&k.key!=="Enter")return;let b=k.type==="keydown";if(b&&(!je.on||k.repeat))return;let E=document.activeElement;for(let G of u){let V=G.canvas.parentElement,pe=b&&!!E&&!!V&&(V.contains(E)||E.contains(V));pe&&!G.light.key&&!G.light.press&&(G.light.x=G.light.y=0),G.light.key=pe}M()};window.addEventListener("keydown",re,!0),window.addEventListener("keyup",re,!0),window.addEventListener("focusout",()=>{for(let k of u)k.light.key=!1;M()},!0);function F(k,b,E,G){let V=k.light,pe=k.u.light;if(!je.on&&V.glow.x===0&&pe[3]===0)return{changed:!1,moving:!1};if(je.on&&k.lensHx>0&&A.id!==-1&&!V.press){let wt=k.canvas.getBoundingClientRect(),U=wt.left+k.lensX*b.unit,Qt=wt.top+k.lensY*b.unit,me=k.canvas.parentElement;Math.abs(A.x-U)<=k.lensHx*b.unit&&Math.abs(A.y-Qt)<=k.lensHy*b.unit&&me&&A.over instanceof Node&&me.contains(A.over)&&!me.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(V.press=!0,V.x=A.x-U,V.y=A.y-Qt)}let Z=V.press||V.key,B=je.on&&Z?je.press:0,W=!1;G?(V.glow.x=B,V.glow.v=0):W=$t(V.glow,B,Z?{omega:2*Math.PI/Math.max(je.rise,.01),zeta:Math.min(1,Math.max(.05,1-je.riseBounce))}:{omega:2*Math.PI/Math.max(je.fade,.01),zeta:1},E);let ee=Math.min(1,Math.max(0,V.glow.x)),ot=hs(k.canvas)==="dark"?je.strengthDark:je.strength,Mt=Math.min(Math.max(je.sizeMin,je.sizeMax),Math.max(je.sizeMin,je.size*2*Math.max(k.lensHx,k.lensHy)*b.unit)),Fe=ee>0?[V.x/b.unit,V.y/b.unit,Mt/b.unit,ee*Math.min(1,Math.max(0,ot))]:[0,0,1,0],pt=Fe[0]!==pe[0]||Fe[1]!==pe[1]||Fe[2]!==pe[2]||Fe[3]!==pe[3];if(pt)for(let wt=0;wt<4;wt++)pe[wt]=Fe[wt];return{changed:pt,moving:W}}function ne(k,b){let E=k.canvas.getBoundingClientRect(),G=X.x-(E.left+k.lensX*b.unit),V=X.y-(E.top+k.lensY*b.unit),Z=Math.hypot(G,V)>.5?Math.round(Math.atan2(V,G)*(360/Math.PI)):k.aim,B=b.cursorLight?X.mix:0,W=B===k.u.lightMix&&(B===0||Z===k.aim);return Z!==k.aim&&(k.aim=Z,k.u.lightDir[0]=Math.cos(Z*Math.PI/360),k.u.lightDir[1]=Math.sin(Z*Math.PI/360)),k.u.lightMix=B,!W}function le(k){if(!w||!k.bgTex||!k.fgTex)return;(o<k.devW||a<k.devH)&&(o=t.width=Math.max(o,k.devW),a=t.height=Math.max(a,k.devH)),n.viewport(0,a-k.devH,k.devW,k.devH),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,k.bgTex),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,k.fgTex);let b=k.u;f.set(b.size,i.uSize),f[i.uUnit]=b.unit,f[i.uDevicePx]=b.devicePx,f[i.uBlurShift]=b.blurShift,f.set(b.center,i.uCenter),f.set(b.half,i.uHalf),f[i.uRadius]=b.radius,f[i.uBevel]=b.bevel,f[i.uRefract]=b.refract,f[i.uMag]=b.mag,f[i.uDisp]=b.disp,f[i.uBlurC]=b.blurC,f[i.uBlurE]=b.blurE,f[i.uFrost]=b.frost,f[i.uRim]=b.rim,f[i.uCaustic]=b.caustic,f[i.uInner]=b.inner,f[i.uTopRefl]=b.topRefl,f[i.uShOp]=b.shOp,f[i.uShSoft]=b.shSoft,f[i.uShOff]=b.shOff,f.set(b.stretch,i.uStretch),f.set(b.shift,i.uShift),f.set(b.frostCenter,i.uFrostCenter),f.set(b.frostEdge,i.uFrostEdge),f.set(b.surface,i.uSurface),f[i.uLensOn]=b.lensOn,f.set(b.lightDir,i.uLightDir),f[i.uLightMix]=b.lightMix,f.set(b.light,i.uLight),f[i.uFgHide]=b.fgHide,n.bufferSubData(n.UNIFORM_BUFFER,0,f),n.drawArrays(n.TRIANGLES,0,6),k.ctx.clearRect(0,0,k.devW,k.devH),k.ctx.drawImage(t,0,0,k.devW,k.devH,0,0,k.devW,k.devH)}function ce(k,b){let E=performance.now(),G=k.spec();J(k,G);let V=hs(k.canvas),pe=cs[V],Z=k.bgCanvas.getContext("2d"),B=k.fgCanvas.getContext("2d");for(let ot of[Z,B])ot.setTransform(1,0,0,1,0,0),ot.clearRect(0,0,k.devW,k.devH),ot.setTransform(k.dpr,0,0,k.dpr,0,0);let W=G.draw(Z,B,pe,V);w&&(k.bgTex=s(k.bgTex,0,k.bgCanvas,!0),k.fgTex=s(k.fgTex,1,k.fgCanvas,!1));let ee=k.u;ee.size[0]=k.devW,ee.size[1]=k.devH,ee.unit=G.unit*k.dpr,ee.devicePx=1/(G.unit*k.dpr),ee.blurShift=Math.log2(Math.max(G.unit*k.dpr/Bi,.001)),ee.center[0]=W.x,ee.center[1]=W.y,ee.half[0]=Math.max(W.hx,.5),ee.half[1]=Math.max(W.hy,.5),ee.radius=Math.max(0,Math.min(W.radius,Math.min(W.hx,W.hy)-.5)),ee.bevel=Math.max(W.bevel,1),ee.refract=W.refract,ee.mag=W.mag,ee.disp=W.disp,ee.blurC=W.blurCenter,ee.blurE=W.blurEdge,ee.frost=W.frost,ee.rim=W.rim,ee.caustic=W.caustic,ee.inner=W.inner,ee.topRefl=W.topRefl,ee.shOp=W.shadowOpacity,ee.shSoft=W.shadowSoftness,ee.shOff=W.shadowOffset,ee.stretch[0]=W.stretchX,ee.stretch[1]=W.stretchY,ee.shift[0]=W.shiftX,ee.shift[1]=0,_a(ee.frostCenter,W.frostCenter??pe.frostCenter),_a(ee.frostEdge,W.frostEdge??pe.frostEdge),(b||!k.surface)&&(k.surface=getComputedStyle(k.canvas).getPropertyValue("--glass-surface").trim()||pe.surface),_a(ee.surface,k.surface.startsWith("#")?k.surface:pe.surface),ee.lensOn=W.visible===!1?0:1,ee.fgHide=G.fgUnderLens??0,k.lensX=W.x,k.lensY=W.y,k.lensHx=W.visible===!1?0:W.hx*W.stretchX,k.lensHy=W.visible===!1?0:W.hy*W.stretchY,ne(k,G),le(k),k.renders++,k.renderMs+=performance.now()-E}let Y=0;function O(k){y=0;let b=Y?Math.min((k-Y)/1e3,1/30):1/60;Y=k;let E=X.active?1:0,G=X.mix;X.mix=h.matches?E:X.mix+(E-X.mix)*Math.min(1,b*6),Math.abs(X.mix-E)<.002&&(X.mix=E);let V=X.moved||X.mix!==G;X.moved=!1;let pe=X.mix!==E;for(let Z of u){let B=Z.spec(),W=B.step?.(b,h.matches)??!1;if(W&&(pe=!0),!Z.visible)continue;let ee=F(Z,B,b,h.matches);if(ee.moving&&(pe=!0),W||Z.dirty||B.alwaysRender){let ot=Z.dirty;Z.dirty=!1,ce(Z,ot),B.alwaysRender&&(pe=!0)}else if(V&&Z.devW>0){let ot=Z.spec();(ot.cursorLight&&ne(Z,ot)||ee.changed)&&le(Z)}else ee.changed&&Z.devW>0&&le(Z)}pe?y=requestAnimationFrame(O):Y=0}return M(),{async createView(k,b){let E={canvas:k,ctx:k.getContext("2d",{willReadFrequently:!1}),spec:b,bgCanvas:fs(),fgCanvas:fs(),bgTex:null,fgTex:null,u:Fi(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return u.add(E),m.observe(k),J(E,b()),M(),{invalidate:()=>{E.dirty=!0,M()},stats:()=>({renders:E.renders,ms:E.renderMs}),dispose:()=>{u.delete(E),m.unobserve(k),n.deleteTexture(E.bgTex),n.deleteTexture(E.fgTex)}}}}}var gs=null;function ms(){return gs??=Gi(),gs}function bs(t){let e=(0,Fr.useRef)(null),n=(0,Fr.useRef)(t);n.current=t;let o=(0,Fr.useRef)(null);(0,Fr.useEffect)(()=>{let S=e.current;if(!S)return;let s=!1;return Promise.resolve(ms()).then(u=>u.createView(S,()=>n.current)).then(u=>{s?u.dispose():o.current=u}).catch(u=>console.warn("Liquid glass renderer unavailable",u)),()=>{s=!0,o.current?.dispose(),o.current=null}},[]);let a=(0,Fr.useRef)(null),i="";try{i=JSON.stringify(t,(S,s)=>typeof s=="function"?void 0:s)}catch{i=""}(0,Fr.useEffect)(()=>{(a.current===null||a.current!==i)&&(a.current=i,o.current?.invalidate())},[i]);let f=(0,Fr.useCallback)(()=>o.current?.invalidate(),[]),w=(0,Fr.useCallback)(()=>o.current?.stats()??{renders:0,ms:0},[]);return{canvasRef:e,invalidate:f,stats:w}}function Hi(t,e){if(!t&&!e)return;let n=t==="dark"?{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24,dark:{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24}}:t==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}}:{};return{...n,...e,...n.dark||e?.dark?{dark:{...n.dark,...e?.dark}}:{}}}var xt=(0,xr.forwardRef)(function({children:e,variant:n="clear",size:o="sm",icon:a,iconPosition:i="start",material:f,tint:w,blur:S,pull:s=!0,swell:u=!0,swap:h=!0,glassDisabled:y=!1,theme:M,optics:m,className:N="",type:J="button",...X},A){let R=f??(n==="tinted"||n==="danger"?"tinted":"clear"),re=w??(R==="clear"?n==="pill"?.72:.62:void 0),F=S??(R==="clear"?2.5:0),ne=(0,xr.useMemo)(()=>Hi(M,m),[M,m]),le=a?h?Ge(sa,{children:a}):a:null,ce=e!=null&&e!==!1?h?Ge(sa,{children:e}):e:null;return Sr("button",{ref:A,type:J,"data-glass-host":"","data-glass-variant":n,className:`rd-gbtn rd-gbtn-${n} rd-gbtn-${o} ${N}`.trim(),...X,children:[Ge(Cn,{material:R,tint:re,blur:F,pull:s,swell:u,disabled:y,optics:ne},M||"auto"),i==="start"&&le,ce,i==="end"&&le]})});function gn({options:t,value:e,onValueChange:n,role:o="radiogroup",size:a="sm",glassDisabled:i=!1,className:f="",fullWidth:w=!1,...S}){let s=(0,xr.useRef)(null),u=y=>{let M=t.filter(R=>!R.disabled);if(M.length===0)return;let m=Math.max(0,M.findIndex(R=>R.value===e)),N=-1;if(y.key==="ArrowRight"||y.key==="ArrowDown"?N=(m+1)%M.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?N=(m-1+M.length)%M.length:y.key==="Home"?N=0:y.key==="End"&&(N=M.length-1),N<0)return;y.preventDefault();let J=M[N];n(J.value);let X=s.current?.querySelectorAll('[data-seg-option="true"]');(X?Array.from(X).find(R=>R.dataset.segValue===J.value):null)?.focus()},h=o==="tablist"?"tab":"radio";return Sr("div",{ref:s,role:o,"aria-label":S["aria-label"],"data-glass-host":"",onKeyDown:u,className:`rd-gseg rd-gseg-${a} ${w?"rd-gseg-full":""} ${f}`.trim(),children:[Ge(ss,{value:e,disabled:i}),t.map(y=>{let M=y.value===e;return Sr("button",{type:"button",role:h,"data-seg-option":"true","data-seg-value":y.value,"aria-selected":h==="tab"?M:void 0,"aria-checked":h==="radio"?M:void 0,tabIndex:M?0:-1,disabled:y.disabled,title:y.title,"aria-label":y["aria-label"],onClick:()=>{y.disabled||n(y.value)},className:`rd-gseg-item ${M?"is-selected":""}`,children:[M&&Ge("span",{"aria-hidden":"true","data-glass-highlight":"",className:"rd-gseg-hl"}),Sr("span",{className:"rd-gseg-label",children:[y.icon&&Ge("span",{className:"rd-gseg-icon",children:y.icon}),Ge("span",{children:y.label}),y.count!==void 0&&Ge("span",{className:"rd-gseg-count",children:y.count})]})]},y.value)})]})}var Xa={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0};function xs({value:t,onValueChange:e,placeholder:n,clearLabel:o="Clear",start:a,glassDisabled:i=!1,theme:f,className:w="","aria-label":S,onKeyDown:s}){let u=(0,xr.useRef)(null),h=t.length>0,y=(0,xr.useMemo)(()=>f==="dark"?{...Xa,tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.22,outlineColor:"#000000",outlineAlpha:.28,dark:{tintColor:"#252834",tint:.7,borderColor:"#ffffff",borderAlpha:.22}}:f==="light"?{...Xa,tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",tint:.74,borderColor:"#000000",borderAlpha:.08}}:Xa,[f]);return Sr("div",{"data-glass-host":"",className:`rd-gsearch ${h?"has-value":""} ${w}`.trim(),onClick:M=>{M.target!==u.current&&!M.target?.closest?.("[data-glass-drop]")&&u.current?.focus()},children:[Ge(Cn,{material:"clear",tint:f==="dark"?.7:.74,blur:3.5,swell:!1,pull:!1,droplet:h?"apart":"merged",disabled:i,optics:y},f||"auto"),a&&Ge("span",{className:"rd-gsearch-start","aria-hidden":"true",children:a}),Ge("input",{ref:u,type:"text",name:"rd-search",role:"searchbox",className:"rd-gsearch-input",value:t,placeholder:n,"aria-label":S||n,onChange:M=>e(M.target.value),onKeyDown:M=>{if(M.key==="Escape"&&h){M.preventDefault(),M.stopPropagation(),e("");return}s?.(M)}}),Ge("span",{"aria-hidden":"true",className:"rd-gsearch-spacer",style:{width:h?36:0}}),Ge("button",{type:"button","data-glass-drop":"","aria-label":o,"aria-hidden":!h||void 0,tabIndex:h?0:-1,className:`rd-gsearch-drop ${h?"is-out":""}`,onClick:M=>{M.stopPropagation(),e(""),u.current?.focus()},children:Ge("span",{"aria-hidden":"true",className:"rd-gsearch-cross",children:Ge("svg",{viewBox:"0 0 24 24",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",children:Ge("path",{d:"M7 7l10 10M17 7 7 17"})})})})]})}var zr={w:137,h:60},hn={w:81,h:51},ws=(zr.h-hn.h)/2,br={x:42,top:34,bottom:84},Ui={sm:20,md:24},Va={speed:.11,window:80};function Wi({checked:t,sim:e,unit:n,w:o,h:a,travel:i,color:f}){let{canvasRef:w}=bs({width:(zr.w+br.x*2)*n,height:(zr.h+br.top+br.bottom)*n,unit:n,cursorLight:!0,step(S,s){let u=e.current,h=u.dragPos??(t?1:0);if(s)return u.pos={x:h,v:0},u.press={x:u.pressed?1:0,v:0},!1;let y=u.dragPos===null&&Math.abs(u.pos.x-h)>.08,M=u.dragPos!==null?la(u.pos,h,40,1,S):la(u.pos,h,15,.7,S),m=la(u.press,u.pressed||y?1:0,Ua.omega,Ua.zeta,S);return M||m},draw(S,s,u){let h=e.current;is(S,{x:br.x*n,y:(br.top+zr.h/2)*n,length:o,height:a,fillEnd:(br.x+zr.w)*n,track:u.track,accent:f??u.accent,fillOpacity:da(h.pos.x)});let y=1.55,M=hn.h*y/120,m={...ls(Wa,M),refraction:26,cornerRadius:999};return{...ds(h.press.x,hn,{w:hn.w*y,h:hn.h*y},1,m),x:br.x+ws+hn.w/2+h.pos.x*i,y:br.top+zr.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}});return Ge("canvas",{ref:w,"aria-hidden":"true",className:"rd-gswitch-canvas",style:{left:-br.x*n,top:-br.top*n,width:(zr.w+br.x*2)*n,height:(zr.h+br.top+br.bottom)*n}})}function En({checked:t,onChange:e,disabled:n=!1,size:o="sm",color:a,glassDisabled:i=!1,"aria-label":f,className:w=""}){let S=Ui[o]/zr.h,s=zr.w*S,u=zr.h*S,h=zr.w-hn.w-ws*2,y=(0,xr.useRef)({pos:{x:t?1:0,v:0},press:{x:0,v:0},pressed:!1,dragPos:null}),M=(0,xr.useRef)(null),m=(0,xr.useRef)(!1),N=R=>R.clientX-R.currentTarget.getBoundingClientRect().left,J=R=>{if(!(n||R.button!==0||M.current)){try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}y.current.pressed=!0,M.current={id:R.pointerId,startX:N(R),startPos:t?1:0,moved:!1,trail:[{x:N(R),t:R.timeStamp}]}}},X=R=>{let re=M.current;if(!re||R.pointerId!==re.id)return;for(re.trail.push({x:N(R),t:R.timeStamp});re.trail.length>2&&R.timeStamp-re.trail[0].t>Va.window;)re.trail.shift();let F=N(R)-re.startX;!re.moved&&Math.abs(F)<3||(re.moved=!0,y.current.dragPos=da(re.startPos+F/(h*S)))},A=R=>{let re=M.current;if(re&&R.pointerId!==re.id)return;M.current=null;let F=y.current;if(F.pressed=!1,!re)return;if(R.type==="pointercancel"){F.dragPos=null;return}let ne=re.trail[0],le=R.timeStamp-ne.t,ce=le>0&&le<=Va.window*2?(N(R)-ne.x)/le:0,Y=re.moved?Math.abs(ce)>=Va.speed?ce>0:(F.dragPos??0)>.5:!t;F.dragPos=null,m.current=!0,e(Y)};return Ge("button",{type:"button",role:"switch","aria-checked":t,"aria-label":f,disabled:n,onPointerDown:J,onPointerMove:X,onPointerUp:A,onPointerCancel:A,onClick:()=>{if(m.current){m.current=!1;return}n||e(!t)},className:`rd-gswitch ${t?"is-on":""} ${i?"is-frosted":""} ${w}`.trim(),style:{width:s,height:u},children:i?Ge("span",{"aria-hidden":"true",className:"rd-gswitch-fallback"}):Ge(Wi,{checked:t,sim:y,unit:S,w:s,h:u,travel:h,color:a})})}var _i={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17}},ja={bendMode:"radial",borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#1a1c22",tint:.64,borderColor:"#ffffff",borderAlpha:.55}},an=(0,xr.forwardRef)(function({children:e,variant:n="pane",theme:o,tint:a,blur:i,live:f=!1,glassDisabled:w=!1,optics:S,className:s="",innerClassName:u="",style:h,...y},M){let m=n==="card"?o==="dark"?.64:.82:n==="toast"?o==="dark"?.66:.78:o==="dark"?.68:.84,N=n==="card"?3:10.25,J=a??m,X=i??N,A=(0,xr.useMemo)(()=>{let R=n==="card"?_i:ja,re=o==="dark"?{tintColor:R.dark?.tintColor??"#1e212a",borderColor:R.dark?.borderColor??"#ffffff",borderAlpha:R.dark?.borderAlpha??.45}:o==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}:{},F=o==="light"?{tintColor:"#ffffff",tint:J,borderColor:"#000000",borderAlpha:.08}:{...R.dark,tint:a??R.dark?.tint,...S?.dark};return{...R,...re,...S,dark:F}},[n,o,S,a,J]);return Sr("div",{ref:M,"data-glass-host":"","data-glass-surface":n,className:`rd-gsurface rd-gsurface-${n} ${s}`.trim(),style:h,...y,children:[Ge(Cn,{material:"clear",tint:J,blur:X,live:f,swell:!1,pull:!1,disabled:w,optics:A},o||"auto"),Ge("span",{"aria-hidden":"true",className:"rd-gsurface-shadow"}),Ge("div",{className:`rd-gsurface-inner ${u}`.trim(),children:e})]})});function vs(t){return t==="dark"?{...ja,saturation:1.45,tintColor:"#171a22",borderColor:"#ffffff",borderAlpha:.36,borderWidth:.6,frostMix:.86,frostEdge:1.15,dark:{tintColor:"#171a22",tint:.56,borderColor:"#ffffff",borderAlpha:.36}}:{...ja,saturation:1.45,tintColor:"#f7f9ff",borderColor:"#000000",borderAlpha:.08,borderWidth:.4,frostMix:.88,frostEdge:1.15,dark:{tintColor:"#f7f9ff",tint:.66,borderColor:"#000000",borderAlpha:.08}}}var Xi=2e4,Vi=6e4,ys=1200*1e3,ca=100,ji=3200,qi=600*1e3,Yi={weixin:"#07c160",wecom:"#2f7bd8",qq:"#12b7f5",feishu:"#3370ff",lark:"#00b6ad",dingtalk:"#1677ff",telegram:"#229ed9",discord:"#5865f2",slack:"#4a154b"},Ki={spark:"M12 3.4l1.9 4.7 4.7 1.9-4.7 1.9L12 16.6l-1.9-4.7L5.4 10l4.7-1.9L12 3.4z",refresh:"M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 4.5V11h-6.5",up:"M6 14.5l6-6 6 6",edit:"m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z",check:"m5 12 4 4L19 6",chevronDown:"M6 9.5l6 6 6-6",send:"M21.5 3.2L3.2 10.4l6.6 2.5 2.5 6.6L21.5 3.2zM9.8 12.9L20.4 3.3",close:"M6.5 6.5l11 11M17.5 6.5l-11 11",search:"M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zM20 20l-4.2-4.2",external:"M14 4h6v6M20 4l-9.2 9.2M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5",app:"M12 3.5v10.5M8.2 7.3L12 3.5l3.8 3.8M5.5 13.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5.5",folder:"M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 1.9h7.1a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7z",copy:"M9 9.5h9.5V19H9zM15 6.5H5.5V16",trashCute:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v6M14 10v6M10 17q2 2 4 0",heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",stack:"M4.5 8.5L12 4.6l7.5 3.9L12 12.4zM4.5 12.6L12 16.5l7.5-3.9M4.5 16.4L12 20.3l7.5-3.9",attach:"M21.4 11.1l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5",pane:"M3.5 5.5h17v13h-17zM14.5 5.5v13",float:"M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",doc:"M7 3.8h7.2L18.5 8v12.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1zM14 3.8V8.5h4.5M9.2 12.5h5.6M9.2 16h4",eye:"M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",newChat:"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 20v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM12 8.8v4.8M9.6 11.2h4.8",pin:"M12 17v5M9 4h6l-1 6 3 3H7l3-3z",more:"M5 12h.01M12 12h.01M19 12h.01",command:"M9 9V6a2 2 0 1 0-2 2h10a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H7a2 2 0 1 0 2 2v-3",wrench:"M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3a2 2 0 0 0 2.8 2.8l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-2.8z",list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",compact:"M4 7h16M4 11h16M4 15h16M4 19h16",grid:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",chevronLeft:"M14.5 6l-6 6 6 6",chevronRight:"M9.5 6l6 6-6 6",forwardChat:"M4 12h12m-4-4 4 4-4 4M18 5v14"};function qa(t){let e=JSON.parse(JSON.stringify(t));if(Array.isArray(e?.categories?.custom))for(let n of e.categories.custom)delete n.extensionsText;return e}function Ji(t){return["mp3","wav","m4a","aac","ogg","flac"].includes(String(t||"").toLowerCase())}function Ya(t){let e=String(t?.ext||"").toLowerCase();return e==="csv"?"CSV":e==="tsv"?"TSV":e==="json"?"JSON":e==="md"||e==="markdown"?"MD":Pn[t?.kind]||"FILE"}function Ka(t){let e=String(t||"").replace(/\\/g,"/"),n=e.split("/").map((o,a)=>a===0&&/^[A-Za-z]:$/.test(o)?o:encodeURIComponent(o)).join("/");return/^[A-Za-z]:\//.test(e)?`file:///${n}`:e.startsWith("/")?`file://${n}`:`file:///${n}`}function Zi(t,e){let n=atob(t),o=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)o[a]=n.charCodeAt(a);return URL.createObjectURL(new Blob([o],{type:e}))}function Qi(t){let e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.opacity="0",document.body.appendChild(e),e.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}finally{e.remove()}return n}function Ja(t){let e=t.createElement;function n({name:S,size:s=16,className:u}){let h=Ki[S];return h===void 0?null:e("svg",{className:u,width:s,height:s,viewBox:"0 0 24 24",fill:S==="spark"?"currentColor":"none",stroke:S==="spark"?"none":"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},e("path",{d:h}))}function o({avatar:S,size:s=20}){return S?.kind==="image"?e("img",{src:S.value,alt:"",className:"rd-avatar-image"}):S?.kind==="emoji"?e("span",{className:"rd-avatar-emoji","aria-hidden":"true"},S.value):e(n,{name:"stack",size:s})}function a(S,s){t.useEffect(()=>{if(!s)return;let u=h=>{if(h.key!=="Tab")return;let y=S.current;if(!y)return;let M=[...y.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter(J=>J.offsetParent!==null);if(M.length===0)return;let m=M[0],N=M[M.length-1];h.shiftKey&&(document.activeElement===m||!y.contains(document.activeElement))?(h.preventDefault(),N.focus()):!h.shiftKey&&document.activeElement===N&&(h.preventDefault(),m.focus())};return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)},[S,s])}function i({commands:S,items:s,resolvedTheme:u,glassDisabled:h,t:y,onClose:M,onSelectFile:m}){let[N,J]=t.useState(""),[X,A]=t.useState(0),R=t.useRef(null),re=t.useRef(null);a(re,!0),t.useEffect(()=>{let O=document.activeElement;return R.current?.focus(),()=>{O?.isConnected&&O.focus?.()}},[]);let F=N.trim().toLowerCase(),ne=S.filter(O=>!F||`${O.label} ${O.keywords||""}`.toLowerCase().includes(F)),le=F?s.filter(O=>`${O.name} ${O.rootLabel||""} ${O.description||""}`.toLowerCase().includes(F)).slice(0,12):s.slice(0,6),ce=[...ne.map(O=>({kind:"cmd",key:`c-${O.id}`,...O})),...le.map(O=>({kind:"file",key:`f-${O.path}`,item:O}))];t.useEffect(()=>A(0),[N]);let Y=O=>{O&&(M(),O.kind==="cmd"?O.run():m(O.item))};return e("div",{className:"rd-editor-backdrop",onPointerDown:O=>{O.target===O.currentTarget&&M()}},e(an,{variant:"pane",theme:u,glassDisabled:h,className:"rd-palette",role:"dialog","aria-modal":"true","aria-label":y("palette.title"),ref:re},e("div",{className:"rd-palette-input-wrap"},e(n,{name:"search",size:15}),e("input",{ref:R,type:"text",className:"rd-palette-input",value:N,placeholder:y("palette.placeholder"),onChange:O=>J(O.target.value),onKeyDown:O=>{O.key==="Escape"?(O.preventDefault(),O.stopPropagation(),M()):O.key==="ArrowDown"?(O.preventDefault(),A(k=>Math.min(Math.max(0,ce.length-1),k+1))):O.key==="ArrowUp"?(O.preventDefault(),A(k=>Math.max(0,k-1))):O.key==="Enter"&&(O.preventDefault(),Y(ce[X]))}}),e("button",{type:"button",className:"rd-icon","aria-label":y("close"),onClick:M},e(n,{name:"close",size:14}))),e("div",{className:"rd-palette-list",role:"listbox"},ce.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-hint"},y("palette.empty"))):[ne.length>0?e("div",{key:"sec-c",className:"rd-palette-sec"},y("palette.sectionActions")):null,...ne.map((O,k)=>e("button",{key:`c-${O.id}`,type:"button",className:"rd-palette-item","data-active":X===k,onMouseEnter:()=>A(k),onClick:()=>Y(ce[k])},e("span",null,O.label),O.shortcut?e("span",{className:"rd-palette-sub"},O.shortcut):null)),le.length>0?e("div",{key:"sec-f",className:"rd-palette-sec"},y("palette.sectionFiles")):null,...le.map((O,k)=>{let b=ne.length+k;return e("button",{key:`f-${O.path}`,type:"button",className:"rd-palette-item","data-active":X===b,onMouseEnter:()=>A(b),onClick:()=>Y(ce[b])},e("span",null,O.name),e("span",{className:"rd-palette-sub"},O.rootLabel||Pn[O.kind]||""))})]),e("div",{className:"rd-palette-foot"},e("span",null,y("palette.hint")))))}function f({initialTab:S="duplicates",transport:s,resolvedTheme:u,glassDisabled:h,activeLang:y,nowTick:M,t:m,onClose:N,onPreviewFile:J,onTrashCopy:X,onUndoDone:A,onCopy:R}){let[re,F]=t.useState(S),[ne,le]=t.useState({status:"idle",data:null,error:null}),[ce,Y]=t.useState({status:"idle",entries:[],error:null,busyId:null}),[O,k]=t.useState({status:"idle",data:null,error:null}),b=t.useRef(null);a(b,!0),t.useEffect(()=>{let B=document.activeElement,W=ee=>{ee.key==="Escape"&&(ee.preventDefault(),ee.stopPropagation(),N())};return window.addEventListener("keydown",W,!0),b.current?.querySelector("button")?.focus(),()=>{window.removeEventListener("keydown",W,!0),B?.isConnected&&B.focus?.()}},[N]);let E=t.useCallback(async()=>{if(typeof s.findDuplicates=="function"){le({status:"loading",data:null,error:null});try{le({status:"ready",data:await s.findDuplicates(),error:null})}catch(B){le({status:"error",data:null,error:B instanceof Error?B.message:String(B)})}}},[s]),G=t.useCallback(async()=>{if(typeof s.getHistory=="function"){Y(B=>({...B,status:"loading",error:null}));try{let B=await s.getHistory();Y({status:"ready",entries:B?.entries||[],error:null,busyId:null})}catch(B){Y({status:"error",entries:[],error:B instanceof Error?B.message:String(B),busyId:null})}}},[s]),V=t.useCallback(async()=>{if(typeof s.getDiagnostics=="function"){k({status:"loading",data:null,error:null});try{k({status:"ready",data:await s.getDiagnostics(),error:null})}catch(B){k({status:"error",data:null,error:B instanceof Error?B.message:String(B)})}}},[s]);t.useEffect(()=>{re==="duplicates"&&ne.status==="idle"&&E(),re==="history"&&ce.status==="idle"&&G(),re==="diagnostics"&&O.status==="idle"&&V()},[re,ne.status,ce.status,O.status,E,G,V]);let pe=async B=>{if(typeof s.undoRename=="function"){Y(W=>({...W,busyId:B.id}));try{await s.undoRename(B.id),A?.(),await G()}catch(W){Y(ee=>({...ee,busyId:null,error:W instanceof Error?W.message:String(W)}))}}},Z=[...typeof s.findDuplicates=="function"?[{value:"duplicates",label:m("tools.duplicates")}]:[],...typeof s.getHistory=="function"?[{value:"history",label:m("tools.history")}]:[],...typeof s.getDiagnostics=="function"?[{value:"diagnostics",label:m("tools.diagnostics")}]:[]];return e("div",{className:"rd-editor-backdrop",onPointerDown:B=>{B.target===B.currentTarget&&N()}},e(an,{variant:"pane",theme:u,glassDisabled:h,className:"rd-editor",role:"dialog","aria-modal":"true","aria-label":m("tools.title"),ref:b},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(n,{name:"wrench",size:19})),e("div",{className:"rd-editor-heading"},e("h2",null,m("tools.title")),e("p",null,m("tools.subtitle"))),e("button",{type:"button",className:"rd-editor-icon","aria-label":m("close"),onClick:N},e(n,{name:"close",size:14}))),Z.length>0?e("div",{className:"rd-editor-navigation"},e(gn,{role:"tablist","aria-label":m("tools.title"),size:"sm",glassDisabled:h,value:re,onValueChange:F,options:Z})):null,e("div",{className:"rd-editor-body"},re==="duplicates"?ne.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"}),m("loading")):ne.status==="error"?e("div",{className:"rd-editor-loading"},ne.error):!ne.data||ne.data.groups.length===0?e("div",{className:"rd-editor-loading"},m("tools.dupEmpty")):e("div",{className:"rd-editor-cards"},e("p",{className:"rd-editor-note"},m(ne.data.groups.length===1?"tools.dupSummaryOne":"tools.dupSummary",{groups:ne.data.groups.length,waste:rn(ne.data.wastedBytes)||"0 B"})," \xB7 ",m("tools.keepHint")),...ne.data.groups.map(B=>e("div",{key:B.id,className:"rd-editor-card"},e("div",{className:"rd-editor-intro"},e("h3",null,`${B.files.length}\xD7 \xB7 ${rn(B.bytes)}`)),e("div",{className:"rd-editor-cards"},...B.files.map((W,ee)=>e("div",{key:W.path,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},W.name,ee===0?e("span",{className:"rd-keep-badge"},m("tools.keep")):null),e("span",{className:"rd-tool-sub"},Zn(W.path,56))),e("button",{type:"button",className:"rd-link",onClick:()=>{N(),J(W)}},m("preview")),ee>0&&W.deleteToken?e("button",{type:"button",className:"rd-link rd-danger-link",onClick:async()=>{await X(W),E()}},m("tools.trashDup")):null)))))):re==="history"?ce.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"})):ce.entries.length===0?e("div",{className:"rd-editor-loading"},m("tools.historyEmpty")):e("div",{className:"rd-editor-cards"},...ce.entries.map(B=>e("div",{key:B.id,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},B.action==="rename"?`${m("tools.renamed")}: ${B.oldName||"?"} \u2192 ${B.name}`:`${m("tools.trashed")}: ${B.name}`),e("span",{className:"rd-tool-sub"},vn(B.at,M,y)," \xB7 ",Zn(B.path,52))),B.action==="rename"?B.undone?e("span",{className:"rd-tool-sub"},m("tools.undone")):e("button",{type:"button",className:"rd-link",disabled:ce.busyId===B.id,onClick:()=>{pe(B)}},m("tools.undo")):null))):O.status==="loading"?e("div",{className:"rd-editor-loading"},e("span",{className:"rd-spinner"})):O.data?e(t.Fragment,null,e("div",{className:"rd-diag-grid"},e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},"Node"),e("span",{className:"rd-diag-v"},`${O.data.nodeVersion} (${O.data.platform}/${O.data.arch})`)),e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},m("tools.trashBackend")),e("span",{className:"rd-diag-v"},O.data.trashBackend)),e("div",{className:"rd-diag-kv"},e("span",{className:"rd-diag-k"},m("tools.rootsOk")),e("span",{className:"rd-diag-v"},`${O.data.roots.filter(B=>B.available).length} / ${O.data.roots.length}`)),e("div",{className:"rd-diag-kv is-wide"},e("span",{className:"rd-diag-k"},m("tools.stores")),e("div",{className:"rd-store-pills"},...Object.entries(O.data.stores||{}).map(([B,W])=>e("span",{key:B,className:"rd-store-pill"},`${B}: `,e("span",{className:W?.ok?"rd-ok-pill":"rd-err-pill"},W?.ok?"OK":"ERR")))))),e("div",{className:"rd-editor-cards"},...O.data.roots.map(B=>e("div",{key:B.path,className:"rd-tool-row"},e("div",{className:"rd-tool-main"},e("span",{className:"rd-tool-title"},B.label),e("span",{className:"rd-tool-sub"},B.path)),e("span",{className:B.available?"rd-ok-pill":"rd-err-pill"},B.available?"OK":"MISSING"))))):e("div",{className:"rd-editor-loading"},O.error||"\u2014")),e("footer",{className:"rd-editor-footer"},re==="duplicates"?e(xt,{variant:"clear",size:"sm",theme:u,glassDisabled:h,onClick:()=>{E()}},m("tools.scanDup")):null,re==="diagnostics"&&O.data?e(xt,{variant:"clear",size:"sm",theme:u,glassDisabled:h,onClick:()=>{R(JSON.stringify(O.data,null,2),"tools.diagCopied")}},m("tools.copyDiag")):null,e(xt,{variant:"tinted",size:"sm",theme:u,glassDisabled:h,onClick:N},m("close")))))}function w({initialTab:S,items:s,transport:u,activeLang:h,resolvedTheme:y,glassDisabled:M,t:m,onClose:N,onSaved:J}){let[X,A]=t.useState(S),[R,re]=t.useState(null),[F,ne]=t.useState(Kn),[le,ce]=t.useState("loading"),[Y,O]=t.useState(null),[k,b]=t.useState(""),E=t.useRef(null),G=t.useRef(!0),V=le==="saving",pe=D=>JSON.parse(JSON.stringify(D));a(E,!0);let Z=async()=>{ce("loading"),O(null);try{let D=await u.getOrganizer();if(!D?.preferences)throw new Error("organizer.loadError");if(!G.current)return;re(D),ne(pe(D.preferences)),b(""),ce("ready")}catch{G.current&&(O(m("organizer.loadError")),ce("error"))}};t.useEffect(()=>(G.current=!0,Z(),()=>{G.current=!1}),[]),t.useEffect(()=>{let D=document.activeElement;return E.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus(),()=>{D?.isConnected&&D.focus?.()}},[]);let B=!!(R&&(JSON.stringify(qa(R.preferences))!==JSON.stringify(qa(F))||k.trim())),W=t.useCallback(()=>{V||B&&typeof window<"u"&&typeof window.confirm=="function"&&!window.confirm(m("organizer.discardConfirm"))||N()},[V,B,N,m]);t.useEffect(()=>{let D=ye=>{ye.key==="Escape"&&(ye.stopPropagation(),ye.preventDefault(),W())};return window.addEventListener("keydown",D,!0),()=>window.removeEventListener("keydown",D,!0)},[W]);let ee=D=>ne(ye=>{let I=pe(ye);return D(I),I}),ot=(D,ye)=>ee(I=>{I.categories.names=I.categories.names.filter(ze=>ze.id!==D).concat({id:D,label:ye});let Se=I.categories.custom.find(ze=>ze.id===D);Se&&(Se.name=ye)}),Mt=(D,ye)=>ee(I=>{I.directories.names=I.directories.names.filter(Se=>Se.path!==D).concat({path:D,label:ye})}),Fe=()=>{let D=k.trim();D&&(ee(ye=>{ye.directories.extra.includes(D)||ye.directories.extra.push(D)}),b(""),O(null))},pt=async()=>{if(le!=="ready"||!R)return;let D=qa(F);k.trim()&&!D.directories.extra.includes(k.trim())&&D.directories.extra.push(k.trim()),ce("saving"),O(null);try{let ye=await u.saveOrganizer(D,R.revision);await J(ye),G.current&&N()}catch(ye){if(!G.current)return;let I=ye?.code||"",Se=I==="organizer-conflict"?"organizer.conflict":["directory-unavailable","invalid-directory"].includes(I)?"organizer.directoryError":["invalid-category","empty-category-rule","invalid-extension"].includes(I)?"organizer.ruleError":"organizer.saveError";O(m(Se,{path:ye?.path||""})),ce("ready")}},wt=Ca(s,F,h,!0),U=new Map(F.directories.order.map((D,ye)=>[D,ye])),Qt=new Map((R?.directories||[]).map(D=>[D.path,D])),me=[...(R?.directories||[]).filter(D=>D.source!=="manual"),...F.directories.extra.map(D=>Qt.get(D)||{path:D,label:D.split(/[/\\]/).filter(Boolean).pop()||D,source:"manual",available:!0})].filter((D,ye,I)=>I.findIndex(Se=>Se.path===D.path)===ye).sort((D,ye)=>(U.get(D.path)??1e5)-(U.get(ye.path)??1e5)),ft=(D,ye)=>ee(I=>{I.categories.order=za(wt.map(Se=>Se.key),D,ye)}),Te=(D,ye)=>ee(I=>{I.directories.order=za(me.map(Se=>Se.path),D,ye)}),Ze=(D,ye,I,Se=!1)=>e("button",{type:"button",className:"rd-editor-icon",title:ye,"aria-label":ye,disabled:V||Se,onClick:I},e(n,{name:D,size:14}));return e("div",{className:"rd-editor-backdrop",onPointerDown:D=>{D.target===D.currentTarget&&W()}},e(an,{variant:"pane",theme:y,glassDisabled:M,className:"rd-editor",role:"dialog","aria-modal":"true","aria-labelledby":"rd-organizer-title",ref:E},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(n,{name:"stack",size:20})),e("div",{className:"rd-editor-heading"},e("h2",{id:"rd-organizer-title"},m("organizer.title")),e("p",null,m("organizer.subtitle"))),Ze("close",m("close"),W)),e("div",{className:"rd-editor-navigation"},e(gn,{role:"tablist","aria-label":m("organizer.title"),size:"sm",glassDisabled:M,value:X,onValueChange:D=>{V||A(D)},options:[{value:"categories",label:m("organizer.categories"),id:"rd-org-tab-categories","aria-controls":"rd-org-panel"},{value:"directories",label:m("organizer.directories"),id:"rd-org-tab-directories","aria-controls":"rd-org-panel"}]}),e("span",{className:"rd-editor-auto"},e(n,{name:"spark",size:12}),m("organizer.autoOn"))),e("div",{className:"rd-editor-body",id:"rd-org-panel",role:"tabpanel","aria-labelledby":`rd-org-tab-${X}`,"aria-busy":V},le==="loading"?e("div",{className:"rd-editor-loading",role:"status"},e("span",{className:"rd-spinner"}),m("organizer.loading")):R?X==="categories"?e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,m("organizer.autoCategories")),e("p",null,m("organizer.categoryHint"))),e("div",{className:"rd-editor-cards"},wt.map((D,ye)=>{let I=F.categories.names.find(Se=>Se.id===D.key)?.label??D.label;return e("div",{className:"rd-editor-card",key:D.key},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type",style:{"--rd-hue":Ar[D.key]||Ar.other}},D.custom?"\uFF0B":Pn[D.key]||"ALL"),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:48,disabled:V,value:I,"aria-label":`${m("organizer.categoryName")} \u2014 ${D.key}`,onChange:Se=>ot(D.key,Se.target.value)}),e("span",{className:"rd-editor-caption"},m(D.custom?"organizer.custom":"organizer.automatic")," \xB7 ",m("footer.count",{n:D.count}))),e("div",{className:"rd-editor-toggle-label"},e(En,{size:"sm",glassDisabled:M,disabled:V||D.key==="all",checked:!F.categories.hidden.includes(D.key),"aria-label":`${m("organizer.showCategory")} \u2014 ${D.key}`,onChange:Se=>ee(ze=>{ze.categories.hidden=ze.categories.hidden.filter(De=>De!==D.key),Se||ze.categories.hidden.push(D.key)})})),e("div",{className:"rd-editor-order"},Ze("up",`${m("organizer.up")} \u2014 ${D.key}`,()=>ft(D.key,-1),ye===0),Ze("chevronDown",`${m("organizer.down")} \u2014 ${D.key}`,()=>ft(D.key,1),ye===wt.length-1))),D.custom?e("div",{className:"rd-editor-rules"},e("label",null,m("organizer.extensions"),e("input",{type:"text",className:"rd-editor-field",disabled:V,value:D.custom.extensionsText??D.custom.extensions.join(", "),placeholder:"pdf, docx",onChange:Se=>ee(ze=>{let De=ze.categories.custom.find(Ee=>Ee.id===D.key);De.extensionsText=Se.target.value,De.extensions=Se.target.value.split(/[,，\s]+/).map(Ee=>Ee.replace(/^\./,"").toLowerCase()).filter(Boolean)})})),e("label",null,m("organizer.contains"),e("input",{type:"text",className:"rd-editor-field",disabled:V,value:D.custom.contains,maxLength:120,onChange:Se=>ee(ze=>{ze.categories.custom.find(De=>De.id===D.key).contains=Se.target.value})})),e("button",{type:"button",className:"rd-link",disabled:V,onClick:()=>ee(Se=>{Se.categories.custom=Se.categories.custom.filter(ze=>ze.id!==D.key),Se.categories.names=Se.categories.names.filter(ze=>ze.id!==D.key),Se.categories.order=Se.categories.order.filter(ze=>ze!==D.key),Se.categories.hidden=Se.categories.hidden.filter(ze=>ze!==D.key)})},m("organizer.removeCategory"))):null)})),e("button",{type:"button",className:"rd-editor-add",disabled:V,onClick:()=>ee(D=>{D.categories.custom.push({id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:m("organizer.newCategory"),extensions:["pdf"],contains:""})})},"+ ",m("organizer.addCategory"))):e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,m("organizer.autoDirectories")),e("p",null,m("organizer.directoryHint"))),e("div",{className:"rd-editor-cards"},me.map((D,ye)=>{let I=F.directories.names.find(De=>De.path===D.path)?.label??D.autoLabel??D.label,Se=F.directories.disabled.some(De=>De!==D.path&&Jn({path:D.path},De)),ze=!D.profileBlocked&&!Se&&!F.directories.disabled.includes(D.path);return e("div",{className:"rd-editor-card",key:D.path},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type"},e(n,{name:"folder",size:17})),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:64,disabled:V,value:I,"aria-label":`${m("organizer.directoryName")} \u2014 ${D.path}`,onChange:De=>Mt(D.path,De.target.value)}),e("span",{className:"rd-editor-caption"},m(D.source==="manual"?"organizer.manual":"organizer.automatic"),D.available===!1?` \xB7 ${m("organizer.unavailable")}`:"",Se?` \xB7 ${m("organizer.parentDisabled")}`:"")),e("div",{className:"rd-editor-toggle-label"},e(En,{size:"sm",glassDisabled:M,disabled:V||Se||D.profileBlocked,checked:ze,"aria-label":`${m("organizer.collect")} \u2014 ${I}`,onChange:De=>ee(Ee=>{Ee.directories.disabled=Ee.directories.disabled.filter(Le=>Le!==D.path),De||Ee.directories.disabled.push(D.path)})})),e("div",{className:"rd-editor-order"},Ze("up",`${m("organizer.up")} \u2014 ${D.path}`,()=>Te(D.path,-1),ye===0),Ze("chevronDown",`${m("organizer.down")} \u2014 ${D.path}`,()=>Te(D.path,1),ye===me.length-1))),e("p",{className:"rd-editor-path"},D.path),D.source==="manual"?e("button",{type:"button",className:"rd-link",disabled:V,onClick:()=>ee(De=>{De.directories.extra=De.directories.extra.filter(Ee=>Ee!==D.path),De.directories.names=De.directories.names.filter(Ee=>Ee.path!==D.path),De.directories.disabled=De.directories.disabled.filter(Ee=>Ee!==D.path)})},m("organizer.removeDirectory")):null)})),me.length===0?e("p",{className:"rd-editor-note"},m("organizer.noDirectories")):null,e("label",{className:"rd-editor-path-add"},m("organizer.addDirectory"),e("span",{className:"rd-editor-path-form"},e("input",{type:"text",className:"rd-editor-field",disabled:V,value:k,placeholder:m("organizer.directoryPlaceholder"),onChange:D=>b(D.target.value),onKeyDown:D=>{D.key==="Enter"&&(D.preventDefault(),Fe())}}),e(xt,{variant:"clear",size:"sm",theme:y,glassDisabled:M,disabled:V||!k.trim(),onClick:Fe},m("organizer.add")))),e("p",{className:"rd-editor-note"},m("organizer.filesSafe"))):e("div",{className:"rd-editor-loading",role:"alert"},Y,e(xt,{variant:"clear",size:"sm",theme:y,glassDisabled:M,onClick:Z},m("retry")))),Y&&R?e("div",{className:"rd-editor-error",role:"alert"},Y,e("button",{type:"button",className:"rd-link",disabled:V,onClick:Z},m("organizer.reload"))):null,e("footer",{className:"rd-editor-footer"},e("span",{className:"rd-editor-save-state",role:"status"},m(V?"organizer.saving":B?"organizer.unsaved":"organizer.autoHint")),e("button",{type:"button",className:"rd-link",disabled:V||!R,onClick:()=>{ne(Kn()),b(""),O(null)}},m("organizer.reset")),e(xt,{variant:"clear",size:"sm",theme:y,glassDisabled:M,disabled:V,onClick:W},m("organizer.cancel")),e(xt,{variant:"tinted",size:"sm",theme:y,glassDisabled:M,disabled:le!=="ready"||!R,icon:V?e("span",{className:"rd-spinner sm"}):e(n,{name:"check",size:13}),onClick:pt},m(V?"organizer.saving":"organizer.save")))))}return function({transport:s,layout:u="embedded",onLayoutChange:h,hostLocale:y,theme:M,hostName:m,surfaceMode:N,maxInlineHeight:J,onLanguageChange:X,translateOverride:A,initialFilter:R,initialQuery:re,initialDirectory:F,initialMode:ne,focusPath:le,refreshSignal:ce}){let Y=u==="floating",[O,k]=t.useState({status:"idle",items:[],roots:[],organizer:null,stats:null,capabilities:{open:!0,reveal:!0},error:null,loadedAt:0,refreshing:!1}),[b,E]=t.useState(()=>Jr({...R?{filter:R}:{},...F?{directory:F}:{},...ne?{filterMode:ne}:{}})),[G,V]=t.useState(()=>wn(y)),[pe,Z]=t.useState(()=>{try{return typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)")?.matches}catch{return!1}}),[B,W]=t.useState(()=>typeof window<"u"&&!Y?window.innerWidth:360),[ee,ot]=t.useState(null),[Mt,Fe]=t.useState(!1),[pt,wt]=t.useState(!1),[U,Qt]=t.useState(()=>typeof re=="string"?re:""),[me,ft]=t.useState(null),[Te,Ze]=t.useState({status:"idle",data:null,blobUrl:null,view:"rendered",error:null}),[D,ye]=t.useState(null),[I,Se]=t.useState(null),[ze,De]=t.useState(!1),[Ee,Le]=t.useState(()=>new Set),[Ie,ar]=t.useState(()=>new Set),[q,Ne]=t.useState(!1),[oe,we]=t.useState(null),[Ue,ht]=t.useState([]),[He,Rt]=t.useState(ca),[St,Ct]=t.useState(null),[vt,Dt]=t.useState({status:"idle",data:null}),[Gt,pr]=t.useState(Date.now),[Vt,jt]=t.useState(null),[be,lt]=t.useState(null),[qe,lr]=t.useState(null),[mn,er]=t.useState(!1),[Ur,Ir]=t.useState(null),[st,wr]=t.useState(null),[Et,Er]=t.useState(-1),[Qr,Oe]=t.useState(1),[Jt,Bt]=t.useState({col:-1,dir:"asc"}),[Ht,Ft]=t.useState({}),[Ve,It]=t.useState({path:"",tagInput:"",tags:[],note:"",saving:!1}),[fr,dr]=t.useState(""),$e=t.useRef(null),or=t.useRef(null),qt=t.useRef(null),Or=t.useRef(null),_t=t.useRef(null),Yt=t.useRef(null),Tr=t.useRef(null),We=t.useRef(null),Je=t.useRef(null),Wr=t.useRef(!1),Nr=t.useRef(new Set),_r=t.useRef(0),vr=t.useRef(null),hr=t.useRef(null),Lr=t.useRef(null),d=t.useRef(0),p=t.useRef(null),T=t.useRef(0),C=t.useRef(typeof le=="string"?le:""),x=t.useRef(new Set),z=t.useRef(new Map),P=t.useRef(new Map),j=t.useRef(0),_=t.useRef(null),te=t.useRef(!1),H=t.useRef(!1),xe=t.useRef(null),fe=t.useRef(0),ae=t.useRef(vt),Pe=t.useRef(Ie),yt=t.useRef({initialFilter:R,initialDirectory:F,initialMode:ne});yt.current={initialFilter:R,initialDirectory:F,initialMode:ne},ae.current=vt,Pe.current=Ie;let ie=t.useRef(null),Tt=t.useRef(new Set),Qe=t.useRef(null),dt=t.useRef(!1),et=t.useRef(null),Re=t.useRef(null),it=t.useRef(!1),he=t.useRef(b.size),tt=t.useRef(Vt),Nt=t.useRef(O);Nt.current=O,he.current=b.size,tt.current=Vt;let ge=b.themeMode==="auto"?M==="dark"||M==="light"?M:pe?"dark":"light":b.themeMode,ke=b.glassStyle==="frosted",Me=!Y&&B>=780&&N!=="inline",tr=t.useMemo(()=>vs(ge),[ge]),rt=t.useCallback(()=>{if(typeof window>"u"||typeof window.requestAnimationFrame!="function"){try{or.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}return}vr.current===null&&(vr.current=window.requestAnimationFrame(()=>{vr.current=null;try{or.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}}))},[]),l=t.useCallback((r,c)=>{if(b.language==="auto"&&typeof A=="function"){let g=A(r,c);if(typeof g=="string"&&g.length>0)return g}return Xt(G,r,c)},[G,b.language,A]),de=t.useCallback(r=>{Ct(r),ie.current!==null&&window.clearTimeout(ie.current),ie.current=window.setTimeout(()=>Ct(null),ji)},[]);t.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;let r=window.matchMedia("(prefers-color-scheme: dark)"),c=()=>Z(r.matches);return c(),r.addEventListener?.("change",c),()=>r.removeEventListener?.("change",c)},[]),t.useEffect(()=>{Y||typeof document>"u"||(document.documentElement.dataset.theme=ge,document.documentElement.classList.toggle("dark",ge==="dark"))},[Y,ge]),t.useEffect(()=>{let r=or.current;if(!r||Y||typeof ResizeObserver!="function")return;let c=()=>W(r.getBoundingClientRect().width);c();let g=new ResizeObserver(c);return g.observe(r),()=>g.disconnect()},[Y,b.collapsed]),t.useEffect(()=>{let r=wn(y),c=b.language==="auto"?r:b.language;V(c),X?.(c)},[y,b.language,X]),t.useEffect(()=>{typeof re=="string"&&re.length>0&&Qt(re),typeof R=="string"&&R.length>0&&E(r=>({...r,filter:R,filterMode:"categories"})),typeof F=="string"&&F.length>0&&E(r=>({...r,directory:F,filterMode:"directories"})),(ne==="categories"||ne==="directories")&&E(r=>({...r,filterMode:ne})),typeof le=="string"&&le.length>0&&(C.current=le)},[R,re,F,ne,le]),t.useEffect(()=>{let r=C.current;if(!r||O.items.length===0)return;let c=r.toLowerCase(),g=O.items.find(v=>v.path===r||v.path.toLowerCase()===c);g&&(C.current="",ft(g))},[O.items]),t.useEffect(()=>{let r=!1;if(typeof s.loadUiPrefs=="function")return Promise.resolve(s.loadUiPrefs()).then(c=>{if(r||!c)return;let g=Jr(c),v=yt.current;E(L=>{let $={...g};for(let Ae of Nr.current)$[Ae]=L[Ae];return{...$,...v.initialFilter?{filter:v.initialFilter,filterMode:"categories"}:{},...v.initialDirectory?{directory:v.initialDirectory,filterMode:"directories"}:{},...v.initialMode?{filterMode:v.initialMode}:{},collapsed:Y?$.collapsed:!1}}),g.avatar?.kind==="emoji"&&dr(g.avatar.value),g.right!==null&&g.top!==null&&!Nr.current.has("right")&&!Nr.current.has("top")&&jt({right:g.right,top:g.top})}).catch(()=>{}),()=>{r=!0}},[s,Y]);let ue=t.useCallback(async(r=!1)=>{if(_.current)return r?(te.current=!0,_.current.then(()=>{if(te.current&&!H.current)return ue(!0)})):_.current;if(te.current=!1,H.current)return;k(v=>v.items.length>0?{...v,refreshing:!0}:{...v,status:"loading",refreshing:!1,error:null});let c=j.current,g=(async()=>{try{let v=await s.list({force:r});if(H.current)return;let L=Array.isArray(v?.items)?v.items:[],$=z.current,Ae=P.current,Ce=L.filter(K=>!$.has(K.path)||typeof K.deleteToken=="string"&&K.deleteToken!==$.get(K.path));for(let[K,ut]of Ae){if(ut.version<=c){Ae.delete(K);continue}!Ce.some(Kt=>Kt.path===ut.item.path)&&$.get(ut.item.path)!==ut.item.deleteToken&&Ce.push(ut.item)}let kt=v?.stats?{...v.stats,shown:Ce.length}:null;if(k(K=>{let ut=c<j.current?K.roots:v?.roots||v?.organizer?.directories||[],Kt=c<j.current?K.organizer:v?.organizer||null;return K.status==="ready"&&K.items.length===Ce.length&&K.organizer?.revision===Kt?.revision&&K.stats?.presentPending===kt?.presentPending&&K.items.every((mr,Zt)=>{let Gr=Ce[Zt];return Gr&&mr.path===Gr.path&&mr.mtime===Gr.mtime&&mr.bytes===Gr.bytes&&mr.origin===Gr.origin&&mr.deleteToken===Gr.deleteToken&&mr.note===Gr.note&&JSON.stringify(mr.tags||[])===JSON.stringify(Gr.tags||[])})?K.refreshing?{...K,refreshing:!1}:K:{status:"ready",items:Ce,stats:kt,roots:ut,organizer:Kt,capabilities:v?.capabilities??{open:!0,reveal:!0},error:null,loadedAt:Date.now(),refreshing:!1}}),kt?.presentPending===!0){if(p.current===null&&T.current<8){let K=T.current===0?1200:Math.min(6e3,1200*(T.current+1));p.current=window.setTimeout(()=>{p.current=null,T.current+=1,ue()},K)}}else T.current=0,p.current!==null&&(window.clearTimeout(p.current),p.current=null)}catch(v){if(H.current)return;k(L=>({...L,status:L.items.length>0?"ready":"error",error:v instanceof Error?v.message:String(v),refreshing:!1}))}finally{_.current=null}})();return _.current=g,g},[s]);t.useEffect(()=>{ue()},[ue,ce]),t.useEffect(()=>{let r=null,c=!1,g=()=>{c||(r=window.setTimeout(()=>{(typeof document>"u"||document.visibilityState!=="hidden")&&ue(),g()},Y&&b.collapsed?Vi:Xi))};g();let v=()=>{let $=Date.now();$-_r.current<5e3||(_r.current=$,ue())},L=()=>{if(document.visibilityState==="visible"){let $=Date.now();if($-_r.current<5e3)return;_r.current=$,ue()}};return window.addEventListener("focus",v),document.addEventListener("visibilitychange",L),()=>{c=!0,r!==null&&window.clearTimeout(r),window.removeEventListener("focus",v),document.removeEventListener("visibilitychange",L)}},[ue,Y,b.collapsed]);let nt=t.useCallback(async(r=!1)=>{if(typeof s.getWeather!="function")return;if(xe.current)return xe.current;let c=ae.current;if(!(!r&&fe.current&&Date.now()-fe.current<(c.status==="error"||c.data?.stale?6e4:ys)))return fe.current=Date.now(),Dt(g=>({...g,status:"loading"})),xe.current=(async()=>{try{let g=await s.getWeather();if(H.current)return;if(typeof g?.city!="string"||!Number.isInteger(g?.code)||!Number.isFinite(g?.temperature))throw new Error("weather-unavailable");Dt({status:"ready",data:g})}catch{if(H.current)return;Dt(g=>({status:"error",data:g.data?{...g.data,stale:!0}:null}))}finally{xe.current=null}})(),xe.current},[s]);t.useEffect(()=>{if(!b.showClock||Y&&b.collapsed)return;let r=null,c=()=>{r!==null&&window.clearTimeout(r),pr(Date.now()),document.visibilityState!=="hidden"&&(r=window.setTimeout(c,6e4-Date.now()%6e4+30))};return c(),window.addEventListener("focus",c),document.addEventListener("visibilitychange",c),()=>{r!==null&&window.clearTimeout(r),window.removeEventListener("focus",c),document.removeEventListener("visibilitychange",c)}},[b.showClock,Y,b.collapsed]),t.useEffect(()=>{if(!b.showWeather||Y&&b.collapsed)return;let r=()=>{document.visibilityState!=="hidden"&&nt()};r();let c=window.setInterval(r,ys);return window.addEventListener("focus",r),document.addEventListener("visibilitychange",r),()=>{window.clearInterval(c),window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[b.showWeather,Y,b.collapsed,nt]),t.useEffect(()=>Rt(ca),[b.filter,b.directory,b.filterMode,U]),t.useEffect(()=>{if(!Y||b.collapsed)return;let r=v=>{et.current||Re.current||Qe.current||!yo(v,$e.current)||(E(L=>({...L,collapsed:!0})),s.saveUiPrefs?.({collapsed:!0}),Fe(!1),ot(null),er(!1),Ir(null),wr(null),ft(null),De(!1),Le(new Set),Je.current=null,we(null),d.current+=1,lt(null),lr(null))},c=null,g=()=>{c!==null&&window.clearTimeout(c),c=window.setTimeout(()=>{let v=document.activeElement;v?.tagName==="IFRAME"&&!$e.current?.contains(v)&&r({target:v})},0)};return document.addEventListener("pointerdown",r,!0),window.addEventListener("blur",g),()=>{document.removeEventListener("pointerdown",r,!0),window.removeEventListener("blur",g),c!==null&&window.clearTimeout(c)}},[Y,b.collapsed,s]),t.useEffect(()=>{if(!Mt)return;let r=c=>{c.key==="Escape"&&(c.stopPropagation(),Fe(!1),Tr.current?.focus())};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[Mt]),t.useEffect(()=>{if(Oe(1),Bt({col:-1,dir:"asc"}),Ft({}),me===null){It({path:"",tagInput:"",tags:[],note:"",saving:!1}),Ze($=>($.blobUrl&&URL.revokeObjectURL($.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}It({path:me.path,tagInput:"",tags:Array.isArray(me.tags)?[...me.tags]:[],note:typeof me.note=="string"?me.note:"",saving:!1});let r=String(me.ext||"").toLowerCase(),c=me.kind==="text"||me.kind==="web"||r==="md"||r==="markdown"||r==="csv"||r==="tsv"||r==="json",g=typeof s.getFileUrl=="function";if(me.previewable!==!0){Ze($=>($.blobUrl&&URL.revokeObjectURL($.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}if(g){if(!c||typeof s.fetchText!="function"){Ze(Ae=>(Ae.blobUrl&&URL.revokeObjectURL(Ae.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}let $=!1;return Ze(Ae=>(Ae.blobUrl&&URL.revokeObjectURL(Ae.blobUrl),{status:"loading",data:null,blobUrl:null,view:"rendered",error:null})),Promise.resolve(s.fetchText(me.path)).then(Ae=>{$||Ze({status:"ready",data:{kind:me.kind,ext:me.ext,bytes:me.bytes,text:Ae.text,truncated:Ae.truncated},blobUrl:null,view:"rendered",error:null})}).catch(()=>{$||Ze({status:"idle",data:null,blobUrl:null,view:"rendered",error:null})}),()=>{$=!0}}if(typeof s.readFile!="function")return;let v=!1,L=null;return Ze($=>($.blobUrl&&URL.revokeObjectURL($.blobUrl),{status:"loading",data:null,blobUrl:null,view:"rendered",error:null})),Promise.resolve(s.readFile(me.path)).then($=>{v||($?.kind==="pdf"&&$?.base64&&(L=Zi($.base64,"application/pdf")),Ze({status:"ready",data:$,blobUrl:L,view:"rendered",error:null}))}).catch($=>{v||Ze({status:"error",data:null,blobUrl:null,view:"rendered",error:$ instanceof Error?$.message:String($)})}),()=>{v=!0,L&&URL.revokeObjectURL(L)}},[me?.path,me?.previewable,me?.kind,me?.ext,s]),a(Yt,me!==null&&!Me),t.useEffect(()=>{let r=c=>{if((c.metaKey||c.ctrlKey)&&c.key.toLowerCase()==="k"){if(Y&&b.collapsed)return;c.preventDefault(),c.stopPropagation(),er(g=>!g)}};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[Y,b.collapsed]),t.useEffect(()=>{if(!st)return;let r=()=>wr(null),c=g=>{g.key==="Escape"&&r()};return window.addEventListener("pointerdown",r),window.addEventListener("keydown",c),window.addEventListener("scroll",r,!0),window.addEventListener("resize",r),()=>{window.removeEventListener("pointerdown",r),window.removeEventListener("keydown",c),window.removeEventListener("scroll",r,!0),window.removeEventListener("resize",r)}},[st]),t.useEffect(()=>{if(me===null)return;let r=g=>{g.key==="Escape"&&!Me&&(g.stopPropagation(),ft(null))};if(window.addEventListener("keydown",r,!0),Me)return()=>window.removeEventListener("keydown",r,!0);let c=document.activeElement;return _t.current!==null&&_t.current.focus(),()=>{window.removeEventListener("keydown",r,!0),c!==null&&typeof c.focus=="function"&&c.focus()}},[me,Me]),t.useEffect(()=>{if(be===null)return;let r=c=>{c.key==="Escape"&&(c.stopPropagation(),d.current+=1,lt(null),lr(null))};return window.addEventListener("keydown",r,!0),()=>window.removeEventListener("keydown",r,!0)},[be!==null]),t.useEffect(()=>(H.current=!1,()=>{H.current=!0,ie.current!==null&&window.clearTimeout(ie.current),p.current!==null&&window.clearTimeout(p.current),vr.current!==null&&window.cancelAnimationFrame(vr.current),hr.current!==null&&window.clearTimeout(hr.current),Lr.current?.cleanup?.(),Qe.current?.cleanup(),Re.current?.cleanup();for(let r of Tt.current)window.clearTimeout(r)}),[]),t.useEffect(()=>{Y&&rt()},[Y,ge,ke,b.collapsed,Mt,rt]),t.useLayoutEffect(()=>{let r=$e.current;if(!(!r||!Y)){if(Vt===null){r.style.right="",r.style.top="",r.style.left="";return}r.style.right=`${Vt.right}px`,r.style.top=`${Vt.top}px`,r.style.left="auto"}},[Vt,Y]);let ct=r=>{let c=$e.current;if(!c||!Y)return;if(!r){c.style.removeProperty("--rd-panel-width"),c.style.removeProperty("--rd-panel-height"),c.style.removeProperty("--rd-panel-max-height");return}let g=Yn(r);c.style.setProperty("--rd-panel-width",`${g.width}px`),c.style.setProperty("--rd-panel-height",`${g.height}px`),c.style.setProperty("--rd-panel-max-height","calc(100vh - 16px)")};t.useLayoutEffect(()=>{let r=$e.current;if(!r||!Y)return;let c=()=>{if(Re.current||et.current)return;ct(he.current);let v=r.getBoundingClientRect(),L=tt.current??{right:window.innerWidth-v.right,top:v.top},$=qn(L,v.width,v.height);Math.abs($.right-L.right)<1&&Math.abs($.top-L.top)<1||(r.style.right=`${$.right}px`,r.style.top=`${$.top}px`,r.style.left="auto",tt.current=$,jt($),s.saveUiPrefs?.({right:$.right,top:$.top}))};c(),window.addEventListener("resize",c);let g=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return g?.observe(r),()=>{window.removeEventListener("resize",c),g?.disconnect()}},[Y,b.collapsed,Mt,b.language,b.size,b.showClock,b.showWeather,s]);let se=t.useCallback(r=>{for(let c of Object.keys(r||{}))Nr.current.add(c);E(c=>({...c,...r})),Promise.resolve(s.saveUiPrefs?.(r)).then(c=>{c===!1&&de(l("settings.notSaved"))}).catch(()=>de(l("settings.notSaved")))},[s,de,l]),gt=t.useCallback(r=>{let c=Array.isArray(b.pinnedPaths)?b.pinnedPaths:[],g=c.includes(r.path),v=g?c.filter(L=>L!==r.path):[r.path,...c].slice(0,200);se({pinnedPaths:v}),de(l(g?"unpinned.done":"pinned.done"))},[b.pinnedPaths,se,de,l]),$r=async(r,c,g)=>{if(typeof s.setItemMeta=="function"){It(v=>({...v,saving:!0}));try{let v=await s.setItemMeta(r.path,{tags:c,note:g});k(L=>({...L,items:L.items.map($=>$.path===r.path?{...$,tags:v?.tags||c,note:v?.note??g}:$)})),ft(L=>L?.path===r.path?{...L,tags:v?.tags||c,note:v?.note??g}:L),It(L=>({...L,tags:v?.tags||c,note:v?.note??g,saving:!1})),de(l("meta.saved"))}catch(v){It(L=>({...L,saving:!1})),de(l("toast.openFailed",{message:v instanceof Error?v.message:String(v)}))}}},Rr=r=>{if(!Me||r.button!==0)return;r.preventDefault();let c=r.currentTarget.parentElement;if(!c)return;let g=c.getBoundingClientRect(),v=Ae=>{let Ce=Math.min(.65,Math.max(.24,(Ae.clientX-g.left)/Math.max(1,g.width)));c.style.setProperty("--rd-split-left",`${Math.round(Ce*g.width)}px`)},L=Ae=>{$();let Ce=Math.min(.65,Math.max(.24,(Ae.clientX-g.left)/Math.max(1,g.width)));se({splitRatio:Math.round(Ce*1e3)/1e3})},$=()=>{window.removeEventListener("pointermove",v),window.removeEventListener("pointerup",L),window.removeEventListener("pointercancel",L),Lr.current=null};Lr.current={cleanup:$},window.addEventListener("pointermove",v),window.addEventListener("pointerup",L),window.addEventListener("pointercancel",L)},yr=r=>{se({language:r==="zh"||r==="en"?r:"auto"})},Xr=async r=>{let c=r.target.files?.[0];if(r.target.value="",!!c){wt(!0);try{let g=await ko(c);se({avatar:g})}catch(g){de(l(g?.message==="imageTooLarge"?"settings.imageTooLarge":"settings.imageInvalid"))}finally{wt(!1)}}},on=r=>{if(!Y||r.pointerType==="mouse"&&r.button!==0||ka(r.target,r.currentTarget))return;it.current=!1;let c=$e.current;if(!c)return;let g=c.getBoundingClientRect();et.current={pointerId:r.pointerId,startX:r.clientX,startY:r.clientY,right:window.innerWidth-g.right,top:g.top,width:g.width,height:g.height,moved:!1,next:void 0,handle:r.currentTarget,fromPill:r.currentTarget?.dataset?.dragPill==="true"};try{r.currentTarget.setPointerCapture?.(r.pointerId)}catch{}},rr=r=>{let c=et.current;if(!c||r.pointerId!==c.pointerId)return;let g=r.clientX-c.startX,v=r.clientY-c.startY;if(!c.moved){if(Math.abs(g)<3&&Math.abs(v)<3)return;c.moved=!0,$e.current&&($e.current.dataset.dragging="true")}r.preventDefault();let L=qn(wo(c,g,v),c.width,c.height);c.next=L,$e.current&&($e.current.style.right=`${L.right}px`,$e.current.style.top=`${L.top}px`,$e.current.style.left="auto"),rt()},_e=r=>{let c=et.current;if(!(!c||r.pointerId!==c.pointerId)){et.current=null;try{c.handle.releasePointerCapture?.(r.pointerId)}catch{}$e.current&&delete $e.current.dataset.dragging,!(!c.moved||c.next===void 0)&&(it.current=c.fromPill===!0,tt.current=c.next,jt(c.next),rt(),s.saveUiPrefs?.({right:c.next.right,top:c.next.top}))}},kr=()=>{tt.current=null,jt(null),s.saveUiPrefs?.({right:null,top:null}),$e.current&&($e.current.style.right="",$e.current.style.top=""),rt()},Pr=r=>{let c=Yn(r),g=qn({right:r.right,top:r.top},c.width,c.height);he.current=c,tt.current=g,ct(c),$e.current&&($e.current.style.right=`${g.right}px`,$e.current.style.top=`${g.top}px`,$e.current.style.left="auto"),E(v=>({...v,size:c})),jt(g),rt(),s.saveUiPrefs?.({size:c,right:g.right,top:g.top})},cr=()=>{he.current=null,ct(null),E(r=>({...r,size:null})),rt(),s.saveUiPrefs?.({size:null})},Vr=(r,c)=>{if(!Y||r.button!==0||Re.current||et.current||Qe.current)return;let g=or.current,v=$e.current;if(!g||!v)return;r.preventDefault(),r.stopPropagation();let L=g.getBoundingClientRect(),$={id:r.pointerId,handle:r.currentTarget,x:r.clientX,y:r.clientY,start:{left:L.left,top:L.top,width:L.width,height:L.height},originalSize:he.current,originalPosition:tt.current,next:null,cleanup:null},Ae={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"}[c];v.dataset.resizing="true",v.style.setProperty("--rd-resize-cursor",Ae);let Ce=nr=>{nr.pointerId===$.id&&(nr.preventDefault(),$.next=Ma($.start,c,nr.clientX-$.x,nr.clientY-$.y),ct($.next),v.style.right=`${$.next.right}px`,v.style.top=`${$.next.top}px`,v.style.left="auto",rt())},kt=nr=>{Re.current===$&&($.cleanup(),nr&&$.next?Pr($.next):(ct($.originalSize),v.style.right=$.originalPosition?`${$.originalPosition.right}px`:"",v.style.top=$.originalPosition?`${$.originalPosition.top}px`:"",v.style.left=$.originalPosition?"auto":""))},K=nr=>{nr.pointerId===$.id&&kt(!0)},ut=nr=>{nr.key==="Escape"&&(nr.preventDefault(),nr.stopPropagation(),kt(!1))},Kt=()=>kt(!0);$.cleanup=()=>{window.removeEventListener("pointermove",Ce),window.removeEventListener("pointerup",K),window.removeEventListener("pointercancel",K),window.removeEventListener("keydown",ut,!0),window.removeEventListener("blur",Kt),window.removeEventListener("resize",Kt),delete v.dataset.resizing,v.style.removeProperty("--rd-resize-cursor");try{$.handle.releasePointerCapture?.($.id)}catch{}Re.current===$&&(Re.current=null)},Re.current=$;try{$.handle.setPointerCapture?.($.id)}catch{}window.addEventListener("pointermove",Ce,{passive:!1}),window.addEventListener("pointerup",K),window.addEventListener("pointercancel",K),window.addEventListener("keydown",ut,!0),window.addEventListener("blur",Kt),window.addEventListener("resize",Kt)},Ut=(r,c)=>{if(r.key==="Home"){r.preventDefault(),cr();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r.key))return;r.preventDefault();let g=or.current?.getBoundingClientRect();if(!g)return;let v=r.shiftKey?30:10,L=/[we]/.test(c)?r.key==="ArrowLeft"?-v:r.key==="ArrowRight"?v:0:0,$=/[ns]/.test(c)?r.key==="ArrowUp"?-v:r.key==="ArrowDown"?v:0:0;(L||$)&&Pr(Ma(g,c,L,$))},zt=()=>{if(!Y)return;it.current=!1;let r=!b.collapsed;se({collapsed:r}),r?(Fe(!1),ot(null),er(!1),Ir(null),wr(null),ft(null),De(!1),Le(new Set),Je.current=null,we(null),d.current+=1,lt(null),lr(null)):ue()},jr=r=>se(b.filterMode==="directories"?{directory:r||null}:{filter:r}),qr=r=>se({filterMode:r,filter:"all",directory:null}),Ot=r=>{Fe(!1),ot(r)},Q=t.useCallback(async r=>{j.current+=1;let c=(r.directories||[]).filter(L=>L.enabled);k(L=>({...L,organizer:{preferences:r.preferences,revision:r.revision,error:r.error},roots:c}));let g=new Set(r.preferences?.categories?.hidden||[]),v=new Set((r.preferences?.categories?.custom||[]).map(L=>L.id));E(L=>{let $=L.filter==="all"||L.filter==="present"||L.filter==="pinned"||!g.has(L.filter)&&(!L.filter.startsWith("custom-")||v.has(L.filter)),Ae=!L.directory||c.some(Ce=>Ce.path===L.directory);return{...L,filter:$?L.filter:"all",directory:Ae?L.directory:null}}),await ue(!0),de(l("organizer.saved"))},[ue,de,l]),Lt=t.useCallback(()=>ot(null),[]),mt=async(r,c)=>{let g=`${c}:${r.path}`;ye(g);try{return await s.open(r.path,c),!0}catch(v){return v?.status===409?de(l("toast.desktopUnavailable")):v?.status===403||v?.status===404?(de(l("toast.notFound")),ue()):de(l("toast.openFailed",{message:v instanceof Error?v.message:String(v)})),!1}finally{ye(null)}},Xe=r=>mt(r,"open"),gr=r=>mt(r,"reveal"),Pt=async r=>{if(typeof s.openInHost!="function")return;let c=`host:${r.path}`;ye(c);try{await s.openInHost(r)===!1&&await Xe(r)}catch(g){de(l("toast.openFailed",{message:g instanceof Error?g.message:String(g)}))}finally{ye(null)}},sn=async r=>{if(typeof s.attachToChat!="function")return;let c=new Set(Ie);c.delete(r.path)||c.add(r.path),ar(c);let g=Nt.current.items.filter(v=>c.has(v.path));try{await s.attachToChat(g.length>0?g:[]),de(c.size>0?l("attached.count",{n:c.size}):l("attached.clear"))}catch(v){de(l("toast.openFailed",{message:v instanceof Error?v.message:String(v)}))}},Ls=async()=>{if(ar(new Set),typeof s.attachToChat=="function")try{await s.attachToChat([])}catch{}},Tn=async(r,c="inspect",g="current")=>{if(typeof s.askAgent=="function")try{await s.askAgent(r,c,g),de(l(g==="new"?"ask.sentNewChat":"sentToAgent"))}catch(v){de(l("toast.openFailed",{message:v instanceof Error?v.message:String(v)}))}},eo=()=>{d.current+=1,lt(null),lr(null)},pa=async r=>{if(typeof s.listForwardTargets!="function")return;let c=d.current+1;d.current=c,lr(null),lt({item:r,phase:"loading",targets:[],active:null,error:null});try{let g=await s.listForwardTargets();if(d.current!==c)return;lt({item:r,phase:"ready",targets:g,active:null,error:null})}catch(g){if(d.current!==c)return;lt({item:r,phase:"error",targets:[],active:null,error:g instanceof Error?g.message:String(g)})}},Rs=async r=>{if(!be||be.active!==null||typeof s.sendForward!="function")return;let c=be.item,g=d.current,v=r.title&&r.title.length>0?`${l(`platform.${r.platform}`)} \xB7 ${r.title}`:`${l(`platform.${r.platform}`)} \xB7 ${l(`kind.${r.kind}`)}`;lt(L=>L&&{...L,active:r.sessionId,error:null});try{if(await s.sendForward(c,r,G),d.current!==g)return;eo(),de(l("forward.queued",{title:v}))}catch(L){if(d.current!==g)return;lt($=>$&&{...$,active:null,error:L instanceof Error?L.message:String(L)})}},Ps=async r=>{if(!be||be.active!==null||qe&&qe.sessionId===r.sessionId&&qe.busy)return;if(!qe||qe.sessionId!==r.sessionId||!qe.confirmed){lr({sessionId:r.sessionId,confirmed:!0,busy:!1});return}if(typeof s.removeForwardTarget!="function")return;let c=d.current;lr({sessionId:r.sessionId,confirmed:!0,busy:!0}),lt(g=>g&&{...g,error:null});try{if(await s.removeForwardTarget(r.sessionId),d.current!==c)return;lr(null),lt(g=>g&&{...g,targets:g.targets.filter(v=>v.sessionId!==r.sessionId),error:null}),de(l("forward.removed"))}catch(g){if(d.current!==c)return;lr(null),lt(v=>v&&{...v,error:l("forward.removeFailed",{message:g instanceof Error?g.message:String(g)})})}},to=r=>{let c=$e.current;if(!c||!r)return;let g=c.getBoundingClientRect(),v=r.getBoundingClientRect(),L=g.width/c.offsetWidth||1,$=g.height/c.offsetHeight||1,Ae={id:`${Date.now()}-${Math.random()}`,x:(v.x+v.width/2-g.x)/L,y:(v.y+v.height/2-g.y)/$};ht(kt=>[...kt.slice(-5),Ae]);let Ce=window.setTimeout(()=>{ht(kt=>kt.filter(K=>K.id!==Ae.id)),Tt.current.delete(Ce)},1600);Tt.current.add(Ce)},fa=async r=>{if(!(q||!r.deleteToken||x.current.has(r.path))){x.current.add(r.path),Se(r.path);try{let c=await s.deleteOne(r.path,r.deleteToken);if(!c?.deleted)throw new Error(c?.message||c?.error||"trash-failed");if(j.current+=1,z.current.set(r.path,r.deleteToken),k(g=>{let v=g.items.filter(L=>L.path!==r.path);return{...g,items:v,stats:g.stats?{...g.stats,shown:v.length}:null}}),Le(g=>{if(!g.has(r.path))return g;let v=new Set(g);return v.delete(r.path),v}),(b.pinnedPaths||[]).includes(r.path)&&se({pinnedPaths:(b.pinnedPaths||[]).filter(g=>g!==r.path)}),Pe.current.has(r.path)){let g=new Set(Pe.current);if(g.delete(r.path),Pe.current=g,ar(g),typeof s.attachToChat=="function"){let v=Nt.current.items.filter(L=>L.path!==r.path&&g.has(L.path));Promise.resolve(s.attachToChat(v)).catch(()=>{})}}ft(g=>g?.path===r.path?null:g),lt(g=>g?.item?.path!==r.path?g:(d.current+=1,null)),lr(null),de(l("delete.done")),ue(!0)}catch(c){c?.status===409||c?.status===403?de(l("delete.changed")):c?.status===404?de(l("delete.missing")):de(l("delete.failed",{message:c instanceof Error?c.message:String(c)})),ue(!0)}finally{x.current.delete(r.path),Se(c=>c===r.path?null:c)}}},ha=r=>{if(q||!r.deleteToken||x.current.has(r.path))return;Wr.current=!0;let c={item:r,name:r.name,busy:!1};Je.current=c,we(c)},ga=()=>{Je.current=null,we(null)},ro=async()=>{let r=Je.current;if(!(!r||r.busy)){if(r.name===r.item.name){ga();return}if(!r.name.trim()){de(l("rename.invalid"));return}r.busy=!0,we({...r});try{let c=await s.rename(r.item.path,r.item.deleteToken,r.name);if(!c?.item)throw new Error("rename-failed");if(P.current.set(r.item.path,{version:++j.current,item:c.item}),z.current.set(r.item.path,r.item.deleteToken),k(g=>({...g,items:g.items.map(v=>v.path===r.item.path?c.item:v)})),Le(g=>{let v=new Set(g);return v.delete(r.item.path)&&v.add(c.item.path),v}),(b.pinnedPaths||[]).includes(r.item.path)&&se({pinnedPaths:(b.pinnedPaths||[]).map(g=>g===r.item.path?c.item.path:g)}),Pe.current.has(r.item.path)){let g=new Set(Pe.current);if(g.delete(r.item.path),g.add(c.item.path),Pe.current=g,ar(g),typeof s.attachToChat=="function"){let v=Nt.current.items.map(L=>L.path===r.item.path?c.item:L).filter(L=>g.has(L.path));Promise.resolve(s.attachToChat(v)).catch(()=>{})}}ft(g=>g?.path===r.item.path?c.item:g),lt(g=>g?.item?.path!==r.item.path?g:(d.current+=1,null)),Je.current===r&&ga(),de(l("rename.done")),ue(!0)}catch(c){c?.code==="name-exists"?de(l("rename.exists")):c?.code==="bad-name"?de(l("rename.invalid")):c?.status===409||c?.status===403?de(l("delete.changed")):de(l("rename.failed",{message:c instanceof Error?c.message:String(c)})),r.busy=!1,Je.current===r&&we({...r})}}},ma=r=>Le(c=>{let g=new Set(c);return g.delete(r)||g.add(r),g}),no=()=>{De(!1),Le(new Set)},As=async()=>{if(q)return;let r=Ye.filter(v=>Ee.has(v.path)&&v.deleteToken);if(!r.length||r.length>1&&typeof window<"u"&&typeof window.confirm=="function"&&!window.confirm(l("delete.confirmBatch",{n:r.length})))return;Ne(!0);let c=0,g=new Set;try{for(let v=0;v<r.length;v+=100){let L=r.slice(v,v+100),$=await s.deleteBatch(L.map(Ce=>({path:Ce.path,token:Ce.deleteToken})));if(!Array.isArray($?.results))throw new Error("batch-failed");let Ae=new Map(L.map(Ce=>[Ce.path,Ce.deleteToken]));for(let Ce of $.results)Ce.deleted&&Ae.has(Ce.path)&&(g.add(Ce.path),z.current.set(Ce.path,Ae.get(Ce.path)),c+=1)}if(g.size>0){j.current+=1,k(L=>{let $=L.items.filter(Ae=>!g.has(Ae.path));return{...L,items:$,stats:L.stats?{...L.stats,shown:$.length}:null}});let v=new Set([...Pe.current].filter(L=>!g.has(L)));if(v.size!==Pe.current.size&&(Pe.current=v,ar(v),typeof s.attachToChat=="function")){let L=Nt.current.items.filter($=>!g.has($.path)&&v.has($.path));Promise.resolve(s.attachToChat(L)).catch(()=>{})}}c===r.length?(no(),de(l("select.done",{n:c}))):de(l("select.partial",{n:c,failed:r.length-c}))}catch(v){de(c?l("select.partial",{n:c,failed:r.length-c}):l("delete.failed",{message:v instanceof Error?v.message:String(v)}))}finally{Le(v=>new Set([...v].filter(L=>!g.has(L)))),ft(v=>v?.path&&g.has(v.path)?null:v),lt(v=>!v?.item?.path||!g.has(v.item.path)?v:(d.current+=1,null)),Ne(!1),ue(!0)}},Yr=async(r,c="copied")=>{try{await navigator.clipboard.writeText(r),de(l(c))}catch{Qi(r)?de(l(c)):de(l("toast.openFailed",{message:"clipboard"}))}},en=r=>{Me||r.previewable===!0?ft(r):typeof s.openInHost=="function"?Pt(r):Xe(r)},Wt=O.items,Mr=t.useMemo(()=>new Set(Array.isArray(b.pinnedPaths)?b.pinnedPaths:[]),[b.pinnedPaths]),Nn=t.useMemo(()=>Co(U),[U]),ba=t.useMemo(()=>{let r={all:Wt.length,present:0,byKind:Object.create(null)};for(let c of Wt)c.origin==="present"&&(r.present+=1),r.byKind[c.kind]=(r.byKind[c.kind]||0)+1;return r},[Wt]),xa=t.useMemo(()=>Ca(Wt,O.organizer?.preferences,G,!1,Mr),[Wt,O.organizer?.preferences,G,Mr]),wa=xa.find(r=>r.key===b.filter)||xa.find(r=>r.key==="all"),ao=t.useMemo(()=>O.roots.length>0?O.roots:(O.organizer?.directories||[]).filter(r=>r.enabled!==!1),[O.roots,O.organizer?.directories]),oo=t.useMemo(()=>[{key:"",label:l("organizer.allDirectories"),count:Wt.length},...ao.map(r=>({key:r.path,label:r.label,count:Wt.filter(c=>Jn(c,r.path)).length}))],[ao,Wt,l]),Gn=oo.some(r=>r.key===b.directory)?b.directory:null,Ye=t.useMemo(()=>{let r=Wt.filter(c=>(b.filterMode==="directories"?!Jn(c,Gn):!Sa(c,wa,Mr))?!1:zo(c,Nn,Mr));return Eo(r,b.sortBy||"newest",Mr)},[Wt,b.filterMode,Gn,wa,Nn,Mr,b.sortBy]),Ds=b.filterMode==="directories"?oo:xa;t.useEffect(()=>{if(Ee.size===0)return;let r=new Set(Ye.map(v=>v.path)),c=0,g=new Set;for(let v of Ee)r.has(v)?g.add(v):c+=1;c>0&&(Le(g),de(l("select.hiddenCleared",{n:c})))},[Ye,Ee,de,l]);let Bs=()=>{Qt(""),se({filter:"all",directory:null})},Fs=(r,c,g)=>{if(r.button!==0||q||oe?.busy)return;dt.current=!1;let v={id:r.pointerId,x:r.clientX,y:r.clientY,anchor:g,paths:Ye.map(K=>K.path),base:new Set(Ee),moved:!1,frame:null,cleanup:null},L=r.currentTarget,$=K=>{let ut=qt.current;if(!ut)return;let Kt=ut.getBoundingClientRect(),mr=document.elementFromPoint(Math.min(Kt.right-12,Math.max(Kt.left+12,v.x)),Math.min(Kt.bottom-8,Math.max(Kt.top+8,K)))?.closest?.("[data-rd-index]");if(!mr)return;let Zt=Number(mr.dataset.rdIndex);Le(vo(v.paths,v.anchor,Zt,v.base))},Ae=()=>{if(Qe.current!==v||!v.moved)return;let K=qt.current;if(K){let ut=K.getBoundingClientRect(),Kt=v.y<ut.top+34?-9:v.y>ut.bottom-34?9:0;Kt&&(K.scrollTop+=Kt,$(v.y))}v.frame=window.requestAnimationFrame(Ae)},Ce=K=>{K.pointerId===v.id&&(v.x=K.clientX,v.y=K.clientY,!v.moved&&Math.hypot(K.clientX-r.clientX,K.clientY-r.clientY)>5&&(v.moved=!0,De(!0),qt.current?.setAttribute("data-sweeping","true"),v.frame=window.requestAnimationFrame(Ae)),v.moved&&(K.preventDefault(),$(K.clientY)))},kt=K=>{K.pointerId===v.id&&(v.moved&&(dt.current=!0,K.preventDefault()),v.cleanup())};v.cleanup=()=>{window.removeEventListener("pointermove",Ce),window.removeEventListener("pointerup",kt),window.removeEventListener("pointercancel",kt),v.frame!==null&&window.cancelAnimationFrame(v.frame),qt.current?.removeAttribute("data-sweeping"),Qe.current===v&&(Qe.current=null);try{L.releasePointerCapture?.(v.id)}catch{}},Qe.current?.cleanup(),Qe.current=v;try{L.setPointerCapture?.(v.id)}catch{}window.addEventListener("pointermove",Ce,{passive:!1}),window.addEventListener("pointerup",kt),window.addEventListener("pointercancel",kt)},so=(r=!1)=>{let c=vt.data,g=c?Mo(c.code,c.isDay):null,v=c?`${c.city} \xB7 ${l(`weather.${g.key}`)} \xB7 ${Math.round(c.temperature)}\xB0C${c.stale?` \xB7 ${l("weather.stale")}`:""}`:l(vt.status==="error"?"weather.unavailable":"weather.loading");return r?b.showWeather?e("div",{className:"rd-weather-details",role:"status"},e("span",null,c?`${l("weather.auto")}: ${v}`:v),vt.status==="error"||c?.stale?e("button",{type:"button",className:"rd-link",onClick:()=>{nt(!0)}},l("weather.retry")):null):null:!b.showClock&&!b.showWeather?null:e("span",{className:"rd-now"},b.showClock?e("time",{dateTime:new Date(Gt).toISOString(),title:`${l("clock.label")} \xB7 ${Intl.DateTimeFormat().resolvedOptions().timeZone}`},So(Gt,G)):null,b.showWeather?e("span",{className:"rd-weather-emoji",role:"img","aria-label":v,title:`${v} \xB7 Open-Meteo`,"data-stale":!!c?.stale},g?g.emoji:"\u2026"):null)},Is=()=>e("div",{className:"rd-settings",id:"rd-settings",role:"group","aria-label":l("settings.title")},e("div",{className:"rd-settings-top"},e("span",{className:"rd-settings-title"},l("settings.title")),e("button",{type:"button",className:"rd-link",onClick:()=>{Fe(!1),Tr.current?.focus()}},l("settings.back"))),e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},l("settings.language")),e(gn,{role:"radiogroup","aria-label":l("settings.language"),size:"xs",fullWidth:!0,glassDisabled:ke,value:b.language,onValueChange:yr,options:[{value:"auto",label:l("settings.auto")},{value:"zh",label:"\u4E2D\u6587"},{value:"en",label:"English"}]}),e("span",{className:"rd-settings-label"},l("settings.theme")),e(gn,{role:"radiogroup","aria-label":l("settings.theme"),size:"xs",fullWidth:!0,glassDisabled:ke,value:b.themeMode,onValueChange:r=>se({themeMode:r}),options:[{value:"auto",label:l("settings.themeAuto")},{value:"light",label:l("settings.themeLight")},{value:"dark",label:l("settings.themeDark")}]}),e("span",{className:"rd-settings-label"},l("settings.glass")),e(gn,{role:"radiogroup","aria-label":l("settings.glass"),size:"xs",fullWidth:!0,glassDisabled:ke,value:b.glassStyle,onValueChange:r=>se({glassStyle:r}),options:[{value:"liquid",label:l("settings.glassLiquid")},{value:"frosted",label:l("settings.glassFrosted")}]}),e("p",{className:"rd-settings-hint"},l("settings.glassHint"))),e("div",{className:"rd-settings-card"},e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},l("settings.time")),e(En,{size:"sm",glassDisabled:ke,checked:b.showTime,"aria-label":l("settings.time"),onChange:r=>se({showTime:r})})),e("p",{className:"rd-settings-hint"},l("settings.timeHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},l("settings.clock")),e(En,{size:"sm",glassDisabled:ke,checked:b.showClock,"aria-label":l("settings.clock"),onChange:r=>se({showClock:r})})),e("p",{className:"rd-settings-hint"},l("settings.clockHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},l("settings.weather")),e(En,{size:"sm",glassDisabled:ke,checked:b.showWeather,"aria-label":l("settings.weather"),onChange:r=>se({showWeather:r})})),e("p",{className:"rd-settings-hint"},l("settings.weatherHint")),so(!0),e("div",{className:"rd-weather-sources"},e("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noopener noreferrer"},"Weather: Open-Meteo"),e("a",{href:"https://ipapi.co/",target:"_blank",rel:"noopener noreferrer"},"Location: ipapi.co"))),Y?e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},l("resize.settings")),e("p",{className:"rd-settings-hint"},l("resize.settingsHint")),e("div",{className:"rd-settings-actions"},e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:cr},l("resize.reset")))):null,e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},l("settings.character")),e("p",{className:"rd-settings-hint"},l("settings.characterHint")),e("div",{className:"rd-avatar-grid",role:"group","aria-label":l("settings.character")},e("button",{type:"button",className:"rd-settings-choice rd-avatar-choice",title:l("settings.default"),"aria-label":l("settings.default"),"aria-pressed":b.avatar.kind==="default",onClick:()=>{dr(""),se({avatar:yn(null)})}},e(n,{name:"stack",size:19})),go.map(r=>e("button",{key:r,type:"button",className:"rd-settings-choice rd-avatar-choice","aria-label":`${l("settings.character")} ${r}`,"aria-pressed":b.avatar.kind==="emoji"&&b.avatar.value===r,onClick:()=>{dr(r),se({avatar:{kind:"emoji",value:r}})}},r))),e("label",{className:"rd-settings-label",htmlFor:"rd-avatar-custom"},l("settings.custom")),e("input",{id:"rd-avatar-custom",type:"text",className:"rd-settings-custom",maxLength:32,value:fr||(b.avatar.kind==="emoji"?b.avatar.value:""),placeholder:l("settings.customPlaceholder"),onChange:r=>{let c=r.target.value;dr(c);let g=yn({kind:"emoji",value:c});E(v=>({...v,avatar:g})),hr.current!==null&&window.clearTimeout(hr.current),hr.current=window.setTimeout(()=>{hr.current=null,se({avatar:g})},300)}}),e("div",{className:"rd-settings-actions"},e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,disabled:pt,onClick:()=>We.current?.click()},l(pt?"settings.uploading":"settings.upload")),e("button",{type:"button",className:"rd-link",onClick:()=>se({avatar:yn(null)})},l("settings.reset"))),e("input",{type:"file",accept:_n.join(","),hidden:!0,ref:We,onChange:Xr}),e("p",{className:"rd-settings-hint"},l("settings.uploadHint"))),Y?e("p",{className:"rd-settings-hint"},l("settings.outsideHint")):null),va=(r,c)=>{r.preventDefault(),r.stopPropagation();let g=typeof window<"u"?window.innerWidth:800,v=typeof window<"u"?window.innerHeight:600,L=r.currentTarget?.getBoundingClientRect?.(),$=Number.isFinite(r.clientX)&&r.clientX>0?r.clientX:L?L.left:g/2,Ae=Number.isFinite(r.clientY)&&r.clientY>0?r.clientY:L?L.bottom+4:v/2;wr({item:c,x:Math.max(8,Math.min(g-210,$)),y:Math.max(8,Math.min(v-300,Ae))})},Os=()=>{if(!st)return null;let{item:r,x:c,y:g}=st,v=Mr.has(r.path),L=()=>wr(null),$=`[${r.name}](${Ka(r.path)})`;return e("div",{className:"rd-ctx-menu",role:"menu",style:{left:`${c}px`,top:`${g}px`},onPointerDown:Ae=>Ae.stopPropagation()},e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),en(r)}},e(n,{name:"eye",size:13}),l("preview")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:O.capabilities?.open===!1,onClick:()=>{L(),Xe(r)}},e(n,{name:"app",size:13}),l("open")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:O.capabilities?.reveal===!1,onClick:()=>{L(),gr(r)}},e(n,{name:"folder",size:13}),l("reveal")),e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),gt(r)}},e(n,{name:"pin",size:13}),l(v?"unpin":"pin")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",disabled:!r.deleteToken||q,onClick:()=>{L(),ha(r)}},e(n,{name:"edit",size:13}),l("rename")),e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),Yr(r.path,"copied")}},e(n,{name:"copy",size:13}),l("copyPath")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),Yr(r.name,"copiedName")}},e(n,{name:"doc",size:13}),l("menu.copyName")),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),Yr($,"copiedMarkdown")}},e(n,{name:"attach",size:13}),l("menu.copyMarkdown")),typeof s.listForwardTargets=="function"?e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),pa(r)}},e(n,{name:"forwardChat",size:13}),l("forward")):null,typeof s.askAgent=="function"?e("button",{type:"button",role:"menuitem",className:"rd-ctx-item",onClick:()=>{L(),Tn(r,"inspect","current")}},e(n,{name:"send",size:13}),l("askAgent")):null,e("div",{className:"rd-ctx-sep"}),e("button",{type:"button",role:"menuitem",className:"rd-ctx-item is-danger",disabled:!r.deleteToken||q,onClick:()=>{L(),fa(r)}},e(n,{name:"trashCute",size:13}),l("delete")))},$s=(r,c)=>{let g=Ar[r.kind]||Ar.other,v=typeof s.getFileUrl=="function"&&r.kind==="image"?s.getFileUrl(r.path):null,L=Mr.has(r.path);return e("button",{key:r.path,type:"button",role:"listitem",className:"rd-grid-card","data-rd-index":c,"data-active":me?.path===r.path,draggable:!0,onDragStart:$=>{try{$.dataTransfer.setData("text/plain",r.path),$.dataTransfer.setData("text/uri-list",Ka(r.path))}catch{}},onContextMenu:$=>va($,r),onClick:()=>{Er(c),en(r)}},e("div",{className:"rd-grid-thumb",style:{"--rd-hue":g}},v?e("img",{src:v,alt:r.name,loading:"lazy"}):Ya(r)),e("span",{className:"rd-grid-name"},L?e("span",{className:"rd-grid-pin","aria-hidden":"true"},e(n,{name:"pin",size:11})):null,Qn(e,r.name,Nn.terms)),e("span",{className:"rd-grid-meta"},[rn(r.bytes),b.showTime?vn(r.mtime,Gt,G):""].filter(Boolean).join(" \xB7 ")))},Gs=(r,c)=>{let g=Ar[r.kind]||Ar.other,v=[l(`kind.${r.kind}`),rn(r.bytes),b.showTime?vn(r.mtime,Gt,G):""].filter(K=>typeof K=="string"&&K.length>0);r.origin==="present"&&typeof r.sessionTitle=="string"&&r.sessionTitle.length>0?v.push(r.sessionTitle):typeof r.rootLabel=="string"&&r.rootLabel.length>0&&v.push(r.rootLabel);let L=D!==null&&D.endsWith(`:${r.path}`)?D:null,$=Ie.has(r.path),Ae=me?.path===r.path,Ce=Mr.has(r.path),kt=Ee.has(r.path);return e("div",{className:"rd-row",role:"listitem",key:r.path,"data-rd-index":c,"data-selected":kt,"data-active":Ae,"data-kb-active":Et===c,draggable:oe?.item.path!==r.path,onDragStart:K=>{try{K.dataTransfer.setData("text/plain",r.path),K.dataTransfer.setData("text/uri-list",Ka(r.path))}catch{}},onContextMenu:K=>va(K,r)},ze?e("div",{className:"rd-check-slot"},e("button",{type:"button",role:"checkbox",className:"rd-gcheck-lite","aria-checked":kt?"true":"false",disabled:q||!r.deleteToken,"aria-label":l("select.row",{name:r.name}),onClick:K=>{K.stopPropagation(),ma(r.path)}})):null,e("div",{className:"rd-main"},e("button",{type:"button",className:"rd-tile",style:{"--rd-hue":g},title:l("preview"),"aria-label":`${l("preview")} \u2014 ${r.name}`,onClick:()=>{Er(c),en(r)}},Ya(r)),e("div",{className:"rd-text"},e("div",{className:"rd-name-line"},oe?.item.path===r.path?e("input",{type:"text",className:"rd-rename","aria-label":l("rename.input",{name:r.name}),value:oe.name,disabled:oe.busy,ref:K=>{if(K&&Wr.current){Wr.current=!1,K.focus();let ut=K.value.lastIndexOf(".");K.setSelectionRange(0,ut>0?ut:K.value.length)}},onChange:K=>{let ut={...Je.current,name:K.target.value};Je.current=ut,we(ut)},onBlur:()=>{ro()},onKeyDown:K=>{K.key==="Enter"&&!K.nativeEvent.isComposing&&K.keyCode!==229?(K.preventDefault(),ro()):K.key==="Escape"&&(K.preventDefault(),K.stopPropagation(),ga())}}):e("button",{type:"button",className:"rd-name rd-name-button",title:`${r.path}`,disabled:q,onClick:()=>{Er(c),en(r)},onDoubleClick:K=>{K.stopPropagation(),r.deleteToken&&ha(r)}},Qn(e,r.name,Nn.terms)),Ce?e("span",{className:"rd-pin-badge"},l("filter.pinned")):null,r.origin==="present"?e("span",{className:"rd-badge"},l("origin.present")):null),e("button",{type:"button",className:"rd-details",onClick:()=>{Er(c),en(r)},title:r.path},e("span",{className:"rd-meta"},v.map((K,ut)=>e("span",{key:ut,className:"rd-meta-part"},K))),r.description?e("span",{className:"rd-desc"},Qn(e,r.description,Nn.terms)):null),Array.isArray(r.tags)&&r.tags.length>0?e("div",{className:"rd-tag-row"},...r.tags.map(K=>e("span",{key:K,className:"rd-tag"},K))):null)),e("span",{className:"rd-actions"},e("button",{className:"rd-mini",type:"button","data-pinned":Ce?"true":"false",title:l(Ce?"unpin":"pin"),"aria-label":`${l(Ce?"unpin":"pin")} \u2014 ${r.name}`,onClick:()=>gt(r)},e(n,{name:"pin",size:13})),typeof s.listForwardTargets=="function"?e("button",{className:"rd-mini",type:"button",title:l("forward"),"aria-label":`${l("forward")} \u2014 ${r.name}`,onClick:()=>{pa(r)}},e(n,{name:"forwardChat",size:13})):null,typeof s.openInHost=="function"?e("button",{className:"rd-mini",type:"button",disabled:L!==null,title:l("openInHost"),"aria-label":`${l("openInHost")} \u2014 ${r.name}`,onClick:()=>{Pt(r)}},e(n,{name:"pane",size:13})):null,typeof s.attachToChat=="function"?e("button",{className:"rd-mini",type:"button","data-attached":$?"true":"false",title:l("attached.toggle"),"aria-label":`${l("attachToChat")} \u2014 ${r.name}`,onClick:()=>{sn(r)}},e(n,{name:"attach",size:13})):null,typeof s.askAgent=="function"?e("button",{className:"rd-mini",type:"button",title:l("askAgent"),"aria-label":`${l("askAgent")} \u2014 ${r.name}`,onClick:()=>{Tn(r,"inspect","current")}},e(n,{name:"send",size:13})):null,e("button",{className:"rd-mini",type:"button",disabled:O.capabilities?.open===!1||L!==null,title:l("open"),"aria-label":`${l("open")} \u2014 ${r.name}`,onClick:()=>{Xe(r)}},e(n,{name:"app",size:13})),e("button",{className:"rd-mini",type:"button",disabled:O.capabilities?.reveal===!1||L!==null,title:l("reveal"),"aria-label":`${l("reveal")} \u2014 ${r.name}`,onClick:()=>{gr(r)}},e(n,{name:"folder",size:13})),e("button",{className:"rd-mini",type:"button",title:l("menu.more"),"aria-label":`${l("menu.more")} \u2014 ${r.name}`,onClick:K=>va(K,r)},e(n,{name:"more",size:13}))),e("button",{type:"button",className:"rd-delete",title:`${l(I===r.path?"delete.busy":"delete")} \u2014 ${r.name}`,"aria-label":ze?l("select.row",{name:r.name}):`${l("delete")} \u2014 ${r.name}`,"aria-pressed":ze?kt:void 0,disabled:q||oe?.item.path===r.path||!r.deleteToken||x.current.has(r.path),onPointerDown:K=>Fs(K,r,c),onClick:K=>{if(K.stopPropagation(),K.detail>0&&dt.current){dt.current=!1;return}ze?ma(r.path):(to(K.currentTarget),fa(r))}},I===r.path?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):e(n,{name:"trashCute",size:16})))},io=(r,{inlineInspector:c=!1}={})=>{let g=Ar[r.kind]||Ar.other,v=[l(`kind.${r.kind}`),rn(r.bytes),b.showTime?vn(r.mtime,Gt,G):""].filter(Be=>typeof Be=="string"&&Be.length>0).join(" \xB7 "),L=typeof s.getFileUrl=="function"?s.getFileUrl(r.path):null,$=Ie.has(r.path),Ae=Mr.has(r.path),Ce=String(r.ext||"").toLowerCase(),kt=Ye.findIndex(Be=>Be.path===r.path),K=kt>0?Ye[kt-1]:null,ut=kt>=0&&kt<Ye.length-1?Ye[kt+1]:null,Kt=Be=>{typeof s.openExternalLink=="function"?s.openExternalLink(Be):window.open(Be,"_blank","noopener,noreferrer")},nr=Be=>{let ur=Ce==="md"||Ce==="markdown",tn=Ce==="csv"||Ce==="tsv",Rn=Ce==="json",po=r.kind==="web",js=tn?Te.view==="rendered"?"previewCode":"preview.table":Rn?Te.view==="rendered"?"previewCode":"preview.tree":Te.view==="rendered"?"previewCode":"previewRendered",bn;return po?bn=Te.view==="code"?e("pre",{className:"rd-text-preview"},Be):L?e("iframe",{className:"rd-frame",sandbox:"allow-scripts allow-popups allow-forms allow-modals",src:L,title:r.name}):e("iframe",{className:"rd-frame",sandbox:"allow-scripts",srcDoc:Be,title:r.name}):ur?bn=Te.view==="code"?e("pre",{className:"rd-text-preview"},Be):Lo(e,Be,{onOpenLink:Kt,onCopy:Kr=>{Yr(Kr,"copiedText")}}):tn?bn=Te.view==="code"?e("pre",{className:"rd-text-preview"},Be):Ro(e,Be,Ce,Jt,Kr=>Bt(Un=>({col:Kr,dir:Un.col===Kr&&Un.dir==="asc"?"desc":"asc"})),l("preview.truncated")):Rn?bn=Te.view==="code"?e("pre",{className:"rd-text-preview"},Be):Ao(e,Be,Ht,(Kr,Un)=>Ft(qs=>({...qs,[Kr]:Un}))):bn=e("pre",{className:"rd-text-preview"},Be),e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,rn(r.bytes)||r.name,Te.data?.truncated?` \xB7 ${l("preview.truncated")}`:""),e("div",{style:{display:"flex",gap:"6px"}},po||ur||tn||Rn?e("button",{type:"button",className:"rd-mode-pill",onClick:()=>Ze(Kr=>({...Kr,view:Kr.view==="rendered"?"code":"rendered"}))},l(js)):null,e("button",{type:"button",className:"rd-link",onClick:()=>{Yr(Be,"copiedText")}},l("copyText")))),bn)},mr=Be=>e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,`${Math.round(Qr*100)}%`),e("div",{style:{display:"flex",gap:"4px"}},e("button",{type:"button",className:"rd-link","aria-label":l("preview.zoomOut"),onClick:()=>Oe(ur=>Math.max(.25,Math.round((ur-.25)*100)/100))},"\u2212"),e("button",{type:"button",className:"rd-link",onClick:()=>Oe(1)},l("preview.zoomFit")),e("button",{type:"button",className:"rd-link","aria-label":l("preview.zoomIn"),onClick:()=>Oe(ur=>Math.min(4,Math.round((ur+.25)*100)/100))},"+"))),e("div",{className:`rd-image-wrap${Ce==="svg"||Ce==="png"||Ce==="webp"?" is-checker":""}`},e("img",{className:"rd-image rd-image-zoom",src:Be,alt:r.name,title:r.name,style:Qr===1?void 0:{transform:`scale(${Qr})`}}))),Zt;if(r.kind==="media"){let Be=L||Te.data?.dataUrl;Be?Zt=e("div",{className:"rd-media-wrap"},Ji(Ce)?e("audio",{controls:!0,src:Be,preload:"metadata"}):e("video",{controls:!0,src:Be,preload:"metadata"})):Te.status==="loading"&&(Zt=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,l("previewLoading"))))}else L?r.kind==="image"?Zt=mr(L):typeof Te.data?.text=="string"?Zt=nr(Te.data.text):r.previewable===!0&&(Zt=e("iframe",{className:`rd-frame${r.kind==="pdf"?" rd-frame-pdf":""}`,src:L,title:r.name,...r.kind==="web"?{sandbox:"allow-scripts allow-popups allow-forms allow-modals"}:{}})):r.previewable===!0&&(Te.status==="loading"?Zt=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,l("previewLoading"))):Te.status==="error"?Zt=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-text"},Te.error||l("noPreview"))):Te.data?.tooLarge?Zt=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},l("previewTooLarge",{size:rn(Te.data.bytes)})),e("div",{className:"rd-nopreview-actions"},typeof s.openInHost=="function"?e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{Pt(r)}},l("openInHost")):null,e(xt,{variant:"tinted",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{Xe(r)}},l("open")))):Te.data?.kind==="image"&&Te.data?.dataUrl?Zt=mr(Te.data.dataUrl):typeof Te.data?.text=="string"?Zt=nr(Te.data.text):Te.data?.kind==="pdf"&&Te.blobUrl&&(Zt=e("object",{className:"rd-frame",data:Te.blobUrl,type:"application/pdf","aria-label":r.name},e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},l("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof s.openInHost=="function"?e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{Pt(r)}},l("openInHost")):null,e(xt,{variant:"tinted",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{Xe(r)}},l("open")))))));Zt||(Zt=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon","aria-hidden":"true"},e(n,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},l("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof s.openInHost=="function"?e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{Pt(r)}},l("openInHost")):null,e(xt,{variant:"tinted",size:"sm",theme:ge,glassDisabled:ke,disabled:O.capabilities?.open===!1,onClick:()=>{Xe(r)}},l("open")))));let Gr=typeof s.askAgent=="function"||typeof s.attachToChat=="function"||typeof s.openInHost=="function";return e(t.Fragment,null,e("div",{className:"rd-modal-head"},e("span",{className:"rd-modal-tile",style:{"--rd-hue":g},"aria-hidden":"true"},Ya(r)),e("span",{className:"rd-modal-text"},e("span",{className:"rd-modal-name"},r.name),e("span",{className:"rd-modal-path",title:r.path},Zn(r.path,72))),e("span",{className:"rd-modal-actions"},e("button",{className:"rd-mini",type:"button",disabled:!K,title:l("preview.prev"),"aria-label":l("preview.prev"),onClick:()=>K&&ft(K)},e(n,{name:"chevronLeft",size:14})),e("button",{className:"rd-mini",type:"button",disabled:!ut,title:l("preview.next"),"aria-label":l("preview.next"),onClick:()=>ut&&ft(ut)},e(n,{name:"chevronRight",size:14})),e("button",{className:"rd-mini",type:"button","data-pinned":Ae?"true":"false",title:l(Ae?"unpin":"pin"),"aria-label":l(Ae?"unpin":"pin"),onClick:()=>gt(r)},e(n,{name:"pin",size:14})),L?e("button",{className:"rd-mini",type:"button",title:l("newTab"),"aria-label":l("newTab"),onClick:()=>window.open(L,"_blank","noopener,noreferrer")},e(n,{name:"external",size:14})):null,e("button",{className:"rd-mini",type:"button",title:l("copyPath"),"aria-label":l("copyPath"),onClick:()=>{Yr(r.path,"copied")}},e(n,{name:"copy",size:14})),e("button",{className:"rd-mini",type:"button",disabled:O.capabilities?.open===!1,title:l("open"),"aria-label":l("open"),onClick:()=>{Xe(r)}},e(n,{name:"app",size:14})),e("button",{className:"rd-mini",type:"button",disabled:O.capabilities?.reveal===!1,title:l("reveal"),"aria-label":l("reveal"),onClick:()=>{gr(r)}},e(n,{name:"folder",size:14})),c?null:e("button",{className:"rd-mini",type:"button",ref:Be=>{_t.current=Be},title:l("close"),"aria-label":l("close"),onClick:()=>ft(null)},e(n,{name:"close",size:14})))),Gr?e("div",{className:"rd-modal-agent-bar"},typeof s.openInHost=="function"?e(xt,{variant:"clear",size:"xs",theme:ge,glassDisabled:ke,icon:e(n,{name:"pane",size:12}),onClick:()=>{Pt(r)}},l("openInHost")):null,typeof s.attachToChat=="function"?e(xt,{variant:$?"tinted":"clear",size:"xs",theme:ge,glassDisabled:ke,icon:e(n,{name:"attach",size:12}),onClick:()=>{sn(r)}},l("attachToChat")):null,typeof s.askAgent=="function"?[e(xt,{key:"sum",variant:"clear",size:"xs",theme:ge,glassDisabled:ke,icon:e(n,{name:"doc",size:12}),onClick:()=>{Tn(r,"summarize","current")}},l("ask.summarize")),e(xt,{key:"rev",variant:"clear",size:"xs",theme:ge,glassDisabled:ke,icon:e(n,{name:"eye",size:12}),onClick:()=>{Tn(r,"review","current")}},l("ask.review")),e(xt,{key:"new",variant:"clear",size:"xs",theme:ge,glassDisabled:ke,icon:e(n,{name:"newChat",size:12}),onClick:()=>{Tn(r,"inspect","new")}},l("ask.newChat"))]:null):null,e("div",{className:"rd-modal-body"},Zt),typeof s.setItemMeta=="function"&&Ve.path===r.path?e("div",{className:"rd-meta-editor"},e("div",{className:"rd-meta-row"},e("div",{className:"rd-tag-composer"},...Ve.tags.map(Be=>e("span",{key:Be,className:"rd-tag"},Be,e("button",{type:"button","aria-label":`Remove ${Be}`,onClick:()=>{let ur=Ve.tags.filter(tn=>tn!==Be);$r(r,ur,Ve.note)}},"\xD7"))),e("input",{type:"text",className:"rd-meta-input",placeholder:l("meta.tagsPlaceholder"),value:Ve.tagInput,maxLength:32,onChange:Be=>It(ur=>({...ur,tagInput:Be.target.value})),onKeyDown:Be=>{if(Be.key==="Enter"&&Ve.tagInput.trim()){Be.preventDefault();let ur=Ve.tagInput.trim(),tn=Ve.tags.includes(ur)?Ve.tags:[...Ve.tags,ur].slice(0,10);It(Rn=>({...Rn,tagInput:"",tags:tn})),$r(r,tn,Ve.note)}}}))),e("div",{className:"rd-meta-row"},e("input",{type:"text",className:"rd-meta-input",placeholder:l("meta.notePlaceholder"),value:Ve.note,maxLength:500,onChange:Be=>It(ur=>({...ur,note:Be.target.value})),onKeyDown:Be=>{Be.key==="Enter"&&(Be.preventDefault(),$r(r,Ve.tags,Ve.note))}}),e("button",{type:"button",className:"rd-link",disabled:Ve.saving,onClick:()=>{$r(r,Ve.tags,Ve.note)}},l("meta.save")))):null,e("div",{className:"rd-foot"},e("span",{className:"rd-foot-text"},v),e("span",{className:"rd-foot-text"},(r.sessionTitle?`${l("origin.present")}: ${r.sessionTitle}`:"")||r.rootLabel||"")))},Hs=r=>e("div",{className:"rd-backdrop",onPointerDown:c=>{c.target===c.currentTarget&&ft(null)}},e(an,{variant:"pane",theme:ge,glassDisabled:ke,className:"rd-modal",role:"dialog","aria-modal":"true","aria-label":r.name,ref:Yt},io(r,{inlineInspector:!1}))),lo={className:"rd-root","data-window-drag-exclude":"true","data-layout":Y?"floating":"embedded","data-theme":ge,...N?{"data-surface":N}:{},...m?{"data-host":m}:{},...Me?{"data-workbench":"split"}:{},...N==="inline"&&Number.isFinite(J)?{style:{"--rd-inline-max-h":`${Math.min(620,Math.max(260,J))}px`}}:{},ref:$e};if(Y&&b.collapsed){let r=Wt.some(c=>Number.isFinite(c.mtime)&&Gt-c.mtime<qi);return e("div",{...lo,"data-rd-root":"collapsed"},e("style",{key:"rd-style"},Vn),e(xt,{variant:"pill",size:"md",pull:!1,theme:ge,glassDisabled:ke,className:"rd-pill","data-drag-pill":"true",onClick:()=>{if(it.current){it.current=!1;return}zt()},onPointerDown:on,onPointerMove:rr,onPointerUp:_e,onPointerCancel:_e,title:l("expand"),"aria-label":`${l("expand")} (${ba.all})`},e("span",{className:"rd-pill-mark"},e(o,{avatar:b.avatar,size:13})),e("span",null,l("title")),e("span",{className:"rd-pill-n"},String(ba.all)),r?e("span",{className:"rd-fresh","aria-hidden":"true"}):null),St!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(an,{variant:"toast",theme:ge,glassDisabled:ke,className:"rd-toast",role:"status"},e(n,{name:"check",size:13}),St)):null)}let Ln=b.viewMode||"list",Us=t.useMemo(()=>To(Ye.slice(0,He),b.groupBy||"day",Gt,G,b.showTime,Mr),[Ye,He,b.groupBy,Gt,G,b.showTime,Mr]),Hn=[];if(Ln==="grid"){let r=Ye.slice(0,He);Hn.push(e("div",{className:"rd-grid-items",key:"grid-wrap"},...r.map((c,g)=>$s(c,g))))}else{let r=0;for(let c of Us)c.kind==="header"?Hn.push(e("div",{className:"rd-day",role:"presentation",key:c.key},c.label)):Hn.push(Gs(c.item,r++))}let ln=O.stats,co=typeof s.findDuplicates=="function"||typeof s.getHistory=="function"||typeof s.getDiagnostics=="function",Ws=U.trim().length>0||(b.filterMode==="directories"?!!Gn:b.filter!=="all"),_s=[{id:"refresh",label:l("palette.refresh"),keywords:"reload sync",run:()=>{ue(!0)}},{id:"theme",label:l("palette.toggleTheme"),keywords:"dark light auto",run:()=>se({themeMode:b.themeMode==="auto"?"light":b.themeMode==="light"?"dark":"auto"})},{id:"glass",label:l("palette.toggleGlass"),keywords:"liquid frosted",run:()=>se({glassStyle:b.glassStyle==="frosted"?"liquid":"frosted"})},{id:"lang",label:l("palette.toggleLang"),keywords:"chinese english zh en",run:()=>yr(G==="zh"?"en":"zh")},{id:"organizer",label:l("palette.openOrganizer"),keywords:"categories folders rules",run:()=>Ot(b.filterMode)},{id:"settings",label:l("palette.openSettings"),keywords:"avatar clock weather",run:()=>Fe(!0)},...co?[{id:"tools",label:l("palette.openTools"),keywords:"duplicates history undo diagnostics",run:()=>Ir("duplicates")}]:[],{id:"sort-size",label:`${l("sort.label")}: ${l("sort.size")}`,keywords:"sort largest",run:()=>se({sortBy:"size"})},{id:"sort-newest",label:`${l("sort.label")}: ${l("sort.newest")}`,keywords:"sort time",run:()=>se({sortBy:"newest"})},{id:"view-grid",label:`${l("view.grid")}`,keywords:"layout cards",run:()=>se({viewMode:"grid"})},{id:"view-list",label:`${l("view.list")}`,keywords:"layout rows",run:()=>se({viewMode:"list"})}],Xs=r=>{oe||r.target?.tagName==="INPUT"||r.target?.tagName==="TEXTAREA"||Ye.length!==0&&(r.key==="ArrowDown"?(r.preventDefault(),Er(c=>Math.min(Ye.length-1,c+1))):r.key==="ArrowUp"?(r.preventDefault(),Er(c=>Math.max(0,c-1))):r.key==="Enter"&&Et>=0&&Ye[Et]?(r.preventDefault(),en(Ye[Et])):r.key===" "&&Et>=0&&Ye[Et]?(r.preventDefault(),De(!0),ma(Ye[Et].path)):r.key==="F2"&&Et>=0&&Ye[Et]?.deleteToken?(r.preventDefault(),ha(Ye[Et])):(r.key==="p"||r.key==="P")&&Et>=0&&Ye[Et]?(r.preventDefault(),gt(Ye[Et])):(r.metaKey||r.ctrlKey)&&r.key.toLowerCase()==="c"&&Et>=0&&Ye[Et]?window.getSelection?.()?.toString()||(r.preventDefault(),Yr(Ye[Et].path,"copied")):(r.metaKey||r.ctrlKey)&&r.key.toLowerCase()==="a"&&(r.preventDefault(),De(!0),Le(new Set(Ye.map(c=>c.path)))))},uo=e(t.Fragment,null,e("div",{className:"rd-tools"},e(xs,{value:U,onValueChange:Qt,placeholder:l("search.placeholder"),clearLabel:l("search.clear"),"aria-label":l("search"),theme:ge,glassDisabled:ke,start:e(n,{name:"search",size:13})}),e("div",{className:"rd-filter-top"},e(gn,{role:"radiogroup","aria-label":l("organizer.title"),size:"xs",glassDisabled:ke,value:b.filterMode,onValueChange:qr,options:[{value:"categories",label:l("organizer.filterTypes")},{value:"directories",label:l("organizer.filterDirectories")}]}),e("button",{type:"button",className:"rd-filter-edit",title:l("organizer.edit"),onClick:()=>Ot(b.filterMode)},e(n,{name:"edit",size:12}),l("organizer.edit"))),e("div",{className:"rd-chips-wrap"},e("div",{className:"rd-chips",role:"group","aria-label":l("title"),ref:Or,onWheel:r=>{let c=Or.current;!c||Math.abs(r.deltaY)<=Math.abs(r.deltaX)||c.scrollWidth>c.clientWidth&&(c.scrollLeft+=r.deltaY,r.preventDefault())}},Ds.map(r=>e("button",{key:r.key,type:"button",className:"rd-chip","aria-pressed":(b.filterMode==="directories"?(Gn||"")===r.key:wa?.key===r.key)?"true":"false",onClick:()=>jr(r.key)},r.label,e("span",{className:"rd-chip-n"},String(r.count)))))),e("div",{className:"rd-toolbar-row"},e("select",{className:"rd-select-native","aria-label":l("sort.label"),value:b.sortBy||"newest",onChange:r=>se({sortBy:r.target.value})},...["newest","oldest","name","size","kind","presented"].map(r=>e("option",{key:r,value:r},l(`sort.${r}`)))),e("select",{className:"rd-select-native","aria-label":l("group.label"),value:b.groupBy||"day",onChange:r=>se({groupBy:r.target.value})},...["day","kind","directory","none"].map(r=>e("option",{key:r,value:r},l(`group.${r}`)))),Ws?e("span",{className:"rd-match-count"},l("search.matches",{shown:Ye.length,total:Wt.length})):null,e("div",{className:"rd-view-switch",role:"group","aria-label":l("view.list")},e("button",{type:"button",className:"rd-view-btn",title:l("view.list"),"aria-label":l("view.list"),"aria-pressed":Ln==="list",onClick:()=>se({viewMode:"list"})},e(n,{name:"list",size:12})),e("button",{type:"button",className:"rd-view-btn",title:l("view.compact"),"aria-label":l("view.compact"),"aria-pressed":Ln==="compact",onClick:()=>se({viewMode:"compact"})},e(n,{name:"compact",size:12})),e("button",{type:"button",className:"rd-view-btn",title:l("view.grid"),"aria-label":l("view.grid"),"aria-pressed":Ln==="grid",onClick:()=>se({viewMode:"grid"})},e(n,{name:"grid",size:12})))),Ie.size>0&&typeof s.attachToChat=="function"?e("div",{className:"rd-context-bar",role:"status"},e("span",{className:"rd-context-bar-label"},e(n,{name:"attach",size:12}),l("attached.count",{n:Ie.size})),e("button",{type:"button",className:"rd-link",onClick:()=>{Ls()}},l("attached.clear"))):null,e("div",{className:"rd-selection-slot"},ze?e("div",{className:"rd-select-bar",role:"group","aria-label":l("select")},e("strong",{role:"status"},l("select.count",{n:Ye.filter(r=>Ee.has(r.path)).length})),e("button",{type:"button",className:"rd-link",disabled:q,title:l("select.all"),onClick:()=>Le(new Set(Ye.map(r=>r.path)))},l("select.allShort")),e("button",{type:"button",className:"rd-icon",disabled:q,title:l("select.cancel"),"aria-label":l("select.cancel"),onClick:no},e(n,{name:"close",size:13})),e(xt,{variant:"danger",size:"xs",theme:ge,glassDisabled:ke,disabled:q||!Ye.some(r=>Ee.has(r.path)),onClick:r=>{to(r.currentTarget),As()}},q?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):l("select.trashShort"))):e("div",{className:"rd-select-toggle"},e("span",{className:"rd-select-hint"},l("select.hint")),e("button",{type:"button",className:"rd-link",disabled:q,onClick:()=>De(!0)},l("select"))))),(O.status==="loading"||O.status==="idle")&&Wt.length===0?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,l("loading"))):O.status==="error"?e("div",{className:"rd-status",role:"alert"},e(n,{name:"spark",size:18}),e("span",null,l("error.title")),e("span",{style:{opacity:.7}},O.error||""),e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{ue(!0)}},l("retry"))):Ye.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(n,{name:"spark",size:18})),e("span",{className:"rd-empty-title"},Wt.length===0?l("empty.title"):l("empty.filtered")),e("span",{className:"rd-empty-hint"},Wt.length===0?l("empty.hint"):""),Wt.length===0?e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>Ot("directories")},l("organizer.addDirectory")):e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:Bs},l("search.resetFilters"))):e("div",{className:"rd-list",role:"list",tabIndex:0,ref:qt,"data-select-mode":ze,"data-view":Ln,onKeyDown:Xs,onScroll:r=>{let c=r.currentTarget;c.scrollHeight-c.scrollTop-c.clientHeight<160&&Rt(g=>Math.min(Ye.length,g+ca))}},Hn,He<Ye.length?e("div",{className:"rd-more"},e("span",null,l("more.count",{shown:He,total:Ye.length})),e("button",{className:"rd-link",type:"button",onClick:()=>Rt(r=>r+ca)},l("more"))):null),e("footer",{className:"rd-foot"},e("span",{className:"rd-foot-text"},(O.status==="loading"||O.status==="idle")&&Wt.length===0?l("footer.loading"):[l((ln?.shown??Wt.length)===1?"footer.countOne":"footer.count",{n:ln?.shown??Wt.length}),ln!==null&&ln.roots>0?e("span",{className:"rd-dot",key:"d1"}):null,e("button",{type:"button",key:"roots",className:"rd-root-link",title:l("organizer.edit"),onClick:()=>Ot("directories")},l((ln?.roots||0)===1?"footer.rootsOne":"footer.roots",{n:ln?.roots||0}))]),e("button",{type:"button",className:"rd-icon","aria-label":l("palette.open"),title:l("palette.open"),onClick:()=>er(!0)},e(n,{name:"command",size:13})),co?e("button",{type:"button",className:"rd-icon","aria-label":l("tools.open"),title:l("tools.open"),onClick:()=>Ir("duplicates")},e(n,{name:"wrench",size:13})):null,e("span",{className:"rd-foot-text"},b.showTime&&O.loadedAt>0?l("footer.updated",{time:jn(O.loadedAt)}):""))),Vs=()=>{if(be===null)return null;let r=be.item,c=be.targets.map(g=>{let v=be.active===g.sessionId,L=g.accountState==="missing"||g.accountState==="offline",$=qe!==null&&qe.sessionId===g.sessionId&&qe.confirmed===!0,Ae=g.accountState==="missing"?"var(--rd-danger)":g.accountState==="offline"?"#b26a00":Yi[g.platform]||Ar.other,Ce=[l(`platform.${g.platform}`),l(`kind.${g.kind}`),b.showTime?vn(g.updatedAt,Gt,G):""].filter(Boolean);return g.accountState==="missing"?Ce.push(l("forward.missingTag")):g.accountState==="offline"&&Ce.push(l("forward.offlineTag")),e("button",{key:g.sessionId,type:"button",className:"rd-target","data-state":g.accountState,"aria-label":L?`${l("forward.remove")} \u2014 ${g.title||l(`platform.${g.platform}`)}`:void 0,disabled:be.active!==null||qe!==null&&qe.busy===!0,onClick:()=>L?void Ps(g):void Rs(g)},e("span",{className:"rd-dot-lg",style:{"--rd-hue":Ae},"aria-hidden":"true"}),e("span",{className:"rd-target-text"},e("span",{className:"rd-target-title"},g.title||l(`platform.${g.platform}`)),e("span",{className:"rd-target-meta"},Ce.join(" \xB7 ")),$?e("span",{className:"rd-target-arm"},l("forward.removeConfirm")):null),v?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):L?e(n,{name:"close",size:12}):e(n,{name:"send",size:12}))});return e("div",{className:"rd-sheet",role:"group","aria-label":l("forward.title")},e("div",{className:"rd-sheet-head"},e("button",{className:"rd-icon",type:"button",title:l("close"),"aria-label":l("close"),onClick:eo},e(n,{name:"chevronDown",size:15,className:"rd-flip"})),e("span",{className:"rd-sheet-title"},e("span",{className:"rd-sheet-title-text"},l("forward.title")),e("span",{className:"rd-sheet-file",title:r.path},r.name))),e("div",{className:"rd-sheet-body"},be.phase==="loading"?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,l("forward.loading"))):be.phase==="error"?e("div",{className:"rd-status",role:"alert"},e(n,{name:"send",size:18}),e("span",null,l("forward.error")),e("span",{className:"rd-error-detail"},be.error||""),e(xt,{variant:"clear",size:"sm",theme:ge,glassDisabled:ke,onClick:()=>{pa(r)}},l("forward.retry"))):be.targets.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(n,{name:"send",size:17})),e("span",{className:"rd-empty-hint"},l("forward.empty"))):e("div",{className:"rd-targets"},c),be.phase==="ready"&&be.targets.length>0?e("div",{className:"rd-sheet-notes"},e("p",{className:"rd-sheet-hint"},l("forward.hint")),e("p",{className:"rd-sheet-hint"},l("forward.addHint"))):null,be.phase==="ready"&&be.error!==null?e("p",{className:"rd-sheet-error",role:"alert"},be.error):null),e("div",{className:"rd-sheet-foot"},e("button",{className:"rd-link",type:"button",onClick:()=>{Yr(r.path,"copied")}},l("forward.copy"))))};return e("div",{...lo,"data-rd-root":"expanded"},e("style",{key:"rd-style"},Vn),e("section",{className:"rd-panel",role:"region","aria-label":l("title"),ref:or,...Y?{"data-glass-host":""}:{}},Y?e(Cn,{material:"clear",tint:ge==="dark"?.56:.66,blur:12,swell:!1,pull:!1,disabled:ke,optics:tr}):null,Y?e("span",{"aria-hidden":"true",className:"rd-panel-shadow"}):null,e("div",{className:"rd-panel-shell"},e("div",{className:"rd-ambient","aria-hidden":"true"}),e("div",{className:"rd-panel-body"},e("header",{className:"rd-head",title:Y?l("dragHint"):void 0,onPointerDown:on,onPointerMove:rr,onPointerUp:_e,onPointerCancel:_e,onDoubleClick:r=>{Y&&!ka(r.target,r.currentTarget)&&kr()}},e("button",{className:"rd-mark rd-mark-button",type:"button",ref:Tr,title:l("settings.open"),"aria-label":l("settings.open"),"aria-expanded":Mt,"aria-controls":"rd-settings",onClick:()=>Fe(r=>!r)},e(o,{avatar:b.avatar,size:15})),e("span",{className:"rd-heading"},e("span",{className:"rd-title"},e("span",{className:"rd-title-text"},l("title")),e("span",{className:"rd-count"},String(ba.all))),e("span",{className:"rd-sub"},l(ln?.presentPending?"scan.pending":"subtitle"))),e("span",{className:"rd-head-actions"},so(!1),e("button",{className:"rd-icon rd-lang",type:"button",title:l(G==="zh"?"settings.switchEnglish":"settings.switchChinese"),"aria-label":l(G==="zh"?"settings.switchEnglish":"settings.switchChinese"),onClick:()=>yr(G==="zh"?"en":"zh")},G==="zh"?"EN":"\u4E2D"),typeof h=="function"?e("button",{className:"rd-icon",type:"button",title:l("layoutToggle"),"aria-label":l("layoutToggle"),onClick:()=>h(Y?"embedded":"floating")},e(n,{name:"float",size:13})):null,e("button",{className:"rd-icon",type:"button",title:l("refresh"),"aria-label":l("refresh"),"data-spinning":O.refreshing?"true":"false",onClick:()=>{ue(!0)}},e(n,{name:"refresh",size:14})),Y?e("button",{className:"rd-icon",type:"button",title:l("collapse"),"aria-label":l("collapse"),onClick:zt},e(n,{name:"chevronDown",size:15})):null)),Mt?Is():Me?e("div",{className:"rd-workbench-grid",style:{"--rd-split-left":`${Math.round(Math.min(.65,Math.max(.24,b.splitRatio||.38))*Math.max(780,B))}px`}},e("div",{className:"rd-workbench-left"},uo),e("button",{type:"button",className:"rd-split-divider",role:"separator","aria-orientation":"vertical","aria-label":l("split.resize"),title:l("split.resize"),onPointerDown:Rr,onDoubleClick:()=>se({splitRatio:.38}),onKeyDown:r=>{r.key==="ArrowLeft"?(r.preventDefault(),se({splitRatio:Math.max(.24,Math.round(((b.splitRatio||.38)-.03)*100)/100)})):r.key==="ArrowRight"&&(r.preventDefault(),se({splitRatio:Math.min(.65,Math.round(((b.splitRatio||.38)+.03)*100)/100)}))}}),e("div",{className:"rd-workbench-right","aria-label":l("workbench.inspector")},e(an,{variant:"card",theme:ge,glassDisabled:ke,className:"rd-inspector-surface"},me!==null?io(me,{inlineInspector:!0}):e("div",{className:"rd-inspector-empty"},e("span",{className:"rd-inspector-orb","aria-hidden":"true"},e(n,{name:"spark",size:22})),e("h3",{className:"rd-inspector-title"},l("workbench.selectPrompt")),e("p",{className:"rd-inspector-hint"},l("workbench.selectHint")))))):uo,be!==null?Vs():null))),St!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(an,{variant:"toast",theme:ge,glassDisabled:ke,className:"rd-toast",role:"status"},e(n,{name:"check",size:13}),St)):null,me!==null&&!Me?Hs(me):null,Os(),mn?e(i,{commands:_s,items:Wt,resolvedTheme:ge,glassDisabled:ke,t:l,onClose:()=>er(!1),onSelectFile:r=>en(r)}):null,Ur!==null?e(f,{initialTab:Ur,transport:s,resolvedTheme:ge,glassDisabled:ke,activeLang:G,nowTick:Gt,t:l,onClose:()=>Ir(null),onPreviewFile:r=>en(r),onTrashCopy:r=>fa(r),onUndoDone:()=>{de(l("tools.undoDone")),ue(!0)},onCopy:Yr}):null,ee!==null?e(w,{initialTab:ee,items:Wt,transport:s,activeLang:G,resolvedTheme:ge,glassDisabled:ke,t:l,onClose:Lt,onSaved:Q}):null,Y&&me===null&&ee===null?e("div",{className:"rd-resize-layer",role:"group","aria-label":l("resize.title")},["n","s","w","e","nw","ne","sw","se"].map(r=>e("button",{type:"button",key:r,className:`rd-resize-handle rd-resize-${r}`,"aria-label":`${l("resize.title")} \u2014 ${l(`resize.${r}`)}`,title:l("resize.hint"),onPointerDown:c=>Vr(c,r),onKeyDown:c=>Ut(c,r),onDoubleClick:cr}))):null,e("div",{className:"rd-resize-guard","aria-hidden":"true"}),e("div",{className:"rd-heart-layer","aria-hidden":"true"},Ue.map(r=>e("span",{key:r.id,className:"rd-heart-burst",style:{left:r.x,top:r.y}},[-26,-16,-7,8,18,28,2].map((c,g)=>e("span",{key:g,className:"rd-heart",style:{"--rd-heart-x":`${c}px`,"--rd-heart-y":`${-45-g%3*15}px`,"--rd-heart-delay":`${g*25}ms`,"--rd-heart-rotate":`${c/2}deg`}},e(n,{name:"heart",size:14})))))))}}var el="rd.recent-deliverables.v1";function Za(t="",e="",n={}){let o=typeof n?.storageKey=="string"&&n.storageKey?n.storageKey:el,a=Array.isArray(n?.legacyStorageKeys)?n.legacyStorageKeys:[],i=t?t.replace(/\/+$/,""):"",f=h=>`${i}/${h.replace(/^\/+/,"")}`,w=(h={})=>({...e?{"x-rd-token":e}:{},...h});async function S(h,y={}){let M=await fetch(f(h),{credentials:"same-origin",cache:"no-store",...y,headers:w(y.headers||{})}),m=null;try{m=await M.json()}catch{m=null}if(!M.ok){let N=new Error(m?.message||m?.error||`HTTP ${M.status}`);throw N.status=M.status,N.code=m?.error,N.path=m?.path,N}return{response:M,data:m}}async function s(h,y={}){let{data:M}=await S(h,y);return M}function u(){try{let h=window.localStorage.getItem(o);if(h){let y=JSON.parse(h);if(y&&typeof y=="object")return y}for(let y of a){if(!y||y===o)continue;let M=window.localStorage.getItem(y);if(!M)continue;let m=JSON.parse(M);if(m&&typeof m=="object"){try{window.localStorage.setItem(o,JSON.stringify(Jr(m)))}catch{}return m}}}catch{}return null}return{list:({force:h}={})=>s(h?"api/recent-deliverables.list?force=1":"api/recent-deliverables.list"),getFileUrl:h=>`${f("api/recent-deliverables.file")}?path=${encodeURIComponent(h)}${e?`&token=${encodeURIComponent(e)}`:""}`,open:async(h,y="open")=>{let M=`api/recent-deliverables.open?path=${encodeURIComponent(h)}${y==="reveal"?"&action=reveal":""}`,m=await fetch(f(M),{method:"POST",credentials:"same-origin",headers:w()});if(m.status===204||m.ok)return{opened:!0};let N=null;try{N=await m.json()}catch{N=null}let J=new Error(N?.message||N?.error||`HTTP ${m.status}`);throw J.status=m.status,J.code=N?.error,J},deleteOne:(h,y)=>s("api/recent-deliverables.delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:h,token:y})}),deleteBatch:h=>s("api/recent-deliverables.delete-batch",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({files:h})}),rename:(h,y,M)=>s("api/recent-deliverables.rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:h,token:y,name:M})}),getOrganizer:()=>s("api/recent-deliverables.organizer"),saveOrganizer:(h,y)=>s("api/recent-deliverables.organizer",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({preferences:h,revision:y})}),getWeather:()=>s("api/recent-deliverables.weather"),getDiagnostics:()=>s("api/recent-deliverables.diagnostics"),findDuplicates:()=>s("api/recent-deliverables.duplicates"),getHistory:()=>s("api/recent-deliverables.history"),undoRename:h=>s("api/recent-deliverables.undo-rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id:h})}),setItemMeta:(h,y)=>s("api/recent-deliverables.meta",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:h,...y})}),fetchText:async(h,{maxBytes:y=2*1024*1024}={})=>{let M=`${f("api/recent-deliverables.file")}?path=${encodeURIComponent(h)}${e?`&token=${encodeURIComponent(e)}`:""}`,m=await fetch(M,{credentials:"same-origin",cache:"no-store",headers:w({range:`bytes=0-${Math.max(1,y-1)}`})});if(!m.ok&&m.status!==206)throw new Error(`HTTP ${m.status}`);let N=await m.text(),J=m.headers.get("content-range"),X=J?Number.parseInt(J.split("/")[1]||"0",10):N.length;return{text:N,truncated:Number.isFinite(X)&&X>y}},async loadUiPrefs(){let h=u();try{let{response:y,data:M}=await S("api/recent-deliverables.prefs");if(y?.headers?.get?.("x-rd-prefs-initialized")==="0"&&h!==null){let J=Jr(h);try{await s("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(J)})}catch{}return J}let N=Jr({...h||{},...M||{}});try{window.localStorage.setItem(o,JSON.stringify(N))}catch{}return N}catch{return Jr(h)}},async saveUiPrefs(h){let y=!1;try{let M=Jr(u());window.localStorage.setItem(o,JSON.stringify({...M,...h})),y=!0}catch{y=!1}try{return await s("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(h)}),!0}catch{return y}}}}var ks="/api/dsh-im-connect/channels",Ms="/api/dsh-im-connect/sessions/remove",tl=["weixin","wecom","qq","feishu","lark","dingtalk","telegram","discord","slack"];function Ss(t){let e=new Map;for(let o of Array.isArray(t?.channels)?t.channels:[])for(let a of Array.isArray(o?.accounts)?o.accounts:[])a===null||typeof a!="object"||typeof a.id!="string"||e.set(a.id,{name:typeof a.name=="string"?a.name:"",connected:a.connected===!0,status:typeof a.status=="string"?a.status:""});let n=[];for(let o of Array.isArray(t?.groups)?t.groups:[]){let a=typeof o?.id=="string"?o.id:"";if(tl.includes(a))for(let i of Array.isArray(o?.sessions)?o.sessions:[]){if(i===null||typeof i!="object"||typeof i.sessionId!="string"||i.sessionId.length===0||i.muted===!0||i.detached===!0)continue;let f=typeof i.channel=="string"?i.channel:"",w=f===""?void 0:e.get(f);n.push({sessionId:i.sessionId,platform:a,kind:i.kind==="group"?"group":"dm",title:typeof i.title=="string"?i.title.trim():"",updatedAt:typeof i.updatedAt=="string"&&Date.parse(i.updatedAt)||0,channelId:f,accountName:w===void 0?"":w.name,accountStatus:w===void 0?"":w.status,accountState:f===""||w===void 0?f===""?"unknown":"missing":w.connected===!0?"connected":"offline"})}}return n.sort((o,a)=>a.updatedAt-o.updatedAt),n}function Cs(t,e="zh"){let n=JSON.stringify(t);return e==="zh"?`\u3010\u8F6C\u53D1\u6210\u54C1\u3011\u628A\u8FD9\u4E2A\u5DF2\u7ECF\u5B58\u5728\u7684\u6587\u4EF6\u53D1\u9001\u5230\u672C\u5BF9\u8BDD\uFF1A
\u53EA\u8C03\u7528 present \u5DE5\u5177\uFF0C\u53C2\u6570\u4E3A {"files":[{"path":${n},"description":"\u8F6C\u53D1\u6210\u54C1"}]}\u3002
\u4E0D\u8981\u4FEE\u6539\u3001\u79FB\u52A8\u6216\u65B0\u5EFA\u4EFB\u4F55\u6587\u4EF6\uFF1B\u5B8C\u6210\u540E\u53EA\u56DE\u590D\u4E00\u53E5\u300C\u5DF2\u53D1\u9001\u300D\u3002
\u6587\u4EF6\uFF1A${t}`:`[Forward deliverable] Send this existing file into this conversation:
Call only the present tool with {"files":[{"path":${n},"description":"Forwarded deliverable"}]}.
Do not modify, move, or create any file; reply with a short "sent".
File: ${t}`}var Es="recent-deliverables",rl="rd.recent-deliverables.v1",nl=["dsh.recent-deliverables.v1"],Ts="data-ds-dark-theme",ir={context:null,sessionRemote:null,locale:null,hostLocale:"",themeService:null,hostTheme:void 0},Qa=new Set,Ns=()=>{for(let t of[...Qa])try{t()}catch{}};function al(){return wn(ir.hostLocale||void 0)}function ol(){try{let t=ir.themeService?.getSnapshot?.()?.active?.colorScheme;if(t==="dark"||t==="light")return t}catch{}if(typeof document<"u"&&document.body)return document.body.hasAttribute(Ts)?"dark":"light"}function ua(){let t=ol();t!==ir.hostTheme&&(ir.hostTheme=t,Ns())}function sl(t,e){let n=ir.locale;if(!(n===null||typeof n.bind!="function"))try{let o=n.bind(Es)(t,e);return typeof o=="string"&&o!==t?o:void 0}catch{return}}async function zs(t){try{return await t.json()}catch{return null}}function il(){return{...Za("","",{storageKey:rl,legacyStorageKeys:nl}),async listForwardTargets(){let e=await fetch(ks,{credentials:"same-origin",cache:"no-store"});if(e.status===404)throw new Error(Xt(al(),"forward.unavailable"));if(!e.ok)throw new Error(`HTTP ${e.status}`);let n=await zs(e);if(n?.ok!==!0)throw new Error(typeof n?.error=="string"?n.error:"not-ok");return Ss(n)},async sendForward(e,n,o){let a=o==="en"?"en":"zh";if(n.accountState==="missing")throw new Error(Xt(a,"forward.accountMissing"));if(n.accountState==="offline")throw new Error(Xt(a,"forward.accountOffline"));let i=ir.context,f=ir.sessionRemote??(typeof i?.get=="function"?i.get("remote.session")??i.get("remote")?.session:void 0)??null;if(f==null||typeof f.prompt!="function")throw new Error(Xt(a,"forward.unavailable"));let w=`recent-deliverables-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;await f.prompt({requestId:w,sessionId:n.sessionId,mode:"queue",content:[{type:"text",text:Cs(e.path,a)}]},new AbortController().signal)},async removeForwardTarget(e){let n=await fetch(Ms,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json","x-dsh-im-connect-client":"1"},body:JSON.stringify({sessionId:e})});if(!n.ok)throw new Error(`HTTP ${n.status}`);let o=await zs(n);if(o?.ok!==!0)throw new Error(typeof o?.error=="string"?o.error:"not-ok")}}}var ll=Ja($n.default),dl=il();function cl(){let[,t]=$n.default.useReducer(e=>e+1,0);return $n.default.useEffect(()=>(Qa.add(t),()=>{Qa.delete(t)}),[]),$n.default.createElement(ll,{transport:dl,layout:"floating",hostName:"dsh",hostLocale:ir.hostLocale||void 0,theme:ir.hostTheme,translateOverride:sl})}var ul=["slots"];function pl(t){if(ir.context=t,t.inject(["remote"],e=>{let n=e.remote?.session;n!=null&&(ir.sessionRemote=n)}),t.inject(["remote.session"],e=>{let n=e["remote.session"];n!=null&&(ir.sessionRemote=n)}),t.inject(["locale"],e=>{let n=e.locale;ir.locale=n;let o=()=>{try{ir.hostLocale=String(n.getSnapshot?.().active||"")}catch{ir.hostLocale=""}Ns()};e.effect(()=>n.subscribe(o),"recent-deliverables: locale sync"),e.effect(()=>{try{return n.register(Es,xn)}catch{return()=>{}}},"recent-deliverables: dictionaries"),o()}),t.inject(["theme"],e=>{ir.themeService=e.theme;try{let n=e.theme?.subscribe?.(ua);typeof n=="function"&&e.effect(()=>n,"recent-deliverables: theme sync")}catch{}ua()}),typeof document<"u"&&document.body&&typeof MutationObserver=="function"){let e=new MutationObserver(ua);e.observe(document.body,{attributes:!0,attributeFilter:[Ts]}),t.effect(()=>()=>e.disconnect(),"recent-deliverables: theme observer")}ua(),t.slots.inject("shell.overlay",()=>t.slots.register({name:"shell.overlay",id:"recent-deliverables",order:25},cl))}

return module.exports;}})
