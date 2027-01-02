(() => {
  'use strict';
  if (window.__PINK_WIDGETS_LOADED__) return;
  window.__PINK_WIDGETS_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.pink-flip-tile .grip{z-index:16;}
.pfp-wrap{
  width:100%;height:100%;display:flex;align-items:center;justify-content:center;
  position:relative;user-select:none;-webkit-user-select:none;
}
.pfp-stage{
  position:relative;display:inline-flex;align-items:center;justify-content:center;
  max-width:100%;max-height:100%;line-height:0;
  transition:transform .16s cubic-bezier(.22,.82,.28,1);
}
.pfp-stage.pfp-press{transform:scale(.945) translateY(2px)!important;}
.pfp-img{
  display:block;max-width:100%;max-height:100%;width:auto;height:auto;
  object-fit:contain;pointer-events:none;
  filter:drop-shadow(0 8px 14px rgba(34,38,52,.13));
}
.pfp-img.pfp-raw{mix-blend-mode:multiply;filter:none;}
.pfp-scr{
  position:absolute;overflow:hidden;border-radius:4px;
  display:flex;flex-direction:column;justify-content:space-between;
  padding:5% 6%;line-height:1.25;pointer-events:none;
  background:linear-gradient(180deg,rgba(232,234,239,.9) 0%,rgba(222,224,231,.95) 100%);
  box-shadow:inset 0 1px 4px rgba(42,44,54,.14);
}
.pfp-glint{
  position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:linear-gradient(132deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,.06) 44%,transparent 62%,rgba(255,255,255,.14) 100%);
}
.pfp-bar{
  position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;
  font-family:var(--mn);font-size:clamp(6.5px,2.2cqi,9px);color:#5a5c66;letter-spacing:.02em;
  border-bottom:1px solid rgba(36,36,44,.08);padding-bottom:2px;flex-shrink:0;
}
.pfp-name{
  font-family:var(--ui);font-weight:600;color:#232428;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:60%;
}
.pfp-msgs{
  position:relative;z-index:2;flex:1;min-height:0;
  display:flex;flex-direction:column;justify-content:flex-end;gap:3px;
  padding:3px 0 2px;overflow:hidden;
}
.pfp-bb{
  max-width:92%;padding:2.5px 5px;border-radius:6px;
  font-family:var(--sf);font-size:clamp(7.2px,2.4cqi,10px);line-height:1.28;
  word-break:break-word;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;
  box-shadow:0 1px 2px rgba(0,0,0,.04);
}
.pfp-bb.ai{align-self:flex-start;background:rgba(255,255,255,.9);color:#232428;border-top-left-radius:2px;}
.pfp-bb.me{align-self:flex-end;background:rgba(50,52,58,.86);color:#fff;border-top-right-radius:2px;}
.pfp-ft{
  position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;
  font-size:clamp(6px,1.9cqi,8px);color:#757782;flex-shrink:0;padding-top:2px;
  border-top:1px solid rgba(36,36,44,.06);
}
.pfp-dot{
  display:inline-flex;align-items:center;justify-content:center;
  min-width:12px;height:12px;padding:0 3px;border-radius:99px;
  background:#2e2f34;color:#fff;font-family:var(--mn);font-size:7px;font-weight:700;
}
.pfp-empty{
  width:100%;height:100%;border-radius:20px;padding:10px;text-align:center;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  font-size:10px;color:var(--ink2);line-height:1.45;
}
.pfp-slrow{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
.pfp-slrow span{width:46px;font-size:10.5px;color:var(--m);flex-shrink:0;}
.pfp-slrow b{width:34px;font-family:var(--mn);font-size:10px;text-align:right;flex-shrink:0;color:var(--ink2);}
`;
  const stEl = document.createElement('style');
  stEl.textContent = css;
  document.head.appendChild(stEl);

  const DEF_BOX = { l: 30.8, t: 13.0, w: 37.6, h: 28.2, r: 6 };
  const CANDIDATES = ['flipphone.png', 'flipphone.PNG', 'flipphone.jpg', 'flipphone.JPG', 'flipphone.jpeg', 'flipphone.JPEG'];
  const SIG_SVG = `<svg width="9" height="7" viewBox="0 0 12 9" fill="currentColor" style="opacity:.65;vertical-align:-1px;margin-right:2px;"><rect x="0" y="6" width="2" height="3" rx=".5"/><rect x="3.2" y="4" width="2" height="5" rx=".5"/><rect x="6.4" y="2" width="2" height="7" rx=".5"/><rect x="9.6" y="0" width="2" height="9" rx=".5"/></svg>`;
  const PHONE_ICO = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3.5"/><line x1="6" y1="11.5" x2="18" y2="11.5"/><rect x="8.2" y="4.8" width="7.6" height="4.8" rx="1"/><circle cx="12" cy="15.2" r="1.6"/></svg>`;

  const cutoutCache = {};
  const cutoutInFlight = new Set();
  const cutoutFailed = new Set();
  let autoSrc = null, autoProbing = false, autoFailed = false;
  let syncing = false, pgObserver = null, syncTimer = null;

  function ensureCfg() {
    const p = P(); if (!p) return null;
    const st = p.getSt();
    if (!st.flipCfg || typeof st.flipCfg !== 'object') {
      st.flipCfg = { box: { ...DEF_BOX }, cutout: true, customImg: '' };
    }
    if (!st.flipCfg.box) st.flipCfg.box = { ...DEF_BOX };
    if (st.flipCfg.cutout === undefined) st.flipCfg.cutout = true;
    return st.flipCfg;
  }

  /* 只抠 1 次，缩放到 380px 宽，轻巧不卡 */
  function makeCutout(src) {
    if (!src || cutoutCache[src] || cutoutInFlight.has(src) || cutoutFailed.has(src)) return;
    cutoutInFlight.add(src);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxW = 380;
        const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
        const W = Math.max(1, Math.round(img.naturalWidth * scale));
        const H = Math.max(1, Math.round(img.naturalHeight * scale));
        const cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0, W, H);
        const imd = ctx.getImageData(0, 0, W, H);
        const d = imd.data, n = W * H;
        const vis = new Uint8Array(n), q = new Int32Array(n);
        let hd = 0, tl = 0;

        const isBg = idx => {
          const o = idx * 4;
          return d[o + 3] < 20 || (d[o] >= 242 && d[o + 1] >= 242 && d[o + 2] >= 242);
        };
        const push = (x, y) => {
          if (x < 0 || y < 0 || x >= W || y >= H) return;
          const idx = y * W + x;
          if (vis[idx] || !isBg(idx)) return;
          vis[idx] = 1; q[tl++] = idx;
        };

        for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); }
        for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
        while (hd < tl) {
          const cur = q[hd++];
          d[cur * 4 + 3] = 0;
          const cx = cur % W, cy = (cur / W) | 0;
          if (cx > 0) push(cx - 1, cy);
          if (cx + 1 < W) push(cx + 1, cy);
          if (cy > 0) push(cx, cy - 1);
          if (cy + 1 < H) push(cx, cy + 1);
        }

        for (let y = 1; y < H - 1; y++) {
          for (let x = 1; x < W - 1; x++) {
            const idx = y * W + x;
            if (vis[idx]) continue;
            const o = idx * 4;
            const mn = Math.min(d[o], d[o + 1], d[o + 2]);
            if (mn >= 226 && (vis[idx - 1] || vis[idx + 1] || vis[idx - W] || vis[idx + W])) {
              d[o + 3] = Math.min(d[o + 3], Math.round((255 - mn) * 6.5));
            }
          }
        }
        ctx.putImageData(imd, 0, 0);
        cutoutCache[src] = cv.toDataURL('image/png');
        cutoutInFlight.delete(src);
        renderAllFlips(true);
      } catch (_) {
        cutoutInFlight.delete(src);
        cutoutFailed.add(src);
      }
    };
    img.onerror = () => {
      cutoutInFlight.delete(src);
      cutoutFailed.add(src);
    };
    img.src = src;
  }

  /* 正常缓存探测仓库图，不加随机尾巴重复下载 */
  function probeAutoImg() {
    if (autoSrc || autoProbing || autoFailed) return;
    autoProbing = true;
    const tryIdx = i => {
      if (i >= CANDIDATES.length) {
        autoProbing = false; autoFailed = true;
        renderAllFlips(true);
        return;
      }
      const url = CANDIDATES[i];
      const test = new Image();
      test.onload = () => {
        if (test.naturalWidth > 0) {
          autoSrc = url; autoProbing = false;
          renderAllFlips(true);
        } else tryIdx(i + 1);
      };
      test.onerror = () => tryIdx(i + 1);
      test.src = url;
    };
    tryIdx(0);
  }

  const ov = (a, b) => a.page === b.page && a.id !== b.id &&
    !(a.col + a.w <= b.col || b.col + b.w <= a.col || a.row + a.h <= b.row || b.row + b.h <= a.row);

  function freeSpot(pg, w, h, items) {
    for (let r = 0; r <= 6 - h; r++) {
      for (let c = 0; c <= 4 - w; c++) {
        if (!items.some(x => ov({ id: '_', page: pg, col: c, row: r, w, h }, x))) return { col: c, row: r };
      }
    }
    return null;
  }

  function ensureDefaultFlipTile() {
    if (syncing) return;
    const p = P(), pg = document.getElementById('pager');
    if (!p || !pg || !pg.querySelector('.board[data-bd]')) return;
    const st = p.getSt();
    if (!st?.grid?.items || st.flipDismissed) return;
    if (st.grid.items.some(x => x.type === 'flip')) return;

    syncing = true;
    try {
      let placed = null;
      for (let page = 0; page < st.grid.pageCount; page++) {
        const sp = freeSpot(page, 2, 3, st.grid.items);
        if (sp) { placed = { page, col: sp.col, row: sp.row, w: 2, h: 3 }; break; }
      }
      if (!placed) {
        st.grid.pageCount++;
        placed = { page: st.grid.pageCount - 1, col: 1, row: 1, w: 2, h: 3 };
      }
      st.grid.items.push({ id: 'w_flip', type: 'flip', ...placed, rot: 0 });
      p.save(); p.rHome();
    } finally {
      syncing = false;
    }
  }

  function getScreenMeta(it) {
    const p = P(), st = p.getSt(), ch = p.gCh();
    const msgs = p.gCL(ch.id).filter(m => !m.sys && !m.recalled);
    const recent = msgs.slice(-2);
    const unread = +(st.unread?.chat || 0);
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const cfg = ensureCfg(), b = cfg.box;
    const lastId = recent.map(m => `${m.id}:${m.content?.slice(0, 12) || ''}`).join('|');
    const rawSrc = cfg.customImg || autoSrc || '';
    const useCut = !!(rawSrc && cfg.cutout && cutoutCache[rawSrc]);
    const sig = `${rawSrc ? (useCut ? 'C' : 'R') + rawSrc.length + rawSrc.slice(-16) : 'NONE'}|${ch.id}|${ch.mood || ''}|${lastId}|${unread}|${hhmm}|${b.l},${b.t},${b.w},${b.h}|${it.rot || 0}|${it.w}x${it.h}`;
    return { ch, recent, unread, hhmm, cfg, b, rawSrc, useCut, sig };
  }

  function renderFlipEl(el, it, force) {
    const p = P(), esc = p.esc;
    el.classList.add('pink-flip-tile');
    const inner = el.querySelector('.cv-inner');
    if (!inner) return;

    const meta = getScreenMeta(it);
    const hasRendered = !!(inner.querySelector('.pfp-wrap') || inner.querySelector('.pfp-empty'));
    if (!force && hasRendered && el.dataset.pfpSig === meta.sig) return;
    el.dataset.pfpSig = meta.sig;

    if (!meta.rawSrc) {
      probeAutoImg();
      inner.innerHTML = `<div class="pfp-empty gl">
        ${PHONE_ICO}
        <b style="font-size:11px;">3D 翻盖机组件</b>
        <span class="hint" style="font-size:9px;">上传 flipphone.png<br/>或在「布置 → 编辑」选图</span>
      </div>`;
      return;
    }

    const dispSrc = meta.useCut ? cutoutCache[meta.rawSrc] : meta.rawSrc;
    const rot = it.rot ? `transform:rotate(${it.rot}deg);` : '';
    const body = meta.recent.length
      ? meta.recent.map(m => {
          const tx = m.type === 'sticker' ? `[表情:${m.content}]` : m.type === 'voice' ? `[语音 ${m.duration || 3}"]` : m.type === 'image' ? '[图片]' : (m.content || '');
          return `<div class="pfp-bb ${m.role === 'user' ? 'me' : 'ai'}">${esc(tx)}</div>`;
        }).join('')
      : `<div class="pfp-bb ai">${esc(meta.ch.mood ? `状态：${meta.ch.mood}` : '点此进入聊天')}</div>`;
    const b = meta.b;

    inner.innerHTML = `<div class="pfp-wrap">
      <div class="pfp-stage" data-pfps="${esc(it.id)}" style="${rot}">
        <img class="pfp-img ${meta.useCut ? '' : 'pfp-raw'}" src="${esc(dispSrc)}" alt="" draggable="false"/>
        <div class="pfp-scr" style="left:${b.l}%;top:${b.t}%;width:${b.w}%;height:${b.h}%;border-radius:${b.r || 6}px;container-type:inline-size;">
          <div class="pfp-bar">
            <span class="pfp-name">${esc(meta.ch.name)}</span>
            <span>${SIG_SVG}${meta.hhmm}</span>
          </div>
          <div class="pfp-msgs">${body}</div>
          <div class="pfp-ft">
            <span>点此直达微聊</span>
            ${meta.unread > 0 ? `<span class="pfp-dot">${meta.unread > 99 ? '99' : meta.unread}</span>` : `<span style="opacity:.6;">↗</span>`}
          </div>
          <div class="pfp-glint"></div>
        </div>
      </div>
    </div>`;

    if (meta.cfg.cutout && !meta.useCut) makeCutout(meta.rawSrc);

    if (el.classList.contains('sel') && document.getElementById('v-home')?.classList.contains('is-ed')) {
      const nm = document.getElementById('sel-nm');
      const edBtn = document.getElementById('sb-ed');
      const dlBtn = document.getElementById('sb-dl');
      if (nm) nm.textContent = `翻盖机 ${it.w}×${it.h}`;
      if (edBtn) edBtn.classList.remove('hidden');
      if (dlBtn) dlBtn.textContent = '删除';
    }
  }

  function renderAllFlips(force = false) {
    const p = P(), pg = document.getElementById('pager');
    if (!p || !pg) return;
    const st = p.getSt();
    if (!st?.grid?.items) return;

    /* 修改 DOM 前先断开监听，改完再重新连上，彻底杜绝死循环 */
    if (pgObserver) pgObserver.disconnect();
    try {
      st.grid.items.filter(x => x.type === 'flip').forEach(it => {
        const el = pg.querySelector(`.cv-it[data-cid="${CSS.escape(it.id)}"]`);
        if (el) renderFlipEl(el, it, force);
      });
    } finally {
      if (pgObserver) pgObserver.observe(pg, { childList: true, subtree: true });
    }
  }

  const scheduleSync = () => {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      ensureDefaultFlipTile();
      renderAllFlips(false);
    }, 60);
  };

  function openFlipEdit(it) {
    const p = P(), cfg = ensureCfg(), b = cfg.box;
    p.oM('编辑 3D 翻盖机组件', `
      <div class="hint" style="margin-bottom:8px;">点翻盖机会直接进入<b>当前男主的聊天室</b>；在「布置」里拉右下角 ⌟ 可放大缩小。</div>
      <div class="btns" style="margin-bottom:8px;">
        <button type="button" class="btn sm dk" id="pfp-pick">从相册换翻盖机图</button>
        ${cfg.customImg ? '<button type="button" class="btn sm" id="pfp-rstimg">恢复仓库图</button>' : ''}
      </div>
      <div class="swr"><span>自动抠除纯白背景</span><button type="button" class="sw ${cfg.cutout ? 'on' : ''}" id="pfp-cut"></button></div>
      <div class="sep"></div>
      <div class="lbl">小屏幕位置微调（如换新图可对齐）</div>
      <div class="pfp-slrow"><span>左右</span><input type="range" id="pfp-l" min="5" max="60" step="0.2" value="${b.l}"/><b id="pfp-lv">${b.l}%</b></div>
      <div class="pfp-slrow"><span>上下</span><input type="range" id="pfp-t" min="2" max="50" step="0.2" value="${b.t}"/><b id="pfp-tv">${b.t}%</b></div>
      <div class="pfp-slrow"><span>宽度</span><input type="range" id="pfp-w" min="15" max="75" step="0.2" value="${b.w}"/><b id="pfp-wv">${b.w}%</b></div>
      <div class="pfp-slrow"><span>高度</span><input type="range" id="pfp-h" min="10" max="60" step="0.2" value="${b.h}"/><b id="pfp-hv">${b.h}%</b></div>
      <div class="pfp-slrow"><span>歪斜</span><input type="range" id="pfp-rt" min="-12" max="12" step="1" value="${it.rot || 0}"/><b id="pfp-rtv">${it.rot || 0}°</b></div>
      <div class="btns" style="margin-top:8px;">
        <button type="button" class="btn sm" id="pfp-def">恢复默认坐标</button>
        <button type="button" class="btn sm dg" id="pfp-del">删除组件</button>
        <button type="button" class="btn sm dk" id="pfp-ok">完成</button>
      </div>
    `);

    const syncLive = () => { p.save(); renderAllFlips(true); };
    document.getElementById('pfp-pick').onclick = () => p.pImg(600, u => {
      cfg.customImg = u; delete cutoutCache[u]; cutoutFailed.delete(u); syncLive(); p.toast('已更换翻盖机皮肤');
    });
    const ri = document.getElementById('pfp-rstimg');
    if (ri) ri.onclick = () => { cfg.customImg = ''; autoFailed = false; autoSrc = null; syncLive(); p.cM(); openFlipEdit(it); };
    document.getElementById('pfp-cut').onclick = e => {
      e.currentTarget.classList.toggle('on');
      cfg.cutout = e.currentTarget.classList.contains('on');
      syncLive();
    };
    [['l', 'lv', '%'], ['t', 'tv', '%'], ['w', 'wv', '%'], ['h', 'hv', '%']].forEach(([k, vId, unit]) => {
      const inp = document.getElementById('pfp-' + k);
      inp.oninput = () => { b[k] = +inp.value; document.getElementById('pfp-' + vId).textContent = b[k].toFixed(1) + unit; syncLive(); };
    });
    const rtInp = document.getElementById('pfp-rt');
    rtInp.oninput = () => { it.rot = +rtInp.value; document.getElementById('pfp-rtv').textContent = it.rot + '°'; syncLive(); };
    document.getElementById('pfp-def').onclick = () => {
      Object.assign(b, DEF_BOX); it.rot = 0; syncLive(); p.cM(); openFlipEdit(it);
    };
    document.getElementById('pfp-del').onclick = () => {
      const st = p.getSt();
      st.grid.items = st.grid.items.filter(x => x.id !== it.id);
      st.flipDismissed = true;
      p.save(); p.cM(); p.rHome();
    };
    document.getElementById('pfp-ok').onclick = () => { p.save(); p.cM(); renderAllFlips(true); };
  }

  /* 仅鼠标悬停时微倾，手机端滑动页面绝不卡顿 */
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const tile = e.target?.closest?.('#pager .pink-flip-tile');
    if (!tile || document.getElementById('v-home')?.classList.contains('is-ed')) return;
    const stage = tile.querySelector('.pfp-stage'); if (!stage) return;
    const r = tile.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    stage.style.transform = `perspective(720px) rotateY(${(dx * 6).toFixed(1)}deg) rotateX(${(-dy * 5).toFixed(1)}deg)`;
  }, { passive: true });

  document.addEventListener('click', e => {
    const p = P(); if (!p) return;

    const tile = e.target?.closest?.('#pager .pink-flip-tile');
    if (tile && !document.getElementById('v-home')?.classList.contains('is-ed')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const stage = tile.querySelector('.pfp-stage');
      if (stage) { stage.classList.add('pfp-press'); setTimeout(() => stage.classList.remove('pfp-press'), 160); }
      const ch = p.gCh();
      setTimeout(() => { if (ch) p.opRm(ch.id); else p.goV('chat'); }, 130);
      return;
    }

    if (e.target?.closest?.('#sb-ed')) {
      const selEl = document.querySelector('#pager .cv-it.sel.pink-flip-tile');
      if (selEl) {
        const it = p.getSt().grid.items.find(x => x.id === selEl.dataset.cid);
        if (it) { e.stopImmediatePropagation(); e.preventDefault(); openFlipEdit(it); }
      }
      return;
    }

    if (e.target?.closest?.('#sb-dl')) {
      const selEl = document.querySelector('#pager .cv-it.sel.pink-flip-tile');
      if (selEl) { p.getSt().flipDismissed = true; p.save(); }
      return;
    }

    if (e.target?.closest?.('#b-add-it')) {
      setTimeout(() => {
        const mb = document.getElementById('mb'); if (!mb) return;
        const grid = mb.querySelector('.lib-g'); if (!grid || grid.querySelector('[data-add-flip]')) return;
        const card = document.createElement('div');
        card.className = 'lib-it'; card.dataset.addFlip = '1';
        card.innerHTML = `<b>+ 3D 翻盖机</b><span>直达当前男主聊天室</span>`;
        grid.insertBefore(card, grid.firstChild);
        card.onclick = () => {
          const st = p.getSt();
          delete st.flipDismissed;
          let pg = 0, sp = null;
          for (let i = 0; i < st.grid.pageCount; i++) {
            sp = freeSpot(i, 2, 3, st.grid.items);
            if (sp) { pg = i; break; }
          }
          if (!sp) { st.grid.pageCount++; pg = st.grid.pageCount - 1; sp = { col: 1, row: 1 }; }
          st.grid.items.push({ id: p.uid('flip'), type: 'flip', page: pg, col: sp.col, row: sp.row, w: 2, h: 3, rot: 0 });
          p.save(); p.cM(); p.rHome();
          setTimeout(() => {
            const pager = document.getElementById('pager');
            if (pager?.clientWidth) pager.scrollTo({ left: pg * pager.clientWidth, behavior: 'smooth' });
          }, 40);
        };
      }, 30);
    }
  }, true);

  const pgEl = document.getElementById('pager');
  if (pgEl) {
    pgObserver = new MutationObserver(scheduleSync);
    pgObserver.observe(pgEl, { childList: true, subtree: true });
  }

  setInterval(() => {
    if (document.getElementById('v-home')?.classList.contains('on')) renderAllFlips(false);
  }, 15000);

  setTimeout(scheduleSync, 240);
  setTimeout(scheduleSync, 900);
})();
