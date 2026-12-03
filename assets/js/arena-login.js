/* AURORA ID — standalone terminal authentication.
 * No arena layout or game code is loaded here; only this page and the auth API.
 */
(function () {
  'use strict';

  const DEFAULT_API = 'https://java-arena-api.abczzy2011.workers.dev';
  const TOKEN_KEY = 'arena_token_v1';
  const API_KEY = 'arena_api_base_v1';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const USERNAME_RE = /^[\p{L}\p{N}_-]{2,64}$/u;
  const params = new URLSearchParams(location.search);
  const apiParam = params.get('api');
  const API_BASE = (apiParam || localStorage.getItem(API_KEY) || DEFAULT_API).replace(/\/+$/, '');
  if (apiParam) {
    try { localStorage.setItem(API_KEY, API_BASE); } catch (e) {}
  }

  const $ = (s) => document.querySelector(s);
  const next = resolveNext(params.get('next'));
  let mode = params.get('tab') === 'register' || location.hash === '#register' ? 'register' : 'login';
  let busy = false;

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
      if (!path.endsWith('/arena') && !path.endsWith('/arena.html')) return fallback;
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

    if (title) title.textContent = reg ? '创建 AURORA ID' : '身份核验';
    if (sub) sub.textContent = reg
      ? '使用邮箱创建 AURORA ID；账号只用于竞技匹配与战绩。'
      : '输入邮箱与密码，验证 AURORA ID；验证通过后进入竞技场。';
    if (command) command.textContent = reg ? 'auth register --email' : 'auth login --email';
    if (nickname) nickname.style.display = reg ? '' : 'none';
    if (hint) hint.textContent = reg ? '注册邮箱不会公开展示；昵称可稍后修改' : '用于登录的邮箱；老账号可直接输入用户名';
    if (submit) submit.textContent = reg ? '创建并进入' : '验证并进入';
    if (pwIndex) pwIndex.textContent = reg ? '03' : '02';
    if (user) user.placeholder = reg ? 'you@aurora.dev' : 'you@aurora.dev';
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
      const res = await fetch(API_BASE + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const text = await res.text();
      let data = {};
      try { data = text ? JSON.parse(text) : {}; } catch (e) {}
      if (!res.ok) throw new Error(data.error || data.message || ('认证失败（HTTP ' + res.status + '）'));
      return data;
    } catch (err) {
      if (err.name === 'AbortError') throw new Error('连接 AURORA API 超时，请稍后重试。');
      if (err instanceof TypeError) throw new Error('无法连接 AURORA API，请检查网络后重试。');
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
      showError('请输入有效邮箱，例如 you@aurora.dev；老账号也可输入用户名。');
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
    if (localStorage.getItem(TOKEN_KEY)) {
      setOutput('', 'local session token present // re-authentication will replace this identity');
    }
    setTimeout(() => {
      if (matchMedia('(pointer:fine)').matches) $('#authUsername')?.focus({ preventScroll: true });
    }, 140);
  }

  init();
})();
