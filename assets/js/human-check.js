/* 真人准入 · Cloudflare Turnstile
 * 只在正式 Pages 域名启用；本地/预览环境直接跳过，由 Worker 的 secret 决定是否强制。
 * 对局创建接口返回 HUMAN_VERIFY_REQUIRED 时，自动完成一次校验并重试原请求。
 */
(function () {
  'use strict';

  const SITE_KEY = '0x4AAAAAAGf3j4JcsCFZSw8f';
  const HOST_RE = /(^|\.)java-arena\.pages\.dev$/i;
  const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  const TOKEN_TTL_MS = 4 * 60 * 1000;
  const VERIFY_TIMEOUT_MS = 22000;

  let widgetId = null;
  let container = null;
  let panel = null;
  let statusEl = null;
  let scriptPromise = null;
  let tokenPromise = null;
  let pending = null;
  let cachedToken = '';
  let cachedAt = 0;

  function enabled() {
    return HOST_RE.test(location.hostname) && !!SITE_KEY;
  }

  function loadScript() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (scriptPromise) return scriptPromise;
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error('安全校验组件加载失败，请检查网络后重试。'));
      };
      document.head.appendChild(script);
    });
    return scriptPromise;
  }

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text || '';
  }

  function showPanel() {
    if (panel) panel.style.display = 'flex';
  }

  function hidePanel() {
    if (panel) panel.style.display = 'none';
  }

  function ensureContainer() {
    if (container) return container;
    panel = document.createElement('div');
    panel.id = 'humanCheckPanel';
    panel.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:10050;display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:14px;background:rgba(6,12,24,.95);border:1px solid rgba(120,220,255,.35);box-shadow:0 10px 30px rgba(0,0,0,.4);color:#dff6ff;font:12px/1.4 -apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;box-sizing:border-box;width:min(332px,calc(100vw - 32px));';
    statusEl = document.createElement('div');
    statusEl.style.cssText = 'font-weight:600;letter-spacing:.02em;';
    statusEl.textContent = '安全校验 · 正在准备…';
    container = document.createElement('div');
    container.id = 'humanCheckSlot';
    container.style.cssText = 'min-height:1px;';
    panel.appendChild(statusEl);
    panel.appendChild(container);
    document.body.appendChild(panel);
    return container;
  }

  function ensureWidget() {
    if (widgetId != null && window.turnstile) return Promise.resolve(widgetId);
    return loadScript().then(() => {
      if (widgetId != null) return widgetId;
      ensureContainer();
      widgetId = window.turnstile.render(container, {
        sitekey: SITE_KEY,
        action: 'arena_match',
        size: 'flexible',
        execution: 'execute',
        appearance: 'always',
        theme: 'dark',
        language: 'zh-cn',
        callback: (token) => {
          cachedToken = String(token || '');
          cachedAt = Date.now();
          hidePanel();
          if (pending) {
            const p = pending;
            pending = null;
            p.resolve(cachedToken);
          }
        },
        'error-callback': (code) => {
          setStatus('安全校验未通过（' + String(code || 'UNKNOWN') + '），请刷新页面后重试。');
          if (pending) {
            const p = pending;
            pending = null;
            p.reject(new Error('安全校验未通过（' + String(code || 'UNKNOWN') + '），请重试。'));
          }
        },
        'expired-callback': () => {
          cachedToken = '';
          cachedAt = 0;
          setStatus('安全校验已过期，请重新完成验证。');
        }
      });
      return widgetId;
    });
  }

  function getToken() {
    if (cachedToken && Date.now() - cachedAt < TOKEN_TTL_MS) return Promise.resolve(cachedToken);
    if (tokenPromise) return tokenPromise;
    tokenPromise = ensureWidget().then(() => new Promise((resolve, reject) => {
      pending = { resolve, reject };
      const timer = setTimeout(() => {
        if (pending) {
          pending = null;
          setStatus('安全校验超时，请检查网络或刷新页面后重试。');
          reject(new Error('安全校验超时，请检查网络后重试。'));
        }
      }, VERIFY_TIMEOUT_MS);
      const settle = (fn) => (value) => { clearTimeout(timer); fn(value); };
      const original = pending;
      pending = {
        resolve: settle(original.resolve),
        reject: settle(original.reject)
      };
      try {
        showPanel();
        setStatus('安全校验 · 请完成下方验证');
        window.turnstile.execute(widgetId);
      } catch (err) {
        clearTimeout(timer);
        pending = null;
        setStatus('安全校验启动失败，请刷新页面后重试。');
        reject(new Error('安全校验启动失败，请刷新页面后重试。'));
      }
    })).finally(() => { tokenPromise = null; });
    return tokenPromise;
  }

  function resetWidget() {
    cachedToken = '';
    cachedAt = 0;
    if (widgetId != null && window.turnstile) {
      try { window.turnstile.reset(widgetId); } catch (_) {}
    }
  }

  async function verify() {
    if (!enabled()) return { ok: true, skipped: true };
    const api = window.ArenaAPI;
    if (!api || typeof api.humanVerify !== 'function') throw new Error('安全校验客户端未就绪，请刷新页面。');
    const token = await getToken();
    try {
      const res = await api.humanVerify(token);
      resetWidget();
      return res;
    } catch (err) {
      resetWidget();
      throw err;
    }
  }

  function needsHuman(err) {
    const code = String((err && err.data && err.data.code) || (err && err.code) || '');
    return code === 'HUMAN_VERIFY_REQUIRED';
  }

  async function sessionNeedsVerify() {
    const api = window.ArenaAPI;
    if (!api || typeof api.me !== 'function') return true;
    try {
      const data = await api.me();
      const human = data && data.human;
      const at = Number(human && human.verifiedAt || 0);
      const ttl = Number(human && human.ttlMs || 30 * 60 * 1000);
      return !(at > 0 && Date.now() - at < ttl);
    } catch (_) {
      // 读取会话失败时不要抢先弹 Turnstile；让原请求返回真实错误。
      return false;
    }
  }

  async function run(task) {
    // 先读服务端会话：已通过真人校验的用户直接走原请求，避免每局都先吃一次 403。
    // 未通过时在当前点击手势内启动 Turnstile，比等 403 回来后再 verify 更可靠。
    if (enabled() && !(cachedToken && Date.now() - cachedAt < TOKEN_TTL_MS)) {
      if (await sessionNeedsVerify()) await verify();
    }
    try {
      return await task();
    } catch (err) {
      if (!needsHuman(err)) throw err;
      await verify();
      return await task();
    }
  }

  window.HumanCheck = Object.freeze({
    enabled,
    verify,
    run,
    needsHuman
  });
})();
