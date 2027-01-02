(() => {
  'use strict';
  if (window.__PINK_WIDGETS_LOADED__) return;
  window.__PINK_WIDGETS_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.pink-flip-tile .grip{z-index:16;}
.pfp-wrap{
  width:100%;height:100%;display:flex;align-items:center;justify-content:center;
  position:relative;perspective:720px;user-select:none;-webkit-user-select:none;
}
.pfp-stage{
  position:relative;display:inline-flex;align-items:center;justify-content:center;
  max-width:100%;max-height:100%;line-height:0;
  transform-style:preserve-3d;
  transition:transform .2s cubic-bezier(.22,.82,.28,1);
  will-change:transform;
}
.pfp-stage.pfp-press{transform:scale(.945) translateY(2px)!important;}
.pfp-img{
  display:block;max-width:100%;max-height:100%;width:auto;height:auto;
  object-fit:contain;pointer-events:none;
  filter:drop-shadow(0 12px 20px rgba(34,38,52,.15)) drop-shadow(0 2px 4px rgba(34,38,52,.07));
}
.pfp-img.pfp-raw{mix-blend-mode:multiply;filter:drop-shadow(0 10px 16px rgba(34,38,52,.09));}
.pfp-scr{
  position:absolute;overflow:hidden;border-radius:4px;
  display:flex;flex-direction:column;justify-content:space-between;
  padding:5% 6%;line-height:1.25;pointer-events:none;
  background:linear-gradient(180deg,rgba(232,234,239,.88) 0%,rgba(222,224,231,.94) 100%);
  box-shadow:inset 0 1px 4px rgba(42,44,54,.14);
}
.pfp-glint{
  position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:linear-gradient(132deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.08) 42%,transparent 60%,rgba(255,255,255,.16) 100%);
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
.pfp-bb.ai{align-self:flex-start;background:rgba(255,255,255,.88);color:#232428;border-top-left-radius:2px;}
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

  /* 默认屏幕坐标（已按你上传的银白珍珠翻盖机精确校准） */
  const DEF_BOX = { l: 30.8, t: 13.0, w: 37.6, h: 28.2, r: 6 };
  const CANDIDATES = ['flipphone.png', 'flipphone.PNG', 'flipphone.jpg', 'flipphone.JPG', 'flipphone.jpeg'];
  const SIG_SVG = `<svg width="9" height="7" viewBox="0 0 12 9" fill="currentColor" style="opacity:.65;vertical-align:-1px;margin-right:2px;"><rect x="0" y="6" width="2" height="3" rx=".5"/><rect x="3.2" y="4" width="2" height="5" rx=".5"/><rect x="6.4" y="2" width="2" height="7" rx=".5"/><rect x="9.6" y="0" width="2" height="9" rx=".5"/></svg>`;
  const PHONE_ICO = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3.5"/><line x1="6" y1="11.5" x2="18" y2="11.5"/><rect x="8.2" y="4.8" width="7.6" height="4.8" rx="1"/><circle cx="12" cy="15.2" r="1.6"/></svg>`;

  const cutoutCache = {};
  let autoSrc = null, autoProbing = false, autoFailed = false;
  let rendering = false, syncing = false;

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

  /* 边缘泛洪自动抠除纯白背景，完整保留珍珠白机壳与银色吊坠光泽 */
  function makeCutout(src, cb) {
    if (!src) return cb(null, false);
    if (cutoutCache[src]) return cb(cutoutCache[src], true);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxW = 540;
        const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
        const W = Math.max(1, Math.round(img.naturalWidth * scale));
        const H = Math.max(1, Math.round(img.naturalHeight * scale));
        const cv = document.createElement('canvas');
        cv.width = W; cv.height = H;
        const ctx = cv.getContext('2d');
        ctx.drawImage(img, 0, 0, W, H);
        const imd = ctx.getImageData(0, 0, W, H);
        const d = imd.data;
        const n = W * H;
        const vis = new Uint8Array(n);
        const q = new Int32Array(n);
        let hd = 0, tl = 0;

        const isBg = idx => {
          const o = idx * 4;
          const r = d[o], g = d[o + 1], b = d[o + 2], a = d[o + 3];
          if (a < 20) return true;
          return r >= 242 && g >= 242 && b >= 242;
        };
        const push = (x, y) => {
          if (x < 0 || y < 0 || x >= W || y >= H) return;
          const idx = y * W + x;
          if (vis[idx] || !isBg(idx)) return;
          vis[idx] = 1;
          q[tl++] = idx;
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

        /* 1px 柔和边缘羽化，消除银边锯齿 */
        for (let y = 1; y < H - 1; y++) {
          for (let x = 1; x < W - 1; x++) {
            const idx = y * W + x;
            if (vis[idx]) continue;
            const o = idx * 4;
            const r = d[o], g = d[o + 1], b = d[o + 2];
            if (r >= 226 && g >= 226 && b >= 226) {
              if (vis[idx - 1] || vis[idx + 1] || vis[idx - W] || vis[idx + W]) {
                d[o + 3] = Math.min(d[o + 3], Math.round((255 - Math.min(r, g, b)) * 6.5));
              }
            }
          }
        }
        ctx.putImageData(imd, 0, 0);
        const out = cv.toDataURL('image/png');
        cutoutCache[src] = out;
        cb(out, true);
      } catch (_) {
        cb(src, false);
      }
    };
    img.onerror = () => cb(src, false);
    img.src = src;
  }

  function probeAutoImg() {
    if (autoSrc || autoProbing || autoFailed) return;
    autoProbing = true;
    const tryIdx = i => {
      if (i >= CANDIDATES.length) {
        autoProbing = false;
        autoFailed = true;
        renderAllFlips();
        return;
      }
      const url = CANDIDATES[i];
      const test = new Image();
      test.onload = () => {
        if (test.naturalWidth > 0) {
          autoSrc = url;
          autoProbing = false;
          renderAllFlips();
        } else tryIdx(i + 1);
      };
      test.onerror = () => tryIdx(i + 1);
      test.src = `${url}?t=${Date.now()}`;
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
    const p = P();
    const pg = document.getElementById('pager');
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
      p.save();
      p.rHome();
    } finally {
      syncing = false;
    }
  }

  function buildScreenHTML(it) {
    const p = P(), st = p.getSt(), esc = p.esc;
    const ch = p.gCh();
    const msgs = p.gCL(ch.id).filter(m => !m.sys && !m.recalled);
    const recent = msgs.slice(-2);
    const unread = +(st.unread?.chat || 0);
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const previewBb = m => {
      let tx = m.type === 'sticker' ? `[表情:${m.content}]` : m.type === 'voice' ? `[语音 ${m.duration || 3}"]` : m.type === 'image' ? '[图片]' : (m.content || '');
      return `<div class="pfp-bb ${m.role === 'user' ? 'me' : 'ai'}">${esc(tx)}</div>`;
    };
    const body = recent.length
      ? recent.map(previewBb).join('')
      : `<div class="pfp-bb ai">${esc(ch.mood ? `状态：${ch.mood}` : '点此进入聊天')}</div>`;
    const b = ensureCfg().box;
    const rot = it.rot ? `transform:rotate(${it.rot}deg);` : '';

    return `<div class="pfp-scr" style="left:${b.l}%;top:${b.t}%;width:${b.w}%;height:${b.h}%;border-radius:${b.r || 6}px;container-type:inline-size;${rot}">
      <div class="pfp-bar">
        <span class="pfp-name">${esc(ch.name)}</span>
        <span>${SIG_SVG}${hhmm}</span>
      </div>
      <div class="pfp-msgs">${body}</div>
      <div class="pfp-ft">
        <span>点此直达微聊</span>
        ${unread > 0 ? `<span class="pfp-dot">${unread > 99 ? '99' : unread}</span>` : `<span style="opacity:.6;">↗</span>`}
      </div>
      <div class="pfp-glint"></div>
    </div>`;
  }

  function renderFlipEl(el, it) {
    const cfg = ensureCfg();
    const p = P(); if (!cfg || !p) return;
    el.classList.add('pink-flip-tile');
    const inner = el.querySelector('.cv-inner');
    if (!inner) return;

    const rawSrc = cfg.customImg || autoSrc;
    if (!rawSrc) {
      probeAutoImg();
      inner.innerHTML = `<div class="pfp-empty gl">
        ${PHONE_ICO}
        <b style="font-size:11px;">3D 翻盖机组件</b>
        <span class="hint" style="font-size:9px;">上传 flipphone.png<br/>或在「布置 → 编辑」选图</span>
      </div>`;
      return;
    }

    const useCut = cfg.cutout && !!cutoutCache[rawSrc];
    const dispSrc = useCut ? cutoutCache[rawSrc] : rawSrc;
    const rot = it.rot ? `transform:rotate(${it.rot}deg);` : '';
    inner.innerHTML = `<div class="pfp-wrap">
      <div class="pfp-stage" data-pfps="${p.esc(it.id)}" style="${rot}">
        <img class="pfp-img ${useCut ? '' : 'pfp-raw'}" src="${p.esc(dispSrc)}" alt="" draggable="false"/>
        ${buildScreenHTML(it)}
      </div>
    </div>`;

    if (cfg.cutout && !cutoutCache[rawSrc]) {
      makeCutout(rawSrc, (out, ok) => {
        if (!ok || !out || out === rawSrc) return;
        const imgEl = inner.querySelector('.pfp-img');
        if (imgEl) {
          imgEl.src = out;
          imgEl.classList.remove('pfp-raw');
        }
      });
    }

    if (el.classList.contains('sel') && document.getElementById('v-home')?.classList.contains('is-ed')) {
      const nm = document.getElementById('sel-nm');
      const edBtn = document.getElementById('sb-ed');
      const dlBtn = document.getElementById('sb-dl');
      if (nm) nm.textContent = `翻盖机 ${it.w}×${it.h}`;
      if (edBtn) edBtn.classList.remove('hidden');
      if (dlBtn) dlBtn.textContent = '删除';
    }
  }

  function renderAllFlips() {
    if (rendering) return;
    const p = P(), pg = document.getElementById('pager');
    if (!p || !pg) return;
    const st = p.getSt();
    if (!st?.grid?.items) return;
    rendering = true;
    try {
      st.grid.items.filter(x => x.type === 'flip').forEach(it => {
        const el = pg.querySelector(`.cv-it[data-cid="${CSS.escape(it.id)}"]`);
        if (el) renderFlipEl(el, it);
      });
    } finally {
      rendering = false;
    }
  }

  /* 打开翻盖机编辑与屏幕位置微调弹窗 */
  function openFlipEdit(it) {
    const p = P(), esc = p.esc, cfg = ensureCfg(), b = cfg.box;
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

    const syncLive = () => { p.save(); renderAllFlips(); };
    document.getElementById('pfp-pick').onclick = () => p.pImg(760, u => {
      cfg.customImg = u; delete cutoutCache[u]; syncLive(); p.toast('已更换翻盖机皮肤');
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
    document.getElementById('pfp-ok').onclick = () => { p.save(); p.cM(); renderAllFlips(); };
  }

  /* 轻柔 3D 倾斜交互 + 按下直达当前男主聊天室 */
  document.addEventListener('pointermove', e => {
    const tile = e.target?.closest?.('#pager .pink-flip-tile');
    if (!tile || document.getElementById('v-home')?.classList.contains('is-ed')) return;
    const stage = tile.querySelector('.pfp-stage'); if (!stage) return;
    const r = tile.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    stage.style.transform = `rotateY(${(dx * 7).toFixed(2)}deg) rotateX(${(-dy * 6).toFixed(2)}deg)`;
  }, { passive: true });

  document.addEventListener('pointerout', e => {
    const tile = e.target?.closest?.('#pager .pink-flip-tile');
    if (!tile) return;
    const stage = tile.querySelector('.pfp-stage');
    if (stage) stage.style.transform = '';
  }, { passive: true });

  document.addEventListener('click', e => {
    const p = P(); if (!p) return;

    /* 点翻盖机 -> 直接进入当前男主的聊天室 */
    const tile = e.target?.closest?.('#pager .pink-flip-tile');
    if (tile && !document.getElementById('v-home')?.classList.contains('is-ed')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const stage = tile.querySelector('.pfp-stage');
      if (stage) { stage.classList.add('pfp-press'); setTimeout(() => stage.classList.remove('pfp-press'), 180); }
      const ch = p.gCh();
      setTimeout(() => { if (ch) p.opRm(ch.id); else p.goV('chat'); }, 150);
      return;
    }

    /* 布置模式下点「编辑」 */
    if (e.target?.closest?.('#sb-ed')) {
      const selEl = document.querySelector('#pager .cv-it.sel.pink-flip-tile');
      if (selEl) {
        const it = p.getSt().grid.items.find(x => x.id === selEl.dataset.cid);
        if (it) { e.stopImmediatePropagation(); e.preventDefault(); openFlipEdit(it); }
      }
      return;
    }

    /* 布置模式下点「删除」记住不再自动补回 */
    if (e.target?.closest?.('#sb-dl')) {
      const selEl = document.querySelector('#pager .cv-it.sel.pink-flip-tile');
      if (selEl) {
        p.getSt().flipDismissed = true;
        p.save();
      }
      return;
    }

    /* 在「+组件」弹窗里加入 3D 翻盖机组件入口 */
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

  /* 监听桌面重绘，即时刷新翻盖机画面与最新消息 */
  const pgEl = document.getElementById('pager');
  if (pgEl) {
    new MutationObserver(() => {
      ensureDefaultFlipTile();
      renderAllFlips();
    }).observe(pgEl, { childList: true, subtree: true });
  }

  /* 每 15 秒刷新一次小屏幕上的时间与未读消息 */
  setInterval(() => {
    if (document.getElementById('v-home')?.classList.contains('on')) renderAllFlips();
  }, 15000);

  setTimeout(() => { ensureDefaultFlipTile(); renderAllFlips(); }, 260);
  setTimeout(() => { ensureDefaultFlipTile(); renderAllFlips(); }, 950);
})();
