(() => {
  'use strict';
  if (window.__PINK_MUSIC_LOADED__) return;
  window.__PINK_MUSIC_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#v-music .mu-top{flex-shrink:0;padding:calc(10px + var(--st)) 12px 9px;display:flex;align-items:center;gap:8px;border-bottom:1px solid rgba(255,255,255,.72);}
#v-music .mu-pg{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:11px 14px 16px;display:none;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch;}
#v-music .mu-pg.on{display:flex;}
#v-music .mu-pg::-webkit-scrollbar{width:0;}
.mu-sec{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;}
.mu-sec b{font-size:13px;letter-spacing:.02em;}
.mu-sec span{font-size:10px;color:var(--ink2);opacity:.68;}
.mu-hero{border-radius:22px;padding:14px;display:flex;align-items:center;gap:13px;cursor:pointer;min-width:0;max-width:100%;}
.mu-hart{width:66px;height:66px;border-radius:18px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(145deg,var(--dk),rgba(58,58,64,.72));color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.14);}
.mu-hart b{font-family:var(--mn);font-size:23px;font-weight:300;line-height:1;}
.mu-hart span{font-family:var(--mn);font-size:8px;letter-spacing:.14em;opacity:.76;margin-top:3px;}
.mu-hrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%;padding:2px 0;}
.mu-plc{min-width:0;display:flex;flex-direction:column;gap:5px;cursor:pointer;}
.mu-plcov{width:100%;aspect-ratio:1;border-radius:17px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.92);box-shadow:var(--sh);transition:transform .12s,box-shadow .15s;}
.mu-plc:active .mu-plcov{transform:scale(.95);}
.mu-plcov.c1{background:linear-gradient(155deg,#e4e6ed,#c7ccd8);color:#3b4150;}
.mu-plcov.c2{background:linear-gradient(155deg,#ede3df,#d6c3bb);color:#5a4339;}
.mu-plcov.c3{background:linear-gradient(155deg,#e0e7e4,#c1cfc9);color:#364a42;}
.mu-pltag{position:absolute;top:6px;right:6px;font-family:var(--mn);font-size:7.5px;padding:1.5px 5px;border-radius:99px;background:rgba(255,255,255,.78);color:#2d2d30;}
.mu-plc.act .mu-plcov{border-color:var(--dk);box-shadow:0 0 0 1.5px var(--dk),var(--sh);}
.mu-grp{border-radius:18px;overflow:hidden;min-width:0;max-width:100%;}
.mu-tr{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--sep);cursor:pointer;min-width:0;}
.mu-tr:last-child{border-bottom:0;}
.mu-idx{width:20px;text-align:center;font-family:var(--mn);font-size:11px;color:var(--m);flex-shrink:0;}
.mu-tr.on .mu-idx,.mu-tr.on .mu-tn{color:var(--dk);font-weight:700;}
.mu-ti{flex:1;min-width:0;}
.mu-tn{font-size:12.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mu-ta{font-size:10px;color:var(--m);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mu-act{border:0;background:transparent;color:var(--m);padding:4px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}
.mu-act.lk{color:var(--dk);}

.mu-mini{flex-shrink:0;margin:0 14px 7px;height:52px;border-radius:99px;padding:5px 8px 5px 6px;display:flex;align-items:center;gap:9px;cursor:pointer;z-index:8;min-width:0;}
.mu-mdisc{width:40px;height:40px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:repeating-radial-gradient(#26262a 0 2px,#35353b 2px 4px,#1d1d21 4px 6px);border:1.5px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.15);animation:sp 10s linear infinite;}
.mu-mdisc.pa{animation-play-state:paused;}
.mu-mdisc i{width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,.92);display:block;}
.mu-dock{flex-shrink:0;margin:0 14px calc(10px + var(--sb));height:54px;border-radius:20px;display:grid;grid-template-columns:1fr 1fr;align-items:center;z-index:8;overflow:hidden;}
.mu-di{border:0;background:transparent;padding:0;margin:0;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:1.15;color:var(--m);cursor:pointer;font-family:inherit;font-weight:500;}
.mu-di svg{display:block;flex-shrink:0;}
.mu-di.on{color:var(--ink);font-weight:700;}
.mu-ic{width:34px;height:34px;padding:0;border-radius:50%;color:var(--ink);}
.mu-ic.lg{width:54px;height:54px;background:var(--dk);color:#fff;border:0;box-shadow:0 8px 20px rgba(0,0,0,.18);}

/* 全屏黑胶唱针播放页 */
.mu-player{position:absolute;inset:0;z-index:26;display:flex;flex-direction:column;overflow:hidden;transform:translateY(104%);transition:transform .34s cubic-bezier(.22,.88,.32,1);background:rgba(var(--ui-rgb),max(.76,calc(var(--ga) + .22)));backdrop-filter:blur(28px) saturate(135%);-webkit-backdrop-filter:blur(28px) saturate(135%);}
.mu-player.open{transform:translateY(0);}
.mu-ptop{display:flex;align-items:center;gap:8px;padding:calc(12px + var(--st)) 13px 6px;flex-shrink:0;}
.mu-phdt{flex:1;min-width:0;text-align:center;}
.mu-phdt b{font-size:14px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mu-phdt span{font-size:10px;color:var(--m);display:block;margin-top:1px;}
.mu-stage{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 18px;cursor:pointer;}
.mu-tt{position:relative;width:min(62vw,236px);height:min(66vw,248px);display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;}
.mu-arm{position:absolute;top:0;left:50%;width:92px;height:96px;transform-origin:14px 14px;transform:rotate(-24deg);transition:transform .38s cubic-bezier(.22,.88,.32,1);z-index:6;pointer-events:none;}
.mu-tt.playing .mu-arm{transform:rotate(-2deg);}
.vinyl-s,.mu-vinyl{width:min(54vw,210px);height:min(54vw,210px);border-radius:50%;padding:24px;background:repeating-radial-gradient(circle,#212125 0 2px,#2e2e34 2px 4px,#1b1b1f 4px 6px);border:6px solid rgba(255,255,255,.55);box-shadow:0 18px 40px rgba(0,0,0,.18);display:flex;align-items:center;justify-content:center;animation:sp 18s linear infinite;}
.mu-tt:not(.playing) .mu-vinyl{animation-play-state:paused;}
.mu-vcore{width:56%;height:56%;border-radius:50%;background:linear-gradient(155deg,#f6f6f9,#d8dae3);border:3px solid rgba(255,255,255,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--ink2);}
.mu-vcore span{font-family:var(--mn);font-size:8px;letter-spacing:.14em;opacity:.7;}
.mu-lyr{display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:12px 18px;height:min(66vw,248px);}
.mu-stage.lyr .mu-tt{display:none;}
.mu-stage.lyr .mu-lyr{display:flex;}
.mu-lyrl{font-family:var(--sf);font-size:13.5px;color:var(--m);opacity:.62;line-height:1.5;}
.mu-lyrl.cur{font-size:16px;color:var(--ink);opacity:1;font-weight:600;}
.mu-ctrl{flex-shrink:0;padding:4px 18px calc(18px + var(--sb));display:flex;flex-direction:column;gap:11px;}
.mu-mrow{display:flex;align-items:center;justify-content:space-around;}
.mu-mrow button{border:0;background:transparent;color:var(--ink2);display:flex;flex-direction:column;align-items:center;gap:2px;font-size:9px;cursor:pointer;font-family:inherit;}
.mu-mrow button.on{color:var(--dk);font-weight:700;}
.mu-prog{display:flex;flex-direction:column;gap:4px;}
.mu-prog input[type="range"]{width:100%;accent-color:var(--dk);}
.mu-times{display:flex;justify-content:space-between;font-family:var(--mn);font-size:9.5px;color:var(--m);}
.mu-main{display:flex;align-items:center;justify-content:space-between;padding:0 8px;}
.mu-vol{display:flex;align-items:center;gap:8px;font-family:var(--mn);font-size:9.5px;color:var(--m);}
.mu-vol input{flex:1;accent-color:var(--dk);}
.mu-sheet-mask{position:absolute;inset:0;z-index:40;background:rgba(30,30,32,.26);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:none;align-items:flex-end;justify-content:center;}
.mu-sheet-mask.show{display:flex;}
.mu-sheet{width:100%;max-height:64%;border-radius:24px 24px 0 0;padding:14px 14px calc(20px + var(--sb));overflow-y:auto;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const ico = (p, sz = 18, sw = 1.55) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    rec: ico('<circle cx="12" cy="12" r="8"/><path d="M9.8 14.2l1.4-4.2 4.2-1.4-1.4 4.2z"/>', 17),
    mine: ico('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', 17),
    play: ico('<polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/>', 17),
    pause: ico('<rect x="6.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/>', 17),
    prev: ico('<polygon points="18,6 9,12 18,18" fill="currentColor" stroke="none"/><rect x="6" y="6" width="2" height="12" rx=".8" fill="currentColor" stroke="none"/>', 17),
    next: ico('<polygon points="6,6 15,12 6,18" fill="currentColor" stroke="none"/><rect x="16" y="6" width="2" height="12" rx=".8" fill="currentColor" stroke="none"/>', 17),
    q: ico('<path d="M4 6h16M4 12h16M4 18h10"/>', 17),
    down: ico('<path d="M6 9l6 6 6-6"/>', 18),
    heart: f => `<svg width="17" height="17" viewBox="0 0 24 24" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>`,
    timer: ico('<circle cx="12" cy="13" r="7.2"/><path d="M12 9.5V13l2.2 1.5M9.5 3.5h5"/>', 17),
    loop: ico('<path d="M17 4l3 3-3 3"/><path d="M4 11V9a2 2 0 0 1 2-2h14"/><path d="M7 20l-3-3 3-3"/><path d="M20 13v2a2 2 0 0 1-2 2H4"/>', 17),
    lyr: ico('<path d="M5 7h14M5 12h10M5 17h12"/>', 17),
    vol: ico('<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>', 15),
    rain: ico('<path d="M17.5 14H7a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 7.5a3.5 3.5 0 0 1 .5 6.5z"/><path d="M8.5 17.5l-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5"/>', 26),
    fire: ico('<path d="M12 3c2.5 3.5 5 5.8 5 9.8a5 5 0 0 1-10 0c0-2.5 1.2-4.2 2.4-5.5.3 1.4 1.2 2.2 2.1 2.2-.3-2.5-.2-4.5.5-6.5z"/>', 26),
    wind: ico('<path d="M4 9h11.5a2.5 2.5 0 1 0-2.2-3.7M3 13h14.5a2.5 2.5 0 1 1-2.2 3.7M5 17h6"/>', 26),
    disc: ico('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/>', 26),
    ext: ico('<path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>', 14),
    del: ico('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', 14)
  };

  const AMBIENT = [
    { id: 'rain', kind: 'rain', cls: 'c1', name: '雨窗细雨', artist: '白噪音 · 静音可听', tag: 'RAIN', lines: ['玻璃窗上起了一层薄雾', '雨点轻轻敲着窗台', '刚好适合戴上耳机发会儿呆', '今天也不用那么着急'] },
    { id: 'fire', kind: 'fire', cls: 'c2', name: '壁炉轻响', artist: '白噪音 · 温暖木柴', tag: 'FIRE', lines: ['房间里很安静，温度刚刚好', '偶尔响起一声轻轻的木柴爆裂', '把没说完的心事先放在这里', '慢慢暖起来吧'] },
    { id: 'wind', kind: 'wind', cls: 'c3', name: '深夜柔风', artist: '白噪音 · 助眠呼吸', tag: 'WIND', lines: ['晚风从窗缝轻轻吹进来', '一呼一吸都放慢一点', '安静听一会儿风声', '晚安，明天见'] }
  ];

  let _adb = null;
  const openDB = () => _adb || (_adb = new Promise((rs, rj) => {
    const r = indexedDB.open('PinkMiniPhoneDB', 2);
    r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv'); if (!d.objectStoreNames.contains('audio')) d.createObjectStore('audio'); };
    r.onsuccess = () => rs(r.result); r.onerror = () => rj(r.error);
  }));
  const audioGet = async k => { const d = await openDB(); return new Promise((rs, rj) => { const r = d.transaction('audio', 'readonly').objectStore('audio').get(k); r.onsuccess = () => rs(r.result); r.onerror = () => rj(r.error); }); };
  const audioPut = async (k, v) => { const d = await openDB(); return new Promise((rs, rj) => { const r = d.transaction('audio', 'readwrite').objectStore('audio').put(v, k); r.onsuccess = rs; r.onerror = () => rj(r.error); }); };
  const audioDel = async k => { const d = await openDB(); return new Promise((rs, rj) => { const r = d.transaction('audio', 'readwrite').objectStore('audio').delete(k); r.onsuccess = rs; r.onerror = () => rj(r.error); }); };

  const wavCache = {};
  function makeAmbientWav(kind) {
    if (wavCache[kind]) return wavCache[kind];
    const sr = 22050, sec = 4, n = sr * sec, fade = Math.floor(sr * .25), data = new Float32Array(n);
    let lp1 = 0, lp2 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1; let v = 0;
      if (kind === 'rain') { lp1 = (lp1 + .16 * w) / 1.16; lp2 = (lp2 + .045 * lp1) / 1.045; v = (lp1 * .62 + lp2 * .42 + (Math.random() > .996 ? (Math.random() * 2 - 1) * .22 : 0)) * .95; }
      else if (kind === 'fire') { lp1 = (lp1 + .03 * w) / 1.03; v = lp1 * 1.55 * (.78 + .22 * Math.sin(i * .00055)) + (Math.random() > .9988 ? (Math.random() * 2 - 1) * .78 : 0); }
      else { lp1 = (lp1 + .022 * w) / 1.022; v = lp1 * 2.1 * (.58 + .42 * Math.sin((i / n) * Math.PI * 2 * 2)); }
      data[i] = Math.max(-.95, Math.min(.95, v));
    }
    for (let i = 0; i < fade; i++) { const t = i / fade; data[i] = data[i] * t + data[n - fade + i] * (1 - t); }
    const buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf), ws = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true);
    dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) dv.setInt16(44 + i * 2, Math.round(data[i] * 32767), true);
    return (wavCache[kind] = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
  }

  let curTab = 'rec', curId = 'rain', playing = false, showLyr = false, slpMin = 0, slpTm = null, loopMode = 'list', curBlobUrl = null, built = false;
  const fmtSec = s => { if (!isFinite(s) || s < 0) return '00:00'; const m = Math.floor(s / 60), sc = Math.floor(s % 60); return `${String(m).padStart(2, '0')}:${String(sc).padStart(2, '0')}`; };
  const getAu = () => { const a = document.getElementById('bg-audio'); if (a) a.setAttribute('playsinline', ''); return a; };

  function allTracks() {
    const p = P(), st = p ? p.getSt() : null;
    const mp3s = (st?.music?.tracks || []).map(t => ({
      id: t.id, kind: 'mp3', cls: 'c1', name: t.name, artist: '本地导入 · MP3', tag: 'MP3',
      lines: [t.name, '本地收藏的音乐', '戴上耳机慢慢听']
    }));
    return [...AMBIENT, ...mp3s];
  }
  const getFavs = () => {
    const p = P(), st = p?.getSt(); if (!st) return new Set(['rain']);
    if (!Array.isArray(st.music.favs)) st.music.favs = ['rain'];
    return new Set(st.music.favs);
  };
  const toggleFav = id => {
    const p = P(), st = p?.getSt(); if (!st) return;
    const s = getFavs(); s.has(id) ? s.delete(id) : s.add(id);
    st.music.favs = [...s]; p.save(); syncUI();
  };

  function buildShell() {
    const v = document.getElementById('v-music'); if (!v || built) return;
    built = true;
    v.innerHTML = `
      <div class="mu-top gh">
        <button type="button" class="btn sq" id="mu-home">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="mu-tt">音乐</div><span class="top-s">只管听歌 · 静音模式也可出声</span></div>
        <button type="button" class="btn sm dk" id="mu-mp3">+ MP3</button>
      </div>
      <div class="mu-pg on" id="mu-pg-rec">
        <div class="mu-hero gl" id="mu-daily">
          <div class="mu-hart"><b id="mu-day">18</b><span>DAILY</span></div>
          <div class="f1">
            <span class="tg" style="margin-bottom:5px;">静音也能听</span>
            <div style="font-family:var(--sf);font-size:16px;font-weight:600;">今日安静氛围</div>
            <div class="hint" style="margin-top:2px;">雨窗细雨 · 轻柔循环，切去微聊不断声。</div>
          </div>
        </div>
        <div class="mu-sec"><b>白噪音氛围</b><span>点击即播</span></div>
        <div class="mu-hrow" id="mu-amb"></div>
        <div class="mu-sec"><b>全部曲目</b><span id="mu-all-cnt">3 首</span></div>
        <div class="mu-grp gl" id="mu-rec-list"></div>
      </div>
      <div class="mu-pg" id="mu-pg-mine">
        <div class="mu-sec"><b>本地歌曲</b><button type="button" class="btn sm dk" id="mu-mp3-2">+ 导入 MP3</button></div>
        <div class="mu-grp gl" id="mu-mp3-list"></div>
        <div class="mu-sec"><b>我喜欢的</b><span id="mu-fav-cnt">0 首</span></div>
        <div class="mu-grp gl" id="mu-fav-list"></div>
        <div class="mu-sec"><b>外部歌单</b><button type="button" class="btn sm" id="mu-add-lk">+ 添加</button></div>
        <div class="mu-grp gl" id="mu-lnk-list"></div>
      </div>
      <div class="mu-mini gl" id="mu-mini">
        <div class="mu-mdisc pa" id="mu-mdisc"><i></i></div>
        <div class="f1">
          <div class="mu-tn" id="mu-mnm">雨窗细雨</div>
          <div class="mu-ta" id="mu-mar">点击试听 · 静音也可出声</div>
        </div>
        <button type="button" class="btn mu-ic" id="mu-mplay">${IC.play}</button>
        <button type="button" class="btn mu-ic" id="mu-mq">${IC.q}</button>
      </div>
      <nav class="mu-dock gh">
        <button type="button" class="mu-di on" data-mutb="rec">${IC.rec}<span>发现</span></button>
        <button type="button" class="mu-di" data-mutb="mine">${IC.mine}<span>我的</span></button>
      </nav>
      <div class="mu-player" id="mu-player">
        <div class="mu-ptop">
          <button type="button" class="btn sq" id="mu-pdown">${IC.down}</button>
          <div class="mu-phdt"><b id="mu-pnm">雨窗细雨</b><span id="mu-par">白噪音 · 无缝循环</span></div>
          <button type="button" class="btn sq" id="mu-pq">${IC.q}</button>
        </div>
        <div class="mu-stage" id="mu-stage">
          <div class="mu-tt" id="mu-tt-wrap">
            <svg class="mu-arm" viewBox="0 0 92 96" fill="none">
              <circle cx="14" cy="14" r="10" fill="rgba(255,255,255,.92)" stroke="#3a3a40" stroke-width="1.5"/>
              <circle cx="14" cy="14" r="4" fill="#3a3a40"/>
              <path d="M18 22 L42 64 L52 78" stroke="#3a3a40" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="47" y="75" width="12" height="16" rx="3" transform="rotate(-18 53 83)" fill="#222225"/>
            </svg>
            <div class="mu-vinyl"><div class="mu-vcore"><div id="mu-pcov"></div><span>SOFT MIST</span></div></div>
          </div>
          <div class="mu-lyr" id="mu-lyr"></div>
          <div class="hint" id="mu-phint" style="font-size:9.5px;margin-top:4px;">轻点唱片切换氛围词</div>
        </div>
        <div class="mu-ctrl">
          <div class="mu-mrow">
            <button type="button" id="mu-pfav"></button>
            <button type="button" id="mu-pslp">${IC.timer}<span>定时</span></button>
            <button type="button" id="mu-pmode">${IC.loop}<span>列表</span></button>
            <button type="button" id="mu-plyrb">${IC.lyr}<span>氛围词</span></button>
          </div>
          <div class="mu-prog">
            <input type="range" id="mu-seek" min="0" max="100" value="0"/>
            <div class="mu-times"><span id="mu-pcur">LOOP</span><span id="mu-pdur">∞</span></div>
          </div>
          <div class="mu-main">
            <button type="button" class="btn mu-ic" id="mu-pprev">${IC.prev}</button>
            <button type="button" class="btn mu-ic lg" id="mu-pplay">${IC.play}</button>
            <button type="button" class="btn mu-ic" id="mu-pnext">${IC.next}</button>
          </div>
          <div class="mu-vol">
            <span style="display:flex;">${IC.vol}</span>
            <input type="range" id="mu-pvr" min="0" max="100" value="65"/>
            <span id="mu-pvv" style="width:32px;text-align:right;">65%</span>
          </div>
        </div>
      </div>
      <div class="mu-sheet-mask" id="mu-smask"><div class="mu-sheet gh" id="mu-sheet"></div></div>
    `;

    v.querySelector('#mu-day').textContent = String(new Date().getDate()).padStart(2, '0');
    v.querySelector('#mu-home').onclick = () => P()?.goV('home');
    v.querySelector('#mu-mp3').onclick = v.querySelector('#mu-mp3-2').onclick = () => {
      const fi = document.getElementById('f-mp3'); if (fi) { fi.value = ''; fi.click(); }
    };
    v.querySelector('#mu-daily').onclick = () => playTrack('rain', true);
    v.querySelector('#mu-mini').onclick = e => { if (!e.target.closest('button')) v.querySelector('#mu-player').classList.add('open'); };
    v.querySelector('#mu-mplay').onclick = e => { e.stopPropagation(); togglePlay(); };
    v.querySelector('#mu-pdown').onclick = () => v.querySelector('#mu-player').classList.remove('open');
    v.querySelector('#mu-pplay').onclick = togglePlay;
    v.querySelector('#mu-pprev').onclick = () => step(-1);
    v.querySelector('#mu-pnext').onclick = () => step(1);
    v.querySelector('#mu-stage').onclick = v.querySelector('#mu-plyrb').onclick = () => { showLyr = !showLyr; syncUI(); };
    v.querySelector('#mu-pfav').onclick = () => toggleFav(curId);
    v.querySelector('#mu-pmode').onclick = () => {
      loopMode = loopMode === 'one' ? 'list' : 'one';
      const au = getAu(), t = curTr();
      if (au && t) au.loop = (t.kind !== 'mp3' || loopMode === 'one');
      syncUI(); P()?.toast(loopMode === 'one' ? '单曲循环' : '列表循环');
    };
    v.querySelector('#mu-pvr').oninput = e => {
      const val = +e.target.value, st = P()?.getSt();
      if (st) { st.music.volume = val; P().save(); }
      const au = getAu(); if (au) au.volume = val / 100;
      v.querySelector('#mu-pvv').textContent = val + '%';
    };
    v.querySelector('#mu-seek').oninput = e => {
      const au = getAu(), t = curTr();
      if (au && t?.kind === 'mp3' && isFinite(au.duration) && au.duration > 0) {
        au.currentTime = (+e.target.value / 100) * au.duration;
      }
    };
    v.querySelectorAll('[data-mutb]').forEach(b => b.onclick = () => {
      curTab = b.dataset.mutb;
      v.querySelectorAll('[data-mutb]').forEach(x => x.classList.toggle('on', x === b));
      v.querySelectorAll('.mu-pg').forEach(p => p.classList.remove('on'));
      v.querySelector('#mu-pg-' + curTab).classList.add('on');
      v.querySelector('#mu-tt').textContent = curTab === 'rec' ? '音乐' : '我的音乐';
    });
    v.querySelector('#mu-mq').onclick = e => { e.stopPropagation(); openQueue(); };
    v.querySelector('#mu-pq').onclick = openQueue;
    v.querySelector('#mu-pslp').onclick = openSleep;
    v.querySelector('#mu-smask').onclick = e => { if (e.target === v.querySelector('#mu-smask')) v.querySelector('#mu-smask').classList.remove('show'); };
    v.querySelector('#mu-add-lk').onclick = () => {
      const p = P(); if (!p) return;
      p.oM('添加外部歌单', `<div class="fld"><input class="inp" id="mulk-n" placeholder="歌单名（如 QQ音乐学习歌单）"/></div><div class="fld"><input class="inp" id="mulk-u" type="url" placeholder="https://..."/></div><button class="btn dk" style="width:100%;" id="mulk-ok">保存</button>`);
      document.getElementById('mulk-ok').onclick = () => {
        const name = document.getElementById('mulk-n').value.trim(), url = document.getElementById('mulk-u').value.trim();
        if (!name || !url) return;
        p.getSt().music.links.unshift({ id: p.uid('lk'), name, url }); p.save(); p.cM(); syncUI();
      };
    };

    const au = getAu();
    if (au) {
      au.addEventListener('timeupdate', updateProgress);
      au.addEventListener('loadedmetadata', updateProgress);
      au.addEventListener('ended', () => { if (loopMode === 'list') step(1); });
    }
  }

  const curTr = () => allTracks().find(x => x.id === curId) || AMBIENT[0];

  function updateProgress() {
    const v = document.getElementById('v-music'); if (!v || !built) return;
    const au = getAu(), t = curTr(), sk = v.querySelector('#mu-seek'), cEl = v.querySelector('#mu-pcur'), dEl = v.querySelector('#mu-pdur');
    if (t.kind === 'mp3' && au && isFinite(au.duration) && au.duration > 0) {
      sk.disabled = false; sk.value = Math.round((au.currentTime / au.duration) * 100);
      cEl.textContent = fmtSec(au.currentTime); dEl.textContent = fmtSec(au.duration);
    } else {
      sk.disabled = true; sk.value = 0; cEl.textContent = 'LOOP'; dEl.textContent = '∞';
    }
  }

  async function playTrack(id, autoPlay = true) {
    const p = P(), st = p?.getSt(), au = getAu(); if (!au) return;
    const list = allTracks(), t = list.find(x => x.id === id) || list[0];
    const same = curId === t.id && !!au.src;
    curId = t.id;
    if (st) { st.music.curId = curId; p.save(); }

    if (!same) {
      if (t.kind === 'mp3') {
        try {
          const blob = await audioGet('mp3_' + t.id);
          if (!blob) { p?.toast('这首歌的音频没找到'); return; }
          if (curBlobUrl) URL.revokeObjectURL(curBlobUrl);
          curBlobUrl = URL.createObjectURL(blob);
          au.src = curBlobUrl;
        } catch (_) { p?.toast('读取本地歌曲失败'); return; }
      } else {
        au.src = makeAmbientWav(t.kind);
      }
    }
    au.loop = (t.kind !== 'mp3' || loopMode === 'one');
    au.volume = ((st?.music?.volume ?? 65) / 100);

    if (autoPlay) {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
      au.play().then(() => { playing = true; syncUI(); }).catch(() => { playing = false; syncUI(); p?.toast('再点一次播放按钮即可出声'); });
    } else {
      syncUI();
    }
  }

  function togglePlay() {
    const au = getAu(); if (!au) return;
    if (!au.src) return playTrack(curId, true);
    if (playing) { au.pause(); playing = false; syncUI(); }
    else {
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (_) {}
      au.play().then(() => { playing = true; syncUI(); }).catch(() => playTrack(curId, true));
    }
  }
  const step = d => { const list = allTracks(); const i = list.findIndex(x => x.id === curId); playTrack(list[(i + d + list.length) % list.length].id, true); };

  function syncTapeWidgets() {
    const t = curTr();
    document.querySelectorAll('.tape-w').forEach(el => {
      el.classList.toggle('pa', !playing);
      const ts = el.querySelector('.js-ts'), tn = el.querySelector('.js-tn');
      if (ts) ts.textContent = playing ? 'PLAY' : 'PAUSE';
      if (tn) tn.textContent = t ? t.name : '点击播放';
    });
  }

  function syncUI() {
    syncTapeWidgets();
    const v = document.getElementById('v-music'); if (!v || !built) return;
    const p = P(), st = p?.getSt(), esc = p ? p.esc : s => s, t = curTr(), list = allTracks(), favs = getFavs();
    const vol = st?.music?.volume ?? 65;

    v.querySelector('#mu-mnm').textContent = t.name;
    v.querySelector('#mu-mar').textContent = playing ? `正在播放 · ${t.artist}` : t.artist;
    v.querySelector('#mu-mdisc').classList.toggle('pa', !playing);
    v.querySelector('#mu-mplay').innerHTML = playing ? IC.pause : IC.play;

    v.querySelector('#mu-pnm').textContent = t.name;
    v.querySelector('#mu-par').textContent = t.artist;
    v.querySelector('#mu-pplay').innerHTML = playing ? IC.pause : IC.play;
    v.querySelector('#mu-tt-wrap').classList.toggle('playing', playing);
    v.querySelector('#mu-pcov').innerHTML = t.kind === 'rain' ? IC.rain : t.kind === 'fire' ? IC.fire : t.kind === 'wind' ? IC.wind : IC.disc;
    v.querySelector('#mu-pfav').innerHTML = IC.heart(favs.has(t.id)) + `<span>${favs.has(t.id) ? '已喜欢' : '喜欢'}</span>`;
    v.querySelector('#mu-pfav').classList.toggle('on', favs.has(t.id));
    v.querySelector('#mu-pslp').innerHTML = IC.timer + `<span>${slpMin ? slpMin + '分' : '定时'}</span>`;
    v.querySelector('#mu-pslp').classList.toggle('on', !!slpMin);
    v.querySelector('#mu-pmode').innerHTML = IC.loop + `<span>${loopMode === 'one' ? '单曲' : '列表'}</span>`;
    v.querySelector('#mu-lyr').innerHTML = (t.lines || []).map((l, i) => `<div class="mu-lyrl ${i === 1 ? 'cur' : ''}">${esc(l)}</div>`).join('');
    v.querySelector('#mu-stage').classList.toggle('lyr', showLyr);
    v.querySelector('#mu-phint').textContent = showLyr ? '轻点返回黑胶唱片' : '轻点唱片切换氛围词';
    v.querySelector('#mu-plyrb').classList.toggle('on', showLyr);
    v.querySelector('#mu-pvr').value = vol; v.querySelector('#mu-pvv').textContent = vol + '%';
    updateProgress();

    v.querySelector('#mu-amb').innerHTML = AMBIENT.map(a => `<div class="mu-plc ${curId === a.id ? 'act' : ''}" data-muid="${a.id}"><div class="mu-plcov ${a.cls}"><span class="mu-pltag">${a.tag}</span>${IC[a.kind]}</div><div class="mu-tn" style="font-size:11.5px;">${a.name}</div><div class="hint" style="font-size:9.5px;margin-top:-2px;">${curId === a.id && playing ? '正在播放' : '点击即听'}</div></div>`).join('');

    const rowH = (x, i, canDel) => `<div class="mu-tr ${curId === x.id ? 'on' : ''}" data-muid="${esc(x.id)}"><span class="mu-idx">${curId === x.id && playing ? '•' : i + 1}</span><div class="mu-ti"><div class="mu-tn">${esc(x.name)}</div><div class="mu-ta">${esc(x.artist)}</div></div><button type="button" class="mu-act ${favs.has(x.id) ? 'lk' : ''}" data-mufav="${esc(x.id)}">${IC.heart(favs.has(x.id))}</button>${canDel ? `<button type="button" class="mu-act" data-mudel="${esc(x.id)}">${IC.del}</button>` : ''}</div>`;

    v.querySelector('#mu-all-cnt').textContent = `${list.length} 首`;
    v.querySelector('#mu-rec-list').innerHTML = list.map((x, i) => rowH(x, i, false)).join('');

    const mp3s = list.filter(x => x.kind === 'mp3');
    v.querySelector('#mu-mp3-list').innerHTML = mp3s.length ? mp3s.map((x, i) => rowH(x, i, true)).join('') : `<div class="hint" style="padding:14px 12px;text-align:center;">点右上「+ MP3」从手机「文件」导入歌曲</div>`;

    const fvList = list.filter(x => favs.has(x.id));
    v.querySelector('#mu-fav-cnt').textContent = `${fvList.length} 首`;
    v.querySelector('#mu-fav-list').innerHTML = fvList.length ? fvList.map((x, i) => rowH(x, i, false)).join('') : `<div class="hint" style="padding:12px;text-align:center;">点右侧爱心收藏喜欢的声音</div>`;

    const links = st?.music?.links || [];
    v.querySelector('#mu-lnk-list').innerHTML = links.length ? links.map(l => `<div class="mu-tr"><a class="mu-ti" href="${esc(l.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;"><div class="mu-tn">${esc(l.name)}</div><div class="mu-ta">${esc(l.url)}</div></a><span class="mu-act">${IC.ext}</span><button type="button" class="mu-act" data-muld="${esc(l.id)}">${IC.del}</button></div>`).join('') : `<div class="hint" style="padding:12px;text-align:center;">点右上「+ 添加」贴上 QQ 音乐 / 网易云歌单链接</div>`;

    v.querySelectorAll('[data-muid]').forEach(el => el.onclick = e => {
      if (e.target.closest('[data-mufav],[data-mudel]')) return;
      if (curId === el.dataset.muid) togglePlay(); else playTrack(el.dataset.muid, true);
    });
    v.querySelectorAll('[data-mufav]').forEach(b => b.onclick = e => { e.stopPropagation(); toggleFav(b.dataset.mufav); });
    v.querySelectorAll('[data-mudel]').forEach(b => b.onclick = async e => {
      e.stopPropagation(); const id = b.dataset.mudel;
      await audioDel('mp3_' + id).catch(() => {});
      st.music.tracks = st.music.tracks.filter(x => x.id !== id);
      if (Array.isArray(st.music.favs)) st.music.favs = st.music.favs.filter(x => x !== id);
      if (curId === id) { getAu()?.pause(); playing = false; curId = 'rain'; }
      p.save(); syncUI(); p.toast('已删除');
    });
    v.querySelectorAll('[data-muld]').forEach(b => b.onclick = () => {
      st.music.links = st.music.links.filter(x => x.id !== b.dataset.muld); p.save(); syncUI();
    });
  }

  function openQueue() {
    const v = document.getElementById('v-music'), p = P(); if (!v || !p) return;
    const list = allTracks();
    v.querySelector('#mu-sheet').innerHTML = `<div class="mu-sec" style="margin-bottom:8px;"><b>播放队列 (${list.length})</b><button type="button" class="btn sm" id="mu-shx">收起</button></div><div class="mu-grp gl">${list.map((t, i) => `<div class="mu-tr ${t.id === curId ? 'on' : ''}" data-muqt="${p.esc(t.id)}"><span class="mu-idx">${i + 1}</span><div class="mu-ti"><div class="mu-tn">${p.esc(t.name)}</div><div class="mu-ta">${p.esc(t.artist)}</div></div></div>`).join('')}</div>`;
    v.querySelector('#mu-smask').classList.add('show');
    v.querySelector('#mu-shx').onclick = () => v.querySelector('#mu-smask').classList.remove('show');
    v.querySelectorAll('[data-muqt]').forEach(el => el.onclick = () => { playTrack(el.dataset.muqt, true); v.querySelector('#mu-smask').classList.remove('show'); });
  }
  function openSleep() {
    const v = document.getElementById('v-music'), p = P(); if (!v || !p) return;
    v.querySelector('#mu-sheet').innerHTML = `<div class="mu-sec" style="margin-bottom:10px;"><b>定时关闭</b><button type="button" class="btn sm" id="mu-shx">取消</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">${[0, 15, 30, 60].map(m => `<button type="button" class="btn ${slpMin === m ? 'dk' : ''}" data-musl="${m}">${m ? m + ' 分钟后停播' : '不定时'}</button>`).join('')}</div>`;
    v.querySelector('#mu-smask').classList.add('show');
    v.querySelector('#mu-shx').onclick = () => v.querySelector('#mu-smask').classList.remove('show');
    v.querySelectorAll('[data-musl]').forEach(b => b.onclick = () => {
      slpMin = +b.dataset.musl; clearTimeout(slpTm);
      if (slpMin) slpTm = setTimeout(() => { getAu()?.pause(); playing = false; slpMin = 0; syncUI(); p.toast('定时到了，已停播'); }, slpMin * 6e4);
      v.querySelector('#mu-smask').classList.remove('show'); syncUI(); p.toast(slpMin ? `${slpMin} 分钟后停播` : '已取消定时');
    });
  }

  document.addEventListener('change', async e => {
    if (e.target?.id !== 'f-mp3' || !P()) return;
    const f = e.target.files?.[0]; if (!f) return;
    e.stopImmediatePropagation();
    const p = P(), st = p.getSt(), id = p.uid('t');
    try {
      await audioPut('mp3_' + id, f);
      st.music.tracks.unshift({ id, name: f.name.replace(/\.[^.]+$/, '') });
      p.save();
      playTrack(id, true);
      p.toast('已导入并开始播放');
    } catch (_) { p.toast('音频太大，保存失败'); }
  }, true);

  document.addEventListener('click', e => {
    const tape = e.target?.closest?.('#pager .tape-w');
    if (!tape || document.getElementById('v-home')?.classList.contains('is-ed')) return;
    e.stopImmediatePropagation(); e.preventDefault();
    togglePlay();
  }, true);

  const vMus = document.getElementById('v-music');
  if (vMus) {
    new MutationObserver(() => {
      if (vMus.classList.contains('on')) { buildShell(); syncUI(); }
    }).observe(vMus, { attributes: true, attributeFilter: ['class'] });
  }
  const pgEl = document.getElementById('pager');
  if (pgEl) new MutationObserver(() => setTimeout(syncTapeWidgets, 0)).observe(pgEl, { childList: true });
  setTimeout(() => { const st = P()?.getSt(); if (st?.music?.curId) curId = st.music.curId; syncTapeWidgets(); }, 450);
})();
