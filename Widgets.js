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
  padding:4.5% 5.5%;line-height:1.2;pointer-events:none;
  background:linear-gradient(180deg,rgba(232,234,239,.9) 0%,rgba(222,224,231,.95) 100%);
  box-shadow:inset 0 1px 4px rgba(42,44,54,.14);
}
.pfp-glint{
  position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:linear-gradient(132deg,rgba(255,255,255,.42) 0%,rgba(255,255,255,.06) 44%,transparent 62%,rgba(255,255,255,.14) 100%);
}
.pfp-bar{
  position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:2px;
  font-family:var(--mn);font-size:clamp(6px,2cqi,8.5px);color:#5a5c66;letter-spacing:.01em;
  border-bottom:1px solid rgba(36,36,44,.08);padding-bottom:1.5px;flex-shrink:0;
}
.pfp-name{
  font-family:var(--ui);font-weight:600;color:#232428;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:58%;
}
.pfp-msgs{
  position:relative;z-index:2;flex:1;min-height:0;
  display:flex;flex-direction:column;justify-content:flex-end;gap:2px;
  padding:2px 0;overflow:hidden;
}
.pfp-bb{
  max-width:94%;padding:2px 4.5px;border-radius:5px;
  font-family:var(--sf);font-size:clamp(6.8px,2.15cqi,9px);line-height:1.22;
  word-break:break-word;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;
  box-shadow:0 1px 2px rgba(0,0,0,.04);
}
.pfp-bb.ai{align-self:flex-start;background:rgba(255,255,255,.92);color:#232428;border-top-left-radius:2px;}
.pfp-bb.me{align-self:flex-end;background:rgba(50,52,58,.86);color:#fff;border-top-right-radius:2px;}
.pfp-ft{
  position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;
  font-size:clamp(5.6px,1.75cqi,7.5px);color:#757782;flex-shrink:0;padding-top:1.5px;
  border-top:1px solid rgba(36,36,44,.06);white-space:nowrap;
}
.pfp-dot{
  display:inline-flex;align-items:center;justify-content:center;
  min-width:11px;height:11px;padding:0 3px;border-radius:99px;
  background:#2e2f34;color:#fff;font-family:var(--mn);font-size:6.5px;font-weight:700;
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
  const CANDIDATES = ['flipphone.PNG', 'flipphone.png', 'flipphone.jpg', 'flipphone.JPG', 'flipphone.jpeg'];
  const CACHE_KEY = 'flip_cutout_cache_v1';
  const SIG_SVG = `<svg width="8" height="6" viewBox="0 0 12 9" fill="currentColor" style="opacity:.6;vertical-align:-0.5px;margin-right:1.5px;"><rect x="0" y="6" width="2" height="3" rx=".5"/><rect x="3.2" y="4" width="2" height="5" rx=".5"/><rect x="6.4" y="2" width="2" height="7" rx=".5"/><rect x="9.6" y="0" width="2" height="9" rx=".5"/></svg>`;
  const PHONE_ICO = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3.5"/><line x1="6" y1="11.5" x2="18" y2="11.5"/><rect x="8.2" y="4.8" width="7.6" height="4.8" rx="1"/><circle cx="12" cy="15.2" r="1.6"/></svg>`;

  const openDB = () => new Promise((rs, rj) => {
    const r = indexedDB.open('PinkMiniPhoneDB', 2);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
      if (!d.objectStoreNames.contains('audio')) d.createObjectStore('audio');
    };
    r.onsuccess = () => rs(r.result);
    r.onerror = () => rj(r.error);
  });
  const idbGet = async k => {
    try {
      const d = await openDB();
      return await new Promise(rs => {
        const q = d.transaction('kv', 'readonly').objectStore('kv').get(k);
        q.onsuccess = () => rs(q.result || null);
        q.onerror = () => rs(null);
      });
    } catch (_) { return null; }
  };
  const idbSet = async (k, v) => {
    try {
      const d = await openDB();
      d.transaction('kv', 'readwrite').objectStore('kv').put(v, k);
    } catch (_) {}
  };

  let cachedKey = '', cachedCutout = '', rawReadyUrl = '', loadingImg = false, loadFailed = false, idbChecked = false;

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

  const getSrcKey = cfg => cfg?.customImg
    ? `custom_${cfg.customImg.length}_${cfg.customImg.slice(-20)}`
    : 'repo_flipphone';

  /* 直接在已加载完成的 Image 上抠图，不再重复下载第 2 遍 */
  function cutoutFromImg(img) {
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
    return cv.toDataURL('image/png');
  }

  function loadAndCacheCutout(src, key) {
    if (loadingImg) return;
    loadingImg = true; loadFailed = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const tm = setTimeout(() => {
      if (loadingImg && !rawReadyUrl) {
        loadingImg = false; loadFailed = true;
        refreshFlipsInPlace();
      }
    }, 9000);
    img.onload = () => {
      clearTimeout(tm);
      rawReadyUrl = src;
      try {
        const out = cutoutFromImg(img);
        cachedKey = key; cachedCutout = out;
        idbSet(CACHE_KEY, { key, data: out });
      } catch (_) {}
      loadingImg = false;
      refreshFlipsInPlace();
    };
    img.onerror = () => {
      clearTimeout(tm);
      loadingImg = false; loadFailed = true;
      refreshFlipsInPlace();
    };
    img.src = src;
  }

  function startResolveImage() {
    const cfg = ensureCfg(); if (!cfg || loadingImg) return;
    const key = getSrcKey(cfg);

    if (cachedCutout && cachedKey === key) return;

    if (!idbChecked) {
      idbChecked = true;
      idbGet(CACHE_KEY).then(saved => {
        if (saved?.key === key && saved?.data) {
          cachedKey = saved.key; cachedCutout = saved.data;
          refreshFlipsInPlace();
        } else {
          startResolveImage();
        }
      });
      return;
    }

    if (cfg.customImg) {
      loadAndCacheCutout(cfg.customImg, key);
      return;
    }
    if (rawReadyUrl || loadFailed) return;

    /* 只按顺序试仓库文件名，且直接复用同一个 Image 抠图存本地 */
    loadingImg = true;
    const tryIdx = i => {
      if (i >= CANDIDATES.length) {
        loadingImg = false; loadFailed = true;
        refreshFlipsInPlace();
        return;
      }
      const url = CANDIDATES[i];
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const tm = setTimeout(() => { img.onload = img.onerror = null; tryIdx(i + 1); }, 6500);
      img.onload = () => {
        clearTimeout(tm);
        if (img.naturalWidth <= 0) return tryIdx(i + 1);
        rawReadyUrl = url;
        try {
          const out = cutoutFromImg(img);
          cachedKey = key; cachedCutout = out;
          idbSet(CACHE_KEY, { key, data: out });
        } catch (_) {}
        loadingImg = false;
        refreshFlipsInPlace();
      };
      img.onerror = () => { clearTimeout(tm); tryIdx(i + 1); };
      img.src = url;
    };
    tryIdx(0);
  }

  function renderFlipHTML(it) {
    const p = P(), esc = p.esc, cfg = ensureCfg(), b = cfg.box;
    const key = getSrcKey(cfg);
    const hasCut = !!(cachedCutout && cachedKey === key);
    const useCut = !!(cfg.cutout && hasCut);
    const dispSrc = useCut ? cachedCutout : (cfg.customImg || rawReadyUrl || '');

    if (!dispSrc) {
      startResolveImage();
      return `<div class="pfp-empty gl">${PHONE_ICO}<b style="font-size:11px;">3D 翻盖机组件</b><span class="hint" style="font-size:9px;">${loadFailed ? '暂未读到图<br/>点「布置 → 编辑」选图' : '首次读取缓存中…'}</span></div>`;
    }
    if (cfg.cutout && !hasCut) startResolveImage();

    const st = p.getSt(), ch = p.gCh();
    const recent = p.gCL(ch.id).filter(m => !m.sys && !m.recalled).slice(-1);
    const unread = +(st.unread?.chat || 0);
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const body = recent.length
      ? recent.map(m => {
          const tx = m.type === 'sticker' ? `[表情:${m.content}]` : m.type === 'voice' ? `[语音 ${m.duration || 3}"]` : m.type === 'image' ? '[图片]' : (m.content || '');
          return `<div class="pfp-bb ${m.role === 'user' ? 'me' : 'ai'}">${esc(tx)}</div>`;
        }).join('')
      : `<div class="pfp-bb ai">${esc(ch.mood ? `状态：${ch.mood}` : '点此进入聊天')}</div>`;
    const rot = it.rot ? `transform:rotate(${it.rot}deg);` : '';

    return `<div class="pfp-wrap">
      <div class="pfp-stage" data-pfps="${esc(it.id)}" style="${rot}">
        <img class="pfp-img ${useCut ? '' : 'pfp-raw'}" src="${esc(dispSrc)}" alt="" draggable="false"/>
        <div class="pfp-scr" style="left:${b.l}%;top:${b.t}%;width:${b.w}%;height:${b.h}%;border-radius:${b.r || 6}px;container-type:inline-size;">
          <div class="pfp-bar">
            <span class="pfp-name">${esc(ch.name)}</span>
            <span>${SIG_SVG}${hhmm}</span>
          </div>
          <div class="pfp-msgs">${body}</div>
          <div class="pfp-ft">
            <span>直达微聊</span>
            ${unread > 0 ? `<span class="pfp-dot">${unread > 99 ? '99' : unread}</span>` : `<span style="opacity:.6;">↗</span>`}
          </div>
          <div class="pfp-glint"></div>
        </div>
      </div>
    </div>`;
  }

  function refreshFlipsInPlace() {
    const p = P(), pg = document.getElementById('pager');
    if (!p || !pg) return;
    p.getSt().grid.items.filter(x => x.type === 'flip').forEach(it => {
      const inner = pg.querySelector(`.cv-it[data-cid="${CSS.escape(it.id)}"] .cv-inner`);
      if (inner) inner.innerHTML = renderFlipHTML(it);
    });
  }

  function addFlipTile() {
    const p = P(), st = p.getSt();
    delete st.flipDismissed;
    let pg = 0, sp = null;
    for (let i = 0; i < st.grid.pageCount; i++) {
      sp = p.freeSpot ? p.freeSpot(i, 2, 3) : null;
      if (sp) { pg = i; break; }
    }
    if (!sp) { st.grid.pageCount++; pg = st.grid.pageCount - 1; sp = { col: 1, row: 1 }; }
    st.grid.items.push({ id: p.uid('flip'), type: 'flip', page: pg, col: sp.col, row: sp.row, w: 2, h: 3, rot: 0 });
    p.save(); p.rHome();
    setTimeout(() => {
      const pager = document.getElementById('pager');
      if (pager?.clientWidth) pager.scrollTo({ left: pg * pager.clientWidth, behavior: 'smooth' });
    }, 40);
  }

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

    const syncLive = () => { p.save(); refreshFlipsInPlace(); };
    document.getElementById('pfp-pick').onclick = () => p.pImg(560, u => {
      cfg.customImg = u; cachedKey = ''; cachedCutout = ''; loadFailed = false;
      idbSet(CACHE_KEY, null);
      syncLive(); startResolveImage(); p.toast('已更换翻盖机皮肤并缓存');
    });
    const ri = document.getElementById('pfp-rstimg');
    if (ri) ri.onclick = () => {
      cfg.customImg = ''; cachedKey = ''; cachedCutout = ''; rawReadyUrl = ''; loadFailed = false;
      idbSet(CACHE_KEY, null);
      syncLive(); startResolveImage(); p.cM(); openFlipEdit(it);
    };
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
    document.getElementById('pfp-def').onclick = () => { Object.assign(b, DEF_BOX); it.rot = 0; syncLive(); p.cM(); openFlipEdit(it); };
    document.getElementById('pfp-del').onclick = () => {
      const st = p.getSt();
      st.grid.items = st.grid.items.filter(x => x.id !== it.id);
      st.flipDismissed = true;
      p.save(); p.cM(); p.rHome();
    };
    document.getElementById('pfp-ok').onclick = () => { p.save(); p.cM(); refreshFlipsInPlace(); };
  }

  function register() {
    const p = P(); if (!p?.regWidget) return false;
    p.regWidget('flip', {
      cls: 'pink-flip-tile',
      libCard: { n: '3D 翻盖机', d: '直达当前男主聊天室' },
      render: renderFlipHTML,
      meta: it => ({ label: `翻盖机 ${it.w}×${it.h}`, canEdit: true, delText: '删除' }),
      onClick: (it, el) => {
        const stage = el?.querySelector('.pfp-stage');
        if (stage) { stage.classList.add('pfp-press'); setTimeout(() => stage.classList.remove('pfp-press'), 160); }
        const ch = p.gCh();
        setTimeout(() => { if (ch) p.opRm(ch.id); else p.goV('chat'); }, 130);
      },
      onEdit: openFlipEdit,
      onAdd: addFlipTile,
      onRemove: () => { p.getSt().flipDismissed = true; }
    });

    const st = p.getSt();
    startResolveImage();
    if (!st.flipDismissed && !st.grid.items.some(x => x.type === 'flip')) addFlipTile();
    else refreshFlipsInPlace();
    return true;
  }

  if (!register()) {
    const t = setInterval(() => { if (register()) clearInterval(t); }, 100);
    setTimeout(() => clearInterval(t), 5000);
  }

  setInterval(() => {
    if (document.getElementById('v-home')?.classList.contains('on')) refreshFlipsInPlace();
  }, 15000);
})();
