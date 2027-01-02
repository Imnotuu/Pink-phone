(() => {
  'use strict';
  if (window.__PINK_CALENDAR_LOADED__) return;
  window.__PINK_CALENDAR_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.cal2-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}
.cal2-ym{font-family:var(--mn);font-size:15px;font-weight:600;letter-spacing:.04em;}
.cal2-wk{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:9.5px;color:var(--m);margin-bottom:6px;font-weight:600;}
.cal2-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;}
.cal2-d{min-height:46px;border-radius:12px;padding:3px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-family:var(--mn);font-size:12.5px;cursor:pointer;border:1px solid transparent;overflow:hidden;min-width:0;}
.cal2-d.dim{opacity:.28;pointer-events:none;}
.cal2-d.td{border-color:var(--dk);font-weight:700;}
.cal2-d.sel{background:var(--dk);color:#fff;}
.cal2-f{font-family:var(--ui);font-size:8px;line-height:1.1;color:var(--dk);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;}
.cal2-d.sel .cal2-f{color:rgba(255,255,255,.92);}
.cal2-dot{width:4px;height:4px;border-radius:50%;background:var(--dk);flex-shrink:0;}
.cal2-d.sel .cal2-dot{background:#fff;}
.cal2-sch{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:13px;background:rgba(var(--ui-rgb),.58);border:1px solid rgba(255,255,255,.88);margin-top:7px;font-size:12.5px;}
.cal2-sdot{width:6px;height:6px;border-radius:50%;background:var(--dk);flex-shrink:0;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const CAL_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v3M16 3v3M3.5 10h17"/></svg>`;

  /* 固定公历节日 */
  const SOLAR_FEST = {
    '01-01': '元旦', '02-14': '情人节', '03-08': '妇女节', '03-12': '植树节',
    '04-01': '愚人节', '05-01': '劳动节', '05-04': '青年节', '05-20': '520',
    '06-01': '儿童节', '09-10': '教师节', '10-01': '国庆节', '10-31': '万圣夜',
    '12-24': '平安夜', '12-25': '圣诞节'
  };
  /* 2025-2028 农历与节气常用节日 */
  const LUNAR_FEST = {
    '2025-01-28': '除夕', '2025-01-29': '春节', '2025-02-12': '元宵', '2025-04-04': '清明',
    '2025-05-31': '端午', '2025-08-29': '七夕', '2025-10-06': '中秋', '2025-10-29': '重阳',
    '2026-02-16': '除夕', '2026-02-17': '春节', '2026-03-03': '元宵', '2026-04-05': '清明',
    '2026-06-19': '端午', '2026-08-19': '七夕', '2026-09-25': '中秋', '2026-10-18': '重阳',
    '2027-02-05': '除夕', '2027-02-06': '春节', '2027-02-20': '元宵', '2027-04-05': '清明',
    '2027-06-09': '端午', '2027-08-08': '七夕', '2027-09-15': '中秋', '2027-10-08': '重阳',
    '2028-01-25': '除夕', '2028-01-26': '春节', '2028-02-09': '元宵', '2028-04-04': '清明',
    '2028-05-28': '端午', '2028-08-26': '七夕', '2028-10-03': '中秋', '2028-10-26': '重阳'
  };

  const pad2 = n => String(n).padStart(2, '0');
  const getFest = ds => LUNAR_FEST[ds] || SOLAR_FEST[ds.slice(5)] || '';

  const now = new Date();
  let curY = now.getFullYear(), curM = now.getMonth(), selDate = `${curY}-${pad2(curM + 1)}-${pad2(now.getDate())}`, built = false;

  /* 把桌面原来的 a_pr（经期/纪念）图标改名为纯净「日历」 */
  function patchHomeTile() {
    document.querySelectorAll('#pager [data-cid="a_pr"]').forEach(tile => {
      const sp = tile.querySelector('.cv-app span');
      const box = tile.querySelector('.a-box');
      if (sp && sp.textContent !== '日历') sp.textContent = '日历';
      if (box && !box.dataset.calIco) { box.dataset.calIco = '1'; box.innerHTML = CAL_SVG; }
      if (tile.classList.contains('sel') && document.getElementById('v-home')?.classList.contains('is-ed')) {
        const nm = document.getElementById('sel-nm');
        if (nm) nm.textContent = '日历';
      }
    });
    const ra = document.querySelector('#mb [data-ra="pr"]');
    if (ra) ra.textContent = '+ 日历';
  }

  function buildShell() {
    const v = document.getElementById('v-pr'); if (!v || built) return;
    built = true;
    v.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="cal2-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t">日历</div><span class="top-s">只管节日与每日日程</span></div>
        <button type="button" class="btn sm" id="cal2-td">今天</button>
      </div>
      <div class="scy"><div class="pad" id="cal2-pd"></div></div>
    `;
    v.querySelector('#cal2-bk').onclick = () => P()?.goV('home');
    v.querySelector('#cal2-td').onclick = () => {
      const d = new Date();
      curY = d.getFullYear(); curM = d.getMonth();
      selDate = `${curY}-${pad2(curM + 1)}-${pad2(d.getDate())}`;
      render();
    };
  }

  function render() {
    const v = document.getElementById('v-pr'), p = P(); if (!v || !p || !built) return;
    const st = p.getSt(), esc = p.esc;
    if (!st.calendarSchedules || typeof st.calendarSchedules !== 'object') st.calendarSchedules = {};

    const n = new Date();
    const todayIso = `${n.getFullYear()}-${pad2(n.getMonth() + 1)}-${pad2(n.getDate())}`;
    const first = new Date(curY, curM, 1), startW = first.getDay(), daysIn = new Date(curY, curM + 1, 0).getDate();

    let cells = '';
    for (let i = 0; i < startW; i++) cells += `<div class="cal2-d dim"></div>`;
    for (let d = 1; d <= daysIn; d++) {
      const ds = `${curY}-${pad2(curM + 1)}-${pad2(d)}`;
      const fest = getFest(ds);
      const has = (st.calendarSchedules[ds] || []).length > 0;
      cells += `<div class="cal2-d ${ds === todayIso ? 'td' : ''} ${ds === selDate ? 'sel' : ''}" data-cd="${ds}">
        <span>${d}</span>
        ${fest ? `<span class="cal2-f">${esc(fest)}</span>` : (has ? '<i class="cal2-dot"></i>' : '')}
      </div>`;
    }

    const festSel = getFest(selDate);
    const list = st.calendarSchedules[selDate] || [];
    const pd = v.querySelector('#cal2-pd');
    pd.innerHTML = `
      <div class="card gl">
        <div class="cal2-hd">
          <button type="button" class="btn sq" id="cal2-prev">&#9664;&#xFE0E;</button>
          <span class="cal2-ym">${curY} . ${pad2(curM + 1)}</span>
          <button type="button" class="btn sq" id="cal2-next">&#9654;&#xFE0E;</button>
        </div>
        <div class="cal2-wk"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
        <div class="cal2-g">${cells}</div>
      </div>
      <div class="card gl">
        <div class="row" style="margin-bottom:4px;">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <b style="font-size:13px;">${esc(selDate)}${selDate === todayIso ? ' · 今天' : ''}</b>
            ${festSel ? `<span class="tg dk">${esc(festSel)}</span>` : ''}
          </div>
          <button type="button" class="btn sm dk" id="cal2-add">+ 记日程</button>
        </div>
        ${list.map(x => `<div class="cal2-sch"><span class="cal2-sdot"></span><span class="f1">${esc(x.text)}</span><button type="button" class="btn sm dg" style="padding:2px 8px;font-size:10px;" data-csd="${esc(x.id)}">删</button></div>`).join('') || `<div class="hint" style="padding:12px 0;text-align:center;">这一天暂时没有安排，点右上「+ 记日程」</div>`}
      </div>
    `;

    pd.querySelector('#cal2-prev').onclick = () => { if (--curM < 0) { curM = 11; curY--; } render(); };
    pd.querySelector('#cal2-next').onclick = () => { if (++curM > 11) { curM = 0; curY++; } render(); };
    pd.querySelectorAll('[data-cd]').forEach(el => el.onclick = () => { selDate = el.dataset.cd; render(); });
    pd.querySelectorAll('[data-csd]').forEach(b => b.onclick = () => {
      st.calendarSchedules[selDate] = (st.calendarSchedules[selDate] || []).filter(x => x.id !== b.dataset.csd);
      p.save(); render();
    });
    pd.querySelector('#cal2-add').onclick = () => {
      p.ask(`添加日程 · ${selDate}`, '例如：下午背单词 / 去拿快递', '', val => {
        if (!Array.isArray(st.calendarSchedules[selDate])) st.calendarSchedules[selDate] = [];
        st.calendarSchedules[selDate].push({ id: p.uid('sch'), text: val });
        p.save(); render(); p.toast('日程已保存');
      });
    };
  }

  const vPr = document.getElementById('v-pr');
  if (vPr) {
    new MutationObserver(() => { if (vPr.classList.contains('on')) { buildShell(); render(); } })
      .observe(vPr, { attributes: true, attributeFilter: ['class'] });
  }
  const pgEl = document.getElementById('pager');
  if (pgEl) new MutationObserver(() => setTimeout(patchHomeTile, 0)).observe(pgEl, { childList: true, subtree: true });
  document.addEventListener('click', e => { if (e.target?.closest?.('#b-add-it')) setTimeout(patchHomeTile, 40); });
  setTimeout(patchHomeTile, 120); setTimeout(patchHomeTile, 600);
})();
