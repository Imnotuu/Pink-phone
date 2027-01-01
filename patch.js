(() => {
  'use strict';
  if (window.__PINK_LOADER_ON__) return;
  window.__PINK_LOADER_ON__ = true;

  /* 共用桌面图标防撞摆放器：保证「他」「ME」「游戏厅」永远各自占一格 */
  const POS_KEY = 'pink_extra_app_pos_v1';
  const loadPos = () => { try { return JSON.parse(localStorage.getItem(POS_KEY) || '{}') || {}; } catch (_) { return {}; } };
  const savePos = m => { try { localStorage.setItem(POS_KEY, JSON.stringify(m)); } catch (_) {} };
  const occOf = (bd, skipCls) => {
    const s = new Set();
    bd.querySelectorAll(':scope > .cv-it').forEach(el => {
      if (skipCls && el.classList.contains(skipCls)) return;
      const mc = (el.style.gridColumn || '').match(/(\d+)\s*\/\s*span\s*(\d+)/);
      const mr = (el.style.gridRow || '').match(/(\d+)\s*\/\s*span\s*(\d+)/);
      if (!mc || !mr) return;
      for (let r = +mr[1] - 1; r < +mr[1] - 1 + +mr[2]; r++) {
        for (let c = +mc[1] - 1; c < +mc[1] - 1 + +mc[2]; c++) s.add(`${c},${r}`);
      }
    });
    return s;
  };
  const findSlot = (id, skipCls) => {
    const posMap = loadPos();
    const saved = posMap[id];
    const bds = Array.from(document.querySelectorAll('#pager .board[data-bd]'));
    if (!bds.length) return null;
    if (saved && Number.isInteger(saved.page)) {
      const b = document.querySelector(`#pager .board[data-bd="${saved.page}"]`);
      if (b && !occOf(b, skipCls).has(`${saved.col},${saved.row}`)) return { ...saved, board: b };
    }
    bds.sort((a, b) => (+a.dataset.bd === 1 ? -1 : +b.dataset.bd === 1 ? 1 : +a.dataset.bd - +b.dataset.bd));
    for (const b of bds) {
      const occ = occOf(b, skipCls);
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 4; c++) {
          if (!occ.has(`${c},${r}`)) {
            const p = { page: +b.dataset.bd, col: c, row: r };
            posMap[id] = p; savePos(posMap);
            return { ...p, board: b };
          }
        }
      }
    }
    return null;
  };

  window.__PINK_HOME__ = {
    mountApp({ id, label, svg, cls, onOpen }) {
      const put = () => {
        const pg = document.getElementById('pager');
        if (!pg || !pg.querySelector('.board[data-bd]') || pg.querySelector('.' + cls)) return;
        const sl = findSlot(id, cls); if (!sl) return;
        const tile = document.createElement('div');
        tile.className = `cv-it ${cls}`;
        tile.dataset.cid = 'ext_' + id;
        tile.style.gridColumn = `${sl.col + 1} / span 1`;
        tile.style.gridRow = `${sl.row + 1} / span 1`;
        tile.innerHTML = `<div class="cv-inner"><div class="cv-app"><div class="a-box gh">${svg}</div><span>${label}</span></div></div>`;
        tile.onclick = e => {
          if (document.getElementById('v-home')?.classList.contains('is-ed')) return;
          e.stopPropagation(); onOpen();
        };
        tile.onpointerdown = e => {
          if (!document.getElementById('v-home')?.classList.contains('is-ed')) return;
          e.stopPropagation();
          const er = tile.getBoundingClientRect(), ox = e.clientX - er.left, oy = e.clientY - er.top;
          let g = null, mv = false, tgt = null; tile.setPointerCapture(e.pointerId);
          tile.onpointermove = ev => {
            if (!mv && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) > 6) {
              mv = true; g = tile.cloneNode(true); g.classList.add('cv-drag-ghost');
              g.style.width = er.width + 'px'; g.style.height = er.height + 'px';
              document.body.appendChild(g); tile.classList.add('dragging');
            }
            if (!mv) return;
            const gx = ev.clientX - ox, gy = ev.clientY - oy;
            g.style.left = gx + 'px'; g.style.top = gy + 'px';
            const br = sl.board.getBoundingClientRect(), cw = (br.width - 27) / 4, ch = (br.height - 45) / 6;
            const col = Math.max(0, Math.min(3, Math.round((gx - br.left) / (cw + 9))));
            const row = Math.max(0, Math.min(5, Math.round((gy - br.top) / (ch + 9))));
            tgt = occOf(sl.board, cls).has(`${col},${row}`) ? null : { col, row };
          };
          tile.onpointerup = () => {
            tile.onpointermove = null; g?.remove(); tile.classList.remove('dragging');
            if (mv && tgt) {
              const pm = loadPos(); pm[id] = { page: sl.page, col: tgt.col, row: tgt.row }; savePos(pm);
              tile.style.gridColumn = `${tgt.col + 1} / span 1`; tile.style.gridRow = `${tgt.row + 1} / span 1`;
              window.__PP__?.toast(`已移动「${label}」`);
            } else if (mv) window.__PP__?.toast('那个格子被占啦');
          };
        };
        sl.board.appendChild(tile);
      };
      const pgEl = document.getElementById('pager');
      if (pgEl) new MutationObserver(() => { if (!pgEl.querySelector('.' + cls)) setTimeout(put, 0); }).observe(pgEl, { childList: true });
      setTimeout(put, 120); setTimeout(put, 460); setTimeout(put, 1000);
    }
  };

  /* 顺序加载各独立小抽屉（某个文件暂缺也不会影响其他软件） */
  const MODS = ['He.js', 'Me.js', 'Link.js', 'Game.js', 'Wb.js'];
  const v = Date.now();
  const loadNext = i => {
    if (i >= MODS.length) return;
    const s = document.createElement('script');
    s.src = `${MODS[i]}?v=${v}`;
    s.onload = () => loadNext(i + 1);
    s.onerror = () => loadNext(i + 1);
    document.body.appendChild(s);
  };
  loadNext(0);
})();
