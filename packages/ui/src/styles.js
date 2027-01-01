export const PANEL_CSS = `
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
.rd-meta-part:not(:first-child)::before{content:' · ';white-space:pre;opacity:.65}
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

`
