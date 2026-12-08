/* 极光身份 — standalone terminal authentication.
 * No arena layout or game code is loaded here; only this page and the auth API.
 */
(function () {
  'use strict';

  const DEFAULT_API = 'https://java-arena-api.abczzy2011.workers.dev';
  const PAGES_HOST_RE = /(^|\.)pages\.dev$/i;
  const CANONICAL_PAGES_ORIGIN = 'https://java-arena.pages.dev';
  const TOKEN_KEY = 'arena_token_v1';
  const TOKEN_COOKIE = 'arena_session_v1';
  const TOKEN_MAX_AGE = 86400; // 24h：登录后 24 小时内免重复登录
  const API_KEY = 'arena_api_base_v1';

  function readSessionCookie() {
    try {
      const parts = String(document.cookie || '').split(';');
      for (let i = 0; i < parts.length; i += 1) {
        const item = parts[i].trim();
        if (item.indexOf(TOKEN_COOKIE + '=') === 0) return decodeURIComponent(item.slice(TOKEN_COOKIE.length + 1));
      }
    } catch (e) {}
    return '';
  }
  function writeSessionCookie(token) {
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = TOKEN_COOKIE + '=' + encodeURIComponent(token) + '; Path=/; Max-Age=' + TOKEN_MAX_AGE + '; SameSite=Lax' + secure;
    } catch (e) {}
  }
  function clearSessionCookie() {
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = TOKEN_COOKIE + '=; Path=/; Max-Age=0; SameSite=Lax' + secure;
    } catch (e) {}
  }
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const USERNAME_RE = /^[\p{L}\p{N}_-]{2,64}$/u;
  const params = new URLSearchParams(location.search);
  function sanitizeApiBase(raw) {
    const value = String(raw || '').trim();
    if (!value) return '';
    if (PAGES_HOST_RE.test(location.hostname) && (value.includes('workers.dev') || PAGES_HOST_RE.test(value))) return '';
    return value.replace(/\/+$/, '');
  }
  const apiParam = sanitizeApiBase(params.get('api'));
  // Pages 同源 /api/* 由 functions/api 代理到 Worker，避免直连被污染的 *.workers.dev。
  // 预览部署没有 Functions，统一回到正式 Pages 的同源 API。
  const canonicalPagesBase = () => location.hostname === 'java-arena.pages.dev' ? location.origin : CANONICAL_PAGES_ORIGIN;
  const defaultApi = PAGES_HOST_RE.test(location.hostname) ? canonicalPagesBase() : DEFAULT_API;
  const storedApi = localStorage.getItem(API_KEY);
  const API_BASE = (apiParam
    || (PAGES_HOST_RE.test(location.hostname) && (!storedApi || storedApi.includes('workers.dev') || PAGES_HOST_RE.test(storedApi)) ? canonicalPagesBase() : storedApi)
    || defaultApi).replace(/\/+$/, '');
  let requestBase = API_BASE;
  if (apiParam) {
    try { localStorage.setItem(API_KEY, API_BASE); } catch (e) {}
  }

  const $ = (s) => document.querySelector(s);
  const next = canonicalTarget(resolveNext(params.get('next')));
  let mode = params.get('tab') === 'register' || location.hash === '#register' ? 'register' : 'login';
  let busy = false;

  function canonicalTarget(path) {
    if (PAGES_HOST_RE.test(location.hostname) && location.hostname !== 'java-arena.pages.dev') {
      return CANONICAL_PAGES_ORIGIN + (path.charAt(0) === '/' ? path : '/' + path);
    }
    return path;
  }

  function defaultNext() {
    const page = location.pathname.split('/').pop() || '';
    return (page === 'login' ? 'arena' : 'arena.html') + '#home';
  }

  function resolveNext(raw) {
    const fallback = defaultNext();
    if (!raw) return fallback;
    try {
      const url = new URL(raw, location.href);
      if (url.origin !== location.origin) return fallback;
      const path = url.pathname.replace(/\/+$/, '');
      const allowedPaths = new Set([
        '/arena', '/arena.html',
        '/team', '/team.html',
        '/team5', '/team5.html',
        '/cards', '/cards.html',
        '/cards-preview', '/cards-preview.html',
        '/groups', '/groups.html',
        '/chat', '/chat.html',
        '/history', '/history.html'
      ]);
      if (!allowedPaths.has(path)) return fallback;
      return url.pathname + url.search + url.hash;
    } catch (e) {
      return fallback;
    }
  }

  function setMode(nextMode) {
    mode = nextMode === 'register' ? 'register' : 'login';
    const reg = mode === 'register';
    const title = $('#authTitle');
    const sub = $('#authSub');
    const command = $('#authCommand');
    const nickname = $('#nicknameField');
    const hint = $('#authIdentityHint');
    const submit = $('#authSubmit');
    const pwIndex = $('#authPasswordIndex');
    const user = $('#authUsername');
    const pw = $('#authPassword');

    if (title) title.textContent = reg ? '创建极光身份' : '身份核验';
    if (sub) sub.textContent = reg
      ? '邮箱 + 密码，创建竞技身份'
      : '邮箱 / 用户名 + 密码';
    if (command) command.textContent = reg ? 'auth register --email' : 'auth login --email';
    if (nickname) nickname.style.display = reg ? '' : 'none';
    if (hint) hint.textContent = reg ? '注册邮箱不会公开展示；昵称可稍后修改' : '用于登录的邮箱；老账号可直接输入用户名';
    if (submit) submit.textContent = reg ? '创建并进入' : '验证并进入';
    if (pwIndex) pwIndex.textContent = reg ? '03' : '02';
    if (user) user.placeholder = 'you@example.com';
    if (pw) pw.autocomplete = reg ? 'new-password' : 'current-password';

    const switchEl = $('#authSwitch');
    if (switchEl) {
      switchEl.innerHTML = reg
        ? '已经有账号？<button type="button" data-auth-tab="login">直接登录</button>'
        : '还没有账号？<button type="button" data-auth-tab="register">用邮箱 + 密码注册</button>';
    }
    document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
      const active = tab.dataset.authTab === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    clearError();
    clearOutput();
    try { history.replaceState(null, '', location.pathname + location.search + (reg ? '#register' : '#login')); } catch (e) {}
    if (user && matchMedia('(pointer:fine)').matches) user.focus({ preventScroll: true });
  }

  function clearError() {
    const el = $('#authError');
    if (!el) return;
    el.textContent = '';
    el.classList.remove('show');
  }

  function showError(message) {
    const el = $('#authError');
    if (!el) return;
    el.textContent = message || '认证失败';
    el.classList.add('show');
  }

  function clearOutput() {
    const out = $('#authOutput');
    if (out) out.innerHTML = '';
  }

  function setOutput(kind, message) {
    const out = $('#authOutput');
    if (!out) return;
    out.innerHTML = '';
    const line = document.createElement('div');
    line.className = 'term-output-line ' + kind;
    line.textContent = message;
    out.appendChild(line);
  }

  function isEmail(value) { return EMAIL_RE.test(value); }

  function nicknameFromEmail(email) {
    return email.split('@')[0].replace(/[^A-Za-z0-9_\u4e00-\u9fa5]/g, '').slice(0, 16);
  }

  async function request(path, payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const init = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      };
      let res = await fetch(requestBase + path, init);
      let text = await res.text();
      // 页面或 localStorage 仍指向旧预览时，POST 会被静态托管 405；自动改走正式站。
      if (res.status === 405 && PAGES_HOST_RE.test(location.hostname)) {
        const canonical = canonicalPagesBase();
        if (requestBase !== canonical) {
          requestBase = canonical;
          try { localStorage.setItem(API_KEY, canonical); } catch (e) {}
          res = await fetch(canonical + path, init);
          text = await res.text();
        }
      }
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch (e) {}
      if (!res.ok) throw new Error(data.error || data.message || ('认证失败（HTTP ' + res.status + '）'));
      return data;
    } catch (err) {
      if (err.name === 'AbortError') throw new Error('连接认证服务超时，请稍后重试。');
      if (err instanceof TypeError) throw new Error('无法连接认证服务，请检查网络后重试。');
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    clearError();
    clearOutput();

    const identity = ($('#authUsername')?.value || '').trim();
    const password = $('#authPassword')?.value || '';
    const reg = mode === 'register';
    const email = identity.toLowerCase();

    if (!identity) {
      showError('请输入邮箱地址。');
      $('#authUsername')?.focus();
      return;
    }
    if (identity.length > 64) {
      showError('邮箱最多 64 个字符。');
      $('#authUsername')?.focus();
      return;
    }
    if (!isEmail(identity) && !USERNAME_RE.test(identity)) {
      showError('请输入有效邮箱，例如 you@example.com；老账号也可输入用户名。');
      $('#authUsername')?.focus();
      return;
    }
    if (reg && !isEmail(identity)) {
      showError('注册请使用有效邮箱地址。');
      $('#authUsername')?.focus();
      return;
    }
    if (password.length < 6) {
      showError('密码至少 6 位。');
      $('#authPassword')?.focus();
      return;
    }
    if (password.length > 72) {
      showError('密码最多 72 位。');
      $('#authPassword')?.focus();
      return;
    }

    let nickname = ($('#authNickname')?.value || '').trim();
    if (nickname.length > 16) nickname = nickname.slice(0, 16);
    if (!nickname && reg) nickname = nicknameFromEmail(email);

    busy = true;
    const btn = $('#authSubmit');
    const oldLabel = btn?.textContent || '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="spin"></span> 连接中…';
    }

    try {
      const payload = reg
        ? { username: email, password: password, nickname: nickname || undefined }
        : { email: identity, username: identity, password: password };
      const data = reg ? await request('/api/register', payload) : await request('/api/login', payload);
      if (!data || !data.token) throw new Error('服务器没有返回登录凭证');

      try { localStorage.setItem(TOKEN_KEY, data.token); } catch (e) {}
      writeSessionCookie(data.token);
      // 登录结束只播一次身份核验过场；刷新、后退不会重播。
      try { sessionStorage.setItem('arena_intro_pending_v1', '1'); } catch (e) {}
      try { sessionStorage.removeItem('arena_guest_v1'); } catch (e) {}
      if (data.user) {
        try { localStorage.setItem('arena_profile_v1', JSON.stringify(data.user)); } catch (e) {}
      }

      const grant = reg ? 'ACCOUNT CREATED' : 'ACCESS GRANTED';
      const display = (data.user && data.user.nickname) || nickname || identity;
      setOutput('ok', grant + ' // ' + display);
      const command = $('#authCommand');
      if (command) command.textContent = 'auth --session established';
      $('.auth-terminal')?.classList.add('is-granted');
      if (btn) btn.textContent = '✓ ' + grant;

      await sleep(matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 520);
      location.replace(next);
    } catch (err) {
      setOutput('err', err.message || 'authentication failed');
      showError(err.message || '认证失败，请重试。');
      if (btn) btn.textContent = oldLabel;
    } finally {
      busy = false;
      if (btn) {
        btn.disabled = false;
        if (!btn.textContent || btn.textContent.indexOf('✓') === 0) btn.textContent = oldLabel;
      }
    }
  }

  async function verifySession(token) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const res = await fetch(requestBase + '/api/me', {
        headers: { 'Accept': 'application/json', 'Authorization': 'Bearer ' + token },
        signal: controller.signal,
        cache: 'no-store'
      });
      const text = await res.text();
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch (e) {}
      if (!res.ok) {
        const err = new Error(data.error || data.message || ('HTTP ' + res.status));
        err.status = res.status;
        throw err;
      }
      return data.user || data.me || data;
    } catch (err) {
      if (err.name === 'AbortError') throw new Error('本机会话验证超时');
      if (err instanceof TypeError) throw new Error('无法连接认证服务');
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  async function restoreSession(token) {
    setOutput('', 'SESSION FOUND // 正在验证本机登录状态…');
    const command = $('#authCommand');
    if (command) command.textContent = 'auth --restore';
    try {
      const user = await verifySession(token);
      try { localStorage.setItem(TOKEN_KEY, token); } catch (e) {}
      writeSessionCookie(token);
      const display = (user && (user.nickname || user.username)) || 'identity';
      setOutput('ok', 'SESSION RESTORED // ' + display);
      if (command) command.textContent = 'auth --session restored';
      $('.auth-terminal')?.classList.add('is-granted');
      await sleep(matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 460);
      location.replace(next);
      return true;
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        try { localStorage.removeItem(TOKEN_KEY); } catch (e) {}
        clearSessionCookie();
        setOutput('err', '本机登录已过期，请重新验证。');
      } else {
        setOutput('', '本机登录凭证仍在，网络恢复后可直接进入。');
        showError(err.message || '本机会话验证失败');
      }
      setTimeout(() => $('#authUsername')?.focus({ preventScroll: true }), 140);
      return false;
    }
  }

  function init() {
    const last = $('#authLastLogin');
    if (last) {
      const d = new Date();
      last.textContent = 'Last login: ' + d.toLocaleString('en-US', {
        month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
      }) + ' on ttys001';
    }

    const back = $('#loginBack');
    const guest = $('#guestBtn');
    if (back) back.href = next;
    if (guest) guest.href = next;

    function leaveAsGuest() {
      try { sessionStorage.setItem('arena_guest_v1', '1'); } catch (e) {}
    }
    back?.addEventListener('click', leaveAsGuest);
    guest?.addEventListener('click', leaveAsGuest);

    $('#authForm')?.addEventListener('submit', submit);
    document.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-auth-tab]');
      if (tab) { event.preventDefault(); setMode(tab.dataset.authTab); }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !busy) {
        try { sessionStorage.setItem('arena_guest_v1', '1'); } catch (e) {}
        location.href = next;
      }
    });

    setMode(mode);
    let existing = '';
    try { existing = localStorage.getItem(TOKEN_KEY) || readSessionCookie() || ''; } catch (e) {}
    if (existing && params.get('switch') !== '1') {
      restoreSession(existing);
    } else {
      setTimeout(() => {
        if (matchMedia('(pointer:fine)').matches) $('#authUsername')?.focus({ preventScroll: true });
      }, 140);
    }
  }

  init();
})();
