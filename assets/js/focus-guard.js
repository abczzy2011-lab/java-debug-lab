/* 竞技答题监考 · Focus Guard
 * 浏览器无法阻止 Cmd/Ctrl+Tab，但可以检测离开答题页并锁定作答。
 * 切标签 / 切窗口 / 刷新离开页面 都会被记录；默认第 3 次判负或移出本局。
 * 计时不暂停，避免用切屏换取思考时间。
 */
(function () {
  'use strict';

  const STORE_PREFIX = 'arena_focus_guard_v1:';
  const MAX_STRIKES = 3;
  const DEDUPE_MS = 420;
  const ARM_MS = 600;
  const STORE_TTL = 6 * 60 * 60 * 1000;
  const TAB_CHANNEL_PREFIX = 'arena_focus_guard_tab_v1:';
  const POLL_MS = 1000;
  const INTEGRITY_MS = 900;

  let active = null;
  let els = null;
  let listenersBound = false;
  let noticeTimer = null;
  let countdownTimer = null;
  let pollTimer = null;
  let integrityTimer = null;
  let tabChannel = null;
  let tabId = '';

  function now() { return Date.now(); }
  function storageKey(key) { return STORE_PREFIX + key; }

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
    if (els && els.overlay && els.action && document.body.contains(els.overlay) && document.body.contains(els.action)) return els;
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
      + '</span><div class="fg-notice-copy"><b>竞技监考已开启</b><span id="fgNoticeText">切屏、切标签页或打开其他网页都会被记录。</span></div>'
      + '<button class="fg-notice-close" id="fgNoticeClose" type="button" aria-label="关闭监考提示">×</button>';

    const overlay = document.createElement('div');
    overlay.id = 'fgOverlay';
    overlay.className = 'fg-overlay';
    overlay.hidden = true;
    overlay.tabIndex = -1;
    overlay.innerHTML = '<div class="fg-aurora" aria-hidden="true"></div>'
      + '<div class="fg-panel" role="dialog" aria-modal="true" aria-labelledby="fgTitle">'
      + '<div class="fg-top"><span class="fg-kicker">FOCUS GUARD / 竞技监考</span><span class="fg-signal" aria-hidden="true"><i></i><i></i><i></i></span></div>'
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

    els = { notice, overlay };
    els.noticeText = notice.querySelector('#fgNoticeText');
    els.noticeClose = notice.querySelector('#fgNoticeClose');
    els.strikeMeta = overlay.querySelector('#fgStrikeMeta');
    els.title = overlay.querySelector('#fgTitle');
    els.body = overlay.querySelector('#fgBody');
    els.dots = Array.from(overlay.querySelectorAll('#fgDots i'));
    els.note = overlay.querySelector('#fgNote');
    els.action = overlay.querySelector('#fgAction');
    els.matchMeta = overlay.querySelector('#fgMatchMeta');

    els.noticeClose.addEventListener('click', () => { notice.hidden = true; });
    els.action.addEventListener('click', onAction);
    return els;
  }

  function showNotice(text, tone) {
    const ui = ensureUi();
    if (!ui) return;
    if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
    ui.noticeText.textContent = text;
    ui.notice.classList.toggle('warn', tone === 'warn');
    ui.notice.hidden = false;
    noticeTimer = setTimeout(() => { ui.notice.hidden = true; }, tone === 'warn' ? 7600 : 5600);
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
  }

  function renderWarning() {
    const ui = ensureUi();
    if (!ui || !active) return;
    active.finalizing = false;
    active.mode = 'warn';
    ui.overlay.hidden = false;
    ui.title.textContent = '检测到你离开了答题页';
    ui.body.textContent = active.opts.mode === 'team'
      ? '切屏、切换标签页或打开其他网页都会被记录。本题计时仍在继续。'
      : '切屏、切换标签页或打开其他网页都会被记录。本题计时仍在继续。';
    ui.note.textContent = '第 ' + active.strikes + ' 次记录 · 再发生 ' + (MAX_STRIKES - active.strikes) + ' 次将'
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
    active.mode = 'final';
    ui.overlay.hidden = false;
    const tampered = active.finalReason === 'ui-tamper';
    if (tampered) {
      ui.title.textContent = active.opts.mode === 'team' ? '你已被移出本局' : '反作弊判负';
      ui.body.textContent = active.opts.mode === 'team'
        ? '监测到监考遮罩被移除或篡改。你已失去本局作答资格，队友可以继续完成。'
        : '监测到监考遮罩被移除或篡改。本局按反作弊规则判负并结算。';
      ui.note.textContent = 'UI INTEGRITY · 完整性校验失败 · 判罚已生效';
    } else {
      ui.title.textContent = active.opts.finalTitle || (active.opts.mode === 'team' ? '你已被移出本局' : '本局已判负');
      ui.body.textContent = active.opts.finalBody || (active.opts.mode === 'team'
        ? '已记录第 3 次离开答题页。你已失去本局作答资格，队友可以继续完成。'
        : '已记录第 3 次离开答题页。本局按反作弊规则判负并结算。');
      ui.note.textContent = active.opts.finalNote || 'FOCUS GUARD · 第 3 次记录 · 判罚已生效';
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

  function reportStrike(kind) {
    if (!active || typeof active.opts.report !== 'function') return;
    const payload = {
      matchId: active.matchId,
      mode: active.opts.mode,
      event: kind,
      at: now()
    };
    Promise.resolve(active.opts.report(payload)).then(res => {
      if (!active || active.finalized) return;
      if (!res) return;
      const serverStrikes = Number(res.strikes);
      if (Number.isFinite(serverStrikes) && serverStrikes > active.strikes) {
        active.strikes = Math.min(MAX_STRIKES, serverStrikes);
        saveStrikes(active.key, active.strikes);
        if (active.mode === 'warn') {
          if (active.strikes >= MAX_STRIKES) finalize('server');
          else renderWarning();
        }
      }
      if (res.penalty && active.strikes >= MAX_STRIKES) finalize('server-penalty');
    }).catch(() => {});
  }

  function addStrike(kind) {
    if (!active || active.finalized) return;
    const t = now();
    if (t < active.armedAt) return;
    if (t - active.lastEventAt < DEDUPE_MS) return;
    active.lastEventAt = t;
    active.strikes = Math.min(MAX_STRIKES, active.strikes + 1);
    saveStrikes(active.key, active.strikes);
    reportStrike(kind);
    if (active.strikes >= MAX_STRIKES) finalize('strike');
    else {
      active.mode = 'warn';
      if (!document.hidden) renderWarning();
    }
  }

  function finalize(reason) {
    if (!active || active.finalized) return;
    active.finalized = true;
    active.finalReason = reason || 'strike';
    renderFinal();
    const opts = active.opts;
    const info = snapshot();
    let pending;
    try { pending = opts.onFinal ? opts.onFinal(info) : null; } catch (err) {}
    Promise.resolve(pending).then(() => {
      if (active) setFinalReady();
    }).catch(() => {
      if (active) {
        if (els) els.note.textContent = '判罚已记录 · 但结算请求失败，请返回大厅。';
        setFinalReady();
      }
    });
  }

  function onVisibility() {
    if (!active || active.finalized) return;
    if (document.hidden) {
      active.away = true;
      addStrike('tab');
    } else {
      active.away = false;
      if (active.strikes > 0 && active.mode === 'warn') {
        // 回到页面时保持警告层；倒计时从真正看见警告时开始。
        renderWarning();
      }
    }
  }

  function onBlur() {
    if (!active || active.finalized) return;
    active.away = true;
    addStrike('blur');
  }

  function onFocus() {
    if (!active || active.finalized) return;
    active.away = false;
    if (active.strikes > 0 && els) {
      if (active.mode === 'warn' && els.overlay.hidden) renderWarning();
      else {
        els.overlay.hidden = false;
        try { (els.action.disabled ? els.overlay : els.action).focus({ preventScroll: true }); } catch (err) {}
      }
    }
  }

  function onPageHide() {
    if (!active || active.finalized) return;
    active.away = true;
    addStrike('leave');
    // 页面即将卸载，本地记录已经落盘；下一次进入同一局会继续沿用。
  }

  function onBeforeUnload(event) {
    if (!active || active.finalized) return '';
    const message = '离开答题页会被记录为切屏，并可能被判负。确定离开？';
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
    if (strikes >= MAX_STRIKES) {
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
    active.opts = Object.assign({}, active.opts, {
      finalTitle: '同一对局已在另一个标签页打开',
      finalBody: '监考只允许一个标签页作答。请关闭另一个标签页后再进入本局；本标签页不会继续答题，也不会记录判罚。',
      finalButton: active.opts.mode === 'team' ? '返回 2V2 大厅' : '返回竞技场',
      finalNote: 'FOCUS GUARD · 单标签页保护'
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
    if (!active || active.finalized) return;
    const hidden = Boolean(document.hidden) || document.visibilityState === 'hidden';
    const focused = document.hasFocus();
    if (hidden || !focused) {
      if (active.away) return;
      active.away = true;
      addStrike(hidden ? 'tab' : 'blur');
    } else if (active.away) {
      active.away = false;
      if (active.strikes > 0 && active.mode === 'warn' && els && els.overlay.hidden) renderWarning();
    }
  }

  function checkIntegrity() {
    if (!active || active.finalized) return;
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

  function onFreeze() {
    if (!active || active.finalized) return;
    active.away = true;
    addStrike('leave');
  }

  function onResume() {
    if (!active || active.finalized) return;
    if (active.strikes > 0 && els && els.overlay.hidden) renderWarning();
  }

  function onPageShow(event) {
    if (!active || active.finalized) return;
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
    window.addEventListener('pagehide', onPageHide);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('beforeunload', onBeforeUnload);
    window.addEventListener('storage', onStorage);
    document.addEventListener('freeze', onFreeze);
    document.addEventListener('resume', onResume);
    pollTimer = setInterval(pollFocus, POLL_MS);
    integrityTimer = setInterval(checkIntegrity, INTEGRITY_MS);
  }

  const FocusGuard = {
    start(options) {
      const opts = options || {};
      if (!opts.key || !opts.matchId) throw new Error('FocusGuard.start requires key and matchId');
      if (active && active.key === opts.key && !active.finalized) {
        active.opts = Object.assign({}, active.opts, opts);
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
        armedAt: now() + ARM_MS,
        lastEventAt: 0,
        mode: 'idle',
        away: false,
        readyAt: 0,
        blocked: false,
        finalized: false,
        finalizing: false,
        finalReady: false
      };
      if (ui) {
        ui.overlay.hidden = true;
        ui.notice.hidden = true;
      }
      if (active.strikes > 0) {
        showNotice('本局已记录 ' + active.strikes + ' 次离开答题页 · 第 3 次将'
          + (active.opts.mode === 'team' ? '被移出本局' : '判负'), 'warn');
      } else {
        showNotice('切屏、切标签页或打开其他网页都会被记录 · 第 3 次将'
          + (active.opts.mode === 'team' ? '被移出本局' : '判负'));
      }
      openTabChannel(active.key);
      if (active.strikes >= MAX_STRIKES) {
        // 刷新后仍保留第 3 次记录：直接进入判罚层。
        finalize('restored');
      }
      return snapshot();
    },

    stop(options) {
      const opts = options || {};
      if (!active) {
        closeTabChannel();
        if (els) { els.overlay.hidden = true; els.notice.hidden = true; }
        return;
      }
      const key = active.key;
      active = null;
      closeTabChannel();
      if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
      if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
      if (els) {
        els.overlay.hidden = true;
        els.notice.hidden = true;
      }
      if (opts.clear) clearStrikes(key);
    },

    active() { return Boolean(active && !active.finalized); },
    state() { return snapshot(); },
    _test: {
      addStrike,
      finalize,
      reset() {
        active = null;
        listenersBound = false;
        document.removeEventListener('visibilitychange', onVisibility, true);
        document.removeEventListener('keydown', onKeyTrap, true);
        window.removeEventListener('blur', onBlur);
        window.removeEventListener('focus', onFocus);
        window.removeEventListener('pagehide', onPageHide);
        window.removeEventListener('pageshow', onPageShow);
        window.removeEventListener('beforeunload', onBeforeUnload);
        window.removeEventListener('storage', onStorage);
        document.removeEventListener('freeze', onFreeze);
        document.removeEventListener('resume', onResume);
        if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
        if (integrityTimer) { clearInterval(integrityTimer); integrityTimer = null; }
        closeTabChannel();
      }
    }
  };

  window.FocusGuard = FocusGuard;
})();
