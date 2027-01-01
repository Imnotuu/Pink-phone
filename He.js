(() => {
  'use strict';
  if (window.__PINK_HE_LOADED__) return;
  window.__PINK_HE_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#pink-he{position:absolute;inset:0;z-index:56;display:none;flex-direction:column;overflow:hidden;
  background:rgba(var(--ui-rgb),max(.32,calc(var(--ga) - .12)));
  backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);-webkit-backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);color:var(--ink);}
#pink-he.open{display:flex;}
.pe-card{border-radius:20px;padding:13px;cursor:pointer;transition:transform .12s;}
.pe-card:active{transform:scale(.985);}
.pe-hd{display:flex;gap:12px;align-items:center;}
.pe-ava{width:54px;height:54px;border-radius:17px;flex-shrink:0;overflow:hidden;background:rgba(var(--ui-rgb),.78);border:1.5px solid #fff;box-shadow:var(--ss);display:flex;align-items:center;justify-content:center;font-family:var(--sf);font-size:20px;color:var(--ink2);}
.pe-ava img{width:100%;height:100%;object-fit:cover;}
.pe-nm{font-family:var(--sf);font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pe-bio{font-size:11px;color:var(--ink2);margin-top:3px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pe-wp{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
.pe-wb{height:76px;border-radius:14px;border:1px solid rgba(255,255,255,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;font-size:10.5px;color:var(--ink2);background:rgba(var(--ui-rgb),.58);overflow:hidden;position:relative;}
.pe-wb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;}
.pe-wb svg,.pe-wb span{position:relative;z-index:1;}
.pe-bk-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--sep);}
.pe-bk-row:last-child{border-bottom:0;padding-bottom:2px;}
.pe-bk-nm{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.is-ed .pink-he-tile{cursor:grab;touch-action:none;}.is-ed .pink-he-tile.dragging{opacity:.28;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.2" r="3.6"/><path d="M5 19.8c.9-3.7 3.7-5.4 7-5.4s6.1 1.7 7 5.4"/></svg>`;
  const IC_IMG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5-8 8"/></svg>`;
  const IC_OUT = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v12M8 11l4 4 4-4M5 19h14"/></svg>`;
  const IC_DEL = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>`;

  let el = null, curCir = 'all', edId = null, _av = '', _cw = '';

  const ensureBooks = c => {
    if (!Array.isArray(c.mountedBookIds)) c.mountedBookIds = [];
    return c.mountedBookIds;
  };

  const countMounted = (c, st) => {
    const valid = new Set((st.wbBooks || []).map(b => b.id));
    return ensureBooks(c).filter(id => valid.has(id)).length;
  };

  const ensure = () => {
    if (el) return el;
    el = document.createElement('div'); el.id = 'pink-he';
    el.innerHTML = `
      <div class="top gh">
        <button class="btn sq" id="he-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="he-tt">他</div><span class="top-s" id="he-sb">只放角色人设</span></div>
        <button class="btn sm dk" id="he-ac">+ 新建</button>
      </div>
      <div class="fbar" id="he-fb"></div>
      <div class="scy"><div class="pad" id="he-pd"></div></div>
      <input type="file" id="he-imp-f" accept=".json,application/json" class="hidden"/>
    `;
    (document.getElementById('ph') || document.body).appendChild(el);
    el.querySelector('#he-bk').onclick = () => {
      if (edId) { saveEd(); edId = null; render(); } else el.classList.remove('open');
    };
    el.querySelector('#he-ac').onclick = () => {
      if (edId) { saveEd(); P()?.toast('人设已保存'); return render(); }
      newChar();
    };
    el.querySelector('#he-imp-f').onchange = e => {
      const f = e.target.files?.[0]; if (!f || !P()) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const j = JSON.parse(String(r.result)), d = j.data || j, st = P().getSt();
          const name = String(d.name || f.name.replace(/\.json$/i, '')).trim();
          const nc = {
            id: P().uid('ch'), circleId: st.circles[0].id, userPersonaId: st.activePersonaId,
            name, bio: String(d.bio || d.creator_notes || '').slice(0, 80), avatar: '', chatWall: '',
            persona: String(d.persona || d.description || d.personality || '').trim(),
            style: String(d.style || d.mes_example || '').slice(0, 300),
            mood: '在线', innerOS: '', mountedBookIds: st.wbBooks.map(b => b.id)
          };
          st.characters.unshift(nc); P().save(); edId = nc.id; render();
          P().toast(`已导入「${name}」`);
        } catch (_) { P().toast('不是有效的角色卡 JSON'); }
      };
      r.readAsText(f);
    };
    return el;
  };

  function newChar() {
    const p = P(); if (!p) return; const st = p.getSt();
    p.oM('新建角色人设', `
      <div class="fld"><label class="lbl">名字</label><input class="inp" id="hen-n" placeholder="例如：顾迟"/></div>
      <div class="fld"><label class="lbl">世界观</label><select class="inp" id="hen-c">${st.circles.map(x => `<option value="${p.esc(x.id)}">${p.esc(x.name)}</option>`).join('')}</select></div>
      <div class="fld"><label class="lbl">一句话简介</label><input class="inp" id="hen-b" placeholder="一句话记住 TA"/></div>
      <button class="btn dk" style="width:100%;margin-top:8px;" id="hen-ok">创建</button>
    `);
    document.getElementById('hen-ok').onclick = () => {
      const name = document.getElementById('hen-n').value.trim(); if (!name) return p.toast('先起个名字吧');
      const nc = {
        id: p.uid('ch'), circleId: document.getElementById('hen-c').value, userPersonaId: st.activePersonaId,
        name, bio: document.getElementById('hen-b').value.trim(), avatar: '', chatWall: '',
        persona: '', style: '', mood: '在线', innerOS: '', mountedBookIds: st.wbBooks.map(b => b.id)
      };
      st.characters.unshift(nc); p.save(); p.cM(); edId = nc.id; render();
    };
  }

  function saveEd() {
    const p = P(); if (!p || !edId) return;
    const c = p.getSt().characters.find(x => x.id === edId); if (!c) return;
    const v = id => el.querySelector('#' + id)?.value;
    if (v('hf-n') !== undefined) c.name = v('hf-n').trim() || c.name;
    if (v('hf-c') !== undefined) c.circleId = v('hf-c');
    if (v('hf-b') !== undefined) c.bio = v('hf-b').trim();
    if (v('hf-p') !== undefined) c.persona = v('hf-p');
    if (v('hf-s') !== undefined) c.style = v('hf-s').trim();
    if (v('hf-m') !== undefined) c.mood = v('hf-m').trim() || '在线';
    if (v('hf-o') !== undefined) c.innerOS = v('hf-o').trim();
    c.avatar = _av; c.chatWall = _cw;
    p.save();
  }

  function render() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    const tt = el.querySelector('#he-tt'), sb = el.querySelector('#he-sb'), ac = el.querySelector('#he-ac'), fb = el.querySelector('#he-fb'), pd = el.querySelector('#he-pd');

    if (edId) {
      const c = st.characters.find(x => x.id === edId);
      if (!c) { edId = null; return render(); }
      _av = c.avatar || ''; _cw = c.chatWall || '';
      const mounted = new Set(ensureBooks(c));
      const books = st.wbBooks || [];
      tt.textContent = c.name; sb.textContent = `${p.gCN(c.circleId)} · 角色人设`; ac.textContent = '保存'; fb.style.display = 'none';
      pd.innerHTML = `
        <div class="card gl">
          <div class="lbl">外观</div>
          <div class="pe-wp">
            <div class="pe-wb" id="he-up-av">${_av ? `<img src="${esc(_av)}"/>` : ''}${IC_IMG}<span>${_av ? '更换头像' : '上传头像'}</span></div>
            <div class="pe-wb" id="he-up-cw">${_cw ? `<img src="${esc(_cw)}"/>` : ''}${IC_IMG}<span>${_cw ? '专属壁纸已设' : '专属微聊壁纸'}</span></div>
          </div>
          ${_cw ? `<button class="btn sm" id="he-clr-cw" style="width:100%;margin-top:7px;">清除专属壁纸（跟随全局）</button>` : ''}
        </div>
        <div class="card gl">
          <div class="lbl">基础人设</div>
          <div class="fld"><label class="lbl">名字</label><input class="inp" id="hf-n" value="${esc(c.name)}"/></div>
          <div class="fld"><label class="lbl">所属世界观</label><select class="inp" id="hf-c">${st.circles.map(x => `<option value="${esc(x.id)}" ${x.id === c.circleId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
          <div class="fld"><label class="lbl">一句话简介</label><input class="inp" id="hf-b" value="${esc(c.bio || '')}"/></div>
          <div class="fld"><label class="lbl">核心人设（<span id="hf-cnt">${(c.persona || '').length}</span> 字）</label><textarea class="inp" id="hf-p" style="min-height:110px;">${esc(c.persona || '')}</textarea></div>
          <div class="fld"><label class="lbl">说话风格 / 口癖</label><input class="inp" id="hf-s" value="${esc(c.style || '')}" placeholder="例如：短句居多，爱说“嗯”"/></div>
        </div>
        <div class="card gl">
          <div class="row" style="margin-bottom:4px;">
            <span class="lbl" style="margin:0;">挂载世界书（线上线下共用）</span>
            <span class="tg" id="he-bk-cnt">已挂 ${countMounted(c, st)} 本</span>
          </div>
          ${books.length ? books.map(b => {
            const entries = (st.worldbook || []).filter(w => w.bookId === b.id);
            const onCnt = entries.filter(w => w.enabled).length;
            const globalOff = b.enabled === false;
            return `<div class="pe-bk-row">
              <div class="f1">
                <div class="row" style="justify-content:flex-start;gap:5px;">
                  <span class="pe-bk-nm">${esc(b.name)}</span>
                  ${globalOff ? '<span class="tg">总开关已关</span>' : ''}
                </div>
                <div class="hint" style="font-size:9.5px;margin-top:2px;">启用 ${onCnt}/${entries.length} 条词条</div>
              </div>
              <button type="button" class="sw ${mounted.has(b.id) ? 'on' : ''}" data-hebk="${esc(b.id)}"></button>
            </div>`;
          }).join('') : '<div class="hint" style="padding:6px 0;">世界书还是空的，可以先去「世界书」软件里新增或导入哦。</div>'}
        </div>
        <div class="card gl">
          <div class="lbl">状态与管理</div>
          <div class="fld"><label class="lbl">当前状态</label><input class="inp" id="hf-m" value="${esc(c.mood || '')}"/></div>
          <div class="fld"><label class="lbl">内心 OS</label><input class="inp" id="hf-o" value="${esc(c.innerOS || '')}"/></div>
          <div class="sep"></div>
          <div class="btns">
            <button class="btn sm" id="he-exp">${IC_OUT}导出人设</button>
            <button class="btn sm dg" id="he-del">${IC_DEL}删除角色</button>
          </div>
        </div>
      `;
      pd.querySelector('#hf-p').oninput = e => { pd.querySelector('#hf-cnt').textContent = e.target.value.length; };
      pd.querySelector('#he-up-av').onclick = () => p.pImg(360, u => { _av = u; saveEd(); render(); });
      pd.querySelector('#he-up-cw').onclick = () => p.pImg(900, u => { _cw = u; saveEd(); render(); p.toast('专属壁纸已保存'); });
      const ccw = pd.querySelector('#he-clr-cw'); if (ccw) ccw.onclick = () => { _cw = ''; saveEd(); render(); };
      // 原地切换挂载开关，不丢失正在输入的文字和滚动位置
      pd.querySelectorAll('[data-hebk]').forEach(sw => sw.onclick = () => {
        const bid = sw.dataset.hebk;
        const arr = ensureBooks(c);
        const idx = arr.indexOf(bid);
        if (idx >= 0) { arr.splice(idx, 1); sw.classList.remove('on'); }
        else { arr.push(bid); sw.classList.add('on'); }
        p.save();
        pd.querySelector('#he-bk-cnt').textContent = `已挂 ${countMounted(c, st)} 本`;
        p.toast(idx >= 0 ? '已取消挂载（线上线下同步）' : '已挂载（线上线下同步）');
      });
      pd.querySelector('#he-exp').onclick = () => {
        saveEd();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ name: c.name, bio: c.bio, persona: c.persona, style: c.style, mood: c.mood, innerOS: c.innerOS }, null, 2)], { type: 'application/json' }));
        a.download = `${c.name}_人设.json`; document.body.appendChild(a); a.click(); a.remove();
        p.toast('已导出 JSON');
      };
      pd.querySelector('#he-del').onclick = () => {
        if (st.characters.length <= 1) return p.toast('至少保留 1 位角色');
        if (!confirm(`确定删除「${c.name}」吗？`)) return;
        st.characters = st.characters.filter(x => x.id !== c.id);
        if (st.currentCharId === c.id) st.currentCharId = st.characters[0].id;
        if (st.offlineCharId === c.id) st.offlineCharId = st.characters[0].id;
        p.save(); edId = null; render(); p.toast('已删除');
      };
      return;
    }

    const list = st.characters.filter(c => curCir === 'all' || c.circleId === curCir);
    tt.textContent = '他'; sb.textContent = `角色人设 · ${list.length} 位`; ac.textContent = '+ 新建'; fb.style.display = 'flex';
    fb.innerHTML = [{ id: 'all', name: '全部' }, ...st.circles].map(c => `<button class="ft ${curCir === c.id ? 'on' : ''}" data-hc="${esc(c.id)}">${esc(c.name)}</button>`).join('') + `<button class="ft" id="he-imp">导入角色卡</button>`;
    fb.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => { curCir = b.dataset.hc; render(); });
    fb.querySelector('#he-imp').onclick = () => { const fi = el.querySelector('#he-imp-f'); fi.value = ''; fi.click(); };

    pd.innerHTML = list.map(c => `
      <div class="pe-card gl" data-op="${esc(c.id)}">
        <div class="pe-hd">
          <div class="pe-ava">${p.avH(c.avatar, c.name)}</div>
          <div class="f1">
            <div class="row"><span class="pe-nm">${esc(c.name)}</span><span class="tg">${esc(c.mood || '在线')}</span></div>
            <div class="pe-bio">${esc(c.bio || '待完善简介')}</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
              <span class="tg">${esc(p.gCN(c.circleId))}</span>
              <span class="tg">${(c.persona || '').length} 字</span>
              <span class="tg">挂书 ${countMounted(c, st)}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('') || '<div class="empty">还没有角色<br/>点右上角「+ 新建」写下第一个 TA 吧</div>';
    pd.querySelectorAll('[data-op]').forEach(card => card.onclick = () => { edId = card.dataset.op; render(); });
  }

  window.openPinkHe = () => { ensure().classList.add('open'); edId = null; render(); };
  window.__PINK_HOME__?.mountApp({ id: 'he', label: '他', svg: APP_SVG, cls: 'pink-he-tile', onOpen: window.openPinkHe });
})();
