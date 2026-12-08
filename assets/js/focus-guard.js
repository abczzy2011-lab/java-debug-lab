/* 竞技答题监考 · OMNI SENTINEL
 * 浏览器无法阻止 Cmd/Ctrl+Tab，但可以检测离开答题页并锁定作答。
 * 切标签 / 切窗口 / 刷新离开页面 都会被记录；默认第 3 次判负或移出本局。
 * 计时不暂停，避免用切屏换取思考时间。
 */
(function () {
  'use strict';

  const STORE_PREFIX = 'arena_focus_guard_v1:';
  const MAX_STRIKES = 3;
  const DEDUPE_MS = 900;
  const FINAL_SERVER_WAIT_MS = 3000;
  const ARM_MS = 600;
  const STORE_TTL = 6 * 60 * 60 * 1000;
  const TAB_CHANNEL_PREFIX = 'arena_focus_guard_tab_v1:';
  const CLIENT_STORE_KEY = 'arena_focus_client_v1';
  const HEARTBEAT_MS = 750;
  const SERVER_BEAT_MS = 3000;
  // 离开确认窗口：切标签/切后台要持续超过该时长才记一次离开。
  // 刷新、关闭页面会在几毫秒内触发 pagehide，从而取消这次待确认事件。
  const AWAY_CONFIRM_MS = 900;
  const DEBUG_LOG_LIMIT = 12;

  let active = null;
  let els = null;
  let listenersBound = false;
  let noticePlaceBound = false;
  let noticeResizeObserver = null;
  let noticeTimer = null;
  let countdownTimer = null;
  let heartbeatTimer = null;
  let debugEl = null;
  let debugRaf = 0;
  let tabChannel = null;
  let tabId = '';
  let clientSessionId = '';
  let beatSeq = 0;

  /* 真实作答交互证明：只统计浏览器可信事件的数量，不采集按键内容或剪贴板内容。 */
  let answerProof = null;
  function blankAnswerProof() {
    return { events: 0, pointer: 0, keys: 0, inputs: 0, paste: 0, firstAt: 0, lastAt: 0 };
  }
  function resetAnswerProof() {
    answerProof = blankAnswerProof();
  }
  function recordAnswerProof(kind, event) {
    if (!event || event.isTrusted !== true) return;
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    if (!target.closest('#gameBody, #teamGameView, #team5Match')) return;
    if (!answerProof) answerProof = blankAnswerProof();
    const at = now();
    answerProof.events += 1;
    answerProof[kind] = (answerProof[kind] || 0) + 1;
    if (!answerProof.firstAt) answerProof.firstAt = at;
    answerProof.lastAt = at;
  }
  function answerProofSnapshot() {
    const p = answerProof || blankAnswerProof();
    const elapsed = p.firstAt ? Math.max(0, now() - p.firstAt) : 0;
    return {
      trusted: p.events > 0,
      events: p.events,
      pointer: p.pointer,
      keys: p.keys,
      inputs: p.inputs,
      paste: p.paste,
      ms: elapsed
    };
  }
  resetAnswerProof();

  function now() { return Date.now(); }
  function storageKey(key) { return STORE_PREFIX + key; }

  function ensureClientId() {
    if (clientSessionId) return clientSessionId;
    try {
      clientSessionId = String(sessionStorage.getItem(CLIENT_STORE_KEY) || '');
    } catch (err) {}
    if (!clientSessionId) {
      clientSessionId = String((crypto && crypto.randomUUID && crypto.randomUUID()) || (now() + '-' + Math.random().toString(36).slice(2)));
      try { sessionStorage.setItem(CLIENT_STORE_KEY, clientSessionId); } catch (err) {}
    }
    return clientSessionId;
  }

  function loadStrikes(key) {
    try {
      const raw = localStorage.getItem(storageKey(key));
      if (!raw) return { strikes: 0, at: 0 };
      const data = JSON.parse(raw);
      if (!data || now() - Number(data.at || 0) > STORE_TTL) return { strikes: 0, at: 0 };
      return { strikes: Math.max(0, Math.min(MAX_STRIKES, Number(data.strikes) || 0)), at: Number(data.at) || 0 };
    } catch (err) {
      return { strikes: 0, at: 0 };
    }
  }

  function saveStrikes(key, strikes) {
    try {
      localStorage.setItem(storageKey(key), JSON.stringify({ strikes, at: now() }));
    } catch (err) {}
  }

  function clearStrikes(key) {
    try { localStorage.removeItem(storageKey(key)); } catch (err) {}
  }

  /* 心跳序号按对局持久化在 sessionStorage：刷新页面后继续递增，
     避免服务端把“新页面 seq 从 1 开始”误判成旧序号重放。 */
  const SEQ_PREFIX = 'arena_focus_seq_v1:';
  function loadBeatSeq(key) {
    try { return Math.max(0, Math.trunc(Number(sessionStorage.getItem(SEQ_PREFIX + key)) || 0)); } catch (err) { return 0; }
  }
  function saveBeatSeq(key, seq) {
    try { sessionStorage.setItem(SEQ_PREFIX + key, String(seq)); } catch (err) {}
  }
  function clearBeatSeq(key) {
    try { sessionStorage.removeItem(SEQ_PREFIX + key); } catch (err) {}
  }

  function perfNow() {
    return (window.performance && typeof performance.now === 'function') ? performance.now() : Date.now();
  }

  function newMetrics() {
    return {
      heartbeats: 0,
      heartbeatCostMs: 0,
      heartbeatCostMax: 0,
      lastHeartbeatAt: 0,
      maxGapMs: 0,
      renders: 0,
      reports: 0,
      reportErrors: 0,
      serverBeats: 0,
      serverBeatErrors: 0,
      lastReportMs: 0
    };
  }

  function debugEvent(kind, detail) {
    if (!active || !active.debug) return;
    active.events.push({
      at: now(),
      kind: String(kind || 'event'),
      strike: Number(active.strikes || 0),
      detail: String(detail || '')
    });
    if (active.events.length > DEBUG_LOG_LIMIT) active.events.shift();
    scheduleDebug();
  }

  function debugClock(ts) {
    try {
      const d = new Date(Number(ts) || 0);
      return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) {
        return String(n).padStart(2, '0');
      }).join(':');
    } catch (err) {
      return '—';
    }
  }

  function debugSnapshot() {
    const a = active;
    const api = (window.ArenaAPI && window.ArenaAPI.metrics) || null;
    if (!a) return { active: false, debug: false, state: null, metrics: null, api: api, events: [], ui: null };
    const m = a.metrics || newMetrics();
    const avg = m.heartbeats ? Math.round((m.heartbeatCostMs / m.heartbeats) * 100) / 100 : 0;
    return {
      active: true,
      debug: Boolean(a.debug),
      state: snapshot(),
      metrics: {
        heartbeats: m.heartbeats,
        heartbeatAvgMs: avg,
        heartbeatMaxMs: Math.round(m.heartbeatCostMax * 100) / 100,
        lastGapMs: Math.round(m.maxGapMs),
        reports: m.reports,
        reportErrors: m.reportErrors,
        lastReportMs: Math.round(m.lastReportMs),
        renders: m.renders
      },
      api: api ? {
        requests: api.requests,
        errors: api.errors,
        lastMs: api.lastMs,
        lastPath: api.lastPath,
        avgMs: api.requests ? Math.round((api.totalMs / api.requests) * 10) / 10 : 0
      } : null,
      events: (a.events || []).slice(),
      ui: els ? {
        overlayPresent: Boolean(els.overlay && els.overlay.isConnected),
        overlayHidden: Boolean(els.overlay && els.overlay.hidden),
        actionDisabled: Boolean(els.action && els.action.disabled),
        overlayDisplay: (function () {
          try { return getComputedStyle(els.overlay).display; } catch (err) { return '?'; }
        })(),
        documentHidden: Boolean(document.hidden),
        hasFocus: Boolean(document.hasFocus()),
        readyIn: Math.max(0, Math.ceil((Number(a.readyAt || 0) - now()) / 1000))
      } : null
    };
  }

  function ensureDebugUi() {
    if (debugEl && debugEl.isConnected) return debugEl;
    if (debugEl) {
      try { debugEl.remove(); } catch (err) {}
      debugEl = null;
    }
    debugEl = document.createElement('aside');
    debugEl.id = 'fgDebug';
    debugEl.className = 'fg-debug';
    debugEl.hidden = true;
    debugEl.setAttribute('aria-label', '反作弊调试面板');
    debugEl.innerHTML = '<div class="fg-debug-head"><b>FG DEBUG</b><span id="fgDebugMode">IDLE</span></div>'
      + '<div class="fg-debug-grid">'
      + '<div><span>STRIKE</span><b id="fgDebugStrike">0 / 3</b></div>'
      + '<div><span>HEARTBEAT</span><b id="fgDebugBeat">—</b></div>'
      + '<div><span>COST</span><b id="fgDebugCost">—</b></div>'
      + '<div><span>API</span><b id="fgDebugApi">—</b></div>'
      + '<div><span>REPORT</span><b id="fgDebugReport">—</b></div>'
      + '<div><span>UI</span><b id="fgDebugUi">—</b></div>'
      + '</div>'
      + '<div class="fg-debug-log" id="fgDebugLog"></div>';
    document.body.appendChild(debugEl);
    return debugEl;
  }

  function renderDebug() {
    if (debugRaf) {
      cancelAnimationFrame(debugRaf);
      debugRaf = 0;
    }
    if (!active || !active.debug) {
      if (debugEl) debugEl.hidden = true;
      return;
    }
    const el = ensureDebugUi();
    el.hidden = false;
    const snap = debugSnapshot();
    const m = snap.metrics || {};
    const ui = snap.ui || {};
    const api = snap.api || {};
    const mode = active.finalized ? 'FINAL' : active.mode.toUpperCase();
    el.querySelector('#fgDebugMode').textContent = mode;
    el.querySelector('#fgDebugStrike').textContent = String(active.strikes) + ' / 3';
    el.querySelector('#fgDebugBeat').textContent = String(m.heartbeats) + ' · ' + String(m.lastGapMs) + 'ms';
    el.querySelector('#fgDebugCost').textContent = String(m.heartbeatAvgMs || 0) + 'ms avg · ' + String(m.heartbeatMaxMs || 0) + 'ms max';
    el.querySelector('#fgDebugApi').textContent = api.lastMs == null ? '—' : String(api.lastMs) + 'ms · ' + String(api.requests || 0) + ' req';
    el.querySelector('#fgDebugReport').textContent = String(m.reports || 0) + ' sent · ' + String(m.lastReportMs || 0) + 'ms';
    el.querySelector('#fgDebugUi').textContent = (ui.overlayPresent ? 'overlay ok' : 'overlay lost') + ' · ' + (ui.actionDisabled ? 'lock' : 'ready') + ' · ' + (ui.documentHidden ? 'hidden' : 'vis');
    const log = (snap.events || []).slice(-6).map(function (event) {
      return '<div><span>' + debugClock(event.at) + '</span> ' + event.kind + ' → ' + event.strike + (event.detail ? ' · ' + event.detail : '') + '</div>';
    }).join('');
    el.querySelector('#fgDebugLog').innerHTML = log || '<div>等待事件…</div>';
  }

  function scheduleDebug() {
    if (!active || !active.debug || debugRaf) return;
    debugRaf = requestAnimationFrame(function () {
      debugRaf = 0;
      renderDebug();
    });
  }

  function pruneStores() {
    try {
      const stale = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k || k.indexOf(STORE_PREFIX) !== 0) continue;
        const raw = localStorage.getItem(k);
        let at = 0;
        try { at = Number(JSON.parse(raw).at || 0); } catch (err) {}
        if (!at || now() - at > STORE_TTL) stale.push(k);
      }
      stale.forEach(k => localStorage.removeItem(k));
    } catch (err) {}
  }

  function ensureUi() {
    if (els && els.overlay && els.action && els.overlay.isConnected && els.action.isConnected) return els;
    if (els) {
      try { els.overlay.remove(); } catch (err) {}
      try { els.notice.remove(); } catch (err) {}
      els = null;
    }

    const notice = document.createElement('div');
    notice.id = 'fgNotice';
    notice.className = 'fg-notice';
    notice.hidden = true;
    notice.setAttribute('aria-live', 'polite');
    notice.innerHTML = '<span class="fg-notice-shield" aria-hidden="true">'
      + '<svg viewBox="0 0 24 24"><path d="M12 2.8 20 6v5.5c0 5-3.3 8.3-8 9.7-4.7-1.4-8-4.7-8-9.7V6l8-3.2Z"/><path d="M12 7.5v5.2M12 16.2v.4"/></svg>'
      + '</span><div class="fg-notice-copy"><b>OMNI SENTINEL 已开启</b><span id="fgNoticeText">切屏、切标签页或打开其他网页都会被记录。</span></div>'
      + '<button class="fg-notice-close" id="fgNoticeClose" type="button" aria-label="关闭监考提示">×</button>';

    const corner = document.createElement('aside');
    corner.id = 'fgCorner';
    corner.className = 'fg-corner';
    corner.hidden = true;
    corner.setAttribute('aria-label', 'OMNI SENTINEL 监考运行中');
    corner.innerHTML = '<div class="fg-corner-head">'
      + '<span class="fg-corner-rec" aria-hidden="true"><i></i></span>'
      + '<span class="fg-corner-shield" aria-hidden="true">'
      + '<svg viewBox="0 0 24 24"><rect x="3.2" y="6.4" width="12.8" height="11.2" rx="2.2"/><path d="m16 10 4.2-2.2v8.4L16 14"/><path d="M7.4 10.3h4.4"/></svg></span>'
      + '<b>OMNI SENTINEL</b><span class="fg-corner-live">REC</span></div>'
      + '<div class="fg-corner-sub"><span>CAM 01</span><i></i><span id="fgCornerState">MONITORING</span></div>'
      + '<p id="fgCornerText">监考运行中。切屏、切标签或打开其他网页都会被记录。</p>'
      + '<div class="fg-corner-foot"><span class="fg-corner-strikes" id="fgCornerStrikes" aria-label="违规次数"><i></i><i></i><i></i></span>'
      + '<span class="fg-corner-count">STRIKE <b id="fgCornerStrikeNum">0</b> / 3</span>'
      + '<span class="fg-corner-risk" id="fgCornerRisk" hidden>RISK <b>0</b></span>'
      + '<small id="fgCornerHint">退出本局不计</small></div>';

    const overlay = document.createElement('div');
    overlay.id = 'fgOverlay';
    overlay.className = 'fg-overlay';
    overlay.hidden = true;
    overlay.tabIndex = -1;
    overlay.innerHTML = '<div class="fg-aurora" aria-hidden="true"></div>'
      + '<div class="fg-panel" role="dialog" aria-modal="true" aria-labelledby="fgTitle">'
      + '<div class="fg-top"><span class="fg-kicker">OMNI SENTINEL / 万象哨兵</span><span class="fg-signal" aria-hidden="true"><i></i><i></i><i></i></span></div>'
      + '<div class="fg-icon" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 5 40 11.5v11c0 9.8-6.6 16.4-16 19.3-9.4-2.9-16-9.5-16-19.3v-11L24 5Z"/><path d="M24 15v10M24 31.8v.6"/></svg></div>'
      + '<div class="fg-strike-meta" id="fgStrikeMeta">STRIKE 1 / 3</div>'
      + '<h2 id="fgTitle">检测到你离开了答题页</h2>'
      + '<p id="fgBody">切屏、切换标签页或打开其他网页都会被记录。本题计时仍在继续。</p>'
      + '<div class="fg-dots" id="fgDots" aria-hidden="true"><i></i><i></i><i></i></div>'
      + '<div class="fg-note" id="fgNote"></div>'
      + '<button class="fg-action" id="fgAction" type="button">返回答题</button>'
      + '<div class="fg-foot"><span>计时不暂停 · TIMER RUNNING</span><span id="fgMatchMeta">MATCH · —</span></div>'
      + '</div>';

    document.body.appendChild(notice);
    document.body.appendChild(overlay);
    document.body.appendChild(corner);

    els = { notice, overlay, corner };
    els.noticeText = notice.querySelector('#fgNoticeText');
    els.noticeClose = notice.querySelector('#fgNoticeClose');
    els.strikeMeta = overlay.querySelector('#fgStrikeMeta');
    els.title = overlay.querySelector('#fgTitle');
    els.body = overlay.querySelector('#fgBody');
    els.dots = Array.from(overlay.querySelectorAll('#fgDots i'));
    els.note = overlay.querySelector('#fgNote');
    els.action = overlay.querySelector('#fgAction');
    els.matchMeta = overlay.querySelector('#fgMatchMeta');
    els.cornerText = corner.querySelector('#fgCornerText');
    els.cornerHint = corner.querySelector('#fgCornerHint');
    els.cornerState = corner.querySelector('#fgCornerState');
    els.cornerStrikeNum = corner.querySelector('#fgCornerStrikeNum');
    els.cornerRisk = corner.querySelector('#fgCornerRisk');
    els.cornerRiskNum = corner.querySelector('#fgCornerRisk b');
    els.cornerStrikes = Array.from(corner.querySelectorAll('#fgCornerStrikes i'));

    els.noticeClose.addEventListener('click', () => { notice.hidden = true; });
    els.action.addEventListener('click', onAction);
    return els;
  }

  function placeNotice() {
    if (!els || !els.notice || els.notice.hidden) return;
    const bar = document.querySelector('.topbar');
    const fallback = window.matchMedia('(max-width: 680px)').matches ? 64 : 70;
    const top = bar
      ? Math.max(10, Math.round(bar.getBoundingClientRect().bottom + 10))
      : fallback;
    els.notice.style.top = top + 'px';
  }

  function showNotice(text, tone) {
    const ui = ensureUi();
    if (!ui) return;
    if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
    ui.noticeText.textContent = text;
    ui.notice.classList.toggle('warn', tone === 'warn');
    ui.notice.hidden = false;
    placeNotice();
    if (!noticePlaceBound) {
      noticePlaceBound = true;
      window.addEventListener('resize', placeNotice, { passive: true });
      window.addEventListener('orientationchange', placeNotice, { passive: true });
      if ('ResizeObserver' in window) {
        const bar = document.querySelector('.topbar');
        if (bar) {
          noticeResizeObserver = new ResizeObserver(placeNotice);
          noticeResizeObserver.observe(bar);
        }
      }
    }
    noticeTimer = setTimeout(() => { ui.notice.hidden = true; }, tone === 'warn' ? 7600 : 5600);
  }

  function showCorner() {
    if (!active || !els || !els.corner) return;
    els.corner.hidden = false;
    updateCorner();
  }

  function hideCorner() {
    if (els && els.corner) els.corner.hidden = true;
  }

  function updateCorner() {
    if (!active || !els || !els.corner) return;
    const strike = Math.min(MAX_STRIKES, active.strikes);
    const remaining = Math.max(0, MAX_STRIKES - strike);
    const penalty = active.opts.mode === 'team' ? '移出本局' : '判负';
    els.cornerText.textContent = strike
      ? '已记录 ' + strike + ' / ' + MAX_STRIKES + ' 次离开；再 ' + remaining + ' 次将' + penalty + '。'
      : '监考运行中。切屏、切标签或打开其他网页都会被记录。';
    els.cornerHint.textContent = '退出本局不计';
    if (els.cornerState) els.cornerState.textContent = strike ? 'ALERT' : 'MONITORING';
    if (els.cornerStrikeNum) els.cornerStrikeNum.textContent = String(strike);
    const riskScore = Math.max(0, Math.min(99, Number(active.riskScore) || 0));
    if (els.cornerRisk) {
      els.cornerRisk.hidden = riskScore <= 0;
      els.cornerRisk.classList.toggle('hot', riskScore >= 8);
      els.cornerRisk.title = active.riskFlags && active.riskFlags.length
        ? '风控标记：' + active.riskFlags.join(' / ') + ' · 不会直接判负'
        : '本局风险分';
      if (els.cornerRiskNum) els.cornerRiskNum.textContent = String(riskScore);
    }
    if (els.cornerStrikes) {
      els.cornerStrikes.forEach((dot, i) => {
        dot.classList.toggle('on', i < strike);
        dot.classList.toggle('danger', strike >= MAX_STRIKES);
      });
    }
    els.corner.classList.toggle('warn', strike > 0);
    els.corner.classList.toggle('risk', riskScore > 0);
    els.corner.setAttribute('aria-label', strike
      ? 'OMNI SENTINEL 监考运行中，已记录 ' + strike + ' 次离开'
      : 'OMNI SENTINEL 监考运行中');
  }

  function renderMeta() {
    if (!active || !els) return;
    const ui = els;
    const strike = Math.min(MAX_STRIKES, active.strikes);
    ui.strikeMeta.textContent = 'STRIKE ' + strike + ' / ' + MAX_STRIKES;
    ui.dots.forEach((dot, i) => {
      dot.classList.toggle('on', i < strike);
      dot.classList.toggle('danger', i < strike && strike >= MAX_STRIKES);
    });
    ui.matchMeta.textContent = 'MATCH · ' + String(active.key || '').replace(/^match:|^team:/, '').slice(0, 8).toUpperCase();
    updateCorner();
  }

  function renderWarning() {
    const ui = ensureUi();
    if (!ui || !active) return;
    active.finalizing = false;
    active.mode = 'warn';
    if (active.metrics) active.metrics.renders += 1;
    debugEvent('render', 'warning');
    ui.overlay.hidden = false;
    ui.title.textContent = '检测到你离开了答题页';
    ui.body.textContent = active.opts.mode === 'team'
      ? '切屏、切换标签页或打开其他网页都会被记录。本题计时仍在继续。'
      : '切屏、切换标签页或打开其他网页都会被记录。本题计时仍在继续。';
    ui.note.textContent = active.opts.monitorOnly
      ? '本局已记录 ' + active.strikes + ' 次独立离开 · 仅审计，不会自动判负'
      : '第 ' + active.strikes + ' 次记录 · 再发生 ' + (MAX_STRIKES - active.strikes) + ' 次将'
        + (active.opts.mode === 'team' ? '被移出本局' : '判负');
    renderMeta();
    ui.action.classList.remove('final');
    ui.action.disabled = true;
    try { ui.overlay.focus({ preventScroll: true }); } catch (err) {}
    let wait = 3;
    active.readyAt = now() + 3000;
    ui.action.innerHTML = '返回答题 <b>' + wait + '</b>';
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
    countdownTimer = setInterval(() => {
      wait -= 1;
      if (!active || active.mode !== 'warn') { clearInterval(countdownTimer); countdownTimer = null; return; }
      if (wait <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
        active.readyAt = now();
        ui.action.disabled = false;
        ui.action.textContent = '返回答题';
        try { ui.action.focus({ preventScroll: true }); } catch (err) {}
      } else {
        ui.action.innerHTML = '返回答题 <b>' + wait + '</b>';
      }
    }, 1000);
  }

  function renderFinal() {
    const ui = ensureUi();
    if (!ui || !active) return;
    active.finalizing = true;
    ui.notice.hidden = true;
    hideCorner();
    active.mode = 'final';
    if (active.metrics) active.metrics.renders += 1;
    debugEvent('render', active.finalReason || 'final');
    ui.overlay.hidden = false;
    const tampered = active.finalReason === 'ui-tamper';
    if (tampered) {
      ui.title.textContent = active.opts.mode === 'team' ? '你已被移出本局' : 'OMNI SENTINEL 判负';
      ui.body.textContent = active.opts.mode === 'team'
        ? '监测到监考遮罩被移除或篡改。你已失去本局作答资格，队友可以继续完成。'
        : '监测到监考遮罩被移除或篡改。本局按反作弊规则判负并结算。';
      ui.note.textContent = 'UI INTEGRITY · 完整性校验失败 · 判罚已生效';
    } else {
      ui.title.textContent = active.opts.finalTitle || (active.opts.mode === 'team' ? '你已被移出本局' : '本局已判负');
      ui.body.textContent = active.opts.finalBody || (active.opts.mode === 'team'
        ? '已记录第 3 次离开答题页。你已失去本局作答资格，队友可以继续完成。'
        : '已记录第 3 次离开答题页。本局按反作弊规则判负并结算。');
      ui.note.textContent = active.opts.finalNote || 'OMNI SENTINEL · 第 3 次记录 · 判罚已生效';
    }
    renderMeta();
    ui.dots.forEach(dot => dot.classList.add('danger'));
    ui.action.classList.add('final');
    ui.action.disabled = true;
    ui.action.textContent = '正在结算…';
    try { ui.overlay.focus({ preventScroll: true }); } catch (err) {}
    if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
  }

  function setFinalReady() {
    if (!active || !els) return;
    els.action.disabled = false;
    els.action.textContent = active.opts.finalButton || (active.opts.mode === 'team' ? '返回大厅' : '查看结果');
    active.finalReady = true;
    try { els.action.focus({ preventScroll: true }); } catch (err) {}
  }

  function onAction() {
    if (!active || !els || !els.action || els.action.disabled) return;
    if (active.mode === 'final') {
      if (!active.finalReady) return;
      const opts = active.opts;
      const info = snapshot();
      if (typeof opts.onExit === 'function') {
        try { opts.onExit(info); } catch (err) {}
      }
      return;
    }
    if (active.mode === 'warn' && now() < Number(active.readyAt || 0)) {
      els.action.disabled = true;
      return;
    }
    els.overlay.hidden = true;
    active.mode = 'idle';
    active.readyAt = 0;
    showCorner();
    const opts = active.opts;
    if (typeof opts.onResume === 'function') {
      try { opts.onResume(); } catch (err) {}
    }
  }

  function snapshot() {
    return active ? {
      key: active.key, mode: active.opts.mode, strikes: active.strikes,
      final: active.finalized, blocked: active.blocked, reason: active.finalReason || '',
      matchId: active.matchId
    } : null;
  }

  function applyRisk(res) {
    if (!active || !res) return;
    const score = Number(res.riskScore);
    if (Number.isFinite(score)) active.riskScore = Math.max(0, Math.min(99, score));
    if (Array.isArray(res.riskFlags)) active.riskFlags = res.riskFlags.slice(0, 8);
    if (res.riskLevel) active.riskLevel = String(res.riskLevel);
    updateCorner();
  }

  function reportStrike(kind) {
    if (!active || typeof active.opts.report !== 'function') return Promise.resolve(null);
    const payload = {
      matchId: active.matchId,
      mode: active.opts.mode,
      event: kind,
      at: now(),
      away: Boolean(active.away),
      visibility: document.visibilityState || (document.hidden ? 'hidden' : 'visible'),
      clientId: ensureClientId(),
      seq: ++beatSeq
    };
    const started = perfNow();
    let pending;
    try {
      pending = active.opts.report(payload);
    } catch (err) {
      if (active.metrics) active.metrics.reportErrors += 1;
      debugEvent('report-error', 'sync');
      return Promise.resolve(null);
    }
    if (active.metrics) active.metrics.reports += 1;
    debugEvent('report', kind);
    return Promise.resolve(pending).then(res => {
      if (active) {
        if (active.metrics) active.metrics.lastReportMs = perfNow() - started;
        debugEvent('server', res && res.penalty ? res.penalty : ('strikes=' + (res && res.strikes)));
      }
      if (!active || active.finalized) return res;
      if (!res) return res;
      applyRisk(res);
      const serverStrikes = Number(res.strikes);
      if (Number.isFinite(serverStrikes) && serverStrikes > active.strikes) {
        active.strikes = Math.min(MAX_STRIKES, serverStrikes);
        saveStrikes(active.key, active.strikes);
        if (active.mode === 'warn') {
          if (active.strikes >= MAX_STRIKES && !active.opts.monitorOnly) finalize('server');
          else renderWarning();
        }
      }
      if (res.duplicate && Number.isFinite(serverStrikes) && serverStrikes < active.strikes) {
        // 服务端把同一次离开去重后，以服务端计数为准，避免本地提前累计到 3 次。
        active.strikes = Math.max(0, serverStrikes);
        saveStrikes(active.key, active.strikes);
        if (active.mode === 'warn' && active.strikes > 0 && !document.hidden) renderWarning();
      }
      if (res.penalty && active.strikes >= MAX_STRIKES && !active.opts.monitorOnly) finalize('server-penalty');
      if (res.multiClient && !active.multiClient) {
        active.multiClient = true;
        showNotice('检测到同一账号在另一个窗口活跃。关闭另一个答题窗口后，约 15 秒本端自动恢复提交。', 'warn');
      }
      return res;
    }).catch(() => {
      if (active && active.metrics) active.metrics.reportErrors += 1;
      debugEvent('report-error', 'async');
      return null;
    });
  }

  function addStrike(kind) {
    if (!active || active.finalized) return;
    const awayEvent = kind === 'tab' || kind === 'blur' || kind === 'leave';
    if (awayEvent) {
      if (active.awayEpisode) return;
      active.awayEpisode = true;
    }
    const t = now();
    if (t < active.armedAt) return;
    if (t - active.lastEventAt < DEDUPE_MS) return;
    active.lastEventAt = t;
    active.strikes = Math.min(MAX_STRIKES, active.strikes + 1);
    saveStrikes(active.key, active.strikes);
    debugEvent(kind, 'strike');
    const report = reportStrike(kind);
    if (active.strikes >= MAX_STRIKES && !active.opts.monitorOnly) finalize('strike', report);
    else if (active.opts.monitorOnly) {
      // 5V5 只审计：不铺阻断层、不锁提交，正常用户回来即可继续答题。
      active.mode = 'idle';
      showNotice('已记录一次离开答题页（第 ' + active.strikes + ' 次）· 仅审计，不影响本局提交。', 'warn');
      updateCorner();
    } else {
      active.mode = 'warn';
      if (!document.hidden) renderWarning();
    }
  }

  function finalize(reason, waitFor) {
    if (!active || active.finalized) return;
    active.finalized = true;
    active.finalReason = reason || 'strike';
    renderFinal();
    debugEvent('final', active.finalReason);
    stopHeartbeat();
    const info = snapshot();
    const startedFinal = active;
    const gate = waitFor && typeof waitFor.then === 'function'
      ? Promise.race([
        waitFor.catch(() => null),
        new Promise(resolve => setTimeout(() => resolve(null), FINAL_SERVER_WAIT_MS))
      ])
      : Promise.resolve(null);
    gate.then(res => {
      if (!active || active !== startedFinal) return;
      const serverStrikes = Number(res && res.strikes);
      // 客户端本地先到 3 次、但服务端判定为同一动作去重时，撤销本地判罚层。
      if (Number.isFinite(serverStrikes) && serverStrikes < MAX_STRIKES && serverStrikes < active.strikes) {
        active.finalized = false;
        active.finalizing = false;
        active.finalReady = false;
        active.finalReason = '';
        active.strikes = Math.max(0, serverStrikes);
        saveStrikes(active.key, active.strikes);
        if (els) els.overlay.hidden = true;
        showCorner();
        startHeartbeat();
        if (active.strikes > 0 && !document.hidden) {
          active.mode = 'warn';
          renderWarning();
        } else {
          active.mode = 'idle';
          showNotice('服务端未记录本次离开，已恢复作答。');
        }
        debugEvent('server-lower', String(serverStrikes));
        return;
      }
      const opts = active.opts;
      let pending;
      try { pending = opts.onFinal ? opts.onFinal(info) : null; } catch (err) {}
      Promise.resolve(pending).then(() => {
        if (active && active === startedFinal) setFinalReady();
      }).catch(() => {
        if (active && active === startedFinal) {
          if (els) els.note.textContent = '判罚已记录 · 但结算请求失败，请返回大厅。';
          setFinalReady();
        }
      });
    });
  }

  function onVisibility() {
    if (!active || active.finalized || active.suspended) return;
    if (document.hidden) {
      active.away = true;
      scheduleAway('tab');
    } else {
      clearAwayTimer();
      if (active.away && document.hasFocus()) active.recovered = true;
      active.away = false;
      if (document.hasFocus()) active.awayEpisode = false;
      if (active.strikes > 0 && active.mode === 'warn') {
        // 回到页面时保持警告层；倒计时从真正看见警告时开始。
        renderWarning();
      }
    }
  }

  function onBlur() {
    if (!active || active.finalized || active.suspended) return;
    active.away = true;
    // 点击地址栏、系统弹窗也可能瞬间失焦；延迟确认，避免瞬切被记离开。
    scheduleAway('blur');
  }

  function clearAwayTimer() {
    if (!active || !active.awayTimer) return;
    try { clearTimeout(active.awayTimer); } catch (err) {}
    active.awayTimer = null;
  }

  function scheduleAway(kind) {
    if (!active || active.finalized || active.suspended) return;
    if (active.awayTimer) {
      active.awayKind = kind || active.awayKind;
      return;
    }
    const episodeOwner = active;
    active.awayKind = kind;
    active.awayTimer = setTimeout(() => {
      if (!active || active !== episodeOwner) return;
      active.awayTimer = null;
      if (active.finalized || active.suspended) return;
      // 已经回到页面/恢复可见，说明只是瞬切或刷新恢复，不记离开。
      if (!document.hidden && document.hasFocus()) return;
      addStrike(active.awayKind || kind);
      serverBeat(true);
    }, AWAY_CONFIRM_MS);
  }

  /*
   * 只记录“向代码编辑器粘贴了多长文本”，不读取也不上传剪贴板内容。
   * 代码题里大量外部粘贴是高风险信号，但不会直接判负，由服务端累计风险。
   */
  function onPaste(event) {
    if (!active || active.finalized || active.suspended) return;
    const target = event && event.target;
    if (!target || (target.id !== 'codeEditor' && target.id !== 'teamCodeEditor')) return;
    let text = '';
    try {
      text = event.clipboardData ? String(event.clipboardData.getData('text') || '') : '';
    } catch (err) { text = ''; }
    if (text.length < 40) return;
    if (active.lastPasteAt && now() - Number(active.lastPasteAt) < 1200) return;
    active.lastPasteAt = now();
    if (typeof active.opts.report !== 'function') return;
    const payload = {
      matchId: active.matchId,
      mode: active.opts.mode,
      event: 'paste',
      bytes: text.length,
      clientId: ensureClientId(),
      seq: ++beatSeq,
      at: now()
    };
    try {
      const pending = active.opts.report(payload);
      if (pending && typeof pending.then === 'function') {
        pending.then(res => applyRisk(res)).catch(() => {});
      }
    } catch (err) {}
    debugEvent('paste-risk', 'bytes=' + text.length);
  }

  function onOnline() {
    if (!active || active.finalized || active.suspended) return;
    serverBeat(true);
    debugEvent('online', 'resume');
  }

  function onFocus() {
    if (!active || active.finalized || active.suspended) return;
    clearAwayTimer();
    if (active.away && !document.hidden) active.recovered = true;
    active.away = false;
    if (!document.hidden) active.awayEpisode = false;
    if (els && els.overlay.hidden) showCorner();
    if (active.strikes > 0 && els && !active.opts.monitorOnly) {
      if (active.mode === 'warn' && els.overlay.hidden) renderWarning();
      else {
        els.overlay.hidden = false;
        try { (els.action.disabled ? els.overlay : els.action).focus({ preventScroll: true }); } catch (err) {}
      }
    }
  }

  function onPageHide() {
    if (!active || active.finalized || active.suspended) return;
    clearAwayTimer();
    active.away = true;
    // 刷新/关闭页面本身不再记 strike：刷新是产品明确支持的恢复方式，
    // 且卸载事件无法区分“刷新”“关标签”“导航离开”。真正离开会被服务端
    // 心跳断档与对局超时覆盖，这里只保留本地状态，避免误伤正常刷新。
    debugEvent('page-hide', 'no-strike');
  }

  function onBeforeUnload(event) {
    if (!active || active.finalized || active.suspended) return '';
    // 5V5 明确支持“刷新继续”，只审计不拦刷新，避免原生确认框打断正常恢复。
    if (active.opts.monitorOnly) return '';
    const message = '答题中关闭或刷新页面可能记录一次切屏；点「退出本局」主动离场不计作弊。确定离开？';
    event.preventDefault();
    event.returnValue = message;
    return message;
  }

  function onKeyTrap(event) {
    if (!active || !els || els.overlay.hidden) return;
    if (event.key === 'Tab') {
      event.preventDefault();
      try { (els.action.disabled ? els.overlay : els.action).focus({ preventScroll: true }); } catch (err) {}
    }
    if (event.key === 'Escape') event.preventDefault();
  }

  function onStorage(event) {
    if (!active || active.finalized || !event.key) return;
    if (event.key !== storageKey(active.key)) return;
    let data = null;
    try { data = JSON.parse(event.newValue); } catch (err) { return; }
    if (!data) return;
    const strikes = Math.max(0, Math.min(MAX_STRIKES, Number(data.strikes) || 0));
    if (strikes <= active.strikes) return;
    active.strikes = strikes;
    if (strikes >= MAX_STRIKES && !active.opts.monitorOnly) {
      finalize('other-tab');
      return;
    }
    active.mode = 'warn';
    if (!document.hidden) renderWarning();
    else showNotice('本局已记录 ' + strikes + ' 次离开答题页 · 第 3 次将'
      + (active.opts.mode === 'team' ? '被移出本局' : '判负'), 'warn');
  }

  function blockThisTab(by) {
    if (!active || active.blocked) return;
    active.blocked = true;
    active.finalized = true;
    active.finalizing = false;
    active.finalReady = true;
    active.finalReason = 'duplicate-tab';
    active.mode = 'final';
    stopHeartbeat();
    active.opts = Object.assign({}, active.opts, {
      finalTitle: '同一对局已在另一个标签页打开',
      finalBody: '监考只允许一个标签页作答。请关闭另一个标签页后再进入本局；本标签页不会继续答题，也不会记录判罚。',
      finalButton: active.opts.mode === 'team' ? '返回 2V2 大厅' : '返回竞技场',
      finalNote: 'OMNI SENTINEL · 单标签页保护'
    });
    renderFinal();
    setFinalReady();
  }

  function openTabChannel(key) {
    closeTabChannel();
    if (typeof BroadcastChannel !== 'function') return;
    tabId = String((crypto && crypto.randomUUID && crypto.randomUUID()) || (now() + '-' + Math.random().toString(36).slice(2)));
    try {
      tabChannel = new BroadcastChannel(TAB_CHANNEL_PREFIX + key);
      tabChannel.onmessage = (event) => {
        const msg = event.data || {};
        if (!active || active.key !== key || active.finalized) return;
        if (msg.type === 'claim' && msg.tabId && msg.tabId !== tabId) {
          try { tabChannel.postMessage({ type: 'occupied', to: msg.tabId, by: tabId }); } catch (err) {}
        } else if (msg.type === 'occupied' && msg.to === tabId) {
          blockThisTab(msg.by);
        }
      };
      tabChannel.postMessage({ type: 'claim', tabId });
    } catch (err) {
      closeTabChannel();
    }
  }

  function closeTabChannel() {
    if (!tabChannel) return;
    try { tabChannel.close(); } catch (err) {}
    tabChannel = null;
  }

  function pollFocus() {
    if (!active || active.finalized || active.suspended) return;
    const hidden = Boolean(document.hidden) || document.visibilityState === 'hidden';
    const focused = document.hasFocus();
    if (hidden || !focused) {
      if (active.away) return;
      active.away = true;
      scheduleAway(hidden ? 'tab' : 'blur');
    } else if (active.away) {
      clearAwayTimer();
      active.away = false;
      if (active.strikes > 0 && active.mode === 'warn' && els && els.overlay.hidden) renderWarning();
    }
  }

  function checkIntegrity() {
    if (!active || active.finalized || active.suspended) return;
    if (!els || !document.body.contains(els.overlay) || !document.body.contains(els.action)) {
      finalize('ui-tamper');
      return;
    }
    if (active.mode === 'warn') {
      // 页面还在后台时不提前铺层，否则倒计时会在用户看不见的时候走完。
      if (document.hidden) return;
      const display = getComputedStyle(els.overlay).display;
      if (els.overlay.hidden || display === 'none') {
        renderWarning();
        return;
      }
      if (els.action.disabled && now() >= Number(active.readyAt || 0)) {
        els.action.disabled = false;
        els.action.textContent = '返回答题';
      }
    } else if (active.mode === 'final' && (els.overlay.hidden || getComputedStyle(els.overlay).display === 'none')) {
      els.overlay.style.display = '';
      els.overlay.hidden = false;
    }
  }

  /*
   * 单心跳替代原来的 pollFocus + checkIntegrity 两个定时器：
   * - 1.33 次/秒，而不是 2.11 次/秒回调；
   * - 焦点轮询从 1000ms 收紧到 750ms，切屏检测反而更快；
   * - 页面隐藏时跳过 UI 完整性检查，减少不可见状态下的样式计算。
   */
  function serverBeat(force) {
    const a = active;
    if (!a || a.finalized || a.suspended || typeof a.opts.beat !== 'function') return;
    const t = now();
    if (!force && t - Number(a.lastServerBeatAt || 0) < SERVER_BEAT_MS) return;
    if (a.serverBeatPending) return;
    a.lastServerBeatAt = t;
    const payload = {
      matchId: a.matchId,
      mode: a.opts.mode,
      visibility: document.visibilityState || (document.hidden ? 'hidden' : 'visible'),
      focus: document.hasFocus(),
      at: t,
      away: Boolean(a.away),
      visibility: document.visibilityState || (document.hidden ? 'hidden' : 'visible'),
      clientId: ensureClientId(),
      seq: ++beatSeq,
      resume: !a.firstBeatDone || a.recovered === true,
      automation: Boolean(navigator.webdriver)
    };
    saveBeatSeq(a.key, beatSeq);
    let pending;
    try { pending = a.opts.beat(payload); } catch (err) {
      if (a.metrics) a.metrics.serverBeatErrors += 1;
      return;
    }
    a.recovered = false;
    if (!pending || typeof pending.then !== 'function') return;
    a.firstBeatDone = true;
    a.serverBeatPending = true;
    if (a.metrics) a.metrics.serverBeats += 1;
    Promise.resolve(pending).then(res => {
      if (a.metrics) a.metrics.serverBeatErrors = Math.max(0, a.metrics.serverBeatErrors);
      if (!res) return;
      applyRisk(res);
      const strikes = Number(res.strikes);
      if (Number.isFinite(strikes) && strikes > Number(a.strikes || 0)) {
        a.strikes = Math.min(MAX_STRIKES, strikes);
        saveStrikes(a.key, a.strikes);
        if (!document.hidden && a.mode !== 'final') {
          if (a.strikes >= MAX_STRIKES && !a.opts.monitorOnly) finalize('server-penalty');
          else if (a.mode === 'idle') { a.mode = 'warn'; renderWarning(); }
        }
      }
      if (res.penalty && Number(res.strikes) >= MAX_STRIKES && !a.opts.monitorOnly) finalize('server-penalty');
      if (res.multiClient && !a.multiClient) {
        a.multiClient = true;
        showNotice('检测到同一账号在另一个窗口活跃。关闭另一个答题窗口后，约 15 秒本端自动恢复提交。', 'warn');
        debugEvent('multi-client', 'risk');
      }
    }).catch(() => {
      if (a.metrics) a.metrics.serverBeatErrors += 1;
      debugEvent('server-beat-error', 'async');
    }).finally(() => {
      a.serverBeatPending = false;
    });
  }

  function heartbeat() {
    if (!active) return;
    if (active.finalized) {
      stopHeartbeat();
      return;
    }
    const a = active;
    const t0 = perfNow();
    if (!a.metrics) a.metrics = newMetrics();
    const metrics = a.metrics;
    if (metrics.lastHeartbeatAt) {
      const gap = t0 - metrics.lastHeartbeatAt;
      if (gap > metrics.maxGapMs) metrics.maxGapMs = gap;
    }
    metrics.lastHeartbeatAt = t0;
    metrics.heartbeats += 1;
    pollFocus();
    serverBeat(false);
    if (!document.hidden) checkIntegrity();
    const cost = perfNow() - t0;
    metrics.heartbeatCostMs += cost;
    if (cost > metrics.heartbeatCostMax) metrics.heartbeatCostMax = cost;
    if (a.debug && metrics.heartbeats % 2 === 0) scheduleDebug();
  }

  function startHeartbeat() {
    if (heartbeatTimer) return;
    heartbeatTimer = setInterval(heartbeat, HEARTBEAT_MS);
  }

  function stopHeartbeat() {
    if (!heartbeatTimer) return;
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }

  function onFreeze() {
    if (!active || active.finalized || active.suspended) return;
    active.away = true;
    addStrike('leave');
  }

  function onResume() {
    if (!active || active.finalized || active.suspended) return;
    if (active.strikes > 0 && els && els.overlay.hidden) renderWarning();
    if (els && els.overlay.hidden) showCorner();
  }

  function onPageShow(event) {
    if (!active || active.finalized || active.suspended) return;
    // pagehide/visibilitychange 已经记过一次；从 bfcache 恢复只负责重新锁屏，避免同一次离开被算两次。
    active.away = false;
    if (active.strikes > 0 && els && els.overlay.hidden) renderWarning();
  }

  function bindOnce() {
    if (listenersBound) return;
    listenersBound = true;
    document.addEventListener('visibilitychange', onVisibility, true);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('keydown', onKeyTrap, true);
    document.addEventListener('paste', onPaste, true);
    document.addEventListener('pointerdown', (event) => recordAnswerProof('pointer', event), true);
    document.addEventListener('keydown', (event) => recordAnswerProof('keys', event), true);
    document.addEventListener('input', (event) => recordAnswerProof('inputs', event), true);
    document.addEventListener('paste', (event) => recordAnswerProof('paste', event), true);
    window.addEventListener('online', onOnline);
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('storage', onStorage);
    document.addEventListener('freeze', onFreeze);
    document.addEventListener('resume', onResume);
  }

  const FocusGuard = {
    start(options) {
      const opts = options || {};
      if (!opts.key || !opts.matchId) throw new Error('FocusGuard.start requires key and matchId');
      if (active && active.key === opts.key && !active.finalized) {
        active.opts = Object.assign({}, active.opts, opts);
        active.suspended = false;
        active.debug = Boolean(active.debug || opts.debug);
        startHeartbeat();
        if (active.debug) { ensureDebugUi(); renderDebug(); }
        return;
      }
      if (active) this.stop({ clear: false });
      pruneStores();
      bindOnce();
      const ui = ensureUi();
      const stored = loadStrikes(opts.key);
      active = {
        key: String(opts.key),
        matchId: String(opts.matchId),
        opts: Object.assign({ mode: 'match', maxStrikes: MAX_STRIKES }, opts),
        strikes: stored.strikes,
        riskScore: 0,
        riskFlags: [],
        riskLevel: 'clean',
        armedAt: now() + ARM_MS,
        lastEventAt: 0,
        mode: 'idle',
        away: false,
        awayTimer: null,
        awayKind: '',
        readyAt: 0,
        blocked: false,
        finalized: false,
        finalizing: false,
        finalReady: false,
        debug: Boolean(opts.debug),
        suspended: false,
        events: [],
        metrics: newMetrics()
      };
      resetAnswerProof();
      beatSeq = loadBeatSeq(active.key);
      const resumedSession = beatSeq > 0;
      if (ui) {
        ui.overlay.hidden = true;
        ui.notice.hidden = true;
        ui.corner.hidden = false;
        updateCorner();
      }
      if (active.opts.monitorOnly) {
        showNotice('切屏与切后台会留下服务端审计；本模式不会仅因此自动判负。');
      } else if (active.strikes > 0) {
        showNotice('本局已记录 ' + active.strikes + ' 次离开答题页 · 第 3 次将'
          + (active.opts.mode === 'team' ? '被移出本局' : '判负'), 'warn');
      } else {
        showNotice('切屏、切标签页或打开其他网页都会被记录 · 第 3 次将'
          + (active.opts.mode === 'team' ? '被移出本局' : '判负'));
      }
      openTabChannel(active.key);
      startHeartbeat();
      serverBeat(true);
      if (active.debug) { ensureDebugUi(); renderDebug(); }
      if (active.strikes >= MAX_STRIKES && !active.opts.monitorOnly) {
        // 刷新后仍保留第 3 次记录：直接进入判罚层。
        finalize('restored');
      } else if (active.opts.monitorOnly) {
        // 刷新恢复不铺阻断层：5V5 只审计，回来自动继续答题。
        active.mode = 'idle';
        showNotice(resumedSession
          ? '刷新已恢复 · 本局监考仅审计，可继续作答。'
          : '切屏与切后台会留下服务端审计；本模式不会仅因此自动判负。');
      } else if (active.strikes > 0) {
        active.mode = 'warn';
        if (!document.hidden) renderWarning();
      }
      return snapshot();
    },

    stop(options) {
      const opts = options || {};
      if (!active) {
        stopHeartbeat();
        closeTabChannel();
        if (debugEl) debugEl.hidden = true;
        if (els) { els.overlay.hidden = true; els.notice.hidden = true; els.corner.hidden = true; }
        return;
      }
      const key = active.key;
      clearAwayTimer();
      active = null;
      stopHeartbeat();
      closeTabChannel();
      if (debugEl) debugEl.hidden = true;
      if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
      if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
      if (els) {
        els.overlay.hidden = true;
        els.notice.hidden = true;
        els.corner.hidden = true;
      }
      if (opts.clear) { clearStrikes(key); clearBeatSeq(key); }
    },

    active() { return Boolean(active && !active.finalized); },
    pause() {
      if (!active || active.finalized) return false;
      active.suspended = true;
      return true;
    },
    resume() {
      if (!active || active.finalized) return false;
      active.suspended = false;
      active.away = false;
      active.armedAt = now() + ARM_MS;
      serverBeat(true);
      return true;
    },
    state() { return snapshot(); },
    clientId() { return ensureClientId(); },
    debugSnapshot() { return debugSnapshot(); },
    _test: {
      heartbeat,
      debugSnapshot,
      addStrike,
      finalize,
      reset() {
        active = null;
        listenersBound = false;
        document.removeEventListener('visibilitychange', onVisibility, true);
        document.removeEventListener('keydown', onKeyTrap, true);
        document.removeEventListener('paste', onPaste, true);
        window.removeEventListener('blur', onBlur);
        window.removeEventListener('focus', onFocus);
        window.removeEventListener('online', onOnline);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        window.removeEventListener('beforeunload', onBeforeUnload);
        window.removeEventListener('storage', onStorage);
        document.removeEventListener('freeze', onFreeze);
        document.removeEventListener('resume', onResume);
        stopHeartbeat();
        if (debugEl) {
          try { debugEl.remove(); } catch (err) {}
          debugEl = null;
        }
        if (debugRaf) { cancelAnimationFrame(debugRaf); debugRaf = 0; }
        closeTabChannel();
      }
    }
  };

  window.FocusGuard = FocusGuard;
  Object.defineProperty(window, 'AnswerProof', {
    value: Object.freeze({
      reset: resetAnswerProof,
      snapshot: answerProofSnapshot
    }),
    writable: false,
    configurable: false
  });
})();
