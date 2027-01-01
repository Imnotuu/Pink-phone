(() => {
  'use strict';
  if (window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p3.0';

  const ARC_KEY = 'pink_arcade_stats_v1';
  const GAME_POS_KEY = 'pink_game_app_pos_v1';

  const css = `
.pink-game-tile .a-box{position:relative;}
.is-ed .pink-game-tile{cursor:grab;touch-action:none;}
.is-ed .pink-game-tile.dragging{opacity:.28;}
#pink-arcade{position:absolute;inset:0;z-index:60;display:none;flex-direction:column;overflow:hidden;background:rgba(var(--ui-rgb),max(.32,calc(var(--ga) - .14)));backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);-webkit-backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);color:var(--ink);}
#pink-arcade.open{display:flex;}
.arc-body{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden;}
.arc-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.arc-card{border-radius:18px;padding:12px 11px;cursor:pointer;display:flex;flex-direction:column;gap:7px;min-width:0;transition:transform .12s;}
.arc-card:active{transform:scale(.96);}
.arc-ic{width:40px;height:40px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:rgba(var(--ui-rgb),.78);border:1px solid var(--br);color:var(--dk);box-shadow:var(--ss);flex-shrink:0;}
.arc-ic svg{width:20px;height:20px;display:block;}
.arc-card b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.arc-card .hint{font-size:9.5px;line-height:1.3;}
.arc-stage{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;padding:8px 12px calc(14px + env(safe-area-inset-bottom,0px));gap:9px;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;}
.arc-stage::-webkit-scrollbar{width:0;}
.arc-hud{width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}
.arc-pill{padding:4px 10px;border-radius:99px;font-family:var(--mn);font-size:10.5px;font-weight:600;color:var(--ink);}
.arc-cv{border-radius:18px;display:block;touch-action:none;user-select:none;-webkit-user-select:none;max-width:100%;box-shadow:var(--sh);}
.arc-pad{display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(2,42px);gap:6px;justify-content:center;}
.arc-pad .btn{width:48px;height:42px;padding:0;font-size:14px;border-radius:14px;}
.g2048-bd{width:min(88vw,324px);aspect-ratio:1;padding:8px;border-radius:18px;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:7px;touch-action:none;user-select:none;-webkit-user-select:none;}
.g2048-c{border-radius:12px;display:flex;align-items:center;justify-content:center;font-family:var(--mn);font-weight:600;font-size:20px;background:rgba(var(--ui-rgb),.42);color:var(--ink);border:1px solid rgba(255,255,255,.55);}
.glnk-wrap{position:relative;width:min(92vw,344px);padding:7px;border-radius:18px;touch-action:manipulation;}
.glnk-bd{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;}
.glnk-t{aspect-ratio:1;border-radius:11px;display:flex;align-items:center;justify-content:center;cursor:pointer;border:1px solid var(--br);background:rgba(var(--ui-rgb),.74);box-shadow:var(--ss);color:var(--dk);user-select:none;}
.glnk-t svg{width:24px;height:24px;display:block;}
.glnk-t.sel{outline:2px solid var(--dk);outline-offset:-1px;transform:scale(.93);background:rgba(var(--ui-rgb),.96);}
.glnk-t.empty{opacity:0;pointer-events:none;}
.glnk-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;}
.gm3-bd{display:grid;grid-template-columns:repeat(7,1fr);gap:4.5px;width:min(92vw,340px);padding:7px;border-radius:18px;touch-action:none;}
.gm3-t{aspect-ratio:1;border-radius:11px;display:flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(var(--ui-rgb),.68);border:1px solid rgba(255,255,255,.78);}
.gm3-t svg{width:24px;height:24px;display:block;}
.gm3-t.sel{outline:2px solid var(--dk);transform:scale(.9);}
.gmem-bd{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:min(88vw,320px);}
.gmem-c{aspect-ratio:1;perspective:600px;cursor:pointer;background:transparent;border:0;padding:0;}
.gmem-in{position:relative;width:100%;height:100%;transition:transform .34s cubic-bezier(.22,.88,.32,1);transform-style:preserve-3d;}
.gmem-c.flip .gmem-in,.gmem-c.ok .gmem-in{transform:rotateY(180deg);}
.gmem-f,.gmem-b{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;border:1px solid var(--br);box-shadow:var(--ss);}
.gmem-f{background:var(--dk);color:rgba(255,255,255,.76);}
.gmem-b{background:rgba(var(--ui-rgb),.9);transform:rotateY(180deg);color:var(--dk);}
.gmem-b svg{width:28px;height:28px;}
.gmem-c.ok .gmem-b{opacity:.55;}
.gsud-bd{display:grid;grid-template-columns:repeat(9,1fr);width:min(94vw,344px);aspect-ratio:1;border-radius:14px;overflow:hidden;border:2px solid var(--dk);background:rgba(var(--ui-rgb),.78);}
.gsud-c{display:flex;align-items:center;justify-content:center;font-family:var(--mn);font-size:15px;border-right:1px solid var(--sep);border-bottom:1px solid var(--sep);cursor:pointer;color:var(--ink);user-select:none;}
.gsud-c.b-r{border-right:1.8px solid var(--dk);}
.gsud-c.b-b{border-bottom:1.8px solid var(--dk);}
.gsud-c.fix{font-weight:700;background:rgba(30,30,32,.06);}
.gsud-c.sel{background:var(--dk);color:#fff;}
.gsud-c.same{background:rgba(30,30,32,.11);}
.gsud-c.err{color:#b8324a!important;background:rgba(255,212,220,.55);}
.gsud-pad{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:min(94vw,344px);}
.gsud-pad .btn{padding:8px 0;font-family:var(--mn);font-size:14px;border-radius:12px;}
.gsp-cols{width:100%;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2.5px;min-height:290px;align-items:start;}
.gsp-col{position:relative;min-height:62px;border-radius:7px;border:1px dashed rgba(30,30,32,.14);background:rgba(var(--ui-rgb),.18);}
.gsp-k{position:absolute;left:0;right:0;height:46px;border-radius:6px;font-family:var(--mn);font-size:9px;font-weight:700;padding:3px 1px;line-height:1.1;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:1px;border:1px solid rgba(30,30,32,.2);box-shadow:0 2px 5px rgba(0,0,0,.09);user-select:none;background:rgba(255,255,255,.96);color:#1e1e20;overflow:hidden;}
.gsp-k svg{width:8px;height:8px;display:block;flex-shrink:0;}
.gsp-k.dn{background:var(--dk);border-color:rgba(255,255,255,.45);color:transparent;height:34px;}
.gsp-k.red{color:#b8324a;}
.gsp-k.sel{outline:2px solid var(--dk);transform:translateY(-3px);z-index:50!important;background:#fff;}
.glot-wrap{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px 12px;width:100%;}
.glot-cup{width:126px;height:158px;border-radius:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;color:var(--dk);}
.glot-cup.shake{animation:glShk .65s ease;}
@keyframes glShk{0%,100%{transform:rotate(0)}15%{transform:rotate(-11deg)}30%{transform:rotate(11deg)}45%{transform:rotate(-9deg)}60%{transform:rotate(9deg)}75%{transform:rotate(-5deg)}90%{transform:rotate(4deg)}}
.glot-res{width:min(86vw,310px);border-radius:20px;padding:18px 16px;text-align:center;}
.glot-rk{font-family:var(--sf);font-size:26px;font-weight:700;letter-spacing:.2em;margin-bottom:6px;}
`;
  let stEl = document.getElementById('pink-patch-css');
  if (!stEl) { stEl = document.createElement('style'); stEl.id = 'pink-patch-css'; document.head.appendChild(stEl); }
  stEl.textContent = css;

  const say = m => {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = m; t.classList.add('show');
    clearTimeout(say._t); say._t = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* 原创细线 SVG 图标库（零 emoji） */
  const ico = (p, sw = 1.55) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8.5 10.2v3.6M6.7 12h3.6"/><circle cx="15.2" cy="11.1" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12.9" r=".9" fill="currentColor" stroke="none"/></svg>`;
  const ICONS = {
    '2048': ico('<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="currentColor" fill-opacity=".22"/>'),
    fruit: ico('<circle cx="12" cy="13.5" r="6.5"/><path d="M6.2 18.8L18.5 6.5M12 7c.2-2 1.6-3.3 3.4-3.5"/>'),
    link: ico('<path d="M9.5 14.5l5-5M8.2 11.2l-2 2a3.3 3.3 0 0 0 4.6 4.6l2-2M15.8 12.8l2-2a3.3 3.3 0 0 0-4.6-4.6l-2 2"/>'),
    tetris: ico('<rect x="4" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="13" width="5.5" height="5.5" rx="1"/><rect x="15" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor" fill-opacity=".2"/>'),
    melon: ico('<circle cx="12" cy="12.5" r="8"/><path d="M12 4.5v16M7.5 6c1.8 4 1.8 9 0 13M16.5 6c-1.8 4-1.8 9 0 13"/>'),
    sudoku: ico('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/>'),
    mem: ico('<rect x="4.5" y="5.5" width="10.5" height="13.5" rx="2.5"/><path d="M10.5 5.5v-1a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1"/>'),
    spider: ico('<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M12 7.5c-2 2.2-4 3.4-4 5.2a2.2 2.2 0 0 0 3.5 1.7c-.2.9-.7 1.6-1.4 2.1h3.8c-.7-.5-1.2-1.2-1.4-2.1a2.2 2.2 0 0 0 3.5-1.7c0-1.8-2-3-4-5.2z" fill="currentColor" fill-opacity=".22"/>'),
    gomoku: ico('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17" opacity=".4"/><circle cx="9" cy="9" r="2.2" fill="currentColor"/><circle cx="15" cy="15" r="2.2" fill="#fff"/>'),
    snake: ico('<path d="M5 16.5c0-2.8 2-4.5 4.8-4.5h4.4c2.6 0 4.8-1.5 4.8-4s-2-3.5-4.2-3.5H10"/><circle cx="8" cy="4.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="16.5" r="2"/>'),
    match3: ico('<path d="M12 3.5l2.2 6.3 6.3 2.2-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2z"/><circle cx="18.2" cy="5.8" r="1.1" fill="currentColor" stroke="none"/>'),
    lot: ico('<path d="M7.5 10h9l-1 9.2a1.8 1.8 0 0 1-1.8 1.6h-3.4a1.8 1.8 0 0 1-1.8-1.6L7.5 10z"/><path d="M9.5 10L8.2 4.2M12 10V3.5M14.5 10l1.3-5.8"/>')
  };
  const GLYPHS = [
    ico('<path d="M12 3.5l2.3 6.2 6.2 2.3-6.2 2.3L12 20.5l-2.3-6.2L3.5 12l6.2-2.3z"/>', 1.6),
    ico('<path d="M15.8 4.8A7.8 7.8 0 1 0 19.2 16a6.4 6.4 0 1 1-3.4-11.2z"/>', 1.6),
    ico('<path d="M12 19.2s-7-4.3-7-9.6a4.1 4.1 0 0 1 7-2.8 4.1 4.1 0 0 1 7 2.8c0 5.3-7 9.6-7 9.6z"/>', 1.6),
    ico('<path d="M17.5 17.5H7.2a4.2 4.2 0 0 1-.5-8.4A5.6 5.6 0 0 1 17.1 10a3.9 3.9 0 0 1 .4 7.5z"/>', 1.6),
    ico('<path d="M12 4l7 8-7 8-7-8z"/>', 1.6),
    ico('<circle cx="12" cy="8.5" r="2.6"/><circle cx="15.5" cy="12" r="2.6"/><circle cx="12" cy="15.5" r="2.6"/><circle cx="8.5" cy="12" r="2.6"/>', 1.4),
    ico('<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C8.2 5.2 3.5 7.5 4.2 12c-.7 4.5 4 6.8 7.8 2.2M12 9.8c3.8-4.6 8.5-2.3 7.8 2.2.7 4.5-4 6.8-7.8 2.2"/>', 1.45),
    ico('<path d="M6 10h9.5v4.5A4.8 4.8 0 0 1 6 14.5V10zM15.5 11.2h1.7a2.1 2.1 0 0 1 0 4.2h-1.7M5 19h11.5"/>', 1.55),
    ico('<path d="M12 19c4.5-2 6.8-6.4 6.2-11.8-5.4-.6-9.8 1.7-11.8 6.2"/>', 1.55)
  ];
  const SUIT_S = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5C8.5 7 4 9.5 4 13.2a4.3 4.3 0 0 0 6.8 3.5c-.3 1.9-1.1 3.3-2.3 4.3h7c-1.2-1-2-2.4-2.3-4.3A4.3 4.3 0 0 0 20 13.2C20 9.5 15.5 7 12 2.5z"/></svg>';
  const SUIT_H = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5S3.5 15 3.5 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.5 2.7C20.5 15 12 20.5 12 20.5z"/></svg>';
  const GEMS = [
    ['#d87a98', '<circle cx="12" cy="12" r="7.5" fill="C" fill-opacity=".86" stroke="#fff" stroke-width="1.3"/><circle cx="9.8" cy="9.5" r="2" fill="#fff" fill-opacity=".5"/>'],
    ['#7b9ec7', '<path d="M12 3.8l7.4 8.2L12 20.2 4.6 12z" fill="C" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/>'],
    ['#7cae8d', '<rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4.2" fill="C" fill-opacity=".86" stroke="#fff" stroke-width="1.2"/>'],
    ['#d4a36e', '<path d="M12 3.8l6.8 4v8.4L12 20.2l-6.8-4V7.8z" fill="C" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/>'],
    ['#9b83bd', '<path d="M12 4.2C8.8 9.2 6 12 6 15a6 6 0 0 0 12 0c0-3-2.8-5.8-6-10.8z" fill="C" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/>'],
    ['#6e727c', '<path d="M12 3.8l2.5 5.6 5.7 2.6-5.7 2.6L12 20.2l-2.5-5.6L3.8 12l5.7-2.6z" fill="C" fill-opacity=".85" stroke="#fff" stroke-width="1.2"/>']
  ];
  const FC = ['#a98ce0','#e86f88','#f0a25a','#e8cc62','#8fcf72','#d96e6f','#f4a8be','#dfb24a','#85c78e','#489d58'];
  const drawFruit = (cx, k, r) => {
    cx.save();
    const light = ['#d6c7f4','#ffb0c0','#ffd194','#fff4b5','#d8f0c8','#ffb0ad','#ffe0ea','#ffecb0','#dff7d7','#82d18e'][k] || '#fff';
    const g = cx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r);
    g.addColorStop(0, light); g.addColorStop(1, FC[k] || '#888');
    cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
    if (k === 9) { cx.strokeStyle = '#255c30'; cx.lineWidth = Math.max(2, r * .09); [-.4, 0, .4].forEach(o => { cx.beginPath(); cx.moveTo(o * r, -r * .85); cx.quadraticCurveTo(o * r * 1.35, 0, o * r, r * .85); cx.stroke(); }); }
    else if (k === 4) { cx.fillStyle = '#e7f4dc'; cx.beginPath(); cx.ellipse(0, 0, r * .36, r * .3, 0, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#33402e'; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; cx.beginPath(); cx.arc(Math.cos(a) * r * .52, Math.sin(a) * r * .52, Math.max(1.2, r * .06), 0, Math.PI * 2); cx.fill(); } }
    else if (k === 1 || k === 2 || k === 6) { cx.fillStyle = '#7db087'; cx.beginPath(); cx.ellipse(r * .16, -r * .84, r * .28, r * .13, -.35, 0, Math.PI * 2); cx.fill(); }
    cx.fillStyle = 'rgba(255,255,255,.42)'; cx.beginPath(); cx.ellipse(-r * .3, -r * .3, r * .22, r * .12, -.55, 0, Math.PI * 2); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.65)'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.stroke();
    cx.restore();
  };

  /* 桌面独立「游戏厅」App 图标（自动找空位 + 布置模式可拖拽） */
  let gamePos = null;
  try { gamePos = JSON.parse(localStorage.getItem(GAME_POS_KEY) || 'null'); } catch (_) {}
  const savePos = () => { try { localStorage.setItem(GAME_POS_KEY, JSON.stringify(gamePos)); } catch (_) {} };
  const occOf = bd => {
    const s = new Set();
    bd.querySelectorAll(':scope > .cv-it:not(.pink-game-tile)').forEach(el => {
      const mc = (el.style.gridColumn || '').match(/(\d+)\s*\/\s*span\s*(\d+)/), mr = (el.style.gridRow || '').match(/(\d+)\s*\/\s*span\s*(\d+)/);
      if (mc && mr) for (let r = +mr[1] - 1; r < +mr[1] - 1 + +mr[2]; r++) for (let c = +mc[1] - 1; c < +mc[1] - 1 + +mc[2]; c++) s.add(`${c},${r}`);
    });
    return s;
  };
  const findSlot = () => {
    const bds = Array.from(document.querySelectorAll('#pager .board[data-bd]'));
    if (gamePos && Number.isInteger(gamePos.page)) {
      const b = document.querySelector(`#pager .board[data-bd="${gamePos.page}"]`);
      if (b && !occOf(b).has(`${gamePos.col},${gamePos.row}`)) return { ...gamePos, board: b };
    }
    bds.sort((a, b) => (+a.dataset.bd === 1 ? -1 : +b.dataset.bd === 1 ? 1 : +a.dataset.bd - +b.dataset.bd));
    for (const b of bds) {
      const occ = occOf(b);
      for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) if (!occ.has(`${c},${r}`)) {
        gamePos = { page: +b.dataset.bd, col: c, row: r }; savePos(); return { ...gamePos, board: b };
      }
    }
    return null;
  };
  const injectApp = () => {
    const pg = document.getElementById('pager');
    if (!pg || !pg.querySelector('.board[data-bd]') || pg.querySelector('.pink-game-tile')) return;
    const sl = findSlot(); if (!sl) return;
    const t = document.createElement('div');
    t.className = 'cv-it pink-game-tile'; t.dataset.cid = 'a_game_patch';
    t.style.gridColumn = `${sl.col + 1} / span 1`; t.style.gridRow = `${sl.row + 1} / span 1`;
    t.innerHTML = `<div class="cv-inner"><div class="cv-app"><div class="a-box gh">${APP_SVG}</div><span>游戏厅</span></div></div>`;
    t.onclick = e => { if (document.getElementById('v-home')?.classList.contains('is-ed')) return; e.stopPropagation(); window.openPinkArcade(); };
    t.onpointerdown = e => {
      if (!document.getElementById('v-home')?.classList.contains('is-ed')) return;
      e.stopPropagation();
      const er = t.getBoundingClientRect(), ox = e.clientX - er.left, oy = e.clientY - er.top;
      let g = null, mv = false, tgt = null; t.setPointerCapture(e.pointerId);
      t.onpointermove = ev => {
        if (!mv && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) > 6) { mv = true; g = t.cloneNode(true); g.classList.add('cv-drag-ghost'); g.style.width = er.width + 'px'; g.style.height = er.height + 'px'; document.body.appendChild(g); t.classList.add('dragging'); }
        if (!mv) return;
        const gx = ev.clientX - ox, gy = ev.clientY - oy; g.style.left = gx + 'px'; g.style.top = gy + 'px';
        const br = sl.board.getBoundingClientRect(), cw = (br.width - 27) / 4, ch = (br.height - 45) / 6;
        const col = Math.max(0, Math.min(3, Math.round((gx - br.left) / (cw + 9)))), row = Math.max(0, Math.min(5, Math.round((gy - br.top) / (ch + 9))));
        tgt = occOf(sl.board).has(`${col},${row}`) ? null : { col, row };
      };
      t.onpointerup = () => {
        t.onpointermove = null; g?.remove(); t.classList.remove('dragging');
        if (mv && tgt) { gamePos = { page: sl.page, col: tgt.col, row: tgt.row }; savePos(); t.style.gridColumn = `${tgt.col + 1} / span 1`; t.style.gridRow = `${tgt.row + 1} / span 1`; say('已移动游戏厅图标'); }
        else if (mv) say('那个格子被占啦');
      };
    };
    sl.board.appendChild(t);
  };
  const pgEl = document.getElementById('pager');
  if (pgEl) new MutationObserver(() => { if (!pgEl.querySelector('.pink-game-tile')) setTimeout(injectApp, 0); }).observe(pgEl, { childList: true });
  setTimeout(injectApp, 150); setTimeout(injectApp, 550);

  /* 游戏厅容器与数据 */
  let stats = {}; try { stats = JSON.parse(localStorage.getItem(ARC_KEY) || '{}') || {}; } catch (_) {}
  const saveSt = () => { try { localStorage.setItem(ARC_KEY, JSON.stringify(stats)); } catch (_) {} };
  const setB = (id, v, lo = false) => { const p = stats[id]; if (p === undefined || (lo ? v < p : v > p)) { stats[id] = v; saveSt(); } };
  const thm = () => { const c = getComputedStyle(document.documentElement); return { dk: (c.getPropertyValue('--dk') || '#222225').trim(), ink: (c.getPropertyValue('--ink') || '#1E1E20').trim(), ui: (c.getPropertyValue('--ui-rgb') || '255,255,255').trim() }; };
  const lum = h => { h = String(h || '#222225').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return isNaN(n) ? 60 : (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; };
  let curCln = null, curCat = 'all', arc = null;
  const stopG = () => { if (curCln) { try { curCln(); } catch (_) {} curCln = null; } };
  const GAMES = [
    { id: '2048', cat: 'pz', n: '2048', d: '滑动合并数字', u: '分' },
    { id: 'fruit', cat: 'cs', n: '切水果', d: '划屏切果避炸弹', u: '分' },
    { id: 'link', cat: 'pz', n: '连连看', d: '两拐以内消配对', u: '秒' },
    { id: 'tetris', cat: 'cs', n: '俄罗斯方块', d: '消行叠高分', u: '分' },
    { id: 'melon', cat: 'cs', n: '合成大西瓜', d: '物理撞出大西瓜', u: '分' },
    { id: 'sudoku', cat: 'pz', n: '数独', d: '三档难度动动脑', u: '胜' },
    { id: 'mem', cat: 'cd', n: '记忆翻牌', d: '翻出成对小卡片', u: '步' },
    { id: 'spider', cat: 'cd', n: '蜘蛛纸牌', d: '单花/双花自由玩', u: '胜' },
    { id: 'gomoku', cat: 'cd', n: '五子棋', d: '和 AI 下盘棋', u: '胜' },
    { id: 'snake', cat: 'cs', n: '贪吃蛇', d: '滑屏或方向键', u: '分' },
    { id: 'match3', cat: 'pz', n: '消消乐', d: '交换三消连锁', u: '分' },
    { id: 'lot', cat: 'cs', n: '幸运签筒', d: '摇一摇今日运势', u: '签' }
  ];
  const getArc = () => {
    if (arc) return arc;
    arc = document.createElement('div'); arc.id = 'pink-arcade';
    arc.innerHTML = `<div class="top gh"><button class="btn sq" id="arc-back">&#9664;&#xFE0E;</button><div class="top-tw"><div class="top-t" id="arc-title">游戏厅</div><span class="top-s" id="arc-sub">12 款小游戏 · 主题跟随系统</span></div><button class="btn sm hidden" id="arc-re">重开</button></div><div class="arc-body" id="arc-body"></div>`;
    (document.getElementById('ph') || document.body).appendChild(arc);
    arc.querySelector('#arc-back').onclick = () => { if (arc.dataset.mode === 'game') { stopG(); lobby(); } else { stopG(); arc.classList.remove('open'); } };
    return arc;
  };
  const lobby = () => {
    const el = getArc(); el.dataset.mode = 'lobby';
    el.querySelector('#arc-title').textContent = '游戏厅';
    el.querySelector('#arc-sub').textContent = '12 款小游戏 · 主题跟随系统';
    el.querySelector('#arc-re').classList.add('hidden');
    const body = el.querySelector('#arc-body');
    const list = GAMES.filter(g => curCat === 'all' || g.cat === curCat);
    body.innerHTML = `<div class="fbar">${[['all','全部'],['cs','休闲'],['pz','益智'],['cd','牌棋']].map(([k,n])=>`<button class="ft ${curCat===k?'on':''}" data-ac="${k}">${n}</button>`).join('')}</div><div class="scy"><div class="pad"><div class="arc-grid">${list.map(g=>`<div class="arc-card gl" data-ag="${g.id}"><div class="row"><div class="arc-ic">${ICONS[g.id]}</div><span class="tg">${stats[g.id]!==undefined?`最佳 ${stats[g.id]}${g.u}`:'未游玩'}</span></div><b>${g.n}</b><span class="hint">${g.d}</span></div>`).join('')}</div></div></div>`;
    body.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { curCat = b.dataset.ac; lobby(); });
    body.querySelectorAll('[data-ag]').forEach(c => c.onclick = () => launch(c.dataset.ag));
  };
  const launch = id => {
    stopG(); const g = GAMES.find(x => x.id === id); if (!g) return;
    const el = getArc(); el.dataset.mode = 'game';
    el.querySelector('#arc-title').textContent = g.n; el.querySelector('#arc-sub').textContent = g.d;
    const rb = el.querySelector('#arc-re'); rb.classList.remove('hidden'); rb.onclick = () => launch(id);
    const body = el.querySelector('#arc-body'); body.innerHTML = '<div class="arc-stage" id="arc-stage"></div>';
    const fn = { '2048': g2048, fruit: gFruit, link: gLink, tetris: gTetris, melon: gMelon, sudoku: gSudoku, mem: gMem, spider: gSpider, gomoku: gGomoku, snake: gSnake, match3: gMatch3, lot: gLot }[id];
    if (fn) curCln = fn(body.querySelector('#arc-stage')) || null;
  };
  window.openPinkArcade = () => { getArc().classList.add('open'); lobby(); };

  function g2048(st) {
    let b = Array(16).fill(0), sc = 0; const t = thm();
    const add = () => { const e = []; b.forEach((v, i) => { if (!v) e.push(i); }); if (e.length) b[e[Math.floor(Math.random() * e.length)]] = Math.random() < .88 ? 2 : 4; };
    add(); add();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="g2s">分数 0</span><span class="arc-pill gs">最佳 ${stats['2048'] || 0}</span></div><div class="g2048-bd gl" id="g2bd"></div><div class="hint">上下左右滑动合并</div>`;
    const bd = st.querySelector('#g2bd');
    const draw = () => {
      st.querySelector('#g2s').textContent = `分数 ${sc}`;
      bd.innerHTML = b.map(v => {
        const lv = v ? Math.min(11, Math.log2(v)) : 0;
        const bg = !v ? `rgba(${t.ui},.36)` : lv >= 4 ? t.dk : `rgba(${t.ui},${Math.min(.96, .58 + lv * .1)})`;
        const tx = lv >= 4 ? (lum(t.dk) < 165 ? '#fff' : '#1e1e20') : t.ink;
        return `<div class="g2048-c" style="background:${bg};color:${tx};font-size:${v >= 1024 ? 14 : v >= 128 ? 17 : 20}px;">${v || ''}</div>`;
      }).join('');
    };
    const slide = r => { const f = r.filter(Boolean); for (let i = 0; i < f.length - 1; i++) if (f[i] === f[i + 1]) { f[i] *= 2; sc += f[i]; f.splice(i + 1, 1); } while (f.length < 4) f.push(0); return f; };
    const mv = d => {
      const old = b.join(',');
      for (let i = 0; i < 4; i++) { let l = []; for (let j = 0; j < 4; j++) l.push(d === 'l' || d === 'r' ? b[i * 4 + j] : b[j * 4 + i]); if (d === 'r' || d === 'd') l.reverse(); l = slide(l); if (d === 'r' || d === 'd') l.reverse(); for (let j = 0; j < 4; j++) { if (d === 'l' || d === 'r') b[i * 4 + j] = l[j]; else b[j * 4 + i] = l[j]; } }
      if (b.join(',') !== old) { add(); setB('2048', sc); draw(); }
    };
    let sx = 0, sy = 0;
    bd.onpointerdown = e => { sx = e.clientX; sy = e.clientY; };
    bd.onpointerup = e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 20) mv(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); };
    const kd = e => { const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (m) mv(m); };
    document.addEventListener('keydown', kd); draw(); return () => document.removeEventListener('keydown', kd);
  }
  function gFruit(st) {
    const W = 336, H = 430, t = thm();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gfs">分数 0</span><span class="arc-pill gs" id="gfl">生命 3</span><span class="arc-pill gs">最佳 ${stats.fruit || 0}</span></div><canvas class="arc-cv gl" id="gfc" width="${W}" height="${H}"></canvas><div class="hint">划屏切开果实，避开黑炸弹</div>`;
    const cv = st.querySelector('#gfc'), cx = cv.getContext('2d');
    let its = [], hl = [], pt = [], tr = [], sc = 0, lv = 3, ov = false, raf = 0, tk = 0, sl = false;
    const sp = () => { const bomb = Math.random() < .16; its.push({ x: 44 + Math.random() * (W - 88), y: H + 26, vx: (Math.random() - .5) * 3.2, vy: -(9.4 + Math.random() * 2.4), r: 22, bomb, k: Math.floor(Math.random() * 7), s: false }); };
    const gp = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const cut = (x, y) => { if (ov) return; its.forEach(it => { if (!it.s && Math.hypot(it.x - x, it.y - y) < it.r + 12) { it.s = true; if (it.bomb) { lv = 0; ov = true; setB('fruit', sc); say(`碰到炸弹，得分 ${sc}`); } else { sc += 10; setB('fruit', sc); st.querySelector('#gfs').textContent = `分数 ${sc}`; hl.push({ x: it.x, y: it.y, vx: it.vx - 1.8, vy: it.vy - 1, r: it.r, k: it.k, sd: -1, lf: 50 }, { x: it.x, y: it.y, vx: it.vx + 1.8, vy: it.vy - 1, r: it.r, k: it.k, sd: 1, lf: 50 }); for (let i = 0; i < 8; i++) pt.push({ x: it.x, y: it.y, vx: (Math.random() - .5) * 6, vy: (Math.random() - .5) * 6, c: FC[it.k], lf: 26 }); } } }); };
    cv.onpointerdown = e => { sl = true; const p = gp(e); tr = [p]; cut(p.x, p.y); };
    cv.onpointermove = e => { if (!sl) return; const p = gp(e); tr.push(p); if (tr.length > 10) tr.shift(); cut(p.x, p.y); };
    cv.onpointerup = cv.onpointercancel = () => { sl = false; tr = []; };
    const lp = () => {
      cx.clearRect(0, 0, W, H); cx.fillStyle = `rgba(${t.ui},.44)`; cx.fillRect(0, 0, W, H);
      if (!ov && ++tk % 55 === 0) sp();
      its.forEach(it => { it.vy += .22; it.x += it.vx; it.y += it.vy; if (!it.s) { cx.save(); cx.translate(it.x, it.y); if (it.bomb) { cx.fillStyle = '#26252a'; cx.beginPath(); cx.arc(0, 0, it.r * .88, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#d96e7d'; cx.beginPath(); cx.arc(10, -it.r * .95, 3.2, 0, Math.PI * 2); cx.fill(); } else drawFruit(cx, it.k, it.r); cx.restore(); if (it.y > H + 40 && !it.bomb && !ov) { it.s = true; lv = Math.max(0, lv - 1); st.querySelector('#gfl').textContent = `生命 ${lv}`; if (!lv) { ov = true; setB('fruit', sc); say(`结束，得分 ${sc}`); } } } });
      its = its.filter(it => !it.s || it.y < H + 50);
      hl.forEach(h => { h.vy += .25; h.x += h.vx; h.y += h.vy; h.lf--; cx.save(); cx.globalAlpha = Math.max(0, h.lf / 48); cx.translate(h.x, h.y); cx.beginPath(); cx.rect(h.sd < 0 ? -h.r - 3 : 0, -h.r - 4, h.r + 3, h.r * 2 + 8); cx.clip(); drawFruit(cx, h.k, h.r); cx.restore(); });
      hl = hl.filter(h => h.lf > 0);
      pt.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .16; p.lf--; cx.globalAlpha = Math.max(0, p.lf / 26); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 4, 0, Math.PI * 2); cx.fill(); });
      cx.globalAlpha = 1; pt = pt.filter(p => p.lf > 0);
      if (tr.length > 1) { cx.strokeStyle = t.dk; cx.lineWidth = 3.5; cx.lineCap = 'round'; cx.beginPath(); tr.forEach((p, i) => i ? cx.lineTo(p.x, p.y) : cx.moveTo(p.x, p.y)); cx.stroke(); }
      raf = requestAnimationFrame(lp);
    };
    sp(); raf = requestAnimationFrame(lp); return () => cancelAnimationFrame(raf);
  }
  function gLink(st) {
    const N = 6, t = thm(); let sel = null, sec = 0, tm = null, busy = false;
    const pool = []; for (let i = 0; i < 18; i++) { const v = (i % GLYPHS.length) + 1; pool.push(v, v); }
    pool.sort(() => Math.random() - .5);
    const g = Array.from({ length: N + 2 }, () => Array(N + 2).fill(0));
    let k = 0; for (let r = 1; r <= N; r++) for (let c = 1; c <= N; c++) g[r][c] = pool[k++];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="glt">0 秒</span><button class="btn sm" id="glh">提示</button><button class="btn sm" id="gls">重排</button></div><div class="glnk-wrap gl"><div class="glnk-bd" id="glbd"></div><svg class="glnk-svg" id="glsv" viewBox="0 0 8 8" preserveAspectRatio="none"></svg></div>`;
    const bd = st.querySelector('#glbd'), sv = st.querySelector('#glsv');
    const fp = (r1, c1, r2, c2) => {
      if ((r1 === r2 && c1 === c2) || !g[r1][c1] || g[r1][c1] !== g[r2][c2]) return null;
      const dr = [-1, 1, 0, 0], dc = [0, 0, -1, 1], vis = new Map(), q = [];
      for (let d = 0; d < 4; d++) q.push({ r: r1, c: c1, d, tr: 0, p: [[r1, c1]] });
      while (q.length) {
        const cur = q.shift(); const nr = cur.r + dr[cur.d], nc = cur.c + dc[cur.d];
        if (nr < 0 || nr > N + 1 || nc < 0 || nc > N + 1) continue;
        if (nr === r2 && nc === c2) return [...cur.p, [nr, nc]];
        if (g[nr][nc]) continue;
        for (let nd = 0; nd < 4; nd++) { const nt = cur.tr + (nd === cur.d ? 0 : 1); if (nt > 2) continue; const ky = `${nr},${nc},${nd}`; if ((vis.get(ky) ?? 9) <= nt) continue; vis.set(ky, nt); q.push({ r: nr, c: nc, d: nd, tr: nt, p: [...cur.p, [nr, nc]] }); }
      }
      return null;
    };
    const show = pts => { sv.innerHTML = `<polyline points="${pts.map(([r, c]) => `${c + .5},${r + .5}`).join(' ')}" fill="none" stroke="${t.dk}" stroke-width=".11" stroke-linecap="round" stroke-linejoin="round"/>`; setTimeout(() => { sv.innerHTML = ''; }, 240); };
    const draw = () => {
      let h = ''; for (let r = 1; r <= N; r++) for (let c = 1; c <= N; c++) h += `<div class="glnk-t ${g[r][c] ? '' : 'empty'} ${sel && sel[0] === r && sel[1] === c ? 'sel' : ''}" data-r="${r}" data-c="${c}">${g[r][c] ? GLYPHS[g[r][c] - 1] : ''}</div>`;
      bd.innerHTML = h;
      bd.querySelectorAll('.glnk-t:not(.empty)').forEach(el => el.onclick = () => {
        if (busy) return; const r = +el.dataset.r, c = +el.dataset.c;
        if (!sel) { sel = [r, c]; return draw(); }
        if (sel[0] === r && sel[1] === c) { sel = null; return draw(); }
        const p = fp(sel[0], sel[1], r, c);
        if (p) { busy = true; const [r1, c1] = sel; sel = null; show(p); setTimeout(() => { g[r1][c1] = g[r][c] = 0; busy = false; draw(); if (g.every(rw => rw.every(v => !v))) { clearInterval(tm); setB('link', sec, true); say(`通关啦，用时 ${sec} 秒`); } }, 220); }
        else { sel = [r, c]; draw(); }
      });
    };
    st.querySelector('#glh').onclick = () => { for (let r1 = 1; r1 <= N; r1++) for (let c1 = 1; c1 <= N; c1++) if (g[r1][c1]) for (let r2 = r1; r2 <= N; r2++) for (let c2 = (r2 === r1 ? c1 + 1 : 1); c2 <= N; c2++) { const p = fp(r1, c1, r2, c2); if (p) { show(p); sel = [r1, c1]; return draw(); } } say('没路了，点重排吧'); };
    st.querySelector('#gls').onclick = () => { const rem = []; for (let r = 1; r <= N; r++) for (let c = 1; c <= N; c++) if (g[r][c]) rem.push(g[r][c]); rem.sort(() => Math.random() - .5); let i = 0; for (let r = 1; r <= N; r++) for (let c = 1; c <= N; c++) if (g[r][c]) g[r][c] = rem[i++]; sel = null; draw(); };
    tm = setInterval(() => { sec++; const e = st.querySelector('#glt'); if (e) e.textContent = `${sec} 秒`; }, 1000);
    draw(); return () => clearInterval(tm);
  }
  function gTetris(st) {
    const CW = 10, CH = 18, S = 20, t = thm();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gts">分数 0</span><span class="arc-pill gs">最佳 ${stats.tetris || 0}</span><canvas id="gtn" width="56" height="44" class="gs" style="border-radius:9px;"></canvas></div><canvas class="arc-cv gl" id="gtc" width="${CW * S}" height="${CH * S}"></canvas><div class="arc-pad"><button class="btn" data-td="l">&#9664;&#xFE0E;</button><button class="btn dk" data-td="rot">↻</button><button class="btn" data-td="r">&#9654;&#xFE0E;</button><button class="btn" data-td="d">&#9660;&#xFE0E;</button><button class="btn dk" data-td="drop" style="grid-column:span 2;width:102px;">直落</button></div>`;
    const cx = st.querySelector('#gtc').getContext('2d'), nx = st.querySelector('#gtn').getContext('2d');
    const SH = [[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]]];
    const bd = Array.from({ length: CH }, () => Array(CW).fill(0)); let sc = 0, ov = false;
    const mk = () => { const s = SH[Math.floor(Math.random() * SH.length)]; return { m: s.map(r => [...r]), x: Math.floor((CW - s[0].length) / 2), y: 0 }; };
    let cur = mk(), nxt = mk();
    const ok = (m, x, y) => m.every((r, dy) => r.every((v, dx) => !v || (x + dx >= 0 && x + dx < CW && y + dy < CH && (y + dy < 0 || !bd[y + dy][x + dx]))));
    const draw = () => {
      cx.clearRect(0, 0, CW * S, CH * S); cx.fillStyle = `rgba(${t.ui},.44)`; cx.fillRect(0, 0, CW * S, CH * S);
      for (let r = 0; r < CH; r++) for (let c = 0; c < CW; c++) if (bd[r][c]) { cx.fillStyle = t.dk; cx.globalAlpha = .82; cx.fillRect(c * S + 1, r * S + 1, S - 2, S - 2); }
      let gy = cur.y; while (ok(cur.m, cur.x, gy + 1)) gy++;
      cx.fillStyle = t.dk; cx.globalAlpha = .16; cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) cx.fillRect((cur.x + dx) * S + 1, (gy + dy) * S + 1, S - 2, S - 2); }));
      cx.globalAlpha = 1; cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) cx.fillRect((cur.x + dx) * S + 1, (cur.y + dy) * S + 1, S - 2, S - 2); }));
      nx.clearRect(0, 0, 56, 44); nx.fillStyle = t.dk; const ox = (56 - nxt.m[0].length * 10) / 2, oy = (44 - nxt.m.length * 10) / 2; nxt.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) nx.fillRect(ox + dx * 10, oy + dy * 10, 9, 9); }));
    };
    const lock = () => {
      cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v && cur.y + dy >= 0) bd[cur.y + dy][cur.x + dx] = 1; }));
      let cl = 0; for (let r = CH - 1; r >= 0; r--) if (bd[r].every(Boolean)) { bd.splice(r, 1); bd.unshift(Array(CW).fill(0)); cl++; r++; }
      if (cl) { sc += [0, 100, 300, 500, 800][cl]; setB('tetris', sc); st.querySelector('#gts').textContent = `分数 ${sc}`; }
      cur = nxt; nxt = mk(); if (!ok(cur.m, cur.x, cur.y)) { ov = true; setB('tetris', sc); say(`结束，得分 ${sc}`); }
    };
    const act = d => { if (ov) return; if (d === 'l' && ok(cur.m, cur.x - 1, cur.y)) cur.x--; else if (d === 'r' && ok(cur.m, cur.x + 1, cur.y)) cur.x++; else if (d === 'd') { if (ok(cur.m, cur.x, cur.y + 1)) cur.y++; else lock(); } else if (d === 'drop') { while (ok(cur.m, cur.x, cur.y + 1)) cur.y++; lock(); } else if (d === 'rot') { const rm = cur.m[0].map((_, i) => cur.m.map(r => r[i]).reverse()); if (ok(rm, cur.x, cur.y)) cur.m = rm; } draw(); };
    st.querySelectorAll('[data-td]').forEach(b => b.onclick = () => act(b.dataset.td));
    const kd = e => { const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowDown: 'd', ArrowUp: 'rot', ' ': 'drop' }[e.key]; if (m) { e.preventDefault(); act(m); } };
    document.addEventListener('keydown', kd); const tm = setInterval(() => { if (!ov) act('d'); }, 620);
    draw(); return () => { clearInterval(tm); document.removeEventListener('keydown', kd); };
  }
  function gMelon(st) {
    const W = 316, H = 400, t = thm(), RS = [12, 16, 21, 25, 30, 36, 42, 49, 56, 64], NM = ['葡萄','草莓','橘子','柠檬','猕猴桃','苹果','蜜桃','菠萝','蜜瓜','西瓜'];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gms">分数 0</span><span class="arc-pill gs" id="gmn">下一个 葡萄</span><span class="arc-pill gs">最佳 ${stats.melon || 0}</span></div><canvas class="arc-cv gl" id="gmc" width="${W}" height="${H}"></canvas><div class="hint">轻点投放，合成大西瓜</div>`;
    const cv = st.querySelector('#gmc'), cx = cv.getContext('2d');
    let bs = [], sc = 0, ct = 0, nt = 1, cd = 0, dx0 = W / 2, ov = false, raf = 0; const L = 66;
    const gp = e => { const r = cv.getBoundingClientRect(); return Math.max(24, Math.min(W - 24, (e.clientX - r.left) * W / r.width)); };
    cv.onpointermove = e => { dx0 = gp(e); };
    cv.onpointerdown = e => { if (ov || cd > 0) return; dx0 = gp(e); const r = RS[ct]; bs.push({ x: Math.max(r + 4, Math.min(W - r - 4, dx0)), y: 36, vx: 0, vy: 0, k: ct, r, ag: 0, m: false }); ct = nt; nt = Math.floor(Math.random() * 4); st.querySelector('#gmn').textContent = `下一个 ${NM[ct]}`; cd = 26; };
    const lp = () => {
      if (cd > 0) cd--;
      if (!ov) {
        for (let s = 0; s < 3; s++) {
          bs.forEach(b => { b.vy += .16; b.vx *= .994; b.x += b.vx; b.y += b.vy; if (b.x - b.r < 4) { b.x = b.r + 4; b.vx = Math.abs(b.vx) * .45; } if (b.x + b.r > W - 4) { b.x = W - b.r - 4; b.vx = -Math.abs(b.vx) * .45; } if (b.y + b.r > H - 4) { b.y = H - b.r - 4; b.vy = -Math.abs(b.vy) * .28; b.vx *= .86; } });
          for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
            const a = bs[i], b = bs[j]; if (a.m || b.m) continue;
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), md = a.r + b.r;
            if (d < md) {
              if (a.k === b.k && a.k < 9) { a.m = b.m = true; const nk = a.k + 1; bs.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vx: 0, vy: -1.4, k: nk, r: RS[nk], ag: 0, m: false }); sc += (nk + 1) * 10; setB('melon', sc); st.querySelector('#gms').textContent = `分数 ${sc}`; if (nk === 9) say('合成大西瓜啦！'); }
              else { const nx = d ? dx / d : 1, ny = d ? dy / d : 0, o = (md - d) * .5; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (vn < 0) { const im = -.6 * vn; a.vx -= im * nx; a.vy -= im * ny; b.vx += im * nx; b.vy += im * ny; } }
            }
          }
          bs = bs.filter(b => !b.m);
        }
        bs.forEach(b => { if (++b.ag > 95 && b.y - b.r < L) { ov = true; setB('melon', sc); say(`满出来啦，得分 ${sc}`); } });
      }
      cx.clearRect(0, 0, W, H); cx.fillStyle = `rgba(${t.ui},.44)`; cx.fillRect(0, 0, W, H);
      cx.setLineDash([5, 5]); cx.strokeStyle = t.dk; cx.globalAlpha = .25; cx.beginPath(); cx.moveTo(0, L); cx.lineTo(W, L); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1;
      if (!ov && cd === 0) { const r = RS[ct]; cx.save(); cx.globalAlpha = .78; cx.translate(Math.max(r + 4, Math.min(W - r - 4, dx0)), 32); drawFruit(cx, ct, r); cx.restore(); }
      bs.forEach(b => { cx.save(); cx.translate(b.x, b.y); drawFruit(cx, b.k, b.r); cx.restore(); });
      raf = requestAnimationFrame(lp);
    };
    raf = requestAnimationFrame(lp); return () => cancelAnimationFrame(raf);
  }
  function gSudoku(st) {
    let df = 36, sol = [], bd = [], fix = [], sel = -1, er = 0;
    const sh = a => [...a].sort(() => Math.random() - .5);
    const gen = h => {
      const dg = sh([1,2,3,4,5,6,7,8,9]), rs = sh([0,1,2]).flatMap(b => sh([0,1,2]).map(i => b * 3 + i)), cs = sh([0,1,2]).flatMap(b => sh([0,1,2]).map(i => b * 3 + i));
      sol = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) sol.push(dg[(rs[r] * 3 + Math.floor(rs[r] / 3) + cs[c]) % 9]);
      bd = [...sol]; sh([...Array(81).keys()]).slice(0, h).forEach(i => bd[i] = 0); fix = bd.map(Boolean); sel = -1; er = 0;
    };
    gen(df);
    st.innerHTML = `<div class="arc-hud"><div class="btns" style="flex:0;"><button class="btn sm dk" data-df="36">简单</button><button class="btn sm" data-df="46">中等</button><button class="btn sm" data-df="54">困难</button></div><span class="arc-pill gs" id="gse">错 0</span></div><div class="gsud-bd" id="gsbd"></div><div class="gsud-pad">${[1,2,3,4,5,6,7,8,9].map(n => `<button class="btn" data-sn="${n}">${n}</button>`).join('')}<button class="btn" data-sn="0">擦</button><button class="btn dk" id="gsh" style="grid-column:span 5;">提示填入一格</button></div>`;
    const draw = () => {
      st.querySelector('#gse').textContent = `错 ${er}`; const sv = sel >= 0 ? bd[sel] : 0;
      st.querySelector('#gsbd').innerHTML = bd.map((v, i) => { const r = Math.floor(i / 9), c = i % 9; return `<div class="gsud-c ${c === 2 || c === 5 ? 'b-r' : ''} ${r === 2 || r === 5 ? 'b-b' : ''} ${fix[i] ? 'fix' : ''} ${i === sel ? 'sel' : sv && v === sv ? 'same' : ''} ${v && !fix[i] && v !== sol[i] ? 'err' : ''}" data-si="${i}">${v || ''}</div>`; }).join('');
      st.querySelectorAll('[data-si]').forEach(el => el.onclick = () => { sel = +el.dataset.si; draw(); });
    };
    const chk = () => { if (bd.every((v, i) => v === sol[i])) { stats.sudoku = (stats.sudoku || 0) + 1; saveSt(); say('恭喜通关数独'); } };
    st.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => { if (sel < 0 || fix[sel]) return; const n = +b.dataset.sn; bd[sel] = n; if (n && n !== sol[sel]) er++; draw(); chk(); });
    st.querySelector('#gsh').onclick = () => { const i = sel >= 0 && bd[sel] !== sol[sel] && !fix[sel] ? sel : bd.findIndex((v, j) => v !== sol[j]); if (i < 0) return; bd[i] = sol[i]; fix[i] = true; sel = i; draw(); chk(); };
    st.querySelectorAll('[data-df]').forEach(b => b.onclick = () => { st.querySelectorAll('[data-df]').forEach(x => x.classList.remove('dk')); b.classList.add('dk'); df = +b.dataset.df; gen(df); draw(); });
    draw();
  }
  function gMem(st) {
    const dk = [0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7].sort(() => Math.random() - .5); let fl = [], ok = new Set(), mv = 0, lk = false;
    const dot = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4l8 8-8 8-8-8z"/></svg>';
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gmvm">步数 0</span><span class="arc-pill gs">最佳 ${stats.mem !== undefined ? stats.mem + '步' : '--'}</span></div><div class="gmem-bd">${dk.map((s, i) => `<button class="gmem-c" data-i="${i}"><div class="gmem-in"><div class="gmem-f">${dot}</div><div class="gmem-b">${GLYPHS[s]}</div></div></button>`).join('')}</div>`;
    st.querySelectorAll('.gmem-c').forEach(b => b.onclick = () => {
      const i = +b.dataset.i; if (lk || ok.has(i) || fl.includes(i)) return;
      b.classList.add('flip'); fl.push(i);
      if (fl.length === 2) { mv++; st.querySelector('#gmvm').textContent = `步数 ${mv}`; lk = true; const [a, c] = fl; if (dk[a] === dk[c]) { ok.add(a); ok.add(c); st.querySelector(`[data-i="${a}"]`).classList.add('ok'); st.querySelector(`[data-i="${c}"]`).classList.add('ok'); fl = []; lk = false; if (ok.size === 16) { setB('mem', mv, true); say(`全部配对，共 ${mv} 步`); } } else setTimeout(() => { st.querySelector(`[data-i="${a}"]`).classList.remove('flip'); st.querySelector(`[data-i="${c}"]`).classList.remove('flip'); fl = []; lk = false; }, 520); }
    });
  }
  function gSpider(st) {
    const RK = ['','A','2','3','4','5','6','7','8','9','10','J','Q','K']; let su = 1, cols = [], stk = [], dn = 0, sel = null, hi = [];
    const snp = () => hi.push(JSON.stringify({ cols, stk, dn }));
    const deal = () => { const dk = []; for (let s = 0; s < 8; s++) for (let r = 1; r <= 13; r++) dk.push({ s: su === 2 ? s % 2 : 0, r, up: false }); dk.sort(() => Math.random() - .5); cols = Array.from({ length: 10 }, () => []); let k = 0; for (let c = 0; c < 10; c++) { const n = c < 4 ? 6 : 5; for (let i = 0; i < n; i++) cols[c].push({ ...dk[k++], up: i === n - 1 }); } stk = dk.slice(k); dn = 0; sel = null; hi = []; };
    const run = (c, i) => { const cl = cols[c]; for (let j = i; j < cl.length - 1; j++) if (!cl[j].up || cl[j].s !== cl[j + 1].s || cl[j].r !== cl[j + 1].r + 1) return false; return !!cl[i]?.up; };
    const chk = c => { const cl = cols[c]; if (cl.length < 13) return; const tl = cl.slice(-13); if (tl[0].r === 13 && tl.every((k, i) => k.up && k.s === tl[0].s && k.r === 13 - i)) { cl.splice(-13); dn++; if (cl.length) cl[cl.length - 1].up = true; say(`完成一组 (${dn}/8)`); if (dn === 8) { stats.spider = (stats.spider || 0) + 1; saveSt(); } } };
    const mv = (fc, fi, tc) => { if (fc === tc) return false; const d = cols[tc][cols[tc].length - 1]; if (d && d.r !== cols[fc][fi].r + 1) return false; snp(); cols[tc].push(...cols[fc].splice(fi)); if (cols[fc].length) cols[fc][cols[fc].length - 1].up = true; chk(tc); sel = null; return true; };
    deal();
    st.innerHTML = `<div class="arc-hud"><div class="btns" style="flex:0;"><button class="btn sm dk" data-ss="1">单花</button><button class="btn sm" data-ss="2">双花</button></div><span class="arc-pill gs" id="gspn">完成 0/8</span><button class="btn sm" id="gspu">撤</button><button class="btn sm dk" id="gspd">发牌(5)</button></div><div class="gsp-cols" id="gspb"></div><div class="hint">点选中一叠牌，再点目标列移动</div>`;
    const draw = () => {
      st.querySelector('#gspn').textContent = `完成 ${dn}/8`; st.querySelector('#gspd').textContent = `发牌(${Math.floor(stk.length / 10)})`;
      const bd = st.querySelector('#gspb');
      bd.innerHTML = cols.map((cl, ci) => { let y = 0; const inn = cl.map((k, ki) => { const tp = y; y += k.up ? 19 : 7; return `<div class="gsp-k ${k.up ? '' : 'dn'} ${k.s ? 'red' : ''} ${sel && sel.c === ci && ki >= sel.i ? 'sel' : ''}" data-c="${ci}" data-i="${ki}" style="top:${tp}px;z-index:${ki + 1};">${k.up ? `${k.s ? SUIT_H : SUIT_S}<span>${RK[k.r]}</span>` : ''}</div>`; }).join(''); return `<div class="gsp-col" data-ec="${ci}" style="height:${Math.max(82, y + 48)}px;">${inn}</div>`; }).join('');
      bd.querySelectorAll('.gsp-k').forEach(el => el.onclick = e => { e.stopPropagation(); const c = +el.dataset.c, i = +el.dataset.i; if (!cols[c][i]?.up) return; if (sel) { if (sel.c === c && sel.i === i) { sel = null; return draw(); } if (mv(sel.c, sel.i, c)) return draw(); } if (run(c, i)) { sel = { c, i }; draw(); } else say('只能移同花色顺子'); });
      bd.querySelectorAll('.gsp-col').forEach(el => el.onclick = () => { if (sel && mv(sel.c, sel.i, +el.dataset.ec)) draw(); });
    };
    st.querySelector('#gspd').onclick = () => { if (stk.length < 10) return say('牌发完啦'); snp(); for (let c = 0; c < 10; c++) { const k = stk.pop(); k.up = true; cols[c].push(k); chk(c); } sel = null; draw(); };
    st.querySelector('#gspu').onclick = () => { if (!hi.length) return; const s = JSON.parse(hi.pop()); cols = s.cols; stk = s.stk; dn = s.dn; sel = null; draw(); };
    st.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { st.querySelectorAll('[data-ss]').forEach(x => x.classList.remove('dk')); b.classList.add('dk'); su = +b.dataset.ss; deal(); draw(); });
    draw();
  }
  function gGomoku(st) {
    const N = 13, S = 24, W = N * S, t = thm(), b = Array.from({ length: N }, () => Array(N).fill(0)), hi = []; let ov = false, wp = [];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="ggos">你执深子先手</span><button class="btn sm" id="ggou">悔棋</button><span class="arc-pill gs">胜 ${stats.gomoku || 0}</span></div><canvas class="arc-cv gl" id="ggoc" width="${W}" height="${W}"></canvas>`;
    const cv = st.querySelector('#ggoc'), cx = cv.getContext('2d');
    const chk = (r, c, p) => { for (const [dr, dc] of [[1,0],[0,1],[1,1],[1,-1]]) { const ps = [[r, c]]; for (const sg of [1, -1]) for (let k = 1; k < 5; k++) { const nr = r + dr * k * sg, nc = c + dc * k * sg; if (b[nr]?.[nc] === p) ps.push([nr, nc]); else break; } if (ps.length >= 5) return ps; } return null; };
    const sp = (r, c, p) => { let sm = 0; for (const [dr, dc] of [[1,0],[0,1],[1,1],[1,-1]]) { let cn = 1, op = 0; for (const sg of [1, -1]) for (let k = 1; k < 5; k++) { const v = b[r + dr * k * sg]?.[c + dc * k * sg]; if (v === p) cn++; else { if (v === 0) op++; break; } } sm += cn >= 5 ? 1e5 : cn === 4 ? (op === 2 ? 9e3 : op * 1500) : cn === 3 ? (op === 2 ? 700 : 120) : cn * 15; } return sm; };
    const draw = () => { cx.clearRect(0, 0, W, W); cx.fillStyle = `rgba(${t.ui},.58)`; cx.fillRect(0, 0, W, W); cx.strokeStyle = t.ink; cx.globalAlpha = .25; for (let i = 0; i < N; i++) { cx.beginPath(); cx.moveTo(S / 2 + i * S, S / 2); cx.lineTo(S / 2 + i * S, W - S / 2); cx.stroke(); cx.beginPath(); cx.moveTo(S / 2, S / 2 + i * S); cx.lineTo(W - S / 2, S / 2 + i * S); cx.stroke(); } cx.globalAlpha = 1; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (b[r][c]) { cx.beginPath(); cx.arc(S / 2 + c * S, S / 2 + r * S, S * .4, 0, Math.PI * 2); cx.fillStyle = b[r][c] === 1 ? t.dk : '#fff'; cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.22)'; cx.stroke(); } if (wp.length) { cx.strokeStyle = '#d96e84'; cx.lineWidth = 2.5; wp.forEach(([r, c]) => { cx.beginPath(); cx.arc(S / 2 + c * S, S / 2 + r * S, S * .45, 0, Math.PI * 2); cx.stroke(); }); } };
    cv.onclick = e => { if (ov) return; const rt = cv.getBoundingClientRect(), c = Math.floor((e.clientX - rt.left) * W / rt.width / S), r = Math.floor((e.clientY - rt.top) * W / rt.height / S); if (r < 0 || r >= N || c < 0 || c >= N || b[r][c]) return; b[r][c] = 1; hi.push([r, c]); let w = chk(r, c, 1); if (w) { wp = w; ov = true; stats.gomoku = (stats.gomoku || 0) + 1; saveSt(); st.querySelector('#ggos').textContent = '你赢啦'; draw(); return say('你赢啦'); } let bs = [-1, 6, 6]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (!b[i][j]) { const s = sp(i, j, 2) * 1.1 + sp(i, j, 1) + Math.random(); if (s > bs[0]) bs = [s, i, j]; } b[bs[1]][bs[2]] = 2; hi.push([bs[1], bs[2]]); w = chk(bs[1], bs[2], 2); if (w) { wp = w; ov = true; st.querySelector('#ggos').textContent = 'AI 赢啦'; } draw(); };
    st.querySelector('#ggou').onclick = () => { if (hi.length < 2 || ov) return; const a = hi.pop(), p = hi.pop(); b[a[0]][a[1]] = b[p[0]][p[1]] = 0; draw(); };
    draw();
  }
  function gSnake(st) {
    const N = 16, S = 18, W = N * S, t = thm();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gsns">分数 0</span><span class="arc-pill gs">最佳 ${stats.snake || 0}</span></div><canvas class="arc-cv gl" id="gsnc" width="${W}" height="${W}"></canvas><div class="arc-pad"><div></div><button class="btn" data-sn="u">&#9650;&#xFE0E;</button><div></div><button class="btn" data-sn="l">&#9664;&#xFE0E;</button><button class="btn" data-sn="d">&#9660;&#xFE0E;</button><button class="btn" data-sn="r">&#9654;&#xFE0E;</button></div>`;
    const cv = st.querySelector('#gsnc'), cx = cv.getContext('2d'); let sn = [{ x: 8, y: 8 }, { x: 7, y: 8 }], dr = [1, 0], nd = [1, 0], sc = 0, ov = false;
    const mf = () => { let p; do { p = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; } while (sn.some(s => s.x === p.x && s.y === p.y)); return p; };
    let fd = mf(); const sd = k => { const m = { u:[0,-1], d:[0,1], l:[-1,0], r:[1,0] }[k]; if (m && (m[0] !== -dr[0] || m[1] !== -dr[1])) nd = m; };
    st.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => sd(b.dataset.sn));
    let sx = 0, sy = 0; cv.onpointerdown = e => { sx = e.clientX; sy = e.clientY; }; cv.onpointerup = e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 18) sd(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); };
    const tm = setInterval(() => { if (ov) return; dr = nd; const h = { x: (sn[0].x + dr[0] + N) % N, y: (sn[0].y + dr[1] + N) % N }; if (sn.some(s => s.x === h.x && s.y === h.y)) { ov = true; setB('snake', sc); return say(`得分 ${sc}`); } sn.unshift(h); if (h.x === fd.x && h.y === fd.y) { sc += 10; setB('snake', sc); st.querySelector('#gsns').textContent = `分数 ${sc}`; fd = mf(); } else sn.pop(); cx.clearRect(0, 0, W, W); cx.fillStyle = `rgba(${t.ui},.44)`; cx.fillRect(0, 0, W, W); cx.save(); cx.translate(fd.x * S + S / 2, fd.y * S + S / 2); drawFruit(cx, 1, S * .38); cx.restore(); sn.forEach((p, i) => { cx.fillStyle = t.dk; cx.globalAlpha = Math.max(.42, 1 - i * .035); cx.fillRect(p.x * S + 2, p.y * S + 2, S - 4, S - 4); }); cx.globalAlpha = 1; }, 175);
    return () => clearInterval(tm);
  }
  function gMatch3(st) {
    const N = 7, rnd = () => Math.floor(Math.random() * GEMS.length) + 1;
    const svg = v => v ? `<svg viewBox="0 0 24 24">${GEMS[v - 1][1].replace(/C/g, GEMS[v - 1][0])}</svg>` : '';
    const g = Array.from({ length: N }, () => Array.from({ length: N }, rnd)); let sel = null, sc = 0, mv = 20, bs = false;
    const fm = () => { const s = new Set(); for (let r = 0; r < N; r++) for (let c = 0; c < N - 2; c++) if (g[r][c] && g[r][c] === g[r][c + 1] && g[r][c] === g[r][c + 2]) { let k = c; while (k < N && g[r][k] === g[r][c]) s.add(`${r},${k++}`); } for (let c = 0; c < N; c++) for (let r = 0; r < N - 2; r++) if (g[r][c] && g[r][c] === g[r + 1][c] && g[r][c] === g[r + 2][c]) { let k = r; while (k < N && g[k][c] === g[r][c]) s.add(`${k++},${c}`); } return [...s].map(x => x.split(',').map(Number)); };
    let m0 = fm(); while (m0.length) { m0.forEach(([r, c]) => g[r][c] = rnd()); m0 = fm(); }
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gm3s">分数 0</span><span class="arc-pill gs" id="gm3m">步数 20</span><span class="arc-pill gs">最佳 ${stats.match3 || 0}</span></div><div class="gm3-bd gl" id="gm3b"></div><div class="hint">点两个相邻宝石交换三消</div>`;
    const draw = () => {
      st.querySelector('#gm3s').textContent = `分数 ${sc}`; st.querySelector('#gm3m').textContent = `步数 ${mv}`;
      const bd = st.querySelector('#gm3b');
      bd.innerHTML = g.flatMap((rw, r) => rw.map((v, c) => `<div class="gm3-t ${sel && sel[0] === r && sel[1] === c ? 'sel' : ''}" data-r="${r}" data-c="${c}">${svg(v)}</div>`)).join('');
      bd.querySelectorAll('.gm3-t').forEach(el => el.onclick = () => { if (bs || mv <= 0) return; const r = +el.dataset.r, c = +el.dataset.c; if (!sel) { sel = [r, c]; return draw(); } const [r1, c1] = sel; if (Math.abs(r - r1) + Math.abs(c - c1) !== 1) { sel = [r, c]; return draw(); } [g[r1][c1], g[r][c]] = [g[r][c], g[r1][c1]]; if (!fm().length) { [g[r1][c1], g[r][c]] = [g[r][c], g[r1][c1]]; sel = null; return draw(); } sel = null; mv--; bs = true; cas(); });
    };
    const cas = () => { const m = fm(); if (!m.length) { bs = false; draw(); if (!mv) say(`得分 ${sc}`); return; } sc += m.length * 15; setB('match3', sc); m.forEach(([r, c]) => g[r][c] = 0); draw(); setTimeout(() => { for (let c = 0; c < N; c++) { let w = N - 1; for (let r = N - 1; r >= 0; r--) if (g[r][c]) g[w--][c] = g[r][c]; while (w >= 0) g[w--][c] = rnd(); } draw(); setTimeout(cas, 180); }, 170); };
    draw();
  }
  function gLot(st) {
    const LS = [['大吉','今天的风会偏爱认真生活的你。'],['上签','背过的单词会在考场上闪闪发光。'],['中吉','喝一杯温热的甜饮，好运会悄悄靠过来。'],['上上','想见的人，说不定也在偷偷想你。'],['小吉','慢一点也没关系，今天只管开心就好。'],['福签','小确幸正在路上，记得抬头看一眼晚霞。'],['吉签','放下焦虑睡个好觉，明天会有小惊喜。'],['灵签','勇敢迈出第一步，答案比想象中温柔。']];
    const cup = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 24L18 9M29 24L27 7M35 24L37 7M42 24L46 10" opacity=".72"/><path d="M17 24h30l-3 31a4 4 0 0 1-4 3.5H24a4 4 0 0 1-4-3.5L17 24z" fill="currentColor" fill-opacity=".1"/><path d="M20 35h24M22 46h20" opacity=".42"/></svg>`;
    st.innerHTML = `<div class="glot-wrap"><div class="glot-cup gl" id="glcup">${cup}<b style="font-family:var(--sf);font-size:13px;letter-spacing:.26em;">求签</b></div><div class="hint">轻点签筒，抽一支今天的小祝福</div><div class="glot-res gl hidden" id="glres"></div></div>`;
    let sh = false;
    st.querySelector('#glcup').onclick = e => { if (sh) return; sh = true; const c = e.currentTarget; c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); setTimeout(() => { const [rk, tx] = LS[Math.floor(Math.random() * LS.length)]; stats.lot = (stats.lot || 0) + 1; saveSt(); const r = st.querySelector('#glres'); r.classList.remove('hidden'); r.innerHTML = `<div class="glot-rk">${rk}</div><div style="font-family:var(--sf);font-size:14px;line-height:1.7;">${tx}</div>`; sh = false; }, 650); };
  }
})();
