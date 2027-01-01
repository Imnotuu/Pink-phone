(() => {
  'use strict';
  if (window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p1.2';

  /* =========================================================
     1. p1.0：修复 iOS 键盘收起后底栏悬空、顶部被切掉
     ========================================================= */
  const isPWA = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (isPWA) document.documentElement.classList.add('is-pwa');

  const css = `
@media (max-width: 519px) {
  html, body {
    height: 100% !important;
    overflow: hidden !important;
  }
  .stage {
    height: 100% !important;
    min-height: 0 !important;
  }
  html.is-pwa .stage {
    height: 100lvh !important;
  }
  .ph {
    height: 100% !important;
    min-height: 0 !important;
  }
}

/* 永久开屏动画层（p1.2） */
#pink-splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: calc(20px + env(safe-area-inset-top, 0px)) 20px calc(26px + env(safe-area-inset-bottom, 0px));
  opacity: 1;
  transition: opacity .48s ease;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}
#pink-splash.fade {
  opacity: 0;
  pointer-events: none;
}
#pink-splash.bg-dark {
  background: #000000;
  color: rgba(255, 232, 242, .9);
}
#pink-splash.bg-glass {
  background: rgba(14, 12, 16, .74);
  backdrop-filter: blur(22px) saturate(125%);
  -webkit-backdrop-filter: blur(22px) saturate(125%);
  color: rgba(255, 236, 244, .92);
}
#pink-splash.bg-light {
  background: linear-gradient(180deg, #F6F6F9, #E9EAF0);
  color: #2B2B30;
}
#pink-splash .ps-gif {
  display: block;
  width: min(86vw, 440px);
  max-height: 60vh;
  height: auto;
  object-fit: contain;
  animation: pinkSpIn .45s cubic-bezier(.22, .88, .32, 1) both;
}
#pink-splash.bg-dark .ps-gif,
#pink-splash.bg-glass .ps-gif {
  mix-blend-mode: screen;
}
#pink-splash.bg-light .ps-gif {
  mix-blend-mode: normal;
}
@keyframes pinkSpIn {
  from { opacity: 0; transform: scale(.93); }
  to { opacity: 1; transform: scale(1); }
}

/* 原创纯代码柔光开屏动画（无 splash.gif 时自动播放，零版权风险） */
.ps-ori {
  position: relative;
  width: 184px;
  height: 184px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pinkSpIn .55s cubic-bezier(.22, .88, .32, 1) both;
}
.ps-halo {
  position: absolute;
  inset: 16px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 196, 220, .38) 0%, rgba(255, 182, 212, .12) 52%, transparent 74%);
  animation: psPulse 2.4s ease-in-out infinite;
}
#pink-splash.bg-light .ps-halo {
  background: radial-gradient(circle, rgba(232, 166, 192, .35) 0%, rgba(255, 255, 255, .4) 55%, transparent 74%);
}
.ps-svg {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.ps-arc-a {
  transform-origin: 92px 92px;
  animation: psSpin 9s linear infinite;
}
.ps-arc-b {
  transform-origin: 92px 92px;
  animation: psSpinR 12s linear infinite;
}
.ps-star {
  transform-box: fill-box;
  transform-origin: center;
  animation: psTwinkle 1.7s ease-in-out infinite;
}
.ps-star.s2 { animation-delay: .5s; }
.ps-star.s3 { animation-delay: 1.05s; }
@keyframes psSpin { to { transform: rotate(360deg); } }
@keyframes psSpinR { to { transform: rotate(-360deg); } }
@keyframes psPulse {
  0%, 100% { transform: scale(.94); opacity: .7; }
  50% { transform: scale(1.08); opacity: 1; }
}
@keyframes psTwinkle {
  0%, 100% { opacity: .35; transform: scale(.78); }
  50% { opacity: 1; transform: scale(1.18); }
}
.ps-title {
  font-family: "Songti TC", "Songti SC", "Noto Serif SC", serif;
  font-size: 13px;
  letter-spacing: .28em;
  opacity: .88;
  text-align: center;
  animation: pinkSpUp .6s .15s ease both;
}
.ps-sub {
  font-family: "SFMono-Regular", "Courier New", monospace;
  font-size: 9px;
  letter-spacing: .22em;
  opacity: .52;
  margin-top: -8px;
  animation: pinkSpUp .6s .25s ease both;
}
@keyframes pinkSpUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: .88; transform: translateY(0); }
}
.pink-sp-skip {
  position: absolute;
  left: 50%;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  border: 1px solid rgba(255, 255, 255, .24);
  background: rgba(255, 255, 255, .1);
  color: inherit;
  font-size: 10.5px;
  letter-spacing: .12em;
  padding: 5px 15px;
  border-radius: 99px;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
#pink-splash.bg-light .pink-sp-skip {
  border-color: rgba(30, 30, 32, .12);
  background: rgba(255, 255, 255, .68);
}
.ps-bgs {
  display: flex;
  gap: 6px;
  margin: 6px 0 9px;
}
.ps-bgs .btn { flex: 1; }
`;
  let stEl = document.getElementById('pink-patch-css');
  if (!stEl) {
    stEl = document.createElement('style');
    stEl.id = 'pink-patch-css';
    document.head.appendChild(stEl);
  }
  stEl.textContent = css;

  const isTyping = () => {
    const ae = document.activeElement;
    if (!ae) return false;
    if (ae.isContentEditable) return true;
    const tag = ae.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (tag === 'INPUT') {
      const t = (ae.type || 'text').toLowerCase();
      return !['range', 'checkbox', 'radio', 'button', 'submit', 'file'].includes(t);
    }
    return false;
  };

  const snapTop = () => {
    if (isTyping()) return;
    if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
    if (document.documentElement.scrollTop !== 0) document.documentElement.scrollTop = 0;
    if (document.body.scrollTop !== 0) document.body.scrollTop = 0;
    ['.stage', '#ph', '#v-home'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el && el.scrollTop !== 0) el.scrollTop = 0;
    });
  };

  const scheduleSnap = () => {
    setTimeout(snapTop, 80);
    setTimeout(snapTop, 260);
    setTimeout(snapTop, 520);
  };

  document.addEventListener('focusout', scheduleSnap, true);
  window.addEventListener('scroll', () => {
    if (!isTyping() && (window.scrollY !== 0 || window.scrollX !== 0)) window.scrollTo(0, 0);
  }, { passive: true });
  window.addEventListener('pageshow', scheduleSnap);
  window.addEventListener('orientationchange', scheduleSnap);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) scheduleSnap();
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      if (!isTyping()) scheduleSnap();
    });
  }
  document.addEventListener('click', e => {
    if (e.target && e.target.closest && e.target.closest('[data-go="home"]')) {
      setTimeout(snapTop, 60);
    }
  }, true);

  /* =========================================================
     2. p1.2：永久内置开屏动画（所有人打开链接自动播放）
        - 若仓库里有 splash.gif.GIF，自动播放 splash.gif.GIF
        - 若没有 splash.gif.GIF，自动播放内置原创柔光代码动画
     ========================================================= */
  const GIF_PATH = 'splash.gif.GIF';
  const CFG_KEY = 'pink_splash_cfg_v2';
  const DEF_CFG = {
    enabled: true,
    bg: 'dark',     // 'dark' | 'glass' | 'light'
    duration: 2.8   // 秒
  };

  let cfg = { ...DEF_CFG };
  try {
    const raw = localStorage.getItem(CFG_KEY);
    if (raw) cfg = { ...DEF_CFG, ...JSON.parse(raw) };
  } catch (_) {}

  const saveCfg = () => {
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (_) {}
  };

  let splashMode = 'checking'; // 'checking' | 'gif' | 'code'
  let curOverlay = null;
  let hideTm = null;

  function closeSplash() {
    if (!curOverlay) return;
    clearTimeout(hideTm);
    const el = curOverlay;
    curOverlay = null;
    el.classList.add('fade');
    setTimeout(() => {
      el.remove();
      snapTop();
    }, 520);
  }

  function renderCodeAnim(ov) {
    const strokeMain = cfg.bg === 'light' ? 'rgba(58,58,64,.42)' : 'rgba(255,214,230,.85)';
    const strokeSoft = cfg.bg === 'light' ? 'rgba(186,132,154,.5)' : 'rgba(255,182,212,.45)';
    const starFill = cfg.bg === 'light' ? '#C98FA7' : '#FFD6E6';
    ov.innerHTML = `
      <div class="ps-ori">
        <div class="ps-halo"></div>
        <svg class="ps-svg" viewBox="0 0 184 184" fill="none">
          <g class="ps-arc-a">
            <circle cx="92" cy="92" r="64" stroke="${strokeSoft}" stroke-width="1.2" stroke-dasharray="110 292" stroke-linecap="round"/>
            <circle cx="92" cy="92" r="64" stroke="${strokeMain}" stroke-width="1.5" stroke-dasharray="48 354" stroke-dashoffset="180" stroke-linecap="round"/>
          </g>
          <g class="ps-arc-b">
            <circle cx="92" cy="92" r="46" stroke="${strokeMain}" stroke-width="1.1" stroke-dasharray="62 228" stroke-linecap="round"/>
          </g>
          <path class="ps-star" fill="${starFill}" d="M92 68 L95.5 88.5 L116 92 L95.5 95.5 L92 116 L88.5 95.5 L68 92 L88.5 88.5 Z"/>
          <path class="ps-star s2" fill="${starFill}" d="M138 56 L139.6 62.4 L146 64 L139.6 65.6 L138 72 L136.4 65.6 L130 64 L136.4 62.4 Z"/>
          <path class="ps-star s3" fill="${starFill}" d="M46 118 L47.4 123.6 L53 125 L47.4 126.4 L46 132 L44.6 126.4 L39 125 L44.6 123.6 Z"/>
        </svg>
      </div>
      <div class="ps-title">粉雾小手机</div>
      <div class="ps-sub">SOFT MIST · READY</div>
    `;
  }

  function addSkip(ov) {
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.className = 'pink-sp-skip';
    skip.textContent = '跳过';
    skip.onclick = e => { e.stopPropagation(); closeSplash(); };
    ov.appendChild(skip);
    ov.onclick = closeSplash;
  }

  function syncStatus() {
    const el = document.getElementById('ps-stat');
    if (!el) return;
    el.textContent = splashMode === 'gif'
      ? '已启用仓库里的 splash.gif（所有人可见）'
      : splashMode === 'code'
        ? '内置原创柔光动画（零版权风险，所有人可见）'
        : '检测中…';
  }

  function playSplash() {
    if (!document.body) return;
    if (curOverlay) closeSplash();

    const ov = document.createElement('div');
    ov.id = 'pink-splash';
    ov.className = 'bg-' + (cfg.bg || 'dark');
    document.body.appendChild(ov);
    curOverlay = ov;

    const ms = Math.max(1200, Math.min(6000, Math.round((+cfg.duration || 2.8) * 1000)));
    let timerStarted = false;
    const beginClose = () => {
      if (timerStarted || curOverlay !== ov) return;
      timerStarted = true;
      hideTm = setTimeout(closeSplash, ms);
    };

    const showCode = () => {
      if (curOverlay !== ov) return;
      splashMode = 'code';
      syncStatus();
      ov.innerHTML = '';
      renderCodeAnim(ov);
      addSkip(ov);
      beginClose();
    };

    const showGif = () => {
      if (curOverlay !== ov) return;
      splashMode = 'gif';
      syncStatus();
      ov.innerHTML = '';
      const img = document.createElement('img');
      img.className = 'ps-gif';
      img.src = GIF_PATH;
      img.alt = '';
      ov.appendChild(img);
      addSkip(ov);
      beginClose();
    };

    if (splashMode === 'gif') {
      showGif();
    } else if (splashMode === 'code') {
      showCode();
    } else {
      // 首次启动：自动检测仓库是否存在 splash.gif
      const probe = new Image();
      probe.onload = showGif;
      probe.onerror = showCode;
      probe.src = GIF_PATH;
      // 最多等待 1.5 秒，绝不卡白/黑屏
      setTimeout(() => {
        if (!timerStarted && curOverlay === ov) showCode();
      }, 1500);
    }
  }

  function mountSettingsCard() {
    const pad = document.querySelector('#v-set .pad');
    if (!pad || document.getElementById('pink-splash-card')) return;

    const card = document.createElement('div');
    card.className = 'card gl';
    card.id = 'pink-splash-card';
    card.innerHTML = `
      <div class="lbl">开屏动画（永久内置）</div>
      <div class="hint" id="ps-stat" style="margin-bottom:8px;">检测中…</div>
      <div class="btns" style="margin-bottom:8px;">
        <button class="btn sm dk" id="ps-pv">立即预览</button>
      </div>
      <div class="lbl">背景风格（黑底 GIF 推荐前两个）</div>
      <div class="ps-bgs">
        <button class="btn sm" data-psbg="dark">夜幕黑</button>
        <button class="btn sm" data-psbg="glass">毛玻璃暗</button>
        <button class="btn sm" data-psbg="light">柔雾白</button>
      </div>
      <div class="fld">
        <label class="lbl">播放时长：<span id="ps-dv">2.8s</span></label>
        <input type="range" id="ps-dur" min="1.4" max="5.0" step="0.2" value="2.8"/>
      </div>
      <div class="swr"><span>打开时自动播放</span><button class="sw on" id="ps-on"></button></div>
    `;
    pad.insertBefore(card, pad.firstChild);

    const sync = () => {
      syncStatus();
      card.querySelector('#ps-on').classList.toggle('on', cfg.enabled !== false);
      card.querySelector('#ps-dur').value = cfg.duration;
      card.querySelector('#ps-dv').textContent = Number(cfg.duration).toFixed(1) + 's';
      card.querySelectorAll('[data-psbg]').forEach(b => {
        b.classList.toggle('dk', b.dataset.psbg === (cfg.bg || 'dark'));
      });
    };

    card.querySelector('#ps-pv').onclick = () => playSplash();
    card.querySelectorAll('[data-psbg]').forEach(b => {
      b.onclick = () => { cfg.bg = b.dataset.psbg; saveCfg(); sync(); };
    });
    card.querySelector('#ps-dur').oninput = e => {
      cfg.duration = +e.target.value;
      card.querySelector('#ps-dv').textContent = cfg.duration.toFixed(1) + 's';
      saveCfg();
    };
    card.querySelector('#ps-on').onclick = e => {
      e.currentTarget.classList.toggle('on');
      cfg.enabled = e.currentTarget.classList.contains('on');
      saveCfg();
    };

    sync();
  }

  function boot() {
    mountSettingsCard();
    if (cfg.enabled !== false) playSplash();
  }

  if (document.body) {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot);
  }
})();
