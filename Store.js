(() => {
  'use strict';
  if (window.__PINK_STORE_LOADED__) return;
  window.__PINK_STORE_LOADED__ = true;

  const P = () => window.__PP__;
  const H = () => window.__PINK_HOME__;

  const css = `
#v-store .st-pad{flex:1;min-height:0;overflow-y:auto;padding:10px 14px 16px;display:flex;flex-direction:column;gap:10px;}
#v-store .st-pad::-webkit-scrollbar{width:0;}
.st-hero{border-radius:22px;padding:14px;display:flex;align-items:center;gap:12px;}
.st-hico{width:46px;height:46px;border-radius:15px;background:var(--dk);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.st-cats{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 0;}
.st-cats::-webkit-scrollbar{display:none;}
.st-card{border-radius:20px;padding:11px 12px;display:flex;align-items:center;gap:11px;min-width:0;}
.st-ico{width:44px;height:44px;border-radius:14px;background:rgba(var(--ui-rgb),.72);border:1px solid rgba(255,255,255,.88);box-shadow:var(--ss);display:flex;align-items:center;justify-content:center;color:var(--ink2);flex-shrink:0;}
.st-acts{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;}
.st-log{margin-top:7px;padding:7px 9px;border-radius:11px;background:rgba(var(--ui-rgb),.48);font-size:11px;line-height:1.55;color:var(--ink2);}
.st-updot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#b8384e;margin-left:4px;vertical-align:middle;}
.st-wico-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:4px;}
.st-wico-b{height:38px;border-radius:11px;border:1px solid rgba(255,255,255,.78);background:rgba(var(--ui-rgb),.55);color:var(--ink2);display:flex;align-items:center;justify-content:center;cursor:pointer;}
.st-wico-b.on{background:var(--dk);color:#fff;border-color:transparent;}
#v-webclip .wc-frame{flex:1;min-height:0;width:100%;border:0;background:#fff;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const svg = (p, sz = 20) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const APP_SVG = svg('<path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/><path d="M9.5 13.5h5M12 11v5"/>', 21);

  const ICONS = {
    store: APP_SVG,
    chat: svg('<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6z"/>'),
    he: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/>'),
    me: svg('<rect x="4" y="5" width="16" height="14" rx="3"/><circle cx="9.5" cy="11" r="2"/><path d="M6.5 16c.8-1.8 2-2.5 3-2.5s2.2.7 3 2.5"/><path d="M14.5 10.5h3M14.5 13.5h2"/>'),
    ol: svg('<path d="M5 4h11a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4z"/><path d="M9 9h5M9 13h4"/>'),
    wb: svg('<path d="M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2V5zM20 5a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2V5z"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>'),
    weather: svg('<path d="M17.5 18H6.5a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 16.9 9a4.5 4.5 0 0 1 .6 9z"/>'),
    calendar: svg('<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8 3.5v3M16 3.5v3M4 9.5h16"/>'),
    memorial: svg('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'),
    music: svg('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
    game: svg('<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8.5 10.2v3.6M6.7 12h3.6"/><circle cx="15.2" cy="11.1" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12.9" r=".9" fill="currentColor" stroke="none"/>'),
    focus: svg('<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 1.5M9.5 3h5M12 3v2.5"/>'),
    ledger: svg('<rect x="5" y="4" width="14" height="16" rx="2.5"/><path d="M9 9h6M9 13h4M9 16.5h2"/>'),
    tarot: svg('<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M12 8.5l1.1 2.4 2.6.4-1.9 1.8.4 2.6-2.2-1.2-2.2 1.2.4-2.6-1.9-1.8 2.6-.4z"/>'),
    globe: svg('<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5"/><line x1="3.8" y1="12" x2="20.2" y2="12"/>'),
    spark: svg('<path d="M12 3l2.1 6.1L20 11l-5.9 1.9L12 19l-2.1-6.1L4 11l5.9-1.9z"/>'),
    note: svg('<path d="M6 4h9l4 4v12a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V5.5A1.5 1.5 0 0 1 6.5 4z"/><path d="M9 12h6M9 16h4"/>'),
    link: svg('<path d="M10 13a5 5 0 0 0 7.1.2l2.1-2.1a5 5 0 0 0-7.1-7.1l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.1-.2L4.8 12.9a5 5 0 0 0 7.1 7.1l1.2-1.2"/>')
  };

  /* 内置官方货架目录（即使 offline 或没传 apps.json 也能完美运行） */
  const BUILTIN_CATALOG = [
    { id: 'clock', name: '时钟', mod: 'Clock.js', type: 'optional', icon: 'clock', version: '1.1.0', desc: '世界时钟 · 闹钟 · 秒表 · 计时器', notes: '新增完整闹钟、0.01秒秒表和圆环计时器；支持搜索全球城市与时差拨轮。' },
    { id: 'weather', name: '天气', mod: 'Weather.js', type: 'optional', icon: 'weather', version: '1.0.0', desc: '7日温差条 · 逐小时 · 穿衣建议', notes: '黑白灰毛玻璃苹果风天气详情页与多城市缩略卡片。' },
    { id: 'calendar', name: '日历', mod: 'Calendar.js', type: 'optional', icon: 'calendar', version: '1.0.0', desc: '双指捏合缩放纯日历 · 节日提醒', notes: '支持双指捏合缩放与单日事项滑出查看。' },
    { id: 'memorial', name: '纪念', mod: 'Memorial.js', type: 'optional', icon: 'memorial', version: '1.0.0', desc: '照片底图倒数日 · 经期关怀', notes: '支持每张卡片单独换照片底图，并结合剧情写入贴心叮嘱。' },
    { id: 'music', name: '音乐', mod: 'Music.js', type: 'optional', icon: 'music', version: '1.2.0', desc: '黑胶唱针全屏 · 静音穿透白噪音', notes: '纯净听歌版，支持本地 MP3 与后台不中断播放。' },
    { id: 'game', name: '游戏厅', mod: 'Game.js', type: 'optional', icon: 'game', version: '1.1.0', desc: '12 款零 emoji 细线解压小游戏', notes: '接入原生 4×6 跨页桌面网格，可自由拖拽换页。' },
    { id: 'wechat', name: '微聊', mod: 'WeChat.js', type: 'core', go: 'chat', icon: 'chat', version: '2.5.0', desc: '男主故事生活圈 · 群聊 · 表情防OOC', notes: '新增群聊多人接龙、整段全选批量导入表情链接、语音转文字与按人设防OOC开关。' },
    { id: 'link', name: '线下小说', mod: 'Link.js', type: 'core', go: 'ol', icon: 'ol', version: '1.3.0', desc: 'Kelivo 分段排版 · 线上线下联动', notes: '升级为场景头 + 毛玻璃旁白块 + 左竖线对话排版，支持一键收藏进记忆区。' },
    { id: 'he', name: '他', mod: 'He.js', type: 'core', icon: 'he', version: '1.1.0', desc: 'TA 的人设卡与共用世界书挂载', notes: '专注管理角色档案与线上线下共用的世界书开关。' },
    { id: 'me', name: 'ME', mod: 'Me.js', type: 'core', icon: 'me', version: '1.1.0', desc: '我的多套身份人设管理', notes: '按不同故事线独立切换我的人设卡。' },
    { id: 'wb', name: '世界书', mod: 'Wb.js', type: 'core', go: 'wb', icon: 'wb', version: '1.1.0', desc: 'Kelivo 双层折叠词条管理', notes: '支持整本导入导出、合集整理、关键词/常驻与优先级调节。' },
    { id: 'store', name: '应用商店', mod: 'Store.js', type: 'core', go: 'store', icon: 'store', version: '1.0.0', desc: '软件下载卸载 · 更新中心 · 网页小应用', notes: '粉雾小手机专属软件货架，支持自由装卸与在线检查更新。' },
    { id: 'focus', name: '专注番茄钟', mod: '', type: 'soon', icon: 'focus', version: '预告', desc: '独立四级 / TOPIK 备考学习计时', notes: '遵循「一个软件只做一件事」，后续将作为独立学习 App 上架。' },
    { id: 'ledger', name: '极简记账', mod: '', type: 'soon', icon: 'ledger', version: '预告', desc: '轻薄流水账本与月度统计', notes: '即将上架，敬请期待。' },
    { id: 'tarot', name: '塔罗小铺', mod: '', type: 'soon', icon: 'tarot', version: '预告', desc: '今日运势抽牌与细线牌面解读', notes: '即将上架，敬请期待。' }
  ];

  const NAV_IC = {
    discover: svg('<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>', 17),
    updates: svg('<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>', 17),
    webapps: svg('<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.6" ry="8.5"/><line x1="3.8" y1="12" x2="20.2" y2="12"/>', 17)
  };

  let catalog = BUILTIN_CATALOG.map(x => ({ ...x }));
  let curTab = 'discover', filterCat = 'all', searchKw = '', checking = false, busyIds = new Set(), viewBuilt = false, lastCheckTime = '';

  const cmpVer = (a, b) => {
    const pa = String(a || '0').split('.').map(n => parseInt(n, 10) || 0);
    const pb = String(b || '0').split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d !== 0) return d;
    }
    return 0;
  };

  function getLocalVer(app) {
    const h = H();
    return h?.getModVersion?.(app.id) || app.version;
  }

  function ensureWebApps() {
    const p = P(); if (!p) return [];
    const st = p.getSt();
    if (!Array.isArray(st.webApps)) st.webApps = [];
    return st.webApps;
  }

  function mountSavedWebApps() {
    const h = H(); if (!h?.mountApp) return;
    ensureWebApps().forEach(w => {
      h.mountApp({
        id: w.id, label: w.name, svg: ICONS[w.icon] || ICONS.globe, cls: 'pink-web-tile',
        onOpen: () => openWebClip(w)
      });
    });
  }

  function openWebClip(w) {
    ensureView();
    const p = P(), esc = p.esc;
    document.getElementById('wc-tt').textContent = w.name;
    document.getElementById('wc-url').textContent = w.url;
    const ext = document.getElementById('wc-ext');
    ext.href = w.url;
    const fr = document.getElementById('wc-frame');
    fr.src = w.url;
    p.goV('webclip');
  }

  function openAppByItem(app) {
    const p = P(), h = H();
    if (app.go) return p.goV(app.go);
    if (h?.openApp?.(app.id)) return;
    if (app.id === 'music') return p.goV('music');
    if (app.id === 'weather') return p.goV('wx');
    p.toast(`请从桌面打开「${app.name}」`);
  }

  async function checkUpdates(silent = false) {
    if (checking) return;
    checking = true; if (!silent) renderStore();
    try {
      const r = await fetch(`apps.json?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) {
        const j = await r.json();
        const remoteList = Array.isArray(j?.apps) ? j.apps : (Array.isArray(j) ? j : []);
        if (remoteList.length) {
          remoteList.forEach(rem => {
            const idx = catalog.findIndex(c => c.id === rem.id);
            if (idx >= 0) catalog[idx] = { ...catalog[idx], ...rem };
            else catalog.push(rem);
          });
        }
      }
      const d = new Date();
      lastCheckTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      if (!silent) {
        const upCnt = catalog.filter(a => a.type !== 'soon' && isAppInstalled(a) && cmpVer(a.version, getLocalVer(a)) > 0).length;
        P()?.toast(upCnt ? `发现 ${upCnt} 个软件有新版本` : '当前全部软件都是最新版本');
      }
    } catch (_) {
      if (!silent) P()?.toast('已对齐当前最新货架目录');
    } finally {
      checking = false; renderStore();
    }
  }

  function isAppInstalled(app) {
    if (app.type === 'core') return true;
    if (app.type === 'soon') return false;
    return H()?.isInstalled ? H().isInstalled(app.id) : true;
  }

  async function handleInstall(app) {
    const h = H(), p = P();
    if (!h?.installApp) return p.toast('请先更新 patch.js 底座');
    busyIds.add(app.id); renderStore();
    try {
      await h.installApp(app.id, app.mod, app.version);
      p.toast(`「${app.name}」已安装到桌面`);
    } catch (_) {
      p.toast(`下载 ${app.mod} 失败，请确认仓库已上传该文件`);
    } finally {
      busyIds.delete(app.id); renderStore();
    }
  }

  function handleUninstall(app) {
    const h = H(), p = P();
    if (!confirm(`确定从桌面卸载「${app.name}」吗？\n（卸载后不占加载速度，你的记录会保留，随时可回来重新下载）`)) return;
    h?.uninstallApp?.(app.id);
    renderStore();
    p.toast(`已卸载「${app.name}」`);
  }

  function handleUpdateApp(app) {
    const h = H(), p = P();
    h?.setModVersion?.(app.id, app.version);
    p.toast(`正在更新「${app.name}」至 v${app.version}…`);
    setTimeout(() => window.location.reload(), 650);
  }

  function ensureView() {
    if (viewBuilt) return;
    const ph = document.getElementById('ph'); if (!ph) return;
    viewBuilt = true;

    const sec = document.createElement('section');
    sec.className = 'view'; sec.id = 'v-store';
    sec.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="st-back">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="st-tt">应用商店</div><span class="top-s" id="st-sub">粉雾小手机专属软件货架</span></div>
        <button type="button" class="btn sm hidden" id="st-chk">检查更新</button>
      </div>
      <div class="st-pad" id="st-pad"></div>
      <nav class="wx-dk gh" id="st-dk">
        <button type="button" class="wi on" data-stt="discover">${NAV_IC.discover}<span>发现</span></button>
        <button type="button" class="wi" data-stt="updates">${NAV_IC.updates}<span>更新</span></button>
        <button type="button" class="wi" data-stt="webapps">${NAV_IC.webapps}<span>网页应用</span></button>
      </nav>
    `;
    const wc = document.createElement('section');
    wc.className = 'view'; wc.id = 'v-webclip';
    wc.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="wc-back">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="wc-tt">网页应用</div><span class="top-s" id="wc-url"></span></div>
        <a class="btn sm dk" id="wc-ext" href="#" target="_blank" style="text-decoration:none;">浏览器打开 ↗</a>
      </div>
      <iframe class="wc-frame" id="wc-frame" referrerpolicy="no-referrer"></iframe>
    `;
    const mask = document.getElementById('mask');
    ph.insertBefore(sec, mask || null);
    ph.insertBefore(wc, mask || null);

    sec.querySelector('#st-back').onclick = () => P()?.goV('home');
    wc.querySelector('#wc-back').onclick = () => { document.getElementById('wc-frame').src = 'about:blank'; P()?.goV('home'); };
    sec.querySelector('#st-chk').onclick = () => checkUpdates(false);
    sec.querySelectorAll('[data-stt]').forEach(b => b.onclick = () => {
      curTab = b.dataset.stt;
      sec.querySelectorAll('[data-stt]').forEach(x => x.classList.toggle('on', x === b));
      renderStore();
    });
  }

  function renderDiscover(pad) {
    const p = P(), esc = p.esc;
    const list = catalog.filter(a => {
      if (filterCat === 'opt' && a.type !== 'optional') return false;
      if (filterCat === 'core' && a.type !== 'core') return false;
      if (filterCat === 'soon' && a.type !== 'soon') return false;
      if (searchKw && !`${a.name} ${a.desc} ${a.notes}`.toLowerCase().includes(searchKw.toLowerCase())) return false;
      return true;
    });

    pad.innerHTML = `
      <div class="st-hero gl">
        <div class="st-hico">${APP_SVG}</div>
        <div class="f1">
          <b style="font-size:14.5px;">粉雾小手机 · 软件商店</b>
          <div class="hint" style="margin-top:2px;">一个软件只做好一件事 · 可自由装卸与更新</div>
        </div>
      </div>
      <div class="fld" style="margin:0;"><input class="inp" id="st-q" value="${esc(searchKw)}" placeholder="搜索商店里的软件…"/></div>
      <div class="st-cats">
        <button type="button" class="ft ${filterCat === 'all' ? 'on' : ''}" data-stf="all">全部 (${catalog.length})</button>
        <button type="button" class="ft ${filterCat === 'opt' ? 'on' : ''}" data-stf="opt">自由装卸</button>
        <button type="button" class="ft ${filterCat === 'core' ? 'on' : ''}" data-stf="core">系统内置</button>
        <button type="button" class="ft ${filterCat === 'soon' ? 'on' : ''}" data-stf="soon">即将上新</button>
      </div>
      ${list.map(a => {
        const inst = isAppInstalled(a), busy = busyIds.has(a.id);
        const lVer = getLocalVer(a), hasUp = inst && a.type !== 'soon' && cmpVer(a.version, lVer) > 0;
        let btnHtml = '';
        if (a.type === 'soon') {
          btnHtml = `<span class="tg">敬请期待</span>`;
        } else if (busy) {
          btnHtml = `<button type="button" class="btn sm" disabled>安装中…</button>`;
        } else if (!inst) {
          btnHtml = `<button type="button" class="btn sm dk" data-stget="${esc(a.id)}">获取</button>`;
        } else if (hasUp) {
          btnHtml = `<button type="button" class="btn sm dk" data-stup="${esc(a.id)}">更新</button>`;
        } else {
          btnHtml = `<button type="button" class="btn sm" data-stop="${esc(a.id)}">打开</button>` +
            (a.type === 'optional' ? `<button type="button" class="btn sm dg" style="font-size:9.5px;padding:3px 8px;" data-stdel="${esc(a.id)}">卸载</button>` : `<span class="hint" style="font-size:9px;">系统内置</span>`);
        }
        return `<div class="st-card gl" data-stinfo="${esc(a.id)}">
          <div class="st-ico">${ICONS[a.icon] || APP_SVG}</div>
          <div class="f1">
            <div class="row" style="justify-content:flex-start;gap:6px;">
              <b style="font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(a.name)}</b>
              <span class="tg" style="font-family:var(--mn);font-size:8.5px;">${a.type === 'soon' ? '预告' : `v${esc(a.version)}`}</span>
            </div>
            <div class="hint" style="margin-top:2px;">${esc(a.desc)}</div>
          </div>
          <div class="st-acts">${btnHtml}</div>
        </div>`;
      }).join('') || '<div class="empty">没有找到匹配的软件</div>'}
    `;

    const q = pad.querySelector('#st-q');
    if (q) q.oninput = () => {
      searchKw = q.value; renderStore();
      setTimeout(() => { const el = document.getElementById('st-q'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 0);
    };
    pad.querySelectorAll('[data-stf]').forEach(b => b.onclick = () => { filterCat = b.dataset.stf; renderStore(); });
    pad.querySelectorAll('[data-stget]').forEach(b => b.onclick = e => { e.stopPropagation(); handleInstall(catalog.find(x => x.id === b.dataset.stget)); });
    pad.querySelectorAll('[data-stdel]').forEach(b => b.onclick = e => { e.stopPropagation(); handleUninstall(catalog.find(x => x.id === b.dataset.stdel)); });
    pad.querySelectorAll('[data-stop]').forEach(b => b.onclick = e => { e.stopPropagation(); openAppByItem(catalog.find(x => x.id === b.dataset.stop)); });
    pad.querySelectorAll('[data-stup]').forEach(b => b.onclick = e => { e.stopPropagation(); handleUpdateApp(catalog.find(x => x.id === b.dataset.stup)); });
    pad.querySelectorAll('[data-stinfo]').forEach(el => el.onclick = () => {
      const a = catalog.find(x => x.id === el.dataset.stinfo); if (!a) return;
      p.oM(a.name, `
        <div style="display:flex;align-items:center;gap:11px;margin-bottom:10px;">
          <div class="st-ico">${ICONS[a.icon] || APP_SVG}</div>
          <div class="f1"><b style="font-size:15px;">${esc(a.name)}</b><div class="hint">${a.type === 'core' ? '系统内置组件' : a.type === 'optional' ? '支持自由装卸' : '开发中预告'} · v${esc(a.version)}</div></div>
        </div>
        <div class="lbl">功能简介</div>
        <div class="hint" style="color:var(--ink);margin-bottom:9px;">${esc(a.desc)}</div>
        <div class="lbl">最新版本说明</div>
        <div class="st-log">${esc(a.notes)}</div>
      `);
    });
  }

  function renderUpdates(pad) {
    const p = P(), esc = p.esc;
    const active = catalog.filter(a => a.type !== 'soon' && isAppInstalled(a));
    const pending = active.filter(a => cmpVer(a.version, getLocalVer(a)) > 0);
    const upToDate = active.filter(a => cmpVer(a.version, getLocalVer(a)) <= 0);

    pad.innerHTML = `
      <div class="card gl">
        <div class="row">
          <div class="f1">
            <b>${pending.length ? `有 ${pending.length} 个软件可更新` : '所有软件均为最新版'}</b>
            <div class="hint" style="margin-top:2px;">${checking ? '正在连接货架检查更新…' : (lastCheckTime ? `上次检查：今天 ${lastCheckTime}` : '点击右上「检查更新」获取最新日志')}</div>
          </div>
          ${pending.length ? `<button type="button" class="btn sm dk" id="st-upall">全部更新</button>` : ''}
        </div>
      </div>
      ${pending.length ? `
        <div class="lbl" style="padding:0 2px;">待更新 (${pending.length})</div>
        ${pending.map(a => `
          <div class="card gl">
            <div class="row">
              <div class="st-ico" style="width:36px;height:36px;border-radius:11px;">${ICONS[a.icon] || APP_SVG}</div>
              <div class="f1"><b>${esc(a.name)}</b><div class="hint" style="font-family:var(--mn);font-size:9.5px;">v${esc(getLocalVer(a))} → v${esc(a.version)}</div></div>
              <button type="button" class="btn sm dk" data-stup="${esc(a.id)}">更新</button>
            </div>
            <div class="st-log">${esc(a.notes)}</div>
          </div>
        `).join('')}
      ` : ''}
      <div class="lbl" style="padding:0 2px;">近期版本记录 (${upToDate.length})</div>
      ${upToDate.map(a => `
        <div class="card gl">
          <div class="row">
            <div class="st-ico" style="width:34px;height:34px;border-radius:11px;">${ICONS[a.icon] || APP_SVG}</div>
            <div class="f1"><b>${esc(a.name)}</b><div class="hint" style="font-family:var(--mn);font-size:9.5px;">当前 v${esc(getLocalVer(a))}</div></div>
            <span class="tg">最新</span>
          </div>
          <div class="st-log">${esc(a.notes)}</div>
        </div>
      `).join('')}
    `;

    const ua = pad.querySelector('#st-upall');
    if (ua) ua.onclick = () => {
      pending.forEach(a => H()?.setModVersion?.(a.id, a.version));
      p.toast('已准备就绪，正在重启更新…');
      setTimeout(() => window.location.reload(), 650);
    };
    pad.querySelectorAll('[data-stup]').forEach(b => b.onclick = () => handleUpdateApp(catalog.find(x => x.id === b.dataset.stup)));
  }

  function renderWebApps(pad) {
    const p = P(), esc = p.esc, list = ensureWebApps();
    let pickedIcon = 'globe';
    const icoKeys = ['globe', 'spark', 'note', 'link', 'focus', 'ledger'];

    pad.innerHTML = `
      <div class="card gl">
        <div class="lbl">把喜欢的网页小工具装到桌面</div>
        <div class="hint" style="margin-bottom:8px;">比如四级词书、白噪音网站或任何 H5 工具，填好网址就会生成一个真实图标放上桌面。</div>
        <div class="fld"><input class="inp" id="wa-n" placeholder="名称（如：百词斩 / 学习角）"/></div>
        <div class="fld"><input class="inp" type="url" id="wa-u" placeholder="https://..."/></div>
        <div class="fld">
          <label class="lbl">选一个细线图标</label>
          <div class="st-wico-grid" id="wa-icons">
            ${icoKeys.map(k => `<button type="button" class="st-wico-b ${k === pickedIcon ? 'on' : ''}" data-wic="${k}">${ICONS[k]}</button>`).join('')}
          </div>
        </div>
        <button type="button" class="btn dk" style="width:100%;" id="wa-add">+ 安装到桌面</button>
      </div>
      <div class="lbl" style="padding:0 2px;">已收藏的网页小应用 (${list.length})</div>
      ${list.map(w => `
        <div class="st-card gl">
          <div class="st-ico">${ICONS[w.icon] || ICONS.globe}</div>
          <div class="f1">
            <b style="font-size:13px;">${esc(w.name)}</b>
            <div class="hint" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:9.5px;">${esc(w.url)}</div>
          </div>
          <button type="button" class="btn sm" data-wop="${esc(w.id)}">打开</button>
          <button type="button" class="btn sm dg" data-wdl="${esc(w.id)}">卸</button>
        </div>
      `).join('') || '<div class="empty">还没有自建网页小应用</div>'}
    `;

    pad.querySelectorAll('[data-wic]').forEach(b => b.onclick = () => {
      pickedIcon = b.dataset.wic;
      pad.querySelectorAll('[data-wic]').forEach(x => x.classList.toggle('on', x === b));
    });
    pad.querySelector('#wa-add').onclick = () => {
      const name = pad.querySelector('#wa-n').value.trim();
      const url = pad.querySelector('#wa-u').value.trim();
      if (!name || !/^https?:\/\//i.test(url)) return p.toast('请填好名字和 https:// 开头的网址');
      const item = { id: p.uid('web'), name: name.slice(0, 10), url, icon: pickedIcon };
      list.unshift(item);
      p.save();
      H()?.mountApp?.({
        id: item.id, label: item.name, svg: ICONS[item.icon] || ICONS.globe, cls: 'pink-web-tile',
        onOpen: () => openWebClip(item)
      });
      renderStore();
      p.toast(`「${item.name}」已安装到桌面`);
    };
    pad.querySelectorAll('[data-wop]').forEach(b => b.onclick = () => {
      const w = list.find(x => x.id === b.dataset.wop); if (w) openWebClip(w);
    });
    pad.querySelectorAll('[data-wdl]').forEach(b => b.onclick = () => {
      const id = b.dataset.wdl;
      const st = p.getSt();
      st.webApps = (st.webApps || []).filter(x => x.id !== id);
      H()?.uninstallApp?.(id);
      p.save(); renderStore(); p.toast('已卸载网页小应用');
    });
  }

  function renderStore() {
    ensureView();
    const pad = document.getElementById('st-pad'); if (!pad) return;
    const tt = document.getElementById('st-tt'), chk = document.getElementById('st-chk');
    if (tt) tt.textContent = { discover: '应用商店', updates: '软件更新', webapps: '网页小应用' }[curTab];
    if (chk) chk.classList.toggle('hidden', curTab !== 'updates');

    const upCnt = catalog.filter(a => a.type !== 'soon' && isAppInstalled(a) && cmpVer(a.version, getLocalVer(a)) > 0).length;
    const upTabBtn = document.querySelector('#st-dk [data-stt="updates"] span');
    if (upTabBtn) upTabBtn.innerHTML = upCnt ? `更新<i class="st-updot"></i>` : '更新';

    if (curTab === 'discover') renderDiscover(pad);
    else if (curTab === 'updates') renderUpdates(pad);
    else renderWebApps(pad);
  }

  function openStore() {
    ensureView();
    P()?.goV('store');
    renderStore();
    if (!lastCheckTime) checkUpdates(true);
  }

  /* 启动挂载商店 + 恢复用户自建网页小应用 */
  const boot = () => {
    if (!H()?.mountApp || !P()) return false;
    H().mountApp({ id: 'store', label: '应用商店', svg: APP_SVG, cls: 'pink-store-tile', onOpen: openStore });
    mountSavedWebApps();
    return true;
  };
  if (!boot()) {
    const t = setInterval(() => { if (boot()) clearInterval(t); }, 120);
    setTimeout(() => clearInterval(t), 6000);
  }
})();
