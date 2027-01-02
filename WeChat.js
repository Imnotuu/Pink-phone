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
.wx2-seg{display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:4px;border-radius:14px;flex-shrink:0;}
.wx2-seg.s3{grid-template-columns:repeat(3,1fr);}
.wx2-seg button{border:0;background:transparent;padding:7px 0;border-radius:10px;font-size:11px;font-weight:600;color:var(--m);cursor:pointer;font-family:inherit;}
.wx2-seg button.on{background:var(--dk);color:#fff;}
.wx2-tags{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;}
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

  /* 表情包分类与角色习惯自动识别 + 手动调节 */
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

  const svgUri = body => 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect x="6" y="6" width="148" height="148" rx="28" fill="#F6F6F8" stroke="#D8D8DF" stroke-width="2"/><rect x="14" y="14" width="132" height="132" rx="22" fill="#FFFFFF" fill-opacity=".88"/>${body}</svg>`
  );
  function makeTextSticker(txt) {
    const t = String(txt || '').trim().slice(0, 8) || '嗯';
    const fs = t.length <= 2 ? 26 : t.length <= 4 ? 20 : 15;
    return svgUri(`<text x="80" y="86" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="600" fill="#1E1E20" font-family="PingFang SC,Songti SC,sans-serif">${t.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`);
  }

  /* 免联网黑白灰 ins 线稿表情图鉴（0 额度，永远可用） */
  const INS_LINE_ART = [
    { tag: '猫猫', cat: 'cute', kw: '猫猫 可爱 贴贴', art: '<path d="M50 96c0-22 13-34 30-34s30 12 30 34c0 14-12 22-30 22s-30-8-30-22z" fill="none" stroke="#222225" stroke-width="3"/><path d="M56 69l-6-20 18 10M104 69l6-20-18 10" fill="none" stroke="#222225" stroke-width="3" stroke-linejoin="round"/><circle cx="69" cy="86" r="2.8" fill="#222225"/><circle cx="91" cy="86" r="2.8" fill="#222225"/><path d="M76 93c2 2.5 4 2.5 4 0 0 2.5 2 2.5 4 0" fill="none" stroke="#222225" stroke-width="2.4" stroke-linecap="round"/><text x="80" y="135" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">盯——</text>' },
    { tag: '害羞', cat: 'cute', kw: '害羞 脸红 开心', art: '<circle cx="80" cy="78" r="29" fill="none" stroke="#222225" stroke-width="3"/><path d="M64 73q4-4 8 0M88 73q4-4 8 0" fill="none" stroke="#222225" stroke-width="2.6" stroke-linecap="round"/><line x1="60" y1="84" x2="67" y2="82" stroke="#B68A90" stroke-width="2.6" stroke-linecap="round"/><line x1="93" y1="82" x2="100" y2="84" stroke="#B68A90" stroke-width="2.6" stroke-linecap="round"/><path d="M74 90q6 5 12 0" fill="none" stroke="#222225" stroke-width="2.4" stroke-linecap="round"/><text x="80" y="132" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">唔…</text>' },
    { tag: '抱抱', cat: 'cute', kw: '抱抱 贴贴 开心', art: '<circle cx="68" cy="72" r="16" fill="none" stroke="#222225" stroke-width="2.8"/><circle cx="94" cy="75" r="14" fill="none" stroke="#222225" stroke-width="2.8"/><path d="M52 110c2-16 14-22 28-22s26 6 28 22" fill="none" stroke="#222225" stroke-width="2.8" stroke-linecap="round"/><path d="M80 49c-3-6-10-4-10 2 0 5 10 11 10 11s10-6 10-11c0-6-7-8-10-2z" fill="#222225"/><text x="80" y="133" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">抱一下</text>' },
    { tag: '摸头', cat: 'cute', kw: '摸头 乖 贴贴', art: '<circle cx="80" cy="88" r="24" fill="none" stroke="#222225" stroke-width="2.8"/><path d="M54 58c14-10 38-10 52 0" fill="none" stroke="#222225" stroke-width="3" stroke-linecap="round"/><circle cx="71" cy="86" r="2.4" fill="#222225"/><circle cx="89" cy="86" r="2.4" fill="#222225"/><path d="M75 95q5 4 10 0" fill="none" stroke="#222225" stroke-width="2.4" stroke-linecap="round"/><text x="80" y="134" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">乖</text>' },
    { tag: '哭哭', cat: 'cute', kw: '哭哭 委屈 难过', art: '<circle cx="80" cy="78" r="28" fill="none" stroke="#222225" stroke-width="2.8"/><path d="M64 74h10M86 74h10" stroke="#222225" stroke-width="2.6" stroke-linecap="round"/><path d="M68 78v18M92 78v18" stroke="#8C9099" stroke-width="2.4" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M74 96q6-5 12 0" fill="none" stroke="#222225" stroke-width="2.4" stroke-linecap="round"/><text x="80" y="134" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">委屈</text>' },
    { tag: '晚安', cat: 'calm', kw: '晚安 睡觉 早点睡', art: '<path d="M92 52a26 26 0 1 0 22 38 20 20 0 1 1-22-38z" fill="none" stroke="#222225" stroke-width="2.8" stroke-linejoin="round"/><path d="M106 54v8M102 58h8" stroke="#222225" stroke-width="2" stroke-linecap="round"/><text x="80" y="132" text-anchor="middle" font-size="12" font-weight="600" fill="#222225" font-family="sans-serif">晚安</text>' },
    { tag: '开心', cat: 'cute', kw: '开心 微笑 眨眼', art: '<circle cx="80" cy="78" r="28" fill="none" stroke="#222225" stroke-width="2.8"/><path d="M64 75q4-6 8 0M88 75q4-6 8 0" fill="none" stroke="#222225" stroke-width="2.6" stroke-linecap="round"/><path d="M68 88q12 10 24 0" fill="none" stroke="#222225" stroke-width="2.6" stroke-linecap="round"/><text x="80" y="134" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">心情很好</text>' },
    { tag: '微笑', cat: 'calm', kw: '微笑 喝茶 在忙', art: '<path d="M55 76h44v18c0 12-9 20-22 20s-22-8-22-20z" fill="none" stroke="#222225" stroke-width="2.8" stroke-linejoin="round"/><path d="M99 81h7c4 0 6 3 6 7s-2 7-6 7h-7" fill="none" stroke="#222225" stroke-width="2.6"/><path d="M68 62q3-6 0-12M82 62q3-6 0-12" fill="none" stroke="#7C7C82" stroke-width="2" stroke-linecap="round"/><text x="80" y="134" text-anchor="middle" font-size="11" fill="#7C7C82" font-family="sans-serif">喝杯茶</text>' }
  ];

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

  let curTab = 'msgs', curTid = null, replyMsg = null, busy = false, compTm = null, stkTab = 'mine', netRes = [], netBusy = false, netHint = '', builtExtras = false;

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
        let preview = !last ? '暂无消息，点此开始聊天' : last.recalled ? '[撤回了一条消息]' : last.type === 'sticker' ? `[表情：${last.content}]` : last.content;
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
          <div class="wx-row" id="wx2-stk-btn"><span class="wx2-rowic">${IC.stk}</span><span>表情包图库（共用 · 搜图/贴纸）</span><span class="wi-v">${st.stickers.length} 张 ›</span></div>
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
      if (m.type === 'image' && m.src) node = `<img class="cm-img" src="${esc(m.src)}"/>`;
      else if (m.type === 'sticker' && m.src) node = `<img class="cm-stk" src="${esc(m.src)}"/>`;
      else if (m.type === 'voice') node = `<div class="v-bar" data-vid="${esc(m.id)}" data-vt="1"><b>${m.duration || 3}"</b><span class="tg">${esc(m.emotion || '语音')}</span></div>`;
      else if (m.type === 'packet') node = `<div class="pk-c" data-pk="${esc(m.id)}"><div class="pk-h">星屑红包</div><div style="padding:8px;"><b>${esc(m.content)}</b><div class="hint">${m.opened ? `已领 ${m.amount}` : '点开'}</div></div></div>`;
      else node = `<div class="bb ${u ? 'me' : 'ai'}">${esc(m.content)}</div>`;

      const senderLabel = (!u && t.isGroup) ? `<b style="color:var(--ink2);font-family:var(--ui);font-size:9.5px;">${esc(m.senderName || '群友')}</b>` : '';
      const gAva = (!u && t.isGroup) ? `<div class="cm-gava">${p.avH(m.senderAvatar, m.senderName || '友')}</div>` : '';

      return `<div class="cm-r ${u ? 'u' : 'a'}" data-mid="${esc(m.id)}">
        <div class="cm-mt">${senderLabel}<span>${p.fT(m.ts)}</span>${ml ? `<span class="swp"><button data-sw="-1">&lt;</button>${vi + 1}/${m.variants.length}<button data-sw="1">&gt;</button></span>` : ''}</div>
        ${m.qt ? `<div class="cm-qt">${esc(m.qt)}</div>` : ''}
        <div class="cm-line">${m.err ? '<span class="cm-err" title="已拉黑拒收">!</span>' : ''}${gAva}${node}</div>
        <div class="cm-acts">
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
    const sys = [
      `沉浸式手机微信聊天。你现在扮演「${t.name}」。`,
      `【关系与背景】你是「${me.name}」（男主「${ch.name}」的故事线）里的「${t.rel}」。`,
      st.api.splitBubble ? '可用 `|||` 拆成 1~2 条短气泡。' : '',
      stkTip, stkGuard, autoTip
    ].filter(Boolean).join('\n');
    return { sys, allowList, mode: stkInfo.mode };
  }

  function sanitizeStickersByAllow(raw, allowList) {
    const allowTags = new Set(allowList.map(s => s.tag));
    return String(raw || '').replace(/<sticker>([\s\S]*?)<\/sticker>/gi, (full, tg) => {
      return allowTags.has(tg.trim()) ? full : '';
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
        .map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: x.qt ? `[引用：${x.qt}]\n${x.content}` : (x.content || '') }));
      if (extraUserText) hi.push({ role: 'user', content: extraUserText });

      const { sys, allowList } = buildFilteredSys(t, st, ch, me, ms);
      let rw = await p.llm([{ role: 'system', content: sys }, ...hi]);
      rw = extractAutoProfile(rw, t);
      rw = sanitizeStickersByAllow(rw, allowList);
      if (!rw) rw = '…';
      const segs = p.pCh(rw, ch);
      segs.forEach((x, i) => {
        if (x.type === 'sticker' && !x.src) {
          const hit = allowList.filter(s => s.tag === x.content);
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
          const tg = stkMatch[1].trim(), hitStk = allowList.filter(s => s.tag === tg);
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
        clearInterval(compTm); curTid = null; renderWx(); p.toast('已退出群聊');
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
      clearInterval(compTm); curTid = null; renderWx(); p.toast(`已删除「${t.name}」`);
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
        ${f.src ? `<img class="cm-stk" src="${esc(f.src)}"/>` : `<div style="font-family:var(--sf);font-size:13px;line-height:1.6;">${esc(f.content)}</div>`}
        <div style="display:flex;justify-content:flex-end;margin-top:6px;"><button type="button" class="btn sm dg" data-fvd="${esc(f.id)}">移出收藏</button></div>
      </div>
    `).join('') || '<div class="empty">还没有收藏的聊天记录<br/>聊天时轻点气泡，点「收藏」即可保存</div>';
    pd.querySelectorAll('[data-fvd]').forEach(b => b.onclick = () => { st.favorites = st.favorites.filter(x => x.id !== b.dataset.fvd); p.save(); openFavorites(); });
    document.getElementById('wx2-fav').classList.add('open');
  }

  /* 表情包多源搜图（带超时保护 + 国内稳定 ins 线稿贴纸保底，绝不误报“没联网”） */
  const TAG_MAP = { '开心': 'happy', '害羞': 'blush', '抱抱': 'hug', '摸头': 'pat', '哭哭': 'cry', '晚安': 'sleep', '眨眼': 'wink', '贴贴': 'cuddle', '猫猫': 'cat', '狗狗': 'dog', '微笑': 'smile' };
  const CALM_WORDS = ['收到', '早点睡', '嗯', '在忙', '别熬夜', '喝水'];

  async function fetchJson(url, ms = 4200) {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      return await r.json();
    } finally { clearTimeout(tm); }
  }

  async function searchFreeStickers(kw) {
    const q = (kw || '').trim() || '猫猫';
    netBusy = true; netHint = '';
    const insHits = INS_LINE_ART.filter(x => x.tag.includes(q) || x.kw.includes(q) || q.includes(x.tag));
    const localList = (insHits.length ? insHits : INS_LINE_ART.slice(0, 4)).map(x => ({
      tag: x.tag, cat: x.cat, src: svgUri(x.art), isIns: true
    }));
    netRes = localList;
    renderStickers();

    try {
      const mapped = Object.entries(TAG_MAP).find(([k]) => q.includes(k))?.[1] || 'happy';
      let online = [];
      if (mapped === 'cat') {
        try {
          const j = await fetchJson('https://api.thecatapi.com/v1/images/search?limit=6');
          online = (Array.isArray(j) ? j : []).map(x => ({ tag: '猫猫', cat: 'cute', src: x.url }));
        } catch (_) {
          const j = await fetchJson(`https://cataas.com/cat?json=true&t=${Date.now()}`);
          if (j?.url) online = [{ tag: '猫猫', cat: 'cute', src: j.url.startsWith('http') ? j.url : 'https://cataas.com' + j.url }];
        }
      } else if (mapped === 'dog') {
        const j = await fetchJson('https://dog.ceo/api/breeds/image/random/6');
        online = (j?.message || []).map(u => ({ tag: '狗狗', cat: 'cute', src: u }));
      } else {
        try {
          const j = await fetchJson(`https://api.nekos.best/api/v2/${mapped}?amount=6`);
          online = (j?.results || []).map(x => ({ tag: q, cat: (mapped === 'sleep' || mapped === 'smile') ? 'calm' : 'cute', src: x.url }));
        } catch (_) {
          const wMap = { happy: 'happy', blush: 'blush', hug: 'hug', pat: 'pat', cry: 'cry', wink: 'wink', cuddle: 'cuddle', smile: 'smile', sleep: 'happy' };
          const j = await fetchJson(`https://api.waifu.pics/sfw/${wMap[mapped] || 'happy'}`);
          if (j?.url) online = [{ tag: q, cat: 'cute', src: j.url }];
        }
      }
      if (online.length) {
        netRes = [...online, ...localList];
        netHint = `已找到 ${online.length} 张图库表情 + ${localList.length} 张 ins 线稿贴纸`;
      } else {
        netHint = '海外公开图库暂时没响应，已为你保留下方免联网 ins 线稿贴纸～';
      }
    } catch (_) {
      netHint = '海外图库在当前网络暂时连不上，已为你展示免联网 ins 线稿贴纸（0 流量、点一下就能存）';
    } finally {
      netBusy = false; renderStickers();
    }
  }

  function renderStickers() {
    const p = P(); if (!p) return;
    const st = ensureData(), esc = p.esc, box = document.getElementById('sk-list');
    if (!box) return;
    box.style.display = 'flex'; box.style.flexDirection = 'column'; box.style.gap = '9px';
    box.innerHTML = `
      <div class="wx2-seg gh">
        <button type="button" class="${stkTab === 'mine' ? 'on' : ''}" id="sk2-t1">已存共用表情 (${st.stickers.length})</button>
        <button type="button" class="${stkTab === 'net' ? 'on' : ''}" id="sk2-t2">找表情 / ins贴纸 (0额度)</button>
      </div>
      ${stkTab === 'mine' ? `
        <div class="card gl">
          <div class="lbl">一键存入极简文字表情（适合稳重/克制人设）</div>
          <div class="wx2-tags">${CALM_WORDS.map(w => `<button type="button" class="btn sm" data-mktxt="${w}">+ ${w}</button>`).join('')}<button type="button" class="btn sm dk" id="sk2-mki">+ 自定义文字</button><button type="button" class="btn sm" id="sk2-url">+ 贴图片链接</button></div>
        </div>
        <div class="stk-g">${st.stickers.map(s => {
          const ct = stickerCat(s);
          return `<div class="stk-card gl"><img src="${esc(s.src)}"/><b>${esc(s.tag)}</b><div class="btns" style="width:100%;"><button type="button" class="btn sm" data-skcat="${esc(s.id)}">${ct === 'calm' ? '稳重' : '可爱'}</button><button type="button" class="btn sm dg" data-sd="${esc(s.id)}">删</button></div></div>`;
        }).join('') || '<div class="empty" style="grid-column:1/-1;">图库还是空的，点上方极简文字、切「找表情」或右上「+上传」</div>'}</div>
      ` : `
        <div class="card gl">
          <div class="hint" style="margin-bottom:7px;">搜 <b>0 额度</b>免费图库 + 免联网 ins 线稿贴纸，点一下即可存进共用图库。</div>
          <div class="row" style="margin-bottom:6px;"><input class="inp" id="sk2-q" placeholder="搜关键词，如：猫猫 / 害羞 / 抱抱 / 晚安"/><button type="button" class="btn sm dk" id="sk2-go">搜索</button></div>
          <div class="wx2-tags">${Object.keys(TAG_MAP).map(k => `<button type="button" class="btn sm" data-sk2t="${k}">${k}</button>`).join('')}</div>
          ${netBusy ? '<div class="hint" style="margin-top:6px;">正在同步海外公开图库（先展示免联网 ins 贴纸）…</div>' : (netHint ? `<div class="hint" style="margin-top:6px;">${esc(netHint)}</div>` : '')}
        </div>
        <div class="stk-g">${netRes.map((r, i) => `<div class="stk-card gl" style="cursor:pointer;" data-sk2add="${i}"><img src="${esc(r.src)}"/><span>+ 存「${esc(r.tag)}」</span></div>`).join('')}</div>
      `}
    `;
    box.querySelector('#sk2-t1').onclick = () => { stkTab = 'mine'; renderStickers(); };
    box.querySelector('#sk2-t2').onclick = () => { stkTab = 'net'; if (!netRes.length) searchFreeStickers('猫猫'); else renderStickers(); };
    box.querySelectorAll('[data-mktxt]').forEach(b => b.onclick = () => {
      const w = b.dataset.mktxt;
      st.stickers.unshift({ id: p.uid('sk'), tag: w, cat: 'calm', scope: 'all', src: makeTextSticker(w) });
      p.save(); renderStickers(); p.toast(`已生成极简文字表情「${w}」`);
    });
    const mki = box.querySelector('#sk2-mki');
    if (mki) mki.onclick = () => p.ask('自定义文字表情', '2~6个字，如：听话 / 乖', '', w => {
      st.stickers.unshift({ id: p.uid('sk'), tag: w.slice(0, 8), cat: 'calm', scope: 'all', src: makeTextSticker(w) });
      p.save(); renderStickers();
    });
    const urli = box.querySelector('#sk2-url');
    if (urli) urli.onclick = () => p.oM('贴图片链接存表情', `
      <div class="fld"><label class="lbl">图片网址（https://...）</label><input class="inp" id="sku-u" placeholder="粘贴你在网上复制的表情图片链接"/></div>
      <div class="fld"><label class="lbl">情绪标签</label><input class="inp" id="sku-t" value="开心" placeholder="例如：摸头 / 猫猫"/></div>
      <button type="button" class="btn dk" style="width:100%;" id="sku-ok">存进共用图库</button>
    `, () => {}) || setTimeout(() => {
      const ok = document.getElementById('sku-ok');
      if (ok) ok.onclick = () => {
        const u = document.getElementById('sku-u').value.trim(), t = document.getElementById('sku-t').value.trim() || '表情';
        if (!/^https?:\/\//i.test(u)) return p.toast('请贴完整的 https:// 图片链接');
        st.stickers.unshift({ id: p.uid('sk'), tag: t, cat: stickerCat({ tag: t }), scope: 'all', src: u });
        p.save(); p.cM(); renderStickers(); p.toast('已存进共用图库');
      };
    }, 30);
    box.querySelectorAll('[data-skcat]').forEach(b => b.onclick = () => {
      const s = st.stickers.find(x => x.id === b.dataset.skcat);
      if (s) { s.cat = stickerCat(s) === 'calm' ? 'cute' : 'calm'; p.save(); renderStickers(); }
    });
    box.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => { st.stickers = st.stickers.filter(x => x.id !== b.dataset.sd); p.save(); renderStickers(); });
    const go = box.querySelector('#sk2-go'); if (go) go.onclick = () => searchFreeStickers(box.querySelector('#sk2-q').value);
    box.querySelectorAll('[data-sk2t]').forEach(b => b.onclick = () => searchFreeStickers(b.dataset.sk2t));
    box.querySelectorAll('[data-sk2add]').forEach(el => el.onclick = () => {
      const r = netRes[+el.dataset.sk2add]; if (!r) return;
      st.stickers.unshift({ id: p.uid('sk'), tag: r.tag, cat: r.cat || 'cute', scope: 'all', src: r.src });
      p.save(); p.toast(`已存进共用图库「${r.tag}」`);
    });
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
      clearInterval(compTm); P().save();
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
      p.oM('发送共用表情', `<div class="stk-g">${ls.map(s => `<div class="stk-c gs" data-wxss="${p.esc(s.id)}"><img src="${p.esc(s.src)}"/><span>${p.esc(s.tag)}</span></div>`).join('')}</div>`);
      document.querySelectorAll('[data-wxss]').forEach(el => el.onclick = () => {
        const s = ls.find(x => x.id === el.dataset.wxss); if (!s) return;
        p.cM(); const t = getTarget(curTid);
        t.chats.push({ id: p.uid('m'), role: 'user', type: 'sticker', content: s.tag, src: s.src, ts: Date.now() });
        p.save(); renderRoom();
        if (t.isGroup) requestGroupReply(t, `[发了表情：${s.tag}]`); else requestReply(t, `[发了表情：${s.tag}]`);
      });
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
