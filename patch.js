(() => {
  'use strict';
  if (window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p3.0';

  const ARC_KEY = 'pink_arcade_stats_v1';
  const GAME_POS_KEY = 'pink_game_app_pos_v1';

  /* 只注入游戏厅样式，绝不碰开屏/锁屏/页面布局 */
  const css = `
.pink-game-tile .a-box { position: relative; }
.is-ed .pink-game-tile { cursor: grab; touch-action: none; }
.is-ed .pink-game-tile.dragging { opacity: .28; }
#pink-arcade {
  position: absolute; inset: 0; z-index: 60; display: none; flex-direction: column; overflow: hidden;
  background: rgba(var(--ui-rgb), max(.32, calc(var(--ga) - .14)));
  backdrop-filter: blur(calc(var(--gb) + 10px)) saturate(128%);
  -webkit-backdrop-filter: blur(calc(var(--gb) + 10px)) saturate(128%);
  color: var(--ink);
}
#pink-arcade.open { display: flex; }
.arc-body { flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }
.arc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
.arc-card { border-radius: 18px; padding: 12px 11px; cursor: pointer; display: flex; flex-direction: column; gap: 7px; min-width: 0; transition: transform .12s; }
.arc-card:active { transform: scale(.96); }
.arc-ic {
  width: 40px; height: 40px; border-radius: 13px; display: flex; align-items: center; justify-content: center;
  background: rgba(var(--ui-rgb), .78); border: 1px solid var(--br); color: var(--dk); box-shadow: var(--ss); flex-shrink: 0;
}
.arc-ic svg { width: 20px; height: 20px; display: block; }
.arc-card b { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: .02em; }
.arc-card .hint { font-size: 9.5px; line-height: 1.3; }
.arc-stage { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; padding: 8px 12px calc(14px + env(safe-area-inset-bottom, 0px)); gap: 9px; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; }
.arc-stage::-webkit-scrollbar { width: 0; }
.arc-hud { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
.arc-pill { padding: 4px 10px; border-radius: 99px; font-family: var(--mn); font-size: 10.5px; font-weight: 600; color: var(--ink); }
.arc-cv { border-radius: 18px; display: block; touch-action: none; user-select: none; -webkit-user-select: none; max-width: 100%; box-shadow: var(--sh); }
.arc-pad { display: grid; grid-template-columns: repeat(3, 48px); grid-template-rows: repeat(2, 42px); gap: 6px; justify-content: center; }
.arc-pad .btn { width: 48px; height: 42px; padding: 0; font-size: 14px; border-radius: 14px; }
.g2048-bd { width: min(88vw, 324px); aspect-ratio: 1; padding: 8px; border-radius: 18px; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 7px; touch-action: none; user-select: none; -webkit-user-select: none; }
.g2048-c { border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: var(--mn); font-weight: 600; font-size: 20px; transition: transform .1s, background .12s; background: rgba(var(--ui-rgb), .42); color: var(--ink); border: 1px solid rgba(255,255,255,.55); }
.glnk-wrap { position: relative; width: min(92vw, 344px); padding: 7px; border-radius: 18px; touch-action: manipulation; }
.glnk-bd { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; }
.glnk-t { aspect-ratio: 1; border-radius: 11px; display: flex; align-items: center; justify-content: center; cursor: pointer; border: 1px solid var(--br); background: rgba(var(--ui-rgb), .74); box-shadow: var(--ss); transition: transform .1s, opacity .15s; user-select: none; color: var(--dk); }
.glnk-t svg { width: 24px; height: 24px; display: block; }
.glnk-t.sel { outline: 2px solid var(--dk); outline-offset: -1px; transform: scale(.93); background: rgba(var(--ui-rgb), .96); }
.glnk-t.empty { opacity: 0; pointer-events: none; }
.glnk-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 4; }
.gm3-bd { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4.5px; width: min(92vw, 340px); padding: 7px; border-radius: 18px; touch-action: none; }
.gm3-t { aspect-ratio: 1; border-radius: 11px; display: flex; align-items: center; justify-content: center; cursor: pointer; background: rgba(var(--ui-rgb), .68); border: 1px solid rgba(255,255,255,.78); transition: transform .12s; }
.gm3-t svg { width: 24px; height: 24px; display: block; }
.gm3-t.sel { outline: 2px solid var(--dk); transform: scale(.9); }
.gmem-bd { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: min(88vw, 320px); }
.gmem-c { aspect-ratio: 1; perspective: 600px; cursor: pointer; background: transparent; border: 0; padding: 0; }
.gmem-in { position: relative; width: 100%; height: 100%; transition: transform .36s cubic-bezier(.22,.88,.32,1); transform-style: preserve-3d; }
.gmem-c.flip .gmem-in, .gmem-c.ok .gmem-in { transform: rotateY(180deg); }
.gmem-f, .gmem-b { position: absolute; inset: 0; border-radius: 14px; backface-visibility: hidden; -webkit-backface-visibility: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--br); box-shadow: var(--ss); }
.gmem-f { background: var(--dk); color: rgba(255,255,255,.76); }
.gmem-b { background: rgba(var(--ui-rgb), .9); transform: rotateY(180deg); color: var(--dk); }
.gmem-b svg { width: 28px; height: 28px; }
.gmem-c.ok .gmem-b { opacity: .55; }
.gsud-bd { display: grid; grid-template-columns: repeat(9, 1fr); width: min(94vw, 344px); aspect-ratio: 1; border-radius: 14px; overflow: hidden; border: 2px solid var(--dk); background: rgba(var(--ui-rgb), .78); }
.gsud-c { display: flex; align-items: center; justify-content: center; font-family: var(--mn); font-size: 15px; border-right: 1px solid var(--sep); border-bottom: 1px solid var(--sep); cursor: pointer; color: var(--ink); user-select: none; }
.gsud-c.b-r { border-right: 1.8px solid var(--dk); }
.gsud-c.b-b { border-bottom: 1.8px solid var(--dk); }
.gsud-c.fix { font-weight: 700; background: rgba(30,30,32,.06); }
.gsud-c.sel { background: var(--dk); color: #fff; }
.gsud-c.same { background: rgba(30,30,32,.11); }
.gsud-c.err { color: #b8324a !important; background: rgba(255,212,220,.55); }
.gsud-pad { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; width: min(94vw, 344px); }
.gsud-pad .btn { padding: 8px 0; font-family: var(--mn); font-size: 14px; border-radius: 12px; }
.gsp-cols { width: 100%; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 2.5px; min-height: 290px; align-items: start; }
.gsp-col { position: relative; min-height: 62px; border-radius: 7px; border: 1px dashed rgba(30,30,32,.14); background: rgba(var(--ui-rgb), .18); }
.gsp-k { position: absolute; left: 0; right: 0; height: 46px; border-radius: 6px; font-family: var(--mn); font-size: 9px; font-weight: 700; padding: 3px 1px; line-height: 1.1; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 1px; border: 1px solid rgba(30,30,32,.2); box-shadow: 0 2px 5px rgba(0,0,0,.09); user-select: none; background: rgba(255,255,255,.96); color: #1e1e20; overflow: hidden; }
.gsp-k svg { width: 8px; height: 8px; display: block; flex-shrink: 0; }
.gsp-k.dn { background: var(--dk); border-color: rgba(255,255,255,.45); color: transparent; height: 34px; }
.gsp-k.red { color: #b8324a; }
.gsp-k.sel { outline: 2px solid var(--dk); transform: translateY(-3px); z-index: 50 !important; background: #fff; box-shadow: 0 6px 14px rgba(0,0,0,.18); }
.glot-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 24px 12px; width: 100%; }
.glot-cup { width: 126px; height: 158px; border-radius: 26px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; cursor: pointer; color: var(--dk); }
.glot-cup.shake { animation: glShk .65s ease; }
@keyframes glShk { 0%,100%{transform:rotate(0)} 15%{transform:rotate(-11deg)} 30%{transform:rotate(11deg)} 45%{transform:rotate(-9deg)} 60%{transform:rotate(9deg)} 75%{transform:rotate(-5deg)} 90%{transform:rotate(4deg)} }
.glot-res { width: min(86vw, 310px); border-radius: 20px; padding: 18px 16px; text-align: center; }
.glot-rk { font-family: var(--sf); font-size: 26px; font-weight: 700; letter-spacing: .2em; margin-bottom: 6px; }
`;
  let stEl = document.getElementById('pink-patch-css');
  if (!stEl) { stEl = document.createElement('style'); stEl.id = 'pink-patch-css'; document.head.appendChild(stEl); }
  stEl.textContent = css;

  const say = msg => {
    const t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(say._tm); say._tm = setTimeout(() => t.classList.remove('show'), 2300);
  };

  /* 原创细线 SVG 图标库（全站零 emoji） */
  const ico = (p, sw = 1.55) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const GAME_APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8.5 10.2v3.6M6.7 12h3.6"/><circle cx="15.2" cy="11.1" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12.9" r=".9" fill="currentColor" stroke="none"/></svg>`;
  const ICONS = {
    '2048': ico('<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="currentColor" fill-opacity=".22"/>'),
    fruit: ico('<circle cx="12" cy="13.5" r="6.5"/><path d="M6.2 18.8L18.5 6.5"/><path d="M12 7c.2-2 1.6-3.3 3.4-3.5"/>'),
    link: ico('<path d="M9.5 14.5l5-5"/><path d="M8.2 11.2l-2 2a3.3 3.3 0 0 0 4.6 4.6l2-2"/><path d="M15.8 12.8l2-2a3.3 3.3 0 0 0-4.6-4.6l-2 2"/>'),
    tetris: ico('<rect x="4" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="13" width="5.5" height="5.5" rx="1"/><rect x="15" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor" fill-opacity=".2"/>'),
    melon: ico('<circle cx="12" cy="12.5" r="8"/><path d="M12 4.5v16"/><path d="M7.5 6c1.8 4 1.8 9 0 13"/><path d="M16.5 6c-1.8 4-1.8 9 0 13"/>'),
    sudoku: ico('<rect x="3.5"
