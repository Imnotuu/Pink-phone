(() => {
  'use strict';
  if (window.__PINK_LOADER_ON__) return;
  window.__PINK_LOADER_ON__ = true;

  const stEl = document.createElement('style');
  stEl.textContent = `[data-cid^="ext_"] .grip{display:none!important;}.is-ed [data-cid^="ext_"]{cursor:grab;}[data-cid^="ext_"]:not(.pink-ext-tile) .cv-inner{opacity:0!important;}`;
  document.head.appendChild(stEl);

  const OLD_POS_KEY = 'pink_extra_app_pos_v1';
  const OLD_GAME_KEY = 'pink_game_app_pos_v1';
  const INSTALLED_KEY = 'pink_store_installed_v1';
  const MOD_VERS_KEY = 'pink_mod_vers_v1';
  const DEF_OPTIONAL = ['music', 'weather', 'calendar', 'memorial', 'game', 'clock'];
  const OPT_MODS = [
    { id: 'music', mod: 'Music.js' },
    { id: 'weather', mod: 'Weather.js' },
    { id: 'calendar', mod: 'Calendar.js' },
    { id: 'memorial', mod: 'Memorial.js' },
    { id: 'game', mod: 'Game.js' },
    { id: 'clock', mod: 'Clock.js' }
  ];

  const registry = [];
  const regMap = {};
  const loadedMods = new Set();

  const getInstalled = () => {
    try {
      const raw = localStorage.getItem(INSTALLED_KEY);
      if (raw !== null) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (_) {}
    try { localStorage.setItem(INSTALLED_KEY, JSON.stringify(DEF_OPTIONAL)); } catch (_) {}
    return [...DEF_OPTIONAL];
  };
  const setInstalled = arr => {
    try { localStorage.setItem(INSTALLED_KEY, JSON.stringify([...new Set(arr)])); } catch (_) {}
  };
  const isInstalled = id => getInstalled().includes(id);

  const getModVers = () => {
    try { return JSON.parse(localStorage.getItem(MOD_VERS_KEY) || '{}') || {}; } catch (_) { return {}; }
  };
  const setModVersion = (id, ver) => {
    const m = getModVers();
    m[id] = ver;
    try { localStorage.setItem(MOD_VERS_KEY, JSON.stringify(m)); } catch (_) {}
  };
  const getModVersion = id => getModVers()[id] || '';

  const ov = (a, b) => a.page === b.page && a.id !== b.id &&
    !(a.col + a.w <= b.col || b.col + b.w <= a.col || a.row + a.h <= b.row || b.row + b.h <= a.row);

  const freeSpot = (pg, items) => {
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        const cand = { id: '_', page: pg, col: c, row: r, w: 1, h: 1 };
        if (!items.some(x => ov(cand, x))) return { col: c, row: r };
      }
    }
    return null;
  };

  const getCurPg = () => {
    const dots = Array.from(document.querySelectorAll('#p-dots .p-dot'));
    const idx = dots.findIndex(d => d.classList.contains('on'));
    return idx >= 0 ? idx : 0;
  };

  const readOldPos = id => {
    try {
      const m = JSON.parse(localStorage.getItem(OLD_POS_KEY) || '{}') || {};
      if (m[id]) return m[id];
      if (id === 'game') return JSON.parse(localStorage.getItem(OLD_GAME_KEY) || 'null');
    } catch (_) {}
    return null;
  };

  function cleanLegacyGameTiles() {
    document.getElementById('b-h-game')?.remove();
    document.querySelectorAll('#pager .pink-game-tile:not(.pink-ext-tile)').forEach(el => el.remove());
  }

  let syncing = false;
  function syncExtApps() {
    if (syncing) return;
    cleanLegacyGameTiles();
    const p = window.__PP__;
    const pg = document.getElementById('pager');
    const dt = document.getElementById('h-dt');
    if (!p || !pg || !pg.querySelector('.board[data-bd]') || !dt || !dt.textContent) return;

    const st = p.getSt();
    if (!st?.grid?.items) return;
    syncing = true;
    try {
      const hidden = st.extHidden || {};
      let added = false;

      registry.forEach(def => {
        const cid = 'ext_' + def.id;
        if (hidden[def.id]) return;
        if (st.grid.items.some(x => x.id === cid)) return;

        const old = readOldPos(def.id);
        let placed = null;
        if (old && Number.isInteger(old.page) && old.page >= 0 && old.page < st.grid.pageCount &&
            Number.isInteger(old.col) && Number.isInteger(old.row)) {
          const cand = { id: cid, page: old.page, col: old.col, row: old.row, w: 1, h: 1 };
          if (!st.grid.items.some(x => ov(cand, x))) placed = { page: old.page, col: old.col, row: old.row };
        }
        if (!placed) {
          const order = [1, 0];
          for (let i = 2; i < st.grid.pageCount; i++) order.push(i);
          for (const page of order) {
            if (page >= st.grid.pageCount) continue;
            const sp = freeSpot(page, st.grid.items);
            if (sp) { placed = { page, col: sp.col, row: sp.row }; break; }
          }
        }
        if (!placed) { st.grid.pageCount++; placed = { page: st.grid.pageCount - 1, col: 0, row: 0 }; }
        st.grid.items.push({ id: cid, type: 'ext', extId: def.id, page: placed.page, col: placed.col, row: placed.row, w: 1, h: 1, rot: 0 });
        added = true;
      });

      if (added) { syncing = false; p.save(); p.rHome(); return; }

      registry.forEach(def => {
        const tile = pg.querySelector(`.cv-it[data-cid="ext_${def.id}"]`);
        if (!tile) return;
        tile.classList.add('pink-ext-tile', def.cls);
        const inner = tile.querySelector('.cv-inner');
        if (inner && !inner.querySelector('.cv-app')) {
          inner.innerHTML = `<div class="cv-app"><div class="a-box gh">${def.svg}</div><span>${p.esc(def.label)}</span></div>`;
        }
        if (tile.classList.contains('sel') && document.getElementById('v-home')?.classList.contains('is-ed')) {
          const nm = document.getElementById('sel-nm'), edBtn = document.getElementById('sb-ed'), dlBtn = document.getElementById('sb-dl');
          if (nm) nm.textContent = def.label;
          if (edBtn) edBtn.classList.add('hidden');
          if (dlBtn) dlBtn.textContent = '收起';
        }
      });
    } finally {
      syncing = false;
    }
  }

  let syncTimer = null;
  const scheduleSync = () => { clearTimeout(syncTimer); syncTimer = setTimeout(syncExtApps, 0); };

  const pgEl = document.getElementById('pager');
  if (pgEl) new MutationObserver(() => syncExtApps()).observe(pgEl, { childList: true, subtree: true });

  document.addEventListener('click', e => {
    const tile = e.target?.closest?.('#pager .pink-ext-tile');
    if (!tile || document.getElementById('v-home')?.classList.contains('is-ed')) return;
    const extId = tile.dataset.cid?.replace(/^ext_/, ''), def = regMap[extId];
    if (def) { e.stopImmediatePropagation(); e.preventDefault(); def.onOpen(); }
  }, true);

  document.addEventListener('click', e => {
    if (!e.target?.closest?.('#sb-dl')) return;
    const selEl = document.querySelector('#pager .cv-it.sel.pink-ext-tile');
    if (!selEl) return;
    const extId = selEl.dataset.cid?.replace(/^ext_/, ''), p = window.__PP__;
    if (p && extId) {
      const st = p.getSt(); st.extHidden = st.extHidden || {}; st.extHidden[extId] = true; p.save();
    }
  }, true);

  document.addEventListener('click', e => {
    if (!e.target?.closest?.('#b-rst-ly')) return;
    setTimeout(() => {
      const p = window.__PP__; if (!p) return;
      const st = p.getSt();
      if (!st.grid.items.some(x => x.type === 'ext')) { st.extHidden = {}; p.save(); syncExtApps(); }
    }, 80);
  });

  document.addEventListener('click', e => {
    if (!e.target?.closest?.('#b-add-it')) return;
    setTimeout(() => {
      const p = window.__PP__, mb = document.getElementById('mb'); if (!p || !mb) return;
      const st = p.getSt();
      const missing = registry.filter(d => !st.grid.items.some(x => x.id === 'ext_' + d.id));
      if (!missing.length) return;

      let wrap = mb.querySelector('.ext-restore-wrap');
      if (!wrap) {
        if (!mb.querySelector('[data-ra]')) {
          const sep = document.createElement('div'); sep.className = 'sep'; mb.appendChild(sep);
          const lbl = document.createElement('div'); lbl.className = 'lbl'; lbl.textContent = '已收起的 App'; mb.appendChild(lbl);
        }
        wrap = document.createElement('div');
        wrap.className = 'ext-restore-wrap';
        wrap.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;';
        mb.appendChild(wrap);
      }
      wrap.innerHTML = missing.map(d => `<button class="btn sm dk" data-rext="${p.esc(d.id)}">+ ${p.esc(d.label)}</button>`).join('');
      wrap.querySelectorAll('[data-rext]').forEach(btn => btn.onclick = () => {
        const def = regMap[btn.dataset.rext]; if (!def) return;
        if (st.extHidden) delete st.extHidden[def.id];
        let pg = getCurPg(), sp = freeSpot(pg, st.grid.items);
        if (!sp) { st.grid.pageCount++; pg = st.grid.pageCount - 1; sp = { col: 0, row: 0 }; }
        st.grid.items.push({ id: 'ext_' + def.id, type: 'ext', extId: def.id, page: pg, col: sp.col, row: sp.row, w: 1, h: 1, rot: 0 });
        p.save(); p.cM(); p.rHome();
      });
    }, 30);
  });

  const GAME_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8.5 10.2v3.6M6.7 12h3.6"/><circle cx="15.2" cy="11.1" r=".9" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12.9" r=".9" fill="currentColor" stroke="none"/></svg>`;
  const mountGame = () => window.__PINK_HOME__.mountApp({
    id: 'game', label: '游戏厅', svg: GAME_SVG, cls: 'pink-game-tile',
    onOpen: () => window.openPinkArcade?.()
  });

  const bootVer = Date.now();
  function loadModule(src, cb, errCb) {
    if (loadedMods.has(src)) { if (cb) cb(); return; }
    const s = document.createElement('script');
    s.src = `${src}?v=${bootVer}`;
    s.async = false;
    s.onload = () => { loadedMods.add(src); cleanLegacyGameTiles(); scheduleSync(); if (cb) cb(); };
    s.onerror = () => { if (errCb) errCb(); };
    document.body.appendChild(s);
  }

  window.__PINK_HOME__ = {
    mountApp(def) {
      if (!def || !def.id || regMap[def.id]) return;
      regMap[def.id] = def;
      registry.push(def);
      scheduleSync();
    },
    openApp(id) {
      if (regMap[id]?.onOpen) { regMap[id].onOpen(); return true; }
      return false;
    },
    isInstalled,
    getModVersion,
    setModVersion,
    installApp(id, modFile, ver) {
      return new Promise((resolve, reject) => {
        const p = window.__PP__; if (!p) return reject();
        const st = p.getSt();
        const arr = getInstalled();
        if (!arr.includes(id)) { arr.push(id); setInstalled(arr); }
        if (ver) setModVersion(id, ver);
        if (st.extHidden) delete st.extHidden[id];

        const finish = () => {
          if (id === 'game') mountGame();
          const nativeKey = id === 'music' ? 'music' : (id === 'weather' && !regMap.weather ? 'wx' : '');
          if (nativeKey && !st.grid.items.some(x => x.type === 'app' && x.appKey === nativeKey)) {
            let pg = getCurPg(), sp = freeSpot(pg, st.grid.items);
            if (!sp) { st.grid.pageCount++; pg = st.grid.pageCount - 1; sp = { col: 0, row: 0 }; }
            st.grid.items.push({ id: 'a_' + nativeKey, type: 'app', appKey: nativeKey, page: pg, col: sp.col, row: sp.row, w: 1, h: 1, rot: 0 });
          }
          p.save(); syncExtApps(); p.rHome(); resolve();
        };

        if (modFile && !loadedMods.has(modFile)) loadModule(modFile, finish, reject);
        else finish();
      });
    },
    uninstallApp(id) {
      const p = window.__PP__; if (!p) return;
      const st = p.getSt();
      setInstalled(getInstalled().filter(x => x !== id));
      st.extHidden = st.extHidden || {};
      st.extHidden[id] = true;
      const rmIds = new Set(['ext_' + id]);
      if (id === 'music') rmIds.add('a_music');
      if (id === 'weather') rmIds.add('a_wx');
      st.grid.items = st.grid.items.filter(x => !rmIds.has(x.id));
      const idx = registry.findIndex(d => d.id === id);
      if (idx >= 0) registry.splice(idx, 1);
      delete regMap[id];
      p.save(); p.rHome();
    }
  };

  setTimeout(syncExtApps, 120);
  setTimeout(syncExtApps, 500);
  setTimeout(syncExtApps, 1200);

  const CORE_MODS = ['He.js', 'Me.js', 'Link.js', 'Wb.js', 'Proactive.js', 'Widgets.js', 'WeChat.js', 'Store.js'];
  const installedSet = new Set(getInstalled());
  if (installedSet.has('game')) mountGame();

  CORE_MODS.forEach(src => loadModule(src));
  OPT_MODS.forEach(o => { if (installedSet.has(o.id)) loadModule(o.mod); });
})();
