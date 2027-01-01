(() => {
  'use strict';
  if (window.__PINK_ME_LOADED__) return;
  window.__PINK_ME_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#pink-me{position:absolute;inset:0;z-index:57;display:none;flex-direction:column;overflow:hidden;
  background:rgba(var(--ui-rgb),max(.32,calc(var(--ga) - .12)));
  backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);-webkit-backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);color:var(--ink);}
#pink-me.open{display:flex;}
.pm-card{border-radius:20px;padding:13px;cursor:pointer;transition:transform .12s;}
.pm-card:active{transform:scale(.985);}
.pm-hd{display:flex;gap:12px;align-items:center;}
.pm-ava{width:54px;height:54px;border-radius:50%;flex-shrink:0;overflow:hidden;background:rgba(var(--ui-rgb),.78);border:1.5px solid #fff;box-shadow:var(--ss);display:flex;align-items:center;justify-content:center;font-family:var(--sf);font-size:20px;color:var(--ink2);position:relative;}
.pm-ava img{width:100%;height:100%;object-fit:cover;}
.pm-nm{font-family:var(--sf);font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pm-sn{margin-top:9px;padding:8px 10px;border-radius:12px;background:rgba(var(--ui-rgb),.46);border:1px solid rgba(255,255,255,.72);font-family:var(--sf);font-size:11.5px;color:var(--ink2);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.is-ed .pink-me-tile{cursor:grab;touch-action:none;}.is-ed .pink-me-tile.dragging{opacity:.28;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="10" r="2.7"/><path d="M7.8 17.5c.7-2.2 2.2-3.2 4.2-3.2s3.5 1 4.2 3.2"/></svg>`;
  const IC_DEL = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>`;

  let el = null, edId = null, _av = '';

  const ensure = () => {
    if (el) return el;
    el = document.createElement('div'); el.id = 'pink-me';
    el.innerHTML = `
      <div class="top gh">
        <button class="btn sq" id="me-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="me-tt">ME</div><span class="top-s" id="me-sb">我的不同人设 · 供微聊切账号</span></div>
        <button class="btn sm dk" id="me-ac">+ 新人设</button>
      </div>
      <div class="scy"><div class="pad" id="me-pd"></div></div>
    `;
    (document.getElementById('ph') || document.body).appendChild(el);
    el.querySelector('#me-bk').onclick = () => {
      if (edId) { saveEd(); edId = null; render(); } else el.classList.remove('open');
    };
    el.querySelector('#me-ac').onclick = () => {
      if (edId) { saveEd(); P()?.toast('已保存'); return render(); }
      newMe();
    };
    return el;
  };

  function newMe() {
    const p = P(); if (!p) return; const st = p.getSt();
    p.oM('新建我的人设', `
      <div class="fld"><label class="lbl">昵称</label><input class="inp" id="men-n" placeholder="例如：林知夏"/></div>
      <div class="fld"><label class="lbl">微聊账号 ID</label><input class="inp" id="men-h" placeholder="例如：SUMMER_03"/></div>
      <button class="btn dk" style="width:100%;margin-top:8px;" id="men-ok">创建</button>
    `);
    document.getElementById('men-ok').onclick = () => {
      const name = document.getElementById('men-n').value.trim(); if (!name) return p.toast('先起个昵称吧');
      const nm = {
        id: p.uid('per'), name, handle: document.getElementById('men-h').value.trim() || ('ME_' + Math.floor(10 + Math.random() * 89)),
        avatar: '', mood: '在线', persona: ''
      };
      st.personas.unshift(nm); p.save(); p.cM(); edId = nm.id; render();
    };
  }

  function saveEd() {
    const p = P(); if (!p || !edId) return;
    const m = p.getSt().personas.find(x => x.id === edId); if (!m) return;
    const v = id => el.querySelector('#' + id)?.value;
    if (v('mf-n') !== undefined) m.name = v('mf-n').trim() || m.name;
    if (v('mf-h') !== undefined) m.handle = v('mf-h').trim() || m.handle;
    if (v('mf-md') !== undefined) m.mood = v('mf-md').trim() || '在线';
    if (v('mf-p') !== undefined) m.persona = v('mf-p');
    m.avatar = _av;
    p.save();
  }

  function render() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    const tt = el.querySelector('#me-tt'), sb = el.querySelector('#me-sb'), ac = el.querySelector('#me-ac'), pd = el.querySelector('#me-pd');

    if (edId) {
      const m = st.personas.find(x => x.id === edId);
      if (!m) { edId = null; return render(); }
      _av = m.avatar || '';
      tt.textContent = m.name; sb.textContent = `ID: ${m.handle} · 我的人设`; ac.textContent = '保存';
      pd.innerHTML = `
        <div class="card gl">
          <div class="lbl">头像</div>
          <div class="row" style="justify-content:flex-start;gap:12px;">
            <div class="pm-ava" id="me-avp">${p.avH(_av, m.name)}</div>
            <button class="btn sm" id="me-avb">从相册更换头像</button>
          </div>
        </div>
        <div class="card gl">
          <div class="lbl">人设信息</div>
          <div class="fld"><label class="lbl">昵称</label><input class="inp" id="mf-n" value="${esc(m.name)}"/></div>
          <div class="fld"><label class="lbl">微聊账号 ID</label><input class="inp" id="mf-h" value="${esc(m.handle || '')}"/></div>
          <div class="fld"><label class="lbl">当前状态</label><input class="inp" id="mf-md" value="${esc(m.mood || '')}"/></div>
          <div class="fld"><label class="lbl">我的人设描述</label><textarea class="inp" id="mf-p" style="min-height:110px;">${esc(m.persona || '')}</textarea></div>
          <div class="swr"><span>作为微聊默认账号</span><button class="sw ${st.activePersonaId === m.id ? 'on' : ''}" id="me-def"></button></div>
          <div class="sep"></div>
          <button class="btn sm dg" style="width:100%;" id="me-del">${IC_DEL}删除这个人设</button>
        </div>
      `;
      pd.querySelector('#me-avb').onclick = () => p.pImg(320, u => { _av = u; saveEd(); render(); });
      pd.querySelector('#me-def').onclick = e => {
        st.activePersonaId = m.id; e.currentTarget.classList.add('on'); p.save();
        p.toast(`已设为微聊默认账号：${m.name}`);
      };
      pd.querySelector('#me-del').onclick = () => {
        if (st.personas.length <= 1) return p.toast('至少保留 1 个我的人设');
        if (!confirm(`确定删除「${m.name}」吗？`)) return;
        st.personas = st.personas.filter(x => x.id !== m.id);
        if (st.activePersonaId === m.id) st.activePersonaId = st.personas[0].id;
        p.save(); edId = null; render(); p.toast('已删除');
      };
      return;
    }

    tt.textContent = 'ME'; sb.textContent = `${st.personas.length} 套我的人设 · 可在微聊切账号`; ac.textContent = '+ 新人设';
    pd.innerHTML = st.personas.map(m => `
      <div class="pm-card gl" data-mp="${esc(m.id)}">
        <div class="pm-hd">
          <div class="pm-ava">${p.avH(m.avatar, m.name)}</div>
          <div class="f1">
            <div class="row"><span class="pm-nm">${esc(m.name)}</span>${st.activePersonaId === m.id ? '<span class="tg dk">默认</span>' : `<span class="tg">${esc(m.mood || '在线')}</span>`}</div>
            <div class="hint" style="font-family:var(--mn);font-size:9.5px;margin-top:2px;">ID: ${esc(m.handle || '')}</div>
          </div>
        </div>
        ${m.persona ? `<div class="pm-sn">${esc(m.persona)}</div>` : ''}
      </div>
    `).join('');
    pd.querySelectorAll('[data-mp]').forEach(c => c.onclick = () => { edId = c.dataset.mp; render(); });
  }

  window.openPinkMe = () => { ensure().classList.add('open'); edId = null; render(); };
  window.__PINK_HOME__?.mountApp({ id: 'me', label: 'ME', svg: APP_SVG, cls: 'pink-me-tile', onOpen: window.openPinkMe });
})();
