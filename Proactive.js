(() => {
  'use strict';
  if (window.__PINK_PROACTIVE_LOADED__) return;
  window.__PINK_PROACTIVE_LOADED__ = true;

  const P = () => window.__PP__;
  const css = `
.pro-noti{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));left:14px;right:14px;max-width:366px;margin:0 auto;z-index:125;border-radius:18px;padding:10px 12px;display:flex;align-items:center;gap:10px;transform:translateY(-150%);transition:transform .3s cubic-bezier(.22,.88,.32,1);cursor:pointer;}
.pro-noti.show{transform:translateY(0);}
.pro-ch{padding:8px 0;border-bottom:1px solid var(--sep);}
.pro-ch:last-child{border-bottom:0;padding-bottom:2px;}
.pro-pace{font-size:10px;color:var(--m);margin-top:3px;line-height:1.45;}
`;
  const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

  /* 四档性格节奏模板：彻底放开连发限制，完全贴合各人设 */
  const PRESETS = {
    spam:   { tier: 'spam',   label: '话痨 / 刷屏型', minMins: 2,   maxMins: 8,   maxStreak: 12, note: '爱刷屏分享，没收到回复也会连发多轮' },
    clingy: { tier: 'clingy', label: '粘人 / 恋妻型', minMins: 6,   maxMins: 16,  maxStreak: 5,  note: '很粘人，会多发几轮哄你找你' },
    normal: { tier: 'normal', label: '温和 / 日常型', minMins: 30,  maxMins: 70,  maxStreak: 2,  note: '偶尔主动聊一两轮，自然不打扰' },
    aloof:  { tier: 'aloof',  label: '高冷 / 锯嘴葫芦型', minMins: 180, maxMins: 360, maxStreak: 1,  note: '几个小时没回才会憋出一句' }
  };

  function personaHash(c) {
    return `${c.name || ''}|${c.bio || ''}|${c.persona || ''}|${c.style || ''}`;
  }

  function heuristicPace(c) {
    const txt = `${c.bio || ''} ${c.persona || ''} ${c.style || ''}`;
    if (/刷屏|话痨|信息轰炸|发很多|一分钟不|连发|碎碎念|消息轰炸|发不停/.test(txt)) {
      return { ...PRESETS.spam, hash: personaHash(c), by: 'auto' };
    }
    if (/老婆奴|恋妻|粘人|黏人|忠犬|患得患失|离不开|撒娇|秒回|占有欲/.test(txt)) {
      return { ...PRESETS.clingy, hash: personaHash(c), by: 'auto' };
    }
    if (/锯嘴|葫芦|高冷|沉默|寡言|惜字如金|疏离|冷淡|清冷|克制|话少|闷骚|慢热/.test(txt)) {
      return { ...PRESETS.aloof, hash: personaHash(c), by: 'auto' };
    }
    return { ...PRESETS.normal, hash: personaHash(c), by: 'auto' };
  }

  function ensurePro(st) {
    const p = P(), td = p ? p.td() : new Date().toISOString().slice(0, 10);
    if (!st.proactive) {
      st.proactive = {
        onMsg: false, onMom: false,
        quiet: true, qStart: '23:00', qEnd: '07:30',
        dailyCap: 15, todayDate: td, todayCount: 0,
        charIds: [], paces: {}, charLastAt: {}, nextDue: {}, lastMomAt: 0
      };
    }
    const pr = st.proactive;
    if (!Array.isArray(pr.charIds)) pr.charIds = [];
    if (!pr.paces || typeof pr.paces !== 'object') pr.paces = {};
    if (!pr.charLastAt || typeof pr.charLastAt !== 'object') pr.charLastAt = {};
    if (!pr.nextDue || typeof pr.nextDue !== 'object') pr.nextDue = {};
    if (pr.dailyCap === undefined) pr.dailyCap = 15;
    if (pr.todayDate !== td) { pr.todayDate = td; pr.todayCount = 0; }
    return pr;
  }

  function getPace(st, c) {
    const pr = ensurePro(st), curHash = personaHash(c);
    const saved = pr.paces[c.id];
    if (saved && saved.hash === curHash) return saved;
    const h = heuristicPace(c);
    pr.paces[c.id] = h;
    return h;
  }

  /* 用 AI 读取人设，自由决定发送频率和连发轮次（爱刷屏的人设可连发多轮甚至不限） */
  async function analyzePersonaPace(c, silent = false) {
    const p = P(); if (!p || !c) return;
    const st = p.getSt(), pr = ensurePro(st);
    if (!st.api?.baseUrl || !st.api?.apiKey) {
      const h = heuristicPace(c);
      pr.paces[c.id] = h; p.save();
      if (!silent) p.toast('未配置聊天 API，已按人设关键词推断频率');
      mountSettingsCard();
      return;
    }
    if (!silent) p.toast(`正在读「${c.name}」的人设决定频率…`, 2800);
    try {
      const prompt = [
        `请根据以下角色人设，判断他在手机聊天里「主动给恋人发消息」的频率和连发轮次。`,
        `【角色】${c.name}`,
        `【简介】${c.bio || ''}`,
        `【人设】${c.persona || ''}`,
        `【说话风格】${c.style || ''}`,
        `只输出一行严格 JSON（不要 markdown 代码块，不要其他解释）：`,
        `{"tier":"spam或clingy或normal或aloof","label":"4~8字性格节奏标签","minMins":数字,"maxMins":数字,"maxStreak":数字,"note":"20字以内解释"}`,
        `自由参考：`,
        `- 极度爱刷屏/话痨/一分钟不回就发：tier="spam", minMins 1~3, maxMins 5~12, maxStreak 8~20（或99表示不限连发）；`,
        `- 老婆奴/恋妻/粘人：tier="clingy", minMins 4~10, maxMins 12~25, maxStreak 3~8；`,
        `- 普通温和日常：tier="normal", minMins 25~45, maxMins 60~100, maxStreak 1~3；`,
        `- 高冷/锯嘴葫芦/话少：tier="aloof", minMins 160~240, maxMins 300~480, maxStreak 1。`
      ].join('\n');
      const raw = await p.llm([{ role: 'user', content: prompt }], { temperature: .35 });
      const m = raw.match(/\{[\s\S]*\}/);
      if (!m) throw new Error('格式异常');
      const j = JSON.parse(m[0]);
      const tier = ['spam', 'clingy', 'normal', 'aloof'].includes(j.tier) ? j.tier : 'normal';
      const minMins = Math.max(1, Math.min(480, Math.round(+j.minMins || PRESETS[tier].minMins)));
      const maxMins = Math.max(minMins + 1, Math.min(720, Math.round(+j.maxMins || PRESETS[tier].maxMins)));
      const maxStreak = Math.max(1, Math.min(99, Math.round(+j.maxStreak || PRESETS[tier].maxStreak)));
      pr.paces[c.id] = {
        tier,
        label: String(j.label || PRESETS[tier].label).slice(0, 14),
        minMins, maxMins, maxStreak,
        note: String(j.note || PRESETS[tier].note).slice(0, 38),
        hash: personaHash(c),
        by: 'ai'
      };
      delete pr.nextDue[c.id];
      p.save();
      if (!silent) p.toast(`已根据人设更新「${c.name}」的节奏`);
      mountSettingsCard();
    } catch (_) {
      const h = heuristicPace(c);
      pr.paces[c.id] = h; p.save();
      if (!silent) p.toast('已先按本地人设关键词设定节奏');
      mountSettingsCard();
    }
  }

  function inQuiet(pr) {
    if (!pr.quiet) return false;
    const n = new Date(), cur = n.getHours() * 60 + n.getMinutes();
    const toM = s => { const [h, m] = String(s || '').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
    const a = toM(pr.qStart || '23:00'), b = toM(pr.qEnd || '07:30');
    return a > b ? (cur >= a || cur <= b) : (cur >= a && cur <= b);
  }

  function fmtGap(mins) {
    if (mins < 60) return `${mins}分钟`;
    const h = (mins / 60).toFixed(mins % 60 === 0 ? 0 : 1);
    return `${h}小时`;
  }

  function showBanner(ch, title, text, onTap) {
    const p = P(); if (!p) return;
    let bn = document.getElementById('pink-pro-noti');
    if (!bn) {
      bn = document.createElement('div'); bn.id = 'pink-pro-noti'; bn.className = 'pro-noti gh';
      (document.getElementById('ph') || document.body).appendChild(bn);
    }
    bn.innerHTML = `
      <div class="ava" style="width:36px;height:36px;">${p.avH(ch?.avatar, ch?.name || 'TA')}</div>
      <div class="f1">
        <div class="row"><b style="font-size:12px;">${p.esc(title)}</b><span class="hint" style="font-size:9px;">刚刚</span></div>
        <div style="font-size:11.5px;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.esc(text)}</div>
      </div>
    `;
    bn.onclick = () => { bn.classList.remove('show'); if (onTap) onTap(); };
    bn.classList.add('show');
    clearTimeout(showBanner._t);
    showBanner._t = setTimeout(() => bn.classList.remove('show'), 4200);
  }

  /* 按“轮次”统计末尾未回复的 AI 消息（单次 ||| 拆成多条气泡只算 1 轮） */
  function trailingAiTurns(ms) {
    let turns = 0, lastTs = null;
    for (let i = ms.length - 1; i >= 0; i--) {
      if (ms[i].role !== 'assistant') break;
      const t = ms[i].ts || 0;
      if (lastTs === null || Math.abs(lastTs - t) > 20000) turns++;
      lastTs = t;
    }
    return turns;
  }

  let running = false;
  async function sendProactive(kind, ch, manual = false) {
    const p = P(); if (!p || !ch || running) return;
    const st = p.getSt(), pr = ensurePro(st);
    if (!st.api?.baseUrl || !st.api?.apiKey) {
      if (manual) p.toast('先在「④ 聊天 API」填好地址和 Key');
      return;
    }
    running = true;
    if (manual) p.toast(`正在让 ${ch.name} 主动发送…`, 2800);
    try {
      const me = p.gPr(ch), ms = p.gCL(ch.id);
      const lastTs = ms.length ? (ms[ms.length - 1].ts || Date.now()) : Date.now();
      const gapMins = Math.max(1, Math.round((Date.now() - lastTs) / 60000));
      const gapTxt = fmtGap(gapMins);
      const pace = getPace(st, ch);
      const streak = trailingAiTurns(ms);
      const rec = ms.slice(-8).map(m => `${m.role === 'user' ? me.name : ch.name}：${m.content || ''}`).join('\n');

      if (kind === 'msg') {
        let hint = '';
        if (pace.tier === 'aloof') {
          hint = `你平时话不多、性格偏内敛克制，距上一条对话已经过了约 ${gapTxt} 对方还没来找你，所以你才主动发一句很短的话（切合惜字如金的人设）。`;
        } else if (pace.tier === 'spam' || pace.tier === 'clingy') {
          hint = streak > 0
            ? `对方还没回复你上面发的那几条，过了 ${gapTxt} 你又按捺不住继续发消息（非常符合你粘人/爱刷屏的性格，可以撒娇、碎碎念或继续分享小事，可用 ||| 连发 2~3 条短气泡）。`
            : `刚过了 ${gapTxt} 没收到消息你就有点惦记了，主动发 1~3 句自然消息给「${me.name}」（可用 ||| 分成几条短气泡）。`;
        } else {
          hint = `距上次聊天过了约 ${gapTxt}，按你平时自然的性格，主动发 1~2 句消息分享此刻或在想的事。`;
        }

        const rw = await p.llm([
          { role: 'system', content: p.bSys(ch, rec, 'chat') },
          { role: 'user', content: `现在是 ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}。${hint} 不要解释原因，不要用 emoji。` }
        ]);
        const segs = p.pCh(rw, ch);
        segs.forEach((x, i) => ms.push({ id: p.uid('m'), role: 'assistant', ...x, variants: [x.content], vIdx: 0, ts: Date.now() + i }));
        st.unread.chat = (st.unread.chat || 0) + segs.length;
        pr.charLastAt[ch.id] = Date.now();
        delete pr.nextDue[ch.id];
        if (!manual) pr.todayCount = (pr.todayCount || 0) + 1;
        p.save(); p.rHome();
        showBanner(ch, `${ch.name} · 主动微聊`, segs[0]?.content || rw, () => p.opRm(ch.id));
      } else {
        const tx = await p.llm([
          { role: 'user', content: `你是「${ch.name}」（人设：${ch.persona || ''}）。结合当前时间（${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}），写一条 45 字以内的朋友圈日常动态，符合性格，不要用 emoji。` }
        ]);
        st.moments.unshift({ id: p.uid('mm'), circleId: ch.circleId, authorName: ch.name, text: tx, image: '', liked: false, comments: [], ts: Date.now() });
        pr.lastMomAt = Date.now();
        if (!manual) pr.todayCount = (pr.todayCount || 0) + 1;
        p.save();
        showBanner(ch, `${ch.name} 发了新朋友圈`, tx, () => p.goV('chat'));
      }
    } catch (e) {
      if (manual) p.toast(e.message || '触发失败');
    } finally { running = false; }
  }

  function mountSettingsCard() {
    const p = P(), pad = document.querySelector('#v-set .pad');
    if (!p || !pad) return;
    const st = p.getSt(), pr = ensurePro(st), esc = p.esc;

    let card = document.getElementById('pink-pro-card');
    if (!card) {
      card = document.createElement('div'); card.id = 'pink-pro-card'; card.className = 'card gl';
      const apiCard = Array.from(pad.children).find(c => c.textContent.includes('聊天 API'));
      if (apiCard) pad.insertBefore(card, apiCard);
      else pad.appendChild(card);
    }

    const chars = st.characters || [];
    card.innerHTML = `
      <div class="lbl">主动发微聊 &amp; 主动发朋友圈</div>
      <div class="swr"><span>角色主动发微聊消息</span><button type="button" class="sw ${pr.onMsg ? 'on' : ''}" id="pro-m"></button></div>
      <div class="swr"><span>角色主动发朋友圈动态</span><button type="button" class="sw ${pr.onMom ? 'on' : ''}" id="pro-f"></button></div>
      <div class="fld" style="margin-top:6px;">
        <label class="lbl">每天最多主动发几轮（今日已发 ${pr.todayCount || 0}）</label>
        <select class="inp" id="pro-cap">
          <option value="5" ${+pr.dailyCap === 5 ? 'selected' : ''}>每天最多 5 轮（安静）</option>
          <option value="15" ${+pr.dailyCap === 15 ? 'selected' : ''}>每天最多 15 轮（推荐）</option>
          <option value="30" ${+pr.dailyCap === 30 ? 'selected' : ''}>每天最多 30 轮（超粘人）</option>
          <option value="999" ${+pr.dailyCap >= 99 ? 'selected' : ''}>不限制总条数</option>
        </select>
      </div>
      <div class="swr"><span>夜间免打扰</span><button type="button" class="sw ${pr.quiet ? 'on' : ''}" id="pro-q"></button></div>
      ${pr.quiet ? `<div class="t2" style="margin-bottom:8px;"><div><label class="lbl">开始</label><input class="inp" id="pro-qs" value="${esc(pr.qStart || '23:00')}"/></div><div><label class="lbl">结束</label><input class="inp" id="pro-qe" value="${esc(pr.qEnd || '07:30')}"/></div></div>` : ''}
      <div class="sep"></div>
      <div class="row" style="margin-bottom:4px;">
        <span class="lbl" style="margin:0;">谁可以主动联系（频率和连发全由人设决定）</span>
      </div>
      ${chars.map(c => {
        const on = pr.charIds.includes(c.id), pace = getPace(st, c);
        const stTxt = pace.maxStreak >= 90 ? '不限连发' : `可连发 ${pace.maxStreak} 轮`;
        return `<div class="pro-ch">
          <div class="row">
            <div class="f1" style="display:flex;align-items:center;gap:6px;min-width:0;">
              <b style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.name)}</b>
              <span class="tg ${on ? 'dk' : ''}">${esc(pace.label)}</span>
            </div>
            <button type="button" class="btn sm" style="padding:2px 8px;font-size:9.5px;" data-proan="${esc(c.id)}">重读人设</button>
            <button type="button" class="sw ${on ? 'on' : ''}" data-prow="${esc(c.id)}"></button>
          </div>
          <div class="pro-pace">约 ${fmtGap(pace.minMins)}～${fmtGap(pace.maxMins)} · ${stTxt} · ${esc(pace.note)}</div>
        </div>`;
      }).join('')}
      <div class="btns" style="margin-top:9px;">
        <button type="button" class="btn sm" id="pro-t1">试发一条微聊</button>
        <button type="button" class="btn sm dk" id="pro-t2">试刷一条朋友圈</button>
      </div>
    `;

    card.querySelector('#pro-m').onclick = () => { pr.onMsg = !pr.onMsg; p.save(); mountSettingsCard(); };
    card.querySelector('#pro-f').onclick = () => { pr.onMom = !pr.onMom; p.save(); mountSettingsCard(); };
    card.querySelector('#pro-q').onclick = () => { pr.quiet = !pr.quiet; p.save(); mountSettingsCard(); };
    card.querySelector('#pro-cap').onchange = e => { pr.dailyCap = +e.target.value; p.save(); };
    if (card.querySelector('#pro-qs')) card.querySelector('#pro-qs').oninput = e => { pr.qStart = e.target.value; p.save(); };
    if (card.querySelector('#pro-qe')) card.querySelector('#pro-qe').oninput = e => { pr.qEnd = e.target.value; p.save(); };

    card.querySelectorAll('[data-prow]').forEach(b => b.onclick = () => {
      const id = b.dataset.prow, turningOn = !pr.charIds.includes(id);
      pr.charIds = turningOn ? [...pr.charIds, id] : pr.charIds.filter(x => x !== id);
      p.save(); mountSettingsCard();
      if (turningOn) {
        const ch = chars.find(x => x.id === id);
        if (ch && pr.paces[id]?.by !== 'ai') analyzePersonaPace(ch, true);
      }
    });
    card.querySelectorAll('[data-proan]').forEach(b => b.onclick = () => {
      const ch = chars.find(x => x.id === b.dataset.proan);
      if (ch) analyzePersonaPace(ch, false);
    });

    const pickTestChar = () => {
      const pool = chars.filter(c => pr.charIds.includes(c.id));
      return pool[0] || p.gCh();
    };
    card.querySelector('#pro-t1').onclick = () => sendProactive('msg', pickTestChar(), true);
    card.querySelector('#pro-t2').onclick = () => sendProactive('mom', pickTestChar(), true);
  }

  function checkAuto() {
    const p = P(); if (!p || document.hidden || running) return;
    const st = p.getSt(), pr = ensurePro(st);
    if ((!pr.onMsg && !pr.onMom) || inQuiet(pr) || !pr.charIds.length) return;
    if ((pr.todayCount || 0) >= (+pr.dailyCap || 15)) return;

    const now = Date.now();
    if (pr.onMsg) {
      for (const cid of pr.charIds) {
        const c = (st.characters || []).find(x => x.id === cid); if (!c) continue;
        const pace = getPace(st, c), ms = p.gCL(c.id);
        if ((pace.maxStreak || 1) < 90 && trailingAiTurns(ms) >= (pace.maxStreak || 1)) continue;
        const lastMsgTs = ms.length ? (ms[ms.length - 1].ts || 0) : 0;
        const baseTs = Math.max(lastMsgTs, pr.charLastAt[cid] || 0);
        if (!baseTs) { pr.charLastAt[cid] = now; p.save(); continue; }
        if (!pr.nextDue[cid]) {
          const span = Math.max(1, pace.maxMins - pace.minMins);
          const mins = pace.minMins + Math.random() * span;
          pr.nextDue[cid] = baseTs + Math.round(mins * 60000);
          p.save();
        }
        if (now >= pr.nextDue[cid]) {
          sendProactive('msg', c, false);
          return;
        }
      }
    }
    if (pr.onMom && now - (pr.lastMomAt || 0) >= 90 * 60000) {
      const pool = (st.characters || []).filter(c => pr.charIds.includes(c.id));
      const ch = pool[Math.floor(Math.random() * pool.length)];
      if (ch) sendProactive('mom', ch, false);
    }
  }

  const vSet = document.getElementById('v-set');
  if (vSet) {
    new MutationObserver(() => { if (vSet.classList.contains('on')) mountSettingsCard(); })
      .observe(vSet, { attributes: true, attributeFilter: ['class'] });
  }
  mountSettingsCard();
  setTimeout(mountSettingsCard, 350);
  setTimeout(checkAuto, 5000);
  setInterval(checkAuto, 30000);
})();
