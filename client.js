window.__ModuleLoader__.load({id:'dsh-recent-deliverables',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var Qo=Object.create;var In=Object.defineProperty;var es=Object.getOwnPropertyDescriptor;var ts=Object.getOwnPropertyNames;var rs=Object.getPrototypeOf,ns=Object.prototype.hasOwnProperty;var as=(t,e)=>{for(var r in e)In(t,r,{get:e[r],enumerable:!0})},Ua=(t,e,r,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of ts(e))!ns.call(t,s)&&s!==r&&In(t,s,{get:()=>e[s],enumerable:!(l=es(e,s))||l.enumerable});return t};var Wa=(t,e,r)=>(r=t!=null?Qo(rs(t)):{},Ua(e||!t||!t.__esModule?In(r,"default",{value:t,enumerable:!0}):r,t)),os=t=>Ua(In({},"__esModule",{value:!0}),t);var hi={};as(hi,{apply:()=>ui,inject:()=>ci});module.exports=os(hi);var Dn=Wa(require("react"),1);var _a=["\u{1F431}","\u{1F436}","\u{1F430}","\u{1F98A}","\u{1F43C}","\u{1F916}","\u{1F984}","\u{1F438}"];var On=["image/png","image/jpeg","image/webp","image/gif"],Sn={pdf:"PDF",web:"HTML",doc:"DOC",sheet:"XLS",slide:"PPT",image:"IMG",text:"TXT",media:"AV",archive:"ZIP",other:"FILE"},Kr={pdf:"#e05a3f",web:"#3291ff",doc:"#4f7df3",sheet:"#2da468",slide:"#d9822b",image:"#8f67e8",text:"#6d7482",media:"#d14d8b",archive:"#9d8052",other:"#7e8592"},la=["pdf","web","doc","sheet","slide","image","text","media","archive","other"],cn={en:{"organizer.title":"Categories & folders","organizer.subtitle":"Automatically collected. Personally organized.","organizer.categories":"Categories","organizer.directories":"Folders","organizer.edit":"Edit categories and folders","organizer.autoOn":"Auto discovery on","organizer.loading":"Reading organizer settings\u2026","organizer.loadError":"Could not read organizer settings. Try again.","organizer.autoCategories":"Automatic types, with your own rules","organizer.categoryHint":"Files are grouped by type. Categories appear when they contain files. Rename, reorder or hide them, or add your own rules.","organizer.categoryName":"Category name","organizer.showCategory":"Show category","organizer.show":"Show","organizer.automatic":"Auto detected","organizer.custom":"Custom rule","organizer.up":"Move up","organizer.down":"Move down","organizer.extensions":"Extensions (comma separated)","organizer.contains":"Filename contains","organizer.removeCategory":"Remove this category rule","organizer.newCategory":"My PDFs","organizer.addCategory":"Add a custom category","organizer.autoDirectories":"Workspaces and session folders, discovered","organizer.directoryHint":"Follows discovered workspaces and folders automatically. Set display names, change the order, pause collection or add a folder.","organizer.directoryName":"Folder display name","organizer.manual":"Manually added","organizer.unavailable":"Unavailable for now","organizer.parentDisabled":"Parent folder is paused","organizer.collect":"Collect","organizer.removeDirectory":"Remove from collection","organizer.noDirectories":"No folders discovered yet. You can add one.","organizer.addDirectory":"Add a folder to collect","organizer.directoryPath":"Absolute folder path on this computer","organizer.directoryPlaceholder":"For example /Users/you/Projects or C:\\Projects","organizer.add":"Add","organizer.filesSafe":"These settings change collection and display names. Your original files and folders stay in place.","organizer.conflict":"Settings changed elsewhere. Reload them before saving your edits.","organizer.directoryError":"Could not read folder: {path}. Check the path and access permissions.","organizer.ruleError":"Enter a category name and at least one extension or filename keyword.","organizer.saveError":"Could not save. Your edits are still here. Try again.","organizer.reload":"Reload settings","organizer.saving":"Saving\u2026","organizer.unsaved":"Unsaved changes","organizer.autoHint":"Auto discovery stays on","organizer.reset":"Reset to automatic","organizer.cancel":"Cancel","organizer.save":"Save settings","organizer.saved":"Categories and folders updated","organizer.allDirectories":"All folders","organizer.filterTypes":"By category","organizer.filterDirectories":"By folder","resize.title":"Resize panel","resize.hint":"Drag any edge or corner \xB7 arrow keys adjust \xB7 double-click or Home resets size","resize.reset":"Reset panel size","resize.settings":"Panel size","resize.settingsHint":"Drag all four edges or corners. Size is saved on this device.","resize.n":"Top edge","resize.s":"Bottom edge","resize.w":"Left edge","resize.e":"Right edge","resize.nw":"Top-left corner","resize.ne":"Top-right corner","resize.sw":"Bottom-left corner","resize.se":"Bottom-right corner","settings.clock":"Current local time","settings.clockShow":"Show clock","settings.clockHide":"Hide clock","settings.clockHint":"Uses this computer\u2019s timezone. Works offline; independent from file times.","settings.weather":"Automatic weather","settings.weatherShow":"Show weather","settings.weatherHide":"Hide weather","settings.weatherHint":"Estimates this computer\u2019s city from its public IP using ipapi.co, then queries Open-Meteo. No precise device location or file data is sent.","weather.loading":"Finding nearby weather\u2026","weather.unavailable":"Weather is unavailable for now","weather.stale":"previous weather \xB7 refresh unavailable","weather.retry":"Retry weather","weather.auto":"Automatic city","clock.label":"Current time","weather.clear":"Clear","weather.partly":"Partly cloudy","weather.cloudy":"Overcast","weather.fog":"Fog","weather.drizzle":"Drizzle","weather.rain":"Rain","weather.freezing":"Freezing rain","weather.snow":"Snow","weather.showers":"Showers","weather.thunder":"Thunderstorm","weather.unknown":"Weather unavailable","select.allShort":"All","select.trashShort":"Move to trash",select:"Select files","select.cancel":"Cancel selection","select.row":"Select \u2014 {name}","select.count":"{n} selected","select.hint":"Hold the bin and drag down to select files","select.all":"Select all results","select.delete":"Move {n} to trash","select.done":"Moved {n} files to trash","select.partial":"Moved {n}; {failed} could not be moved. Refresh and try again.",rename:"Rename","rename.hint":"Click the name to rename \xB7 Enter to save \xB7 Esc to cancel","rename.input":"New filename \u2014 {name}","rename.done":"Filename updated","rename.exists":"That name already exists. Choose another name.","rename.invalid":"Enter a valid filename with an extension, without path separators.","rename.failed":"Could not rename: {message}","settings.time":"File times","settings.timeShow":"Show times","settings.timeHide":"Hide times","settings.timeHint":"Hide dates and timestamps for a cleaner list.",delete:"Move to trash","delete.busy":"Moving to trash\u2026","delete.done":"Moved to trash \u2661","delete.failed":"Could not move to trash: {message}","delete.changed":"This file changed. Refresh and try again.","delete.missing":"This file is already gone.",more:"Show more","more.count":"Showing {shown} of {total} files","scan.pending":"Collecting all files\u2026","settings.title":"Appearance & language","settings.open":"Customize character and language","settings.back":"Back to files","settings.language":"Language / \u8BED\u8A00","settings.auto":"Follow Host","settings.character":"Your character","settings.characterHint":"Choose a character, enter an emoji, or use your own cartoon image.","settings.default":"Original icon","settings.custom":"Custom emoji or text","settings.customPlaceholder":"For example: \u{1F42F}","settings.upload":"Choose an image","settings.uploadHint":"PNG, JPG, WebP or GIF \xB7 up to 2 MB \xB7 stored locally","settings.reset":"Reset character","settings.imageTooLarge":"Choose an image smaller than 2 MB.","settings.imageInvalid":"This image could not be read. Try PNG, JPG, WebP or GIF.","settings.notSaved":"Applied for now, but settings could not be saved.","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"Click outside to collapse into a capsule.","settings.uploading":"Reading image\u2026",title:"Deliverables",subtitle:"Files you produced most recently",search:"Search files","search.clear":"Clear search","settings.theme":"Theme","settings.themeAuto":"Follow Host","settings.themeLight":"Light","settings.themeDark":"Dark","settings.glass":"Glass material","settings.glassLiquid":"Liquid Glass","settings.glassFrosted":"Frosted","settings.glassHint":"Liquid Glass renders live WebGL2 optical refraction and spring physics, or switches cleanly to lightweight frosted glass.","attached.count":"{n} attached to chat","attached.clear":"Clear","attached.toggle":"Attach / detach from chat context","ask.summarize":"Summarize","ask.review":"Review","ask.newChat":"New chat","ask.sentNewChat":"Started a new background conversation","workbench.selectPrompt":"Select a deliverable to preview","workbench.selectHint":"Click any PDF, webpage, image, or text file on the left to inspect it in full Liquid Glass clarity.","workbench.inspector":"Preview & Actions","filter.all":"All","filter.present":"Delivered","kind.pdf":"PDF","kind.web":"Web page","kind.doc":"Document","kind.sheet":"Spreadsheet","kind.slide":"Slides","kind.image":"Image","kind.text":"Text","kind.media":"Media","kind.archive":"Archive","kind.other":"File","origin.present":"Delivered","origin.file":"File","empty.title":"No deliverables yet","empty.hint":"Files your agent writes into a workspace show up here.","empty.filtered":"Nothing matches this filter.",loading:"Collecting deliverables\u2026","error.title":"Could not load deliverables",retry:"Retry",refresh:"Refresh",collapse:"Collapse",expand:"Show deliverables",preview:"Preview",open:"Open in default app",reveal:"Reveal in file manager",openInHost:"Open in Antigravity",attachToChat:"Attach to chat context",askAgent:"Ask agent about this file",attachedToChat:"Attached to next chat message",sentToAgent:"Sent to conversation",newTab:"Open in a new tab",copyPath:"Copy path",copied:"Path copied",copyText:"Copy text",copiedText:"Text copied",previewLoading:"Loading preview\u2026",previewTooLarge:"This file ({size}) is too large for inline preview. Open it with the host or system app.",previewCode:"Source",previewRendered:"Rendered",close:"Close",noPreview:"This file type has no inline preview. Open it in its own app instead.","toast.openFailed":"Could not open: {message}","toast.desktopUnavailable":"This environment cannot open files on the desktop","toast.notFound":"The file is no longer there","day.today":"Today","day.yesterday":"Yesterday","day.daysAgo":"{n} days ago","time.justNow":"just now","time.minutesAgo":"{n} min ago","footer.count":"{n} files","footer.roots":"{n} folders","footer.updated":"updated {time}","footer.loading":"scanning\u2026",dragHint:"Drag to move \xB7 double-click to reset",layoutToggle:"Switch floating / embedded view",forward:"Forward to IM Assistant","forward.title":"Forward to IM Assistant","forward.pick":"Pick a chat","forward.loading":"Reading IM chats\u2026","forward.error":"Could not read the IM Assistant","forward.empty":"No IM chat is bound yet. Add an account in Settings \u2192 IM Assistant and send it one message first.","forward.hint":"The IM Assistant delivers this file into the chat you pick.","forward.queued":"Handed to the IM Assistant: {title}","forward.copy":"Copy file path","forward.unavailable":"The IM Assistant is not reachable from this page","forward.retry":"Retry","forward.missingTag":"assistant removed","forward.offlineTag":"not connected","forward.remove":"Remove chat","forward.removeConfirm":"Click again to remove","forward.removed":"Chat removed from the IM list","forward.removeFailed":"Could not remove: {message}","forward.accountMissing":"That assistant was removed. Re-add it in Settings \u2192 IM Assistant first.","forward.accountOffline":"That assistant is not connected. Fix it in Settings \u2192 IM Assistant first.","forward.addHint":"New chats appear only after you message the assistant there.","kind.dm":"Direct message","kind.group":"Group","platform.weixin":"WeChat","platform.wecom":"WeCom","platform.qq":"QQ","platform.feishu":"Feishu","platform.lark":"Lark","platform.dingtalk":"DingTalk","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack"},zh:{"organizer.title":"\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.subtitle":"\u81EA\u52A8\u6536\u96C6\uFF0C\u4E5F\u6309\u4F60\u7684\u4E60\u60EF\u6574\u7406","organizer.categories":"\u5206\u7C7B","organizer.directories":"\u76EE\u5F55","organizer.edit":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.autoOn":"\u81EA\u52A8\u8BC6\u522B\u4E2D","organizer.loading":"\u6B63\u5728\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u2026","organizer.loadError":"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.autoCategories":"\u7C7B\u578B\u81EA\u52A8\u5F52\u7C7B\uFF0C\u89C4\u5219\u7531\u4F60\u8865\u5145","organizer.categoryHint":"\u65B0\u6587\u4EF6\u81EA\u52A8\u6309\u7C7B\u578B\u5F52\u7C7B\u3002\u6709\u6587\u4EF6\u7684\u5206\u7C7B\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1B\u4F60\u53EF\u4EE5\u6539\u540D\u3001\u6392\u5E8F\u3001\u9690\u85CF\uFF0C\u4E5F\u53EF\u4EE5\u6DFB\u52A0\u81EA\u5DF1\u7684\u89C4\u5219\u3002","organizer.categoryName":"\u5206\u7C7B\u540D\u79F0","organizer.showCategory":"\u663E\u793A\u5206\u7C7B","organizer.show":"\u663E\u793A","organizer.automatic":"\u81EA\u52A8\u8BC6\u522B","organizer.custom":"\u81EA\u5B9A\u4E49\u89C4\u5219","organizer.up":"\u4E0A\u79FB","organizer.down":"\u4E0B\u79FB","organizer.extensions":"\u6269\u5C55\u540D\uFF08\u9017\u53F7\u5206\u9694\uFF09","organizer.contains":"\u6587\u4EF6\u540D\u5305\u542B","organizer.removeCategory":"\u79FB\u9664\u8FD9\u6761\u5206\u7C7B\u89C4\u5219","organizer.newCategory":"\u6211\u7684 PDF","organizer.addCategory":"\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5206\u7C7B","organizer.autoDirectories":"\u81EA\u52A8\u53D1\u73B0\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u76EE\u5F55","organizer.directoryHint":"\u81EA\u52A8\u8DDF\u968F\u5DE5\u4F5C\u533A\u548C\u5DF2\u8BB0\u5F55\u76EE\u5F55\u3002\u4F60\u53EF\u4EE5\u6539\u663E\u793A\u540D\u79F0\u3001\u8C03\u6574\u987A\u5E8F\u3001\u6682\u505C\u6536\u96C6\uFF0C\u6216\u8865\u5145\u4E00\u4E2A\u76EE\u5F55\u3002","organizer.directoryName":"\u76EE\u5F55\u663E\u793A\u540D\u79F0","organizer.manual":"\u624B\u52A8\u6DFB\u52A0","organizer.unavailable":"\u6682\u65F6\u4E0D\u53EF\u7528","organizer.parentDisabled":"\u4E0A\u7EA7\u76EE\u5F55\u5DF2\u6682\u505C\u6536\u96C6","organizer.collect":"\u6536\u96C6","organizer.removeDirectory":"\u79FB\u51FA\u6536\u96C6\u8303\u56F4","organizer.noDirectories":"\u8FD8\u6CA1\u6709\u53D1\u73B0\u76EE\u5F55\uFF0C\u53EF\u4EE5\u5148\u6DFB\u52A0\u4E00\u4E2A\u3002","organizer.addDirectory":"\u8865\u5145\u6536\u96C6\u76EE\u5F55","organizer.directoryPath":"\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84","organizer.directoryPlaceholder":"\u4F8B\u5982 /Users/\u4F60/\u9879\u76EE \u6216 C:\\\u9879\u76EE","organizer.add":"\u6DFB\u52A0","organizer.filesSafe":"\u8FD9\u91CC\u53EA\u8C03\u6574\u9762\u677F\u7684\u6536\u96C6\u8303\u56F4\u548C\u663E\u793A\u540D\u79F0\uFF0C\u539F\u6587\u4EF6\u4E0E\u76EE\u5F55\u4FDD\u6301\u539F\u6837\u3002","organizer.conflict":"\u8BBE\u7F6E\u5DF2\u5728\u53E6\u4E00\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF0C\u518D\u4FDD\u5B58\u4F60\u7684\u4FEE\u6539\u3002","organizer.directoryError":"\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\uFF1A{path}\u3002\u8BF7\u68C0\u67E5\u8DEF\u5F84\u548C\u8BBF\u95EE\u6743\u9650\u3002","organizer.ruleError":"\u8BF7\u586B\u5199\u5206\u7C7B\u540D\u79F0\uFF0C\u4EE5\u53CA\u6269\u5C55\u540D\u6216\u6587\u4EF6\u540D\u5173\u952E\u8BCD\u3002","organizer.saveError":"\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\uFF0C\u4FEE\u6539\u4ECD\u5728\u8FD9\u91CC\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.reload":"\u91CD\u65B0\u8BFB\u53D6","organizer.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","organizer.unsaved":"\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","organizer.autoHint":"\u81EA\u52A8\u8BC6\u522B\u6301\u7EED\u5F00\u542F","organizer.reset":"\u6062\u590D\u81EA\u52A8\u8BBE\u7F6E","organizer.cancel":"\u53D6\u6D88","organizer.save":"\u4FDD\u5B58\u8BBE\u7F6E","organizer.saved":"\u5206\u7C7B\u4E0E\u76EE\u5F55\u5DF2\u66F4\u65B0","organizer.allDirectories":"\u5168\u90E8\u76EE\u5F55","organizer.filterTypes":"\u6309\u5206\u7C7B","organizer.filterDirectories":"\u6309\u76EE\u5F55","resize.title":"\u8C03\u6574\u6D6E\u7A97\u5927\u5C0F","resize.hint":"\u62D6\u52A8\u8FB9\u7F18\u6216\u89D2\u843D\u8C03\u6574 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u6216 Home \u6062\u590D\u5C3A\u5BF8","resize.reset":"\u6062\u590D\u9ED8\u8BA4\u5927\u5C0F","resize.settings":"\u6D6E\u7A97\u5927\u5C0F","resize.settingsHint":"\u56DB\u8FB9\u548C\u56DB\u89D2\u90FD\u53EF\u4EE5\u62D6\u52A8\uFF0C\u5BBD\u9AD8\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002","resize.n":"\u4E0A\u8FB9","resize.s":"\u4E0B\u8FB9","resize.w":"\u5DE6\u8FB9","resize.e":"\u53F3\u8FB9","resize.nw":"\u5DE6\u4E0A\u89D2","resize.ne":"\u53F3\u4E0A\u89D2","resize.sw":"\u5DE6\u4E0B\u89D2","resize.se":"\u53F3\u4E0B\u89D2","settings.clock":"\u5F53\u524D\u6240\u5728\u5730\u65F6\u95F4","settings.clockShow":"\u663E\u793A\u65F6\u949F","settings.clockHide":"\u4E0D\u663E\u793A\u65F6\u949F","settings.clockHint":"\u8DDF\u968F\u8FD9\u53F0\u7535\u8111\u7684\u65F6\u533A\uFF0C\u79BB\u7EBF\u4E5F\u53EF\u663E\u793A\uFF0C\u4E0E\u6587\u4EF6\u65F6\u95F4\u5206\u5F00\u8BBE\u7F6E\u3002","settings.weather":"\u81EA\u52A8\u5929\u6C14","settings.weatherShow":"\u663E\u793A\u5929\u6C14","settings.weatherHide":"\u4E0D\u663E\u793A\u5929\u6C14","settings.weatherHint":"\u901A\u8FC7 ipapi.co \u6309\u672C\u673A\u516C\u7F51 IP \u4F30\u7B97\u57CE\u5E02\uFF0C\u518D\u5411 Open-Meteo \u67E5\u8BE2\u5929\u6C14\uFF1B\u4E0D\u8BFB\u53D6\u7CBE\u786E\u5B9A\u4F4D\uFF0C\u4E0D\u53D1\u9001\u6587\u4EF6\u6570\u636E\u3002","weather.loading":"\u6B63\u5728\u8BC6\u522B\u9644\u8FD1\u5929\u6C14\u2026","weather.unavailable":"\u5929\u6C14\u6682\u65F6\u4E0D\u53EF\u7528","weather.stale":"\u4E0A\u6B21\u5929\u6C14\uFF0C\u6682\u65F6\u65E0\u6CD5\u66F4\u65B0","weather.retry":"\u91CD\u8BD5\u5929\u6C14","weather.auto":"\u81EA\u52A8\u8BC6\u522B\u57CE\u5E02","clock.label":"\u5F53\u524D\u65F6\u95F4","weather.clear":"\u6674","weather.partly":"\u591A\u4E91","weather.cloudy":"\u9634","weather.fog":"\u96FE","weather.drizzle":"\u6BDB\u6BDB\u96E8","weather.rain":"\u96E8","weather.freezing":"\u51BB\u96E8","weather.snow":"\u96EA","weather.showers":"\u9635\u96E8","weather.thunder":"\u96F7\u96E8","weather.unknown":"\u5929\u6C14\u672A\u77E5","select.allShort":"\u5168\u9009","select.trashShort":"\u79FB\u5230\u5E9F\u7EB8\u7BD3",select:"\u591A\u9009","select.cancel":"\u53D6\u6D88\u9009\u62E9","select.row":"\u9009\u62E9 \u2014 {name}","select.count":"\u5DF2\u9009 {n} \u4E2A","select.hint":"\u6309\u4F4F\u5C0F\u5783\u573E\u6876\u5411\u4E0B\u62D6\u52A8\uFF0C\u5373\u53EF\u8FDE\u7EED\u9009\u62E9","select.all":"\u5168\u9009\u5F53\u524D\u7ED3\u679C","select.delete":"\u5C06 {n} \u4E2A\u79FB\u5230\u5E9F\u7EB8\u7BD3","select.done":"\u5DF2\u5C06 {n} \u4E2A\u6587\u4EF6\u6536\u8FDB\u5E9F\u7EB8\u7BD3","select.partial":"\u5DF2\u79FB\u8D70 {n} \u4E2A\uFF0C\u53E6\u6709 {failed} \u4E2A\u672A\u6210\u529F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002",rename:"\u91CD\u547D\u540D","rename.hint":"\u70B9\u6587\u4EF6\u540D\u91CD\u547D\u540D \xB7 Enter \u4FDD\u5B58 \xB7 Esc \u53D6\u6D88","rename.input":"\u65B0\u6587\u4EF6\u540D \u2014 {name}","rename.done":"\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","rename.exists":"\u5DF2\u6709\u540C\u540D\u6587\u4EF6\uFF0C\u8BF7\u6362\u4E00\u4E2A\u540D\u5B57\u3002","rename.invalid":"\u8BF7\u8F93\u5165\u6709\u6548\u6587\u4EF6\u540D\uFF0C\u4FDD\u7559\u6269\u5C55\u540D\uFF0C\u4E0D\u8981\u5305\u542B\u8DEF\u5F84\u5206\u9694\u7B26\u3002","rename.failed":"\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}","settings.time":"\u6587\u4EF6\u65F6\u95F4","settings.timeShow":"\u663E\u793A\u65F6\u95F4","settings.timeHide":"\u4E0D\u663E\u793A\u65F6\u95F4","settings.timeHint":"\u9690\u85CF\u65E5\u671F\u3001\u76F8\u5BF9\u65F6\u95F4\u548C\u66F4\u65B0\u65F6\u95F4\uFF0C\u8BA9\u5217\u8868\u66F4\u6E05\u723D\u3002",delete:"\u79FB\u5230\u5E9F\u7EB8\u7BD3","delete.busy":"\u6B63\u5728\u6536\u8FDB\u5E9F\u7EB8\u7BD3\u2026","delete.done":"\u5DF2\u6536\u8FDB\u5E9F\u7EB8\u7BD3 \u2661","delete.failed":"\u79FB\u5230\u5E9F\u7EB8\u7BD3\u5931\u8D25\uFF1A{message}","delete.changed":"\u6587\u4EF6\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u8BD5\u3002","delete.missing":"\u8FD9\u4E2A\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86\u3002",more:"\u7EE7\u7EED\u663E\u793A","more.count":"\u5DF2\u663E\u793A {shown} / {total} \u4E2A\u6587\u4EF6","scan.pending":"\u6B63\u5728\u6536\u96C6\u5168\u90E8\u6587\u4EF6\u2026","settings.title":"\u5916\u89C2\u4E0E\u8BED\u8A00","settings.open":"\u81EA\u5B9A\u4E49\u5361\u901A\u5F62\u8C61\u4E0E\u8BED\u8A00","settings.back":"\u8FD4\u56DE\u6587\u4EF6","settings.language":"\u8BED\u8A00 / Language","settings.auto":"\u8DDF\u968F\u5BBF\u4E3B","settings.character":"\u6211\u7684\u5361\u901A\u5F62\u8C61","settings.characterHint":"\u9009\u62E9\u4E00\u4E2A\u5F62\u8C61\u3001\u8F93\u5165\u8868\u60C5\uFF0C\u6216\u4F7F\u7528\u81EA\u5DF1\u7684\u5361\u901A\u56FE\u7247\u3002","settings.default":"\u539F\u59CB\u56FE\u6807","settings.custom":"\u81EA\u5B9A\u4E49\u8868\u60C5\u6216\u6587\u5B57","settings.customPlaceholder":"\u4F8B\u5982\uFF1A\u{1F42F}","settings.upload":"\u9009\u62E9\u56FE\u7247","settings.uploadHint":"PNG\u3001JPG\u3001WebP \u6216 GIF \xB7 \u6700\u5927 2 MB \xB7 \u4EC5\u4FDD\u5B58\u5728\u672C\u673A","settings.reset":"\u6062\u590D\u539F\u59CB\u56FE\u6807","settings.imageTooLarge":"\u8BF7\u9009\u62E9\u5C0F\u4E8E 2 MB \u7684\u56FE\u7247\u3002","settings.imageInvalid":"\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u5C1D\u8BD5 PNG\u3001JPG\u3001WebP \u6216 GIF\u3002","settings.notSaved":"\u672C\u6B21\u5DF2\u5E94\u7528\uFF0C\u4F46\u672A\u80FD\u4FDD\u5B58\u8FD9\u9879\u8BBE\u7F6E\u3002","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"\u70B9\u51FB\u6D6E\u7A97\u5916\u5373\u53EF\u6536\u6210\u80F6\u56CA\u3002","settings.uploading":"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247\u2026",title:"\u6700\u8FD1\u6210\u54C1",subtitle:"\u6700\u8FD1\u505A\u51FA\u6765\u7684\u6587\u4EF6",search:"\u641C\u7D22\u6587\u4EF6\u540D","search.clear":"\u6E05\u9664\u641C\u7D22","settings.theme":"\u754C\u9762\u5916\u89C2","settings.themeAuto":"\u8DDF\u968F\u5BBF\u4E3B","settings.themeLight":"\u6D45\u8272","settings.themeDark":"\u6DF1\u8272","settings.glass":"\u73BB\u7483\u8D28\u611F","settings.glassLiquid":"\u6DB2\u6001\u73BB\u7483","settings.glassFrosted":"\u8F7B\u78E8\u7802","settings.glassHint":"\u6DB2\u6001\u73BB\u7483\u542F\u7528 WebGL2 \u5B9E\u65F6\u6298\u5C04\u4E0E\u5F39\u7C27\u7269\u7406\uFF1B\u4E5F\u53EF\u968F\u65F6\u5207\u4E3A\u8F7B\u91CF\u78E8\u7802\u73BB\u7483\u3002","attached.count":"\u5DF2\u9644\u52A0 {n} \u4EFD\u5230\u5BF9\u8BDD","attached.clear":"\u6E05\u7A7A","attached.toggle":"\u9644\u52A0\u6216\u53D6\u6D88\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587","ask.summarize":"\u603B\u7ED3","ask.review":"\u5BA1\u9605","ask.newChat":"\u65B0\u5BF9\u8BDD","ask.sentNewChat":"\u5DF2\u5728\u540E\u53F0\u53D1\u8D77\u65B0\u5BF9\u8BDD","workbench.selectPrompt":"\u9009\u62E9\u4E00\u4EFD\u6210\u54C1\u5F00\u59CB\u9884\u89C8","workbench.selectHint":"\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u610F PDF\u3001\u7F51\u9875\u3001\u56FE\u7247\u6216\u6587\u6863\uFF0C\u5373\u53EF\u5728\u53F3\u4FA7\u6DB2\u6001\u73BB\u7483\u5DE5\u4F5C\u533A\u5373\u65F6\u9884\u89C8\u4E0E\u64CD\u4F5C\u3002","workbench.inspector":"\u9884\u89C8\u4E0E\u64CD\u4F5C","filter.all":"\u5168\u90E8","filter.present":"\u4EA4\u4ED8","kind.pdf":"PDF","kind.web":"\u7F51\u9875","kind.doc":"\u6587\u6863","kind.sheet":"\u8868\u683C","kind.slide":"\u6F14\u793A","kind.image":"\u56FE\u7247","kind.text":"\u6587\u672C","kind.media":"\u97F3\u89C6\u9891","kind.archive":"\u538B\u7F29\u5305","kind.other":"\u6587\u4EF6","origin.present":"\u4EA4\u4ED8","origin.file":"\u6587\u4EF6","empty.title":"\u8FD8\u6CA1\u6709\u6210\u54C1","empty.hint":"agent \u5728\u5DE5\u4F5C\u533A\u91CC\u5199\u51FA\u7684\u6587\u4EF6\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","empty.filtered":"\u8FD9\u4E2A\u7B5B\u9009\u4E0B\u6CA1\u6709\u6587\u4EF6\u3002",loading:"\u6B63\u5728\u6574\u7406\u6210\u54C1\u2026","error.title":"\u52A0\u8F7D\u6210\u54C1\u5931\u8D25",retry:"\u91CD\u8BD5",refresh:"\u5237\u65B0",collapse:"\u6536\u8D77",expand:"\u5C55\u5F00\u6700\u8FD1\u6210\u54C1",preview:"\u9884\u89C8",open:"\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00",reveal:"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A",openInHost:"\u5728 Antigravity \u4E2D\u6253\u5F00",attachToChat:"\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587",askAgent:"\u8BA9 Agent \u5904\u7406\u6B64\u6587\u4EF6",attachedToChat:"\u5DF2\u9644\u52A0\u5230\u4E0B\u4E00\u6761\u6D88\u606F\u4E0A\u4E0B\u6587",sentToAgent:"\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD",newTab:"\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236\u8DEF\u5F84",copyText:"\u590D\u5236\u6587\u672C",copiedText:"\u5DF2\u590D\u5236\u6587\u672C",previewLoading:"\u6B63\u5728\u52A0\u8F7D\u9884\u89C8\u2026",previewTooLarge:"\u8BE5\u6587\u4EF6\uFF08{size}\uFF09\u8F83\u5927\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF0C\u8BF7\u5728\u5BBF\u4E3B\u6216\u7CFB\u7EDF\u5E94\u7528\u4E2D\u6253\u5F00\u3002",previewCode:"\u6E90\u7801",previewRendered:"\u6E32\u67D3",close:"\u5173\u95ED",noPreview:"\u8FD9\u79CD\u6587\u4EF6\u6CA1\u6709\u5185\u5D4C\u9884\u89C8\uFF0C\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00\u5427\u3002","toast.openFailed":"\u6253\u5F00\u5931\u8D25\uFF1A{message}","toast.desktopUnavailable":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5728\u684C\u9762\u4E0A\u6253\u5F00\u6587\u4EF6","toast.notFound":"\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86","day.today":"\u4ECA\u5929","day.yesterday":"\u6628\u5929","day.daysAgo":"{n} \u5929\u524D","time.justNow":"\u521A\u521A","time.minutesAgo":"{n} \u5206\u949F\u524D","footer.count":"{n} \u4EF6","footer.roots":"{n} \u4E2A\u76EE\u5F55","footer.updated":"{time} \u66F4\u65B0","footer.loading":"\u626B\u63CF\u4E2D\u2026",dragHint:"\u62D6\u52A8\u53EF\u79FB\u52A8 \xB7 \u53CC\u51FB\u590D\u4F4D",layoutToggle:"\u5207\u6362\u6D6E\u7A97 / \u5E73\u94FA\u6A21\u5F0F",forward:"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.title":"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.pick":"\u9009\u62E9\u804A\u5929","forward.loading":"\u6B63\u5728\u8BFB\u53D6 IM \u804A\u5929\u2026","forward.error":"\u8BFB\u53D6 IM \u52A9\u7406\u5931\u8D25","forward.empty":"\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4EFB\u4F55 IM \u804A\u5929\u3002\u5148\u5230 \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u6DFB\u52A0\u8D26\u53F7\uFF0C\u5E76\u7ED9\u5B83\u53D1\u4E00\u6761\u6D88\u606F\u3002","forward.hint":"\u7531 IM \u52A9\u7406\u628A\u8FD9\u4EFD\u6587\u4EF6\u53D1\u5230\u4F60\u9009\u7684\u804A\u5929\u3002","forward.queued":"\u5DF2\u4EA4\u7ED9 IM \u52A9\u7406\uFF1A{title}","forward.copy":"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","forward.unavailable":"\u5F53\u524D\u9875\u9762\u8FDE\u4E0D\u4E0A IM \u52A9\u7406","forward.retry":"\u91CD\u8BD5","forward.missingTag":"\u52A9\u7406\u5DF2\u79FB\u9664","forward.offlineTag":"\u672A\u8FDE\u63A5","forward.remove":"\u79FB\u9664\u804A\u5929","forward.removeConfirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u79FB\u9664","forward.removed":"\u5DF2\u4ECE IM \u5217\u8868\u79FB\u9664\u8BE5\u804A\u5929","forward.removeFailed":"\u79FB\u9664\u5931\u8D25\uFF1A{message}","forward.accountMissing":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5DF2\u79FB\u9664\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u91CD\u65B0\u6DFB\u52A0\u3002","forward.accountOffline":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5F53\u524D\u672A\u8FDE\u63A5\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u4FEE\u590D\u3002","forward.addHint":"\u65B0\u7684\u804A\u5929\u4E0D\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1A\u5148\u5728\u90A3\u8FB9\u7ED9\u52A9\u624B\u53D1\u4E00\u6761\u6D88\u606F\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6709\u3002","kind.dm":"\u79C1\u804A","kind.group":"\u7FA4\u804A","platform.weixin":"\u5FAE\u4FE1","platform.wecom":"\u4F01\u4E1A\u5FAE\u4FE1","platform.qq":"QQ","platform.feishu":"\u98DE\u4E66","platform.lark":"Lark","platform.dingtalk":"\u9489\u9489","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack"}};function un(t){if(typeof t=="string"&&t.trim())return t.trim().toLowerCase().startsWith("zh")?"zh":"en";try{let e=Array.isArray(navigator.languages)&&navigator.languages.length>0?navigator.languages:[navigator.language];return String(e[0]||"en").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function hr(t,e,r){let l=cn[t]||cn.en,s=typeof l[e]=="string"?l[e]:cn.en[e]||e;return r===void 0?s:s.replace(/\{(\w+)\}/g,(a,p)=>p in r?String(r[p]):a)}var Gn=`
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
  --rd-ink-2:#4f525c;
  --rd-ink-3:#6e6e75;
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
.rd-root[data-theme="dark"] .rd-ambient, body.vscode-dark .rd-ambient{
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
  flex:none;width:26px;height:26px;display:grid;place-items:center;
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
.rd-root[data-theme="dark"] .rd-gseg, body.vscode-dark .rd-gseg{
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
.rd-root[data-theme="dark"] .rd-gseg-hl, body.vscode-dark .rd-gseg-hl{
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

.rd-root .rd-chips{
  display:flex;gap:5px;overflow-x:auto;overflow-y:hidden;
  scrollbar-width:none!important;padding:1px 1px 2px;-ms-overflow-style:none;
}
.rd-root .rd-chips::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
.rd-chip{
  flex:none;height:24px;padding:0 10px;border-radius:999px;
  border:1px solid var(--rd-line);background:var(--rd-surface);
  color:var(--rd-ink-2);font:inherit;font-size:10.5px;font-weight:550;cursor:pointer;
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
  grid-column:1;grid-row:2;margin-left:41px;flex:none;display:flex;align-items:center;gap:2px;
  opacity:.62;height:22px;transition:opacity .18s var(--rd-ease);
}
.rd-row:hover .rd-actions,.rd-row:focus-within .rd-actions,.rd-row[data-active="true"] .rd-actions{opacity:1}
.rd-mini{
  flex:none;width:23px;height:23px;display:grid;place-items:center;
  border:1px solid transparent;border-radius:7px;background:transparent;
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
  position:fixed;bottom:18px;right:18px;z-index:140;max-width:min(340px,calc(100vw - 36px));
  pointer-events:none;
}
.rd-toast{
  border-radius:999px!important;pointer-events:auto;
  animation:rd-toast-in .5s var(--rd-spring) both;
}
.rd-toast .rd-gsurface-inner{
  padding:8px 15px;font-size:11.5px;font-weight:600;
}

/* Preview Modal & Split Inspector */
.rd-backdrop{
  position:fixed;inset:0;z-index:115;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;
  background:rgba(220,228,242,0.46);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  animation:rd-fade .2s ease both;
}
.rd-root[data-theme="dark"] .rd-backdrop, body.vscode-dark .rd-backdrop{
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
.rd-modal-path{font-size:10px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:rtl;text-align:left}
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
.rd-root[data-theme="dark"] .rd-editor-backdrop, body.vscode-dark .rd-editor-backdrop{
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
`;function Cn(t){if(!Number.isFinite(t)||t<=0)return"";let e=["B","KB","MB","GB","TB"],r=t,l=0;for(;r>=1024&&l<e.length-1;)r/=1024,l+=1;let s=l===0||r>=100?0:1;return`${r.toFixed(s)} ${e[l]}`}function Xa(t){return t<10?`0${t}`:String(t)}function Tn(t){let e=new Date(t);return new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()}function Hn(t){let e=new Date(t);return`${Xa(e.getHours())}:${Xa(e.getMinutes())}`}function da(t,e,r){let l=Math.round((Tn(e)-Tn(t))/864e5);if(l<=0)return hr(r,"day.today");if(l===1)return hr(r,"day.yesterday");if(l<7)return hr(r,"day.daysAgo",{n:l});let s=new Date(t);return r==="zh"?`${s.getMonth()+1}\u6708${s.getDate()}\u65E5`:s.toLocaleDateString("en",{month:"short",day:"numeric"})}function $n(t,e,r){if(!Number.isFinite(t)||t<=0)return"";let l=Math.max(0,e-t);if(l<6e4)return hr(r,"time.justNow");if(l<36e5)return hr(r,"time.minutesAgo",{n:Math.floor(l/6e4)});let s=Math.round((Tn(e)-Tn(t))/864e5);return s<=0?Hn(t):s===1?`${hr(r,"day.yesterday")} ${Hn(t)}`:da(t,e,r)}function Va(t){return String(Tn(t))}function ca(t,e){if(e==null)return!0;if(t==null||typeof t.closest!="function")return!1;let r=t.closest('button, input, textarea, select, a, [contenteditable="true"]');return r!==null&&r!==e}function qa(t,e,r){return{right:t.right-e,top:t.top+r}}function Un(t,e,r,l){let a=Number.isFinite(l?.width)?l.width:window.innerWidth,p=Number.isFinite(l?.height)?l.height:window.innerHeight,g=Math.max(8,a-e-8),v=Math.max(8,p-r-8);return{right:Math.min(Math.max(t.right,8),g),top:Math.min(Math.max(t.top,8),v)}}function Wn(t,e){let r=Number.isFinite(e?.width)?e.width:window.innerWidth,l=Number.isFinite(e?.height)?e.height:window.innerHeight,s=Math.max(1,r-16),a=Math.max(1,l-16);return{width:Math.round(Math.min(s,Math.max(Math.min(300,s),t.width))),height:Math.round(Math.min(a,Math.max(Math.min(280,a),t.height)))}}function ua(t,e,r,l,s){let a=Number.isFinite(s?.width)?s.width:window.innerWidth,p=Number.isFinite(s?.height)?s.height:window.innerHeight,g=Wn({width:0,height:0},{width:a,height:p}),v=t.left,x=t.top,h=t.left+t.width,f=t.top+t.height;return e.includes("w")&&(v=Math.min(h-g.width,Math.max(8,v+r))),e.includes("e")&&(h=Math.max(v+g.width,Math.min(a-8,h+r))),e.includes("n")&&(x=Math.min(f-g.height,Math.max(8,x+l))),e.includes("s")&&(f=Math.max(x+g.height,Math.min(p-8,f+l))),{left:v,top:x,right:a-h,width:h-v,height:f-x}}function Ya(t,e,r,l){let s=new Set(l);for(let a=Math.max(0,Math.min(e,r));a<=Math.min(t.length-1,Math.max(e,r));a+=1)s.add(t[a]);return s}function hn(t){return(t?.kind==="emoji"||t?.kind==="preset")&&typeof t.value=="string"&&t.value.trim()?{kind:"emoji",value:t.value.trim().slice(0,32)}:t?.kind==="image"&&typeof t.value=="string"&&t.value.length<=28e5&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(t.value)?{kind:"image",value:t.value}:{kind:"default",value:""}}function Jr(t){let e=t!==null&&typeof t=="object"?t:{},r=typeof e.filter=="string"?e.filter:"all",l=r==="all"||r==="present"||la.includes(r)||/^custom-[a-z0-9-]{1,80}$/.test(r);return{collapsed:e.collapsed===!0,filter:l?r:"all",filterMode:e.filterMode==="directories"||e.organizerMode==="directory"?"directories":"categories",directory:typeof e.directory=="string"?e.directory.slice(0,4096):null,right:Number.isFinite(e.right)?e.right:null,top:Number.isFinite(e.top)?e.top:null,size:Number.isFinite(e.size?.width)&&e.size.width>0&&Number.isFinite(e.size?.height)&&e.size.height>0?{width:Math.min(1e4,Math.round(e.size.width)),height:Math.min(1e4,Math.round(e.size.height))}:null,showTime:e.showTime!==!1,showClock:e.showClock===!0,showWeather:e.showWeather===!0,language:e.language==="zh"||e.language==="en"?e.language:"auto",themeMode:e.themeMode==="light"||e.themeMode==="dark"?e.themeMode:"auto",glassStyle:e.glassStyle==="frosted"?"frosted":"liquid",avatar:hn(e.avatar)}}function ja(t,e){return!e||!t?.target||typeof t.composedPath=="function"&&t.composedPath().includes(e)?!1:!e.contains(t.target)}function Ka(t){return new Promise((e,r)=>{if(!t||!On.includes(t.type)){r(new Error("imageInvalid"));return}if(t.size>2097152){r(new Error("imageTooLarge"));return}let l=new FileReader;l.onerror=()=>r(new Error("imageInvalid")),l.onload=()=>{let s=hn({kind:"image",value:l.result});if(s.kind!=="image"){r(new Error("imageInvalid"));return}let a=new Image;a.onerror=()=>r(new Error("imageInvalid")),a.onload=()=>{!a.naturalWidth||!a.naturalHeight?r(new Error("imageInvalid")):e(s)},a.src=s.value},l.readAsDataURL(t)})}function Ja(t,e){return t===0?{emoji:e?"\u2600\uFE0F":"\u{1F319}",key:"clear"}:t===1||t===2?{emoji:e?"\u{1F324}\uFE0F":"\u2601\uFE0F",key:"partly"}:t===3?{emoji:"\u2601\uFE0F",key:"cloudy"}:[45,48].includes(t)?{emoji:"\u{1F32B}\uFE0F",key:"fog"}:[51,53,55].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"drizzle"}:[56,57,66,67].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"freezing"}:[61,63,65].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"rain"}:[71,73,75,77,85,86].includes(t)?{emoji:"\u{1F328}\uFE0F",key:"snow"}:[80,81,82].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"showers"}:[95,96,97,99].includes(t)?{emoji:"\u26C8\uFE0F",key:"thunder"}:{emoji:"\u2014",key:"unknown"}}function Za(t,e){return new Intl.DateTimeFormat(e==="zh"?"zh-CN":"en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(t))}function _n(){return{categories:{names:[],hidden:[],order:[],custom:[]},directories:{extra:[],disabled:[],names:[],order:[]}}}function ha(t,e){if(!e||e.key==="all")return!0;if(e.key==="present")return t.origin==="present";if(!e.custom)return t.kind===e.key;let r=String(t.ext||t.name?.split(".").pop()||"").toLowerCase();return(!e.custom.extensions.length||e.custom.extensions.includes(r))&&(!e.custom.contains||String(t.name||"").toLowerCase().includes(e.custom.contains.toLowerCase()))}function Xn(t,e){if(!e)return!0;let r=a=>String(a||"").replace(/\\/g,"/").replace(/\/+$/,"")||"/",l=r(t.path),s=r(e);return(/^[A-Za-z]:/.test(s)||s.startsWith("//"))&&(l=l.toLowerCase(),s=s.toLowerCase()),s==="/"?l.startsWith("/"):l===s||l.startsWith(`${s}/`)}function fa(t,e,r,l=!1){let s=e?.categories||_n().categories,a=new Map(s.names.map(g=>[g.id,g.label])),p=new Map(s.order.map((g,v)=>[g,v]));return["all","present",...la].map(g=>({key:g,label:a.get(g)||hr(r,g==="all"?"filter.all":g==="present"?"filter.present":`kind.${g}`)})).concat(s.custom.map(g=>({key:g.id,label:a.get(g.id)||g.name,custom:g}))).map((g,v)=>({...g,defaultRank:v,count:t.filter(x=>ha(x,g)).length})).filter(g=>l||!s.hidden.includes(g.key)&&(g.count>0||g.key==="all"||g.custom)).sort((g,v)=>(p.get(g.key)??1e3+g.defaultRank)-(p.get(v.key)??1e3+v.defaultRank))}function pa(t,e,r){let l=[...t],s=l.indexOf(e),a=s+r;return s>=0&&a>=0&&a<l.length&&([l[s],l[a]]=[l[a],l[s]]),l}var vr=require("react");var Wt=require("react");var En=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function tn(t,e){let r=[],l=0,s=0;for(let a=0;a<t.length;a++){let p=t[a];p==="("?l++:p===")"?l--:p===e&&l===0&&(r.push(t.slice(s,a)),s=a+1)}return r.push(t.slice(s)),r.map(a=>a.trim()).filter(Boolean)}var zn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function fn(t,e){if(!t)return e/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return r?e*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(t)?zn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function ba(t,e,r){let[l,s,a,p]=tn(t," ");return p?[l==="right"?e-fn(s,e):fn(s,e),a==="bottom"?r-fn(p,r):fn(p,r)]:((l==="top"||l==="bottom"||s==="left"||s==="right")&&([l,s]=[s,l]),[fn(l,e),fn(s,r)])}var Qa=new WeakMap;function pn(t,e=""){let r=Qa.get(t);if(r&&r.key===e)return r.ok;let l=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let a=s.getContext("2d",{willReadFrequently:!0});a&&(a.drawImage(t,0,0,1,1),a.getImageData(0,0,1,1),l=!0)}catch{}return Qa.set(t,{key:e,ok:l}),l}var ga=new WeakMap;function xa(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let r=ga.get(t);if(!r){let l=r=new Set;ga.set(t,l),t.addEventListener("load",()=>{ga.delete(t),l.forEach(s=>s())},{once:!0})}return r.add(e),!1}var is=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Vn=new Map;function io(t){let e=Vn.get(t);return e||(Vn.size>200&&Vn.clear(),e=new Image,is(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Vn.set(t,e)),e}function eo(t,e,r,l,s,a,p){let g=p.objectFit,v=s.w,x=s.h;if(g!=="fill"){let T=Math.min(s.w/r,s.h/l),A=g==="cover"?Math.max(s.w/r,s.h/l):g==="none"?1:g==="scale-down"?Math.min(1,T):T;v=r*A,x=l*A}let[h,f]=ba(p.objectPosition,s.w-v,s.h-x),y=a>0||v>s.w+.5||x>s.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,a),t.clip()),t.drawImage(e,s.x+h,s.y+f,v,x),y&&t.restore()}var to=new WeakMap,ro=!1;function ls(t,e,r,l,s,a){if(ro)return;let p=`${r}|${a}|${Math.round(l.w)}x${Math.round(l.h)}`,g=to.get(e);if(!g||g.key!==p){let v=e.cloneNode(!0),x=[e,...e.querySelectorAll("*")],h=[v,...v.querySelectorAll("*")];x.forEach((y,T)=>{let A=getComputedStyle(y),F=h[T];F.removeAttribute("class"),F.style.fill=A.fill,F.style.stroke=A.stroke,F.style.animation="none"}),v.setAttribute("xmlns","http://www.w3.org/2000/svg"),v.setAttribute("width",String(l.w)),v.setAttribute("height",String(l.h)),v.style.color=r;let f=new Image;f.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(v))}`,g={key:p,image:f},to.set(e,g)}xa(g.image,s)&&(pn(g.image)?t.drawImage(g.image,l.x,l.y,l.w,l.h):ro=!0)}function no(t,e){let r=[];for(let l of t){let s=tn(l," "),a=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)a.unshift(s.pop());if(!s.length)continue;let p=s.join(" ").replace(/currentcolor/gi,e);a.length||r.push({color:p,at:null,px:!1});for(let g of a)r.push({color:p,at:parseFloat(g),px:g.endsWith("px")})}return r.length>1?r:null}function ds(t,e){let r=/^url\((['"]?)(.*)\1\)$/.exec(t);if(r)return{kind:"url",src:r[2]};let l=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!l)return null;let s=!!l[1],a=tn(l[3],","),p=a[0]??"",g=p.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),v=g===""&&p!=="";if(l[2]==="linear"){let A=Math.PI,F="",j=v;if(/^to\s/.test(g)){let L=/top/.test(g)?"t":/bottom/.test(g)?"b":"",N=/left/.test(g)?"l":/right/.test(g)?"r":"";L&&N?F=L+N:A={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[L||N]??Math.PI,j=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(g)){let L=parseFloat(g);A=g.endsWith("turn")?L*Math.PI*2:g.endsWith("grad")?L*Math.PI/200:g.endsWith("rad")?L:L*Math.PI/180,j=!0}let U=no(j?a.slice(1):a,e);return U&&{kind:"linear",repeating:s,stops:U,angle:A,corner:F}}let x=v||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(g),[h="",f="center"]=x?g.split(/\s*\bat\s+/):[],y=h.match(/-?[\d.]+(px|%)/g)??[],T=no(x?a.slice(1):a,e);return T&&{kind:"radial",repeating:s,stops:T,circle:/circle/.test(h)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(h)?.[0]??"farthest-corner",size:y,at:f}}var qn=new Map;function cs(t){let e=t.backgroundImage,r=/currentcolor/i.test(e)?`${e}|${t.color}`:e,l=qn.get(r);return l||(qn.size>300&&qn.clear(),l=tn(e,",").map(s=>ds(s,t.color)),qn.set(r,l)),l}function ao(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return r?`${r[1]} / 0)`:t}function oo(t,e,r,l=1){let s=t.map(h=>h.at===null?null:h.px?h.at/Math.max(e,1e-6):h.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let h=1;h<s.length;h++){if(s[h]===null){let f=h;for(;s[f]===null;)f++;let y=s[h-1],T=Math.max(s[f],y);for(let A=h;A<f;A++)s[A]=y+(T-y)*(A-h+1)/(f-h+1)}s[h]=Math.max(s[h],s[h-1])}let a=[];t.forEach((h,f)=>{let y=s[f],T=t[f-1],A=t[f+1],F=!En(h.color),j=F&&!!T&&En(T.color),U=F&&!!A&&En(A.color);j&&a.push([y,ao(T.color)]),U&&a.push([y,ao(A.color)]),!j&&!U&&a.push([y,h.color])});let p=a[0][0],g=a[a.length-1][0],v=g-p;if(r&&v>1e-4){let h=Math.floor(-p/v),f=Math.ceil((l-p)/v)-h;if(f>200)return null;let y=a;a=[];for(let T=h;T<h+f;T++)for(let[A,F]of y)a.push([A+T*v,F]);p+=h*v,g=p+f*v}let x=Math.max(g-p,.02/Math.max(e,1e-6));return{from:p,to:p+x,stops:a.map(([h,f])=>[Math.min(1,Math.max(0,(h-p)/x)),f])}}function us(t,e,r,l){if(e.kind==="linear"){let A=e.angle;if(e.corner){let J=Math.atan2(l,r);A={tr:J,br:Math.PI-J,bl:Math.PI+J,tl:-J}[e.corner]??J}let F=Math.sin(A),j=Math.cos(A),U=Math.abs(r*F)+Math.abs(l*j),L=oo(e.stops,U,e.repeating);if(!L)return;let N=J=>r/2+F*U*(J-.5),ae=J=>l/2-j*U*(J-.5),z=t.createLinearGradient(N(L.from),ae(L.from),N(L.to),ae(L.to));for(let[J,re]of L.stops)z.addColorStop(J,re);t.fillStyle=z,t.fillRect(0,0,r,l);return}let[s,a]=ba(e.at,r,l),p=[Math.abs(s),Math.abs(r-s)],g=[Math.abs(a),Math.abs(l-a)],v=e.extent.startsWith("closest")?Math.min:Math.max,x=v(...p),h=v(...g);if(e.size.length?(x=zn(e.size[0],r),h=e.size[1]?zn(e.size[1],l):x):e.circle?x=h=e.extent.endsWith("corner")?Math.hypot(x,h):v(x,h):e.extent.endsWith("corner")&&(x*=Math.SQRT2,h*=Math.SQRT2),x<.01||h<.01)return;let f=oo(e.stops,x,e.repeating,Math.hypot(Math.max(...p)/x,Math.max(...g)/h));if(!f)return;let y=Math.max(0,x*f.from),T=t.createRadialGradient(0,0,y,0,0,Math.max(x*f.to,y+.001));for(let[A,F]of f.stops)T.addColorStop(A,F);t.save(),t.translate(s,a),t.scale(1,h/x),t.fillStyle=T,t.fillRect(-s,-a*x/h,r,l*x/h),t.restore()}function hs(t,e,r,l,s){let a=cs(e),p=tn(e.backgroundSize,","),g=tn(e.backgroundPosition,","),v=tn(e.backgroundRepeat,",");for(let x=a.length-1;x>=0;x--){let h=a[x];if(!h)continue;let f=null,y=r.w,T=r.h;if(h.kind==="url"){if(f=io(h.src),!xa(f,s)||!pn(f))continue;y=f.naturalWidth,T=f.naturalHeight}let A=p[x%p.length]??"auto";if(A==="cover"||A==="contain"){let R=(A==="cover"?Math.max:Math.min)(r.w/y,r.h/T);y*=R,T*=R}else{let[R="auto",E="auto"]=tn(A," "),W=y/T;R!=="auto"&&(y=zn(R,r.w)),E!=="auto"&&(T=zn(E,r.h)),f&&R!=="auto"&&E==="auto"&&(T=y/W),f&&R==="auto"&&E!=="auto"&&(y=T*W)}if(!(y>=.5&&T>=.5))continue;let[F,j]=ba(g[x%g.length]??"0% 0%",r.w-y,r.h-T),U=v[x%v.length]??"repeat",[L,N=L]=U.split(" "),ae=U!=="repeat-y"&&L!=="no-repeat",z=U!=="repeat-x"&&N!=="no-repeat",J=r.x+F,re=r.y+j,I=ae?Math.floor((l.x-J)/y):0,me=ae?Math.floor((l.x+l.w-J-.01)/y):0,Be=z?Math.floor((l.y-re)/T):0,b=z?Math.floor((l.y+l.h-re-.01)/T):0;if(!((me-I+1)*(b-Be+1)>400))try{for(let R=Be;R<=b;R++)for(let E=I;E<=me;E++)t.save(),t.translate(J+E*y,re+R*T),f?t.drawImage(f,0,0,y,T):us(t,h,y,T),t.restore()}catch{t.restore()}}}function fs(t,e,r,l,s,a,p,g){let v=e.textContent??"",x=v.replace(/\s+/g," ").trim();if(!x)return;g.selectNodeContents(e);let h=[...g.getClientRects()].filter(N=>N.width>.5);if(!h.some(p))return;let f=r.textTransform;f==="uppercase"?x=x.toLocaleUpperCase(a):f==="lowercase"?x=x.toLocaleLowerCase(a):f==="capitalize"&&(x=x.replace(/(^|\s)(\S)/g,(N,ae,z)=>ae+z.toUpperCase()));let y=r.direction==="rtl";t.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=r.letterSpacing==="normal"?"0px":r.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=r.color,t.textBaseline="alphabetic";let T=t.measureText("Hg\xC4\xB0\xC5\x9F"),A=T.fontBoundingBoxAscent,F=T.fontBoundingBoxDescent,j=t.measureText(" ").width,U=x.split(" "),L=0;h.forEach((N,ae)=>{let z="";if(ae===h.length-1)z=U.slice(L).join(" ");else for(;L<U.length;){let I=z?`${z} ${U[L]}`:U[L];if(z&&t.measureText(I).width>N.width+1)break;z=I,L++}if(!z||!p(N))return;let J=ae===0&&!y&&/^\s/.test(v)&&N.width-t.measureText(z).width>j*.5?j:0,re=N.top-s+(N.height-(A+F))/2+A;t.fillText(z,N.left-l+J,re)})}var Zr;function ps(t,e,r,l){let s=t.getTransform(),a=s.a,p=s.d,g=Math.max(0,Math.floor(e.x*a+s.e)),v=Math.max(0,Math.floor(e.y*p+s.f)),x=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a+s.e))-g,h=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*p+s.f))-v;if(x<1||h<1)return;let f=Math.ceil(l*a*3);Zr??=document.createElement("canvas"),Zr.width=x+2*f,Zr.height=h+2*f;let y=Zr.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,g,v,x,h,f,f,x,h),y.drawImage(Zr,f,f,1,h,0,f,f,h),y.drawImage(Zr,f+x-1,f,1,h,f+x,f,f,h),y.drawImage(Zr,0,f,x+2*f,1,0,0,x+2*f,f),y.drawImage(Zr,0,f+h-1,x+2*f,1,0,f+h,x+2*f,f),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,r),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(g,v,x,h),t.filter=`blur(${l*a}px)`,t.drawImage(Zr,g-f,v-f),t.restore())}function gs(t,e){let r=t.position!=="static",l=(r||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return l?[l<0?0:3,l]:[r||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ms(t,e){if(!t||t==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(r){let F=new Path2D;return F.addPath(new Path2D(r[1]),new DOMMatrix().translate(e.x,e.y)),F}let l=/^inset\((.*)\)$/s.exec(t);if(!l)return null;let[s,a=""]=l[1].split(/\s+round\s+/),p=(F,j)=>F.endsWith("%")?parseFloat(F)/100*j:parseFloat(F)||0,g=s.trim().split(/\s+/),v=p(g[0],e.h),x=p(g[1]??g[0],e.w),h=p(g[2]??g[0],e.h),f=p(g[3]??g[1]??g[0],e.w),y=Math.max(0,e.w-f-x),T=Math.max(0,e.h-v-h),A=new Path2D;return A.roundRect(e.x+f,e.y+v,y,T,Math.min(a?p(a.trim().split(/\s+/)[0],Math.min(y,T)):0,y/2,T/2)),A}var so=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,ma;function bs(t){if(ma?.of===t)return ma.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return ma={of:t,is:e},e}function wa(t,e,r){let{origin:l,region:s,pinnedIn:a,skip:p,onStale:g,cacheKey:v=document.documentElement.className,found:x}=r,h=l.left,f=l.top,y=[],T=L=>!s||L.right>s.left&&L.left<s.right&&L.bottom>s.top&&L.top<s.bottom,A=bs(document.documentElement.lang),F=document.createRange(),j=(L,N,ae=!1,z=getComputedStyle(L),J)=>{if(p?.(L)||z.display==="none"||z.visibility==="hidden")return;let re=N*Number(z.opacity);if(re<.01)return;if(!ae&&L!==e&&(z.position==="fixed"||z.position==="sticky")){y.push({element:L,opacity:N}),x?.pinned.push(L);return}let I=()=>{let R=/flex|grid/.test(z.display),E=[];for(let W of L.childNodes){if(!(W instanceof Element)){E.push({node:W,childStyle:null,layer:1,z:0});continue}let q=getComputedStyle(W),ce;if(q.position!=="fixed"&&q.position!=="sticky"&&q.display!=="contents"&&(ce=W.getBoundingClientRect(),so(ce)||!T(ce)))continue;let[_,Q]=gs(q,R);E.push({node:W,childStyle:q,layer:_,z:Q,rect:ce})}E.sort((W,q)=>W.layer-q.layer||W.z-q.z);for(let{node:W,childStyle:q,rect:ce}of E)q?j(W,re,!1,q,ce):W.nodeType===Node.TEXT_NODE&&(t.globalAlpha=re,fs(t,W,z,h,f,A,T,F))};if(z.display==="contents"){I();return}let me=J??L.getBoundingClientRect();if(so(me)||!T(me))return;if(x){if(ae)x.touched=!0;else if(!x.loose){let R=L.style;x.loose=z.animationName!=="none"||z.backgroundImage!=="none"&&z.backgroundAttachment.includes("fixed")||!!R&&!!(R.transform||R.translate||R.rotate||R.scale)}}let Be={x:me.left-h,y:me.top-f,w:me.width,h:me.height},b=ms(z.clipPath,Be);b&&(t.save(),t.clip(b));try{U(L,z,me,Be,re,I)}finally{b&&t.restore()}},U=(L,N,ae,z,J,re)=>{let I=Math.min(parseFloat(N.borderTopLeftRadius)||0,ae.width/2,ae.height/2),me=/blur\(([\d.]+)px\)/.exec(N.backdropFilter);me&&ps(t,z,I,Number(me[1])),t.globalAlpha=J;let Be=N.backgroundClip!=="text";if(Be&&En(N.backgroundColor)&&(t.beginPath(),t.roundRect(z.x,z.y,z.w,z.h,I),t.fillStyle=N.backgroundColor,t.fill()),Be&&N.backgroundImage!=="none"){let E={...z};s&&(E.x=Math.max(z.x,s.left-h),E.y=Math.max(z.y,s.top-f),E.w=Math.min(z.x+z.w,s.right-h)-E.x,E.h=Math.min(z.y+z.h,s.bottom-f)-E.y);let W=N.backgroundAttachment.includes("fixed")?{x:-h,y:-f,w:innerWidth,h:innerHeight}:z;t.save(),t.beginPath(),t.roundRect(z.x,z.y,z.w,z.h,I),t.clip(),hs(t,N,W,E,g),t.restore()}let b=parseFloat(N.borderTopWidth)||0;if(b>0&&N.borderTopStyle!=="none"&&En(N.borderTopColor)&&(t.beginPath(),t.roundRect(z.x+b/2,z.y+b/2,z.w-b,z.h-b,Math.max(0,I-b/2)),t.lineWidth=b,t.strokeStyle=N.borderTopColor,t.setLineDash(N.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),L instanceof SVGSVGElement){ls(t,L,N.color,z,g,v);return}if(L instanceof HTMLCanvasElement){L.width&&L.height&&pn(L)&&t.drawImage(L,z.x,z.y,z.w,z.h);return}if(L instanceof HTMLImageElement){let E=L.currentSrc||L.src;if(!E)return;let W=L.complete&&L.naturalWidth&&pn(L,E)?L:io(E);xa(W,g)&&pn(W,E)&&eo(t,W,W.naturalWidth,W.naturalHeight,z,I,N);return}if(L instanceof HTMLVideoElement){L.readyState>=2&&L.videoWidth&&pn(L,L.currentSrc)&&eo(t,L,L.videoWidth,L.videoHeight,z,I,N);return}let R=L!==e&&N.overflow!=="visible"&&L!==document.body&&L!==document.documentElement;R&&(t.save(),t.beginPath(),t.roundRect(z.x,z.y,z.w,z.h,I),t.clip()),re(),R&&t.restore()};j(e,1);for(let L=0;L<y.length;L++){if(a){let N=y[L].element.getBoundingClientRect();if(!(N.right>a.left&&N.left<a.right&&N.bottom>a.top&&N.top<a.bottom))continue}j(y[L].element,y[L].opacity,!0)}t.globalAlpha=1}function Yn(t,e,r,l,s){wa(t,e,{...s,origin:r,region:{left:r.left-l,top:r.top-l,right:r.left+r.width+l,bottom:r.top+r.height+l}})}function Ut(t,e,{omega:r,zeta:l},s){let a=t.x-e;if(l>.9995){let v=t.v+r*a,x=Math.exp(-r*s);t.x=e+(a+v*s)*x,t.v=(t.v-r*v*s)*x}else{let v=r*Math.sqrt(1-l*l),x=(t.v+l*r*a)/v,h=Math.exp(-l*r*s),f=Math.cos(v*s),y=Math.sin(v*s),T=(a*f+x*y)*h;t.x=e+T,t.v=h*v*(x*f-a*y)-l*r*T}let p=Math.max(1,Math.abs(e)),g=Math.abs(t.x-e)<5e-4*p&&Math.abs(t.v)<.005*p;return g&&(t.x=e,t.v=0),!g}var Ln={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},_e={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},va={...Ln,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},xs={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},lo={...Ln,stack:3.5,hold:.5},wi={...va,stack:lo.stack,hold:lo.hold},He={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},fr={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},at={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Wr={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function ya(t){return Wr.on?Math.min(Math.max(Wr.reach*t,Wr.reachMin),Math.max(Wr.reachMin,Wr.reachMax)):0}var Hr={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},Rn=new WeakSet;var ho=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function co(t,e,r=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*r/e+1)):0}var Xe=(t,e,r)=>t+(e-t)*r,fe=(t,e=0,r=1)=>Math.max(e,Math.min(r,t)),Gr=(t,e,r)=>{let l=fe((r-t)/(e-t));return l*l*(3-2*l)},an=(t,e,r)=>[Xe(t[0],e[0],r),Xe(t[1],e[1],r),Xe(t[2],e[2],r)],fo=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,ws=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Kn(t){for(let e=t;e;e=e.parentElement){let r=getComputedStyle(e).backgroundColor;if(ws(r))return r}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var gn=120,uo=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],vs=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ys=`#version 300 es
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
`;function ks(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let r=(o,i)=>{let S=e.createShader(o);return S?(e.shaderSource(S,i),e.compileShader(S),S):null},l=r(e.VERTEX_SHADER,vs),s=r(e.FRAGMENT_SHADER,ys),a=e.createProgram();if(!l||!s||!a)return null;if(e.attachShader(a,l),e.attachShader(a,s),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)){for(let o of[l,s])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let p=e.getAttribLocation(a,"a");e.enableVertexAttribArray(p),e.vertexAttribPointer(p,2,e.FLOAT,!1,0,0);let g=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},v=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},x=o=>{let i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),v(o),o&&e.generateMipmap(e.TEXTURE_2D),i},h=g(),f=(o,i,S,M)=>{let u=i.width,k=i.height;if(!o.tex||o.w!==u||o.h!==k?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),v(S),e.texStorage2D(e.TEXTURE_2D,S?Math.floor(Math.log2(Math.max(u,k)))+1:1,e.RGBA8,u,k),o.w=u,o.h=k,M=null):e.bindTexture(e.TEXTURE_2D,o.tex),M&&h.ctx){let C=Math.min(u,Math.max(h.canvas.width,M.w)),H=Math.min(k,Math.max(h.canvas.height,M.h));(h.canvas.width!==C||h.canvas.height!==H)&&(h.canvas.width=C,h.canvas.height=H),M={x:Math.min(M.x,u-C),y:Math.min(M.y,k-H),w:C,h:H};let O=h.ctx;O.globalCompositeOperation="copy",O.imageSmoothingEnabled=!1,O.drawImage(i,M.x,M.y,M.w,M.h,0,0,M.w,M.h),e.texSubImage2D(e.TEXTURE_2D,0,M.x,k-M.y-M.h,e.RGBA,e.UNSIGNED_BYTE,h.canvas)}else M=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,i);return S&&e.generateMipmap(e.TEXTURE_2D),M??null},y=g(),T=g();if(!y.ctx||!T.ctx)return null;let A=12,F=new Map,j=0,U=(o,i)=>{let S=g();return S.canvas.width=o,S.canvas.height=i,S},L=(o,i,S,M)=>{let u=`${o}x${i}|${S}x${M}`,k=F.get(u);if(!k){if(F.size>=A){let C="",H=1/0;for(let[Y,D]of F)D.used<H&&([C,H]=[Y,D.used]);let O=F.get(C);for(let Y of O?[O.back,O.front]:[])Y&&(Y.canvas.width=Y.canvas.height=0);F.delete(C)}F.set(u,k={back:U(o,i),front:null,used:0})}return S&&!k.front&&(k.front=U(S,M)),k.used=++j,k},N={most:2},ae=(o,i)=>{let S=o.refraction;if(!S||o.blob?.material||fe(S.blurMix??1)<1)return 0;let M=Math.max(0,S.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*i;return M>0?fe(Math.floor(Math.log2(M*.8)-.5),0,N.most):0},z=new Map,J=g();if(!J.ctx)return null;let re=[],I=new Map,me=.5,Be=400,b=2e3,R=!1,E=!1,W={back:x(!0),front:x(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,W.front),e.activeTexture(e.TEXTURE0);let q=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(a,"uBack"),0),e.uniform1i(e.getUniformLocation(a,"uFront"),1),e.uniform1i(e.getUniformLocation(a,"uAround"),2);let ce={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(a,"uFrostPic"),3);let _=e.getUniformLocation(a,"uFrostPass"),Q=0,$={tex:null,fbo:null,w:0,h:0,broken:!1},ue=(o,i)=>{if($.broken)return!1;if($.tex&&$.w>=o&&$.h>=i)return!0;let S=Math.max($.w,o),M=Math.max($.h,i);return $.tex&&e.deleteTexture($.tex),$.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,$.tex),v(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,S,M),$.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,$.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,$.tex,0),$.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),$.w=S,$.h=M,!$.broken},dt=new Map,Dt=o=>(dt.has(o)||dt.set(o,e.getUniformLocation(a,o)),dt.get(o)??null),je=[],Ee=[],Re=[],B=(o,i,S,M,u)=>{Ee.push(o),Re.push(S===void 0?1:M===void 0?2:u===void 0?3:4),je.push(i,S??0,M??0,u??0)},Jt=new Map,ot=()=>{for(let o=0;o<Ee.length;o++){let i=o*4,S=je[i],M=je[i+1],u=je[i+2],k=je[i+3],C=Jt.get(Ee[o]);if(C&&C[0]===S&&C[1]===M&&C[2]===u&&C[3]===k)continue;C?[C[0],C[1],C[2],C[3]]=[S,M,u,k]:Jt.set(Ee[o],C=[S,M,u,k]);let H=Dt(Ee[o]);Re[o]===1?e.uniform1f(H,S):Re[o]===2?e.uniform2f(H,S,M):Re[o]===3?e.uniform3f(H,S,M,u):e.uniform4f(H,S,M,u,k)}},gr=new WeakMap,Tt=new Set,yr=window.matchMedia("(prefers-reduced-motion: reduce)"),_t=!1,mr=document.createElement("canvas");mr.width=mr.height=1;let G=mr.getContext("2d",{willReadFrequently:!0}),Xt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,bt=new Map,or=o=>{if(!G)return[1,1,1,1];let i=Xt.test(o)&&!/currentcolor/i.test(o),S=i?bt.get(o):void 0;if(S)return[S[0],S[1],S[2],S[3]];let M=document.createElement("span");M.style.color=o,document.body.appendChild(M);let u=getComputedStyle(M).color;M.remove(),G.clearRect(0,0,1,1),G.fillStyle=u,G.fillRect(0,0,1,1);let[k,C,H,O]=G.getImageData(0,0,1,1).data;return i&&(bt.size>400&&bt.clear(),bt.set(o,[k/255,C/255,H/255,O/255])),[k/255,C/255,H/255,O/255]},Me={x:0,y:0,active:!1,moved:!1,mix:0},De={x:0,y:0,over:null,id:-1},Te=new Map,V=!1,he=o=>o.canvas.parentElement,oe=o=>!!o.blob&&Math.abs(De.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(De.y-(o.sy+o.blob.y))<=o.blob.hy,pe=(o,i)=>{if((Math.abs(De.x-i.sx)>i.hx||Math.abs(De.y-i.sy)>i.hy)&&!oe(i))return!1;if(i.free)return!0;let S=he(o);return!!S&&De.over instanceof Node&&S.contains(De.over)&&!S.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ne=o=>{let i=he(o);for(let[S,M]of Te){let u=he(S);if(S!==o&&!M.free&&S.visible&&i&&u&&u!==i&&i.contains(u)&&pe(S,M))return!1}return!0},Ke=(o,i,S)=>{let M=Te.get(o);if(!M)return!1;let u=M.press||M.key,k=He.on&&u?He.press:0;if(S){let C=M.glow.x!==k;return M.glow.x=k,M.glow.v=0,C}return Ut(M.glow,k,u?{omega:2*Math.PI/Math.max(He.rise,.01),zeta:fe(1-He.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(He.fade,.01),zeta:1},i)},Je=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",$e=new Map,st=(o,i=!1)=>{if(i)return{...st(o),...xs};if(o<=0)return Ln;if(o>=1)return va;let S={...Ln};for(let M of Object.keys(S))S[M]=Xe(Ln[M],va[M],o);return S},tt=(o,i,S,M,u,k=!1,C=!1)=>{let H=he(o);if(!H)return null;let O=$e.get(o);O||$e.set(o,O={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let Y=H.getBoundingClientRect();O.glow.x<.08&&(O.spread.x=O.spread.v=0),O.x=i===void 0?0:fe(i-(Y.left+Y.width/2),-Y.width/2,Y.width/2),O.y=S===void 0?0:fe(S-(Y.top+Y.height/2),-Y.height/2,Y.height/2),O.choice=!!M,O.halo=k,O.brief=C,O.height=(M??u??H).offsetHeight,O.small=M?0:1-Gr(2,2.4,(u??H).offsetWidth/Math.max(O.height,1));let D=st(O.small,O.brief);return O.level=Math.min(Math.max(O.glow.x,0)+(M?D.select:1),D.stack),O.hold=D.hold,K(),O},Ct=(o,i,S)=>{let M=$e.get(o);if(!M)return!1;if(S){let Y=M.glow.x!==0;return M.glow.x=M.glow.v=M.spread.x=M.spread.v=M.hold=0,Y}let u=M.by!==-1||M.key||M.hold>0,k=M.hold>0;M.hold=Math.max(0,M.hold-i);let C=st(M.small,M.brief),H=Ut(M.glow,u?M.level:0,{omega:u?C.riseSpeed:C.fadeSpeed,zeta:1},i),O=Ut(M.spread,u||M.glow.x>.004?1:0,{omega:C.spreadSpeed,zeta:1},i);return k||H||O&&M.glow.x>.004},Ft=o=>{let i=$e.get(o);if(!i||i.glow.x<=.004)return;let S=st(i.small,i.brief),M=Math.max(.5,o.grow??1),u=fe(i.spread.x),k=i.choice?S.selectReach+S.selectSpread*u:S.reach+S.spread*u;return{x:i.x/M,y:i.y/M,r:i.height*k,amount:Math.max(0,i.glow.x)*S.amount,blob:1,halo:i.halo?{around:"body",amount:S.halo}:void 0}},xt=new Map,Ce=o=>{let i=xt.get(o);return i||xt.set(o,i={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),i},ct=(o,i)=>{let S=o.getBoundingClientRect();return{x:S.left+S.width/2-i.x.x,y:S.top+S.height/2-i.y.x}},ut=(o,i)=>{i.by=null,o.held=!1},Et=(o,i,S)=>{let M=xt.get(o);if(!M&&o.grow===void 0)return!1;let u=he(o);if(!u)return!1;let k=M??Ce(o);k.by&&(o.pull!==!0||!at.on)&&ut(o,k);let C=1,H=1,O=!1;if(S)k.x.x=k.x.v=k.y.x=k.y.v=k.driftX=k.driftY=0;else if(k.by||k.x.x!==0||k.y.x!==0||k.x.v!==0||k.y.v!==0||k.driftX!==0||k.driftY!==0){let Pt=Math.max(u.offsetWidth,1),Ve=Math.max(u.offsetHeight,1),it=Math.max(Pt,Ve),qe=it<=at.smallUntil,Se=0,ft=0,le=k.by;if(le){let xe=ct(u,k),kt=qe?le.nowX-le.x-(xe.x-le.cx):le.nowX-fe(le.nowX,xe.x-Pt/2,xe.x+Pt/2),ke=qe?le.nowY-le.y-(xe.y-le.cy):le.nowY-fe(le.nowY,xe.y-Ve/2,xe.y+Ve/2),Ye=qe?at.smallReach+at.smallReachPerPx*it:Math.min(at.reachMax,at.reach+at.reachPerPx*it);Se=co(kt,Ye,at.resistance),ft=co(ke,Ye,at.resistance),i>0&&(k.driftX+=((xe.x-le.lastX)/i-k.driftX)*Math.min(1,i*at.driftIn),k.driftY+=((xe.y-le.lastY)/i-k.driftY)*Math.min(1,i*at.driftIn)),le.lastX=xe.x,le.lastY=xe.y}else k.driftX=Math.abs(k.driftX)<1?0:k.driftX*Math.exp(-i*at.driftOut),k.driftY=Math.abs(k.driftY)<1?0:k.driftY*Math.exp(-i*at.driftOut);let Ze=le?{omega:2*Math.PI/(at.follow+at.followPerPx*le.size),zeta:1}:{omega:2*Math.PI/at.release,zeta:1-at.releaseBounce},qt=Ut(k.x,Se,Ze,i),yt=Ut(k.y,ft,Ze,i),tr=qe?at.smallStretchMax:at.stretchMax,we=(xe,kt,ke)=>Math.min(tr,at.stretch*Math.abs(xe.x)/kt+at.stretchPerSpeed*Math.abs(xe.v)+at.stretchPerDrift*Math.abs(ke)),ir=we(k.x,Pt,k.driftX),At=we(k.y,Ve,k.driftY);C=(1+ir)/Math.sqrt(1+At),H=(1+At)/Math.sqrt(1+ir),O=!!le||qt||yt||k.driftX!==0||k.driftY!==0}let Y=Math.abs(k.x.x)>.01||Math.abs(k.y.x)>.01,D=`${k.x.x.toFixed(3)}px`,ge=`${k.y.x.toFixed(3)}px`,se=Y?k.own?`calc(${k.own[0]} + ${D}) calc(${k.own[1]??"0px"} + ${ge})`:`${D} ${ge}`:"",ee=o.grow??1,Fe=Math.abs(C-1)<1e-4&&Math.abs(H-1)<1e-4,nt=Fe?ee===1?"":ee.toFixed(4):`${(ee*C).toFixed(5)} ${(ee*H).toFixed(5)}`;(se!==k.moved||nt!==k.scaled)&&(O=!0),se!==k.moved&&(u.style.translate=k.moved=se),nt!==k.scaled&&(u.style.scale=k.scaled=nt);let ie=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ie.x=Y?k.x.x:0,ie.y=Y?k.y.x:0,ie.sx=Fe?1:C,ie.sy=Fe?1:H,O},de=o=>{let i=Me.x-o.screenX,S=Me.y-o.screenY,M=Math.hypot(i,S),u=o.cursorLight?Me.mix:0;return{aim:u>0&&M>.5?Math.round(Math.atan2(S,i)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:u}},kr=(o,i)=>{let S=He.on&&i.pointerLight!==!1?fe(o.glow.x):0;if(S<=0)return null;let M=.2126*i.surface[0]+.7152*i.surface[1]+.0722*i.surface[2],u=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(i.hx,i.hy),k=fe(He.size*2*u,He.sizeMin,Math.max(He.sizeMin,He.sizeMax));return[o.x,o.y,k,S*fe(Xe(He.strengthDark,He.strength,Gr(.25,.6,M)))]},zt=4,en=Array.from({length:zt},(o,i)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(S=>`${S}[${i}]`)),rn=Array.from({length:zt},(o,i)=>`uNearPair[${i}]`),Mr=en[0].length*4+2,Sr=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*fe((1-o.refraction.frost)/.4):0,Zt=o=>{let i=o.reflection?fe(o.reflection.height*_e.reach,_e.reachMin,Math.max(_e.reachMin,_e.reachMax)):0;return{deep:Math.max(.01,_e.depth)*Math.max(1,Math.min(o.hx,o.hy,i||1/0)),reach:Sr(o)>0&&o.reflection?i:0,soft:Math.max(0,_e.soft)*i}},Ge=new Map,Rr=new Set,Ir=!1,$r=(o,i)=>{let S=he(o);if(!S||!i||i.width<2||i.height<2)return null;let M=i.scale&&i.scale>0?i.scale:1,u=Math.max(0,Math.min(i.radius,i.hx-.5,i.hy-.5)),k=i.refraction?(i.band??0)*i.unit:0;return{v:o,m:i,host:S,g:M,sx:i.screenX,sy:i.screenY,x:i.screenX+i.bodyX*M,y:i.screenY,hx:Math.max(i.hx,.5*i.unit)*M,hy:Math.max(i.hy,.5*i.unit)*M,r:u*M,fr:Math.min(Math.max(u,k),Math.max(0,Math.min(i.hx,i.hy)-.5))*M,rest:gn*i.unit*M,du:i.unit*M}},Xr=(o,i,S,M,u)=>{let k=1/o.du,C=i.m,H=C.refraction,O=C.border?Math.max(0,C.borderWidth??1):0,Y=C.border??C.color;u.push((i.x-o.sx)*k,(i.y-o.sy)*k,i.hx*k,i.hy*k),u.push(i.r*k,i.fr*k,Math.max(S*k,.001),Math.max(C.bevel,2)*i.du*k),u.push(C.color[0],C.color[1],C.color[2],H?fe(H.frost):0),u.push(Y[0],Y[1],Y[2],O>0?fe(C.borderAlpha??1):0),u.push((H?.refract??0)*i.du*k,H?1:0,O*i.g*k,de(C).aim),u.push(C.shadow*C.strength,C.shadowSoftness*i.du*k,C.shadowOffset*i.du*k,i.du*k);let D=Zt(C),ge=Sr(o.m);u.push(D.deep*i.g*k,D.reach*i.g*k,D.soft*i.g*k,ge>0?Sr(C)/ge:0);let se=C.glow??Ft(i.v);se?u.push((i.sx+se.x*i.g-o.sx)*k,(i.sy+se.y*i.g-o.sy)*k,se.r*i.g*k,Math.max(0,se.amount)):u.push(0,0,1,0);let ee=Te.get(i.v),Fe=ee?kr(ee,C):null;Fe?u.push((i.sx+Fe[0]*i.g-o.sx)*k,(i.sy+Fe[1]*i.g-o.sy)*k,Fe[2]*i.g*k,Fe[3]):u.push(0,0,1,0),u.push(o.host.compareDocumentPosition(i.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,M)},ze=o=>{let i=[],S=new Set;for(let C of Tt){if(C.button!==!0||!C.visible)continue;S.add(C);let H=o.get(C);H===void 0&&o.set(C,H=C.lens(!1));let O=$r(C,H);O&&i.push(O)}Rr=S;let M=new Set,u=new Set,k=new Set;for(let C of i){let H=[];for(let se of i){if(se===C||C.host.contains(se.host)||se.host.contains(C.host))continue;let ee=ya(Math.min(C.rest,se.rest));if(ee<=0)continue;let Fe=Math.max(Math.abs(se.x-C.x)-C.hx-se.hx,Math.abs(se.y-C.y)-C.hy-se.hy),nt=ee*(1-Gr(.5,1,Fe/ee));nt>.05&&H.push({b:se,gap:Fe,k:nt,join:(1-Gr(ee/4,ee/2,Fe))*fe(Wr.light)})}H.sort((se,ee)=>se.gap-ee.gap);let O=[],Y=[];for(let{b:se,k:ee,join:Fe}of H.slice(0,zt))Xr(C,se,ee,Fe,O),Y.push(se.host);let D=Ge.get(C.v);((D?.length??0)!==O.length||O.some((se,ee)=>se!==D[ee]))&&M.add(C.v),O.length?(Ge.set(C.v,O),k.add(C.v)):Ge.delete(C.v);let ge=C.v.near??[];(ge.length!==Y.length||Y.some(se=>!ge.includes(se)))&&(C.v.near=Y.length?Y:void 0,u.add(C.v))}for(let C of[...Ge.keys()])k.has(C)||(Ge.delete(C),M.add(C));return{changed:M,regrouped:u}},It={grain:32,most:.85},wt=(o,i,S,M,u,k)=>{let C=i.refraction;if(!C?.part||k||(C.blur??0)>0||(C.radial??0)>0||C.bezel&&C.bezel.depth>0||C.magnify<=-1||i.blob||i.droplet&&i.droplet.r>0||i.droplets?.length||o.button===!0&&Wr.on&&Ge.get(o)?.length)return null;let H=i.unit,O=C.magnify>=0?1:1/(1+C.magnify),Y=Math.max(i.hx,H/2)+2,D=Math.max(i.hy,H/2)+2,ge=Math.abs(C.refract)*(1+.35*Math.abs(C.dispersion))*H,se=Math.max(C.blurCenter,C.blurEdge)+Math.log2(Math.max(H*S/2.27,.001)),ee=2**(Math.ceil(Math.max(se,0))+2)+4,Fe=(it,qe,Se)=>{let ft=Math.max(0,Math.floor(fe(it*S,0,Se)-ee)),le=Math.min(Se,Math.ceil(fe(qe*S,0,Se)+ee)),Ze=Math.min(Se,Math.ceil((le-ft)/It.grain)*It.grain);return[Math.max(0,Math.min(ft,Se-Ze)),Ze]},[nt,ie]=Fe(i.cx+Math.min(0,O*(i.bodyX-Y))-ge,i.cx+Math.max(0,O*(i.bodyX+Y))+ge,M),[Pt,Ve]=Fe(i.cy-O*D-ge,i.cy+O*D+ge,u);return ie*Ve<It.most*M*u?{x:nt,y:Pt,w:ie,h:Ve}:null},ht=(o,i)=>!o||!!i&&o.x<=i.x&&o.y<=i.y&&o.x+o.w>=i.x+i.w&&o.y+o.h>=i.y+i.h,Lt={pad:3,most:.85},Vt=(o,i,S,M,u,k)=>{if(u||k||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let C=o.unit,H=Math.max(o.hx/C,.5),O=Math.max(o.hy/C,.5),Y=H,D=O,ge=O;if(o.shadow*o.strength>0){let it=o.shadowSoftness,qe=o.shadowOffset;if(!(it>0)||!Number.isFinite(qe))return null;Y=H+1.5*it,D=O+Math.max(0,it-qe,1.5*it-1.6*qe),ge=O+Math.max(0,it+qe,1.5*it+1.6*qe)}let se=C*i,ee=(o.cx+o.bodyX)/C,Fe=o.cy/C,nt=Math.max(0,Math.floor((ee-Y)*se)-Lt.pad),ie=Math.min(S,Math.ceil((ee+Y)*se)+Lt.pad),Pt=Math.max(0,Math.floor((Fe-D)*se)-Lt.pad),Ve=Math.min(M,Math.ceil((Fe+ge)*se)+Lt.pad);return ie>nt&&Ve>Pt&&(ie-nt)*(Ve-Pt)<Lt.most*S*M?{x:nt,y:Pt,w:ie-nt,h:Ve-Pt}:null},sr=(o,i,S,M)=>{let u=M!==void 0?M:o.lens(i),k=gr.get(o);if(k||gr.set(o,k={sent:[],box:""}),!u||u.width<2||u.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),k.sent.length=0;return}let C=`${u.left}|${u.top}|${u.width}|${u.height}`;if(C!==k.box){k.box=C;let X=o.canvas.style;X.left=`${u.left}px`,X.top=`${u.top}px`,X.width=`${u.width}px`,X.height=`${u.height}px`}let H=Math.min(window.devicePixelRatio||1,2),O=Math.max(2,Math.round(u.width*H)),Y=Math.max(2,Math.round(u.height*H));(o.canvas.width!==O||o.canvas.height!==Y)&&(o.canvas.width=O,o.canvas.height=Y,k.sent.length=0);let D=u.unit,ge=u.refraction,se=!0,ee,Fe,nt=!!ge&&ge.paint.length>1,ie=ae(u,H),Pt=ge?.part?wt(o,u,H,O,Y,ie):null;if(ge){ee=z.get(o),ee||z.set(o,ee={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let X=performance.now(),gt=ee.w===O&&ee.h===Y&&ee.skip===ie,Qe=ht(ee.held,Pt);if(se=!S&&gt&&Qe&&X-ee.at<q,!se){let et=ie?Math.max(2,Math.ceil(O/2**ie)):O,wr=ie?Math.max(2,Math.ceil(Y/2**ie)):Y,rr=L(et,wr,nt?O:0,nt?Y:0);rr.back.ctx.setTransform(1,0,0,1,0,0),rr.back.ctx.clearRect(0,0,et,wr),ie?rr.back.ctx.setTransform(et/u.width,0,0,wr/u.height,0,0):rr.back.ctx.setTransform(H,0,0,H,0,0),nt&&rr.front&&(rr.front.ctx.setTransform(1,0,0,1,0,0),rr.front.ctx.clearRect(0,0,O,Y),rr.front.ctx.setTransform(H,0,0,H,0,0)),se=ge.paint(rr.back.ctx,(rr.front??T).ctx)===!1&&gt&&Qe,se||(Fe=rr,ee.w=O,ee.h=Y,ee.skip=ie,ee.at=X)}}je.length=Ee.length=Re.length=0;let Ve=ge?fe((1-ge.frost)/.4):0,it=u.strength*Math.max(0,u.tune?.mirror??1)*Ve,qe=it>.001?u.reflection:void 0;if(i&&u.reflection&&!qe){let X=I.get(o);X&&(X.due=!0)}let Se;if(qe){let X=I.get(o);X||I.set(o,X={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let gt=X,Qe=fe(qe.height*_e.reach,_e.reachMin,Math.max(_e.reachMin,_e.reachMax)),et=Math.max(2,Math.ceil((u.width+2*Qe)*me)),wr=Math.max(2,Math.ceil((u.height+2*Qe)*me)),rr=performance.now();if((i||qe.live&&S||X.w!==et||X.h!==wr||X.reach!==Qe)&&(X.due=!0),X.due&&X.w&&R&&!qe.live&&rr-X.at<b)X.busy=!0;else if(X.due&&X.w&&rr-X.at<Be)X.timer||(X.timer=window.setTimeout(()=>{gt.timer=0,I.get(o)===gt&&(o.repaint=!0,K())},Be-(rr-X.at)));else if(X.due){X.due=!1,(J.canvas.width!==et||J.canvas.height!==wr)&&(J.canvas.width=et,J.canvas.height=wr);let dn=J.ctx;dn.setTransform(1,0,0,1,0,0),dn.clearRect(0,0,et,wr),dn.setTransform(me,0,0,me,Qe*me,Qe*me),qe.paint(dn,Qe),Se=X,X.w=et,X.h=wr,X.at=rr,X.left=u.left,X.top=u.top,X.reach=Qe,re.push(X),se=!1}B("uAroundBox",(X.left-u.left-X.reach)/D,(X.top-u.top-X.reach)/D,X.w/me/D,X.h/me/D),B("uAroundScale",me*D),B("uReach",Qe/D)}else B("uAroundBox",0,0,1,1),B("uAroundScale",1),B("uReach",0);B("uTextured",ge?1:0),B("uRefract",ge?.refract??0),B("uMag",ge?.magnify??0),B("uDisp",ge?.dispersion??0),B("uBlurCenter",ge?.blurCenter??0),B("uBlurEdge",ge?.blurEdge??0),B("uBlurShift",Math.log2(Math.max(D*H/2.27,.001))),B("uFrost",ge?.frost??0),B("uBackSkip",ie),B("uFrostBlur",Math.max(0,ge?.blur??0)/D),B("uFrostMix",fe(ge?.blurMix??1));let ft=Math.max(0,ge?.radial??0);B("uRadial",ft*window.innerWidth/D,ft*window.innerHeight/D);let le=ge?.bezel&&ge.bezel.depth>0?ge.bezel:void 0;B("uBezel",le?le.depth/D:0,le?le.bend/D:0,le?fe(le.zoom??1,.25,8):1,le?Math.max(0,le.split??0):0),B("uBezelShine",le?fe(le.shine??0):0),B("uCssPx",1/D),B("uSize",O,Y),B("uUnit",D*H),B("uDevicePx",1/(D*H)),B("uCenter",u.cx/D,u.cy/D),B("uHalf",Math.max(u.hx/D,.5),Math.max(u.hy/D,.5));let Ze=Math.max(0,Math.min(u.radius,u.hx-.5,u.hy-.5)/D);B("uRadius",Ze);let qt=ge?le?le.depth/D:u.band??0:0;B("uBand",qt);let yt=X=>Math.min(Math.max(X,qt),Math.max(0,(Math.min(u.hx,u.hy)-.5)/D));B("uFieldRadius",yt(Ze));let[tr,we,ir,At]=u.corners?u.corners.map(X=>Math.max(0,Math.min(X,u.hx-.5,u.hy-.5)/D)):[Ze,Ze,Ze,Ze];B("uCorners",tr,we,ir,At),B("uFieldCorners",yt(tr),yt(we),yt(ir),yt(At)),B("uBodyX",u.bodyX/D),B("uDrop",(u.droplet?.x??0)/D,(u.droplet?.r??0)/D,(u.droplet?.k??0)/D);let xe=u.droplets,kt=xe?Math.min(uo.length,xe.length):0;B("uDropCount",kt);for(let X=0;X<kt;X++)B(uo[X],xe[X].x/D,xe[X].y/D,xe[X].r/D,xe[X].k/D);let ke=u.blob;B("uBlob",(ke?.x??0)/D,(ke?.y??0)/D,(ke?.hx??0)/D,(ke?.hy??0)/D),B("uBlobShape",(ke?.r??0)/D,(ke?.k??0)/D),B("uBlobNeck",(ke?.neck?.x??0)/D,(ke?.neck?.w??0)/D),B("uBlobFade",ke?.fade?.amount??0,ke?.fade?.reach??.5);let Ye=ke?.material;B("uBlobMat",fe(Ye?.frost??0),Math.max(0,Ye?.blur??0)/D,Math.max(.05,Ye?.bendCurve??1.6),.35*Math.max(.05,Ye?.bendDepth??1)),B("uBlobLine",Math.max(0,Ye?.borderWidth??0)/D,fe(Ye?.borderAlpha??0),Ye?1:0,fe(Ye?.borderShade??1));let Mt=Ye?.color??u.color;B("uBlobLook",Mt[0],Mt[1],Mt[2],Math.max(0,Ye?.saturation??u.tune?.saturation??1)),B("uBevel",Math.max(u.bevel,2));let Oe=u.tune??{};B("uRim",.55*u.strength*(Oe.rim??1)),B("uCaustic",.08*u.strength*(Oe.caustic??1)),B("uInner",.1*u.strength*(Oe.inner??1)),B("uTopRefl",.3*u.strength*(Oe.reflection??1)),B("uTopBase",.02*u.strength*(Oe.reflection??1)),B("uRimWidth",Math.max(.05,Oe.rimWidth??1)),B("uFresnel",.02*(Oe.fresnel??1));let pt=u.reflection?fe(u.reflection.height*_e.reach,_e.reachMin,Math.max(_e.reachMin,_e.reachMax)):0,Ot=Math.max(.01,_e.depth)*Math.max(1,Math.min(u.hx,u.hy,pt||1/0))/D;B("uMirror",fe(_e.line)*it,_e.band*it,Ot,fe(_e.dim)),B("uSoft",Math.max(0,_e.soft)*pt/D);let cr=Math.max(_e.near+_e.mid+_e.far,.001);B("uSeen",_e.near/cr,_e.mid/cr,_e.far/cr,Math.max(0,_e.gain)),B("uBounce",Math.max(0,_e.bounce),fe(_e.tint)*Ve),B("uFall",Math.max(.05,_e.fall)),B("uUnder",Math.max(0,_e.under),Math.max(_e.under+.001,_e.underFull)),B("uBendCurve",Math.max(.05,Oe.bendCurve??1.6)),B("uEdgeBand",.35*Math.max(.05,Oe.bendDepth??1)),B("uSaturation",Math.max(0,Oe.saturation??1)),B("uFrostEdge",Math.max(.05,Oe.frostEdge??1)),B("uShadow",u.shadow*u.strength),B("uShadowSoft",u.shadowSoftness),B("uShadowOffset",u.shadowOffset),B("uShadowFlush",u.shadowFlush?1:0),B("uSurface",...u.surface),B("uColor",...u.color),B("uEdgeClear",u.edgeClear),B("uBorder",...u.border??u.color);let Nr=u.outline&&u.outline.alpha>0?Math.max(0,u.outline.width):0;B("uBorderWidth",u.border?(Math.max(0,u.borderWidth??1)+Nr)/D:0),B("uOutline",...u.outline?.color??u.color,Nr?fe(u.outline.alpha):0),B("uOutlineWidth",Nr/D),B("uBorderAlpha",fe(u.borderAlpha??1));let{aim:Ur,mix:ln}=de(u);B("uLightDir",Math.cos(Ur),Math.sin(Ur)),B("uLightMix",ln);let lr=u.glow??Ft(o);B("uGlow",(lr?.x??0)/D,(lr?.y??0)/D,(lr?.r??0)/D,Math.max(0,lr?.amount??0)),B("uGlowHalo",lr?.halo?lr.halo.around==="blob"&&ke?2:1:0,fe(lr?.halo?.amount??0)),B("uGlowBlob",fe(lr?.blob??1));let Ue=Te.get(o),Cr=u.lightOf&&u.lightOf!==o?Te.get(u.lightOf):void 0;if(Cr)Ue={...Cr,x:Cr.x+Cr.sx-Cr.bodyX-u.screenX,y:Cr.y+Cr.sy-u.screenY};else if(He.on&&u.pointerLight!==!1){if(!Ue){let gt=he(o);Ue={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!gt&&getComputedStyle(gt).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Te.set(o,Ue)}Ue.sx=u.screenX+u.bodyX,Ue.sy=u.screenY,Ue.hx=u.hx,Ue.hy=u.hy,Ue.bodyX=u.bodyX,Ue.blob=ke?{x:ke.x,y:ke.y,hx:ke.hx,hy:ke.hy}:null;let X=Ue.press||De.id!==-1&&pe(o,Ue)&&Ne(o);X!==Ue.press&&(V=!0,X&&(Ue.x=De.x-u.screenX,Ue.y=De.y-u.screenY,Ue.onBlob=oe(Ue)&&(Math.abs(De.x-Ue.sx)>Ue.hx||Math.abs(De.y-Ue.sy)>Ue.hy))),Ue.press=X}let dr=Ue?kr(Ue,u):null;dr?B("uLight",dr[0]/D,dr[1]/D,dr[2]/D,dr[3]):B("uLight",0,0,1,0);let Er=o.button===!0&&Wr.on?Ge.get(o):void 0,Vr=Er?Math.min(zt,Er.length/Mr):0;B("uNearCount",Vr),Vr&&B("uNearFade",Math.max(.01,Wr.lightFade));for(let X=0;X<Vr;X++){let gt=en[X];for(let Qe=0;Qe<gt.length;Qe++){let et=X*Mr+Qe*4;B(gt[Qe],Er[et],Er[et+1],Er[et+2],Er[et+3])}B(rn[X],Er[X*Mr+Mr-2],Er[X*Mr+Mr-1])}if(se&&k.sent.length===je.length&&je.every((X,gt)=>X===k.sent[gt]))return;k.sent=je.slice(),(t.width<O||t.height<Y)&&(t.width=Math.max(t.width,O),t.height=Math.max(t.height,Y)),e.viewport(0,0,O,Y),e.activeTexture(e.TEXTURE0),ee&&Fe?ee.held=f(ee.back,Fe.back.canvas,!0,Pt):e.bindTexture(e.TEXTURE_2D,ee?.back.tex??W.back),e.activeTexture(e.TEXTURE1),ee&&Fe?.front&&nt?f(ee.front,Fe.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,nt&&ee?.front.tex||W.front),e.activeTexture(e.TEXTURE2),Se?f(Se.pic,J.canvas,!0):e.bindTexture(e.TEXTURE_2D,qe&&I.get(o)?.pic.tex||W.back),ot();let Gt=ge&&!ke?.material?Math.max(0,ge.blur??0)*Math.min(1,Math.max(.05,Oe.frostEdge??1))*H:0,St=Gt>=ce.sigma&&4*u.hx*u.hy*H*H>=ce.area?Math.min(ce.most,Math.floor(Gt/ce.texel)):0,qr=St>=2?Math.ceil(O/St)+1:0,Yr=St>=2?Math.ceil(Y/St)+1:0;if(St>=2&&ue(qr,Yr)){let X=1/(St*$.w),gt=1/(St*$.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,W.front),e.bindFramebuffer(e.FRAMEBUFFER,$.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,qr,Yr),e.uniform4f(_,1,St,X,gt),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,O,Y),e.bindTexture(e.TEXTURE_2D,$.tex),e.uniform4f(_,2,St,X,gt),Q=2}else Q&&(e.uniform4f(_,0,1,0,0),Q=0);let Kt=Vt(u,H,O,Y,Vr,!!lr?.halo);Kt&&(e.enable(e.SCISSOR_TEST),e.scissor(Kt.x,Y-Kt.y-Kt.h,Kt.w,Kt.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,O,Y),Kt?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,Kt.x,t.height-Y+Kt.y,Kt.w,Kt.h,Kt.x,Kt.y,Kt.w,Kt.h)):o.ctx.drawImage(t,0,t.height-Y,O,Y,0,0,O,Y),o.drawn?.()},jt=new Set,br=o=>{let i=!1;for(let S of[...jt])S(o)?i=!0:jt.delete(S);return i},Rt=!1,ar=0,Qt=o=>{let i=ar?Math.min((o-ar)/1e3,.03333333333333333):.016666666666666666;ar=o,Rt=br(i),Rt?requestAnimationFrame(Qt):ar=0},Tr=()=>{Rt||!jt.size||(Rt=!0,requestAnimationFrame(Qt))},vt=0,er=0,be=o=>{if(vt=0,_t)return;let i=er?Math.min((o-er)/1e3,1/30):1/60;er=o;let S=yr.matches,M=Me.active&&!S?1:0,u=Me.mix;Me.mix+=(M-Me.mix)*Math.min(1,i*6),Math.abs(Me.mix-M)<.002&&(Me.mix=M);let k=Me.moved||Me.mix!==u;Me.moved=!1;let C=Me.mix!==M;R=E||C,br(i)&&(C=R=!0);let H=Wr.on;if(!H&&Ge.size){for(let D of Ge.keys())D.near=void 0,D.dirty=!0;Ge.clear()}let O=[],Y=Ir;Ir=!1;for(let D of Tt){let ge=D.step(i,S),se=Et(D,i,S),ee=ge||se,Fe=Ke(D,i,S),nt=Ct(D,i,S),ie=Fe||nt;(ee||ie)&&(C=R=!0);let Pt=H&&D.button===!0;if(Pt&&D.visible!==Rr.has(D)&&(Y=!0),!D.visible)continue;let Ve=D.repaint===!0;if(ee||ie||D.dirty||Ve||k){let it=D.dirty;D.dirty=!1,D.repaint=!1,Pt?O.push({v:D,refresh:it,repaint:ee||it||Ve}):sr(D,it,ee||it||Ve)}}if(H&&(O.length||Y)){let D=new Map;for(let ee of O)D.set(ee.v,ee.v.lens(ee.refresh));let{changed:ge,regrouped:se}=ze(D);for(let ee of O)sr(ee.v,ee.refresh,ee.repaint||se.has(ee.v),D.get(ee.v));for(let ee of ge)ee.visible&&!O.some(Fe=>Fe.v===ee)&&sr(ee,!1,se.has(ee),D.get(ee))}if(V&&(C=!0),V=!1,C)for(let D of re)D.busy=!0;if(re.length=0,E=C,C)K();else{vt||(er=0);let D=!1;for(let[ge,se]of I)se.busy&&(se.busy=!1,se.due=!0,se.at=0,ge.repaint=!0,D=!0);D&&K()}},K=()=>{!vt&&!_t&&(vt=requestAnimationFrame(be))},rt=()=>{for(let o of Tt)o.dirty=!0;K()};window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(Me.x=o.clientX,Me.y=o.clientY,Me.active=!0,Me.moved=!0,K())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{Me.active=!1,Me.moved=!0,K()}),window.addEventListener("pointerdown",o=>{if(!at.on||o.button!==0||yr.matches||!(o.target instanceof Node)||Rn.has(o))return;let i=null,S=null;for(let k of Tt){let C=he(k);if(!(k.pull!==!0||!C||!C.contains(o.target)||C.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(xt.get(k)?.by)return;(!S||S.contains(C))&&(i=k,S=C)}}if(!i||!S)return;let M=Ce(i);if(!M.moved){let k=getComputedStyle(S).translate;M.own=!k||k==="none"?null:k.split(" ")}let u=ct(S,M);M.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:u.x,cy:u.y,lastX:u.x,lastY:u.y,size:Math.max(S.offsetWidth,S.offsetHeight)},M.driftX=M.driftY=0,i.held=!0,K()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let i of xt.values())i.by?.id===o.pointerId&&(i.by.nowX=o.clientX,i.by.nowY=o.clientY,K())},{passive:!0,capture:!0});let nn=o=>{for(let[i,S]of xt)S.by?.id===o.pointerId&&(ut(i,S),K())};window.addEventListener("pointerup",nn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",nn,{passive:!0,capture:!0});let xr=()=>{Me.moved=!0,K()};window.addEventListener("pointermove",o=>{!He.on||o.pointerId!==De.id||(De.x=o.clientX,De.y=o.clientY,De.over=o.target,xr())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!He.on||o.button!==0||Rn.has(o)||(De.x=o.clientX,De.y=o.clientY,De.over=o.target,De.id=o.pointerId,xr())},{passive:!0,capture:!0});let d=o=>{if(o.pointerId===De.id){De.id=-1;for(let i of Te.values())i.press=!1;xr()}};window.addEventListener("pointerup",d,{passive:!0,capture:!0}),window.addEventListener("pointercancel",d,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||Rn.has(o)||!(o.target instanceof Node))return;let i=o.target instanceof Element?o.target.closest(Je):null,S=i&&!i.matches('[data-disabled], [aria-disabled="true"]')?i:null,M=null,u=null;for(let C of Tt){let H=he(C);!H||H.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(C.button===!0?!(C.pressArea??H).contains(o.target):!S||C.choices===!1||!C.visible||!H.contains(S))||(!u||u.contains(H))&&(M=C,u=H)}let k=M&&tt(M,o.clientX,o.clientY,M.button===!0?void 0:S??void 0);k&&(k.by=o.pointerId)},{passive:!0,capture:!0});let Pe=o=>{for(let i of $e.values())i.by===o.pointerId&&(i.by=-1,K())};window.addEventListener("pointerup",Pe,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Pe,{passive:!0,capture:!0});let Nt=o=>{if(o.key!==" "&&o.key!=="Enter")return;let i=o.type==="keydown";if(i&&o.repeat)return;if(!i){for(let H of $e.values())H.key=!1;return K()}let S=document.activeElement;if(!S)return;let M=S.closest(Je),u=M&&!M.matches('[data-disabled], [aria-disabled="true"]')?M:null,k=null,C=null;for(let H of Tt){let O=he(H);if(!(!O||O.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(H.button===!0){if(!S.contains(H.canvas))continue;let Y=tt(H);Y&&(Y.key=!0)}else u&&H.choices!==!1&&H.visible&&O.contains(u)&&(!C||C.contains(O))&&(k=H,C=O)}if(k&&u){let H=u.getBoundingClientRect(),O=tt(k,H.left+H.width/2,H.top+H.height/2,u);O&&(O.key=!0)}K()};window.addEventListener("keydown",Nt,!0),window.addEventListener("keyup",Nt,!0),window.addEventListener("focusout",()=>{for(let o of $e.values())o.key=!1;K()},!0);let Or=o=>{if(o.key!==" "&&o.key!=="Enter")return;let i=o.type==="keydown";if(i&&(!He.on||o.repeat))return;let S=document.activeElement;for(let[M,u]of Te){let k=i&&!u.free&&!!S&&S.contains(M.canvas);k&&!u.key&&!u.press&&(u.x=u.bodyX,u.y=0),u.key=k}K()};return window.addEventListener("keydown",Or,!0),window.addEventListener("keyup",Or,!0),window.addEventListener("focusout",()=>{for(let o of Te.values())o.key=!1;K()},!0),new MutationObserver(rt).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(rt).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",rt),window.addEventListener("resize",rt,{passive:!0}),t.addEventListener("webglcontextlost",()=>{_t=!0;for(let o of Tt)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,i]of xt){let S=he(o);o.held=!1,S&&i.moved&&(S.style.translate=""),S&&i.scaled&&(S.style.scale="")}xt.clear(),Tr(),jn=void 0}),{add:o=>{Tt.add(o),Ir=!0,K()},remove:o=>{Tt.delete(o),Te.delete(o),$e.delete(o),o.button===!0&&(Ir=!0,K()),Ge.delete(o),Rr.delete(o),o.near=void 0;let i=xt.get(o);if(i){xt.delete(o),o.held=!1;let u=he(o);u&&i.moved&&(u.style.translate=""),u&&i.scaled&&(u.style.scale="")}let S=I.get(o);S&&(I.delete(o),clearTimeout(S.timer),e.deleteTexture(S.pic.tex));let M=z.get(o);M&&(z.delete(o),e.deleteTexture(M.back.tex),e.deleteTexture(M.front.tex))},wake:K,light:(o,i)=>{o.button===!0||i?.press?tt(o,void 0,void 0,void 0,i?.on,i?.press===!0&&o.button!==!0,i?.brief):tt(o,void 0,void 0,i?.on??he(o)??void 0,void 0,!1,i?.brief)},lit:o=>($e.get(o)?.glow.x??0)>.004||(Te.get(o)?.glow.x??0)>.004,drive:o=>(jt.add(o),_t?Tr():K(),()=>{jt.delete(o)}),resolveColor:or}}var jn;function Jn(){return typeof window>"u"?null:(jn===void 0&&(jn=ks()),jn)}var ka=Wa(require("react")),on=ka.default.Fragment;function ye(t,e,r){let l=e?r!==void 0?{...e,key:r}:e:r!==void 0?{key:r}:null;return ka.default.createElement(t,l)}var Ar=ye;var po=1.08,Ms=1.04,go=.08,Ss=6,Ts=.25,mo=new WeakMap;var bo=.16,xo=.15,Zn={x:24,y:20},Nn={amount:.5,in:30,out:5,even:4,back:12},Qn={after:120,apart:50},wo=0,vo=0;function Cs(t,e){let r=()=>{let l=Math.max(wo,vo+Qn.after)-performance.now();if(l>0)return t(window.setTimeout(r,l));wo=performance.now()+Qn.apart,t(0),e()};t(window.setTimeout(r,Qn.after))}var Ma=24,Sa=128,Es=`
${ho}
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
`;function Ta(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((s,a)=>Ta(s,e[a]));if(!(0,Wt.isValidElement)(t)||!(0,Wt.isValidElement)(e)||t.type!==e.type||t.key!==e.key)return!1;let r=t.props,l=e.props;for(let s of new Set([...Object.keys(r),...Object.keys(l)])){let a=r[s],p=l[s];if(s==="children"){if(!Ta(a,p))return!1}else if((s==="icon"||(a===null||typeof a!="object")&&typeof a!="function"||(p===null||typeof p!="object")&&typeof p!="function")&&!Object.is(a,p)&&!(typeof a=="function"&&typeof p=="function"))return!1}return!0}function ea({children:t}){let[e,r]=(0,Wt.useState)({look:t,turn:0}),l=Array.isArray(t);if(!l&&!Ta(e.look,t)&&r({look:t,turn:e.turn+1}),l)return ye(on,{children:t.map((s,a)=>ye(ea,{children:s},a))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return ye(on,{children:t});if(typeof t=="string"||typeof t=="number"){let s=String(t);return Ar(on,{children:[ye("span",{"aria-hidden":!0,children:Array.from(s,(a,p)=>ye("span",{"data-glass-letter":"",style:{"--glass-c":p},children:a},p))},e.turn),ye("span",{className:"sr-only",children:s})]})}return ye("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}function Ca(){return ye("style",{href:"liquid-glass",precedence:"default",children:Es})}function mn({material:t="clear",droplet:e="none",tint:r=.6,blur:l=0,backdrop:s,live:a=!1,slack:p=0,except:g,trigger:v,disabled:x=!1,swell:h=!0,pulse:f,pulseHold:y,pull:T=!0,restHeight:A,optics:F}){let j=(0,Wt.useRef)(null),U=(0,Wt.useRef)(e);U.current=e;let L=Math.max(0,typeof p=="number"?p:p.x??0),N=Math.max(0,typeof p=="number"?p:p.y??0),ae=typeof p=="object"&&!!p.fixedWidth,z=(0,Wt.useRef)({tint:r,blur:l,optics:F,restHeight:A});z.current={tint:r,blur:l,optics:F,restHeight:A};let J=(0,Wt.useRef)(null);(0,Wt.useEffect)(()=>J.current?.(),[e,r,l,F,A]);let re=(0,Wt.useRef)(null),I=(0,Wt.useRef)(y);I.current=y;let me=(0,Wt.useRef)(null),Be=(0,Wt.useRef)(e);(0,Wt.useEffect)(()=>{let R=Be.current;Be.current=e,R!==e&&R!=="none"&&e!=="none"&&me.current?.()},[e]);let b=(0,Wt.useRef)(f);return(0,Wt.useEffect)(()=>{Object.is(b.current,f)||(b.current=f,re.current?.())},[f]),(0,Wt.useEffect)(()=>{let R=j.current,E=R?.parentElement,W=R?.getContext("2d"),q=x?null:Jn();if(!R||!E||!W||!q)return;let ce=t==="clear",_=0,Q=0,$=!1,ue=null,dt=null,Dt=[1,1,1],je=[[1,1,1],[1,1,1]],Ee=null,Re=1,B=null,Jt=!1,ot=1,gr=!1,Tt=!1,yr=!1,_t=!1,mr=!1,G={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Xt={x:0,v:0},bt={x:0,v:0},or={x:0,v:0},Me={x:1,v:0},De={x:0,v:0},Te=[],V=[],he=(ze,It,wt,ht)=>{let Lt=`${It.toFixed(1)}|${wt.toFixed(3)}|${ht.toFixed(3)}`;if(V[ze]===Lt)return;V[ze]=Lt;let Vt=Te[ze].el.style;Vt.setProperty("--glass-drop-x",`${It.toFixed(1)}px`),Vt.setProperty("--glass-drop-size",wt.toFixed(3)),Vt.setProperty("--glass-drop-out",ht.toFixed(3))},oe=0,pe=0,Ne=[],Ke=0,Je=0,$e=0,st=!1,tt=()=>{st=!1,_t?(bt.v+=Zn.x,or.v+=Zn.y):$e=bo},Ct=0,Ft=0,xt="",Ce="",ct="",ut=ze=>{xt!==ze&&(xt=ze,ze?E.style.setProperty("--glass-bend",ze):E.style.removeProperty("--glass-bend"))},Et=()=>1+2*Ss/Math.max(_,1),de={canvas:R,ctx:W,dirty:!0,visible:!1,button:h,pull:T&&h,grow:1,step:(ze,It)=>{if(It){Xt.x=bt.x=or.x=Xt.v=bt.v=or.v=0,De.x=$&&U.current==="apart"?1:0,De.v=0;for(let K of Ne)K.x=De.x,K.v=0;return Ke=De.x?0:1,Ft=_t?1:0,Je=$e=Ct=0,st=!1,ut(""),Me.x=1,de.grow=1,ot!==1&&(de.dirty=!0),ot=1,!1}let wt=Je>0;Je=Math.max(0,Je-ze);let ht=$e>0;$e=Math.max(0,$e-ze);let Lt=_t||wt||ht?1:0,Vt=yr||h&&de.held===!0||wt,sr=Vt?Math.min(po,Et()):Lt?Math.min(Ms,Et()):1,jt=Ut(Xt,Vt?1:0,fr.press,ze),br=Ut(bt,Lt,fr.hoverX,ze),Rt=Ut(or,Lt,fr.hoverY,ze),ar=Ut(Me,sr,fr.press,ze),Qt=U.current==="apart"&&de.visible&&!yr,Tr=Te.length>0,vt=$?Ut(De,Qt?1:0,Tr?Qt?fr.budBody:fr.budIn:Qt?fr.dropletOut:fr.dropletIn,ze):!1;pe=Tr&&Qt?pe+ze:0;for(let K=0;K<Te.length;K++){let rt=Qt&&pe>=Hr.wait+(K?Hr.lead+(K-1)*Hr.stagger:0);(Ut(Ne[K]??={x:0,v:0},rt?1:0,rt?fr.budOut:fr.budIn,ze)||Qt&&!rt)&&(vt=!0)}Ke=fe(Ke+(Qt?-1:1)*ze*12),st&&(Qt||De.x<xo)&&tt(),Ct=fe(Ct+((wt?1:0)-Ct)*Math.min(1,ze*(wt?Nn.in:Nn.out))),!wt&&Ct<.004&&(Ct=0),Ft=fe(Ft+(Lt-Ft)*Math.min(1,ze*(Lt>Ft?Nn.even:Nn.back)));let er=Ct*Nn.amount*2*go;ut(Ct?`${(1+er*(bt.x-Ft)*Q/Math.max(_,1)).toFixed(4)} ${(1+er*(or.x-Ft)).toFixed(4)}`:""),de.grow=Me.x;let be=1-ot>.004;return ot=be?ot+(1-ot)*Math.min(1,ze*14):1,jt||br||Rt||ar||vt||wt||ht||st||Ct>0||be||ce&&a&&de.visible},lens:ze=>{if(ze){_=E.offsetWidth,Q=E.offsetHeight;let Se=getComputedStyle(E),ft=we=>we.endsWith("%")?Math.min(_,Q)*parseFloat(we)/100:parseFloat(we)||0,le=ft(Se.borderTopLeftRadius);ue=le>=Math.min(_,Q)/2-.5?null:le;let Ze=[le,ft(Se.borderTopRightRadius),ft(Se.borderBottomRightRadius),ft(Se.borderBottomLeftRadius)];dt=ue!==null&&Ze.some(we=>Math.abs(we-le)>.01)?Ze:null;let qt=$,yt=U.current==="none"?[]:[...E.children].filter(we=>we.hasAttribute("data-glass-drop"));$=yt.length>0,Te=yt.length>1?yt.map(we=>({x:we.offsetLeft+E.clientLeft+we.offsetWidth/2-_/2,y:we.offsetTop+E.clientTop+we.offsetHeight/2-Q/2,r:we.offsetWidth/2,el:we})).sort((we,ir)=>we.x-ir.x).slice(0,4):[],V.length=0,oe=Te.length?Math.max(0,_/2-(Te[0].x-Te[0].r-Math.max(0,Te[1].x-Te[1].r-Te[0].x-Te[0].r))):0,$!==qt&&q.wake();let tr=q.resolveColor(Kn(E.parentElement));if(Dt=[tr[0],tr[1],tr[2]],ce){let we=z.current.optics,ir=.2126*Dt[0]+.7152*Dt[1]+.0722*Dt[2],At=we?.tintColor||getComputedStyle(E).getPropertyValue("--glass-tint").trim()||(ir>.5?"":we?.dark?.tintColor??""),xe=At?q.resolveColor(At):null,kt=xe?[xe[0],xe[1],xe[2]]:ir>.5?[1,1,1]:[0,0,0],ke=.2126*kt[0]+.7152*kt[1]+.0722*kt[2]>.5?"light":"dark";E.dataset.glassTone!==ke&&(E.dataset.glassTone=ke),Jt=ke==="dark",je=[kt,kt];let Ye=Jt?{...we,...we?.dark}:we,Mt=Ye?.borderColor&&(Ye.borderAlpha??0)>0?q.resolveColor(Ye.borderColor):null;Ee=Mt?[[Mt[0],Mt[1],Mt[2]],[Mt[0],Mt[1],Mt[2]]]:null,Re=Mt?fe((Ye?.borderAlpha??0)*Mt[3]):1;let Oe=(Ye?.outlineAlpha??0)>0?q.resolveColor(Ye?.outlineColor||"#000000"):null;B=Oe?{color:[Oe[0],Oe[1],Oe[2]],alpha:fe((Ye?.outlineAlpha??0)*Oe[3])}:null,ot=1,Tt=!0}else{let we="glassReady"in E.dataset,ir=E.style.transition;E.style.transition="none",we&&delete E.dataset.glassReady;let At=getComputedStyle(E),xe=q.resolveColor(At.backgroundColor),kt=At.borderTopStyle==="solid"&&parseFloat(At.borderTopWidth)||0,ke=q.resolveColor(At.borderTopColor),Ye=At.backgroundImage!=="none"||At.borderTopStyle!=="solid"&&At.borderTopStyle!=="none";we&&(E.dataset.glassReady="",getComputedStyle(E).backgroundColor),E.style.transition=ir;let Mt=an(Dt,[xe[0],xe[1],xe[2]],xe[3]),Oe=kt>0&&ke[3]>.02?an(Mt,[ke[0],ke[1],ke[2]],ke[3]):null;gr=Ye||xe[3]<.02&&!Oe;let pt=Tt?an(je[0],je[1],ot):Mt,Ot=Tt&&Ee?an(Ee[0],Ee[1],ot):Oe??Mt,cr=Tt&&(pt.some((Nr,Ur)=>Math.abs(Nr-Mt[Ur])>.004)||!!Ee!=!!Oe);je=[pt,Mt],Ee=Oe?[Ot,Oe]:null,ot=cr?0:1,Tt=!0,cr&&q.wake()}}if(_<2||Q<2)return null;if(gr)return mr&&(mr=!1,delete E.dataset.glassReady),null;let It=fe(Xt.x,-.12,1.15),wt=Math.max(.5,Me.x),ht=Xe(1,Math.min(po,Et()),It)/wt,Lt=Q*go/wt,Vt=Te.length>0,sr=$?fe(De.x,0,Vt?1.2:1.06):0,jt=Vt?oe*sr:Q*(1+Ts)*sr,br=Math.max(1,z.current.restHeight??Q),Rt=Q/2*ht+Lt*or.x,ar=(_/2-Q/2)*ht+Lt*Xe(bt.x-or.x,bt.x*.5,Gr(0,.15,sr)),Qt=Vt?Math.ceil((Te[Te.length-1].x-(_/2-oe))*Hr.overshoot)+2:0,Tr=Math.max(_/2*ht+Lt*bt.x,!Vt&&sr>.001?ar+Rt:0),vt=de.pulled?.sx??1,er=de.pulled?.sy??1,be=vt===1&&er===1?0:Math.max(_,Q)<=at.smallUntil?at.smallStretchMax:at.stretchMax,K=h?Math.ceil(ya(Q)/4)+3:0,rt=z.current.optics,nn=(rt?.shadow??1)>0,xr=(h?34:34*.6)*Math.max(.05,rt?.shadowSoftness??1)*1.5,d=((h?22:22*.5)*Math.max(0,rt?.shadowOffset??1)*1.6+xr)/gn,Pe=nn&&(rt?.shadowSoftness??1)>1?Math.ceil(br*xr/gn)+8:0,Nt=rt?.bendMode!=="bezel"?0:rt.bendDepth===void 0?Math.min(.3*Math.min(_,Q),36):fe(rt.bendDepth)*Math.min(_,Q)/2,Or=Nt>0?{depth:Nt,bend:(rt?.refraction??2)*.5*Nt,zoom:rt?.zoom,split:.2*Math.max(0,rt?.dispersion??.6),shine:rt?.rimShine}:void 0,o=Or&&Or.bend<0?Math.ceil(-Or.bend)+2:0,i=Math.max(8,Math.ceil(Tr*(1+be)-_/2+2),K,Qt,Pe,o),S=Math.max(10,Math.ceil(Rt*(1+be)-Q/2+2),K,Math.ceil(Pe/3),o),M=Math.max(nn?Math.round(br*Math.max(.8,d+.08)+4)+(Pe?8:0):S,o),u=S+(L>0||N>0?(Ma-(Math.ceil(Q)+S+M)%Ma)%Ma:0),k=L>0&&!ae?(Sa-(Math.ceil(_)+2*i)%Sa)%Sa:0,C=`${i+_/2}px ${u+Q/2}px`,H=vt===1&&er===1?"":`${(1/vt).toFixed(6)} ${(1/er).toFixed(6)}`;(H!==Ce||H&&C!==ct)&&(R.style.transformOrigin=ct=C,R.style.scale=Ce=H);let O=E.getBoundingClientRect(),Y=fe(Xt.x),D=br/gn,ge=Xe(gn*.42,62,Y),se=ue===null?999:ue*(Rt/(Q/2)),ee=dt?dt.map(Se=>Se*(Rt/(Q/2))):void 0,{tint:Fe,blur:nt,optics:ie}=z.current,Pt=Math.max(fe(ie?.light??1,0,3),1e-4),Ve=Q*.34*er*Gr(0,.15,sr)*(1-Gr(.8,1,sr)),it=Math.hypot(Rt*er,jt*ht*vt/2)-Rt*er,qe=Vt?Te.flatMap((Se,ft)=>{let le=Math.min(Ne[ft]?.x??0,1+Hr.overshoot),Ze=Xe(Hr.seed,1,Gr(0,Math.min(1,Hr.grown+ft*Hr.grownStep),le)),qt=Xe(Xe(Te[0].x,Se.x,fe(Hr.from)),Se.x,le);if(he(ft,qt-Se.x,Ze,fe(le)),le<=.001)return[];let yt=br*Hr.softness*Gr(0,.15,le)*(1-Gr(.8,1,le));return[{x:qt,y:Se.y,r:Se.r*Ze,k:yt*(1-.6*Ke)}]}):void 0;return{left:-i-E.clientLeft,top:-u-E.clientTop,width:_+2*i+k,height:Q+u+M,unit:D,cx:i+_/2,cy:u+Q/2,hx:((_/2-jt/2)*ht+Lt*bt.x)*vt,hy:Rt*er,radius:se,corners:ee,bodyX:-jt/2*ht*vt,droplets:qe,droplet:!Vt&&sr>.001?{x:ar*vt,r:Rt*er,k:Xe(Ve,Math.min(Ve,4*it),Ke)}:void 0,bevel:(ue===null?ge:Math.min(ge,se/D*1.2))*Math.max(.05,ie?.bevel??1),band:ue===null||$?void 0:ge*.35*Math.max(.05,ie?.bendDepth??1),shadow:.12*Xe(.55,1,Y)*Math.max(0,ie?.shadow??1)/Pt,shadowSoftness:34*Xe(.6,1,Y)*Math.max(.05,ie?.shadowSoftness??1),shadowOffset:22*Xe(.5,1,Y)*Math.max(0,ie?.shadowOffset??1),shadowFlush:ie?.shadowFlush,strength:Pt,tune:ie&&{rim:ie.rim,rimWidth:ie.rimWidth,fresnel:ie.fresnel,inner:ie.inner,reflection:ie.reflection,caustic:ie.caustic,mirror:ie.mirror,bendCurve:ie.bendCurve,bendDepth:ie.bendDepth,saturation:ie.saturation,frostEdge:ie.frostEdge},color:an(je[0],je[1],ot),border:Ee?an(Ee[0],Ee[1],ot):void 0,borderAlpha:ce?Re:void 0,borderWidth:ce?ie?.borderWidth:void 0,outline:ce&&B?{...B,width:Math.max(0,ie?.outlineWidth??1)}:void 0,surface:Dt,edgeClear:.2,cursorLight:ie?.cursorLight??!0,pointerLight:!0,reflection:ce?{height:br,live:a,paint:(Se,ft)=>{let le=E.getBoundingClientRect(),Ze={left:le.left+(le.width-_)/2-i,top:le.top+(le.height-Q)/2-u,width:_+2*i+k,height:Q+u+M};Yn(Se,(s?E.closest(s):null)??document.body,Ze,ft,{skip:qt=>qt===E||qt.hasAttribute("data-glass-skip")||!!g&&qt.matches(g),onStale:zt})}}:void 0,refraction:ce?{paint:Se=>{Se.translate(i,u);let ft=fo(Dt),le=ft!==G.fill;G.fill=ft,Se.fillStyle=ft,Se.fillRect(-i,-u,_+2*i+k,Q+u+M);let Ze=(s?E.closest(s):null)??document.body,qt=E.getBoundingClientRect(),yt=qt.left+(qt.width-_)/2,tr=qt.top+(qt.height-Q)/2,we=Se.canvas,ir=`${we.width}:${we.height}:${Math.round(yt*2)}:${Math.round(tr*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,At=performance.now();G.ctx||(G.ctx=G.canvas.getContext("2d"));let xe={left:yt-i,top:tr-u,right:yt+_+i,bottom:tr+Q+M},kt=yt-G.lx+scrollX-G.sx,ke=tr-G.ly+scrollY-G.sy,Ye=G.pinned.filter(Gt=>{let St=Gt.getBoundingClientRect();return St.width>0&&St.height>0&&St.right>xe.left&&St.left<xe.right&&St.bottom>xe.top&&St.top<xe.bottom}),Mt=scrollX===G.sx&&scrollY===G.sy?Ye.every(Gt=>G.painted.includes(Gt)):G.rigid&&!Ye.length&&!G.pins.some(Gt=>Gt.right>kt-i&&Gt.left<kt+_+i&&Gt.bottom>ke-u&&Gt.top<ke+Q+M),Oe=!a&&Mt&&G.size===`${we.width}:${we.height}`&&Math.abs(kt)<.05&&Math.abs(ke)<.05,pt=Se.getTransform(),Ot=ir!==G.key,cr=!a&&G.ex+G.ey>0&&Mt&&pt.a===G.a&&pt.d===G.d&&kt-i>G.box.left-.05&&ke-u>G.box.top-.05&&kt+_+i<G.box.right+.05&&ke+Q+M<G.box.bottom+.05,Nr=G.scrolled;G.scrolled=!1,G.near!==de.near&&(G.near=de.near,G.stale=!0);let Ur=At-G.at>(a?12:120),ln=Oe&&Nr,lr=!!G.ctx&&(G.stale||(cr?le:Ot&&!Oe||Ur&&!ln));if(clearTimeout(G.timer),G.timer=0,G.ctx&&lr){G.stale=!1,G.key=ir,G.at=At,G.size=`${we.width}:${we.height}`,G.lx=yt,G.ly=tr,G.sx=scrollX,G.sy=scrollY;let Gt=a?0:L,St=a?0:N,qr=Math.round(Gt*pt.a),Yr=Math.round(St*pt.d);G.ex=qr,G.ey=Yr,G.a=pt.a,G.d=pt.d,G.e=pt.e,G.f=pt.f,G.box={left:-i-Gt,top:-u-St,right:_+i+Gt,bottom:Q+M+St};let Kt={left:xe.left-Gt,top:xe.top-St,right:xe.right+Gt,bottom:xe.bottom+St};(G.canvas.width!==we.width+2*qr||G.canvas.height!==we.height+2*Yr)&&(G.canvas.width=we.width+2*qr,G.canvas.height=we.height+2*Yr);let X=G.ctx;X.setTransform(1,0,0,1,0,0),X.clearRect(0,0,G.canvas.width,G.canvas.height),X.setTransform(pt.a,pt.b,pt.c,pt.d,pt.e+qr,pt.f+Yr);let gt={pinned:[],touched:!1,loose:!1};wa(X,Ze,{origin:{left:yt,top:tr},region:Kt,pinnedIn:xe,skip:Qe=>Qe===E||Qe.hasAttribute("data-glass-skip")||!!de.near?.includes(Qe)||!!g&&Qe.matches(g),onStale:()=>{G.stale=!0,de.dirty=!0,q.wake()},found:gt}),G.pinned=gt.pinned,G.rigid=!gt.loose,G.painted=[],G.pins=[];for(let Qe of gt.touched?gt.pinned:[]){let et=Qe.getBoundingClientRect();et.width>0&&et.height>0&&et.right>xe.left&&et.left<xe.right&&et.bottom>xe.top&&et.top<xe.bottom&&(G.painted.push(Qe),G.pins.push({left:et.left-yt,top:et.top-tr,right:et.right-yt,bottom:et.bottom-tr}))}}Se.save(),Se.setTransform(1,0,0,1,0,0);let Ue=cr&&!lr,Cr=Ue?-Math.round(G.ex+G.a*kt+G.e-pt.e):-G.ex,dr=Ue?-Math.round(G.ey+G.d*ke+G.f-pt.f):-G.ey;Se.drawImage(G.canvas,Cr,dr),Se.restore(),(Ue?!Oe||!Nr&&At-G.at>Qn.after:ln&&Ur&&!lr)&&Cs(Gt=>G.timer=Gt,()=>{G.stale=!0,de.repaint=!0,q.wake()});let Er=`${we.width}:${we.height}:${Cr}:${dr}`,Vr=Er!==G.read;return G.read=Er,Ue&&Vr&&(vo=At),lr||le||Vr},refract:Xe(44,37,Y)*Math.max(0,ie?.refraction??1),magnify:Math.max(0,ie?.magnify??0),dispersion:Math.max(0,ie?.dispersion??.12),blurCenter:Math.max(0,ie?.clearBlur??.35),blurEdge:Math.max(0,ie?.clearBlurEdge??2.2),frost:fe(Jt?ie?.dark?.tint??Fe:Fe),blur:nt,blurMix:ie?.frostMix,radial:ie?.bendMode==="radial"?.065*Math.max(0,ie?.refraction??1):void 0,bezel:Or}:void 0,screenX:O.left+O.width/2,screenY:O.top+O.height/2,scale:O.width/Math.max(_*vt,.001)}},drawn:()=>{mr||(mr=!0,E.dataset.glassReady="")},lost:()=>{delete E.dataset.glassReady,de.grow=1}},kr=()=>E.matches(":disabled, [aria-disabled='true']"),zt=()=>{de.dirty=!0,q.wake()};J.current=zt,me.current=()=>{!h||E.matches(":disabled")||($&&U.current==="merged"&&De.x>=xo?st=!0:tt(),zt())},re.current=()=>{!h||E.matches(":disabled")||(_t&&(bt.v+=Zn.x,or.v+=Zn.y),Je=Math.max(0,I.current??bo),q.light(de),zt())},mo.set(E,()=>{q.light(de),zt()});let en=()=>mo.delete(E),rn=()=>{!h||kr()||(yr=!0,q.wake())},Mr=()=>{yr=!1,q.wake()},Sr=ze=>{!h||ze.pointerType!=="mouse"||kr()||(_t=!0,zt())},Zt=()=>{yr=!1,_t=!1,zt()},Ge=(v?E.closest(v):null)??E;Ge!==E&&(de.pressArea=Ge),Ge.addEventListener("pointerdown",rn),Ge.addEventListener("pointerup",Mr),Ge.addEventListener("pointercancel",Mr),Ge.addEventListener("pointerenter",Sr),Ge.addEventListener("pointerleave",Zt);let Rr=new IntersectionObserver(([ze])=>{de.visible=ze.isIntersecting,zt()});Rr.observe(E);let Ir=new ResizeObserver(zt);Ir.observe(E),E.addEventListener("glass-measure",zt);let $r=new MutationObserver(zt);$r.observe(E,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Xr=ze=>{let It=ze.target instanceof Element?ze.target:null;if(!It)G.scrolled=!0;else if(It.contains(E))G.stale=!0;else{let wt=It.getBoundingClientRect(),ht=R.getBoundingClientRect();if(!(wt.right>ht.left&&wt.left<ht.right&&wt.bottom>ht.top&&wt.top<ht.bottom))return}de.repaint=!0,q.wake()};return ce&&addEventListener("scroll",Xr,{passive:!0,capture:!0}),q.add(de),()=>{q.remove(de),clearTimeout(G.timer),W.clearRect(0,0,R.width,R.height),Rr.disconnect(),Ir.disconnect(),E.removeEventListener("glass-measure",zt),$r.disconnect(),removeEventListener("scroll",Xr,{capture:!0}),Ge.removeEventListener("pointerdown",rn),Ge.removeEventListener("pointerup",Mr),Ge.removeEventListener("pointercancel",Mr),Ge.removeEventListener("pointerenter",Sr),Ge.removeEventListener("pointerleave",Zt),delete E.dataset.glassReady,delete E.dataset.glassTone,E.style.removeProperty("--glass-bend");for(let ze of Te)for(let It of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ze.el.style.removeProperty(It);R.style.scale="",J.current=null,re.current=null,me.current=null,en()}},[t,s,a,L,N,ae,g,v,x,h,T]),Ar(on,{children:[ye(Ca,{}),ye("canvas",{ref:j,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var bn=require("react");var Ea=80,ta=Ea*1.35/120,zs=.12,Ls=.35,Rs=100,Ns=80;function yo(t,e,r){let l=getComputedStyle(t).borderTopLeftRadius;return l.endsWith("%")?Math.min(e,r)*parseFloat(l)/100:parseFloat(l)||0}var ko=new WeakMap;function Mo(t,e,r,l,s,a,p,g){let v=ko.get(e);v||ko.set(e,v=new Map);let x=v.get(r);if(!x){let h=e.cloneNode(!0);h.removeAttribute("class"),h.setAttribute("xmlns","http://www.w3.org/2000/svg"),h.setAttribute("width",String(a)),h.setAttribute("height",String(p)),h.style.color=r,x=new Image,x.onload=g,x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(h))}`,v.set(r,x)}x.complete&&x.naturalWidth&&t.drawImage(x,l,s,a,p)}var So=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Ps(t,e,r,l,s,a){let p=r.getBoundingClientRect(),g;try{g=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let v=x=>{if(x instanceof HTMLCanvasElement||x.hasAttribute("data-glass-highlight"))return;let h=getComputedStyle(x);if(h.display==="none"||h.visibility==="hidden")return;let f=x.getBoundingClientRect(),y=f.left-p.left,T=f.top-p.top;if(x instanceof SVGSVGElement){if(f.width<1||f.height<1)return;Mo(t,x,s(h.color),y,T,f.width,f.height,a),Mo(e,x,l,y,T,f.width,f.height,a);return}if(h.display!=="contents"&&f.width>1&&f.height>1){let A=Math.min(parseFloat(h.borderTopLeftRadius)||0,f.width/2,f.height/2);So(h.backgroundColor)&&(t.beginPath(),t.roundRect(y,T,f.width,f.height,A),t.fillStyle=h.backgroundColor,t.fill());let F=parseFloat(h.borderTopWidth)||0;F>0&&h.borderTopStyle!=="none"&&So(h.borderTopColor)&&(t.beginPath(),t.roundRect(y+F/2,T+F/2,f.width-F,f.height-F,Math.max(0,A-F/2)),t.lineWidth=F,t.strokeStyle=h.borderTopColor,t.stroke())}for(let A of x.childNodes)if(A instanceof Element)v(A);else if(A.nodeType===Node.TEXT_NODE&&A.textContent?.trim()){let F=document.createRange();F.selectNodeContents(A);let j=F.getBoundingClientRect();if(j.width<1)continue;let U=A.textContent.trim(),L=h.textTransform==="uppercase"?U.toLocaleUpperCase(g):h.textTransform==="lowercase"?U.toLocaleLowerCase(g):U;for(let[N,ae]of[[t,s(h.color)],[e,l]]){N.font=`${h.fontStyle} ${h.fontWeight} ${h.fontSize} ${h.fontFamily}`,N.letterSpacing=h.letterSpacing==="normal"?"0px":h.letterSpacing,N.textAlign="left",N.textBaseline="alphabetic";let z=N.measureText(L);N.fillStyle=ae,N.fillText(L,j.left-p.left,j.top-p.top+(j.height-z.fontBoundingBoxAscent-z.fontBoundingBoxDescent)/2+z.fontBoundingBoxAscent)}}};v(r)}function To({value:t,disabled:e=!1}){let r=(0,bn.useRef)(null),l=(0,bn.useRef)(null);return(0,bn.useEffect)(()=>{let s=r.current,a=s?.parentElement,p=s?.getContext("2d"),g=e?null:Jn();if(!s||!a||!p||!g)return;let v=window.matchMedia("(prefers-reduced-motion: reduce)"),x=null,h=!1,f=!1,y=-1,T=!1,A=null,F=null,j=!1,U=!1,L=0,N=0,ae=null,z=[0,0,0],J=[1,1,1],re="white",I=[1,1,1],me=V=>{let[he,oe,pe]=V.map(Ne=>Ne<=.04045?Ne/12.92:((Ne+.055)/1.055)**2.4);return .2126*he+.7152*oe+.0722*pe},Be=V=>{let he=g.resolveColor(V),oe=me([0,1,2].map(Ne=>Xe(I[Ne],he[Ne],he[3]))),pe=me(I);return(Math.max(oe,pe)+.05)/(Math.min(oe,pe)+.05)},b=V=>Be(re)>=Be(V)?re:V,R={x:0,v:0},E={x:0,v:0},W={x:0,v:0},q={x:0,v:0},ce={x:0,v:0},_={x:0,v:0},Q={x:1,v:0},$=V=>{R.x=V.x,E.x=V.y,W.x=V.w,q.x=V.h,ce.x=V.r??Math.min(V.w,V.h)/2,R.v=E.v=W.v=q.v=ce.v=0},ue=()=>[...a.querySelectorAll('[role="radio"], [role="tab"]')].map(V=>{let he=a.getBoundingClientRect(),oe=V.getBoundingClientRect();return{el:V,x:oe.left-he.left+oe.width/2,y:oe.top-he.top+oe.height/2,w:oe.width,h:oe.height}}),dt=(V,he)=>{let oe=null,pe=1/0;for(let Ne of ue()){let Ke=Math.abs(Ne.x-V)+Math.abs(Ne.y-he)*4;Ke<pe&&(pe=Ke,oe=Ne)}return oe},Dt=()=>{h=!1,_.x=_.v=0,j=U=!1,Q.x=1,Q.v=0,ae?.cancel(),ae=null,x&&$(x),delete a.dataset.glassMoving,delete a.dataset.glassTraveling,Re.dirty=!0,setTimeout(()=>{let V=a.querySelector("[data-glass-highlight]")?.parentElement;!h&&V&&(re=getComputedStyle(V).color)},400)},je=!1,Ee=()=>{h||!x||($(x),h=!0)},Re={canvas:s,ctx:p,dirty:!1,visible:!1,step:(V,he)=>{if(!h||!x)return!1;if(he)return Dt(),!1;let oe=x;if(A!==null){let ct=ue(),ut=dt(A,F??E.x);if(ut&&ct.length){let Et=ct.map(de=>de.x);oe={x:fe(A,Math.min(...Et),Math.max(...Et)),y:ut.y,w:ut.w,h:ut.h,r:x.r}}}else j&&(oe={x:R.x,y:E.x,w:W.x,h:q.x,r:x.r});let pe=A!==null?fr.drag:fr.slide,Ne=Ut(R,oe.x,pe,V),Ke=Ut(E,oe.y,pe,V),Je=Ut(W,oe.w,pe,V),$e=Ut(q,oe.h,pe,V),st=oe.r!==null&&Ut(ce,oe.r,pe,V),tt=A===null&&Math.hypot(R.x-oe.x,E.x-oe.y)>x.w*.06;je&&!tt&&!f&&!j&&!U&&g.light(Re,{brief:!0}),je=tt;let Ct=f||tt||j;!Ct||U?delete a.dataset.glassTraveling:"glassMoving"in a.dataset&&(a.dataset.glassTraveling="");let Ft=Ut(_,Ct?1:0,fr.press,V),xt=Ut(Q,U?0:1,fr.press,V);if(U&&Q.x<.02)return Dt(),!1;let Ce=Ne||Ke||Je||$e||Ft||st||xt;return!Ce&&!f&&!j&&!g.lit(Re)&&Dt(),Ce},lens:()=>{if(!h||!x)return null;let V=fe(Q.x,0,1.15);if(V<.02)return null;let he=fe(_.x,-.12,1.15),oe=fe(_.x),pe=1-oe,Ne=16,Ke=Math.max(x.h,q.x),Je=Math.round(Ke*.3+6),$e=Math.round(Ke*1.1+8),st=a.getBoundingClientRect(),tt=q.x/Ea*V,Ct=1+Ls*he,Ft=W.x/2*(1+zs*he)*V,xt=q.x/2*Ct*V,Ce=Xe(Ea*.42,62*ta,oe),ct=x.r===null,ut=ct?999:Math.min(ce.x*Ct*V,Ft,xt);return{left:-Ne,top:-Je,width:a.offsetWidth+2*Ne,height:a.offsetHeight+Je+$e,unit:tt,cx:Ne+R.x,cy:Je+E.x,hx:Ft,hy:xt,radius:ut,bodyX:0,bevel:ct?Ce:Math.min(Ce,ut/tt*1.2),band:ct?void 0:Ce*.35,shadow:.12*Xe(.55,1,oe),shadowSoftness:34*ta*Xe(.6,1,oe),shadowOffset:22*ta*Xe(.5,1,oe),strength:oe,color:z,surface:J,edgeClear:0,refraction:{paint:(Et,de)=>{Et.translate(Ne,Je),de.translate(Ne,Je),Ps(Et,de,a,re,b,()=>{Re.dirty=!0,g.wake()})},refract:Xe(6,37,oe)*ta*Xe(.06,1,oe),magnify:.12*oe,dispersion:.12*oe,blurCenter:Xe(.35,4,pe),blurEdge:Xe(2.2,4,pe),frost:pe},cursorLight:!0,pointerLight:!0,reflection:{height:Ke,paint:(Et,de)=>{Yn(Et,document.body,{left:st.left-Ne,top:st.top-Je,width:a.offsetWidth+2*Ne,height:a.offsetHeight+Je+$e},de,{skip:kr=>kr===s||kr.hasAttribute("data-glass-skip"),onStale:()=>{Re.dirty=!0,g.wake()}})}},screenX:st.left+R.x,screenY:st.top+E.x}},drawn:()=>{!h||"glassMoving"in a.dataset||(a.dataset.glassMoving="",a.dataset.glassTraveling="")},lost:()=>{clearTimeout(L),clearTimeout(N),f=!1,y=-1,A=F=null,Dt()}},B=()=>{let V=a.querySelector("[data-glass-highlight]"),he=V?.parentElement;if(!V||!he)return null;let oe=a.getBoundingClientRect(),pe=he.getBoundingClientRect();if(pe.width<2||pe.height<2)return null;let Ne=g.resolveColor(getComputedStyle(V).backgroundColor);z=[Ne[0],Ne[1],Ne[2]];let Ke=g.resolveColor(Kn(a.parentElement));J=[Ke[0],Ke[1],Ke[2]];let Je=g.resolveColor(getComputedStyle(a).backgroundColor);I=[Xe(Ke[0],Je[0],Je[3]),Xe(Ke[1],Je[1],Je[3]),Xe(Ke[2],Je[2],Je[3])];let $e=getComputedStyle(he);h||(re=$e.color);let st=yo(V,pe.width,pe.height);($e.overflowX!=="visible"||$e.overflowY!=="visible")&&(st=Math.max(st,yo(he,pe.width,pe.height)));let tt=pe.width,Ct=pe.height;return{x:pe.left-oe.left+tt/2,y:pe.top-oe.top+Ct/2,w:tt,h:Ct,r:st>=Math.min(tt,Ct)/2-.5?null:st}},Jt=V=>{let he=re,oe=x,pe=B();if(!(pe&&oe&&Math.abs(pe.x-oe.x)<.5&&Math.abs(pe.y-oe.y)<.5&&Math.abs(pe.w-oe.w)<.5&&Math.abs(pe.h-oe.h)<.5&&pe.r===oe.r)){if(j&&(j=U=!1,clearTimeout(N),ae?.cancel(),ae=null),!V||T||!pe||!oe||!Re.visible||v.matches){x=pe,h&&!f&&Dt();return}re=he,Ee(),x=pe,g.wake()}};l.current=Jt,Jt(!1);let ot=0,gr=0,Tt=!1,yr=V=>V.clientX-a.getBoundingClientRect().left,_t=()=>{if(L=0,!f||h||!x||!Re.visible)return;let V=A??ot,he=dt(V,gr);if(!he)return;let oe=ue().map(Ne=>Ne.x);$({x:fe(V,Math.min(...oe),Math.max(...oe)),y:he.y,w:he.w,h:he.h,r:x.r}),Q.x=Q.v=0,_.x=1,_.v=0,j=h=!0,A=V,F=gr;let pe=a.querySelector("[data-glass-highlight]");ae=pe?.animate([{opacity:getComputedStyle(pe).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,g.wake()},mr=()=>{N=0,!(!j||f)&&(U=!0,ae?.reverse(),g.wake())},G=V=>{if(V.pointerId!==y)return;let he=yr(V);!Tt&&Math.abs(he-ot)<4||(Tt=!0,A=he,L&&(clearTimeout(L),_t()),g.wake())},Xt=V=>{if(V.pointerId===y){if(y=-1,removeEventListener("pointermove",G),removeEventListener("pointerup",Xt),removeEventListener("pointercancel",Xt),clearTimeout(L),L=0,f=!1,Tt&&A!==null&&V.type==="pointerup"){let he=dt(A,F??E.x);he&&!he.el.querySelector("[data-glass-highlight]")?(he.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),he.el.click()):j=!1}j&&(V.type==="pointercancel"?mr():N=window.setTimeout(mr,Ns)),A=F=null,g.wake()}},bt=V=>{if(T=!1,V.button!==0||y!==-1||v.matches||!x||!Re.visible)return;let he=V.target instanceof Element?V.target.closest('[role="radio"], [role="tab"]'):null;if(!he)return;clearTimeout(L),clearTimeout(N),U&&Dt(),f=!0,y=V.pointerId,Tt=!1,ot=yr(V),gr=V.clientY-a.getBoundingClientRect().top,!h&&!he.querySelector("[data-glass-highlight]")&&!he.matches(':disabled, [aria-disabled="true"], [data-disabled]')?L=window.setTimeout(_t,Rs):Ee(),addEventListener("pointermove",G),addEventListener("pointerup",Xt),addEventListener("pointercancel",Xt),g.wake()},or=()=>{T=!0};a.addEventListener("pointerdown",bt),a.addEventListener("keydown",or,{capture:!0});let Me=a.style.touchAction;a.style.touchAction="pan-y";let De=new IntersectionObserver(([V])=>{Re.visible=V.isIntersecting});De.observe(a);let Te=new ResizeObserver(()=>{h||Jt(!1)});return Te.observe(a),g.add(Re),()=>{g.remove(Re),p.clearRect(0,0,s.width,s.height),De.disconnect(),Te.disconnect(),a.removeEventListener("pointerdown",bt),a.removeEventListener("keydown",or,{capture:!0}),removeEventListener("pointermove",G),removeEventListener("pointerup",Xt),removeEventListener("pointercancel",Xt),clearTimeout(L),clearTimeout(N),ae?.cancel(),a.style.touchAction=Me,l.current=null,delete a.dataset.glassMoving,delete a.dataset.glassTraveling}},[e]),(0,bn.useEffect)(()=>{l.current?.(!0)},[t]),Ar(on,{children:[ye(Ca,{}),ye("canvas",{ref:r,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}function Pn(t,e,r,l,s,a){let p=Math.max(0,Math.min(a,l/2,s/2));t.beginPath(),t.roundRect(e,r,Math.max(l,0),Math.max(s,0),p)}function Co(t,e){let{x:r,y:l,length:s,height:a,fillEnd:p}=e;Pn(t,r,l-a/2,s,a,a/2),t.fillStyle=e.track,t.fill();let g=Math.max(r+a,p);p<=r||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,Pn(t,r,l-a/2,g-r,a,a/2),t.fillStyle=e.accent,t.fill(),t.restore())}function za(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function xn(t,e,r,l,s){let a=t.x-e;if(l>.9995){let g=t.v+r*a,v=Math.exp(-r*s);t.x=e+(a+g*s)*v,t.v=(t.v-r*g*s)*v}else{let g=r*Math.sqrt(1-l*l),v=(t.v+l*r*a)/g,x=Math.exp(-l*r*s),h=Math.cos(g*s),f=Math.sin(g*s),y=(a*h+v*f)*x;t.x=e+y,t.v=x*g*(v*h-a*f)-l*r*y}let p=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return p&&(t.x=e,t.v=0),!p}var An={omega:16,zeta:.6};var Br=(t,e,r)=>t+(e-t)*r,Bn=t=>Math.max(0,Math.min(1,t)),ra={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function La(t,e,r,l,s=ra){let a=Math.max(-.12,Math.min(1.15,t)),p=Bn(t),g=Br(e.w/2,r.w/2,a),v=Br(e.h/2,r.h/2,a),x=l*(1-p),h=1-x;return{hx:g,hy:v,radius:Math.min(Br(e.h/2,s.cornerRadius,p),Math.min(g,v)-1),bevel:Math.max(Br(e.h*.42,s.bevelWidth,p),2),refract:Br(s.restRefraction,s.refraction,p)*Br(.06,1,h),mag:s.magnification*p,disp:s.dispersion*h,blurCenter:Br(s.blurCenter,s.frostBlur,x),blurEdge:Br(s.blurEdge,s.frostBlur,x),frost:x,rim:s.rimIntensity*Br(.04,1,h),caustic:s.causticStrength*h,inner:s.innerShading*h,topRefl:s.topReflection*h,shadowOpacity:s.shadowOpacity*Br(.55,1,p)*h,shadowSoftness:s.shadowSoftness*Br(.6,1,p),shadowOffset:s.shadowOffset*Br(.5,1,p)}}var _r=require("react");var Eo={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function zo(t){let e=t.replace("#",""),r=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}var As=2.27;function Bs(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var Ds=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),Fs=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Is=`#version 300 es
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
`,Lo=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function Ro(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function No(t){let e=t.closest("[data-theme]")?.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function Ra(t,e){let[r,l,s]=zo(e);t[0]=r,t[1]=l,t[2]=s}async function Os(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let r=e,l=0,s=0,a,p=new Float32Array(0),g=!1;function v(){let b=(_,Q)=>{let $=r.createShader(_);return r.shaderSource($,Q),r.compileShader($),$},R=b(r.VERTEX_SHADER,Fs),E=b(r.FRAGMENT_SHADER,Is),W=r.createProgram();if(r.attachShader(W,R),r.attachShader(W,E),r.bindAttribLocation(W,0,"aPos"),r.bindAttribLocation(W,1,"aUv"),r.linkProgram(W),!r.getProgramParameter(W,r.LINK_STATUS)){if(r.isContextLost())return!1;for(let _ of[R,E])r.getShaderParameter(_,r.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",r.getShaderInfoLog(_));throw new Error("The glass shader did not link")}r.useProgram(W),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,Ds,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8);let q=r.getUniformBlockIndex(W,"Lens");r.uniformBlockBinding(W,q,0);let ce=r.getActiveUniforms(W,r.getUniformIndices(W,[...Lo]),r.UNIFORM_OFFSET);return a=Object.fromEntries(Lo.map((_,Q)=>[_,ce[Q]/4])),p=new Float32Array(r.getActiveUniformBlockParameter(W,q,r.UNIFORM_BLOCK_DATA_SIZE)/4),r.bindBufferBase(r.UNIFORM_BUFFER,0,r.createBuffer()),r.bufferData(r.UNIFORM_BUFFER,p.byteLength,r.DYNAMIC_DRAW),r.uniform1i(r.getUniformLocation(W,"uBack"),0),r.uniform1i(r.getUniformLocation(W,"uFront"),1),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),!0}g=v();function x(b,R,E,W){return r.activeTexture(r.TEXTURE0+R),b?r.bindTexture(r.TEXTURE_2D,b):(b=r.createTexture(),r.bindTexture(r.TEXTURE_2D,b),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,W?r.LINEAR_MIPMAP_LINEAR:r.LINEAR)),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,E),W&&r.generateMipmap(r.TEXTURE_2D),b}let h=new Set,f=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,T=()=>{y||(y=requestAnimationFrame(Be))};t.addEventListener("webglcontextlost",b=>{b.preventDefault(),g=!1}),t.addEventListener("webglcontextrestored",()=>{for(let b of h)b.bgTex=b.fgTex=null,b.dirty=!0;l=t.width,s=t.height,g=v(),T()});let A=new IntersectionObserver(b=>{for(let R of b)for(let E of h)E.canvas===R.target&&(E.visible=R.isIntersecting,E.visible&&(E.dirty=!0));T()}),F=()=>{h.forEach(b=>b.dirty=!0),T()};new MutationObserver(F).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(F).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function j(b,R){let E=Math.min(window.devicePixelRatio||1,2),W=Math.max(2,Math.round(R.width*E)),q=Math.max(2,Math.round(R.height*E));if(!(W===b.devW&&q===b.devH&&E===b.dpr)){b.devW=W,b.devH=q,b.dpr=E,b.canvas.width=W,b.canvas.height=q;for(let ce of[b.bgCanvas,b.fgCanvas])ce.width=W,ce.height=q}}let U={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",b=>{U.x=b.clientX,U.y=b.clientY,U.active=!0,U.moved=!0,T()},{passive:!0}),window.addEventListener("scroll",()=>{U.moved=!0,T()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{U.active=!1,U.moved=!0,T()});for(let b of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(b,T,{passive:!0,capture:!0});let L={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",b=>{!He.on||b.pointerId!==L.id||(L.x=b.clientX,L.y=b.clientY,L.over=b.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",b=>{!He.on||b.button!==0||Rn.has(b)||(L.x=b.clientX,L.y=b.clientY,L.over=b.target,L.id=b.pointerId)},{passive:!0,capture:!0});let N=b=>{if(b.pointerId===L.id){L.id=-1;for(let R of h)R.light.press=!1}};window.addEventListener("pointerup",N,{passive:!0,capture:!0}),window.addEventListener("pointercancel",N,{passive:!0,capture:!0});let ae=b=>{if(b.key!==" "&&b.key!=="Enter")return;let R=b.type==="keydown";if(R&&(!He.on||b.repeat))return;let E=document.activeElement;for(let W of h){let q=W.canvas.parentElement,ce=R&&!!E&&!!q&&(q.contains(E)||E.contains(q));ce&&!W.light.key&&!W.light.press&&(W.light.x=W.light.y=0),W.light.key=ce}T()};window.addEventListener("keydown",ae,!0),window.addEventListener("keyup",ae,!0),window.addEventListener("focusout",()=>{for(let b of h)b.light.key=!1;T()},!0);function z(b,R,E,W){let q=b.light,ce=b.u.light;if(!He.on&&q.glow.x===0&&ce[3]===0)return{changed:!1,moving:!1};if(He.on&&b.lensHx>0&&L.id!==-1&&!q.press){let Re=b.canvas.getBoundingClientRect(),B=Re.left+b.lensX*R.unit,Jt=Re.top+b.lensY*R.unit,ot=b.canvas.parentElement;Math.abs(L.x-B)<=b.lensHx*R.unit&&Math.abs(L.y-Jt)<=b.lensHy*R.unit&&ot&&L.over instanceof Node&&ot.contains(L.over)&&!ot.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(q.press=!0,q.x=L.x-B,q.y=L.y-Jt)}let _=q.press||q.key,Q=He.on&&_?He.press:0,$=!1;W?(q.glow.x=Q,q.glow.v=0):$=Ut(q.glow,Q,_?{omega:2*Math.PI/Math.max(He.rise,.01),zeta:Math.min(1,Math.max(.05,1-He.riseBounce))}:{omega:2*Math.PI/Math.max(He.fade,.01),zeta:1},E);let ue=Math.min(1,Math.max(0,q.glow.x)),dt=No(b.canvas)==="dark"?He.strengthDark:He.strength,Dt=Math.min(Math.max(He.sizeMin,He.sizeMax),Math.max(He.sizeMin,He.size*2*Math.max(b.lensHx,b.lensHy)*R.unit)),je=ue>0?[q.x/R.unit,q.y/R.unit,Dt/R.unit,ue*Math.min(1,Math.max(0,dt))]:[0,0,1,0],Ee=je[0]!==ce[0]||je[1]!==ce[1]||je[2]!==ce[2]||je[3]!==ce[3];if(Ee)for(let Re=0;Re<4;Re++)ce[Re]=je[Re];return{changed:Ee,moving:$}}function J(b,R){let E=b.canvas.getBoundingClientRect(),W=U.x-(E.left+b.lensX*R.unit),q=U.y-(E.top+b.lensY*R.unit),_=Math.hypot(W,q)>.5?Math.round(Math.atan2(q,W)*(360/Math.PI)):b.aim,Q=R.cursorLight?U.mix:0,$=Q===b.u.lightMix&&(Q===0||_===b.aim);return _!==b.aim&&(b.aim=_,b.u.lightDir[0]=Math.cos(_*Math.PI/360),b.u.lightDir[1]=Math.sin(_*Math.PI/360)),b.u.lightMix=Q,!$}function re(b){if(!g||!b.bgTex||!b.fgTex)return;(l<b.devW||s<b.devH)&&(l=t.width=Math.max(l,b.devW),s=t.height=Math.max(s,b.devH)),r.viewport(0,s-b.devH,b.devW,b.devH),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,b.bgTex),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,b.fgTex);let R=b.u;p.set(R.size,a.uSize),p[a.uUnit]=R.unit,p[a.uDevicePx]=R.devicePx,p[a.uBlurShift]=R.blurShift,p.set(R.center,a.uCenter),p.set(R.half,a.uHalf),p[a.uRadius]=R.radius,p[a.uBevel]=R.bevel,p[a.uRefract]=R.refract,p[a.uMag]=R.mag,p[a.uDisp]=R.disp,p[a.uBlurC]=R.blurC,p[a.uBlurE]=R.blurE,p[a.uFrost]=R.frost,p[a.uRim]=R.rim,p[a.uCaustic]=R.caustic,p[a.uInner]=R.inner,p[a.uTopRefl]=R.topRefl,p[a.uShOp]=R.shOp,p[a.uShSoft]=R.shSoft,p[a.uShOff]=R.shOff,p.set(R.stretch,a.uStretch),p.set(R.shift,a.uShift),p.set(R.frostCenter,a.uFrostCenter),p.set(R.frostEdge,a.uFrostEdge),p.set(R.surface,a.uSurface),p[a.uLensOn]=R.lensOn,p.set(R.lightDir,a.uLightDir),p[a.uLightMix]=R.lightMix,p.set(R.light,a.uLight),p[a.uFgHide]=R.fgHide,r.bufferSubData(r.UNIFORM_BUFFER,0,p),r.drawArrays(r.TRIANGLES,0,6),b.ctx.clearRect(0,0,b.devW,b.devH),b.ctx.drawImage(t,0,0,b.devW,b.devH,0,0,b.devW,b.devH)}function I(b,R){let E=performance.now(),W=b.spec();j(b,W);let q=No(b.canvas),ce=Eo[q],_=b.bgCanvas.getContext("2d"),Q=b.fgCanvas.getContext("2d");for(let dt of[_,Q])dt.setTransform(1,0,0,1,0,0),dt.clearRect(0,0,b.devW,b.devH),dt.setTransform(b.dpr,0,0,b.dpr,0,0);let $=W.draw(_,Q,ce,q);g&&(b.bgTex=x(b.bgTex,0,b.bgCanvas,!0),b.fgTex=x(b.fgTex,1,b.fgCanvas,!1));let ue=b.u;ue.size[0]=b.devW,ue.size[1]=b.devH,ue.unit=W.unit*b.dpr,ue.devicePx=1/(W.unit*b.dpr),ue.blurShift=Math.log2(Math.max(W.unit*b.dpr/As,.001)),ue.center[0]=$.x,ue.center[1]=$.y,ue.half[0]=Math.max($.hx,.5),ue.half[1]=Math.max($.hy,.5),ue.radius=Math.max(0,Math.min($.radius,Math.min($.hx,$.hy)-.5)),ue.bevel=Math.max($.bevel,1),ue.refract=$.refract,ue.mag=$.mag,ue.disp=$.disp,ue.blurC=$.blurCenter,ue.blurE=$.blurEdge,ue.frost=$.frost,ue.rim=$.rim,ue.caustic=$.caustic,ue.inner=$.inner,ue.topRefl=$.topRefl,ue.shOp=$.shadowOpacity,ue.shSoft=$.shadowSoftness,ue.shOff=$.shadowOffset,ue.stretch[0]=$.stretchX,ue.stretch[1]=$.stretchY,ue.shift[0]=$.shiftX,ue.shift[1]=0,Ra(ue.frostCenter,$.frostCenter??ce.frostCenter),Ra(ue.frostEdge,$.frostEdge??ce.frostEdge),(R||!b.surface)&&(b.surface=getComputedStyle(b.canvas).getPropertyValue("--glass-surface").trim()||ce.surface),Ra(ue.surface,b.surface.startsWith("#")?b.surface:ce.surface),ue.lensOn=$.visible===!1?0:1,ue.fgHide=W.fgUnderLens??0,b.lensX=$.x,b.lensY=$.y,b.lensHx=$.visible===!1?0:$.hx*$.stretchX,b.lensHy=$.visible===!1?0:$.hy*$.stretchY,J(b,W),re(b),b.renders++,b.renderMs+=performance.now()-E}let me=0;function Be(b){y=0;let R=me?Math.min((b-me)/1e3,1/30):1/60;me=b;let E=U.active?1:0,W=U.mix;U.mix=f.matches?E:U.mix+(E-U.mix)*Math.min(1,R*6),Math.abs(U.mix-E)<.002&&(U.mix=E);let q=U.moved||U.mix!==W;U.moved=!1;let ce=U.mix!==E;for(let _ of h){let Q=_.spec(),$=Q.step?.(R,f.matches)??!1;if($&&(ce=!0),!_.visible)continue;let ue=z(_,Q,R,f.matches);if(ue.moving&&(ce=!0),$||_.dirty||Q.alwaysRender){let dt=_.dirty;_.dirty=!1,I(_,dt),Q.alwaysRender&&(ce=!0)}else if(q&&_.devW>0){let dt=_.spec();(dt.cursorLight&&J(_,dt)||ue.changed)&&re(_)}else ue.changed&&_.devW>0&&re(_)}ce?y=requestAnimationFrame(Be):me=0}return T(),{async createView(b,R){let E={canvas:b,ctx:b.getContext("2d",{willReadFrequently:!1}),spec:R,bgCanvas:Ro(),fgCanvas:Ro(),bgTex:null,fgTex:null,u:Bs(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return h.add(E),A.observe(b),j(E,R()),T(),{invalidate:()=>{E.dirty=!0,T()},stats:()=>({renders:E.renders,ms:E.renderMs}),dispose:()=>{h.delete(E),A.unobserve(b),r.deleteTexture(E.bgTex),r.deleteTexture(E.fgTex)}}}}}var Po=null;function Ao(){return Po??=Os(),Po}function Na(t){let e=(0,_r.useRef)(null),r=(0,_r.useRef)(t);r.current=t;let l=(0,_r.useRef)(null);(0,_r.useEffect)(()=>{let p=e.current;if(!p)return;let g=!1;return Promise.resolve(Ao()).then(v=>v.createView(p,()=>r.current)).then(v=>{g?v.dispose():l.current=v}).catch(v=>console.warn("Liquid glass renderer unavailable",v)),()=>{g=!0,l.current?.dispose(),l.current=null}},[]),(0,_r.useEffect)(()=>{l.current?.invalidate()});let s=(0,_r.useCallback)(()=>l.current?.invalidate(),[]),a=(0,_r.useCallback)(()=>l.current?.stats()??{renders:0,ms:0},[]);return{canvasRef:e,invalidate:s,stats:a}}function Gs(t,e){if(!t&&!e)return;let r=t==="dark"?{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24,dark:{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24}}:t==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}}:{};return{...r,...e,...r.dark||e?.dark?{dark:{...r.dark,...e?.dark}}:{}}}var Bt=(0,vr.forwardRef)(function({children:e,variant:r="clear",size:l="sm",icon:s,iconPosition:a="start",material:p,tint:g,blur:v,pull:x=!0,swell:h=!0,swap:f=!0,glassDisabled:y=!1,theme:T,optics:A,className:F="",type:j="button",...U},L){let N=p??(r==="tinted"||r==="danger"?"tinted":"clear"),ae=g??(N==="clear"?r==="pill"?.72:.62:void 0),z=v??(N==="clear"?2.5:0),J=(0,vr.useMemo)(()=>Gs(T,A),[T,A]),re=s?f?ye(ea,{children:s}):s:null,I=e!=null&&e!==!1?f?ye(ea,{children:e}):e:null;return Ar("button",{ref:L,type:j,"data-glass-host":"","data-glass-variant":r,className:`rd-gbtn rd-gbtn-${r} rd-gbtn-${l} ${F}`.trim(),...U,children:[ye(mn,{material:N,tint:ae,blur:z,pull:x,swell:h,disabled:y,optics:J},T||"auto"),a==="start"&&re,I,a==="end"&&re]})});function vn({options:t,value:e,onValueChange:r,role:l="radiogroup",size:s="sm",glassDisabled:a=!1,className:p="",fullWidth:g=!1,...v}){let x=(0,vr.useRef)(null),h=y=>{let T=t.filter(N=>!N.disabled);if(T.length===0)return;let A=Math.max(0,T.findIndex(N=>N.value===e)),F=-1;if(y.key==="ArrowRight"||y.key==="ArrowDown"?F=(A+1)%T.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?F=(A-1+T.length)%T.length:y.key==="Home"?F=0:y.key==="End"&&(F=T.length-1),F<0)return;y.preventDefault();let j=T[F];r(j.value);let U=x.current?.querySelectorAll('[data-seg-option="true"]');(U?Array.from(U).find(N=>N.dataset.segValue===j.value):null)?.focus()},f=l==="tablist"?"tab":"radio";return Ar("div",{ref:x,role:l,"aria-label":v["aria-label"],"data-glass-host":"",onKeyDown:h,className:`rd-gseg rd-gseg-${s} ${g?"rd-gseg-full":""} ${p}`.trim(),children:[ye(To,{value:e,disabled:a}),t.map(y=>{let T=y.value===e;return Ar("button",{type:"button",role:f,"data-seg-option":"true","data-seg-value":y.value,"aria-selected":f==="tab"?T:void 0,"aria-checked":f==="radio"?T:void 0,tabIndex:T?0:-1,disabled:y.disabled,title:y.title,"aria-label":y["aria-label"],onClick:()=>{y.disabled||r(y.value)},className:`rd-gseg-item ${T?"is-selected":""}`,children:[T&&ye("span",{"aria-hidden":"true","data-glass-highlight":"",className:"rd-gseg-hl"}),Ar("span",{className:"rd-gseg-label",children:[y.icon&&ye("span",{className:"rd-gseg-icon",children:y.icon}),ye("span",{children:y.label}),y.count!==void 0&&ye("span",{className:"rd-gseg-count",children:y.count})]})]},y.value)})]})}var Pa={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0};function Bo({value:t,onValueChange:e,placeholder:r,clearLabel:l="Clear",start:s,glassDisabled:a=!1,theme:p,className:g="","aria-label":v,onKeyDown:x}){let h=(0,vr.useRef)(null),f=t.length>0,y=(0,vr.useMemo)(()=>p==="dark"?{...Pa,tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.22,outlineColor:"#000000",outlineAlpha:.28,dark:{tintColor:"#252834",tint:.7,borderColor:"#ffffff",borderAlpha:.22}}:p==="light"?{...Pa,tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",tint:.74,borderColor:"#000000",borderAlpha:.08}}:Pa,[p]);return Ar("div",{"data-glass-host":"",className:`rd-gsearch ${f?"has-value":""} ${g}`.trim(),onClick:T=>{T.target!==h.current&&!T.target?.closest?.("[data-glass-drop]")&&h.current?.focus()},children:[ye(mn,{material:"clear",tint:p==="dark"?.7:.74,blur:3.5,swell:!1,pull:!1,droplet:f?"apart":"merged",disabled:a,optics:y},p||"auto"),s&&ye("span",{className:"rd-gsearch-start","aria-hidden":"true",children:s}),ye("input",{ref:h,type:"text",name:"rd-search",role:"searchbox",className:"rd-gsearch-input",value:t,placeholder:r,"aria-label":v||r,onChange:T=>e(T.target.value),onKeyDown:T=>{if(T.key==="Escape"&&f){T.preventDefault(),T.stopPropagation(),e("");return}x?.(T)}}),ye("span",{"aria-hidden":"true",className:"rd-gsearch-spacer",style:{width:f?36:0}}),ye("button",{type:"button","data-glass-drop":"","aria-label":l,"aria-hidden":!f||void 0,tabIndex:f?0:-1,className:`rd-gsearch-drop ${f?"is-out":""}`,onClick:T=>{T.stopPropagation(),e(""),h.current?.focus()},children:ye("span",{"aria-hidden":"true",className:"rd-gsearch-cross",children:ye("svg",{viewBox:"0 0 24 24",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",children:ye("path",{d:"M7 7l10 10M17 7 7 17"})})})})]})}var Fr={w:137,h:60},sn={w:81,h:51},Do=(Fr.h-sn.h)/2,Lr={x:42,top:34,bottom:84},Hs={sm:20,md:24},Aa={speed:.11,window:80};function $s({checked:t,sim:e,unit:r,w:l,h:s,travel:a,color:p}){let{canvasRef:g}=Na({width:(Fr.w+Lr.x*2)*r,height:(Fr.h+Lr.top+Lr.bottom)*r,unit:r,cursorLight:!0,step(v,x){let h=e.current,f=h.dragPos??(t?1:0);if(x)return h.pos={x:f,v:0},h.press={x:h.pressed?1:0,v:0},!1;let y=h.dragPos===null&&Math.abs(h.pos.x-f)>.08,T=h.dragPos!==null?xn(h.pos,f,40,1,v):xn(h.pos,f,15,.7,v),A=xn(h.press,h.pressed||y?1:0,An.omega,An.zeta,v);return T||A},draw(v,x,h){let f=e.current;Co(v,{x:Lr.x*r,y:(Lr.top+Fr.h/2)*r,length:l,height:s,fillEnd:(Lr.x+Fr.w)*r,track:h.track,accent:p??h.accent,fillOpacity:Bn(f.pos.x)});let y=1.55,T=sn.h*y/120,A={...za(ra,T),refraction:26,cornerRadius:999};return{...La(f.press.x,sn,{w:sn.w*y,h:sn.h*y},1,A),x:Lr.x+Do+sn.w/2+f.pos.x*a,y:Lr.top+Fr.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}});return ye("canvas",{ref:g,"aria-hidden":"true",className:"rd-gswitch-canvas",style:{left:-Lr.x*r,top:-Lr.top*r,width:(Fr.w+Lr.x*2)*r,height:(Fr.h+Lr.top+Lr.bottom)*r}})}function yn({checked:t,onChange:e,disabled:r=!1,size:l="sm",color:s,glassDisabled:a=!1,"aria-label":p,className:g=""}){let v=Hs[l]/Fr.h,x=Fr.w*v,h=Fr.h*v,f=Fr.w-sn.w-Do*2,y=(0,vr.useRef)({pos:{x:t?1:0,v:0},press:{x:0,v:0},pressed:!1,dragPos:null}),T=(0,vr.useRef)(null),A=(0,vr.useRef)(!1),F=N=>N.clientX-N.currentTarget.getBoundingClientRect().left,j=N=>{if(!(r||N.button!==0||T.current)){try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}y.current.pressed=!0,T.current={id:N.pointerId,startX:F(N),startPos:t?1:0,moved:!1,trail:[{x:F(N),t:N.timeStamp}]}}},U=N=>{let ae=T.current;if(!ae||N.pointerId!==ae.id)return;for(ae.trail.push({x:F(N),t:N.timeStamp});ae.trail.length>2&&N.timeStamp-ae.trail[0].t>Aa.window;)ae.trail.shift();let z=F(N)-ae.startX;!ae.moved&&Math.abs(z)<3||(ae.moved=!0,y.current.dragPos=Bn(ae.startPos+z/(f*v)))},L=N=>{let ae=T.current;if(ae&&N.pointerId!==ae.id)return;T.current=null;let z=y.current;if(z.pressed=!1,!ae)return;if(N.type==="pointercancel"){z.dragPos=null;return}let J=ae.trail[0],re=N.timeStamp-J.t,I=re>0&&re<=Aa.window*2?(F(N)-J.x)/re:0,me=ae.moved?Math.abs(I)>=Aa.speed?I>0:(z.dragPos??0)>.5:!t;z.dragPos=null,A.current=!0,e(me)};return ye("button",{type:"button",role:"switch","aria-checked":t,"aria-label":p,disabled:r,onPointerDown:j,onPointerMove:U,onPointerUp:L,onPointerCancel:L,onClick:()=>{if(A.current){A.current=!1;return}r||e(!t)},className:`rd-gswitch ${t?"is-on":""} ${a?"is-frosted":""} ${g}`.trim(),style:{width:x,height:h},children:a?ye("span",{"aria-hidden":"true",className:"rd-gswitch-fallback"}):ye($s,{checked:t,sim:y,unit:v,w:x,h,travel:f,color:s})})}var Dr=100,Qr={x:28,top:28,bottom:72},wn=1.2,Us=.55;function Ws({checked:t,box:e,pressedRef:r,color:l}){let s=e/Dr,a=(0,vr.useRef)({fill:{x:t?1:0,v:0},press:{x:0,v:0}}),p={width:(Dr+Qr.x*2)*s,height:(Dr+Qr.top+Qr.bottom)*s},{canvasRef:g}=Na({...p,unit:s,cursorLight:!0,step(v,x){let h=a.current;if(x)return h.fill={x:t?1:0,v:0},h.press={x:r.current?1:0,v:0},!1;let f=xn(h.fill,t?1:0,18,1,v),y=xn(h.press,r.current?1:0,An.omega,An.zeta,v);return f||y},draw(v,x,h){let f=a.current,y=Qr.x*s,T=Qr.top*s,A=30,F=A/Dr*e;Pn(v,y,T,e,e,F),v.fillStyle=h.well,v.fill();let j=Bn(f.fill.x);if(j>0){if(v.save(),v.globalAlpha=j,Pn(v,y,T,e,e,F),v.fillStyle=l??h.accent,v.fill(),j>.02){let z=y+e/2,J=T+e/2,re=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Be,b])=>[z+Be*e,J+b*e]),I=Math.hypot(re[1][0]-re[0][0],re[1][1]-re[0][1]),me=Math.hypot(re[2][0]-re[1][0],re[2][1]-re[1][1]);v.strokeStyle="#ffffff",v.lineWidth=e*.13,v.lineCap="round",v.lineJoin="round",v.setLineDash([I+me,I+me]),v.lineDashOffset=(I+me)*(1-j),v.beginPath(),v.moveTo(re[0][0],re[0][1]),v.lineTo(re[1][0],re[1][1]),v.lineTo(re[2][0],re[2][1]),v.stroke()}v.restore()}let U=1.18,L=za(ra,Dr*wn*U/120),N={...L,restRefraction:L.refraction*Us,cornerRadius:A*wn*U},ae=La(f.press.x,{w:Dr*wn,h:Dr*wn},{w:Dr*wn*U,h:Dr*wn*U},0,N);return ae.radius=A*(ae.hy/(Dr/2)),{...ae,x:Qr.x+Dr/2,y:Qr.top+Dr/2,stretchX:1,stretchY:1,shiftX:0}}});return ye("canvas",{ref:g,"aria-hidden":"true",className:"rd-gcheck-canvas",style:{left:-Qr.x*s,top:-Qr.top*s,...p}})}function Fo({checked:t,onChange:e,disabled:r=!1,size:l=20,color:s,glassDisabled:a=!1,"aria-label":p,className:g=""}){let v=(0,vr.useRef)(!1);return ye("button",{type:"button",role:"checkbox","aria-checked":t,"aria-label":p,disabled:r,onPointerDown:()=>{v.current=!0},onPointerUp:()=>{v.current=!1},onPointerLeave:()=>{v.current=!1},onPointerCancel:()=>{v.current=!1},onClick:x=>{x.stopPropagation(),r||e(!t)},className:`rd-gcheck ${t?"is-checked":""} ${a?"is-frosted":""} ${g}`.trim(),style:{width:l,height:l},children:a?ye("span",{"aria-hidden":"true",className:"rd-gcheck-fallback"}):ye(Ws,{checked:t,box:l,pressedRef:v,color:s})})}var _s={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17}},Ba={bendMode:"radial",borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#1a1c22",tint:.64,borderColor:"#ffffff",borderAlpha:.55}},kn=(0,vr.forwardRef)(function({children:e,variant:r="pane",theme:l,tint:s,blur:a,live:p=!1,glassDisabled:g=!1,optics:v,className:x="",innerClassName:h="",style:f,...y},T){let A=r==="card"?l==="dark"?.64:.82:r==="toast"?l==="dark"?.66:.78:l==="dark"?.68:.84,F=r==="card"?3:10.25,j=s??A,U=a??F,L=(0,vr.useMemo)(()=>{let N=r==="card"?_s:Ba,ae=l==="dark"?{tintColor:N.dark?.tintColor??"#1e212a",borderColor:N.dark?.borderColor??"#ffffff",borderAlpha:N.dark?.borderAlpha??.45}:l==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}:{},z=l==="light"?{tintColor:"#ffffff",tint:j,borderColor:"#000000",borderAlpha:.08}:{...N.dark,tint:s??N.dark?.tint,...v?.dark};return{...N,...ae,...v,dark:z}},[r,l,v,s,j]);return Ar("div",{ref:T,"data-glass-host":"","data-glass-surface":r,className:`rd-gsurface rd-gsurface-${r} ${x}`.trim(),style:f,...y,children:[ye(mn,{material:"clear",tint:j,blur:U,live:p,swell:!1,pull:!1,disabled:g,optics:L},l||"auto"),ye("span",{"aria-hidden":"true",className:"rd-gsurface-shadow"}),ye("div",{className:`rd-gsurface-inner ${h}`.trim(),children:e})]})});function Io(t){return t==="dark"?{...Ba,saturation:1.45,tintColor:"#171a22",borderColor:"#ffffff",borderAlpha:.36,borderWidth:.6,frostMix:.86,frostEdge:1.15,dark:{tintColor:"#171a22",tint:.56,borderColor:"#ffffff",borderAlpha:.36}}:{...Ba,saturation:1.45,tintColor:"#f7f9ff",borderColor:"#000000",borderAlpha:.08,borderWidth:.4,frostMix:.88,frostEdge:1.15,dark:{tintColor:"#f7f9ff",tint:.66,borderColor:"#000000",borderAlpha:.08}}}var Xs=2e4,Vs=6e4,Oo=1200*1e3,na=100,qs=3200,Ys=600*1e3,js={weixin:"#07c160",wecom:"#2f7bd8",qq:"#12b7f5",feishu:"#3370ff",lark:"#00b6ad",dingtalk:"#1677ff",telegram:"#229ed9",discord:"#5865f2",slack:"#4a154b"},Ks={spark:"M12 3.4l1.9 4.7 4.7 1.9-4.7 1.9L12 16.6l-1.9-4.7L5.4 10l4.7-1.9L12 3.4z",refresh:"M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 4.5V11h-6.5",up:"M6 14.5l6-6 6 6",edit:"m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z",check:"m5 12 4 4L19 6",chevronDown:"M6 9.5l6 6 6-6",send:"M21.5 3.2L3.2 10.4l6.6 2.5 2.5 6.6L21.5 3.2zM9.8 12.9L20.4 3.3",close:"M6.5 6.5l11 11M17.5 6.5l-11 11",search:"M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zM20 20l-4.2-4.2",external:"M14 4h6v6M20 4l-9.2 9.2M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5",app:"M12 3.5v10.5M8.2 7.3L12 3.5l3.8 3.8M5.5 13.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5.5",folder:"M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 1.9h7.1a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7z",copy:"M9 9.5h9.5V19H9zM15 6.5H5.5V16",trashCute:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v6M14 10v6M10 17q2 2 4 0",heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",stack:"M4.5 8.5L12 4.6l7.5 3.9L12 12.4zM4.5 12.6L12 16.5l7.5-3.9M4.5 16.4L12 20.3l7.5-3.9",attach:"M21.4 11.1l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5",pane:"M3.5 5.5h17v13h-17zM14.5 5.5v13",float:"M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",doc:"M7 3.8h7.2L18.5 8v12.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1zM14 3.8V8.5h4.5M9.2 12.5h5.6M9.2 16h4",eye:"M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",newChat:"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 20v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM12 8.8v4.8M9.6 11.2h4.8"};function Js(t,e){let r=atob(t),l=new Uint8Array(r.length);for(let s=0;s<r.length;s+=1)l[s]=r.charCodeAt(s);return URL.createObjectURL(new Blob([l],{type:e}))}function Zs(t){let e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.opacity="0",document.body.appendChild(e),e.select();let r=!1;try{r=document.execCommand("copy")}catch{r=!1}finally{e.remove()}return r}function Da(t){let e=t.createElement;function r({name:s,size:a=16,className:p}){let g=Ks[s];return g===void 0?null:e("svg",{className:p,width:a,height:a,viewBox:"0 0 24 24",fill:s==="spark"?"currentColor":"none",stroke:s==="spark"?"none":"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},e("path",{d:g}))}function l({avatar:s,size:a=20}){return s?.kind==="image"?e("img",{src:s.value,alt:"",className:"rd-avatar-image"}):s?.kind==="emoji"?e("span",{className:"rd-avatar-emoji","aria-hidden":"true"},s.value):e(r,{name:"stack",size:a})}return function({transport:a,layout:p="embedded",onLayoutChange:g,hostLocale:v,theme:x,hostName:h,surfaceMode:f,maxInlineHeight:y,onLanguageChange:T,translateOverride:A,initialFilter:F,initialQuery:j,initialDirectory:U,initialMode:L,focusPath:N,refreshSignal:ae}){let z=p==="floating",[J,re]=t.useState({status:"idle",items:[],roots:[],organizer:null,stats:null,capabilities:{open:!0,reveal:!0},error:null,loadedAt:0,refreshing:!1}),[I,me]=t.useState(()=>Jr({...F?{filter:F}:{},...U?{directory:U}:{},...L?{filterMode:L}:{}})),[Be,b]=t.useState(()=>un(v)),[R,E]=t.useState(()=>{try{return typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)")?.matches}catch{return!1}}),[W,q]=t.useState(()=>typeof window<"u"&&!z?window.innerWidth:360),[ce,_]=t.useState(null),[Q,$]=t.useState(!1),[ue,dt]=t.useState(!1),[Dt,je]=t.useState(()=>typeof j=="string"?j:""),[Ee,Re]=t.useState(null),[B,Jt]=t.useState({status:"idle",data:null,blobUrl:null,view:"rendered",error:null}),[ot,gr]=t.useState(null),[Tt,yr]=t.useState(null),[_t,mr]=t.useState(!1),[G,Xt]=t.useState(()=>new Set),[bt,or]=t.useState(()=>new Set),[Me,De]=t.useState(!1),[Te,V]=t.useState(null),[he,oe]=t.useState([]),[pe,Ne]=t.useState(na),[Ke,Je]=t.useState(null),[$e,st]=t.useState({status:"idle",data:null}),[tt,Ct]=t.useState(Date.now),[Ft,xt]=t.useState(null),[Ce,ct]=t.useState(null),[ut,Et]=t.useState(null),de=t.useRef(null),kr=t.useRef(null),zt=t.useRef(null),en=t.useRef(null),rn=t.useRef(null),Mr=t.useRef(null),Sr=t.useRef(null),Zt=t.useRef(0),Ge=t.useRef(null),Rr=t.useRef(0),Ir=t.useRef(typeof N=="string"?N:""),$r=t.useRef(new Set),Xr=t.useRef(new Map),ze=t.useRef(new Map),It=t.useRef(0),wt=t.useRef(null),ht=t.useRef(null),Lt=t.useRef(0),Vt=t.useRef(null),sr=t.useRef(new Set),jt=t.useRef(null),br=t.useRef(!1),Rt=t.useRef(null),ar=t.useRef(null),Qt=t.useRef(!1),Tr=t.useRef(I.size),vt=t.useRef(Ft),er=t.useRef(J);er.current=J,Tr.current=I.size,vt.current=Ft;let be=I.themeMode==="auto"?x==="dark"||x==="light"?x:R?"dark":"light":I.themeMode,K=I.glassStyle==="frosted",rt=!z&&W>=780&&f!=="inline",nn=t.useMemo(()=>Io(be),[be]),xr=t.useCallback(()=>{try{kr.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}},[]),d=t.useCallback((n,c)=>{if(I.language==="auto"&&typeof A=="function"){let m=A(n,c);if(typeof m=="string"&&m.length>0)return m}return hr(Be,n,c)},[Be,I.language,A]),Pe=t.useCallback(n=>{Je(n),Vt.current!==null&&window.clearTimeout(Vt.current),Vt.current=window.setTimeout(()=>Je(null),qs)},[]);t.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia("(prefers-color-scheme: dark)"),c=()=>E(n.matches);return c(),n.addEventListener?.("change",c),()=>n.removeEventListener?.("change",c)},[]),t.useEffect(()=>{z||typeof document>"u"||(document.documentElement.dataset.theme=be,document.documentElement.classList.toggle("dark",be==="dark"))},[z,be]),t.useEffect(()=>{let n=kr.current;if(!n||z||typeof ResizeObserver!="function")return;let c=()=>q(n.getBoundingClientRect().width);c();let m=new ResizeObserver(c);return m.observe(n),()=>m.disconnect()},[z,I.collapsed]),t.useEffect(()=>{let n=un(v),c=I.language==="auto"?n:I.language;b(c),T?.(c)},[v,I.language,T]),t.useEffect(()=>{typeof j=="string"&&j.length>0&&je(j),typeof F=="string"&&F.length>0&&me(n=>({...n,filter:F,filterMode:"categories"})),typeof U=="string"&&U.length>0&&me(n=>({...n,directory:U,filterMode:"directories"})),(L==="categories"||L==="directories")&&me(n=>({...n,filterMode:L})),typeof N=="string"&&N.length>0&&(Ir.current=N)},[F,j,U,L,N]),t.useEffect(()=>{let n=Ir.current;if(!n||J.items.length===0)return;let c=n.toLowerCase(),m=J.items.find(w=>w.path===n||w.path.toLowerCase()===c);m&&(Ir.current="",Re(m))},[J.items]),t.useEffect(()=>{let n=!1;if(typeof a.loadUiPrefs=="function")return Promise.resolve(a.loadUiPrefs()).then(c=>{if(n||!c)return;let m=Jr(c);me(w=>({...m,...F?{filter:F,filterMode:"categories"}:{},...U?{directory:U,filterMode:"directories"}:{},...L?{filterMode:L}:{},collapsed:z?m.collapsed:!1})),m.right!==null&&m.top!==null&&xt({right:m.right,top:m.top})}).catch(()=>{}),()=>{n=!0}},[a,z,F,U,L]);let Nt=t.useCallback(async(n=!1)=>{if(wt.current)return wt.current;re(w=>w.items.length>0?{...w,refreshing:!0}:{...w,status:"loading",refreshing:!1,error:null});let c=It.current,m=(async()=>{try{let w=await a.list({force:n}),Z=Array.isArray(w?.items)?w.items:[],te=Xr.current,Ie=ze.current,ne=Z.filter(ve=>!te.has(ve.path)||typeof ve.deleteToken=="string"&&ve.deleteToken!==te.get(ve.path));for(let[ve,Ht]of Ie){if(Ht.version<=c){Ie.delete(ve);continue}!ne.some(nr=>nr.path===Ht.item.path)&&te.get(Ht.item.path)!==Ht.item.deleteToken&&ne.push(Ht.item)}let We=w?.stats?{...w.stats,shown:ne.length}:null;if(re(ve=>({status:"ready",items:ne,stats:We,roots:c<It.current?ve.roots:w?.roots||w?.organizer?.directories||[],organizer:c<It.current?ve.organizer:w?.organizer||null,capabilities:w?.capabilities??{open:!0,reveal:!0},error:null,loadedAt:Date.now(),refreshing:!1})),We?.presentPending===!0){if(Ge.current===null&&Rr.current<8){let ve=Rr.current===0?1200:Math.min(6e3,1200*(Rr.current+1));Ge.current=window.setTimeout(()=>{Ge.current=null,Rr.current+=1,Nt()},ve)}}else Rr.current=0,Ge.current!==null&&(window.clearTimeout(Ge.current),Ge.current=null)}catch(w){re(Z=>({...Z,status:Z.items.length>0?"ready":"error",error:w instanceof Error?w.message:String(w),refreshing:!1}))}finally{wt.current=null}})();return wt.current=m,m},[a]);t.useEffect(()=>{Nt()},[Nt,ae]),t.useEffect(()=>{let n=null,c=!1,m=()=>{c||(n=window.setTimeout(()=>{(typeof document>"u"||document.visibilityState!=="hidden")&&Nt(),m()},z&&I.collapsed?Vs:Xs))};m();let w=()=>{Nt()},Z=()=>{document.visibilityState==="visible"&&Nt()};return window.addEventListener("focus",w),document.addEventListener("visibilitychange",Z),()=>{c=!0,n!==null&&window.clearTimeout(n),window.removeEventListener("focus",w),document.removeEventListener("visibilitychange",Z)}},[Nt,z,I.collapsed]);let Or=t.useCallback(async(n=!1)=>{if(typeof a.getWeather=="function"){if(ht.current)return ht.current;if(!(!n&&Lt.current&&Date.now()-Lt.current<($e.status==="error"||$e.data?.stale?6e4:Oo)))return Lt.current=Date.now(),st(c=>({...c,status:"loading"})),ht.current=(async()=>{try{let c=await a.getWeather();if(typeof c?.city!="string"||!Number.isInteger(c?.code)||!Number.isFinite(c?.temperature))throw new Error("weather-unavailable");st({status:"ready",data:c})}catch{st(c=>({status:"error",data:c.data?{...c.data,stale:!0}:null}))}finally{ht.current=null}})(),ht.current}},[a,$e.status,$e.data?.stale]);t.useEffect(()=>{if(!I.showClock)return;let n=null,c=()=>{n!==null&&window.clearTimeout(n),Ct(Date.now()),document.visibilityState!=="hidden"&&(n=window.setTimeout(c,6e4-Date.now()%6e4+30))};return c(),window.addEventListener("focus",c),document.addEventListener("visibilitychange",c),()=>{n!==null&&window.clearTimeout(n),window.removeEventListener("focus",c),document.removeEventListener("visibilitychange",c)}},[I.showClock]),t.useEffect(()=>{if(!I.showWeather)return;let n=()=>{document.visibilityState!=="hidden"&&Or()};n();let c=window.setInterval(n,Oo);return window.addEventListener("focus",n),document.addEventListener("visibilitychange",n),()=>{window.clearInterval(c),window.removeEventListener("focus",n),document.removeEventListener("visibilitychange",n)}},[I.showWeather,Or]),t.useEffect(()=>Ne(na),[I.filter,I.directory,I.filterMode,Dt]),t.useEffect(()=>{if(!z||I.collapsed)return;let n=w=>{Rt.current||ar.current||jt.current||!ja(w,de.current)||(me(Z=>({...Z,collapsed:!0})),a.saveUiPrefs?.({collapsed:!0}),$(!1),_(null),Zt.current+=1,ct(null),Et(null))},c=null,m=()=>{c!==null&&window.clearTimeout(c),c=window.setTimeout(()=>{let w=document.activeElement;w?.tagName==="IFRAME"&&!de.current?.contains(w)&&n({target:w})},0)};return document.addEventListener("pointerdown",n,!0),window.addEventListener("blur",m),()=>{document.removeEventListener("pointerdown",n,!0),window.removeEventListener("blur",m),c!==null&&window.clearTimeout(c)}},[z,I.collapsed,a]),t.useEffect(()=>{if(!Q)return;let n=c=>{c.key==="Escape"&&(c.stopPropagation(),$(!1),rn.current?.focus())};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[Q]),t.useEffect(()=>{if(Ee===null){Jt(m=>(m.blobUrl&&URL.revokeObjectURL(m.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}if(typeof a.getFileUrl=="function"||Ee.previewable!==!0||typeof a.readFile!="function")return;let n=!1,c=null;return Jt({status:"loading",data:null,blobUrl:null,view:"rendered",error:null}),Promise.resolve(a.readFile(Ee.path)).then(m=>{n||(m?.kind==="pdf"&&m?.base64&&(c=Js(m.base64,"application/pdf")),Jt({status:"ready",data:m,blobUrl:c,view:"rendered",error:null}))}).catch(m=>{n||Jt({status:"error",data:null,blobUrl:null,view:"rendered",error:m instanceof Error?m.message:String(m)})}),()=>{n=!0,c&&URL.revokeObjectURL(c)}},[Ee,a]),t.useEffect(()=>{if(Ee===null||rt)return;let n=m=>{m.key==="Escape"&&(m.stopPropagation(),Re(null))};window.addEventListener("keydown",n,!0);let c=document.activeElement;return en.current!==null&&en.current.focus(),()=>{window.removeEventListener("keydown",n,!0),c!==null&&typeof c.focus=="function"&&c.focus()}},[Ee,rt]),t.useEffect(()=>{if(Ce===null)return;let n=c=>{c.key==="Escape"&&(c.stopPropagation(),Zt.current+=1,ct(null),Et(null))};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[Ce!==null]),t.useEffect(()=>()=>{Vt.current!==null&&window.clearTimeout(Vt.current),Ge.current!==null&&window.clearTimeout(Ge.current),jt.current?.cleanup(),ar.current?.cleanup();for(let n of sr.current)window.clearTimeout(n)},[]),t.useEffect(()=>{z&&xr()},[z,be,K,I.collapsed,Q,xr]),t.useLayoutEffect(()=>{let n=de.current;if(!(!n||!z)){if(Ft===null){n.style.right="",n.style.top="",n.style.left="";return}n.style.right=`${Ft.right}px`,n.style.top=`${Ft.top}px`,n.style.left="auto"}},[Ft,z]);let o=n=>{let c=de.current;if(!c||!z)return;if(!n){c.style.removeProperty("--rd-panel-width"),c.style.removeProperty("--rd-panel-height"),c.style.removeProperty("--rd-panel-max-height");return}let m=Wn(n);c.style.setProperty("--rd-panel-width",`${m.width}px`),c.style.setProperty("--rd-panel-height",`${m.height}px`),c.style.setProperty("--rd-panel-max-height","calc(100vh - 16px)")};t.useLayoutEffect(()=>{let n=de.current;if(!n||!z)return;let c=()=>{if(ar.current||Rt.current)return;o(Tr.current);let w=n.getBoundingClientRect(),Z=vt.current??{right:window.innerWidth-w.right,top:w.top},te=Un(Z,w.width,w.height);Math.abs(te.right-Z.right)<1&&Math.abs(te.top-Z.top)<1||(n.style.right=`${te.right}px`,n.style.top=`${te.top}px`,n.style.left="auto",vt.current=te,xt(te),a.saveUiPrefs?.({right:te.right,top:te.top}))};c(),window.addEventListener("resize",c);let m=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return m?.observe(n),()=>{window.removeEventListener("resize",c),m?.disconnect()}},[z,I.collapsed,Q,I.language,I.size,I.showClock,I.showWeather,a]);let i=n=>{me(c=>({...c,...n})),Promise.resolve(a.saveUiPrefs?.(n)).then(c=>{c===!1&&Pe(d("settings.notSaved"))}).catch(()=>Pe(d("settings.notSaved")))},S=n=>{i({language:n==="zh"||n==="en"?n:"auto"})},M=async n=>{let c=n.target.files?.[0];if(n.target.value="",!!c){dt(!0);try{let m=await Ka(c);i({avatar:m})}catch(m){Pe(d(m?.message==="imageTooLarge"?"settings.imageTooLarge":"settings.imageInvalid"))}finally{dt(!1)}}},u=n=>{if(!z||n.pointerType==="mouse"&&n.button!==0||ca(n.target,n.currentTarget))return;Qt.current=!1;let c=de.current;if(!c)return;let m=c.getBoundingClientRect();Rt.current={pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,right:window.innerWidth-m.right,top:m.top,width:m.width,height:m.height,moved:!1,next:void 0,handle:n.currentTarget,fromPill:n.currentTarget?.dataset?.dragPill==="true"};try{n.currentTarget.setPointerCapture?.(n.pointerId)}catch{}},k=n=>{let c=Rt.current;if(!c||n.pointerId!==c.pointerId)return;let m=n.clientX-c.startX,w=n.clientY-c.startY;if(!c.moved){if(Math.abs(m)<3&&Math.abs(w)<3)return;c.moved=!0,de.current&&(de.current.dataset.dragging="true")}n.preventDefault();let Z=Un(qa(c,m,w),c.width,c.height);c.next=Z,de.current&&(de.current.style.right=`${Z.right}px`,de.current.style.top=`${Z.top}px`,de.current.style.left="auto"),xr()},C=n=>{let c=Rt.current;if(!(!c||n.pointerId!==c.pointerId)){Rt.current=null;try{c.handle.releasePointerCapture?.(n.pointerId)}catch{}de.current&&delete de.current.dataset.dragging,!(!c.moved||c.next===void 0)&&(Qt.current=c.fromPill===!0,vt.current=c.next,xt(c.next),xr(),a.saveUiPrefs?.({right:c.next.right,top:c.next.top}))}},H=()=>{vt.current=null,xt(null),a.saveUiPrefs?.({right:null,top:null}),de.current&&(de.current.style.right="",de.current.style.top=""),xr()},O=n=>{let c=Wn(n),m=Un({right:n.right,top:n.top},c.width,c.height);Tr.current=c,vt.current=m,o(c),de.current&&(de.current.style.right=`${m.right}px`,de.current.style.top=`${m.top}px`,de.current.style.left="auto"),me(w=>({...w,size:c})),xt(m),xr(),a.saveUiPrefs?.({size:c,right:m.right,top:m.top})},Y=()=>{Tr.current=null,o(null),me(n=>({...n,size:null})),xr(),a.saveUiPrefs?.({size:null})},D=(n,c)=>{if(!z||n.button!==0||ar.current||Rt.current||jt.current)return;let m=kr.current,w=de.current;if(!m||!w)return;n.preventDefault(),n.stopPropagation();let Z=m.getBoundingClientRect(),te={id:n.pointerId,handle:n.currentTarget,x:n.clientX,y:n.clientY,start:{left:Z.left,top:Z.top,width:Z.width,height:Z.height},originalSize:Tr.current,originalPosition:vt.current,next:null,cleanup:null},Ie={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"}[c];w.dataset.resizing="true",w.style.setProperty("--rd-resize-cursor",Ie);let ne=ur=>{ur.pointerId===te.id&&(ur.preventDefault(),te.next=ua(te.start,c,ur.clientX-te.x,ur.clientY-te.y),o(te.next),w.style.right=`${te.next.right}px`,w.style.top=`${te.next.top}px`,w.style.left="auto",xr())},We=ur=>{ar.current===te&&(te.cleanup(),ur&&te.next?O(te.next):(o(te.originalSize),w.style.right=te.originalPosition?`${te.originalPosition.right}px`:"",w.style.top=te.originalPosition?`${te.originalPosition.top}px`:"",w.style.left=te.originalPosition?"auto":""))},ve=ur=>{ur.pointerId===te.id&&We(!0)},Ht=ur=>{ur.key==="Escape"&&(ur.preventDefault(),ur.stopPropagation(),We(!1))},nr=()=>We(!0);te.cleanup=()=>{window.removeEventListener("pointermove",ne),window.removeEventListener("pointerup",ve),window.removeEventListener("pointercancel",ve),window.removeEventListener("keydown",Ht,!0),window.removeEventListener("blur",nr),window.removeEventListener("resize",nr),delete w.dataset.resizing,w.style.removeProperty("--rd-resize-cursor");try{te.handle.releasePointerCapture?.(te.id)}catch{}ar.current===te&&(ar.current=null)},ar.current=te;try{te.handle.setPointerCapture?.(te.id)}catch{}window.addEventListener("pointermove",ne,{passive:!1}),window.addEventListener("pointerup",ve),window.addEventListener("pointercancel",ve),window.addEventListener("keydown",Ht,!0),window.addEventListener("blur",nr),window.addEventListener("resize",nr)},ge=(n,c)=>{if(n.key==="Home"){n.preventDefault(),Y();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.key))return;n.preventDefault();let m=kr.current?.getBoundingClientRect();if(!m)return;let w=n.shiftKey?30:10,Z=/[we]/.test(c)?n.key==="ArrowLeft"?-w:n.key==="ArrowRight"?w:0:0,te=/[ns]/.test(c)?n.key==="ArrowUp"?-w:n.key==="ArrowDown"?w:0:0;(Z||te)&&O(ua(m,c,Z,te))},se=()=>{if(!z)return;Qt.current=!1;let n=!I.collapsed;i({collapsed:n}),n?($(!1),_(null),Zt.current+=1,ct(null),Et(null)):Nt()},ee=n=>i(I.filterMode==="directories"?{directory:n||null}:{filter:n}),Fe=n=>i({filterMode:n,filter:"all",directory:null}),nt=n=>{$(!1),_(n)},ie=async n=>{It.current+=1,re(c=>({...c,organizer:{preferences:n.preferences,revision:n.revision,error:n.error},roots:(n.directories||[]).filter(m=>m.enabled)})),i({filter:"all",directory:null}),await Nt(!0),Pe(d("organizer.saved"))},Pt=async(n,c)=>{let m=`${c}:${n.path}`;gr(m);try{return await a.open(n.path,c),!0}catch(w){return w?.status===409?Pe(d("toast.desktopUnavailable")):w?.status===403||w?.status===404?(Pe(d("toast.notFound")),Nt()):Pe(d("toast.openFailed",{message:w instanceof Error?w.message:String(w)})),!1}finally{gr(null)}},Ve=n=>Pt(n,"open"),it=n=>Pt(n,"reveal"),qe=async n=>{if(typeof a.openInHost!="function")return;let c=`host:${n.path}`;gr(c);try{await a.openInHost(n)===!1&&await Ve(n)}catch(m){Pe(d("toast.openFailed",{message:m instanceof Error?m.message:String(m)}))}finally{gr(null)}},Se=async n=>{if(typeof a.attachToChat!="function")return;let c=new Set(bt);c.delete(n.path)||c.add(n.path),or(c);let m=er.current.items.filter(w=>c.has(w.path));try{await a.attachToChat(m.length>0?m:[]),Pe(c.size>0?d("attached.count",{n:c.size}):d("attached.clear"))}catch(w){Pe(d("toast.openFailed",{message:w instanceof Error?w.message:String(w)}))}},ft=async()=>{if(or(new Set),typeof a.attachToChat=="function")try{await a.attachToChat([])}catch{}},le=async(n,c="inspect",m="current")=>{if(typeof a.askAgent=="function")try{await a.askAgent(n,c,m),Pe(d(m==="new"?"ask.sentNewChat":"sentToAgent"))}catch(w){Pe(d("toast.openFailed",{message:w instanceof Error?w.message:String(w)}))}},Ze=()=>{Zt.current+=1,ct(null),Et(null)},qt=async n=>{if(typeof a.listForwardTargets!="function")return;let c=Zt.current+1;Zt.current=c,Et(null),ct({item:n,phase:"loading",targets:[],active:null,error:null});try{let m=await a.listForwardTargets();if(Zt.current!==c)return;ct({item:n,phase:"ready",targets:m,active:null,error:null})}catch(m){if(Zt.current!==c)return;ct({item:n,phase:"error",targets:[],active:null,error:m instanceof Error?m.message:String(m)})}},yt=async n=>{if(!Ce||Ce.active!==null||typeof a.sendForward!="function")return;let c=Ce.item,m=Zt.current,w=n.title&&n.title.length>0?`${d(`platform.${n.platform}`)} \xB7 ${n.title}`:`${d(`platform.${n.platform}`)} \xB7 ${d(`kind.${n.kind}`)}`;ct(Z=>Z&&{...Z,active:n.sessionId,error:null});try{if(await a.sendForward(c,n,Be),Zt.current!==m)return;Ze(),Pe(d("forward.queued",{title:w}))}catch(Z){if(Zt.current!==m)return;ct(te=>te&&{...te,active:null,error:Z instanceof Error?Z.message:String(Z)})}},tr=async n=>{if(!Ce||Ce.active!==null||ut&&ut.sessionId===n.sessionId&&ut.busy)return;if(!ut||ut.sessionId!==n.sessionId||!ut.confirmed){Et({sessionId:n.sessionId,confirmed:!0,busy:!1});return}if(typeof a.removeForwardTarget!="function")return;let c=Zt.current;Et({sessionId:n.sessionId,confirmed:!0,busy:!0}),ct(m=>m&&{...m,error:null});try{if(await a.removeForwardTarget(n.sessionId),Zt.current!==c)return;Et(null),ct(m=>m&&{...m,targets:m.targets.filter(w=>w.sessionId!==n.sessionId),error:null}),Pe(d("forward.removed"))}catch(m){if(Zt.current!==c)return;Et(null),ct(w=>w&&{...w,error:d("forward.removeFailed",{message:m instanceof Error?m.message:String(m)})})}},we=n=>{let c=de.current;if(!c||!n)return;let m=c.getBoundingClientRect(),w=n.getBoundingClientRect(),Z=m.width/c.offsetWidth||1,te=m.height/c.offsetHeight||1,Ie={id:`${Date.now()}-${Math.random()}`,x:(w.x+w.width/2-m.x)/Z,y:(w.y+w.height/2-m.y)/te};oe(We=>[...We.slice(-5),Ie]);let ne=window.setTimeout(()=>{oe(We=>We.filter(ve=>ve.id!==Ie.id)),sr.current.delete(ne)},1600);sr.current.add(ne)},ir=async n=>{if(!(Me||!n.deleteToken||$r.current.has(n.path))){$r.current.add(n.path),yr(n.path);try{let c=await a.deleteOne(n.path,n.deleteToken);if(!c?.deleted)throw new Error(c?.message||c?.error||"trash-failed");Xr.current.set(n.path,n.deleteToken),re(m=>{let w=m.items.filter(Z=>Z.path!==n.path);return{...m,items:w,stats:m.stats?{...m.stats,shown:w.length}:null}}),Ee?.path===n.path&&Re(null),Ce?.item?.path===n.path&&Ze(),Pe(d("delete.done")),Nt()}catch(c){c?.status===409||c?.status===403?Pe(d("delete.changed")):c?.status===404?Pe(d("delete.missing")):Pe(d("delete.failed",{message:c instanceof Error?c.message:String(c)})),Nt()}finally{$r.current.delete(n.path),yr(c=>c===n.path?null:c)}}},At=n=>{if(Me||!n.deleteToken||$r.current.has(n.path))return;let c={item:n,name:n.name,busy:!1};Sr.current=c,V(c)},xe=()=>{Sr.current=null,V(null)},kt=async()=>{let n=Sr.current;if(!(!n||n.busy)){if(n.name===n.item.name){xe();return}if(!n.name.trim()){Pe(d("rename.invalid"));return}n.busy=!0,V({...n});try{let c=await a.rename(n.item.path,n.item.deleteToken,n.name);if(!c?.item)throw new Error("rename-failed");ze.current.set(n.item.path,{version:++It.current,item:c.item}),Xr.current.set(n.item.path,n.item.deleteToken),re(m=>({...m,items:m.items.map(w=>w.path===n.item.path?c.item:w)})),Xt(m=>{let w=new Set(m);return w.delete(n.item.path)&&w.add(c.item.path),w}),or(m=>{let w=new Set(m);return w.delete(n.item.path)&&w.add(c.item.path),w}),Ee?.path===n.item.path&&Re(c.item),Ce?.item?.path===n.item.path&&Ze(),Sr.current===n&&xe(),Pe(d("rename.done")),Nt()}catch(c){c?.code==="name-exists"?Pe(d("rename.exists")):c?.code==="bad-name"?Pe(d("rename.invalid")):c?.status===409||c?.status===403?Pe(d("delete.changed")):Pe(d("rename.failed",{message:c instanceof Error?c.message:String(c)})),n.busy=!1,Sr.current===n&&V({...n})}}},ke=n=>Xt(c=>{let m=new Set(c);return m.delete(n)||m.add(n),m}),Ye=()=>{mr(!1),Xt(new Set)},Mt=async()=>{if(Me)return;let n=J.items.filter(w=>G.has(w.path)&&w.deleteToken);if(!n.length)return;De(!0);let c=0,m=new Set;try{for(let w=0;w<n.length;w+=100){let Z=n.slice(w,w+100),te=await a.deleteBatch(Z.map(ne=>({path:ne.path,token:ne.deleteToken})));if(!Array.isArray(te?.results))throw new Error("batch-failed");let Ie=new Map(Z.map(ne=>[ne.path,ne.deleteToken]));for(let ne of te.results)ne.deleted&&Ie.has(ne.path)&&(m.add(ne.path),Xr.current.set(ne.path,Ie.get(ne.path)),c+=1)}m.size>0&&re(w=>{let Z=w.items.filter(te=>!m.has(te.path));return{...w,items:Z,stats:w.stats?{...w.stats,shown:Z.length}:null}}),c===n.length?(Ye(),Pe(d("select.done",{n:c}))):Pe(d("select.partial",{n:c,failed:n.length-c}))}catch(w){Pe(c?d("select.partial",{n:c,failed:n.length-c}):d("delete.failed",{message:w instanceof Error?w.message:String(w)}))}finally{Xt(w=>new Set([...w].filter(Z=>!m.has(Z)))),m.has(Ee?.path)&&Re(null),Ce?.item?.path&&m.has(Ce.item.path)&&Ze(),De(!1),Nt()}},Oe=async(n,c="copied")=>{try{await navigator.clipboard.writeText(n),Pe(d(c))}catch{Zs(n)?Pe(d(c)):Pe(d("toast.openFailed",{message:"clipboard"}))}},pt=n=>{rt||n.previewable===!0?Re(n):typeof a.openInHost=="function"?qe(n):Ve(n)},Ot=J.items,cr={all:Ot.length,present:0,byKind:Object.create(null)};for(let n of Ot)n.origin==="present"&&(cr.present+=1),cr.byKind[n.kind]=(cr.byKind[n.kind]||0)+1;let Nr=fa(Ot,J.organizer?.preferences,Be),Ur=Nr.find(n=>n.key===I.filter)||Nr.find(n=>n.key==="all"),ln=J.roots.length>0?J.roots:(J.organizer?.directories||[]).filter(n=>n.enabled!==!1),lr=[{key:"",label:d("organizer.allDirectories"),count:Ot.length},...ln.map(n=>({key:n.path,label:n.label,count:Ot.filter(c=>Xn(c,n.path)).length}))],Ue=lr.some(n=>n.key===I.directory)?I.directory:null,Cr=Dt.trim().toLowerCase(),dr=Ot.filter(n=>(I.filterMode==="directories"?!Xn(n,Ue):!ha(n,Ur))?!1:Cr.length===0?!0:`${n.name} ${n.description||""} ${n.sessionTitle||""} ${n.rootLabel||""}`.toLowerCase().includes(Cr)),Er=I.filterMode==="directories"?lr:Nr,Vr=(n,c,m)=>{if(n.button!==0||Me||Te?.busy)return;br.current=!1;let w={id:n.pointerId,x:n.clientX,y:n.clientY,anchor:m,paths:dr.map(ve=>ve.path),base:new Set(G),moved:!1,frame:null,cleanup:null},Z=n.currentTarget,te=ve=>{let Ht=zt.current;if(!Ht)return;let nr=Ht.getBoundingClientRect(),jr=document.elementFromPoint(Math.min(nr.right-12,Math.max(nr.left+12,w.x)),Math.min(nr.bottom-8,Math.max(nr.top+8,ve)))?.closest?.("[data-rd-index]");if(!jr)return;let mt=Number(jr.dataset.rdIndex);Xt(Ya(w.paths,w.anchor,mt,w.base))},Ie=()=>{if(jt.current!==w||!w.moved)return;let ve=zt.current;if(ve){let Ht=ve.getBoundingClientRect(),nr=w.y<Ht.top+34?-9:w.y>Ht.bottom-34?9:0;nr&&(ve.scrollTop+=nr,te(w.y))}w.frame=window.requestAnimationFrame(Ie)},ne=ve=>{ve.pointerId===w.id&&(w.x=ve.clientX,w.y=ve.clientY,!w.moved&&Math.hypot(ve.clientX-n.clientX,ve.clientY-n.clientY)>5&&(w.moved=!0,mr(!0),zt.current?.setAttribute("data-sweeping","true"),w.frame=window.requestAnimationFrame(Ie)),w.moved&&(ve.preventDefault(),te(ve.clientY)))},We=ve=>{ve.pointerId===w.id&&(w.moved&&(br.current=!0,ve.preventDefault()),w.cleanup())};w.cleanup=()=>{window.removeEventListener("pointermove",ne),window.removeEventListener("pointerup",We),window.removeEventListener("pointercancel",We),w.frame!==null&&window.cancelAnimationFrame(w.frame),zt.current?.removeAttribute("data-sweeping"),jt.current===w&&(jt.current=null);try{Z.releasePointerCapture?.(w.id)}catch{}},jt.current?.cleanup(),jt.current=w;try{Z.setPointerCapture?.(w.id)}catch{}window.addEventListener("pointermove",ne,{passive:!1}),window.addEventListener("pointerup",We),window.addEventListener("pointercancel",We)},Gt=(n=!1)=>{let c=$e.data,m=c?Ja(c.code,c.isDay):null,w=c?`${c.city} \xB7 ${d(`weather.${m.key}`)} \xB7 ${Math.round(c.temperature)}\xB0C${c.stale?` \xB7 ${d("weather.stale")}`:""}`:d($e.status==="error"?"weather.unavailable":"weather.loading");return n?I.showWeather?e("div",{className:"rd-weather-details",role:"status"},e("span",null,c?`${d("weather.auto")}: ${w}`:w),$e.status==="error"||c?.stale?e("button",{type:"button",className:"rd-link",onClick:()=>{Or(!0)}},d("weather.retry")):null):null:!I.showClock&&!I.showWeather?null:e("span",{className:"rd-now"},I.showClock?e("time",{dateTime:new Date(tt).toISOString(),title:`${d("clock.label")} \xB7 ${Intl.DateTimeFormat().resolvedOptions().timeZone}`},Za(tt,Be)):null,I.showWeather?e("span",{className:"rd-weather-emoji",role:"img","aria-label":w,title:`${w} \xB7 Open-Meteo`,"data-stale":!!c?.stale},m?m.emoji:"\u2026"):null)},St=()=>{let[n,c]=t.useState(ce),[m,w]=t.useState(null),[Z,te]=t.useState(_n),[Ie,ne]=t.useState("loading"),[We,ve]=t.useState(null),[Ht,nr]=t.useState(""),ur=t.useRef(null),jr=t.useRef(!0),mt=Ie==="saving",oa=P=>JSON.parse(JSON.stringify(P)),sa=async()=>{ne("loading"),ve(null);try{let P=await a.getOrganizer();if(!P?.preferences)throw new Error("organizer.loadError");if(!jr.current)return;w(P),te(oa(P.preferences)),nr(""),ne("ready")}catch{jr.current&&(ve(d("organizer.loadError")),ne("error"))}};t.useEffect(()=>(jr.current=!0,sa(),()=>{jr.current=!1}),[]),t.useEffect(()=>{let P=document.activeElement;return ur.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus(),()=>{P?.isConnected&&P.focus?.()}},[]),t.useEffect(()=>{let P=Ae=>{Ae.key==="Escape"&&(Ae.stopPropagation(),Ae.preventDefault(),mt||_(null))};return window.addEventListener("keydown",P,!0),()=>window.removeEventListener("keydown",P,!0)},[mt]);let Pr=P=>te(Ae=>{let lt=oa(Ae);return P(lt),lt}),qo=(P,Ae)=>Pr(lt=>{lt.categories.names=lt.categories.names.filter(Yt=>Yt.id!==P).concat({id:P,label:Ae});let Le=lt.categories.custom.find(Yt=>Yt.id===P);Le&&(Le.name=Ae)}),Yo=(P,Ae)=>Pr(lt=>{lt.directories.names=lt.directories.names.filter(Le=>Le.path!==P).concat({path:P,label:Ae})}),Oa=()=>{let P=Ht.trim();P&&(Pr(Ae=>{Ae.directories.extra.includes(P)||Ae.directories.extra.push(P)}),nr(""),ve(null))},jo=async()=>{if(Ie!=="ready"||!m)return;let P=oa(Z);Ht.trim()&&!P.directories.extra.includes(Ht.trim())&&P.directories.extra.push(Ht.trim()),ne("saving"),ve(null);try{let Ae=await a.saveOrganizer(P,m.revision);await ie(Ae),jr.current&&_(null)}catch(Ae){if(!jr.current)return;let lt=Ae?.code||"",Le=lt==="organizer-conflict"?"organizer.conflict":["directory-unavailable","invalid-directory"].includes(lt)?"organizer.directoryError":["invalid-category","empty-category-rule","invalid-extension"].includes(lt)?"organizer.ruleError":"organizer.saveError";ve(d(Le,{path:Ae?.path||""})),ne("ready")}},ia=fa(Ot,Z,Be,!0),Ga=new Map(Z.directories.order.map((P,Ae)=>[P,Ae])),Ko=new Map((m?.directories||[]).map(P=>[P.path,P])),Fn=[...(m?.directories||[]).filter(P=>P.source!=="manual"),...Z.directories.extra.map(P=>Ko.get(P)||{path:P,label:P.split(/[/\\]/).filter(Boolean).pop()||P,source:"manual",available:!0})].filter((P,Ae,lt)=>lt.findIndex(Le=>Le.path===P.path)===Ae).sort((P,Ae)=>(Ga.get(P.path)??1e5)-(Ga.get(Ae.path)??1e5)),Jo=m&&(JSON.stringify(m.preferences)!==JSON.stringify(Z)||!!Ht.trim()),Ha=(P,Ae)=>Pr(lt=>{lt.categories.order=pa(ia.map(Le=>Le.key),P,Ae)}),$a=(P,Ae)=>Pr(lt=>{lt.directories.order=pa(Fn.map(Le=>Le.path),P,Ae)}),Mn=(P,Ae,lt,Le=!1)=>e("button",{type:"button",className:"rd-editor-icon",title:Ae,"aria-label":Ae,disabled:mt||Le,onClick:lt},e(r,{name:P,size:14}));return e("div",{className:"rd-editor-backdrop",onPointerDown:P=>{P.target===P.currentTarget&&!mt&&_(null)}},e(kn,{variant:"pane",theme:be,glassDisabled:K,className:"rd-editor",role:"dialog","aria-modal":"true","aria-labelledby":"rd-organizer-title",ref:ur},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(r,{name:"stack",size:20})),e("div",{className:"rd-editor-heading"},e("h2",{id:"rd-organizer-title"},d("organizer.title")),e("p",null,d("organizer.subtitle"))),Mn("close",d("close"),()=>_(null))),e("div",{className:"rd-editor-navigation"},e(vn,{key:"organizer-tabs-"+be,role:"tablist","aria-label":d("organizer.title"),size:"sm",glassDisabled:K,value:n,onValueChange:P=>{mt||c(P)},options:[{value:"categories",label:d("organizer.categories")},{value:"directories",label:d("organizer.directories")}]}),e("span",{className:"rd-editor-auto"},e(r,{name:"spark",size:12}),d("organizer.autoOn"))),e("div",{className:"rd-editor-body",role:"tabpanel","aria-busy":mt},Ie==="loading"?e("div",{className:"rd-editor-loading",role:"status"},e("span",{className:"rd-spinner"}),d("organizer.loading")):m?n==="categories"?e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,d("organizer.autoCategories")),e("p",null,d("organizer.categoryHint"))),e("div",{className:"rd-editor-cards"},ia.map((P,Ae)=>{let lt=Z.categories.names.find(Le=>Le.id===P.key)?.label??P.label;return e("div",{className:"rd-editor-card",key:P.key},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type",style:{"--rd-hue":Kr[P.key]||Kr.other}},P.custom?"\uFF0B":Sn[P.key]||"ALL"),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:48,disabled:mt,value:lt,"aria-label":`${d("organizer.categoryName")} \u2014 ${P.key}`,onChange:Le=>qo(P.key,Le.target.value)}),e("span",{className:"rd-editor-caption"},d(P.custom?"organizer.custom":"organizer.automatic")," \xB7 ",d("footer.count",{n:P.count}))),e("div",{className:"rd-editor-toggle-label"},e(yn,{size:"sm",glassDisabled:K,disabled:mt||P.key==="all",checked:!Z.categories.hidden.includes(P.key),"aria-label":`${d("organizer.showCategory")} \u2014 ${P.key}`,onChange:Le=>Pr(Yt=>{Yt.categories.hidden=Yt.categories.hidden.filter($t=>$t!==P.key),Le||Yt.categories.hidden.push(P.key)})})),e("div",{className:"rd-editor-order"},Mn("up",`${d("organizer.up")} \u2014 ${P.key}`,()=>Ha(P.key,-1),Ae===0),Mn("chevronDown",`${d("organizer.down")} \u2014 ${P.key}`,()=>Ha(P.key,1),Ae===ia.length-1))),P.custom?e("div",{className:"rd-editor-rules"},e("label",null,d("organizer.extensions"),e("input",{type:"text",className:"rd-editor-field",disabled:mt,value:P.custom.extensionsText??P.custom.extensions.join(", "),placeholder:"pdf, docx",onChange:Le=>Pr(Yt=>{let $t=Yt.categories.custom.find(zr=>zr.id===P.key);$t.extensionsText=Le.target.value,$t.extensions=Le.target.value.split(/[,，\s]+/).map(zr=>zr.replace(/^\./,"").toLowerCase()).filter(Boolean)})})),e("label",null,d("organizer.contains"),e("input",{type:"text",className:"rd-editor-field",disabled:mt,value:P.custom.contains,maxLength:120,onChange:Le=>Pr(Yt=>{Yt.categories.custom.find($t=>$t.id===P.key).contains=Le.target.value})})),e("button",{type:"button",className:"rd-link",disabled:mt,onClick:()=>Pr(Le=>{Le.categories.custom=Le.categories.custom.filter(Yt=>Yt.id!==P.key),Le.categories.names=Le.categories.names.filter(Yt=>Yt.id!==P.key),Le.categories.order=Le.categories.order.filter(Yt=>Yt!==P.key),Le.categories.hidden=Le.categories.hidden.filter(Yt=>Yt!==P.key)})},d("organizer.removeCategory"))):null)})),e("button",{type:"button",className:"rd-editor-add",disabled:mt,onClick:()=>Pr(P=>{P.categories.custom.push({id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:d("organizer.newCategory"),extensions:["pdf"],contains:""})})},"+ ",d("organizer.addCategory"))):e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,d("organizer.autoDirectories")),e("p",null,d("organizer.directoryHint"))),e("div",{className:"rd-editor-cards"},Fn.map((P,Ae)=>{let lt=Z.directories.names.find($t=>$t.path===P.path)?.label??P.autoLabel??P.label,Le=Z.directories.disabled.some($t=>$t!==P.path&&Xn({path:P.path},$t)),Yt=!P.profileBlocked&&!Le&&!Z.directories.disabled.includes(P.path);return e("div",{className:"rd-editor-card",key:P.path},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type"},e(r,{name:"folder",size:17})),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:64,disabled:mt,value:lt,onChange:$t=>Yo(P.path,$t.target.value)}),e("span",{className:"rd-editor-caption"},d(P.source==="manual"?"organizer.manual":"organizer.automatic"),P.available===!1?` \xB7 ${d("organizer.unavailable")}`:"",Le?` \xB7 ${d("organizer.parentDisabled")}`:"")),e("div",{className:"rd-editor-toggle-label"},e(yn,{size:"sm",glassDisabled:K,disabled:mt||Le||P.profileBlocked,checked:Yt,"aria-label":`${d("organizer.collect")} \u2014 ${lt}`,onChange:$t=>Pr(zr=>{zr.directories.disabled=zr.directories.disabled.filter(Zo=>Zo!==P.path),$t||zr.directories.disabled.push(P.path)})})),e("div",{className:"rd-editor-order"},Mn("up",`${d("organizer.up")} \u2014 ${P.path}`,()=>$a(P.path,-1),Ae===0),Mn("chevronDown",`${d("organizer.down")} \u2014 ${P.path}`,()=>$a(P.path,1),Ae===Fn.length-1))),e("p",{className:"rd-editor-path"},P.path),P.source==="manual"?e("button",{type:"button",className:"rd-link",disabled:mt,onClick:()=>Pr($t=>{$t.directories.extra=$t.directories.extra.filter(zr=>zr!==P.path),$t.directories.names=$t.directories.names.filter(zr=>zr.path!==P.path),$t.directories.disabled=$t.directories.disabled.filter(zr=>zr!==P.path)})},d("organizer.removeDirectory")):null)})),Fn.length===0?e("p",{className:"rd-editor-note"},d("organizer.noDirectories")):null,e("label",{className:"rd-editor-path-add"},d("organizer.addDirectory"),e("span",{className:"rd-editor-path-form"},e("input",{type:"text",className:"rd-editor-field",disabled:mt,value:Ht,placeholder:d("organizer.directoryPlaceholder"),onChange:P=>nr(P.target.value),onKeyDown:P=>{P.key==="Enter"&&(P.preventDefault(),Oa())}}),e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,disabled:mt||!Ht.trim(),onClick:Oa},d("organizer.add")))),e("p",{className:"rd-editor-note"},d("organizer.filesSafe"))):e("div",{className:"rd-editor-loading",role:"alert"},We,e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:sa},d("retry")))),We&&m?e("div",{className:"rd-editor-error",role:"alert"},We,e("button",{type:"button",className:"rd-link",disabled:mt,onClick:sa},d("organizer.reload"))):null,e("footer",{className:"rd-editor-footer"},e("span",{className:"rd-editor-save-state",role:"status"},d(mt?"organizer.saving":Jo?"organizer.unsaved":"organizer.autoHint")),e("button",{type:"button",className:"rd-link",disabled:mt||!m,onClick:()=>{te(_n()),nr(""),ve(null)}},d("organizer.reset")),e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,disabled:mt,onClick:()=>_(null)},d("organizer.cancel")),e(Bt,{variant:"tinted",size:"sm",theme:be,glassDisabled:K,disabled:Ie!=="ready"||!m,icon:mt?e("span",{className:"rd-spinner sm"}):e(r,{name:"check",size:13}),onClick:jo},d(mt?"organizer.saving":"organizer.save")))))},qr=()=>e("div",{className:"rd-settings",id:"rd-settings",role:"group","aria-label":d("settings.title")},e("div",{className:"rd-settings-top"},e("span",{className:"rd-settings-title"},d("settings.title")),e("button",{type:"button",className:"rd-link",onClick:()=>$(!1)},d("settings.back"))),e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("settings.language")),e(vn,{key:"settings.language-"+be,role:"radiogroup","aria-label":d("settings.language"),size:"xs",fullWidth:!0,glassDisabled:K,value:I.language,onValueChange:S,options:[{value:"auto",label:d("settings.auto")},{value:"zh",label:"\u4E2D\u6587"},{value:"en",label:"English"}]}),e("span",{className:"rd-settings-label"},d("settings.theme")),e(vn,{key:"settings.theme-"+be,role:"radiogroup","aria-label":d("settings.theme"),size:"xs",fullWidth:!0,glassDisabled:K,value:I.themeMode,onValueChange:n=>i({themeMode:n}),options:[{value:"auto",label:d("settings.themeAuto")},{value:"light",label:d("settings.themeLight")},{value:"dark",label:d("settings.themeDark")}]}),e("span",{className:"rd-settings-label"},d("settings.glass")),e(vn,{key:"settings.glass-"+be,role:"radiogroup","aria-label":d("settings.glass"),size:"xs",fullWidth:!0,glassDisabled:K,value:I.glassStyle,onValueChange:n=>i({glassStyle:n}),options:[{value:"liquid",label:d("settings.glassLiquid")},{value:"frosted",label:d("settings.glassFrosted")}]}),e("p",{className:"rd-settings-hint"},d("settings.glassHint"))),e("div",{className:"rd-settings-card"},e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.time")),e(yn,{size:"sm",glassDisabled:K,checked:I.showTime,"aria-label":d("settings.time"),onChange:n=>i({showTime:n})})),e("p",{className:"rd-settings-hint"},d("settings.timeHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.clock")),e(yn,{size:"sm",glassDisabled:K,checked:I.showClock,"aria-label":d("settings.clock"),onChange:n=>i({showClock:n})})),e("p",{className:"rd-settings-hint"},d("settings.clockHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},d("settings.weather")),e(yn,{size:"sm",glassDisabled:K,checked:I.showWeather,"aria-label":d("settings.weather"),onChange:n=>i({showWeather:n})})),e("p",{className:"rd-settings-hint"},d("settings.weatherHint")),Gt(!0),e("div",{className:"rd-weather-sources"},e("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noopener noreferrer"},"Weather: Open-Meteo"),e("a",{href:"https://ipapi.co/",target:"_blank",rel:"noopener noreferrer"},"Location: ipapi.co"))),z?e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("resize.settings")),e("p",{className:"rd-settings-hint"},d("resize.settingsHint")),e("div",{className:"rd-settings-actions"},e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:Y},d("resize.reset")))):null,e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},d("settings.character")),e("p",{className:"rd-settings-hint"},d("settings.characterHint")),e("div",{className:"rd-avatar-grid",role:"group","aria-label":d("settings.character")},e("button",{type:"button",className:"rd-settings-choice rd-avatar-choice",title:d("settings.default"),"aria-pressed":I.avatar.kind==="default",onClick:()=>i({avatar:hn(null)})},e(r,{name:"stack",size:19})),_a.map(n=>e("button",{key:n,type:"button",className:"rd-settings-choice rd-avatar-choice","aria-pressed":I.avatar.kind==="emoji"&&I.avatar.value===n,onClick:()=>i({avatar:{kind:"emoji",value:n}})},n))),e("label",{className:"rd-settings-label",htmlFor:"rd-avatar-custom"},d("settings.custom")),e("input",{id:"rd-avatar-custom",type:"text",className:"rd-settings-custom",maxLength:32,value:I.avatar.kind==="emoji"?I.avatar.value:"",placeholder:d("settings.customPlaceholder"),onChange:n=>i({avatar:hn({kind:"emoji",value:n.target.value})})}),e("div",{className:"rd-settings-actions"},e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,disabled:ue,onClick:()=>Mr.current?.click()},d(ue?"settings.uploading":"settings.upload")),e("button",{type:"button",className:"rd-link",onClick:()=>i({avatar:hn(null)})},d("settings.reset"))),e("input",{type:"file",accept:On.join(","),hidden:!0,ref:Mr,onChange:M}),e("p",{className:"rd-settings-hint"},d("settings.uploadHint"))),z?e("p",{className:"rd-settings-hint"},d("settings.outsideHint")):null),Yr=(n,c)=>{let m=Kr[n.kind]||Kr.other,w=[d(`kind.${n.kind}`),Cn(n.bytes),I.showTime?$n(n.mtime,tt,Be):""].filter(ne=>typeof ne=="string"&&ne.length>0);n.origin==="present"&&typeof n.sessionTitle=="string"&&n.sessionTitle.length>0?w.push(n.sessionTitle):typeof n.rootLabel=="string"&&n.rootLabel.length>0&&w.push(n.rootLabel);let Z=ot!==null&&ot.endsWith(`:${n.path}`)?ot:null,te=bt.has(n.path),Ie=Ee?.path===n.path;return e("div",{className:"rd-row",role:"listitem",key:n.path,"data-rd-index":c,"data-selected":G.has(n.path),"data-active":Ie},_t?e("div",{className:"rd-check-slot"},e(Fo,{size:20,glassDisabled:K,checked:G.has(n.path),disabled:Me,"aria-label":d("select.row",{name:n.name}),onChange:()=>ke(n.path)})):null,e("div",{className:"rd-main"},e("button",{type:"button",className:"rd-tile",style:{"--rd-hue":m},title:d("preview"),"aria-label":`${d("preview")} \u2014 ${n.name}`,onClick:()=>pt(n)},Sn[n.kind]||"FILE"),e("div",{className:"rd-text"},e("div",{className:"rd-name-line"},Te?.item.path===n.path?e("input",{type:"text",className:"rd-rename","aria-label":d("rename.input",{name:n.name}),value:Te.name,disabled:Te.busy,ref:ne=>{ne&&document.activeElement!==ne&&!Te.busy&&(ne.focus(),ne.setSelectionRange(0,Math.max(1,ne.value.lastIndexOf("."))))},onChange:ne=>{let We={...Sr.current,name:ne.target.value};Sr.current=We,V(We)},onBlur:()=>{kt()},onKeyDown:ne=>{ne.key==="Enter"&&!ne.nativeEvent.isComposing?(ne.preventDefault(),kt()):ne.key==="Escape"&&(ne.preventDefault(),ne.stopPropagation(),xe())}}):e("button",{type:"button",className:"rd-name rd-name-button",title:`${n.path} \xB7 ${d("rename.hint")}`,"aria-label":`${d("rename")} \u2014 ${n.name}`,disabled:Me,onClick:()=>At(n)},n.name),n.origin==="present"?e("span",{className:"rd-badge"},d("origin.present")):null),e("button",{type:"button",className:"rd-details",onClick:()=>pt(n),title:n.path},e("span",{className:"rd-meta"},w.map((ne,We)=>e("span",{key:We,className:"rd-meta-part"},ne))),n.description?e("span",{className:"rd-desc"},n.description):null))),e("span",{className:"rd-actions"},typeof a.listForwardTargets=="function"?e("button",{className:"rd-mini",type:"button",title:d("forward"),"aria-label":`${d("forward")} \u2014 ${n.name}`,onClick:()=>{qt(n)}},e(r,{name:"send",size:13})):null,typeof a.openInHost=="function"?e("button",{className:"rd-mini",type:"button",disabled:Z!==null,title:d("openInHost"),"aria-label":`${d("openInHost")} \u2014 ${n.name}`,onClick:()=>{qe(n)}},e(r,{name:"pane",size:13})):null,typeof a.attachToChat=="function"?e("button",{className:"rd-mini",type:"button","data-attached":te?"true":"false",title:d("attached.toggle"),"aria-label":`${d("attachToChat")} \u2014 ${n.name}`,onClick:()=>{Se(n)}},e(r,{name:"attach",size:13})):null,typeof a.askAgent=="function"?e("button",{className:"rd-mini",type:"button",title:d("askAgent"),"aria-label":`${d("askAgent")} \u2014 ${n.name}`,onClick:()=>{le(n,"inspect","current")}},e(r,{name:"send",size:13})):null,e("button",{className:"rd-mini",type:"button",disabled:J.capabilities?.open===!1||Z!==null,title:d("open"),"aria-label":`${d("open")} \u2014 ${n.name}`,onClick:()=>{Ve(n)}},e(r,{name:"app",size:13})),e("button",{className:"rd-mini",type:"button",disabled:J.capabilities?.reveal===!1||Z!==null,title:d("reveal"),"aria-label":`${d("reveal")} \u2014 ${n.name}`,onClick:()=>{it(n)}},e(r,{name:"folder",size:13})),e("button",{className:"rd-mini",type:"button",title:d("copyPath"),"aria-label":`${d("copyPath")} \u2014 ${n.name}`,onClick:()=>{Oe(n.path,"copied")}},e(r,{name:"copy",size:13}))),e("button",{type:"button",className:"rd-delete",title:`${d(Tt===n.path?"delete.busy":"delete")} \u2014 ${n.name}`,"aria-label":_t?d("select.row",{name:n.name}):`${d("delete")} \u2014 ${n.name}`,"aria-pressed":_t?G.has(n.path):void 0,disabled:Me||Te?.item.path===n.path||!n.deleteToken||$r.current.has(n.path),onPointerDown:ne=>Vr(ne,n,c),onClick:ne=>{if(ne.stopPropagation(),ne.detail>0&&br.current){br.current=!1;return}we(ne.currentTarget),_t?ke(n.path):ir(n)}},Tt===n.path?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):e(r,{name:"trashCute",size:16})))},Kt=(n,{inlineInspector:c=!1}={})=>{let m=Kr[n.kind]||Kr.other,w=[d(`kind.${n.kind}`),Cn(n.bytes),I.showTime?$n(n.mtime,tt,Be):""].filter(We=>typeof We=="string"&&We.length>0).join(" \xB7 "),Z=typeof a.getFileUrl=="function"?a.getFileUrl(n.path):null,te=bt.has(n.path),Ie;Z?n.kind==="image"?Ie=e("div",{className:"rd-image-wrap"},e("img",{className:"rd-image",src:Z,alt:n.name,title:n.name})):n.previewable===!0&&(Ie=e("iframe",{className:"rd-frame",src:Z,title:n.name,...n.kind==="web"?{sandbox:"allow-scripts allow-popups allow-forms allow-modals"}:{}})):n.previewable===!0&&(B.status==="loading"?Ie=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,d("previewLoading"))):B.status==="error"?Ie=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-text"},B.error||d("noPreview"))):B.data?.tooLarge?Ie=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("previewTooLarge",{size:Cn(B.data.bytes)})),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>{qe(n)}},d("openInHost")):null,e(Bt,{variant:"tinted",size:"sm",theme:be,glassDisabled:K,onClick:()=>{Ve(n)}},d("open")))):B.data?.kind==="image"&&B.data?.dataUrl?Ie=e("div",{className:"rd-image-wrap"},e("img",{className:"rd-image",src:B.data.dataUrl,alt:n.name,title:n.name})):B.data?.kind==="web"&&typeof B.data?.text=="string"?Ie=e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,n.name),e("div",{style:{display:"flex",gap:"6px"}},e("button",{type:"button",className:"rd-link",onClick:()=>Jt(We=>({...We,view:We.view==="rendered"?"code":"rendered"}))},d(B.view==="rendered"?"previewCode":"previewRendered")),e("button",{type:"button",className:"rd-link",onClick:()=>{Oe(B.data.text,"copiedText")}},d("copyText")))),B.view==="code"?e("pre",{className:"rd-text-preview"},B.data.text):e("iframe",{className:"rd-frame",sandbox:"allow-scripts",srcDoc:B.data.text,title:n.name})):typeof B.data?.text=="string"?Ie=e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,Cn(B.data.bytes)),e("button",{type:"button",className:"rd-link",onClick:()=>{Oe(B.data.text,"copiedText")}},d("copyText"))),e("pre",{className:"rd-text-preview"},B.data.text)):B.data?.kind==="pdf"&&B.blobUrl&&(Ie=e("object",{className:"rd-frame",data:B.blobUrl,type:"application/pdf","aria-label":n.name},e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>{qe(n)}},d("openInHost")):null,e(Bt,{variant:"tinted",size:"sm",theme:be,glassDisabled:K,onClick:()=>{Ve(n)}},d("open"))))))),Ie||(Ie=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon","aria-hidden":"true"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},d("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof a.openInHost=="function"?e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>{qe(n)}},d("openInHost")):null,e(Bt,{variant:"tinted",size:"sm",theme:be,glassDisabled:K,disabled:J.capabilities?.open===!1,onClick:()=>{Ve(n)}},d("open")))));let ne=typeof a.askAgent=="function"||typeof a.attachToChat=="function"||typeof a.openInHost=="function";return e(t.Fragment,null,e("div",{className:"rd-modal-head"},e("span",{className:"rd-modal-tile",style:{"--rd-hue":m},"aria-hidden":"true"},Sn[n.kind]||"FILE"),e("span",{className:"rd-modal-text"},e("span",{className:"rd-modal-name"},n.name),e("span",{className:"rd-modal-path",title:n.path},n.path)),e("span",{className:"rd-modal-actions"},Z?e("button",{className:"rd-mini",type:"button",title:d("newTab"),"aria-label":d("newTab"),onClick:()=>window.open(Z,"_blank","noopener,noreferrer")},e(r,{name:"external",size:14})):null,e("button",{className:"rd-mini",type:"button",title:d("copyPath"),"aria-label":d("copyPath"),onClick:()=>{Oe(n.path,"copied")}},e(r,{name:"copy",size:14})),e("button",{className:"rd-mini",type:"button",disabled:J.capabilities?.open===!1,title:d("open"),"aria-label":d("open"),onClick:()=>{Ve(n)}},e(r,{name:"app",size:14})),e("button",{className:"rd-mini",type:"button",disabled:J.capabilities?.reveal===!1,title:d("reveal"),"aria-label":d("reveal"),onClick:()=>{it(n)}},e(r,{name:"folder",size:14})),c?null:e("button",{className:"rd-mini",type:"button",ref:We=>{en.current=We},title:d("close"),"aria-label":d("close"),onClick:()=>Re(null)},e(r,{name:"close",size:14})))),ne?e("div",{className:"rd-modal-agent-bar"},typeof a.openInHost=="function"?e(Bt,{variant:"clear",size:"xs",theme:be,glassDisabled:K,icon:e(r,{name:"pane",size:12}),onClick:()=>{qe(n)}},d("openInHost")):null,typeof a.attachToChat=="function"?e(Bt,{variant:te?"tinted":"clear",size:"xs",theme:be,glassDisabled:K,icon:e(r,{name:"attach",size:12}),onClick:()=>{Se(n)}},d("attachToChat")):null,typeof a.askAgent=="function"?[e(Bt,{key:"sum",variant:"clear",size:"xs",theme:be,glassDisabled:K,icon:e(r,{name:"doc",size:12}),onClick:()=>{le(n,"summarize","current")}},d("ask.summarize")),e(Bt,{key:"rev",variant:"clear",size:"xs",theme:be,glassDisabled:K,icon:e(r,{name:"eye",size:12}),onClick:()=>{le(n,"review","current")}},d("ask.review")),e(Bt,{key:"new",variant:"clear",size:"xs",theme:be,glassDisabled:K,icon:e(r,{name:"newChat",size:12}),onClick:()=>{le(n,"inspect","new")}},d("ask.newChat"))]:null):null,e("div",{className:"rd-modal-body"},Ie),e("div",{className:"rd-foot"},e("span",{className:"rd-foot-text"},w),e("span",{className:"rd-foot-text"},(n.sessionTitle?`${d("origin.present")}: ${n.sessionTitle}`:"")||n.rootLabel||"")))},X=n=>e("div",{className:"rd-backdrop",onPointerDown:c=>{c.target===c.currentTarget&&Re(null)}},e(kn,{variant:"pane",theme:be,glassDisabled:K,className:"rd-modal",role:"dialog","aria-modal":"true","aria-label":n.name},Kt(n,{inlineInspector:!1}))),gt={className:"rd-root","data-window-drag-exclude":"true","data-layout":z?"floating":"embedded","data-theme":be,...f?{"data-surface":f}:{},...h?{"data-host":h}:{},...rt?{"data-workbench":"split"}:{},...f==="inline"&&Number.isFinite(y)?{style:{"--rd-inline-max-h":`${Math.min(620,Math.max(260,y))}px`}}:{},ref:de};if(z&&I.collapsed){let n=Ot.some(c=>Number.isFinite(c.mtime)&&tt-c.mtime<Ys);return e("div",{...gt,"data-rd-root":"collapsed"},e("style",{key:"rd-style"},Gn),e(Bt,{variant:"pill",size:"md",pull:!1,theme:be,glassDisabled:K,className:"rd-pill","data-drag-pill":"true",onClick:()=>{if(Qt.current){Qt.current=!1;return}se()},onPointerDown:u,onPointerMove:k,onPointerUp:C,onPointerCancel:C,title:d("expand"),"aria-label":`${d("expand")} (${cr.all})`},e("span",{className:"rd-pill-mark"},e(l,{avatar:I.avatar,size:13})),e("span",null,d("title")),e("span",{className:"rd-pill-n"},String(cr.all)),n?e("span",{className:"rd-fresh","aria-hidden":"true"}):null),Ke!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(kn,{variant:"toast",theme:be,glassDisabled:K,className:"rd-toast",role:"status"},Ke)):null)}let Qe=[],et="";for(let n=0;n<Math.min(dr.length,pe);n+=1){let c=dr[n],m=Va(c.mtime);I.showTime&&m!==et&&(et=m,Qe.push(e("div",{className:"rd-day",key:`day-${m}`},da(c.mtime,tt,Be)))),Qe.push(Yr(c,n))}let wr=J.stats,rr=e(t.Fragment,null,e("div",{className:"rd-tools"},e(Bo,{value:Dt,onValueChange:je,placeholder:d("search"),clearLabel:d("search.clear"),"aria-label":d("search"),theme:be,glassDisabled:K,start:e(r,{name:"search",size:13})}),e("div",{className:"rd-filter-top"},e(vn,{key:`filter-mode-${be}`,role:"radiogroup","aria-label":d("organizer.title"),size:"xs",glassDisabled:K,value:I.filterMode,onValueChange:Fe,options:[{value:"categories",label:d("organizer.filterTypes")},{value:"directories",label:d("organizer.filterDirectories")}]}),e("button",{type:"button",className:"rd-filter-edit",title:d("organizer.edit"),onClick:()=>nt(I.filterMode)},e(r,{name:"edit",size:12}),d("organizer.edit"))),e("div",{className:"rd-chips",role:"group","aria-label":d("title")},Er.map(n=>e("button",{key:n.key,type:"button",className:"rd-chip","aria-pressed":(I.filterMode==="directories"?(Ue||"")===n.key:Ur?.key===n.key)?"true":"false",onClick:()=>ee(n.key)},n.label,e("span",{className:"rd-chip-n"},String(n.count))))),bt.size>0&&typeof a.attachToChat=="function"?e("div",{className:"rd-context-bar",role:"status"},e("span",{className:"rd-context-bar-label"},e(r,{name:"attach",size:12}),d("attached.count",{n:bt.size})),e("button",{type:"button",className:"rd-link",onClick:()=>{ft()}},d("attached.clear"))):null,e("div",{className:"rd-selection-slot"},_t?e("div",{className:"rd-select-bar",role:"group","aria-label":d("select")},e("strong",{role:"status"},d("select.count",{n:Ot.filter(n=>G.has(n.path)).length})),e("button",{type:"button",className:"rd-link",disabled:Me,title:d("select.all"),onClick:()=>Xt(new Set(dr.map(n=>n.path)))},d("select.allShort")),e("button",{type:"button",className:"rd-icon",disabled:Me,title:d("select.cancel"),onClick:Ye},e(r,{name:"close",size:13})),e(Bt,{variant:"danger",size:"xs",theme:be,glassDisabled:K,disabled:Me||!Ot.some(n=>G.has(n.path)),onClick:n=>{we(n.currentTarget),Mt()}},Me?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):d("select.trashShort"))):e("div",{className:"rd-select-toggle"},e("span",{className:"rd-select-hint"},d("select.hint")),e("button",{type:"button",className:"rd-link",disabled:Me,onClick:()=>mr(!0)},d("select"))))),(J.status==="loading"||J.status==="idle")&&Ot.length===0?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,d("loading"))):J.status==="error"?e("div",{className:"rd-status",role:"alert"},e(r,{name:"spark",size:18}),e("span",null,d("error.title")),e("span",{style:{opacity:.7}},J.error||""),e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>{Nt(!0)}},d("retry"))):dr.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(r,{name:"spark",size:18})),e("span",{className:"rd-empty-title"},Ot.length===0?d("empty.title"):d("empty.filtered")),e("span",{className:"rd-empty-hint"},Ot.length===0?d("empty.hint"):""),Ot.length===0?e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>nt("directories")},d("organizer.addDirectory")):null):e("div",{className:"rd-list",role:"list",tabIndex:0,ref:zt,"data-select-mode":_t,onScroll:n=>{let c=n.currentTarget;c.scrollHeight-c.scrollTop-c.clientHeight<160&&Ne(m=>Math.min(dr.length,m+na))}},Qe,pe<dr.length?e("div",{className:"rd-more"},e("span",null,d("more.count",{shown:pe,total:dr.length})),e("button",{className:"rd-link",type:"button",onClick:()=>Ne(n=>n+na)},d("more"))):null),e("footer",{className:"rd-foot"},e("span",{className:"rd-foot-text"},(J.status==="loading"||J.status==="idle")&&Ot.length===0?d("footer.loading"):[d("footer.count",{n:wr?.shown??Ot.length}),wr!==null&&wr.roots>0?e("span",{className:"rd-dot",key:"d1"}):null,e("button",{type:"button",key:"roots",className:"rd-root-link",title:d("organizer.edit"),onClick:()=>nt("directories")},d("footer.roots",{n:wr?.roots||0}))]),e("span",{className:"rd-foot-text"},I.showTime&&J.loadedAt>0?d("footer.updated",{time:Hn(J.loadedAt)}):""))),dn=()=>{if(Ce===null)return null;let n=Ce.item,c=Ce.targets.map(m=>{let w=Ce.active===m.sessionId,Z=m.accountState==="missing"||m.accountState==="offline",te=ut!==null&&ut.sessionId===m.sessionId&&ut.confirmed===!0,Ie=m.accountState==="missing"?"var(--rd-danger)":m.accountState==="offline"?"#b26a00":js[m.platform]||Kr.other,ne=[d(`platform.${m.platform}`),d(`kind.${m.kind}`),I.showTime?$n(m.updatedAt,tt,Be):""].filter(Boolean);return m.accountState==="missing"?ne.push(d("forward.missingTag")):m.accountState==="offline"&&ne.push(d("forward.offlineTag")),e("button",{key:m.sessionId,type:"button",className:"rd-target","data-state":m.accountState,disabled:Ce.active!==null||ut!==null&&ut.busy===!0,onClick:()=>Z?void tr(m):void yt(m)},e("span",{className:"rd-dot-lg",style:{"--rd-hue":Ie},"aria-hidden":"true"}),e("span",{className:"rd-target-text"},e("span",{className:"rd-target-title"},m.title||d(`platform.${m.platform}`)),e("span",{className:"rd-target-meta"},ne.join(" \xB7 ")),te?e("span",{className:"rd-target-arm"},d("forward.removeConfirm")):null),w?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):Z?e(r,{name:"close",size:12}):e(r,{name:"send",size:12}))});return e("div",{className:"rd-sheet",role:"group","aria-label":d("forward.title")},e("div",{className:"rd-sheet-head"},e("button",{className:"rd-icon",type:"button",title:d("close"),"aria-label":d("close"),onClick:Ze},e(r,{name:"chevronDown",size:15,className:"rd-flip"})),e("span",{className:"rd-sheet-title"},e("span",{className:"rd-sheet-title-text"},d("forward.title")),e("span",{className:"rd-sheet-file",title:n.path},n.name))),e("div",{className:"rd-sheet-body"},Ce.phase==="loading"?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,d("forward.loading"))):Ce.phase==="error"?e("div",{className:"rd-status",role:"alert"},e(r,{name:"send",size:18}),e("span",null,d("forward.error")),e("span",{className:"rd-error-detail"},Ce.error||""),e(Bt,{variant:"clear",size:"sm",theme:be,glassDisabled:K,onClick:()=>{qt(n)}},d("forward.retry"))):Ce.targets.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(r,{name:"send",size:17})),e("span",{className:"rd-empty-hint"},d("forward.empty"))):e("div",{className:"rd-targets"},c),Ce.phase==="ready"&&Ce.targets.length>0?e("div",{className:"rd-sheet-notes"},e("p",{className:"rd-sheet-hint"},d("forward.hint")),e("p",{className:"rd-sheet-hint"},d("forward.addHint"))):null,Ce.phase==="ready"&&Ce.error!==null?e("p",{className:"rd-sheet-error",role:"alert"},Ce.error):null),e("div",{className:"rd-sheet-foot"},e("button",{className:"rd-link",type:"button",onClick:()=>{Oe(n.path,"copied")}},d("forward.copy"))))};return e("div",{...gt,"data-rd-root":"expanded"},e("style",{key:"rd-style"},Gn),e("section",{className:"rd-panel",role:"region","aria-label":d("title"),ref:kr,...z?{"data-glass-host":""}:{}},z?e(mn,{key:`panel-${be}`,material:"clear",tint:be==="dark"?.56:.66,blur:12,swell:!1,pull:!1,disabled:K,optics:nn}):null,z?e("span",{"aria-hidden":"true",className:"rd-panel-shadow"}):null,e("div",{className:"rd-panel-shell"},e("div",{className:"rd-ambient","aria-hidden":"true"}),e("div",{className:"rd-panel-body"},e("header",{className:"rd-head",title:z?d("dragHint"):void 0,onPointerDown:u,onPointerMove:k,onPointerUp:C,onPointerCancel:C,onDoubleClick:n=>{z&&!ca(n.target,n.currentTarget)&&H()}},e("button",{className:"rd-mark rd-mark-button",type:"button",ref:rn,title:d("settings.open"),"aria-label":d("settings.open"),"aria-expanded":Q,"aria-controls":"rd-settings",onClick:()=>$(n=>!n)},e(l,{avatar:I.avatar,size:15})),e("span",{className:"rd-heading"},e("span",{className:"rd-title"},e("span",{className:"rd-title-text"},d("title")),e("span",{className:"rd-count"},String(cr.all))),e("span",{className:"rd-sub"},d(wr?.presentPending?"scan.pending":"subtitle"))),e("span",{className:"rd-head-actions"},Gt(!1),e("button",{className:"rd-icon rd-lang",type:"button",title:d(Be==="zh"?"settings.switchEnglish":"settings.switchChinese"),onClick:()=>S(Be==="zh"?"en":"zh")},Be==="zh"?"EN":"\u4E2D"),typeof g=="function"?e("button",{className:"rd-icon",type:"button",title:d("layoutToggle"),onClick:()=>g(z?"embedded":"floating")},e(r,{name:"float",size:13})):null,e("button",{className:"rd-icon",type:"button",title:d("refresh"),"data-spinning":J.refreshing?"true":"false",onClick:()=>{Nt(!0)}},e(r,{name:"refresh",size:14})),z?e("button",{className:"rd-icon",type:"button",title:d("collapse"),onClick:se},e(r,{name:"chevronDown",size:15})):null)),Q?qr():rt?e("div",{className:"rd-workbench-grid"},e("div",{className:"rd-workbench-left"},rr),e("div",{className:"rd-workbench-right","aria-label":d("workbench.inspector")},e(kn,{variant:"card",theme:be,glassDisabled:K,className:"rd-inspector-surface"},Ee!==null?Kt(Ee,{inlineInspector:!0}):e("div",{className:"rd-inspector-empty"},e("span",{className:"rd-inspector-orb","aria-hidden":"true"},e(r,{name:"spark",size:22})),e("h3",{className:"rd-inspector-title"},d("workbench.selectPrompt")),e("p",{className:"rd-inspector-hint"},d("workbench.selectHint")))))):rr,Ce!==null?dn():null))),Ke!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(kn,{variant:"toast",theme:be,glassDisabled:K,className:"rd-toast",role:"status"},Ke)):null,Ee!==null&&!rt?X(Ee):null,ce!==null?e(St):null,z&&Ee===null&&ce===null?e("div",{className:"rd-resize-layer",role:"group","aria-label":d("resize.title")},["n","s","w","e","nw","ne","sw","se"].map(n=>e("button",{type:"button",key:n,className:`rd-resize-handle rd-resize-${n}`,"aria-label":`${d("resize.title")} \u2014 ${d(`resize.${n}`)}`,title:d("resize.hint"),onPointerDown:c=>D(c,n),onKeyDown:c=>ge(c,n),onDoubleClick:Y}))):null,e("div",{className:"rd-resize-guard","aria-hidden":"true"}),e("div",{className:"rd-heart-layer","aria-hidden":"true"},he.map(n=>e("span",{key:n.id,className:"rd-heart-burst",style:{left:n.x,top:n.y}},[-26,-16,-7,8,18,28,2].map((c,m)=>e("span",{key:m,className:"rd-heart",style:{"--rd-heart-x":`${c}px`,"--rd-heart-y":`${-45-m%3*15}px`,"--rd-heart-delay":`${m*25}ms`,"--rd-heart-rotate":`${c/2}deg`}},e(r,{name:"heart",size:14})))))))}}var Qs="rd.recent-deliverables.v1";function Fa(t="",e="",r={}){let l=typeof r?.storageKey=="string"&&r.storageKey?r.storageKey:Qs,s=Array.isArray(r?.legacyStorageKeys)?r.legacyStorageKeys:[],a=t?t.replace(/\/+$/,""):"",p=f=>`${a}/${f.replace(/^\/+/,"")}`,g=(f={})=>({...e?{"x-rd-token":e}:{},...f});async function v(f,y={}){let T=await fetch(p(f),{credentials:"same-origin",cache:"no-store",...y,headers:g(y.headers||{})}),A=null;try{A=await T.json()}catch{A=null}if(!T.ok){let F=new Error(A?.message||A?.error||`HTTP ${T.status}`);throw F.status=T.status,F.code=A?.error,F.path=A?.path,F}return{response:T,data:A}}async function x(f,y={}){let{data:T}=await v(f,y);return T}function h(){try{let f=window.localStorage.getItem(l);if(f){let y=JSON.parse(f);if(y&&typeof y=="object")return y}for(let y of s){if(!y||y===l)continue;let T=window.localStorage.getItem(y);if(!T)continue;let A=JSON.parse(T);if(A&&typeof A=="object"){try{window.localStorage.setItem(l,JSON.stringify(Jr(A)))}catch{}return A}}}catch{}return null}return{list:()=>x("api/recent-deliverables.list"),getFileUrl:f=>`${p("api/recent-deliverables.file")}?path=${encodeURIComponent(f)}${e?`&token=${encodeURIComponent(e)}`:""}`,open:async(f,y="open")=>{let T=`api/recent-deliverables.open?path=${encodeURIComponent(f)}${y==="reveal"?"&action=reveal":""}`,A=await fetch(p(T),{method:"POST",credentials:"same-origin",headers:g()});if(A.status===204||A.ok)return{opened:!0};let F=null;try{F=await A.json()}catch{F=null}let j=new Error(F?.message||F?.error||`HTTP ${A.status}`);throw j.status=A.status,j.code=F?.error,j},deleteOne:(f,y)=>x("api/recent-deliverables.delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:f,token:y})}),deleteBatch:f=>x("api/recent-deliverables.delete-batch",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({files:f})}),rename:(f,y,T)=>x("api/recent-deliverables.rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:f,token:y,name:T})}),getOrganizer:()=>x("api/recent-deliverables.organizer"),saveOrganizer:(f,y)=>x("api/recent-deliverables.organizer",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({preferences:f,revision:y})}),getWeather:()=>x("api/recent-deliverables.weather"),async loadUiPrefs(){let f=h();try{let{response:y,data:T}=await v("api/recent-deliverables.prefs");if(y?.headers?.get?.("x-rd-prefs-initialized")==="0"&&f!==null){let j=Jr(f);try{await x("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(j)})}catch{}return j}let F=Jr({...f||{},...T||{}});try{window.localStorage.setItem(l,JSON.stringify(F))}catch{}return F}catch{return Jr(f)}},async saveUiPrefs(f){let y=!1;try{let T=Jr(h());window.localStorage.setItem(l,JSON.stringify({...T,...f})),y=!0}catch{y=!1}try{return await x("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(f)}),!0}catch{return y}}}}var Go="api/dsh-im-connect/channels",Ho="api/dsh-im-connect/sessions/remove",ei=["weixin","wecom","qq","feishu","lark","dingtalk","telegram","discord","slack"];function $o(t){let e=new Map;for(let l of Array.isArray(t?.channels)?t.channels:[])for(let s of Array.isArray(l?.accounts)?l.accounts:[])s===null||typeof s!="object"||typeof s.id!="string"||e.set(s.id,{name:typeof s.name=="string"?s.name:"",connected:s.connected===!0,status:typeof s.status=="string"?s.status:""});let r=[];for(let l of Array.isArray(t?.groups)?t.groups:[]){let s=typeof l?.id=="string"?l.id:"";if(ei.includes(s))for(let a of Array.isArray(l?.sessions)?l.sessions:[]){if(a===null||typeof a!="object"||typeof a.sessionId!="string"||a.sessionId.length===0||a.muted===!0||a.detached===!0)continue;let p=typeof a.channel=="string"?a.channel:"",g=p===""?void 0:e.get(p);r.push({sessionId:a.sessionId,platform:s,kind:a.kind==="group"?"group":"dm",title:typeof a.title=="string"?a.title.trim():"",updatedAt:typeof a.updatedAt=="string"&&Date.parse(a.updatedAt)||0,channelId:p,accountName:g===void 0?"":g.name,accountStatus:g===void 0?"":g.status,accountState:p===""||g===void 0?p===""?"unknown":"missing":g.connected===!0?"connected":"offline"})}}return r.sort((l,s)=>s.updatedAt-l.updatedAt),r}function Uo(t,e="zh"){let r=JSON.stringify(t);return e==="zh"?`\u3010\u8F6C\u53D1\u6210\u54C1\u3011\u628A\u8FD9\u4E2A\u5DF2\u7ECF\u5B58\u5728\u7684\u6587\u4EF6\u53D1\u9001\u5230\u672C\u5BF9\u8BDD\uFF1A
\u53EA\u8C03\u7528 present \u5DE5\u5177\uFF0C\u53C2\u6570\u4E3A {"files":[{"path":${r},"description":"\u8F6C\u53D1\u6210\u54C1"}]}\u3002
\u4E0D\u8981\u4FEE\u6539\u3001\u79FB\u52A8\u6216\u65B0\u5EFA\u4EFB\u4F55\u6587\u4EF6\uFF1B\u5B8C\u6210\u540E\u53EA\u56DE\u590D\u4E00\u53E5\u300C\u5DF2\u53D1\u9001\u300D\u3002
\u6587\u4EF6\uFF1A${t}`:`[Forward deliverable] Send this existing file into this conversation:
Call only the present tool with {"files":[{"path":${r},"description":"Forwarded deliverable"}]}.
Do not modify, move, or create any file; reply with a short "sent".
File: ${t}`}var _o="recent-deliverables",ti="rd.recent-deliverables.v1",ri=["dsh.recent-deliverables.v1"],Xo="data-ds-dark-theme",pr={context:null,sessionRemote:null,locale:null,hostLocale:"",themeService:null,hostTheme:void 0},Ia=new Set,Vo=()=>{for(let t of[...Ia])try{t()}catch{}};function ni(){return un(pr.hostLocale||void 0)}function ai(){try{let t=pr.themeService?.getSnapshot?.()?.active?.colorScheme;if(t==="dark"||t==="light")return t}catch{}if(typeof document<"u"&&document.body)return document.body.hasAttribute(Xo)?"dark":"light"}function aa(){let t=ai();t!==pr.hostTheme&&(pr.hostTheme=t,Vo())}function oi(t,e){let r=pr.locale;if(!(r===null||typeof r.bind!="function"))try{let l=r.bind(_o)(t,e);return typeof l=="string"&&l!==t?l:void 0}catch{return}}async function Wo(t){try{return await t.json()}catch{return null}}function si(){return{...Fa("","",{storageKey:ti,legacyStorageKeys:ri}),async listForwardTargets(){let e=await fetch(Go,{credentials:"same-origin",cache:"no-store"});if(e.status===404)throw new Error(hr(ni(),"forward.unavailable"));if(!e.ok)throw new Error(`HTTP ${e.status}`);let r=await Wo(e);if(r?.ok!==!0)throw new Error(typeof r?.error=="string"?r.error:"not-ok");return $o(r)},async sendForward(e,r,l){let s=l==="en"?"en":"zh";if(r.accountState==="missing")throw new Error(hr(s,"forward.accountMissing"));if(r.accountState==="offline")throw new Error(hr(s,"forward.accountOffline"));let a=pr.context,p=pr.sessionRemote??(typeof a?.get=="function"?a.get("remote.session")??a.get("remote")?.session:void 0)??null;if(p==null||typeof p.prompt!="function")throw new Error(hr(s,"forward.unavailable"));let g=`recent-deliverables-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;await p.prompt({requestId:g,sessionId:r.sessionId,mode:"queue",content:[{type:"text",text:Uo(e.path,s)}]},new AbortController().signal)},async removeForwardTarget(e){let r=await fetch(Ho,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json","x-dsh-im-connect-client":"1"},body:JSON.stringify({sessionId:e})});if(!r.ok)throw new Error(`HTTP ${r.status}`);let l=await Wo(r);if(l?.ok!==!0)throw new Error(typeof l?.error=="string"?l.error:"not-ok")}}}var ii=Da(Dn.default),li=si();function di(){let[,t]=Dn.default.useReducer(e=>e+1,0);return Dn.default.useEffect(()=>(Ia.add(t),()=>{Ia.delete(t)}),[]),Dn.default.createElement(ii,{transport:li,layout:"floating",hostName:"dsh",hostLocale:pr.hostLocale||void 0,theme:pr.hostTheme,translateOverride:oi})}var ci=["slots"];function ui(t){if(pr.context=t,t.inject(["remote"],e=>{let r=e.remote?.session;r!=null&&(pr.sessionRemote=r)}),t.inject(["remote.session"],e=>{let r=e["remote.session"];r!=null&&(pr.sessionRemote=r)}),t.inject(["locale"],e=>{let r=e.locale;pr.locale=r;let l=()=>{try{pr.hostLocale=String(r.getSnapshot?.().active||"")}catch{pr.hostLocale=""}Vo()};e.effect(()=>r.subscribe(l),"recent-deliverables: locale sync"),e.effect(()=>{try{return r.register(_o,cn)}catch{return()=>{}}},"recent-deliverables: dictionaries"),l()}),t.inject(["theme"],e=>{pr.themeService=e.theme;try{let r=e.theme?.subscribe?.(aa);typeof r=="function"&&e.effect(()=>r,"recent-deliverables: theme sync")}catch{}aa()}),typeof document<"u"&&document.body&&typeof MutationObserver=="function"){let e=new MutationObserver(aa);e.observe(document.body,{attributes:!0,attributeFilter:[Xo]}),t.effect(()=>()=>e.disconnect(),"recent-deliverables: theme observer")}aa(),t.slots.inject("shell.overlay",()=>t.slots.register({name:"shell.overlay",id:"recent-deliverables",order:25},di))}

return module.exports;}})
