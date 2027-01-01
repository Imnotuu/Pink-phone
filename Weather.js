(() => {
  'use strict';
  if (window.__PINK_WEATHER_LOADED__) return;
  window.__PINK_WEATHER_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#v-wx .wx2-top{flex-shrink:0;padding:calc(10px + var(--st)) 12px 9px;display:flex;align-items:center;gap:7px;border-bottom:1px solid rgba(255,255,255,.72);}
#v-wx .wx2-vw{flex:1;min-height:0;display:none;flex-direction:column;overflow:hidden;}
#v-wx .wx2-vw.on{display:flex;}
.wx2-hero{text-align:center;padding:8px 8px 4px;display:flex;flex-direction:column;align-items:center;gap:3px;}
.wx2-loctg{display:inline-flex;align-items:center;gap:4px;font-size:10px;color:var(--ink2);padding:3px 10px;border-radius:99px;}
.wx2-city{font-size:24px;font-weight:500;letter-spacing:.03em;margin-top:2px;max-width:92%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.wx2-tmp{font-family:var(--mn);font-size:70px;font-weight:200;letter-spacing:-3px;line-height:1;margin:2px 0;}
.wx2-desc{font-size:13.5px;color:var(--ink2);font-weight:500;}
.wx2-hl{font-family:var(--mn);font-size:11.5px;color:var(--ink2);display:flex;gap:10px;margin-top:2px;flex-wrap:wrap;justify-content:center;}
.wx2-dots{display:flex;gap:6px;justify-content:center;margin-top:7px;}
.wx2-dot{width:5.5px;height:5.5px;border-radius:50%;background:rgba(30,30,32,.2);border:0;padding:0;cursor:pointer;}
.wx2-dot.on{width:15px;border-radius:99px;background:var(--dk);}
.wx2-lbl{font-size:10px;color:var(--m);font-weight:600;margin-bottom:8px;display:flex;align-items:center;gap:5px;letter-spacing:.04em;}
.wx2-lbl svg{width:13px;height:13px;color:var(--dk);flex-shrink:0;}
.wx2-rbars{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;align-items:end;height:52px;margin-top:8px;padding-top:4px;}
.wx2-rcol{display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;}
.wx2-rbw{width:100%;max-width:16px;flex:1;border-radius:99px;background:rgba(30,30,32,.08);display:flex;align-items:flex-end;overflow:hidden;}
.wx2-rb{width:100%;border-radius:99px;background:var(--dk);opacity:.78;transition:height .25s;}
.wx2-rtm{font-family:var(--mn);font-size:8.5px;color:var(--m);}
.wx2-hrow{display:flex;gap:14px;overflow-x:auto;padding:2px 2px 4px;scrollbar-width:none;}
.wx2-hrow::-webkit-scrollbar{display:none;}
.wx2-hit{flex:0 0 42px;display:flex;flex-direction:column;align-items:center;gap:5px;}
.wx2-htm{font-size:10px;color:var(--ink2);font-weight:500;}
.wx2-hpop{font-family:var(--mn);font-size:8.5px;color:var(--dk);height:11px;font-weight:600;}
.wx2-hic svg{width:20px;height:20px;color:var(--ink2);}
.wx2-htp{font-family:var(--mn);font-size:13px;font-weight:500;}
.wx2-drow{display:grid;grid-template-columns:42px 24px 32px 1fr 64px;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid var(--sep);font-size:12px;}
.wx2-drow:last-child{border-bottom:0;padding-bottom:2px;}
.wx2-dic{display:flex;align-items:center;justify-content:center;color:var(--ink2);}
.wx2-dic svg{width:17px;height:17px;}
.wx2-dpop{font-family:var(--mn);font-size:9.5px;color:var(--dk);text-align:center;font-weight:600;}
.wx2-dbg{position:relative;height:5px;border-radius:99px;background:rgba(30,30,32,.09);overflow:visible;}
.wx2-dbar{position:absolute;top:0;height:5px;border-radius:99px;background:linear-gradient(90deg,rgba(145,148,158,.72),var(--dk));}
.wx2-ddot{position:absolute;top:50%;width:8px;height:8px;border-radius:50%;background:#fff;border:2px solid var(--dk);transform:translate(-50%,-50%);box-shadow:0 1px 4px rgba(0,0,0,.22);}
.wx2-dt{font-family:var(--mn);font-size:11.5px;}
.wx2-wear{display:flex;gap:11px;align-items:flex-start;}
.wx2-wic{width:38px;height:38px;border-radius:13px;background:rgba(var(--ui-rgb),.78);border:1px solid rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;color:var(--dk);flex-shrink:0;box-shadow:var(--ss);}
.wx2-wic svg{width:19px;height:19px;}
.wx2-wtags{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;}
.wx2-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.wx2-mc{border-radius:18px;padding:11px 12px;display:flex;flex-direction:column;gap:4px;}
.wx2-mv{font-family:var(--mn);font-size:21px;font-weight:400;line-height:1.15;}
.wx2-sbar{display:flex;gap:6px;padding:9px 14px 4px;flex-shrink:0;}
.wx2-sbar .inp{border-radius:99px;padding:7px 13px;font-size:13px;}
.wx2-ccard{border-radius:20px;padding:13px 14px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;transition:transform .12s;}
.wx2-ccard:active{transform:scale(.98);}
.wx2-ccard.cur{outline:1.8px solid var(--dk);outline-offset:-1px;}
.wx2-cnm{font-size:16px;font-weight:600;display:flex;align-items:center;gap:5px;min-width:0;}
.wx2-cnm span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.wx2-ctp{font-family:var(--mn);font-size:34px;font-weight:300;line-height:1;letter-spacing:-1px;}
.wx2-cdel{border:0;background:rgba(255,240,242,.85);color:#8a3545;width:22px;height:22px;border-radius:50%;font-size:12px;cursor:pointer;display:none;align-items:center;justify-content:center;flex-shrink:0;}
.wx2-clist.ed .wx2-cdel{display:inline-flex;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const ico = (p, sw = 1.55) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    list: ico('<rect x="4" y="5" width="16" height="4" rx="1.5"/><rect x="4" y="11" width="16" height="4" rx="1.5"/><rect x="4" y="17" width="16" height="3" rx="1.5"/>'),
    pin: ico('<path d="M12 21s6-5.3 6-10.5a6 6 0 1 0-12 0C6 15.7 12 21 12 21z"/><circle cx="12" cy="10.5" r="2"/>'),
    sun: ico('<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>'),
    cloud: ico('<path d="M17.5 18H7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9.5a4 4 0 0 1 .5 8.5z"/>'),
    part: ico('<circle cx="9.5" cy="9" r="3.2"/><path d="M9.5 3.5v1.2M4.5 9h1.2M6 5.5l.8.8M17.5 18.5H8a3.5 3.5 0 0 1-.4-6.98A4.8 4.8 0 0 1 17 11.2a3.6 3.6 0 0 1 .5 7.3z"/>'),
    rain: ico('<path d="M17.5 14H7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 5.5a4 4 0 0 1 .5 8.5z"/><path d="M8.5 17.5l-1 2.6M12.5 17.5l-1 2.6M16.5 17.5l-1 2.6"/>'),
    snow: ico('<path d="M17.5 14H7a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 5.5a4 4 0 0 1 .5 8.5z"/><circle cx="9" cy="18.5" r=".9" fill="currentColor"/><circle cx="13" cy="19.5" r=".9" fill="currentColor"/><circle cx="16.5" cy="18" r=".9" fill="currentColor"/>'),
    wear: ico('<path d="M8.5 5L5 8l2.5 2.5L9 9v10h6V9l1.5 1.5L19 8l-3.5-3a3.6 3.6 0 0 1-7 0z"/>'),
    drop: ico('<path d="M12 3.5S6.5 10 6.5 14a5.5 5.5 0 0 0 11 0c0-4-5.5-10.5-5.5-10.5z"/>'),
    wind: ico('<path d="M4 9h11.5a2.5 2.5 0 1 0-2.2-3.7M3 13h14.5a2.5 2.5 0 1 1-2.2 3.7M5 17h6"/>'),
    thermo: ico('<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a3.8 3.8 0 1 0 4 0z"/>'),
    sunrise: ico('<path d="M12 3v3M5.6 8.6l2.1 2.1M18.4 8.6l-2.1 2.1M3 16h18M7 16a5 5 0 0 1 10 0"/>'),
    cal: ico('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v3M16 3v3M3.5 10h17"/>'),
    clk: ico('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>')
  };

  function wmoInfo(code) {
    const c = +code;
    if (c === 0) return { ic: 'sun', desc: '晴朗' };
    if (c === 1 || c === 2) return { ic: 'part', desc: '晴间多云' };
    if (c === 3) return { ic: 'cloud', desc: '多云' };
    if (c === 45 || c === 48) return { ic: 'cloud', desc: '薄雾' };
    if (c >= 51 && c <= 57) return { ic: 'rain', desc: '细雨' };
    if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return { ic: 'rain', desc: c >= 63 || c >= 81 ? '中到大雨' : '小雨' };
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return { ic: 'snow', desc: '降雪' };
    if (c >= 95) return { ic: 'rain', desc: '雷阵雨' };
    return { ic: 'cloud', desc: '多云' };
  }
  const wIco = k => IC[k] || IC.cloud;
  const WK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  let built = false, mode = 'det', editList = false, curCityId = 'loc';

  function ensureCities() {
    const p = P(); if (!p) return [];
    const st = p.getSt();
    if (!Array.isArray(st.weatherCities) || !st.weatherCities.length) {
      st.weatherCities = [
        { id: 'loc', isLoc: true, name: st.weather?.city || '目前位置', lat: null, lon: null, data: null },
        { id: 'c_tp', isLoc: false, name: '台北', lat: 25.033, lon: 121.565, data: null },
        { id: 'c_tk', isLoc: false, name: '东京', lat: 35.676, lon: 139.650, data: null }
      ];
      if (st.weather?.temp !== '' && st.weather?.temp !== undefined) {
        st.weatherCities[0].data = {
          temp: +st.weather.temp, hi: +st.weather.temp + 3, lo: +st.weather.temp - 3, feel: +st.weather.temp,
          ic: 'part', desc: st.weather.desc || '多云', hum: 55, wind: 10, uv: 3, sunrise: '--:--', sunset: '--:--',
          time: '--:--', rainNote: '点右上「定位」可获取最新降雨与小时预报。', rain8: [0, 0, 0, 0, 0, 0, 0, 0], hours: [], days: [], ts: 0
        };
      }
      p.save();
    }
    if (!st.weatherCities.some(c => c.id === curCityId)) curCityId = st.weatherCities[0].id;
    return st.weatherCities;
  }

  function syncPrimaryToGlobal() {
    const p = P(); if (!p) return;
    const st = p.getSt(), list = ensureCities();
    const pri = list.find(c => c.data) || list[0];
    if (pri?.data) {
      st.weather = { city: pri.name, temp: pri.data.temp, desc: pri.data.desc };
      p.save();
    }
  }

  async function fetchCity(city, silent = false) {
    if (!city || city.lat == null || city.lon == null) return false;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=7`;
      const j = await (await fetch(url)).json();
      if (!j?.current) return false;

      const cur = j.current, hr = j.hourly || {}, dy = j.daily || {};
      const wi = wmoInfo(cur.weather_code);
      const curIso = String(cur.time || '').slice(0, 13);
      const hrTimes = hr.time || [];
      let sIdx = hrTimes.findIndex(t => t.slice(0, 13) >= curIso);
      if (sIdx < 0) sIdx = 0;

      const hours = [];
      for (let i = 0; i < 12 && sIdx + i < hrTimes.length; i++) {
        const k = sIdx + i, w = wmoInfo(hr.weather_code?.[k]);
        hours.push([i === 0 ? '现在' : hrTimes[k].slice(11, 13) + '时', w.ic, Math.round(hr.temperature_2m?.[k] ?? cur.temperature_2m), Math.round(hr.precipitation_probability?.[k] ?? 0)]);
      }

      const rain8 = [];
      for (let i = 0; i < 8; i++) {
        const k = Math.min(hrTimes.length - 1, sIdx + i * 2);
        rain8.push({ lbl: i === 0 ? '现在' : hrTimes[k]?.slice(11, 13) + '时', pop: Math.round(hr.precipitation_probability?.[k] ?? 0) });
      }
      const maxPop = Math.max(0, ...rain8.map(x => x.pop));
      const rainNote = maxPop >= 50
        ? `未来几小时降水概率较高（最高 ${maxPop}%），出门记得带伞。`
        : maxPop >= 25
          ? `局部时段可能飘小雨（概率约 ${maxPop}%），可随身备把折叠伞。`
          : '未来几小时降水概率较低，放心出门吧。';

      const days = (dy.time || []).map((t, i) => {
        const w = wmoInfo(dy.weather_code?.[i]);
        const d = new Date(t + 'T12:00:00');
        return [
          i === 0 ? '今天' : WK[d.getDay()],
          w.ic,
          Math.round(dy.temperature_2m_min?.[i] ?? cur.temperature_2m),
          Math.round(dy.temperature_2m_max?.[i] ?? cur.temperature_2m),
          Math.round(dy.precipitation_probability_max?.[i] ?? 0),
          i === 0 ? Math.round(cur.temperature_2m) : undefined
        ];
      });

      city.data = {
        temp: Math.round(cur.temperature_2m),
        feel: Math.round(cur.apparent_temperature ?? cur.temperature_2m),
        hi: days[0]?.[3] ?? Math.round(cur.temperature_2m),
        lo: days[0]?.[2] ?? Math.round(cur.temperature_2m),
        ic: wi.ic,
        desc: wi.desc,
        hum: Math.round(cur.relative_humidity_2m ?? 50),
        wind: Math.round(cur.wind_speed_10m ?? 8),
        uv: Math.round(dy.uv_index_max?.[0] ?? 3),
        sunrise: String(dy.sunrise?.[0] || '').slice(11, 16) || '--:--',
        sunset: String(dy.sunset?.[0] || '').slice(11, 16) || '--:--',
        time: String(cur.time || '').slice(11, 16) || '--:--',
        rainNote,
        rain8,
        hours,
        days,
        ts: Date.now()
      };
      syncPrimaryToGlobal();
      P()?.save();
      render();
      return true;
    } catch (_) {
      if (!silent) P()?.toast('获取天气失败，请检查网络');
      return false;
    }
  }

  function refreshStale() {
    const list = ensureCities();
    const now = Date.now();
    list.forEach(c => {
      if (c.lat != null && (!c.data || !c.data.ts || now - c.data.ts > 900000)) {
        fetchCity(c, true);
      }
    });
  }

  function locateMe() {
    const p = P(); if (!p) return;
    if (!navigator.geolocation) return p.toast('当前设备不支持定位');
    p.toast('正在定位…');
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const list = ensureCities();
        const loc = list.find(c => c.isLoc) || list[0];
        loc.lat = pos.coords.latitude;
        loc.lon = pos.coords.longitude;
        if (!loc.name || loc.name === '未定位') loc.name = '目前位置';
        p.save();
        if (await fetchCity(loc)) p.toast(`已更新定位天气 ${loc.data.temp}°C`);
      },
      () => p.toast('未授权定位，点右上小卡片可手动搜城市')
    );
  }

  async function addCityByQuery(q) {
    const p = P(); if (!p || !q) return;
    try {
      const r = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=zh`)).json();
      const g = r?.results?.[0];
      if (!g) return p.toast('找不到这个城市，换个名字试试');
      const list = ensureCities();
      const exist = list.find(c => !c.isLoc && c.name === g.name);
      if (exist) {
        curCityId = exist.id; mode = 'det'; render();
        return fetchCity(exist);
      }
      const nc = { id: p.uid('wx'), isLoc: false, name: g.name, lat: g.latitude, lon: g.longitude, data: null };
      list.push(nc); p.save();
      render();
      await fetchCity(nc);
      p.toast(`已添加「${g.name}」`);
    } catch (_) { p.toast('城市搜索失败'); }
  }

  function wearAdvice(d) {
    const t = d.temp, rain = d.ic === 'rain' || (d.rain8?.[0]?.pop || 0) >= 45;
    let main = '', tags = [];
    if (t >= 26) { main = '轻薄透气短袖或连衣裙，户外记得防晒补水。'; tags = ['短袖薄衫', '清爽透气']; }
    else if (t >= 20) { main = '长袖衬衫或薄针织开衫，早晚起风可加一件轻外套。'; tags = ['薄针织', '衬衫叠穿']; }
    else if (t >= 13) { main = '卫衣或风衣搭配长裤，早晚温差大方便穿脱。'; tags = ['风衣 / 卫衣', '长裤']; }
    else if (t >= 6) { main = '毛衣叠穿呢大衣或轻羽绒，傍晚起风注意保暖。'; tags = ['毛衣 + 大衣', '防风保暖']; }
    else { main = '厚羽绒服配保暖内搭与围巾，注意护好手脚和脖颈。'; tags = ['羽绒服', '围巾保暖']; }
    if (rain) tags.push('记得带伞');
    else if (d.uv >= 5) tags.push('注意防晒');
    else if (d.wind >= 16) tags.push('防风外套');
    return { main, tags };
  }

  function buildShell() {
    const v = document.getElementById('v-wx'); if (!v || built) return;
    built = true;
    v.innerHTML = `
      <div class="wx2-top gh">
        <button type="button" class="btn sq" id="wx2-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="wx2-tt">天气</div><span class="top-s" id="wx2-sb">实时气象</span></div>
        <button type="button" class="btn sm" id="wx2-loc">定位</button>
        <button type="button" class="btn sq" id="wx2-mode" title="所有城市小卡片">${IC.list}</button>
      </div>
      <div class="wx2-vw on" id="wx2-det"><div class="scy"><div class="pad" id="wx2-dp"></div></div></div>
      <div class="wx2-vw" id="wx2-list">
        <div class="wx2-sbar">
          <input class="inp" id="wx2-in" placeholder="添加城市，如：上海 / 首尔 / 巴黎"/>
          <button type="button" class="btn sm dk" id="wx2-add">+ 添加</button>
          <button type="button" class="btn sm" id="wx2-ed">编辑</button>
        </div>
        <div class="scy"><div class="pad wx2-clist" id="wx2-lp"></div></div>
      </div>
    `;
    v.querySelector('#wx2-bk').onclick = () => {
      if (mode === 'list') { mode = 'det'; render(); }
      else P()?.goV('home');
    };
    v.querySelector('#wx2-mode').onclick = () => {
      mode = mode === 'det' ? 'list' : 'det';
      render();
    };
    v.querySelector('#wx2-loc').onclick = locateMe;
    v.querySelector('#wx2-ed').onclick = () => {
      editList = !editList;
      v.querySelector('#wx2-ed').textContent = editList ? '完成' : '编辑';
      render();
    };
    v.querySelector('#wx2-add').onclick = () => {
      const inp = v.querySelector('#wx2-in'), q = (inp?.value || '').trim();
      if (!q) return P()?.toast('先输入城市名字哦');
      inp.value = '';
      addCityByQuery(q);
    };
  }

  function render() {
    const v = document.getElementById('v-wx'); if (!v || !built) return;
    const p = P(); if (!p) return;
    const esc = p.esc, cities = ensureCities();

    v.querySelector('#wx2-det').classList.toggle('on', mode === 'det');
    v.querySelector('#wx2-list').classList.toggle('on', mode === 'list');
    const tt = v.querySelector('#wx2-tt'), sb = v.querySelector('#wx2-sb');

    if (mode === 'list') {
      tt.textContent = '所有城市天气';
      sb.textContent = `共 ${cities.length} 张城市卡片 · 点卡片看详情`;
      const lp = v.querySelector('#wx2-lp');
      lp.classList.toggle('ed', editList);
      lp.innerHTML = cities.map(c => {
        const d = c.data;
        return `<div class="wx2-ccard gl ${c.id === curCityId ? 'cur' : ''}" data-wxc="${esc(c.id)}">
          <div class="f1">
            <div class="wx2-cnm">${c.isLoc ? `<span style="width:14px;height:14px;display:inline-flex;color:var(--dk);flex-shrink:0;">${IC.pin}</span>` : ''}<span>${esc(c.name)}</span></div>
            <div class="hint" style="font-family:var(--mn);font-size:9.5px;margin-top:2px;">${c.isLoc ? (c.lat != null ? '我的位置 · ' + (d?.time || '') : '点右上方定位获取') : (d?.time || '加载中…')}</div>
            <div style="font-size:11px;color:var(--ink2);margin-top:7px;">${d ? `${esc(d.desc)} · 降水 ${d.rain8?.[0]?.pop ?? 0}%` : '暂无数据'}</div>
          </div>
          <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;">
            <div class="row" style="gap:5px;"><span class="wx2-ctp">${d ? d.temp + '°' : '--'}</span>${!c.isLoc ? `<button type="button" class="wx2-cdel" data-wxd="${esc(c.id)}">×</button>` : ''}</div>
            <div class="hint" style="font-family:var(--mn);font-size:9.5px;margin-top:4px;">${d ? `最高 ${d.hi}° · 最低 ${d.lo}°` : '--'}</div>
          </div>
        </div>`;
      }).join('');

      lp.querySelectorAll('[data-wxc]').forEach(el => el.onclick = e => {
        if (e.target.closest('[data-wxd]')) return;
        curCityId = el.dataset.wxc; mode = 'det'; render();
        const picked = cities.find(x => x.id === curCityId);
        if (picked && picked.lat != null && !picked.data) fetchCity(picked);
      });
      lp.querySelectorAll('[data-wxd]').forEach(b => b.onclick = e => {
        e.stopPropagation();
        const st = p.getSt();
        st.weatherCities = cities.filter(x => x.id !== b.dataset.wxd);
        if (curCityId === b.dataset.wxd) curCityId = st.weatherCities[0]?.id;
        p.save(); render();
      });
      return;
    }

    const c = cities.find(x => x.id === curCityId) || cities[0];
    const d = c.data;
    tt.textContent = c.name;
    sb.textContent = c.isLoc ? '当前定位 · 点右上看其他城市' : `关注城市 ${c.data?.time || ''} · 点右上切卡片`;

    const dp = v.querySelector('#wx2-dp');
    const dots = `<div class="wx2-dots">${cities.map(x => `<button type="button" class="wx2-dot ${x.id === c.id ? 'on' : ''}" data-wxp="${esc(x.id)}"></button>`).join('')}</div>`;

    if (!d) {
      dp.innerHTML = `
        <div class="wx2-hero">
          <span class="wx2-loctg gs">${c.isLoc ? IC.pin : IC.cloud} ${c.isLoc ? '我的位置' : '关注城市'}</span>
          <div class="wx2-city">${esc(c.name)}</div>
          <div class="wx2-tmp">--°</div>
          <div class="wx2-desc">${c.lat == null ? '还没有获取定位' : '正在加载实时天气…'}</div>
          ${dots}
        </div>
        <div class="card gl" style="text-align:center;">
          <div class="hint" style="margin-bottom:10px;">点下方定位获取你现在的实时温度、降水预测和穿衣推荐；也可以点右上小卡片看台北、东京等城市。</div>
          <div class="btns">
            <button type="button" class="btn dk" id="wx2-go-loc">获取定位天气</button>
            <button type="button" class="btn" id="wx2-go-list">看其他城市卡片</button>
          </div>
        </div>
      `;
      dp.querySelector('#wx2-go-loc').onclick = locateMe;
      dp.querySelector('#wx2-go-list').onclick = () => { mode = 'list'; render(); };
      dp.querySelectorAll('[data-wxp]').forEach(b => b.onclick = () => { curCityId = b.dataset.wxp; render(); });
      return;
    }

    const days = d.days || [];
    const minAll = days.length ? Math.min(...days.map(x => x[2])) : d.lo;
    const maxAll = days.length ? Math.max(...days.map(x => x[3])) : d.hi;
    const span = Math.max(1, maxAll - minAll);
    const w = wearAdvice(d);

    dp.innerHTML = `
      <div class="wx2-hero">
        <span class="wx2-loctg gs">${c.isLoc ? IC.pin : IC.cloud} ${c.isLoc ? '我的位置' : `当地 ${esc(d.time)}`}</span>
        <div class="wx2-city">${esc(c.name)}</div>
        <div class="wx2-tmp">${d.temp}°</div>
        <div class="wx2-desc">${esc(d.desc)}</div>
        <div class="wx2-hl"><span>最高 ${d.hi}°</span><span>最低 ${d.lo}°</span><span>体感 ${d.feel}°</span></div>
        ${dots}
      </div>

      <div class="card gl">
        <div class="wx2-lbl">${IC.drop}<span>降水预测</span></div>
        <div style="font-size:12px;line-height:1.5;">${esc(d.rainNote)}</div>
        <div class="wx2-rbars">${(d.rain8 || []).map(r => `<div class="wx2-rcol"><div class="wx2-rbw"><div class="wx2-rb" style="height:${Math.max(8, r.pop)}%;opacity:${r.pop ? '.82' : '.2'};"></div></div><span class="wx2-rtm">${esc(r.lbl)}</span></div>`).join('')}</div>
      </div>

      ${(d.hours || []).length ? `<div class="card gl">
        <div class="wx2-lbl">${IC.clk}<span>逐小时预报</span></div>
        <div class="wx2-hrow">${d.hours.map(([tm, ic, tp, pop]) => `<div class="wx2-hit"><span class="wx2-htm">${esc(tm)}</span><span class="wx2-hpop">${pop >= 20 ? pop + '%' : ''}</span><span class="wx2-hic">${wIco(ic)}</span><span class="wx2-htp">${tp}°</span></div>`).join('')}</div>
      </div>` : ''}

      ${days.length ? `<div class="card gl">
        <div class="wx2-lbl">${IC.cal}<span>7 日天气预报</span></div>
        ${days.map(([nm, ic, lo, hi, pop, cur]) => {
          const left = ((lo - minAll) / span * 100).toFixed(1);
          const width = Math.max(12, ((hi - lo) / span * 100)).toFixed(1);
          const dot = cur !== undefined ? `<i class="wx2-ddot" style="left:${((cur - minAll) / span * 100).toFixed(1)}%;"></i>` : '';
          return `<div class="wx2-drow">
            <span style="font-weight:500;">${esc(nm)}</span>
            <span class="wx2-dic">${wIco(ic)}</span>
            <span class="wx2-dpop">${pop >= 20 ? pop + '%' : ''}</span>
            <div class="wx2-dbg"><div class="wx2-dbar" style="left:${left}%;width:${width}%;"></div>${dot}</div>
            <div class="row" style="gap:4px;"><span class="wx2-dt" style="color:var(--m);">${lo}°</span><span class="wx2-dt">${hi}°</span></div>
          </div>`;
        }).join('')}
      </div>` : ''}

      <div class="card gl">
        <div class="wx2-lbl">${IC.wear}<span>穿衣推荐</span></div>
        <div class="wx2-wear">
          <div class="wx2-wic">${IC.wear}</div>
          <div class="f1">
            <div style="font-size:12.5px;line-height:1.55;">${esc(w.main)}</div>
            <div class="wx2-wtags">${w.tags.map(tg => `<span class="tg dk">${esc(tg)}</span>`).join('')}</div>
          </div>
        </div>
      </div>

      <div class="wx2-mgrid">
        <div class="wx2-mc gl"><div class="wx2-lbl">${IC.thermo}<span>体感温度</span></div><div class="wx2-mv">${d.feel}°</div><div class="hint" style="font-size:10px;">${d.feel < d.temp ? '风吹略凉' : '与气温相近'}</div></div>
        <div class="wx2-mc gl"><div class="wx2-lbl">${IC.drop}<span>空气湿度</span></div><div class="wx2-mv">${d.hum}%</div><div class="hint" style="font-size:10px;">${d.hum >= 70 ? '空气较湿润' : '体感舒适'}</div></div>
        <div class="wx2-mc gl"><div class="wx2-lbl">${IC.wind}<span>风速</span></div><div class="wx2-mv">${d.wind}<span style="font-size:11px;margin-left:2px;">km/h</span></div><div class="hint" style="font-size:10px;">${d.wind >= 15 ? '风力略大' : '微风轻拂'}</div></div>
        <div class="wx2-mc gl"><div class="wx2-lbl">${IC.sunrise}<span>日出日落</span></div><div class="wx2-mv" style="font-size:17px;">${esc(d.sunrise)}</div><div class="hint" style="font-size:10px;">日落 ${esc(d.sunset)} · UV ${d.uv}</div></div>
      </div>
    `;

    dp.querySelectorAll('[data-wxp]').forEach(b => b.onclick = () => {
      curCityId = b.dataset.wxp; render();
      const picked = cities.find(x => x.id === curCityId);
      if (picked && picked.lat != null && !picked.data) fetchCity(picked);
    });
  }

  const vWx = document.getElementById('v-wx');
  if (vWx) {
    new MutationObserver(() => {
      if (vWx.classList.contains('on')) {
        buildShell();
        render();
        refreshStale();
      }
    }).observe(vWx, { attributes: true, attributeFilter: ['class'] });
  }
})();
