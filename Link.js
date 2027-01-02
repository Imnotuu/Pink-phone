(() => {
  'use strict';
  if (window.__PINK_LINK_LOADED__) return;
  window.__PINK_LINK_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#v-ol .scy{background:rgba(var(--ui-rgb),.18);}
#ol-list{gap:16px!important;padding-top:14px!important;}
.ol2-u{display:flex;flex-direction:column;align-items:flex-end;gap:4px;}
.ol2-u-meta{font-family:var(--mn);font-size:10px;color:var(--m);padding:0 4px;}
.ol2-u-bb{max-width:82%;padding:10px 14px;border-radius:16px;border-top-right-radius:5px;background:rgba(var(--ui-rgb),.86);border:1px solid rgba(255,255,255,.94);box-shadow:var(--ss);font-family:var(--sf);font-size:14px;line-height:1.62;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;}
.ol2-ai{display:flex;flex-direction:column;gap:8px;min-width:0;}
.ol2-ai-hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 2px;}
.ol2-ai-name{font-size:12px;font-weight:600;color:var(--ink2);}
.ol2-ai-ts{font-family:var(--mn);font-size:9.5px;color:var(--m);}
.ol2-scene{font-size:14.5px;font-weight:600;color:var(--ink);line-height:1.45;padding:2px 2px 4px;letter-spacing:.01em;}
.ol2-p{padding:10px 13px;border-radius:12px;background:rgba(var(--ui-rgb),.64);border:1px solid rgba(255,255,255,.78);box-shadow:0 2px 10px rgba(0,0,0,.03);font-family:var(--sf);font-size:14px;line-height:1.72;color:var(--ink);overflow-wrap:anywhere;}
.ol2-dlg{padding:3px 0 3px 11px;margin:2px 2px;border-left:2.5px solid rgba(34,34,37,.35);display:flex;flex-direction:column;gap:4px;}
.ol2-dlg-tx{font-family:var(--sf);font-size:14.5px;line-height:1.68;color:var(--ink);font-weight:500;overflow-wrap:anywhere;}
.ol2-dlg-sub{display:inline-block;align-self:flex-start;padding:3px 9px;border-radius:8px;background:rgba(var(--ui-rgb),.66);font-size:11.5px;color:var(--ink2);line-height:1.5;}
.ol2-dm{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:5px 10px;border-radius:99px;background:rgba(var(--ui-rgb),.78);border:1px solid rgba(255,255,255,.92);font-size:11px;color:var(--ink2);cursor:pointer;}
.ol2-bar{display:flex;align-items:center;gap:4px;padding:1px 2px;}
.ol2-ib{width:28px;height:28px;border:0;background:transparent;border-radius:9px;color:var(--m);display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background .15s,color .15s;}
.ol2-ib:active{background:rgba(var(--ui-rgb),.72);color:var(--ink);}
.ol2-ib.dg:active{color:#9b3b4e;}
.ol2-sw{display:inline-flex;align-items:center;gap:4px;font-family:var(--mn);font-size:10px;color:var(--m);margin-right:4px;}
.ol2-sw button{border:1px solid rgba(30,30,32,.12);background:rgba(var(--ui-rgb),.7);border-radius:6px;padding:1px 6px;font-size:10px;color:var(--ink2);cursor:pointer;}
.ol2-img{max-width:100%;border-radius:12px;margin-top:2px;display:block;}
.mem2-src{font-size:9.5px;padding:2px 7px;border-radius:99px;font-weight:600;}
.mem2-src.ol{background:rgba(34,34,37,.86);color:#fff;}
.mem2-src.wx{background:rgba(255,255,255,.85);color:var(--ink2);border:1px solid rgba(30,30,32,.1);}
.mem2-src.nt{background:rgba(235,235,240,.85);color:var(--m);}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const ico = p => `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const IC = {
    rg: ico('<path d="M20 11a8 8 0 1 0 2 5.3"/><path d="M20 4v7h-7"/>'),
    ed: ico('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    img: ico('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-8 8"/>'),
    mem: ico('<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'),
    del: ico('<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8l1-13"/>'),
    msg: ico('<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V6z"/>')
  };

  let busy = false, memFilter = 'all', topWired = false;

  const getOlChar = () => {
    const p = P(), st = p.getSt();
    if (!st.olCharId || !st.characters.some(c => c.id === st.olCharId)) {
      st.olCharId = st.currentCharId || st.characters[0]?.id;
    }
    return p.gCh(st.olCharId);
  };

  /* 1. 注入「换人」独立切换按钮与提示副标题 */
  function wireOfflineHeader() {
    if (topWired) return;
    const top = document.querySelector('#v-ol .top');
    const ctBtn = document.getElementById('ol-ct');
    if (!top || !ctBtn) return;
    topWired = true;
    const swBtn = document.createElement('button');
    swBtn.type = 'button'; swBtn.id = 'ol2-sw'; swBtn.className = 'btn sm dk';
    swBtn.textContent = '换人';
    top.insertBefore(swBtn, ctBtn);
    swBtn.onclick = () => {
      const p = P(), st = p.getSt(), cur = getOlChar(), esc = p.esc;
      p.oM('切换线下小说对象', `
        <div class="hint" style="margin-bottom:8px;">线下独立换人，不会改动你微聊那边正在聊的对象。</div>
        ${st.characters.map(c => `<div class="mr gs" style="margin-bottom:6px;${c.id === cur.id ? 'border-color:var(--dk);' : ''}" data-olpick="${esc(c.id)}">
          <div class="ava" style="width:34px;height:34px;">${p.avH(c.avatar, c.name)}</div>
          <div class="f1"><b>${esc(c.name)}</b><div class="hint" style="font-size:10px;">${esc(c.bio || p.gCN(c.circleId))}</div></div>
          ${c.id === cur.id ? '<span class="tg dk">当前</span>' : ''}
        </div>`).join('')}
      `);
      document.querySelectorAll('[data-olpick]').forEach(el => el.onclick = () => {
        st.olCharId = el.dataset.olpick;
        p.save(); p.cM(); renderOffline();
      });
    };
  }

  /* 2. 把正文智能解析为 Kelivo 排版块：场景头 / 独立旁白段 / 左竖线对话 */
  function parseKelivoBlocks(raw) {
    let text = String(raw || '').trim();
    let scene = '';
    text = text.replace(/<scene>([\s\S]*?)<\/scene>/i, (_, s) => { scene = s.trim(); return ''; }).trim();
    if (!scene) {
      const firstLine = text.split('\n')[0]?.trim() || '';
      if (firstLine && firstLine.length <= 42 && /[｜|·]/.test(firstLine) && !/[。！？!?]$/.test(firstLine)) {
        scene = firstLine;
        text = text.slice(firstLine.length).trim();
      }
    }

    let chunks = text.split(/\n+/).map(s => s.trim()).filter(Boolean);
    /* 兼容旧的一整大段文本：自动拆成可呼吸的段落与对话 */
    if (chunks.length === 1 && chunks[0].length > 130) {
      const pieces = [];
      let buf = '';
      const segs = chunks[0].split(/([“「][^”」]{2,90}[”」])/g);
      segs.forEach(s => {
        if (!s.trim()) return;
        if (/^[“「]/.test(s.trim()) && s.trim().length <= 48) {
          if (buf.trim()) { pieces.push(buf.trim()); buf = ''; }
          pieces.push(s.trim());
        } else {
          buf += s;
          if (buf.length > 95 && /[。！？]$/.test(buf.trim())) {
            pieces.push(buf.trim()); buf = '';
          }
        }
      });
      if (buf.trim()) pieces.push(buf.trim());
      if (pieces.length > 1) chunks = pieces;
    }

    const blocks = [];
    for (let i = 0; i < chunks.length; i++) {
      const line = chunks[i];
      const dlgMatch = line.match(/^([“"「『][\s\S]*?[”"」』])$/);
      if (dlgMatch) {
        let sub = '';
        if (i + 1 < chunks.length && /^[（(](?:译|注|普通话|翻译)?[:：]?([\s\S]+)[）)]$/.test(chunks[i + 1])) {
          sub = chunks[i + 1].replace(/^[（(](?:译|注|普通话|翻译)?[:：]?|[）)]$/g, '').trim();
          i++;
        }
        blocks.push({ type: 'dlg', text: dlgMatch[1], sub });
      } else {
        blocks.push({ type: 'p', text: line });
      }
    }
    return { scene, blocks };
  }

  /* 3. 渲染 Kelivo 风格线下小说 */
  function renderOffline() {
    wireOfflineHeader();
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc, c = getOlChar(), wxCur = p.gCh(st.currentCharId), me = p.gPr(c);
    const ls = p.gOL(c.id);

    const nEl = document.getElementById('ol-n'), sEl = document.querySelector('#v-ol .top-s');
    if (nEl) nEl.textContent = `${c.name} · 线下`;
    if (sEl) sEl.textContent = `独立对象 · 微聊在聊：${wxCur.name}`;

    const ip = document.getElementById('ol-in');
    if (ip) ip.value = st.drafts['o_' + c.id] || '';

    const box = document.getElementById('ol-list');
    if (!box) return;

    let lastAi = -1;
    for (let i = ls.length - 1; i >= 0; i--) if (ls[i].role === 'assistant') { lastAi = i; break; }

    box.innerHTML = ls.map((it, idx) => {
      const tsStr = it.ts ? p.fT(it.ts) : '';
      if (it.role === 'user') {
        return `<div class="ol2-u" data-oi="${esc(it.id)}">
          <div class="ol2-u-meta">${esc(me.name)} · ${tsStr}</div>
          <div class="ol2-u-bb">${esc(it.content)}</div>
          ${it.image ? `<img class="ol2-img" style="max-width:78%;" src="${esc(it.image)}"/>` : ''}
          <div class="ol2-bar">
            <button type="button" class="ol2-ib" data-ol="ed" title="编辑">${IC.ed}</button>
            <button type="button" class="ol2-ib" data-ol="alb" title="配图">${IC.img}</button>
            <button type="button" class="ol2-ib dg" data-ol="dl" title="删除">${IC.del}</button>
          </div>
        </div>`;
      }

      const { scene, blocks } = parseKelivoBlocks(it.content);
      const hasVar = it.variants?.length > 1, vi = it.vIdx || 0;
      const bodyHtml = blocks.map(b => {
        if (b.type === 'dlg') {
          return `<div class="ol2-dlg"><div class="ol2-dlg-tx">${esc(b.text)}</div>${b.sub ? `<span class="ol2-dlg-sub">${esc(b.sub)}</span>` : ''}</div>`;
        }
        return `<div class="ol2-p">${esc(b.text)}</div>`;
      }).join('');

      const dmBadges = (it.dms || []).map(d => `<div class="ol2-dm" data-godm="${esc(c.id)}">${IC.msg}<span>微聊联动已发：「${esc(d)}」</span></div>`).join('');

      return `<div class="ol2-ai" data-oi="${esc(it.id)}">
        <div class="ol2-ai-hd"><span class="ol2-ai-name">${esc(c.name)}</span><span class="ol2-ai-ts">${tsStr}</span></div>
        ${scene ? `<div class="ol2-scene">${esc(scene)}</div>` : ''}
        ${bodyHtml || `<div class="ol2-p">${esc(it.content)}</div>`}
        ${it.image ? `<img class="ol2-img" src="${esc(it.image)}"/>` : ''}
        ${dmBadges}
        <div class="ol2-bar">
          ${hasVar ? `<span class="ol2-sw"><button type="button" data-osw="-1">&lt;</button>${vi + 1}/${it.variants.length}<button type="button" data-osw="1">&gt;</button></span>` : ''}
          ${idx === lastAi ? `<button type="button" class="ol2-ib" data-ol="rg" title="重写这段">${IC.rg}</button>` : ''}
          <button type="button" class="ol2-ib" data-ol="ed" title="编辑">${IC.ed}</button>
          <button type="button" class="ol2-ib" data-ol="alb" title="配图">${IC.img}</button>
          <button type="button" class="ol2-ib" data-ol="mem" title="存进线下记忆">${IC.mem}</button>
          <button type="button" class="ol2-ib dg" data-ol="dl" title="删除">${IC.del}</button>
        </div>
      </div>`;
    }).join('') + (busy ? '<div class="ol2-p" style="align-self:flex-start;width:auto;"><div class="tdots"><i></i><i></i><i></i></div></div>' : '')
      || '<div class="empty">写下开场动作或对话，开始「' + esc(c.name) + '」的线下故事吧</div>';

    const scy = document.querySelector('#v-ol .scy');
    if (scy && busy) scy.scrollTop = scy.scrollHeight;
  }

  /* 4. 线下系统提示词：Kelivo 分段排版 + <dm> 剧情联动 */
  function buildOfflineSys(c, rec) {
    const p = P();
    const base = p.bSys(c, rec, 'offline');
    const styleTip = c.style ? `\n\n【文风与口癖】\n${c.style}` : '';
    const fmtTip = [
      `【排版格式（务必严格遵守）】`,
      `1. 当场景切换或故事开场时，第一行输出：<scene>地点｜时间与氛围</scene>（例如：<scene>街角奶茶店靠窗位｜一月下旬 午后</scene>）。`,
      `2. 旁白描写请分成 2～4 个短小有呼吸感的段落，每段只写 2～3 句话，段落之间必须空一行（使用两个换行）。`,
      `3. 角色开口说话时，**对话必须单独占一行**，用双引号“...”包住，不要埋在一大段动作描写里面。`,
      `4. 剧情联动：当剧情里角色掏出手机给你发微信消息时，把消息内容放在 <dm>消息内容</dm> 里，它会自动同步到对面「微聊」的聊天记录中。`,
      `5. 严禁使用任何 emoji。`
    ].join('\n');
    return base + styleTip + '\n\n' + fmtTip;
  }

  async function requestOffline(ct) {
    const p = P(), st = p.getSt(), c = getOlChar(), ls = p.gOL(c.id);
    if (busy) return;
    busy = true;
    const goBtn = document.getElementById('ol-go'); if (goBtn) goBtn.disabled = true;
    renderOffline();
    try {
      const hi = ls.slice(-12).map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: x.content || '' }));
      if (ct) hi.push({ role: 'user', content: '顺着刚才的氛围和动作继续往下写一段。' });
      const rec = ls.slice(-4).map(x => x.content || '').join('\n');
      let rw = await p.llm([{ role: 'system', content: buildOfflineSys(c, rec) }, ...hi]);
      const dms = [];
      rw = rw.replace(/<dm>([\s\S]*?)<\/dm>/gi, (_, t) => { if (t.trim()) dms.push(t.trim()); return ''; }).trim();
      ls.push({ id: p.uid('ol'), role: 'assistant', content: rw, variants: [rw], vIdx: 0, dms, ts: Date.now() });
      dms.forEach((d, i) => p.gCL(c.id).push({ id: p.uid('m'), role: 'assistant', type: 'text', content: d, variants: [d], vIdx: 0, ts: Date.now() + i }));
      if (dms.length) { st.unread.chat = (st.unread.chat || 0) + dms.length; p.toast(`线下触发微聊新消息 ×${dms.length}`); }
      p.save();
    } catch (e) { p.toast(e.message || '生成失败'); }
    finally { busy = false; if (goBtn) goBtn.disabled = false; renderOffline(); }
  }

  /* 5. 记忆库（按男主角色隔离 + 标注 线上 / 线下 / 手记） */
  function renderMemories() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    const bar = document.getElementById('mem-bar'), box = document.getElementById('mem-list');
    if (!bar || !box) return;
    bar.innerHTML = [{ id: 'all', name: '全部角色' }, ...st.characters].map(c =>
      `<button type="button" class="ft ${c.id === memFilter ? 'on' : ''}" data-mc2="${esc(c.id)}">${esc(c.name)}</button>`
    ).join('');
    const list = (st.memories || []).filter(m => memFilter === 'all' || m.charId === memFilter);
    const srcMap = { offline: ['线下', 'ol'], online: ['线上', 'wx'], note: ['手记', 'nt'] };
    box.innerHTML = list.map(m => {
      const ch = st.characters.find(x => x.id === m.charId);
      const [sl, sc] = srcMap[m.source] || srcMap.note;
      return `<div class="card gl" data-mm2="${esc(m.id)}">
        <div class="row" style="margin-bottom:5px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex:1;">
            <span class="mem2-src ${sc}">${sl}</span>
            ${ch ? `<span class="tg">${esc(ch.name)}</span>` : ''}
            <b style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(m.title)}</b>
          </div>
          <button type="button" class="sw ${m.inject ? 'on' : ''}" data-mt2="${esc(m.id)}" style="transform:scale(.8);"></button>
        </div>
        <div style="font-size:12.5px;line-height:1.6;color:var(--ink2);">${esc(m.content)}</div>
        <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:6px;">
          <button type="button" class="btn sm" data-med="${esc(m.id)}">编辑</button>
          <button type="button" class="btn sm dg" data-mdl="${esc(m.id)}">删除</button>
        </div>
      </div>`;
    }).join('') || '<div class="empty">这个角色还没有记忆条目<br/>点右上「+手记」，或在线下小说点心形图标收藏剧情</div>';
  }

  /* 6. 捕获阶段接管事件 */
  document.addEventListener('input', e => {
    if (e.target?.id === 'ol-in' && P()) {
      e.stopImmediatePropagation();
      const c = getOlChar();
      P().getSt().drafts['o_' + c.id] = e.target.value;
      P().save();
    }
  }, true);

  document.addEventListener('click', async e => {
    const p = P(); if (!p) return;
    const t = e.target;

    if (t?.closest?.('#ol-go')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const ip = document.getElementById('ol-in'), txt = (ip?.value || '').trim();
      if (!txt || busy) return;
      const c = getOlChar();
      p.gOL(c.id).push({ id: p.uid('ol'), role: 'user', content: txt, ts: Date.now() });
      ip.value = ''; p.getSt().drafts['o_' + c.id] = ''; p.save();
      requestOffline(false); return;
    }

    if (t?.closest?.('#ol-ct')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const c = getOlChar();
      if (!busy && p.gOL(c.id).length) requestOffline(true);
      return;
    }

    if (t?.closest?.('#ol-clr')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const c = getOlChar();
      if (confirm(`清空「${c.name}」的线下小说记录？`)) { p.getSt().offlineChats[c.id] = []; p.save(); renderOffline(); }
      return;
    }

    const godm = t?.closest?.('[data-godm]');
    if (godm) {
      e.stopImmediatePropagation();
      p.opRm(godm.dataset.godm); return;
    }

    if (t?.closest?.('#ol-list')) {
      e.stopImmediatePropagation();
      const row = t.closest('[data-oi]'); if (!row) return;
      const c = getOlChar(), ls = p.gOL(c.id), i = ls.findIndex(x => x.id === row.dataset.oi), it = ls[i];
      if (!it) return;

      const sw = t.closest('[data-osw]');
      if (sw && it.variants?.length) {
        it.vIdx = (it.vIdx + Number(sw.dataset.osw) + it.variants.length) % it.variants.length;
        it.content = it.variants[it.vIdx]; p.save(); return renderOffline();
      }

      const act = t.closest('[data-ol]')?.dataset.ol;
      if (act === 'dl') { if (confirm('删除这一段剧情？')) { ls.splice(i, 1); p.save(); renderOffline(); } }
      else if (act === 'alb') { p.pImg(760, u => { it.image = u; p.save(); renderOffline(); }); }
      else if (act === 'ed') {
        p.oM('编辑剧情', `<div class="fld"><textarea class="inp" id="ole-t" style="min-height:180px;">${p.esc(it.content)}</textarea></div><button type="button" class="btn dk" style="width:100%;" id="ole-ok">保存</button>`);
        document.getElementById('ole-ok').onclick = () => {
          const v = document.getElementById('ole-t').value.trim(); if (!v) return;
          it.content = v; p.save(); p.cM(); renderOffline();
        };
      } else if (act === 'mem') {
        const plain = it.content.replace(/<\/?scene>/g, '').trim();
        p.oM(`存进「${c.name}」线下记忆`, `
          <div class="fld"><label class="lbl">记忆标题</label><input class="inp" id="olm-t" value="${p.esc(plain.slice(0, 14))}"/></div>
          <div class="fld"><label class="lbl">记忆摘要</label><textarea class="inp" id="olm-c" style="min-height:110px;">${p.esc(plain.slice(0, 200))}</textarea></div>
          <button type="button" class="btn dk" style="width:100%;" id="olm-ok">存入记忆库（标注为线下）</button>
        `);
        document.getElementById('olm-ok').onclick = () => {
          const title = document.getElementById('olm-t').value.trim() || '线下记忆', content = document.getElementById('olm-c').value.trim();
          if (!content) return;
          p.getSt().memories.unshift({ id: p.uid('mem'), charId: c.id, source: 'offline', title, content, ts: Date.now(), inject: true });
          p.save(); p.cM(); p.toast(`已存入「${c.name}」线下记忆`);
        };
      } else if (act === 'rg' && !busy) {
        try {
          busy = true; renderOffline();
          const hi = ls.slice(0, i).slice(-10).map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: x.content || '' }));
          let rw = await p.llm([{ role: 'system', content: buildOfflineSys(c, '') }, ...hi], { temperature: .92 });
          rw = rw.replace(/<dm>([\s\S]*?)<\/dm>/gi, '').trim();
          if (rw) {
            if (!it.variants) it.variants = [it.content];
            it.variants.push(rw); it.vIdx = it.variants.length - 1; it.content = rw;
            p.save();
          }
        } catch (er) { p.toast(er.message || '重写失败'); }
        finally { busy = false; renderOffline(); }
      }
      return;
    }

    /* 记忆库接管 */
    if (t?.closest?.('#b-mem-n')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const st = p.getSt(), defCid = memFilter !== 'all' ? memFilter : getOlChar().id;
      p.oM('新增记忆手记', `
        <div class="fld"><label class="lbl">所属角色</label><select class="inp" id="mn-c">${st.characters.map(c => `<option value="${p.esc(c.id)}" ${c.id === defCid ? 'selected' : ''}>${p.esc(c.name)}</option>`).join('')}</select></div>
        <div class="fld"><label class="lbl">来源分类</label><select class="inp" id="mn-s"><option value="note">手记</option><option value="online">线上</option><option value="offline">线下</option></select></div>
        <div class="fld"><label class="lbl">标题</label><input class="inp" id="mn-t" placeholder="简短标题"/></div>
        <div class="fld"><label class="lbl">内容</label><textarea class="inp" id="mn-b" placeholder="写下想让 TA 记住的事情…"></textarea></div>
        <button type="button" class="btn dk" style="width:100%;" id="mn-ok">保存</button>
      `);
      document.getElementById('mn-ok').onclick = () => {
        const content = document.getElementById('mn-b').value.trim(); if (!content) return;
        const title = document.getElementById('mn-t').value.trim() || content.slice(0, 12);
        st.memories.unshift({ id: p.uid('mem'), charId: document.getElementById('mn-c').value, source: document.getElementById('mn-s').value, title, content, ts: Date.now(), inject: true });
        p.save(); p.cM(); renderMemories();
      };
      return;
    }

    if (t?.closest?.('#mem-bar')) {
      const b = t.closest('[data-mc2]');
      if (b) { e.stopImmediatePropagation(); memFilter = b.dataset.mc2; renderMemories(); }
      return;
    }

    if (t?.closest?.('#mem-list')) {
      e.stopImmediatePropagation();
      const st = p.getSt();
      const sw = t.closest('[data-mt2]');
      if (sw) { const m = st.memories.find(x => x.id === sw.dataset.mt2); if (m) { m.inject = !m.inject; p.save(); renderMemories(); } return; }
      const dl = t.closest('[data-mdl]');
      if (dl) { if (confirm('删除这条记忆？')) { st.memories = st.memories.filter(x => x.id !== dl.dataset.mdl); p.save(); renderMemories(); } return; }
      const ed = t.closest('[data-med]');
      if (ed) {
        const m = st.memories.find(x => x.id === ed.dataset.med); if (!m) return;
        p.oM('编辑记忆', `<div class="fld"><input class="inp" id="me-t" value="${p.esc(m.title)}"/></div><div class="fld"><textarea class="inp" id="me-b">${p.esc(m.content)}</textarea></div><button type="button" class="btn dk" style="width:100%;" id="me-ok">保存</button>`);
        document.getElementById('me-ok').onclick = () => {
          m.title = document.getElementById('me-t').value.trim() || m.title;
          m.content = document.getElementById('me-b').value.trim() || m.content;
          p.save(); p.cM(); renderMemories();
        };
      }
    }
  }, true);

  const vOl = document.getElementById('v-ol'), vMem = document.getElementById('v-mem');
  if (vOl) {
    new MutationObserver(() => { if (vOl.classList.contains('on')) renderOffline(); }).observe(vOl, { attributes: true, attributeFilter: ['class'] });
    if (vOl.classList.contains('on')) renderOffline();
  }
  if (vMem) {
    new MutationObserver(() => { if (vMem.classList.contains('on')) renderMemories(); }).observe(vMem, { attributes: true, attributeFilter: ['class'] });
    if (vMem.classList.contains('on')) renderMemories();
  }
})();
