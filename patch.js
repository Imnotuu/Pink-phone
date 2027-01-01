(() => {
  'use strict';
  if (window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p1.3';

  const GIF_PATH = 'splash.gif.GIF';
  const SPLASH_CFG_KEY = 'pink_splash_cfg_v3';
  const SPLASH_OFF_KEY = 'ps_off';
  const SEC_KEY = 'pink_sec_v1';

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

/* 梦幻开屏动画层（p1.3） */
#pink-splash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: calc(20px + env(safe-area-inset-top, 0px)) 20px calc(28px + env(safe-area-inset-bottom, 0px));
  opacity: 1;
  transition: opacity .5s ease;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}
#pink-splash.fade {
  opacity: 0;
  pointer-events: none;
}

/* 4 种背景风格：前 3 种都会自动把黑底 GIF 变透明发光！ */
#pink-splash.bg-star {
  background:
    radial-gradient(ellipse at 22% 18%, rgba(255, 192, 222, .28) 0%, transparent 46%),
    radial-gradient(ellipse at 80% 78%, rgba(196, 174, 244, .24) 0%, transparent 48%),
    radial-gradient(circle at 50% 45%, #3a2335 0%, #201522 46%, #0f0b14 100%);
  color: rgba(255, 232, 243, .92);
}
#pink-splash.bg-aurora {
  background:
    radial-gradient(ellipse at 28% 25%, rgba(162, 192, 255, .26) 0%, transparent 48%),
    radial-gradient(ellipse at 72% 72%, rgba(255, 176, 212, .28) 0%, transparent 50%),
    linear-gradient(160deg, #17152a 0%, #2b1d35 50%, #16111e 100%);
  color: rgba(242, 234, 255, .92);
}
#pink-splash.bg-glass {
  background:
    radial-gradient(circle at 50% 42%, rgba(92, 54, 78, .36) 0%, rgba(20, 14, 22, .72) 100%);
  backdrop-filter: blur(26px) saturate(135%);
  -webkit-backdrop-filter: blur(26px) saturate(135%);
  color: rgba(255, 236, 244, .92);
}
#pink-splash.bg-light {
  background:
    radial-gradient(circle at 30% 20%, rgba(255, 232, 240, .85) 0%, transparent 48%),
    linear-gradient(180deg, #F8F4F7, #EDEBF1);
  color: #2E2B31;
}

/* 氛围星点与呼吸柔光 */
.ps-glow {
  position: absolute;
  width: min(78vw, 340px);
  height: min(78vw, 340px);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 176, 214, .26) 0%, rgba(255, 152, 200, .08) 46%, transparent 72%);
  filter: blur(8px);
  pointer-events: none;
  animation: psGlowPulse 2.8s ease-in-out infinite;
}
#pink-splash.bg-aurora .ps-glow {
  background: radial-gradient(circle, rgba(200, 180, 255, .28) 0%, rgba(255, 170, 212, .1) 46%, transparent 72%);
}
#pink-splash.bg-light .ps-glow {
  background: radial-gradient(circle, rgba(255, 198, 222, .5) 0%, transparent 70%);
}
@keyframes psGlowPulse {
  0%, 100% { transform: scale(.92); opacity: .68; }
  50% { transform: scale(1.1); opacity: 1; }
}
.ps-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}
.ps-dot {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 236, 246, .92);
  box-shadow: 0 0 8px rgba(255, 186, 218, .9);
  animation: psTwinkle 2.2s ease-in-out infinite;
}
#pink-splash.bg-light .ps-dot {
  background: rgba(214, 150, 178, .7);
  box-shadow: none;
}
@keyframes psTwinkle {
  0%, 100% { opacity: .2; transform: scale(.7); }
  50% { opacity: 1; transform: scale(1.25); }
}

