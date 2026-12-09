/* Arena API client — Cloudflare Worker + D1
 * 所有竞技数据走真实后端；本地只缓存 token 和最后一次 profile。
 */
(function () {
  'use strict';

  const DEFAULT_BASE = 'https://java-arena-api.abczzy2011.workers.dev';
  const PAGES_HOST_RE = /(^|\.)pages\.dev$/i;
  const CANONICAL_PAGES_ORIGIN = 'https://java-arena.pages.dev';
  const TOKEN_KEY = 'arena_token_v1';
  const TOKEN_COOKIE = 'arena_session_v1';
  const TOKEN_MAX_AGE = 86400; // 24h：登录后 24 小时内免重复登录
  const BASE_KEY = 'arena_api_base_v1';
  const DEVICE_KEY = 'arena_device_key_v1';

  function readCookie(name) {
    try {
      const parts = String(document.cookie || '').split(';');
      for (let i = 0; i < parts.length; i += 1) {
        const item = parts[i].trim();
        if (item.indexOf(name + '=') === 0) return decodeURIComponent(item.slice(name.length + 1));
      }
    } catch (e) {}
    return '';
  }
  function writeCookie(name, value, maxAge) {
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = name + '=' + encodeURIComponent(value) + '; Path=/; Max-Age=' + maxAge + '; SameSite=Lax' + secure;
    } catch (e) {}
  }
  function clearCookie(name) {
    try {
      const secure = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = name + '=; Path=/; Max-Age=0; SameSite=Lax' + secure;
    } catch (e) {}
  }

  // 设备密钥保存在本地，只随登录/请求头发给服务端；它不写进 token，
  // 因此只偷走 token 的脚本没有这台设备的 key，会话会被服务端撤销。
  function showWalletFrozenNotice(message) {
    try {
      if (document.getElementById('arena-frozen-notice')) return;
      const box = document.createElement('div');
      box.id = 'arena-frozen-notice';
      box.setAttribute('role', 'alert');
      box.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;max-width:min(560px,calc(100vw - 32px));padding:12px 18px;border:1px solid rgba(255,96,130,.55);border-radius:12px;background:rgba(28,8,18,.96);color:#ffd7df;font:600 13px/1.5 system-ui,-apple-system,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45);text-align:center;';
      box.textContent = '钱包已被风控冻结：' + (message || '账本与余额不一致') + '。购买、抽卡和装备已暂停。';
      document.body.appendChild(box);
      setTimeout(() => { try { box.remove(); } catch (e) {} }, 9000);
    } catch (e) {}
  }

  function ensureDeviceKey() {
    try {
      const stored = localStorage.getItem(DEVICE_KEY) || '';
      if (/^[A-Za-z0-9_-]{16,128}$/.test(stored)) return stored;
      const bytes = new Uint8Array(24);
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
      else for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
      const key = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(DEVICE_KEY, key);
      return key;
    } catch (e) { return ''; }
  }

  // Pages 上的前端优先走同源 /api/*（functions/api 代理到 Worker）。
  // 这样中国大陆网络不会直连被污染的 *.workers.dev，避免登录超时。
  function defaultBase() {
    // 预览部署没有 /api 代理，统一回到正式 Pages 的同源 API。
    if (PAGES_HOST_RE.test(location.hostname)) return canonicalPagesBase();
    return DEFAULT_BASE;
  }

  function canonicalPagesBase() {
    return location.hostname === 'java-arena.pages.dev' ? location.origin : CANONICAL_PAGES_ORIGIN;
  }

  function sanitizeApiBase(raw) {
    const value = String(raw || '').trim();
    if (!value) return '';
    // Pages 页面只信正式站同源代理；忽略旧的预览域名和 workers.dev 直连。
    if (PAGES_HOST_RE.test(location.hostname) && (value.includes('workers.dev') || PAGES_HOST_RE.test(value))) return '';
    return value.replace(/\/+$/, '');
  }

  function base() {
    const q = sanitizeApiBase(new URLSearchParams(location.search).get('api'));
    if (q) return q;
    const stored = sanitizeApiBase(localStorage.getItem(BASE_KEY));
    // 旧版本可能把 workers.dev 或某个预览部署存进 localStorage；
    // Pages 上强制改回正式站同源代理，避免 POST 落到没有 Functions 的旧部署。
    if (PAGES_HOST_RE.test(location.hostname) && !stored) {
      return canonicalPagesBase();
    }
    return (stored || defaultBase()).replace(/\/$/, '');
  }

  function elapsedClock() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  class ArenaApi {
    constructor() {
      this.base = base();
      this.token = localStorage.getItem(TOKEN_KEY) || readCookie(TOKEN_COOKIE) || '';
      if (this.token) { try { localStorage.setItem(TOKEN_KEY, this.token); } catch (e) {} }
      this.deviceKey = ensureDeviceKey();
      this.timeout = 12000;
      this.metrics = { requests: 0, totalMs: 0, errors: 0, lastMs: 0, lastPath: '', lastAt: 0 };
    }
    setBase(url) {
      if (!url) return;
      this.base = url.replace(/\/$/, '');
      localStorage.setItem(BASE_KEY, this.base);
    }
    setToken(t) {
      this.token = t || '';
      if (t) {
        localStorage.setItem(TOKEN_KEY, t);
        writeCookie(TOKEN_COOKIE, t, TOKEN_MAX_AGE);
      } else {
        localStorage.removeItem(TOKEN_KEY);
        clearCookie(TOKEN_COOKIE);
      }
    }
    clearToken() { this.setToken(''); }
    get loggedIn() { return !!this.token; }

    async request(path, options = {}) {
      const { method = 'GET', body, auth = true, timeout = this.timeout, keepalive = false, signal = null } = options;
      const headers = { 'Accept': 'application/json' };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (this.deviceKey) headers['X-Arena-Device'] = this.deviceKey;
      if (auth && this.token) headers['Authorization'] = 'Bearer ' + this.token;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeout);
      let abortHandler = null;
      if (signal) {
        if (signal.aborted) ctrl.abort();
        else {
          abortHandler = () => ctrl.abort();
          signal.addEventListener('abort', abortHandler, { once: true });
        }
      }
      const cleanup = () => {
        clearTimeout(timer);
        if (abortHandler) signal.removeEventListener('abort', abortHandler);
        abortHandler = null;
      };
      const startedAt = elapsedClock();
      this.metrics.requests += 1;
      let res, text;
      try {
        const requestInit = {
          method, headers,
          body: body === undefined ? undefined : JSON.stringify(body),
          signal: ctrl.signal,
          cache: 'no-store',
          keepalive
        };
        res = await fetch(this.base + path, requestInit);
        text = await res.text();
        // 极端情况下页面仍持有旧预览 API base：405 时无感切回正式站重试。
        if (res.status === 405 && PAGES_HOST_RE.test(location.hostname)) {
          const canonical = canonicalPagesBase();
          if (this.base !== canonical) {
            this.base = canonical;
            try { localStorage.setItem(BASE_KEY, canonical); } catch (e) {}
            res = await fetch(canonical + path, requestInit);
            text = await res.text();
          }
        }
      } catch (err) {
        cleanup();
        const elapsed = elapsedClock() - startedAt;
        this.metrics.lastMs = Math.round(elapsed);
        this.metrics.totalMs += elapsed;
        this.metrics.lastPath = method + ' ' + path;
        this.metrics.lastAt = Date.now();
        this.metrics.errors += 1;
        const abortedByCaller = Boolean(signal && signal.aborted);
        const e = new Error(abortedByCaller ? '请求已取消' : (err.name === 'AbortError' ? '竞技场服务器响应超时' : '无法连接竞技场服务器'));
        e.code = abortedByCaller ? 'ABORTED' : (err.name === 'AbortError' ? 'TIMEOUT' : 'NETWORK');
        e.cause = err;
        throw e;
      }
      cleanup();
      const elapsed = elapsedClock() - startedAt;
      this.metrics.lastMs = Math.round(elapsed);
      this.metrics.totalMs += elapsed;
      this.metrics.lastPath = method + ' ' + path;
      this.metrics.lastAt = Date.now();
      let data = null;
      try { data = text ? JSON.parse(text) : {}; } catch (e) { data = { raw: text }; }
      if (!res.ok) {
        this.metrics.errors += 1;
        if (res.status === 401) this.clearToken();
        if (res.status === 403 && data && data.code === 'WALLET_FROZEN') {
          showWalletFrozenNotice(data.error || data.message || '');
        }
        const msg = (data && (data.error || data.message)) || `请求失败（${res.status}）`;
        const err = new Error(msg);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      return data;
    }

    health() { return this.request('/api/health', { auth: false, timeout: 7000 }); }
    register(username, password, nickname) {
      return this.request('/api/register', { method: 'POST', auth: false, body: { username, password, nickname: nickname || undefined } });
    }
    login(username, password) {
      return this.request('/api/login', { method: 'POST', auth: false, body: { username, password } });
    }
    me() { return this.request('/api/me'); }
    humanVerify(token) {
      return this.request('/api/human/verify', { method: 'POST', body: { token }, timeout: 16000 });
    }
    logout() { return this.request('/api/logout', { method: 'POST' }).catch(() => null); }
    patchProfile(patch) { return this.request('/api/profile', { method: 'PATCH', body: patch }); }
    season() { return this.request('/api/season', { auth: false }); }
    leaderboard(limit = 20) { return this.request('/api/leaderboard?limit=' + encodeURIComponent(limit)); }
    startQueue(language, mode, quizType) {
      return this.request('/api/queue', { method: 'POST', body: { language, mode, quizType } });
    }
    queueStatus(ticketId) { return this.request('/api/queue/' + encodeURIComponent(ticketId)); }
    cancelQueue(ticketId) { return this.request('/api/queue/' + encodeURIComponent(ticketId), { method: 'DELETE' }).catch(() => null); }
    startBot(language, mode, quizType, difficulty = 'standard') {
      return this.request('/api/match/bot', { method: 'POST', body: { language, mode, quizType, difficulty } });
    }
    getMatch(id) { return this.request('/api/match/' + encodeURIComponent(id)); }
    issueQuestion(id, payload) { return this.request('/api/match/' + encodeURIComponent(id) + '/issue', { method: 'POST', body: payload, timeout: 10000 }); }
    progress(id, payload) { return this.request('/api/match/' + encodeURIComponent(id) + '/progress', { method: 'POST', body: payload, timeout: 30000 }); }
    finish(id, score, botScore) {
      const body = { score };
      if (typeof botScore === 'number') body.botScore = botScore;
      return this.request('/api/match/' + encodeURIComponent(id) + '/finish', { method: 'POST', body, timeout: 16000 });
    }
    leave(id) { return this.request('/api/match/' + encodeURIComponent(id), { method: 'DELETE' }).catch(() => null); }
    history() { return this.request('/api/match/history'); }

    /* 2V2 team arena */
    teamQueue(language, mode, difficulty = 'standard') {
      return this.request('/api/team/queue', { method: 'POST', body: { language, mode, difficulty } });
    }
    teamQueueStatus(ticketId) { return this.request('/api/team/queue/' + encodeURIComponent(ticketId)); }
    teamCancelQueue(ticketId) { return this.request('/api/team/queue/' + encodeURIComponent(ticketId), { method: 'DELETE' }).catch(() => null); }
    teamFill(ticketId) { return this.request('/api/team/queue/' + encodeURIComponent(ticketId) + '/fill', { method: 'POST', timeout: 16000 }); }
    teamMatch(id) { return this.request('/api/team/match/' + encodeURIComponent(id)); }
    teamIssue(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/issue', { method: 'POST', body: payload, timeout: 10000 }); }
    teamProgress(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/progress', { method: 'POST', body: payload, timeout: 30000 }); }
    teamSubmit(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/submit', { method: 'POST', body: payload, timeout: 30000 }); }
    teamDraft(id, team, qIndex, rev = 0, wait = 0, options = {}) {
      const path = '/api/team/match/' + encodeURIComponent(id) + '/draft?team=' + team + '&qIndex=' + qIndex + '&rev=' + encodeURIComponent(rev || 0) +
        (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(path, { timeout: wait > 0 ? wait * 1000 + 8000 : 20000, ...options });
    }
    teamDraftSave(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/draft', { method: 'POST', body: payload }); }
    teamChat(id, since, wait = 0, options = {}) {
      const path = '/api/team/match/' + encodeURIComponent(id) + '/chat?since=' + encodeURIComponent(since || 0) +
        (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(path, { timeout: wait > 0 ? wait * 1000 + 8000 : 20000, ...options });
    }
    teamChatSend(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/chat', { method: 'POST', body: payload, timeout: 12000 }); }
    teamPresence(id, qIndex = 0) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/presence?qIndex=' + encodeURIComponent(qIndex || 0), { timeout: 8000 }); }
    teamForfeit(id) { return this.request('/api/team/match/' + encodeURIComponent(id), { method: 'DELETE', timeout: 12000 }); }

    /* 反作弊监考 */
    antiCheatBeat(payload) {
      return this.request('/api/anti-cheat/beat', { method: 'POST', body: payload, timeout: 8000, keepalive: true }).catch(() => null);
    }
    antiCheatReport(payload, options = {}) {
      return this.request('/api/anti-cheat/report', { method: 'POST', body: payload, timeout: 8000, keepalive: options.keepalive !== false }).catch(() => null);
    }

    /* 爪哇币经济系统 */
    economyMe() { return this.request('/api/economy/me', { timeout: 16000 }); }
    economyGrant(userId, amount) {
      return this.request('/api/economy/admin/grant', { method: 'POST', body: { userId, amount }, timeout: 15000 });
    }
    economyLedger(limit) {
      return this.request('/api/economy/ledger?limit=' + (limit || 20), { timeout: 12000 });
    }
    economyPurchase(pack) {
      return this.request('/api/economy/purchase', { method: 'POST', body: { pack }, timeout: 12000 });
    }
    economyEquip(pack) {
      return this.request('/api/economy/equip', { method: 'POST', body: { pack }, timeout: 12000 });
    }
    economyMatch(kind, matchId) {
      return this.request('/api/economy/match', { method: 'POST', body: { kind, matchId }, timeout: 12000 });
    }
    economyTransferPrepare(toUsername, amount, requestId, note) {
      const body = { toUsername, amount, requestId };
      if (note) body.note = note;
      return this.request('/api/economy/transfer/prepare', {
        method: 'POST',
        body,
        timeout: 16000,
      });
    }
    economyTransfer(toUsername, amount, requestId, intentId) {
      return this.request('/api/economy/transfer', {
        method: 'POST',
        body: { toUsername, amount, requestId, intentId },
        timeout: 16000,
      });
    }
    registerTransferKey(publicKey) {
      return this.request('/api/economy/transfer/key', {
        method: 'POST',
        body: { publicKey },
        timeout: 12000,
      });
    }
    transferKey(toUsername) {
      return this.request('/api/economy/transfer/key?to=' + encodeURIComponent(toUsername), { timeout: 12000 });
    }
    transfersInbox(limit = 12) {
      return this.request('/api/economy/transfers/inbox?limit=' + encodeURIComponent(limit), { timeout: 12000 });
    }
    /* 卡面收藏与抽奖 */
    cards() { return this.request('/api/cards', { timeout: 16000 }); }
    drawCard() { return this.request('/api/cards/draw', { method: 'POST', timeout: 16000 }); }
    drawFive() { return this.request('/api/cards/draw5', { method: 'POST', timeout: 24000 }); }

    /* 开发者控制台 */
    adminOverview() {
      // Cloudflare D1 occasionally returns a transient 500 under a burst of
      // page loads. A single retry keeps the admin panel usable without
      // hiding a persistent server failure from the caller.
      return this.request('/api/admin/overview', { timeout: 18000 }).catch((err) => {
        if (!err || err.status !== 500) throw err;
        return new Promise(resolve => setTimeout(resolve, 450))
          .then(() => this.request('/api/admin/overview', { timeout: 18000 }));
      });
    }
    adminBan(userId, duration, reason) {
      return this.request('/api/admin/ban', { method: 'POST', body: { userId, duration, reason }, timeout: 12000 });
    }
    adminUnban(userId) { return this.request('/api/admin/unban', { method: 'POST', body: { userId }, timeout: 12000 }); }
    adminDelete(userId) { return this.request('/api/admin/delete', { method: 'POST', body: { userId }, timeout: 16000 }); }

    /* Studio mode */
    clubMine() { return this.request('/api/teams/mine'); }
    clubCreate(payload) { return this.request('/api/teams', { method: 'POST', body: payload }); }
    clubJoin(code) { return this.request('/api/teams/join', { method: 'POST', body: { code } }); }
    clubRotateCode() { return this.request('/api/teams/mine/code', { method: 'POST' }); }
    clubSetPosition(userId, position) {
      return this.request('/api/teams/mine/members/' + encodeURIComponent(userId), { method: 'PATCH', body: { position } });
    }
    clubKick(userId) { return this.request('/api/teams/mine/members/' + encodeURIComponent(userId), { method: 'DELETE' }); }
    clubLeave() { return this.request('/api/teams/mine/leave', { method: 'POST' }); }
    clubDisband() { return this.request('/api/teams/mine', { method: 'DELETE' }); }
    clubLeaderboard(limit = 20) { return this.request('/api/teams/leaderboard?limit=' + encodeURIComponent(limit), { auth: false }); }
    clubQueue(language, mode, difficulty) {
      return this.request('/api/teams/mine/queue', { method: 'POST', body: { language, mode, difficulty }, timeout: 16000 });
    }
    clubQueueStatus(ticketId) { return this.request('/api/teams/mine/queue/' + encodeURIComponent(ticketId), { timeout: 16000 }); }
    clubCancelQueue(ticketId) { return this.request('/api/teams/mine/queue/' + encodeURIComponent(ticketId), { method: 'DELETE' }).catch(() => null); }
    clubSetSeat(userId, seat) {
      return this.request('/api/teams/mine/members/' + encodeURIComponent(userId), { method: 'PATCH', body: { seat } });
    }
    teamChannel(since = 0, limit = 30, wait = 0, options = {}) {
      const qs = '/api/teams/mine/chat?since=' + encodeURIComponent(since)
        + '&limit=' + encodeURIComponent(limit)
        + (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(qs, {
        timeout: 16000,
        ...(options && options.signal ? { signal: options.signal } : {}),
      });
    }
    teamChannelSend(payload = {}) {
      return this.request('/api/teams/mine/chat', { method: 'POST', body: payload, timeout: 20000 });
    }

    /* 5V5 studio arena */
    team5Active() { return this.request('/api/team5/active', { timeout: 12000 }); }
    team5Queue(language, difficulty = 'standard') {
      return this.request('/api/teams/mine/5v5/queue', { method: 'POST', body: { language, difficulty }, timeout: 16000 });
    }
    team5QueueStatus(ticketId) {
      return this.request('/api/teams/mine/5v5/queue/' + encodeURIComponent(ticketId), { timeout: 16000 });
    }
    team5QueueCancel(ticketId) {
      return this.request('/api/teams/mine/5v5/queue/' + encodeURIComponent(ticketId), { method: 'DELETE' }).catch(() => null);
    }
    team5QueueFill(ticketId) {
      return this.request('/api/teams/mine/5v5/queue/' + encodeURIComponent(ticketId) + '/fill', { method: 'POST', timeout: 16000 });
    }
    team5Match(matchId, sync = '', wait = 0, options = {}) {
      const qs = '/api/team5/match/' + encodeURIComponent(matchId) + '?protocol=2'
        + (sync ? '&sync=' + encodeURIComponent(sync) : '')
        + (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(qs, {
        timeout: 16000,
        ...(options && options.signal ? { signal: options.signal } : {}),
      });
    }
    team5Answer(matchId, payload) {
      return this.request('/api/team5/match/' + encodeURIComponent(matchId) + '/answer', {
        method: 'POST', body: payload, timeout: 20000,
      });
    }
    team5Submit(matchId, answers) {
      return this.request('/api/team5/match/' + encodeURIComponent(matchId) + '/submit', {
        method: 'POST', body: { answers }, timeout: 20000,
      });
    }
    team5Forfeit(matchId) {
      return this.request('/api/team5/match/' + encodeURIComponent(matchId), { method: 'DELETE', timeout: 12000 });
    }

    /* Group chats */
    groupList() { return this.request('/api/groups', { timeout: 16000 }); }
    groupCreate(payload) { return this.request('/api/groups', { method: 'POST', body: payload, timeout: 16000 }); }
    groupDetail(groupId) { return this.request('/api/groups/' + encodeURIComponent(groupId), { timeout: 16000 }); }
    groupMessages(groupId, since = 0, limit = 30, wait = 0, options = {}) {
      const path = '/api/groups/' + encodeURIComponent(groupId) + '/messages?since=' + encodeURIComponent(since) +
        '&limit=' + encodeURIComponent(limit) + (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(path, { timeout: wait > 0 ? wait * 1000 + 8000 : 20000, ...options });
    }
    groupSend(groupId, payload = {}) {
      return this.request('/api/groups/' + encodeURIComponent(groupId) + '/messages', { method: 'POST', body: payload, timeout: 20000 });
    }
    groupInvite(groupId, memberIds) {
      return this.request('/api/groups/' + encodeURIComponent(groupId) + '/members', { method: 'POST', body: { memberIds }, timeout: 16000 });
    }
    groupRead(groupId, lastId) {
      return this.request('/api/groups/' + encodeURIComponent(groupId) + '/read', { method: 'POST', body: { lastId } }).catch(() => null);
    }

    /* Friend mode */
    friendSearch(q) { return this.request('/api/friends/search?q=' + encodeURIComponent(q)); }
    friendList() { return this.request('/api/friends'); }
    friendRequest(userId) { return this.request('/api/friends/request', { method: 'POST', body: { userId } }); }
    friendAccept(requestId) { return this.request('/api/friends/requests/' + encodeURIComponent(requestId) + '/accept', { method: 'POST' }); }
    friendDecline(requestId) { return this.request('/api/friends/requests/' + encodeURIComponent(requestId) + '/decline', { method: 'POST' }); }
    friendRemove(userId) { return this.request('/api/friends/' + encodeURIComponent(userId), { method: 'DELETE' }); }
    friendInvites() { return this.request('/api/friends/invites'); }
    friendInvite(friendId, language, mode, difficulty) {
      return this.request('/api/friends/invite', { method: 'POST', body: { friendId, language, mode, difficulty } });
    }
    friendInviteAccept(inviteId) { return this.request('/api/friends/invites/' + encodeURIComponent(inviteId) + '/accept', { method: 'POST', timeout: 16000 }); }
    friendInviteDecline(inviteId) { return this.request('/api/friends/invites/' + encodeURIComponent(inviteId) + '/decline', { method: 'POST' }); }
    friendInviteCancel(inviteId) { return this.request('/api/friends/invites/' + encodeURIComponent(inviteId) + '/cancel', { method: 'POST' }); }

    /* Direct messages */
    dmThreads() { return this.request('/api/dm/threads', { timeout: 16000 }); }
    dmMessages(peerId, since = 0, limit = 30, wait = 0, options = {}) {
      const path = '/api/dm/messages?peerId=' + encodeURIComponent(peerId) + '&since=' + encodeURIComponent(since) +
        '&limit=' + encodeURIComponent(limit) + (wait > 0 ? '&wait=' + encodeURIComponent(wait) : '');
      return this.request(path, { timeout: wait > 0 ? wait * 1000 + 8000 : 20000, ...options });
    }
    dmSend(peerId, payload = {}) {
      return this.request('/api/dm/messages', { method: 'POST', body: { peerId, ...payload }, timeout: 20000 });
    }
    dmRead(peerId) { return this.request('/api/dm/read', { method: 'POST', body: { peerId } }); }
  }

  window.ArenaAPI = new ArenaApi();
})();
