(() => {
  'use strict';
  if (window.__PINK_WB_LOADED__) return;
  window.__PINK_WB_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.wb2-bacts{display:flex;gap:5px;flex-wrap:wrap;padding:2px 0 6px;border-bottom:1px dashed var(--sep);margin-bottom:2px;}
.wb2-bacts .btn{flex:1;min-width:56px;}
.wb2-eacts{display:flex;gap:6px;margin-top:8px;padding-top:7px;border-top:1px dashed var(--sep);justify-content:flex-end;}
.wb2-meta{display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;}
.wb2-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:3px;}
.wb2-seg button{border:1px solid rgba(30,30,32,.12);background:rgba(255,255,255,.65);color:var(--ink2);font-size:11.5px;font-weight:600;padding:7px 0;border-radius:11px;cursor:pointer;font-family:inherit;}
.wb2-seg button.on{background:var(--dk);color:#fff;border-color:transparent;}
.wb2-row2{display:grid;grid-template-columns:1fr 90px;gap:8px;}
.wb2-ktag{font-family:var(--mn);font-size:9px;color:var(--m);background:rgba(255,255,255,.7);border:1px solid rgba(30,30,32,.08);padding:1.5px 6px;border-radius:99px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.wb2-body-tx{font-size:12px;line-height:1.62;color:var(--ink2);white-space:pre-wrap;overflow-wrap:anywhere;}
#v-wb .wb-bh{min-width:0;}
#v-wb .wb-h{min-width:0;}
#v-wb .wb-t{min-width:0;}
#v-wb .top-s{display:block;}
`;
  const stEl = document.createElement('style');
  stEl.textContent = css;
  document.head.appendChild(stEl);

  const openBooks = new Set();
  const openEntries = new Set();
  let seeded = false;

  function ensureData(st) {
    if (!Array.isArray(st.wbBooks)) st.wbBooks = [];
    if (!Array.isArray(st.worldbook)) st.worldbook = [];
    st.wbBooks.forEach(b => { if (b.enabled === undefined) b.enabled = true; });
    if (!seeded && st.wbBooks.length === 1) {
      openBooks.add(st.wbBooks[0].id);
      seeded = true;
    }
  }

  function updateSub(st) {
    const sub = document.querySelector('#v-wb .top-s');
    if (!sub) return;
    const onCnt = st.worldbook.filter(w => w.enabled).length;
    sub.textContent = `${st.wbBooks.length} 本合集 · 启用 ${onCnt}/${st.worldbook.length} 条词条`;
  }

  function render() {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    ensureData(st);
    updateSub(st);

    const listEl = document.getElementById('wb-list');
    const qEl = document.getElementById('wb-q');
    if (!listEl) return;

    const q = (qEl?.value || '').trim().toLowerCase();
    const books = st.wbBooks;

    if (!books.length) {
      listEl.innerHTML = `<div class="empty">还没有任何世界书合集<br/>点上方「+ 新合集」或右上「导入」开始吧</div>`;
      return;
    }

    const html = books.map(bk => {
      const all = st.worldbook
        .filter(w => w.bookId === bk.id)
        .sort((a, b) => (+b.priority || 0) - (+a.priority || 0));
      const mt = q
        ? all.filter(w => `${bk.name} ${w.title} ${w.keywords || ''} ${w.content || ''}`.toLowerCase().includes(q))
        : all;
      if (q && !mt.length) return '';

      const isOpen = q ? true : openBooks.has(bk.id);
      const enCnt = all.filter(w => w.enabled).length;

      return `<div class="wb-bk gl ${isOpen ? 'open' : ''}" data-bk="${esc(bk.id)}">
        <div class="wb-bh" data-bkh="${esc(bk.id)}">
          <span style="flex-shrink:0;opacity:.72;">${isOpen ? '▾' : '▸'}</span>
          <span class="wb-bn">${esc(bk.name)}</span>
          <span class="tg">${enCnt}/${all.length}</span>
          <button type="button" class="sw ${bk.enabled !== false ? 'on' : ''}" data-bkt="${esc(bk.id)}" style="transform:scale(.8);"></button>
        </div>
        <div class="wb-es">
          <div class="wb2-bacts">
            <button type="button" class="btn sm dk" data-bka="${esc(bk.id)}">+ 加词条</button>
            <button type="button" class="btn sm" data-bkr="${esc(bk.id)}">改名</button>
            <button type="button" class="btn sm" data-bkx="${esc(bk.id)}">导出</button>
            <button type="button" class="btn sm dg" data-bkd="${esc(bk.id)}">删整本</button>
          </div>
          ${mt.length ? mt.map(w => {
            const wOpen = q ? true : openEntries.has(w.id);
            const kws = (w.keywords || '').split(/[,，、;]+/).map(s => s.trim()).filter(Boolean);
            return `<div class="wb-r ${wOpen ? 'open' : ''}" data-wr="${esc(w.id)}">
              <div class="wb-h" data-wh="${esc(w.id)}">
                <span class="tg ${w.mode === 'always' ? 'dk' : ''}">${w.mode === 'always' ? '常驻' : '词'}</span>
                <span class="wb-t">${esc(w.title || '未命名词条')}</span>
                <span class="hint" style="font-family:var(--mn);font-size:9px;flex-shrink:0;">P${+w.priority || 10}</span>
                <button type="button" class="sw ${w.enabled ? 'on' : ''}" data-wbt="${esc(w.id)}" style="transform:scale(.76);"></button>
              </div>
              <div class="wb-b">
                <div class="wb2-meta">
                  <span class="tg">${w.mode === 'always' ? '常驻注入' : '关键词触发'}</span>
                  <span class="tg">优先级 ${+w.priority || 10}</span>
                  ${kws.map(k => `<span class="wb2-ktag">${esc(k)}</span>`).join('')}
                </div>
                <div class="wb2-body-tx">${esc(w.content || '')}</div>
                <div class="wb2-eacts">
                  <button type="button" class="btn sm" data-wbe="${esc(w.id)}">编辑词条</button>
                  <button type="button" class="btn sm dg" data-wbd="${esc(w.id)}">删除</button>
                </div>
              </div>
            </div>`;
          }).join('') : `<div class="hint" style="text-align:center;padding:10px 4px;">这本书还是空的，点上方「+ 加词条」写第一条吧</div>`}
        </div>
      </div>`;
    }).join('');

    listEl.innerHTML = html || `<div class="empty">没有找到匹配「${esc(q)}」的世界书词条</div>`;
  }

  function openEntryEditor(entry, defaultBookId) {
    const p = P(); if (!p) return;
    const st = p.getSt(), esc = p.esc;
    ensureData(st);

    if (!st.wbBooks.length) {
      p.toast('请先点「+ 新合集」创建一本书');
      return;
    }

    const isNew = !entry;
    const cur = isNew
      ? {
          id: p.uid('wb'),
          bookId: (st.wbBooks.some(b => b.id === defaultBookId) ? defaultBookId : st.wbBooks[0].id),
          title: '',
          mode: 'keyword',
          keywords: '',
          content: '',
          priority: 10,
          enabled: true
        }
      : { ...entry };
    let mode = cur.mode === 'always' ? 'always' : 'keyword';

    p.oM(isNew ? '新建词条' : '编辑词条', `
      <div class="fld">
        <label class="lbl">所属合集（可自由移动到别的书）</label>
        <select class="inp" id="we-bk">
          ${st.wbBooks.map(b => `<option value="${esc(b.id)}" ${b.id === cur.bookId ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}
        </select>
      </div>
      <div class="wb2-row2 fld">
        <div>
          <label class="lbl">词条标题</label>
          <input class="inp" id="we-tt" value="${esc(cur.title || '')}" placeholder="例如：常去的甜品店"/>
        </div>
        <div>
          <label class="lbl">优先级</label>
          <input class="inp" type="number" id="we-pr" value="${+cur.priority || 10}" min="0" max="999"/>
        </div>
      </div>
      <div class="fld">
        <label class="lbl">触发方式</label>
        <div class="wb2-seg">
          <button type="button" id="we-mk" class="${mode === 'keyword' ? 'on' : ''}">关键词触发</button>
          <button type="button" id="we-ma" class="${mode === 'always' ? 'on' : ''}">常驻生效</button>
        </div>
      </div>
      <div class="fld" id="we-kw-box" style="${mode === 'always' ? 'opacity:.55;' : ''}">
        <label class="lbl">关键词（多个用逗号隔开，常驻可留空）</label>
        <input class="inp" id="we-kw" value="${esc(cur.keywords || '')}" placeholder="例如：甜品,草莓,蛋糕"/>
      </div>
      <div class="fld">
        <label class="lbl">正文内容（<span id="we-cnt">${(cur.content || '').length}</span> 字）</label>
        <textarea class="inp" id="we-ct" style="min-height:118px;" placeholder="写下你想注入的世界观、地点、规则或人物关系…">${esc(cur.content || '')}</textarea>
      </div>
      <div class="swr">
        <span>启用这条词条</span>
        <button type="button" class="sw ${cur.enabled !== false ? 'on' : ''}" id="we-en"></button>
      </div>
      <div class="btns" style="margin-top:10px;">
        ${isNew ? '' : '<button type="button" class="btn dg" id="we-dl">删除</button>'}
        <button type="button" class="btn dk" id="we-sv">保存</button>
      </div>
    `);

    const mk = document.getElementById('we-mk');
    const ma = document.getElementById('we-ma');
    const kwBox = document.getElementById('we-kw-box');
    const setMode = m => {
      mode = m;
      mk.classList.toggle('on', m === 'keyword');
      ma.classList.toggle('on', m === 'always');
      kwBox.style.opacity = m === 'always' ? '.55' : '1';
    };
    mk.onclick = () => setMode('keyword');
    ma.onclick = () => setMode('always');
    document.getElementById('we-en').onclick = e => e.currentTarget.classList.toggle('on');
    document.getElementById('we-ct').oninput = e => {
      document.getElementById('we-cnt').textContent = e.target.value.length;
    };

    const dlBtn = document.getElementById('we-dl');
    if (dlBtn) {
      dlBtn.onclick = () => {
        if (!confirm(`确定删除词条「${entry.title || '未命名'}」吗？`)) return;
        st.worldbook = st.worldbook.filter(w => w.id !== entry.id);
        openEntries.delete(entry.id);
        p.save(); p.cM(); render(); p.toast('已删除词条');
      };
    }

    document.getElementById('we-sv').onclick = () => {
      const title = document.getElementById('we-tt').value.trim();
      const content = document.getElementById('we-ct').value.trim();
      const keywords = document.getElementById('we-kw').value.trim();
      const bookId = document.getElementById('we-bk').value;
      const priority = Number(document.getElementById('we-pr').value);
      const enabled = document.getElementById('we-en').classList.contains('on');

      if (!title) return p.toast('请填写词条标题');
      if (!content) return p.toast('请填写正文内容');

      const finalMode = (mode === 'always' || !keywords) ? 'always' : 'keyword';
      const data = {
        id: cur.id, bookId, title, mode: finalMode, keywords,
        content, priority: isNaN(priority) ? 10 : priority, enabled
      };

      if (isNew) {
        st.worldbook.unshift(data);
      } else {
        const idx = st.worldbook.findIndex(w => w.id === entry.id);
        if (idx >= 0) st.worldbook[idx] = data;
      }
      openBooks.add(bookId);
      openEntries.add(data.id);
      p.save(); p.cM(); render();
      p.toast(isNew ? '已新增词条' : (mode === 'keyword' && !keywords ? '未填关键词，已自动设为常驻' : '词条已保存'));
    };
  }

  function exportBook(bk) {
    const p = P(); if (!p || !bk) return;
    const st = p.getSt();
    const entries = st.worldbook.filter(w => w.bookId === bk.id).map((w, i) => ({
      id: i + 1,
      name: w.title || `词条${i + 1}`,
      keywords: (w.keywords || '').split(/[,，、;]+/).map(s => s.trim()).filter(Boolean),
      content: w.content || '',
      constantActive: w.mode === 'always',
      priority: +w.priority || 10,
      enabled: w.enabled !== false
    }));
    const payload = { type: 'lorebook', data: { name: bk.name, entries } };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    a.download = `${bk.name}_世界书.json`;
    document.body.appendChild(a); a.click(); a.remove();
    p.toast(`已导出「${bk.name}」`);
  }

  function deleteBook(bk) {
    const p = P(); if (!p || !bk) return;
    const st = p.getSt();
    const cnt = st.worldbook.filter(w => w.bookId === bk.id).length;
    if (!confirm(`确定删除整本「${bk.name}」吗？\n里面的 ${cnt} 条词条也会一起删除。`)) return;
    st.wbBooks = st.wbBooks.filter(b => b.id !== bk.id);
    st.worldbook = st.worldbook.filter(w => w.bookId !== bk.id);
    (st.characters || []).forEach(c => {
      if (Array.isArray(c.mountedBookIds)) c.mountedBookIds = c.mountedBookIds.filter(id => id !== bk.id);
    });
    openBooks.delete(bk.id);
    p.save(); render(); p.toast('已删除该合集');
  }

  /* 捕获阶段接管 #v-wb 内的所有交互，彻底取代旧版只读渲染 */
  document.addEventListener('input', e => {
    if (e.target?.id === 'wb-q' && P()) {
      e.stopImmediatePropagation();
      render();
    }
  }, true);

  document.addEventListener('change', e => {
    if (e.target?.id !== 'f-wb' || !P()) return;
    const f = e.target.files?.[0]; if (!f) return;
    e.stopImmediatePropagation();
    const p = P(), st = p.getSt();
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(String(r.result));
        const ik = j?.type === 'lorebook' && Array.isArray(j.data?.entries);
        const bn = (ik && j.data.name ? j.data.name : f.name.replace(/\.json$/i, '')).slice(0, 26);
        const ra = ik
          ? j.data.entries
          : Array.isArray(j)
            ? j
            : Array.isArray(j.entries)
              ? j.entries
              : (j.entries && typeof j.entries === 'object' ? Object.values(j.entries) : []);
        const bi = p.uid('bk');
        const items = ra.map((x, i) => {
          const ct = String(x?.content ?? x?.text ?? '').trim();
          if (!ct) return null;
          const kr = x.keywords ?? x.key ?? x.keys ?? '';
          const kw = Array.isArray(kr) ? kr.filter(Boolean).join(',') : String(kr);
          const cs = !!(x.constantActive || x.constant || x.always || !kw.trim());
          return {
            id: p.uid('wb'), bookId: bi,
            title: String(x.name || x.comment || x.title || kw.split(',')[0] || `词条${i + 1}`).trim(),
            mode: cs ? 'always' : 'keyword', keywords: kw, content: ct,
            priority: +x.priority || 10,
            enabled: !(x.disable === true || x.enabled === false)
          };
        }).filter(Boolean);
        if (!items.length) return p.toast('文件里没有找到有效词条');
        st.wbBooks.push({ id: bi, name: bn, enabled: true });
        st.worldbook = [...items, ...st.worldbook];
        openBooks.add(bi);
        p.save(); render();
        p.toast(`已导入「${bn}」共 ${items.length} 条`);
      } catch (_) {
        p.toast('JSON 解析失败，请检查文件');
      }
    };
    r.readAsText(f);
  }, true);

  document.addEventListener('click', e => {
    const p = P(); if (!p) return;
    const st = p.getSt();
    if (e.target?.closest?.('#b-wb-new')) {
      e.stopImmediatePropagation(); e.preventDefault();
      const firstOpen = st.wbBooks.find(b => openBooks.has(b.id))?.id || st.wbBooks[0]?.id;
      return openEntryEditor(null, firstOpen);
    }
    if (e.target?.closest?.('#b-wb-nb')) {
      e.stopImmediatePropagation(); e.preventDefault();
      return p.ask('新建世界书合集', '例如：现代日常', '', v => {
        const nb = { id: p.uid('bk'), name: v, enabled: true };
        st.wbBooks.push(nb);
        openBooks.add(nb.id);
        p.save(); render(); p.toast(`已创建「${v}」`);
      });
    }
    if (e.target?.closest?.('#v-wb #wb-list')) {
      const t = e.target;
      const bkt = t.closest('[data-bkt]');
      if (bkt) {
        e.stopImmediatePropagation(); e.preventDefault();
        const b = st.wbBooks.find(x => x.id === bkt.dataset.bkt);
        if (b) { b.enabled = b.enabled === false; p.save(); render(); }
        return;
      }
      const wbt = t.closest('[data-wbt]');
      if (wbt) {
        e.stopImmediatePropagation(); e.preventDefault();
        const w = st.worldbook.find(x => x.id === wbt.dataset.wbt);
        if (w) { w.enabled = !w.enabled; p.save(); render(); }
        return;
      }
      const bka = t.closest('[data-bka]');
      if (bka) { e.stopImmediatePropagation(); e.preventDefault(); return openEntryEditor(null, bka.dataset.bka); }
      const bkr = t.closest('[data-bkr]');
      if (bkr) {
        e.stopImmediatePropagation(); e.preventDefault();
        const b = st.wbBooks.find(x => x.id === bkr.dataset.bkr);
        if (b) p.ask('修改合集名称', '', b.name, v => { b.name = v; p.save(); render(); p.toast('已改名'); });
        return;
      }
      const bkx = t.closest('[data-bkx]');
      if (bkx) {
        e.stopImmediatePropagation(); e.preventDefault();
        const b = st.wbBooks.find(x => x.id === bkx.dataset.bkx);
        if (b) exportBook(b);
        return;
      }
      const bkd = t.closest('[data-bkd]');
      if (bkd) {
        e.stopImmediatePropagation(); e.preventDefault();
        const b = st.wbBooks.find(x => x.id === bkd.dataset.bkd);
        if (b) deleteBook(b);
        return;
      }
      const wbe = t.closest('[data-wbe]');
      if (wbe) {
        e.stopImmediatePropagation(); e.preventDefault();
        const w = st.worldbook.find(x => x.id === wbe.dataset.wbe);
        if (w) openEntryEditor(w);
        return;
      }
      const wbd = t.closest('[data-wbd]');
      if (wbd) {
        e.stopImmediatePropagation(); e.preventDefault();
        const w = st.worldbook.find(x => x.id === wbd.dataset.wbd);
        if (w && confirm(`确定删除词条「${w.title || '未命名'}」吗？`)) {
          st.worldbook = st.worldbook.filter(x => x.id !== w.id);
          openEntries.delete(w.id);
          p.save(); render(); p.toast('已删除词条');
        }
        return;
      }
      const wh = t.closest('[data-wh]');
      if (wh) {
        e.stopImmediatePropagation(); e.preventDefault();
        const id = wh.dataset.wh;
        openEntries.has(id) ? openEntries.delete(id) : openEntries.add(id);
        render();
        return;
      }
      const bkh = t.closest('[data-bkh]');
      if (bkh) {
        e.stopImmediatePropagation(); e.preventDefault();
        const id = bkh.dataset.bkh;
        openBooks.has(id) ? openBooks.delete(id) : openBooks.add(id);
        render();
        return;
      }
    }
  }, true);

  /* 每次打开世界书页面自动用新版渲染 */
  const vWb = document.getElementById('v-wb');
  if (vWb) {
    new MutationObserver(() => { if (vWb.classList.contains('on')) render(); })
      .observe(vWb, { attributes: true, attributeFilter: ['class'] });
    if (vWb.classList.contains('on')) setTimeout(render, 200);
  }
})();
