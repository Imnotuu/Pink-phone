(() => {
  'use strict';
  if (window.__PINK_MEMORIAL_LOADED__) return;
  window.__PINK_MEMORIAL_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
#pink-memorial{position:absolute;inset:0;z-index:58;display:none;flex-direction:column;overflow:hidden;
  background:rgba(var(--ui-rgb),max(.32,calc(var(--ga) - .12)));
  backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);-webkit-backdrop-filter:blur(calc(var(--gb) + 10px)) saturate(128%);color:var(--ink);}
#pink-memorial.open{display:flex;}
.mm2-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:4px;border-radius:14px;flex-shrink:0;}
.mm2-seg button{border:0;background:transparent;padding:7px 0;border-radius:10px;font-size:11.5px;font-weight:600;color:var(--m);cursor:pointer;font-family:inherit;}
.mm2-seg button.on{background:var(--dk);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);}
.mm2-hero{border-radius:20px;padding:15px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;}
.mm2-num{font-family:var(--mn);font-size:36px;font-weight:300;line-height:1;letter-spacing:-1px;}
.mm2-tx{font-family:var(--sf);font-size:13px;line-height:1.65;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;}
.is-ed .pink-memorial-tile{cursor:grab;touch-action:none;}.is-ed .pink-memorial-tile.dragging{opacity:.28;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/><path d="M12 10.5v3M10.5 12h3" stroke-width="1.2"/></svg>`;

  let el = null, tab = 'days', busy = false;
  const diffDays = (target, base) => Math.floor((new Date(target + 'T00:00:00') - new Date(base + 'T00:00:00')) / 864e5);

  function ensureData(st, p) {
    if (!Array.isArray(st.specialDays)) st.specialDays = [];
    if (!Array.isArray(st.careNotes)) st.careNotes = [];
    if (!st.period) st.period = { lastStart: '', cycleDays: 28, durationDays: 5, shareWithChar: true };
    if (!st.exams) st.exams = { cet4: '', topik: '' };
    if (!st.annivDate) st.annivDate = p.td();
  }

  /* 将经期与启用的叮嘱/特殊日子无声注入该角色的聊天/小说系统提示（不污染「记忆」软件） */
  function buildMemorialContext(charId) {
    const p = P(); if (!p || !charId) return '';
    const st = p.getSt(); ensureData(st, p);
    const today = p.td(), lines = [];
    const annivDays = Math.max(1, -diffDays(st.annivDate, today) + 1);
    lines.push(`在一起第 ${annivDays} 天（纪念日 ${st.annivDate}）`);
    if (st.exams.cet4) { const d = diffDays(st.exams.cet4, today); if (d >= 0) lines.push(`距四级考试还有 ${d} 天`); }
    if (st.exams.topik) { const d = diffDays(st.exams.topik, today); if (d >= 0) lines.push(`距 TOPIK 还有 ${d} 天`); }
    st.specialDays.forEach(s => {
      const d = diffDays(s.date, today);
      lines.push(`${s.name}（${s.date}，${d >= 0 ? `还有 ${d} 天` : `已过 ${-d} 天`}）`);
    });
    if (st.period.shareWithChar && st.period.lastStart) {
      const dayOf = -diffDays(st.period.lastStart, today) + 1;
      const cyc = +st.period.cycleDays || 28, dur = +st.period.durationDays || 5;
      const np = new Date(st.period.lastStart + 'T00:00:00'); np.setDate(np.getDate() + cyc);
      const nextIso = np.toISOString().slice(0, 10), toNext = diffDays(nextIso, today);
      if (dayOf >= 1 && dayOf <= dur) lines.push(`她目前处于经期第 ${dayOf} 天，需温柔多照顾她（注意少冰少辣、提醒热敷休息）`);
      else if (toNext >= 0 && toNext <= 4) lines.push(`距离她下次经期预计还有 ${toNext} 天，可温和提醒注意保暖与饮食`);
      else lines.push(`上次经期 ${st.period.lastStart}，周期约 ${cyc} 天`);
    }
    const notes = st.careNotes.filter(n => n.charId === charId && n.inject !== false).slice(0, 6);
    if (notes.length) lines.push('你写在「纪念」里的备忘叮嘱：\n' + notes.map(n => `- [${n.cat}] ${n.text}`).join('\n'));
    return lines.length ? `\n\n【纪念与关怀】\n${lines.join('\n')}` : '';
  }

  /* 轻巧注入 fetch 请求体，使线上微聊与线下小说都能读取「纪念」里的新增注意事项与姨妈期 */
  if (!window.__PINK_MEMORIAL_FETCH_HOOKED__) {
    window.__PINK_MEMORIAL_FETCH_HOOKED__ = true;
    const origFetch = window.fetch;
    window.fetch = function (input, init) {
      try {
        const url = typeof input === 'string' ? input : (input?.url || '');
        if (url.includes('/chat/completions') && init && typeof init.body === 'string' && !init.headers?.['X-Pink-Skip-Mem']) {
          const obj = JSON.parse(init.body);
          const sys = obj?.messages?.[0];
          if (sys?.role === 'system' && typeof sys.content === 'string') {
            const m = sys.content.match(/【角色】([^\n\r]+)/);
            const p = P();
            if (m && p) {
              const name = m[1].trim();
              const st = p.getSt();
              const ch = (st.characters || []).find(x => x.name === name) || p.gCh();
              const ctx = ch ? buildMemorialContext(ch.id) : '';
              if (ctx && !sys.content.includes('【纪念与关怀】')) {
                sys.content += ctx;
                init = { ...init, body: JSON.stringify(obj) };
              }
            }
          }
        }
      } catch (_) {}
      return origFetch.call(this, input, init);
    };
  }

  /* 根据线上微聊 + 线下小说剧情，让指定角色生成「纪念」叮嘱 */
  async function generateCareFromPlot(charId, topic) {
    const p = P(); if (!p || busy) return;
    const st = p.getSt(), c = p.gCh(charId); if (!c) return;
    ensureData(st, p);
    busy = true; p.toast(`请 ${c.name} 结合剧情思考中…`, 3200); render();
    try {
      const me = p.gPr(c);
      const wxRec = (p.gCL(c.id) || []).slice(-10).map(m => `${m.role === 'user' ? me.name : c.name}：${m.content || ''}`).join('\n');
      const olRec = (p.gOL(c.id) || []).slice(-6).map(m => `${m.role === 'user' ? me.name : c.name}：${m.content || ''}`).join('\n');
      const memCtx = buildMemorialContext(c.id);
      const prompt = [
        `你现在就是「${c.name}」。请根据你的人设、你们最近的线上聊天和线下剧情，为对方（「${me.name}」）写一条放进「纪念」App 里的备忘叮嘱或注意事项。`,
        `【主题方向】${topic || '自动结合近期剧情与对方状态'}`,
        `【你的人设】${c.persona || ''}${c.style ? `\n说话风格：${c.style}` : ''}`,
        memCtx,
        wxRec ? `【最近线上微聊】\n${wxRec}` : '',
        olRec ? `【最近线下剧情】\n${olRec}` : '',
        '要求：第一行只写一个简短分类标签（如：经期注意 / 特殊约定 / 复习叮嘱 / 贴心备忘），换行后写正文（50~110字，用第一人称口吻，自然带出刚才剧情或聊天里的真实细节，不要空泛说教，不要用 emoji）。'
      ].filter(Boolean).join('\n\n');

      const raw = await p.llm([{ role: 'user', content: prompt }], { temperature: .85 });
      const lines = raw.split('\n').map(s => s.trim()).filter(Boolean);
      const cat = (lines[0] || '贴心叮嘱').replace(/^[【\[]|[】\]]$/g, '').slice(0, 12);
      const text = (lines.slice(1).join('\n') || raw).trim();
      st.careNotes.unshift({ id: p.uid('cn'), charId: c.id, cat, text, date: p.td(), inject: true });
      p.save(); p.toast(`${c.name} 已写入「纪念」`);
    } catch (e) {
      p.toast(e.message || '生成失败');
    } finally {
      busy = false; render();
    }
  }

  const ensure = () => {
    if (el) return el;
    el = document.createElement('div'); el.id = 'pink-memorial';
    el.innerHTML = `
      <div class="top gh">
        <button type="button" class="btn sq" id="mm2-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t">纪念</div><span class="top-s">重要日子 · 经期 · TA 的剧情叮嘱</span></div>
        <button type="button" class="btn sm dk" id="mm2-add">+ 记录</button>
      </div>
      <div class="scy"><div class="pad" id="mm2-pd"></div></div>
    `;
    (document.getElementById('ph') || document.body).appendChild(el);
    el.querySelector('#mm2-bk').onclick = () => el.classList.remove('open');
    el.querySelector('#mm2-add').onclick = openAddModal;
    return el;
  };

  function openAddModal() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc; ensureData(st, p);
    p.oM('记入「纪念」', `
      <div class="mm2-seg gh" style="grid-template-columns:1fr 1fr;margin-bottom:10px;">
        <button type="button" class="on" id="mm2-ad">特殊日子</button>
        <button type="button" id="mm2-ac">角色注意事项</button>
      </div>
      <div id="mm2-ab"></div>
    `);
    const bd = document.getElementById('mm2-ab'), bD = document.getElementById('mm2-ad'), bC = document.getElementById('mm2-ac');
    const showD = () => {
      bD.classList.add('on'); bC.classList.remove('on');
      bd.innerHTML = `<div class="fld"><label class="lbl">名称</label><input class="inp" id="mm2-dn" placeholder="例如：百天纪念 / 生日"/></div><div class="fld"><label class="lbl">日期</label><input type="date" class="inp" id="mm2-dd" value="${p.td()}"/></div><button type="button" class="btn dk" style="width:100%;" id="mm2-dok">保存日子</button>`;
      document.getElementById('mm2-dok').onclick = () => {
        const name = document.getElementById('mm2-dn').value.trim(), date = document.getElementById('mm2-dd').value || p.td();
        if (!name) return p.toast('先写个名称吧');
        st.specialDays.push({ id: p.uid('sd'), name, date }); p.save(); p.cM(); tab = 'days'; render();
      };
    };
    const showC = () => {
      bC.classList.add('on'); bD.classList.remove('on');
      bd.innerHTML = `
        <div class="fld"><label class="lbl">角色</label><select class="inp" id="mm2-cw">${st.characters.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
        <div class="fld"><label class="lbl">分类</label><input class="inp" id="mm2-cc" value="注意事项" placeholder="姨妈期注意 / 特殊约定"/></div>
        <div class="fld"><label class="lbl">内容（也可以直接点下面让 TA 根据剧情写）</label><textarea class="inp" id="mm2-ct" placeholder="写下想记住的叮嘱或约定…"></textarea></div>
        <div class="btns"><button type="button" class="btn" id="mm2-cai">根据剧情生成</button><button type="button" class="btn dk" id="mm2-cok">手动保存</button></div>
      `;
      document.getElementById('mm2-cai').onclick = () => {
        const cid = document.getElementById('mm2-cw').value, cat = document.getElementById('mm2-cc').value.trim();
        p.cM(); tab = 'care'; generateCareFromPlot(cid, cat);
      };
      document.getElementById('mm2-cok').onclick = () => {
        const cid = document.getElementById('mm2-cw').value, cat = document.getElementById('mm2-cc').value.trim() || '备忘', text = document.getElementById('mm2-ct').value.trim();
        if (!text) return p.toast('先写点内容吧');
        st.careNotes.unshift({ id: p.uid('cn'), charId: cid, cat, text, date: p.td(), inject: true });
        p.save(); p.cM(); tab = 'care'; render();
      };
    };
    bD.onclick = showD; bC.onclick = showC; showD();
  }

  function render() {
    const p = P(); if (!p || !el) return;
    const st = p.getSt(), esc = p.esc; ensureData(st, p);
    const today = p.td(), pd = el.querySelector('#mm2-pd');

    let body = '';
    if (tab === 'days') {
      const annivDays = Math.max(1, -diffDays(st.annivDate, today) + 1);
      const examRow = (label, dt) => {
        if (!dt) return '';
        const df = diffDays(dt, today);
        return `<div class="card gl row"><div><b style="font-size:13px;">${label}</b><div class="hint" style="font-family:var(--mn);font-size:9.5px;margin-top:2px;">${dt}</div></div><span class="tg dk">${df >= 0 ? `还有 ${df} 天` : `已过 ${-df} 天`}</span></div>`;
      };
      body = `
        <div class="mm2-hero gl">
          <div><div class="hint" style="font-size:10px;">在一起纪念日</div><div style="font-family:var(--mn);font-size:10.5px;margin-top:2px;">${esc(st.annivDate)}</div></div>
          <div style="text-align:right;"><span class="mm2-num">${annivDays}</span><span class="hint" style="margin-left:3px;">天</span></div>
        </div>
        ${examRow('CET-4 四级考试', st.exams.cet4)}
        ${examRow('TOPIK 考试', st.exams.topik)}
        ${st.specialDays.map(s => {
          const df = diffDays(s.date, today);
          return `<div class="card gl row"><div><b style="font-size:13px;">${esc(s.name)}</b><div class="hint" style="font-family:var(--mn);font-size:9.5px;margin-top:2px;">${esc(s.date)}</div></div><div style="display:flex;align-items:center;gap:6px;"><span class="tg dk">${df >= 0 ? `还有 ${df} 天` : `已过 ${-df} 天`}</span><button type="button" class="btn sm dg" data-sd="${esc(s.id)}">删</button></div></div>`;
        }).join('')}
        <div class="card gl">
          <div class="lbl">默认重要日期（同步桌面倒数卡片）</div>
          <div class="fld"><label class="lbl">在一起纪念日</label><input type="date" class="inp" id="mm2-an" value="${esc(st.annivDate)}"/></div>
          <div class="t2" style="margin-bottom:9px;">
            <div><label class="lbl">CET-4</label><input type="date" class="inp" id="mm2-cet" value="${esc(st.exams.cet4 || '')}"/></div>
            <div><label class="lbl">TOPIK</label><input type="date" class="inp" id="mm2-top" value="${esc(st.exams.topik || '')}"/></div>
          </div>
          <button type="button" class="btn dk" style="width:100%;" id="mm2-dsv">保存日期</button>
        </div>
      `;
    } else if (tab === 'period') {
      let statusTxt = '先填一次经期开始日期';
      if (st.period.lastStart) {
        const dayOf = -diffDays(st.period.lastStart, today) + 1;
        const cyc = +st.period.cycleDays || 28, dur = +st.period.durationDays || 5;
        const np = new Date(st.period.lastStart + 'T00:00:00'); np.setDate(np.getDate() + cyc);
        const nextIso = np.toISOString().slice(0, 10), toNext = diffDays(nextIso, today);
        statusTxt = (dayOf >= 1 && dayOf <= dur)
          ? `经期第 ${dayOf} 天 · 记得多喝温水休息`
          : (toNext >= 0 ? `距离下次预计还有 ${toNext} 天（${nextIso}）` : `已超出预计 ${-toNext} 天，记得更新开始日期`);
      }
      body = `
        <div class="card gl"><b style="font-size:13.5px;">${statusTxt}</b></div>
        <div class="card gl">
          <div class="lbl">经期参数</div>
          <div class="fld"><label class="lbl">最近一次开始日期</label><input type="date" class="inp" id="mm2-ps" value="${esc(st.period.lastStart || '')}"/></div>
          <div class="t2" style="margin-bottom:9px;">
            <div><label class="lbl">周期(天)</label><input type="number" class="inp" id="mm2-pc" value="${st.period.cycleDays || 28}"/></div>
            <div><label class="lbl">持续(天)</label><input type="number" class="inp" id="mm2-pd2" value="${st.period.durationDays || 5}"/></div>
          </div>
          <div class="swr"><span>允许角色读取经期并在对话里关心</span><button type="button" class="sw ${st.period.shareWithChar ? 'on' : ''}" id="mm2-psh"></button></div>
          <button type="button" class="btn dk" style="width:100%;margin-top:6px;" id="mm2-psv">保存经期记录</button>
        </div>
      `;
    } else {
      body = `
        <div class="card gl">
          <div class="lbl">请角色根据近期剧情写一条（会读取微聊 + 线下剧情）</div>
          <div class="t2" style="margin-bottom:8px;">
            <select class="inp" id="mm2-gch">${st.characters.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select>
            <select class="inp" id="mm2-gtp">
              <option value="自动结合最近剧情">结合最近剧情</option>
              <option value="姨妈期注意事项与关心">经期注意事项</option>
              <option value="特殊日子约定">特殊日子约定</option>
              <option value="学习或生活日常叮嘱">贴心备忘叮嘱</option>
            </select>
          </div>
          <button type="button" class="btn dk" style="width:100%;" id="mm2-goai" ${busy ? 'disabled' : ''}>${busy ? '正在结合剧情写入…' : '结合剧情生成一条'}</button>
        </div>
        ${st.careNotes.map(n => {
          const ch = st.characters.find(x => x.id === n.charId);
          return `<div class="card gl">
            <div class="row" style="margin-bottom:6px;">
              <div style="display:flex;gap:5px;align-items:center;">
                <span class="tg dk">${esc(ch ? ch.name : 'TA')}</span>
                <span class="tg">${esc(n.cat || '叮嘱')}</span>
                <span class="hint" style="font-family:var(--mn);font-size:9px;">${esc(n.date || '')}</span>
              </div>
              <button type="button" class="sw ${n.inject !== false ? 'on' : ''}" data-cnt="${esc(n.id)}" title="注入后续对话" style="transform:scale(.76);"></button>
            </div>
            <div class="mm2-tx">${esc(n.text)}</div>
            <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:7px;">
              <button type="button" class="btn sm" data-cne="${esc(n.id)}">编辑</button>
              <button type="button" class="btn sm dg" data-cnd="${esc(n.id)}">删</button>
            </div>
          </div>`;
        }).join('') || '<div class="empty">还没有记录<br/>点上方按钮让 TA 根据近期剧情写一条，或右上角「+ 记录」自己写</div>'}
      `;
    }

    pd.innerHTML = `
      <div class="mm2-seg gh">
        <button type="button" class="${tab === 'days' ? 'on' : ''}" data-mt="days">特殊日子</button>
        <button type="button" class="${tab === 'period' ? 'on' : ''}" data-mt="period">经期关怀</button>
        <button type="button" class="${tab === 'care' ? 'on' : ''}" data-mt="care">TA 的叮嘱</button>
      </div>
      ${body}
    `;

    pd.querySelectorAll('[data-mt]').forEach(b => b.onclick = () => { tab = b.dataset.mt; render(); });
    pd.querySelectorAll('[data-sd]').forEach(b => b.onclick = () => { st.specialDays = st.specialDays.filter(x => x.id !== b.dataset.sd); p.save(); render(); });
    if (pd.querySelector('#mm2-dsv')) pd.querySelector('#mm2-dsv').onclick = () => {
      st.annivDate = pd.querySelector('#mm2-an').value || p.td();
      st.exams = { cet4: pd.querySelector('#mm2-cet').value, topik: pd.querySelector('#mm2-top').value };
      p.save(); p.rHome(); render(); p.toast('已保存并同步桌面');
    };
    if (pd.querySelector('#mm2-psh')) pd.querySelector('#mm2-psh').onclick = e => { e.currentTarget.classList.toggle('on'); };
    if (pd.querySelector('#mm2-psv')) pd.querySelector('#mm2-psv').onclick = () => {
      Object.assign(st.period, {
        lastStart: pd.querySelector('#mm2-ps').value,
        cycleDays: +pd.querySelector('#mm2-pc').value || 28,
        durationDays: +pd.querySelector('#mm2-pd2').value || 5,
        shareWithChar: pd.querySelector('#mm2-psh').classList.contains('on')
      });
      p.save(); render(); p.toast('经期记录已保存');
    };
    if (pd.querySelector('#mm2-goai')) pd.querySelector('#mm2-goai').onclick = () => {
      generateCareFromPlot(pd.querySelector('#mm2-gch').value, pd.querySelector('#mm2-gtp').value);
    };
    pd.querySelectorAll('[data-cnt]').forEach(s => s.onclick = () => {
      const n = st.careNotes.find(x => x.id === s.dataset.cnt); if (n) { n.inject = n.inject === false; p.save(); render(); }
    });
    pd.querySelectorAll('[data-cnd]').forEach(b => b.onclick = () => {
      st.careNotes = st.careNotes.filter(x => x.id !== b.dataset.cnd); p.save(); render();
    });
    pd.querySelectorAll('[data-cne]').forEach(b => b.onclick = () => {
      const n = st.careNotes.find(x => x.id === b.dataset.cne); if (!n) return;
      p.ask('修改叮嘱内容', '', n.text, v => { n.text = v; p.save(); render(); });
    });
  }

  window.openPinkMemorial = () => { ensure().classList.add('open'); render(); };
  window.__PINK_HOME__?.mountApp({ id: 'memorial', label: '纪念', svg: APP_SVG, cls: 'pink-memorial-tile', onOpen: window.openPinkMemorial });
})();
