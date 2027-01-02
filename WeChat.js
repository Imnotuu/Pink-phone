(() => {
  'use strict';
  if (window.__PINK_WECHAT_LOADED__) return;
  window.__PINK_WECHAT_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#b-wx-sw,#rm-me-sw{display:none!important;}
.wx2-grp-hd{font-size:10px;color:var(--m);font-weight:600;padding:5px 4px 1px;letter-spacing:.05em;}
.mr.wx2-pin{border-color:rgba(34,34,37,.22);background:rgba(var(--ui-rgb),min(.92,calc(var(--ga) + .18)));}
.tg.wx2-blk{background:rgba(255,235,238,.92);color:#933849;border-color:rgba(147,56,73,.2);}
.cm-sys{align-self:center;font-size:10px;color:var(--m);padding:3px 10px;border-radius:99px;background:rgba(var(--ui-rgb),.55);text-align:center;max-width:90%;}
.cm-line{display:flex;align-items:flex-end;gap:6px;max-width:100%;}
.cm-gava{width:28px;height:28px;border-radius:9px;background:rgba(var(--ui-rgb),.86);border:1px solid #fff;box-shadow:var(--ss);display:flex;align-items:center;justify-content:center;font-family:var(--sf);font-size:11.5px;color:var(--ink2);flex-shrink:0;overflow:hidden;}
.cm-gava img{width:100%;height:100%;object-fit:cover;}
.cm-err{width:18px;height:18px;border-radius:50%;background:#b8384e;color:#fff;font-family:var(--mn);font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.cm-qt{font-size:10.5px;padding:4px 8px;border-radius:8px;background:rgba(30,30,32,.07);color:var(--ink2);border-left:2px solid var(--dk);margin-bottom:2px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.wx2-rbar{position:relative;z-index:9;margin:4px 10px 0;padding:5px 10px;border-radius:11px;font-size:10.5px;display:none;align-items:center;justify-content:space-between;gap:6px;}
.wx2-rbar.show{display:flex;}
.wx2-bbar{position:relative;z-index:9;margin:4px 10px 0;padding:7px 11px;border-radius:12px;font-size:11px;color:#933849;background:rgba(255,240,242,.9);border:1px solid rgba(147,56,73,.2);display:none;align-items:center;justify-content:space-between;gap:6px;}
.wx2-bbar.show{display:flex;}
.wx2-subv{position:absolute;inset:0;z-index:34;display:none;flex-direction:column;overflow:hidden;background:rgba(var(--ui-rgb),max(.82,calc(var(--ga) + .24)));backdrop-filter:blur(24px) saturate(130%);-webkit-backdrop-filter:blur(24px) saturate(130%);}
.wx2-subv.open{display:flex;}
.wx2-seg{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:4px;border-radius:14px;flex-shrink:0;width:100%;}
.wx2-seg.s3{grid-template-columns:repeat(3,1fr);}
.wx2-seg button{border:0;background:transparent;padding:7px 0;border-radius:10px;font-size:11.5px;font-weight:600;color:var(--m);cursor:pointer;font-family:inherit;}
.wx2-seg button.on{background:var(--dk);color:#fff;}
.wx2-acct{display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:14px;background:rgba(var(--ui-rgb),.65);border:1px solid #fff;cursor:pointer;margin-bottom:7px;}
.wx2-acct:last-child{margin-bottom:0;}
.wx2-acct.on{border-color:var(--dk);background:rgba(var(--ui-rgb),.95);}
.wx2-rowic{width:16px;height:16px;color:var(--ink2);flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;}
.wx2-gava-grid{width:40px;height:40px;border-radius:13px;background:rgba(var(--ui-rgb),.78);border:1.5px solid #fff;box-shadow:var(--ss);display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:3px;flex-shrink:0;overflow:hidden;}
.wx2-gava-grid span{border-radius:4px;background:rgba(34,34,37,.1);display:flex;align-items:center;justify-content:center;font-family:var(--sf);font-size:9px;color:var(--ink2);overflow:hidden;}
.wx2-gava-grid span img{width:100%;height:100%;object-fit:cover;}
.wx2-atbar{position:relative;z-index:9;display:none;gap:5px;overflow-x:auto;padding:5px 10px 0;scrollbar-width:none;}
.wx2-atbar::-webkit-scrollbar{display:none;}
.wx2-atbar.show{display:flex;}
.wx2-pick{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:13px;background:rgba(var(--ui-rgb),.62);border:1px solid rgba(255,255,255,.88);cursor:pointer;margin-bottom:6px;}
.wx2-pick.on{border-color:var(--dk);background:rgba(var(--ui-rgb),.94);}
.wx2-chk{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--m);flex-shrink:0;display:flex;align-items:center;justify-content:center;}
.wx2-pick.on .wx2-chk{border-color:var(--dk);background:var(--dk);}
.wx2-pick.on .wx2-chk::after{content:"";width:6px;height:6px;border-radius:50%;background:#fff;}
.wx2-mgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:4px 0;}
.wx2-mit{display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;}
.wx2-mit span{font-size:10px;color:var(--ink2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
#sk-list{display:flex!important;flex-direction:column!important;gap:9px!important;width:100%!important;}
#sk-list .stk-g,#qstk-g{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;width:100%!important;}
.stk-card,.stk-c{display:flex;flex-direction:column;align-items:center;gap:5px;padding:7px;border-radius:14px;overflow:hidden;min-width:0;}
.stk-card img,.stk-c img{width:100%!important;aspect-ratio:1/1;object-fit:contain;border-radius:10px;background:rgba(255,255,255,.62);display:block;}
.stk-card b,.stk-card span,.stk-c span{font-size:10.5px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;}
.cm-stk{width:96px!important;height:96px!important;object-fit:contain;border-radius:12px;background:rgba(255,255,255,.5);}
.wx2-vwrap{display:flex;flex-direction:column;gap:4px;max-width:100%;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const ico = p => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    plus: ico('<path d="M12 5v14M5 12h14"/>'),
    dots: ico('<circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/>'),
    fav: ico('<path d="M12 3.5l2.5 5.4 5.9.8-4.3 4.2 1 5.9-5.1-2.8-5.1 2.8 1-5.9-4.3-4.2 5.9-.8z"/>'),
    stk: ico('<rect x="3.5" y="4" width="17" height="16" rx="3"/><circle cx="9.2" cy="10" r="1.5"/><path d="M20.5 16l-5-5-8 8"/>'),
    me: ico('<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-3.5 3.6-5 7-5s6 1.5 7 5"/>'),
    sw: ico('<path d="M7 7h11l-3-3M17 17H6l3 3"/>'),
    bag: ico('<path d="M6 8h12l-1 11a2 2 0 0 1-2 1.8H9A2 2 0 0 1 7 19L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
    mo: ico('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6"/><line x1="12" y1="4" x2="12" y2="9.4"/>')
  };

  const fmtDur = s => {
    s = Math.max(0, +s || 0);
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sc = s % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(sc).padStart(2, '0')}` : `${m}:${String(sc).padStart(2, '0')}`;
  };

  /* 语音转文字状态集合 + TTS 朗读支持 */
  const trSet = new Set();
  let ttsAu = null, playingVid = null;
  const stopTts = () => {
    if (ttsAu) { ttsAu.pause(); ttsAu = null; }
    playingVid = null;
    document.querySelectorAll('.v-bar.pl').forEach(e => e.classList.remove('pl'));
  };
  const epUrl = (b, path) => {
    const u = (b || '').trim().replace(/\/+$/, '').replace(/\/(chat\/completions|images\/generations|audio\/speech|models)$/, '');
    return !u ? '' : (/\/v\d+$/.test(u) ? u + path : u + '/v1' + path);
  };
  const openAudioDB = () => new Promise((rs, rj) => {
    const r = indexedDB.open('PinkMiniPhoneDB', 2);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
      if (!d.objectStoreNames.contains('audio')) d.createObjectStore('audio');
    };
    r.onsuccess = () => rs(r.result);
    r.onerror = () => rj(r.error);
  });
  async function playVoiceTTS(id, text) {
    const p = P(), st = ensureData();
    if (playingVid === id) { stopTts(); return; }
    try {
      const db = await openAudioDB();
      let dataUrl = await new Promise(rs => {
        const req = db.transaction('audio', 'readonly').objectStore('audio').get(id);
        req.onsuccess = () => rs(req.result || null);
        req.onerror = () => rs(null);
      });
      if (!dataUrl) {
        const base = (st.ttsApi?.baseUrl || st.api?.baseUrl || '').trim();
        const key = (st.ttsApi?.apiKey || st.api?.apiKey || '').trim();
        const mdl = (st.ttsApi?.model || '').trim();
        if (!base || !key || !mdl) {
          trSet.add(id); renderRoom();
          return p.toast('还没配声音模型，已直接帮你转成文字啦');
        }
        p.toast('正在生成语音…', 2500);
        const r = await fetch(epUrl(base, '/audio/speech'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
          body: JSON.stringify({ model: mdl, input: text, voice: (st.ttsApi?.voice || 'alloy').trim() })
        });
        if (!r.ok) throw new Error(`语音接口异常 ${r.status}`);
        const blob = await r.blob();
        dataUrl = await new Promise((rs, rj) => {
          const fr = new FileReader();
          fr.onload = () => rs(String(fr.result));
          fr.onerror = rj;
          fr.readAsDataURL(blob);
        });
        try { db.transaction('audio', 'readwrite').objectStore('audio').put(dataUrl, id); } catch (_) {}
      }
      stopTts();
      const a = new Audio(dataUrl);
      ttsAu = a; playingVid = id;
      document.querySelector(`[data-vid="${CSS.escape(id)}"]`)?.classList.add('pl');
      a.onended = a.onerror = stopTts;
      await a.play();
    } catch (e) {
      stopTts();
      p.toast(e.message || '语音播放失败');
    }
  }

  const STK_MODE_LBL = { none: '不发表情', calm: '仅稳重文字', all: '全图库可用' };
  const stickerCat = s => {
    if (s?.cat === 'calm' || s?.cat === 'cute') return s.cat;
    return /晚安|收到|在忙|嗯|喝茶|早点睡|微笑|别熬夜|工作|好|知道|文字/.test(String(s?.tag || '')) ? 'calm' : 'cute';
  };
  const inferStkMode = (name, rel, persona, style) => {
    const txt = `${name || ''} ${rel || ''} ${persona || ''} ${style || ''}`;
    if (/高冷|严肃|锯嘴|寡言|惜字如金|掌门|长老|师父|师尊|上司|老板|冷淡|清冷|面瘫|不发表情/.test(txt)) return 'none';
    if (/克制|温和|稳重|检察官|医生|教授|师兄|师姐|妈妈|爸爸|父亲|母亲|主编/.test(txt)) return 'calm';
    return 'all';
  };
  const getTargetStk = t => {
    const auto = inferStkMode(t.name, t.rel, t.char?.persona, t.char?.style);
    const raw = t.meta?.stkMode;
    const isManual = raw === 'none' || raw === 'calm' || raw === 'all';
    return { mode: isManual ? raw : auto, auto, isManual };
  };
  const allowedStickers = (st, mode) => {
    if (mode === 'none') return [];
    if (mode === 'calm') return (st.stickers || []).filter(s => stickerCat(s) === 'calm');
    return st.stickers || [];
  };
  const findSticker = (list, rawTag) => {
    const q = String(rawTag || '').trim().replace(/^[「『【\[]|[」』】\]]$/g, '');
    if (!q) return [];
    let hit = list.filter(s => s.tag === q);
    if (hit.length) return hit;
    const strip = v => String(v || '').replace(/[！!？?。.,，\s]/g, '');
    const sq = strip(q);
    return sq ? list.filter(s => strip(s.tag) === sq || (sq.length >= 2 && (strip(s.tag).includes(sq) || sq.includes(strip(s.tag))))) : [];
  };

  function parseBatchStickers(raw) {
    const lines = String(raw || '').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const cleanTag = s => String(s || '').replace(/^[「『【\[("“'\-:：\s]+|[」』】\])"”'\s]+$/g, '').trim();
    const isHeader = s => /^【.*部分】$/.test(s) || /整理\s*[:：]/.test(s) || /×\s*\d+$/.test(s);
    const out = [];
    let pendingTag = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const md = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/i);
      if (md) {
        out.push({ tag: cleanTag(md[1]) || '表情', src: md[2].trim() });
        pendingTag = ''; continue;
      }
      const um = line.match(/https?:\/\/[^\s"'<>]+/i);
      if (um) {
        const url = um[0].replace(/[),.;'"」』】]+$/, '');
        const rest = cleanTag(line.replace(um[0], ''));
        let tag = '';
        if (rest && !isHeader(rest)) {
          tag = rest;
        } else if (i + 1 < lines.length && !/https?:\/\//i.test(lines[i + 1]) && !isHeader(lines[i + 1])) {
          tag = cleanTag(lines[i + 1]);
          i++;
        } else if (pendingTag) {
          tag = pendingTag;
        }
        out.push({ tag: (tag || '表情').slice(0, 24), src: url });
        pendingTag = '';
      } else {
        pendingTag = isHeader(line) ? '' : cleanTag(line);
      }
    }
    return out;
  }

  function makeTextSticker(txt) {
    const t = String(txt || '').trim().slice(0, 8) || '嗯';
    const fs = t.length <= 2 ? 32 : t.length <= 4 ? 23 : 17;
    const escSvg = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect x="4" y="4" width="172" height="172" rx="22" fill="#FFFFFF" stroke="#DCDCE2" stroke-width="2"/><text x="90" y="94" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="#1E1E20" font-family="PingFang SC,sans-serif">${escSvg(t)}</text></svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function ensureData() {
    const p = P(); if (!p) return null;
    const st = p.getSt();
    if (!st.worldData || typeof st.worldData !== 'object') st.worldData = {};
    if (!Array.isArray(st.favorites)) st.favorites = [];
    if (Array.isArray(st.stickers)) st.stickers.forEach(s => { if (s && s.scope !== 'all') s.scope = 'all'; });
    const ch = p.gCh();
    if (ch && !st.worldData[ch.id]) {
      st.worldData[ch.id] = { mainMeta: { alias: '', pin: true, mute: false, blocked: false, companySecs: 0, stkMode: 'auto' }, npcs: [], npcChats: {}, groups: [], groupChats: {} };
    }
    (st.personas || []).forEach(me => { if (me.pat === undefined) me.pat = '轻轻晃了晃袖子'; });
    (st.characters || []).forEach(c => { if (c.pat === undefined) c.pat = '顺手揉了揉她的头发'; });
    return st;
  }

  const getWorld = charId => {
    const st = ensureData(); if (!st) return null;
    const cid = charId || st.currentCharId;
    if (!st.worldData[cid]) st.worldData[cid] = { mainMeta: { alias: '', pin: true, mute: false, blocked: false, companySecs: 0, stkMode: 'auto' }, npcs: [], npcChats: {}, groups: [], groupChats: {} };
    const wd = st.worldData[cid];
    if (!wd.mainMeta) wd.mainMeta = { alias: '', pin: true, mute: false, blocked: false, companySecs: 0, stkMode: 'auto' };
    if (!Array.isArray(wd.npcs)) wd.npcs = [];
    if (!wd.npcChats) wd.npcChats = {};
    if (!Array.isArray(wd.groups)) wd.groups = [];
    if (!wd.groupChats) wd.groupChats = {};
    return wd;
  };

  const getTarget = (tid, accId) => {
    const p = P(), st = ensureData(), ch = p.gCh(accId || st.currentCharId), wd = getWorld(ch.id);
    if (tid && String(tid).startsWith('grp_')) {
      const grp = wd.groups.find(g => g.id === tid);
      if (grp) {
        if (!wd.groupChats[grp.id]) wd.groupChats[grp.id] = [];
        return {
          isGroup: true, isMain: false, id: grp.id, group: grp, meta: grp,
          name: grp.name, alias: '', rel: `${grp.memberIds.length + 1}人`,
          mood: '群聊中', pat: '', avatar: '', chats: wd.groupChats[grp.id]
        };
      }
    }
    if (!tid || tid === ch.id) {
      return {
        isGroup: false, isMain: true, id: ch.id, char: ch, meta: wd.mainMeta,
        name: ch.name, alias: wd.mainMeta.alias || '', rel: ch.bio || p.gCN(ch.circleId),
        mood: ch.mood || '在线', pat: ch.pat || '轻轻拍了拍肩膀', avatar: ch.avatar || '',
        chats: p.gCL(ch.id)
      };
    }
    const npc = wd.npcs.find(x => x.id === tid);
    if (!npc) return getTarget(ch.id, ch.id);
    if (!wd.npcChats[npc.id]) wd.npcChats[npc.id] = [];
    return {
      isGroup: false, isMain: false, id: npc.id, npc, meta: npc,
      name: npc.name, alias: npc.alias || '', rel: npc.rel || npc.group || '联系人',
      mood: npc.mood || '在线', pat: npc.pat || '拍了拍', avatar: npc.avatar || '',
      chats: wd.npcChats[npc.id]
    };
  };
  const showName = t => t.isGroup ? t.name : (t.alias || t.name);

  const getMemberInfo = (mid, accId) => {
    const p = P(), st = ensureData(), ch = p.gCh(accId || st.currentCharId), wd = getWorld(ch.id);
    if (mid === ch.id) {
      const t = getTarget(ch.id, ch.id);
      return { id: ch.id, isMain: true, name: showName(t), rawName: ch.name, avatar: ch.avatar || '', rel: ch.bio || '男主', persona: ch.persona || '', style: ch.style || '', stkMode: getTargetStk(t).mode };
    }
    const n = wd.npcs.find(x => x.id === mid);
    if (n) {
      const t = getTarget(n.id, ch.id);
      return { id: n.id, isMain: false, name: showName(t), rawName: n.name, avatar: n.avatar || '', rel: n.rel || n.group || '好友', persona: n.rel || '', style: '', stkMode: getTargetStk(t).mode };
    }
    return null;
  };

  let curTab = 'msgs', curTid = null, replyMsg = null, busy = false, compTm = null, stkTab = 'mine', stkBatchCat = 'auto', stkFilter = '', builtExtras = false;

  function setupDOM() {
    if (builtExtras) return;
    const chat = document.getElementById('v-chat'), room = document.getElementById('room');
    if (!chat || !room) return;
    builtExtras = true;

    const wxTop = chat.querySelector('.top');
    if (wxTop && !wxTop.querySelector('#wx2-newgrp')) {
      const gbtn = document.createElement('button');
      gbtn.type = 'button'; gbtn.id = 'wx2-newgrp'; gbtn.className = 'btn sq'; gbtn.title = '发起群聊';
      gbtn.innerHTML = IC.plus;
      wxTop.appendChild(gbtn);
      gbtn.onclick = () => openCreateGroup();
    }

    const rTop = room.querySelector('.top');
    if (rTop && !rTop.querySelector('#wx2-info')) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button'; nextBtn.id = 'wx2-gnext'; nextBtn.className = 'btn sm hidden'; nextBtn.textContent = '接一轮';
      rTop.appendChild(nextBtn);
      nextBtn.onclick = () => {
        const t = getTarget(curTid);
        if (t.isGroup && !busy) requestGroupReply(t, '大家顺着刚才的话题继续自然聊几句。');
      };

      const btn = document.createElement('button');
      btn.type = 'button'; btn.id = 'wx2-info'; btn.className = 'btn sq'; btn.innerHTML = IC.dots;
      rTop.appendChild(btn);
      btn.onclick = () => openProfile();
    }

    const comp = room.querySelector('.comp');
    if (comp) {
      const atBar = document.createElement('div'); atBar.id = 'wx2-atbar'; atBar.className = 'wx2-atbar';
      const rb = document.createElement('div'); rb.id = 'wx2-rbar'; rb.className = 'wx2-rbar gs';
      rb.innerHTML = `<span class="f1" id="wx2-rtx" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span><button type="button" class="btn sm" id="wx2-rx" style="padding:2px 8px;">×</button>`;
      const bb = document.createElement('div'); bb.id = 'wx2-bbar'; bb.className = 'wx2-bbar';
      bb.innerHTML = `<span>已拉黑对方，消息无法送达</span><button type="button" class="btn sm" id="wx2-unblk">解除拉黑</button>`;
      room.insertBefore(atBar, comp); room.insertBefore(rb, comp); room.insertBefore(bb, comp);
      rb.querySelector('#wx2-rx').onclick = () => { replyMsg = null; renderRoom(); };
      bb.querySelector('#wx2-unblk').onclick = () => {
        const t = getTarget(curTid); t.meta.blocked = false;
        t.chats.push({ id: P().uid('sys'), sys: true, content: `你已将「${showName(t)}」移出黑名单`, ts: Date.now() });
        P().save(); renderRoom(); P().toast('已解除拉黑');
      };
    }

    const ca = document.getElementById('rs-ca');
    if (ca) {
      ca.title = '双击拍一拍';
      let lastTap = 0;
      ca.addEventListener('click', () => {
        const now = Date.now();
        if (now - lastTap < 360 && curTid) {
          const t = getTarget(curTid), me = P().gPr(P().gCh());
          if (t.isGroup) return;
          t.chats.push({ id: P().uid('sys'), sys: true, content: `${me.name} 拍了拍「${showName(t)}」${t.pat || ''}`, ts: Date.now() });
          P().save(); renderRoom();
        }
        lastTap = now;
      });
    }

    const prof = document.createElement('div'); prof.id = 'wx2-prof'; prof.className = 'wx2-subv';
    prof.innerHTML = `<div class="top gh"><button type="button" class="btn sq" id="wx2-pfx">&#9664;&#xFE0E;</button><div class="top-tw"><div class="top-t" id="wx2-pftt">资料</div><span class="top-s" id="wx2-pfsb">设置与管理</span></div></div><div class="scy"><div class="pad" id="wx2-pfpd"></div></div>`;
    chat.appendChild(prof);
    prof.querySelector('#wx2-pfx').onclick = () => { prof.classList.remove('open'); renderRoom(); };

    const fav = document.createElement('div'); fav.id = 'wx2-fav'; fav.className = 'wx2-subv';
    fav.innerHTML = `<div class="top gh"><button type="button" class="btn sq" id="wx2-fvx">&#9664;&#xFE0E;</button><div class="top-tw"><div class="top-t">我的收藏</div><span class="top-s" id="wx2-fvsb">收藏的聊天记录</span></div></div><div class="scy"><div class="pad" id="wx2-fvpd"></div></div>`;
    chat.appendChild(fav);
    fav.querySelector('#wx2-fvx').onclick = () => { fav.classList.remove('open'); renderWx(); };
  }

  function openCreateGroup() {
    const p = P(), esc = p.esc, ch = p.gCh(), wd = getWorld(ch.id);
    const pool = [getTarget(ch.id, ch.id), ...wd.npcs.map(n => getTarget(n.id, ch.id))];
    const picked = new Set([ch.id]);
    p.oM('发起群聊', `
      <div class="fld"><label class="lbl">群聊名称（可留空自动生成）</label><input class="inp" id="cg-nm" placeholder="例如：今晚吃什么小分队"/></div>
      <div class="lbl">选择进群成员（已选 <span id="cg-cnt">1</span> 人）</div>
      <div style="max-height:220px;overflow-y:auto;margin-bottom:10px;">
        ${pool.map(m => `<div class="wx2-pick ${picked.has(m.id) ? 'on' : ''}" data-cgm="${esc(m.id)}">
          <span class="wx2-chk"></span>
          <div class="ava" style="width:32px;height:32px;font-size:13px;">${p.avH(m.avatar, showName(m))}</div>
          <div class="f1"><b style="font-size:12.5px;">${esc(showName(m))}</b><div class="hint" style="font-size:9.5px;">${esc(m.rel)}</div></div>
        </div>`).join('')}
      </div>
      <button type="button" class="btn dk" style="width:100%;" id="cg-ok">建群开聊</button>
    `);
    document.querySelectorAll('[data-cgm]').forEach(el => el.onclick = () => {
      const id = el.dataset.cgm;
      if (picked.has(id)) picked.delete(id); else picked.add(id);
      el.classList.toggle('on', picked.has(id));
      document.getElementById('cg-cnt').textContent = picked.size;
    });
    document.getElementById('cg-ok').onclick = () => {
      if (picked.size < 2) return p.toast('群聊至少要选 2 个人哦');
      const ids = [...picked];
      const defName = ids.slice(0, 3).map(id => getMemberInfo(id, ch.id)?.name).filter(Boolean).join('、') + '的群';
      const name = document.getElementById('cg-nm').value.trim() || defName;
      const gid = p.uid('grp'), me = p.gPr(ch);
      wd.groups.unshift({ id: gid, name, notice: '', memberIds: ids, pin: false, mute: false, companySecs: 0 });
      wd.groupChats[gid] = [{ id: p.uid('sys'), sys: true, content: `${me.name} 邀请大家加入了群聊「${name}」`, ts: Date.now() }];
      p.save(); p.cM(); openChatRoom(gid);
    };
  }

  function openSwitchAccount() {
    const p = P(), st = ensureData(), esc = p.esc;
    p.oM('切换账号', `
      <div class="hint" style="margin-bottom:9px;">切过去自动切换到对应男主的生活圈、群聊与聊天记录，全部本地保存不重复消耗额度。</div>
      ${st.characters.map(c => {
        const wd = getWorld(c.id), cnt = 1 + (wd?.npcs?.length || 0), gcnt = wd?.groups?.length || 0;
        const on = c.id === st.currentCharId;
        return `<div class="wx2-acct ${on ? 'on' : ''}" data-wxacc="${esc(c.id)}">
          <div class="ava">${p.avH(c.avatar, c.name)}</div>
          <div class="f1"><b style="font-size:13.5px;">${esc(c.name)}</b><div class="hint" style="font-size:9.5px;">${esc(c.bio || p.gCN(c.circleId))} · ${cnt}人 / ${gcnt}群</div></div>
          ${on ? '<span class="tg dk">当前</span>' : ''}
        </div>`;
      }).join('')}
    `);
    document.querySelectorAll('[data-wxacc]').forEach(el => el.onclick = () => {
      const ch = p.gCh(el.dataset.wxacc);
      st.currentCharId = ch.id;
      if (ch.userPersonaId && st.personas.some(x => x.id === ch.userPersonaId)) st.activePersonaId = ch.userPersonaId;
      p.save(); p.cM(); renderWx(); p.rHome();
      p.toast(`已切换至「${ch.name}」账号`);
    });
  }

  async function generateLifeCircle() {
    const p = P(), st = ensureData(), ch = p.gCh(), wd = getWorld(ch.id), me = p.gPr(ch);
    if (!st.api?.baseUrl || !st.api?.apiKey) return p.toast('先在「设置 ④ 聊天 API」填好地址和 Key');
    p.toast(`正在为「${ch.name}」线生成专属生活圈…`, 3200);
    try {
      const exist = wd.npcs.map(n => n.name).join('、');
      const prompt = [
        `请根据以下男女主设定，为女主角的微聊通讯录生成 4 位该世界背景下的生活圈好友（比如父母、同事、闺蜜、师门、上司等）。`,
        `【男主】${ch.name}（${ch.bio || ''}｜${ch.persona || ''}）`,
        `【女主（我）】${me.name}（${me.persona || ''}）`,
        exist ? `【已有联系人（不要重复）】${exist}` : '',
        `只输出严格 JSON 数组（不要 markdown 代码块，不要其他文字），每项格式：`,
        `[{"group":"家人或朋友或同事或师门","name":"名字","rel":"与女主或男主的关系","mood":"2~5字状态","pat":"拍一拍后缀","firstMsg":"发给女主的第一句日常微信消息"}]`
      ].filter(Boolean).join('\n');
      const raw = await p.llm([{ role: 'user', content: prompt }], { temperature: .7 });
      const m = raw.match(/\[[\s\S]*\]/); if (!m) throw new Error('生成格式异常，请重试');
      const arr = JSON.parse(m[0]); let added = 0;
      arr.forEach(item => {
        if (!item?.name || wd.npcs.some(x => x.name === item.name)) return;
        const nid = p.uid('npc');
        wd.npcs.push({
          id: nid, group: String(item.group || '朋友').slice(0, 8), name: String(item.name).trim(),
          alias: '', rel: String(item.rel || '联系人').slice(0, 20), mood: String(item.mood || '在线').slice(0, 8),
          pat: String(item.pat || '拍了拍').slice(0, 16), avatar: '', pin: false, mute: false, blocked: false, companySecs: 0, stkMode: 'auto'
        });
        wd.npcChats[nid] = item.firstMsg ? [{ id: p.uid('nm'), role: 'assistant', type: 'text', content: String(item.firstMsg), ts: Date.now() }] : [];
        added++;
      });
      p.save(); renderWx();
      p.toast(added ? `已生成 ${added} 位生活圈好友并本地保存` : '没有新增联系人');
    } catch (e) { p.toast(e.message || '生成失败'); }
  }

  function groupAvaHTML(grp, accId) {
    const p = P(), cells = (grp.memberIds || []).slice(0, 4).map(id => {
      const m = getMemberInfo(id, accId);
      return m ? `<span>${p.avH(m.avatar, m.name)}</span>` : '<span></span>';
    }).join('');
    return `<div class="wx2-gava-grid">${cells}</div>`;
  }

  function renderWx() {
    setupDOM();
    const p = P(); if (!p) return;
    const st = ensureData(), esc = p.esc, ch = p.gCh(), wd = getWorld(ch.id), me = p.gPr(ch);
    const tEl = document.getElementById('wx-t'), sEl = document.getElementById('wx-s');
    if (tEl) tEl.textContent = { msgs: '聊天', ct: '通讯录', mo: '朋友圈', me: '我' }[curTab];
    if (sEl) sEl.textContent = `当前账号：${ch.name}`;

    const singles = [getTarget(ch.id, ch.id), ...wd.npcs.map(n => getTarget(n.id, ch.id))];
    const groups = wd.groups.map(g => getTarget(g.id, ch.id));
    const allList = [...singles, ...groups];

    const mp = document.getElementById('wp-msgs');
    if (mp) {
      const sorted = [...allList].sort((a, b) => {
        if (!!b.meta.pin !== !!a.meta.pin) return b.meta.pin ? 1 : -1;
        return (b.chats[b.chats.length - 1]?.ts || 0) - (a.chats[a.chats.length - 1]?.ts || 0);
      });
      mp.innerHTML = sorted.map(t => {
        const last = t.chats[t.chats.length - 1];
        let preview = !last ? '暂无消息，点此开始聊天' : last.recalled ? '[撤回了一条消息]' : last.type === 'sticker' ? `[表情：${last.content}]` : last.type === 'voice' ? `[语音 ${last.duration || 3}"]` : last.content;
        if (last && t.isGroup && !last.sys && !last.recalled && last.senderName) preview = `${last.senderName}：${preview}`;
        return `<div class="mr gl ${t.meta.pin ? 'wx2-pin' : ''}" data-wxrm="${esc(t.id)}">
          ${t.isGroup ? groupAvaHTML(t.group, ch.id) : `<div class="ava">${p.avH(t.avatar, showName(t))}</div>`}
          <div class="f1">
            <div class="row">
              <b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(showName(t))}</b>
              <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
                ${t.isGroup ? `<span class="tg">群(${t.group.memberIds.length + 1})</span>` : ''}
                ${t.meta.pin ? '<span class="tg dk">置顶</span>' : ''}
                ${t.meta.blocked ? '<span class="tg wx2-blk">已拉黑</span>' : ''}
                ${t.meta.mute ? '<span class="tg">免打扰</span>' : ''}
                <span class="hint" style="font-family:var(--mn);font-size:9px;">${last?.ts ? p.fT(last.ts) : ''}</span>
              </div>
            </div>
            <div class="hint" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${esc(preview)}</div>
          </div>
        </div>`;
      }).join('');
      mp.querySelectorAll('[data-wxrm]').forEach(el => el.onclick = () => openChatRoom(el.dataset.wxrm));
    }

    const cp = document.getElementById('wp-ct');
    if (cp) {
      const catGroups = { '男主': [singles[0]] };
      if (groups.length) catGroups['群聊'] = groups;
      wd.npcs.forEach(n => { const g = n.group || '朋友'; (catGroups[g] || (catGroups[g] = [])).push(getTarget(n.id, ch.id)); });
      cp.innerHTML = `
        <div class="card gl">
          <div class="row" style="margin-bottom:6px;">
            <div class="f1"><b style="font-size:12.5px;">${esc(ch.name)} 的故事生活圈</b><div class="hint" style="font-size:9.5px;">本地永久保存，切换账号不重复费钱</div></div>
          </div>
          <div class="btns">
            <button type="button" class="btn sm dk" id="wx2-aict">+ AI 生成生活圈</button>
            <button type="button" class="btn sm" id="wx2-addct">+ 手动加好友</button>
          </div>
        </div>
        ${Object.entries(catGroups).map(([g, arr]) => `
          <div class="wx2-grp-hd">${esc(g)} (${arr.length})</div>
          ${arr.map(t => `<div class="mr gl" data-wxrm="${esc(t.id)}">
            ${t.isGroup ? groupAvaHTML(t.group, ch.id) : `<div class="ava">${p.avH(t.avatar, showName(t))}</div>`}
            <div class="f1">
              <div class="row"><b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(t.alias ? `${t.alias}（${t.name}）` : t.name)}</b>${t.meta.blocked ? '<span class="tg wx2-blk">黑名单</span>' : `<span class="tg">${esc(t.isGroup ? t.rel : t.mood)}</span>`}</div>
              <div class="hint" style="font-size:10.5px;margin-top:2px;">${esc(t.isGroup ? '点此进入群聊' : `${t.rel} · ${STK_MODE_LBL[getTargetStk(t).mode]}`)}</div>
            </div>
          </div>`).join('')}
        `).join('')}
      `;
      cp.querySelector('#wx2-aict').onclick = generateLifeCircle;
      cp.querySelector('#wx2-addct').onclick = () => {
        p.oM('手动添加生活圈好友', `
          <div class="fld"><input class="inp" id="nct-n" placeholder="名字（如：林医生 / 妈妈）"/></div>
          <div class="fld"><input class="inp" id="nct-g" value="朋友" placeholder="分组（家人 / 同事 / 朋友）"/></div>
          <div class="fld"><input class="inp" id="nct-r" placeholder="关系设定（如：大学闺蜜）"/></div>
          <button type="button" class="btn dk" style="width:100%;" id="nct-ok">保存</button>
        `);
        document.getElementById('nct-ok').onclick = () => {
          const name = document.getElementById('nct-n').value.trim(); if (!name) return p.toast('先起个名字吧');
          wd.npcs.push({
            id: p.uid('npc'), group: document.getElementById('nct-g').value.trim() || '朋友', name,
            alias: '', rel: document.getElementById('nct-r').value.trim() || '好友', mood: '在线',
            pat: '拍了拍', avatar: '', pin: false, mute: false, blocked: false, companySecs: 0, stkMode: 'auto'
          });
          p.save(); p.cM(); renderWx();
        };
      };
      cp.querySelectorAll('[data-wxrm]').forEach(el => el.onclick = () => openChatRoom(el.dataset.wxrm));
    }

    const mop = document.getElementById('wp-mo');
    if (mop) {
      const ml = (st.moments || []).filter(m => m.charId ? m.charId === ch.id : m.circleId === ch.circleId);
      mop.innerHTML = `<div class="btns"><button type="button" class="btn sm dk" id="wx2-mp">+ 我发动态</button><button type="button" class="btn sm" id="wx2-mg">刷 ${esc(ch.name)} 朋友圈</button></div>`
        + (ml.map(m => `<div class="card gl" data-wmm="${esc(m.id)}">
          <div class="row" style="margin-bottom:4px;"><b>${esc(m.authorName)}</b><span class="hint" style="font-size:9.5px;">${m.ts ? p.fT(m.ts) : ''}</span></div>
          <div style="font-size:12.5px;line-height:1.55;">${esc(m.text)}</div>
          ${m.image ? `<img class="cm-img" style="max-width:100%;margin-top:6px;" src="${esc(m.image)}"/>` : ''}
          <div class="btns" style="margin-top:7px;">
            <button type="button" class="btn sm ${m.liked ? 'dk' : ''}" data-wma="lk">${m.liked ? '已赞' : '赞'}</button>
            <button type="button" class="btn sm" data-wma="cm">评论</button>
            <button type="button" class="btn sm dg" data-wma="dl">删</button>
          </div>
          ${m.comments?.length ? `<div class="hint" style="margin-top:6px;">${m.comments.map(x => `<b>${esc(x.a)}：</b>${esc(x.t)}`).join('<br/>')}</div>` : ''}
        </div>`).join('') || '<div class="empty">这个账号的朋友圈还是空的</div>');

      mop.querySelector('#wx2-mp').onclick = () => {
        let im = '';
        p.oM('发朋友圈', `<div class="fld"><textarea class="inp" id="wmpt" placeholder="写点此刻的心情…"></textarea></div><button type="button" class="btn sm" id="wmpi" style="margin-bottom:8px;">配一张图</button><button type="button" class="btn dk" style="width:100%;" id="wmpok">发布</button>`);
        document.getElementById('wmpi').onclick = () => p.pImg(760, u => { im = u; p.toast('已选图'); });
        document.getElementById('wmpok').onclick = () => {
          const t = document.getElementById('wmpt').value.trim(); if (!t && !im) return;
          st.moments.unshift({ id: p.uid('mm'), charId: ch.id, circleId: ch.circleId, authorName: me.name, text: t, image: im, liked: false, comments: [], ts: Date.now() });
          p.save(); p.cM(); renderWx();
        };
      };
      mop.querySelector('#wx2-mg').onclick = async () => {
        try {
          p.toast(`正在看 ${ch.name} 的朋友圈…`);
          const t = await p.llm([{ role: 'user', content: `你是「${ch.name}」（人设：${ch.persona || ''}）。写一条40字内的朋友圈日常，不要用 emoji。` }]);
          st.moments.unshift({ id: p.uid('mm'), charId: ch.id, circleId: ch.circleId, authorName: ch.name, text: t, image: '', liked: false, comments: [], ts: Date.now() });
          p.save(); renderWx();
        } catch (e) { p.toast(e.message); }
      };
      mop.onclick = e => {
        const b = e.target.closest('[data-wma]'); if (!b) return;
        const m = st.moments.find(x => x.id === e.target.closest('[data-wmm]')?.dataset.wmm); if (!m) return;
        const a = b.dataset.wma;
        if (a === 'lk') { m.liked = !m.liked; p.save(); renderWx(); }
        else if (a === 'dl' && confirm('删除这条朋友圈？')) { st.moments = st.moments.filter(x => x.id !== m.id); p.save(); renderWx(); }
        else if (a === 'cm') p.ask('评论', '', '', v => { (m.comments || (m.comments = [])).push({ a: me.name, t: v }); p.save(); renderWx(); });
      };
    }

    const mep = document.getElementById('wp-me');
    if (mep) {
      mep.innerHTML = `
        <div class="wx-me-hd gl" id="wx2-mhd">
          <div class="ava lg sq">${p.avH(me.avatar, me.name)}</div>
          <div class="f1">
            <div class="row"><b style="font-size:17px;">${esc(me.name)}</b><span class="hint">›</span></div>
            <div class="hint" style="font-family:var(--mn);font-size:9.5px;">ID: ${esc(me.handle)} · 男主线：${esc(ch.name)}</div>
            <span class="wx-me-st" id="wx2-msb">+ 状态 · ${esc(me.mood || '在线')}</span>
          </div>
        </div>
        <div class="wx-grp gl">
          <div class="wx-row" id="wx2-fav-btn"><span class="wx2-rowic">${IC.fav}</span><span>收藏</span><span class="wi-v">${st.favorites.length} 条 ›</span></div>
          <div class="wx-row" id="wx2-stk-btn"><span class="wx2-rowic">${IC.stk}</span><span>表情包图库（共用 · 批量导入）</span><span class="wi-v">${st.stickers.length} 张 ›</span></div>
          <div class="wx-row" id="wx2-mo-btn"><span class="wx2-rowic">${IC.mo}</span><span>我的朋友圈</span><span class="wi-v">›</span></div>
          <div class="wx-row" id="wx2-wl-btn"><span class="wx2-rowic">${IC.bag}</span><span>星屑钱包</span><span class="wi-v">${st.wallet?.coins ?? 0} ›</span></div>
        </div>
        <div class="wx-grp gl">
          <div class="wx-row" id="wx2-mpat-btn"><span class="wx2-rowic">${IC.me}</span><span>我的拍一拍设置</span><span class="wi-v">${esc(me.pat || '')} ›</span></div>
          <div class="wx-row" id="wx2-sw-btn"><span class="wx2-rowic">${IC.sw}</span><span>切换账号（按男主）</span><span class="wi-v">${esc(ch.name)} ›</span></div>
        </div>
      `;
      mep.querySelector('#wx2-mhd').onclick = () => {
        p.oM('我在本线的身份资料', `
          <div class="fld"><label class="lbl">切换这套故事绑定的 ME 人设</label><select class="inp" id="mhd-per">${st.personas.map(x => `<option value="${esc(x.id)}" ${x.id === me.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
          <div class="fld"><label class="lbl">我的状态</label><input class="inp" id="mhd-md" value="${esc(me.mood || '')}"/></div>
          <button type="button" class="btn dk" style="width:100%;" id="mhd-ok">保存</button>
        `);
        document.getElementById('mhd-ok').onclick = () => {
          const nid = document.getElementById('mhd-per').value;
          ch.userPersonaId = nid; st.activePersonaId = nid;
          const nm = st.personas.find(x => x.id === nid);
          if (nm) nm.mood = document.getElementById('mhd-md').value.trim() || '在线';
          p.save(); p.cM(); renderWx();
        };
      };
      mep.querySelector('#wx2-msb').onclick = e => { e.stopPropagation(); p.ask('设我的状态', '', me.mood, v => { me.mood = v; p.save(); renderWx(); }); };
      mep.querySelector('#wx2-fav-btn').onclick = openFavorites;
      mep.querySelector('#wx2-stk-btn').onclick = () => p.goV('stk');
      mep.querySelector('#wx2-mo-btn').onclick = () => { curTab = 'mo'; document.querySelector('.wx-dk [data-wt="mo"]')?.click(); };
      mep.querySelector('#wx2-wl-btn').onclick = () => p.oM('星屑钱包', `<div style="text-align:center;padding:12px;"><div style="font-family:var(--mn);font-size:32px;">${st.wallet?.coins ?? 0}</div><div class="hint" style="margin-top:4px;">当前可用星屑余额</div></div>`);
      mep.querySelector('#wx2-mpat-btn').onclick = () => p.ask('设置我自己的拍一拍', '例如：轻轻晃了晃袖子', me.pat || '', v => { me.pat = v; p.save(); renderWx(); p.toast('已保存'); });
      mep.querySelector('#wx2-sw-btn').onclick = openSwitchAccount;
    }
  }

  function openChatRoom(tid) {
    setupDOM();
    const p = P(), st = ensureData(), t = getTarget(tid, st.currentCharId);
    curTid = t.id; replyMsg = null;
    if (t.isMain) st.currentCharId = t.id;
    p.save();

    const ch = p.gCh(), bg = document.getElementById('rm-bg');
    if (bg) {
      const w = (t.isMain ? ch.chatWall : '') || st.theme.chatWall || st.theme.wallpaper || '';
      bg.style.backgroundImage = w ? `url(${w})` : '';
    }
    const sp = document.getElementById('rm-sp'); if (sp) sp.classList.toggle('sd', !!st.layout.chatSidebar);
    const ip = document.getElementById('rm-in'); if (ip) ip.value = st.drafts['wx_' + t.id] || '';
    document.getElementById('room')?.classList.add('open');
    renderRoom();

    clearInterval(compTm);
    let tick = 0;
    compTm = setInterval(() => {
      if (!curTid) return;
      const cur = getTarget(curTid);
      cur.meta.companySecs = (cur.meta.companySecs || 0) + 1;
      const tmEl = document.getElementById('rs-tm');
      if (tmEl) tmEl.textContent = fmtDur(cur.meta.companySecs);
      if (++tick % 5 === 0) p.save();
    }, 1000);
  }

  function renderRoom() {
    const p = P(), st = ensureData(), esc = p.esc;
    if (!curTid) curTid = st.currentCharId;
    const t = getTarget(curTid, st.currentCharId);

    const nEl = document.getElementById('rm-n'), sEl = document.getElementById('rm-s');
    if (nEl) nEl.textContent = t.isGroup ? `${t.name} (${t.group.memberIds.length + 1})` : showName(t);
    if (sEl) sEl.textContent = t.isGroup ? (t.group.notice ? `公告：${t.group.notice}` : '群聊 · 点右上 ⋯ 管理群') : `${t.rel}${t.meta.blocked ? ' · 已拉黑' : ''}`;

    const gnext = document.getElementById('wx2-gnext'); if (gnext) gnext.classList.toggle('hidden', !t.isGroup);
    const qwb = document.getElementById('q-wb'), qpk = document.getElementById('q-pk');
    if (qwb) qwb.classList.toggle('hidden', !!t.isGroup);
    if (qpk) qpk.classList.toggle('hidden', !!t.isGroup);

    const atBar = document.getElementById('wx2-atbar');
    if (atBar) {
      if (t.isGroup) {
        const mems = t.group.memberIds.map(id => getMemberInfo(id)).filter(Boolean);
        atBar.innerHTML = mems.map(m => `<button type="button" class="btn sm" data-at="${esc(m.name)}">@${esc(m.name)}</button>`).join('');
        atBar.classList.add('show');
        atBar.querySelectorAll('[data-at]').forEach(b => b.onclick = () => {
          const ip = document.getElementById('rm-in');
          if (ip) { ip.value = `${ip.value}${ip.value && !ip.value.endsWith(' ') ? ' ' : ''}@${b.dataset.at} `; ip.focus(); }
        });
      } else {
        atBar.classList.remove('show');
      }
    }

    const ca = document.getElementById('rs-ca'), tm = document.getElementById('rs-tm'), md = document.getElementById('rs-md');
    if (ca) ca.innerHTML = t.isGroup ? groupAvaHTML(t.group, st.currentCharId) : p.avH(t.avatar, showName(t));
    if (tm) tm.textContent = fmtDur(t.meta.companySecs || 0);
    if (md) md.textContent = t.meta.blocked ? '已拉黑' : t.mood;
    const d = new Date(), cm = document.getElementById('rs-cm'), cd = document.getElementById('rs-cd');
    if (cm) cm.textContent = `${d.getMonth() + 1}月`;
    if (cd) cd.textContent = String(d.getDate()).padStart(2, '0');

    document.getElementById('wx2-bbar')?.classList.toggle('show', !!t.meta.blocked);
    const rb = document.getElementById('wx2-rbar');
    if (rb) { rb.classList.toggle('show', !!replyMsg); if (replyMsg) document.getElementById('wx2-rtx').textContent = `引用：${replyMsg.content || ''}`; }

    const bx = document.getElementById('rm-ms'); if (!bx) return;
    const ms = t.chats;
    let la = -1; for (let i = ms.length - 1; i >= 0; i--) if (ms[i].role === 'assistant' && !ms[i].recalled) { la = i; break; }

    bx.innerHTML = ms.map((m, ix) => {
      if (m.sys) return `<div class="cm-sys">${esc(m.content)}</div>`;
      if (m.recalled) return `<div class="cm-sys">${m.role === 'user' ? '你' : esc(m.senderName || showName(t))}撤回了一条消息</div>`;
      const u = m.role === 'user', ml = !u && !t.isGroup && m.variants?.length > 1, vi = m.vIdx || 0;
      let node = '';
      if (m.type === 'image' && m.src) node = `<img class="cm-img" referrerpolicy="no-referrer" src="${esc(m.src)}"/>`;
      else if (m.type === 'sticker' && m.src) node = `<img class="cm-stk" referrerpolicy="no-referrer" src="${esc(m.src)}"/>`;
      else if (m.type === 'voice') {
        const opened = trSet.has(m.id);
        node = `<div class="wx2-vwrap" style="align-items:${u ? 'flex-end' : 'flex-start'};">
          <div class="v-bar ${playingVid === m.id ? 'pl' : ''}" data-vid="${esc(m.id)}" data-vt="1">
            <b>${m.duration || Math.max(2, Math.round(String(m.content || '').length / 3.8))}"</b>
            <span class="tg">${esc(m.emotion || '语音')}</span>
            <span class="hint" style="margin-left:auto;font-size:10px;">${opened ? '收起' : '转文字'}</span>
          </div>
          ${opened ? `<div class="bb ${u ? 'me' : 'ai'}" style="font-size:12.5px;">${esc(m.content)}</div>` : ''}
        </div>`;
      } else if (m.type === 'packet') node = `<div class="pk-c" data-pk="${esc(m.id)}"><div class="pk-h">星屑红包</div><div style="padding:8px;"><b>${esc(m.content)}</b><div class="hint">${m.opened ? `已领 ${m.amount}` : '点开'}</div></div></div>`;
      else node = `<div class="bb ${u ? 'me' : 'ai'}">${esc(m.content)}</div>`;

      const senderLabel = (!u && t.isGroup) ? `<b style="color:var(--ink2);font-family:var(--ui);font-size:9.5px;">${esc(m.senderName || '群友')}</b>` : '';
      const gAva = (!u && t.isGroup) ? `<div class="cm-gava">${p.avH(m.senderAvatar, m.senderName || '友')}</div>` : '';

      return `<div class="cm-r ${u ? 'u' : 'a'}" data-mid="${esc(m.id)}">
        <div class="cm-mt">${senderLabel}<span>${p.fT(m.ts)}</span>${ml ? `<span class="swp"><button data-sw="-1">&lt;</button>${vi + 1}/${m.variants.length}<button data-sw="1">&gt;</button></span>` : ''}</div>
        ${m.qt ? `<div class="cm-qt">${esc(m.qt)}</div>` : ''}
        <div class="cm-line">${m.err ? '<span class="cm-err" title="已拉黑拒收">!</span>' : ''}${gAva}${node}</div>
        <div class="cm-acts">
          ${m.type === 'voice' ? `<button type="button" class="btn sm" data-ac="vt">${trSet.has(m.id) ? '收起' : '转文字'}</button>` : ''}
          ${(m.type === 'voice' || m.type === 'text') ? '<button type="button" class="btn sm" data-ac="tts">听</button>' : ''}
          <button type="button" class="btn sm" data-ac="fv">收藏</button>
          <button type="button" class="btn sm" data-ac="qt">引用</button>
          ${u ? '<button type="button" class="btn sm" data-ac="rc">撤回</button>' : ''}
          ${(!u && !t.isGroup && ix === la) ? '<button type="button" class="btn sm" data-ac="rg">重说</button>' : ''}
          <button type="button" class="btn sm" data-ac="ed">编</button>
          <button type="button" class="btn sm dg" data-ac="dl">删</button>
        </div>
      </div>`;
    }).join('') + (busy ? '<div class="bb ai"><div class="tdots"><i></i><i></i><i></i></div></div>' : '');
    bx.scrollTop = bx.scrollHeight;
  }

  function extractAutoProfile(raw, t) {
    let text = String(raw || '');
    const mm = text.match(/<mood>([\s\S]*?)<\/mood>/i);
    if (mm && mm[1].trim()) {
      const val = mm[1].trim().slice(0, 12);
      if (t.isMain) t.char.mood = val; else if (t.npc) t.npc.mood = val;
      text = text.replace(/<mood>[\s\S]*?<\/mood>/gi, '');
    }
    const pm = text.match(/<pat>([\s\S]*?)<\/pat>/i);
    if (pm && pm[1].trim()) {
      const val = pm[1].trim().slice(0, 20);
      if (t.isMain) t.char.pat = val; else if (t.npc) t.npc.pat = val;
      text = text.replace(/<pat>[\s\S]*?<\/pat>/gi, '');
    }
    return text.trim();
  }

  function buildFilteredSys(t, st, ch, me, ms) {
    const p = P(), stkInfo = getTargetStk(t), allowList = allowedStickers(st, stkInfo.mode);
    const autoTip = `\n\n【自主微聊档案】你现在的微信状态是「${t.mood}」，拍一拍后缀是「${t.pat}」。完全按你自己的性格决定要不要换——活跃爱换的人设可偶尔在末尾附带 <mood>新状态</mood> 或 <pat>新拍一拍</pat>，高冷懒得换的人设请保持不加。`;
    const stkGuard = stkInfo.mode === 'none'
      ? `\n\n【表情约束】你平时从不发表情包，请只用纯文字回复，绝对不要输出任何 <sticker> 标签。`
      : `\n\n【表情约束】仅当真正符合你当前人设与情绪时才可偶尔使用，不要每句都发。`;

    if (t.isMain) {
      const origStickers = st.stickers;
      st.stickers = allowList;
      let sys = '';
      try { sys = p.bSys(ch, ms.slice(-5).map(x => x.content || '').join('\n'), 'chat'); }
      finally { st.stickers = origStickers; }
      const sty = ch.style ? `\n\n【说话风格/口癖】\n${ch.style}` : '';
      return { sys: sys + sty + stkGuard + autoTip, allowList, mode: stkInfo.mode };
    }

    const tags = [...new Set(allowList.map(s => s.tag).filter(Boolean))];
    const stkTip = tags.length ? `\n\n【可用表情标签】可用 <sticker>标签</sticker>（仅限：${tags.join('、')}）。` : '';
    const vTip = st.api?.allowVoiceBar ? '偶尔可用 `<voice emotion="情绪">台词</voice>` 发语音条。' : '';
    const sys = [
      `沉浸式手机微信聊天。你现在扮演「${t.name}」。`,
      `【关系与背景】你是「${me.name}」（男主「${ch.name}」的故事线）里的「${t.rel}」。`,
      st.api.splitBubble ? '可用 `|||` 拆成 1~2 条短气泡。' : '',
      vTip, stkTip, stkGuard, autoTip
    ].filter(Boolean).join('\n');
    return { sys, allowList, mode: stkInfo.mode };
  }

  function sanitizeStickersByAllow(raw, allowList) {
    return String(raw || '').replace(/<sticker>([\s\S]*?)<\/sticker>/gi, (full, tg) => {
      return findSticker(allowList, tg).length ? full : '';
    }).trim();
  }

  async function requestReply(t, extraUserText = '') {
    const p = P(), st = ensureData(), ch = p.gCh(), me = p.gPr(ch);
    if (t.meta.blocked) return;
    busy = true; const goBtn = document.getElementById('rm-go'); if (goBtn) goBtn.disabled = true;
    renderRoom();
    try {
      const ms = t.chats;
      const hi = ms.filter(x => !x.sys && !x.recalled && !x.err).slice(-(+st.api.contextTurns || 20))
        .map(x => {
          const body = x.type === 'voice' ? `<voice>${x.content}</voice>` : (x.content || '');
          return { role: x.role === 'assistant' ? 'assistant' : 'user', content: x.qt ? `[引用：${x.qt}]\n${body}` : body };
        });
      if (extraUserText) hi.push({ role: 'user', content: extraUserText });

      const { sys, allowList } = buildFilteredSys(t, st, ch, me, ms);
      let rw = await p.llm([{ role: 'system', content: sys }, ...hi]);
      rw = extractAutoProfile(rw, t);
      rw = sanitizeStickersByAllow(rw, allowList);
      if (!rw) rw = '…';
      const segs = p.pCh(rw, ch);
      segs.forEach((x, i) => {
        if (x.type === 'sticker' && !x.src) {
          const hit = findSticker(allowList, x.content);
          if (hit.length) x.src = hit[Math.floor(Math.random() * hit.length)].src;
          else x.type = 'text';
        }
        ms.push({ id: p.uid('m'), role: 'assistant', ...x, variants: [x.content], vIdx: 0, ts: Date.now() + i });
      });
      p.save();
    } catch (e) { p.toast(e.message || '发送失败'); }
    finally { busy = false; if (goBtn) goBtn.disabled = false; renderRoom(); }
  }

  async function requestGroupReply(t, extraPrompt = '') {
    const p = P(), st = ensureData(), ch = p.gCh(), me = p.gPr(ch), grp = t.group;
    busy = true; const goBtn = document.getElementById('rm-go'); if (goBtn) goBtn.disabled = true;
    renderRoom();
    try {
      const mems = grp.memberIds.map(id => getMemberInfo(id)).filter(Boolean);
      const calmTags = [...new Set(allowedStickers(st, 'calm').map(s => s.tag).filter(Boolean))];
      const allTags = [...new Set(allowedStickers(st, 'all').map(s => s.tag).filter(Boolean))];
      const ms = t.chats.filter(x => !x.sys && !x.recalled);
      const hiText = ms.slice(-18).map(m => `${m.role === 'user' ? me.name : (m.senderName || '群友')}：${m.type === 'sticker' ? `[表情:${m.content}]` : (m.content || '')}`).join('\n');

      const memDesc = mems.map(m => {
        const skRule = m.stkMode === 'none'
          ? '绝不发表情包'
          : (m.stkMode === 'calm' ? `仅偶发稳重表情（${calmTags.join('、') || '无'}）` : `可用表情（${allTags.join('、') || '无'}）`);
        return `- ${m.name}（${m.rel}｜${skRule}）：${m.persona || ''}${m.style ? `｜风格：${m.style}` : ''}`;
      }).join('\n');

      const sys = [
        `你是一个手机微信群聊模拟器。群名「${grp.name}」${grp.notice ? `，群公告：${grp.notice}` : ''}。`,
        `【群里的人】\n- ${me.name}（用户本人）：${me.persona || ''}\n${memDesc}`,
        allTags.length ? `【共用表情包规范】需要使用表情时请单独输出 <sticker>标签</sticker>，并严格遵守每个成员自己的表情权限（写着“绝不发表情包”的成员禁止使用）。` : '',
        `【输出格式】请安排 1～3 位最符合话题或被 @ 的群成员接话，每人一行，格式：\n[成员名]: 消息内容\n不要用 emoji，不要输出解释。`
      ].filter(Boolean).join('\n\n');

      const rw = await p.llm([
        { role: 'system', content: sys },
        { role: 'user', content: `${hiText ? `【最近群聊记录】\n${hiText}\n\n` : ''}${extraPrompt || '请群成员们接着上面自然回复。'}` }
      ], { temperature: .88 });

      const lines = rw.split('\n').map(s => s.trim()).filter(Boolean);
      let pushed = 0;
      lines.forEach((line, i) => {
        const m = line.match(/^[\[【]?([^\]】:：]{1,18})[\]】]?\s*[:：]\s*(.+)$/);
        let who = mems[0], text = line;
        if (m) {
          const hit = mems.find(x => x.name === m[1].trim() || x.rawName === m[1].trim() || m[1].includes(x.name));
          if (hit) { who = hit; text = m[2].trim(); }
        }
        const allowList = allowedStickers(st, who.stkMode);
        const stkMatch = text.match(/^<sticker>([\s\S]*?)<\/sticker>$/i);
        if (stkMatch) {
          const tg = stkMatch[1].trim(), hitStk = findSticker(allowList, tg);
          if (hitStk.length) {
            t.chats.push({ id: p.uid('gm'), role: 'assistant', type: 'sticker', content: tg, src: hitStk[Math.floor(Math.random() * hitStk.length)].src, senderId: who.id, senderName: who.name, senderAvatar: who.avatar, ts: Date.now() + i * 2 });
            pushed++;
          }
          return;
        }
        text = sanitizeStickersByAllow(text, allowList);
        if (text) {
          t.chats.push({ id: p.uid('gm'), role: 'assistant', type: 'text', content: text, senderId: who.id, senderName: who.name, senderAvatar: who.avatar, ts: Date.now() + i * 2 });
          pushed++;
        }
      });
      if (!pushed && rw.trim()) {
        const who = mems[0], clean = sanitizeStickersByAllow(rw.trim(), allowedStickers(st, who.stkMode));
        if (clean) t.chats.push({ id: p.uid('gm'), role: 'assistant', type: 'text', content: clean, senderId: who.id, senderName: who.name, senderAvatar: who.avatar, ts: Date.now() });
      }
      p.save();
    } catch (e) { p.toast(e.message || '群聊回复失败'); }
    finally { busy = false; if (goBtn) goBtn.disabled = false; renderRoom(); }
  }

  function openProfile() {
    const p = P(), esc = p.esc, t = getTarget(curTid), pd = document.getElementById('wx2-pfpd');
    if (!pd) return;
    document.getElementById('wx2-pftt').textContent = t.isGroup ? '群聊设置' : 'TA 的资料';
    document.getElementById('wx2-pfsb').textContent = t.isGroup ? '群名 · 公告 · 成员管理 · 退群' : '表情习惯查询 · 备注 · 拉黑 · 删除';

    if (t.isGroup) {
      const grp = t.group, ch = p.gCh(), wd = getWorld(ch.id), me = p.gPr(ch);
      const mems = grp.memberIds.map(id => getMemberInfo(id)).filter(Boolean);
      const pool = [getTarget(ch.id, ch.id), ...wd.npcs.map(n => getTarget(n.id, ch.id))].filter(x => !grp.memberIds.includes(x.id));
      pd.innerHTML = `
        <div class="card gl">
          <div class="lbl">群成员（共 ${mems.length + 1} 人，含我：${esc(me.name)}）</div>
          <div class="wx2-mgrid">
            ${mems.map(m => `<div class="wx2-mit" title="${STK_MODE_LBL[m.stkMode]}">
              <div class="ava sq">${p.avH(m.avatar, m.name)}</div>
              <span>${esc(m.name)}</span>
            </div>`).join('')}
          </div>
          <div class="sep"></div>
          <div class="btns">
            <button type="button" class="btn sm dk" id="g-addm" ${pool.length ? '' : 'disabled'}>${pool.length ? '+ 拉人进群' : '全员已在群中'}</button>
            <button type="button" class="btn sm" id="g-kickm" ${mems.length > 1 ? '' : 'disabled'}>- 移出成员</button>
          </div>
        </div>
        <div class="card gl">
          <div class="lbl">群信息</div>
          <div class="fld"><label class="lbl">群聊名称</label><div class="row"><input class="inp" id="g-nm" value="${esc(grp.name)}"/><button type="button" class="btn sm dk" id="g-nmsv">改名</button></div></div>
          <div class="fld"><label class="lbl">群公告（会注入群聊）</label><textarea class="inp" id="g-nt" placeholder="写一条群公告…">${esc(grp.notice || '')}</textarea><button type="button" class="btn sm" style="width:100%;margin-top:6px;" id="g-ntsv">保存公告</button></div>
        </div>
        <div class="card gl">
          <div class="swr"><span>置顶群聊</span><button type="button" class="sw ${grp.pin ? 'on' : ''}" id="g-pin"></button></div>
          <div class="swr"><span>消息免打扰</span><button type="button" class="sw ${grp.mute ? 'on' : ''}" id="g-mut"></button></div>
        </div>
        <div class="card gl">
          <div class="btns">
            <button type="button" class="btn sm" id="g-clr">清空群记录</button>
            <button type="button" class="btn sm dg" id="g-del">退出并删除群聊</button>
          </div>
        </div>
      `;
      pd.querySelector('#g-nmsv').onclick = () => { grp.name = pd.querySelector('#g-nm').value.trim() || grp.name; p.save(); openProfile(); p.toast('群名已修改'); };
      pd.querySelector('#g-ntsv').onclick = () => { grp.notice = pd.querySelector('#g-nt').value.trim(); p.save(); openProfile(); p.toast('群公告已保存'); };
      pd.querySelector('#g-pin').onclick = () => { grp.pin = !grp.pin; p.save(); openProfile(); };
      pd.querySelector('#g-mut').onclick = () => { grp.mute = !grp.mute; p.save(); openProfile(); };
      pd.querySelector('#g-addm').onclick = () => {
        p.oM('拉人进群', pool.map(x => `<div class="wx2-acct" data-gadd="${esc(x.id)}"><div class="ava">${p.avH(x.avatar, showName(x))}</div><div class="f1"><b>${esc(showName(x))}</b><div class="hint" style="font-size:9.5px;">${esc(x.rel)}</div></div><span class="tg dk">+ 拉入</span></div>`).join(''));
        document.querySelectorAll('[data-gadd]').forEach(el => el.onclick = () => {
          const mid = el.dataset.gadd, inf = getMemberInfo(mid);
          if (!grp.memberIds.includes(mid)) grp.memberIds.push(mid);
          t.chats.push({ id: p.uid('sys'), sys: true, content: `${inf?.name || '新成员'} 加入了群聊`, ts: Date.now() });
          p.save(); p.cM(); openProfile();
        });
      };
      pd.querySelector('#g-kickm').onclick = () => {
        p.oM('移出群成员', mems.map(m => `<div class="wx2-acct" data-grem="${esc(m.id)}"><div class="ava">${p.avH(m.avatar, m.name)}</div><div class="f1"><b>${esc(m.name)}</b></div><span class="tg wx2-blk">移出</span></div>`).join(''));
        document.querySelectorAll('[data-grem]').forEach(el => el.onclick = () => {
          if (grp.memberIds.length <= 1) return p.toast('群里至少留 1 个人');
          const mid = el.dataset.grem, inf = getMemberInfo(mid);
          grp.memberIds = grp.memberIds.filter(x => x !== mid);
          t.chats.push({ id: p.uid('sys'), sys: true, content: `${inf?.name || '成员'} 已移出群聊`, ts: Date.now() });
          p.save(); p.cM(); openProfile();
        });
      };
      pd.querySelector('#g-clr').onclick = () => { if (!confirm('清空群聊记录？')) return; wd.groupChats[grp.id] = []; p.save(); openProfile(); p.toast('已清空'); };
      pd.querySelector('#g-del').onclick = () => {
        if (!confirm(`确定退出并删除群聊「${grp.name}」吗？`)) return;
        wd.groups = wd.groups.filter(x => x.id !== grp.id); delete wd.groupChats[grp.id];
        p.save(); document.getElementById('wx2-prof').classList.remove('open'); document.getElementById('room').classList.remove('open');
        clearInterval(compTm); stopTts(); curTid = null; renderWx(); p.toast('已退出群聊');
      };
      document.getElementById('wx2-prof').classList.add('open');
      return;
    }

    const stkInfo = getTargetStk(t);
    pd.innerHTML = `
      <div class="card gl" style="display:flex;align-items:center;gap:12px;">
        <div class="ava lg sq">${p.avH(t.avatar, showName(t))}</div>
        <div class="f1"><b style="font-size:15.5px;">${esc(t.name)}</b><div class="hint" style="margin-top:2px;">${esc(t.rel)} · 累计陪伴 ${fmtDur(t.meta.companySecs || 0)}</div></div>
      </div>
      <div class="card gl">
        <div class="row" style="margin-bottom:5px;">
          <span class="lbl" style="margin:0;">TA 的微聊档案与表情习惯</span>
          ${stkInfo.isManual ? `<button type="button" class="btn sm" id="pf-stk-auto" style="padding:2px 8px;font-size:9.5px;">恢复自动</button>` : `<span class="tg">按人设自动识别</span>`}
        </div>
        <div class="hint">当前状态：<b>${esc(t.mood)}</b> · 拍一拍：<b>${esc(t.pat)}</b></div>
        <div class="hint" style="margin:4px 0 7px;">系统按人设判断：<b>${STK_MODE_LBL[stkInfo.auto]}</b>（如怕 OOC 可下方手动锁定）</div>
        <div class="wx2-seg s3 gh">
          <button type="button" class="${stkInfo.mode === 'none' ? 'on' : ''}" data-stkm="none">不发表情</button>
          <button type="button" class="${stkInfo.mode === 'calm' ? 'on' : ''}" data-stkm="calm">仅稳重款</button>
          <button type="button" class="${stkInfo.mode === 'all' ? 'on' : ''}" data-stkm="all">全图库</button>
        </div>
      </div>
      <div class="card gl">
        <div class="lbl">我对 TA 的管理</div>
        <div class="row" style="margin-bottom:9px;">
          <input class="inp" id="pf-al" value="${esc(t.alias)}" placeholder="给 TA 设个备注名（留空显示原名）"/>
          <button type="button" class="btn sm dk" id="pf-als">改备注</button>
        </div>
        <div class="swr"><span>置顶聊天</span><button type="button" class="sw ${t.meta.pin ? 'on' : ''}" id="pf-pin"></button></div>
        <div class="swr"><span>消息免打扰</span><button type="button" class="sw ${t.meta.mute ? 'on' : ''}" id="pf-mut"></button></div>
        <div class="swr"><span>拉黑对方（拒收消息）</span><button type="button" class="sw ${t.meta.blocked ? 'on' : ''}" id="pf-blk"></button></div>
      </div>
      <div class="card gl">
        <div class="btns">
          <button type="button" class="btn sm" id="pf-clr">清空聊天记录</button>
          <button type="button" class="btn sm dg" id="pf-del">${t.isMain ? '主线在「他」管理' : '删除好友'}</button>
        </div>
      </div>
    `;
    pd.querySelectorAll('[data-stkm]').forEach(b => b.onclick = () => {
      t.meta.stkMode = b.dataset.stkm; p.save(); openProfile();
      p.toast(`已设为「${STK_MODE_LBL[t.meta.stkMode]}」`);
    });
    const sa = pd.querySelector('#pf-stk-auto');
    if (sa) sa.onclick = () => { t.meta.stkMode = 'auto'; p.save(); openProfile(); p.toast('已恢复按人设自动判断'); };
    pd.querySelector('#pf-als').onclick = () => { t.meta.alias = pd.querySelector('#pf-al').value.trim(); p.save(); openProfile(); p.toast('备注已保存'); };
    pd.querySelector('#pf-pin').onclick = () => { t.meta.pin = !t.meta.pin; p.save(); openProfile(); };
    pd.querySelector('#pf-mut').onclick = () => { t.meta.mute = !t.meta.mute; p.save(); openProfile(); };
    pd.querySelector('#pf-blk').onclick = () => {
      t.meta.blocked = !t.meta.blocked;
      t.chats.push({ id: p.uid('sys'), sys: true, content: t.meta.blocked ? `你已拉黑「${showName(t)}」` : `你已解除拉黑「${showName(t)}」`, ts: Date.now() });
      p.save(); openProfile(); p.toast(t.meta.blocked ? '已加入黑名单' : '已解除拉黑');
    };
    pd.querySelector('#pf-clr').onclick = () => {
      if (!confirm('清空与 TA 的全部聊天记录？')) return;
      if (t.isMain) P().getSt().chats[t.id] = []; else getWorld().npcChats[t.id] = [];
      p.save(); openProfile(); p.toast('已清空');
    };
    pd.querySelector('#pf-del').onclick = () => {
      if (t.isMain) return p.toast('主线男主请在桌面「他」软件里管理');
      if (!confirm(`确定删除好友「${t.name}」吗？`)) return;
      const wd = getWorld(); wd.npcs = wd.npcs.filter(x => x.id !== t.id); delete wd.npcChats[t.id];
      p.save(); document.getElementById('wx2-prof').classList.remove('open'); document.getElementById('room').classList.remove('open');
      clearInterval(compTm); stopTts(); curTid = null; renderWx(); p.toast(`已删除「${t.name}」`);
    };
    document.getElementById('wx2-prof').classList.add('open');
  }

  function openFavorites() {
    const p = P(), st = ensureData(), esc = p.esc;
    document.getElementById('wx2-fvsb').textContent = `共 ${st.favorites.length} 条收藏记录`;
    const pd = document.getElementById('wx2-fvpd');
    pd.innerHTML = st.favorites.map(f => `
      <div class="card gl">
        <div class="row" style="margin-bottom:5px;">
          <div style="display:flex;gap:5px;align-items:center;"><span class="tg dk">${esc(f.who)}</span><span class="tg">${esc(f.accName)}线</span></div>
          <span class="hint" style="font-family:var(--mn);font-size:9px;">${f.ts ? p.fT(f.ts) : ''}</span>
        </div>
        ${f.src ? `<img class="cm-stk" referrerpolicy="no-referrer" src="${esc(f.src)}"/>` : `<div style="font-family:var(--sf);font-size:13px;line-height:1.6;">${esc(f.content)}</div>`}
        <div style="display:flex;justify-content:flex-end;margin-top:6px;"><button type="button" class="btn sm dg" data-fvd="${esc(f.id)}">移出收藏</button></div>
      </div>
    `).join('') || '<div class="empty">还没有收藏的聊天记录<br/>聊天时轻点气泡，点「收藏」即可保存</div>';
    pd.querySelectorAll('[data-fvd]').forEach(b => b.onclick = () => { st.favorites = st.favorites.filter(x => x.id !== b.dataset.fvd); p.save(); openFavorites(); });
    document.getElementById('wx2-fav').classList.add('open');
  }

  function renderStickers() {
    const p = P(); if (!p) return;
    const st = ensureData(), esc = p.esc, box = document.getElementById('sk-list');
    if (!box) return;

    const list = (st.stickers || []).filter(s => !stkFilter || String(s.tag || '').includes(stkFilter));

    box.innerHTML = `
      <div class="wx2-seg gh">
        <button type="button" class="${stkTab === 'mine' ? 'on' : ''}" id="sk2-t1">已存共用表情 (${st.stickers.length})</button>
        <button type="button" class="${stkTab === 'batch' ? 'on' : ''}" id="sk2-t2">批量导入链接</button>
      </div>
      ${stkTab === 'mine' ? `
        <div class="card gl">
          <div class="row" style="margin-bottom:6px;">
            <input class="inp" id="sk2-flt" value="${esc(stkFilter)}" placeholder="按配字搜已存表情…"/>
            <button type="button" class="btn sm" id="sk2-mki">+ 文字表情</button>
            ${st.stickers.length ? '<button type="button" class="btn sm dg" id="sk2-clr">清空</button>' : ''}
          </div>
          <div class="hint" style="font-size:10px;">点表情下的「可爱 / 稳重」可切换哪些人设能发它；右上「+上传」可传相册图片。</div>
        </div>
        <div class="stk-g">${list.map(s => {
          const ct = stickerCat(s);
          return `<div class="stk-card gl"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(s.src)}"/><b title="${esc(s.tag)}">${esc(s.tag)}</b><div class="btns" style="width:100%;"><button type="button" class="btn sm" style="flex:1;min-width:0;padding:4px 0;" data-skcat="${esc(s.id)}">${ct === 'calm' ? '稳重' : '可爱'}</button><button type="button" class="btn sm dg" style="min-width:0;padding:4px 7px;" data-sd="${esc(s.id)}">删</button></div></div>`;
        }).join('') || '<div class="empty" style="grid-column:1/-1;">图库还是空的～点上面「批量导入链接」可整段全选导入，或点右上「+上传」</div>'}</div>
      ` : `
        <div class="card gl">
          <div class="lbl">整段全选粘贴一次导入（不限数量）</div>
          <div class="hint" style="margin-bottom:8px;">把小红书/Word/备忘录里分享的表情链接清单<b>全选粘贴</b>进来，自动识别每张图配字并跳过重复图。</div>
          <textarea class="inp" id="sk2-bulk" style="min-height:190px;font-size:11.5px;line-height:1.5;" placeholder="支持格式举例：
https://pic1.imgdb.cn/i/xxx.jpg
「小皇帝驾到！」

或者：小皇帝驾到 https://pic1.imgdb.cn/i/xxx.jpg"></textarea>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin:9px 0 8px;">
            <span class="hint" id="sk2-bcnt" style="font-size:11px;white-space:nowrap;">识别到 0 张表情</span>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="btn sm ${stkBatchCat === 'auto' ? 'dk' : ''}" data-bcat="auto">自动分类</button>
              <button type="button" class="btn sm ${stkBatchCat === 'cute' ? 'dk' : ''}" data-bcat="cute">全标可爱</button>
              <button type="button" class="btn sm ${stkBatchCat === 'calm' ? 'dk' : ''}" data-bcat="calm">全标稳重</button>
            </div>
          </div>
          <button type="button" class="btn dk" style="width:100%;" id="sk2-bok">一键全部导入共用图库</button>
        </div>
      `}
    `;

    box.querySelector('#sk2-t1').onclick = () => { stkTab = 'mine'; renderStickers(); };
    box.querySelector('#sk2-t2').onclick = () => { stkTab = 'batch'; renderStickers(); };

    if (stkTab === 'mine') {
      const flt = box.querySelector('#sk2-flt');
      if (flt) flt.oninput = () => { stkFilter = flt.value.trim(); renderStickers(); setTimeout(() => { const el = document.getElementById('sk2-flt'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }, 0); };
      const mki = box.querySelector('#sk2-mki');
      if (mki) mki.onclick = () => p.ask('纯文字表情', '2~6个字，如：收到 / 早点睡 / 嗯', '', w => {
        st.stickers.unshift({ id: p.uid('sk'), tag: w.slice(0, 8), cat: 'calm', scope: 'all', src: makeTextSticker(w) });
        p.save(); renderStickers();
      });
      const clr = box.querySelector('#sk2-clr');
      if (clr) clr.onclick = () => { if (confirm(`确定清空全部 ${st.stickers.length} 张共用表情包吗？`)) { st.stickers = []; p.save(); renderStickers(); } };
      box.querySelectorAll('[data-skcat]').forEach(b => b.onclick = () => {
        const s = st.stickers.find(x => x.id === b.dataset.skcat);
        if (s) { s.cat = stickerCat(s) === 'calm' ? 'cute' : 'calm'; p.save(); renderStickers(); }
      });
      box.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => { st.stickers = st.stickers.filter(x => x.id !== b.dataset.sd); p.save(); renderStickers(); });
    } else {
      const ta = box.querySelector('#sk2-bulk'), cntEl = box.querySelector('#sk2-bcnt');
      const refreshCnt = () => {
        const arr = parseBatchStickers(ta.value);
        cntEl.textContent = `识别到 ${arr.length} 张表情`;
      };
      ta.oninput = refreshCnt;
      box.querySelectorAll('[data-bcat]').forEach(b => b.onclick = () => { stkBatchCat = b.dataset.bcat; const tmp = ta.value; renderStickers(); const nt = document.getElementById('sk2-bulk'); if (nt) { nt.value = tmp; nt.dispatchEvent(new Event('input')); } });
      box.querySelector('#sk2-bok').onclick = () => {
        const parsed = parseBatchStickers(ta.value);
        if (!parsed.length) return p.toast('没有识别到 https:// 开头的图片链接');
        const exists = new Set((st.stickers || []).map(s => s.src));
        let added = 0, skip = 0;
        parsed.reverse().forEach(item => {
          if (exists.has(item.src)) { skip++; return; }
          exists.add(item.src);
          const cat = stkBatchCat === 'auto' ? stickerCat({ tag: item.tag }) : stkBatchCat;
          st.stickers.unshift({ id: p.uid('sk'), tag: item.tag, cat, scope: 'all', src: item.src });
          added++;
        });
        p.save(); stkTab = 'mine'; renderStickers();
        p.toast(skip ? `成功导入 ${added} 张（跳过 ${skip} 张重复）` : `成功一次性导入 ${added} 张表情！`);
      };
    }
  }

  document.addEventListener('input', e => {
    if (e.target?.id === 'rm-in' && curTid && P()) {
      e.stopImmediatePropagation();
      P().getSt().drafts['wx_' + curTid] = e.target.value; P().save();
    }
  }, true);

  document.addEventListener('click', async e => {
    const p = P(); if (!p) return;
    const target = e.target;

    const wt = target?.closest?.('#v-chat .wx-dk .wi');
    if (wt) {
      e.stopImmediatePropagation(); e.preventDefault();
      curTab = wt.dataset.wt;
      document.querySelectorAll('#v-chat .wx-dk .wi').forEach(x => x.classList.toggle('on', x === wt));
      document.querySelectorAll('#v-chat .wx-p').forEach(x => x.classList.remove('on'));
      document.getElementById('wp-' + curTab)?.classList.add('on');
      renderWx(); return;
    }

    if (target?.closest?.('#rm-x')) {
      e.stopImmediatePropagation(); e.preventDefault();
      clearInterval(compTm); stopTts(); P().save();
      document.getElementById('room')?.classList.remove('open');
      curTid = null; renderWx(); return;
    }

    if (target?.closest?.('#rm-go')) {
      e.stopImmediatePropagation(); e.preventDefault();
      if (busy) return;
      const ip = document.getElementById('rm-in'), txt = (ip?.value || '').trim(); if (!txt) return;
      const st = ensureData(), t = getTarget(curTid, st.currentCharId);
      ip.value = ''; st.drafts['wx_' + t.id] = '';
      const qt = replyMsg ? replyMsg.content : ''; replyMsg = null;
      if (t.meta.blocked) {
        t.chats.push({ id: p.uid('m'), role: 'user', type: 'text', content: txt, qt, err: true, ts: Date.now() });
        t.chats.push({ id: p.uid('sys'), sys: true, content: '消息已发出，但对方已被你拉黑', ts: Date.now() + 1 });
        p.save(); renderRoom(); return;
      }
      t.chats.push({ id: p.uid('m'), role: 'user', type: 'text', content: txt, qt, ts: Date.now() });
      p.save(); renderRoom();
      if (t.isGroup) requestGroupReply(t); else requestReply(t);
      return;
    }

    if (target?.closest?.('#q-stk')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const st = ensureData(), ls = st.stickers || [];
      if (!ls.length) return p.goV('stk');
      p.oM('发送共用表情', `
        ${ls.length > 9 ? '<div class="fld"><input class="inp" id="qstk-f" placeholder="输入关键词快速找表情…"/></div>' : ''}
        <div class="stk-g" id="qstk-g">${ls.map(s => `<div class="stk-c gs" data-wxss="${p.esc(s.id)}"><img loading="lazy" referrerpolicy="no-referrer" src="${p.esc(s.src)}"/><span>${p.esc(s.tag)}</span></div>`).join('')}</div>
      `);
      const bindPick = () => document.querySelectorAll('[data-wxss]').forEach(el => el.onclick = () => {
        const s = ls.find(x => x.id === el.dataset.wxss); if (!s) return;
        p.cM(); const t = getTarget(curTid);
        t.chats.push({ id: p.uid('m'), role: 'user', type: 'sticker', content: s.tag, src: s.src, ts: Date.now() });
        p.save(); renderRoom();
        if (t.isGroup) requestGroupReply(t, `[发了表情：${s.tag}]`); else requestReply(t, `[发了表情：${s.tag}]`);
      });
      bindPick();
      const qf = document.getElementById('qstk-f');
      if (qf) qf.oninput = () => {
        const kw = qf.value.trim(), sub = kw ? ls.filter(s => String(s.tag || '').includes(kw)) : ls;
        document.getElementById('qstk-g').innerHTML = sub.map(s => `<div class="stk-c gs" data-wxss="${p.esc(s.id)}"><img loading="lazy" referrerpolicy="no-referrer" src="${p.esc(s.src)}"/><span>${p.esc(s.tag)}</span></div>`).join('') || '<div class="empty" style="grid-column:1/-1;">没有匹配这个词的表情</div>';
        bindPick();
      };
      return;
    }

    if (target?.closest?.('#q-alb')) {
      e.stopImmediatePropagation(); e.preventDefault();
      p.pImg(760, u => { const t = getTarget(curTid); t.chats.push({ id: p.uid('m'), role: 'user', type: 'image', content: '[图片]', src: u, ts: Date.now() }); p.save(); renderRoom(); });
      return;
    }

    if (target?.closest?.('#q-pk')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const t = getTarget(curTid); if (t.isGroup) return;
      p.oM('发星屑红包', `<div class="fld"><input class="inp" type="number" id="wpka" value="20"/></div><div class="fld"><input class="inp" id="wpkm" value="买杯奶茶"/></div><button type="button" class="btn dk" style="width:100%;" id="wpkg">送出</button>`);
      document.getElementById('wpkg').onclick = () => {
        const st = ensureData(), a = +document.getElementById('wpka').value;
        if (!a || a > st.wallet.coins) return p.toast('星屑余额不足');
        st.wallet.coins -= a;
        t.chats.push({ id: p.uid('m'), role: 'user', type: 'packet', amount: a, content: document.getElementById('wpkm').value, opened: true, ts: Date.now() });
        p.save(); p.cM(); renderRoom(); requestReply(t, `送你${a}星屑红包`);
      };
      return;
    }

    if (target?.closest?.('#q-clr')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const t = getTarget(curTid);
      if (confirm(`清空与「${showName(t)}」的聊天记录？`)) {
        if (t.isGroup) getWorld().groupChats[t.id] = [];
        else if (t.isMain) p.getSt().chats[t.id] = [];
        else getWorld().npcChats[t.id] = [];
        p.save(); renderRoom();
      }
      return;
    }

    if (target?.closest?.('#rm-ms')) {
      e.stopImmediatePropagation();
      const st = ensureData(), t = getTarget(curTid), ms = t.chats;
      const pk = target.closest('[data-pk]');
      if (pk) {
        const m = ms.find(x => x.id === pk.dataset.pk);
        if (m && !m.opened) { m.opened = true; if (m.role === 'assistant') st.wallet.coins += (+m.amount || 20); p.save(); renderRoom(); }
        return;
      }
      const row = target.closest('[data-mid]'); if (!row) return;
      const i = ms.findIndex(x => x.id === row.dataset.mid), m = ms[i]; if (!m) return;
      const sw = target.closest('[data-sw]');
      if (sw && m.variants?.length) {
        m.vIdx = (m.vIdx + Number(sw.dataset.sw) + m.variants.length) % m.variants.length;
        m.content = m.variants[m.vIdx]; p.save(); return renderRoom();
      }
      const ac = target.closest('[data-ac]')?.dataset.ac;
      if (ac === 'vt') {
        if (trSet.has(m.id)) trSet.delete(m.id); else trSet.add(m.id);
        return renderRoom();
      }
      if (ac === 'tts') return playVoiceTTS(m.id, m.content);
      if (ac === 'fv') {
        const ch = p.gCh(), me = p.gPr(ch);
        st.favorites.unshift({
          id: p.uid('fv'), charId: ch.id, accName: ch.name,
          who: m.role === 'user' ? me.name : (m.senderName || showName(t)),
          content: m.type === 'sticker' ? `[表情：${m.content}]` : (m.content || ''),
          src: (m.type === 'image' || m.type === 'sticker') ? m.src : '',
          ts: m.ts
        });
        p.save(); row.classList.remove('act'); return p.toast('已收藏到「我 → 收藏」');
      }
      if (ac === 'qt') { replyMsg = m; return renderRoom(); }
      if (ac === 'rc') { m.recalled = true; p.save(); return renderRoom(); }
      if (ac === 'dl') { ms.splice(i, 1); p.save(); return renderRoom(); }
      if (ac === 'ed') return p.ask('编辑消息', '', m.content, v => { m.content = v; p.save(); renderRoom(); });
      if (ac === 'rg' && !busy && !t.isGroup) {
        try {
          const hist = ms.slice(0, i).filter(x => !x.sys && !x.recalled).slice(-12).map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: x.content || '' }));
          const ch = p.gCh(), me = p.gPr(ch);
          const { sys, allowList } = buildFilteredSys(t, st, ch, me, ms.slice(0, i));
          let rw = extractAutoProfile(await p.llm([{ role: 'system', content: sys }, ...hist], { temperature: .92 }), t);
          rw = sanitizeStickersByAllow(rw, allowList);
          const nt = p.pCh(rw, ch)[0]?.content;
          if (nt) { if (!m.variants) m.variants = [m.content]; m.variants.push(nt); m.vIdx = m.variants.length - 1; m.content = nt; p.save(); renderRoom(); }
        } catch (er) { p.toast(er.message); }
        return;
      }
      if (target.closest('[data-vt]')) {
        if (trSet.has(m.id)) trSet.delete(m.id); else trSet.add(m.id);
        return renderRoom();
      }
      row.classList.toggle('act');
    }
  }, true);

  const vChat = document.getElementById('v-chat'), roomEl = document.getElementById('room'), vStk = document.getElementById('v-stk');
  if (vChat) new MutationObserver(() => { if (vChat.classList.contains('on')) renderWx(); }).observe(vChat, { attributes: true, attributeFilter: ['class'] });
  if (roomEl) new MutationObserver(() => {
    if (roomEl.classList.contains('open')) {
      if (!curTid) openChatRoom(P()?.getSt()?.currentCharId);
    }
  }).observe(roomEl, { attributes: true, attributeFilter: ['class'] });
  if (vStk) new MutationObserver(() => { if (vStk.classList.contains('on')) renderStickers(); }).observe(vStk, { attributes: true, attributeFilter: ['class'] });

  setupDOM();
})();
