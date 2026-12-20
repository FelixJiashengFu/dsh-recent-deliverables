window.__ModuleLoader__.load({id:'dsh-recent-deliverables',factory:(require)=>{
var module={exports:{}};var exports=module.exports;
var Fo=Object.create;var Tn=Object.defineProperty;var Io=Object.getOwnPropertyDescriptor;var Oo=Object.getOwnPropertyNames;var Go=Object.getPrototypeOf,Ho=Object.prototype.hasOwnProperty;var $o=(t,e)=>{for(var r in e)Tn(t,r,{get:e[r],enumerable:!0})},La=(t,e,r,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Oo(e))!Ho.call(t,s)&&s!==r&&Tn(t,s,{get:()=>e[s],enumerable:!(l=Io(e,s))||l.enumerable});return t};var Ra=(t,e,r)=>(r=t!=null?Fo(Go(t)):{},La(e||!t||!t.__esModule?Tn(r,"default",{value:t,enumerable:!0}):r,t)),Uo=t=>La(Tn({},"__esModule",{value:!0}),t);var js={};$o(js,{apply:()=>Ys,inject:()=>qs});module.exports=Uo(js);var Cn=Ra(require("react"),1);var Na=["\u{1F431}","\u{1F436}","\u{1F430}","\u{1F98A}","\u{1F43C}","\u{1F916}","\u{1F984}","\u{1F438}"];var En=["image/png","image/jpeg","image/webp","image/gif"],pn={pdf:"PDF",web:"HTML",doc:"DOC",sheet:"XLS",slide:"PPT",image:"IMG",text:"TXT",media:"AV",archive:"ZIP",other:"FILE"},$r={pdf:"#e05a3f",web:"#3291ff",doc:"#4f7df3",sheet:"#2da468",slide:"#d9822b",image:"#8f67e8",text:"#6d7482",media:"#d14d8b",archive:"#9d8052",other:"#7e8592"},Kn=["pdf","web","doc","sheet","slide","image","text","media","archive","other"],Qr={en:{"organizer.title":"Categories & folders","organizer.subtitle":"Automatically collected. Personally organized.","organizer.categories":"Categories","organizer.directories":"Folders","organizer.edit":"Edit categories and folders","organizer.autoOn":"Auto discovery on","organizer.loading":"Reading organizer settings\u2026","organizer.loadError":"Could not read organizer settings. Try again.","organizer.autoCategories":"Automatic types, with your own rules","organizer.categoryHint":"Files are grouped by type. Categories appear when they contain files. Rename, reorder or hide them, or add your own rules.","organizer.categoryName":"Category name","organizer.showCategory":"Show category","organizer.show":"Show","organizer.automatic":"Auto detected","organizer.custom":"Custom rule","organizer.up":"Move up","organizer.down":"Move down","organizer.extensions":"Extensions (comma separated)","organizer.contains":"Filename contains","organizer.removeCategory":"Remove this category rule","organizer.newCategory":"My PDFs","organizer.addCategory":"Add a custom category","organizer.autoDirectories":"Workspaces and session folders, discovered","organizer.directoryHint":"Follows discovered workspaces and folders automatically. Set display names, change the order, pause collection or add a folder.","organizer.directoryName":"Folder display name","organizer.manual":"Manually added","organizer.unavailable":"Unavailable for now","organizer.parentDisabled":"Parent folder is paused","organizer.collect":"Collect","organizer.removeDirectory":"Remove from collection","organizer.noDirectories":"No folders discovered yet. You can add one.","organizer.addDirectory":"Add a folder to collect","organizer.directoryPath":"Absolute folder path on this computer","organizer.directoryPlaceholder":"For example /Users/you/Projects or C:\\Projects","organizer.add":"Add","organizer.filesSafe":"These settings change collection and display names. Your original files and folders stay in place.","organizer.conflict":"Settings changed elsewhere. Reload them before saving your edits.","organizer.directoryError":"Could not read folder: {path}. Check the path and access permissions.","organizer.ruleError":"Enter a category name and at least one extension or filename keyword.","organizer.saveError":"Could not save. Your edits are still here. Try again.","organizer.reload":"Reload settings","organizer.saving":"Saving\u2026","organizer.unsaved":"Unsaved changes","organizer.autoHint":"Auto discovery stays on","organizer.reset":"Reset to automatic","organizer.cancel":"Cancel","organizer.save":"Save settings","organizer.saved":"Categories and folders updated","organizer.allDirectories":"All folders","organizer.filterTypes":"By category","organizer.filterDirectories":"By folder","resize.title":"Resize panel","resize.hint":"Drag any edge or corner \xB7 arrow keys adjust \xB7 double-click or Home resets size","resize.reset":"Reset panel size","resize.settings":"Panel size","resize.settingsHint":"Drag all four edges or corners. Size is saved on this device.","resize.n":"Top edge","resize.s":"Bottom edge","resize.w":"Left edge","resize.e":"Right edge","resize.nw":"Top-left corner","resize.ne":"Top-right corner","resize.sw":"Bottom-left corner","resize.se":"Bottom-right corner","settings.clock":"Current local time","settings.clockShow":"Show clock","settings.clockHide":"Hide clock","settings.clockHint":"Uses this computer\u2019s timezone. Works offline; independent from file times.","settings.weather":"Automatic weather","settings.weatherShow":"Show weather","settings.weatherHide":"Hide weather","settings.weatherHint":"Estimates this computer\u2019s city from its public IP using ipapi.co, then queries Open-Meteo. No precise device location or file data is sent.","weather.loading":"Finding nearby weather\u2026","weather.unavailable":"Weather is unavailable for now","weather.stale":"previous weather \xB7 refresh unavailable","weather.retry":"Retry weather","weather.auto":"Automatic city","clock.label":"Current time","weather.clear":"Clear","weather.partly":"Partly cloudy","weather.cloudy":"Overcast","weather.fog":"Fog","weather.drizzle":"Drizzle","weather.rain":"Rain","weather.freezing":"Freezing rain","weather.snow":"Snow","weather.showers":"Showers","weather.thunder":"Thunderstorm","weather.unknown":"Weather unavailable","select.allShort":"All","select.trashShort":"Move to trash",select:"Select files","select.cancel":"Cancel selection","select.row":"Select \u2014 {name}","select.count":"{n} selected","select.hint":"Hold the bin and drag down to select files","select.all":"Select all results","select.delete":"Move {n} to trash","select.done":"Moved {n} files to trash","select.partial":"Moved {n}; {failed} could not be moved. Refresh and try again.",rename:"Rename","rename.hint":"Click the name to rename \xB7 Enter to save \xB7 Esc to cancel","rename.input":"New filename \u2014 {name}","rename.done":"Filename updated","rename.exists":"That name already exists. Choose another name.","rename.invalid":"Enter a valid filename with an extension, without path separators.","rename.failed":"Could not rename: {message}","settings.time":"File times","settings.timeShow":"Show times","settings.timeHide":"Hide times","settings.timeHint":"Hide dates and timestamps for a cleaner list.",delete:"Move to trash","delete.busy":"Moving to trash\u2026","delete.done":"Moved to trash \u2661","delete.failed":"Could not move to trash: {message}","delete.changed":"This file changed. Refresh and try again.","delete.missing":"This file is already gone.",more:"Show more","more.count":"Showing {shown} of {total} files","scan.pending":"Collecting all files\u2026","settings.title":"Appearance & language","settings.open":"Customize character and language","settings.back":"Back to files","settings.language":"Language / \u8BED\u8A00","settings.auto":"Follow Host","settings.character":"Your character","settings.characterHint":"Choose a character, enter an emoji, or use your own cartoon image.","settings.default":"Original icon","settings.custom":"Custom emoji or text","settings.customPlaceholder":"For example: \u{1F42F}","settings.upload":"Choose an image","settings.uploadHint":"PNG, JPG, WebP or GIF \xB7 up to 2 MB \xB7 stored locally","settings.reset":"Reset character","settings.imageTooLarge":"Choose an image smaller than 2 MB.","settings.imageInvalid":"This image could not be read. Try PNG, JPG, WebP or GIF.","settings.notSaved":"Applied for now, but settings could not be saved.","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"Click outside to collapse into a capsule.","settings.uploading":"Reading image\u2026",title:"Deliverables",subtitle:"Files you produced most recently",search:"Search files","search.clear":"Clear search","settings.theme":"Theme","settings.themeAuto":"Follow Host","settings.themeLight":"Light","settings.themeDark":"Dark","settings.glass":"Glass material","settings.glassLiquid":"Liquid Glass","settings.glassFrosted":"Frosted","settings.glassHint":"Liquid Glass renders live WebGL2 optical refraction and spring physics, or switches cleanly to lightweight frosted glass.","attached.count":"{n} attached to chat","attached.clear":"Clear","attached.toggle":"Attach / detach from chat context","ask.summarize":"Summarize","ask.review":"Review","ask.newChat":"New chat","ask.sentNewChat":"Started a new background conversation","workbench.selectPrompt":"Select a deliverable to preview","workbench.selectHint":"Click any PDF, webpage, image, or text file on the left to inspect it in full Liquid Glass clarity.","workbench.inspector":"Preview & Actions","filter.all":"All","filter.present":"Delivered","kind.pdf":"PDF","kind.web":"Web page","kind.doc":"Document","kind.sheet":"Spreadsheet","kind.slide":"Slides","kind.image":"Image","kind.text":"Text","kind.media":"Media","kind.archive":"Archive","kind.other":"File","origin.present":"Delivered","origin.file":"File","empty.title":"No deliverables yet","empty.hint":"Files your agent writes into a workspace show up here.","empty.filtered":"Nothing matches this filter.",loading:"Collecting deliverables\u2026","error.title":"Could not load deliverables",retry:"Retry",refresh:"Refresh",collapse:"Collapse",expand:"Show deliverables",preview:"Preview",open:"Open in default app",reveal:"Reveal in file manager",openInHost:"Open in Antigravity",attachToChat:"Attach to chat context",askAgent:"Ask agent about this file",attachedToChat:"Attached to next chat message",sentToAgent:"Sent to conversation",newTab:"Open in a new tab",copyPath:"Copy path",copied:"Path copied",copyText:"Copy text",copiedText:"Text copied",previewLoading:"Loading preview\u2026",previewTooLarge:"This file ({size}) is too large for inline preview. Open it with the host or system app.",previewCode:"Source",previewRendered:"Rendered",close:"Close",noPreview:"This file type has no inline preview. Open it in its own app instead.","toast.openFailed":"Could not open: {message}","toast.desktopUnavailable":"This environment cannot open files on the desktop","toast.notFound":"The file is no longer there","day.today":"Today","day.yesterday":"Yesterday","day.daysAgo":"{n} days ago","time.justNow":"just now","time.minutesAgo":"{n} min ago","footer.count":"{n} files","footer.roots":"{n} folders","footer.updated":"updated {time}","footer.loading":"scanning\u2026",dragHint:"Drag to move \xB7 double-click to reset",layoutToggle:"Switch floating / embedded view",forward:"Forward to IM Assistant","forward.title":"Forward to IM Assistant","forward.pick":"Pick a chat","forward.loading":"Reading IM chats\u2026","forward.error":"Could not read the IM Assistant","forward.empty":"No IM chat is bound yet. Add an account in Settings \u2192 IM Assistant and send it one message first.","forward.hint":"The IM Assistant delivers this file into the chat you pick.","forward.queued":"Handed to the IM Assistant: {title}","forward.copy":"Copy file path","forward.unavailable":"The IM Assistant is not reachable from this page","forward.retry":"Retry","forward.missingTag":"assistant removed","forward.offlineTag":"not connected","forward.remove":"Remove chat","forward.removeConfirm":"Click again to remove","forward.removed":"Chat removed from the IM list","forward.removeFailed":"Could not remove: {message}","forward.accountMissing":"That assistant was removed. Re-add it in Settings \u2192 IM Assistant first.","forward.accountOffline":"That assistant is not connected. Fix it in Settings \u2192 IM Assistant first.","forward.addHint":"New chats appear only after you message the assistant there.","kind.dm":"Direct message","kind.group":"Group","platform.weixin":"WeChat","platform.wecom":"WeCom","platform.qq":"QQ","platform.feishu":"Feishu","platform.lark":"Lark","platform.dingtalk":"DingTalk","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack"},zh:{"organizer.title":"\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.subtitle":"\u81EA\u52A8\u6536\u96C6\uFF0C\u4E5F\u6309\u4F60\u7684\u4E60\u60EF\u6574\u7406","organizer.categories":"\u5206\u7C7B","organizer.directories":"\u76EE\u5F55","organizer.edit":"\u7F16\u8F91\u5206\u7C7B\u4E0E\u76EE\u5F55","organizer.autoOn":"\u81EA\u52A8\u8BC6\u522B\u4E2D","organizer.loading":"\u6B63\u5728\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u2026","organizer.loadError":"\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u6574\u7406\u8BBE\u7F6E\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.autoCategories":"\u7C7B\u578B\u81EA\u52A8\u5F52\u7C7B\uFF0C\u89C4\u5219\u7531\u4F60\u8865\u5145","organizer.categoryHint":"\u65B0\u6587\u4EF6\u81EA\u52A8\u6309\u7C7B\u578B\u5F52\u7C7B\u3002\u6709\u6587\u4EF6\u7684\u5206\u7C7B\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1B\u4F60\u53EF\u4EE5\u6539\u540D\u3001\u6392\u5E8F\u3001\u9690\u85CF\uFF0C\u4E5F\u53EF\u4EE5\u6DFB\u52A0\u81EA\u5DF1\u7684\u89C4\u5219\u3002","organizer.categoryName":"\u5206\u7C7B\u540D\u79F0","organizer.showCategory":"\u663E\u793A\u5206\u7C7B","organizer.show":"\u663E\u793A","organizer.automatic":"\u81EA\u52A8\u8BC6\u522B","organizer.custom":"\u81EA\u5B9A\u4E49\u89C4\u5219","organizer.up":"\u4E0A\u79FB","organizer.down":"\u4E0B\u79FB","organizer.extensions":"\u6269\u5C55\u540D\uFF08\u9017\u53F7\u5206\u9694\uFF09","organizer.contains":"\u6587\u4EF6\u540D\u5305\u542B","organizer.removeCategory":"\u79FB\u9664\u8FD9\u6761\u5206\u7C7B\u89C4\u5219","organizer.newCategory":"\u6211\u7684 PDF","organizer.addCategory":"\u6DFB\u52A0\u81EA\u5B9A\u4E49\u5206\u7C7B","organizer.autoDirectories":"\u81EA\u52A8\u53D1\u73B0\u5DE5\u4F5C\u533A\u4E0E\u4F1A\u8BDD\u76EE\u5F55","organizer.directoryHint":"\u81EA\u52A8\u8DDF\u968F\u5DE5\u4F5C\u533A\u548C\u5DF2\u8BB0\u5F55\u76EE\u5F55\u3002\u4F60\u53EF\u4EE5\u6539\u663E\u793A\u540D\u79F0\u3001\u8C03\u6574\u987A\u5E8F\u3001\u6682\u505C\u6536\u96C6\uFF0C\u6216\u8865\u5145\u4E00\u4E2A\u76EE\u5F55\u3002","organizer.directoryName":"\u76EE\u5F55\u663E\u793A\u540D\u79F0","organizer.manual":"\u624B\u52A8\u6DFB\u52A0","organizer.unavailable":"\u6682\u65F6\u4E0D\u53EF\u7528","organizer.parentDisabled":"\u4E0A\u7EA7\u76EE\u5F55\u5DF2\u6682\u505C\u6536\u96C6","organizer.collect":"\u6536\u96C6","organizer.removeDirectory":"\u79FB\u51FA\u6536\u96C6\u8303\u56F4","organizer.noDirectories":"\u8FD8\u6CA1\u6709\u53D1\u73B0\u76EE\u5F55\uFF0C\u53EF\u4EE5\u5148\u6DFB\u52A0\u4E00\u4E2A\u3002","organizer.addDirectory":"\u8865\u5145\u6536\u96C6\u76EE\u5F55","organizer.directoryPath":"\u672C\u673A\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84","organizer.directoryPlaceholder":"\u4F8B\u5982 /Users/\u4F60/\u9879\u76EE \u6216 C:\\\u9879\u76EE","organizer.add":"\u6DFB\u52A0","organizer.filesSafe":"\u8FD9\u91CC\u53EA\u8C03\u6574\u9762\u677F\u7684\u6536\u96C6\u8303\u56F4\u548C\u663E\u793A\u540D\u79F0\uFF0C\u539F\u6587\u4EF6\u4E0E\u76EE\u5F55\u4FDD\u6301\u539F\u6837\u3002","organizer.conflict":"\u8BBE\u7F6E\u5DF2\u5728\u53E6\u4E00\u5904\u66F4\u65B0\u3002\u8BF7\u91CD\u65B0\u8BFB\u53D6\uFF0C\u518D\u4FDD\u5B58\u4F60\u7684\u4FEE\u6539\u3002","organizer.directoryError":"\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\uFF1A{path}\u3002\u8BF7\u68C0\u67E5\u8DEF\u5F84\u548C\u8BBF\u95EE\u6743\u9650\u3002","organizer.ruleError":"\u8BF7\u586B\u5199\u5206\u7C7B\u540D\u79F0\uFF0C\u4EE5\u53CA\u6269\u5C55\u540D\u6216\u6587\u4EF6\u540D\u5173\u952E\u8BCD\u3002","organizer.saveError":"\u6CA1\u6709\u4FDD\u5B58\u6210\u529F\uFF0C\u4FEE\u6539\u4ECD\u5728\u8FD9\u91CC\u3002\u8BF7\u91CD\u8BD5\u3002","organizer.reload":"\u91CD\u65B0\u8BFB\u53D6","organizer.saving":"\u6B63\u5728\u4FDD\u5B58\u2026","organizer.unsaved":"\u4FEE\u6539\u5C1A\u672A\u4FDD\u5B58","organizer.autoHint":"\u81EA\u52A8\u8BC6\u522B\u6301\u7EED\u5F00\u542F","organizer.reset":"\u6062\u590D\u81EA\u52A8\u8BBE\u7F6E","organizer.cancel":"\u53D6\u6D88","organizer.save":"\u4FDD\u5B58\u8BBE\u7F6E","organizer.saved":"\u5206\u7C7B\u4E0E\u76EE\u5F55\u5DF2\u66F4\u65B0","organizer.allDirectories":"\u5168\u90E8\u76EE\u5F55","organizer.filterTypes":"\u6309\u5206\u7C7B","organizer.filterDirectories":"\u6309\u76EE\u5F55","resize.title":"\u8C03\u6574\u6D6E\u7A97\u5927\u5C0F","resize.hint":"\u62D6\u52A8\u8FB9\u7F18\u6216\u89D2\u843D\u8C03\u6574 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u6216 Home \u6062\u590D\u5C3A\u5BF8","resize.reset":"\u6062\u590D\u9ED8\u8BA4\u5927\u5C0F","resize.settings":"\u6D6E\u7A97\u5927\u5C0F","resize.settingsHint":"\u56DB\u8FB9\u548C\u56DB\u89D2\u90FD\u53EF\u4EE5\u62D6\u52A8\uFF0C\u5BBD\u9AD8\u4F1A\u4FDD\u5B58\u5728\u672C\u673A\u3002","resize.n":"\u4E0A\u8FB9","resize.s":"\u4E0B\u8FB9","resize.w":"\u5DE6\u8FB9","resize.e":"\u53F3\u8FB9","resize.nw":"\u5DE6\u4E0A\u89D2","resize.ne":"\u53F3\u4E0A\u89D2","resize.sw":"\u5DE6\u4E0B\u89D2","resize.se":"\u53F3\u4E0B\u89D2","settings.clock":"\u5F53\u524D\u6240\u5728\u5730\u65F6\u95F4","settings.clockShow":"\u663E\u793A\u65F6\u949F","settings.clockHide":"\u4E0D\u663E\u793A\u65F6\u949F","settings.clockHint":"\u8DDF\u968F\u8FD9\u53F0\u7535\u8111\u7684\u65F6\u533A\uFF0C\u79BB\u7EBF\u4E5F\u53EF\u663E\u793A\uFF0C\u4E0E\u6587\u4EF6\u65F6\u95F4\u5206\u5F00\u8BBE\u7F6E\u3002","settings.weather":"\u81EA\u52A8\u5929\u6C14","settings.weatherShow":"\u663E\u793A\u5929\u6C14","settings.weatherHide":"\u4E0D\u663E\u793A\u5929\u6C14","settings.weatherHint":"\u901A\u8FC7 ipapi.co \u6309\u672C\u673A\u516C\u7F51 IP \u4F30\u7B97\u57CE\u5E02\uFF0C\u518D\u5411 Open-Meteo \u67E5\u8BE2\u5929\u6C14\uFF1B\u4E0D\u8BFB\u53D6\u7CBE\u786E\u5B9A\u4F4D\uFF0C\u4E0D\u53D1\u9001\u6587\u4EF6\u6570\u636E\u3002","weather.loading":"\u6B63\u5728\u8BC6\u522B\u9644\u8FD1\u5929\u6C14\u2026","weather.unavailable":"\u5929\u6C14\u6682\u65F6\u4E0D\u53EF\u7528","weather.stale":"\u4E0A\u6B21\u5929\u6C14\uFF0C\u6682\u65F6\u65E0\u6CD5\u66F4\u65B0","weather.retry":"\u91CD\u8BD5\u5929\u6C14","weather.auto":"\u81EA\u52A8\u8BC6\u522B\u57CE\u5E02","clock.label":"\u5F53\u524D\u65F6\u95F4","weather.clear":"\u6674","weather.partly":"\u591A\u4E91","weather.cloudy":"\u9634","weather.fog":"\u96FE","weather.drizzle":"\u6BDB\u6BDB\u96E8","weather.rain":"\u96E8","weather.freezing":"\u51BB\u96E8","weather.snow":"\u96EA","weather.showers":"\u9635\u96E8","weather.thunder":"\u96F7\u96E8","weather.unknown":"\u5929\u6C14\u672A\u77E5","select.allShort":"\u5168\u9009","select.trashShort":"\u79FB\u5230\u5E9F\u7EB8\u7BD3",select:"\u591A\u9009","select.cancel":"\u53D6\u6D88\u9009\u62E9","select.row":"\u9009\u62E9 \u2014 {name}","select.count":"\u5DF2\u9009 {n} \u4E2A","select.hint":"\u6309\u4F4F\u5C0F\u5783\u573E\u6876\u5411\u4E0B\u62D6\u52A8\uFF0C\u5373\u53EF\u8FDE\u7EED\u9009\u62E9","select.all":"\u5168\u9009\u5F53\u524D\u7ED3\u679C","select.delete":"\u5C06 {n} \u4E2A\u79FB\u5230\u5E9F\u7EB8\u7BD3","select.done":"\u5DF2\u5C06 {n} \u4E2A\u6587\u4EF6\u6536\u8FDB\u5E9F\u7EB8\u7BD3","select.partial":"\u5DF2\u79FB\u8D70 {n} \u4E2A\uFF0C\u53E6\u6709 {failed} \u4E2A\u672A\u6210\u529F\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002",rename:"\u91CD\u547D\u540D","rename.hint":"\u70B9\u6587\u4EF6\u540D\u91CD\u547D\u540D \xB7 Enter \u4FDD\u5B58 \xB7 Esc \u53D6\u6D88","rename.input":"\u65B0\u6587\u4EF6\u540D \u2014 {name}","rename.done":"\u6587\u4EF6\u540D\u5DF2\u66F4\u65B0","rename.exists":"\u5DF2\u6709\u540C\u540D\u6587\u4EF6\uFF0C\u8BF7\u6362\u4E00\u4E2A\u540D\u5B57\u3002","rename.invalid":"\u8BF7\u8F93\u5165\u6709\u6548\u6587\u4EF6\u540D\uFF0C\u4FDD\u7559\u6269\u5C55\u540D\uFF0C\u4E0D\u8981\u5305\u542B\u8DEF\u5F84\u5206\u9694\u7B26\u3002","rename.failed":"\u91CD\u547D\u540D\u5931\u8D25\uFF1A{message}","settings.time":"\u6587\u4EF6\u65F6\u95F4","settings.timeShow":"\u663E\u793A\u65F6\u95F4","settings.timeHide":"\u4E0D\u663E\u793A\u65F6\u95F4","settings.timeHint":"\u9690\u85CF\u65E5\u671F\u3001\u76F8\u5BF9\u65F6\u95F4\u548C\u66F4\u65B0\u65F6\u95F4\uFF0C\u8BA9\u5217\u8868\u66F4\u6E05\u723D\u3002",delete:"\u79FB\u5230\u5E9F\u7EB8\u7BD3","delete.busy":"\u6B63\u5728\u6536\u8FDB\u5E9F\u7EB8\u7BD3\u2026","delete.done":"\u5DF2\u6536\u8FDB\u5E9F\u7EB8\u7BD3 \u2661","delete.failed":"\u79FB\u5230\u5E9F\u7EB8\u7BD3\u5931\u8D25\uFF1A{message}","delete.changed":"\u6587\u4EF6\u5DF2\u53D1\u751F\u53D8\u5316\uFF0C\u8BF7\u5237\u65B0\u540E\u518D\u8BD5\u3002","delete.missing":"\u8FD9\u4E2A\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86\u3002",more:"\u7EE7\u7EED\u663E\u793A","more.count":"\u5DF2\u663E\u793A {shown} / {total} \u4E2A\u6587\u4EF6","scan.pending":"\u6B63\u5728\u6536\u96C6\u5168\u90E8\u6587\u4EF6\u2026","settings.title":"\u5916\u89C2\u4E0E\u8BED\u8A00","settings.open":"\u81EA\u5B9A\u4E49\u5361\u901A\u5F62\u8C61\u4E0E\u8BED\u8A00","settings.back":"\u8FD4\u56DE\u6587\u4EF6","settings.language":"\u8BED\u8A00 / Language","settings.auto":"\u8DDF\u968F\u5BBF\u4E3B","settings.character":"\u6211\u7684\u5361\u901A\u5F62\u8C61","settings.characterHint":"\u9009\u62E9\u4E00\u4E2A\u5F62\u8C61\u3001\u8F93\u5165\u8868\u60C5\uFF0C\u6216\u4F7F\u7528\u81EA\u5DF1\u7684\u5361\u901A\u56FE\u7247\u3002","settings.default":"\u539F\u59CB\u56FE\u6807","settings.custom":"\u81EA\u5B9A\u4E49\u8868\u60C5\u6216\u6587\u5B57","settings.customPlaceholder":"\u4F8B\u5982\uFF1A\u{1F42F}","settings.upload":"\u9009\u62E9\u56FE\u7247","settings.uploadHint":"PNG\u3001JPG\u3001WebP \u6216 GIF \xB7 \u6700\u5927 2 MB \xB7 \u4EC5\u4FDD\u5B58\u5728\u672C\u673A","settings.reset":"\u6062\u590D\u539F\u59CB\u56FE\u6807","settings.imageTooLarge":"\u8BF7\u9009\u62E9\u5C0F\u4E8E 2 MB \u7684\u56FE\u7247\u3002","settings.imageInvalid":"\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u5F20\u56FE\u7247\uFF0C\u8BF7\u5C1D\u8BD5 PNG\u3001JPG\u3001WebP \u6216 GIF\u3002","settings.notSaved":"\u672C\u6B21\u5DF2\u5E94\u7528\uFF0C\u4F46\u672A\u80FD\u4FDD\u5B58\u8FD9\u9879\u8BBE\u7F6E\u3002","settings.switchEnglish":"Switch to English","settings.switchChinese":"\u5207\u6362\u4E3A\u4E2D\u6587","settings.outsideHint":"\u70B9\u51FB\u6D6E\u7A97\u5916\u5373\u53EF\u6536\u6210\u80F6\u56CA\u3002","settings.uploading":"\u6B63\u5728\u8BFB\u53D6\u56FE\u7247\u2026",title:"\u6700\u8FD1\u6210\u54C1",subtitle:"\u6700\u8FD1\u505A\u51FA\u6765\u7684\u6587\u4EF6",search:"\u641C\u7D22\u6587\u4EF6\u540D","search.clear":"\u6E05\u9664\u641C\u7D22","settings.theme":"\u754C\u9762\u5916\u89C2","settings.themeAuto":"\u8DDF\u968F\u5BBF\u4E3B","settings.themeLight":"\u6D45\u8272","settings.themeDark":"\u6DF1\u8272","settings.glass":"\u73BB\u7483\u8D28\u611F","settings.glassLiquid":"\u6DB2\u6001\u73BB\u7483","settings.glassFrosted":"\u8F7B\u78E8\u7802","settings.glassHint":"\u6DB2\u6001\u73BB\u7483\u542F\u7528 WebGL2 \u5B9E\u65F6\u6298\u5C04\u4E0E\u5F39\u7C27\u7269\u7406\uFF1B\u4E5F\u53EF\u968F\u65F6\u5207\u4E3A\u8F7B\u91CF\u78E8\u7802\u73BB\u7483\u3002","attached.count":"\u5DF2\u9644\u52A0 {n} \u4EFD\u5230\u5BF9\u8BDD","attached.clear":"\u6E05\u7A7A","attached.toggle":"\u9644\u52A0\u6216\u53D6\u6D88\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587","ask.summarize":"\u603B\u7ED3","ask.review":"\u5BA1\u9605","ask.newChat":"\u65B0\u5BF9\u8BDD","ask.sentNewChat":"\u5DF2\u5728\u540E\u53F0\u53D1\u8D77\u65B0\u5BF9\u8BDD","workbench.selectPrompt":"\u9009\u62E9\u4E00\u4EFD\u6210\u54C1\u5F00\u59CB\u9884\u89C8","workbench.selectHint":"\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u610F PDF\u3001\u7F51\u9875\u3001\u56FE\u7247\u6216\u6587\u6863\uFF0C\u5373\u53EF\u5728\u53F3\u4FA7\u6DB2\u6001\u73BB\u7483\u5DE5\u4F5C\u533A\u5373\u65F6\u9884\u89C8\u4E0E\u64CD\u4F5C\u3002","workbench.inspector":"\u9884\u89C8\u4E0E\u64CD\u4F5C","filter.all":"\u5168\u90E8","filter.present":"\u4EA4\u4ED8","kind.pdf":"PDF","kind.web":"\u7F51\u9875","kind.doc":"\u6587\u6863","kind.sheet":"\u8868\u683C","kind.slide":"\u6F14\u793A","kind.image":"\u56FE\u7247","kind.text":"\u6587\u672C","kind.media":"\u97F3\u89C6\u9891","kind.archive":"\u538B\u7F29\u5305","kind.other":"\u6587\u4EF6","origin.present":"\u4EA4\u4ED8","origin.file":"\u6587\u4EF6","empty.title":"\u8FD8\u6CA1\u6709\u6210\u54C1","empty.hint":"agent \u5728\u5DE5\u4F5C\u533A\u91CC\u5199\u51FA\u7684\u6587\u4EF6\u4F1A\u81EA\u52A8\u51FA\u73B0\u5728\u8FD9\u91CC\u3002","empty.filtered":"\u8FD9\u4E2A\u7B5B\u9009\u4E0B\u6CA1\u6709\u6587\u4EF6\u3002",loading:"\u6B63\u5728\u6574\u7406\u6210\u54C1\u2026","error.title":"\u52A0\u8F7D\u6210\u54C1\u5931\u8D25",retry:"\u91CD\u8BD5",refresh:"\u5237\u65B0",collapse:"\u6536\u8D77",expand:"\u5C55\u5F00\u6700\u8FD1\u6210\u54C1",preview:"\u9884\u89C8",open:"\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00",reveal:"\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u663E\u793A",openInHost:"\u5728 Antigravity \u4E2D\u6253\u5F00",attachToChat:"\u9644\u52A0\u5230\u5BF9\u8BDD\u4E0A\u4E0B\u6587",askAgent:"\u8BA9 Agent \u5904\u7406\u6B64\u6587\u4EF6",attachedToChat:"\u5DF2\u9644\u52A0\u5230\u4E0B\u4E00\u6761\u6D88\u606F\u4E0A\u4E0B\u6587",sentToAgent:"\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD",newTab:"\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00",copyPath:"\u590D\u5236\u8DEF\u5F84",copied:"\u5DF2\u590D\u5236\u8DEF\u5F84",copyText:"\u590D\u5236\u6587\u672C",copiedText:"\u5DF2\u590D\u5236\u6587\u672C",previewLoading:"\u6B63\u5728\u52A0\u8F7D\u9884\u89C8\u2026",previewTooLarge:"\u8BE5\u6587\u4EF6\uFF08{size}\uFF09\u8F83\u5927\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF0C\u8BF7\u5728\u5BBF\u4E3B\u6216\u7CFB\u7EDF\u5E94\u7528\u4E2D\u6253\u5F00\u3002",previewCode:"\u6E90\u7801",previewRendered:"\u6E32\u67D3",close:"\u5173\u95ED",noPreview:"\u8FD9\u79CD\u6587\u4EF6\u6CA1\u6709\u5185\u5D4C\u9884\u89C8\uFF0C\u7528\u7CFB\u7EDF\u5E94\u7528\u6253\u5F00\u5427\u3002","toast.openFailed":"\u6253\u5F00\u5931\u8D25\uFF1A{message}","toast.desktopUnavailable":"\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5728\u684C\u9762\u4E0A\u6253\u5F00\u6587\u4EF6","toast.notFound":"\u6587\u4EF6\u5DF2\u7ECF\u4E0D\u5728\u4E86","day.today":"\u4ECA\u5929","day.yesterday":"\u6628\u5929","day.daysAgo":"{n} \u5929\u524D","time.justNow":"\u521A\u521A","time.minutesAgo":"{n} \u5206\u949F\u524D","footer.count":"{n} \u4EF6","footer.roots":"{n} \u4E2A\u76EE\u5F55","footer.updated":"{time} \u66F4\u65B0","footer.loading":"\u626B\u63CF\u4E2D\u2026",dragHint:"\u62D6\u52A8\u53EF\u79FB\u52A8 \xB7 \u53CC\u51FB\u590D\u4F4D",layoutToggle:"\u5207\u6362\u6D6E\u7A97 / \u5E73\u94FA\u6A21\u5F0F",forward:"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.title":"\u8F6C\u53D1\u5230 IM \u52A9\u7406","forward.pick":"\u9009\u62E9\u804A\u5929","forward.loading":"\u6B63\u5728\u8BFB\u53D6 IM \u804A\u5929\u2026","forward.error":"\u8BFB\u53D6 IM \u52A9\u7406\u5931\u8D25","forward.empty":"\u8FD8\u6CA1\u6709\u7ED1\u5B9A\u4EFB\u4F55 IM \u804A\u5929\u3002\u5148\u5230 \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u6DFB\u52A0\u8D26\u53F7\uFF0C\u5E76\u7ED9\u5B83\u53D1\u4E00\u6761\u6D88\u606F\u3002","forward.hint":"\u7531 IM \u52A9\u7406\u628A\u8FD9\u4EFD\u6587\u4EF6\u53D1\u5230\u4F60\u9009\u7684\u804A\u5929\u3002","forward.queued":"\u5DF2\u4EA4\u7ED9 IM \u52A9\u7406\uFF1A{title}","forward.copy":"\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","forward.unavailable":"\u5F53\u524D\u9875\u9762\u8FDE\u4E0D\u4E0A IM \u52A9\u7406","forward.retry":"\u91CD\u8BD5","forward.missingTag":"\u52A9\u7406\u5DF2\u79FB\u9664","forward.offlineTag":"\u672A\u8FDE\u63A5","forward.remove":"\u79FB\u9664\u804A\u5929","forward.removeConfirm":"\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u79FB\u9664","forward.removed":"\u5DF2\u4ECE IM \u5217\u8868\u79FB\u9664\u8BE5\u804A\u5929","forward.removeFailed":"\u79FB\u9664\u5931\u8D25\uFF1A{message}","forward.accountMissing":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5DF2\u79FB\u9664\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u91CD\u65B0\u6DFB\u52A0\u3002","forward.accountOffline":"\u8FD9\u4E2A\u52A9\u7406\u8D26\u53F7\u5F53\u524D\u672A\u8FDE\u63A5\uFF0C\u5148\u53BB \u8BBE\u7F6E \u2192 IM \u52A9\u7406 \u4FEE\u590D\u3002","forward.addHint":"\u65B0\u7684\u804A\u5929\u4E0D\u4F1A\u81EA\u52A8\u51FA\u73B0\uFF1A\u5148\u5728\u90A3\u8FB9\u7ED9\u52A9\u624B\u53D1\u4E00\u6761\u6D88\u606F\uFF0C\u8FD9\u91CC\u624D\u4F1A\u6709\u3002","kind.dm":"\u79C1\u804A","kind.group":"\u7FA4\u804A","platform.weixin":"\u5FAE\u4FE1","platform.wecom":"\u4F01\u4E1A\u5FAE\u4FE1","platform.qq":"QQ","platform.feishu":"\u98DE\u4E66","platform.lark":"Lark","platform.dingtalk":"\u9489\u9489","platform.telegram":"Telegram","platform.discord":"Discord","platform.slack":"Slack"}};function en(t){if(typeof t=="string"&&t.trim())return t.trim().toLowerCase().startsWith("zh")?"zh":"en";try{let e=Array.isArray(navigator.languages)&&navigator.languages.length>0?navigator.languages:[navigator.language];return String(e[0]||"en").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Qt(t,e,r){let l=Qr[t]||Qr.en,s=typeof l[e]=="string"?l[e]:Qr.en[e]||e;return r===void 0?s:s.replace(/\{(\w+)\}/g,(i,c)=>c in r?String(r[c]):i)}var zn=`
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
`;function mn(t){if(!Number.isFinite(t)||t<=0)return"";let e=["B","KB","MB","GB","TB"],r=t,l=0;for(;r>=1024&&l<e.length-1;)r/=1024,l+=1;let s=l===0||r>=100?0:1;return`${r.toFixed(s)} ${e[l]}`}function Pa(t){return t<10?`0${t}`:String(t)}function gn(t){let e=new Date(t);return new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()}function Ln(t){let e=new Date(t);return`${Pa(e.getHours())}:${Pa(e.getMinutes())}`}function Jn(t,e,r){let l=Math.round((gn(e)-gn(t))/864e5);if(l<=0)return Qt(r,"day.today");if(l===1)return Qt(r,"day.yesterday");if(l<7)return Qt(r,"day.daysAgo",{n:l});let s=new Date(t);return r==="zh"?`${s.getMonth()+1}\u6708${s.getDate()}\u65E5`:s.toLocaleDateString("en",{month:"short",day:"numeric"})}function Rn(t,e,r){if(!Number.isFinite(t)||t<=0)return"";let l=Math.max(0,e-t);if(l<6e4)return Qt(r,"time.justNow");if(l<36e5)return Qt(r,"time.minutesAgo",{n:Math.floor(l/6e4)});let s=Math.round((gn(e)-gn(t))/864e5);return s<=0?Ln(t):s===1?`${Qt(r,"day.yesterday")} ${Ln(t)}`:Jn(t,e,r)}function Aa(t){return String(gn(t))}function Zn(t,e){if(e==null)return!0;if(t==null||typeof t.closest!="function")return!1;let r=t.closest('button, input, textarea, select, a, [contenteditable="true"]');return r!==null&&r!==e}function Ba(t,e,r){return{right:t.right-e,top:t.top+r}}function Nn(t,e,r,l){let i=Number.isFinite(l?.width)?l.width:window.innerWidth,c=Number.isFinite(l?.height)?l.height:window.innerHeight,m=Math.max(8,i-e-8),k=Math.max(8,c-r-8);return{right:Math.min(Math.max(t.right,8),m),top:Math.min(Math.max(t.top,8),k)}}function Pn(t,e){let r=Number.isFinite(e?.width)?e.width:window.innerWidth,l=Number.isFinite(e?.height)?e.height:window.innerHeight,s=Math.max(1,r-16),i=Math.max(1,l-16);return{width:Math.round(Math.min(s,Math.max(Math.min(300,s),t.width))),height:Math.round(Math.min(i,Math.max(Math.min(280,i),t.height)))}}function Qn(t,e,r,l,s){let i=Number.isFinite(s?.width)?s.width:window.innerWidth,c=Number.isFinite(s?.height)?s.height:window.innerHeight,m=Pn({width:0,height:0},{width:i,height:c}),k=t.left,v=t.top,p=t.left+t.width,u=t.top+t.height;return e.includes("w")&&(k=Math.min(p-m.width,Math.max(8,k+r))),e.includes("e")&&(p=Math.max(k+m.width,Math.min(i-8,p+r))),e.includes("n")&&(v=Math.min(u-m.height,Math.max(8,v+l))),e.includes("s")&&(u=Math.max(v+m.height,Math.min(c-8,u+l))),{left:k,top:v,right:i-p,width:p-k,height:u-v}}function Da(t,e,r,l){let s=new Set(l);for(let i=Math.max(0,Math.min(e,r));i<=Math.min(t.length-1,Math.max(e,r));i+=1)s.add(t[i]);return s}function tn(t){return(t?.kind==="emoji"||t?.kind==="preset")&&typeof t.value=="string"&&t.value.trim()?{kind:"emoji",value:t.value.trim().slice(0,32)}:t?.kind==="image"&&typeof t.value=="string"&&t.value.length<=28e5&&/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(t.value)?{kind:"image",value:t.value}:{kind:"default",value:""}}function Ur(t){let e=t!==null&&typeof t=="object"?t:{},r=typeof e.filter=="string"?e.filter:"all",l=r==="all"||r==="present"||Kn.includes(r)||/^custom-[a-z0-9-]{1,80}$/.test(r);return{collapsed:e.collapsed===!0,filter:l?r:"all",filterMode:e.filterMode==="directories"?"directories":e.filterMode==="categories"?"categories":e.organizerMode==="directory"?"directories":"categories",directory:typeof e.directory=="string"?e.directory.slice(0,4096):null,right:Number.isFinite(e.right)?e.right:null,top:Number.isFinite(e.top)?e.top:null,size:Number.isFinite(e.size?.width)&&e.size.width>0&&Number.isFinite(e.size?.height)&&e.size.height>0?{width:Math.min(1e4,Math.round(e.size.width)),height:Math.min(1e4,Math.round(e.size.height))}:null,showTime:e.showTime!==!1,showClock:e.showClock===!0,showWeather:e.showWeather===!0,language:e.language==="zh"||e.language==="en"?e.language:"auto",themeMode:e.themeMode==="light"||e.themeMode==="dark"?e.themeMode:"auto",glassStyle:e.glassStyle==="frosted"?"frosted":"liquid",avatar:tn(e.avatar)}}function Fa(t,e){return!e||!t?.target||typeof t.composedPath=="function"&&t.composedPath().includes(e)?!1:!e.contains(t.target)}function Ia(t){return new Promise((e,r)=>{if(!t||!En.includes(t.type)){r(new Error("imageInvalid"));return}if(t.size>2097152){r(new Error("imageTooLarge"));return}let l=new FileReader;l.onerror=()=>r(new Error("imageInvalid")),l.onload=()=>{let s=tn({kind:"image",value:l.result});if(s.kind!=="image"){r(new Error("imageInvalid"));return}let i=new Image;i.onerror=()=>r(new Error("imageInvalid")),i.onload=()=>{!i.naturalWidth||!i.naturalHeight?r(new Error("imageInvalid")):e(s)},i.src=s.value},l.readAsDataURL(t)})}function Oa(t,e){return t===0?{emoji:e?"\u2600\uFE0F":"\u{1F319}",key:"clear"}:t===1||t===2?{emoji:e?"\u{1F324}\uFE0F":"\u2601\uFE0F",key:"partly"}:t===3?{emoji:"\u2601\uFE0F",key:"cloudy"}:[45,48].includes(t)?{emoji:"\u{1F32B}\uFE0F",key:"fog"}:[51,53,55].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"drizzle"}:[56,57,66,67].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"freezing"}:[61,63,65].includes(t)?{emoji:"\u{1F327}\uFE0F",key:"rain"}:[71,73,75,77,85,86].includes(t)?{emoji:"\u{1F328}\uFE0F",key:"snow"}:[80,81,82].includes(t)?{emoji:"\u{1F326}\uFE0F",key:"showers"}:[95,96,97,99].includes(t)?{emoji:"\u26C8\uFE0F",key:"thunder"}:{emoji:"\u2014",key:"unknown"}}function Ga(t,e){return new Intl.DateTimeFormat(e==="zh"?"zh-CN":"en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date(t))}function An(){return{categories:{names:[],hidden:[],order:[],custom:[]},directories:{extra:[],disabled:[],names:[],order:[]}}}function ea(t,e){if(!e||e.key==="all")return!0;if(e.key==="present")return t.origin==="present";if(!e.custom)return t.kind===e.key;let r="";if(typeof t.ext=="string")r=t.ext.toLowerCase();else{let l=String(t.name||""),s=l.lastIndexOf(".");s>0&&s<l.length-1&&(r=l.slice(s+1).toLowerCase())}return(!e.custom.extensions.length||e.custom.extensions.includes(r))&&(!e.custom.contains||String(t.name||"").toLowerCase().includes(e.custom.contains.toLowerCase()))}function Bn(t,e){if(!e)return!0;let r=i=>String(i||"").replace(/\\/g,"/").replace(/\/+$/,"")||"/",l=r(t.path),s=r(e);return(/^[A-Za-z]:/.test(s)||s.startsWith("//"))&&(l=l.toLowerCase(),s=s.toLowerCase()),s==="/"?l.startsWith("/"):l===s||l.startsWith(`${s}/`)}function ta(t,e,r,l=!1){let s=e?.categories||An().categories,i=new Map(s.names.map(m=>[m.id,m.label])),c=new Map(s.order.map((m,k)=>[m,k]));return["all","present",...Kn].map(m=>({key:m,label:i.get(m)||Qt(r,m==="all"?"filter.all":m==="present"?"filter.present":`kind.${m}`)})).concat(s.custom.map(m=>({key:m.id,label:i.get(m.id)||m.name,custom:m}))).map((m,k)=>({...m,defaultRank:k,count:t.filter(v=>ea(v,m)).length})).filter(m=>l||!s.hidden.includes(m.key)&&(m.count>0||m.key==="all"||m.custom)).sort((m,k)=>(c.get(m.key)??1e3+m.defaultRank)-(c.get(k.key)??1e3+k.defaultRank))}function ra(t,e,r){let l=[...t],s=l.indexOf(e),i=s+r;return s>=0&&i>=0&&i<l.length&&([l[s],l[i]]=[l[i],l[s]]),l}var ir=require("react");var $t=require("react");var bn=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function qr(t,e){let r=[],l=0,s=0;for(let i=0;i<t.length;i++){let c=t[i];c==="("?l++:c===")"?l--:c===e&&l===0&&(r.push(t.slice(s,i)),s=i+1)}return r.push(t.slice(s)),r.map(i=>i.trim()).filter(Boolean)}var xn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function rn(t,e){if(!t)return e/2;let r=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return r?e*Number(r[1])/100+(r[2]==="-"?-1:1)*Number(r[3]):/^-?[\d.]/.test(t)?xn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function oa(t,e,r){let[l,s,i,c]=qr(t," ");return c?[l==="right"?e-rn(s,e):rn(s,e),i==="bottom"?r-rn(c,r):rn(c,r)]:((l==="top"||l==="bottom"||s==="left"||s==="right")&&([l,s]=[s,l]),[rn(l,e),rn(s,r)])}var Ha=new WeakMap;function nn(t,e=""){let r=Ha.get(t);if(r&&r.key===e)return r.ok;let l=!1;try{let s=document.createElement("canvas");s.width=s.height=1;let i=s.getContext("2d",{willReadFrequently:!0});i&&(i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),l=!0)}catch{}return Ha.set(t,{key:e,ok:l}),l}var na=new WeakMap;function sa(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let r=na.get(t);if(!r){let l=r=new Set;na.set(t,l),t.addEventListener("load",()=>{na.delete(t),l.forEach(s=>s())},{once:!0})}return r.add(e),!1}var _o=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Dn=new Map;function Ya(t){let e=Dn.get(t);return e||(Dn.size>200&&Dn.clear(),e=new Image,_o(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Dn.set(t,e)),e}function $a(t,e,r,l,s,i,c){let m=c.objectFit,k=s.w,v=s.h;if(m!=="fill"){let S=Math.min(s.w/r,s.h/l),N=m==="cover"?Math.max(s.w/r,s.h/l):m==="none"?1:m==="scale-down"?Math.min(1,S):S;k=r*N,v=l*N}let[p,u]=oa(c.objectPosition,s.w-k,s.h-v),y=i>0||k>s.w+.5||v>s.h+.5;y&&(t.save(),t.beginPath(),t.roundRect(s.x,s.y,s.w,s.h,i),t.clip()),t.drawImage(e,s.x+p,s.y+u,k,v),y&&t.restore()}var Ua=new WeakMap,Wa=!1;function Xo(t,e,r,l,s,i){if(Wa)return;let c=`${r}|${i}|${Math.round(l.w)}x${Math.round(l.h)}`,m=Ua.get(e);if(!m||m.key!==c){let k=e.cloneNode(!0),v=[e,...e.querySelectorAll("*")],p=[k,...k.querySelectorAll("*")];v.forEach((y,S)=>{let N=getComputedStyle(y),O=p[S];O.removeAttribute("class"),O.style.fill=N.fill,O.style.stroke=N.stroke,O.style.animation="none"}),k.setAttribute("xmlns","http://www.w3.org/2000/svg"),k.setAttribute("width",String(l.w)),k.setAttribute("height",String(l.h)),k.style.color=r;let u=new Image;u.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(k))}`,m={key:c,image:u},Ua.set(e,m)}sa(m.image,s)&&(nn(m.image)?t.drawImage(m.image,l.x,l.y,l.w,l.h):Wa=!0)}function _a(t,e){let r=[];for(let l of t){let s=qr(l," "),i=[];for(;s.length&&/^-?[\d.]+(%|px)$/.test(s[s.length-1]);)i.unshift(s.pop());if(!s.length)continue;let c=s.join(" ").replace(/currentcolor/gi,e);i.length||r.push({color:c,at:null,px:!1});for(let m of i)r.push({color:c,at:parseFloat(m),px:m.endsWith("px")})}return r.length>1?r:null}function Vo(t,e){let r=/^url\((['"]?)(.*)\1\)$/.exec(t);if(r)return{kind:"url",src:r[2]};let l=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!l)return null;let s=!!l[1],i=qr(l[3],","),c=i[0]??"",m=c.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),k=m===""&&c!=="";if(l[2]==="linear"){let N=Math.PI,O="",X=k;if(/^to\s/.test(m)){let z=/top/.test(m)?"t":/bottom/.test(m)?"b":"",R=/left/.test(m)?"l":/right/.test(m)?"r":"";z&&R?O=z+R:N={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[z||R]??Math.PI,X=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)){let z=parseFloat(m);N=m.endsWith("turn")?z*Math.PI*2:m.endsWith("grad")?z*Math.PI/200:m.endsWith("rad")?z:z*Math.PI/180,X=!0}let V=_a(X?i.slice(1):i,e);return V&&{kind:"linear",repeating:s,stops:V,angle:N,corner:O}}let v=k||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m),[p="",u="center"]=v?m.split(/\s*\bat\s+/):[],y=p.match(/-?[\d.]+(px|%)/g)??[],S=_a(v?i.slice(1):i,e);return S&&{kind:"radial",repeating:s,stops:S,circle:/circle/.test(p)||y.length===1,extent:/(closest|farthest)-(side|corner)/.exec(p)?.[0]??"farthest-corner",size:y,at:u}}var Fn=new Map;function qo(t){let e=t.backgroundImage,r=/currentcolor/i.test(e)?`${e}|${t.color}`:e,l=Fn.get(r);return l||(Fn.size>300&&Fn.clear(),l=qr(e,",").map(s=>Vo(s,t.color)),Fn.set(r,l)),l}function Xa(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let r=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return r?`${r[1]} / 0)`:t}function Va(t,e,r,l=1){let s=t.map(p=>p.at===null?null:p.px?p.at/Math.max(e,1e-6):p.at/100);s[0]===null&&(s[0]=0),s[s.length-1]===null&&(s[s.length-1]=1);for(let p=1;p<s.length;p++){if(s[p]===null){let u=p;for(;s[u]===null;)u++;let y=s[p-1],S=Math.max(s[u],y);for(let N=p;N<u;N++)s[N]=y+(S-y)*(N-p+1)/(u-p+1)}s[p]=Math.max(s[p],s[p-1])}let i=[];t.forEach((p,u)=>{let y=s[u],S=t[u-1],N=t[u+1],O=!bn(p.color),X=O&&!!S&&bn(S.color),V=O&&!!N&&bn(N.color);X&&i.push([y,Xa(S.color)]),V&&i.push([y,Xa(N.color)]),!X&&!V&&i.push([y,p.color])});let c=i[0][0],m=i[i.length-1][0],k=m-c;if(r&&k>1e-4){let p=Math.floor(-c/k),u=Math.ceil((l-c)/k)-p;if(u>200)return null;let y=i;i=[];for(let S=p;S<p+u;S++)for(let[N,O]of y)i.push([N+S*k,O]);c+=p*k,m=c+u*k}let v=Math.max(m-c,.02/Math.max(e,1e-6));return{from:c,to:c+v,stops:i.map(([p,u])=>[Math.min(1,Math.max(0,(p-c)/v)),u])}}function Yo(t,e,r,l){if(e.kind==="linear"){let N=e.angle;if(e.corner){let _=Math.atan2(l,r);N={tr:_,br:Math.PI-_,bl:Math.PI+_,tl:-_}[e.corner]??_}let O=Math.sin(N),X=Math.cos(N),V=Math.abs(r*O)+Math.abs(l*X),z=Va(e.stops,V,e.repeating);if(!z)return;let R=_=>r/2+O*V*(_-.5),Q=_=>l/2-X*V*(_-.5),F=t.createLinearGradient(R(z.from),Q(z.from),R(z.to),Q(z.to));for(let[_,$]of z.stops)F.addColorStop(_,$);t.fillStyle=F,t.fillRect(0,0,r,l);return}let[s,i]=oa(e.at,r,l),c=[Math.abs(s),Math.abs(r-s)],m=[Math.abs(i),Math.abs(l-i)],k=e.extent.startsWith("closest")?Math.min:Math.max,v=k(...c),p=k(...m);if(e.size.length?(v=xn(e.size[0],r),p=e.size[1]?xn(e.size[1],l):v):e.circle?v=p=e.extent.endsWith("corner")?Math.hypot(v,p):k(v,p):e.extent.endsWith("corner")&&(v*=Math.SQRT2,p*=Math.SQRT2),v<.01||p<.01)return;let u=Va(e.stops,v,e.repeating,Math.hypot(Math.max(...c)/v,Math.max(...m)/p));if(!u)return;let y=Math.max(0,v*u.from),S=t.createRadialGradient(0,0,y,0,0,Math.max(v*u.to,y+.001));for(let[N,O]of u.stops)S.addColorStop(N,O);t.save(),t.translate(s,i),t.scale(1,p/v),t.fillStyle=S,t.fillRect(-s,-i*v/p,r,l*v/p),t.restore()}function jo(t,e,r,l,s){let i=qo(e),c=qr(e.backgroundSize,","),m=qr(e.backgroundPosition,","),k=qr(e.backgroundRepeat,",");for(let v=i.length-1;v>=0;v--){let p=i[v];if(!p)continue;let u=null,y=r.w,S=r.h;if(p.kind==="url"){if(u=Ya(p.src),!sa(u,s)||!nn(u))continue;y=u.naturalWidth,S=u.naturalHeight}let N=c[v%c.length]??"auto";if(N==="cover"||N==="contain"){let C=(N==="cover"?Math.max:Math.min)(r.w/y,r.h/S);y*=C,S*=C}else{let[C="auto",L="auto"]=qr(N," "),U=y/S;C!=="auto"&&(y=xn(C,r.w)),L!=="auto"&&(S=xn(L,r.h)),u&&C!=="auto"&&L==="auto"&&(S=y/U),u&&C==="auto"&&L!=="auto"&&(y=S*U)}if(!(y>=.5&&S>=.5))continue;let[O,X]=oa(m[v%m.length]??"0% 0%",r.w-y,r.h-S),V=k[v%k.length]??"repeat",[z,R=z]=V.split(" "),Q=V!=="repeat-y"&&z!=="no-repeat",F=V!=="repeat-x"&&R!=="no-repeat",_=r.x+O,$=r.y+X,se=Q?Math.floor((l.x-_)/y):0,P=Q?Math.floor((l.x+l.w-_-.01)/y):0,Oe=F?Math.floor((l.y-$)/S):0,b=F?Math.floor((l.y+l.h-$-.01)/S):0;if(!((P-se+1)*(b-Oe+1)>400))try{for(let C=Oe;C<=b;C++)for(let L=se;L<=P;L++)t.save(),t.translate(_+L*y,$+C*S),u?t.drawImage(u,0,0,y,S):Yo(t,p,y,S),t.restore()}catch{t.restore()}}}function Ko(t,e,r,l,s,i,c,m){let k=e.textContent??"",v=k.replace(/\s+/g," ").trim();if(!v)return;m.selectNodeContents(e);let p=[...m.getClientRects()].filter(R=>R.width>.5);if(!p.some(c))return;let u=r.textTransform;u==="uppercase"?v=v.toLocaleUpperCase(i):u==="lowercase"?v=v.toLocaleLowerCase(i):u==="capitalize"&&(v=v.replace(/(^|\s)(\S)/g,(R,Q,F)=>Q+F.toUpperCase()));let y=r.direction==="rtl";t.font=`${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=r.letterSpacing==="normal"?"0px":r.letterSpacing),t.direction=y?"rtl":"ltr",t.textAlign="left",t.fillStyle=r.color,t.textBaseline="alphabetic";let S=t.measureText("Hg\xC4\xB0\xC5\x9F"),N=S.fontBoundingBoxAscent,O=S.fontBoundingBoxDescent,X=t.measureText(" ").width,V=v.split(" "),z=0;p.forEach((R,Q)=>{let F="";if(Q===p.length-1)F=V.slice(z).join(" ");else for(;z<V.length;){let se=F?`${F} ${V[z]}`:V[z];if(F&&t.measureText(se).width>R.width+1)break;F=se,z++}if(!F||!c(R))return;let _=Q===0&&!y&&/^\s/.test(k)&&R.width-t.measureText(F).width>X*.5?X:0,$=R.top-s+(R.height-(N+O))/2+N;t.fillText(F,R.left-l+_,$)})}var Wr;function Jo(t,e,r,l){let s=t.getTransform(),i=s.a,c=s.d,m=Math.max(0,Math.floor(e.x*i+s.e)),k=Math.max(0,Math.floor(e.y*c+s.f)),v=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*i+s.e))-m,p=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*c+s.f))-k;if(v<1||p<1)return;let u=Math.ceil(l*i*3);Wr??=document.createElement("canvas"),Wr.width=v+2*u,Wr.height=p+2*u;let y=Wr.getContext("2d");y&&(y.imageSmoothingEnabled=!1,y.drawImage(t.canvas,m,k,v,p,u,u,v,p),y.drawImage(Wr,u,u,1,p,0,u,u,p),y.drawImage(Wr,u+v-1,u,1,p,u+v,u,u,p),y.drawImage(Wr,0,u,v+2*u,1,0,0,v+2*u,u),y.drawImage(Wr,0,u+p-1,v+2*u,1,0,u+p,v+2*u,u),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,r),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(m,k,v,p),t.filter=`blur(${l*i}px)`,t.drawImage(Wr,m-u,k-u),t.restore())}function Zo(t,e){let r=t.position!=="static",l=(r||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return l?[l<0?0:3,l]:[r||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function Qo(t,e){if(!t||t==="none")return null;let r=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(r){let O=new Path2D;return O.addPath(new Path2D(r[1]),new DOMMatrix().translate(e.x,e.y)),O}let l=/^inset\((.*)\)$/s.exec(t);if(!l)return null;let[s,i=""]=l[1].split(/\s+round\s+/),c=(O,X)=>O.endsWith("%")?parseFloat(O)/100*X:parseFloat(O)||0,m=s.trim().split(/\s+/),k=c(m[0],e.h),v=c(m[1]??m[0],e.w),p=c(m[2]??m[0],e.h),u=c(m[3]??m[1]??m[0],e.w),y=Math.max(0,e.w-u-v),S=Math.max(0,e.h-k-p),N=new Path2D;return N.roundRect(e.x+u,e.y+k,y,S,Math.min(i?c(i.trim().split(/\s+/)[0],Math.min(y,S)):0,y/2,S/2)),N}var qa=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,aa;function es(t){if(aa?.of===t)return aa.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return aa={of:t,is:e},e}function ia(t,e,r){let{origin:l,region:s,pinnedIn:i,skip:c,onStale:m,cacheKey:k=document.documentElement.className,found:v}=r,p=l.left,u=l.top,y=[],S=z=>!s||z.right>s.left&&z.left<s.right&&z.bottom>s.top&&z.top<s.bottom,N=es(document.documentElement.lang),O=document.createRange(),X=(z,R,Q=!1,F=getComputedStyle(z),_)=>{if(c?.(z)||F.display==="none"||F.visibility==="hidden")return;let $=R*Number(F.opacity);if($<.01)return;if(!Q&&z!==e&&(F.position==="fixed"||F.position==="sticky")){y.push({element:z,opacity:R}),v?.pinned.push(z);return}let se=()=>{let C=/flex|grid/.test(F.display),L=[];for(let U of z.childNodes){if(!(U instanceof Element)){L.push({node:U,childStyle:null,layer:1,z:0});continue}let W=getComputedStyle(U),de;if(W.position!=="fixed"&&W.position!=="sticky"&&W.display!=="contents"&&(de=U.getBoundingClientRect(),qa(de)||!S(de)))continue;let[q,Z]=Zo(W,C);L.push({node:U,childStyle:W,layer:q,z:Z,rect:de})}L.sort((U,W)=>U.layer-W.layer||U.z-W.z);for(let{node:U,childStyle:W,rect:de}of L)W?X(U,$,!1,W,de):U.nodeType===Node.TEXT_NODE&&(t.globalAlpha=$,Ko(t,U,F,p,u,N,S,O))};if(F.display==="contents"){se();return}let P=_??z.getBoundingClientRect();if(qa(P)||!S(P))return;if(v){if(Q)v.touched=!0;else if(!v.loose){let C=z.style;v.loose=F.animationName!=="none"||F.backgroundImage!=="none"&&F.backgroundAttachment.includes("fixed")||!!C&&!!(C.transform||C.translate||C.rotate||C.scale)}}let Oe={x:P.left-p,y:P.top-u,w:P.width,h:P.height},b=Qo(F.clipPath,Oe);b&&(t.save(),t.clip(b));try{V(z,F,P,Oe,$,se)}finally{b&&t.restore()}},V=(z,R,Q,F,_,$)=>{let se=Math.min(parseFloat(R.borderTopLeftRadius)||0,Q.width/2,Q.height/2),P=/blur\(([\d.]+)px\)/.exec(R.backdropFilter);P&&Jo(t,F,se,Number(P[1])),t.globalAlpha=_;let Oe=R.backgroundClip!=="text";if(Oe&&bn(R.backgroundColor)&&(t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,se),t.fillStyle=R.backgroundColor,t.fill()),Oe&&R.backgroundImage!=="none"){let L={...F};s&&(L.x=Math.max(F.x,s.left-p),L.y=Math.max(F.y,s.top-u),L.w=Math.min(F.x+F.w,s.right-p)-L.x,L.h=Math.min(F.y+F.h,s.bottom-u)-L.y);let U=R.backgroundAttachment.includes("fixed")?{x:-p,y:-u,w:innerWidth,h:innerHeight}:F;t.save(),t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,se),t.clip(),jo(t,R,U,L,m),t.restore()}let b=parseFloat(R.borderTopWidth)||0;if(b>0&&R.borderTopStyle!=="none"&&bn(R.borderTopColor)&&(t.beginPath(),t.roundRect(F.x+b/2,F.y+b/2,F.w-b,F.h-b,Math.max(0,se-b/2)),t.lineWidth=b,t.strokeStyle=R.borderTopColor,t.setLineDash(R.borderTopStyle==="dashed"?[4,3]:[]),t.stroke(),t.setLineDash([])),z instanceof SVGSVGElement){Xo(t,z,R.color,F,m,k);return}if(z instanceof HTMLCanvasElement){z.width&&z.height&&nn(z)&&t.drawImage(z,F.x,F.y,F.w,F.h);return}if(z instanceof HTMLImageElement){let L=z.currentSrc||z.src;if(!L)return;let U=z.complete&&z.naturalWidth&&nn(z,L)?z:Ya(L);sa(U,m)&&nn(U,L)&&$a(t,U,U.naturalWidth,U.naturalHeight,F,se,R);return}if(z instanceof HTMLVideoElement){z.readyState>=2&&z.videoWidth&&nn(z,z.currentSrc)&&$a(t,z,z.videoWidth,z.videoHeight,F,se,R);return}let C=z!==e&&R.overflow!=="visible"&&z!==document.body&&z!==document.documentElement;C&&(t.save(),t.beginPath(),t.roundRect(F.x,F.y,F.w,F.h,se),t.clip()),$(),C&&t.restore()};X(e,1);for(let z=0;z<y.length;z++){if(i){let R=y[z].element.getBoundingClientRect();if(!(R.right>i.left&&R.left<i.right&&R.bottom>i.top&&R.top<i.bottom))continue}X(y[z].element,y[z].opacity,!0)}t.globalAlpha=1}function In(t,e,r,l,s){ia(t,e,{...s,origin:r,region:{left:r.left-l,top:r.top-l,right:r.left+r.width+l,bottom:r.top+r.height+l}})}function Ht(t,e,{omega:r,zeta:l},s){let i=t.x-e;if(l>.9995){let k=t.v+r*i,v=Math.exp(-r*s);t.x=e+(i+k*s)*v,t.v=(t.v-r*k*s)*v}else{let k=r*Math.sqrt(1-l*l),v=(t.v+l*r*i)/k,p=Math.exp(-l*r*s),u=Math.cos(k*s),y=Math.sin(k*s),S=(i*u+v*y)*p;t.x=e+S,t.v=p*k*(v*u-i*y)-l*r*S}let c=Math.max(1,Math.abs(e)),m=Math.abs(t.x-e)<5e-4*c&&Math.abs(t.v)<.005*c;return m&&(t.x=e,t.v=0),!m}var wn={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},Xe={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},la={...wn,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},ts={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},ja={...wn,stack:3.5,hold:.5},ri={...la,stack:ja.stack,hold:ja.hold},Ue={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},er={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},dt={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ir={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function da(t){return Ir.on?Math.min(Math.max(Ir.reach*t,Ir.reachMin),Math.max(Ir.reachMin,Ir.reachMax)):0}var Lr={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},vn=new WeakSet;var Za=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Ka(t,e,r=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*r/e+1)):0}var je=(t,e,r)=>t+(e-t)*r,ue=(t,e=0,r=1)=>Math.max(e,Math.min(r,t)),zr=(t,e,r)=>{let l=ue((r-t)/(e-t));return l*l*(3-2*l)},Yr=(t,e,r)=>[je(t[0],e[0],r),je(t[1],e[1],r),je(t[2],e[2],r)],Qa=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,rs=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Gn(t){for(let e=t;e;e=e.parentElement){let r=getComputedStyle(e).backgroundColor;if(rs(r))return r}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var an=120,Ja=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],ns=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,as=`#version 300 es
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
`;function os(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!e)return null;let r=(o,d)=>{let a=e.createShader(o);return a?(e.shaderSource(a,d),e.compileShader(a),a):null},l=r(e.VERTEX_SHADER,ns),s=r(e.FRAGMENT_SHADER,as),i=e.createProgram();if(!l||!s||!i)return null;if(e.attachShader(i,l),e.attachShader(i,s),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)){for(let o of[l,s])e.getShaderParameter(o,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(o));return null}e.useProgram(i),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let c=e.getAttribLocation(i,"a");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);let m=()=>{let o=document.createElement("canvas");return{canvas:o,ctx:o.getContext("2d")}},k=o=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},v=o=>{let d=e.createTexture();return e.bindTexture(e.TEXTURE_2D,d),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),k(o),o&&e.generateMipmap(e.TEXTURE_2D),d},p=m(),u=(o,d,a,x)=>{let h=d.width,M=d.height;if(!o.tex||o.w!==h||o.h!==M?(o.tex&&e.deleteTexture(o.tex),o.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,o.tex),k(a),e.texStorage2D(e.TEXTURE_2D,a?Math.floor(Math.log2(Math.max(h,M)))+1:1,e.RGBA8,h,M),o.w=h,o.h=M,x=null):e.bindTexture(e.TEXTURE_2D,o.tex),x&&p.ctx){let E=Math.min(h,Math.max(p.canvas.width,x.w)),A=Math.min(M,Math.max(p.canvas.height,x.h));(p.canvas.width!==E||p.canvas.height!==A)&&(p.canvas.width=E,p.canvas.height=A),x={x:Math.min(x.x,h-E),y:Math.min(x.y,M-A),w:E,h:A};let G=p.ctx;G.globalCompositeOperation="copy",G.imageSmoothingEnabled=!1,G.drawImage(d,x.x,x.y,x.w,x.h,0,0,x.w,x.h),e.texSubImage2D(e.TEXTURE_2D,0,x.x,M-x.y-x.h,e.RGBA,e.UNSIGNED_BYTE,p.canvas)}else x=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,d);return a&&e.generateMipmap(e.TEXTURE_2D),x??null},y=m(),S=m();if(!y.ctx||!S.ctx)return null;let N=12,O=new Map,X=0,V=(o,d)=>{let a=m();return a.canvas.width=o,a.canvas.height=d,a},z=(o,d,a,x)=>{let h=`${o}x${d}|${a}x${x}`,M=O.get(h);if(!M){if(O.size>=N){let E="",A=1/0;for(let[J,D]of O)D.used<A&&([E,A]=[J,D.used]);let G=O.get(E);for(let J of G?[G.back,G.front]:[])J&&(J.canvas.width=J.canvas.height=0);O.delete(E)}O.set(h,M={back:V(o,d),front:null,used:0})}return a&&!M.front&&(M.front=V(a,x)),M.used=++X,M},R={most:2},Q=(o,d)=>{let a=o.refraction;if(!a||o.blob?.material||ue(a.blurMix??1)<1)return 0;let x=Math.max(0,a.blur??0)*Math.min(1,Math.max(.05,o.tune?.frostEdge??1))*d;return x>0?ue(Math.floor(Math.log2(x*.8)-.5),0,R.most):0},F=new Map,_=m();if(!_.ctx)return null;let $=[],se=new Map,P=.5,Oe=400,b=2e3,C=!1,L=!1,U={back:v(!0),front:v(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,U.front),e.activeTexture(e.TEXTURE0);let W=120;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(i,"uBack"),0),e.uniform1i(e.getUniformLocation(i,"uFront"),1),e.uniform1i(e.getUniformLocation(i,"uAround"),2);let de={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(i,"uFrostPic"),3);let q=e.getUniformLocation(i,"uFrostPass"),Z=0,H={tex:null,fbo:null,w:0,h:0,broken:!1},re=(o,d)=>{if(H.broken)return!1;if(H.tex&&H.w>=o&&H.h>=d)return!0;let a=Math.max(H.w,o),x=Math.max(H.h,d);return H.tex&&e.deleteTexture(H.tex),H.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,H.tex),k(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,a,x),H.fbo??=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,H.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H.tex,0),H.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),H.w=a,H.h=x,!H.broken},Ze=new Map,Bt=o=>(Ze.has(o)||Ze.set(o,e.getUniformLocation(i,o)),Ze.get(o)??null),Ge=[],tt=[],ve=[],I=(o,d,a,x,h)=>{tt.push(o),ve.push(a===void 0?1:x===void 0?2:h===void 0?3:4),Ge.push(d,a??0,x??0,h??0)},Se=new Map,T=()=>{for(let o=0;o<tt.length;o++){let d=o*4,a=Ge[d],x=Ge[d+1],h=Ge[d+2],M=Ge[d+3],E=Se.get(tt[o]);if(E&&E[0]===a&&E[1]===x&&E[2]===h&&E[3]===M)continue;E?[E[0],E[1],E[2],E[3]]=[a,x,h,M]:Se.set(tt[o],E=[a,x,h,M]);let A=Bt(tt[o]);ve[o]===1?e.uniform1f(A,a):ve[o]===2?e.uniform2f(A,a,x):ve[o]===3?e.uniform3f(A,a,x,h):e.uniform4f(A,a,x,h,M)}},pe=new WeakMap,ge=new Set,he=window.matchMedia("(prefers-reduced-motion: reduce)"),Pe=!1,Ee=document.createElement("canvas");Ee.width=Ee.height=1;let B=Ee.getContext("2d",{willReadFrequently:!0}),Tt=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ct=new Map,Ut=o=>{if(!B)return[1,1,1,1];let d=Tt.test(o)&&!/currentcolor/i.test(o),a=d?ct.get(o):void 0;if(a)return[a[0],a[1],a[2],a[3]];let x=document.createElement("span");x.style.color=o,document.body.appendChild(x);let h=getComputedStyle(x).color;x.remove(),B.clearRect(0,0,1,1),B.fillStyle=h,B.fillRect(0,0,1,1);let[M,E,A,G]=B.getImageData(0,0,1,1).data;return d&&(ct.size>400&&ct.clear(),ct.set(o,[M/255,E/255,A/255,G/255])),[M/255,E/255,A/255,G/255]},He={x:0,y:0,active:!1,moved:!1,mix:0},we={x:0,y:0,over:null,id:-1},Fe=new Map,Y=!1,ne=o=>o.canvas.parentElement,ae=o=>!!o.blob&&Math.abs(we.x-(o.sx-o.bodyX+o.blob.x))<=o.blob.hx&&Math.abs(we.y-(o.sy+o.blob.y))<=o.blob.hy,me=(o,d)=>{if((Math.abs(we.x-d.sx)>d.hx||Math.abs(we.y-d.sy)>d.hy)&&!ae(d))return!1;if(d.free)return!0;let a=ne(o);return!!a&&we.over instanceof Node&&a.contains(we.over)&&!a.matches(':disabled, [data-disabled], [aria-disabled="true"]')},Ae=o=>{let d=ne(o);for(let[a,x]of Fe){let h=ne(a);if(a!==o&&!x.free&&a.visible&&d&&h&&h!==d&&d.contains(h)&&me(a,x))return!1}return!0},rt=(o,d,a)=>{let x=Fe.get(o);if(!x)return!1;let h=x.press||x.key,M=Ue.on&&h?Ue.press:0;if(a){let E=x.glow.x!==M;return x.glow.x=M,x.glow.v=0,E}return Ht(x.glow,M,h?{omega:2*Math.PI/Math.max(Ue.rise,.01),zeta:ue(1-Ue.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ue.fade,.01),zeta:1},d)},qe=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",nt=new Map,Qe=(o,d=!1)=>{if(d)return{...Qe(o),...ts};if(o<=0)return wn;if(o>=1)return la;let a={...wn};for(let x of Object.keys(a))a[x]=je(wn[x],la[x],o);return a},Dt=(o,d,a,x,h,M=!1,E=!1)=>{let A=ne(o);if(!A)return null;let G=nt.get(o);G||nt.set(o,G={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let J=A.getBoundingClientRect();G.glow.x<.08&&(G.spread.x=G.spread.v=0),G.x=d===void 0?0:ue(d-(J.left+J.width/2),-J.width/2,J.width/2),G.y=a===void 0?0:ue(a-(J.top+J.height/2),-J.height/2,J.height/2),G.choice=!!x,G.halo=M,G.brief=E,G.height=(x??h??A).offsetHeight,G.small=x?0:1-zr(2,2.4,(h??A).offsetWidth/Math.max(G.height,1));let D=Qe(G.small,G.brief);return G.level=Math.min(Math.max(G.glow.x,0)+(x?D.select:1),D.stack),G.hold=D.hold,Te(),G},Ke=(o,d,a)=>{let x=nt.get(o);if(!x)return!1;if(a){let J=x.glow.x!==0;return x.glow.x=x.glow.v=x.spread.x=x.spread.v=x.hold=0,J}let h=x.by!==-1||x.key||x.hold>0,M=x.hold>0;x.hold=Math.max(0,x.hold-d);let E=Qe(x.small,x.brief),A=Ht(x.glow,h?x.level:0,{omega:h?E.riseSpeed:E.fadeSpeed,zeta:1},d),G=Ht(x.spread,h||x.glow.x>.004?1:0,{omega:E.spreadSpeed,zeta:1},d);return M||A||G&&x.glow.x>.004},Jt=o=>{let d=nt.get(o);if(!d||d.glow.x<=.004)return;let a=Qe(d.small,d.brief),x=Math.max(.5,o.grow??1),h=ue(d.spread.x),M=d.choice?a.selectReach+a.selectSpread*h:a.reach+a.spread*h;return{x:d.x/x,y:d.y/x,r:d.height*M,amount:Math.max(0,d.glow.x)*a.amount,blob:1,halo:d.halo?{around:"body",amount:a.halo}:void 0}},mt=new Map,Kt=o=>{let d=mt.get(o);return d||mt.set(o,d={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),d},Ie=(o,d)=>{let a=o.getBoundingClientRect();return{x:a.left+a.width/2-d.x.x,y:a.top+a.height/2-d.y.x}},Je=(o,d)=>{d.by=null,o.held=!1},bt=(o,d,a)=>{let x=mt.get(o);if(!x&&o.grow===void 0)return!1;let h=ne(o);if(!h)return!1;let M=x??Kt(o);M.by&&(o.pull!==!0||!dt.on)&&Je(o,M);let E=1,A=1,G=!1;if(a)M.x.x=M.x.v=M.y.x=M.y.v=M.driftX=M.driftY=0;else if(M.by||M.x.x!==0||M.y.x!==0||M.x.v!==0||M.y.v!==0||M.driftX!==0||M.driftY!==0){let Gt=Math.max(h.offsetWidth,1),zt=Math.max(h.offsetHeight,1),vt=Math.max(Gt,zt),Lt=vt<=dt.smallUntil,Le=0,yt=0,ce=M.by;if(ce){let be=Ie(h,M),Nt=Lt?ce.nowX-ce.x-(be.x-ce.cx):ce.nowX-ue(ce.nowX,be.x-Gt/2,be.x+Gt/2),Re=Lt?ce.nowY-ce.y-(be.y-ce.cy):ce.nowY-ue(ce.nowY,be.y-zt/2,be.y+zt/2),et=Lt?dt.smallReach+dt.smallReachPerPx*vt:Math.min(dt.reachMax,dt.reach+dt.reachPerPx*vt);Le=Ka(Nt,et,dt.resistance),yt=Ka(Re,et,dt.resistance),d>0&&(M.driftX+=((be.x-ce.lastX)/d-M.driftX)*Math.min(1,d*dt.driftIn),M.driftY+=((be.y-ce.lastY)/d-M.driftY)*Math.min(1,d*dt.driftIn)),ce.lastX=be.x,ce.lastY=be.y}else M.driftX=Math.abs(M.driftX)<1?0:M.driftX*Math.exp(-d*dt.driftOut),M.driftY=Math.abs(M.driftY)<1?0:M.driftY*Math.exp(-d*dt.driftOut);let kt=ce?{omega:2*Math.PI/(dt.follow+dt.followPerPx*ce.size),zeta:1}:{omega:2*Math.PI/dt.release,zeta:1-dt.releaseBounce},ft=Ht(M.x,Le,kt,d),Mt=Ht(M.y,yt,kt,d),Rt=Lt?dt.smallStretchMax:dt.stretchMax,xe=(be,Nt,Re)=>Math.min(Rt,dt.stretch*Math.abs(be.x)/Nt+dt.stretchPerSpeed*Math.abs(be.v)+dt.stretchPerDrift*Math.abs(Re)),Zt=xe(M.x,Gt,M.driftX),pt=xe(M.y,zt,M.driftY);E=(1+Zt)/Math.sqrt(1+pt),A=(1+pt)/Math.sqrt(1+Zt),G=!!ce||ft||Mt||M.driftX!==0||M.driftY!==0}let J=Math.abs(M.x.x)>.01||Math.abs(M.y.x)>.01,D=`${M.x.x.toFixed(3)}px`,fe=`${M.y.x.toFixed(3)}px`,oe=J?M.own?`calc(${M.own[0]} + ${D}) calc(${M.own[1]??"0px"} + ${fe})`:`${D} ${fe}`:"",ee=o.grow??1,Be=Math.abs(E-1)<1e-4&&Math.abs(A-1)<1e-4,ot=Be?ee===1?"":ee.toFixed(4):`${(ee*E).toFixed(5)} ${(ee*A).toFixed(5)}`;(oe!==M.moved||ot!==M.scaled)&&(G=!0),oe!==M.moved&&(h.style.translate=M.moved=oe),ot!==M.scaled&&(h.style.scale=M.scaled=ot);let ie=o.pulled??(o.pulled={x:0,y:0,sx:1,sy:1});return ie.x=J?M.x.x:0,ie.y=J?M.y.x:0,ie.sx=Be?1:E,ie.sy=Be?1:A,G},ke=o=>{let d=He.x-o.screenX,a=He.y-o.screenY,x=Math.hypot(d,a),h=o.cursorLight?He.mix:0;return{aim:h>0&&x>.5?Math.round(Math.atan2(a,d)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:h}},$e=(o,d)=>{let a=Ue.on&&d.pointerLight!==!1?ue(o.glow.x):0;if(a<=0)return null;let x=.2126*d.surface[0]+.7152*d.surface[1]+.0722*d.surface[2],h=o.onBlob&&o.blob?Math.max(o.blob.hx,o.blob.hy):Math.max(d.hx,d.hy),M=ue(Ue.size*2*h,Ue.sizeMin,Math.max(Ue.sizeMin,Ue.sizeMax));return[o.x,o.y,M,a*ue(je(Ue.strengthDark,Ue.strength,zr(.25,.6,x)))]},Ft=4,Rr=Array.from({length:Ft},(o,d)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(a=>`${a}[${d}]`)),Xr=Array.from({length:Ft},(o,d)=>`uNearPair[${d}]`),lr=Rr[0].length*4+2,Gr=o=>o.refraction?o.strength*Math.max(0,o.tune?.mirror??1)*ue((1-o.refraction.frost)/.4):0,br=o=>{let d=o.reflection?ue(o.reflection.height*Xe.reach,Xe.reachMin,Math.max(Xe.reachMin,Xe.reachMax)):0;return{deep:Math.max(.01,Xe.depth)*Math.max(1,Math.min(o.hx,o.hy,d||1/0)),reach:Gr(o)>0&&o.reflection?d:0,soft:Math.max(0,Xe.soft)*d}},Ce=new Map,rr=new Set,fr=!1,Vr=(o,d)=>{let a=ne(o);if(!a||!d||d.width<2||d.height<2)return null;let x=d.scale&&d.scale>0?d.scale:1,h=Math.max(0,Math.min(d.radius,d.hx-.5,d.hy-.5)),M=d.refraction?(d.band??0)*d.unit:0;return{v:o,m:d,host:a,g:x,sx:d.screenX,sy:d.screenY,x:d.screenX+d.bodyX*x,y:d.screenY,hx:Math.max(d.hx,.5*d.unit)*x,hy:Math.max(d.hy,.5*d.unit)*x,r:h*x,fr:Math.min(Math.max(h,M),Math.max(0,Math.min(d.hx,d.hy)-.5))*x,rest:an*d.unit*x,du:d.unit*x}},Nr=(o,d,a,x,h)=>{let M=1/o.du,E=d.m,A=E.refraction,G=E.border?Math.max(0,E.borderWidth??1):0,J=E.border??E.color;h.push((d.x-o.sx)*M,(d.y-o.sy)*M,d.hx*M,d.hy*M),h.push(d.r*M,d.fr*M,Math.max(a*M,.001),Math.max(E.bevel,2)*d.du*M),h.push(E.color[0],E.color[1],E.color[2],A?ue(A.frost):0),h.push(J[0],J[1],J[2],G>0?ue(E.borderAlpha??1):0),h.push((A?.refract??0)*d.du*M,A?1:0,G*d.g*M,ke(E).aim),h.push(E.shadow*E.strength,E.shadowSoftness*d.du*M,E.shadowOffset*d.du*M,d.du*M);let D=br(E),fe=Gr(o.m);h.push(D.deep*d.g*M,D.reach*d.g*M,D.soft*d.g*M,fe>0?Gr(E)/fe:0);let oe=E.glow??Jt(d.v);oe?h.push((d.sx+oe.x*d.g-o.sx)*M,(d.sy+oe.y*d.g-o.sy)*M,oe.r*d.g*M,Math.max(0,oe.amount)):h.push(0,0,1,0);let ee=Fe.get(d.v),Be=ee?$e(ee,E):null;Be?h.push((d.sx+Be[0]*d.g-o.sx)*M,(d.sy+Be[1]*d.g-o.sy)*M,Be[2]*d.g*M,Be[3]):h.push(0,0,1,0),h.push(o.host.compareDocumentPosition(d.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,x)},Ne=o=>{let d=[],a=new Set;for(let E of ge){if(E.button!==!0||!E.visible)continue;a.add(E);let A=o.get(E);A===void 0&&o.set(E,A=E.lens(!1));let G=Vr(E,A);G&&d.push(G)}rr=a;let x=new Set,h=new Set,M=new Set;for(let E of d){let A=[];for(let oe of d){if(oe===E||E.host.contains(oe.host)||oe.host.contains(E.host))continue;let ee=da(Math.min(E.rest,oe.rest));if(ee<=0)continue;let Be=Math.max(Math.abs(oe.x-E.x)-E.hx-oe.hx,Math.abs(oe.y-E.y)-E.hy-oe.hy),ot=ee*(1-zr(.5,1,Be/ee));ot>.05&&A.push({b:oe,gap:Be,k:ot,join:(1-zr(ee/4,ee/2,Be))*ue(Ir.light)})}A.sort((oe,ee)=>oe.gap-ee.gap);let G=[],J=[];for(let{b:oe,k:ee,join:Be}of A.slice(0,Ft))Nr(E,oe,ee,Be,G),J.push(oe.host);let D=Ce.get(E.v);((D?.length??0)!==G.length||G.some((oe,ee)=>oe!==D[ee]))&&x.add(E.v),G.length?(Ce.set(E.v,G),M.add(E.v)):Ce.delete(E.v);let fe=E.v.near??[];(fe.length!==J.length||J.some(oe=>!fe.includes(oe)))&&(E.v.near=J.length?J:void 0,h.add(E.v))}for(let E of[...Ce.keys()])M.has(E)||(Ce.delete(E),x.add(E));return{changed:x,regrouped:h}},Vt={grain:32,most:.85},at=(o,d,a,x,h,M)=>{let E=d.refraction;if(!E?.part||M||(E.blur??0)>0||(E.radial??0)>0||E.bezel&&E.bezel.depth>0||E.magnify<=-1||d.blob||d.droplet&&d.droplet.r>0||d.droplets?.length||o.button===!0&&Ir.on&&Ce.get(o)?.length)return null;let A=d.unit,G=E.magnify>=0?1:1/(1+E.magnify),J=Math.max(d.hx,A/2)+2,D=Math.max(d.hy,A/2)+2,fe=Math.abs(E.refract)*(1+.35*Math.abs(E.dispersion))*A,oe=Math.max(E.blurCenter,E.blurEdge)+Math.log2(Math.max(A*a/2.27,.001)),ee=2**(Math.ceil(Math.max(oe,0))+2)+4,Be=(vt,Lt,Le)=>{let yt=Math.max(0,Math.floor(ue(vt*a,0,Le)-ee)),ce=Math.min(Le,Math.ceil(ue(Lt*a,0,Le)+ee)),kt=Math.min(Le,Math.ceil((ce-yt)/Vt.grain)*Vt.grain);return[Math.max(0,Math.min(yt,Le-kt)),kt]},[ot,ie]=Be(d.cx+Math.min(0,G*(d.bodyX-J))-fe,d.cx+Math.max(0,G*(d.bodyX+J))+fe,x),[Gt,zt]=Be(d.cy-G*D-fe,d.cy+G*D+fe,h);return ie*zt<Vt.most*x*h?{x:ot,y:Gt,w:ie,h:zt}:null},xt=(o,d)=>!o||!!d&&o.x<=d.x&&o.y<=d.y&&o.x+o.w>=d.x+d.w&&o.y+o.h>=d.y+d.h,It={pad:3,most:.85},Et=(o,d,a,x,h,M)=>{if(h||M||o.blob||o.droplet&&o.droplet.r>0||o.droplets?.length)return null;let E=o.unit,A=Math.max(o.hx/E,.5),G=Math.max(o.hy/E,.5),J=A,D=G,fe=G;if(o.shadow*o.strength>0){let vt=o.shadowSoftness,Lt=o.shadowOffset;if(!(vt>0)||!Number.isFinite(Lt))return null;J=A+1.5*vt,D=G+Math.max(0,vt-Lt,1.5*vt-1.6*Lt),fe=G+Math.max(0,vt+Lt,1.5*vt+1.6*Lt)}let oe=E*d,ee=(o.cx+o.bodyX)/E,Be=o.cy/E,ot=Math.max(0,Math.floor((ee-J)*oe)-It.pad),ie=Math.min(a,Math.ceil((ee+J)*oe)+It.pad),Gt=Math.max(0,Math.floor((Be-D)*oe)-It.pad),zt=Math.min(x,Math.ceil((Be+fe)*oe)+It.pad);return ie>ot&&zt>Gt&&(ie-ot)*(zt-Gt)<It.most*a*x?{x:ot,y:Gt,w:ie-ot,h:zt-Gt}:null},qt=(o,d,a,x)=>{let h=x!==void 0?x:o.lens(d),M=pe.get(o);if(M||pe.set(o,M={sent:[],box:""}),!h||h.width<2||h.height<2){o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height),M.sent.length=0;return}let E=`${h.left}|${h.top}|${h.width}|${h.height}`;if(E!==M.box){M.box=E;let j=o.canvas.style;j.left=`${h.left}px`,j.top=`${h.top}px`,j.width=`${h.width}px`,j.height=`${h.height}px`}let A=Math.min(window.devicePixelRatio||1,2),G=Math.max(2,Math.round(h.width*A)),J=Math.max(2,Math.round(h.height*A));(o.canvas.width!==G||o.canvas.height!==J)&&(o.canvas.width=G,o.canvas.height=J,M.sent.length=0);let D=h.unit,fe=h.refraction,oe=!0,ee,Be,ot=!!fe&&fe.paint.length>1,ie=Q(h,A),Gt=fe?.part?at(o,h,A,G,J,ie):null;if(fe){ee=F.get(o),ee||F.set(o,ee={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null});let j=performance.now(),At=ee.w===G&&ee.h===J&&ee.skip===ie,it=xt(ee.held,Gt);if(oe=!a&&At&&it&&j-ee.at<W,!oe){let lt=ie?Math.max(2,Math.ceil(G/2**ie)):G,Er=ie?Math.max(2,Math.ceil(J/2**ie)):J,jt=z(lt,Er,ot?G:0,ot?J:0);jt.back.ctx.setTransform(1,0,0,1,0,0),jt.back.ctx.clearRect(0,0,lt,Er),ie?jt.back.ctx.setTransform(lt/h.width,0,0,Er/h.height,0,0):jt.back.ctx.setTransform(A,0,0,A,0,0),ot&&jt.front&&(jt.front.ctx.setTransform(1,0,0,1,0,0),jt.front.ctx.clearRect(0,0,G,J),jt.front.ctx.setTransform(A,0,0,A,0,0)),oe=fe.paint(jt.back.ctx,(jt.front??S).ctx)===!1&&At&&it,oe||(Be=jt,ee.w=G,ee.h=J,ee.skip=ie,ee.at=j)}}Ge.length=tt.length=ve.length=0;let zt=fe?ue((1-fe.frost)/.4):0,vt=h.strength*Math.max(0,h.tune?.mirror??1)*zt,Lt=vt>.001?h.reflection:void 0;if(d&&h.reflection&&!Lt){let j=se.get(o);j&&(j.due=!0)}let Le;if(Lt){let j=se.get(o);j||se.set(o,j={pic:{tex:null,w:0,h:0},w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});let At=j,it=ue(Lt.height*Xe.reach,Xe.reachMin,Math.max(Xe.reachMin,Xe.reachMax)),lt=Math.max(2,Math.ceil((h.width+2*it)*P)),Er=Math.max(2,Math.ceil((h.height+2*it)*P)),jt=performance.now();if((d||Lt.live&&a||j.w!==lt||j.h!==Er||j.reach!==it)&&(j.due=!0),j.due&&j.w&&C&&!Lt.live&&jt-j.at<b)j.busy=!0;else if(j.due&&j.w&&jt-j.at<Oe)j.timer||(j.timer=window.setTimeout(()=>{At.timer=0,se.get(o)===At&&(o.repaint=!0,Te())},Oe-(jt-j.at)));else if(j.due){j.due=!1,(_.canvas.width!==lt||_.canvas.height!==Er)&&(_.canvas.width=lt,_.canvas.height=Er);let Zr=_.ctx;Zr.setTransform(1,0,0,1,0,0),Zr.clearRect(0,0,lt,Er),Zr.setTransform(P,0,0,P,it*P,it*P),Lt.paint(Zr,it),Le=j,j.w=lt,j.h=Er,j.at=jt,j.left=h.left,j.top=h.top,j.reach=it,$.push(j),oe=!1}I("uAroundBox",(j.left-h.left-j.reach)/D,(j.top-h.top-j.reach)/D,j.w/P/D,j.h/P/D),I("uAroundScale",P*D),I("uReach",it/D)}else I("uAroundBox",0,0,1,1),I("uAroundScale",1),I("uReach",0);I("uTextured",fe?1:0),I("uRefract",fe?.refract??0),I("uMag",fe?.magnify??0),I("uDisp",fe?.dispersion??0),I("uBlurCenter",fe?.blurCenter??0),I("uBlurEdge",fe?.blurEdge??0),I("uBlurShift",Math.log2(Math.max(D*A/2.27,.001))),I("uFrost",fe?.frost??0),I("uBackSkip",ie),I("uFrostBlur",Math.max(0,fe?.blur??0)/D),I("uFrostMix",ue(fe?.blurMix??1));let yt=Math.max(0,fe?.radial??0);I("uRadial",yt*window.innerWidth/D,yt*window.innerHeight/D);let ce=fe?.bezel&&fe.bezel.depth>0?fe.bezel:void 0;I("uBezel",ce?ce.depth/D:0,ce?ce.bend/D:0,ce?ue(ce.zoom??1,.25,8):1,ce?Math.max(0,ce.split??0):0),I("uBezelShine",ce?ue(ce.shine??0):0),I("uCssPx",1/D),I("uSize",G,J),I("uUnit",D*A),I("uDevicePx",1/(D*A)),I("uCenter",h.cx/D,h.cy/D),I("uHalf",Math.max(h.hx/D,.5),Math.max(h.hy/D,.5));let kt=Math.max(0,Math.min(h.radius,h.hx-.5,h.hy-.5)/D);I("uRadius",kt);let ft=fe?ce?ce.depth/D:h.band??0:0;I("uBand",ft);let Mt=j=>Math.min(Math.max(j,ft),Math.max(0,(Math.min(h.hx,h.hy)-.5)/D));I("uFieldRadius",Mt(kt));let[Rt,xe,Zt,pt]=h.corners?h.corners.map(j=>Math.max(0,Math.min(j,h.hx-.5,h.hy-.5)/D)):[kt,kt,kt,kt];I("uCorners",Rt,xe,Zt,pt),I("uFieldCorners",Mt(Rt),Mt(xe),Mt(Zt),Mt(pt)),I("uBodyX",h.bodyX/D),I("uDrop",(h.droplet?.x??0)/D,(h.droplet?.r??0)/D,(h.droplet?.k??0)/D);let be=h.droplets,Nt=be?Math.min(Ja.length,be.length):0;I("uDropCount",Nt);for(let j=0;j<Nt;j++)I(Ja[j],be[j].x/D,be[j].y/D,be[j].r/D,be[j].k/D);let Re=h.blob;I("uBlob",(Re?.x??0)/D,(Re?.y??0)/D,(Re?.hx??0)/D,(Re?.hy??0)/D),I("uBlobShape",(Re?.r??0)/D,(Re?.k??0)/D),I("uBlobNeck",(Re?.neck?.x??0)/D,(Re?.neck?.w??0)/D),I("uBlobFade",Re?.fade?.amount??0,Re?.fade?.reach??.5);let et=Re?.material;I("uBlobMat",ue(et?.frost??0),Math.max(0,et?.blur??0)/D,Math.max(.05,et?.bendCurve??1.6),.35*Math.max(.05,et?.bendDepth??1)),I("uBlobLine",Math.max(0,et?.borderWidth??0)/D,ue(et?.borderAlpha??0),et?1:0,ue(et?.borderShade??1));let St=et?.color??h.color;I("uBlobLook",St[0],St[1],St[2],Math.max(0,et?.saturation??h.tune?.saturation??1)),I("uBevel",Math.max(h.bevel,2));let Ye=h.tune??{};I("uRim",.55*h.strength*(Ye.rim??1)),I("uCaustic",.08*h.strength*(Ye.caustic??1)),I("uInner",.1*h.strength*(Ye.inner??1)),I("uTopRefl",.3*h.strength*(Ye.reflection??1)),I("uTopBase",.02*h.strength*(Ye.reflection??1)),I("uRimWidth",Math.max(.05,Ye.rimWidth??1)),I("uFresnel",.02*(Ye.fresnel??1));let Pt=h.reflection?ue(h.reflection.height*Xe.reach,Xe.reachMin,Math.max(Xe.reachMin,Xe.reachMax)):0,Hr=Math.max(.01,Xe.depth)*Math.max(1,Math.min(h.hx,h.hy,Pt||1/0))/D;I("uMirror",ue(Xe.line)*vt,Xe.band*vt,Hr,ue(Xe.dim)),I("uSoft",Math.max(0,Xe.soft)*Pt/D);let wr=Math.max(Xe.near+Xe.mid+Xe.far,.001);I("uSeen",Xe.near/wr,Xe.mid/wr,Xe.far/wr,Math.max(0,Xe.gain)),I("uBounce",Math.max(0,Xe.bounce),ue(Xe.tint)*zt),I("uFall",Math.max(.05,Xe.fall)),I("uUnder",Math.max(0,Xe.under),Math.max(Xe.under+.001,Xe.underFull)),I("uBendCurve",Math.max(.05,Ye.bendCurve??1.6)),I("uEdgeBand",.35*Math.max(.05,Ye.bendDepth??1)),I("uSaturation",Math.max(0,Ye.saturation??1)),I("uFrostEdge",Math.max(.05,Ye.frostEdge??1)),I("uShadow",h.shadow*h.strength),I("uShadowSoft",h.shadowSoftness),I("uShadowOffset",h.shadowOffset),I("uShadowFlush",h.shadowFlush?1:0),I("uSurface",...h.surface),I("uColor",...h.color),I("uEdgeClear",h.edgeClear),I("uBorder",...h.border??h.color);let Tr=h.outline&&h.outline.alpha>0?Math.max(0,h.outline.width):0;I("uBorderWidth",h.border?(Math.max(0,h.borderWidth??1)+Tr)/D:0),I("uOutline",...h.outline?.color??h.color,Tr?ue(h.outline.alpha):0),I("uOutlineWidth",Tr/D),I("uBorderAlpha",ue(h.borderAlpha??1));let{aim:Ar,mix:Jr}=ke(h);I("uLightDir",Math.cos(Ar),Math.sin(Ar)),I("uLightMix",Jr);let Xt=h.glow??Jt(o);I("uGlow",(Xt?.x??0)/D,(Xt?.y??0)/D,(Xt?.r??0)/D,Math.max(0,Xt?.amount??0)),I("uGlowHalo",Xt?.halo?Xt.halo.around==="blob"&&Re?2:1:0,ue(Xt?.halo?.amount??0)),I("uGlowBlob",ue(Xt?.blob??1));let We=Fe.get(o),st=h.lightOf&&h.lightOf!==o?Fe.get(h.lightOf):void 0;if(st)We={...st,x:st.x+st.sx-st.bodyX-h.screenX,y:st.y+st.sy-h.screenY};else if(Ue.on&&h.pointerLight!==!1){if(!We){let At=ne(o);We={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!At&&getComputedStyle(At).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Fe.set(o,We)}We.sx=h.screenX+h.bodyX,We.sy=h.screenY,We.hx=h.hx,We.hy=h.hy,We.bodyX=h.bodyX,We.blob=Re?{x:Re.x,y:Re.y,hx:Re.hx,hy:Re.hy}:null;let j=We.press||we.id!==-1&&me(o,We)&&Ae(o);j!==We.press&&(Y=!0,j&&(We.x=we.x-h.screenX,We.y=we.y-h.screenY,We.onBlob=ae(We)&&(Math.abs(we.x-We.sx)>We.hx||Math.abs(we.y-We.sy)>We.hy))),We.press=j}let or=We?$e(We,h):null;or?I("uLight",or[0]/D,or[1]/D,or[2]/D,or[3]):I("uLight",0,0,1,0);let sr=o.button===!0&&Ir.on?Ce.get(o):void 0,Br=sr?Math.min(Ft,sr.length/lr):0;I("uNearCount",Br),Br&&I("uNearFade",Math.max(.01,Ir.lightFade));for(let j=0;j<Br;j++){let At=Rr[j];for(let it=0;it<At.length;it++){let lt=j*lr+it*4;I(At[it],sr[lt],sr[lt+1],sr[lt+2],sr[lt+3])}I(Xr[j],sr[j*lr+lr-2],sr[j*lr+lr-1])}if(oe&&M.sent.length===Ge.length&&Ge.every((j,At)=>j===M.sent[At]))return;M.sent=Ge.slice(),(t.width<G||t.height<J)&&(t.width=Math.max(t.width,G),t.height=Math.max(t.height,J)),e.viewport(0,0,G,J),e.activeTexture(e.TEXTURE0),ee&&Be?ee.held=u(ee.back,Be.back.canvas,!0,Gt):e.bindTexture(e.TEXTURE_2D,ee?.back.tex??U.back),e.activeTexture(e.TEXTURE1),ee&&Be?.front&&ot?u(ee.front,Be.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ot&&ee?.front.tex||U.front),e.activeTexture(e.TEXTURE2),Le?u(Le.pic,_.canvas,!0):e.bindTexture(e.TEXTURE_2D,Lt&&se.get(o)?.pic.tex||U.back),T();let _t=fe&&!Re?.material?Math.max(0,fe.blur??0)*Math.min(1,Math.max(.05,Ye.frostEdge??1))*A:0,Ct=_t>=de.sigma&&4*h.hx*h.hy*A*A>=de.area?Math.min(de.most,Math.floor(_t/de.texel)):0,Dr=Ct>=2?Math.ceil(G/Ct)+1:0,Fr=Ct>=2?Math.ceil(J/Ct)+1:0;if(Ct>=2&&re(Dr,Fr)){let j=1/(Ct*H.w),At=1/(Ct*H.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,U.front),e.bindFramebuffer(e.FRAMEBUFFER,H.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,Dr,Fr),e.uniform4f(q,1,Ct,j,At),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,G,J),e.bindTexture(e.TEXTURE_2D,H.tex),e.uniform4f(q,2,Ct,j,At),Z=2}else Z&&(e.uniform4f(q,0,1,0,0),Z=0);let gt=Et(h,A,G,J,Br,!!Xt?.halo);gt&&(e.enable(e.SCISSOR_TEST),e.scissor(gt.x,J-gt.y-gt.h,gt.w,gt.h)),e.drawArrays(e.TRIANGLES,0,3),o.ctx.clearRect(0,0,G,J),gt?(e.disable(e.SCISSOR_TEST),o.ctx.drawImage(t,gt.x,t.height-J+gt.y,gt.w,gt.h,gt.x,gt.y,gt.w,gt.h)):o.ctx.drawImage(t,0,t.height-J,G,J,0,0,G,J),o.drawn?.()},nr=new Set,pr=o=>{let d=!1;for(let a of[...nr])a(o)?d=!0:nr.delete(a);return d},ut=!1,xr=0,Yt=o=>{let d=xr?Math.min((o-xr)/1e3,.03333333333333333):.016666666666666666;xr=o,ut=pr(d),ut?requestAnimationFrame(Yt):xr=0},Sr=()=>{ut||!nr.size||(ut=!0,requestAnimationFrame(Yt))},wt=0,Wt=0,ar=o=>{if(wt=0,Pe)return;let d=Wt?Math.min((o-Wt)/1e3,1/30):1/60;Wt=o;let a=he.matches,x=He.active&&!a?1:0,h=He.mix;He.mix+=(x-He.mix)*Math.min(1,d*6),Math.abs(He.mix-x)<.002&&(He.mix=x);let M=He.moved||He.mix!==h;He.moved=!1;let E=He.mix!==x;C=L||E,pr(d)&&(E=C=!0);let A=Ir.on;if(!A&&Ce.size){for(let D of Ce.keys())D.near=void 0,D.dirty=!0;Ce.clear()}let G=[],J=fr;fr=!1;for(let D of ge){let fe=D.step(d,a),oe=bt(D,d,a),ee=fe||oe,Be=rt(D,d,a),ot=Ke(D,d,a),ie=Be||ot;(ee||ie)&&(E=C=!0);let Gt=A&&D.button===!0;if(Gt&&D.visible!==rr.has(D)&&(J=!0),!D.visible)continue;let zt=D.repaint===!0;if(ee||ie||D.dirty||zt||M){let vt=D.dirty;D.dirty=!1,D.repaint=!1,Gt?G.push({v:D,refresh:vt,repaint:ee||vt||zt}):qt(D,vt,ee||vt||zt)}}if(A&&(G.length||J)){let D=new Map;for(let ee of G)D.set(ee.v,ee.v.lens(ee.refresh));let{changed:fe,regrouped:oe}=Ne(D);for(let ee of G)qt(ee.v,ee.refresh,ee.repaint||oe.has(ee.v),D.get(ee.v));for(let ee of fe)ee.visible&&!G.some(Be=>Be.v===ee)&&qt(ee,!1,oe.has(ee),D.get(ee))}if(Y&&(E=!0),Y=!1,E)for(let D of $)D.busy=!0;if($.length=0,L=E,E)Te();else{wt||(Wt=0);let D=!1;for(let[fe,oe]of se)oe.busy&&(oe.busy=!1,oe.due=!0,oe.at=0,fe.repaint=!0,D=!0);D&&Te()}},Te=()=>{!wt&&!Pe&&(wt=requestAnimationFrame(ar))},ht=()=>{for(let o of ge)o.dirty=!0;Te()};window.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&(He.x=o.clientX,He.y=o.clientY,He.active=!0,He.moved=!0,Te())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{He.active=!1,He.moved=!0,Te()}),window.addEventListener("pointerdown",o=>{if(!dt.on||o.button!==0||he.matches||!(o.target instanceof Node)||vn.has(o))return;let d=null,a=null;for(let M of ge){let E=ne(M);if(!(M.pull!==!0||!E||!E.contains(o.target)||E.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(mt.get(M)?.by)return;(!a||a.contains(E))&&(d=M,a=E)}}if(!d||!a)return;let x=Kt(d);if(!x.moved){let M=getComputedStyle(a).translate;x.own=!M||M==="none"?null:M.split(" ")}let h=Ie(a,x);x.by={id:o.pointerId,x:o.clientX,y:o.clientY,nowX:o.clientX,nowY:o.clientY,cx:h.x,cy:h.y,lastX:h.x,lastY:h.y,size:Math.max(a.offsetWidth,a.offsetHeight)},x.driftX=x.driftY=0,d.held=!0,Te()},{passive:!0,capture:!0}),window.addEventListener("pointermove",o=>{for(let d of mt.values())d.by?.id===o.pointerId&&(d.by.nowX=o.clientX,d.by.nowY=o.clientY,Te())},{passive:!0,capture:!0});let Cr=o=>{for(let[d,a]of mt)a.by?.id===o.pointerId&&(Je(d,a),Te())};window.addEventListener("pointerup",Cr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Cr,{passive:!0,capture:!0});let dr=()=>{He.moved=!0,Te()};window.addEventListener("pointermove",o=>{!Ue.on||o.pointerId!==we.id||(we.x=o.clientX,we.y=o.clientY,we.over=o.target,dr())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{!Ue.on||o.button!==0||vn.has(o)||(we.x=o.clientX,we.y=o.clientY,we.over=o.target,we.id=o.pointerId,dr())},{passive:!0,capture:!0});let Pr=o=>{if(o.pointerId===we.id){we.id=-1;for(let d of Fe.values())d.press=!1;dr()}};window.addEventListener("pointerup",Pr,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Pr,{passive:!0,capture:!0}),window.addEventListener("pointerdown",o=>{if(o.button!==0||vn.has(o)||!(o.target instanceof Node))return;let d=o.target instanceof Element?o.target.closest(qe):null,a=d&&!d.matches('[data-disabled], [aria-disabled="true"]')?d:null,x=null,h=null;for(let E of ge){let A=ne(E);!A||A.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(E.button===!0?!(E.pressArea??A).contains(o.target):!a||E.choices===!1||!E.visible||!A.contains(a))||(!h||h.contains(A))&&(x=E,h=A)}let M=x&&Dt(x,o.clientX,o.clientY,x.button===!0?void 0:a??void 0);M&&(M.by=o.pointerId)},{passive:!0,capture:!0});let ye=o=>{for(let d of nt.values())d.by===o.pointerId&&(d.by=-1,Te())};window.addEventListener("pointerup",ye,{passive:!0,capture:!0}),window.addEventListener("pointercancel",ye,{passive:!0,capture:!0});let ze=o=>{if(o.key!==" "&&o.key!=="Enter")return;let d=o.type==="keydown";if(d&&o.repeat)return;if(!d){for(let A of nt.values())A.key=!1;return Te()}let a=document.activeElement;if(!a)return;let x=a.closest(qe),h=x&&!x.matches('[data-disabled], [aria-disabled="true"]')?x:null,M=null,E=null;for(let A of ge){let G=ne(A);if(!(!G||G.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(A.button===!0){if(!a.contains(A.canvas))continue;let J=Dt(A);J&&(J.key=!0)}else h&&A.choices!==!1&&A.visible&&G.contains(h)&&(!E||E.contains(G))&&(M=A,E=G)}if(M&&h){let A=h.getBoundingClientRect(),G=Dt(M,A.left+A.width/2,A.top+A.height/2,h);G&&(G.key=!0)}Te()};window.addEventListener("keydown",ze,!0),window.addEventListener("keyup",ze,!0),window.addEventListener("focusout",()=>{for(let o of nt.values())o.key=!1;Te()},!0);let cr=o=>{if(o.key!==" "&&o.key!=="Enter")return;let d=o.type==="keydown";if(d&&(!Ue.on||o.repeat))return;let a=document.activeElement;for(let[x,h]of Fe){let M=d&&!h.free&&!!a&&a.contains(x.canvas);M&&!h.key&&!h.press&&(h.x=h.bodyX,h.y=0),h.key=M}Te()};return window.addEventListener("keydown",cr,!0),window.addEventListener("keyup",cr,!0),window.addEventListener("focusout",()=>{for(let o of Fe.values())o.key=!1;Te()},!0),new MutationObserver(ht).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(ht).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",ht),window.addEventListener("resize",ht,{passive:!0}),t.addEventListener("webglcontextlost",()=>{Pe=!0;for(let o of ge)o.lost(),o.ctx.clearRect(0,0,o.canvas.width,o.canvas.height);for(let[o,d]of mt){let a=ne(o);o.held=!1,a&&d.moved&&(a.style.translate=""),a&&d.scaled&&(a.style.scale="")}mt.clear(),Sr(),On=void 0}),{add:o=>{ge.add(o),fr=!0,Te()},remove:o=>{ge.delete(o),Fe.delete(o),nt.delete(o),o.button===!0&&(fr=!0,Te()),Ce.delete(o),rr.delete(o),o.near=void 0;let d=mt.get(o);if(d){mt.delete(o),o.held=!1;let h=ne(o);h&&d.moved&&(h.style.translate=""),h&&d.scaled&&(h.style.scale="")}let a=se.get(o);a&&(se.delete(o),clearTimeout(a.timer),e.deleteTexture(a.pic.tex));let x=F.get(o);x&&(F.delete(o),e.deleteTexture(x.back.tex),e.deleteTexture(x.front.tex))},wake:Te,light:(o,d)=>{o.button===!0||d?.press?Dt(o,void 0,void 0,void 0,d?.on,d?.press===!0&&o.button!==!0,d?.brief):Dt(o,void 0,void 0,d?.on??ne(o)??void 0,void 0,!1,d?.brief)},lit:o=>(nt.get(o)?.glow.x??0)>.004||(Fe.get(o)?.glow.x??0)>.004,drive:o=>(nr.add(o),Pe?Sr():Te(),()=>{nr.delete(o)}),resolveColor:Ut}}var On;function Hn(){return typeof window>"u"?null:(On===void 0&&(On=os()),On)}var $n=Ra(require("react")),jr=$n.default.Fragment;function Me(t,e,r){let l=e?r!==void 0?{...e,key:r}:e:r!==void 0?{key:r}:null;return $n.default.createElement(t,l)}function vr(t,e,r){if(e&&Array.isArray(e.children)){let{children:l,...s}=e,i=r!==void 0?{...s,key:r}:s;return $n.default.createElement(t,i,...l)}return Me(t,e,r)}var eo=1.08,ss=1.04,to=.08,is=6,ls=.25,ro=new WeakMap;var no=.16,ao=.15,Un={x:24,y:20},yn={amount:.5,in:30,out:5,even:4,back:12},Wn={after:120,apart:50},oo=0,so=0;function ds(t,e){let r=()=>{let l=Math.max(oo,so+Wn.after)-performance.now();if(l>0)return t(window.setTimeout(r,l));oo=performance.now()+Wn.apart,t(0),e()};t(window.setTimeout(r,Wn.after))}var ca=24,ua=128,cs=`
${Za}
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
`;function ha(t,e){if(Object.is(t,e))return!0;if(Array.isArray(t)&&Array.isArray(e))return t.length===e.length&&t.every((s,i)=>ha(s,e[i]));if(!(0,$t.isValidElement)(t)||!(0,$t.isValidElement)(e)||t.type!==e.type||t.key!==e.key)return!1;let r=t.props,l=e.props;for(let s of new Set([...Object.keys(r),...Object.keys(l)])){let i=r[s],c=l[s];if(s==="children"){if(!ha(i,c))return!1}else if((s==="icon"||(i===null||typeof i!="object")&&typeof i!="function"||(c===null||typeof c!="object")&&typeof c!="function")&&!Object.is(i,c)&&!(typeof i=="function"&&typeof c=="function"))return!1}return!0}function _n({children:t}){let[e,r]=(0,$t.useState)({look:t,turn:0}),l=Array.isArray(t);if(!l&&!ha(e.look,t)&&r({look:t,turn:e.turn+1}),l)return Me(jr,{children:t.map((s,i)=>Me(_n,{children:s},i))});if(e.turn===0||t===null||t===void 0||typeof t=="boolean")return Me(jr,{children:t});if(typeof t=="string"||typeof t=="number"){let s=String(t);return vr(jr,{children:[Me("span",{"aria-hidden":!0,children:Array.from(s,(i,c)=>Me("span",{"data-glass-letter":"",style:{"--glass-c":c},children:i},c))},e.turn),Me("span",{className:"sr-only",children:s})]})}return Me("span",{"data-glass-in":"",style:{display:"inline-flex"},children:t},e.turn)}function fa(){return Me("style",{href:"liquid-glass",precedence:"default",children:cs})}function on({material:t="clear",droplet:e="none",tint:r=.6,blur:l=0,backdrop:s,live:i=!1,slack:c=0,except:m,trigger:k,disabled:v=!1,swell:p=!0,pulse:u,pulseHold:y,pull:S=!0,restHeight:N,optics:O}){let X=(0,$t.useRef)(null),V=(0,$t.useRef)(e);V.current=e;let z=Math.max(0,typeof c=="number"?c:c.x??0),R=Math.max(0,typeof c=="number"?c:c.y??0),Q=typeof c=="object"&&!!c.fixedWidth,F=(0,$t.useRef)({tint:r,blur:l,optics:O,restHeight:N});F.current={tint:r,blur:l,optics:O,restHeight:N};let _=(0,$t.useRef)(null);(0,$t.useEffect)(()=>_.current?.(),[e,r,l,O,N]);let $=(0,$t.useRef)(null),se=(0,$t.useRef)(y);se.current=y;let P=(0,$t.useRef)(null),Oe=(0,$t.useRef)(e);(0,$t.useEffect)(()=>{let C=Oe.current;Oe.current=e,C!==e&&C!=="none"&&e!=="none"&&P.current?.()},[e]);let b=(0,$t.useRef)(u);return(0,$t.useEffect)(()=>{Object.is(b.current,u)||(b.current=u,$.current?.())},[u]),(0,$t.useEffect)(()=>{let C=X.current,L=C?.parentElement,U=C?.getContext("2d"),W=v?null:Hn();if(!C||!L||!U||!W)return;let de=t==="clear",q=0,Z=0,H=!1,re=null,Ze=null,Bt=[1,1,1],Ge=[[1,1,1],[1,1,1]],tt=null,ve=1,I=null,Se=!1,T=1,pe=!1,ge=!1,he=!1,Pe=!1,Ee=!1,B={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},Tt={x:0,v:0},ct={x:0,v:0},Ut={x:0,v:0},He={x:1,v:0},we={x:0,v:0},Fe=[],Y=[],ne=(Ne,Vt,at,xt)=>{let It=`${Vt.toFixed(1)}|${at.toFixed(3)}|${xt.toFixed(3)}`;if(Y[Ne]===It)return;Y[Ne]=It;let Et=Fe[Ne].el.style;Et.setProperty("--glass-drop-x",`${Vt.toFixed(1)}px`),Et.setProperty("--glass-drop-size",at.toFixed(3)),Et.setProperty("--glass-drop-out",xt.toFixed(3))},ae=0,me=0,Ae=[],rt=0,qe=0,nt=0,Qe=!1,Dt=()=>{Qe=!1,Pe?(ct.v+=Un.x,Ut.v+=Un.y):nt=no},Ke=0,Jt=0,mt="",Kt="",Ie="",Je=Ne=>{mt!==Ne&&(mt=Ne,Ne?L.style.setProperty("--glass-bend",Ne):L.style.removeProperty("--glass-bend"))},bt=()=>1+2*is/Math.max(q,1),ke={canvas:C,ctx:U,dirty:!0,visible:!1,button:p,pull:S&&p,grow:1,step:(Ne,Vt)=>{if(Vt){Tt.x=ct.x=Ut.x=Tt.v=ct.v=Ut.v=0,we.x=H&&V.current==="apart"?1:0,we.v=0;for(let Te of Ae)Te.x=we.x,Te.v=0;return rt=we.x?0:1,Jt=Pe?1:0,qe=nt=Ke=0,Qe=!1,Je(""),He.x=1,ke.grow=1,T!==1&&(ke.dirty=!0),T=1,!1}let at=qe>0;qe=Math.max(0,qe-Ne);let xt=nt>0;nt=Math.max(0,nt-Ne);let It=Pe||at||xt?1:0,Et=he||p&&ke.held===!0||at,qt=Et?Math.min(eo,bt()):It?Math.min(ss,bt()):1,nr=Ht(Tt,Et?1:0,er.press,Ne),pr=Ht(ct,It,er.hoverX,Ne),ut=Ht(Ut,It,er.hoverY,Ne),xr=Ht(He,qt,er.press,Ne),Yt=V.current==="apart"&&ke.visible&&!he,Sr=Fe.length>0,wt=H?Ht(we,Yt?1:0,Sr?Yt?er.budBody:er.budIn:Yt?er.dropletOut:er.dropletIn,Ne):!1;me=Sr&&Yt?me+Ne:0;for(let Te=0;Te<Fe.length;Te++){let ht=Yt&&me>=Lr.wait+(Te?Lr.lead+(Te-1)*Lr.stagger:0);(Ht(Ae[Te]??={x:0,v:0},ht?1:0,ht?er.budOut:er.budIn,Ne)||Yt&&!ht)&&(wt=!0)}rt=ue(rt+(Yt?-1:1)*Ne*12),Qe&&(Yt||we.x<ao)&&Dt(),Ke=ue(Ke+((at?1:0)-Ke)*Math.min(1,Ne*(at?yn.in:yn.out))),!at&&Ke<.004&&(Ke=0),Jt=ue(Jt+(It-Jt)*Math.min(1,Ne*(It>Jt?yn.even:yn.back)));let Wt=Ke*yn.amount*2*to;Je(Ke?`${(1+Wt*(ct.x-Jt)*Z/Math.max(q,1)).toFixed(4)} ${(1+Wt*(Ut.x-Jt)).toFixed(4)}`:""),ke.grow=He.x;let ar=1-T>.004;return T=ar?T+(1-T)*Math.min(1,Ne*14):1,nr||pr||ut||xr||wt||at||xt||Qe||Ke>0||ar||de&&i&&ke.visible},lens:Ne=>{if(Ne){q=L.offsetWidth,Z=L.offsetHeight;let Le=getComputedStyle(L),yt=xe=>xe.endsWith("%")?Math.min(q,Z)*parseFloat(xe)/100:parseFloat(xe)||0,ce=yt(Le.borderTopLeftRadius);re=ce>=Math.min(q,Z)/2-.5?null:ce;let kt=[ce,yt(Le.borderTopRightRadius),yt(Le.borderBottomRightRadius),yt(Le.borderBottomLeftRadius)];Ze=re!==null&&kt.some(xe=>Math.abs(xe-ce)>.01)?kt:null;let ft=H,Mt=V.current==="none"?[]:[...L.children].filter(xe=>xe.hasAttribute("data-glass-drop"));H=Mt.length>0,Fe=Mt.length>1?Mt.map(xe=>({x:xe.offsetLeft+L.clientLeft+xe.offsetWidth/2-q/2,y:xe.offsetTop+L.clientTop+xe.offsetHeight/2-Z/2,r:xe.offsetWidth/2,el:xe})).sort((xe,Zt)=>xe.x-Zt.x).slice(0,4):[],Y.length=0,ae=Fe.length?Math.max(0,q/2-(Fe[0].x-Fe[0].r-Math.max(0,Fe[1].x-Fe[1].r-Fe[0].x-Fe[0].r))):0,H!==ft&&W.wake();let Rt=W.resolveColor(Gn(L.parentElement));if(Bt=[Rt[0],Rt[1],Rt[2]],de){let xe=F.current.optics,Zt=.2126*Bt[0]+.7152*Bt[1]+.0722*Bt[2],pt=xe?.tintColor||getComputedStyle(L).getPropertyValue("--glass-tint").trim()||(Zt>.5?"":xe?.dark?.tintColor??""),be=pt?W.resolveColor(pt):null,Nt=be?[be[0],be[1],be[2]]:Zt>.5?[1,1,1]:[0,0,0],Re=.2126*Nt[0]+.7152*Nt[1]+.0722*Nt[2]>.5?"light":"dark";L.dataset.glassTone!==Re&&(L.dataset.glassTone=Re),Se=Re==="dark",Ge=[Nt,Nt];let et=Se?{...xe,...xe?.dark}:xe,St=et?.borderColor&&(et.borderAlpha??0)>0?W.resolveColor(et.borderColor):null;tt=St?[[St[0],St[1],St[2]],[St[0],St[1],St[2]]]:null,ve=St?ue((et?.borderAlpha??0)*St[3]):1;let Ye=(et?.outlineAlpha??0)>0?W.resolveColor(et?.outlineColor||"#000000"):null;I=Ye?{color:[Ye[0],Ye[1],Ye[2]],alpha:ue((et?.outlineAlpha??0)*Ye[3])}:null,T=1,ge=!0}else{let xe="glassReady"in L.dataset,Zt=L.style.transition;L.style.transition="none",xe&&delete L.dataset.glassReady;let pt=getComputedStyle(L),be=W.resolveColor(pt.backgroundColor),Nt=pt.borderTopStyle==="solid"&&parseFloat(pt.borderTopWidth)||0,Re=W.resolveColor(pt.borderTopColor),et=pt.backgroundImage!=="none"||pt.borderTopStyle!=="solid"&&pt.borderTopStyle!=="none";xe&&(L.dataset.glassReady="",getComputedStyle(L).backgroundColor),L.style.transition=Zt;let St=Yr(Bt,[be[0],be[1],be[2]],be[3]),Ye=Nt>0&&Re[3]>.02?Yr(St,[Re[0],Re[1],Re[2]],Re[3]):null;pe=et||be[3]<.02&&!Ye;let Pt=ge?Yr(Ge[0],Ge[1],T):St,Hr=ge&&tt?Yr(tt[0],tt[1],T):Ye??St,wr=ge&&(Pt.some((Tr,Ar)=>Math.abs(Tr-St[Ar])>.004)||!!tt!=!!Ye);Ge=[Pt,St],tt=Ye?[Hr,Ye]:null,T=wr?0:1,ge=!0,wr&&W.wake()}}if(q<2||Z<2)return null;if(pe)return Ee&&(Ee=!1,delete L.dataset.glassReady),null;let Vt=ue(Tt.x,-.12,1.15),at=Math.max(.5,He.x),xt=je(1,Math.min(eo,bt()),Vt)/at,It=Z*to/at,Et=Fe.length>0,qt=H?ue(we.x,0,Et?1.2:1.06):0,nr=Et?ae*qt:Z*(1+ls)*qt,pr=Math.max(1,F.current.restHeight??Z),ut=Z/2*xt+It*Ut.x,xr=(q/2-Z/2)*xt+It*je(ct.x-Ut.x,ct.x*.5,zr(0,.15,qt)),Yt=Et?Math.ceil((Fe[Fe.length-1].x-(q/2-ae))*Lr.overshoot)+2:0,Sr=Math.max(q/2*xt+It*ct.x,!Et&&qt>.001?xr+ut:0),wt=ke.pulled?.sx??1,Wt=ke.pulled?.sy??1,ar=wt===1&&Wt===1?0:Math.max(q,Z)<=dt.smallUntil?dt.smallStretchMax:dt.stretchMax,Te=p?Math.ceil(da(Z)/4)+3:0,ht=F.current.optics,Cr=(ht?.shadow??1)>0,dr=(p?34:34*.6)*Math.max(.05,ht?.shadowSoftness??1)*1.5,Pr=((p?22:22*.5)*Math.max(0,ht?.shadowOffset??1)*1.6+dr)/an,ye=Cr&&(ht?.shadowSoftness??1)>1?Math.ceil(pr*dr/an)+8:0,ze=ht?.bendMode!=="bezel"?0:ht.bendDepth===void 0?Math.min(.3*Math.min(q,Z),36):ue(ht.bendDepth)*Math.min(q,Z)/2,cr=ze>0?{depth:ze,bend:(ht?.refraction??2)*.5*ze,zoom:ht?.zoom,split:.2*Math.max(0,ht?.dispersion??.6),shine:ht?.rimShine}:void 0,o=cr&&cr.bend<0?Math.ceil(-cr.bend)+2:0,d=Math.max(8,Math.ceil(Sr*(1+ar)-q/2+2),Te,Yt,ye,o),a=Math.max(10,Math.ceil(ut*(1+ar)-Z/2+2),Te,Math.ceil(ye/3),o),x=Math.max(Cr?Math.round(pr*Math.max(.8,Pr+.08)+4)+(ye?8:0):a,o),h=a+(z>0||R>0?(ca-(Math.ceil(Z)+a+x)%ca)%ca:0),M=z>0&&!Q?(ua-(Math.ceil(q)+2*d)%ua)%ua:0,E=`${d+q/2}px ${h+Z/2}px`,A=wt===1&&Wt===1?"":`${(1/wt).toFixed(6)} ${(1/Wt).toFixed(6)}`;(A!==Kt||A&&E!==Ie)&&(C.style.transformOrigin=Ie=E,C.style.scale=Kt=A);let G=L.getBoundingClientRect(),J=ue(Tt.x),D=pr/an,fe=je(an*.42,62,J),oe=re===null?999:re*(ut/(Z/2)),ee=Ze?Ze.map(Le=>Le*(ut/(Z/2))):void 0,{tint:Be,blur:ot,optics:ie}=F.current,Gt=Math.max(ue(ie?.light??1,0,3),1e-4),zt=Z*.34*Wt*zr(0,.15,qt)*(1-zr(.8,1,qt)),vt=Math.hypot(ut*Wt,nr*xt*wt/2)-ut*Wt,Lt=Et?Fe.flatMap((Le,yt)=>{let ce=Math.min(Ae[yt]?.x??0,1+Lr.overshoot),kt=je(Lr.seed,1,zr(0,Math.min(1,Lr.grown+yt*Lr.grownStep),ce)),ft=je(je(Fe[0].x,Le.x,ue(Lr.from)),Le.x,ce);if(ne(yt,ft-Le.x,kt,ue(ce)),ce<=.001)return[];let Mt=pr*Lr.softness*zr(0,.15,ce)*(1-zr(.8,1,ce));return[{x:ft,y:Le.y,r:Le.r*kt,k:Mt*(1-.6*rt)}]}):void 0;return{left:-d-L.clientLeft,top:-h-L.clientTop,width:q+2*d+M,height:Z+h+x,unit:D,cx:d+q/2,cy:h+Z/2,hx:((q/2-nr/2)*xt+It*ct.x)*wt,hy:ut*Wt,radius:oe,corners:ee,bodyX:-nr/2*xt*wt,droplets:Lt,droplet:!Et&&qt>.001?{x:xr*wt,r:ut*Wt,k:je(zt,Math.min(zt,4*vt),rt)}:void 0,bevel:(re===null?fe:Math.min(fe,oe/D*1.2))*Math.max(.05,ie?.bevel??1),band:re===null||H?void 0:fe*.35*Math.max(.05,ie?.bendDepth??1),shadow:.12*je(.55,1,J)*Math.max(0,ie?.shadow??1)/Gt,shadowSoftness:34*je(.6,1,J)*Math.max(.05,ie?.shadowSoftness??1),shadowOffset:22*je(.5,1,J)*Math.max(0,ie?.shadowOffset??1),shadowFlush:ie?.shadowFlush,strength:Gt,tune:ie&&{rim:ie.rim,rimWidth:ie.rimWidth,fresnel:ie.fresnel,inner:ie.inner,reflection:ie.reflection,caustic:ie.caustic,mirror:ie.mirror,bendCurve:ie.bendCurve,bendDepth:ie.bendDepth,saturation:ie.saturation,frostEdge:ie.frostEdge},color:Yr(Ge[0],Ge[1],T),border:tt?Yr(tt[0],tt[1],T):void 0,borderAlpha:de?ve:void 0,borderWidth:de?ie?.borderWidth:void 0,outline:de&&I?{...I,width:Math.max(0,ie?.outlineWidth??1)}:void 0,surface:Bt,edgeClear:.2,cursorLight:ie?.cursorLight??!0,pointerLight:!0,reflection:de?{height:pr,live:i,paint:(Le,yt)=>{let ce=L.getBoundingClientRect(),kt={left:ce.left+(ce.width-q)/2-d,top:ce.top+(ce.height-Z)/2-h,width:q+2*d+M,height:Z+h+x};In(Le,(s?L.closest(s):null)??document.body,kt,yt,{skip:ft=>ft===L||ft.hasAttribute("data-glass-skip")||!!m&&ft.matches(m),onStale:Ft})}}:void 0,refraction:de?{paint:Le=>{Le.translate(d,h);let yt=Qa(Bt),ce=yt!==B.fill;B.fill=yt,Le.fillStyle=yt,Le.fillRect(-d,-h,q+2*d+M,Z+h+x);let kt=(s?L.closest(s):null)??document.body,ft=L.getBoundingClientRect(),Mt=ft.left+(ft.width-q)/2,Rt=ft.top+(ft.height-Z)/2,xe=Le.canvas,Zt=`${xe.width}:${xe.height}:${Math.round(Mt*2)}:${Math.round(Rt*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,pt=performance.now();B.ctx||(B.ctx=B.canvas.getContext("2d"));let be={left:Mt-d,top:Rt-h,right:Mt+q+d,bottom:Rt+Z+x},Nt=Mt-B.lx+scrollX-B.sx,Re=Rt-B.ly+scrollY-B.sy,et=B.pinned.filter(_t=>{let Ct=_t.getBoundingClientRect();return Ct.width>0&&Ct.height>0&&Ct.right>be.left&&Ct.left<be.right&&Ct.bottom>be.top&&Ct.top<be.bottom}),St=scrollX===B.sx&&scrollY===B.sy?et.every(_t=>B.painted.includes(_t)):B.rigid&&!et.length&&!B.pins.some(_t=>_t.right>Nt-d&&_t.left<Nt+q+d&&_t.bottom>Re-h&&_t.top<Re+Z+x),Ye=!i&&St&&B.size===`${xe.width}:${xe.height}`&&Math.abs(Nt)<.05&&Math.abs(Re)<.05,Pt=Le.getTransform(),Hr=Zt!==B.key,wr=!i&&B.ex+B.ey>0&&St&&Pt.a===B.a&&Pt.d===B.d&&Nt-d>B.box.left-.05&&Re-h>B.box.top-.05&&Nt+q+d<B.box.right+.05&&Re+Z+x<B.box.bottom+.05,Tr=B.scrolled;B.scrolled=!1,B.near!==ke.near&&(B.near=ke.near,B.stale=!0);let Ar=pt-B.at>(i?12:120),Jr=Ye&&Tr,Xt=!!B.ctx&&(B.stale||(wr?ce:Hr&&!Ye||Ar&&!Jr));if(clearTimeout(B.timer),B.timer=0,B.ctx&&Xt){B.stale=!1,B.key=Zt,B.at=pt,B.size=`${xe.width}:${xe.height}`,B.lx=Mt,B.ly=Rt,B.sx=scrollX,B.sy=scrollY;let _t=i?0:z,Ct=i?0:R,Dr=Math.round(_t*Pt.a),Fr=Math.round(Ct*Pt.d);B.ex=Dr,B.ey=Fr,B.a=Pt.a,B.d=Pt.d,B.e=Pt.e,B.f=Pt.f,B.box={left:-d-_t,top:-h-Ct,right:q+d+_t,bottom:Z+x+Ct};let gt={left:be.left-_t,top:be.top-Ct,right:be.right+_t,bottom:be.bottom+Ct};(B.canvas.width!==xe.width+2*Dr||B.canvas.height!==xe.height+2*Fr)&&(B.canvas.width=xe.width+2*Dr,B.canvas.height=xe.height+2*Fr);let j=B.ctx;j.setTransform(1,0,0,1,0,0),j.clearRect(0,0,B.canvas.width,B.canvas.height),j.setTransform(Pt.a,Pt.b,Pt.c,Pt.d,Pt.e+Dr,Pt.f+Fr);let At={pinned:[],touched:!1,loose:!1};ia(j,kt,{origin:{left:Mt,top:Rt},region:gt,pinnedIn:be,skip:it=>it===L||it.hasAttribute("data-glass-skip")||!!ke.near?.includes(it)||!!m&&it.matches(m),onStale:()=>{B.stale=!0,ke.dirty=!0,W.wake()},found:At}),B.pinned=At.pinned,B.rigid=!At.loose,B.painted=[],B.pins=[];for(let it of At.touched?At.pinned:[]){let lt=it.getBoundingClientRect();lt.width>0&&lt.height>0&&lt.right>be.left&&lt.left<be.right&&lt.bottom>be.top&&lt.top<be.bottom&&(B.painted.push(it),B.pins.push({left:lt.left-Mt,top:lt.top-Rt,right:lt.right-Mt,bottom:lt.bottom-Rt}))}}Le.save(),Le.setTransform(1,0,0,1,0,0);let We=wr&&!Xt,st=We?-Math.round(B.ex+B.a*Nt+B.e-Pt.e):-B.ex,or=We?-Math.round(B.ey+B.d*Re+B.f-Pt.f):-B.ey;Le.drawImage(B.canvas,st,or),Le.restore(),(We?!Ye||!Tr&&pt-B.at>Wn.after:Jr&&Ar&&!Xt)&&ds(_t=>B.timer=_t,()=>{B.stale=!0,ke.repaint=!0,W.wake()});let sr=`${xe.width}:${xe.height}:${st}:${or}`,Br=sr!==B.read;return B.read=sr,We&&Br&&(so=pt),Xt||ce||Br},refract:je(44,37,J)*Math.max(0,ie?.refraction??1),magnify:Math.max(0,ie?.magnify??0),dispersion:Math.max(0,ie?.dispersion??.12),blurCenter:Math.max(0,ie?.clearBlur??.35),blurEdge:Math.max(0,ie?.clearBlurEdge??2.2),frost:ue(Se?ie?.dark?.tint??Be:Be),blur:ot,blurMix:ie?.frostMix,radial:ie?.bendMode==="radial"?.065*Math.max(0,ie?.refraction??1):void 0,bezel:cr}:void 0,screenX:G.left+G.width/2,screenY:G.top+G.height/2,scale:G.width/Math.max(q*wt,.001)}},drawn:()=>{Ee||(Ee=!0,L.dataset.glassReady="")},lost:()=>{delete L.dataset.glassReady,ke.grow=1}},$e=()=>L.matches(":disabled, [aria-disabled='true']"),Ft=()=>{ke.dirty=!0,W.wake()};_.current=Ft,P.current=()=>{!p||L.matches(":disabled")||(H&&V.current==="merged"&&we.x>=ao?Qe=!0:Dt(),Ft())},$.current=()=>{!p||L.matches(":disabled")||(Pe&&(ct.v+=Un.x,Ut.v+=Un.y),qe=Math.max(0,se.current??no),W.light(ke),Ft())},ro.set(L,()=>{W.light(ke),Ft()});let Rr=()=>ro.delete(L),Xr=()=>{!p||$e()||(he=!0,W.wake())},lr=()=>{he=!1,W.wake()},Gr=Ne=>{!p||Ne.pointerType!=="mouse"||$e()||(Pe=!0,Ft())},br=()=>{he=!1,Pe=!1,Ft()},Ce=(k?L.closest(k):null)??L;Ce!==L&&(ke.pressArea=Ce),Ce.addEventListener("pointerdown",Xr),Ce.addEventListener("pointerup",lr),Ce.addEventListener("pointercancel",lr),Ce.addEventListener("pointerenter",Gr),Ce.addEventListener("pointerleave",br);let rr=new IntersectionObserver(([Ne])=>{ke.visible=Ne.isIntersecting,Ft()});rr.observe(L);let fr=new ResizeObserver(Ft);fr.observe(L),L.addEventListener("glass-measure",Ft);let Vr=new MutationObserver(Ft);Vr.observe(L,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Nr=Ne=>{let Vt=Ne.target instanceof Element?Ne.target:null;if(!Vt)B.scrolled=!0;else if(Vt.contains(L))B.stale=!0;else{let at=Vt.getBoundingClientRect(),xt=C.getBoundingClientRect();if(!(at.right>xt.left&&at.left<xt.right&&at.bottom>xt.top&&at.top<xt.bottom))return}ke.repaint=!0,W.wake()};return de&&addEventListener("scroll",Nr,{passive:!0,capture:!0}),W.add(ke),()=>{W.remove(ke),clearTimeout(B.timer),U.clearRect(0,0,C.width,C.height),rr.disconnect(),fr.disconnect(),L.removeEventListener("glass-measure",Ft),Vr.disconnect(),removeEventListener("scroll",Nr,{capture:!0}),Ce.removeEventListener("pointerdown",Xr),Ce.removeEventListener("pointerup",lr),Ce.removeEventListener("pointercancel",lr),Ce.removeEventListener("pointerenter",Gr),Ce.removeEventListener("pointerleave",br),delete L.dataset.glassReady,delete L.dataset.glassTone,L.style.removeProperty("--glass-bend");for(let Ne of Fe)for(let Vt of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])Ne.el.style.removeProperty(Vt);C.style.scale="",_.current=null,$.current=null,P.current=null,Rr()}},[t,s,i,z,R,Q,m,k,v,p,S]),vr(jr,{children:[Me(fa,{}),Me("canvas",{ref:X,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var sn=require("react");var pa=80,Xn=pa*1.35/120,us=.12,hs=.35,fs=100,ps=80;function io(t,e,r){let l=getComputedStyle(t).borderTopLeftRadius;return l.endsWith("%")?Math.min(e,r)*parseFloat(l)/100:parseFloat(l)||0}var lo=new WeakMap;function co(t,e,r,l,s,i,c,m){let k=lo.get(e);k||lo.set(e,k=new Map);let v=k.get(r);if(!v){let p=e.cloneNode(!0);p.removeAttribute("class"),p.setAttribute("xmlns","http://www.w3.org/2000/svg"),p.setAttribute("width",String(i)),p.setAttribute("height",String(c)),p.style.color=r,v=new Image,v.onload=m,v.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(p))}`,k.set(r,v)}v.complete&&v.naturalWidth&&t.drawImage(v,l,s,i,c)}var uo=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function gs(t,e,r,l,s,i){let c=r.getBoundingClientRect(),m;try{m=Intl.getCanonicalLocales(document.documentElement.lang)[0]}catch{}let k=v=>{if(v instanceof HTMLCanvasElement||v.hasAttribute("data-glass-highlight"))return;let p=getComputedStyle(v);if(p.display==="none"||p.visibility==="hidden")return;let u=v.getBoundingClientRect(),y=u.left-c.left,S=u.top-c.top;if(v instanceof SVGSVGElement){if(u.width<1||u.height<1)return;co(t,v,s(p.color),y,S,u.width,u.height,i),co(e,v,l,y,S,u.width,u.height,i);return}if(p.display!=="contents"&&u.width>1&&u.height>1){let N=Math.min(parseFloat(p.borderTopLeftRadius)||0,u.width/2,u.height/2);uo(p.backgroundColor)&&(t.beginPath(),t.roundRect(y,S,u.width,u.height,N),t.fillStyle=p.backgroundColor,t.fill());let O=parseFloat(p.borderTopWidth)||0;O>0&&p.borderTopStyle!=="none"&&uo(p.borderTopColor)&&(t.beginPath(),t.roundRect(y+O/2,S+O/2,u.width-O,u.height-O,Math.max(0,N-O/2)),t.lineWidth=O,t.strokeStyle=p.borderTopColor,t.stroke())}for(let N of v.childNodes)if(N instanceof Element)k(N);else if(N.nodeType===Node.TEXT_NODE&&N.textContent?.trim()){let O=document.createRange();O.selectNodeContents(N);let X=O.getBoundingClientRect();if(X.width<1)continue;let V=N.textContent.trim(),z=p.textTransform==="uppercase"?V.toLocaleUpperCase(m):p.textTransform==="lowercase"?V.toLocaleLowerCase(m):V;for(let[R,Q]of[[t,s(p.color)],[e,l]]){R.font=`${p.fontStyle} ${p.fontWeight} ${p.fontSize} ${p.fontFamily}`,R.letterSpacing=p.letterSpacing==="normal"?"0px":p.letterSpacing,R.textAlign="left",R.textBaseline="alphabetic";let F=R.measureText(z);R.fillStyle=Q,R.fillText(z,X.left-c.left,X.top-c.top+(X.height-F.fontBoundingBoxAscent-F.fontBoundingBoxDescent)/2+F.fontBoundingBoxAscent)}}};k(r)}function ho({value:t,disabled:e=!1}){let r=(0,sn.useRef)(null),l=(0,sn.useRef)(null);return(0,sn.useEffect)(()=>{let s=r.current,i=s?.parentElement,c=s?.getContext("2d"),m=e?null:Hn();if(!s||!i||!c||!m)return;let k=window.matchMedia("(prefers-reduced-motion: reduce)"),v=null,p=!1,u=!1,y=-1,S=!1,N=null,O=null,X=!1,V=!1,z=0,R=0,Q=null,F=[0,0,0],_=[1,1,1],$="white",se=[1,1,1],P=Y=>{let[ne,ae,me]=Y.map(Ae=>Ae<=.04045?Ae/12.92:((Ae+.055)/1.055)**2.4);return .2126*ne+.7152*ae+.0722*me},Oe=Y=>{let ne=m.resolveColor(Y),ae=P([0,1,2].map(Ae=>je(se[Ae],ne[Ae],ne[3]))),me=P(se);return(Math.max(ae,me)+.05)/(Math.min(ae,me)+.05)},b=Y=>Oe($)>=Oe(Y)?$:Y,C={x:0,v:0},L={x:0,v:0},U={x:0,v:0},W={x:0,v:0},de={x:0,v:0},q={x:0,v:0},Z={x:1,v:0},H=Y=>{C.x=Y.x,L.x=Y.y,U.x=Y.w,W.x=Y.h,de.x=Y.r??Math.min(Y.w,Y.h)/2,C.v=L.v=U.v=W.v=de.v=0},re=()=>[...i.querySelectorAll('[role="radio"], [role="tab"]')].map(Y=>{let ne=i.getBoundingClientRect(),ae=Y.getBoundingClientRect();return{el:Y,x:ae.left-ne.left+ae.width/2,y:ae.top-ne.top+ae.height/2,w:ae.width,h:ae.height}}),Ze=(Y,ne)=>{let ae=null,me=1/0;for(let Ae of re()){let rt=Math.abs(Ae.x-Y)+Math.abs(Ae.y-ne)*4;rt<me&&(me=rt,ae=Ae)}return ae},Bt=()=>{p=!1,q.x=q.v=0,X=V=!1,Z.x=1,Z.v=0,Q?.cancel(),Q=null,v&&H(v),delete i.dataset.glassMoving,delete i.dataset.glassTraveling,ve.dirty=!0,setTimeout(()=>{let Y=i.querySelector("[data-glass-highlight]")?.parentElement;!p&&Y&&($=getComputedStyle(Y).color)},400)},Ge=!1,tt=()=>{p||!v||(H(v),p=!0)},ve={canvas:s,ctx:c,dirty:!1,visible:!1,step:(Y,ne)=>{if(!p||!v)return!1;if(ne)return Bt(),!1;let ae=v;if(N!==null){let Ie=re(),Je=Ze(N,O??L.x);if(Je&&Ie.length){let bt=Ie.map(ke=>ke.x);ae={x:ue(N,Math.min(...bt),Math.max(...bt)),y:Je.y,w:Je.w,h:Je.h,r:v.r}}}else X&&(ae={x:C.x,y:L.x,w:U.x,h:W.x,r:v.r});let me=N!==null?er.drag:er.slide,Ae=Ht(C,ae.x,me,Y),rt=Ht(L,ae.y,me,Y),qe=Ht(U,ae.w,me,Y),nt=Ht(W,ae.h,me,Y),Qe=ae.r!==null&&Ht(de,ae.r,me,Y),Dt=N===null&&Math.hypot(C.x-ae.x,L.x-ae.y)>v.w*.06;Ge&&!Dt&&!u&&!X&&!V&&m.light(ve,{brief:!0}),Ge=Dt;let Ke=u||Dt||X;!Ke||V?delete i.dataset.glassTraveling:"glassMoving"in i.dataset&&(i.dataset.glassTraveling="");let Jt=Ht(q,Ke?1:0,er.press,Y),mt=Ht(Z,V?0:1,er.press,Y);if(V&&Z.x<.02)return Bt(),!1;let Kt=Ae||rt||qe||nt||Jt||Qe||mt;return!Kt&&!u&&!X&&!m.lit(ve)&&Bt(),Kt},lens:()=>{if(!p||!v)return null;let Y=ue(Z.x,0,1.15);if(Y<.02)return null;let ne=ue(q.x,-.12,1.15),ae=ue(q.x),me=1-ae,Ae=16,rt=Math.max(v.h,W.x),qe=Math.round(rt*.3+6),nt=Math.round(rt*1.1+8),Qe=i.getBoundingClientRect(),Dt=W.x/pa*Y,Ke=1+hs*ne,Jt=U.x/2*(1+us*ne)*Y,mt=W.x/2*Ke*Y,Kt=je(pa*.42,62*Xn,ae),Ie=v.r===null,Je=Ie?999:Math.min(de.x*Ke*Y,Jt,mt);return{left:-Ae,top:-qe,width:i.offsetWidth+2*Ae,height:i.offsetHeight+qe+nt,unit:Dt,cx:Ae+C.x,cy:qe+L.x,hx:Jt,hy:mt,radius:Je,bodyX:0,bevel:Ie?Kt:Math.min(Kt,Je/Dt*1.2),band:Ie?void 0:Kt*.35,shadow:.12*je(.55,1,ae),shadowSoftness:34*Xn*je(.6,1,ae),shadowOffset:22*Xn*je(.5,1,ae),strength:ae,color:F,surface:_,edgeClear:0,refraction:{paint:(bt,ke)=>{bt.translate(Ae,qe),ke.translate(Ae,qe),gs(bt,ke,i,$,b,()=>{ve.dirty=!0,m.wake()})},refract:je(6,37,ae)*Xn*je(.06,1,ae),magnify:.12*ae,dispersion:.12*ae,blurCenter:je(.35,4,me),blurEdge:je(2.2,4,me),frost:me},cursorLight:!0,pointerLight:!0,reflection:{height:rt,paint:(bt,ke)=>{In(bt,document.body,{left:Qe.left-Ae,top:Qe.top-qe,width:i.offsetWidth+2*Ae,height:i.offsetHeight+qe+nt},ke,{skip:$e=>$e===s||$e.hasAttribute("data-glass-skip"),onStale:()=>{ve.dirty=!0,m.wake()}})}},screenX:Qe.left+C.x,screenY:Qe.top+L.x}},drawn:()=>{!p||"glassMoving"in i.dataset||(i.dataset.glassMoving="",i.dataset.glassTraveling="")},lost:()=>{clearTimeout(z),clearTimeout(R),u=!1,y=-1,N=O=null,Bt()}},I=()=>{let Y=i.querySelector("[data-glass-highlight]"),ne=Y?.parentElement;if(!Y||!ne)return null;let ae=i.getBoundingClientRect(),me=ne.getBoundingClientRect();if(me.width<2||me.height<2)return null;let Ae=m.resolveColor(getComputedStyle(Y).backgroundColor);F=[Ae[0],Ae[1],Ae[2]];let rt=m.resolveColor(Gn(i.parentElement));_=[rt[0],rt[1],rt[2]];let qe=m.resolveColor(getComputedStyle(i).backgroundColor);se=[je(rt[0],qe[0],qe[3]),je(rt[1],qe[1],qe[3]),je(rt[2],qe[2],qe[3])];let nt=getComputedStyle(ne);p||($=nt.color);let Qe=io(Y,me.width,me.height);(nt.overflowX!=="visible"||nt.overflowY!=="visible")&&(Qe=Math.max(Qe,io(ne,me.width,me.height)));let Dt=me.width,Ke=me.height;return{x:me.left-ae.left+Dt/2,y:me.top-ae.top+Ke/2,w:Dt,h:Ke,r:Qe>=Math.min(Dt,Ke)/2-.5?null:Qe}},Se=Y=>{let ne=$,ae=v,me=I();if(!(me&&ae&&Math.abs(me.x-ae.x)<.5&&Math.abs(me.y-ae.y)<.5&&Math.abs(me.w-ae.w)<.5&&Math.abs(me.h-ae.h)<.5&&me.r===ae.r)){if(X&&(X=V=!1,clearTimeout(R),Q?.cancel(),Q=null),!Y||S||!me||!ae||!ve.visible||k.matches){v=me,p&&!u&&Bt();return}$=ne,tt(),v=me,m.wake()}};l.current=Se,Se(!1);let T=0,pe=0,ge=!1,he=Y=>Y.clientX-i.getBoundingClientRect().left,Pe=()=>{if(z=0,!u||p||!v||!ve.visible)return;let Y=N??T,ne=Ze(Y,pe);if(!ne)return;let ae=re().map(Ae=>Ae.x);H({x:ue(Y,Math.min(...ae),Math.max(...ae)),y:ne.y,w:ne.w,h:ne.h,r:v.r}),Z.x=Z.v=0,q.x=1,q.v=0,X=p=!0,N=Y,O=pe;let me=i.querySelector("[data-glass-highlight]");Q=me?.animate([{opacity:getComputedStyle(me).opacity},{opacity:0}],{duration:140,easing:"ease-out",fill:"both"})??null,m.wake()},Ee=()=>{R=0,!(!X||u)&&(V=!0,Q?.reverse(),m.wake())},B=Y=>{if(Y.pointerId!==y)return;let ne=he(Y);!ge&&Math.abs(ne-T)<4||(ge=!0,N=ne,z&&(clearTimeout(z),Pe()),m.wake())},Tt=Y=>{if(Y.pointerId===y){if(y=-1,removeEventListener("pointermove",B),removeEventListener("pointerup",Tt),removeEventListener("pointercancel",Tt),clearTimeout(z),z=0,u=!1,ge&&N!==null&&Y.type==="pointerup"){let ne=Ze(N,O??L.x);ne&&!ne.el.querySelector("[data-glass-highlight]")?(ne.el.dispatchEvent(new MouseEvent("mousedown",{bubbles:!0,cancelable:!0,button:0})),ne.el.click()):X=!1}X&&(Y.type==="pointercancel"?Ee():R=window.setTimeout(Ee,ps)),N=O=null,m.wake()}},ct=Y=>{if(S=!1,Y.button!==0||y!==-1||k.matches||!v||!ve.visible)return;let ne=Y.target instanceof Element?Y.target.closest('[role="radio"], [role="tab"]'):null;if(!ne)return;clearTimeout(z),clearTimeout(R),V&&Bt(),u=!0,y=Y.pointerId,ge=!1,T=he(Y),pe=Y.clientY-i.getBoundingClientRect().top,!p&&!ne.querySelector("[data-glass-highlight]")&&!ne.matches(':disabled, [aria-disabled="true"], [data-disabled]')?z=window.setTimeout(Pe,fs):tt(),addEventListener("pointermove",B),addEventListener("pointerup",Tt),addEventListener("pointercancel",Tt),m.wake()},Ut=()=>{S=!0};i.addEventListener("pointerdown",ct),i.addEventListener("keydown",Ut,{capture:!0});let He=i.style.touchAction;i.style.touchAction="pan-y";let we=new IntersectionObserver(([Y])=>{ve.visible=Y.isIntersecting});we.observe(i);let Fe=new ResizeObserver(()=>{p||Se(!1)});return Fe.observe(i),m.add(ve),()=>{m.remove(ve),c.clearRect(0,0,s.width,s.height),we.disconnect(),Fe.disconnect(),i.removeEventListener("pointerdown",ct),i.removeEventListener("keydown",Ut,{capture:!0}),removeEventListener("pointermove",B),removeEventListener("pointerup",Tt),removeEventListener("pointercancel",Tt),clearTimeout(z),clearTimeout(R),Q?.cancel(),i.style.touchAction=He,l.current=null,delete i.dataset.glassMoving,delete i.dataset.glassTraveling}},[e]),(0,sn.useEffect)(()=>{l.current?.(!0)},[t]),vr(jr,{children:[Me(fa,{}),Me("canvas",{ref:r,"aria-hidden":!0,style:{position:"absolute",zIndex:30,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}function kn(t,e,r,l,s,i){let c=Math.max(0,Math.min(i,l/2,s/2));t.beginPath(),t.roundRect(e,r,Math.max(l,0),Math.max(s,0),c)}function fo(t,e){let{x:r,y:l,length:s,height:i,fillEnd:c}=e;kn(t,r,l-i/2,s,i,i/2),t.fillStyle=e.track,t.fill();let m=Math.max(r+i,c);c<=r||(e.fillOpacity??1)<=0||(t.save(),t.globalAlpha=e.fillOpacity??1,kn(t,r,l-i/2,m-r,i,i/2),t.fillStyle=e.accent,t.fill(),t.restore())}function ga(t,e){return{...t,refraction:t.refraction*e,restRefraction:t.restRefraction*e,bevelWidth:t.bevelWidth*e,shadowSoftness:t.shadowSoftness*e,shadowOffset:t.shadowOffset*e}}function ln(t,e,r,l,s){let i=t.x-e;if(l>.9995){let m=t.v+r*i,k=Math.exp(-r*s);t.x=e+(i+m*s)*k,t.v=(t.v-r*m*s)*k}else{let m=r*Math.sqrt(1-l*l),k=(t.v+l*r*i)/m,v=Math.exp(-l*r*s),p=Math.cos(m*s),u=Math.sin(m*s),y=(i*p+k*u)*v;t.x=e+y,t.v=v*m*(k*p-i*u)-l*r*y}let c=Math.abs(t.x-e)<5e-4*Math.max(1,Math.abs(e))&&Math.abs(t.v)<.005;return c&&(t.x=e,t.v=0),!c}var Mn={omega:16,zeta:.6};var yr=(t,e,r)=>t+(e-t)*r,Sn=t=>Math.max(0,Math.min(1,t)),Vn={refraction:37,restRefraction:6,bevelWidth:62,cornerRadius:126,magnification:0,dispersion:.12,blurCenter:.35,blurEdge:2.2,frostBlur:4,rimIntensity:.55,topReflection:.3,innerShading:.1,causticStrength:.08,shadowOpacity:.12,shadowSoftness:34,shadowOffset:22};function ma(t,e,r,l,s=Vn){let i=Math.max(-.12,Math.min(1.15,t)),c=Sn(t),m=yr(e.w/2,r.w/2,i),k=yr(e.h/2,r.h/2,i),v=l*(1-c),p=1-v;return{hx:m,hy:k,radius:Math.min(yr(e.h/2,s.cornerRadius,c),Math.min(m,k)-1),bevel:Math.max(yr(e.h*.42,s.bevelWidth,c),2),refract:yr(s.restRefraction,s.refraction,c)*yr(.06,1,p),mag:s.magnification*c,disp:s.dispersion*p,blurCenter:yr(s.blurCenter,s.frostBlur,v),blurEdge:yr(s.blurEdge,s.frostBlur,v),frost:v,rim:s.rimIntensity*yr(.04,1,p),caustic:s.causticStrength*p,inner:s.innerShading*p,topRefl:s.topReflection*p,shadowOpacity:s.shadowOpacity*yr(.55,1,c)*p,shadowSoftness:s.shadowSoftness*yr(.6,1,c),shadowOffset:s.shadowOffset*yr(.5,1,c)}}var Or=require("react");var po={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}};function go(t){let e=t.replace("#",""),r=parseInt(e.length===3?e.replace(/./g,"$&$&"):e.slice(0,6),16);return[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255]}var ms=2.27;function bs(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var xs=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),ws=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,vs=`#version 300 es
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
`,mo=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function bo(){let t=document.createElement("canvas");return t.width=2,t.height=2,t}function xo(t){let e=t.closest("[data-theme]")?.getAttribute("data-theme");return e?e==="dark"?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function ba(t,e){let[r,l,s]=go(e);t[0]=r,t[1]=l,t[2]=s}async function ys(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)throw new Error("WebGL2 is not available");let r=e,l=0,s=0,i,c=new Float32Array(0),m=!1;function k(){let b=(q,Z)=>{let H=r.createShader(q);return r.shaderSource(H,Z),r.compileShader(H),H},C=b(r.VERTEX_SHADER,ws),L=b(r.FRAGMENT_SHADER,vs),U=r.createProgram();if(r.attachShader(U,C),r.attachShader(U,L),r.bindAttribLocation(U,0,"aPos"),r.bindAttribLocation(U,1,"aUv"),r.linkProgram(U),!r.getProgramParameter(U,r.LINK_STATUS)){if(r.isContextLost())return!1;for(let q of[C,L])r.getShaderParameter(q,r.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",r.getShaderInfoLog(q));throw new Error("The glass shader did not link")}r.useProgram(U),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,xs,r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,16,0),r.enableVertexAttribArray(1),r.vertexAttribPointer(1,2,r.FLOAT,!1,16,8);let W=r.getUniformBlockIndex(U,"Lens");r.uniformBlockBinding(U,W,0);let de=r.getActiveUniforms(U,r.getUniformIndices(U,[...mo]),r.UNIFORM_OFFSET);return i=Object.fromEntries(mo.map((q,Z)=>[q,de[Z]/4])),c=new Float32Array(r.getActiveUniformBlockParameter(U,W,r.UNIFORM_BLOCK_DATA_SIZE)/4),r.bindBufferBase(r.UNIFORM_BUFFER,0,r.createBuffer()),r.bufferData(r.UNIFORM_BUFFER,c.byteLength,r.DYNAMIC_DRAW),r.uniform1i(r.getUniformLocation(U,"uBack"),0),r.uniform1i(r.getUniformLocation(U,"uFront"),1),r.disable(r.BLEND),r.disable(r.DEPTH_TEST),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.NONE),!0}m=k();function v(b,C,L,U){return r.activeTexture(r.TEXTURE0+C),b?r.bindTexture(r.TEXTURE_2D,b):(b=r.createTexture(),r.bindTexture(r.TEXTURE_2D,b),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,U?r.LINEAR_MIPMAP_LINEAR:r.LINEAR)),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,r.RGBA,r.UNSIGNED_BYTE,L),U&&r.generateMipmap(r.TEXTURE_2D),b}let p=new Set,u=window.matchMedia("(prefers-reduced-motion: reduce)"),y=0,S=()=>{y||(y=requestAnimationFrame(Oe))};t.addEventListener("webglcontextlost",b=>{b.preventDefault(),m=!1}),t.addEventListener("webglcontextrestored",()=>{for(let b of p)b.bgTex=b.fgTex=null,b.dirty=!0;l=t.width,s=t.height,m=k(),S()});let N=new IntersectionObserver(b=>{for(let C of b)for(let L of p)L.canvas===C.target&&(L.visible=C.isIntersecting,L.visible&&(L.dirty=!0));S()}),O=()=>{p.forEach(b=>b.dirty=!0),S()};new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(O).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});function X(b,C){let L=Math.min(window.devicePixelRatio||1,2),U=Math.max(2,Math.round(C.width*L)),W=Math.max(2,Math.round(C.height*L));if(!(U===b.devW&&W===b.devH&&L===b.dpr)){b.devW=U,b.devH=W,b.dpr=L,b.canvas.width=U,b.canvas.height=W;for(let de of[b.bgCanvas,b.fgCanvas])de.width=U,de.height=W}}let V={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener("pointermove",b=>{V.x=b.clientX,V.y=b.clientY,V.active=!0,V.moved=!0,S()},{passive:!0}),window.addEventListener("scroll",()=>{V.moved=!0,S()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{V.active=!1,V.moved=!0,S()});for(let b of["pointerdown","pointerup","pointercancel","pointerout"])window.addEventListener(b,S,{passive:!0,capture:!0});let z={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",b=>{!Ue.on||b.pointerId!==z.id||(z.x=b.clientX,z.y=b.clientY,z.over=b.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",b=>{!Ue.on||b.button!==0||vn.has(b)||(z.x=b.clientX,z.y=b.clientY,z.over=b.target,z.id=b.pointerId)},{passive:!0,capture:!0});let R=b=>{if(b.pointerId===z.id){z.id=-1;for(let C of p)C.light.press=!1}};window.addEventListener("pointerup",R,{passive:!0,capture:!0}),window.addEventListener("pointercancel",R,{passive:!0,capture:!0});let Q=b=>{if(b.key!==" "&&b.key!=="Enter")return;let C=b.type==="keydown";if(C&&(!Ue.on||b.repeat))return;let L=document.activeElement;for(let U of p){let W=U.canvas.parentElement,de=C&&!!L&&!!W&&(W.contains(L)||L.contains(W));de&&!U.light.key&&!U.light.press&&(U.light.x=U.light.y=0),U.light.key=de}S()};window.addEventListener("keydown",Q,!0),window.addEventListener("keyup",Q,!0),window.addEventListener("focusout",()=>{for(let b of p)b.light.key=!1;S()},!0);function F(b,C,L,U){let W=b.light,de=b.u.light;if(!Ue.on&&W.glow.x===0&&de[3]===0)return{changed:!1,moving:!1};if(Ue.on&&b.lensHx>0&&z.id!==-1&&!W.press){let ve=b.canvas.getBoundingClientRect(),I=ve.left+b.lensX*C.unit,Se=ve.top+b.lensY*C.unit,T=b.canvas.parentElement;Math.abs(z.x-I)<=b.lensHx*C.unit&&Math.abs(z.y-Se)<=b.lensHy*C.unit&&T&&z.over instanceof Node&&T.contains(z.over)&&!T.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(W.press=!0,W.x=z.x-I,W.y=z.y-Se)}let q=W.press||W.key,Z=Ue.on&&q?Ue.press:0,H=!1;U?(W.glow.x=Z,W.glow.v=0):H=Ht(W.glow,Z,q?{omega:2*Math.PI/Math.max(Ue.rise,.01),zeta:Math.min(1,Math.max(.05,1-Ue.riseBounce))}:{omega:2*Math.PI/Math.max(Ue.fade,.01),zeta:1},L);let re=Math.min(1,Math.max(0,W.glow.x)),Ze=xo(b.canvas)==="dark"?Ue.strengthDark:Ue.strength,Bt=Math.min(Math.max(Ue.sizeMin,Ue.sizeMax),Math.max(Ue.sizeMin,Ue.size*2*Math.max(b.lensHx,b.lensHy)*C.unit)),Ge=re>0?[W.x/C.unit,W.y/C.unit,Bt/C.unit,re*Math.min(1,Math.max(0,Ze))]:[0,0,1,0],tt=Ge[0]!==de[0]||Ge[1]!==de[1]||Ge[2]!==de[2]||Ge[3]!==de[3];if(tt)for(let ve=0;ve<4;ve++)de[ve]=Ge[ve];return{changed:tt,moving:H}}function _(b,C){let L=b.canvas.getBoundingClientRect(),U=V.x-(L.left+b.lensX*C.unit),W=V.y-(L.top+b.lensY*C.unit),q=Math.hypot(U,W)>.5?Math.round(Math.atan2(W,U)*(360/Math.PI)):b.aim,Z=C.cursorLight?V.mix:0,H=Z===b.u.lightMix&&(Z===0||q===b.aim);return q!==b.aim&&(b.aim=q,b.u.lightDir[0]=Math.cos(q*Math.PI/360),b.u.lightDir[1]=Math.sin(q*Math.PI/360)),b.u.lightMix=Z,!H}function $(b){if(!m||!b.bgTex||!b.fgTex)return;(l<b.devW||s<b.devH)&&(l=t.width=Math.max(l,b.devW),s=t.height=Math.max(s,b.devH)),r.viewport(0,s-b.devH,b.devW,b.devH),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,b.bgTex),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,b.fgTex);let C=b.u;c.set(C.size,i.uSize),c[i.uUnit]=C.unit,c[i.uDevicePx]=C.devicePx,c[i.uBlurShift]=C.blurShift,c.set(C.center,i.uCenter),c.set(C.half,i.uHalf),c[i.uRadius]=C.radius,c[i.uBevel]=C.bevel,c[i.uRefract]=C.refract,c[i.uMag]=C.mag,c[i.uDisp]=C.disp,c[i.uBlurC]=C.blurC,c[i.uBlurE]=C.blurE,c[i.uFrost]=C.frost,c[i.uRim]=C.rim,c[i.uCaustic]=C.caustic,c[i.uInner]=C.inner,c[i.uTopRefl]=C.topRefl,c[i.uShOp]=C.shOp,c[i.uShSoft]=C.shSoft,c[i.uShOff]=C.shOff,c.set(C.stretch,i.uStretch),c.set(C.shift,i.uShift),c.set(C.frostCenter,i.uFrostCenter),c.set(C.frostEdge,i.uFrostEdge),c.set(C.surface,i.uSurface),c[i.uLensOn]=C.lensOn,c.set(C.lightDir,i.uLightDir),c[i.uLightMix]=C.lightMix,c.set(C.light,i.uLight),c[i.uFgHide]=C.fgHide,r.bufferSubData(r.UNIFORM_BUFFER,0,c),r.drawArrays(r.TRIANGLES,0,6),b.ctx.clearRect(0,0,b.devW,b.devH),b.ctx.drawImage(t,0,0,b.devW,b.devH,0,0,b.devW,b.devH)}function se(b,C){let L=performance.now(),U=b.spec();X(b,U);let W=xo(b.canvas),de=po[W],q=b.bgCanvas.getContext("2d"),Z=b.fgCanvas.getContext("2d");for(let Ze of[q,Z])Ze.setTransform(1,0,0,1,0,0),Ze.clearRect(0,0,b.devW,b.devH),Ze.setTransform(b.dpr,0,0,b.dpr,0,0);let H=U.draw(q,Z,de,W);m&&(b.bgTex=v(b.bgTex,0,b.bgCanvas,!0),b.fgTex=v(b.fgTex,1,b.fgCanvas,!1));let re=b.u;re.size[0]=b.devW,re.size[1]=b.devH,re.unit=U.unit*b.dpr,re.devicePx=1/(U.unit*b.dpr),re.blurShift=Math.log2(Math.max(U.unit*b.dpr/ms,.001)),re.center[0]=H.x,re.center[1]=H.y,re.half[0]=Math.max(H.hx,.5),re.half[1]=Math.max(H.hy,.5),re.radius=Math.max(0,Math.min(H.radius,Math.min(H.hx,H.hy)-.5)),re.bevel=Math.max(H.bevel,1),re.refract=H.refract,re.mag=H.mag,re.disp=H.disp,re.blurC=H.blurCenter,re.blurE=H.blurEdge,re.frost=H.frost,re.rim=H.rim,re.caustic=H.caustic,re.inner=H.inner,re.topRefl=H.topRefl,re.shOp=H.shadowOpacity,re.shSoft=H.shadowSoftness,re.shOff=H.shadowOffset,re.stretch[0]=H.stretchX,re.stretch[1]=H.stretchY,re.shift[0]=H.shiftX,re.shift[1]=0,ba(re.frostCenter,H.frostCenter??de.frostCenter),ba(re.frostEdge,H.frostEdge??de.frostEdge),(C||!b.surface)&&(b.surface=getComputedStyle(b.canvas).getPropertyValue("--glass-surface").trim()||de.surface),ba(re.surface,b.surface.startsWith("#")?b.surface:de.surface),re.lensOn=H.visible===!1?0:1,re.fgHide=U.fgUnderLens??0,b.lensX=H.x,b.lensY=H.y,b.lensHx=H.visible===!1?0:H.hx*H.stretchX,b.lensHy=H.visible===!1?0:H.hy*H.stretchY,_(b,U),$(b),b.renders++,b.renderMs+=performance.now()-L}let P=0;function Oe(b){y=0;let C=P?Math.min((b-P)/1e3,1/30):1/60;P=b;let L=V.active?1:0,U=V.mix;V.mix=u.matches?L:V.mix+(L-V.mix)*Math.min(1,C*6),Math.abs(V.mix-L)<.002&&(V.mix=L);let W=V.moved||V.mix!==U;V.moved=!1;let de=V.mix!==L;for(let q of p){let Z=q.spec(),H=Z.step?.(C,u.matches)??!1;if(H&&(de=!0),!q.visible)continue;let re=F(q,Z,C,u.matches);if(re.moving&&(de=!0),H||q.dirty||Z.alwaysRender){let Ze=q.dirty;q.dirty=!1,se(q,Ze),Z.alwaysRender&&(de=!0)}else if(W&&q.devW>0){let Ze=q.spec();(Ze.cursorLight&&_(q,Ze)||re.changed)&&$(q)}else re.changed&&q.devW>0&&$(q)}de?y=requestAnimationFrame(Oe):P=0}return S(),{async createView(b,C){let L={canvas:b,ctx:b.getContext("2d",{willReadFrequently:!1}),spec:C,bgCanvas:bo(),fgCanvas:bo(),bgTex:null,fgTex:null,u:bs(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return p.add(L),N.observe(b),X(L,C()),S(),{invalidate:()=>{L.dirty=!0,S()},stats:()=>({renders:L.renders,ms:L.renderMs}),dispose:()=>{p.delete(L),N.unobserve(b),r.deleteTexture(L.bgTex),r.deleteTexture(L.fgTex)}}}}}var wo=null;function vo(){return wo??=ys(),wo}function xa(t){let e=(0,Or.useRef)(null),r=(0,Or.useRef)(t);r.current=t;let l=(0,Or.useRef)(null);(0,Or.useEffect)(()=>{let c=e.current;if(!c)return;let m=!1;return Promise.resolve(vo()).then(k=>k.createView(c,()=>r.current)).then(k=>{m?k.dispose():l.current=k}).catch(k=>console.warn("Liquid glass renderer unavailable",k)),()=>{m=!0,l.current?.dispose(),l.current=null}},[]),(0,Or.useEffect)(()=>{l.current?.invalidate()});let s=(0,Or.useCallback)(()=>l.current?.invalidate(),[]),i=(0,Or.useCallback)(()=>l.current?.stats()??{renders:0,ms:0},[]);return{canvasRef:e,invalidate:s,stats:i}}function ks(t,e){if(!t&&!e)return;let r=t==="dark"?{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24,dark:{tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.24}}:t==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}}:{};return{...r,...e,...r.dark||e?.dark?{dark:{...r.dark,...e?.dark}}:{}}}var Ot=(0,ir.forwardRef)(function({children:e,variant:r="clear",size:l="sm",icon:s,iconPosition:i="start",material:c,tint:m,blur:k,pull:v=!0,swell:p=!0,swap:u=!0,glassDisabled:y=!1,theme:S,optics:N,className:O="",type:X="button",...V},z){let R=c??(r==="tinted"||r==="danger"?"tinted":"clear"),Q=m??(R==="clear"?r==="pill"?.72:.62:void 0),F=k??(R==="clear"?2.5:0),_=(0,ir.useMemo)(()=>ks(S,N),[S,N]),$=s?u?Me(_n,{children:s}):s:null,se=e!=null&&e!==!1?u?Me(_n,{children:e}):e:null;return vr("button",{ref:z,type:X,"data-glass-host":"","data-glass-variant":r,className:`rd-gbtn rd-gbtn-${r} rd-gbtn-${l} ${O}`.trim(),...V,children:[Me(on,{material:R,tint:Q,blur:F,pull:v,swell:p,disabled:y,optics:_},S||"auto"),i==="start"&&$,se,i==="end"&&$]})});function cn({options:t,value:e,onValueChange:r,role:l="radiogroup",size:s="sm",glassDisabled:i=!1,className:c="",fullWidth:m=!1,...k}){let v=(0,ir.useRef)(null),p=y=>{let S=t.filter(R=>!R.disabled);if(S.length===0)return;let N=Math.max(0,S.findIndex(R=>R.value===e)),O=-1;if(y.key==="ArrowRight"||y.key==="ArrowDown"?O=(N+1)%S.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?O=(N-1+S.length)%S.length:y.key==="Home"?O=0:y.key==="End"&&(O=S.length-1),O<0)return;y.preventDefault();let X=S[O];r(X.value);let V=v.current?.querySelectorAll('[data-seg-option="true"]');(V?Array.from(V).find(R=>R.dataset.segValue===X.value):null)?.focus()},u=l==="tablist"?"tab":"radio";return vr("div",{ref:v,role:l,"aria-label":k["aria-label"],"data-glass-host":"",onKeyDown:p,className:`rd-gseg rd-gseg-${s} ${m?"rd-gseg-full":""} ${c}`.trim(),children:[Me(ho,{value:e,disabled:i}),t.map(y=>{let S=y.value===e;return vr("button",{type:"button",role:u,"data-seg-option":"true","data-seg-value":y.value,"aria-selected":u==="tab"?S:void 0,"aria-checked":u==="radio"?S:void 0,tabIndex:S?0:-1,disabled:y.disabled,title:y.title,"aria-label":y["aria-label"],onClick:()=>{y.disabled||r(y.value)},className:`rd-gseg-item ${S?"is-selected":""}`,children:[S&&Me("span",{"aria-hidden":"true","data-glass-highlight":"",className:"rd-gseg-hl"}),vr("span",{className:"rd-gseg-label",children:[y.icon&&Me("span",{className:"rd-gseg-icon",children:y.icon}),Me("span",{children:y.label}),y.count!==void 0&&Me("span",{className:"rd-gseg-count",children:y.count})]})]},y.value)})]})}var wa={outlineColor:"#000000",outlineAlpha:.13,outlineWidth:.85,inner:.25,reflection:.25,caustic:.25,rim:.75,mirror:.25,saturation:2,shadow:1.74,shadowSoftness:4.17,shadowOffset:1.82,shadowFlush:!0};function yo({value:t,onValueChange:e,placeholder:r,clearLabel:l="Clear",start:s,glassDisabled:i=!1,theme:c,className:m="","aria-label":k,onKeyDown:v}){let p=(0,ir.useRef)(null),u=t.length>0,y=(0,ir.useMemo)(()=>c==="dark"?{...wa,tintColor:"#252834",borderColor:"#ffffff",borderAlpha:.22,outlineColor:"#000000",outlineAlpha:.28,dark:{tintColor:"#252834",tint:.7,borderColor:"#ffffff",borderAlpha:.22}}:c==="light"?{...wa,tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08,dark:{tintColor:"#ffffff",tint:.74,borderColor:"#000000",borderAlpha:.08}}:wa,[c]);return vr("div",{"data-glass-host":"",className:`rd-gsearch ${u?"has-value":""} ${m}`.trim(),onClick:S=>{S.target!==p.current&&!S.target?.closest?.("[data-glass-drop]")&&p.current?.focus()},children:[Me(on,{material:"clear",tint:c==="dark"?.7:.74,blur:3.5,swell:!1,pull:!1,droplet:u?"apart":"merged",disabled:i,optics:y},c||"auto"),s&&Me("span",{className:"rd-gsearch-start","aria-hidden":"true",children:s}),Me("input",{ref:p,type:"text",name:"rd-search",role:"searchbox",className:"rd-gsearch-input",value:t,placeholder:r,"aria-label":k||r,onChange:S=>e(S.target.value),onKeyDown:S=>{if(S.key==="Escape"&&u){S.preventDefault(),S.stopPropagation(),e("");return}v?.(S)}}),Me("span",{"aria-hidden":"true",className:"rd-gsearch-spacer",style:{width:u?36:0}}),Me("button",{type:"button","data-glass-drop":"","aria-label":l,"aria-hidden":!u||void 0,tabIndex:u?0:-1,className:`rd-gsearch-drop ${u?"is-out":""}`,onClick:S=>{S.stopPropagation(),e(""),p.current?.focus()},children:Me("span",{"aria-hidden":"true",className:"rd-gsearch-cross",children:Me("svg",{viewBox:"0 0 24 24",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",children:Me("path",{d:"M7 7l10 10M17 7 7 17"})})})})]})}var Mr={w:137,h:60},Kr={w:81,h:51},ko=(Mr.h-Kr.h)/2,mr={x:42,top:34,bottom:84},Ms={sm:20,md:24},va={speed:.11,window:80};function Ss({checked:t,sim:e,unit:r,w:l,h:s,travel:i,color:c}){let{canvasRef:m}=xa({width:(Mr.w+mr.x*2)*r,height:(Mr.h+mr.top+mr.bottom)*r,unit:r,cursorLight:!0,step(k,v){let p=e.current,u=p.dragPos??(t?1:0);if(v)return p.pos={x:u,v:0},p.press={x:p.pressed?1:0,v:0},!1;let y=p.dragPos===null&&Math.abs(p.pos.x-u)>.08,S=p.dragPos!==null?ln(p.pos,u,40,1,k):ln(p.pos,u,15,.7,k),N=ln(p.press,p.pressed||y?1:0,Mn.omega,Mn.zeta,k);return S||N},draw(k,v,p){let u=e.current;fo(k,{x:mr.x*r,y:(mr.top+Mr.h/2)*r,length:l,height:s,fillEnd:(mr.x+Mr.w)*r,track:p.track,accent:c??p.accent,fillOpacity:Sn(u.pos.x)});let y=1.55,S=Kr.h*y/120,N={...ga(Vn,S),refraction:26,cornerRadius:999};return{...ma(u.press.x,Kr,{w:Kr.w*y,h:Kr.h*y},1,N),x:mr.x+ko+Kr.w/2+u.pos.x*i,y:mr.top+Mr.h/2,stretchX:1,stretchY:1,shiftX:0,frostCenter:"#ffffff",frostEdge:"#e9ebef"}}});return Me("canvas",{ref:m,"aria-hidden":"true",className:"rd-gswitch-canvas",style:{left:-mr.x*r,top:-mr.top*r,width:(Mr.w+mr.x*2)*r,height:(Mr.h+mr.top+mr.bottom)*r}})}function un({checked:t,onChange:e,disabled:r=!1,size:l="sm",color:s,glassDisabled:i=!1,"aria-label":c,className:m=""}){let k=Ms[l]/Mr.h,v=Mr.w*k,p=Mr.h*k,u=Mr.w-Kr.w-ko*2,y=(0,ir.useRef)({pos:{x:t?1:0,v:0},press:{x:0,v:0},pressed:!1,dragPos:null}),S=(0,ir.useRef)(null),N=(0,ir.useRef)(!1),O=R=>R.clientX-R.currentTarget.getBoundingClientRect().left,X=R=>{if(!(r||R.button!==0||S.current)){try{R.currentTarget.setPointerCapture(R.pointerId)}catch{}y.current.pressed=!0,S.current={id:R.pointerId,startX:O(R),startPos:t?1:0,moved:!1,trail:[{x:O(R),t:R.timeStamp}]}}},V=R=>{let Q=S.current;if(!Q||R.pointerId!==Q.id)return;for(Q.trail.push({x:O(R),t:R.timeStamp});Q.trail.length>2&&R.timeStamp-Q.trail[0].t>va.window;)Q.trail.shift();let F=O(R)-Q.startX;!Q.moved&&Math.abs(F)<3||(Q.moved=!0,y.current.dragPos=Sn(Q.startPos+F/(u*k)))},z=R=>{let Q=S.current;if(Q&&R.pointerId!==Q.id)return;S.current=null;let F=y.current;if(F.pressed=!1,!Q)return;if(R.type==="pointercancel"){F.dragPos=null;return}let _=Q.trail[0],$=R.timeStamp-_.t,se=$>0&&$<=va.window*2?(O(R)-_.x)/$:0,P=Q.moved?Math.abs(se)>=va.speed?se>0:(F.dragPos??0)>.5:!t;F.dragPos=null,N.current=!0,e(P)};return Me("button",{type:"button",role:"switch","aria-checked":t,"aria-label":c,disabled:r,onPointerDown:X,onPointerMove:V,onPointerUp:z,onPointerCancel:z,onClick:()=>{if(N.current){N.current=!1;return}r||e(!t)},className:`rd-gswitch ${t?"is-on":""} ${i?"is-frosted":""} ${m}`.trim(),style:{width:v,height:p},children:i?Me("span",{"aria-hidden":"true",className:"rd-gswitch-fallback"}):Me(Ss,{checked:t,sim:y,unit:k,w:v,h:p,travel:u,color:s})})}var kr=100,_r={x:28,top:28,bottom:72},dn=1.2,Cs=.55;function Ts({checked:t,box:e,pressedRef:r,color:l}){let s=e/kr,i=(0,ir.useRef)({fill:{x:t?1:0,v:0},press:{x:0,v:0}}),c={width:(kr+_r.x*2)*s,height:(kr+_r.top+_r.bottom)*s},{canvasRef:m}=xa({...c,unit:s,cursorLight:!0,step(k,v){let p=i.current;if(v)return p.fill={x:t?1:0,v:0},p.press={x:r.current?1:0,v:0},!1;let u=ln(p.fill,t?1:0,18,1,k),y=ln(p.press,r.current?1:0,Mn.omega,Mn.zeta,k);return u||y},draw(k,v,p){let u=i.current,y=_r.x*s,S=_r.top*s,N=30,O=N/kr*e;kn(k,y,S,e,e,O),k.fillStyle=p.well,k.fill();let X=Sn(u.fill.x);if(X>0){if(k.save(),k.globalAlpha=X,kn(k,y,S,e,e,O),k.fillStyle=l??p.accent,k.fill(),X>.02){let F=y+e/2,_=S+e/2,$=[[-.27,.02],[-.08,.2],[.29,-.2]].map(([Oe,b])=>[F+Oe*e,_+b*e]),se=Math.hypot($[1][0]-$[0][0],$[1][1]-$[0][1]),P=Math.hypot($[2][0]-$[1][0],$[2][1]-$[1][1]);k.strokeStyle="#ffffff",k.lineWidth=e*.13,k.lineCap="round",k.lineJoin="round",k.setLineDash([se+P,se+P]),k.lineDashOffset=(se+P)*(1-X),k.beginPath(),k.moveTo($[0][0],$[0][1]),k.lineTo($[1][0],$[1][1]),k.lineTo($[2][0],$[2][1]),k.stroke()}k.restore()}let V=1.18,z=ga(Vn,kr*dn*V/120),R={...z,restRefraction:z.refraction*Cs,cornerRadius:N*dn*V},Q=ma(u.press.x,{w:kr*dn,h:kr*dn},{w:kr*dn*V,h:kr*dn*V},0,R);return Q.radius=N*(Q.hy/(kr/2)),{...Q,x:_r.x+kr/2,y:_r.top+kr/2,stretchX:1,stretchY:1,shiftX:0}}});return Me("canvas",{ref:m,"aria-hidden":"true",className:"rd-gcheck-canvas",style:{left:-_r.x*s,top:-_r.top*s,...c}})}function Mo({checked:t,onChange:e,disabled:r=!1,size:l=20,color:s,glassDisabled:i=!1,"aria-label":c,className:m=""}){let k=(0,ir.useRef)(!1);return Me("button",{type:"button",role:"checkbox","aria-checked":t,"aria-label":c,disabled:r,onPointerDown:()=>{k.current=!0},onPointerUp:()=>{k.current=!1},onPointerLeave:()=>{k.current=!1},onPointerCancel:()=>{k.current=!1},onClick:v=>{v.stopPropagation(),r||e(!t)},className:`rd-gcheck ${t?"is-checked":""} ${i?"is-frosted":""} ${m}`.trim(),style:{width:l,height:l},children:i?Me("span",{"aria-hidden":"true",className:"rd-gcheck-fallback"}):Me(Ts,{checked:t,box:l,pressedRef:k,color:s})})}var Es={bendMode:"radial",borderColor:"#000000",borderAlpha:0,borderWidth:.95,outlineColor:"#000000",outlineAlpha:0,outlineWidth:.1,frostMix:1,frostEdge:1,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#282828",tint:.62,borderColor:"#ffffff",borderAlpha:.45,outlineColor:"#000000",outlineAlpha:.17}},ya={bendMode:"radial",borderColor:"#000000",borderAlpha:.08,borderWidth:.3,frostMix:.89,frostEdge:1.15,saturation:1.5,refraction:1,bendDepth:.7,bendCurve:12,dispersion:0,magnify:0,light:0,cursorLight:!1,shadow:0,dark:{tintColor:"#1a1c22",tint:.64,borderColor:"#ffffff",borderAlpha:.55}},hn=(0,ir.forwardRef)(function({children:e,variant:r="pane",theme:l,tint:s,blur:i,live:c=!1,glassDisabled:m=!1,optics:k,className:v="",innerClassName:p="",style:u,...y},S){let N=r==="card"?l==="dark"?.64:.82:r==="toast"?l==="dark"?.66:.78:l==="dark"?.68:.84,O=r==="card"?3:10.25,X=s??N,V=i??O,z=(0,ir.useMemo)(()=>{let R=r==="card"?Es:ya,Q=l==="dark"?{tintColor:R.dark?.tintColor??"#1e212a",borderColor:R.dark?.borderColor??"#ffffff",borderAlpha:R.dark?.borderAlpha??.45}:l==="light"?{tintColor:"#ffffff",borderColor:"#000000",borderAlpha:.08}:{},F=l==="light"?{tintColor:"#ffffff",tint:X,borderColor:"#000000",borderAlpha:.08}:{...R.dark,tint:s??R.dark?.tint,...k?.dark};return{...R,...Q,...k,dark:F}},[r,l,k,s,X]);return vr("div",{ref:S,"data-glass-host":"","data-glass-surface":r,className:`rd-gsurface rd-gsurface-${r} ${v}`.trim(),style:u,...y,children:[Me(on,{material:"clear",tint:X,blur:V,live:c,swell:!1,pull:!1,disabled:m,optics:z},l||"auto"),Me("span",{"aria-hidden":"true",className:"rd-gsurface-shadow"}),Me("div",{className:`rd-gsurface-inner ${p}`.trim(),children:e})]})});function So(t){return t==="dark"?{...ya,saturation:1.45,tintColor:"#171a22",borderColor:"#ffffff",borderAlpha:.36,borderWidth:.6,frostMix:.86,frostEdge:1.15,dark:{tintColor:"#171a22",tint:.56,borderColor:"#ffffff",borderAlpha:.36}}:{...ya,saturation:1.45,tintColor:"#f7f9ff",borderColor:"#000000",borderAlpha:.08,borderWidth:.4,frostMix:.88,frostEdge:1.15,dark:{tintColor:"#f7f9ff",tint:.66,borderColor:"#000000",borderAlpha:.08}}}var zs=2e4,Ls=6e4,Co=1200*1e3,qn=100,Rs=3200,Ns=600*1e3,Ps={weixin:"#07c160",wecom:"#2f7bd8",qq:"#12b7f5",feishu:"#3370ff",lark:"#00b6ad",dingtalk:"#1677ff",telegram:"#229ed9",discord:"#5865f2",slack:"#4a154b"},As={spark:"M12 3.4l1.9 4.7 4.7 1.9-4.7 1.9L12 16.6l-1.9-4.7L5.4 10l4.7-1.9L12 3.4z",refresh:"M20.5 12a8.5 8.5 0 1 1-2.5-6M20.5 4.5V11h-6.5",up:"M6 14.5l6-6 6 6",edit:"m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z",check:"m5 12 4 4L19 6",chevronDown:"M6 9.5l6 6 6-6",send:"M21.5 3.2L3.2 10.4l6.6 2.5 2.5 6.6L21.5 3.2zM9.8 12.9L20.4 3.3",close:"M6.5 6.5l11 11M17.5 6.5l-11 11",search:"M10.8 4.2a6.6 6.6 0 1 1 0 13.2 6.6 6.6 0 0 1 0-13.2zM20 20l-4.2-4.2",external:"M14 4h6v6M20 4l-9.2 9.2M18 14.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4.5",app:"M12 3.5v10.5M8.2 7.3L12 3.5l3.8 3.8M5.5 13.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5.5",folder:"M3.5 7.2a1.7 1.7 0 0 1 1.7-1.7h3.4l1.9 1.9h7.1a1.7 1.7 0 0 1 1.7 1.7v8.2a1.7 1.7 0 0 1-1.7 1.7H5.2a1.7 1.7 0 0 1-1.7-1.7z",copy:"M9 9.5h9.5V19H9zM15 6.5H5.5V16",trashCute:"M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 10v6M14 10v6M10 17q2 2 4 0",heart:"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z",stack:"M4.5 8.5L12 4.6l7.5 3.9L12 12.4zM4.5 12.6L12 16.5l7.5-3.9M4.5 16.4L12 20.3l7.5-3.9",attach:"M21.4 11.1l-9.2 9.2a5 5 0 0 1-7.1-7.1l9.2-9.2a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.2a1.7 1.7 0 0 1-2.4-2.4l8.5-8.5",pane:"M3.5 5.5h17v13h-17zM14.5 5.5v13",float:"M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4",doc:"M7 3.8h7.2L18.5 8v12.2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.8a1 1 0 0 1 1-1zM14 3.8V8.5h4.5M9.2 12.5h5.6M9.2 16h4",eye:"M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",newChat:"M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L5.5 20v-3H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5zM12 8.8v4.8M9.6 11.2h4.8"};function Bs(t,e){let r=atob(t),l=new Uint8Array(r.length);for(let s=0;s<r.length;s+=1)l[s]=r.charCodeAt(s);return URL.createObjectURL(new Blob([l],{type:e}))}function Ds(t){let e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.opacity="0",document.body.appendChild(e),e.select();let r=!1;try{r=document.execCommand("copy")}catch{r=!1}finally{e.remove()}return r}function ka(t){let e=t.createElement;function r({name:i,size:c=16,className:m}){let k=As[i];return k===void 0?null:e("svg",{className:m,width:c,height:c,viewBox:"0 0 24 24",fill:i==="spark"?"currentColor":"none",stroke:i==="spark"?"none":"currentColor",strokeWidth:1.75,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},e("path",{d:k}))}function l({avatar:i,size:c=20}){return i?.kind==="image"?e("img",{src:i.value,alt:"",className:"rd-avatar-image"}):i?.kind==="emoji"?e("span",{className:"rd-avatar-emoji","aria-hidden":"true"},i.value):e(r,{name:"stack",size:c})}function s({initialTab:i,items:c,transport:m,activeLang:k,resolvedTheme:v,glassDisabled:p,t:u,onClose:y,onSaved:S}){let[N,O]=t.useState(i),[X,V]=t.useState(null),[z,R]=t.useState(An),[Q,F]=t.useState("loading"),[_,$]=t.useState(null),[se,P]=t.useState(""),Oe=t.useRef(null),b=t.useRef(!0),C=Q==="saving",L=T=>JSON.parse(JSON.stringify(T)),U=async()=>{F("loading"),$(null);try{let T=await m.getOrganizer();if(!T?.preferences)throw new Error("organizer.loadError");if(!b.current)return;V(T),R(L(T.preferences)),P(""),F("ready")}catch{b.current&&($(u("organizer.loadError")),F("error"))}};t.useEffect(()=>(b.current=!0,U(),()=>{b.current=!1}),[]),t.useEffect(()=>{let T=document.activeElement;return Oe.current?.querySelector('[role="tab"][aria-selected="true"]')?.focus(),()=>{T?.isConnected&&T.focus?.()}},[]),t.useEffect(()=>{let T=pe=>{pe.key==="Escape"&&(pe.stopPropagation(),pe.preventDefault(),C||y())};return window.addEventListener("keydown",T,!0),()=>window.removeEventListener("keydown",T,!0)},[C,y]);let W=T=>R(pe=>{let ge=L(pe);return T(ge),ge}),de=(T,pe)=>W(ge=>{ge.categories.names=ge.categories.names.filter(Pe=>Pe.id!==T).concat({id:T,label:pe});let he=ge.categories.custom.find(Pe=>Pe.id===T);he&&(he.name=pe)}),q=(T,pe)=>W(ge=>{ge.directories.names=ge.directories.names.filter(he=>he.path!==T).concat({path:T,label:pe})}),Z=()=>{let T=se.trim();T&&(W(pe=>{pe.directories.extra.includes(T)||pe.directories.extra.push(T)}),P(""),$(null))},H=async()=>{if(Q!=="ready"||!X)return;let T=L(z);se.trim()&&!T.directories.extra.includes(se.trim())&&T.directories.extra.push(se.trim()),F("saving"),$(null);try{let pe=await m.saveOrganizer(T,X.revision);await S(pe),b.current&&y()}catch(pe){if(!b.current)return;let ge=pe?.code||"",he=ge==="organizer-conflict"?"organizer.conflict":["directory-unavailable","invalid-directory"].includes(ge)?"organizer.directoryError":["invalid-category","empty-category-rule","invalid-extension"].includes(ge)?"organizer.ruleError":"organizer.saveError";$(u(he,{path:pe?.path||""})),F("ready")}},re=ta(c,z,k,!0),Ze=new Map(z.directories.order.map((T,pe)=>[T,pe])),Bt=new Map((X?.directories||[]).map(T=>[T.path,T])),Ge=[...(X?.directories||[]).filter(T=>T.source!=="manual"),...z.directories.extra.map(T=>Bt.get(T)||{path:T,label:T.split(/[/\\]/).filter(Boolean).pop()||T,source:"manual",available:!0})].filter((T,pe,ge)=>ge.findIndex(he=>he.path===T.path)===pe).sort((T,pe)=>(Ze.get(T.path)??1e5)-(Ze.get(pe.path)??1e5)),tt=X&&(JSON.stringify(X.preferences)!==JSON.stringify(z)||!!se.trim()),ve=(T,pe)=>W(ge=>{ge.categories.order=ra(re.map(he=>he.key),T,pe)}),I=(T,pe)=>W(ge=>{ge.directories.order=ra(Ge.map(he=>he.path),T,pe)}),Se=(T,pe,ge,he=!1)=>e("button",{type:"button",className:"rd-editor-icon",title:pe,"aria-label":pe,disabled:C||he,onClick:ge},e(r,{name:T,size:14}));return e("div",{className:"rd-editor-backdrop",onPointerDown:T=>{T.target===T.currentTarget&&!C&&y()}},e(hn,{variant:"pane",theme:v,glassDisabled:p,className:"rd-editor",role:"dialog","aria-modal":"true","aria-labelledby":"rd-organizer-title",ref:Oe},e("div",{className:"rd-editor-cap","aria-hidden":"true"}),e("header",{className:"rd-editor-head"},e("span",{className:"rd-editor-orb"},e(r,{name:"stack",size:20})),e("div",{className:"rd-editor-heading"},e("h2",{id:"rd-organizer-title"},u("organizer.title")),e("p",null,u("organizer.subtitle"))),Se("close",u("close"),y)),e("div",{className:"rd-editor-navigation"},e(cn,{key:"organizer-tabs-"+v,role:"tablist","aria-label":u("organizer.title"),size:"sm",glassDisabled:p,value:N,onValueChange:T=>{C||O(T)},options:[{value:"categories",label:u("organizer.categories")},{value:"directories",label:u("organizer.directories")}]}),e("span",{className:"rd-editor-auto"},e(r,{name:"spark",size:12}),u("organizer.autoOn"))),e("div",{className:"rd-editor-body",role:"tabpanel","aria-busy":C},Q==="loading"?e("div",{className:"rd-editor-loading",role:"status"},e("span",{className:"rd-spinner"}),u("organizer.loading")):X?N==="categories"?e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,u("organizer.autoCategories")),e("p",null,u("organizer.categoryHint"))),e("div",{className:"rd-editor-cards"},re.map((T,pe)=>{let ge=z.categories.names.find(he=>he.id===T.key)?.label??T.label;return e("div",{className:"rd-editor-card",key:T.key},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type",style:{"--rd-hue":$r[T.key]||$r.other}},T.custom?"\uFF0B":pn[T.key]||"ALL"),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:48,disabled:C,value:ge,"aria-label":`${u("organizer.categoryName")} \u2014 ${T.key}`,onChange:he=>de(T.key,he.target.value)}),e("span",{className:"rd-editor-caption"},u(T.custom?"organizer.custom":"organizer.automatic")," \xB7 ",u("footer.count",{n:T.count}))),e("div",{className:"rd-editor-toggle-label"},e(un,{size:"sm",glassDisabled:p,disabled:C||T.key==="all",checked:!z.categories.hidden.includes(T.key),"aria-label":`${u("organizer.showCategory")} \u2014 ${T.key}`,onChange:he=>W(Pe=>{Pe.categories.hidden=Pe.categories.hidden.filter(Ee=>Ee!==T.key),he||Pe.categories.hidden.push(T.key)})})),e("div",{className:"rd-editor-order"},Se("up",`${u("organizer.up")} \u2014 ${T.key}`,()=>ve(T.key,-1),pe===0),Se("chevronDown",`${u("organizer.down")} \u2014 ${T.key}`,()=>ve(T.key,1),pe===re.length-1))),T.custom?e("div",{className:"rd-editor-rules"},e("label",null,u("organizer.extensions"),e("input",{type:"text",className:"rd-editor-field",disabled:C,value:T.custom.extensionsText??T.custom.extensions.join(", "),placeholder:"pdf, docx",onChange:he=>W(Pe=>{let Ee=Pe.categories.custom.find(B=>B.id===T.key);Ee.extensionsText=he.target.value,Ee.extensions=he.target.value.split(/[,，\s]+/).map(B=>B.replace(/^\./,"").toLowerCase()).filter(Boolean)})})),e("label",null,u("organizer.contains"),e("input",{type:"text",className:"rd-editor-field",disabled:C,value:T.custom.contains,maxLength:120,onChange:he=>W(Pe=>{Pe.categories.custom.find(Ee=>Ee.id===T.key).contains=he.target.value})})),e("button",{type:"button",className:"rd-link",disabled:C,onClick:()=>W(he=>{he.categories.custom=he.categories.custom.filter(Pe=>Pe.id!==T.key),he.categories.names=he.categories.names.filter(Pe=>Pe.id!==T.key),he.categories.order=he.categories.order.filter(Pe=>Pe!==T.key),he.categories.hidden=he.categories.hidden.filter(Pe=>Pe!==T.key)})},u("organizer.removeCategory"))):null)})),e("button",{type:"button",className:"rd-editor-add",disabled:C,onClick:()=>W(T=>{T.categories.custom.push({id:`custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`,name:u("organizer.newCategory"),extensions:["pdf"],contains:""})})},"+ ",u("organizer.addCategory"))):e(t.Fragment,null,e("div",{className:"rd-editor-intro"},e("h3",null,u("organizer.autoDirectories")),e("p",null,u("organizer.directoryHint"))),e("div",{className:"rd-editor-cards"},Ge.map((T,pe)=>{let ge=z.directories.names.find(Ee=>Ee.path===T.path)?.label??T.autoLabel??T.label,he=z.directories.disabled.some(Ee=>Ee!==T.path&&Bn({path:T.path},Ee)),Pe=!T.profileBlocked&&!he&&!z.directories.disabled.includes(T.path);return e("div",{className:"rd-editor-card",key:T.path},e("div",{className:"rd-editor-card-row"},e("span",{className:"rd-editor-type"},e(r,{name:"folder",size:17})),e("div",{className:"rd-editor-card-main"},e("input",{type:"text",className:"rd-editor-name",maxLength:64,disabled:C,value:ge,onChange:Ee=>q(T.path,Ee.target.value)}),e("span",{className:"rd-editor-caption"},u(T.source==="manual"?"organizer.manual":"organizer.automatic"),T.available===!1?` \xB7 ${u("organizer.unavailable")}`:"",he?` \xB7 ${u("organizer.parentDisabled")}`:"")),e("div",{className:"rd-editor-toggle-label"},e(un,{size:"sm",glassDisabled:p,disabled:C||he||T.profileBlocked,checked:Pe,"aria-label":`${u("organizer.collect")} \u2014 ${ge}`,onChange:Ee=>W(B=>{B.directories.disabled=B.directories.disabled.filter(Tt=>Tt!==T.path),Ee||B.directories.disabled.push(T.path)})})),e("div",{className:"rd-editor-order"},Se("up",`${u("organizer.up")} \u2014 ${T.path}`,()=>I(T.path,-1),pe===0),Se("chevronDown",`${u("organizer.down")} \u2014 ${T.path}`,()=>I(T.path,1),pe===Ge.length-1))),e("p",{className:"rd-editor-path"},T.path),T.source==="manual"?e("button",{type:"button",className:"rd-link",disabled:C,onClick:()=>W(Ee=>{Ee.directories.extra=Ee.directories.extra.filter(B=>B!==T.path),Ee.directories.names=Ee.directories.names.filter(B=>B.path!==T.path),Ee.directories.disabled=Ee.directories.disabled.filter(B=>B!==T.path)})},u("organizer.removeDirectory")):null)})),Ge.length===0?e("p",{className:"rd-editor-note"},u("organizer.noDirectories")):null,e("label",{className:"rd-editor-path-add"},u("organizer.addDirectory"),e("span",{className:"rd-editor-path-form"},e("input",{type:"text",className:"rd-editor-field",disabled:C,value:se,placeholder:u("organizer.directoryPlaceholder"),onChange:T=>P(T.target.value),onKeyDown:T=>{T.key==="Enter"&&(T.preventDefault(),Z())}}),e(Ot,{variant:"clear",size:"sm",theme:v,glassDisabled:p,disabled:C||!se.trim(),onClick:Z},u("organizer.add")))),e("p",{className:"rd-editor-note"},u("organizer.filesSafe"))):e("div",{className:"rd-editor-loading",role:"alert"},_,e(Ot,{variant:"clear",size:"sm",theme:v,glassDisabled:p,onClick:U},u("retry")))),_&&X?e("div",{className:"rd-editor-error",role:"alert"},_,e("button",{type:"button",className:"rd-link",disabled:C,onClick:U},u("organizer.reload"))):null,e("footer",{className:"rd-editor-footer"},e("span",{className:"rd-editor-save-state",role:"status"},u(C?"organizer.saving":tt?"organizer.unsaved":"organizer.autoHint")),e("button",{type:"button",className:"rd-link",disabled:C||!X,onClick:()=>{R(An()),P(""),$(null)}},u("organizer.reset")),e(Ot,{variant:"clear",size:"sm",theme:v,glassDisabled:p,disabled:C,onClick:y},u("organizer.cancel")),e(Ot,{variant:"tinted",size:"sm",theme:v,glassDisabled:p,disabled:Q!=="ready"||!X,icon:C?e("span",{className:"rd-spinner sm"}):e(r,{name:"check",size:13}),onClick:H},u(C?"organizer.saving":"organizer.save")))))}return function({transport:c,layout:m="embedded",onLayoutChange:k,hostLocale:v,theme:p,hostName:u,surfaceMode:y,maxInlineHeight:S,onLanguageChange:N,translateOverride:O,initialFilter:X,initialQuery:V,initialDirectory:z,initialMode:R,focusPath:Q,refreshSignal:F}){let _=m==="floating",[$,se]=t.useState({status:"idle",items:[],roots:[],organizer:null,stats:null,capabilities:{open:!0,reveal:!0},error:null,loadedAt:0,refreshing:!1}),[P,Oe]=t.useState(()=>Ur({...X?{filter:X}:{},...z?{directory:z}:{},...R?{filterMode:R}:{}})),[b,C]=t.useState(()=>en(v)),[L,U]=t.useState(()=>{try{return typeof window<"u"&&window.matchMedia?.("(prefers-color-scheme: dark)")?.matches}catch{return!1}}),[W,de]=t.useState(()=>typeof window<"u"&&!_?window.innerWidth:360),[q,Z]=t.useState(null),[H,re]=t.useState(!1),[Ze,Bt]=t.useState(!1),[Ge,tt]=t.useState(()=>typeof V=="string"?V:""),[ve,I]=t.useState(null),[Se,T]=t.useState({status:"idle",data:null,blobUrl:null,view:"rendered",error:null}),[pe,ge]=t.useState(null),[he,Pe]=t.useState(null),[Ee,B]=t.useState(!1),[Tt,ct]=t.useState(()=>new Set),[Ut,He]=t.useState(()=>new Set),[we,Fe]=t.useState(!1),[Y,ne]=t.useState(null),[ae,me]=t.useState([]),[Ae,rt]=t.useState(qn),[qe,nt]=t.useState(null),[Qe,Dt]=t.useState({status:"idle",data:null}),[Ke,Jt]=t.useState(Date.now),[mt,Kt]=t.useState(null),[Ie,Je]=t.useState(null),[bt,ke]=t.useState(null),$e=t.useRef(null),Ft=t.useRef(null),Rr=t.useRef(null),Xr=t.useRef(null),lr=t.useRef(null),Gr=t.useRef(null),br=t.useRef(null),Ce=t.useRef(0),rr=t.useRef(null),fr=t.useRef(0),Vr=t.useRef(typeof Q=="string"?Q:""),Nr=t.useRef(new Set),Ne=t.useRef(new Map),Vt=t.useRef(new Map),at=t.useRef(0),xt=t.useRef(null),It=t.useRef(!1),Et=t.useRef(!1),qt=t.useRef(null),nr=t.useRef(0),pr=t.useRef(Qe),ut=t.useRef(Ut),xr=t.useRef({initialFilter:X,initialDirectory:z,initialMode:R});xr.current={initialFilter:X,initialDirectory:z,initialMode:R},pr.current=Qe,ut.current=Ut;let Yt=t.useRef(null),Sr=t.useRef(new Set),wt=t.useRef(null),Wt=t.useRef(!1),ar=t.useRef(null),Te=t.useRef(null),ht=t.useRef(!1),Cr=t.useRef(P.size),dr=t.useRef(mt),Pr=t.useRef($);Pr.current=$,Cr.current=P.size,dr.current=mt;let ye=P.themeMode==="auto"?p==="dark"||p==="light"?p:L?"dark":"light":P.themeMode,ze=P.glassStyle==="frosted",cr=!_&&W>=780&&y!=="inline",o=t.useMemo(()=>So(ye),[ye]),d=t.useCallback(()=>{try{Ft.current?.dispatchEvent?.(new Event("glass-measure"))}catch{}},[]),a=t.useCallback((n,f)=>{if(P.language==="auto"&&typeof O=="function"){let g=O(n,f);if(typeof g=="string"&&g.length>0)return g}return Qt(b,n,f)},[b,P.language,O]),x=t.useCallback(n=>{nt(n),Yt.current!==null&&window.clearTimeout(Yt.current),Yt.current=window.setTimeout(()=>nt(null),Rs)},[]);t.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;let n=window.matchMedia("(prefers-color-scheme: dark)"),f=()=>U(n.matches);return f(),n.addEventListener?.("change",f),()=>n.removeEventListener?.("change",f)},[]),t.useEffect(()=>{_||typeof document>"u"||(document.documentElement.dataset.theme=ye,document.documentElement.classList.toggle("dark",ye==="dark"))},[_,ye]),t.useEffect(()=>{let n=Ft.current;if(!n||_||typeof ResizeObserver!="function")return;let f=()=>de(n.getBoundingClientRect().width);f();let g=new ResizeObserver(f);return g.observe(n),()=>g.disconnect()},[_,P.collapsed]),t.useEffect(()=>{let n=en(v),f=P.language==="auto"?n:P.language;C(f),N?.(f)},[v,P.language,N]),t.useEffect(()=>{typeof V=="string"&&V.length>0&&tt(V),typeof X=="string"&&X.length>0&&Oe(n=>({...n,filter:X,filterMode:"categories"})),typeof z=="string"&&z.length>0&&Oe(n=>({...n,directory:z,filterMode:"directories"})),(R==="categories"||R==="directories")&&Oe(n=>({...n,filterMode:R})),typeof Q=="string"&&Q.length>0&&(Vr.current=Q)},[X,V,z,R,Q]),t.useEffect(()=>{let n=Vr.current;if(!n||$.items.length===0)return;let f=n.toLowerCase(),g=$.items.find(w=>w.path===n||w.path.toLowerCase()===f);g&&(Vr.current="",I(g))},[$.items]),t.useEffect(()=>{let n=!1;if(typeof c.loadUiPrefs=="function")return Promise.resolve(c.loadUiPrefs()).then(f=>{if(n||!f)return;let g=Ur(f),w=xr.current;Oe(K=>({...g,...w.initialFilter?{filter:w.initialFilter,filterMode:"categories"}:{},...w.initialDirectory?{directory:w.initialDirectory,filterMode:"directories"}:{},...w.initialMode?{filterMode:w.initialMode}:{},collapsed:_?g.collapsed:!1})),g.right!==null&&g.top!==null&&Kt({right:g.right,top:g.top})}).catch(()=>{}),()=>{n=!0}},[c,_]);let h=t.useCallback(async(n=!1)=>{if(xt.current)return n?(It.current=!0,xt.current.then(()=>{if(It.current&&!Et.current)return h(!0)})):xt.current;if(It.current=!1,Et.current)return;se(w=>w.items.length>0?{...w,refreshing:!0}:{...w,status:"loading",refreshing:!1,error:null});let f=at.current,g=(async()=>{try{let w=await c.list({force:n});if(Et.current)return;let K=Array.isArray(w?.items)?w.items:[],te=Ne.current,_e=Vt.current,le=K.filter(De=>!te.has(De.path)||typeof De.deleteToken=="string"&&De.deleteToken!==te.get(De.path));for(let[De,ur]of _e){if(ur.version<=f){_e.delete(De);continue}!le.some(hr=>hr.path===ur.item.path)&&te.get(ur.item.path)!==ur.item.deleteToken&&le.push(ur.item)}let Ve=w?.stats?{...w.stats,shown:le.length}:null;if(se(De=>({status:"ready",items:le,stats:Ve,roots:f<at.current?De.roots:w?.roots||w?.organizer?.directories||[],organizer:f<at.current?De.organizer:w?.organizer||null,capabilities:w?.capabilities??{open:!0,reveal:!0},error:null,loadedAt:Date.now(),refreshing:!1})),Ve?.presentPending===!0){if(rr.current===null&&fr.current<8){let De=fr.current===0?1200:Math.min(6e3,1200*(fr.current+1));rr.current=window.setTimeout(()=>{rr.current=null,fr.current+=1,h()},De)}}else fr.current=0,rr.current!==null&&(window.clearTimeout(rr.current),rr.current=null)}catch(w){if(Et.current)return;se(K=>({...K,status:K.items.length>0?"ready":"error",error:w instanceof Error?w.message:String(w),refreshing:!1}))}finally{xt.current=null}})();return xt.current=g,g},[c]);t.useEffect(()=>{h()},[h,F]),t.useEffect(()=>{let n=null,f=!1,g=()=>{f||(n=window.setTimeout(()=>{(typeof document>"u"||document.visibilityState!=="hidden")&&h(),g()},_&&P.collapsed?Ls:zs))};g();let w=()=>{h()},K=()=>{document.visibilityState==="visible"&&h()};return window.addEventListener("focus",w),document.addEventListener("visibilitychange",K),()=>{f=!0,n!==null&&window.clearTimeout(n),window.removeEventListener("focus",w),document.removeEventListener("visibilitychange",K)}},[h,_,P.collapsed]);let M=t.useCallback(async(n=!1)=>{if(typeof c.getWeather!="function")return;if(qt.current)return qt.current;let f=pr.current;if(!(!n&&nr.current&&Date.now()-nr.current<(f.status==="error"||f.data?.stale?6e4:Co)))return nr.current=Date.now(),Dt(g=>({...g,status:"loading"})),qt.current=(async()=>{try{let g=await c.getWeather();if(Et.current)return;if(typeof g?.city!="string"||!Number.isInteger(g?.code)||!Number.isFinite(g?.temperature))throw new Error("weather-unavailable");Dt({status:"ready",data:g})}catch{if(Et.current)return;Dt(g=>({status:"error",data:g.data?{...g.data,stale:!0}:null}))}finally{qt.current=null}})(),qt.current},[c]);t.useEffect(()=>{if(!P.showClock||_&&P.collapsed)return;let n=null,f=()=>{n!==null&&window.clearTimeout(n),Jt(Date.now()),document.visibilityState!=="hidden"&&(n=window.setTimeout(f,6e4-Date.now()%6e4+30))};return f(),window.addEventListener("focus",f),document.addEventListener("visibilitychange",f),()=>{n!==null&&window.clearTimeout(n),window.removeEventListener("focus",f),document.removeEventListener("visibilitychange",f)}},[P.showClock,_,P.collapsed]),t.useEffect(()=>{if(!P.showWeather||_&&P.collapsed)return;let n=()=>{document.visibilityState!=="hidden"&&M()};n();let f=window.setInterval(n,Co);return window.addEventListener("focus",n),document.addEventListener("visibilitychange",n),()=>{window.clearInterval(f),window.removeEventListener("focus",n),document.removeEventListener("visibilitychange",n)}},[P.showWeather,_,P.collapsed,M]),t.useEffect(()=>rt(qn),[P.filter,P.directory,P.filterMode,Ge]),t.useEffect(()=>{if(!_||P.collapsed)return;let n=w=>{ar.current||Te.current||wt.current||!Fa(w,$e.current)||(Oe(K=>({...K,collapsed:!0})),c.saveUiPrefs?.({collapsed:!0}),re(!1),Z(null),Ce.current+=1,Je(null),ke(null))},f=null,g=()=>{f!==null&&window.clearTimeout(f),f=window.setTimeout(()=>{let w=document.activeElement;w?.tagName==="IFRAME"&&!$e.current?.contains(w)&&n({target:w})},0)};return document.addEventListener("pointerdown",n,!0),window.addEventListener("blur",g),()=>{document.removeEventListener("pointerdown",n,!0),window.removeEventListener("blur",g),f!==null&&window.clearTimeout(f)}},[_,P.collapsed,c]),t.useEffect(()=>{if(!H)return;let n=f=>{f.key==="Escape"&&(f.stopPropagation(),re(!1),lr.current?.focus())};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[H]),t.useEffect(()=>{if(ve===null){T(g=>(g.blobUrl&&URL.revokeObjectURL(g.blobUrl),{status:"idle",data:null,blobUrl:null,view:"rendered",error:null}));return}if(typeof c.getFileUrl=="function"||ve.previewable!==!0||typeof c.readFile!="function")return;let n=!1,f=null;return T({status:"loading",data:null,blobUrl:null,view:"rendered",error:null}),Promise.resolve(c.readFile(ve.path)).then(g=>{n||(g?.kind==="pdf"&&g?.base64&&(f=Bs(g.base64,"application/pdf")),T({status:"ready",data:g,blobUrl:f,view:"rendered",error:null}))}).catch(g=>{n||T({status:"error",data:null,blobUrl:null,view:"rendered",error:g instanceof Error?g.message:String(g)})}),()=>{n=!0,f&&URL.revokeObjectURL(f)}},[ve,c]),t.useEffect(()=>{if(ve===null||cr)return;let n=g=>{g.key==="Escape"&&(g.stopPropagation(),I(null))};window.addEventListener("keydown",n,!0);let f=document.activeElement;return Xr.current!==null&&Xr.current.focus(),()=>{window.removeEventListener("keydown",n,!0),f!==null&&typeof f.focus=="function"&&f.focus()}},[ve,cr]),t.useEffect(()=>{if(Ie===null)return;let n=f=>{f.key==="Escape"&&(f.stopPropagation(),Ce.current+=1,Je(null),ke(null))};return window.addEventListener("keydown",n,!0),()=>window.removeEventListener("keydown",n,!0)},[Ie!==null]),t.useEffect(()=>(Et.current=!1,()=>{Et.current=!0,Yt.current!==null&&window.clearTimeout(Yt.current),rr.current!==null&&window.clearTimeout(rr.current),wt.current?.cleanup(),Te.current?.cleanup();for(let n of Sr.current)window.clearTimeout(n)}),[]),t.useEffect(()=>{_&&d()},[_,ye,ze,P.collapsed,H,d]),t.useLayoutEffect(()=>{let n=$e.current;if(!(!n||!_)){if(mt===null){n.style.right="",n.style.top="",n.style.left="";return}n.style.right=`${mt.right}px`,n.style.top=`${mt.top}px`,n.style.left="auto"}},[mt,_]);let E=n=>{let f=$e.current;if(!f||!_)return;if(!n){f.style.removeProperty("--rd-panel-width"),f.style.removeProperty("--rd-panel-height"),f.style.removeProperty("--rd-panel-max-height");return}let g=Pn(n);f.style.setProperty("--rd-panel-width",`${g.width}px`),f.style.setProperty("--rd-panel-height",`${g.height}px`),f.style.setProperty("--rd-panel-max-height","calc(100vh - 16px)")};t.useLayoutEffect(()=>{let n=$e.current;if(!n||!_)return;let f=()=>{if(Te.current||ar.current)return;E(Cr.current);let w=n.getBoundingClientRect(),K=dr.current??{right:window.innerWidth-w.right,top:w.top},te=Nn(K,w.width,w.height);Math.abs(te.right-K.right)<1&&Math.abs(te.top-K.top)<1||(n.style.right=`${te.right}px`,n.style.top=`${te.top}px`,n.style.left="auto",dr.current=te,Kt(te),c.saveUiPrefs?.({right:te.right,top:te.top}))};f(),window.addEventListener("resize",f);let g=typeof ResizeObserver=="function"?new ResizeObserver(f):null;return g?.observe(n),()=>{window.removeEventListener("resize",f),g?.disconnect()}},[_,P.collapsed,H,P.language,P.size,P.showClock,P.showWeather,c]);let A=t.useCallback(n=>{Oe(f=>({...f,...n})),Promise.resolve(c.saveUiPrefs?.(n)).then(f=>{f===!1&&x(a("settings.notSaved"))}).catch(()=>x(a("settings.notSaved")))},[c,x,a]),G=n=>{A({language:n==="zh"||n==="en"?n:"auto"})},J=async n=>{let f=n.target.files?.[0];if(n.target.value="",!!f){Bt(!0);try{let g=await Ia(f);A({avatar:g})}catch(g){x(a(g?.message==="imageTooLarge"?"settings.imageTooLarge":"settings.imageInvalid"))}finally{Bt(!1)}}},D=n=>{if(!_||n.pointerType==="mouse"&&n.button!==0||Zn(n.target,n.currentTarget))return;ht.current=!1;let f=$e.current;if(!f)return;let g=f.getBoundingClientRect();ar.current={pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,right:window.innerWidth-g.right,top:g.top,width:g.width,height:g.height,moved:!1,next:void 0,handle:n.currentTarget,fromPill:n.currentTarget?.dataset?.dragPill==="true"};try{n.currentTarget.setPointerCapture?.(n.pointerId)}catch{}},fe=n=>{let f=ar.current;if(!f||n.pointerId!==f.pointerId)return;let g=n.clientX-f.startX,w=n.clientY-f.startY;if(!f.moved){if(Math.abs(g)<3&&Math.abs(w)<3)return;f.moved=!0,$e.current&&($e.current.dataset.dragging="true")}n.preventDefault();let K=Nn(Ba(f,g,w),f.width,f.height);f.next=K,$e.current&&($e.current.style.right=`${K.right}px`,$e.current.style.top=`${K.top}px`,$e.current.style.left="auto"),d()},oe=n=>{let f=ar.current;if(!(!f||n.pointerId!==f.pointerId)){ar.current=null;try{f.handle.releasePointerCapture?.(n.pointerId)}catch{}$e.current&&delete $e.current.dataset.dragging,!(!f.moved||f.next===void 0)&&(ht.current=f.fromPill===!0,dr.current=f.next,Kt(f.next),d(),c.saveUiPrefs?.({right:f.next.right,top:f.next.top}))}},ee=()=>{dr.current=null,Kt(null),c.saveUiPrefs?.({right:null,top:null}),$e.current&&($e.current.style.right="",$e.current.style.top=""),d()},Be=n=>{let f=Pn(n),g=Nn({right:n.right,top:n.top},f.width,f.height);Cr.current=f,dr.current=g,E(f),$e.current&&($e.current.style.right=`${g.right}px`,$e.current.style.top=`${g.top}px`,$e.current.style.left="auto"),Oe(w=>({...w,size:f})),Kt(g),d(),c.saveUiPrefs?.({size:f,right:g.right,top:g.top})},ot=()=>{Cr.current=null,E(null),Oe(n=>({...n,size:null})),d(),c.saveUiPrefs?.({size:null})},ie=(n,f)=>{if(!_||n.button!==0||Te.current||ar.current||wt.current)return;let g=Ft.current,w=$e.current;if(!g||!w)return;n.preventDefault(),n.stopPropagation();let K=g.getBoundingClientRect(),te={id:n.pointerId,handle:n.currentTarget,x:n.clientX,y:n.clientY,start:{left:K.left,top:K.top,width:K.width,height:K.height},originalSize:Cr.current,originalPosition:dr.current,next:null,cleanup:null},_e={n:"ns-resize",s:"ns-resize",e:"ew-resize",w:"ew-resize",nw:"nwse-resize",se:"nwse-resize",ne:"nesw-resize",sw:"nesw-resize"}[f];w.dataset.resizing="true",w.style.setProperty("--rd-resize-cursor",_e);let le=gr=>{gr.pointerId===te.id&&(gr.preventDefault(),te.next=Qn(te.start,f,gr.clientX-te.x,gr.clientY-te.y),E(te.next),w.style.right=`${te.next.right}px`,w.style.top=`${te.next.top}px`,w.style.left="auto",d())},Ve=gr=>{Te.current===te&&(te.cleanup(),gr&&te.next?Be(te.next):(E(te.originalSize),w.style.right=te.originalPosition?`${te.originalPosition.right}px`:"",w.style.top=te.originalPosition?`${te.originalPosition.top}px`:"",w.style.left=te.originalPosition?"auto":""))},De=gr=>{gr.pointerId===te.id&&Ve(!0)},ur=gr=>{gr.key==="Escape"&&(gr.preventDefault(),gr.stopPropagation(),Ve(!1))},hr=()=>Ve(!0);te.cleanup=()=>{window.removeEventListener("pointermove",le),window.removeEventListener("pointerup",De),window.removeEventListener("pointercancel",De),window.removeEventListener("keydown",ur,!0),window.removeEventListener("blur",hr),window.removeEventListener("resize",hr),delete w.dataset.resizing,w.style.removeProperty("--rd-resize-cursor");try{te.handle.releasePointerCapture?.(te.id)}catch{}Te.current===te&&(Te.current=null)},Te.current=te;try{te.handle.setPointerCapture?.(te.id)}catch{}window.addEventListener("pointermove",le,{passive:!1}),window.addEventListener("pointerup",De),window.addEventListener("pointercancel",De),window.addEventListener("keydown",ur,!0),window.addEventListener("blur",hr),window.addEventListener("resize",hr)},Gt=(n,f)=>{if(n.key==="Home"){n.preventDefault(),ot();return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(n.key))return;n.preventDefault();let g=Ft.current?.getBoundingClientRect();if(!g)return;let w=n.shiftKey?30:10,K=/[we]/.test(f)?n.key==="ArrowLeft"?-w:n.key==="ArrowRight"?w:0:0,te=/[ns]/.test(f)?n.key==="ArrowUp"?-w:n.key==="ArrowDown"?w:0:0;(K||te)&&Be(Qn(g,f,K,te))},zt=()=>{if(!_)return;ht.current=!1;let n=!P.collapsed;A({collapsed:n}),n?(re(!1),Z(null),Ce.current+=1,Je(null),ke(null)):h()},vt=n=>A(P.filterMode==="directories"?{directory:n||null}:{filter:n}),Lt=n=>A({filterMode:n,filter:"all",directory:null}),Le=n=>{re(!1),Z(n)},yt=t.useCallback(async n=>{at.current+=1,se(f=>({...f,organizer:{preferences:n.preferences,revision:n.revision,error:n.error},roots:(n.directories||[]).filter(g=>g.enabled)})),A({filter:"all",directory:null}),await h(!0),x(a("organizer.saved"))},[h,x,a,A]),ce=t.useCallback(()=>Z(null),[]),kt=async(n,f)=>{let g=`${f}:${n.path}`;ge(g);try{return await c.open(n.path,f),!0}catch(w){return w?.status===409?x(a("toast.desktopUnavailable")):w?.status===403||w?.status===404?(x(a("toast.notFound")),h()):x(a("toast.openFailed",{message:w instanceof Error?w.message:String(w)})),!1}finally{ge(null)}},ft=n=>kt(n,"open"),Mt=n=>kt(n,"reveal"),Rt=async n=>{if(typeof c.openInHost!="function")return;let f=`host:${n.path}`;ge(f);try{await c.openInHost(n)===!1&&await ft(n)}catch(g){x(a("toast.openFailed",{message:g instanceof Error?g.message:String(g)}))}finally{ge(null)}},xe=async n=>{if(typeof c.attachToChat!="function")return;let f=new Set(Ut);f.delete(n.path)||f.add(n.path),He(f);let g=Pr.current.items.filter(w=>f.has(w.path));try{await c.attachToChat(g.length>0?g:[]),x(f.size>0?a("attached.count",{n:f.size}):a("attached.clear"))}catch(w){x(a("toast.openFailed",{message:w instanceof Error?w.message:String(w)}))}},Zt=async()=>{if(He(new Set),typeof c.attachToChat=="function")try{await c.attachToChat([])}catch{}},pt=async(n,f="inspect",g="current")=>{if(typeof c.askAgent=="function")try{await c.askAgent(n,f,g),x(a(g==="new"?"ask.sentNewChat":"sentToAgent"))}catch(w){x(a("toast.openFailed",{message:w instanceof Error?w.message:String(w)}))}},be=()=>{Ce.current+=1,Je(null),ke(null)},Nt=async n=>{if(typeof c.listForwardTargets!="function")return;let f=Ce.current+1;Ce.current=f,ke(null),Je({item:n,phase:"loading",targets:[],active:null,error:null});try{let g=await c.listForwardTargets();if(Ce.current!==f)return;Je({item:n,phase:"ready",targets:g,active:null,error:null})}catch(g){if(Ce.current!==f)return;Je({item:n,phase:"error",targets:[],active:null,error:g instanceof Error?g.message:String(g)})}},Re=async n=>{if(!Ie||Ie.active!==null||typeof c.sendForward!="function")return;let f=Ie.item,g=Ce.current,w=n.title&&n.title.length>0?`${a(`platform.${n.platform}`)} \xB7 ${n.title}`:`${a(`platform.${n.platform}`)} \xB7 ${a(`kind.${n.kind}`)}`;Je(K=>K&&{...K,active:n.sessionId,error:null});try{if(await c.sendForward(f,n,b),Ce.current!==g)return;be(),x(a("forward.queued",{title:w}))}catch(K){if(Ce.current!==g)return;Je(te=>te&&{...te,active:null,error:K instanceof Error?K.message:String(K)})}},et=async n=>{if(!Ie||Ie.active!==null||bt&&bt.sessionId===n.sessionId&&bt.busy)return;if(!bt||bt.sessionId!==n.sessionId||!bt.confirmed){ke({sessionId:n.sessionId,confirmed:!0,busy:!1});return}if(typeof c.removeForwardTarget!="function")return;let f=Ce.current;ke({sessionId:n.sessionId,confirmed:!0,busy:!0}),Je(g=>g&&{...g,error:null});try{if(await c.removeForwardTarget(n.sessionId),Ce.current!==f)return;ke(null),Je(g=>g&&{...g,targets:g.targets.filter(w=>w.sessionId!==n.sessionId),error:null}),x(a("forward.removed"))}catch(g){if(Ce.current!==f)return;ke(null),Je(w=>w&&{...w,error:a("forward.removeFailed",{message:g instanceof Error?g.message:String(g)})})}},St=n=>{let f=$e.current;if(!f||!n)return;let g=f.getBoundingClientRect(),w=n.getBoundingClientRect(),K=g.width/f.offsetWidth||1,te=g.height/f.offsetHeight||1,_e={id:`${Date.now()}-${Math.random()}`,x:(w.x+w.width/2-g.x)/K,y:(w.y+w.height/2-g.y)/te};me(Ve=>[...Ve.slice(-5),_e]);let le=window.setTimeout(()=>{me(Ve=>Ve.filter(De=>De.id!==_e.id)),Sr.current.delete(le)},1600);Sr.current.add(le)},Ye=async n=>{if(!(we||!n.deleteToken||Nr.current.has(n.path))){Nr.current.add(n.path),Pe(n.path);try{let f=await c.deleteOne(n.path,n.deleteToken);if(!f?.deleted)throw new Error(f?.message||f?.error||"trash-failed");if(at.current+=1,Ne.current.set(n.path,n.deleteToken),se(g=>{let w=g.items.filter(K=>K.path!==n.path);return{...g,items:w,stats:g.stats?{...g.stats,shown:w.length}:null}}),ct(g=>{if(!g.has(n.path))return g;let w=new Set(g);return w.delete(n.path),w}),ut.current.has(n.path)){let g=new Set(ut.current);if(g.delete(n.path),ut.current=g,He(g),typeof c.attachToChat=="function"){let w=Pr.current.items.filter(K=>K.path!==n.path&&g.has(K.path));Promise.resolve(c.attachToChat(w)).catch(()=>{})}}I(g=>g?.path===n.path?null:g),Je(g=>g?.item?.path!==n.path?g:(Ce.current+=1,null)),ke(null),x(a("delete.done")),h(!0)}catch(f){f?.status===409||f?.status===403?x(a("delete.changed")):f?.status===404?x(a("delete.missing")):x(a("delete.failed",{message:f instanceof Error?f.message:String(f)})),h(!0)}finally{Nr.current.delete(n.path),Pe(f=>f===n.path?null:f)}}},Pt=n=>{if(we||!n.deleteToken||Nr.current.has(n.path))return;let f={item:n,name:n.name,busy:!1};br.current=f,ne(f)},Hr=()=>{br.current=null,ne(null)},wr=async()=>{let n=br.current;if(!(!n||n.busy)){if(n.name===n.item.name){Hr();return}if(!n.name.trim()){x(a("rename.invalid"));return}n.busy=!0,ne({...n});try{let f=await c.rename(n.item.path,n.item.deleteToken,n.name);if(!f?.item)throw new Error("rename-failed");if(Vt.current.set(n.item.path,{version:++at.current,item:f.item}),Ne.current.set(n.item.path,n.item.deleteToken),se(g=>({...g,items:g.items.map(w=>w.path===n.item.path?f.item:w)})),ct(g=>{let w=new Set(g);return w.delete(n.item.path)&&w.add(f.item.path),w}),ut.current.has(n.item.path)){let g=new Set(ut.current);if(g.delete(n.item.path),g.add(f.item.path),ut.current=g,He(g),typeof c.attachToChat=="function"){let w=Pr.current.items.map(K=>K.path===n.item.path?f.item:K).filter(K=>g.has(K.path));Promise.resolve(c.attachToChat(w)).catch(()=>{})}}I(g=>g?.path===n.item.path?f.item:g),Je(g=>g?.item?.path!==n.item.path?g:(Ce.current+=1,null)),br.current===n&&Hr(),x(a("rename.done")),h(!0)}catch(f){f?.code==="name-exists"?x(a("rename.exists")):f?.code==="bad-name"?x(a("rename.invalid")):f?.status===409||f?.status===403?x(a("delete.changed")):x(a("rename.failed",{message:f instanceof Error?f.message:String(f)})),n.busy=!1,br.current===n&&ne({...n})}}},Tr=n=>ct(f=>{let g=new Set(f);return g.delete(n)||g.add(n),g}),Ar=()=>{B(!1),ct(new Set)},Jr=async()=>{if(we)return;let n=$.items.filter(w=>Tt.has(w.path)&&w.deleteToken);if(!n.length)return;Fe(!0);let f=0,g=new Set;try{for(let w=0;w<n.length;w+=100){let K=n.slice(w,w+100),te=await c.deleteBatch(K.map(le=>({path:le.path,token:le.deleteToken})));if(!Array.isArray(te?.results))throw new Error("batch-failed");let _e=new Map(K.map(le=>[le.path,le.deleteToken]));for(let le of te.results)le.deleted&&_e.has(le.path)&&(g.add(le.path),Ne.current.set(le.path,_e.get(le.path)),f+=1)}if(g.size>0){at.current+=1,se(K=>{let te=K.items.filter(_e=>!g.has(_e.path));return{...K,items:te,stats:K.stats?{...K.stats,shown:te.length}:null}});let w=new Set([...ut.current].filter(K=>!g.has(K)));if(w.size!==ut.current.size&&(ut.current=w,He(w),typeof c.attachToChat=="function")){let K=Pr.current.items.filter(te=>!g.has(te.path)&&w.has(te.path));Promise.resolve(c.attachToChat(K)).catch(()=>{})}}f===n.length?(Ar(),x(a("select.done",{n:f}))):x(a("select.partial",{n:f,failed:n.length-f}))}catch(w){x(f?a("select.partial",{n:f,failed:n.length-f}):a("delete.failed",{message:w instanceof Error?w.message:String(w)}))}finally{ct(w=>new Set([...w].filter(K=>!g.has(K)))),I(w=>w?.path&&g.has(w.path)?null:w),Je(w=>!w?.item?.path||!g.has(w.item.path)?w:(Ce.current+=1,null)),Fe(!1),h(!0)}},Xt=async(n,f="copied")=>{try{await navigator.clipboard.writeText(n),x(a(f))}catch{Ds(n)?x(a(f)):x(a("toast.openFailed",{message:"clipboard"}))}},We=n=>{cr||n.previewable===!0?I(n):typeof c.openInHost=="function"?Rt(n):ft(n)},st=$.items,or={all:st.length,present:0,byKind:Object.create(null)};for(let n of st)n.origin==="present"&&(or.present+=1),or.byKind[n.kind]=(or.byKind[n.kind]||0)+1;let sr=ta(st,$.organizer?.preferences,b),Br=sr.find(n=>n.key===P.filter)||sr.find(n=>n.key==="all"),_t=$.roots.length>0?$.roots:($.organizer?.directories||[]).filter(n=>n.enabled!==!1),Ct=[{key:"",label:a("organizer.allDirectories"),count:st.length},..._t.map(n=>({key:n.path,label:n.label,count:st.filter(f=>Bn(f,n.path)).length}))],Dr=Ct.some(n=>n.key===P.directory)?P.directory:null,Fr=Ge.trim().toLowerCase(),gt=st.filter(n=>(P.filterMode==="directories"?!Bn(n,Dr):!ea(n,Br))?!1:Fr.length===0?!0:`${n.name} ${n.description||""} ${n.sessionTitle||""} ${n.rootLabel||""}`.toLowerCase().includes(Fr)),j=P.filterMode==="directories"?Ct:sr,At=(n,f,g)=>{if(n.button!==0||we||Y?.busy)return;Wt.current=!1;let w={id:n.pointerId,x:n.clientX,y:n.clientY,anchor:g,paths:gt.map(De=>De.path),base:new Set(Tt),moved:!1,frame:null,cleanup:null},K=n.currentTarget,te=De=>{let ur=Rr.current;if(!ur)return;let hr=ur.getBoundingClientRect(),za=document.elementFromPoint(Math.min(hr.right-12,Math.max(hr.left+12,w.x)),Math.min(hr.bottom-8,Math.max(hr.top+8,De)))?.closest?.("[data-rd-index]");if(!za)return;let Do=Number(za.dataset.rdIndex);ct(Da(w.paths,w.anchor,Do,w.base))},_e=()=>{if(wt.current!==w||!w.moved)return;let De=Rr.current;if(De){let ur=De.getBoundingClientRect(),hr=w.y<ur.top+34?-9:w.y>ur.bottom-34?9:0;hr&&(De.scrollTop+=hr,te(w.y))}w.frame=window.requestAnimationFrame(_e)},le=De=>{De.pointerId===w.id&&(w.x=De.clientX,w.y=De.clientY,!w.moved&&Math.hypot(De.clientX-n.clientX,De.clientY-n.clientY)>5&&(w.moved=!0,B(!0),Rr.current?.setAttribute("data-sweeping","true"),w.frame=window.requestAnimationFrame(_e)),w.moved&&(De.preventDefault(),te(De.clientY)))},Ve=De=>{De.pointerId===w.id&&(w.moved&&(Wt.current=!0,De.preventDefault()),w.cleanup())};w.cleanup=()=>{window.removeEventListener("pointermove",le),window.removeEventListener("pointerup",Ve),window.removeEventListener("pointercancel",Ve),w.frame!==null&&window.cancelAnimationFrame(w.frame),Rr.current?.removeAttribute("data-sweeping"),wt.current===w&&(wt.current=null);try{K.releasePointerCapture?.(w.id)}catch{}},wt.current?.cleanup(),wt.current=w;try{K.setPointerCapture?.(w.id)}catch{}window.addEventListener("pointermove",le,{passive:!1}),window.addEventListener("pointerup",Ve),window.addEventListener("pointercancel",Ve)},it=(n=!1)=>{let f=Qe.data,g=f?Oa(f.code,f.isDay):null,w=f?`${f.city} \xB7 ${a(`weather.${g.key}`)} \xB7 ${Math.round(f.temperature)}\xB0C${f.stale?` \xB7 ${a("weather.stale")}`:""}`:a(Qe.status==="error"?"weather.unavailable":"weather.loading");return n?P.showWeather?e("div",{className:"rd-weather-details",role:"status"},e("span",null,f?`${a("weather.auto")}: ${w}`:w),Qe.status==="error"||f?.stale?e("button",{type:"button",className:"rd-link",onClick:()=>{M(!0)}},a("weather.retry")):null):null:!P.showClock&&!P.showWeather?null:e("span",{className:"rd-now"},P.showClock?e("time",{dateTime:new Date(Ke).toISOString(),title:`${a("clock.label")} \xB7 ${Intl.DateTimeFormat().resolvedOptions().timeZone}`},Ga(Ke,b)):null,P.showWeather?e("span",{className:"rd-weather-emoji",role:"img","aria-label":w,title:`${w} \xB7 Open-Meteo`,"data-stale":!!f?.stale},g?g.emoji:"\u2026"):null)},lt=()=>e("div",{className:"rd-settings",id:"rd-settings",role:"group","aria-label":a("settings.title")},e("div",{className:"rd-settings-top"},e("span",{className:"rd-settings-title"},a("settings.title")),e("button",{type:"button",className:"rd-link",onClick:()=>re(!1)},a("settings.back"))),e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},a("settings.language")),e(cn,{key:"settings.language-"+ye,role:"radiogroup","aria-label":a("settings.language"),size:"xs",fullWidth:!0,glassDisabled:ze,value:P.language,onValueChange:G,options:[{value:"auto",label:a("settings.auto")},{value:"zh",label:"\u4E2D\u6587"},{value:"en",label:"English"}]}),e("span",{className:"rd-settings-label"},a("settings.theme")),e(cn,{key:"settings.theme-"+ye,role:"radiogroup","aria-label":a("settings.theme"),size:"xs",fullWidth:!0,glassDisabled:ze,value:P.themeMode,onValueChange:n=>A({themeMode:n}),options:[{value:"auto",label:a("settings.themeAuto")},{value:"light",label:a("settings.themeLight")},{value:"dark",label:a("settings.themeDark")}]}),e("span",{className:"rd-settings-label"},a("settings.glass")),e(cn,{key:"settings.glass-"+ye,role:"radiogroup","aria-label":a("settings.glass"),size:"xs",fullWidth:!0,glassDisabled:ze,value:P.glassStyle,onValueChange:n=>A({glassStyle:n}),options:[{value:"liquid",label:a("settings.glassLiquid")},{value:"frosted",label:a("settings.glassFrosted")}]}),e("p",{className:"rd-settings-hint"},a("settings.glassHint"))),e("div",{className:"rd-settings-card"},e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},a("settings.time")),e(un,{size:"sm",glassDisabled:ze,checked:P.showTime,"aria-label":a("settings.time"),onChange:n=>A({showTime:n})})),e("p",{className:"rd-settings-hint"},a("settings.timeHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},a("settings.clock")),e(un,{size:"sm",glassDisabled:ze,checked:P.showClock,"aria-label":a("settings.clock"),onChange:n=>A({showClock:n})})),e("p",{className:"rd-settings-hint"},a("settings.clockHint")),e("div",{className:"rd-settings-row"},e("span",{className:"rd-settings-label"},a("settings.weather")),e(un,{size:"sm",glassDisabled:ze,checked:P.showWeather,"aria-label":a("settings.weather"),onChange:n=>A({showWeather:n})})),e("p",{className:"rd-settings-hint"},a("settings.weatherHint")),it(!0),e("div",{className:"rd-weather-sources"},e("a",{href:"https://open-meteo.com/",target:"_blank",rel:"noopener noreferrer"},"Weather: Open-Meteo"),e("a",{href:"https://ipapi.co/",target:"_blank",rel:"noopener noreferrer"},"Location: ipapi.co"))),_?e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},a("resize.settings")),e("p",{className:"rd-settings-hint"},a("resize.settingsHint")),e("div",{className:"rd-settings-actions"},e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:ot},a("resize.reset")))):null,e("div",{className:"rd-settings-card"},e("span",{className:"rd-settings-label"},a("settings.character")),e("p",{className:"rd-settings-hint"},a("settings.characterHint")),e("div",{className:"rd-avatar-grid",role:"group","aria-label":a("settings.character")},e("button",{type:"button",className:"rd-settings-choice rd-avatar-choice",title:a("settings.default"),"aria-pressed":P.avatar.kind==="default",onClick:()=>A({avatar:tn(null)})},e(r,{name:"stack",size:19})),Na.map(n=>e("button",{key:n,type:"button",className:"rd-settings-choice rd-avatar-choice","aria-pressed":P.avatar.kind==="emoji"&&P.avatar.value===n,onClick:()=>A({avatar:{kind:"emoji",value:n}})},n))),e("label",{className:"rd-settings-label",htmlFor:"rd-avatar-custom"},a("settings.custom")),e("input",{id:"rd-avatar-custom",type:"text",className:"rd-settings-custom",maxLength:32,value:P.avatar.kind==="emoji"?P.avatar.value:"",placeholder:a("settings.customPlaceholder"),onChange:n=>A({avatar:tn({kind:"emoji",value:n.target.value})})}),e("div",{className:"rd-settings-actions"},e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,disabled:Ze,onClick:()=>Gr.current?.click()},a(Ze?"settings.uploading":"settings.upload")),e("button",{type:"button",className:"rd-link",onClick:()=>A({avatar:tn(null)})},a("settings.reset"))),e("input",{type:"file",accept:En.join(","),hidden:!0,ref:Gr,onChange:J}),e("p",{className:"rd-settings-hint"},a("settings.uploadHint"))),_?e("p",{className:"rd-settings-hint"},a("settings.outsideHint")):null),Er=(n,f)=>{let g=$r[n.kind]||$r.other,w=[a(`kind.${n.kind}`),mn(n.bytes),P.showTime?Rn(n.mtime,Ke,b):""].filter(le=>typeof le=="string"&&le.length>0);n.origin==="present"&&typeof n.sessionTitle=="string"&&n.sessionTitle.length>0?w.push(n.sessionTitle):typeof n.rootLabel=="string"&&n.rootLabel.length>0&&w.push(n.rootLabel);let K=pe!==null&&pe.endsWith(`:${n.path}`)?pe:null,te=Ut.has(n.path),_e=ve?.path===n.path;return e("div",{className:"rd-row",role:"listitem",key:n.path,"data-rd-index":f,"data-selected":Tt.has(n.path),"data-active":_e},Ee?e("div",{className:"rd-check-slot"},e(Mo,{size:20,glassDisabled:ze,checked:Tt.has(n.path),disabled:we,"aria-label":a("select.row",{name:n.name}),onChange:()=>Tr(n.path)})):null,e("div",{className:"rd-main"},e("button",{type:"button",className:"rd-tile",style:{"--rd-hue":g},title:a("preview"),"aria-label":`${a("preview")} \u2014 ${n.name}`,onClick:()=>We(n)},pn[n.kind]||"FILE"),e("div",{className:"rd-text"},e("div",{className:"rd-name-line"},Y?.item.path===n.path?e("input",{type:"text",className:"rd-rename","aria-label":a("rename.input",{name:n.name}),value:Y.name,disabled:Y.busy,ref:le=>{if(le&&document.activeElement!==le&&!Y.busy){le.focus();let Ve=le.value.lastIndexOf(".");le.setSelectionRange(0,Ve>0?Ve:le.value.length)}},onChange:le=>{let Ve={...br.current,name:le.target.value};br.current=Ve,ne(Ve)},onBlur:()=>{wr()},onKeyDown:le=>{le.key==="Enter"&&!le.nativeEvent.isComposing?(le.preventDefault(),wr()):le.key==="Escape"&&(le.preventDefault(),le.stopPropagation(),Hr())}}):e("button",{type:"button",className:"rd-name rd-name-button",title:`${n.path} \xB7 ${a("rename.hint")}`,"aria-label":`${a("rename")} \u2014 ${n.name}`,disabled:we,onClick:()=>Pt(n)},n.name),n.origin==="present"?e("span",{className:"rd-badge"},a("origin.present")):null),e("button",{type:"button",className:"rd-details",onClick:()=>We(n),title:n.path},e("span",{className:"rd-meta"},w.map((le,Ve)=>e("span",{key:Ve,className:"rd-meta-part"},le))),n.description?e("span",{className:"rd-desc"},n.description):null))),e("span",{className:"rd-actions"},typeof c.listForwardTargets=="function"?e("button",{className:"rd-mini",type:"button",title:a("forward"),"aria-label":`${a("forward")} \u2014 ${n.name}`,onClick:()=>{Nt(n)}},e(r,{name:"send",size:13})):null,typeof c.openInHost=="function"?e("button",{className:"rd-mini",type:"button",disabled:K!==null,title:a("openInHost"),"aria-label":`${a("openInHost")} \u2014 ${n.name}`,onClick:()=>{Rt(n)}},e(r,{name:"pane",size:13})):null,typeof c.attachToChat=="function"?e("button",{className:"rd-mini",type:"button","data-attached":te?"true":"false",title:a("attached.toggle"),"aria-label":`${a("attachToChat")} \u2014 ${n.name}`,onClick:()=>{xe(n)}},e(r,{name:"attach",size:13})):null,typeof c.askAgent=="function"?e("button",{className:"rd-mini",type:"button",title:a("askAgent"),"aria-label":`${a("askAgent")} \u2014 ${n.name}`,onClick:()=>{pt(n,"inspect","current")}},e(r,{name:"send",size:13})):null,e("button",{className:"rd-mini",type:"button",disabled:$.capabilities?.open===!1||K!==null,title:a("open"),"aria-label":`${a("open")} \u2014 ${n.name}`,onClick:()=>{ft(n)}},e(r,{name:"app",size:13})),e("button",{className:"rd-mini",type:"button",disabled:$.capabilities?.reveal===!1||K!==null,title:a("reveal"),"aria-label":`${a("reveal")} \u2014 ${n.name}`,onClick:()=>{Mt(n)}},e(r,{name:"folder",size:13})),e("button",{className:"rd-mini",type:"button",title:a("copyPath"),"aria-label":`${a("copyPath")} \u2014 ${n.name}`,onClick:()=>{Xt(n.path,"copied")}},e(r,{name:"copy",size:13}))),e("button",{type:"button",className:"rd-delete",title:`${a(he===n.path?"delete.busy":"delete")} \u2014 ${n.name}`,"aria-label":Ee?a("select.row",{name:n.name}):`${a("delete")} \u2014 ${n.name}`,"aria-pressed":Ee?Tt.has(n.path):void 0,disabled:we||Y?.item.path===n.path||!n.deleteToken||Nr.current.has(n.path),onPointerDown:le=>At(le,n,f),onClick:le=>{if(le.stopPropagation(),le.detail>0&&Wt.current){Wt.current=!1;return}St(le.currentTarget),Ee?Tr(n.path):Ye(n)}},he===n.path?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):e(r,{name:"trashCute",size:16})))},jt=(n,{inlineInspector:f=!1}={})=>{let g=$r[n.kind]||$r.other,w=[a(`kind.${n.kind}`),mn(n.bytes),P.showTime?Rn(n.mtime,Ke,b):""].filter(Ve=>typeof Ve=="string"&&Ve.length>0).join(" \xB7 "),K=typeof c.getFileUrl=="function"?c.getFileUrl(n.path):null,te=Ut.has(n.path),_e;K?n.kind==="image"?_e=e("div",{className:"rd-image-wrap"},e("img",{className:"rd-image",src:K,alt:n.name,title:n.name})):n.previewable===!0&&(_e=e("iframe",{className:"rd-frame",src:K,title:n.name,...n.kind==="web"?{sandbox:"allow-scripts allow-popups allow-forms allow-modals"}:{}})):n.previewable===!0&&(Se.status==="loading"?_e=e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner"}),e("span",null,a("previewLoading"))):Se.status==="error"?_e=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-text"},Se.error||a("noPreview"))):Se.data?.tooLarge?_e=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},a("previewTooLarge",{size:mn(Se.data.bytes)})),e("div",{className:"rd-nopreview-actions"},typeof c.openInHost=="function"?e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{Rt(n)}},a("openInHost")):null,e(Ot,{variant:"tinted",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{ft(n)}},a("open")))):Se.data?.kind==="image"&&Se.data?.dataUrl?_e=e("div",{className:"rd-image-wrap"},e("img",{className:"rd-image",src:Se.data.dataUrl,alt:n.name,title:n.name})):Se.data?.kind==="web"&&typeof Se.data?.text=="string"?_e=e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,n.name),e("div",{style:{display:"flex",gap:"6px"}},e("button",{type:"button",className:"rd-link",onClick:()=>T(Ve=>({...Ve,view:Ve.view==="rendered"?"code":"rendered"}))},a(Se.view==="rendered"?"previewCode":"previewRendered")),e("button",{type:"button",className:"rd-link",onClick:()=>{Xt(Se.data.text,"copiedText")}},a("copyText")))),Se.view==="code"?e("pre",{className:"rd-text-preview"},Se.data.text):e("iframe",{className:"rd-frame",sandbox:"allow-scripts",srcDoc:Se.data.text,title:n.name})):typeof Se.data?.text=="string"?_e=e(t.Fragment,null,e("div",{className:"rd-preview-bar"},e("span",null,mn(Se.data.bytes)),e("button",{type:"button",className:"rd-link",onClick:()=>{Xt(Se.data.text,"copiedText")}},a("copyText"))),e("pre",{className:"rd-text-preview"},Se.data.text)):Se.data?.kind==="pdf"&&Se.blobUrl&&(_e=e("object",{className:"rd-frame",data:Se.blobUrl,type:"application/pdf","aria-label":n.name},e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},a("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof c.openInHost=="function"?e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{Rt(n)}},a("openInHost")):null,e(Ot,{variant:"tinted",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{ft(n)}},a("open"))))))),_e||(_e=e("div",{className:"rd-nopreview"},e("span",{className:"rd-nopreview-icon","aria-hidden":"true"},e(r,{name:"stack",size:20})),e("span",{className:"rd-nopreview-text"},a("noPreview")),e("div",{className:"rd-nopreview-actions"},typeof c.openInHost=="function"?e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{Rt(n)}},a("openInHost")):null,e(Ot,{variant:"tinted",size:"sm",theme:ye,glassDisabled:ze,disabled:$.capabilities?.open===!1,onClick:()=>{ft(n)}},a("open")))));let le=typeof c.askAgent=="function"||typeof c.attachToChat=="function"||typeof c.openInHost=="function";return e(t.Fragment,null,e("div",{className:"rd-modal-head"},e("span",{className:"rd-modal-tile",style:{"--rd-hue":g},"aria-hidden":"true"},pn[n.kind]||"FILE"),e("span",{className:"rd-modal-text"},e("span",{className:"rd-modal-name"},n.name),e("span",{className:"rd-modal-path",title:n.path},n.path)),e("span",{className:"rd-modal-actions"},K?e("button",{className:"rd-mini",type:"button",title:a("newTab"),"aria-label":a("newTab"),onClick:()=>window.open(K,"_blank","noopener,noreferrer")},e(r,{name:"external",size:14})):null,e("button",{className:"rd-mini",type:"button",title:a("copyPath"),"aria-label":a("copyPath"),onClick:()=>{Xt(n.path,"copied")}},e(r,{name:"copy",size:14})),e("button",{className:"rd-mini",type:"button",disabled:$.capabilities?.open===!1,title:a("open"),"aria-label":a("open"),onClick:()=>{ft(n)}},e(r,{name:"app",size:14})),e("button",{className:"rd-mini",type:"button",disabled:$.capabilities?.reveal===!1,title:a("reveal"),"aria-label":a("reveal"),onClick:()=>{Mt(n)}},e(r,{name:"folder",size:14})),f?null:e("button",{className:"rd-mini",type:"button",ref:Ve=>{Xr.current=Ve},title:a("close"),"aria-label":a("close"),onClick:()=>I(null)},e(r,{name:"close",size:14})))),le?e("div",{className:"rd-modal-agent-bar"},typeof c.openInHost=="function"?e(Ot,{variant:"clear",size:"xs",theme:ye,glassDisabled:ze,icon:e(r,{name:"pane",size:12}),onClick:()=>{Rt(n)}},a("openInHost")):null,typeof c.attachToChat=="function"?e(Ot,{variant:te?"tinted":"clear",size:"xs",theme:ye,glassDisabled:ze,icon:e(r,{name:"attach",size:12}),onClick:()=>{xe(n)}},a("attachToChat")):null,typeof c.askAgent=="function"?[e(Ot,{key:"sum",variant:"clear",size:"xs",theme:ye,glassDisabled:ze,icon:e(r,{name:"doc",size:12}),onClick:()=>{pt(n,"summarize","current")}},a("ask.summarize")),e(Ot,{key:"rev",variant:"clear",size:"xs",theme:ye,glassDisabled:ze,icon:e(r,{name:"eye",size:12}),onClick:()=>{pt(n,"review","current")}},a("ask.review")),e(Ot,{key:"new",variant:"clear",size:"xs",theme:ye,glassDisabled:ze,icon:e(r,{name:"newChat",size:12}),onClick:()=>{pt(n,"inspect","new")}},a("ask.newChat"))]:null):null,e("div",{className:"rd-modal-body"},_e),e("div",{className:"rd-foot"},e("span",{className:"rd-foot-text"},w),e("span",{className:"rd-foot-text"},(n.sessionTitle?`${a("origin.present")}: ${n.sessionTitle}`:"")||n.rootLabel||"")))},Zr=n=>e("div",{className:"rd-backdrop",onPointerDown:f=>{f.target===f.currentTarget&&I(null)}},e(hn,{variant:"pane",theme:ye,glassDisabled:ze,className:"rd-modal",role:"dialog","aria-modal":"true","aria-label":n.name},jt(n,{inlineInspector:!1}))),Ca={className:"rd-root","data-window-drag-exclude":"true","data-layout":_?"floating":"embedded","data-theme":ye,...y?{"data-surface":y}:{},...u?{"data-host":u}:{},...cr?{"data-workbench":"split"}:{},...y==="inline"&&Number.isFinite(S)?{style:{"--rd-inline-max-h":`${Math.min(620,Math.max(260,S))}px`}}:{},ref:$e};if(_&&P.collapsed){let n=st.some(f=>Number.isFinite(f.mtime)&&Ke-f.mtime<Ns);return e("div",{...Ca,"data-rd-root":"collapsed"},e("style",{key:"rd-style"},zn),e(Ot,{variant:"pill",size:"md",pull:!1,theme:ye,glassDisabled:ze,className:"rd-pill","data-drag-pill":"true",onClick:()=>{if(ht.current){ht.current=!1;return}zt()},onPointerDown:D,onPointerMove:fe,onPointerUp:oe,onPointerCancel:oe,title:a("expand"),"aria-label":`${a("expand")} (${or.all})`},e("span",{className:"rd-pill-mark"},e(l,{avatar:P.avatar,size:13})),e("span",null,a("title")),e("span",{className:"rd-pill-n"},String(or.all)),n?e("span",{className:"rd-fresh","aria-hidden":"true"}):null),qe!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(hn,{variant:"toast",theme:ye,glassDisabled:ze,className:"rd-toast",role:"status"},qe)):null)}let jn=[],Ta="";for(let n=0;n<Math.min(gt.length,Ae);n+=1){let f=gt[n],g=Aa(f.mtime);P.showTime&&g!==Ta&&(Ta=g,jn.push(e("div",{className:"rd-day",key:`day-${g}-${n}`},Jn(f.mtime,Ke,b)))),jn.push(Er(f,n))}let fn=$.stats,Ea=e(t.Fragment,null,e("div",{className:"rd-tools"},e(yo,{value:Ge,onValueChange:tt,placeholder:a("search"),clearLabel:a("search.clear"),"aria-label":a("search"),theme:ye,glassDisabled:ze,start:e(r,{name:"search",size:13})}),e("div",{className:"rd-filter-top"},e(cn,{key:`filter-mode-${ye}`,role:"radiogroup","aria-label":a("organizer.title"),size:"xs",glassDisabled:ze,value:P.filterMode,onValueChange:Lt,options:[{value:"categories",label:a("organizer.filterTypes")},{value:"directories",label:a("organizer.filterDirectories")}]}),e("button",{type:"button",className:"rd-filter-edit",title:a("organizer.edit"),onClick:()=>Le(P.filterMode)},e(r,{name:"edit",size:12}),a("organizer.edit"))),e("div",{className:"rd-chips",role:"group","aria-label":a("title")},j.map(n=>e("button",{key:n.key,type:"button",className:"rd-chip","aria-pressed":(P.filterMode==="directories"?(Dr||"")===n.key:Br?.key===n.key)?"true":"false",onClick:()=>vt(n.key)},n.label,e("span",{className:"rd-chip-n"},String(n.count))))),Ut.size>0&&typeof c.attachToChat=="function"?e("div",{className:"rd-context-bar",role:"status"},e("span",{className:"rd-context-bar-label"},e(r,{name:"attach",size:12}),a("attached.count",{n:Ut.size})),e("button",{type:"button",className:"rd-link",onClick:()=>{Zt()}},a("attached.clear"))):null,e("div",{className:"rd-selection-slot"},Ee?e("div",{className:"rd-select-bar",role:"group","aria-label":a("select")},e("strong",{role:"status"},a("select.count",{n:st.filter(n=>Tt.has(n.path)).length})),e("button",{type:"button",className:"rd-link",disabled:we,title:a("select.all"),onClick:()=>ct(new Set(gt.map(n=>n.path)))},a("select.allShort")),e("button",{type:"button",className:"rd-icon",disabled:we,title:a("select.cancel"),onClick:Ar},e(r,{name:"close",size:13})),e(Ot,{variant:"danger",size:"xs",theme:ye,glassDisabled:ze,disabled:we||!st.some(n=>Tt.has(n.path)),onClick:n=>{St(n.currentTarget),Jr()}},we?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):a("select.trashShort"))):e("div",{className:"rd-select-toggle"},e("span",{className:"rd-select-hint"},a("select.hint")),e("button",{type:"button",className:"rd-link",disabled:we,onClick:()=>B(!0)},a("select"))))),($.status==="loading"||$.status==="idle")&&st.length===0?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,a("loading"))):$.status==="error"?e("div",{className:"rd-status",role:"alert"},e(r,{name:"spark",size:18}),e("span",null,a("error.title")),e("span",{style:{opacity:.7}},$.error||""),e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{h(!0)}},a("retry"))):gt.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(r,{name:"spark",size:18})),e("span",{className:"rd-empty-title"},st.length===0?a("empty.title"):a("empty.filtered")),e("span",{className:"rd-empty-hint"},st.length===0?a("empty.hint"):""),st.length===0?e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>Le("directories")},a("organizer.addDirectory")):null):e("div",{className:"rd-list",role:"list",tabIndex:0,ref:Rr,"data-select-mode":Ee,onScroll:n=>{let f=n.currentTarget;f.scrollHeight-f.scrollTop-f.clientHeight<160&&rt(g=>Math.min(gt.length,g+qn))}},jn,Ae<gt.length?e("div",{className:"rd-more"},e("span",null,a("more.count",{shown:Ae,total:gt.length})),e("button",{className:"rd-link",type:"button",onClick:()=>rt(n=>n+qn)},a("more"))):null),e("footer",{className:"rd-foot"},e("span",{className:"rd-foot-text"},($.status==="loading"||$.status==="idle")&&st.length===0?a("footer.loading"):[a("footer.count",{n:fn?.shown??st.length}),fn!==null&&fn.roots>0?e("span",{className:"rd-dot",key:"d1"}):null,e("button",{type:"button",key:"roots",className:"rd-root-link",title:a("organizer.edit"),onClick:()=>Le("directories")},a("footer.roots",{n:fn?.roots||0}))]),e("span",{className:"rd-foot-text"},P.showTime&&$.loadedAt>0?a("footer.updated",{time:Ln($.loadedAt)}):""))),Bo=()=>{if(Ie===null)return null;let n=Ie.item,f=Ie.targets.map(g=>{let w=Ie.active===g.sessionId,K=g.accountState==="missing"||g.accountState==="offline",te=bt!==null&&bt.sessionId===g.sessionId&&bt.confirmed===!0,_e=g.accountState==="missing"?"var(--rd-danger)":g.accountState==="offline"?"#b26a00":Ps[g.platform]||$r.other,le=[a(`platform.${g.platform}`),a(`kind.${g.kind}`),P.showTime?Rn(g.updatedAt,Ke,b):""].filter(Boolean);return g.accountState==="missing"?le.push(a("forward.missingTag")):g.accountState==="offline"&&le.push(a("forward.offlineTag")),e("button",{key:g.sessionId,type:"button",className:"rd-target","data-state":g.accountState,disabled:Ie.active!==null||bt!==null&&bt.busy===!0,onClick:()=>K?void et(g):void Re(g)},e("span",{className:"rd-dot-lg",style:{"--rd-hue":_e},"aria-hidden":"true"}),e("span",{className:"rd-target-text"},e("span",{className:"rd-target-title"},g.title||a(`platform.${g.platform}`)),e("span",{className:"rd-target-meta"},le.join(" \xB7 ")),te?e("span",{className:"rd-target-arm"},a("forward.removeConfirm")):null),w?e("span",{className:"rd-spinner sm","aria-hidden":"true"}):K?e(r,{name:"close",size:12}):e(r,{name:"send",size:12}))});return e("div",{className:"rd-sheet",role:"group","aria-label":a("forward.title")},e("div",{className:"rd-sheet-head"},e("button",{className:"rd-icon",type:"button",title:a("close"),"aria-label":a("close"),onClick:be},e(r,{name:"chevronDown",size:15,className:"rd-flip"})),e("span",{className:"rd-sheet-title"},e("span",{className:"rd-sheet-title-text"},a("forward.title")),e("span",{className:"rd-sheet-file",title:n.path},n.name))),e("div",{className:"rd-sheet-body"},Ie.phase==="loading"?e("div",{className:"rd-status",role:"status"},e("span",{className:"rd-spinner","aria-hidden":"true"}),e("span",null,a("forward.loading"))):Ie.phase==="error"?e("div",{className:"rd-status",role:"alert"},e(r,{name:"send",size:18}),e("span",null,a("forward.error")),e("span",{className:"rd-error-detail"},Ie.error||""),e(Ot,{variant:"clear",size:"sm",theme:ye,glassDisabled:ze,onClick:()=>{Nt(n)}},a("forward.retry"))):Ie.targets.length===0?e("div",{className:"rd-empty"},e("span",{className:"rd-empty-icon","aria-hidden":"true"},e(r,{name:"send",size:17})),e("span",{className:"rd-empty-hint"},a("forward.empty"))):e("div",{className:"rd-targets"},f),Ie.phase==="ready"&&Ie.targets.length>0?e("div",{className:"rd-sheet-notes"},e("p",{className:"rd-sheet-hint"},a("forward.hint")),e("p",{className:"rd-sheet-hint"},a("forward.addHint"))):null,Ie.phase==="ready"&&Ie.error!==null?e("p",{className:"rd-sheet-error",role:"alert"},Ie.error):null),e("div",{className:"rd-sheet-foot"},e("button",{className:"rd-link",type:"button",onClick:()=>{Xt(n.path,"copied")}},a("forward.copy"))))};return e("div",{...Ca,"data-rd-root":"expanded"},e("style",{key:"rd-style"},zn),e("section",{className:"rd-panel",role:"region","aria-label":a("title"),ref:Ft,..._?{"data-glass-host":""}:{}},_?e(on,{key:`panel-${ye}`,material:"clear",tint:ye==="dark"?.56:.66,blur:12,swell:!1,pull:!1,disabled:ze,optics:o}):null,_?e("span",{"aria-hidden":"true",className:"rd-panel-shadow"}):null,e("div",{className:"rd-panel-shell"},e("div",{className:"rd-ambient","aria-hidden":"true"}),e("div",{className:"rd-panel-body"},e("header",{className:"rd-head",title:_?a("dragHint"):void 0,onPointerDown:D,onPointerMove:fe,onPointerUp:oe,onPointerCancel:oe,onDoubleClick:n=>{_&&!Zn(n.target,n.currentTarget)&&ee()}},e("button",{className:"rd-mark rd-mark-button",type:"button",ref:lr,title:a("settings.open"),"aria-label":a("settings.open"),"aria-expanded":H,"aria-controls":"rd-settings",onClick:()=>re(n=>!n)},e(l,{avatar:P.avatar,size:15})),e("span",{className:"rd-heading"},e("span",{className:"rd-title"},e("span",{className:"rd-title-text"},a("title")),e("span",{className:"rd-count"},String(or.all))),e("span",{className:"rd-sub"},a(fn?.presentPending?"scan.pending":"subtitle"))),e("span",{className:"rd-head-actions"},it(!1),e("button",{className:"rd-icon rd-lang",type:"button",title:a(b==="zh"?"settings.switchEnglish":"settings.switchChinese"),onClick:()=>G(b==="zh"?"en":"zh")},b==="zh"?"EN":"\u4E2D"),typeof k=="function"?e("button",{className:"rd-icon",type:"button",title:a("layoutToggle"),onClick:()=>k(_?"embedded":"floating")},e(r,{name:"float",size:13})):null,e("button",{className:"rd-icon",type:"button",title:a("refresh"),"data-spinning":$.refreshing?"true":"false",onClick:()=>{h(!0)}},e(r,{name:"refresh",size:14})),_?e("button",{className:"rd-icon",type:"button",title:a("collapse"),onClick:zt},e(r,{name:"chevronDown",size:15})):null)),H?lt():cr?e("div",{className:"rd-workbench-grid"},e("div",{className:"rd-workbench-left"},Ea),e("div",{className:"rd-workbench-right","aria-label":a("workbench.inspector")},e(hn,{variant:"card",theme:ye,glassDisabled:ze,className:"rd-inspector-surface"},ve!==null?jt(ve,{inlineInspector:!0}):e("div",{className:"rd-inspector-empty"},e("span",{className:"rd-inspector-orb","aria-hidden":"true"},e(r,{name:"spark",size:22})),e("h3",{className:"rd-inspector-title"},a("workbench.selectPrompt")),e("p",{className:"rd-inspector-hint"},a("workbench.selectHint")))))):Ea,Ie!==null?Bo():null))),qe!==null?e("div",{className:"rd-toast-wrap",key:"toast"},e(hn,{variant:"toast",theme:ye,glassDisabled:ze,className:"rd-toast",role:"status"},qe)):null,ve!==null&&!cr?Zr(ve):null,q!==null?e(s,{initialTab:q,items:st,transport:c,activeLang:b,resolvedTheme:ye,glassDisabled:ze,t:a,onClose:ce,onSaved:yt}):null,_&&ve===null&&q===null?e("div",{className:"rd-resize-layer",role:"group","aria-label":a("resize.title")},["n","s","w","e","nw","ne","sw","se"].map(n=>e("button",{type:"button",key:n,className:`rd-resize-handle rd-resize-${n}`,"aria-label":`${a("resize.title")} \u2014 ${a(`resize.${n}`)}`,title:a("resize.hint"),onPointerDown:f=>ie(f,n),onKeyDown:f=>Gt(f,n),onDoubleClick:ot}))):null,e("div",{className:"rd-resize-guard","aria-hidden":"true"}),e("div",{className:"rd-heart-layer","aria-hidden":"true"},ae.map(n=>e("span",{key:n.id,className:"rd-heart-burst",style:{left:n.x,top:n.y}},[-26,-16,-7,8,18,28,2].map((f,g)=>e("span",{key:g,className:"rd-heart",style:{"--rd-heart-x":`${f}px`,"--rd-heart-y":`${-45-g%3*15}px`,"--rd-heart-delay":`${g*25}ms`,"--rd-heart-rotate":`${f/2}deg`}},e(r,{name:"heart",size:14})))))))}}var Fs="rd.recent-deliverables.v1";function Ma(t="",e="",r={}){let l=typeof r?.storageKey=="string"&&r.storageKey?r.storageKey:Fs,s=Array.isArray(r?.legacyStorageKeys)?r.legacyStorageKeys:[],i=t?t.replace(/\/+$/,""):"",c=u=>`${i}/${u.replace(/^\/+/,"")}`,m=(u={})=>({...e?{"x-rd-token":e}:{},...u});async function k(u,y={}){let S=await fetch(c(u),{credentials:"same-origin",cache:"no-store",...y,headers:m(y.headers||{})}),N=null;try{N=await S.json()}catch{N=null}if(!S.ok){let O=new Error(N?.message||N?.error||`HTTP ${S.status}`);throw O.status=S.status,O.code=N?.error,O.path=N?.path,O}return{response:S,data:N}}async function v(u,y={}){let{data:S}=await k(u,y);return S}function p(){try{let u=window.localStorage.getItem(l);if(u){let y=JSON.parse(u);if(y&&typeof y=="object")return y}for(let y of s){if(!y||y===l)continue;let S=window.localStorage.getItem(y);if(!S)continue;let N=JSON.parse(S);if(N&&typeof N=="object"){try{window.localStorage.setItem(l,JSON.stringify(Ur(N)))}catch{}return N}}}catch{}return null}return{list:({force:u}={})=>v(u?"api/recent-deliverables.list?force=1":"api/recent-deliverables.list"),getFileUrl:u=>`${c("api/recent-deliverables.file")}?path=${encodeURIComponent(u)}${e?`&token=${encodeURIComponent(e)}`:""}`,open:async(u,y="open")=>{let S=`api/recent-deliverables.open?path=${encodeURIComponent(u)}${y==="reveal"?"&action=reveal":""}`,N=await fetch(c(S),{method:"POST",credentials:"same-origin",headers:m()});if(N.status===204||N.ok)return{opened:!0};let O=null;try{O=await N.json()}catch{O=null}let X=new Error(O?.message||O?.error||`HTTP ${N.status}`);throw X.status=N.status,X.code=O?.error,X},deleteOne:(u,y)=>v("api/recent-deliverables.delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:u,token:y})}),deleteBatch:u=>v("api/recent-deliverables.delete-batch",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({files:u})}),rename:(u,y,S)=>v("api/recent-deliverables.rename",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:u,token:y,name:S})}),getOrganizer:()=>v("api/recent-deliverables.organizer"),saveOrganizer:(u,y)=>v("api/recent-deliverables.organizer",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({preferences:u,revision:y})}),getWeather:()=>v("api/recent-deliverables.weather"),async loadUiPrefs(){let u=p();try{let{response:y,data:S}=await k("api/recent-deliverables.prefs");if(y?.headers?.get?.("x-rd-prefs-initialized")==="0"&&u!==null){let X=Ur(u);try{await v("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(X)})}catch{}return X}let O=Ur({...u||{},...S||{}});try{window.localStorage.setItem(l,JSON.stringify(O))}catch{}return O}catch{return Ur(u)}},async saveUiPrefs(u){let y=!1;try{let S=Ur(p());window.localStorage.setItem(l,JSON.stringify({...S,...u})),y=!0}catch{y=!1}try{return await v("api/recent-deliverables.prefs",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(u)}),!0}catch{return y}}}}var To="/api/dsh-im-connect/channels",Eo="/api/dsh-im-connect/sessions/remove",Is=["weixin","wecom","qq","feishu","lark","dingtalk","telegram","discord","slack"];function zo(t){let e=new Map;for(let l of Array.isArray(t?.channels)?t.channels:[])for(let s of Array.isArray(l?.accounts)?l.accounts:[])s===null||typeof s!="object"||typeof s.id!="string"||e.set(s.id,{name:typeof s.name=="string"?s.name:"",connected:s.connected===!0,status:typeof s.status=="string"?s.status:""});let r=[];for(let l of Array.isArray(t?.groups)?t.groups:[]){let s=typeof l?.id=="string"?l.id:"";if(Is.includes(s))for(let i of Array.isArray(l?.sessions)?l.sessions:[]){if(i===null||typeof i!="object"||typeof i.sessionId!="string"||i.sessionId.length===0||i.muted===!0||i.detached===!0)continue;let c=typeof i.channel=="string"?i.channel:"",m=c===""?void 0:e.get(c);r.push({sessionId:i.sessionId,platform:s,kind:i.kind==="group"?"group":"dm",title:typeof i.title=="string"?i.title.trim():"",updatedAt:typeof i.updatedAt=="string"&&Date.parse(i.updatedAt)||0,channelId:c,accountName:m===void 0?"":m.name,accountStatus:m===void 0?"":m.status,accountState:c===""||m===void 0?c===""?"unknown":"missing":m.connected===!0?"connected":"offline"})}}return r.sort((l,s)=>s.updatedAt-l.updatedAt),r}function Lo(t,e="zh"){let r=JSON.stringify(t);return e==="zh"?`\u3010\u8F6C\u53D1\u6210\u54C1\u3011\u628A\u8FD9\u4E2A\u5DF2\u7ECF\u5B58\u5728\u7684\u6587\u4EF6\u53D1\u9001\u5230\u672C\u5BF9\u8BDD\uFF1A
\u53EA\u8C03\u7528 present \u5DE5\u5177\uFF0C\u53C2\u6570\u4E3A {"files":[{"path":${r},"description":"\u8F6C\u53D1\u6210\u54C1"}]}\u3002
\u4E0D\u8981\u4FEE\u6539\u3001\u79FB\u52A8\u6216\u65B0\u5EFA\u4EFB\u4F55\u6587\u4EF6\uFF1B\u5B8C\u6210\u540E\u53EA\u56DE\u590D\u4E00\u53E5\u300C\u5DF2\u53D1\u9001\u300D\u3002
\u6587\u4EF6\uFF1A${t}`:`[Forward deliverable] Send this existing file into this conversation:
Call only the present tool with {"files":[{"path":${r},"description":"Forwarded deliverable"}]}.
Do not modify, move, or create any file; reply with a short "sent".
File: ${t}`}var No="recent-deliverables",Os="rd.recent-deliverables.v1",Gs=["dsh.recent-deliverables.v1"],Po="data-ds-dark-theme",tr={context:null,sessionRemote:null,locale:null,hostLocale:"",themeService:null,hostTheme:void 0},Sa=new Set,Ao=()=>{for(let t of[...Sa])try{t()}catch{}};function Hs(){return en(tr.hostLocale||void 0)}function $s(){try{let t=tr.themeService?.getSnapshot?.()?.active?.colorScheme;if(t==="dark"||t==="light")return t}catch{}if(typeof document<"u"&&document.body)return document.body.hasAttribute(Po)?"dark":"light"}function Yn(){let t=$s();t!==tr.hostTheme&&(tr.hostTheme=t,Ao())}function Us(t,e){let r=tr.locale;if(!(r===null||typeof r.bind!="function"))try{let l=r.bind(No)(t,e);return typeof l=="string"&&l!==t?l:void 0}catch{return}}async function Ro(t){try{return await t.json()}catch{return null}}function Ws(){return{...Ma("","",{storageKey:Os,legacyStorageKeys:Gs}),async listForwardTargets(){let e=await fetch(To,{credentials:"same-origin",cache:"no-store"});if(e.status===404)throw new Error(Qt(Hs(),"forward.unavailable"));if(!e.ok)throw new Error(`HTTP ${e.status}`);let r=await Ro(e);if(r?.ok!==!0)throw new Error(typeof r?.error=="string"?r.error:"not-ok");return zo(r)},async sendForward(e,r,l){let s=l==="en"?"en":"zh";if(r.accountState==="missing")throw new Error(Qt(s,"forward.accountMissing"));if(r.accountState==="offline")throw new Error(Qt(s,"forward.accountOffline"));let i=tr.context,c=tr.sessionRemote??(typeof i?.get=="function"?i.get("remote.session")??i.get("remote")?.session:void 0)??null;if(c==null||typeof c.prompt!="function")throw new Error(Qt(s,"forward.unavailable"));let m=`recent-deliverables-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;await c.prompt({requestId:m,sessionId:r.sessionId,mode:"queue",content:[{type:"text",text:Lo(e.path,s)}]},new AbortController().signal)},async removeForwardTarget(e){let r=await fetch(Eo,{method:"POST",credentials:"same-origin",headers:{"content-type":"application/json","x-dsh-im-connect-client":"1"},body:JSON.stringify({sessionId:e})});if(!r.ok)throw new Error(`HTTP ${r.status}`);let l=await Ro(r);if(l?.ok!==!0)throw new Error(typeof l?.error=="string"?l.error:"not-ok")}}}var _s=ka(Cn.default),Xs=Ws();function Vs(){let[,t]=Cn.default.useReducer(e=>e+1,0);return Cn.default.useEffect(()=>(Sa.add(t),()=>{Sa.delete(t)}),[]),Cn.default.createElement(_s,{transport:Xs,layout:"floating",hostName:"dsh",hostLocale:tr.hostLocale||void 0,theme:tr.hostTheme,translateOverride:Us})}var qs=["slots"];function Ys(t){if(tr.context=t,t.inject(["remote"],e=>{let r=e.remote?.session;r!=null&&(tr.sessionRemote=r)}),t.inject(["remote.session"],e=>{let r=e["remote.session"];r!=null&&(tr.sessionRemote=r)}),t.inject(["locale"],e=>{let r=e.locale;tr.locale=r;let l=()=>{try{tr.hostLocale=String(r.getSnapshot?.().active||"")}catch{tr.hostLocale=""}Ao()};e.effect(()=>r.subscribe(l),"recent-deliverables: locale sync"),e.effect(()=>{try{return r.register(No,Qr)}catch{return()=>{}}},"recent-deliverables: dictionaries"),l()}),t.inject(["theme"],e=>{tr.themeService=e.theme;try{let r=e.theme?.subscribe?.(Yn);typeof r=="function"&&e.effect(()=>r,"recent-deliverables: theme sync")}catch{}Yn()}),typeof document<"u"&&document.body&&typeof MutationObserver=="function"){let e=new MutationObserver(Yn);e.observe(document.body,{attributes:!0,attributeFilter:[Po]}),t.effect(()=>()=>e.disconnect(),"recent-deliverables: theme observer")}Yn(),t.slots.inject("shell.overlay",()=>t.slots.register({name:"shell.overlay",id:"recent-deliverables",order:25},Vs))}

return module.exports;}})
