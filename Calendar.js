(() => {
  'use strict';
  if (window.__PINK_CALENDAR_LOADED__) return;
  window.__PINK_CALENDAR_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.cal2-wrap{border-radius:20px;padding:12px 11px;display:flex;flex-direction:column;min-width:0;touch-action:pan-y;}
.cal2-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}
.cal2-ym{font-family:var(--mn);font-size:15px;font-weight:600;letter-spacing:.04em;}
.cal2-wk{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:9.5px;color:var(--m);margin-bottom:6px;font-weight:600;}
.cal2-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;}
.cal2-d{border-radius:12px;padding:4px 2px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;font-family:var(--mn);cursor:pointer;border:1px solid transparent;overflow:hidden;min-width:0;}
.cal2-d.dim{opacity:.26;pointer-events:none;}
.cal2-d.td{border-color:var(--dk);font-weight:700;}
.cal2-d.sel{background:var(--dk);color:#fff;}
.cal2-num{line-height:1.15;}
.cal2-fest{font-family:var(--ui);font-size:8px;line-height:1.1;color:var(--dk);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;}
.cal2-d.sel .cal2-fest{color:rgba(255,255,255,.92);}
.cal2-memo{font-family:var(--ui);font-size:7.5px;color:var(--ink2);background:rgba(var(--ui-rgb),.76);border-radius:4px;padding:1px 3px;max-width:96%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.cal2-d.sel .cal2-memo{background:rgba(255,255,255,.22);color:#fff;}
.cal2-dot{width:4px;height:4px;border-radius:50%;background:var(--dk);flex-shrink:0;margin-top:1px;}
.cal2-d.sel .cal2-dot{background:#fff;}
.cal2-sheet{position:absolute;left:12px;right:12px;bottom:calc(12px + var(--sb));z-index:20;border-radius:20px;padding:13px 14px;transform:translateY(140%);transition:transform .26s cubic-bezier(.22,.88,.32,1);max-height:48%;display:flex;flex-direction:column;gap:8px;}
.cal2-sheet.open{transform:translateY(0);}
.cal2-slist{overflow-y:auto;display:flex;flex-direction:column;gap:6px;max-height:165px;}
.cal2-slist::-webkit-scrollbar{width:0;}
.cal2-sch{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:rgba(var(--ui-rgb),.68);border:1px solid rgba(255,255,255,.9);font-size:12px;}
.cal2-sdot{width:6px;height:6px;border-radius:50%;background:var(--dk);flex-shrink:0;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const CAL_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v3M16 3v3M3.5 10h17"/></svg>`;
  const SOLAR_FEST = { '01-01': '元旦', '02-14': '情人节', '03-08': '妇女节', '03-12': '植树节', '04-01': '愚人节', '05-01': '劳动节', '05-04': '青年节', '05-20': '520', '06-01': '儿童节', '09-10': '教师节', '10-01': '国庆节', '10-31': '万圣夜', '12-24': '平安夜', '12-25': '圣诞节' };
  const LUNAR_FEST = { '2025-01-28': '除夕', '2025-01-29': '春节', '2025-02-12': '元宵', '2025-04-04': '清明', '2025-05-31': '端午', '2025-08-29': '七夕', '2025-10-06': '中秋', '2025-10-29': '重阳', '2026-02-16': '除夕', '2026-02-17': '春节', '2026-03-03': '元宵', '2026-04-05': '清明', '2026-06-19': '端午', '2026-08-19': '七夕', '2026-09-25': '中秋', '2026-10-18': '重阳', '2027-02-05': '除夕', '2027-02-06': '春节', '2027-02-20': '元宵', '2027-04-05': '清明', '2027-06-09': '端午', '2027-08-08': '七夕', '2027-09-15': '中秋', '2027-10-08': '重阳', '2028-01-25': '除夕', '2028-01-26': '春节', '2028-02-09': '元宵', '2028-04-04': '清明', '2028-05-28': '端午', '2028-08-26': '七夕', '2028-10-03': '中秋', '2028-10-26': '重阳' };
  const pad2 = n => String(n).padStart(2, '0');
  const getFest = ds => LUNAR_FEST[ds] || SOLAR_FEST[ds.slice(5)] || '';

  const now = new Date();
  let curY = now.getFullYear(), curM = now.getMonth(), openDate = null, built = false, pinching = false;

  function patchHomeTile() {
    document.querySelectorAll('#pager [data-cid="a_pr"]').forEach(tile => {
      const sp = tile.querySelector('.cv-app span'), box = tile.querySelector('.a-box');
      if (sp && sp.textContent !== '日历') sp.textContent = '日历';
      if (box && box.dataset.calIco !== '1') { box.dataset.calIco = '1'; box.innerHTML = CAL_SVG; }
      if (tile.classList.contains('sel') && document.getElementById('v-home')?.classList.contains('is-ed')) {
        const nm = document.getElementById('sel-nm'); if (nm && nm.textContent !== '日历') nm.textContent = '日历';
      }
    });
    const ra = document.querySelector('#mb [data-ra="pr"]'); if (ra && ra.textContent !== '+ 日历') ra.textContent = '+ 日历';
  }

  function buildShell() {
    const v = document.getElementById('v-pr'); if (!v || built) return;
    built = true;
    v.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="cal2-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t">日历</div><span class="top-s" id="cal2-sb">双指捏合缩放 · 点日期看事项</span></div>
        <button type="button" class="btn sm" id="cal2-td">今天</button>
      </div>
      <div class="scy"><div class="pad" id="cal2-pd"></div></div>
      <div class="cal2-sheet gh" id="cal2-sheet"></div>
    `;
    v.querySelector('#cal2-bk').onclick = () => P()?.goV('home');
    v.querySelector('#cal2-td').onclick = () => {
      const d = new Date();
      curY = d.getFullYear(); curM = d.getMonth();
      openDate = `${curY}-${pad2(curM + 1)}-${pad2(d.getDate())}`;
      render();
    };
  }

  function renderSheet() {
    const v = document.getElementById('v-pr'), p = P(); if (!v || !p || !built) return;
    const sh = v.querySelector('#cal2-sheet'); if (!sh) return;
    if (!openDate) { sh.classList.remove('open'); return; }
    const st = p.getSt(), esc = p.esc;
    const n = new Date(), todayIso = `${n.getFullYear()}-${pad2(n.getMonth() + 1)}-${pad2(n.getDate())}`;
    const fest = getFest(openDate);
    const list = st.calendarSchedules?.[openDate] || [];

    sh.innerHTML = `
      <div class="row">
        <div style="display:flex;align-items:center;gap:6px;min-width:0;">
          <b style="font-size:13.5px;">${esc(openDate)}${openDate === todayIso ? ' · 今天' : ''}</b>
          ${fest ? `<span class="tg dk">${esc(fest)}</span>` : ''}
        </div>
        <div style="display:flex;gap:5px;align-items:center;">
          <button type="button" class="btn sm dk" id="cal2-add">+ 记事项</button>
          <button type="button" class="btn sq" id="cal2-shx" style="width:26px;height:26px;">×</button>
        </div>
      </div>
      <div class="cal2-slist">
        ${list.map(x => `<div class="cal2-sch"><span class="cal2-sdot"></span><span class="f1">${esc(x.text)}</span><button type="button" class="btn sm dg" style="padding:2px 8px;font-size:10px;" data-csd="${esc(x.id)}">删</button></div>`).join('') || `<div class="hint" style="text-align:center;padding:12px 0;">这一天还没有具体事项</div>`}
      </div>
    `;
    sh.classList.add('open');
    sh.querySelector('#cal2-shx').onclick = () => { openDate = null; render(); };
    sh.querySelectorAll('[data-csd]').forEach(b => b.onclick = () => {
      st.calendarSchedules[openDate] = (st.calendarSchedules[openDate] || []).filter(x => x.id !== b.dataset.csd);
      p.save(); render();
    });
    sh.querySelector('#cal2-add').onclick = () => {
      p.ask(`记事项 · ${openDate}`, '写下这一天的具体安排…', '', val => {
        if (!Array.isArray(st.calendarSchedules[openDate])) st.calendarSchedules[openDate] = [];
        st.calendarSchedules[openDate].push({ id: p.uid('sch'), text: val });
        p.save(); render(); p.toast('已记入日历');
      });
    };
  }

  function render() {
    const v = document.getElementById('v-pr'), p = P(); if (!v || !p || !built) return;
    const st = p.getSt(), esc = p.esc;
    if (!st.calendarSchedules || typeof st.calendarSchedules !== 'object') st.calendarSchedules = {};
    if (!st.calendarCellH) st.calendarCellH = 54;
    let cellH = Math.max(36, Math.min(92, +st.calendarCellH || 54));

    const n = new Date(), todayIso = `${n.getFullYear()}-${pad2(n.getMonth() + 1)}-${pad2(n.getDate())}`;
    const first = new Date(curY, curM, 1), sw = first.getDay(), days = new Date(curY, curM + 1, 0).getDate();
    const showMemo = cellH >= 64, numSz = Math.round(11 + (cellH - 38) * .11);

    let cells = '';
    for (let i = 0; i < sw; i++) cells += `<div class="cal2-d dim" style="height:${cellH}px;"></div>`;
    for (let d = 1; d <= days; d++) {
      const ds = `${curY}-${pad2(curM + 1)}-${pad2(d)}`;
      const fest = getFest(ds), arr = st.calendarSchedules[ds] || [];
      cells += `<div class="cal2-d ${ds === todayIso ? 'td' : ''} ${ds === openDate ? 'sel' : ''}" data-cd="${ds}" style="height:${cellH}px;">
        <span class="cal2-num" style="font-size:${numSz}px;">${d}</span>
        ${fest ? `<span class="cal2-fest">${esc(fest)}</span>` : ''}
        ${arr.length ? (showMemo ? `<span class="cal2-memo">${esc(arr[0].text)}</span>` : '<i class="cal2-dot"></i>') : ''}
      </div>`;
    }

    const sb = v.querySelector('#cal2-sb');
    if (sb) sb.textContent = `缩放 ${Math.round((cellH / 54) * 100)}% · 双指捏合调大小 · 点日期看事项`;
    const pd = v.querySelector('#cal2-pd');
    pd.innerHTML = `
      <div class="cal2-wrap gl" id="cal2-wrap">
        <div class="cal2-hd">
          <button type="button" class="btn sq" id="cal2-prev">&#9664;&#xFE0E;</button>
          <span class="cal2-ym">${curY} . ${pad2(curM + 1)}</span>
          <button type="button" class="btn sq" id="cal2-next">&#9654;&#xFE0E;</button>
        </div>
        <div class="cal2-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
        <div class="cal2-g" id="cal2-g">${cells}</div>
      </div>
    `;

    pd.querySelector('#cal2-prev').onclick = () => { if (--curM < 0) { curM = 11; curY--; } openDate = null; render(); };
    pd.querySelector('#cal2-next').onclick = () => { if (++curM > 11) { curM = 0; curY++; } openDate = null; render(); };

    const wrap = pd.querySelector('#cal2-wrap');
    let pDist = 0, pStartH = cellH;
    const dist2 = ts => Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY);
    wrap.addEventListener('touchstart', e => {
      if (e.touches.length === 2) { pinching = true; pDist = dist2(e.touches); pStartH = cellH; }
    }, { passive: true });
    wrap.addEventListener('touchmove', e => {
      if (!pinching || e.touches.length !== 2) return;
      e.preventDefault();
      cellH = Math.max(36, Math.min(92, Math.round(pStartH * (dist2(e.touches) / Math.max(20, pDist)))));
      const ns = Math.round(11 + (cellH - 38) * .11);
      if (sb) sb.textContent = `缩放 ${Math.round((cellH / 54) * 100)}%`;
      pd.querySelectorAll('#cal2-g .cal2-d').forEach(el => {
        el.style.height = cellH + 'px';
        const nm = el.querySelector('.cal2-num'); if (nm) nm.style.fontSize = ns + 'px';
      });
    }, { passive: false });
    wrap.addEventListener('touchend', e => {
      if (pinching && e.touches.length < 2) {
        pinching = false; st.calendarCellH = cellH; p.save(); render();
      }
    });

    pd.querySelectorAll('[data-cd]').forEach(el => el.onclick = () => {
      if (pinching) return;
      const ds = el.dataset.cd; openDate = (openDate === ds ? null : ds); render();
    });
    renderSheet();
  }

  const vPr = document.getElementById('v-pr');
  if (vPr) {
    new MutationObserver(() => {
      if (vPr.classList.contains('on')) { openDate = null; buildShell(); render(); }
    }).observe(vPr, { attributes: true, attributeFilter: ['class'] });
  }

  /* 彻底移除 #pager MutationObserver，改由统一渲染钩子触发，告别对冲闪动 */
  window.__Y1_CAL_PATCH__ = patchHomeTile;
  const attach = () => {
    const p = P();
    if (p?.onHomeRender) { p.onHomeRender(patchHomeTile); patchHomeTile(); return true; }
    return false;
  };
  if (!attach()) {
    setTimeout(patchHomeTile, 160);
    setTimeout(patchHomeTile, 900);
  }
  document.addEventListener('click', e => { if (e.target?.closest?.('#b-add-it')) setTimeout(patchHomeTile, 40); });
})();