#pink-splash .ps-gif {
  position: relative;
  z-index: 2;
  display: block;
  width: min(86vw, 440px);
  max-height: 58vh;
  height: auto;
  object-fit: contain;
  animation: pinkSpIn .45s cubic-bezier(.22, .88, .32, 1) both;
}
#pink-splash.bg-star .ps-gif,
#pink-splash.bg-aurora .ps-gif,
#pink-splash.bg-glass .ps-gif {
  mix-blend-mode: screen;
  filter: drop-shadow(0 0 18px rgba(255, 184, 216, .28));
}
#pink-splash.bg-light .ps-gif {
  mix-blend-mode: normal;
}
@keyframes pinkSpIn {
  from { opacity: 0; transform: scale(.94); }
  to { opacity: 1; transform: scale(1); }
}

/* 原创纯代码柔光备用动画（万一 GIF 没加载到时显示） */
.ps-ori {
  position: relative;
  z-index: 2;
  width: 176px;
  height: 176px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.ps-svg { width: 100%; height: 100%; overflow: visible; }
.ps-arc-a { transform-origin: 92px 92px; animation: psSpin 9s linear infinite; }
.ps-arc-b { transform-origin: 92px 92px; animation: psSpinR 12s linear infinite; }
@keyframes psSpin { to { transform: rotate(360deg); } }
@keyframes psSpinR { to { transform: rotate(-360deg); } }

.ps-cap {
  position: relative;
  z-index: 2;
  font-family: "Songti TC", "Songti SC", "Noto Serif SC", serif;
  font-size: 12px;
  letter-spacing: .28em;
  opacity: .76;
  text-align: center;
  margin-top: 2px;
}
.pink-sp-skip {
  position: absolute;
  z-index: 3;
  left: 50%;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  border: 1px solid rgba(255, 224, 238, .28);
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
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  margin: 6px 0 9px;
}
.ps-stat-ok {
  color: #347a56 !important;
  font-weight: 600;
}
.ps-stat-warn {
  color: #a4495c !important;
  font-weight: 600;
}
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

  const say = msg => {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(say._tm);
    say._tm = setTimeout(() => t.classList.remove('show'), 2400);
  };

  /* =========================================================
     2. 读取开屏配置 & 锁屏密码配置（双份即时存取，绝不丢失）
     ========================================================= */
  const DEF_SPLASH = { enabled: true, bg: 'star', duration: 2.8, caption: '粉雾小手机' };
  let spCfg = { ...DEF_SPLASH };
  try {
    const raw = localStorage.getItem(SPLASH_CFG_KEY);
    if (raw) spCfg = { ...DEF_SPLASH, ...JSON.parse(raw) };
  } catch (_) {}

  const saveSpCfg = () => {
    try {
      localStorage.setItem(SPLASH_CFG_KEY, JSON.stringify(spCfg));
      localStorage.setItem(SPLASH_OFF_KEY, spCfg.enabled === false ? '1' : '0');
    } catch (_) {}
  };
  saveSpCfg();

  const DEF_SEC = { enabled: false, pin: '', hint: '', autoRelock: true };
  let secCfg = { ...DEF_SEC };
  try {
    const raw = localStorage.getItem(SEC_KEY);
    if (raw) secCfg = { ...DEF_SEC, ...JSON.parse(raw) };
  } catch (_) {}

  const isPinValid = p => /^\d{4}$/.test(String(p || '').trim());
  const isLockArmed = () => secCfg.enabled === true && isPinValid(secCfg.pin);
  const saveSec = () => {
    try { localStorage.setItem(SEC_KEY, JSON.stringify(secCfg)); } catch (_) {}
  };

  /* =========================================================
     3. 立即盖上漂亮开屏帷幕（绝不先闪出主页！）
     ========================================================= */
  const STAR_POINTS = [
    [12, 16, 3, 0], [84, 18, 2.5, .4], [24, 32, 2, .9], [74, 28, 3.2, 1.3],
    [10, 68, 2.8, .6], [88, 62, 2.2, 1.1], [28, 80, 3, .2], [78, 82, 2.6, 1.6],
    [48, 12, 2.2, .7], [56, 86, 2.4, 1.0], [18, 50, 2, 1.5], [90, 40, 2.8, .3]
  ];
  let curOverlay = null;
  let hideTm = null;

  function makeStarsHTML() {
    return '<div class="ps-stars">' + STAR_POINTS.map(([x, y, s, d]) =>
      `<i class="ps-dot" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${d}s;"></i>`
    ).join('') + '</div>';
  }

  function makeFallbackHTML(isLight) {
    const sm = isLight ? 'rgba(58,58,64,.42)' : 'rgba(255,214,230,.88)';
    const ss = isLight ? 'rgba(186,132,154,.5)' : 'rgba(255,182,212,.45)';
    const sf = isLight ? '#C98FA7' : '#FFD6E6';
    return `<div class="ps-ori"><svg class="ps-svg" viewBox="0 0 184 184" fill="none">
      <g class="ps-arc-a">
        <circle cx="92" cy="92" r="64" stroke="${ss}" stroke-width="1.2" stroke-dasharray="110 292" stroke-linecap="round"/>
        <circle cx="92" cy="92" r="64" stroke="${sm}" stroke-width="1.5" stroke-dasharray="48 354" stroke-dashoffset="180" stroke-linecap="round"/>
      </g>
      <g class="ps-arc-b">
        <circle cx="92" cy="92" r="46" stroke="${sm}" stroke-width="1.1" stroke-dasharray="62 228" stroke-linecap="round"/>
      </g>
      <path fill="${sf}" d="M92 68 L95.5 88.5 L116 92 L95.5 95.5 L92 116 L88.5 95.5 L68 92 L88.5 88.5 Z"/>
    </svg></div>`;
  }

  function closeSplash() {
    document.getElementById('pink-pre-splash')?.remove();
    if (!curOverlay) return;
    clearTimeout(hideTm);
    const el = curOverlay;
    curOverlay = null;
    el.classList.add('fade');
    setTimeout(() => {
      el.remove();
      snapTop();
    }, 540);
  }

  function playSplash() {
    if (!document.body) return;
    if (curOverlay) {
      clearTimeout(hideTm);
      curOverlay.remove();
      curOverlay = null;
    }

    const bg = spCfg.bg || 'star';
    const ov = document.createElement('div');
    ov.id = 'pink-splash';
    ov.className = 'bg-' + bg;
    ov.innerHTML = makeStarsHTML() + '<div class="ps-glow"></div>';

    const holder = document.createElement('div');
    holder.style.cssText = 'position:relative;z-index:2;display:flex;align-items:center;justify-content:center;min-height:140px;';
    ov.appendChild(holder);

    const img = document.createElement('img');
    img.className = 'ps-gif';
    img.alt = '';
    img.src = GIF_PATH;
    img.onerror = () => { holder.innerHTML = makeFallbackHTML(bg === 'light'); };
    holder.appendChild(img);

    if (spCfg.caption && spCfg.caption.trim()) {
      const cap = document.createElement('div');
      cap.className = 'ps-cap';
      cap.textContent = spCfg.caption.trim();
      ov.appendChild(cap);
    }

    const skip = document.createElement('button');
    skip.type = 'button';
    skip.className = 'pink-sp-skip';
    skip.textContent = '跳过';
    skip.onclick = e => { e.stopPropagation(); closeSplash(); };
    ov.appendChild(skip);
    ov.onclick = closeSplash;

    document.body.appendChild(ov);
    curOverlay = ov;
    // 立刻移除 pre-splash 过渡遮罩，实现无缝衔接
    document.getElementById('pink-pre-splash')?.remove();

    const ms = Math.max(1400, Math.min(6000, Math.round((+spCfg.duration || 2.8) * 1000)));
    hideTm = setTimeout(closeSplash, ms);
  }

  // 第一时间把开屏动画盖上（不等待网络探测！）
  if (spCfg.enabled !== false && document.body) {
    playSplash();
  } else {
    document.getElementById('pink-pre-splash')?.remove();
  }

  // 如果已开启锁屏密码，立刻把锁屏垫在开屏下面，这样开屏消失后露出的是锁屏而不是主页！
  const heartSvg = filled =>
    `<svg width="21" height="18" viewBox="0 0 24 21" fill="${filled ? 'var(--dk)' : 'none'}" stroke="var(--dk)" stroke-width="1.4"><path d="M12 19s-8.5-5.3-8.5-11.2A4.8 4.8 0 0 1 12 5.2a4.8 4.8 0 0 1 8.5 2.6C20.5 13.7 12 19 12 19z"/></svg>`;

  let pinBuf = '';
  const paintHearts = () => {
    const hts = document.getElementById('hts');
    if (hts) hts.innerHTML = [0, 1, 2, 3].map(i => heartSvg(i < pinBuf.length)).join('');
  };

  function engageLock(refreshUI) {
    const lk = document.getElementById('lock');
    if (!lk) return;
    pinBuf = '';
    lk.classList.remove('pin');
    lk.classList.add('show');
    if (refreshUI) {
      // 借用原页面自带的锁屏按钮刷新时间/天气/角色消息预览
      document.getElementById('b-h-lk')?.click();
    }
    const pht = document.getElementById('pht');
    if (pht) pht.textContent = secCfg.hint ? `提示：${secCfg.hint}` : '';
    paintHearts();
  }

  if (isLockArmed()) {
    engageLock(false);
    // 等原页面从 IndexedDB 读完存档后，补刷新一次锁屏内容（日期/头像/消息预览）
    setTimeout(() => {
      if (document.getElementById('lock')?.classList.contains('show')) {
        document.getElementById('b-h-lk')?.click();
        const pht = document.getElementById('pht');
        if (pht) pht.textContent = secCfg.hint ? `提示：${secCfg.hint}` : '';
        paintHearts();
      }
    }, 320);
  }

  /* =========================================================
     4. 锁屏密码双保险校验 + 切后台回来自动重新锁屏
     ========================================================= */
  let filePickTs = 0;
  let hiddenAt = 0;

  // 只要点击了选文件（换壁纸/头像/字体/MP3），90 秒内不触发切后台自动锁屏
  document.addEventListener('click', e => {
    const el = e.target;
    if (el && el.tagName === 'INPUT' && el.type === 'file') filePickTs = Date.now();
  }, true);
  // 监听所有触发上传按钮
  const origFileClick = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () {
    if (this.type === 'file') filePickTs = Date.now();
    return origFileClick.apply(this, arguments);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenAt = Date.now();
    } else {
      scheduleSnap();
      const away = hiddenAt ? Date.now() - hiddenAt : 0;
      const picking = Date.now() - filePickTs < 90000;
      if (isLockArmed() && secCfg.autoRelock !== false && !picking && away >= 1500) {
        engageLock(true);
      }
    }
  });

  // 拦截密码键盘点击（捕获阶段，彻底避免和原代码重复计次或绕过）
  document.addEventListener('click', e => {
    const btn = e.target && e.target.closest && e.target.closest('#pad [data-k]');
    if (!btn) return;
    if (!isLockArmed()) return; // 没启用有效 4 位密码时交给原逻辑

    e.stopPropagation();
    e.preventDefault();

    const k = btn.dataset.k;
    const lk = document.getElementById('lock');
    const pht = document.getElementById('pht');
    const pinc = document.getElementById('pinc');

    if (k === 'X') {
      lk?.classList.remove('pin');
      return;
    }
    if (k === 'D') {
      pinBuf = pinBuf.slice(0, -1);
      paintHearts();
      return;
    }
    if (pinBuf.length >= 4) return;
    pinBuf += k;
    paintHearts();

    if (pinBuf.length === 4) {
      const entered = pinBuf;
      setTimeout(() => {
        if (entered === String(secCfg.pin).trim()) {
          pinBuf = '';
          lk?.classList.remove('show', 'pin');
          say('已解锁');
          snapTop();
        } else {
          pinBuf = '';
          paintHearts();
          if (pinc) {
            pinc.classList.remove('shk');
            void pinc.offsetWidth;
            pinc.classList.add('shk');
          }
          if (pht) pht.textContent = secCfg.hint ? `密码不对 · 提示：${secCfg.hint}` : '密码不正确，再试一次';
        }
      }, 130);
    }
  }, true);

  // 拦截「保存密码」按钮：强制检查 4 位数字并即时双份保存
  document.addEventListener('click', e => {
    const btn = e.target && e.target.closest && e.target.closest('#b-sc-sv');
    if (!btn) return;

    const sw = document.getElementById('sc-on');
    const pinEl = document.getElementById('sc-pin');
    const htEl = document.getElementById('sc-ht');
    const enabled = !!sw?.classList.contains('on');
    const pin = (pinEl?.value || '').trim();
    const hint = (htEl?.value || '').trim();

    if (enabled && !isPinValid(pin)) {
      e.stopPropagation();
      e.preventDefault();
      say('密码要填 4 位纯数字哦（比如 1234）');
      pinEl?.focus();
      return;
    }

    secCfg.enabled = enabled;
    secCfg.pin = pin;
    secCfg.hint = hint;
    saveSec();
    setTimeout(() => {
      syncSecStatus();
      say(enabled ? '密码锁已开启并生效！' : '密码锁已关闭');
    }, 60);
  }, true);

  // 从原 IndexedDB 读取一次历史密码设置（兼容她之前已经保存过的密码）
  async function syncSecFromDB() {
    try {
      const db = await new Promise((res, rej) => {
        const r = indexedDB.open('PinkMiniPhoneDB', 2);
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      const st = await new Promise((res, rej) => {
        const r = db.transaction('kv', 'readonly').objectStore('kv').get('app_state_v1');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      const s = st?.security;
      if (s && typeof s === 'object') {
        const hadLocal = !!localStorage.getItem(SEC_KEY);
        if (!hadLocal && s.enabled && isPinValid(s.pin)) {
          secCfg = { ...DEF_SEC, enabled: true, pin: String(s.pin).trim(), hint: s.hint || '' };
          saveSec();
          engageLock(true);
        }
      }
      syncSecStatus();
    } catch (_) {}
  }

  /* =========================================================
     5. 升级设置页：开屏背景卡片 + 锁屏密码状态提示
     ========================================================= */
  function syncSecStatus() {
    const el = document.getElementById('pink-sec-stat');
    if (!el) return;
    if (isLockArmed()) {
      el.className = 'hint ps-stat-ok';
      el.textContent = '当前状态：已开启（4位数字密码生效中）';
    } else if (secCfg.enabled && !isPinValid(secCfg.pin)) {
      el.className = 'hint ps-stat-warn';
      el.textContent = '当前状态：未生效（请填 4 位纯数字并点保存）';
    } else {
      el.className = 'hint ps-stat-warn';
      el.textContent = '当前状态：未开启（打开上方开关 + 填 4 位数字 + 点保存）';
    }
    const ar = document.getElementById('pink-sec-ar');
    if (ar) ar.classList.toggle('on', secCfg.autoRelock !== false);
  }

  function enhanceLockCard() {
    const pinEl = document.getElementById('sc-pin');
    if (!pinEl) return;
    pinEl.setAttribute('inputmode', 'numeric');
    pinEl.setAttribute('maxlength', '4');
    pinEl.setAttribute('pattern', '[0-9]*');
    pinEl.placeholder = '4位纯数字，如 1234';

    const card = pinEl.closest('.card');
    if (!card || document.getElementById('pink-sec-stat')) return;

    const stat = document.createElement('div');
    stat.id = 'pink-sec-stat';
    stat.style.cssText = 'margin:4px 0 6px;';
    const btns = card.querySelector('.btns');
    const arRow = document.createElement('div');
    arRow.className = 'swr';
    arRow.innerHTML = '<span>切到后台回来自动锁屏</span><button class="sw on" id="pink-sec-ar"></button>';
    if (btns) {
      card.insertBefore(arRow, btns);
      card.insertBefore(stat, btns);
    } else {
      card.appendChild(arRow);
      card.appendChild(stat);
    }
    arRow.querySelector('#pink-sec-ar').onclick = e => {
      e.currentTarget.classList.toggle('on');
      secCfg.autoRelock = e.currentTarget.classList.contains('on');
      saveSec();
    };
    syncSecStatus();
  }

  function mountSplashCard() {
    const pad = document.querySelector('#v-set .pad');
    if (!pad || document.getElementById('pink-splash-card')) return;

    const card = document.createElement('div');
    card.className = 'card gl';
    card.id = 'pink-splash-card';
    card.innerHTML = `
      <div class="lbl">开屏动画（永久内置 · 所有人可见）</div>
      <div class="lbl" style="margin-top:4px;">背景风格</div>
      <div class="ps-bgs">
        <button class="btn sm" data-psbg="star">粉雾星夜</button>
        <button class="btn sm" data-psbg="aurora">暮光极光</button>
        <button class="btn sm" data-psbg="glass">毛玻璃暗</button>
        <button class="btn sm" data-psbg="light">柔雾白</button>
      </div>
      <div class="fld">
        <label class="lbl">底部小字（可留空）</label>
        <input class="inp" id="ps-cap" placeholder="粉雾小手机"/>
      </div>
      <div class="fld">
        <label class="lbl">播放时长：<span id="ps-dv">2.8s</span></label>
        <input type="range" id="ps-dur" min="1.4" max="5.0" step="0.2" value="2.8"/>
      </div>
      <div class="swr"><span>打开时自动播放</span><button class="sw on" id="ps-on"></button></div>
      <button class="btn sm dk" style="width:100%;margin-top:6px;" id="ps-pv">立即预览效果</button>
    `;
    pad.insertBefore(card, pad.firstChild);

    const sync = () => {
      card.querySelector('#ps-on').classList.toggle('on', spCfg.enabled !== false);
      card.querySelector('#ps-dur').value = spCfg.duration;
      card.querySelector('#ps-dv').textContent = Number(spCfg.duration).toFixed(1) + 's';
      card.querySelector('#ps-cap').value = spCfg.caption || '';
      card.querySelectorAll('[data-psbg]').forEach(b => {
        b.classList.toggle('dk', b.dataset.psbg === (spCfg.bg || 'star'));
      });
    };

    card.querySelector('#ps-pv').onclick = () => playSplash();
    card.querySelectorAll('[data-psbg]').forEach(b => {
      b.onclick = () => { spCfg.bg = b.dataset.psbg; saveSpCfg(); sync(); };
    });
    card.querySelector('#ps-cap').oninput = e => {
      spCfg.caption = e.target.value;
      saveSpCfg();
    };
    card.querySelector('#ps-dur').oninput = e => {
      spCfg.duration = +e.target.value;
      card.querySelector('#ps-dv').textContent = spCfg.duration.toFixed(1) + 's';
      saveSpCfg();
    };
    card.querySelector('#ps-on').onclick = e => {
      e.currentTarget.classList.toggle('on');
      spCfg.enabled = e.currentTarget.classList.contains('on');
      saveSpCfg();
    };
    sync();
  }

  mountSplashCard();
  enhanceLockCard();
  syncSecFromDB();
})();
