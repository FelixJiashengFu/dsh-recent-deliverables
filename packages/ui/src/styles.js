export const PANEL_CSS = `
html,body{margin:0;padding:0;background:transparent}
.rd-root{
  position:fixed;top:var(--dsh-frame-overlay-top,24px);right:16px;z-index:40;
  display:flex;flex-direction:column;align-items:flex-end;gap:8px;
  font-family:var(--dsw-font-family,var(--font-sans,var(--vscode-font-family,ui-sans-serif,system-ui,-apple-system,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif)));
  font-size:12px;line-height:1.4;color:var(--rd-ink);-webkit-font-smoothing:antialiased;
  --rd-ink:var(--dsh-claude-ink-strong,var(--color-text-primary,var(--vscode-foreground,#141413)));
  --rd-ink-2:var(--dsh-claude-ink-2,var(--color-text-secondary,var(--vscode-descriptionForeground,#5f5f5b)));
  --rd-ink-3:var(--dsh-claude-ink-3,var(--color-text-tertiary,var(--vscode-disabledForeground,#8a8a85)));
  --rd-surface:var(--dsh-claude-card,var(--color-background-primary,var(--vscode-sideBar-background,var(--vscode-editor-background,#ffffff))));
  --rd-canvas:var(--dsh-claude-canvas,var(--color-background-secondary,var(--vscode-editor-background,#fcfcfb)));
  --rd-chip:var(--dsh-claude-chip,var(--color-background-tertiary,var(--vscode-badge-background,#f4f4f2)));
  --rd-line:var(--dsh-claude-divider,var(--color-border-primary,var(--vscode-panel-border,var(--vscode-widget-border,#e6e6e5))));
  --rd-hover:var(--dsh-claude-hover-bg,var(--color-background-secondary,var(--vscode-list-hoverBackground,rgba(20,20,19,.06))));
  --rd-accent:var(--dsw-alias-brand-primary,var(--color-ring-primary,var(--vscode-textLink-foreground,#d97757)));
  --rd-serif:var(--dsh-claude-font-serif,ui-serif,"Iowan Old Style",Georgia,"Times New Roman",serif);
  --rd-ease:var(--dsh-claude-ease-settle,cubic-bezier(.22,1,.36,1));
  --rd-open:var(--dsh-claude-duration-open,.24s);
}
@media (prefers-color-scheme: dark){
  .rd-root:not([data-theme="light"]){
    --rd-ink:var(--dsh-claude-ink-strong,var(--color-text-primary,var(--vscode-foreground,#ecece8)));
    --rd-ink-2:var(--dsh-claude-ink-2,var(--color-text-secondary,var(--vscode-descriptionForeground,#b5b5ae)));
    --rd-ink-3:var(--dsh-claude-ink-3,var(--color-text-tertiary,var(--vscode-disabledForeground,#878780)));
    --rd-surface:var(--dsh-claude-card,var(--color-background-primary,var(--vscode-sideBar-background,var(--vscode-editor-background,#1e1e1c))));
    --rd-canvas:var(--dsh-claude-canvas,var(--color-background-secondary,var(--vscode-editor-background,#161614)));
    --rd-chip:var(--dsh-claude-chip,var(--color-background-tertiary,var(--vscode-badge-background,#2b2b28)));
    --rd-line:var(--dsh-claude-divider,var(--color-border-primary,var(--vscode-panel-border,var(--vscode-widget-border,#333330))));
    --rd-hover:var(--dsh-claude-hover-bg,var(--color-background-secondary,var(--vscode-list-hoverBackground,rgba(255,255,255,.07))));
  }
}
.rd-root[data-theme="dark"], body.vscode-dark .rd-root, body.vscode-high-contrast .rd-root{
  --rd-ink:var(--dsh-claude-ink-strong,var(--color-text-primary,var(--vscode-foreground,#ecece8)));
  --rd-ink-2:var(--dsh-claude-ink-2,var(--color-text-secondary,var(--vscode-descriptionForeground,#b5b5ae)));
  --rd-ink-3:var(--dsh-claude-ink-3,var(--color-text-tertiary,var(--vscode-disabledForeground,#878780)));
  --rd-surface:var(--dsh-claude-card,var(--color-background-primary,var(--vscode-sideBar-background,var(--vscode-editor-background,#1e1e1c))));
  --rd-canvas:var(--dsh-claude-canvas,var(--color-background-secondary,var(--vscode-editor-background,#161614)));
  --rd-chip:var(--dsh-claude-chip,var(--color-background-tertiary,var(--vscode-badge-background,#2b2b28)));
  --rd-line:var(--dsh-claude-divider,var(--color-border-primary,var(--vscode-panel-border,var(--vscode-widget-border,#333330))));
  --rd-hover:var(--dsh-claude-hover-bg,var(--color-background-secondary,var(--vscode-list-hoverBackground,rgba(255,255,255,.07))));
}
.rd-root[data-layout="embedded"]{
  position:relative;top:auto;right:auto;left:auto;z-index:1;
  width:100%;height:100vh;height:100dvh;align-items:stretch;gap:0;
}
.rd-panel{position:relative;box-sizing:border-box;width:var(--rd-panel-width,336px);height:var(--rd-panel-height,auto);min-width:min(300px,calc(100vw - 16px));min-height:min(280px,calc(100vh - 16px));max-width:calc(100vw - 16px);max-height:var(--rd-panel-max-height,min(64vh,560px));display:flex;flex-direction:column;background:var(--rd-surface);border:1px solid var(--rd-line);border-radius:15px;box-shadow:0 20px 44px -24px rgba(20,20,19,.42),0 2px 8px -3px rgba(20,20,19,.16);overflow:hidden;animation:rd-in var(--rd-open) var(--rd-ease)}
.rd-root[data-layout="embedded"] .rd-panel{width:100%;height:100%;min-width:0;min-height:0;max-width:none;max-height:none;border-radius:0;border:0;box-shadow:none;animation:none}
.rd-head{display:flex;align-items:flex-start;gap:9px;padding:12px 12px 10px;cursor:grab;touch-action:none;user-select:none}
.rd-root[data-layout="embedded"] .rd-head{cursor:default}
.rd-root[data-dragging="true"] .rd-head,.rd-root[data-dragging="true"] .rd-pill{cursor:grabbing}
.rd-root[data-dragging="true"]{animation:none}
.rd-mark{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 12%,transparent)}
.rd-mark-button{border:0;padding:0;cursor:pointer;font:inherit;overflow:hidden}
.rd-mark-button:hover{box-shadow:0 0 0 2px color-mix(in srgb,var(--rd-accent) 45%,transparent)}
.rd-mark-button:focus-visible{outline:2px solid var(--rd-accent);outline-offset:3px}
.rd-avatar-image{width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block}
.rd-avatar-emoji{font-size:20px;line-height:1;overflow:hidden;max-width:100%;text-overflow:ellipsis;white-space:nowrap}
.rd-pill-mark{width:20px;height:20px;border-radius:6px;display:grid;place-items:center;color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 12%,transparent);overflow:hidden}
.rd-pill-mark .rd-avatar-emoji{font-size:15px}
.rd-lang{width:28px;font-size:10px;font-weight:650;font-family:inherit}
.rd-settings{padding:0 14px 14px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;flex:1;min-height:0}
.rd-settings-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:2px}
.rd-settings-title{font-weight:600;font-size:13px;color:var(--rd-ink)}
.rd-settings-group{display:flex;flex-direction:column;gap:8px}
.rd-settings-label{font-size:11px;font-weight:600;color:var(--rd-ink-2)}
.rd-settings-hint{font-size:10.5px;color:var(--rd-ink-3);line-height:1.6;margin:0}
.rd-settings-languages{display:flex;gap:5px;flex-wrap:wrap}
.rd-settings-choice{border:1px solid var(--rd-line);border-radius:8px;background:var(--rd-canvas);color:var(--rd-ink-2);font:inherit;cursor:pointer;padding:6px 10px}
.rd-settings-choice[aria-pressed="true"]{border-color:var(--rd-accent);color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 10%,var(--rd-surface))}
.rd-settings-choice:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-avatar-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.rd-avatar-choice{height:42px;display:grid;place-items:center;font-size:24px;padding:0}
.rd-settings-custom{padding:0 9px;font-size:14px;height:32px}
.rd-settings-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.rd-heading{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;padding-top:1px}
.rd-title{font-family:var(--rd-serif);font-size:15px;font-weight:600;letter-spacing:.005em;color:var(--rd-ink);display:flex;align-items:center;gap:6px}
.rd-count{flex:none;font-family:inherit;font-size:10px;font-weight:600;letter-spacing:.02em;color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 13%,transparent);border-radius:999px;padding:1px 6px;line-height:1.5}
.rd-sub{font-size:10.5px;color:var(--rd-ink-3);letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-title-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rd-head-actions{flex:none;display:flex;align-items:center;gap:1px;margin-right:-4px;margin-top:-2px}
.rd-icon{flex:none;width:24px;height:24px;display:grid;place-items:center;border:none;border-radius:7px;background:transparent;color:var(--rd-ink-3);cursor:pointer;transition:background var(--rd-open) var(--rd-ease),color var(--rd-open) var(--rd-ease)}
.rd-icon:hover{background:var(--rd-hover);color:var(--rd-ink)}
.rd-icon:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-icon[data-spinning="true"] svg{animation:rd-spin 1s linear infinite}
.rd-tools{padding:0 12px 9px;display:flex;flex-direction:column;gap:8px}
.rd-search{position:relative;display:block}
.rd-search svg{position:absolute;left:8px;top:50%;transform:translateY(-50%);color:var(--rd-ink-3);pointer-events:none}
.rd-input{box-sizing:border-box;width:100%;height:28px;border-radius:8px;border:1px solid var(--rd-line);background:var(--rd-canvas);color:var(--rd-ink);font:inherit;font-size:11.5px;padding:0 8px 0 27px;outline:none;transition:border-color var(--rd-open) var(--rd-ease)}
.rd-input::placeholder{color:var(--rd-ink-3)}
.rd-input:focus{border-color:color-mix(in srgb,var(--rd-accent) 55%,var(--rd-line))}
.rd-root .rd-chips{display:flex;gap:5px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none!important;scrollbar-gutter:auto!important;padding:2px 1px 3px;-ms-overflow-style:none}
.rd-root .rd-chips::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}
.rd-chip{flex:none;height:22px;padding:0 9px;border-radius:999px;border:1px solid var(--rd-line);background:transparent;color:var(--rd-ink-2);font:inherit;font-size:10.5px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;transition:background var(--rd-open) var(--rd-ease),color var(--rd-open) var(--rd-ease),border-color var(--rd-open) var(--rd-ease)}
.rd-chip:hover{background:var(--rd-hover);color:var(--rd-ink)}
.rd-chip[aria-pressed="true"]{background:color-mix(in srgb,var(--rd-accent) 13%,transparent);border-color:color-mix(in srgb,var(--rd-accent) 38%,transparent);color:var(--rd-accent)}
.rd-chip:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-chip-n{font-size:9.5px;opacity:.72}
.rd-list{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;border-top:1px solid var(--rd-line);padding:4px 0 6px;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--rd-ink-3) 40%,transparent) transparent}
.rd-list::-webkit-scrollbar{width:8px}
.rd-list::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--rd-ink-3) 32%,transparent);border-radius:999px;border:2px solid transparent;background-clip:content-box}
.rd-day{font-size:9.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--rd-ink-3);padding:8px 12px 4px}
.rd-row{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 27px;gap:3px 8px;align-items:start;padding:7px 10px 7px 12px;border-radius:9px;margin:0 4px;transition:background var(--rd-open) var(--rd-ease)}
.rd-row:hover{background:var(--rd-hover)}
.rd-main{grid-column:1;grid-row:1;flex:1;min-width:0;display:flex;align-items:flex-start;gap:9px;background:none;border:none;padding:0;margin:0;font:inherit;color:inherit;text-align:left}
.rd-main:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px;border-radius:8px}
.rd-tile{flex:none;width:29px;height:29px;margin-top:3px;border:0;padding:0;cursor:pointer;border-radius:8px;display:grid;place-items:center;font-family:var(--dsh-claude-font-code,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:8.5px;font-weight:700;letter-spacing:.01em;color:var(--rd-hue,var(--rd-ink-2));background:color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 14%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--rd-hue,var(--rd-ink-3)) 18%,transparent)}
.rd-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-name{font-size:12px;font-weight:520;color:var(--rd-ink);letter-spacing:-.005em;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:anywhere;line-height:1.5}
.rd-meta{font-size:10px;color:var(--rd-ink-3);display:block;white-space:normal;overflow:visible;overflow-wrap:anywhere;line-height:1.55}
.rd-meta-part:not(:first-child)::before{content:' · ';white-space:pre;opacity:.65}
.rd-dot{width:2px;height:2px;border-radius:50%;background:currentColor;opacity:.55;flex:none}
.rd-badge{flex:none;white-space:nowrap;min-width:max-content;display:inline-flex;line-height:16px;margin-top:1px;font-size:9px;letter-spacing:.02em;color:var(--rd-accent);border-radius:4px;padding:0 4px;background:color-mix(in srgb,var(--rd-accent) 11%,transparent)}
.rd-desc{font-family:var(--rd-serif);font-size:11px;line-height:1.45;color:var(--rd-ink-2);display:block;white-space:normal;overflow:visible;overflow-wrap:anywhere;margin-top:1px}
.rd-actions{grid-column:1;grid-row:2;margin-left:38px;flex:none;display:flex;align-items:center;gap:1px;opacity:.55;height:20px;transition:opacity var(--rd-open) var(--rd-ease)}
.rd-row:hover .rd-actions,.rd-row:focus-within .rd-actions{opacity:1}
.rd-mini{flex:none;width:22px;height:22px;display:grid;place-items:center;border:none;border-radius:6px;background:transparent;color:var(--rd-ink-3);cursor:pointer;transition:background var(--rd-open) var(--rd-ease),color var(--rd-open) var(--rd-ease)}
.rd-mini:hover{background:var(--rd-hover);color:var(--rd-ink)}
.rd-mini:disabled{opacity:.4;cursor:default}
.rd-mini:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-delete{grid-column:2;grid-row:1;margin:3px 0 0;align-self:start;box-sizing:border-box;padding:0;line-height:0;position:relative;flex:none;display:grid;place-items:center;width:27px;height:27px;border:1px solid color-mix(in srgb,#dc8e9b 30%,var(--rd-line));border-radius:10px;background:color-mix(in srgb,#dc8e9b 12%,var(--rd-surface));color:var(--rd-accent);cursor:pointer;touch-action:none;user-select:none;transition:transform .18s ease,background .18s ease}
.rd-delete svg{display:block;place-self:center}
.rd-delete:hover{background:color-mix(in srgb,#dc8e9b 24%,var(--rd-surface))}
.rd-delete:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-delete:disabled{opacity:.45;cursor:wait;transform:none}
.rd-name-line{display:flex;align-items:flex-start;flex-wrap:wrap;min-width:0;gap:3px 6px}
.rd-name-button{flex:1 1 110px;display:block;min-width:0;max-width:100%;border:0;background:transparent;padding:0;cursor:text;text-align:left;font:inherit;font-size:12px;font-weight:520;transition:opacity .16s ease}
.rd-name-button:hover,.rd-name-button:focus-visible{opacity:.62}
.rd-name-button:focus-visible{outline:1px solid var(--rd-accent);outline-offset:2px;border-radius:3px}
.rd-rename{box-sizing:border-box;width:100%;min-width:0;border:1px solid var(--rd-accent);border-radius:5px;background:var(--rd-canvas);color:var(--rd-ink);font:inherit;font-size:12px;padding:2px 4px;outline:none}
.rd-details{display:block;width:100%;min-width:0;background:none;border:0;margin:0;padding:0;color:inherit;text-align:left;cursor:pointer;font:inherit}
.rd-details:focus-visible,.rd-tile:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px;border-radius:5px}
.rd-selection-slot{position:relative;box-sizing:border-box;height:32px;min-height:32px;flex:none}
.rd-select-toggle,.rd-select-bar{position:absolute;inset:0;box-sizing:border-box;display:flex;align-items:center;gap:5px;min-width:0}
.rd-select-toggle{justify-content:space-between}
.rd-select-hint{font-size:9px;color:var(--rd-ink-3);min-width:0}
.rd-select-bar{padding:3px 5px;border-radius:8px;background:color-mix(in srgb,var(--rd-accent) 8%,var(--rd-surface));font-size:10px;white-space:nowrap;overflow:hidden}
.rd-select-bar strong{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;color:var(--rd-accent);font-weight:600}
.rd-select-bar .rd-link{font-size:10px;flex:none;padding:3px 5px}
.rd-select-bar .rd-btn{font-size:10px;padding:4px 7px;white-space:nowrap;flex:none}
.rd-row[data-selected="true"]{background:color-mix(in srgb,var(--rd-accent) 13%,var(--rd-surface))}
.rd-list[data-select-mode="true"] .rd-actions{visibility:hidden;pointer-events:none}
.rd-list[data-select-mode="true"] .rd-tile{visibility:hidden}
.rd-check{appearance:none;position:absolute;left:15.5px;top:13.5px;box-sizing:border-box;display:grid;place-items:center;width:22px;height:22px;margin:0;z-index:1;border:1px solid var(--rd-line);border-radius:6px;background:var(--rd-canvas);cursor:pointer}
.rd-check:checked{border-color:var(--rd-accent);background:var(--rd-accent)}
.rd-check:checked::after{content:"";display:block;width:5px;height:9px;border:solid #fff9f1;border-width:0 2px 2px 0;transform:rotate(45deg);margin-top:-3px}
.rd-check:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-list[data-sweeping="true"]{user-select:none;touch-action:none}
.rd-now{display:flex;align-items:center;gap:6px;min-height:15px;font-size:10px;line-height:15px;color:var(--rd-ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}
.rd-now time{color:var(--rd-ink-2)}
.rd-head-actions .rd-now{display:inline-flex;flex:none;flex-direction:row;align-items:center;gap:5px;margin-right:5px;min-height:24px}
.rd-weather-emoji{font-size:13px;line-height:15px}
.rd-weather-emoji[data-stale="true"]{opacity:.55}
.rd-weather-details{font-size:10.5px;line-height:1.6;color:var(--rd-ink-2)}
.rd-weather-sources{display:flex;align-items:center;gap:8px;font-size:10px}
.rd-weather-sources a{color:var(--rd-accent);text-decoration:none}
.rd-weather-sources a:hover{text-decoration:underline}
.rd-heart-layer{position:absolute;inset:0;pointer-events:none;overflow:visible;z-index:110}
.rd-heart-burst{position:absolute;width:0;height:0;pointer-events:none}
.rd-heart{position:absolute;left:-7px;top:-8px;width:14px;height:14px;color:#e7a0b7;opacity:0;animation:rd-heart-pop 1.15s cubic-bezier(.2,.65,.3,1) both;animation-delay:var(--rd-heart-delay)}
.rd-heart svg{display:block;fill:currentColor;stroke:#f5c9d7;filter:drop-shadow(0 1px 2px #50304025)}
@keyframes rd-heart-pop{0%{opacity:0;transform:translate(0,0) scale(.35)}15%{opacity:.95}75%{opacity:.65}100%{opacity:0;transform:translate(var(--rd-heart-x),var(--rd-heart-y)) scale(.75) rotate(var(--rd-heart-rotate))}}
@keyframes rd-heart-fade{0%,100%{opacity:0}35%,65%{opacity:.85}}
@media(prefers-reduced-motion:reduce){.rd-heart{animation:rd-heart-fade .3s linear both;animation-delay:0s}.rd-panel,.rd-backdrop,.rd-modal,.rd-toast{animation:none}.rd-pill:hover{transform:none}.rd-spinner,.rd-icon[data-spinning="true"] svg{animation-duration:2.4s}.rd-delete:hover{transform:none}}
.rd-more{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px;color:var(--rd-ink-3);font-size:10px}
.rd-empty{padding:26px 22px 30px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;flex:1}
.rd-empty-icon{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 11%,transparent);margin-bottom:2px}
.rd-empty-title{font-family:var(--rd-serif);font-size:13px;color:var(--rd-ink)}
.rd-empty-hint{font-size:10.5px;line-height:1.6;color:var(--rd-ink-3);max-width:230px}
.rd-status{padding:26px 20px;text-align:center;font-size:11px;color:var(--rd-ink-3);display:flex;flex-direction:column;align-items:center;gap:8px;flex:1}
.rd-spinner{width:15px;height:15px;border-radius:50%;border:1.6px solid color-mix(in srgb,var(--rd-ink-3) 28%,transparent);border-top-color:var(--rd-accent);animation:rd-spin .9s linear infinite}
.rd-spinner.sm{width:12px;height:12px;border-width:1.4px}
.rd-link{border:none;background:none;font:inherit;font-size:11px;color:var(--rd-accent);cursor:pointer;padding:2px 4px;border-radius:5px}
.rd-link:hover{background:color-mix(in srgb,var(--rd-accent) 10%,transparent)}
.rd-foot{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px 6px 12px;border-top:1px solid var(--rd-line);font-size:10px;color:var(--rd-ink-3);background:color-mix(in srgb,var(--rd-canvas) 55%,transparent)}
.rd-foot-text{display:flex;align-items:center;gap:5px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-root-link{border:0;padding:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:color-mix(in srgb,currentColor 30%,transparent)}
.rd-root-link:hover{color:var(--rd-accent)}
.rd-filter-top{display:flex;align-items:center;justify-content:space-between;gap:7px;min-width:0}
.rd-filter-modes{display:inline-flex;flex:none;gap:1px;padding:2px;background:var(--rd-canvas);border:1px solid var(--rd-line);border-radius:999px}
.rd-filter-modes button{border:0;background:transparent;color:var(--rd-ink-3);font:inherit;font-size:9.5px;padding:3px 7px;border-radius:999px;cursor:pointer;white-space:nowrap}
.rd-filter-modes button[aria-pressed='true']{background:var(--rd-chip);color:var(--rd-ink)}
.rd-filter-edit{min-width:0;display:inline-flex;align-items:center;gap:4px;border:0;padding:3px 0;background:transparent;color:var(--rd-ink-3);font:inherit;font-size:9.5px;cursor:pointer;text-align:right}
.rd-filter-edit svg{flex:none}
.rd-filter-edit:hover{color:var(--rd-accent)}
.rd-root .rd-filter-top button:focus-visible,.rd-root-link:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-pill{display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 11px 0 9px;border-radius:999px;border:1px solid var(--rd-line);background:var(--rd-surface);color:var(--rd-ink);box-shadow:0 8px 22px -14px rgba(20,20,19,.4),0 1px 4px -2px rgba(20,20,19,.14);cursor:grab;touch-action:none;user-select:none;font:inherit;font-size:11.5px;font-weight:520;transition:transform var(--rd-open) var(--rd-ease),box-shadow var(--rd-open) var(--rd-ease),background var(--rd-open) var(--rd-ease)}
.rd-pill:hover{transform:translateY(-1px);box-shadow:0 12px 26px -14px rgba(20,20,19,.45),0 2px 6px -2px rgba(20,20,19,.16)}
.rd-pill:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-pill-n{font-size:10px;font-weight:600;color:var(--rd-accent);font-variant-numeric:tabular-nums}
.rd-fresh{width:5px;height:5px;border-radius:50%;background:var(--rd-accent);flex:none}
.rd-backdrop{position:fixed;inset:0;z-index:80;display:grid;place-items:center;padding:24px;background:color-mix(in srgb,#141413 46%,transparent);animation:rd-fade var(--rd-open) var(--rd-ease)}
.rd-root[data-layout="embedded"] .rd-backdrop{padding:10px}
.rd-modal{width:min(1040px,92vw);height:min(84vh,880px);display:flex;flex-direction:column;background:var(--rd-surface);border:1px solid var(--rd-line);border-radius:16px;overflow:hidden;box-shadow:0 40px 90px -40px rgba(20,20,19,.6),0 10px 28px -16px rgba(20,20,19,.34);animation:rd-pop var(--rd-open) var(--rd-ease)}
.rd-root[data-layout="embedded"] .rd-modal{width:100%;height:100%;max-width:none;max-height:none;border-radius:12px}
.rd-modal-head{flex:none;display:flex;align-items:center;gap:10px;padding:9px 10px 9px 14px;border-bottom:1px solid var(--rd-line)}
.rd-modal-tile{flex:none;width:26px;height:26px;border-radius:7px;display:grid;place-items:center;font-family:var(--dsh-claude-font-code,ui-monospace,Menlo,monospace);font-size:8px;font-weight:700;color:var(--rd-hue);background:color-mix(in srgb,var(--rd-hue) 14%,transparent)}
.rd-modal-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.rd-modal-name{font-size:12.5px;font-weight:560;color:var(--rd-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd-modal-path{font-size:10px;color:var(--rd-ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:rtl;text-align:left}
.rd-modal-actions{flex:none;display:flex;align-items:center;gap:2px}
.rd-modal-body{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--rd-canvas);overflow:hidden}
.rd-preview-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;border-bottom:1px solid var(--rd-line);background:var(--rd-surface);font-size:10.5px;color:var(--rd-ink-3)}
.rd-text-preview{flex:1;min-height:0;margin:0;padding:14px 16px;overflow:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;line-height:1.55;color:var(--rd-ink);white-space:pre-wrap;word-break:break-word;background:var(--rd-canvas)}
.rd-frame{flex:1;width:100%;height:100%;border:0;background:#fff}
.rd-image-wrap{flex:1;min-height:0;overflow:auto;display:grid;place-items:center;padding:18px}
.rd-image{max-width:100%;max-height:100%;display:block;border-radius:6px;box-shadow:0 10px 30px -18px rgba(20,20,19,.5);background:var(--rd-surface)}
.rd-nopreview{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:32px;text-align:center}
.rd-nopreview-icon{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;color:var(--rd-accent);background:color-mix(in srgb,var(--rd-accent) 11%,transparent)}
.rd-nopreview-text{font-family:var(--rd-serif);font-size:13px;color:var(--rd-ink-2);max-width:340px;line-height:1.6}
.rd-nopreview-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.rd-btn{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:8px;border:1px solid var(--rd-line);background:transparent;color:var(--rd-ink);font:inherit;font-size:11.5px;cursor:pointer;transition:background var(--rd-open) var(--rd-ease),border-color var(--rd-open) var(--rd-ease)}
.rd-btn:hover{background:var(--rd-hover)}
.rd-btn:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-toast{position:fixed;bottom:22px;right:16px;z-index:90;max-width:320px;padding:8px 12px;border-radius:9px;background:var(--rd-surface);border:1px solid var(--rd-line);color:var(--rd-ink);font-size:11.5px;box-shadow:0 14px 34px -18px rgba(20,20,19,.5);animation:rd-in var(--rd-open) var(--rd-ease)}
.rd-resize-layer{position:absolute;inset:0;pointer-events:none;z-index:60}
.rd-resize-handle{position:absolute;box-sizing:border-box;display:block;border:0;background:transparent;padding:0;margin:0;touch-action:none;user-select:none;pointer-events:auto;border-radius:5px}
.rd-resize-handle:hover,.rd-resize-handle:focus-visible{background:color-mix(in srgb,var(--rd-accent) 18%,transparent)}
.rd-resize-handle:focus-visible{outline:2px solid var(--rd-accent);outline-offset:1px}
.rd-resize-n,.rd-resize-s{height:10px;left:12px;right:12px;cursor:ns-resize}
.rd-resize-n{top:-5px}.rd-resize-s{bottom:-5px}
.rd-resize-e,.rd-resize-w{width:10px;top:12px;bottom:12px;cursor:ew-resize}
.rd-resize-e{right:-5px}.rd-resize-w{left:-5px}
.rd-resize-nw,.rd-resize-ne,.rd-resize-sw,.rd-resize-se{width:16px;height:16px}
.rd-resize-nw{left:-5px;top:-5px;cursor:nwse-resize}.rd-resize-ne{right:-5px;top:-5px;cursor:nesw-resize}
.rd-resize-sw{left:-5px;bottom:-5px;cursor:nesw-resize}.rd-resize-se{right:-5px;bottom:-5px;cursor:nwse-resize}
.rd-resize-se::after{content:'';position:absolute;width:7px;height:7px;right:5px;bottom:5px;border-right:1px solid var(--rd-ink-3);border-bottom:1px solid var(--rd-ink-3);border-radius:0 0 3px 0;opacity:.65}
.rd-resize-guard{display:none;position:fixed;inset:0;z-index:100;cursor:var(--rd-resize-cursor,default);background:transparent;touch-action:none}
.rd-root[data-resizing="true"] .rd-resize-guard{display:block}
.rd-root[data-resizing="true"] .rd-panel{user-select:none}
.rd-root[data-resizing="true"] .rd-resize-handle{background:transparent}
.rd-editor-backdrop{position:fixed;inset:0;z-index:120;display:grid;place-items:center;box-sizing:border-box;padding:24px;background:#100e0b70;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:rd-editor-shade .22s ease both}
.rd-root[data-layout="embedded"] .rd-editor-backdrop{padding:10px}
.rd-editor{position:relative;box-sizing:border-box;display:flex;flex-direction:column;width:min(610px,100%);max-height:min(780px,calc(100dvh - 48px));overflow:hidden;border-radius:30px;border:1px solid color-mix(in srgb,var(--rd-line) 90%,var(--rd-ink) 10%);background:linear-gradient(155deg,color-mix(in srgb,var(--rd-accent) 6%,var(--rd-surface)),var(--rd-surface) 42%);box-shadow:0 32px 90px #0005,0 1px 0 #ffffff0d inset;animation:rd-editor-open .4s cubic-bezier(.2,.85,.23,1) both;transform-origin:70% 12%;color:var(--rd-ink);font-size:12px;line-height:1.5}
.rd-root[data-layout="embedded"] .rd-editor{max-height:calc(100dvh - 20px);border-radius:20px}
.rd-editor-cap{position:absolute;width:34px;height:3px;top:10px;left:calc(50% - 17px);border-radius:99px;background:color-mix(in srgb,var(--rd-ink-3) 30%,transparent)}
.rd-editor-head{display:flex;align-items:center;gap:12px;padding:24px 20px 18px}
.rd-editor-heading{flex:1;min-width:0}
.rd-editor-heading h2{font:600 18px/1.4 inherit;letter-spacing:-.025em;margin:0 0 4px}
.rd-editor-heading p{font-size:11px;color:var(--rd-ink-3);margin:0}
.rd-editor-orb{width:40px;height:40px;display:grid;place-items:center;flex:none;border-radius:14px;color:var(--rd-accent);background:linear-gradient(135deg,color-mix(in srgb,var(--rd-accent) 22%,transparent),color-mix(in srgb,var(--rd-accent) 7%,transparent));border:1px solid color-mix(in srgb,var(--rd-accent) 20%,transparent);box-shadow:0 5px 15px #0001}
.rd-editor-navigation{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 20px 14px}
.rd-editor-tabs{display:inline-flex;gap:3px;padding:4px;border:1px solid var(--rd-line);background:var(--rd-canvas);border-radius:999px}
.rd-editor-tabs button{border:0;background:none;border-radius:999px;color:var(--rd-ink-3);padding:6px 14px;font:inherit;font-size:11px;cursor:pointer;transition:background .2s,color .2s}
.rd-editor-tabs button[aria-selected='true']{background:var(--rd-chip);color:var(--rd-ink);box-shadow:0 1px 4px #0001}
.rd-editor-auto{display:inline-flex;gap:5px;align-items:center;font-size:10px;color:var(--rd-accent);white-space:nowrap}
.rd-editor-body{padding:0 20px 18px;min-height:0;flex:1;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--rd-line) transparent}
.rd-editor-intro{padding:4px 0 12px}
.rd-editor-intro h3{font-size:12px;font-weight:600;margin:0 0 5px}
.rd-editor-intro p,.rd-editor-note{font-size:10.5px;line-height:1.75;color:var(--rd-ink-3);margin:0}
.rd-editor-cards{display:flex;flex-direction:column;gap:8px}
.rd-editor-card{padding:12px;border-radius:15px;background:color-mix(in srgb,var(--rd-canvas) 70%,transparent);border:1px solid var(--rd-line);min-width:0}
.rd-editor-card-row{display:flex;align-items:center;gap:9px;min-width:0}
.rd-editor-type{flex:none;display:grid;place-items:center;box-sizing:border-box;width:31px;height:34px;border-radius:10px;font:650 8px/1 ui-monospace,monospace;color:var(--rd-hue,var(--rd-accent));background:color-mix(in srgb,var(--rd-hue,var(--rd-accent)) 12%,transparent)}
.rd-editor-card-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.rd-editor-name{box-sizing:border-box;min-width:0;width:100%;font:inherit;font-size:12px;color:var(--rd-ink);border:1px solid transparent;border-radius:5px;background:transparent;padding:2px 3px;outline:none}
.rd-editor-name:hover{background:var(--rd-hover)}
.rd-editor-name:focus{background:var(--rd-surface);border-color:var(--rd-accent)}
.rd-editor-caption{color:var(--rd-ink-3);font-size:9px;padding-left:4px}
.rd-editor-toggle-label{display:flex;align-items:center;gap:6px;flex:none;font-size:10px;color:var(--rd-ink-3);cursor:pointer}
.rd-editor-switch{appearance:none;box-sizing:border-box;position:relative;flex:none;margin:0;width:28px;height:17px;border:1px solid var(--rd-line);border-radius:99px;background:var(--rd-chip);cursor:pointer;transition:background .2s}
.rd-editor-switch:before{content:'';display:block;position:absolute;width:11px;height:11px;left:2px;top:2px;background:var(--rd-ink-3);border-radius:50%;transition:transform .2s}
.rd-editor-switch:checked{background:var(--rd-accent);border-color:var(--rd-accent)}
.rd-editor-switch:checked:before{background:#fff6ec;transform:translateX(11px)}
.rd-editor-switch:disabled{opacity:.4;cursor:default}
.rd-editor-order{display:flex;gap:0;flex:none}
.rd-editor-icon{display:grid;place-items:center;flex:none;width:26px;height:28px;border:0;border-radius:8px;background:transparent;color:var(--rd-ink-3);cursor:pointer}
.rd-editor-icon:hover{background:var(--rd-hover);color:var(--rd-ink)}
.rd-editor button:disabled{opacity:.4;cursor:default}
.rd-editor button:focus-visible,.rd-editor-switch:focus-visible{outline:2px solid var(--rd-accent);outline-offset:2px}
.rd-editor-path{font:10px/1.6 ui-monospace,monospace;color:var(--rd-ink-3);overflow-wrap:anywhere;white-space:normal;margin:10px 3px 0}
.rd-editor-card>.rd-link{margin:10px 3px 0;font-size:10px}
.rd-editor-rules{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;padding:12px 3px 2px}
.rd-editor-rules label,.rd-editor-path-add{display:flex;flex-direction:column;gap:7px;font-size:10px;color:var(--rd-ink-3);min-width:0}
.rd-editor-rules>.rd-link{grid-column:1/-1;justify-self:start}
.rd-editor-field{box-sizing:border-box;width:100%;min-width:0;height:33px;border-radius:8px;border:1px solid var(--rd-line);background:var(--rd-surface);color:var(--rd-ink);font:inherit;font-size:11px;padding:0 9px;outline:none}
.rd-editor-field:focus{border-color:var(--rd-accent)}
.rd-editor-field::placeholder{color:var(--rd-ink-3);opacity:.7}
.rd-editor-path-add{margin:18px 0 12px}
.rd-editor-path-form{display:flex;align-items:center;gap:7px}
.rd-editor-path-form .rd-btn{height:33px;padding:0 14px}
.rd-editor-add{width:100%;margin-top:10px;padding:12px;border:1px dashed color-mix(in srgb,var(--rd-accent) 35%,var(--rd-line));border-radius:14px;background:transparent;color:var(--rd-accent);font:inherit;font-size:11px;cursor:pointer}
.rd-editor-add:hover{background:color-mix(in srgb,var(--rd-accent) 5%,transparent)}
.rd-editor-loading{min-height:180px;display:flex;justify-content:center;align-items:center;gap:10px;color:var(--rd-ink-3);flex-wrap:wrap}
.rd-editor-error{flex:none;max-height:90px;overflow:auto;font-size:11px;line-height:1.7;padding:10px 20px;color:var(--rd-accent);border-top:1px solid var(--rd-line);overflow-wrap:anywhere}
.rd-editor-error .rd-link{margin-left:8px;font-size:10px}
.rd-editor-footer{display:flex;align-items:center;justify-content:flex-end;gap:10px;flex-wrap:wrap;padding:14px 20px 18px;border-top:1px solid var(--rd-line);background:color-mix(in srgb,var(--rd-canvas) 55%,transparent)}
.rd-editor-save-state{flex:1;font-size:10px;color:var(--rd-ink-3);min-width:90px}
.rd-editor-footer .rd-link{font-size:10px}
.rd-editor-footer .rd-btn{min-height:31px;padding:6px 12px;font-size:11px}
.rd-editor-save{background:var(--rd-accent);color:#251b16;border-color:transparent;display:inline-flex;gap:6px;align-items:center;justify-content:center}
@keyframes rd-in{from{opacity:0;transform:translateY(-6px) scale(.985)}to{opacity:1;transform:none}}
@keyframes rd-fade{from{opacity:0}to{opacity:1}}
@keyframes rd-pop{from{opacity:0;transform:translateY(8px) scale(.99)}to{opacity:1;transform:none}}
@keyframes rd-spin{to{transform:rotate(360deg)}}
@keyframes rd-editor-open{from{opacity:0;transform:translateY(-12px) scale(.92);border-radius:70px}to{opacity:1;transform:translateY(0) scale(1);border-radius:30px}}
@keyframes rd-editor-shade{from{background:#100e0b00;backdrop-filter:blur(0)}to{background:#100e0b70;backdrop-filter:blur(8px)}}
@media(max-width:480px){.rd-editor-backdrop{padding:10px}.rd-editor{max-height:calc(100dvh - 20px);border-radius:20px}.rd-editor-head{padding:22px 16px 14px;gap:9px}.rd-editor-heading h2{font-size:16px}.rd-editor-heading p{font-size:10px}.rd-editor-navigation{margin:0 16px 12px;gap:5px}.rd-editor-tabs button{padding:6px 12px}.rd-editor-auto{font-size:9px}.rd-editor-body{padding:0 16px 16px}.rd-editor-card{padding:10px}.rd-editor-card-row{gap:5px}.rd-editor-type{width:25px;font-size:7px}.rd-editor-toggle-label{font-size:0;gap:0}.rd-editor-icon{width:22px}.rd-editor-rules{grid-template-columns:1fr}.rd-editor-footer{padding:12px 16px 16px;gap:8px}.rd-editor-save-state{flex-basis:100%}.rd-editor-error{padding:10px 16px}}
@media(prefers-reduced-motion:reduce){.rd-editor,.rd-editor-backdrop{animation:none!important}.rd-editor-switch,.rd-editor-switch:before{transition:none}}
@media (max-width:640px){.rd-root:not([data-layout="embedded"]){right:10px}.rd-root:not([data-layout="embedded"]) .rd-panel{width:var(--rd-panel-width,min(336px,calc(100vw - 20px)))}}
`
