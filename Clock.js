(() => {
  'use strict';
  if (window.__PINK_CLOCK_LOADED__) return;
  window.__PINK_CLOCK_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#v-clock .ck-pad{flex:1;min-height:0;overflow-y:auto;padding:10px 14px 16px;display:flex;flex-direction:column;gap:10px;}
#v-clock .ck-pad::-webkit-scrollbar{width:0;}
.ck-hero{border-radius:22px;padding:14px;display:flex;align-items:center;gap:14px;}
.ck-dial{width:84px;height:84px;border-radius:50%;flex-shrink:0;position:relative;display:flex;align-items:center;justify-content:center;background:rgba(var(--ui-rgb),.58);border:1px solid rgba(255,255,255,.86);box-shadow:var(--ss);}
.ck-big{font-family:var(--mn);font-size:31px;font-weight:300;letter-spacing:-1px;line-height:1.05;color:var(--ink);font-variant-numeric:tabular-nums;}
.ck-sec{font-size:13.5px;color:var(--m);margin-left:3px;}
.ck-shift{border-radius:18px;padding:10px 13px;}
.ck-city{border-radius:18px;padding:11px 13px;display:flex;align-items:center;gap:10px;}
.ck-dn{width:28px;height:28px;border-radius:10px;background:rgba(var(--ui-rgb),.66);border:1px solid rgba(255,255,255,.86);display:flex;align-items:center;justify-content:center;color:var(--ink2);flex-shrink:0;}
.ck-time{font-family:var(--mn);font-size:24px;font-weight:300;letter-spacing:-.5px;line-height:1;color:var(--ink);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;}
.ck-time small{font-size:10px;color:var(--m);margin-left:3px;font-weight:500;}
.ck-del{width:24px;height:24px;border-radius:8px;border:1px solid rgba(30,30,35,.1);background:rgba(255,240,242,.78);color:#8a3545;font-size:12px;cursor:pointer;display:none;align-items:center;justify-content:center;flex-shrink:0;}
.ck-editing .ck-del{display:inline-flex;}
.ck-pick{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:13px;background:rgba(var(--ui-rgb),.62);border:1px solid rgba(255,255,255,.85);margin-bottom:6px;cursor:pointer;}
.ck-pick:last-child{margin-bottom:0;}
.ck-al{border-radius:20px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;}
.ck-al-t{font-family:var(--mn);font-size:32px;font-weight:300;letter-spacing:-1px;line-height:1;color:var(--ink);font-variant-numeric:tabular-nums;}
.ck-al.off .ck-al-t,.ck-al.off .ck-al-m{opacity:.42;}
.ck-sw-face{border-radius:24px;padding:24px 16px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;}
.ck-sw-num{font-family:var(--mn);font-size:44px;font-weight:200;letter-spacing:-1.5px;color:var(--ink);font-variant-numeric:tabular-nums;}
.ck-laps{display:flex;flex-direction:column;gap:6px;}
.ck-lap{border-radius:14px;padding:9px 13px;display:flex;align-items:center;justify-content:space-between;font-family:var(--mn);font-size:12px;}
.ck-tm-ring{position:relative;width:196px;height:196px;margin:4px auto;display:flex;align-items:center;justify-content:center;}
.ck-tm-ring svg{position:absolute;inset:0;transform:rotate(-90deg);}
.ck-tm-txt{position:relative;font-family:var(--mn);font-size:36px;font-weight:200;color:var(--ink);font-variant-numeric:tabular-nums;}
.ck-chips{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;}
.ck-tgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;}
.ck-tgrid input{text-align:center;font-family:var(--mn);font-size:18px;padding:8px 4px;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const ico = p => `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/></svg>`;
  const IC = {
    world: ico('<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5"/><line x1="3.8" y1="12" x2="20.2" y2="12"/>'),
    alarm: ico('<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M5.5 4.5L3.5 6.5M18.5 4.5l2 2"/>'),
    sw: ico('<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5-1.5M9.5 3h5M12 3v2.5"/>'),
    timer: ico('<path d="M6.5 4h11M6.5 20h11M8 4v3.5c0 2 4 3.5 4 4.5s-4 2.5-4 4.5V20M16 4v3.5c0 2-4 3.5-4 4.5s4 2.5 4 4.5V20"/>'),
    sun: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    moon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/></svg>`
  };

  const DEF_CITIES = [
    { id: 'ck_bj', name: '北京', region: '中国', tz: 'Asia/Shanghai' },
    { id: 'ck_sel', name: '首尔', region: '韩国', tz: 'Asia/Seoul' },
    { id: 'ck_tyo', name: '东京', region: '日本', tz: 'Asia/Tokyo' },
    { id: 'ck_lon', name: '伦敦', region: '英国', tz: 'Europe/London' },
    { id: 'ck_nyc', name: '纽约', region: '美国', tz: 'America/New_York' }
  ];
  const DEF_ALARMS = [
    { id: 'al_1', time: '07:30', label: '早安起床', repeat: 'daily', enabled: false },
    { id: 'al_2', time: '22:30', label: '准备早点睡', repeat: 'daily', enabled: false }
  ];
  const PRESET_CITIES = [
    { name: '北京 / 上海', region: '中国 · UTC+8', tz: 'Asia/Shanghai' },
    { name: '香港', region: '中国 · UTC+8', tz: 'Asia/Hong_Kong' },
    { name: '台北', region: '中国 · UTC+8', tz: 'Asia/Taipei' },
    { name: '首尔', region: '韩国 · KST', tz: 'Asia/Seoul' },
    { name: '东京', region: '日本 · JST', tz: 'Asia/Tokyo' },
    { name: '新加坡', region: '新加坡 · SGT', tz: 'Asia/Singapore' },
    { name: '曼谷', region: '泰国 · ICT', tz: 'Asia/Bangkok' },
    { name: '吉隆坡', region: '马来西亚', tz: 'Asia/Kuala_Lumpur' },
    { name: '悉尼', region: '澳大利亚', tz: 'Australia/Sydney' },
    { name: '奥克兰', region: '新西兰', tz: 'Pacific/Auckland' },
    { name: '迪拜', region: '阿联酋', tz: 'Asia/Dubai' },
    { name: '莫斯科', region: '俄罗斯', tz: 'Europe/Moscow' },
    { name: '伦敦', region: '英国', tz: 'Europe/London' },
    { name: '巴黎', region: '法国', tz: 'Europe/Paris' },
    { name: '柏林', region: '德国', tz: 'Europe/Berlin' },
    { name: '罗马', region: '意大利', tz: 'Europe/Rome' },
    { name: '苏黎世', region: '瑞士', tz: 'Europe/Zurich' },
    { name: '雷克雅未克', region: '冰岛', tz: 'Atlantic/Reykjavik' },
    { name: '纽约', region: '美国 · 美东', tz: 'America/New_York' },
    { name: '芝加哥', region: '美国 · 美中', tz: 'America/Chicago' },
    { name: '洛杉矶', region: '美国 · 美西', tz: 'America/Los_Angeles' },
    { name: '多伦多', region: '加拿大', tz: 'America/Toronto' },
    { name: '温哥华', region: '加拿大', tz: 'America/Vancouver' }
  ];

  function ensureClock() {
    const p = P(); if (!p) return null;
    const st = p.getSt();
    if (!st.clock || typeof st.clock !== 'object') st.clock = {};
    if (!Array.isArray(st.clock.cities)) st.clock.cities = DEF_CITIES.map(x => ({ ...x }));
    if (!Array.isArray(st.clock.alarms)) st.clock.alarms = DEF_ALARMS.map(x => ({ ...x }));
    if (st.clock.hour12 === undefined) st.clock.hour12 = false;
    return st.clock;
  }

  /* 轻柔提示音（支持静音穿透 WAV + WebAudio 兜底） */
  function playChime() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
      const sr = 22050, dur = 0.75, len = Math.floor(sr * dur);
      const buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf);
      const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
      ws(0, 'RIFF'); v.setUint32(4, 36 + len * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      ws(36, 'data'); v.setUint32(40, len * 2, true);
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        const env = Math.exp(-t * 4.5);
        const f = t < 0.25 ? 659.25 : 880;
        const smp = Math.sin(2 * Math.PI * f * t) * 0.35 * env;
        v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, smp)) * 32767, true);
      }
      const url = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
      const a = new Audio(url);
      a.onended = () => URL.revokeObjectURL(url);
      a.play().catch(() => {});
    } catch (_) {}
  }

  function getTzParts(date, tz) {
    const opt = {
      hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    };
    if (tz) opt.timeZone = tz;
    const parts = new Intl.DateTimeFormat('en-US', opt).formatToParts(date);
    const map = {};
    parts.forEach(pt => { if (pt.type !== 'literal') map[pt.type] = pt.value; });
    const y = +map.year, m = +map.month, d = +map.day;
    const hh = +map.hour % 24, mm = +map.minute, ss = +map.second;
    return { y, m, d, hh, mm, ss, utcNum: Date.UTC(y, m - 1, d, hh, mm, 0), dayNum: Date.UTC(y, m - 1, d) };
  }

  function formatDiff(targetParts, localParts) {
    const diffMin = Math.round((targetParts.utcNum - localParts.utcNum) / 60000);
    const dayDelta = Math.round((targetParts.dayNum - localParts.dayNum) / 86400000);
    const dayWord = dayDelta === 0 ? '今天' : dayDelta > 0 ? '明天' : '昨天';
    if (diffMin === 0) return `${dayWord} · 与本地相同`;
    const sign = diffMin > 0 ? '快' : '慢', absM = Math.abs(diffMin);
    const h = Math.floor(absM / 60), m = absM % 60;
    return `${dayWord} · ${sign} ${m ? `${h}小时${m}分` : `${h}小时`}`;
  }

  function dialSvg(hh, mm, ss) {
    const hAng = ((hh % 12) + mm / 60) * 30, mAng = (mm + ss / 60) * 6, sAng = ss * 6;
    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const len = i % 3 === 0 ? 5 : 2.5, op = i % 3 === 0 ? .55 : .25;
      ticks += `<line x1="50" y1="6" x2="50" y2="${6 + len}" stroke="#232428" stroke-opacity="${op}" stroke-width="${i % 3 === 0 ? 1.5 : 1}" stroke-linecap="round" transform="rotate(${i * 30} 50 50)"/>`;
    }
    return `<svg viewBox="0 0 100 100" width="80" height="80">${ticks}
      <line x1="50" y1="52" x2="50" y2="27" stroke="#232428" stroke-width="2.4" stroke-linecap="round" transform="rotate(${hAng} 50 50)"/>
      <line x1="50" y1="54" x2="50" y2="17" stroke="#4C4D53" stroke-width="1.6" stroke-linecap="round" transform="rotate(${mAng} 50 50)"/>
      <line x1="50" y1="58" x2="50" y2="14" stroke="#82848C" stroke-width="1" stroke-linecap="round" transform="rotate(${sAng} 50 50)"/>
      <circle cx="50" cy="50" r="2.6" fill="#232428"/></svg>`;
  }

  const fmtDisp = (parts, hour12, withSec) => {
    let h = parts.hh, ap = '';
    if (hour12) { ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; }
    const hm = `${String(h).padStart(2, '0')}:${String(parts.mm).padStart(2, '0')}`;
    return { hm, sc: withSec ? `:${String(parts.ss).padStart(2, '0')}` : '', ap };
  };

  /* 状态变量 */
  let curTab = 'world', shiftHours = 0, editCity = false, viewBuilt = false;
  let swRunning = false, swStartTs = 0, swAccum = 0, swLaps = [], swRaf = null;
  let tmRunning = false, tmTotalMs = 300000, tmRemainMs = 300000, tmEndTs = 0, tmLastWhole = -1;
  let lastAlarmMinute = '';

  const fmtMsCent = ms => {
    ms = Math.max(0, Math.floor(ms));
    const cs = Math.floor((ms % 1000) / 10);
    const ts = Math.floor(ms / 1000);
    const h = Math.floor(ts / 3600), m = Math.floor((ts % 3600) / 60), s = ts % 60;
    const base = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    return h ? `${h}:${base}` : base;
  };
  const fmtTimerStr = ms => {
    const ts = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(ts / 3600), m = Math.floor((ts % 3600) / 60), s = ts % 60;
    return h ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  function ensureView() {
    if (viewBuilt) return;
    const ph = document.getElementById('ph'); if (!ph) return;
    viewBuilt = true;

    const sec = document.createElement('section');
    sec.className = 'view'; sec.id = 'v-clock';
    sec.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="ck-back">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="ck-tt">时钟</div><span class="top-s" id="ck-sub">世界时钟 · 闹钟 · 秒表 · 计时器</span></div>
        <button type="button" class="btn sm hidden" id="ck-fmt">24H</button>
        <button type="button" class="btn sm hidden" id="ck-ed">编辑</button>
        <button type="button" class="btn sq dk hidden" id="ck-add" title="添加">+</button>
      </div>
      <div class="ck-pad" id="ck-pad"></div>
      <nav class="wx-dk gh" id="ck-dk">
        <button type="button" class="wi on" data-ckt="world">${IC.world}<span>世界时钟</span></button>
        <button type="button" class="wi" data-ckt="alarm">${IC.alarm}<span>闹钟</span></button>
        <button type="button" class="wi" data-ckt="sw">${IC.sw}<span>秒表</span></button>
        <button type="button" class="wi" data-ckt="timer">${IC.timer}<span>计时器</span></button>
      </nav>
    `;
    ph.insertBefore(sec, document.getElementById('mask') || null);

    sec.querySelector('#ck-back').onclick = () => P()?.goV('home');
    sec.querySelector('#ck-fmt').onclick = () => { const ck = ensureClock(); ck.hour12 = !ck.hour12; P().save(); renderClock(); };
    sec.querySelector('#ck-ed').onclick = () => {
      editCity = !editCity;
      sec.querySelector('#ck-ed').textContent = editCity ? '完成' : '编辑';
      sec.querySelector('#ck-ed').classList.toggle('dk', editCity);
      document.getElementById('ck-pad')?.classList.toggle('ck-editing', editCity);
    };
    sec.querySelector('#ck-add').onclick = () => { if (curTab === 'world') openAddCity(); else if (curTab === 'alarm') openAlarmEdit(null); };
    sec.querySelectorAll('[data-ckt]').forEach(b => b.onclick = () => {
      curTab = b.dataset.ckt;
      sec.querySelectorAll('[data-ckt]').forEach(x => x.classList.toggle('on', x === b));
      renderClock();
    });
  }

  /* 1. 世界时钟分页 */
  function renderWorldTab(pad) {
    const p = P(), esc = p.esc, ck = ensureClock();
    const baseNow = new Date(Date.now() + shiftHours * 3600000), localP = getTzParts(baseNow);
    const dispL = fmtDisp(localP, ck.hour12, true);
    const wzh = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][new Date(localP.y, localP.m - 1, localP.d).getDay()];
    const localTzName = Intl.DateTimeFormat().resolvedOptions().timeZone || '本地时区';
    const offMin = -baseNow.getTimezoneOffset();
    const offH = (offMin >= 0 ? '+' : '-') + (Math.abs(offMin) / 60).toFixed(offMin % 60 ? 1 : 0);

    pad.classList.toggle('ck-editing', editCity);
    pad.innerHTML = `
      <div class="ck-hero gl">
        <div class="ck-dial" id="ck-dial">${dialSvg(localP.hh, localP.mm, localP.ss)}</div>
        <div class="f1">
          <div class="row" style="margin-bottom:3px;">
            <span class="tg dk">${shiftHours === 0 ? '此刻本地' : (shiftHours > 0 ? `+${shiftHours}小时预览` : `${shiftHours}小时预览`)}</span>
            <span class="hint" style="font-family:var(--mn);font-size:9.5px;">UTC${offH}</span>
          </div>
          <div class="ck-big" id="ck-ltime">${dispL.hm}<span class="ck-sec">${dispL.sc}</span>${dispL.ap ? `<span class="ck-sec">${dispL.ap}</span>` : ''}</div>
          <div class="hint" style="margin-top:4px;">${localP.m}月${localP.d}日 ${wzh} · ${esc(localTzName)}</div>
        </div>
      </div>
      <div class="ck-shift gl">
        <div class="row" style="margin-bottom:4px;">
          <span class="lbl" style="margin:0;">时差拨轮对比：${shiftHours === 0 ? '现在' : (shiftHours > 0 ? `${shiftHours} 小时后` : `${Math.abs(shiftHours)} 小时前`)}</span>
          ${shiftHours !== 0 ? '<button type="button" class="btn sm" id="ck-rst" style="padding:2px 8px;font-size:10px;">回到此刻</button>' : '<span class="hint" style="font-size:10px;">左右滑动换算</span>'}
        </div>
        <input type="range" id="ck-rng" min="-12" max="12" step="1" value="${shiftHours}"/>
      </div>
      <div id="ck-list" style="display:flex;flex-direction:column;gap:8px;">
        ${ck.cities.map(c => {
          let cp; try { cp = getTzParts(baseNow, c.tz); } catch (_) { cp = localP; }
          const d = fmtDisp(cp, ck.hour12, false), isDay = cp.hh >= 6 && cp.hh < 19;
          return `<div class="ck-city gl" data-cid="${esc(c.id)}">
            <div class="ck-dn">${isDay ? IC.sun : IC.moon}</div>
            <div class="f1">
              <div class="row" style="justify-content:flex-start;gap:6px;"><b style="font-size:14.5px;">${esc(c.name)}</b>${c.region ? `<span class="hint" style="font-size:10px;">${esc(c.region)}</span>` : ''}</div>
              <div class="hint" style="font-size:10.5px;margin-top:2px;">${esc(formatDiff(cp, localP))}</div>
            </div>
            <div class="ck-time">${d.hm}${d.ap ? `<small>${d.ap}</small>` : ''}</div>
            <button type="button" class="ck-del" data-ckdel="${esc(c.id)}" title="移除">×</button>
          </div>`;
        }).join('') || '<div class="empty">还没有添加世界城市，点右上「+」添加</div>'}
      </div>
    `;
    const rng = pad.querySelector('#ck-rng');
    if (rng) rng.oninput = e => { shiftHours = +e.target.value; renderClock(); };
    const rst = pad.querySelector('#ck-rst');
    if (rst) rst.onclick = () => { shiftHours = 0; renderClock(); };
    pad.querySelectorAll('[data-ckdel]').forEach(b => b.onclick = () => {
      ck.cities = ck.cities.filter(x => x.id !== b.dataset.ckdel); P().save(); renderClock();
    });
  }

  /* 2. 闹钟分页 */
  const REP_LBL = { once: '仅一次', daily: '每天', work: '工作日', weekend: '周末' };
  function renderAlarmTab(pad) {
    const p = P(), esc = p.esc, ck = ensureClock();
    const sorted = [...ck.alarms].sort((a, b) => a.time.localeCompare(b.time));
    pad.innerHTML = `
      <div class="card gl"><div class="hint">小手机打开期间，闹钟到点会自动响起提示音并弹窗；点任意一条可修改或删除。</div></div>
      ${sorted.map(a => `
        <div class="ck-al gl ${a.enabled ? '' : 'off'}" data-alid="${esc(a.id)}">
          <div class="f1">
            <div class="ck-al-t">${esc(a.time)}</div>
            <div class="hint ck-al-m" style="margin-top:4px;">${esc(a.label || '闹钟')} · ${REP_LBL[a.repeat] || '每天'}</div>
          </div>
          <button type="button" class="sw ${a.enabled ? 'on' : ''}" data-alsw="${esc(a.id)}"></button>
        </div>
      `).join('') || '<div class="empty">还没有闹钟，点右上「+」新建一个吧</div>'}
    `;
    pad.querySelectorAll('[data-alsw]').forEach(sw => sw.onclick = e => {
      e.stopPropagation();
      const a = ck.alarms.find(x => x.id === sw.dataset.alsw);
      if (a) { a.enabled = !a.enabled; p.save(); renderClock(); p.toast(a.enabled ? `已开启 ${a.time} 闹钟` : '已关闭闹钟'); }
    });
    pad.querySelectorAll('[data-alid]').forEach(row => row.onclick = () => openAlarmEdit(row.dataset.alid));
  }

  function openAlarmEdit(id) {
    const p = P(), esc = p.esc, ck = ensureClock();
    const isN = !id, al = isN ? { id: p.uid('al'), time: '08:00', label: '闹钟', repeat: 'daily', enabled: true } : { ...ck.alarms.find(x => x.id === id) };
    p.oM(isN ? '新建闹钟' : '编辑闹钟', `
      <div class="fld"><label class="lbl">响铃时间</label><input type="time" class="inp" id="ale-t" value="${esc(al.time)}"/></div>
      <div class="fld"><label class="lbl">标签备注</label><input class="inp" id="ale-l" value="${esc(al.label)}" placeholder="例如：起床 / 听力练习"/></div>
      <div class="fld"><label class="lbl">重复周期</label><select class="inp" id="ale-r">
        <option value="daily" ${al.repeat === 'daily' ? 'selected' : ''}>每天</option>
        <option value="work" ${al.repeat === 'work' ? 'selected' : ''}>工作日（周一至周五）</option>
        <option value="weekend" ${al.repeat === 'weekend' ? 'selected' : ''}>周末（周六日）</option>
        <option value="once" ${al.repeat === 'once' ? 'selected' : ''}>仅响一次</option>
      </select></div>
      <div class="btns" style="margin-top:8px;">
        ${isN ? '' : '<button type="button" class="btn dg" id="ale-del">删除闹钟</button>'}
        <button type="button" class="btn dk" id="ale-ok">保存</button>
      </div>
    `);
    document.getElementById('ale-ok').onclick = () => {
      al.time = document.getElementById('ale-t').value || '08:00';
      al.label = document.getElementById('ale-l').value.trim() || '闹钟';
      al.repeat = document.getElementById('ale-r').value;
      al.enabled = true;
      if (isN) ck.alarms.push(al);
      else ck.alarms[ck.alarms.findIndex(x => x.id === al.id)] = al;
      p.save(); p.cM(); renderClock();
    };
    const dl = document.getElementById('ale-del');
    if (dl) dl.onclick = () => { ck.alarms = ck.alarms.filter(x => x.id !== al.id); p.save(); p.cM(); renderClock(); };
  }

  /* 3. 秒表分页 */
  const swElapsed = () => swAccum + (swRunning ? (performance.now() - swStartTs) : 0);
  function renderStopwatchTab(pad) {
    const el = swElapsed();
    pad.innerHTML = `
      <div class="ck-sw-face gl">
        <span class="tg">${swRunning ? '计时中' : (el > 0 ? '已暂停' : '就绪')}</span>
        <div class="ck-sw-num" id="ck-sw-num">${fmtMsCent(el)}</div>
        <div class="btns" style="width:100%;">
          <button type="button" class="btn" id="ck-sw-l">${swRunning ? '计次' : '复位'}</button>
          <button type="button" class="btn ${swRunning ? 'dg' : 'dk'}" id="ck-sw-r">${swRunning ? '停止' : '启动'}</button>
        </div>
      </div>
      <div class="ck-laps" id="ck-sw-laps">
        ${swLaps.map((lp, idx) => `
          <div class="ck-lap gl">
            <span style="color:var(--m);">计次 ${swLaps.length - idx}</span>
            <span>+${fmtMsCent(lp.split)}</span>
            <b>${fmtMsCent(lp.total)}</b>
          </div>
        `).join('')}
      </div>
    `;
    pad.querySelector('#ck-sw-r').onclick = () => {
      if (swRunning) { swAccum += performance.now() - swStartTs; swRunning = false; cancelAnimationFrame(swRaf); }
      else { swStartTs = performance.now(); swRunning = true; loopSw(); }
      renderClock();
    };
    pad.querySelector('#ck-sw-l').onclick = () => {
      if (swRunning) {
        const tot = swElapsed(), prev = swLaps[0]?.total || 0;
        swLaps.unshift({ total: tot, split: tot - prev });
        renderClock();
      } else {
        swAccum = 0; swLaps = []; renderClock();
      }
    };
  }
  function loopSw() {
    if (!swRunning) return;
    const el = document.getElementById('ck-sw-num');
    if (el) el.textContent = fmtMsCent(swElapsed());
    swRaf = requestAnimationFrame(loopSw);
  }

  /* 4. 计时器分页 */
  const TM_PRESETS = [1, 3, 5, 10, 15, 30];
  function renderTimerTab(pad) {
    const rem = tmRunning ? Math.max(0, tmEndTs - Date.now()) : tmRemainMs;
    const pct = tmTotalMs > 0 ? Math.max(0, Math.min(1, rem / tmTotalMs)) : 0;
    const r = 86, C = 2 * Math.PI * r;
    const hVal = Math.floor(rem / 3600000), mVal = Math.floor((rem % 3600000) / 60000), sVal = Math.floor((rem % 60000) / 1000);

    pad.innerHTML = `
      <div class="card gl" style="text-align:center;padding:18px 14px;">
        <div class="ck-tm-ring">
          <svg viewBox="0 0 196 196" width="196" height="196">
            <circle cx="98" cy="98" r="${r}" fill="none" stroke="rgba(30,30,35,.08)" stroke-width="4"/>
            <circle id="ck-tm-arc" cx="98" cy="98" r="${r}" fill="none" stroke="var(--dk)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct)).toFixed(1)}"/>
          </svg>
          <div class="ck-tm-txt" id="ck-tm-txt">${fmtTimerStr(rem)}</div>
        </div>
        <div class="btns" style="margin-top:12px;">
          <button type="button" class="btn" id="ck-tm-rst">取消 / 重置</button>
          <button type="button" class="btn dk" id="ck-tm-go">${tmRunning ? '暂停' : (rem < tmTotalMs && rem > 0 ? '继续' : '开始计时')}</button>
        </div>
      </div>
      <div class="card gl">
        <div class="lbl">常用倒计时（分钟）</div>
        <div class="ck-chips" style="margin-bottom:10px;">
          ${TM_PRESETS.map(m => `<button type="button" class="btn sm ${tmTotalMs === m * 60000 && !tmRunning ? 'dk' : ''}" data-tmp="${m}">${m} 分钟</button>`).join('')}
        </div>
        <div class="lbl">自定义时 / 分 / 秒</div>
        <div class="ck-tgrid">
          <input type="number" class="inp" id="tm-h" min="0" max="23" value="${hVal}" ${tmRunning ? 'disabled' : ''}/>
          <input type="number" class="inp" id="tm-m" min="0" max="59" value="${mVal}" ${tmRunning ? 'disabled' : ''}/>
          <input type="number" class="inp" id="tm-s" min="0" max="59" value="${sVal}" ${tmRunning ? 'disabled' : ''}/>
        </div>
      </div>
    `;

    const applyCustom = () => {
      const h = Math.max(0, +pad.querySelector('#tm-h').value || 0);
      const m = Math.max(0, +pad.querySelector('#tm-m').value || 0);
      const s = Math.max(0, +pad.querySelector('#tm-s').value || 0);
      const ms = (h * 3600 + m * 60 + s) * 1000;
      tmTotalMs = ms || 60000; tmRemainMs = tmTotalMs; tmLastWhole = -1;
      renderClock();
    };
    ['#tm-h', '#tm-m', '#tm-s'].forEach(sel => pad.querySelector(sel)?.addEventListener('change', applyCustom));

    pad.querySelectorAll('[data-tmp]').forEach(b => b.onclick = () => {
      tmRunning = false; tmTotalMs = (+b.dataset.tmp) * 60000; tmRemainMs = tmTotalMs; tmLastWhole = -1; renderClock();
    });
    pad.querySelector('#ck-tm-rst').onclick = () => { tmRunning = false; tmRemainMs = tmTotalMs; tmLastWhole = -1; renderClock(); };
    pad.querySelector('#ck-tm-go').onclick = () => {
      if (tmRunning) { tmRemainMs = Math.max(0, tmEndTs - Date.now()); tmRunning = false; }
      else {
        if (tmRemainMs <= 0) tmRemainMs = tmTotalMs;
        tmEndTs = Date.now() + tmRemainMs; tmRunning = true;
      }
      renderClock();
    };
  }

  function renderClock() {
    ensureView();
    const pad = document.getElementById('ck-pad'); if (!pad) return;
    const ck = ensureClock();
    const tt = document.getElementById('ck-tt'), fmt = document.getElementById('ck-fmt'), ed = document.getElementById('ck-ed'), add = document.getElementById('ck-add');
    if (tt) tt.textContent = { world: '世界时钟', alarm: '闹钟', sw: '秒表', timer: '计时器' }[curTab];
    if (fmt) { fmt.textContent = ck.hour12 ? '12H' : '24H'; fmt.classList.toggle('hidden', curTab !== 'world'); }
    if (ed) ed.classList.toggle('hidden', curTab !== 'world');
    if (add) add.classList.toggle('hidden', curTab !== 'world' && curTab !== 'alarm');

    if (curTab === 'world') renderWorldTab(pad);
    else if (curTab === 'alarm') renderAlarmTab(pad);
    else if (curTab === 'sw') renderStopwatchTab(pad);
    else renderTimerTab(pad);
  }

  /* 全局每秒心跳：刷新世界时钟 + 倒计时 + 闹钟检测 */
  setInterval(() => {
    const p = P(); if (!p) return;
    const now = new Date();

    /* 检测计时器是否到点 */
    if (tmRunning) {
      const rem = Math.max(0, tmEndTs - Date.now());
      const whole = Math.ceil(rem / 1000);
      if (whole !== tmLastWhole) {
        tmLastWhole = whole;
        const txtEl = document.getElementById('ck-tm-txt'), arcEl = document.getElementById('ck-tm-arc');
        if (txtEl) txtEl.textContent = fmtTimerStr(rem);
        if (arcEl && tmTotalMs > 0) {
          const C = 2 * Math.PI * 86;
          arcEl.setAttribute('stroke-dashoffset', (C * (1 - rem / tmTotalMs)).toFixed(1));
        }
      }
      if (rem <= 0) {
        tmRunning = false; tmRemainMs = 0; playChime();
        p.oM('计时结束', `<div style="text-align:center;padding:12px;"><div style="font-size:15px;font-weight:600;margin-bottom:8px;">设定的倒计时已经到点啦</div><button type="button" class="btn dk" style="width:100%;" id="tm-done">知道了</button></div>`);
        setTimeout(() => { const b = document.getElementById('tm-done'); if (b) b.onclick = () => { p.cM(); tmRemainMs = tmTotalMs; renderClock(); }; }, 20);
        if (document.getElementById('v-clock')?.classList.contains('on') && curTab === 'timer') renderClock();
      }
    }

    /* 检测闹钟是否到点 */
    const ck = ensureClock();
    if (ck) {
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (now.getSeconds() <= 2 && hhmm !== lastAlarmMinute) {
        const wd = now.getDay();
        const due = ck.alarms.filter(a => a.enabled && a.time === hhmm && (
          a.repeat === 'daily' || a.repeat === 'once' ||
          (a.repeat === 'work' && wd >= 1 && wd <= 5) ||
          (a.repeat === 'weekend' && (wd === 0 || wd === 6))
        ));
        if (due.length) {
          lastAlarmMinute = hhmm;
          due.forEach(a => { if (a.repeat === 'once') a.enabled = false; });
          p.save(); playChime();
          p.oM('闹钟提醒', `<div style="text-align:center;padding:10px;"><div style="font-family:var(--mn);font-size:36px;font-weight:300;">${p.esc(hhmm)}</div><div style="font-size:14px;margin:6px 0 12px;">${p.esc(due.map(x => x.label).join(' · '))}</div><button type="button" class="btn dk" style="width:100%;" id="al-ok">停掉闹钟</button></div>`);
          setTimeout(() => { const b = document.getElementById('al-ok'); if (b) b.onclick = () => { p.cM(); if (document.getElementById('v-clock')?.classList.contains('on')) renderClock(); }; }, 20);
        }
      }
    }

    /* 世界时钟每秒走针 */
    const v = document.getElementById('v-clock');
    if (!v || !v.classList.contains('on') || curTab !== 'world') return;
    const baseNow = new Date(Date.now() + shiftHours * 3600000), localP = getTzParts(baseNow);
    const dispL = fmtDisp(localP, ck.hour12, true);
    const lt = document.getElementById('ck-ltime'), dial = document.getElementById('ck-dial');
    if (lt) lt.innerHTML = `${dispL.hm}<span class="ck-sec">${dispL.sc}</span>${dispL.ap ? `<span class="ck-sec">${dispL.ap}</span>` : ''}`;
    if (dial) dial.innerHTML = dialSvg(localP.hh, localP.mm, localP.ss);
    ck.cities.forEach(c => {
      const row = document.querySelector(`#ck-list [data-cid="${CSS.escape(c.id)}"]`); if (!row) return;
      let cp; try { cp = getTzParts(baseNow, c.tz); } catch (_) { cp = localP; }
      const d = fmtDisp(cp, ck.hour12, false);
      const tEl = row.querySelector('.ck-time'), hEl = row.querySelector('.f1 .hint');
      if (tEl) tEl.innerHTML = `${d.hm}${d.ap ? `<small>${d.ap}</small>` : ''}`;
      if (hEl) hEl.textContent = formatDiff(cp, localP);
    });
  }, 1000);

  function openAddCity() {
    const p = P(), esc = p.esc, ck = ensureClock();
    let netResults = [];
    p.oM('添加世界城市', `
      <div class="row" style="margin-bottom:8px;">
        <input class="inp" id="ck-q" placeholder="搜城市名（如：首尔 / 伦敦 / 雷克雅未克）"/>
        <button type="button" class="btn sm dk" id="ck-net">全网搜</button>
      </div>
      <div class="hint" style="margin-bottom:7px;">常用城市直接点即可添加；搜不到的冷门城市点「全网搜」。</div>
      <div id="ck-res" style="max-height:260px;overflow-y:auto;"></div>
    `);
    const renderList = q => {
      const box = document.getElementById('ck-res'); if (!box) return;
      const kw = (q || '').trim().toLowerCase();
      const presets = PRESET_CITIES.filter(c => !kw || c.name.toLowerCase().includes(kw) || c.region.toLowerCase().includes(kw) || c.tz.toLowerCase().includes(kw));
      const all = [...netResults, ...presets];
      box.innerHTML = all.map((c, idx) => {
        const has = ck.cities.some(x => x.tz === c.tz && x.name === c.name);
        return `<div class="ck-pick" data-ckadd="${idx}">
          <div><b style="font-size:12.5px;">${esc(c.name)}</b><div class="hint" style="font-size:9.5px;">${esc(c.region || c.tz)}</div></div>
          <span class="tg ${has ? '' : 'dk'}">${has ? '已添加' : '+ 添加'}</span>
        </div>`;
      }).join('') || '<div class="empty">没有找到匹配的城市，点右上「全网搜」试试</div>';
      box.querySelectorAll('[data-ckadd]').forEach(el => el.onclick = () => {
        const item = all[+el.dataset.ckadd]; if (!item) return;
        if (ck.cities.some(x => x.tz === item.tz && x.name === item.name)) return p.toast('已经在列表里啦');
        ck.cities.push({ id: p.uid('ck'), name: item.name, region: item.region || '', tz: item.tz });
        p.save(); p.cM(); renderClock(); p.toast(`已添加「${item.name}」`);
      });
    };
    renderList('');
    document.getElementById('ck-q').oninput = e => { netResults = []; renderList(e.target.value); };
    document.getElementById('ck-net').onclick = async () => {
      const q = document.getElementById('ck-q').value.trim(); if (!q) return;
      try {
        p.toast('正在查询城市时区…');
        const j = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=zh`)).json();
        netResults = (j?.results || []).filter(r => r.timezone).map(r => ({
          name: r.name, region: [r.country, r.admin1].filter(Boolean).join(' · '), tz: r.timezone
        }));
        renderList('');
      } catch (_) { p.toast('网络查询失败，请检查网络'); }
    };
  }

  function openClock() {
    ensureView();
    P()?.goV('clock');
    renderClock();
  }

  const mount = () => {
    if (!window.__PINK_HOME__?.mountApp) return false;
    window.__PINK_HOME__.mountApp({
      id: 'clock', label: '时钟', svg: APP_SVG, cls: 'pink-clock-tile',
      onOpen: openClock
    });
    return true;
  };
  if (!mount()) {
    const t = setInterval(() => { if (mount()) clearInterval(t); }, 100);
    setTimeout(() => clearInterval(t), 5000);
  }
})();
