/*
 * 极光竞技场 · ACCESS GATE 开屏动画
 * 纯前端过场：身份认证、环形扫描、竞技场徽记与准入展开。
 * 用户可在过场内关闭，也可在个人主页“体验设置”中重新开启。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'arena_intro_enabled_v1';
  var MAX_LOG_LINES = 5;
  var REDUCED = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var active = null;
  var previousFocus = null;

  function q(sel, root) { return (root || document).querySelector(sel); }

  function readEnabled() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value == null ? true : value !== '0';
    } catch (err) {
      return true;
    }
  }

  function writeEnabled(enabled) {
    try { window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (err) {}
  }

  function notifyEnabled(enabled) {
    try {
      document.dispatchEvent(new CustomEvent('arena:intro-enabled', { detail: { enabled: Boolean(enabled) } }));
    } catch (err) {}
  }

  function isEnabled() { return readEnabled(); }
  function isPlaying() { return Boolean(active); }

  function logoMarkup() {
    return '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">'
      + '<path d="M20 3 35 11.5v17L20 37 5 28.5v-17L20 3Z" stroke="currentColor" stroke-width="1.1" opacity=".85"/>'
      + '<path d="M20 9 29.5 14.5v11L20 31l-9.5-5.5v-11L20 9Z" stroke="#E9C98B" stroke-width=".9" opacity=".8"/>'
      + '<path d="M20 9v22M10.5 14.5 29.5 25.5M29.5 14.5 10.5 25.5" stroke="currentColor" stroke-width=".7" opacity=".42"/>'
      + '<circle cx="20" cy="20" r="2.4" fill="#EAFFF9"/>'
      + '<circle cx="20" cy="20" r="6" stroke="currentColor" stroke-width=".65" opacity=".5"/>'
      + '</svg>';
  }

  function fingerprintMarkup() {
    return '<svg class="ai-print" viewBox="0 0 100 100" fill="none" aria-hidden="true">'
      + '<path d="M50 18c-14 0-25 9-25 22 0 8 4 14 8 18" stroke="currentColor" stroke-width=".8" opacity=".7"/>'
      + '<path d="M50 23c-11 0-19 8-19 18 0 7 3 12 7 16" stroke="currentColor" stroke-width=".8" opacity=".55"/>'
      + '<path d="M50 29c-8 0-14 6-14 13 0 6 2 10 6 14" stroke="currentColor" stroke-width=".8" opacity=".45"/>'
      + '<path d="M50 35c-5 0-8 3-8 8 0 5 2 8 5 11" stroke="currentColor" stroke-width=".8" opacity=".38"/>'
      + '<path d="M50 18c14 0 25 9 25 22 0 8-4 14-8 18" stroke="currentColor" stroke-width=".8" opacity=".7"/>'
      + '<path d="M50 23c11 0 19 8 19 18 0 7-3 12-7 16" stroke="currentColor" stroke-width=".8" opacity=".55"/>'
      + '<path d="M50 29c8 0 14 6 14 13 0 6-2 10-6 14" stroke="currentColor" stroke-width=".8" opacity=".45"/>'
      + '<path d="M50 35c5 0 8 3 8 8 0 5-2 8-5 11" stroke="currentColor" stroke-width=".8" opacity=".38"/>'
      + '<path d="M50 42v31" stroke="currentColor" stroke-width=".8" opacity=".3"/>'
      + '</svg>';
  }

  function build() {
    var el = document.createElement('div');
    el.id = 'arenaIntro';
    el.className = 'arena-intro';
    el.tabIndex = -1;
    el.setAttribute('data-phase', 'boot');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', '极光竞技场身份认证开屏动画');
    el.innerHTML = ''
      + '<div class="ai-curtain ai-curtain-l" aria-hidden="true"></div>'
      + '<div class="ai-curtain ai-curtain-r" aria-hidden="true"></div>'
      + '<div class="ai-flash" aria-hidden="true"></div>'
      + '<div class="ai-grid" aria-hidden="true"></div>'
      + '<div class="ai-aurora" aria-hidden="true"></div>'
      + '<div class="ai-rail ai-rail-l" aria-hidden="true">'
      + '<span>NODE / APAC-07</span><span>LINK / AES-256</span><span>SEASON / S1 极光</span><span>CLEARANCE / CHALLENGER</span>'
      + '</div>'
      + '<div class="ai-rail ai-rail-r" aria-hidden="true">'
      + '<span>0x7F4A / 90C2</span><span>SYNC / 12ms</span><span>BIOMETRIC / MATCHED</span><span>GATE / OPEN</span>'
      + '</div>'
      + '<header class="ai-top">'
      + '<div class="ai-brand"><div class="ai-brand-mark">' + logoMarkup() + '</div><div class="ai-brand-copy"><b>极光</b><span>ARENA / ACCESS GATE</span></div></div>'
      + '<div class="ai-top-meta"><span>SECURE HANDSHAKE</span><span>S1 · 极光</span></div>'
      + '</header>'
      + '<main class="ai-stage">'
      + '<span class="ai-corner tl"></span><span class="ai-corner tr"></span><span class="ai-corner bl"></span><span class="ai-corner br"></span>'
      + '<div class="ai-stage-head"><span class="ai-kicker">IDENTITY PROTOCOL // 身份认证</span><span class="ai-code" id="aiCode">TOKEN / INITIALIZING</span></div>'
      + '<section class="ai-reactor" aria-hidden="true">'
      + '<div class="ai-orbit ai-orbit-a"></div><div class="ai-orbit ai-orbit-b"></div><div class="ai-orbit ai-orbit-c"></div>'
      + '<div class="ai-ticks"></div><div class="ai-brackets"><i></i><i></i><i></i><i></i></div>'
      + '<div class="ai-fingerprint">' + fingerprintMarkup() + '</div>'
      + '<div class="ai-core"><div class="ai-core-hex">' + logoMarkup() + '</div><div class="ai-core-glow"></div></div>'
      + '<div class="ai-scan"></div><div class="ai-scan-dot"></div>'
      + '</section>'
      + '<section class="ai-copy">'
      + '<div class="ai-kicker-sub">BIOMETRIC LINK · SECURE ACCESS</div>'
      + '<h1 class="ai-title">身份核验<em>IDENTITY VERIFICATION</em></h1>'
      + '<div class="ai-status" id="aiStatus" aria-live="polite">建立加密链路 / ESTABLISHING SECURE LINK</div>'
      + '<div class="ai-progress-track"><i id="aiProgressFill"></i><span></span><span></span><span></span></div>'
      + '<div class="ai-progress-meta"><b id="aiPct">00</b><span id="aiPhaseLabel">BOOT</span><span>GATE / 01</span></div>'
      + '</section>'
      + '<div class="ai-idcard" id="aiIdcard">'
      + '<div class="ai-id-avatar"><div class="ai-id-avatar-inner">' + logoMarkup() + '</div><span>ID</span></div>'
      + '<div class="ai-id-copy"><span class="ai-id-kicker">OPERATIVE TOKEN // S1</span><b id="aiHandle">GUEST // LIMITED</b><small id="aiRole">极光 CLEARANCE · VISITOR</small></div>'
      + '<div class="ai-id-seal"><span>VERIFIED</span><b>✓</b></div>'
      + '</div>'
      + '<div class="ai-terminal" aria-hidden="true"><div class="ai-terminal-head"><span>GATE LOG</span><span>LIVE / ENCRYPTED</span></div><div class="ai-log" id="aiLog"></div></div>'
      + '<div class="ai-grant" id="aiGrant" aria-hidden="true"><div class="ai-grant-line"></div><span class="ai-grant-kicker">极光 ARENA // S1</span><b>ACCESS</b><strong data-ghost="GRANTED">GRANTED</strong><em>欢迎进入极光竞技场</em><i class="ai-grant-rule"></i></div>'
      + '</main>'
      + '<footer class="ai-footer">'
      + '<div class="ai-foot-note"><span class="ai-live-dot"></span>SECURE GATE · SESSION ENCRYPTED <span class="ai-key">ESC</span> 跳过</div>'
      + '<div class="ai-actions"><button class="ai-skip" id="aiSkip" type="button">跳过 / SKIP</button><button class="ai-disable" id="aiDisable" type="button">关闭开屏动画</button></div>'
      + '</footer>';
    return el;
  }

  function setPhase(el, phase, pct, status, label) {
    if (!el) return;
    el.setAttribute('data-phase', phase);
    var fill = q('#aiProgressFill', el);
    var pctEl = q('#aiPct', el);
    var statusEl = q('#aiStatus', el);
    var labelEl = q('#aiPhaseLabel', el);
    var codeEl = q('#aiCode', el);
    if (fill) fill.style.width = String(Math.max(0, Math.min(100, pct))) + '%';
    if (pctEl) pctEl.textContent = String(Math.max(0, Math.min(100, pct))).padStart(2, '0');
    if (statusEl && status) statusEl.textContent = status;
    if (labelEl && label) labelEl.textContent = label;
    if (codeEl) codeEl.textContent = 'TOKEN / ' + (label || 'BOOT');
  }

  function appendLog(el, text, tone) {
    var log = q('#aiLog', el);
    if (!log) return;
    var line = document.createElement('div');
    line.className = 'ai-log-line' + (tone ? ' ' + tone : '');
    line.innerHTML = '<span>›</span>';
    line.appendChild(document.createTextNode(' ' + text));
    log.appendChild(line);
    while (log.children.length > MAX_LOG_LINES) log.removeChild(log.firstChild);
  }

  function identityLabel() {
    var chip = q('#userChip b');
    if (!chip) return { handle: 'GUEST // LIMITED', role: '极光 CLEARANCE · VISITOR' };
    var name = String(chip.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 22);
    return name
      ? { handle: 'PLAYER // ' + name, role: 'S1 · 极光 CLEARANCE' }
      : { handle: 'GUEST // LIMITED', role: '极光 CLEARANCE · VISITOR' };
  }

  function paintIdentity(el) {
    if (!el) return;
    var info = identityLabel();
    var handle = q('#aiHandle', el);
    var role = q('#aiRole', el);
    if (handle) handle.textContent = info.handle;
    if (role) role.textContent = info.role;
  }

  function clearTimers(run) {
    if (!run) return;
    run.timers.forEach(function (timer) { window.clearTimeout(timer); });
    run.timers = [];
  }

  function restoreFocus() {
    if (!previousFocus || typeof previousFocus.focus !== 'function') return;
    try {
      if (document.contains(previousFocus)) previousFocus.focus({ preventScroll: true });
    } catch (err) {}
    previousFocus = null;
  }

  function finish() {
    var run = active;
    if (!run || run.finishing) return;
    run.finishing = true;
    clearTimers(run);
    if (run.observer) { try { run.observer.disconnect(); } catch (err) {} }
    if (run.hiddenHandler) document.removeEventListener('visibilitychange', run.hiddenHandler);
    if (run.el) {
      run.el.setAttribute('data-phase', 'exit');
      run.el.setAttribute('aria-hidden', 'true');
      run.el.classList.remove('is-on');
      run.el.classList.add('is-exiting');
    }
    document.body.classList.remove('arena-intro-open');
    window.clearTimeout(run.removeTimer);
    run.removeTimer = window.setTimeout(function () {
      if (run.el && run.el.parentNode) run.el.parentNode.removeChild(run.el);
      if (active === run) active = null;
      restoreFocus();
      try { window.dispatchEvent(new CustomEvent('arena:intro-done')); } catch (err) {}
    }, REDUCED ? 260 : 720);
  }

  function startTimeline(run) {
    var el = run.el;
    if (!el) return;
    el.classList.add('is-on');
    el.setAttribute('aria-hidden', 'false');
    setPhase(el, 'boot', 0, '建立加密链路 / ESTABLISHING SECURE LINK', 'BOOT');
    appendLog(el, 'secure socket // opening', 'cyan');
    var schedule = REDUCED
      ? [90, 190, 300, 430, 560]
      : [260, 720, 1240, 1740, 2250];
    var phases = [
      ['scan', 26, '扫描竞技场签名 / SCANNING ARENA SIGNATURE', 'SCAN', 'arena signature // S1-极光'],
      ['identity', 52, '匹配身份令牌 / MATCHING IDENTITY TOKEN', 'IDENTITY', 'identity token // matched'],
      ['verify', 78, '校验参赛资格 / VERIFYING CLEARANCE', 'VERIFY', 'clearance // challenger'],
      ['grant', 100, '准入通过 / ACCESS GRANTED', 'GRANTED', 'access // granted'],
    ];
    phases.forEach(function (item, index) {
      var timer = window.setTimeout(function () {
        if (!active || active !== run || run.finishing) return;
        setPhase(el, item[0], item[1], item[2], item[3]);
        appendLog(el, item[4], item[0] === 'grant' ? 'gold' : '');
        if (item[0] === 'identity') paintIdentity(el);
      }, schedule[index]);
      run.timers.push(timer);
    });
    var endTimer = window.setTimeout(function () {
      if (!active || active !== run || run.finishing) return;
      appendLog(el, 'gate // opening', 'gold');
      finish();
    }, REDUCED ? 700 : 2560);
    run.timers.push(endTimer);
  }

  function play(options) {
    var opts = options || {};
    if (active) return false;
    if (!opts.force && !isEnabled()) return false;
    if (!document.body) return false;
    previousFocus = document.activeElement;
    var el = build();
    document.body.appendChild(el);
    document.body.classList.add('arena-intro-open');
    var run = {
      el: el,
      timers: [],
      finishing: false,
      observer: null,
      hiddenHandler: null,
      removeTimer: 0,
    };
    active = run;

    var skip = q('#aiSkip', el);
    var disable = q('#aiDisable', el);
    if (skip) skip.addEventListener('click', finish);
    if (disable) {
      disable.addEventListener('click', function () {
        writeEnabled(false);
        notifyEnabled(false);
        finish();
      });
    }
    el.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      }
    });
    try {
      var slot = q('#authSlot');
      if (slot && window.MutationObserver) {
        run.observer = new MutationObserver(function () { paintIdentity(el); });
        run.observer.observe(slot, { childList: true, subtree: true, characterData: true });
      }
    } catch (err) {}
    paintIdentity(el);

    if (document.hidden) {
      run.hiddenHandler = function () {
        if (!document.hidden) {
          document.removeEventListener('visibilitychange', run.hiddenHandler);
          run.hiddenHandler = null;
          if (active === run && !run.finishing) startTimeline(run);
        }
      };
      document.addEventListener('visibilitychange', run.hiddenHandler);
    } else {
      startTimeline(run);
    }
    window.setTimeout(function () {
      if (active === run && !run.finishing) {
        try { el.focus({ preventScroll: true }); } catch (err) {}
      }
    }, 80);
    return true;
  }

  function setEnabled(enabled) {
    enabled = Boolean(enabled);
    writeEnabled(enabled);
    notifyEnabled(enabled);
    return enabled;
  }

  function init() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    var params = new URLSearchParams(window.location.search);
    var introParam = params.get('intro');
    if (introParam === '0' || introParam === 'off') return;
    if (introParam === '1' || introParam === 'on') {
      play({ force: true });
      return;
    }
    // 排行榜是数据页，直达或刷新 #board 时不再重播身份核验过场。
    if ((window.location.hash || '').replace(/^#/, '') === 'board') return;
    if (isEnabled()) play();
  }

  window.ArenaIntro = {
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    isPlaying: isPlaying,
    play: play,
    finish: finish,
    key: STORAGE_KEY,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
