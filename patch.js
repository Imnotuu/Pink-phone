(() => {
  'use strict';
  if (window.__PINK_LOADER_ON__) return;
  window.__PINK_LOADER_ON__ = true;

  const stEl = document.createElement('style');
  stEl.textContent = `[data-cid^="ext_"] .grip{display:none!important;}.is-ed [data-cid^="ext_"]{cursor:grab;}`;
  document.head.appendChild(stEl);

  const BASE_VER = '6.1.0';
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
  const CORE_MODS = ['Store.js', 'WeChat.js', 'He.js', 'Me.js', 'Link.js', 'Wb.js', 'Proactive.js'];
  const FILE_ID_MAP = {
    'He.js': 'he', 'Me.js': 'me', 'Link.js': 'link', 'Wb.js': 'wb',
    'Proactive.js': 'proactive', 'WeChat.js': 'wechat', 'Store.js': 'store',
    'Music.js': 'music', 'Weather.js': 'weather', 'Calendar.js': 'calendar',
    'Memorial.js': 'memorial', 'Game.js': 'game', 'Clock.js': 'clock'
  };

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
    const m = getModVers(); m[id] = ver;
    try { localStorage.setItem(MOD_VERS_KEY, JSON.stringify(m)); } catch (_) {}
  };
  const getModVersion = id => getModVers()[id] || '';
  const getScriptVer = src => {
    const id = FILE_ID_MAP[src] || '';
    const v = id ? getModVersion(id) : '';
    return v ? `${BASE_VER}_${v}` : BASE_VER;
  };

  const ov = (a, b) => a.page === b.page && a.id !== b.id &&
    !(a.col + a.w <= b.col || b.col + b.w <= a.col || a.row + a.h <= b.row || b.row + b.h <= a.row);

  const freeSpot = (pg, items) => {
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 4; c++) {
        if (!items.some(x => ov({ id: '_', page: pg, col: c, row: r, w: 1, h: 1 }, x))) return { col: c, row: r };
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
  function syncExtApps(forceRedraw = false) {
    if (syncing) return;
    cleanLegacyGameTiles();
    const p = window.__PP__;
    if (!p) return;
    const st = p.getSt();
    if (!st?.grid?.items) return;

    syncing = true;
    try {
      const hidden = st.extHidden || {};
      let changed = false;

      /* 清除已退役翻盖机与重复 ext 项 */
      const beforeLen = st.grid.items.length;
      const seenExt = new Set();
      st.grid.items = st.grid.items.filter(x => {
        if (!x || x.type === 'flip') return false;
        if (x.type === 'ext' && x.extId) {
          if (seenExt.has(x.extId)) return false;
          seenExt.add(x.extId);
        }
        return true;
      });
      if (st.grid.items.length !== beforeLen) changed = true;

      registry.forEach(def => {
        p.regExtApp?.(def.id, def);
        const cid = 'ext_' + def.id;
        if (hidden[def.id] || st.grid.items.some(x => x.id === cid)) return;

        const old = readOldPos(def.id);
        let placed = null;
        if (old && Number.isInteger(old.page) && old.page >= 0 && old.page < st.grid.pageCount &&
            Number.isInteger(old.col) && Number.isInteger(old.row)) {
          if (!st.grid.items.some(x => ov({ id: cid, page: old.page, col: old.col, row: old.row, w: 1, h: 1 }, x))) {
            placed = { page: old.page, col: old.col, row: old.row };
          }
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
        changed = true;
      });

      const hasBlankWait = !!document.
