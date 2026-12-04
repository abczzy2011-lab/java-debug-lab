/* Arena API client — Cloudflare Worker + D1
 * 所有竞技数据走真实后端；本地只缓存 token 和最后一次 profile。
 */
(function () {
  'use strict';

  const DEFAULT_BASE = 'https://java-arena-api.abczzy2011.workers.dev';
  const TOKEN_KEY = 'arena_token_v1';
  const BASE_KEY = 'arena_api_base_v1';

  function base() {
    const q = new URLSearchParams(location.search).get('api');
    if (q) return q.replace(/\/$/, '');
    return (localStorage.getItem(BASE_KEY) || DEFAULT_BASE).replace(/\/$/, '');
  }

  function elapsedClock() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  class ArenaApi {
    constructor() {
      this.base = base();
      this.token = localStorage.getItem(TOKEN_KEY) || '';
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
      if (t) localStorage.setItem(TOKEN_KEY, t);
      else localStorage.removeItem(TOKEN_KEY);
    }
    clearToken() { this.setToken(''); }
    get loggedIn() { return !!this.token; }

    async request(path, options = {}) {
      const { method = 'GET', body, auth = true, timeout = this.timeout, keepalive = false } = options;
      const headers = { 'Accept': 'application/json' };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (auth && this.token) headers['Authorization'] = 'Bearer ' + this.token;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeout);
      const startedAt = elapsedClock();
      this.metrics.requests += 1;
      let res, text;
      try {
        res = await fetch(this.base + path, {
          method, headers,
          body: body === undefined ? undefined : JSON.stringify(body),
          signal: ctrl.signal,
          cache: 'no-store',
          keepalive
        });
        text = await res.text();
      } catch (err) {
        clearTimeout(timer);
        const elapsed = elapsedClock() - startedAt;
        this.metrics.lastMs = Math.round(elapsed);
        this.metrics.totalMs += elapsed;
        this.metrics.lastPath = method + ' ' + path;
        this.metrics.lastAt = Date.now();
        this.metrics.errors += 1;
        const e = new Error(err.name === 'AbortError' ? '竞技场服务器响应超时' : '无法连接竞技场服务器');
        e.code = 'NETWORK';
        e.cause = err;
        throw e;
      }
      clearTimeout(timer);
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
    teamDraft(id, team, qIndex) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/draft?team=' + team + '&qIndex=' + qIndex); }
    teamDraftSave(id, payload) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/draft', { method: 'POST', body: payload }); }
    teamChat(id, since) { return this.request('/api/team/match/' + encodeURIComponent(id) + '/chat?since=' + encodeURIComponent(since || 0)); }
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

    /* 开发者控制台 */
    adminOverview() { return this.request('/api/admin/overview', { timeout: 18000 }); }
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
  }

  window.ArenaAPI = new ArenaApi();
})();
