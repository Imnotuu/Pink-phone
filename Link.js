(() => {
  'use strict';
  if (window.__PINK_LINK_LOADED__) return;
  window.__PINK_LINK_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.lk-row{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:14px;background:rgba(var(--ui-rgb),.62);border:1px solid rgba(255,255,255,.88);cursor:pointer;margin-bottom:7px;}
.lk-row:last-child{margin-bottom:0;}.lk-row.on{border-color:var(--dk);background:rgba(var(--ui-rgb),.92);}
.tg.src-wx{background:rgba(234,242,246,.92);color:#3c5b6e;border-color:rgba(60,91,110,.2);}
.tg.src-ol{background:rgba(244,240,248,.92);color:#5c4d6e;border-color:rgba(92,77,110,.2);}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const getOlChar = () => {
    const p = P(), st = p.getSt();
    const found = st.characters.find(c => c.id === st.offlineCharId);
    if (found) return found;
    st.offlineCharId = st.currentCharId || st.characters[0]?.id;
    return p.gCh(st.offlineCharId);
  };

  /* 按角色 ID 独立写入记忆区（标明来源：wx=线上 / ol=线下），并去重 */
  function pushMem(charId, source, text, refId) {
    const p = P(); if (!p || !charId || !text) return;
    const st = p.getSt(), clean = String(text).trim(); if (!clean) return;
    if (refId && st.memories.some(m => m.refId === refId)) return;
    const c = st.characters.find(x => x.id === charId);
    st.memories.unshift({
      id: p.uid('mem'), charId, source, refId: refId || '',
      title: `${source === 'wx' ? '线上' : '线下'} · ${c ? c.name : ''}`,
      content: clean.slice(0, 260), ts: Date.now(), inject: true
    });
    if (st.memories.length > 300) st.memories = st.memories.slice(0, 300);
    p.save();
  }

  /* 1. 线下小说：独立「换人」按钮 + 完全不跟随微聊 */
  let olBusy = false;
  function mountOlSwitch() {
    const top = document.querySelector('#v-ol .top');
    if (!top || top.querySelector('#ol-sw-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'ol-sw-btn'; btn.className = 'btn sm dk'; btn.textContent = '换人';
    const ct = top.querySelector('#ol-ct');
    if (ct) top.insertBefore(btn, ct); else top.appendChild(btn);
    btn.onclick = () => {
      const p = P(), st = p.getSt(), cur = getOlChar(), wx = p.gCh(st.currentCharId);
      p.oM('切换线下小说对象', `
        <div class="hint" style="margin-bottom:9px;">只切换线下剧情对象，不影响微聊当前对象（<b>${p.esc(wx.name)}</b>）。两边各自记入自己的记忆区。</div>
        ${st.characters.map(c => `<div class="lk-row ${c.id === cur.id ? 'on' : ''}" data-op="${p.esc(c.id)}">
          <div class="ava" style="width:36px;height:36px;border-radius:12px;">${p.avH(c.avatar, c.name)}</div>
          <div class="f1"><b style="font-size:12.5px;">${p.esc(c.name)}</b><div class="hint" style="font-size:9.5px;">${p.esc(p.gCN(c.circleId))} · ${(p.gOL(c.id) || []).length} 段</div></div>
          ${c.id === cur.id ? '<span class="tg dk">当前</span>' : ''}
        </div>`).join('')}
      `);
      document.querySelectorAll('[data-op]').forEach(el => el.onclick = () => {
        st.offlineCharId = el.dataset.op; p.save(); p.cM(); renderOl();
        p.toast(`线下已切至「${getOlChar().name}」`);
      });
    };
  }

  function renderOl() {
    const p = P(); if (!p) return;
    mountOlSwitch();
    const st = p.getSt(), c = getOlChar(), wx = p.gCh(st.currentCharId), ls = p.gOL(c.id);
    const n = document.getElementById('ol-n'); if (n) n.textContent = `${c.name} · 线下`;
    const sub = document.querySelector('#v-ol .top-s');
    if (sub) sub.textContent = `独立对象 · 微聊在聊：${wx.name}`;
    const ip = document.getElementById('ol-in'); if (ip) ip.value = st.drafts['o_' + c.id] || '';
    const box = document.getElementById('ol-list'); if (!box) return;
    box.innerHTML = ls.map(it => `
      <div class="card gl" data-oi="${p.esc(it.id)}">
        <div class="row"><b>${p.esc(it.role === 'user' ? p.gPr(c).name : c.name)}</b><span class="hint">${p.fT(it.ts)}</span></div>
        <div style="font-size:13.5px;line-height:1.72;margin-top:3px;">${p.esc(it.content).replace(/(“[^”]*”|「[^」]*」)/g, '<span class="ol-q">$1</span>')}</div>
        ${it.image ? `<img class="cm-img" style="max-width:100%;margin-top:6px;" src="${p.esc(it.image)}"/>` : ''}
        <div class="btns" style="margin-top:6px;"><button class="btn sm" data-ol="alb">相册</button><button class="btn sm dg" data-ol="dl">删</button></div>
      </div>
    `).join('') || `<div class="empty">还没有和「${p.esc(c.name)}」的线下剧情<br/>写下第一句话，或点右上「换人」切换角色</div>`;
  }

  async function reqOl(c, ls, cont) {
    const p = P(), st = p.getSt();
    olBusy = true; const go = document.getElementById('ol-go'); if (go) go.disabled = true;
    try {
      const hi = ls.slice(-10).map(x => ({ role: x.role === 'assistant' ? 'assistant' : 'user', content: x.content }));
      if (cont) hi.push({ role: 'user', content: '继续写。' });
      const sty = c.style ? `\n\n【说话风格/口癖】\n${c.style}` : '';
      let rw = await p.llm([{ role: 'system', content: p.bSys(c, '', 'offline') + sty }, ...hi]);
      const dm = [];
      rw = rw.replace(/<dm>([\s\S]*?)<\/dm>/gi, (_, t) => { if (t.trim()) dm.push(t.trim()); return ''; }).trim();
      const mid = p.uid('ol');
      ls.push({ id: mid, role: 'assistant', content: rw, ts: Date.now() });
      pushMem(c.id, 'ol', rw, mid);
      dm.forEach((d, i) => {
        const dmId = p.uid('m');
        p.gCL(c.id).push({ id: dmId, role: 'assistant', type: 'text', content: d, variants: [d], vIdx: 0, ts: Date.now() + i });
        pushMem(c.id, 'wx', d, dmId);
      });
      if (dm.length) st.unread.chat = (st.unread.chat || 0) + dm.length;
      p.save();
    } catch (e) { p.toast(e.message || '请求失败'); }
    finally { olBusy = false; if (go) go.disabled = false; renderOl(); }
  }

  // 捕获阶段接管线下输入与按钮，彻底摆脱对微聊 currentCharId 的依赖
  document.addEventListener('input', e => {
    if (e.target?.id === 'ol-in' && P()) {
      e.stopImmediatePropagation();
      const c = getOlChar(); P().getSt().drafts['o_' + c.id] = e.target.value; P().save();
    }
  }, true);
  document.addEventListener('click', e => {
    const p = P(); if (!p) return;
    if (e.target?.closest?.('#ol-go')) {
      e.stopImmediatePropagation(); e.preventDefault();
      if (olBusy) return;
      const ip = document.getElementById('ol-in'), t = (ip?.value || '').trim(); if (!t) return;
      const c = getOlChar(), uid = p.uid('ol');
      p.gOL(c.id).push({ id: uid, role: 'user', content: t, ts: Date.now() });
      pushMem(c.id, 'ol', `${p.gPr(c).name}：${t}`, uid);
      ip.value = ''; p.getSt().drafts['o_' + c.id] = ''; p.save(); renderOl();
      reqOl(c, p.gOL(c.id), false);
    } else if (e.target?.closest?.('#ol-ct')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const c = getOlChar(); if (!olBusy && p.gOL(c.id).length) reqOl(c, p.gOL(c.id), true);
    } else if (e.target?.closest?.('#ol-clr')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const c = getOlChar(); if (confirm(`清空「${c.name}」的线下剧情？`)) { p.getSt().offlineChats[c.id] = []; p.save(); renderOl(); }
    } else if (e.target?.closest?.('#ol-list [data-ol]')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const b = e.target.closest('[data-ol]'), c = getOlChar(), ls = p.gOL(c.id);
      const i = ls.findIndex(x => x.id === e.target.closest('[data-oi]')?.dataset.oi); if (i < 0) return;
      if (b.dataset.ol === 'dl') { ls.splice(i, 1); p.save(); renderOl(); }
      else p.pImg(760, u => { ls[i].image = u; p.save(); renderOl(); });
    }
  }, true);

  /* 2. 微聊线上消息自动记入当前微聊角色的记忆区（不与线下串台） */
  const seenWx = new Set();
  const seedSeen = () => {
    const p = P(); if (!p) return;
    Object.values(p.getSt().chats || {}).forEach(arr => (arr || []).forEach(m => { if (m?.id) seenWx.add(m.id); }));
  };
  let wxTimer = null;
  const rmMs = document.getElementById('rm-ms');
  if (rmMs) {
    new MutationObserver(() => {
      clearTimeout(wxTimer);
      wxTimer = setTimeout(() => {
        const p = P(); if (!p) return;
        const st = p.getSt(), cid = st.currentCharId; if (!cid) return;
        const arr = p.gCL(cid);
        arr.slice(-4).forEach(m => {
          if (!m?.id || seenWx.has(m.id)) return;
          seenWx.add(m.id);
          if (m.type === 'text' && m.content) {
            const who = m.role === 'user' ? p.gPr(p.gCh(cid)).name : p.gCh(cid).name;
            pushMem(cid, 'wx', `${who}：${m.content}`, m.id);
          }
        });
      }, 360);
    }).observe(rmMs, { childList: true });
  }
  setTimeout(seedSeen, 800);

  /* 3. 记忆区：严格按角色独立分区 + 标注线上 / 线下 / 手记 */
  let memChar = 'all', memSrc = 'all';
  function renderMem() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    const bar = document.getElementById('mem-bar'), listEl = document.getElementById('mem-list');
    if (!bar || !listEl) return;
    let sbar = document.getElementById('mem-src-bar');
    if (!sbar) {
      sbar = document.createElement('div'); sbar.id = 'mem-src-bar'; sbar.className = 'fbar';
      sbar.style.paddingTop = '2px';
      bar.parentNode.insertBefore(sbar, bar.nextSibling);
    }
    bar.innerHTML = [{ id: 'all', name: '全部角色' }, ...st.characters].map(c => {
      const cnt = c.id === 'all' ? st.memories.length : st.memories.filter(m => m.charId === c.id).length;
      return `<button class="ft ${memChar === c.id ? 'on' : ''}" data-mc="${esc(c.id)}">${esc(c.name)} (${cnt})</button>`;
    }).join('');
    sbar.innerHTML = [['all', '全部来源'], ['wx', '线上'], ['ol', '线下'], ['manual', '手记']].map(([k, n]) =>
      `<button class="ft ${memSrc === k ? 'on' : ''}" data-ms="${k}">${n}</button>`
    ).join('');
    bar.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => { memChar = b.dataset.mc; renderMem(); });
    sbar.querySelectorAll('[data-ms]').forEach(b => b.onclick = () => { memSrc = b.dataset.ms; renderMem(); });

    const list = st.memories.filter(m => {
      const src = m.source || 'manual';
      return (memChar === 'all' || m.charId === memChar) && (memSrc === 'all' || src === memSrc);
    });
    const sub = document.querySelector('#v-mem .top-s');
    if (sub) sub.textContent = `共 ${list.length} 条 · 按角色独立归档`;
    listEl.innerHTML = list.map(m => {
      const c = st.characters.find(x => x.id === m.charId);
      const src = m.source || 'manual';
      const srcLbl = src === 'wx' ? '线上' : src === 'ol' ? '线下' : '手记';
      const srcCls = src === 'wx' ? 'src-wx' : src === 'ol' ? 'src-ol' : '';
      return `<div class="card gl">
        <div class="row">
          <div style="display:flex;gap:5px;align-items:center;min-width:0;">
            <span class="tg dk">${esc(c ? c.name : '未分配')}</span>
            <span class="tg ${srcCls}">${srcLbl}</span>
            <span class="hint" style="font-family:var(--mn);font-size:9px;">${m.ts ? p.fT(m.ts) : ''}</span>
          </div>
          <button class="sw ${m.inject ? 'on' : ''}" data-mt="${esc(m.id)}" style="transform:scale(.78);"></button>
        </div>
        <div style="font-size:12.5px;line-height:1.56;margin-top:6px;">${esc(m.content)}</div>
        <div style="display:flex;justify-content:flex-end;margin-top:6px;"><button class="btn sm dg" data-md="${esc(m.id)}">删</button></div>
      </div>`;
    }).join('') || '<div class="empty">这个记忆区暂时还没有内容</div>';

    listEl.querySelectorAll('[data-mt]').forEach(t => t.onclick = () => {
      const m = st.memories.find(x => x.id === t.dataset.mt); if (m) { m.inject = !m.inject; p.save(); renderMem(); }
    });
    listEl.querySelectorAll('[data-md]').forEach(b => b.onclick = () => {
      st.memories = st.memories.filter(x => x.id !== b.dataset.md); p.save(); renderMem();
    });
  }

  document.addEventListener('click', e => {
    if (e.target?.closest?.('#b-mem-n') && P()) {
      e.stopImmediatePropagation(); e.preventDefault();
      const p = P(), st = p.getSt();
      const targetId = memChar !== 'all' ? memChar : (st.currentCharId || st.characters[0]?.id);
      const tc = st.characters.find(x => x.id === targetId);
      p.ask(`新增手记 · ${tc ? tc.name : ''}`, '', '', v => {
        pushMem(targetId, 'manual', v);
        renderMem();
      });
    }
  }, true);

  /* 打开「线下」或「记忆」视图时自动刷新 */
  const vOl = document.getElementById('v-ol'), vMem = document.getElementById('v-mem');
  if (vOl) new MutationObserver(() => { if (vOl.classList.contains('on')) renderOl(); }).observe(vOl, { attributes: true, attributeFilter: ['class'] });
  if (vMem) new MutationObserver(() => { if (vMem.classList.contains('on')) renderMem(); }).observe(vMem, { attributes: true, attributeFilter: ['class'] });
})();
