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
.mm3-row{border-radius:18px;padding:12px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;min-width:0;transition:transform .12s;}
.mm3-row:active{transform:scale(.985);}
.mm3-tt{font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.mm3-sub{font-family:var(--mn);font-size:9.5px;color:var(--m);margin-top:3px;display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.mm3-badge{display:flex;align-items:baseline;gap:3px;flex-shrink:0;padding:6px 11px;border-radius:12px;background:var(--dk);color:#fff;}
.mm3-badge.past{background:rgba(58,58,64,.82);}
.mm3-badge b{font-family:var(--mn);font-size:21px;font-weight:500;line-height:1;}
.mm3-badge span{font-size:9.5px;opacity:.9;}

/* 仿 Days Matter 照片底图大数字倒数卡片（黑白灰毛玻璃审美） */
.mm3-hero{position:relative;width:100%;aspect-ratio:1 / .92;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.92);box-shadow:0 14px 36px rgba(0,0,0,.1);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:20px 18px 18px;text-align:center;color:#fff;background-size:cover;background-position:center;background-color:#3a3a40;background-image:linear-gradient(155deg,#5a5b62 0%,#35353a 55%,#222225 100%);}
.mm3-hero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,20,24,.28) 0%,rgba(20,20,24,.12) 48%,rgba(20,20,24,.4) 100%);pointer-events:none;}
.mm3-hero>*{position:relative;z-index:1;}
.mm3-htop{font-size:15.5px;font-weight:600;letter-spacing:.04em;text-shadow:0 2px 10px rgba(0,0,0,.35);}
.mm3-hnum{font-family:var(--mn);font-size:96px;font-weight:700;line-height:.95;letter-spacing:-3px;color:rgba(255,255,255,.88);text-shadow:0 6px 24px rgba(0,0,0,.22);user-select:none;}
.mm3-hbot{font-family:var(--mn);font-size:11px;letter-spacing:.06em;opacity:.92;text-shadow:0 2px 8px rgba(0,0,0,.35);}
.mm3-acts{display:flex;align-items:center;justify-content:center;gap:8px;padding:2px 0;flex-wrap:wrap;}
.mm3-ci{width:36px;height:36px;padding:0;border-radius:50%;}
.mm3-tx{font-family:var(--sf);font-size:13px;line-height:1.68;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;}
.is-ed .pink-memorial-tile{cursor:grab;touch-action:none;}.is-ed .pink-memorial-tile.dragging{opacity:.28;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  const APP_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/><path d="M12 10.5v3M10.5 12h3" stroke-width="1.2"/></svg>`;
  const IC_IMG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5-8 8"/></svg>`;
  const IC_PEN = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`;
  const WKS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  let el = null, catFilter = 'all', openId = null, busy = false;
  const diffDays = (target, base) => Math.floor((new Date(target + 'T00:00:00') - new Date(base + 'T00:00:00')) / 864e5);

  function nextPeriodDate(pr) {
    if (!pr?.lastStart) return '';
    const d = new Date(pr.lastStart + 'T00:00:00');
    d.setDate(d.getDate() + (+pr.cycleDays || 28));
    return d.toISOString().slice(0, 10);
  }

  function ensureItems() {
    const p = P(); if (!p) return [];
    const st = p.getSt(), chId = st.currentCharId || st.characters?.[0]?.id || '';
    if (!st.period) st.period = { lastStart: '', cycleDays: 28, durationDays: 5, shareWithChar: true };
    if (!st.exams) st.exams = { cet4: '', topik: '' };
    if (!st.annivDate) st.annivDate = p.td();

    if (!Array.isArray(st.memorialItems)) {
      st.memorialItems = [
        { id: 'mm_anniv', sysKey: 'anniv', cat: '日子', title: `和 ${(p.gCh(chId)?.name || 'TA')} 已经第`, date: st.annivDate, charId: chId, bg: '', note: '', inject: true }
      ];
      if (st.exams.cet4) st.memorialItems.push({ id: 'mm_cet4', sysKey: 'cet4', cat: '考试', title: '距离 CET-4 四级考试', date: st.exams.cet4, charId: chId, bg: '', note: '', inject: true });
      if (st.exams.topik) st.memorialItems.push({ id: 'mm_topik', sysKey: 'topik', cat: '考试', title: '距离 TOPIK 考试', date: st.exams.topik, charId: chId, bg: '', note: '', inject: true });
      if (st.period.lastStart) st.memorialItems.push({ id: 'mm_period', sysKey: 'period', cat: '经期', title: '距离 下次经期预计', date: nextPeriodDate(st.period), charId: chId, bg: '', note: '', inject: true });
      // 迁移之前可能存在 careNotes 里的旧记录
      if (Array.isArray(st.careNotes)) {
        st.careNotes.forEach(c => st.memorialItems.push({
          id: c.id || p.uid('mm'), cat: c.cat || '日子', title: c.cat || '特殊约定',
          date: c.date || p.td(), charId: c.charId || chId, bg: '', note: c.text || '', inject: c.inject !== false
        }));
      }
      p.save();
    } else {
      // 保持 sysKey 与全局日期同步
      st.memorialItems.forEach(it => {
        if (it.sysKey === 'anniv') it.date = st.annivDate || it.date;
        if (it.sysKey === 'cet4' && st.exams.cet4) it.date = st.exams.cet4;
        if (it.sysKey === 'topik' && st.exams.topik) it.date = st.exams.topik;
        if (it.sysKey === 'period' && st.period.lastStart) it.date = nextPeriodDate(st.period);
      });
      if (!st.memorialItems.some(x => x.sysKey === 'period')) {
        st.memorialItems.push({ id: 'mm_period', sysKey: 'period', cat: '经期', title: '距离 下次经期预计', date: nextPeriodDate(st.period) || p.td(), charId: chId, bg: '', note: '', inject: true });
      }
    }
    return st.memorialItems;
  }

  /* 注入该角色的系统提示（与「记忆」软件完全隔离） */
  function buildMemorialContext(charId) {
    const p = P(); if (!p || !charId) return '';
    const st = p.getSt(), items = ensureItems(), today = p.td(), ls = [];
    items.filter(x => x.inject !== false && (x.charId === charId || x.sysKey)).forEach(x => {
      if (!x.date) return;
      const df = diffDays(x.date, today);
      const dayTxt = df < 0 ? `已第 ${-df + 1} 天` : `还有 ${df} 天`;
      ls.push(`- ${x.title}（${x.date}，${dayTxt}）${x.note && x.charId === charId ? `｜叮嘱：${x.note}` : ''}`);
    });
    if (st.period.shareWithChar && st.period.lastStart) {
      const dayOf = -diffDays(st.period.lastStart, today) + 1;
      const cyc = +st.period.cycleDays || 28, dur = +st.period.durationDays || 5;
      const toNext = diffDays(nextPeriodDate(st.period), today);
      if (dayOf >= 1 && dayOf <= dur) ls.push(`- 经期关怀：今天是她经期第 ${dayOf} 天，温柔提醒保暖忌冰辣`);
      else if (toNext >= 0 && toNext <= 4) ls.push(`- 经期关怀：预计还有 ${toNext} 天来经期，可提前叮嘱照顾好身体`);
    }
    return ls.length ? `\n\n【纪念与注意事项】\n${ls.join('\n')}` : '';
  }

  if (!window.__PINK_MEMORIAL_FETCH_HOOKED__) {
    window.__PINK_MEMORIAL_FETCH_HOOKED__ = true;
    const origFetch = window.fetch;
    window.fetch = function (input, init) {
      try {
        const url = typeof input === 'string' ? input : (input?.url || '');
        if (url.includes('/chat/completions') && init && typeof init.body === 'string') {
          const obj = JSON.parse(init.body), sys = obj?.messages?.[0];
          if (sys?.role === 'system' && typeof sys.content === 'string' && !sys.content.includes('【纪念与注意事项】')) {
            const m = sys.content.match(/【角色】([^\n\r]+)/), p = P();
            if (m && p) {
              const ch = (p.getSt().characters || []).find(x => x.name === m[1].trim()) || p.gCh();
              const ctx = ch ? buildMemorialContext(ch.id) : '';
              if (ctx) { sys.content += ctx; init = { ...init, body: JSON.stringify(obj) }; }
            }
          }
        }
      } catch (_) {}
      return origFetch.call(this, input, init);
    };
  }

  /* 根据线上微聊 + 线下小说剧情，由指定角色生成这条纪念卡片的注意事项 */
  async function generateNoteFromPlot(item) {
    const p = P(); if (!p || !item || busy) return;
    const st = p.getSt(), c = st.characters.find(x => x.id === item.charId) || p.gCh();
    if (!c) return;
    busy = true; p.toast(`请 ${c.name} 结合剧情思考中…`, 3200); render();
    try {
      const me = p.gPr(c);
      const wxRec = (p.gCL(c.id) || []).slice(-10).map(m => `${m.role === 'user' ? me.name : c.name}：${m.content || ''}`).join('\n');
      const olRec = (p.gOL(c.id) || []).slice(-6).map(m => `${m.role === 'user' ? me.name : c.name}：${m.content || ''}`).join('\n');
      const prompt = [
        `你现在就是「${c.name}」。请结合你的人设、你们最近的微聊和线下剧情，为对方（「${me.name}」）写一段放进纪念卡片「${item.title}」（日期：${item.date}，分类：${item.cat}）里的贴心叮嘱或注意事项。`,
        `【你的人设】${c.persona || ''}${c.style ? `\n说话风格：${c.style}` : ''}`,
        wxRec ? `【最近微聊】\n${wxRec}` : '',
        olRec ? `【最近线下剧情】\n${olRec}` : '',
        '要求：60~120字，第一人称自然口吻，结合刚才剧情或当前日子/经期/考试的真实细节写出注意事项与约定，不要用 emoji。'
      ].filter(Boolean).join('\n\n');
      item.note = (await p.llm([{ role: 'user', content: prompt }], { temperature: .85 })).trim();
      p.save(); p.toast(`${c.name} 已写好这条叮嘱`);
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
        <button type="button" class="btn sq" id="mm3-bk">&#9664;&#xFE0E;</button>
        <div class="top-tw"><div class="top-t" id="mm3-tt">纪念</div><span class="top-s" id="mm3-sb">点一条看照片底图大卡片</span></div>
        <button type="button" class="btn sm dk" id="mm3-add">+ 纪念</button>
      </div>
      <div class="fbar" id="mm3-bar"></div>
      <div class="scy"><div class="pad" id="mm3-pd"></div></div>
    `;
    (document.getElementById('ph') || document.body).appendChild(el);
    el.querySelector('#mm3-bk').onclick = () => {
      if (openId) { openId = null; render(); } else el.classList.remove('open');
    };
    el.querySelector('#mm3-add').onclick = openNewModal;
    return el;
  };

  function openNewModal() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc; ensureItems();
    p.oM('新建纪念卡片', `
      <div class="fld"><label class="lbl">标题</label><input class="inp" id="mm3-nt" placeholder="例如：和 TA 已经第 / 考研倒计时"/></div>
      <div class="fld"><label class="lbl">日期（起始日或目标日）</label><input type="date" class="inp" id="mm3-nd" value="${p.td()}"/></div>
      <div class="t2" style="margin-bottom:9px;">
        <div><label class="lbl">分类</label><select class="inp" id="mm3-nc"><option>日子</option><option>经期</option><option>考试</option></select></div>
        <div><label class="lbl">关联角色</label><select class="inp" id="mm3-nw">${st.characters.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
      </div>
      <div class="fld"><label class="lbl">注意事项 / 约定（可留空后由剧情生成）</label><textarea class="inp" id="mm3-nn" placeholder="写下想记住的话…"></textarea></div>
      <button type="button" class="btn dk" style="width:100%;" id="mm3-nok">保存</button>
    `);
    document.getElementById('mm3-nok').onclick = () => {
      const title = document.getElementById('mm3-nt').value.trim(); if (!title) return p.toast('先写个标题吧');
      const ni = {
        id: p.uid('mm'), cat: document.getElementById('mm3-nc').value, title,
        date: document.getElementById('mm3-nd').value || p.td(),
        charId: document.getElementById('mm3-nw').value, bg: '',
        note: document.getElementById('mm3-nn').value.trim(), inject: true
      };
      st.memorialItems.unshift(ni); p.save(); p.cM(); openId = ni.id; render();
    };
  }

  function openEditModal(item) {
    const p = P(); if (!p || !item) return;
    const st = p.getSt(), esc = p.esc, isPr = item.sysKey === 'period';
    p.oM('编辑纪念卡片', `
      <div class="fld"><label class="lbl">标题</label><input class="inp" id="mm3-et" value="${esc(item.title)}"/></div>
      ${isPr ? `
        <div class="fld"><label class="lbl">上次经期开始日期</label><input type="date" class="inp" id="mm3-ps" value="${esc(st.period.lastStart || '')}"/></div>
        <div class="t2" style="margin-bottom:8px;">
          <div><label class="lbl">周期(天)</label><input type="number" class="inp" id="mm3-pc" value="${st.period.cycleDays || 28}"/></div>
          <div><label class="lbl">持续(天)</label><input type="number" class="inp" id="mm3-pd2" value="${st.period.durationDays || 5}"/></div>
        </div>
        <div class="swr"><span>允许角色读取经期</span><button type="button" class="sw ${st.period.shareWithChar ? 'on' : ''}" id="mm3-psh"></button></div>
      ` : `<div class="fld"><label class="lbl">日期</label><input type="date" class="inp" id="mm3-ed" value="${esc(item.date)}"/></div>`}
      <div class="fld"><label class="lbl">关联角色</label><select class="inp" id="mm3-ew">${st.characters.map(c => `<option value="${esc(c.id)}" ${c.id === item.charId ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div class="fld"><label class="lbl">注意事项 / 叮嘱</label><textarea class="inp" id="mm3-en">${esc(item.note || '')}</textarea></div>
      <div class="btns">
        ${item.bg ? '<button type="button" class="btn" id="mm3-cbg">清底图</button>' : ''}
        ${!item.sysKey ? '<button type="button" class="btn dg" id="mm3-del">删除</button>' : ''}
        <button type="button" class="btn dk" id="mm3-eok">保存</button>
      </div>
    `);
    if (isPr) document.getElementById('mm3-psh').onclick = e => e.currentTarget.classList.toggle('on');
    const cbg = document.getElementById('mm3-cbg'); if (cbg) cbg.onclick = () => { item.bg = ''; p.save(); p.cM(); render(); };
    const dl = document.getElementById('mm3-del'); if (dl) dl.onclick = () => {
      st.memorialItems = st.memorialItems.filter(x => x.id !== item.id); openId = null; p.save(); p.cM(); render();
    };
    document.getElementById('mm3-eok').onclick = () => {
      item.title = document.getElementById('mm3-et').value.trim() || item.title;
      item.charId = document.getElementById('mm3-ew').value;
      item.note = document.getElementById('mm3-en').value.trim();
      if (isPr) {
        st.period.lastStart = document.getElementById('mm3-ps').value;
        st.period.cycleDays = +document.getElementById('mm3-pc').value || 28;
        st.period.durationDays = +document.getElementById('mm3-pd2').value || 5;
        st.period.shareWithChar = document.getElementById('mm3-psh').classList.contains('on');
        item.date = nextPeriodDate(st.period) || item.date;
      } else {
        item.date = document.getElementById('mm3-ed').value || item.date;
        if (item.sysKey === 'anniv') st.annivDate = item.date;
        if (item.sysKey === 'cet4') st.exams.cet4 = item.date;
        if (item.sysKey === 'topik') st.exams.topik = item.date;
      }
      p.save(); p.rHome(); p.cM(); render(); p.toast('已保存');
    };
  }

  function render() {
    const p = P(); if (!p || !el) return;
    const st = p.getSt(), esc = p.esc, items = ensureItems(), today = p.td();
    const tt = el.querySelector('#mm3-tt'), sb = el.querySelector('#mm3-sb'), bar = el.querySelector('#mm3-bar'), pd = el.querySelector('#mm3-pd');

    if (openId) {
      const it = items.find(x => x.id === openId);
      if (!it) { openId = null; return render(); }
      bar.style.display = 'none';
      tt.textContent = '纪念详情';
      sb.textContent = `${it.cat} · 可换卡片底图`;

      const dtStr = it.date || today;
      const d = new Date(dtStr + 'T12:00:00'), df = diffDays(dtStr, today), isPast = df < 0, num = isPast ? (-df + 1) : df;
      const ch = st.characters.find(x => x.id === it.charId) || p.gCh();
      const bgStyle = it.bg ? `background-image:url(${esc(it.bg)});` : '';

      pd.innerHTML = `
        <div class="mm3-hero" style="${bgStyle}">
          <div class="mm3-htop">${esc(it.title)}</div>
          <div class="mm3-hnum">${num}</div>
          <div class="mm3-hbot">${isPast ? '起始日' : '目标日'}：${esc(dtStr)} ${WKS[d.getDay()]}</div>
        </div>
        <div class="mm3-acts">
          <button type="button" class="btn dk" id="mm3-cbg">${IC_IMG}<span>换卡片底图</span></button>
          <button type="button" class="btn mm3-ci" id="mm3-ced" title="编辑">${IC_PEN}</button>
          <button type="button" class="btn sm" id="mm3-cai" ${busy ? 'disabled' : ''}>${busy ? '思考中…' : '结合剧情写叮嘱'}</button>
        </div>
        <div class="card gl">
          <div class="row" style="margin-bottom:6px;">
            <div style="display:flex;gap:5px;align-items:center;">
              <span class="tg dk">${esc(ch ? ch.name : 'TA')}</span>
              <span class="tg">${esc(it.cat)}注意事项</span>
            </div>
            <button type="button" class="sw ${it.inject !== false ? 'on' : ''}" id="mm3-inj" title="注入后续对话" style="transform:scale(.78);"></button>
          </div>
          <div class="mm3-tx">${it.note ? esc(it.note) : '<span class="hint">点上方「结合剧情写叮嘱」，让 TA 结合最近微聊和线下剧情写下注意事项或约定；也可以点铅笔自己填写。</span>'}</div>
        </div>
      `;

      pd.querySelector('#mm3-cbg').onclick = () => p.pImg(820, u => { it.bg = u; p.save(); render(); p.toast('卡片底图已换'); });
      pd.querySelector('#mm3-ced').onclick = () => openEditModal(it);
      pd.querySelector('#mm3-cai').onclick = () => generateNoteFromPlot(it);
      pd.querySelector('#mm3-inj').onclick = e => { it.inject = it.inject === false; e.currentTarget.classList.toggle('on', it.inject); p.save(); };
      return;
    }

    bar.style.display = 'flex';
    tt.textContent = '纪念';
    sb.textContent = '平时为条形 · 点开看底图大卡片';
    bar.innerHTML = ['all', '日子', '经期', '考试'].map(k => `<button type="button" class="ft ${catFilter === k ? 'on' : ''}" data-mcf="${k}">${k === 'all' ? '全部' : k}</button>`).join('');
    bar.querySelectorAll('[data-mcf]').forEach(b => b.onclick = () => { catFilter = b.dataset.mcf; render(); });

    const list = items.filter(x => catFilter === 'all' || x.cat === catFilter);
    pd.innerHTML = list.map(it => {
      const dtStr = it.date || today, df = diffDays(dtStr, today), isPast = df < 0, num = isPast ? (-df + 1) : df;
      const ch = st.characters.find(x => x.id === it.charId);
      return `<div class="mm3-row gl" data-mmi="${esc(it.id)}">
        <div class="f1" style="min-width:0;">
          <div class="mm3-tt">${esc(it.title)}</div>
          <div class="mm3-sub"><span>${esc(dtStr)}</span><span class="tg">${esc(it.cat)}</span>${ch ? `<span class="tg">${esc(ch.name)}</span>` : ''}</div>
        </div>
        <div class="mm3-badge ${isPast ? 'past' : ''}">
          <span>${isPast ? '已过' : '还有'}</span><b>${num}</b><span>天</span>
        </div>
      </div>`;
    }).join('') || '<div class="empty">这个分类还没有记录<br/>点右上「+ 纪念」添加一个吧</div>';
    pd.querySelectorAll('[data-mmi]').forEach(el => el.onclick = () => { openId = el.dataset.mmi; render(); });
  }

  window.openPinkMemorial = () => { ensure().classList.add('open'); openId = null; render(); };
  window.__PINK_HOME__?.mountApp({ id: 'memorial', label: '纪念', svg: APP_SVG, cls: 'pink-memorial-tile', onOpen: window.openPinkMemorial });
})();
