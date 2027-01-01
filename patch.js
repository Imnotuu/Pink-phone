(() => {
  'use strict';
  if (window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p1.6';

  const GIF_PATHS = ['splash.gif.GIF', 'splash.gif'];
  const SPLASH_CFG_KEY = 'pink_splash_cfg_v3';
  const SPLASH_OFF_KEY = 'ps_off';
  const SEC_KEY = 'pink_sec_v1';
  const ARC_KEY = 'pink_arcade_stats_v1';
  const GAME_POS_KEY = 'pink_game_app_pos_v1';
  const BG_EDGE = { star: '#0f0b14', aurora: '#16111e', glass: '#140e16', light: '#EDEBF1' };

  /* =========================================================
     1. p1.0：修复 iOS 键盘收起后底栏悬空、顶部被切掉
     ========================================================= */
  const isPWA = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (isPWA) document.documentElement.classList.add('is-pwa');

  const css = `
@media (max-width: 519px) {
  html, body { height: 100% !important; overflow: hidden !important; }
  .stage { height: 100% !important; min-height: 0 !important; }
  html.is-pwa .stage { height: 100lvh !important; }
  .ph { height: 100% !important; min-height: 0 !important; }
}

/* 开屏全屏铺满（彻底消灭底部白边） */
#pink-splash {
  position: fixed !important;
  top: -60px !important; left: -16px !important; right: -16px !important;
  height: calc(100lvh + 160px) !important;
  min-height: calc(100vh + 160px) !important;
  z-index: 9999 !important; overflow: hidden;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px;
  padding: calc(60px + env(safe-area-inset-top, 0px)) 28px calc(100px + env(safe-area-inset-bottom, 0px));
  opacity: 1; transition: opacity .48s ease; touch-action: manipulation;
  user-select: none; -webkit-user-select: none; isolation: isolate;
}
#pink-splash.fade { opacity: 0; pointer-events: none; }
#pink-splash.bg-star {
  background: radial-gradient(ellipse at 22% 18%, rgba(255,192,222,.28) 0%, transparent 46%),
    radial-gradient(ellipse at 80% 78%, rgba(196,174,244,.24) 0%, transparent 48%),
    radial-gradient(circle at 50% 45%, #3a2335 0%, #201522 46%, #0f0b14 100%);
  color: rgba(255,232,243,.92);
}
#pink-splash.bg-aurora {
  background: radial-gradient(ellipse at 28% 25%, rgba(162,192,255,.26) 0%, transparent 48%),
    radial-gradient(ellipse at 72% 72%, rgba(255,176,212,.28) 0%, transparent 50%),
    linear-gradient(160deg, #17152a 0%, #2b1d35 50%, #16111e 100%);
  color: rgba(242,234,255,.92);
}
#pink-splash.bg-glass {
  background: radial-gradient(circle at 50% 42%, rgba(92,54,78,.36) 0%, rgba(20,14,22,.82) 100%);
  backdrop-filter: blur(26px) saturate(135%); -webkit-backdrop-filter: blur(26px) saturate(135%);
  color: rgba(255,236,244,.92);
}
#pink-splash.bg-light {
  background: radial-gradient(circle at 30% 20%, rgba(255,232,240,.85) 0%, transparent 48%),
    linear-gradient(180deg, #F8F4F7, #EDEBF1);
  color: #2E2B31;
}
.ps-glow {
  position: absolute; width: min(78vw,340px); height: min(78vw,340px); border-radius: 50%;
  background: radial-gradient(circle, rgba(255,176,214,.26) 0%, rgba(255,152,200,.08) 46%, transparent 72%);
  filter: blur(8px); pointer-events: none; animation: psGlowPulse 2.8s ease-in-out infinite;
}
#pink-splash.bg-aurora .ps-glow { background: radial-gradient(circle, rgba(200,180,255,.28) 0%, rgba(255,170,212,.1) 46%, transparent 72%); }
#pink-splash.bg-light .ps-glow { background: radial-gradient(circle, rgba(255,198,222,.5) 0%, transparent 70%); }
@keyframes psGlowPulse { 0%,100%{transform:scale(.92);opacity:.68} 50%{transform:scale(1.1);opacity:1} }
.ps-stars { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.ps-dot { position: absolute; border-radius: 50%; background: rgba(255,236,246,.92); box-shadow: 0 0 8px rgba(255,186,218,.9); animation: psTwinkle 2.2s ease-in-out infinite; }
#pink-splash.bg-light .ps-dot { background: rgba(214,150,178,.7); box-shadow: none; }
@keyframes psTwinkle { 0%,100%{opacity:.2;transform:scale(.7)} 50%{opacity:1;transform:scale(1.25)} }
#pink-splash .ps-gif {
  position: relative; display: block; width: min(86vw,440px); max-height: 54vh; height: auto;
  object-fit: contain; pointer-events: none;
}
#pink-splash.bg-star .ps-gif, #pink-splash.bg-aurora .ps-gif, #pink-splash.bg-glass .ps-gif { mix-blend-mode: screen; }
#pink-splash.bg-light .ps-gif { mix-blend-mode: normal; }
.ps-ori { position: relative; width: 176px; height: 176px; display: flex; align-items: center; justify-content: center; }
.ps-svg { width: 100%; height: 100%; overflow: visible; }
.ps-arc-a { transform-origin: 92px 92px; animation: psSpin 9s linear infinite; }
.ps-arc-b { transform-origin: 92px 92px; animation: psSpinR 12s linear infinite; }
@keyframes psSpin { to{transform:rotate(360deg)} }
@keyframes psSpinR { to{transform:rotate(-360deg)} }
.ps-cap { position: relative; font-family: "Songti TC","Songti SC","Noto Serif SC",serif; font-size: 12px; letter-spacing: .28em; opacity: .78; text-align: center; margin-top: 2px; }
.pink-sp-skip {
  position: fixed; z-index: 10000; left: 50%; bottom: calc(34px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%); border: 1px solid rgba(255,224,238,.28); background: rgba(255,255,255,.12);
  color: rgba(255,232,243,.92); font-size: 10.5px; letter-spacing: .12em; padding: 5px 15px; border-radius: 99px;
  cursor: pointer; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
}
.pink-sp-skip.lt { border-color: rgba(30,30,32,.12); background: rgba(255,255,255,.72); color: #2E2B31; }
.ps-bgs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 6px 0 9px; }
.ps-stat-ok { color: #347a56 !important; font-weight: 600; }
.ps-stat-warn { color: #a4495c !important; font-weight: 600; }

/* 主屏「游戏厅」独立 App 图标 */
.pink-game-tile .a-box { position: relative; }
.is-ed .pink-game-tile { cursor: grab; touch-action: none; }
.is-ed .pink-game-tile.dragging { opacity: .28; }

/* 游戏厅独立软件（p1.6 零 emoji 细线美学） */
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

/* 2048 */
.g2048-bd { width: min(88vw, 324px); aspect-ratio: 1; padding: 8px; border-radius: 18px; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 7px; touch-action: none; user-select: none; -webkit-user-select: none; }
.g2048-c { border-radius: 12px; display: flex; align-items: center; justify-content: center; font-family: var(--mn); font-weight: 600; font-size: 20px; transition: transform .1s, background .12s; background: rgba(var(--ui-rgb), .42); color: var(--ink); border: 1px solid rgba(255,255,255,.55); }

/* 连连看 & 消消乐 & 记忆翻牌 */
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

/* 数独 */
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

/* 蜘蛛纸牌 */
.gsp-cols { width: 100%; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 2.5px; min-height: 290px; align-items: start; }
.gsp-col { position: relative; min-height: 62px; border-radius: 7px; border: 1px dashed rgba(30,30,32,.14); background: rgba(var(--ui-rgb), .18); }
.gsp-k { position: absolute; left: 0; right: 0; height: 46px; border-radius: 6px; font-family: var(--mn); font-size: 9px; font-weight: 700; padding: 3px 1px; line-height: 1.1; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 1px; border: 1px solid rgba(30,30,32,.2); box-shadow: 0 2px 5px rgba(0,0,0,.09); user-select: none; background: rgba(255,255,255,.96); color: #1e1e20; overflow: hidden; }
.gsp-k svg { width: 8px; height: 8px; display: block; flex-shrink: 0; }
.gsp-k.dn { background: var(--dk); border-color: rgba(255,255,255,.45); color: transparent; height: 34px; }
.gsp-k.red { color: #b8324a; }
.gsp-k.sel { outline: 2px solid var(--dk); transform: translateY(-3px); z-index: 50 !important; background: #fff; box-shadow: 0 6px 14px rgba(0,0,0,.18); }

/* 幸运签筒 */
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

  const isTyping = () => {
    const ae = document.activeElement; if (!ae) return false;
    if (ae.isContentEditable) return true;
    const tag = ae.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') { const t = (ae.type || 'text').toLowerCase(); return !['range','checkbox','radio','button','submit','file'].includes(t); }
    return false;
  };
  const snapTop = () => {
    if (isTyping()) return;
    if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
    if (document.documentElement.scrollTop !== 0) document.documentElement.scrollTop = 0;
    if (document.body.scrollTop !== 0) document.body.scrollTop = 0;
    ['.stage', '#ph', '#v-home'].forEach(s => { const el = document.querySelector(s); if (el && el.scrollTop !== 0) el.scrollTop = 0; });
  };
  const scheduleSnap = () => { setTimeout(snapTop, 80); setTimeout(snapTop, 260); setTimeout(snapTop, 520); };
  document.addEventListener('focusout', scheduleSnap, true);
  window.addEventListener('scroll', () => { if (!isTyping() && (window.scrollY !== 0 || window.scrollX !== 0)) window.scrollTo(0, 0); }, { passive: true });
  window.addEventListener('pageshow', scheduleSnap);
  window.addEventListener('orientationchange', scheduleSnap);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (!isTyping()) scheduleSnap(); });
  document.addEventListener('click', e => { if (e.target?.closest?.('[data-go="home"]')) setTimeout(snapTop, 60); }, true);

  const say = msg => {
    const t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(say._tm); say._tm = setTimeout(() => t.classList.remove('show'), 2300);
  };

  /* =========================================================
     2. p1.6：开屏动画（!important 锁底，彻底消灭底部白边）
     ========================================================= */
  const DEF_SPLASH = { enabled: true, bg: 'star', duration: 2.8, caption: '粉雾小手机' };
  let spCfg = { ...DEF_SPLASH };
  try { const r = localStorage.getItem(SPLASH_CFG_KEY); if (r) spCfg = { ...DEF_SPLASH, ...JSON.parse(r) }; } catch (_) {}
  const saveSpCfg = () => { try { localStorage.setItem(SPLASH_CFG_KEY, JSON.stringify(spCfg)); localStorage.setItem(SPLASH_OFF_KEY, spCfg.enabled === false ? '1' : '0'); } catch (_) {} };
  saveSpCfg();

  const DEF_SEC = { enabled: false, pin: '', hint: '', autoRelock: true };
  let secCfg = { ...DEF_SEC };
  try { const r = localStorage.getItem(SEC_KEY); if (r) secCfg = { ...DEF_SEC, ...JSON.parse(r) }; } catch (_) {}
  const isPinValid = p => /^\d{4}$/.test(String(p || '').trim());
  const isLockArmed = () => secCfg.enabled === true && isPinValid(secCfg.pin);
  const saveSec = () => { try { localStorage.setItem(SEC_KEY, JSON.stringify(secCfg)); } catch (_) {} };

  const STAR_POINTS = [[12,16,3,0],[84,18,2.5,.4],[24,32,2,.9],[74,28,3.2,1.3],[10,68,2.8,.6],[88,62,2.2,1.1],[28,80,3,.2],[78,82,2.6,1.6],[48,12,2.2,.7],[56,86,2.4,1],[18,50,2,1.5],[90,40,2.8,.3]];
  let curOverlay = null, curSkip = null, hideTm = null, hardTm = null, savedTc = null;

  // 用 !important 样式表锁住 html/body/stage 背景，防止 syncTC() 在加载存档后刷成浅白色！
  function lockSplashBg(bgKey) {
    const col = BG_EDGE[bgKey] || '#0f0b14';
    let lk = document.getElementById('pink-splash-bglock');
    if (!lk) { lk = document.createElement('style'); lk.id = 'pink-splash-bglock'; document.head.appendChild(lk); }
    lk.textContent = `html,body,.stage,#ph{background:${col}!important;background-color:${col}!important;}`;
    const mt = document.getElementById('meta-tc');
    if (mt) { if (savedTc === null) savedTc = mt.getAttribute('content') || '#ECECF0'; mt.setAttribute('content', col); }
  }
  function unlockSplashBg() {
    document.getElementById('pink-splash-bglock')?.remove();
    const mt = document.getElementById('meta-tc');
    if (mt && savedTc !== null) { mt.setAttribute('content', savedTc); savedTc = null; }
  }

  function closeSplash() {
    document.getElementById('pink-pre-splash')?.remove();
    document.getElementById('pink-pre-bg')?.remove();
    clearTimeout(hideTm); clearTimeout(hardTm);
    if (!curOverlay) { unlockSplashBg(); return; }
    const el = curOverlay, sk = curSkip; curOverlay = null; curSkip = null;
    el.classList.add('fade'); if (sk) sk.remove();
    setTimeout(() => { el.remove(); unlockSplashBg(); snapTop(); }, 500);
  }
  function makeSvgEl(isLight) {
    const w = document.createElement('div'); w.className = 'ps-ori';
    w.innerHTML = `<svg class="ps-svg" viewBox="0 0 184 184" fill="none"><g class="ps-arc-a"><circle cx="92" cy="92" r="64" stroke="${isLight?'rgba(186,132,154,.5)':'rgba(255,182,212,.45)'}" stroke-width="1.2" stroke-dasharray="110 292" stroke-linecap="round"/><circle cx="92" cy="92" r="64" stroke="${isLight?'rgba(58,58,64,.42)':'rgba(255,214,230,.88)'}" stroke-width="1.5" stroke-dasharray="48 354" stroke-dashoffset="180" stroke-linecap="round"/></g><g class="ps-arc-b"><circle cx="92" cy="92" r="46" stroke="${isLight?'rgba(58,58,64,.42)':'rgba(255,214,230,.88)'}" stroke-width="1.1" stroke-dasharray="62 228" stroke-linecap="round"/></g><path fill="${isLight?'#C98FA7':'#FFD6E6'}" d="M92 68 L95.5 88.5 L116 92 L95.5 95.5 L92 116 L88.5 95.5 L68 92 L88.5 88.5 Z"/></svg>`;
    return w;
  }
  function playSplash() {
    if (!document.body) return;
    if (curOverlay) { clearTimeout(hideTm); clearTimeout(hardTm); curOverlay.remove(); curSkip?.remove(); curOverlay = null; curSkip = null; }
    const bg = spCfg.bg || 'star';
    lockSplashBg(bg);
    const ov = document.createElement('div'); ov.id = 'pink-splash'; ov.className = 'bg-' + bg;
    ov.innerHTML = '<div class="ps-stars">' + STAR_POINTS.map(([x,y,s,d]) => `<i class="ps-dot" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s;"></i>`).join('') + '</div><div class="ps-glow"></div>';
    const img = document.createElement('img'); img.className = 'ps-gif'; img.alt = ''; ov.appendChild(img);
    let capEl = null;
    if (spCfg.caption?.trim()) { capEl = document.createElement('div'); capEl.className = 'ps-cap'; capEl.textContent = spCfg.caption.trim(); ov.appendChild(capEl); }
    const skip = document.createElement('button'); skip.type = 'button'; skip.className = 'pink-sp-skip' + (bg === 'light' ? ' lt' : ''); skip.textContent = '跳过';
    skip.onclick = e => { e.stopPropagation(); closeSplash(); }; ov.onclick = closeSplash;
    document.body.appendChild(ov); document.body.appendChild(skip);
    curOverlay = ov; curSkip = skip;
    document.getElementById('pink-pre-splash')?.remove();
    const ms = Math.max(1600, Math.min(6000, Math.round((+spCfg.duration || 2.8) * 1000)));
    let timerStarted = false;
    const startTimer = () => { if (timerStarted || curOverlay !== ov) return; timerStarted = true; hideTm = setTimeout(closeSplash, ms); };
    let idx = 0;
    const showFallback = () => { if (curOverlay !== ov) return; img.remove(); ov.insertBefore(makeSvgEl(bg === 'light'), capEl || null); startTimer(); };
    const tryNext = () => {
      if (idx >= GIF_PATHS.length) return showFallback();
      img.onload = () => { if (img.naturalWidth > 0) startTimer(); else tryNext(); };
      img.onerror = tryNext; img.src = GIF_PATHS[idx++];
      if (img.complete && img.naturalWidth > 0) startTimer();
    };
    tryNext();
    hardTm = setTimeout(() => { if (!timerStarted && curOverlay === ov) { if (!img.complete || img.naturalWidth === 0) showFallback(); else startTimer(); } }, 4000);
  }
  if (spCfg.enabled !== false && document.body) playSplash();
  else { document.getElementById('pink-pre-splash')?.remove(); document.getElementById('pink-pre-bg')?.remove(); }

  /* 锁屏密码双保险 */
  const heartSvg = f => `<svg width="21" height="18" viewBox="0 0 24 21" fill="${f?'var(--dk)':'none'}" stroke="var(--dk)" stroke-width="1.4"><path d="M12 19s-8.5-5.3-8.5-11.2A4.8 4.8 0 0 1 12 5.2a4.8 4.8 0 0 1 8.5 2.6C20.5 13.7 12 19 12 19z"/></svg>`;
  let pinBuf = '';
  const paintHearts = () => { const h = document.getElementById('hts'); if (h) h.innerHTML = [0,1,2,3].map(i => heartSvg(i < pinBuf.length)).join(''); };
  function engageLock(refreshUI) {
    const lk = document.getElementById('lock'); if (!lk) return;
    pinBuf = ''; lk.classList.remove('pin'); lk.classList.add('show');
    if (refreshUI) document.getElementById('b-h-lk')?.click();
    const pht = document.getElementById('pht'); if (pht) pht.textContent = secCfg.hint ? `提示：${secCfg.hint}` : '';
    paintHearts();
  }
  if (isLockArmed()) {
    engageLock(false);
    setTimeout(() => {
      if (document.getElementById('lock')?.classList.contains('show')) {
        document.getElementById('b-h-lk')?.click();
        const pht = document.getElementById('pht'); if (pht) pht.textContent = secCfg.hint ? `提示：${secCfg.hint}` : '';
        paintHearts();
      }
    }, 320);
  }
  let filePickTs = 0, hiddenAt = 0;
  document.addEventListener('click', e => { if (e.target?.tagName === 'INPUT' && e.target.type === 'file') filePickTs = Date.now(); }, true);
  const origFileClick = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () { if (this.type === 'file') filePickTs = Date.now(); return origFileClick.apply(this, arguments); };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hiddenAt = Date.now();
    else { scheduleSnap(); if (isLockArmed() && secCfg.autoRelock !== false && Date.now() - filePickTs >= 90000 && (hiddenAt ? Date.now() - hiddenAt : 0) >= 1500) engageLock(true); }
  });
  document.addEventListener('click', e => {
    const btn = e.target?.closest?.('#pad [data-k]'); if (!btn || !isLockArmed()) return;
    e.stopPropagation(); e.preventDefault();
    const k = btn.dataset.k, lk = document.getElementById('lock'), pht = document.getElementById('pht'), pinc = document.getElementById('pinc');
    if (k === 'X') return lk?.classList.remove('pin');
    if (k === 'D') { pinBuf = pinBuf.slice(0, -1); return paintHearts(); }
    if (pinBuf.length >= 4) return;
    pinBuf += k; paintHearts();
    if (pinBuf.length === 4) {
      const en = pinBuf;
      setTimeout(() => {
        if (en === String(secCfg.pin).trim()) { pinBuf = ''; lk?.classList.remove('show', 'pin'); say('已解锁'); snapTop(); }
        else { pinBuf = ''; paintHearts(); if (pinc) { pinc.classList.remove('shk'); void pinc.offsetWidth; pinc.classList.add('shk'); } if (pht) pht.textContent = secCfg.hint ? `密码不对 · 提示：${secCfg.hint}` : '密码不正确，再试一次'; }
      }, 130);
    }
  }, true);
  document.addEventListener('click', e => {
    const btn = e.target?.closest?.('#b-sc-sv'); if (!btn) return;
    const enabled = !!document.getElementById('sc-on')?.classList.contains('on');
    const pinEl = document.getElementById('sc-pin'), pin = (pinEl?.value || '').trim(), hint = (document.getElementById('sc-ht')?.value || '').trim();
    if (enabled && !isPinValid(pin)) { e.stopPropagation(); e.preventDefault(); say('密码要填 4 位纯数字哦'); pinEl?.focus(); return; }
    secCfg.enabled = enabled; secCfg.pin = pin; secCfg.hint = hint; saveSec();
    setTimeout(() => { syncSecStatus(); say(enabled ? '密码锁已开启并生效' : '密码锁已关闭'); }, 60);
  }, true);
  function syncSecStatus() {
    const el = document.getElementById('pink-sec-stat'); if (!el) return;
    if (isLockArmed()) { el.className = 'hint ps-stat-ok'; el.textContent = '当前状态：已开启（4位数字密码生效中）'; }
    else if (secCfg.enabled && !isPinValid(secCfg.pin)) { el.className = 'hint ps-stat-warn'; el.textContent = '当前状态：未生效（请填 4 位纯数字并点保存）'; }
    else { el.className = 'hint ps-stat-warn'; el.textContent = '当前状态：未开启（开开关 + 4位数字 + 保存）'; }
    document.getElementById('pink-sec-ar')?.classList.toggle('on', secCfg.autoRelock !== false);
  }
  async function syncSecFromDB() {
    try {
      const db = await new Promise((res, rej) => { const r = indexedDB.open('PinkMiniPhoneDB', 2); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      const st = await new Promise((res, rej) => { const r = db.transaction('kv', 'readonly').objectStore('kv').get('app_state_v1'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      const s = st?.security;
      if (s && !localStorage.getItem(SEC_KEY) && s.enabled && isPinValid(s.pin)) { secCfg = { ...DEF_SEC, enabled: true, pin: String(s.pin).trim(), hint: s.hint || '' }; saveSec(); engageLock(true); }
      syncSecStatus();
    } catch (_) {}
  }
  function enhanceLockCard() {
    const pinEl = document.getElementById('sc-pin'); if (!pinEl) return;
    pinEl.setAttribute('inputmode', 'numeric'); pinEl.setAttribute('maxlength', '4'); pinEl.placeholder = '4位纯数字，如 1234';
    const card = pinEl.closest('.card'); if (!card || document.getElementById('pink-sec-stat')) return;
    const stat = document.createElement('div'); stat.id = 'pink-sec-stat'; stat.style.cssText = 'margin:4px 0 6px;';
    const ar = document.createElement('div'); ar.className = 'swr'; ar.innerHTML = '<span>切到后台回来自动锁屏</span><button class="sw on" id="pink-sec-ar"></button>';
    const btns = card.querySelector('.btns');
    if (btns) { card.insertBefore(ar, btns); card.insertBefore(stat, btns); } else { card.appendChild(ar); card.appendChild(stat); }
    ar.querySelector('#pink-sec-ar').onclick = e => { e.currentTarget.classList.toggle('on'); secCfg.autoRelock = e.currentTarget.classList.contains('on'); saveSec(); };
    syncSecStatus();
  }
  function mountSplashCard() {
    const pad = document.querySelector('#v-set .pad'); if (!pad || document.getElementById('pink-splash-card')) return;
    const card = document.createElement('div'); card.className = 'card gl'; card.id = 'pink-splash-card';
    card.innerHTML = `<div class="lbl">开屏动画（永久内置 · 所有人可见）</div><div class="ps-bgs"><button class="btn sm" data-psbg="star">粉雾星夜</button><button class="btn sm" data-psbg="aurora">暮光极光</button><button class="btn sm" data-psbg="glass">毛玻璃暗</button><button class="btn sm" data-psbg="light">柔雾白</button></div><div class="fld"><label class="lbl">底部小字</label><input class="inp" id="ps-cap" placeholder="粉雾小手机"/></div><div class="fld"><label class="lbl">播放时长：<span id="ps-dv">2.8s</span></label><input type="range" id="ps-dur" min="1.6" max="5.0" step="0.2" value="2.8"/></div><div class="swr"><span>打开时自动播放</span><button class="sw on" id="ps-on"></button></div><button class="btn sm dk" style="width:100%;margin-top:6px;" id="ps-pv">立即预览效果</button>`;
    pad.insertBefore(card, pad.firstChild);
    const sync = () => {
      card.querySelector('#ps-on').classList.toggle('on', spCfg.enabled !== false);
      card.querySelector('#ps-dur').value = spCfg.duration; card.querySelector('#ps-dv').textContent = Number(spCfg.duration).toFixed(1) + 's';
      card.querySelector('#ps-cap').value = spCfg.caption || '';
      card.querySelectorAll('[data-psbg]').forEach(b => b.classList.toggle('dk', b.dataset.psbg === (spCfg.bg || 'star')));
    };
    card.querySelector('#ps-pv').onclick = () => playSplash();
    card.querySelectorAll('[data-psbg]').forEach(b => b.onclick = () => { spCfg.bg = b.dataset.psbg; saveSpCfg(); sync(); });
    card.querySelector('#ps-cap').oninput = e => { spCfg.caption = e.target.value; saveSpCfg(); };
    card.querySelector('#ps-dur').oninput = e => { spCfg.duration = +e.target.value; card.querySelector('#ps-dv').textContent = spCfg.duration.toFixed(1) + 's'; saveSpCfg(); };
    card.querySelector('#ps-on').onclick = e => { e.currentTarget.classList.toggle('on'); spCfg.enabled = e.currentTarget.classList.contains('on'); saveSpCfg(); };
    sync();
  }
  mountSplashCard(); enhanceLockCard(); syncSecFromDB();

  /* =========================================================
     3. 原创细线 SVG 图标库（全站零 emoji）
     ========================================================= */
  const ico = (p, sw = 1.55) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const GAME_APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8.5 10.2v3.6M6.7 12h3.6"/><circle cx="15.2" cy="11.1" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12.9" r=".9" fill="currentColor" stroke="none"/></svg>`;
  const ICONS = {
    '2048': ico('<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="currentColor" fill-opacity=".22"/>'),
    fruit: ico('<circle cx="12" cy="13.5" r="6.5"/><path d="M6.2 18.8L18.5 6.5"/><path d="M12 7c.2-2 1.6-3.3 3.4-3.5"/>'),
    link: ico('<path d="M9.5 14.5l5-5"/><path d="M8.2 11.2l-2 2a3.3 3.3 0 0 0 4.6 4.6l2-2"/><path d="M15.8 12.8l2-2a3.3 3.3 0 0 0-4.6-4.6l-2 2"/>'),
    tetris: ico('<rect x="4" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="13" width="5.5" height="5.5" rx="1"/><rect x="15" y="13" width="5.5" height="5.5" rx="1"/><rect x="9.5" y="7.5" width="5.5" height="5.5" rx="1" fill="currentColor" fill-opacity=".2"/>'),
    melon: ico('<circle cx="12" cy="12.5" r="8"/><path d="M12 4.5v16"/><path d="M7.5 6c1.8 4 1.8 9 0 13"/><path d="M16.5 6c-1.8 4-1.8 9 0 13"/>'),
    sudoku: ico('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/>'),
    mem: ico('<rect x="4.5" y="5.5" width="10.5" height="13.5" rx="2.5"/><path d="M10.5 5.5v-1a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1"/><path d="M9.7 9.8l.9 1.9 2.1.3-1.5 1.5.3 2.1-1.8-1-1.8 1 .3-2.1-1.5-1.5 2.1-.3z" stroke-width="1.2"/>'),
    spider: ico('<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M12 7.5c-2 2.2-4 3.4-4 5.2a2.2 2.2 0 0 0 3.5 1.7c-.2.9-.7 1.6-1.4 2.1h3.8c-.7-.5-1.2-1.2-1.4-2.1a2.2 2.2 0 0 0 3.5-1.7c0-1.8-2-3-4-5.2z" fill="currentColor" fill-opacity=".22"/>'),
    gomoku: ico('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9 3.5v17M15 3.5v17M3.5 9h17M3.5 15h17" opacity=".4"/><circle cx="9" cy="9" r="2.2" fill="currentColor"/><circle cx="15" cy="15" r="2.2" fill="#fff"/>'),
    snake: ico('<path d="M5 16.5c0-2.8 2-4.5 4.8-4.5h4.4c2.6 0 4.8-1.5 4.8-4s-2-3.5-4.2-3.5H10"/><circle cx="8" cy="4.5" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="16.5" r="2"/>'),
    match3: ico('<path d="M12 3.5l2.2 6.3 6.3 2.2-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2z"/><circle cx="18.2" cy="5.8" r="1.1" fill="currentColor" stroke="none"/>'),
    lot: ico('<path d="M7.5 10h9l-1 9.2a1.8 1.8 0 0 1-1.8 1.6h-3.4a1.8 1.8 0 0 1-1.8-1.6L7.5 10z"/><path d="M9.5 10L8.2 4.2M12 10V3.5M14.5 10l1.3-5.8"/><path d="M8.5 14h7" opacity=".5"/>')
  };

  /* 游戏内联细线 SVG 符号（连连看 / 翻牌 / 消消乐 / 扑克花色） */
  const GLYPHS = [
    ico('<path d="M12 3.5l2.3 6.2 6.2 2.3-6.2 2.3L12 20.5l-2.3-6.2L3.5 12l6.2-2.3z"/>', 1.6),
    ico('<path d="M15.8 4.8A7.8 7.8 0 1 0 19.2 16a6.4 6.4 0 1 1-3.4-11.2z"/>', 1.6),
    ico('<path d="M12 19.2s-7-4.3-7-9.6a4.1 4.1 0 0 1 7-2.8 4.1 4.1 0 0 1 7 2.8c0 5.3-7 9.6-7 9.6z"/>', 1.6),
    ico('<path d="M17.5 17.5H7.2a4.2 4.2 0 0 1-.5-8.4A5.6 5.6 0 0 1 17.1 10a3.9 3.9 0 0 1 .4 7.5z"/>', 1.6),
    ico('<path d="M12 4l7 8-7 8-7-8z"/>', 1.6),
    ico('<circle cx="12" cy="8.5" r="2.6"/><circle cx="15.5" cy="12" r="2.6"/><circle cx="12" cy="15.5" r="2.6"/><circle cx="8.5" cy="12" r="2.6"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>', 1.4),
    ico('<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8C8.2 5.2 3.5 7.5 4.2 12c-.7 4.5 4 6.8 7.8 2.2M12 9.8c3.8-4.6 8.5-2.3 7.8 2.2.7 4.5-4 6.8-7.8 2.2"/>', 1.45),
    ico('<path d="M6 10h9.5v4.5A4.8 4.8 0 0 1 6 14.5V10z"/><path d="M15.5 11.2h1.7a2.1 2.1 0 0 1 0 4.2h-1.7M5 19h11.5"/>', 1.55),
    ico('<path d="M12 19c4.5-2 6.8-6.4 6.2-11.8-5.4-.6-9.8 1.7-11.8 6.2"/><path d="M6.4 13.4L12 19M9.5 10.5l4 4" opacity=".55"/>', 1.55)
  ];
  const SUIT_SPADE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5C8.5 7 4 9.5 4 13.2a4.3 4.3 0 0 0 6.8 3.5c-.3 1.9-1.1 3.3-2.3 4.3h7c-1.2-1-2-2.4-2.3-4.3A4.3 4.3 0 0 0 20 13.2C20 9.5 15.5 7 12 2.5z"/></svg>';
  const SUIT_HEART = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5S3.5 15 3.5 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.5 2.7C20.5 15 12 20.5 12 20.5z"/></svg>';
  const GEMS = [
    { c: '#d87a98', s: '<circle cx="12" cy="12" r="7.5" fill="COL" fill-opacity=".86" stroke="#fff" stroke-width="1.3"/><circle cx="9.8" cy="9.5" r="2" fill="#fff" fill-opacity=".55"/>' },
    { c: '#7b9ec7', s: '<path d="M12 3.8l7.4 8.2L12 20.2 4.6 12z" fill="COL" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/><path d="M12 6.5l4 5.5-4 5.5" fill="#fff" fill-opacity=".26"/>' },
    { c: '#7cae8d', s: '<rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4.2" fill="COL" fill-opacity=".86" stroke="#fff" stroke-width="1.2"/><circle cx="10" cy="9.8" r="1.8" fill="#fff" fill-opacity=".48"/>' },
    { c: '#d4a36e', s: '<path d="M12 3.8l6.8 4v8.4L12 20.2l-6.8-4V7.8z" fill="COL" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/>' },
    { c: '#9b83bd', s: '<path d="M12 4.2C8.8 9.2 6 12 6 15a6 6 0 0 0 12 0c0-3-2.8-5.8-6-10.8z" fill="COL" fill-opacity=".88" stroke="#fff" stroke-width="1.2"/><circle cx="10.2" cy="13.6" r="1.5" fill="#fff" fill-opacity=".5"/>' },
    { c: '#6e727c', s: '<path d="M12 3.8l2.5 5.6 5.7 2.6-5.7 2.6L12 20.2l-2.5-5.6L3.8 12l5.7-2.6z" fill="COL" fill-opacity=".85" stroke="#fff" stroke-width="1.2"/>' }
  ];

  // Canvas 矢量果冻水果绘制器（无任何 emoji，切水果 + 合成大西瓜共用）
  function drawVectorFruit(cx, kind, r) {
    cx.save();
    if (kind === 0) { // 蓝莓/葡萄
      const g = cx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r);
      g.addColorStop(0, '#c8b6ee'); g.addColorStop(1, '#7c62b3');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,.45)'; cx.beginPath(); cx.ellipse(-r * .32, -r * .34, r * .24, r * .14, -.6, 0, Math.PI * 2); cx.fill();
    } else if (kind === 1) { // 草莓/樱桃
      const g = cx.createRadialGradient(-r * .25, -r * .28, r * .1, 0, 0, r);
      g.addColorStop(0, '#ff9fb2'); g.addColorStop(1, '#d95370');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, r * .06, r * .94, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#7db087'; cx.beginPath(); cx.ellipse(-r * .18, -r * .82, r * .28, r * .14, -.45, 0, Math.PI * 2); cx.fill();
      cx.beginPath(); cx.ellipse(r * .18, -r * .82, r * .28, r * .14, .45, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,.5)'; cx.beginPath(); cx.ellipse(-r * .3, -r * .22, r * .22, r * .12, -.5, 0, Math.PI * 2); cx.fill();
    } else if (kind === 2) { // 橘子
      const g = cx.createRadialGradient(-r * .3, -r * .3, r * .1, 0, 0, r);
      g.addColorStop(0, '#ffd194'); g.addColorStop(1, '#ec8f45');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#6f9f75'; cx.beginPath(); cx.ellipse(r * .18, -r * .88, r * .3, r * .13, -.4, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,.42)'; cx.beginPath(); cx.arc(-r * .32, -r * .32, r * .18, 0, Math.PI * 2); cx.fill();
    } else if (kind === 3) { // 柠檬
      const g = cx.createRadialGradient(-r * .28, -r * .28, r * .1, 0, 0, r);
      g.addColorStop(0, '#fff5b8'); g.addColorStop(1, '#e8c44d');
      cx.fillStyle = g; cx.beginPath(); cx.ellipse(0, 0, r, r * .88, -.15, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 1.6; cx.beginPath(); cx.ellipse(0, 0, r * .72, r * .62, -.15, 0, Math.PI * 2); cx.stroke();
    } else if (kind === 4) { // 猕猴桃
      cx.fillStyle = '#8b6f56'; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#97cf7a'; cx.beginPath(); cx.arc(0, 0, r * .84, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#e7f4dc'; cx.beginPath(); cx.ellipse(0, 0, r * .34, r * .28, 0, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#33402e';
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; cx.beginPath(); cx.arc(Math.cos(a) * r * .5, Math.sin(a) * r * .5, Math.max(1.2, r * .055), 0, Math.PI * 2); cx.fill(); }
    } else if (kind === 5) { // 苹果
      const g = cx.createRadialGradient(-r * .28, -r * .28, r * .1, 0, 0, r);
      g.addColorStop(0, '#ffb0ad'); g.addColorStop(1, '#cf595a');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, r * .04, r * .94, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = '#6f5140'; cx.lineWidth = Math.max(1.5, r * .09); cx.beginPath(); cx.moveTo(0, -r * .78); cx.lineTo(r * .08, -r * 1.05); cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,.42)'; cx.beginPath(); cx.ellipse(-r * .32, -r * .24, r * .2, r * .11, -.6, 0, Math.PI * 2); cx.fill();
    } else if (kind === 6) { // 蜜桃
      const g = cx.createRadialGradient(-r * .25, -r * .3, r * .1, 0, 0, r);
      g.addColorStop(0, '#ffe3ea'); g.addColorStop(.55, '#ffb5c9'); g.addColorStop(1, '#e6849f');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, r * .04, r * .95, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = 'rgba(255,255,255,.5)'; cx.beginPath(); cx.ellipse(-r * .3, -r * .26, r * .2, r * .12, -.5, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = '#7db087'; cx.beginPath(); cx.ellipse(r * .22, -r * .84, r * .28, r * .12, -.35, 0, Math.PI * 2); cx.fill();
    } else if (kind === 7) { // 菠萝/奶黄瓜
      const g = cx.createRadialGradient(-r * .25, -r * .25, r * .1, 0, 0, r);
      g.addColorStop(0, '#ffecb0'); g.addColorStop(1, '#dfb24a');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = 'rgba(170,120,30,.22)'; cx.lineWidth = 1.4;
      cx.beginPath(); cx.arc(0, 0, r * .62, 0, Math.PI * 2); cx.stroke();
      cx.fillStyle = '#6ea177'; cx.beginPath(); cx.moveTo(-r * .22, -r * .82); cx.lineTo(0, -r * 1.15); cx.lineTo(r * .22, -r * .82); cx.closePath(); cx.fill();
    } else if (kind === 8) { // 蜜瓜
      const g = cx.createRadialGradient(-r * .25, -r * .25, r * .1, 0, 0, r);
      g.addColorStop(0, '#dff7d7'); g.addColorStop(1, '#85c78e');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 1.6;
      cx.beginPath(); cx.moveTo(-r * .65, -r * .4); cx.quadraticCurveTo(0, 0, r * .65, -r * .4); cx.stroke();
      cx.beginPath(); cx.moveTo(-r * .65, r * .4); cx.quadraticCurveTo(0, 0, r * .65, r * .4); cx.stroke();
    } else { // 大西瓜
      const g = cx.createRadialGradient(-r * .28, -r * .28, r * .1, 0, 0, r);
      g.addColorStop(0, '#72c480'); g.addColorStop(1, '#398a4a');
      cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.fill();
      cx.strokeStyle = '#255c30'; cx.lineWidth = Math.max(2, r * .09);
      for (const ox of [-.42, 0, .42]) {
        cx.beginPath(); cx.moveTo(ox * r, -r * .85); cx.quadraticCurveTo(ox * r * 1.35, 0, ox * r, r * .85); cx.stroke();
      }
      cx.fillStyle = 'rgba(255,255,255,.28)'; cx.beginPath(); cx.ellipse(-r * .3, -r * .36, r * .22, r * .12, -.6, 0, Math.PI * 2); cx.fill();
    }
    cx.strokeStyle = 'rgba(255,255,255,.6)'; cx.lineWidth = 1.2; cx.beginPath(); cx.arc(0, 0, r, 0, Math.PI * 2); cx.stroke();
    cx.restore();
  }

  /* =========================================================
     4. 主屏真正的独立「游戏厅」App 图标（自动找空格 + 可拖拽）
     ========================================================= */
  let gamePos = null;
  try { gamePos = JSON.parse(localStorage.getItem(GAME_POS_KEY) || 'null'); } catch (_) {}
  const saveGamePos = () => { try { localStorage.setItem(GAME_POS_KEY, JSON.stringify(gamePos)); } catch (_) {} };

  function buildOccupied(board) {
    const occ = new Set();
    board.querySelectorAll(':scope > .cv-it:not(.pink-game-tile)').forEach(el => {
      const cs = el.style.gridColumn || '', rs = el.style.gridRow || '';
      const mc = cs.match(/(\d+)\s*\/\s*span\s*(\d+)/), mr = rs.match(/(\d+)\s*\/\s*span\s*(\d+)/);
      if (!mc || !mr) return;
      const c0 = +mc[1] - 1, w = +mc[2], r0 = +mr[1] - 1, h = +mr[2];
      for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + w; c++) occ.add(`${c},${r}`);
    });
    return occ;
  }

  function findFreeSlot() {
    const boards = Array.from(document.querySelectorAll('#pager .board[data-bd]'));
    // 优先使用保存过且仍空闲的格子
    if (gamePos && Number.isInteger(gamePos.page) && Number.isInteger(gamePos.col) && Number.isInteger(gamePos.row)) {
      const b = document.querySelector(`#pager .board[data-bd="${gamePos.page}"]`);
      if (b && !buildOccupied(b).has(`${gamePos.col},${gamePos.row}`)) return { ...gamePos, board: b };
    }
    // 否则优先找第 2 页（通常较空）再找第 1 页或其他页的第一个 1×1 空格
    const order = boards.sort((a, b) => {
      const pa = +a.dataset.bd, pb = +b.dataset.bd;
      if (pa === 1 && pb !== 1) return -1;
      if (pb === 1 && pa !== 1) return 1;
      return pa - pb;
    });
    for (const b of order) {
      const occ = buildOccupied(b);
      for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) {
        if (!occ.has(`${c},${r}`)) {
          const p = { page: +b.dataset.bd, col: c, row: r };
          gamePos = p; saveGamePos();
          return { ...p, board: b };
        }
      }
    }
    return null;
  }

  function injectGameApp() {
    // 删掉旧版右上角小按钮
    document.getElementById('b-h-game')?.remove();
    const pager = document.getElementById('pager');
    if (!pager || !pager.querySelector('.board[data-bd]')) return;
    // 已经存在就不重复插
    if (pager.querySelector('.pink-game-tile')) return;
    const slot = findFreeSlot();
    if (!slot) return;

    const tile = document.createElement('div');
    tile.className = 'cv-it pink-game-tile';
    tile.dataset.cid = 'a_game_patch';
    tile.style.gridColumn = `${slot.col + 1} / span 1`;
    tile.style.gridRow = `${slot.row + 1} / span 1`;
    tile.innerHTML = `<div class="cv-inner"><div class="cv-app"><div class="a-box gh">${GAME_APP_SVG}</div><span>游戏厅</span></div></div>`;

    // 普通模式点开；布置模式可拖动到任意空格
    tile.addEventListener('click', e => {
      if (document.getElementById('v-home')?.classList.contains('is-ed')) return;
      e.stopPropagation();
      window.openPinkArcade();
    });
    tile.addEventListener('pointerdown', e => {
      if (!document.getElementById('v-home')?.classList.contains('is-ed')) return;
      e.stopPropagation();
      const er = tile.getBoundingClientRect(), ox = e.clientX - er.left, oy = e.clientY - er.top;
      let ghost = null, moved = false, tgt = null;
      tile.setPointerCapture(e.pointerId);
      const onMove = ev => {
        if (!moved && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) > 6) {
          moved = true; ghost = tile.cloneNode(true); ghost.classList.add('cv-drag-ghost');
          ghost.style.width = er.width + 'px'; ghost.style.height = er.height + 'px';
          document.body.appendChild(ghost); tile.classList.add('dragging');
        }
        if (!moved) return;
        const gx = ev.clientX - ox, gy = ev.clientY - oy;
        ghost.style.left = gx + 'px'; ghost.style.top = gy + 'px';
        const br = slot.board.getBoundingClientRect(), cw = (br.width - 9 * 3) / 4, ch = (br.height - 9 * 5) / 6;
        const col = Math.max(0, Math.min(3, Math.round((gx - br.left) / (cw + 9))));
        const row = Math.max(0, Math.min(5, Math.round((gy - br.top) / (ch + 9))));
        const occ = buildOccupied(slot.board);
        tgt = occ.has(`${col},${row}`) ? null : { col, row };
      };
      const onUp = () => {
        tile.removeEventListener('pointermove', onMove);
        tile.removeEventListener('pointerup', onUp);
        ghost?.remove(); tile.classList.remove('dragging');
        if (moved && tgt) {
          gamePos = { page: slot.page, col: tgt.col, row: tgt.row };
          saveGamePos();
          tile.style.gridColumn = `${tgt.col + 1} / span 1`;
          tile.style.gridRow = `${tgt.row + 1} / span 1`;
          say('已移动游戏厅图标');
        } else if (moved && !tgt) {
          say('那个格子被占啦');
        }
      };
      tile.addEventListener('pointermove', onMove);
      tile.addEventListener('pointerup', onUp);
    });
    slot.board.appendChild(tile);
  }

  // 监听主屏网格每次重绘，确保「游戏厅」App 永远乖乖待在桌面上
  const pagerEl = document.getElementById('pager');
  if (pagerEl) {
    new MutationObserver(() => {
      if (!pagerEl.querySelector('.pink-game-tile')) setTimeout(injectGameApp, 0);
    }).observe(pagerEl, { childList: true });
  }
  setTimeout(injectGameApp, 120);
  setTimeout(injectGameApp, 480);

  /* =========================================================
     5. 游戏厅独立软件（12 款游戏 · 零 emoji · 主题跟随系统）
     ========================================================= */
  let stats = {};
  try { stats = JSON.parse(localStorage.getItem(ARC_KEY) || '{}') || {}; } catch (_) {}
  const saveStats = () => { try { localStorage.setItem(ARC_KEY, JSON.stringify(stats)); } catch (_) {} };
  const setBest = (id, v, lower = false) => {
    const prev = stats[id];
    if (prev === undefined || (lower ? v < prev : v > prev)) { stats[id] = v; saveStats(); return true; }
    return false;
  };
  const theme = () => {
    const cs = getComputedStyle(document.documentElement);
    return {
      dk: (cs.getPropertyValue('--dk') || '#222225').trim(),
      ink: (cs.getPropertyValue('--ink') || '#1E1E20').trim(),
      uiRgb: (cs.getPropertyValue('--ui-rgb') || '255,255,255').trim()
    };
  };
  const lum = hex => {
    let h = String(hex || '#222225').replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16); if (isNaN(n)) return 60;
    return (((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  };

  let curCleanup = null, curCat = 'all';
  const stopGame = () => { if (curCleanup) { try { curCleanup(); } catch (_) {} curCleanup = null; } };

  const GAMES = [
    { id: '2048', cat: 'pz', n: '2048', d: '滑动合并数字', u: '分' },
    { id: 'fruit', cat: 'cs', n: '切水果', d: '划屏切果避炸弹', u: '分' },
    { id: 'link', cat: 'pz', n: '连连看', d: '两拐以内消配对', u: '秒', lo: 1 },
    { id: 'tetris', cat: 'cs', n: '俄罗斯方块', d: '消行叠高分', u: '分' },
    { id: 'melon', cat: 'cs', n: '合成大西瓜', d: '物理撞出大西瓜', u: '分' },
    { id: 'sudoku', cat: 'pz', n: '数独', d: '三档难度动动脑', u: '胜' },
    { id: 'mem', cat: 'cd', n: '记忆翻牌', d: '翻出成对小卡片', u: '步', lo: 1 },
    { id: 'spider', cat: 'cd', n: '蜘蛛纸牌', d: '单花/双花自由玩', u: '胜' },
    { id: 'gomoku', cat: 'cd', n: '五子棋', d: '和 AI 下盘棋', u: '胜' },
    { id: 'snake', cat: 'cs', n: '贪吃蛇', d: '滑屏或方向键', u: '分' },
    { id: 'match3', cat: 'pz', n: '消消乐', d: '交换三消连锁', u: '分' },
    { id: 'lot', cat: 'cs', n: '幸运签筒', d: '摇一摇今日运势', u: '签' }
  ];

  let arcEl = null;
  function ensureArcade() {
    if (arcEl) return arcEl;
    const ph = document.getElementById('ph') || document.body;
    arcEl = document.createElement('div'); arcEl.id = 'pink-arcade';
    arcEl.innerHTML = `<div class="top gh"><button class="btn sq" id="arc-back">&#9664;&#xFE0E;</button><div class="top-tw"><div class="top-t" id="arc-title">游戏厅</div><span class="top-s" id="arc-sub">12 款小游戏 · 主题跟随系统</span></div><button class="btn sm hidden" id="arc-re">重开</button></div><div class="arc-body" id="arc-body"></div>`;
    ph.appendChild(arcEl);
    arcEl.querySelector('#arc-back').onclick = () => { if (arcEl.dataset.mode === 'game') { stopGame(); renderLobby(); } else { stopGame(); arcEl.classList.remove('open'); } };
    return arcEl;
  }

  function renderLobby() {
    const el = ensureArcade(); el.dataset.mode = 'lobby';
    el.querySelector('#arc-title').textContent = '游戏厅';
    el.querySelector('#arc-sub').textContent = '12 款小游戏 · 主题跟随系统';
    el.querySelector('#arc-re').classList.add('hidden');
    const body = el.querySelector('#arc-body');
    const cats = [['all', '全部'], ['cs', '休闲'], ['pz', '益智'], ['cd', '牌棋']];
    const list = GAMES.filter(g => curCat === 'all' || g.cat === curCat);
    body.innerHTML = `<div class="fbar">${cats.map(([k, n]) => `<button class="ft ${curCat === k ? 'on' : ''}" data-ac="${k}">${n}</button>`).join('')}</div><div class="scy"><div class="pad"><div class="arc-grid">${list.map(g => { const b = stats[g.id]; return `<div class="arc-card gl" data-ag="${g.id}"><div class="row"><div class="arc-ic">${ICONS[g.id]}</div><span class="tg">${b !== undefined ? `最佳 ${b}${g.u}` : '未游玩'}</span></div><b>${g.n}</b><span class="hint">${g.d}</span></div>`; }).join('')}</div></div></div>`;
    body.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { curCat = b.dataset.ac; renderLobby(); });
    body.querySelectorAll('[data-ag]').forEach(c => c.onclick = () => launchGame(c.dataset.ag));
  }

  function launchGame(id) {
    stopGame(); const g = GAMES.find(x => x.id === id); if (!g) return;
    const el = ensureArcade(); el.dataset.mode = 'game';
    el.querySelector('#arc-title').textContent = g.n; el.querySelector('#arc-sub').textContent = g.d;
    const reBtn = el.querySelector('#arc-re'); reBtn.classList.remove('hidden'); reBtn.onclick = () => launchGame(id);
    const body = el.querySelector('#arc-body'); body.innerHTML = '<div class="arc-stage" id="arc-stage"></div>';
    const stage = body.querySelector('#arc-stage');
    const map = { '2048': g2048, fruit: gFruit, link: gLink, tetris: gTetris, melon: gMelon, sudoku: gSudoku, mem: gMem, spider: gSpider, gomoku: gGomoku, snake: gSnake, match3: gMatch3, lot: gLot };
    if (map[id]) curCleanup = map[id](stage) || null;
  }

  window.openPinkArcade = () => { ensureArcade().classList.add('open'); renderLobby(); };

  /* --- 1. 2048 --- */
  function g2048(st) {
    let b = Array(16).fill(0), sc = 0; const th = theme();
    const add = () => { const e = []; b.forEach((v, i) => { if (!v) e.push(i); }); if (e.length) b[e[Math.floor(Math.random() * e.length)]] = Math.random() < .88 ? 2 : 4; };
    add(); add();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="g2s">分数 0</span><span class="arc-pill gs">最佳 ${stats['2048'] || 0}</span></div><div class="g2048-bd gl" id="g2bd"></div><div class="hint">在棋盘上上下左右滑动</div>`;
    const bd = st.querySelector('#g2bd');
    const cFor = v => { if (!v) return { bg: `rgba(${th.uiRgb},.36)`, tx: th.ink }; const lv = Math.min(11, Math.log2(v)); if (lv >= 4) return { bg: th.dk, tx: lum(th.dk) < 165 ? '#fff' : '#1e1e20', op: (.48 + lv * .048).toFixed(2) }; return { bg: `rgba(${th.uiRgb},${Math.min(.96, .58 + lv * .1)})`, tx: th.ink }; };
    const draw = () => { st.querySelector('#g2s').textContent = `分数 ${sc}`; bd.innerHTML = b.map(v => { const c = cFor(v); return `<div class="g2048-c" style="background:${c.bg};color:${c.tx};opacity:${c.op || 1};font-size:${v >= 1024 ? 14 : v >= 128 ? 17 : 20}px;">${v || ''}</div>`; }).join(''); };
    const slide = row => { const f = row.filter(Boolean); for (let i = 0; i < f.length - 1; i++) if (f[i] === f[i + 1]) { f[i] *= 2; sc += f[i]; f.splice(i + 1, 1); } while (f.length < 4) f.push(0); return f; };
    const move = dir => {
      const old = b.join(',');
      for (let i = 0; i < 4; i++) { let line = []; for (let j = 0; j < 4; j++) line.push(dir === 'l' || dir === 'r' ? b[i * 4 + j] : b[j * 4 + i]); if (dir === 'r' || dir === 'd') line.reverse(); line = slide(line); if (dir === 'r' || dir === 'd') line.reverse(); for (let j = 0; j < 4; j++) { if (dir === 'l' || dir === 'r') b[i * 4 + j] = line[j]; else b[j * 4 + i] = line[j]; } }
      if (b.join(',') !== old) { add(); setBest('2048', sc); draw(); if (!b.includes(0)) { let ok = false; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const v = b[r * 4 + c]; if ((c < 3 && v === b[r * 4 + c + 1]) || (r < 3 && v === b[(r + 1) * 4 + c])) ok = true; } if (!ok) say(`游戏结束，得分 ${sc}`); } }
    };
    let sx = 0, sy = 0; bd.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    bd.addEventListener('pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) < 22) return; move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); });
    const ok = e => { const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[e.key]; if (m) move(m); };
    document.addEventListener('keydown', ok); draw(); return () => document.removeEventListener('keydown', ok);
  }

  /* --- 2. 切水果（全矢量果冻水果 + 切片分离） --- */
  function gFruit(st) {
    const W = 336, H = 430, th = theme();
    const juCol = ['#a98ce0', '#e86f88', '#f0a25a', '#e8cc62', '#8fcf72', '#d96e6f', '#f4a8be'];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gfs">分数 0</span><span class="arc-pill gs" id="gfl">生命 3</span><span class="arc-pill gs">最佳 ${stats.fruit || 0}</span></div><canvas class="arc-cv gl" id="gfc" width="${W}" height="${H}"></canvas><div class="hint">划屏切开果实，避开黑色圆炸弹</div>`;
    const cv = st.querySelector('#gfc'), cx = cv.getContext('2d');
    let items = [], halves = [], parts = [], trail = [], sc = 0, lives = 3, over = false, raf = 0, spT = 0, slicing = false;
    const spawn = () => {
      const n = Math.random() < .32 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const bomb = Math.random() < .15, k = Math.floor(Math.random() * 7);
        items.push({ x: 42 + Math.random() * (W - 84), y: H + 26, vx: (Math.random() - .5) * 3.2, vy: -(9.4 + Math.random() * 2.4), r: 22, bomb, k, rot: 0, vr: (Math.random() - .5) * .1, sliced: false });
      }
    };
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; };
    const cut = (x, y) => {
      if (over) return;
      items.forEach(it => {
        if (!it.sliced && Math.hypot(it.x - x, it.y - y) < it.r + 12) {
          it.sliced = true;
          if (it.bomb) {
            lives = 0; over = true; setBest('fruit', sc);
            for (let k = 0; k < 22; k++) parts.push({ x: it.x, y: it.y, vx: (Math.random() - .5) * 8, vy: (Math.random() - .5) * 8, c: '#3a2b30', life: 36 });
            say(`碰到炸弹，最终 ${sc} 分`);
          } else {
            sc += 10; setBest('fruit', sc);
            st.querySelector('#gfs').textContent = `分数 ${sc}`;
            halves.push({ x: it.x, y: it.y, vx: it.vx - 1.8, vy: it.vy - 1.2, r: it.r, k: it.k, side: -1, rot: it.rot, vr: -.08, life: 55 });
            halves.push({ x: it.x, y: it.y, vx: it.vx + 1.8, vy: it.vy - 1.2, r: it.r, k: it.k, side: 1, rot: it.rot, vr: .08, life: 55 });
            for (let k = 0; k < 10; k++) parts.push({ x: it.x, y: it.y, vx: (Math.random() - .5) * 6, vy: (Math.random() - .5) * 6, c: juCol[it.k], life: 28 });
          }
        }
      });
    };
    cv.addEventListener('pointerdown', e => { slicing = true; const p = pos(e); trail = [p]; cut(p.x, p.y); });
    cv.addEventListener('pointermove', e => { if (!slicing) return; const p = pos(e); trail.push(p); if (trail.length > 12) trail.shift(); cut(p.x, p.y); });
    cv.addEventListener('pointerup', () => { slicing = false; trail = []; }); cv.addEventListener('pointercancel', () => { slicing = false; trail = []; });
    const loop = () => {
      cx.clearRect(0, 0, W, H); cx.fillStyle = `rgba(${th.uiRgb},.44)`; cx.fillRect(0, 0, W, H);
      spT++; if (!over && spT % 58 === 0) spawn();
      items.forEach(it => {
        it.vy += .22; it.x += it.vx; it.y += it.vy; it.rot += it.vr;
        if (!it.sliced) {
          cx.save(); cx.translate(it.x, it.y); cx.rotate(it.rot);
          if (it.bomb) {
            cx.fillStyle = '#26252a'; cx.beginPath(); cx.arc(0, 0, it.r * .9, 0, Math.PI * 2); cx.fill();
            cx.strokeStyle = 'rgba(255,255,255,.45)'; cx.lineWidth = 1.5; cx.stroke();
            cx.strokeStyle = '#999'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(0, -it.r * .85); cx.quadraticCurveTo(6, -it.r * 1.2, 11, -it.r * 1.05); cx.stroke();
            cx.fillStyle = '#d96e7d'; cx.beginPath(); cx.arc(11, -it.r * 1.05, 3.5, 0, Math.PI * 2); cx.fill();
          } else drawVectorFruit(cx, it.k, it.r);
          cx.restore();
          if (it.y > H + 42 && !it.bomb && !over) {
            it.sliced = true; lives = Math.max(0, lives - 1);
            st.querySelector('#gfl').textContent = `生命 ${lives}`;
            if (lives === 0) { over = true; setBest('fruit', sc); say(`结束，得分 ${sc}`); }
          }
        }
      });
      items = items.filter(it => !it.sliced || it.y < H + 60);
      halves.forEach(h => {
        h.vy += .26; h.x += h.vx; h.y += h.vy; h.rot += h.vr; h.life--;
        cx.save(); cx.globalAlpha = Math.max(0, h.life / 50); cx.translate(h.x, h.y); cx.rotate(h.rot);
        cx.beginPath(); cx.rect(h.side < 0 ? -h.r - 4 : 0, -h.r - 8, h.r + 4, h.r * 2 + 16); cx.clip();
        drawVectorFruit(cx, h.k, h.r); cx.restore();
      });
      halves = halves.filter(h => h.life > 0);
      parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .18; p.life--; cx.globalAlpha = Math.max(0, p.life / 32); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 4, 0, Math.PI * 2); cx.fill(); });
      cx.globalAlpha = 1; parts = parts.filter(p => p.life > 0);
      if (trail.length > 1) { cx.strokeStyle = th.dk; cx.lineWidth = 3.5; cx.lineCap = 'round'; cx.beginPath(); trail.forEach((p, i) => i ? cx.lineTo(p.x, p.y) : cx.moveTo(p.x, p.y)); cx.stroke(); }
      if (over) { cx.fillStyle = 'rgba(0,0,0,.3)'; cx.fillRect(0, 0, W, H); cx.fillStyle = '#fff'; cx.font = '600 20px sans-serif'; cx.textAlign = 'center'; cx.fillText(`得分 ${sc}`, W / 2, H / 2 - 8); cx.font = '12px sans-serif'; cx.fillText('点右上「重开」再来一局', W / 2, H / 2 + 18); }
      raf = requestAnimationFrame(loop);
    };
    spawn(); raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }

  /* --- 3. 连连看（原创细线 SVG 符号） --- */
  function gLink(st) {
    const COLS = 6, ROWS = 6, th = theme();
    let g = [], sel = null, sec = 0, tm = null, busy = false;
    const pool = []; for (let i = 0; i < 18; i++) { const s = (i % GLYPHS.length) + 1; pool.push(s, s); }
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    g = Array.from({ length: ROWS + 2 }, () => Array(COLS + 2).fill(0));
    let k = 0; for (let r = 1; r <= ROWS; r++) for (let c = 1; c <= COLS; c++) g[r][c] = pool[k++];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="glt">0 秒</span><button class="btn sm" id="glh">提示</button><button class="btn sm" id="gls">重排</button></div><div class="glnk-wrap gl"><div class="glnk-bd" id="glbd"></div><svg class="glnk-svg" id="glsv" viewBox="0 0 8 8" preserveAspectRatio="none"></svg></div>`;
    const bd = st.querySelector('#glbd'), sv = st.querySelector('#glsv');
    const findPath = (r1, c1, r2, c2) => {
      if ((r1 === r2 && c1 === c2) || !g[r1][c1] || g[r1][c1] !== g[r2][c2]) return null;
      const dr = [-1,1,0,0], dc = [0,0,-1,1], vis = new Map(), q = [];
      for (let d = 0; d < 4; d++) q.push({ r: r1, c: c1, d, t: 0, p: [[r1, c1]] });
      while (q.length) {
        const cur = q.shift(); if (cur.t > 2) continue;
        const nr = cur.r + dr[cur.d], nc = cur.c + dc[cur.d];
        if (nr < 0 || nr > ROWS + 1 || nc < 0 || nc > COLS + 1) continue;
        if (nr === r2 && nc === c2) return [...cur.p, [nr, nc]];
        if (g[nr][nc]) continue;
        for (let nd = 0; nd < 4; nd++) { const nt = cur.t + (nd === cur.d ? 0 : 1); if (nt > 2) continue; const key = `${nr},${nc},${nd}`; if ((vis.get(key) ?? 9) <= nt) continue; vis.set(key, nt); q.push({ r: nr, c: nc, d: nd, t: nt, p: [...cur.p, [nr, nc]] }); }
      }
      return null;
    };
    const showLine = pts => { sv.innerHTML = `<polyline points="${pts.map(([r, c]) => `${c + .5},${r + .5}`).join(' ')}" fill="none" stroke="${th.dk}" stroke-width=".11" stroke-linecap="round" stroke-linejoin="round"/>`; setTimeout(() => { sv.innerHTML = ''; }, 240); };
    const draw = () => {
      let h = ''; for (let r = 1; r <= ROWS; r++) for (let c = 1; c <= COLS; c++) { const v = g[r][c]; h += `<div class="glnk-t ${v ? '' : 'empty'} ${sel && sel[0] === r && sel[1] === c ? 'sel' : ''}" data-r="${r}" data-c="${c}">${v ? GLYPHS[v - 1] : ''}</div>`; }
      bd.innerHTML = h;
      bd.querySelectorAll('.glnk-t:not(.empty)').forEach(t => t.onclick = () => {
        if (busy) return; const r = +t.dataset.r, c = +t.dataset.c;
        if (!sel) { sel = [r, c]; return draw(); }
        if (sel[0] === r && sel[1] === c) { sel = null; return draw(); }
        const pt = findPath(sel[0], sel[1], r, c);
        if (pt) { busy = true; const [r1, c1] = sel; sel = null; showLine(pt); setTimeout(() => { g[r1][c1] = 0; g[r][c] = 0; busy = false; draw(); if (g.every(row => row.every(v => !v))) { clearInterval(tm); setBest('link', sec, true); say(`通关啦，用时 ${sec} 秒`); } }, 220); }
        else { sel = [r, c]; draw(); }
      });
    };
    st.querySelector('#glh').onclick = () => { for (let r1 = 1; r1 <= ROWS; r1++) for (let c1 = 1; c1 <= COLS; c1++) { if (!g[r1][c1]) continue; for (let r2 = r1; r2 <= ROWS; r2++) for (let c2 = (r2 === r1 ? c1 + 1 : 1); c2 <= COLS; c2++) { const p = findPath(r1, c1, r2, c2); if (p) { showLine(p); sel = [r1, c1]; return draw(); } } } say('没路了，点重排吧'); };
    st.querySelector('#gls').onclick = () => { const rem = []; for (let r = 1; r <= ROWS; r++) for (let c = 1; c <= COLS; c++) if (g[r][c]) rem.push(g[r][c]); for (let i = rem.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rem[i], rem[j]] = [rem[j], rem[i]]; } let i = 0; for (let r = 1; r <= ROWS; r++) for (let c = 1; c <= COLS; c++) if (g[r][c]) g[r][c] = rem[i++]; sel = null; draw(); };
    tm = setInterval(() => { sec++; const e = st.querySelector('#glt'); if (e) e.textContent = `${sec} 秒`; }, 1000);
    draw(); return () => clearInterval(tm);
  }

  /* --- 4. 俄罗斯方块 --- */
  function gTetris(st) {
    const CW = 10, CH = 18, S = 20, th = theme();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gts">分数 0</span><span class="arc-pill gs">最佳 ${stats.tetris || 0}</span><canvas id="gtn" width="60" height="48" class="gs" style="border-radius:10px;"></canvas></div><canvas class="arc-cv gl" id="gtc" width="${CW * S}" height="${CH * S}"></canvas><div class="arc-pad"><button class="btn" data-td="l">&#9664;&#xFE0E;</button><button class="btn dk" data-td="rot">↻</button><button class="btn" data-td="r">&#9654;&#xFE0E;</button><button class="btn" data-td="d">&#9660;&#xFE0E;</button><button class="btn dk" data-td="drop" style="grid-column:span 2;width:102px;">直落</button></div>`;
    const cv = st.querySelector('#gtc'), cx = cv.getContext('2d'), nx = st.querySelector('#gtn').getContext('2d');
    const SH = [[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]]];
    let bd = Array.from({ length: CH }, () => Array(CW).fill(0)), sc = 0, over = false;
    const mk = () => { const s = SH[Math.floor(Math.random() * SH.length)]; return { m: s.map(r => [...r]), x: Math.floor((CW - s[0].length) / 2), y: 0 }; };
    let cur = mk(), nxt = mk();
    const ok = (m, x, y) => m.every((r, dy) => r.every((v, dx) => !v || (x + dx >= 0 && x + dx < CW && y + dy < CH && (y + dy < 0 || !bd[y + dy][x + dx]))));
    const draw = () => {
      cx.clearRect(0, 0, CW * S, CH * S); cx.fillStyle = `rgba(${th.uiRgb},.44)`; cx.fillRect(0, 0, CW * S, CH * S);
      for (let r = 0; r < CH; r++) for (let c = 0; c < CW; c++) if (bd[r][c]) { cx.fillStyle = th.dk; cx.globalAlpha = .82; cx.fillRect(c * S + 1, r * S + 1, S - 2, S - 2); }
      cx.globalAlpha = 1; let gy = cur.y; while (ok(cur.m, cur.x, gy + 1)) gy++;
      cx.fillStyle = th.dk; cx.globalAlpha = .16; cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) cx.fillRect((cur.x + dx) * S + 1, (gy + dy) * S + 1, S - 2, S - 2); }));
      cx.globalAlpha = 1; cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) { cx.fillStyle = th.dk; cx.fillRect((cur.x + dx) * S + 1, (cur.y + dy) * S + 1, S - 2, S - 2); } }));
      nx.clearRect(0, 0, 60, 48); nx.fillStyle = th.dk; const ox = (60 - nxt.m[0].length * 11) / 2, oy = (48 - nxt.m.length * 11) / 2; nxt.m.forEach((r, dy) => r.forEach((v, dx) => { if (v) nx.fillRect(ox + dx * 11, oy + dy * 11, 10, 10); }));
    };
    const lock = () => {
      cur.m.forEach((r, dy) => r.forEach((v, dx) => { if (v && cur.y + dy >= 0) bd[cur.y + dy][cur.x + dx] = 1; }));
      let cl = 0; for (let r = CH - 1; r >= 0; r--) if (bd[r].every(Boolean)) { bd.splice(r, 1); bd.unshift(Array(CW).fill(0)); cl++; r++; }
      if (cl) { sc += [0,100,300,500,800][cl]; setBest('tetris', sc); st.querySelector('#gts').textContent = `分数 ${sc}`; }
      cur = nxt; nxt = mk(); if (!ok(cur.m, cur.x, cur.y)) { over = true; setBest('tetris', sc); say(`游戏结束，得分 ${sc}`); }
    };
    const act = d => { if (over) return; if (d === 'l' && ok(cur.m, cur.x - 1, cur.y)) cur.x--; else if (d === 'r' && ok(cur.m, cur.x + 1, cur.y)) cur.x++; else if (d === 'd') { if (ok(cur.m, cur.x, cur.y + 1)) cur.y++; else lock(); } else if (d === 'drop') { while (ok(cur.m, cur.x, cur.y + 1)) cur.y++; lock(); } else if (d === 'rot') { const rm = cur.m[0].map((_, i) => cur.m.map(r => r[i]).reverse()); if (ok(rm, cur.x, cur.y)) cur.m = rm; else if (ok(rm, cur.x - 1, cur.y)) { cur.x--; cur.m = rm; } else if (ok(rm, cur.x + 1, cur.y)) { cur.x++; cur.m = rm; } } draw(); };
    st.querySelectorAll('[data-td]').forEach(b => b.onclick = () => act(b.dataset.td));
    const kd = e => { const m = { ArrowLeft: 'l', ArrowRight: 'r', ArrowDown: 'd', ArrowUp: 'rot', ' ': 'drop' }[e.key]; if (m) { e.preventDefault(); act(m); } };
    document.addEventListener('keydown', kd); const tm = setInterval(() => { if (!over) act('d'); }, 620);
    draw(); return () => { clearInterval(tm); document.removeEventListener('keydown', kd); };
  }

  /* --- 5. 合成大西瓜（全矢量果冻果实） --- */
  function gMelon(st) {
    const W = 316, H = 400, th = theme();
    const T = [
      { r: 12, c: '#a98ce0', n: '葡萄' }, { r: 16, c: '#e86f88', n: '草莓' }, { r: 21, c: '#f0a25a', n: '橘子' },
      { r: 25, c: '#e8cc62', n: '柠檬' }, { r: 30, c: '#8fcf72', n: '猕猴桃' }, { r: 36, c: '#d96e6f', n: '苹果' },
      { r: 42, c: '#f4a8be', n: '蜜桃' }, { r: 49, c: '#dfb24a', n: '菠萝' }, { r: 56, c: '#85c78e', n: '蜜瓜' },
      { r: 64, c: '#489d58', n: '西瓜' }
    ];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gms">分数 0</span><span class="arc-pill gs" id="gmn">下一个 ${T[0].n}</span><span class="arc-pill gs">最佳 ${stats.melon || 0}</span></div><canvas class="arc-cv gl" id="gmc" width="${W}" height="${H}"></canvas><div class="hint">轻点玻璃罐投放，合成大西瓜</div>`;
    const cv = st.querySelector('#gmc'), cx = cv.getContext('2d');
    let balls = [], parts = [], sc = 0, curT = 0, nxtT = 1, cd = 0, dropX = W / 2, over = false, raf = 0; const LINE = 66;
    const pos = e => { const r = cv.getBoundingClientRect(); return Math.max(24, Math.min(W - 24, (e.clientX - r.left) * (W / r.width))); };
    cv.addEventListener('pointermove', e => { dropX = pos(e); });
    cv.addEventListener('pointerdown', e => { if (over || cd > 0) return; dropX = pos(e); const t = T[curT]; balls.push({ x: Math.max(t.r + 4, Math.min(W - t.r - 4, dropX)), y: 36, vx: 0, vy: 0, t: curT, r: t.r, age: 0, m: false }); curT = nxtT; nxtT = Math.floor(Math.random() * 4); st.querySelector('#gmn').textContent = `下一个 ${T[curT].n}`; cd = 26; });
    const loop = () => {
      if (cd > 0) cd--;
      if (!over) {
        for (let step = 0; step < 3; step++) {
          balls.forEach(b => { b.vy += .16; b.vx *= .994; b.vy *= .996; b.x += b.vx; b.y += b.vy; if (b.x - b.r < 4) { b.x = b.r + 4; b.vx = Math.abs(b.vx) * .45; } if (b.x + b.r > W - 4) { b.x = W - b.r - 4; b.vx = -Math.abs(b.vx) * .45; } if (b.y + b.r > H - 4) { b.y = H - b.r - 4; b.vy = -Math.abs(b.vy) * .28; b.vx *= .86; } });
          for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], b = balls[j]; if (a.m || b.m) continue;
            const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy), minD = a.r + b.r;
            if (dist < minD) {
              if (a.t === b.t && a.t < T.length - 1) { a.m = true; b.m = true; const nt = a.t + 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; balls.push({ x: mx, y: my, vx: (a.vx + b.vx) * .3, vy: -1.4, t: nt, r: T[nt].r, age: 0, m: false }); sc += (nt + 1) * 10; setBest('melon', sc); st.querySelector('#gms').textContent = `分数 ${sc}`; for (let k = 0; k < 10; k++) parts.push({ x: mx, y: my, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5, c: T[nt].c, life: 24 }); if (nt === T.length - 1) say('合成大西瓜啦！'); }
              else { const nx = dist ? dx / dist : 1, ny = dist ? dy / dist : 0, ov = (minD - dist) * .5; a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov; const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (vn < 0) { const imp = -1.2 * vn * .5; a.vx -= imp * nx; a.vy -= imp * ny; b.vx += imp * nx; b.vy += imp * ny; } }
            }
          }
          balls = balls.filter(b => !b.m);
        }
        balls.forEach(b => { b.age++; if (b.age > 95 && b.y - b.r < LINE) { over = true; setBest('melon', sc); say(`满出来啦，得分 ${sc}`); } });
      }
      cx.clearRect(0, 0, W, H); cx.fillStyle = `rgba(${th.uiRgb},.44)`; cx.fillRect(0, 0, W, H);
      cx.setLineDash([5, 5]); cx.strokeStyle = th.dk; cx.globalAlpha = .25; cx.beginPath(); cx.moveTo(0, LINE); cx.lineTo(W, LINE); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1;
      if (!over && cd === 0) { const t = T[curT]; cx.save(); cx.globalAlpha = .78; cx.translate(Math.max(t.r + 4, Math.min(W - t.r - 4, dropX)), 32); drawVectorFruit(cx, curT, t.r); cx.restore(); }
      balls.forEach(b => { cx.save(); cx.translate(b.x, b.y); drawVectorFruit(cx, b.t, b.r); cx.restore(); });
      parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.life--; cx.globalAlpha = Math.max(0, p.life / 24); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 4, 0, Math.PI * 2); cx.fill(); });
      cx.globalAlpha = 1; parts = parts.filter(p => p.life > 0); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }

  /* --- 6. 数独 --- */
  function gSudoku(st) {
    let diff = 36, sol = [], bd = [], fix = [], sel = -1, err = 0;
    const shuf = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    const gen = holes => {
      const base = (r, c) => (r * 3 + Math.floor(r / 3) + c) % 9, dig = shuf([1,2,3,4,5,6,7,8,9]);
      const rows = shuf([0,1,2]).flatMap(b => shuf([0,1,2]).map(i => b * 3 + i)), cols = shuf([0,1,2]).flatMap(b => shuf([0,1,2]).map(i => b * 3 + i));
      sol = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) sol.push(dig[base(rows[r], cols[c])]);
      bd = [...sol]; shuf([...Array(81).keys()]).slice(0, holes).forEach(i => bd[i] = 0); fix = bd.map(v => v !== 0); sel = -1; err = 0;
    };
    gen(diff);
    st.innerHTML = `<div class="arc-hud"><div class="btns" style="flex:0;"><button class="btn sm dk" data-df="36">简单</button><button class="btn sm" data-df="46">中等</button><button class="btn sm" data-df="54">困难</button></div><span class="arc-pill gs" id="gse">错 0</span></div><div class="gsud-bd" id="gsbd"></div><div class="gsud-pad">${[1,2,3,4,5,6,7,8,9].map(n => `<button class="btn" data-sn="${n}">${n}</button>`).join('')}<button class="btn" data-sn="0">擦</button><button class="btn dk" id="gsh" style="grid-column:span 5;">提示填入一格</button></div>`;
    const draw = () => {
      st.querySelector('#gse').textContent = `错 ${err}`; const sv = sel >= 0 ? bd[sel] : 0;
      st.querySelector('#gsbd').innerHTML = bd.map((v, i) => { const r = Math.floor(i / 9), c = i % 9, cls = ['gsud-c']; if (c === 2 || c === 5) cls.push('b-r'); if (r === 2 || r === 5) cls.push('b-b'); if (fix[i]) cls.push('fix'); if (i === sel) cls.push('sel'); else if (sv && v === sv) cls.push('same'); if (v && !fix[i] && v !== sol[i]) cls.push('err'); return `<div class="${cls.join(' ')}" data-si="${i}">${v || ''}</div>`; }).join('');
      st.querySelectorAll('[data-si]').forEach(c => c.onclick = () => { sel = +c.dataset.si; draw(); });
    };
    const checkWin = () => { if (bd.every((v, i) => v === sol[i])) { stats.sudoku = (stats.sudoku || 0) + 1; saveStats(); say('恭喜通关数独'); } };
    st.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => { if (sel < 0 || fix[sel]) return; const n = +b.dataset.sn; bd[sel] = n; if (n && n !== sol[sel]) err++; draw(); checkWin(); });
    st.querySelector('#gsh').onclick = () => { const idx = sel >= 0 && bd[sel] !== sol[sel] && !fix[sel] ? sel : bd.findIndex((v, i) => v !== sol[i]); if (idx < 0) return; bd[idx] = sol[idx]; fix[idx] = true; sel = idx; draw(); checkWin(); };
    st.querySelectorAll('[data-df]').forEach(b => b.onclick = () => { st.querySelectorAll('[data-df]').forEach(x => x.classList.remove('dk')); b.classList.add('dk'); diff = +b.dataset.df; gen(diff); draw(); });
    draw();
  }

  /* --- 7. 记忆翻牌（原创细线 SVG 卡片） --- */
  function gMem(st) {
    const syms = GLYPHS.slice(0, 8);
    const deck = [...syms.map((_, i) => i), ...syms.map((_, i) => i)].sort(() => Math.random() - .5);
    let fl = [], ok = new Set(), mv = 0, lock = false;
    const backDot = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4l8 8-8 8-8-8z"/></svg>';
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gmvm">步数 0</span><span class="arc-pill gs">最佳 ${stats.mem !== undefined ? stats.mem + '步' : '--'}</span></div><div class="gmem-bd" id="gmemb">${deck.map((s, i) => `<button class="gmem-c" data-i="${i}"><div class="gmem-in"><div class="gmem-f">${backDot}</div><div class="gmem-b">${syms[s]}</div></div></button>`).join('')}</div>`;
    st.querySelectorAll('.gmem-c').forEach(btn => btn.onclick = () => {
      const i = +btn.dataset.i; if (lock || ok.has(i) || fl.includes(i)) return;
      btn.classList.add('flip'); fl.push(i);
      if (fl.length === 2) { mv++; st.querySelector('#gmvm').textContent = `步数 ${mv}`; lock = true; const [a, b] = fl; if (deck[a] === deck[b]) { ok.add(a); ok.add(b); st.querySelector(`[data-i="${a}"]`).classList.add('ok'); st.querySelector(`[data-i="${b}"]`).classList.add('ok'); fl = []; lock = false; if (ok.size === deck.length) { setBest('mem', mv, true); say(`全部配对，共 ${mv} 步`); } } else setTimeout(() => { st.querySelector(`[data-i="${a}"]`).classList.remove('flip'); st.querySelector(`[data-i="${b}"]`).classList.remove('flip'); fl = []; lock = false; }, 560); }
    });
  }

  /* --- 8. 蜘蛛纸牌（矢量黑桃/红桃花色） --- */
  function gSpider(st) {
    const RNK = ['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
    let suits = 1, cols = [], stock = [], done = 0, sel = null, hist = [];
    const snap = () => hist.push(JSON.stringify({ cols, stock, done }));
    const dealAll = () => {
      const deck = []; for (let s = 0; s < 8; s++) { const su = suits === 2 ? (s % 2) : 0; for (let r = 1; r <= 13; r++) deck.push({ s: su, r, up: false }); }
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      cols = Array.from({ length: 10 }, () => []); let k = 0;
      for (let c = 0; c < 10; c++) { const n = c < 4 ? 6 : 5; for (let i = 0; i < n; i++) cols[c].push({ ...deck[k++], up: i === n - 1 }); }
      stock = deck.slice(k); done = 0; sel = null; hist = [];
    };
    const isRun = (c, idx) => { const col = cols[c]; for (let i = idx; i < col.length - 1; i++) if (!col[i].up || col[i].s !== col[i + 1].s || col[i].r !== col[i + 1].r + 1) return false; return !!col[idx]?.up; };
    const checkDone = c => { const col = cols[c]; if (col.length < 13) return; const tail = col.slice(-13); if (tail[0].r === 13 && tail.every((k, i) => k.up && k.s === tail[0].s && k.r === 13 - i)) { col.splice(-13); done++; if (col.length && !col[col.length - 1].up) col[col.length - 1].up = true; say(`完成一组 (${done}/8)`); if (done === 8) { stats.spider = (stats.spider || 0) + 1; saveStats(); say('蜘蛛纸牌大胜利'); } } };
    const moveTo = (fc, fi, tc) => { if (fc === tc) return false; const mv = cols[fc][fi], dst = cols[tc][cols[tc].length - 1]; if (dst && dst.r !== mv.r + 1) return false; snap(); cols[tc].push(...cols[fc].splice(fi)); if (cols[fc].length && !cols[fc][cols[fc].length - 1].up) cols[fc][cols[fc].length - 1].up = true; checkDone(tc); sel = null; return true; };
    dealAll();
    st.innerHTML = `<div class="arc-hud"><div class="btns" style="flex:0;"><button class="btn sm dk" data-ss="1">单花</button><button class="btn sm" data-ss="2">双花</button></div><span class="arc-pill gs" id="gspn">完成 0/8</span><button class="btn sm" id="gspu">撤</button><button class="btn sm" id="gsph">提示</button><button class="btn sm dk" id="gspd">发牌(5)</button></div><div class="gsp-cols" id="gspb"></div><div class="hint">点选中一叠牌，再点目标列即可移动</div>`;
    const draw = () => {
      st.querySelector('#gspn').textContent = `完成 ${done}/8`; st.querySelector('#gspd').textContent = `发牌(${Math.floor(stock.length / 10)})`;
      const bd = st.querySelector('#gspb');
      bd.innerHTML = cols.map((col, ci) => { let y = 0; const inner = col.map((k, ki) => { const top = y; y += k.up ? 19 : 7; return `<div class="gsp-k ${k.up ? '' : 'dn'} ${k.s === 1 ? 'red' : ''} ${sel && sel.c === ci && ki >= sel.i ? 'sel' : ''}" data-c="${ci}" data-i="${ki}" style="top:${top}px;z-index:${ki + 1};">${k.up ? `${k.s === 1 ? SUIT_HEART : SUIT_SPADE}<span>${RNK[k.r]}</span>` : ''}</div>`; }).join(''); return `<div class="gsp-col" data-ec="${ci}" style="height:${Math.max(82, y + 48)}px;">${inner}</div>`; }).join('');
      bd.querySelectorAll('.gsp-k').forEach(el => el.onclick = e => { e.stopPropagation(); const c = +el.dataset.c, i = +el.dataset.i; if (!cols[c][i]?.up) return; if (sel) { if (sel.c === c && sel.i === i) { sel = null; return draw(); } if (moveTo(sel.c, sel.i, c)) return draw(); } if (isRun(c, i)) { sel = { c, i }; draw(); } else say('只能整叠移动同花色顺子'); });
      bd.querySelectorAll('.gsp-col').forEach(el => el.onclick = () => { if (sel && moveTo(sel.c, sel.i, +el.dataset.ec)) draw(); });
    };
    st.querySelector('#gspd').onclick = () => { if (stock.length < 10) return say('牌发完啦'); snap(); for (let c = 0; c < 10; c++) { const k = stock.pop(); k.up = true; cols[c].push(k); checkDone(c); } sel = null; draw(); };
    st.querySelector('#gspu').onclick = () => { if (!hist.length) return say('不能再撤了'); const s = JSON.parse(hist.pop()); cols = s.cols; stock = s.stock; done = s.done; sel = null; draw(); };
    st.querySelector('#gsph').onclick = () => { for (let c = 0; c < 10; c++) for (let i = 0; i < cols[c].length; i++) { if (!isRun(c, i)) continue; for (let t = 0; t < 10; t++) if (t !== c && cols[t].length && cols[t][cols[t].length - 1].r === cols[c][i].r + 1) { sel = { c, i }; draw(); return say(`提示：第${c + 1}列移到第${t + 1}列`); } } say(stock.length >= 10 ? '暂时没找到好步，可以发牌' : '试试腾出一个空列吧'); };
    st.querySelectorAll('[data-ss]').forEach(b => b.onclick = () => { st.querySelectorAll('[data-ss]').forEach(x => x.classList.remove('dk')); b.classList.add('dk'); suits = +b.dataset.ss; dealAll(); draw(); });
    draw();
  }

  /* --- 9. 五子棋 --- */
  function gGomoku(st) {
    const N = 13, S = 24, W = N * S, th = theme();
    let b = Array.from({ length: N }, () => Array(N).fill(0)), hist = [], over = false, winPts = [];
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="ggos">你执深子先手</span><button class="btn sm" id="ggou">悔棋</button><span class="arc-pill gs">胜 ${stats.gomoku || 0}</span></div><canvas class="arc-cv gl" id="ggoc" width="${W}" height="${W}"></canvas>`;
    const cv = st.querySelector('#ggoc'), cx = cv.getContext('2d');
    const check = (r, c, p) => { for (const [dr, dc] of [[1,0],[0,1],[1,1],[1,-1]]) { const pts = [[r, c]]; for (let k = 1; k < 5; k++) { const nr = r + dr * k, nc = c + dc * k; if (b[nr]?.[nc] === p) pts.push([nr, nc]); else break; } for (let k = 1; k < 5; k++) { const nr = r - dr * k, nc = c - dc * k; if (b[nr]?.[nc] === p) pts.push([nr, nc]); else break; } if (pts.length >= 5) return pts; } return null; };
    const scorePos = (r, c, p) => { let sum = 0; for (const [dr, dc] of [[1,0],[0,1],[1,1],[1,-1]]) { let cnt = 1, op = 0; for (const s of [1, -1]) for (let k = 1; k < 5; k++) { const v = b[r + dr * k * s]?.[c + dc * k * s]; if (v === p) cnt++; else { if (v === 0) op++; break; } } sum += cnt >= 5 ? 1e5 : cnt === 4 ? (op === 2 ? 9e3 : op === 1 ? 1500 : 0) : cnt === 3 ? (op === 2 ? 700 : 120) : cnt === 2 ? op * 25 : 5; } return sum; };
    const draw = () => {
      cx.clearRect(0, 0, W, W); cx.fillStyle = `rgba(${th.uiRgb},.58)`; cx.fillRect(0, 0, W, W);
      cx.strokeStyle = th.ink; cx.globalAlpha = .25; cx.lineWidth = 1;
      for (let i = 0; i < N; i++) { cx.beginPath(); cx.moveTo(S / 2 + i * S, S / 2); cx.lineTo(S / 2 + i * S, W - S / 2); cx.stroke(); cx.beginPath(); cx.moveTo(S / 2, S / 2 + i * S); cx.lineTo(W - S / 2, S / 2 + i * S); cx.stroke(); }
      cx.globalAlpha = 1;
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (b[r][c]) { cx.beginPath(); cx.arc(S / 2 + c * S, S / 2 + r * S, S * .4, 0, Math.PI * 2); cx.fillStyle = b[r][c] === 1 ? th.dk : '#fff'; cx.fill(); cx.strokeStyle = 'rgba(0,0,0,.22)'; cx.lineWidth = 1; cx.stroke(); }
      if (winPts.length) { cx.strokeStyle = '#d96e84'; cx.lineWidth = 2.5; winPts.forEach(([r, c]) => { cx.beginPath(); cx.arc(S / 2 + c * S, S / 2 + r * S, S * .45, 0, Math.PI * 2); cx.stroke(); }); }
    };
    cv.onclick = e => {
      if (over) return; const rt = cv.getBoundingClientRect(), c = Math.floor((e.clientX - rt.left) * (W / rt.width) / S), r = Math.floor((e.clientY - rt.top) * (W / rt.height) / S);
      if (r < 0 || r >= N || c < 0 || c >= N || b[r][c]) return;
      b[r][c] = 1; hist.push([r, c]); let w = check(r, c, 1);
      if (w) { winPts = w; over = true; stats.gomoku = (stats.gomoku || 0) + 1; saveStats(); st.querySelector('#ggos').textContent = '你赢啦'; draw(); return say('五子连珠，你赢啦'); }
      let best = [-1, 6, 6]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (!b[i][j]) { const s = scorePos(i, j, 2) * 1.1 + scorePos(i, j, 1) + Math.random(); if (s > best[0]) best = [s, i, j]; }
      b[best[1]][best[2]] = 2; hist.push([best[1], best[2]]); w = check(best[1], best[2], 2);
      if (w) { winPts = w; over = true; st.querySelector('#ggos').textContent = 'AI 赢啦'; say('差一点点，再来一局'); } draw();
    };
    st.querySelector('#ggou').onclick = () => { if (hist.length < 2 || over) return; const a = hist.pop(), p = hist.pop(); b[a[0]][a[1]] = 0; b[p[0]][p[1]] = 0; draw(); };
    draw();
  }

  /* --- 10. 贪吃蛇（矢量果子，零 emoji） --- */
  function gSnake(st) {
    const N = 16, S = 18, W = N * S, th = theme();
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gsns">分数 0</span><span class="arc-pill gs">最佳 ${stats.snake || 0}</span></div><canvas class="arc-cv gl" id="gsnc" width="${W}" height="${W}"></canvas><div class="arc-pad"><div></div><button class="btn" data-sn="u">&#9650;&#xFE0E;</button><div></div><button class="btn" data-sn="l">&#9664;&#xFE0E;</button><button class="btn" data-sn="d">&#9660;&#xFE0E;</button><button class="btn" data-sn="r">&#9654;&#xFE0E;</button></div>`;
    const cv = st.querySelector('#gsnc'), cx = cv.getContext('2d');
    let sn = [{ x: 8, y: 8 }, { x: 7, y: 8 }], dir = [1, 0], nd = [1, 0], sc = 0, over = false;
    const mkF = () => { let p; do { p = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; } while (sn.some(s => s.x === p.x && s.y === p.y)); return p; };
    let fd = mkF(); const setD = k => { const m = { u:[0,-1], d:[0,1], l:[-1,0], r:[1,0] }[k]; if (m && (m[0] !== -dir[0] || m[1] !== -dir[1])) nd = m; };
    st.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => setD(b.dataset.sn));
    let sx = 0, sy = 0; cv.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    cv.addEventListener('pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 18) setD(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u')); });
    const tm = setInterval(() => {
      if (over) return; dir = nd; const h = { x: (sn[0].x + dir[0] + N) % N, y: (sn[0].y + dir[1] + N) % N };
      if (sn.some(s => s.x === h.x && s.y === h.y)) { over = true; setBest('snake', sc); return say(`撞到自己啦，得分 ${sc}`); }
      sn.unshift(h); if (h.x === fd.x && h.y === fd.y) { sc += 10; setBest('snake', sc); st.querySelector('#gsns').textContent = `分数 ${sc}`; fd = mkF(); } else sn.pop();
      cx.clearRect(0, 0, W, W); cx.fillStyle = `rgba(${th.uiRgb},.44)`; cx.fillRect(0, 0, W, W);
      cx.save(); cx.translate(fd.x * S + S / 2, fd.y * S + S / 2); drawVectorFruit(cx, 1, S * .38); cx.restore();
      sn.forEach((p, i) => { cx.fillStyle = th.dk; cx.globalAlpha = Math.max(.42, 1 - i * .035); cx.beginPath(); if (cx.roundRect) cx.roundRect(p.x * S + 1.5, p.y * S + 1.5, S - 3, S - 3, 5); else cx.rect(p.x * S + 1.5, p.y * S + 1.5, S - 3, S - 3); cx.fill(); }); cx.globalAlpha = 1;
    }, 175);
    return () => clearInterval(tm);
  }

  /* --- 11. 消消乐（矢量磨砂宝石） --- */
  function gMatch3(st) {
    const N = 7, rnd = () => Math.floor(Math.random() * GEMS.length) + 1;
    const gemSvg = v => v ? `<svg viewBox="0 0 24 24">${GEMS[v - 1].s.replace(/COL/g, GEMS[v - 1].c)}</svg>` : '';
    let g = Array.from({ length: N }, () => Array.from({ length: N }, rnd)), sel = null, sc = 0, mv = 20, busy = false;
    const findM = () => { const s = new Set(); for (let r = 0; r < N; r++) for (let c = 0; c < N - 2; c++) if (g[r][c] && g[r][c] === g[r][c + 1] && g[r][c] === g[r][c + 2]) { let k = c; while (k < N && g[r][k] === g[r][c]) s.add(`${r},${k++}`); } for (let c = 0; c < N; c++) for (let r = 0; r < N - 2; r++) if (g[r][c] && g[r][c] === g[r + 1][c] && g[r][c] === g[r + 2][c]) { let k = r; while (k < N && g[k][c] === g[r][c]) s.add(`${k++},${c}`); } return [...s].map(k => k.split(',').map(Number)); };
    let m0 = findM(); while (m0.length) { m0.forEach(([r, c]) => g[r][c] = rnd()); m0 = findM(); }
    st.innerHTML = `<div class="arc-hud"><span class="arc-pill gs" id="gm3s">分数 0</span><span class="arc-pill gs" id="gm3m">步数 20</span><span class="arc-pill gs">最佳 ${stats.match3 || 0}</span></div><div class="gm3-bd gl" id="gm3b"></div><div class="hint">点两个相邻宝石交换，三连消除</div>`;
    const draw = () => {
      st.querySelector('#gm3s').textContent = `分数 ${sc}`; st.querySelector('#gm3m').textContent = `步数 ${mv}`;
      const bd = st.querySelector('#gm3b'); bd.innerHTML = g.flatMap((row, r) => row.map((v, c) => `<div class="gm3-t ${sel && sel[0] === r && sel[1] === c ? 'sel' : ''}" data-r="${r}" data-c="${c}">${gemSvg(v)}</div>`)).join('');
      bd.querySelectorAll('.gm3-t').forEach(el => el.onclick = () => { if (busy || mv <= 0) return; const r = +el.dataset.r, c = +el.dataset.c; if (!sel) { sel = [r, c]; return draw(); } const [r1, c1] = sel; if (Math.abs(r - r1) + Math.abs(c - c1) !== 1) { sel = [r, c]; return draw(); } [g[r1][c1], g[r][c]] = [g[r][c], g[r1][c1]]; if (!findM().length) { [g[r1][c1], g[r][c]] = [g[r][c], g[r1][c1]]; sel = null; draw(); return say('没有形成三连'); } sel = null; mv--; busy = true; cascade(); });
    };
    const cascade = () => { const m = findM(); if (!m.length) { busy = false; draw(); if (mv === 0) say(`结束啦，最终 ${sc} 分`); return; } sc += m.length * 15; setBest('match3', sc); m.forEach(([r, c]) => g[r][c] = 0); draw(); setTimeout(() => { for (let c = 0; c < N; c++) { let w = N - 1; for (let r = N - 1; r >= 0; r--) if (g[r][c]) g[w--][c] = g[r][c]; while (w >= 0) g[w--][c] = rnd(); } draw(); setTimeout(cascade, 180); }, 170); };
    draw();
  }

  /* --- 12. 幸运签筒（细线矢量签筒） --- */
  function gLot(st) {
    const LOTS = [['大吉','今天的风会偏爱认真生活的你。'],['上签','背过的单词会在考场上闪闪发光。'],['中吉','喝一杯温热的甜饮，好运会悄悄靠过来。'],['上上','想见的人，说不定也在偷偷想你。'],['小吉','慢一点也没关系，今天只管开心就好。'],['福签','小确幸正在路上，记得抬头看一眼晚霞。'],['吉签','放下焦虑睡个好觉，明天会有小惊喜。'],['灵签','勇敢迈出第一步，答案比想象中温柔。']];
    const cupSvg = `<svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 24L18 9M29 24L27 7M35 24L37 7M42 24L46 10" opacity=".72"/><path d="M17 24h30l-3 31a4 4 0 0 1-4 3.5H24a4 4 0 0 1-4-3.5L17 24z" fill="currentColor" fill-opacity=".1"/><path d="M20 35h24" opacity=".45"/><path d="M22 46h20" opacity=".45"/></svg>`;
    st.innerHTML = `<div class="glot-wrap"><div class="glot-cup gl" id="glcup">${cupSvg}<b style="font-family:var(--sf);font-size:13px;letter-spacing:.26em;">求签</b></div><div class="hint">轻点签筒，抽一支今天的小祝福</div><div class="glot-res gl hidden" id="glres"></div></div>`;
    let shaking = false; st.querySelector('#glcup').onclick = e => { if (shaking) return; shaking = true; const cup = e.currentTarget; cup.classList.remove('shake'); void cup.offsetWidth; cup.classList.add('shake'); setTimeout(() => { const [rk, tx] = LOTS[Math.floor(Math.random() * LOTS.length)]; stats.lot = (stats.lot || 0) + 1; saveStats(); const res = st.querySelector('#glres'); res.classList.remove('hidden'); res.innerHTML = `<div class="glot-rk">${rk}</div><div style="font-family:var(--sf);font-size:14px;line-height:1.7;">${tx}</div>`; shaking = false; }, 650); };
  }
})();
