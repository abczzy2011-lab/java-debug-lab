/* 2V2 TEAM ARENA · z178
 * 四席匹配 / 各自输出 / 合作共写 / 共享草稿 / 团队结算
 */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const API = window.ArenaAPI;
  const AD = window.ArenaData;
  const FG = window.FocusGuard;
  const humanRun = (task) => (window.HumanCheck && typeof window.HumanCheck.run === 'function')
    ? window.HumanCheck.run(task) : task();
  const ROUND_SECONDS = 90;
  const TEAM_SIZE = 4;
  const RANKS = [
    { name: '青铜', en: 'BRONZE', min: 0, color: '#b08d6a', soft: 'rgba(176,141,106,.18)', glyph: '铜' },
    { name: '白银', en: 'SILVER', min: 800, color: '#c8d2db', soft: 'rgba(200,210,219,.16)', glyph: '银' },
    { name: '黄金', en: 'GOLD', min: 1000, color: '#e9c98b', soft: 'rgba(233,201,139,.18)', glyph: '金' },
    { name: '铂金', en: 'PLATINUM', min: 1200, color: '#8df9e4', soft: 'rgba(141,249,228,.16)', glyph: '铂' },
    { name: '钻石', en: 'DIAMOND', min: 1400, color: '#9fb7ff', soft: 'rgba(159,183,255,.16)', glyph: '钻' },
    { name: '星耀', en: 'ASCENDANT', min: 1600, color: '#c4a7ff', soft: 'rgba(196,167,255,.16)', glyph: '耀' },
    { name: '极光', en: 'MAX', min: 1800, color: '#b8ff7a', soft: 'rgba(184,255,122,.16)', glyph: '光' }
  ];

  const state = {
    user: null,
    setup: { language: 'java', mode: 'solo', difficulty: 'standard' },
    view: 'setup',
    authTab: 'login',
    authTrigger: null,
    pendingStart: false,
    pendingFriends: false,
    pendingClubs: false,
    friends: {
      open: false, loading: false, searchQ: '', results: [],
      list: { friends: [], incoming: [], outgoing: [], incomingCount: 0 },
      invites: { incoming: [], outgoing: [], incomingCount: 0 },
      poll: null, lastEnteredMatchId: '', refreshAgain: false, version: 0, searchSeq: 0,
    },
    clubs: {
      open: false, loading: false, data: null, ladder: [],
      config: { language: 'java', mode: 'solo', difficulty: 'standard' },
      poll: null, queuePoll: null, ticketId: null, lastEnteredMatchId: '', error: '', queueMeta: null,
    },
    queue: { ticketId: null, poll: null, seconds: 0, players: 1 },
    match: null,
    matchPoll: null,
    clock: null,
    resultShown: false,
    game: {
      index: 0, task: null, taskId: null, code: '', locked: false,
      submitting: false, taskStart: 0, duration: ROUND_SECONDS,
      lastScore: 0, lastMatchId: '', selfSubmittedIndex: -1, coopNotice: '', issueId: '', issueTaskId: '', issuePromise: null, issueError: '',
    },
    draft: {
      poll: null, saveTimer: null, localTimer: null, retryTimer: null,
      lastRemote: 0, lastRemoteRev: 0, baseUpdatedAt: 0, baseRev: 0, baseCode: '', mergeBaseCode: '', pending: null, current: null,
      dirty: false, saving: false, saveAgain: false, polling: false, error: '', inflight: null,
      longPollSupported: null,
      remoteAt: 0, remoteBy: '', remoteLine: 0, remoteActiveAt: 0, typingAt: 0, pollFail: 0,
      conflictOpen: false, choices: [], channel: null, loading: false, loadedTaskId: '',
    },
    chat: {
      poll: null, matchId: '', messages: [], latestId: 0, unread: 0, open: false,
      polling: false, sending: false, disabled: false, error: '',
      longPollSupported: null, liveToken: 0, controller: null,
    },
    connectivity: {
      poll: null, data: null, latency: null, latencySamples: [], error: '', failures: 0, polling: false,
      lastOkAt: 0, matchError: '', matchFailures: 0, lastMatchOkAt: 0, prevStatus: {},
    },
  };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  const PROFILE_CACHE_KEY = 'arena_profile_v1';
  function readProfileCache() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PROFILE_CACHE_KEY) || 'null');
      if (parsed && (parsed.id === 'preview-user' || parsed.username === 'preview')) return null;
      return parsed;
    } catch (e) { return null; }
  }
  function writeProfileCache(user) {
    try {
      if (user) localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(user));
      else localStorage.removeItem(PROFILE_CACHE_KEY);
    } catch (e) {}
  }
  function authBootingMarkup() {
    return '<span class="auth-booting" role="status"><i></i>身份验证中…</span>';
  }
  function fmtClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  const ANSWER_STORE = 'courseReader.team.answered.v1';
  const DRAFT_STORE = 'courseReader.team.drafts.v1';
  const DRAFT_POLL_MS = 700;
  const DRAFT_POLL_FAST = 220;
  const DRAFT_POLL_IDLE = 800;
  const DRAFT_POLL_BG = 6000;
  const DRAFT_SAVE_MS = 90;
  const DRAFT_RETRY_MS = 2000;
  const DRAFT_WAIT_SECONDS = 1;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
  const CHAT_WAIT_SECONDS = 4;
  const MERGE = window.TeamDraftMerge || null;
  function readAnswered(matchId) {
    try {
      const all = JSON.parse(localStorage.getItem(ANSWER_STORE) || '{}');
      const list = all && all[matchId];
      return Array.isArray(list) ? list.map(Number).filter(n => Number.isInteger(n) && n >= 0) : [];
    } catch (e) { return []; }
  }
  function rememberAnswered(matchId, qIndex) {
    if (!matchId || !Number.isInteger(Number(qIndex))) return;
    try {
      const all = JSON.parse(localStorage.getItem(ANSWER_STORE) || '{}');
      const list = new Set(Array.isArray(all[matchId]) ? all[matchId].map(Number) : []);
      list.add(Number(qIndex));
      all[matchId] = Array.from(list).sort((a, b) => a - b);
      const ids = Object.keys(all);
      if (ids.length > 24) ids.slice(0, ids.length - 24).forEach(id => { delete all[id]; });
      localStorage.setItem(ANSWER_STORE, JSON.stringify(all));
    } catch (e) {}
  }
  function clearAnswered(matchId) {
    if (!matchId) return;
    try {
      const all = JSON.parse(localStorage.getItem(ANSWER_STORE) || '{}');
      delete all[matchId];
      localStorage.setItem(ANSWER_STORE, JSON.stringify(all));
    } catch (e) {}
  }
  function syncMatchParam(matchId) {
    try {
      const url = new URL(location.href);
      if (matchId) url.searchParams.set('match', matchId);
      else url.searchParams.delete('match');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) {}
  }
  function draftKey(matchId, team, qIndex) {
    return String(matchId) + '|' + Number(team) + '|' + Number(qIndex);
  }
  function readDraftCache(matchId, team, qIndex) {
    try {
      const all = JSON.parse(localStorage.getItem(DRAFT_STORE) || '{}');
      const entry = all && all[draftKey(matchId, team, qIndex)];
      return entry && typeof entry.code === 'string' ? entry : null;
    } catch (e) { return null; }
  }
  function writeDraftCache(matchId, team, qIndex, entry) {
    if (!matchId || !entry) return;
    try {
      const all = JSON.parse(localStorage.getItem(DRAFT_STORE) || '{}');
      all[draftKey(matchId, team, qIndex)] = {
        code: String(entry.code == null ? '' : entry.code),
        baseCode: String(entry.baseCode == null ? '' : entry.baseCode),
        mergeBaseCode: String(entry.mergeBaseCode == null ? (entry.baseCode == null ? '' : entry.baseCode) : entry.mergeBaseCode),
        baseUpdatedAt: Number(entry.baseUpdatedAt || 0),
        baseRev: Number(entry.baseRev || 0),
        savedAt: Number(entry.savedAt || Date.now()),
      };
      const keys = Object.keys(all).sort((a, b) => Number(all[a].savedAt || 0) - Number(all[b].savedAt || 0));
      if (keys.length > 36) keys.slice(0, keys.length - 36).forEach(key => { delete all[key]; });
      localStorage.setItem(DRAFT_STORE, JSON.stringify(all));
    } catch (e) {}
  }
  function removeDraftCache(matchId, team, qIndex) {
    try {
      const all = JSON.parse(localStorage.getItem(DRAFT_STORE) || '{}');
      delete all[draftKey(matchId, team, qIndex)];
      localStorage.setItem(DRAFT_STORE, JSON.stringify(all));
    } catch (e) {}
  }
  function clearDraftCache(matchId) {
    if (!matchId) return;
    try {
      const all = JSON.parse(localStorage.getItem(DRAFT_STORE) || '{}');
      Object.keys(all).forEach(key => { if (key.indexOf(String(matchId) + '|') === 0) delete all[key]; });
      localStorage.setItem(DRAFT_STORE, JSON.stringify(all));
    } catch (e) {}
  }
  function mergeDrafts(base, ours, theirs) {
    if (MERGE && typeof MERGE.merge === 'function') return MERGE.merge(base, ours, theirs);
    if (ours === theirs || ours === base) return { ok: true, code: theirs };
    if (theirs === base) return { ok: true, code: ours };
    return { ok: false, conflict: true };
  }
  function soloResumeIndex(match) {
    const count = Math.max(1, Number(match && match.questionCount || 3));
    if (!match || match.mode !== 'solo') return 0;
    const serverAnswered = match.me && Array.isArray(match.me.answered) ? match.me.answered : [];
    const stored = new Set([...serverAnswered.map(Number), ...readAnswered(match.id)]);
    if (stored.size) {
      let next = 0;
      while (stored.has(next) && next < count) next++;
      return next;
    }
    if (match.me && match.me.done) return count;
    if (match.me && Number(match.me.score || 0) > 0) return 1;
    return 0;
  }
  function rankOf(rating) {
    const r = Number(rating);
    const value = Number.isFinite(r) ? r : 1000;
    let current = RANKS[0], next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (value >= RANKS[i].min) current = RANKS[i];
      if (value < RANKS[i].min) { next = RANKS[i]; break; }
    }
    return { current, next, rating: value };
  }
  function rankName(rating) {
    const rank = rankOf(rating);
    return rank.current.name + ' ' + rank.current.en;
  }
  function renderRankLockup() {
    const lockup = $('#teamRankLockup');
    const hex = $('#teamRankHex');
    const name = $('#teamRankName');
    if (!lockup || !hex || !name) return;
    if (!state.user) {
      lockup.dataset.rank = 'unranked';
      lockup.style.setProperty('--rank-color', 'rgba(126,226,215,.34)');
      lockup.style.setProperty('--rank-soft', 'rgba(110,247,223,.08)');
      hex.textContent = '—';
      name.textContent = '未定级 · UNRANKED';
      lockup.title = '登录后读取个人赛季段位';
      return;
    }
    const rank = rankOf(state.user.rating);
    lockup.dataset.rank = rank.current.en.toLowerCase();
    lockup.style.setProperty('--rank-color', rank.current.color);
    lockup.style.setProperty('--rank-soft', rank.current.soft);
    hex.textContent = rank.current.glyph;
    name.textContent = rankName(state.user.rating);
    lockup.title = '个人段位由 rating 决定；每赛季降两个段位，段位层级不变 · 当前 ' + rank.rating;
  }
  function avatar(profile) {
    return AD.avatarPath(profile && profile.avatar ? profile.avatar : 'aurora-1', profile && profile.avatarImage);
  }
  function toast(message) {
    const root = $('#toast-root');
    if (!root) return;
    const node = document.createElement('div');
    node.className = 'toast';
    node.textContent = message;
    root.appendChild(node);
    setTimeout(() => { node.classList.add('out'); setTimeout(() => node.remove(), 280); }, 2600);
  }
  function showView(name) {
    if (name !== 'game' && FG) FG.stop({ clear: false });
    state.view = name;
    const map = { setup: 'teamSetupView', game: 'teamGameView', result: 'teamResultView' };
    $$('.team-view').forEach(el => el.classList.remove('active'));
    const el = document.getElementById(map[name]);
    if (el) el.classList.add('active');
    syncMobileCta();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function setupError(message) {
    const el = $('#teamSetupError');
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('show', !!message);
  }

  /* ---------------- auth ---------------- */
  function renderAuthSlot() {
    const slot = $('#teamAuthSlot');
    if (!slot) return;
    if (state.user) {
      const name = state.user.nickname || state.user.username || 'PLAYER';
      slot.innerHTML = '<a class="team-user-chip" href="./arena.html?v=20261204z211" title="打开 1V1 个人主页">'
        + '<img src="' + esc(avatar(state.user)) + '" alt="">'
        + '<div><b>' + esc(name) + '</b><small>' + esc(rankOf(state.user.rating).current.name) + ' · READY</small></div></a>'
        + '<span class="team-coin" data-coin-balance title="爪哇币余额"><img src="./assets/icons/javacoin.svg?v=20261204z219" alt=""><b data-coin-value>0</b></span>'
        + '<button class="btn btn-ghost btn-sm" id="teamLogoutBtn" type="button">退出</button>';
      const out = $('#teamLogoutBtn');
      if (out) out.addEventListener('click', async () => {
        const m = state.match;
        if (m) {
          if (m.status !== 'finished') {
            const paused = FG && FG.pause ? FG.pause() : false;
            if (!window.confirm('对局进行中，退出账号会同时退出本局；主动退出不计作弊。确定退出？')) {
              if (paused && FG) FG.resume();
              return;
            }
            if (FG) FG.stop({ clear: true });
            try { await API.teamForfeit(m.id); } catch (err) {}
          }
          stopMatchTimers();
          state.match = null;
          state.game = null;
          state.resultShown = false;
          syncMatchParam(null);
          showView('setup');
        }
        await API.logout();
        API.clearToken();
        writeProfileCache(null);
        state.user = null;
        if (window.ArenaEconomy) window.ArenaEconomy.bindUser(null);
        stopFriendPolling();
        stopClubPolling();
        closeFriends();
        closeClubs();
        state.friends.list = { friends: [], incoming: [], outgoing: [], incomingCount: 0 };
        state.friends.invites = { incoming: [], outgoing: [], incomingCount: 0 };
        state.clubs.data = null;
        state.clubs.ladder = [];
        state.clubs.ticketId = null;
        renderAuthSlot();
        renderSetup();
        toast('已退出账号');
      });
    } else if (API.loggedIn) {
      // Token exists but /api/me is still in flight: never flash “登录 / 注册”.
      slot.innerHTML = authBootingMarkup();
    } else {
      slot.innerHTML = '<button class="btn btn-ghost btn-sm" id="teamLoginBtn" type="button">登录</button>'
        + '<button class="btn btn-primary btn-sm" id="teamRegisterBtn" type="button">注册</button>';
      bindAuthButtons();
    }
    renderRankLockup();
    renderFriendsEntry();
    renderClubsEntry();
    if (window.ArenaEconomy) window.ArenaEconomy.render();
  }
  function bindAuthButtons() {
    const login = $('#teamLoginBtn');
    const register = $('#teamRegisterBtn');
    if (login) login.addEventListener('click', () => openAuth('login'));
    if (register) register.addEventListener('click', () => openAuth('register'));
  }
  function anyModalOpen() {
    return !!document.querySelector('.modal-backdrop.open');
  }
  function syncBodyScrollLock() {
    document.body.classList.toggle('no-scroll', anyModalOpen());
  }
  function focusableIn(root) {
    return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', root)
      .filter(el => !el.hidden && el.getClientRects().length > 0);
  }
  function trapFocus(modal, event) {
    if (!modal || event.key !== 'Tab') return;
    const items = focusableIn(modal);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }
  function clearAuthError() {
    const err = $('#teamAuthError');
    if (err) { err.textContent = ''; err.classList.remove('show'); }
    $$('#teamAuthForm [aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
  }
  function showAuthError(message, fieldId) {
    const err = $('#teamAuthError');
    if (err) { err.textContent = message; err.classList.add('show'); }
    const field = fieldId ? $('#' + fieldId) : null;
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.focus();
    }
  }
  function openAuth(tab) {
    state.authTab = tab || 'login';
    const modal = $('#teamAuthModal');
    if (!modal) return;
    if (!modal.classList.contains('open')) {
      const active = document.activeElement;
      state.authTrigger = active && active !== document.body ? active : null;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    clearAuthError();
    renderAuthTab();
    syncBodyScrollLock();
    syncMobileCta();
    setTimeout(() => { const input = $('#teamAuthUsername'); if (input) input.focus({ preventScroll: true }); }, 80);
  }
  function closeAuth() {
    const modal = $('#teamAuthModal');
    if (!modal) return;
    const wasOpen = modal.classList.contains('open');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    syncBodyScrollLock();
    syncMobileCta();
    if (!wasOpen) return;
    const trigger = state.authTrigger;
    state.authTrigger = null;
    setTimeout(() => {
      if (trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
        trigger.focus({ preventScroll: true });
        return;
      }
      const fallback = $('#teamLoginBtn') || $('#teamRegisterBtn') || $('.team-user-chip');
      if (fallback) fallback.focus({ preventScroll: true });
    }, 0);
  }
  function renderAuthTab() {
    $$('.auth-tab[data-team-auth-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.teamAuthTab === state.authTab);
    });
    const nick = $('#teamNicknameField');
    if (nick) nick.style.display = state.authTab === 'register' ? '' : 'none';
    const title = $('#teamAuthTitle');
    const sub = $('#teamAuthSub');
    const submit = $('#teamAuthSubmit');
    if (title) title.textContent = state.authTab === 'register' ? '注册竞技场账号' : '登录竞技场';
    if (sub) sub.textContent = state.authTab === 'register' ? '用户名 + 密码即可，无需邮箱。' : '团队战需要登录。账号与 1V1 竞技场通用。';
    if (submit) submit.textContent = state.authTab === 'register' ? '创建账号并进入' : '进入团队战';
    const sw = $('#teamAuthSwitch');
    if (sw) sw.innerHTML = state.authTab === 'register'
      ? '已经有账号？<button type="button" data-team-auth-tab="login">直接登录</button>'
      : '还没有账号？<button type="button" data-team-auth-tab="register">用用户名 + 密码注册</button>';
  }
  async function submitAuth(event) {
    event.preventDefault();
    const submit = $('#teamAuthSubmit');
    const username = String(($('#teamAuthUsername') || {}).value || '').trim();
    const password = String(($('#teamAuthPassword') || {}).value || '');
    const nickname = String(($('#teamAuthNickname') || {}).value || '').trim();
    clearAuthError();
    if (!/^[A-Za-z0-9_]{3,24}$/.test(username)) {
      showAuthError('用户名需为 3–24 位字母、数字或下划线。', 'teamAuthUsername');
      return;
    }
    if (password.length < 6) {
      showAuthError('密码至少 6 位。', 'teamAuthPassword');
      return;
    }
    if (password.length > 72) {
      showAuthError('密码不能超过 72 位。', 'teamAuthPassword');
      return;
    }
    if (submit) { submit.disabled = true; submit.textContent = '连接中…'; }
    try {
      const data = state.authTab === 'register'
        ? await API.register(username, password, nickname)
        : await API.login(username, password);
      API.setToken(data.token);
      state.user = data.user;
      writeProfileCache(state.user);
      if (window.ArenaEconomy) window.ArenaEconomy.bindUser(state.user);
      closeAuth();
      renderAuthSlot();
      renderSetup();
      startFriendPolling();
      loadFriendData({ silent: true });
      startClubPolling();
      loadClubData({ silent: true });
      toast(state.authTab === 'register' ? '账号已创建，开始组队' : '已登录，开始组队');
      const pendingMatchId = new URLSearchParams(location.search).get('match');
      if (pendingMatchId && !state.match) {
        try {
          const resumed = await API.teamMatch(pendingMatchId);
          if (resumed && resumed.match) { enterMatch(resumed.match); return; }
        } catch (e3) {}
      }
      if (state.pendingStart) {
        state.pendingStart = false;
        startQueue();
      }
      if (state.pendingFriends) {
        state.pendingFriends = false;
        openFriends();
      }
      if (state.pendingClubs) {
        state.pendingClubs = false;
        openClubs();
      }
    } catch (e2) {
      showAuthError(e2.message || '登录失败，请重试。');
    } finally {
      if (submit) { submit.disabled = false; renderAuthTab(); }
    }
  }

  function founderChip(u, extra) {
    return window.ArenaFounder ? window.ArenaFounder.chip(u, extra) : '';
  }

  /* ---------------- friends ---------------- */
  function friendUser(user) {
    return {
      id: user && user.id,
      name: (user && (user.nickname || user.username)) || 'PLAYER',
      username: (user && user.username) || '',
      avatar: avatar(user),
      rating: Number(user && user.rating || 1000),
      wins: Number(user && user.wins || 0),
    };
  }
  function friendConfigChips(invite) {
    const lang = String(invite && invite.language || '').toUpperCase();
    const mode = invite && invite.mode === 'coop' ? 'CO-OP' : 'SOLO';
    const diff = String(invite && invite.difficulty || 'standard').toUpperCase();
    return '<span class="friend-chip">' + esc(lang) + '</span>'
      + '<span class="friend-chip">' + esc(mode) + '</span>'
      + '<span class="friend-chip">' + esc(diff) + '</span>';
  }
  function friendRow(user, extraMeta, actions, pending) {
    const u = friendUser(user);
    return '<div class="friend-item' + (pending ? ' pending' : '') + '">'
      + '<img class="friend-avatar" src="' + esc(u.avatar) + '" alt="">'
      + '<div class="friend-meta"><b>' + esc(u.name) + founderChip(u, 'sm') + '</b><small>@' + esc(u.username)
      + ' · RATING <span class="friend-rating">' + u.rating + '</span>' + (extraMeta || '') + '</small></div>'
      + '<div class="friend-actions">' + (actions || '') + '</div></div>';
  }
  function renderFriendsEntry() {
    const btn = $('#teamFriendsBtn');
    if (!btn) return;
    btn.classList.toggle('hidden', !state.user);
    const count = Number(state.friends.list.incomingCount || 0) + Number(state.friends.invites.incomingCount || 0);
    const badge = $('#teamFriendBadge');
    if (badge) {
      badge.hidden = count <= 0;
      badge.textContent = count > 9 ? '9+' : String(count);
    }
  }
  function renderFriendPanel() {
    const resultsBox = $('#teamFriendSearchResults');
    if (resultsBox) {
      const results = state.friends.results || [];
      if (!state.friends.searchQ) resultsBox.innerHTML = '';
      else if (!results.length) resultsBox.innerHTML = '<div class="friend-search-empty">没有找到匹配的玩家，换个用户名或昵称试试。</div>';
      else resultsBox.innerHTML = results.map(item => {
        const u = item.user;
        let action = '';
        if (item.relation === 'friend') action = '<span class="friend-chip ok">已是好友</span>';
        else if (item.relation === 'outgoing') action = '<span class="friend-chip">已发送</span>';
        else if (item.relation === 'incoming') {
          action = '<button class="btn btn-primary btn-sm" type="button" data-friend-action="accept" data-request-id="' + esc(item.requestId) + '">接受</button>';
        } else {
          action = '<button class="btn btn-primary btn-sm" type="button" data-friend-action="add" data-user-id="' + esc(u.id) + '">加好友</button>';
        }
        return friendRow(u, '', action);
      }).join('');
    }

    const requestBox = $('#teamFriendRequestsSection');
    if (requestBox) {
      const incoming = state.friends.list.incoming || [];
      requestBox.innerHTML = !incoming.length ? '' : '<div class="friend-section-head"><b>好友申请</b><span>' + incoming.length + ' INCOMING</span></div>'
        + '<div class="friend-list">' + incoming.map(item => friendRow(item.user,
          ' · <span class="friend-chip hot">待处理</span>',
          '<button class="btn btn-primary btn-sm" type="button" data-friend-action="accept" data-request-id="' + esc(item.requestId) + '">接受</button>'
          + '<button class="btn btn-ghost btn-sm" type="button" data-friend-action="decline" data-request-id="' + esc(item.requestId) + '">拒绝</button>',
          true,
        )).join('') + '</div>';
    }

    const inviteBox = $('#teamFriendInvitesSection');
    if (inviteBox) {
      const incoming = state.friends.invites.incoming || [];
      const outgoing = state.friends.invites.outgoing || [];
      let html = '';
      if (incoming.length) {
        html += '<div class="friend-section-head"><b>收到的好友邀请</b><span>' + incoming.length + ' PENDING</span></div><div class="friend-list">';
        html += incoming.map(invite => {
          const actions = '<button class="btn btn-primary btn-sm" type="button" data-friend-action="invite-accept" data-invite-id="' + esc(invite.id) + '">接受并开局</button>'
            + '<button class="btn btn-ghost btn-sm" type="button" data-friend-action="invite-decline" data-invite-id="' + esc(invite.id) + '">拒绝</button>';
          return friendRow(invite.from, ' · <span class="friend-invite-line">' + friendConfigChips(invite) + '</span>', actions, true);
        }).join('');
        html += '</div>';
      }
      if (outgoing.length) {
        html += '<div class="friend-section-head" style="margin-top:' + (incoming.length ? '14px' : '0') + '"><b>我发出的邀请</b><span>' + outgoing.length + ' SENT</span></div><div class="friend-list">';
        html += outgoing.map(invite => {
          let actions = '';
          let extra = ' · <span class="friend-invite-line">' + friendConfigChips(invite) + '</span>';
          if (invite.status === 'pending') {
            actions = '<span class="friend-chip hot">等待接受</span><button class="btn btn-ghost btn-sm" type="button" data-friend-action="invite-cancel" data-invite-id="' + esc(invite.id) + '">取消</button>';
          } else if (invite.status === 'accepted' && invite.matchId) {
            actions = '<span class="friend-chip ok">已接受</span><button class="btn btn-primary btn-sm" type="button" data-friend-action="invite-enter" data-match-id="' + esc(invite.matchId) + '">进入对局</button>';
          } else if (invite.status === 'declined') {
            actions = '<span class="friend-chip">已拒绝</span>';
          } else {
            actions = '<span class="friend-chip">已取消</span>';
          }
          return friendRow(invite.to, extra, actions, invite.status === 'pending');
        }).join('');
        html += '</div>';
      }
      inviteBox.innerHTML = html;
    }

    const listBox = $('#teamFriendListSection');
    if (listBox) {
      const friends = state.friends.list.friends || [];
      listBox.innerHTML = '<div class="friend-section-head"><b>我的好友</b><span>' + friends.length + ' READY</span></div>'
        + (friends.length ? '<div class="friend-list">' + friends.map(item => friendRow(item.user,
          ' · W ' + friendUser(item.user).wins,
          '<button class="btn btn-primary btn-sm" type="button" data-friend-action="invite" data-user-id="' + esc(item.user.id) + '">邀请 2V2</button>'
          + '<button class="btn btn-ghost btn-sm" type="button" data-friend-action="remove" data-user-id="' + esc(item.user.id) + '">删除</button>',
        )).join('') + '</div>'
          : '<div class="friend-empty">还没有好友。搜索上面的用户名或昵称，发送第一条好友申请。</div>');
    }
  }
  function openFriends() {
    if (!state.user) {
      state.pendingFriends = true;
      openAuth('login');
      return;
    }
    const modal = $('#teamFriendsModal');
    if (!modal) return;
    state.friends.open = true;
    modal.classList.add('open');
    renderFriendPanel();
    loadFriendData({ silent: true });
    setTimeout(() => { const input = $('#teamFriendSearchInput'); if (input) input.focus(); }, 80);
  }
  function closeFriends() {
    state.friends.open = false;
    const modal = $('#teamFriendsModal');
    if (modal) modal.classList.remove('open');
  }
  function stopFriendPolling() {
    if (state.friends.poll) {
      clearInterval(state.friends.poll);
      state.friends.poll = null;
    }
  }
  function startFriendPolling() {
    stopFriendPolling();
    if (!state.user) return;
    state.friends.poll = setInterval(() => {
      if (!document.hidden) loadFriendData({ silent: true });
    }, 7000);
  }
  async function loadFriendData(opts) {
    if (!state.user) return;
    if (state.friends.loading) {
      state.friends.refreshAgain = true;
      return;
    }
    state.friends.loading = true;
    const version = state.friends.version;
    try {
      const [list, invites] = await Promise.all([API.friendList(), API.friendInvites()]);
      if (version !== state.friends.version) {
        state.friends.refreshAgain = true;
        return;
      }
      state.friends.list = {
        friends: list.friends || [],
        incoming: list.incoming || [],
        outgoing: list.outgoing || [],
        incomingCount: Number(list.incomingCount || 0),
      };
      state.friends.invites = {
        incoming: invites.incoming || [],
        outgoing: invites.outgoing || [],
        incomingCount: Number(invites.incomingCount || 0),
      };
      renderFriendsEntry();
      if (state.friends.open) renderFriendPanel();
      const accepted = state.friends.invites.outgoing.find(i =>
        i.status === 'accepted' && i.matchId && i.matchId !== state.friends.lastEnteredMatchId
      );
      if (accepted && state.view === 'setup' && !state.match
        && (Date.now() - Number(accepted.createdAt || 0)) < 5 * 60 * 1000) {
        state.friends.lastEnteredMatchId = accepted.matchId;
        await enterFriendMatch(accepted.matchId, '好友已接受邀请，进入好友房');
      }
    } catch (e) {
      if (e.status === 401) {
        state.user = null;
        API.clearToken();
        if (window.ArenaEconomy) window.ArenaEconomy.bindUser(null);
        stopFriendPolling();
        closeFriends();
        renderAuthSlot();
        renderSetup();
        toast('登录已过期，请重新登录');
      } else if (!opts || !opts.silent) {
        toast(e.message || '好友列表加载失败');
      }
    } finally {
      state.friends.loading = false;
      if (state.friends.refreshAgain) {
        state.friends.refreshAgain = false;
        loadFriendData({ silent: true });
      }
    }
  }
  async function enterFriendMatch(matchId, message) {
    if (!matchId) return false;
    try {
      const data = await API.teamMatch(matchId);
      const match = data.match;
      if (!match || match.status === 'finished') {
        if (message) toast('这局好友房已经结束');
        return false;
      }
      closeFriends();
      enterMatch(match);
      if (message) toast(message);
      return true;
    } catch (e) {
      toast(e.message || '无法进入好友房');
      return false;
    }
  }
  async function runFriendSearch(quiet) {
    if (!state.user) return;
    const input = $('#teamFriendSearchInput');
    const q = String(input && input.value || '').trim();
    state.friends.searchQ = q;
    if (!q) {
      state.friends.results = [];
      renderFriendPanel();
      return;
    }
    const btn = $('#teamFriendSearchBtn');
    if (btn) { btn.disabled = true; btn.textContent = '搜索中…'; }
    const seq = ++state.friends.searchSeq;
    try {
      const data = await API.friendSearch(q);
      if (seq !== state.friends.searchSeq) return;
      state.friends.results = data.results || [];
      renderFriendPanel();
    } catch (e) {
      if (seq === state.friends.searchSeq && !quiet) toast(e.message || '搜索失败');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '搜索'; }
    }
  }
  function markFriendsDirty() {
    state.friends.version += 1;
    renderFriendState();
  }
  function renderFriendState() {
    renderFriendsEntry();
    if (state.friends.open) renderFriendPanel();
  }
  async function onFriendAction(event) {
    const trigger = event.target.closest('[data-friend-action]');
    if (!trigger) return;
    const action = trigger.dataset.friendAction;
    const userId = trigger.dataset.userId || '';
    const requestId = trigger.dataset.requestId || '';
    const inviteId = trigger.dataset.inviteId || '';
    const matchId = trigger.dataset.matchId || '';
    if (action === 'remove' && !window.confirm('删除这位好友？')) return;
    trigger.disabled = true;
    try {
      if (action === 'add') {
        const res = await API.friendRequest(userId);
        const item = (state.friends.results || []).find(r => r.user && r.user.id === userId);
        if (item) {
          item.relation = res.state === 'friend' ? 'friend' : res.state === 'incoming' ? 'incoming' : 'outgoing';
          item.requestId = res.requestId || item.requestId;
        }
        markFriendsDirty();
        toast(res.state === 'incoming' ? (res.message || '对方已经向你发送了好友申请') : '好友申请已发送');
        await loadFriendData({ silent: true });
        await runFriendSearch(true);
      } else if (action === 'accept') {
        const res = await API.friendAccept(requestId);
        state.friends.list.incoming = (state.friends.list.incoming || []).filter(item => item.requestId !== requestId);
        if (res.friend) {
          state.friends.list.friends = (state.friends.list.friends || []).filter(item => item.user.id !== res.friend.user.id);
          state.friends.list.friends.unshift(res.friend);
        }
        state.friends.list.incomingCount = state.friends.list.incoming.length;
        markFriendsDirty();
        toast('已成为好友');
        await loadFriendData({ silent: true });
        await runFriendSearch(true);
      } else if (action === 'decline') {
        await API.friendDecline(requestId);
        state.friends.list.incoming = (state.friends.list.incoming || []).filter(item => item.requestId !== requestId);
        state.friends.list.incomingCount = state.friends.list.incoming.length;
        markFriendsDirty();
        toast('已拒绝好友申请');
        await loadFriendData({ silent: true });
      } else if (action === 'remove') {
        await API.friendRemove(userId);
        state.friends.list.friends = (state.friends.list.friends || []).filter(item => item.user.id !== userId);
        markFriendsDirty();
        toast('已删除好友');
        await loadFriendData({ silent: true });
        await runFriendSearch(true);
      } else if (action === 'invite') {
        const res = await API.friendInvite(userId, state.setup.language, state.setup.mode, state.setup.difficulty);
        if (res.invite) {
          state.friends.invites.outgoing = (state.friends.invites.outgoing || []).filter(item => item.id !== res.invite.id);
          state.friends.invites.outgoing.unshift(res.invite);
        }
        const name = res.invite && res.invite.to ? (res.invite.to.nickname || res.invite.to.username) : '好友';
        markFriendsDirty();
        toast('已邀请 ' + name + '，等待对方接受');
        await loadFriendData({ silent: true });
      } else if (action === 'invite-accept') {
        const res = await API.friendInviteAccept(inviteId);
        state.friends.invites.incoming = (state.friends.invites.incoming || []).filter(item => item.id !== inviteId);
        state.friends.invites.incomingCount = state.friends.invites.incoming.length;
        markFriendsDirty();
        await enterFriendMatch(res.matchId, '好友房已开始');
      } else if (action === 'invite-decline') {
        await API.friendInviteDecline(inviteId);
        state.friends.invites.incoming = (state.friends.invites.incoming || []).filter(item => item.id !== inviteId);
        state.friends.invites.incomingCount = state.friends.invites.incoming.length;
        markFriendsDirty();
        toast('已拒绝好友邀请');
        await loadFriendData({ silent: true });
      } else if (action === 'invite-cancel') {
        await API.friendInviteCancel(inviteId);
        const outgoing = state.friends.invites.outgoing || [];
        const item = outgoing.find(i => i.id === inviteId);
        if (item) item.status = 'cancelled';
        markFriendsDirty();
        toast('已取消好友邀请');
        await loadFriendData({ silent: true });
      } else if (action === 'invite-enter') {
        await enterFriendMatch(matchId, '进入好友房');
      }
    } catch (e) {
      toast(e.message || '好友操作失败');
      trigger.disabled = false;
    }
  }

  /* ---------------- studio / team ranked ---------------- */
  function renderClubsEntry() {
    const btn = $('#teamClubsBtn');
    if (btn) btn.classList.toggle('hidden', !state.user);
  }
  function openClubs() {
    if (!state.user) {
      state.pendingClubs = true;
      openAuth('login');
      return;
    }
    const modal = $('#teamClubsModal');
    if (!modal) return;
    state.clubs.open = true;
    modal.classList.add('open');
    renderClubPanel();
    loadClubData({ silent: true });
    loadClubLadder();
  }
  function closeClubs() {
    state.clubs.open = false;
    const modal = $('#teamClubsModal');
    if (modal) modal.classList.remove('open');
    stopClubQueuePolling();
  }
  function stopClubQueuePolling() {
    if (state.clubs.queuePoll) {
      clearInterval(state.clubs.queuePoll);
      state.clubs.queuePoll = null;
    }
  }
  function stopClubPolling() {
    if (state.clubs.poll) {
      clearInterval(state.clubs.poll);
      state.clubs.poll = null;
    }
    stopClubQueuePolling();
  }
  function startClubPolling() {
    if (state.clubs.poll) clearInterval(state.clubs.poll);
    if (!state.user) return;
    state.clubs.poll = setInterval(() => {
      if (!document.hidden) loadClubData({ silent: true });
    }, 6000);
  }
  async function loadClubData(opts) {
    if (!state.user) return;
    if (state.clubs.loading) return;
    state.clubs.loading = true;
    try {
      const data = await API.clubMine();
      state.clubs.data = data.team || null;
      state.clubs.error = '';
      state.clubs.loading = false;
      const typingJoin = !state.clubs.data && document.activeElement
        && document.activeElement.closest && document.activeElement.closest('#clubCreateForm,#clubJoinForm');
      if (state.clubs.open && !typingJoin) renderClubPanel();
      const team = state.clubs.data;
      if (team && team.activeMatchId && state.view !== 'game' && state.view !== 'result'
        && team.activeMatchId !== state.clubs.lastEnteredMatchId) {
        state.clubs.lastEnteredMatchId = team.activeMatchId;
        await enterClubMatch(team.activeMatchId, '战队对局已开始');
        return;
      }
      if (team && team.queue && team.queue.ticketId) startClubQueuePoll(team.queue.ticketId);
      else {
        stopClubQueuePolling();
        state.clubs.ticketId = null;
      }
    } catch (e) {
      if (e.status === 401) {
        state.user = null;
        API.clearToken();
        if (window.ArenaEconomy) window.ArenaEconomy.bindUser(null);
        stopClubPolling();
        closeClubs();
        renderAuthSlot();
        renderSetup();
        toast('登录已过期，请重新登录');
      } else if (!opts || !opts.silent) {
        state.clubs.error = e.message || '战队读取失败';
        toast(state.clubs.error);
      }
    } finally {
      state.clubs.loading = false;
    }
  }
  async function loadClubLadder() {
    try {
      const data = await API.clubLeaderboard(5);
      state.clubs.ladder = data.teams || [];
      if (state.clubs.open && state.clubs.data) renderClubPanel();
    } catch (e) {}
  }
  async function enterClubMatch(matchId, message) {
    if (!matchId) return false;
    try {
      const data = await API.teamMatch(matchId);
      if (!data.match || data.match.status === 'finished') {
        if (message) toast('这局战队对局已经结束');
        return false;
      }
      closeClubs();
      enterMatch(data.match);
      if (message) toast(message);
      return true;
    } catch (e) {
      toast(e.message || '无法进入战队对局');
      return false;
    }
  }
  function clubQueueStatusText(team) {
    if (team.activeMatch) {
      if (team.activeMatchId) return '对局进行中 · 正在进入';
      const side = team.activeMatch.side === 1 ? 'TEAM A' : 'TEAM B';
      return '首发正在 ' + side + ' 对局 · 你是替补，等待下一局';
    }
    if (team.queue) {
      const meta = state.clubs.queueMeta || {};
      const seconds = Number(meta.seconds || 0);
      const teams = Number(meta.teams || 1);
      return '排队中 · ' + fmtClock(seconds) + ' · ' + teams + ' 支战队';
    }
    return '';
  }
  function clubSeatLabel(seat) {
    const n = Number(seat || 0);
    return n >= 1 && n <= 5 ? '第 ' + n + ' 位' : '待分配';
  }
  function renderClubPanel() {
    const box = $('#teamClubsBody');
    if (!box) return;
    const team = state.clubs.data;
    if (state.clubs.loading && !team) {
      box.innerHTML = '<div class="clubs-loading">正在读取工作室…</div>';
      return;
    }
    if (!team) {
      box.innerHTML = '<div class="club-empty">'
        + '<div class="club-empty-head"><div class="club-kicker">STUDIO / FIVE SEATS · 5V5 READY</div>'
        + '<h3>五个人，一支战队。</h3>'
        + '<p>一支战队最多 5 人，每人一个固定座位。2V2 由一、二号位上场；5V5 五个座位全部出战。队长可以自由换位。</p></div>'
        + '<div class="club-empty-grid">'
        + '<form class="club-entry-card" id="clubCreateForm"><h4>创建战队</h4><p>给工作室一个名字和标签，生成邀请码。</p>'
        + '<div class="club-form-row"><label class="club-field"><span>战队名</span><input id="clubCreateName" maxlength="18" placeholder="例如 极光工作室" required></label>'
        + '<label class="club-field"><span>标签</span><input id="clubCreateTag" maxlength="6" placeholder="极光" required></label></div>'
        + '<label class="club-field"><span>一句话公告</span><input id="clubCreateMotto" maxlength="48" placeholder="一起把代码写出来"></label>'
        + '<button class="btn btn-primary" type="submit">创建并进入工作室</button></form>'
        + '<form class="club-entry-card" id="clubJoinForm"><h4>加入战队</h4><p>输入队长分享的 6 位邀请码。加入后自动分配空位，满 5 人截止。</p>'
        + '<label class="club-field"><span>战队邀请码</span><input id="clubJoinCode" maxlength="6" placeholder="6 位字母 / 数字" style="text-transform:uppercase;letter-spacing:.2em" required></label>'
        + '<button class="btn btn-ghost" type="submit">用邀请码加入</button></form>'
        + '</div><div class="club-note">战队支持 2V2 与 5V5：2V2 由一、二号位上场；5V5 五个座位全部出战。6 秒内没有另一支战队应战，AI 补位。战队 rating 独立计算，跨赛季长期保留。</div></div>';
      return;
    }
    const t = team;
    const members = t.members || [];
    const starter = t.lineup || {};
    const memberRows = members.map(item => {
      const u = item.user || {};
      const isMe = u.id === (state.user && state.user.id);
      const seat = Number(item.seat || 0);
      const isStarter = seat === 1 || seat === 2;
      const controls = t.canManage
        ? '<div class="club-member-actions">'
          + [1, 2, 3, 4, 5].map(n => '<button class="btn btn-ghost btn-sm ' + (seat === n ? 'active' : '') + '" type="button" data-club-action="seat" data-user-id="' + esc(u.id) + '" data-seat="' + n + '">' + n + ' 号位</button>').join('')
          + (isMe ? '' : '<button class="btn btn-ghost btn-sm danger" type="button" data-club-action="kick" data-user-id="' + esc(u.id) + '">移出</button>')
          + '</div>'
        : '';
      return '<div class="club-member ' + (isStarter ? 'starter' : 'sub') + '">'
        + '<img src="' + esc(avatar(u)) + '" alt="">'
        + '<div class="club-member-meta"><b>' + esc(u.nickname || u.username || 'PLAYER') + (isMe ? ' · 你' : '') + founderChip(u, 'sm') + '</b>'
        + '<small>@' + esc(u.username || '') + ' · ' + (item.role === 'owner' ? 'OWNER' : 'MEMBER') + ' · ' + esc(rankOf(u.rating).current.name) + ' · R ' + Number(u.rating || 1000) + '</small></div>'
        + '<span class="club-member-pos">' + clubSeatLabel(seat) + '</span>'
        + controls + '</div>';
    }).join('');
    const seatNames = (starter.starters || [starter.starter1, starter.starter2]).map((u, i) => u ? (u.nickname || u.username) : '第 ' + (i + 1) + ' 位待分配');
    const queueText = clubQueueStatusText(t);
    const queued = Boolean(t.queue || state.clubs.ticketId);
    const config = state.clubs.config;
    const langOptions = AD.LANGUAGES.map(x => '<option value="' + x.id + '"' + (config.language === x.id ? ' selected' : '') + '>' + esc(x.name) + ' / ' + esc(x.en) + '</option>').join('');
    const diffOptions = AD.BOT_DIFFICULTIES.map(x => '<option value="' + x.id + '"' + (config.difficulty === x.id ? ' selected' : '') + '>' + esc(x.name) + ' / ' + esc(x.en) + '</option>').join('');
    const ladder = (state.clubs.ladder || []).slice(0, 5);
    box.innerHTML = '<div class="club-hero">'
      + '<div class="club-monogram">' + esc(t.team.tag || 'ST') + '</div>'
      + '<div class="club-identity"><div class="club-kicker">STUDIO / PERSISTENT RATING · ' + esc(t.team.memberCount + '/' + t.team.maxMembers) + ' MEMBERS</div>'
      + '<h3>' + esc(t.team.name) + '</h3><p>' + esc(t.team.motto || '一块屏幕，几个人，把代码写出来。') + '</p></div>'
      + '<div class="club-rating"><span>TEAM RATING</span><b>' + Number(t.team.rating || 1000) + '</b><em class="club-tier" style="--club-tier-color:' + rankOf(t.team.rating).current.color + '">' + esc(rankOf(t.team.rating).current.name + ' ' + rankOf(t.team.rating).current.en) + '</em><small>' + Number(t.team.wins || 0) + 'W · ' + Number(t.team.losses || 0) + 'L · ' + Number(t.team.matches || 0) + ' MATCHES</small></div>'
      + '</div>'
      + '<div class="club-toolbar"><div class="club-code"><span>JOIN CODE</span><b>' + esc(t.team.joinCode) + '</b></div>'
      + '<button class="btn btn-ghost btn-sm" type="button" data-club-action="copy-code">复制邀请码</button>'
      + (t.canManage ? '<button class="btn btn-ghost btn-sm" type="button" data-club-action="rotate-code">换一个</button>' : '')
      + (t.isOwner ? '<button class="btn btn-ghost btn-sm danger" type="button" data-club-action="disband">解散战队</button>' : '<button class="btn btn-ghost btn-sm danger" type="button" data-club-action="leave">退出战队</button>')
      + '</div>'
      + '<div class="club-layout"><section class="club-panel"><div class="club-panel-head"><b>工作室名册</b><span>FIVE SEATS · 5V5</span></div>'
      + '<div class="club-lineup-banner">战队阵容：<b>' + seatNames.map(esc).join('</b> · <b>') + '</b>'
      + (starter.complete5 ? ' · 五人已就位' : ' · 还差 ' + (5 - seatNames.filter(n => !/待分配/.test(n)).length) + ' 人') + '</div>'
      + '<div class="club-member-list">' + (memberRows || '<div class="club-ladder-empty">还没有成员。</div>') + '</div></section>'
      + '<aside class="club-side"><div class="club-queue-card"><h4>战队排位</h4><p>两名首发进入 2V2。等待 6 秒仍没有另一支战队，AI 补位。换人会取消等待中的排位。</p>'
      + '<div class="club-config"><label class="club-field wide"><span>语言</span><select id="clubLanguage">' + langOptions + '</select></label>'
      + '<label class="club-field"><span>玩法</span><select id="clubMode"><option value="solo"' + (config.mode === 'solo' ? ' selected' : '') + '>各自输出</option><option value="coop"' + (config.mode === 'coop' ? ' selected' : '') + '>合作共写</option></select></label>'
      + '<label class="club-field"><span>AI 强度</span><select id="clubDifficulty">' + diffOptions + '</select></label></div>'
      + '<div class="club-queue-actions"><button class="btn btn-primary" id="clubQueueBtn" type="button" data-club-action="queue"' + (queued || !starter.complete ? ' disabled' : '') + '>' + (!starter.complete ? '先安排两名首发' : '开始战队排位') + '</button>'
      + (queued ? '<button class="btn btn-ghost" type="button" data-club-action="cancel-queue">取消排队</button>' : '') + '</div>'
      + (queueText ? '<div class="club-queue-status show" id="clubQueueStatus">' + esc(queueText) + '</div>' : '<div class="club-queue-status" id="clubQueueStatus"></div>')
      + '</div>'
      + '<div class="club-ladder"><div class="club-ladder-head"><b>战队天梯</b><span>TOP 5</span></div>'
      + (ladder.length ? ladder.map(x => '<div class="club-ladder-row"><i>' + x.rank + '</i><b>[' + esc(x.tag) + '] ' + esc(x.name) + '</b><span>' + x.rating + '</span></div>').join('') : '<div class="club-ladder-empty">还没有战队上榜，赢下第一场排位。</div>')
      + '</div></aside></div>'
      + '<div class="club-note"><b>自由分配：</b>队长可以把任意成员设为一号首发、二号首发或替补。位置变化会自动取消尚未开局的排位队列；比赛中途不能换人。个人段位每赛季降两个段位；战队 rating 独立计算。</div>';
  }
  function startClubQueuePoll(ticketId) {
    if (state.clubs.ticketId === ticketId && state.clubs.queuePoll) return;
    state.clubs.ticketId = ticketId;
    stopClubQueuePolling();
    pollClubQueue();
    state.clubs.queuePoll = setInterval(pollClubQueue, 1500);
  }
  async function pollClubQueue() {
    const ticketId = state.clubs.ticketId;
    if (!ticketId || !state.user) return;
    try {
      const data = await API.clubQueueStatus(ticketId);
      state.clubs.queueMeta = { seconds: data.seconds, teams: data.teams, isStarter: data.isStarter };
      if (data.matchId) {
        stopClubQueuePolling();
        state.clubs.ticketId = null;
        if (data.isStarter) {
          state.clubs.lastEnteredMatchId = data.matchId;
          await enterClubMatch(data.matchId, '战队排位已开局');
        } else {
          loadClubData({ silent: true });
        }
        return;
      }
      if (state.clubs.open) renderClubPanel();
    } catch (e) {
      if (e.status === 410 || e.status === 404) {
        stopClubQueuePolling();
        state.clubs.ticketId = null;
        loadClubData({ silent: true });
      }
    }
  }
  async function startClubQueue() {
    const t = state.clubs.data;
    if (!t) return;
    if (!t.lineup || !t.lineup.complete) { toast('先把两名首发安排好'); return; }
    const cfg = state.clubs.config;
    try {
      const data = await humanRun(() => API.clubQueue(cfg.language, cfg.mode, cfg.difficulty));
      if (data.matchId) {
        state.clubs.lastEnteredMatchId = data.matchId;
        await enterClubMatch(data.matchId, '战队排位已开局');
        return;
      }
      state.clubs.ticketId = data.ticketId || null;
      state.clubs.queueMeta = { seconds: data.seconds || 0, teams: data.teams || 1 };
      if (state.clubs.ticketId) startClubQueuePoll(state.clubs.ticketId);
      await loadClubData({ silent: true });
      if (state.clubs.open) renderClubPanel();
      toast('战队已进入排位队列');
    } catch (e) {
      toast(e.message || '战队排位失败');
    }
  }
  async function cancelClubQueue() {
    const ticket = state.clubs.ticketId || (state.clubs.data && state.clubs.data.queue && state.clubs.data.queue.ticketId);
    stopClubQueuePolling();
    state.clubs.ticketId = null;
    if (ticket) await API.clubCancelQueue(ticket);
    await loadClubData({ silent: true });
    if (state.clubs.open) renderClubPanel();
    toast('已取消战队排位');
  }
  async function copyClubCode() {
    const code = state.clubs.data && state.clubs.data.team && state.clubs.data.team.joinCode;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      toast('邀请码已复制：' + code);
    } catch (e) {
      toast('邀请码：' + code);
    }
  }
  async function onClubAction(event) {
    const trigger = event.target.closest('[data-club-action]');
    if (!trigger) return;
    const action = trigger.dataset.clubAction;
    if (action === 'copy-code') { await copyClubCode(); return; }
    if (action === 'queue') {
      trigger.disabled = true;
      const old = trigger.textContent;
      trigger.textContent = '排队中…';
      try { await startClubQueue(); } finally {
        if (trigger.isConnected) { trigger.disabled = false; trigger.textContent = old; }
      }
      return;
    }
    if (action === 'cancel-queue') {
      trigger.disabled = true;
      const old = trigger.textContent;
      trigger.textContent = '取消中…';
      try { await cancelClubQueue(); } finally {
        if (trigger.isConnected) { trigger.disabled = false; trigger.textContent = old; }
      }
      return;
    }
    if (trigger.disabled) return;
    trigger.disabled = true;
    try {
      if (action === 'rotate-code') {
        const data = await API.clubRotateCode();
        state.clubs.data = data.team;
        renderClubPanel();
        toast('邀请码已更新');
      } else if (action === 'seat') {
        const data = await API.clubSetSeat(trigger.dataset.userId, Number(trigger.dataset.seat));
        state.clubs.data = data.team;
        renderClubPanel();
        toast('座位已调整');
      } else if (action === 'kick') {
        const data = await API.clubKick(trigger.dataset.userId);
        state.clubs.data = data.team;
        renderClubPanel();
        toast('已移出成员');
      } else if (action === 'leave') {
        await API.clubLeave();
        state.clubs.data = null;
        state.clubs.ticketId = null;
        stopClubQueuePolling();
        renderClubPanel();
        loadClubLadder();
        toast('已退出战队');
      } else if (action === 'disband') {
        if (!window.confirm('确定解散这支战队？成员会全部离开。')) { trigger.disabled = false; return; }
        await API.clubDisband();
        state.clubs.data = null;
        state.clubs.ticketId = null;
        stopClubQueuePolling();
        renderClubPanel();
        loadClubLadder();
        toast('战队已解散');
      }
    } catch (e) {
      toast(e.message || '战队操作失败');
    } finally {
      if (trigger.isConnected) trigger.disabled = false;
    }
  }
  async function submitClubCreate(event) {
    event.preventDefault();
    const name = String(($('#clubCreateName') || {}).value || '').trim();
    const tag = String(($('#clubCreateTag') || {}).value || '').trim();
    const motto = String(($('#clubCreateMotto') || {}).value || '').trim();
    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = '创建中…'; }
    try {
      const data = await API.clubCreate({ name, tag, motto });
      state.clubs.data = data.team;
      renderClubPanel();
      loadClubLadder();
      toast('战队已创建，邀请码已生成');
    } catch (e) {
      toast(e.message || '战队创建失败');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '创建并进入工作室'; }
    }
  }
  async function submitClubJoin(event) {
    event.preventDefault();
    const code = String(($('#clubJoinCode') || {}).value || '').trim().toUpperCase();
    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = '加入中…'; }
    try {
      const data = await API.clubJoin(code);
      state.clubs.data = data.team;
      renderClubPanel();
      loadClubLadder();
      toast('已加入战队');
    } catch (e) {
      toast(e.message || '加入战队失败');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '用邀请码加入'; }
    }
  }
  function onClubConfigChange(event) {
    const id = event.target.id;
    if (id === 'clubLanguage') state.clubs.config.language = event.target.value;
    if (id === 'clubMode') state.clubs.config.mode = event.target.value;
    if (id === 'clubDifficulty') state.clubs.config.difficulty = event.target.value;
  }

  /* ---------------- setup ---------------- */
  function renderSetup() {
    const langGrid = $('#teamLanguageGrid');
    if (langGrid) {
      langGrid.innerHTML = AD.LANGUAGES.map(lang => {
        const active = state.setup.language === lang.id ? ' active' : '';
        return '<button class="team-lang-card' + active + '" data-team-language="' + lang.id + '" type="button">'
          + '<img src="' + lang.icon + '" alt="">'
          + '<div><b>' + esc(lang.name) + '</b><small>' + esc(lang.en) + '</small></div></button>';
      }).join('');
    }
    $$('.team-mode-card').forEach(card => card.classList.toggle('active', card.dataset.teamMode === state.setup.mode));
    const diffRow = $('#teamDifficultyRow');
    if (diffRow) {
      diffRow.innerHTML = AD.BOT_DIFFICULTIES.map(diff => {
        const active = state.setup.difficulty === diff.id ? ' active' : '';
        return '<button class="team-diff' + active + '" data-team-diff="' + diff.id + '" type="button" style="--diff-color:' + diff.color + '">'
          + '<b>' + esc(diff.name) + '</b><small>' + esc(diff.en) + '</small></button>';
      }).join('');
    }
    renderPreview();
    const note = $('#teamPreviewNote');
    if (note) note.textContent = state.user
      ? '你已登录。开始匹配后，队友与对手会按加入顺序分配；人数不足 6 秒后 AI 补位；AI 会逐题作答、提交并计入团队分。'
      : '登录后开始匹配，队友可能是真人，也可能是 AI。';
    updateStartLabel();
    syncMobileCta();
  }
  function renderPreview() {
    const box = $('#teamPreviewSlots');
    if (!box) return;
    const name = state.user ? (state.user.nickname || state.user.username) : 'YOU';
    const rank = state.user ? rankOf(state.user.rating).current.name : '';
    box.innerHTML = '<div class="preview-slot filled"><span class="ps-avatar">01</span><div><b>' + esc(name) + '</b><span>' + (state.user ? esc(rank) + ' · READY' : 'LOGIN') + '</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">02</span><div><b>队友</b><span>TEAMMATE</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">03</span><div><b>对手</b><span>RIVAL</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">04</span><div><b>对手</b><span>RIVAL</span></div></div>';
  }
  function updateStartLabel() {
    const btn = $('#teamStartBtn');
    if (!btn) return;
    btn.innerHTML = (state.user ? '开始 2V2 匹配' : '登录后开始 2V2') + ' <span class="arw">→</span>';
  }
  function syncMobileCta() {
    const cta = $('#teamMobileCta');
    if (!cta) return;
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const modalOpen = !!document.querySelector('.modal-backdrop.open');
    const nearSetup = window.scrollY > 160;
    const show = isMobile && nearSetup && state.view === 'setup' && !document.body.classList.contains('queueing') && !modalOpen;
    cta.hidden = !show;
    document.body.classList.toggle('team-mobile-cta-open', show);
    if (!show) return;
    const lang = String(state.setup.language || 'java').toUpperCase();
    const mode = state.setup.mode === 'coop' ? 'CO-OP' : 'SOLO';
    const title = $('#teamMobileCtaTitle');
    const sub = $('#teamMobileCtaSub');
    const btn = $('#teamMobileStartBtn');
    if (title) title.textContent = lang + ' · ' + mode;
    if (sub) sub.textContent = state.user ? '4 人成局 · 6 秒 AI 补位' : '登录后开始 · AI 可补位';
    if (btn) btn.innerHTML = (state.user ? '开始 2V2' : '登录并开始') + ' <span class="arw">→</span>';
  }

  async function startQueue() {
    if (!state.user) {
      state.pendingStart = true;
      openAuth('login');
      return;
    }
    setupError('');
    state.queue.ticketId = null;
    state.queue.seconds = 0;
    document.body.classList.add('queueing');
    syncMobileCta();
    const qp = $('#teamQueuePanel');
    if (qp) { qp.classList.remove('hidden'); setTimeout(() => qp.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); }
    renderQueueSlots(1);
    updateQueueUI();
    try {
      const data = await humanRun(() => API.teamQueue(state.setup.language, state.setup.mode, state.setup.difficulty));
      if (data.match) { enterMatch(data.match); return; }
      state.queue.ticketId = data.ticketId;
      state.queue.players = Number(data.players || 1);
      state.queue.seconds = Number(data.seconds || 0);
      renderQueueSlots(state.queue.players);
      updateQueueUI();
      state.queue.poll = setInterval(pollQueue, 1500);
    } catch (e) {
      document.body.classList.remove('queueing');
      syncMobileCta();
      const qpErr = $('#teamQueuePanel');
      if (qpErr) qpErr.classList.add('hidden');
      setupError(e.message || '匹配失败，请稍后再试。');
    }
  }
  function stopQueuePolling() {
    if (state.queue.poll) { clearInterval(state.queue.poll); state.queue.poll = null; }
  }
  async function pollQueue() {
    if (!state.queue.ticketId) return;
    try {
      const data = await API.teamQueueStatus(state.queue.ticketId);
      if (data.match) { enterMatch(data.match); return; }
      state.queue.seconds = Number(data.seconds || 0);
      state.queue.players = Number(data.players || 1);
      renderQueueSlots(state.queue.players);
      updateQueueUI();
    } catch (e) {
      if (e.status === 410 || e.status === 404) {
        stopQueuePolling();
        document.body.classList.remove('queueing');
        setupError('匹配队列已结束，请重新开始。');
      }
    }
  }
  async function fillQueue() {
    if (!state.queue.ticketId) return;
    const btn = $('#teamFillBtn');
    if (btn) { btn.disabled = true; btn.textContent = '正在补位…'; }
    try {
      const data = await API.teamFill(state.queue.ticketId);
      if (data.match) enterMatch(data.match);
    } catch (e) {
      setupError(e.message || 'AI 补位失败。');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '人数不够？立即 AI 补位'; }
    }
  }
  async function cancelQueue() {
    const ticket = state.queue.ticketId;
    stopQueuePolling();
    document.body.classList.remove('queueing');
    syncMobileCta();
    const qp = $('#teamQueuePanel');
    if (qp) qp.classList.add('hidden');
    state.queue.ticketId = null;
    if (ticket) await API.teamCancelQueue(ticket);
    toast('已取消匹配');
  }
  function renderQueueSlots(count) {
    const box = $('#teamQueueSlots');
    if (!box) return;
    const labels = [state.user ? (state.user.nickname || state.user.username) : '你', 'TEAMMATE', 'RIVAL', 'RIVAL'];
    box.innerHTML = labels.map((label, i) => {
      const filled = i < Math.max(1, Math.min(4, Number(count) || 1));
      return '<div class="queue-slot ' + (filled ? 'filled' : '') + '"><span class="qs-dot"></span><b>' + esc(filled ? label : 'SEARCHING') + '</b><span>' + (filled ? (i === 0 ? 'YOU' : 'LOCKED') : 'OPEN') + '</span></div>';
    }).join('');
  }
  function updateQueueUI() {
    const seconds = Math.max(0, Number(state.queue.seconds) || 0);
    const t = $('#teamQueueTime');
    if (t) t.textContent = fmtClock(seconds);
    const c = $('#teamQueueCount');
    if (c) c.textContent = '队列中 ' + Math.max(1, Number(state.queue.players) || 1) + ' 人';
    const m = $('#teamQueueMode');
    if (m) m.textContent = state.setup.language.toUpperCase() + ' · ' + (state.setup.mode === 'coop' ? 'CO-OP' : 'SOLO');
  }

  /* ---------------- 反作弊监考 ---------------- */
  function startFocusGuard(match) {
    if (!FG || !match || !match.id) return;
    if (match.status !== 'playing') return;
    if (match.me && match.me.forfeited) return;
    FG.start({
      key: 'team:' + match.id,
      matchId: match.id,
      mode: 'team',
      debug: Boolean(state.user && state.user.isAdmin) && new URLSearchParams(location.search).has('fgdebug'),
      report: payload => API.antiCheatReport(payload),
      beat: payload => API.antiCheatBeat(payload),
      onFinal: teamAntiCheatFinal,
      onExit: teamAntiCheatExit,
      onResume: () => {
        const ed = $('#teamCodeEditor');
        if (ed && !ed.disabled) ed.focus();
      },
      finalTitle: '你已被移出本局',
      finalBody: '已记录第 3 次离开答题页。你已失去本局作答资格，队友可以继续完成。',
      finalButton: '返回 2V2 大厅'
    });
  }

  async function teamAntiCheatFinal(info) {
    const m = state.match;
    if (!m || !info || m.id !== info.matchId) return;
    stopMatchTimers();
    try {
      const data = await API.teamForfeit(m.id);
      if (data && data.match) state.match = data.match;
    } catch (err) {}
  }

  function teamAntiCheatExit(info) {
    const blocked = info && info.blocked;
    const tampered = info && info.reason === 'ui-tamper';
    if (FG) FG.stop({ clear: true });
    stopMatchTimers();
    state.match = null;
    state.game = null;
    state.resultShown = false;
    syncMatchParam(null);
    showView('setup');
    renderSetup();
    toast(blocked ? '同一对局已在另一个标签页打开，本标签页已停止监考。'
      : tampered ? '监考界面被篡改，你已被移出本局。'
      : '你已被移出本局，队友可以继续完成。', 'error');
  }

  /* ---------------- match lifecycle ---------------- */
  function enterMatch(match) {
    if (!match) return;
    if (match.me && match.me.forfeited) {
      toast('你已被反作弊移出本局，队友可以继续完成。', 'error');
      state.match = null;
      state.game = null;
      syncMatchParam(null);
      showView('setup');
      renderSetup();
      return;
    }
    stopQueuePolling();
    const pendingTicket = state.queue.ticketId;
    state.queue.ticketId = null;
    if (pendingTicket) API.teamCancelQueue(pendingTicket).catch(() => null);
    document.body.classList.remove('queueing');
    syncMobileCta();
    const qp = $('#teamQueuePanel');
    if (qp) qp.classList.add('hidden');
    state.match = match;
    state.resultShown = false;
    syncMatchParam(match.id);
    state.game = {
      index: soloResumeIndex(match), task: null, taskId: null, code: '', locked: false,
      submitting: false, taskStart: 0, duration: ROUND_SECONDS,
      lastScore: 0, lastMatchId: match.id, selfSubmittedIndex: -1, coopNotice: '', issueId: '', issueTaskId: '', issuePromise: null, issueError: '',
    };
    state.draft.lastRemote = 0;
    state.draft.lastRemoteRev = 0;
    state.draft.baseUpdatedAt = 0;
    state.draft.baseRev = 0;
    state.draft.baseCode = '';
    state.draft.mergeBaseCode = '';
    state.draft.pending = null;
    state.draft.current = null;
    state.draft.dirty = false;
    state.draft.saving = false;
    state.draft.saveAgain = false;
    state.draft.polling = false;
    state.draft.error = '';
    state.draft.remoteAt = 0;
    state.draft.remoteBy = '';
    state.draft.remoteLine = 0;
    state.draft.remoteActiveAt = 0;
    state.draft.typingAt = 0;
    state.draft.pollFail = 0;
    state.draft.longPollSupported = null;
    state.draft.conflictOpen = false;
    state.draft.choices = [];
    state.draft.inflight = null;
    state.draft.loadedTaskId = '';
    if (state.draft.poll) { clearTimeout(state.draft.poll); state.draft.poll = null; }
    if (state.draft.saveTimer) { clearTimeout(state.draft.saveTimer); state.draft.saveTimer = null; }
    if (state.draft.localTimer) { clearTimeout(state.draft.localTimer); state.draft.localTimer = null; }
    if (state.draft.retryTimer) { clearTimeout(state.draft.retryTimer); state.draft.retryTimer = null; }
    openDraftChannel(match);
    startChat(match);
    showView('game');
    renderGame();
    startMatchPolling();
    startDraftPolling();
    startClock();
    startFocusGuard(match);
    startConnectivity(match);
    if (match.aiFill && Number(match.createdAt || 0) && Date.now() - Number(match.createdAt || 0) < 15000) {
      setTimeout(() => toast('AI 已补位 · 会逐题作答并计入团队分'), 350);
    }
    if (match.status === 'finished') showResult();
  }
  function stopMatchTimers() {
    if (state.matchPoll) { clearInterval(state.matchPoll); state.matchPoll = null; }
    if (state.clock) { clearInterval(state.clock); state.clock = null; }
    if (state.draft.poll) { clearInterval(state.draft.poll); state.draft.poll = null; }
    if (state.draft.saveTimer) { clearTimeout(state.draft.saveTimer); state.draft.saveTimer = null; }
    if (state.draft.localTimer) { clearTimeout(state.draft.localTimer); state.draft.localTimer = null; }
    if (state.draft.retryTimer) { clearTimeout(state.draft.retryTimer); state.draft.retryTimer = null; }
    closeDraftChannel();
    stopChat();
    stopConnectivity();
  }
  function startMatchPolling() {
    if (state.matchPoll) clearInterval(state.matchPoll);
    pollMatch();
    state.matchPoll = setInterval(pollMatch, 2000);
  }
  async function pollMatch() {
    if (!state.match || state.view !== 'game') return;
    try {
      const data = await API.teamMatch(state.match.id);
      if (data.match) {
        if (state.connectivity) {
          state.connectivity.matchError = '';
          state.connectivity.matchFailures = 0;
          state.connectivity.lastMatchOkAt = Date.now();
        }
        applyMatch(data.match);
      }
    } catch (e) {
      if (e.status === 403 || e.status === 404) {
        stopMatchTimers();
        toast('对局已结束或不可访问');
        showView('setup');
        return;
      }
      if (state.connectivity) {
        state.connectivity.matchError = (e && (e.message || e.code)) || 'match sync failed';
        state.connectivity.matchFailures = Number(state.connectivity.matchFailures || 0) + 1;
        renderConnectivity(state.match);
      }
    }
  }
  function applyMatch(match) {
    state.match = match;
    if (match.me && match.me.forfeited) {
      if (FG) FG.stop({ clear: true });
      stopMatchTimers();
      state.match = null;
      state.game = null;
      syncMatchParam(null);
      toast('你已被反作弊移出本局，队友可以继续完成。', 'error');
      showView('setup');
      renderSetup();
      return;
    }
    if (match.status === 'finished') {
      if (FG) FG.stop({ clear: true });
      renderGame();
      showResult();
      return;
    }
    if (state.view === 'game') renderGame();
    if (state.view === 'game' && match.status === 'playing') startFocusGuard(match);
  }
  function startClock() {
    if (state.clock) clearInterval(state.clock);
    state.clock = setInterval(clockTick, 200);
  }
  function clockTick() {
    const m = state.match;
    if (!m || state.view !== 'game') return;
    const now = Date.now();
    const clock = $('#teamClock');
    const label = $('#teamClockLabel');
    if (m.status === 'ready' && now < Number(m.startedAt || 0)) {
      if (clock) clock.textContent = fmtClock((Number(m.startedAt) - now) / 1000);
      if (label) label.textContent = 'STARTING';
      setEditorEnabled(false);
      return;
    }
    if (m.status === 'ready' && now >= Number(m.startedAt || 0)) {
      m.status = 'playing';
      state.game.taskStart = now;
      renderGame();
      startFocusGuard(m);
      return;
    }
    if (m.status !== 'playing') {
      if (clock) clock.textContent = '--:--';
      if (label) label.textContent = 'WAITING';
      return;
    }
    if (!state.game.taskStart) state.game.taskStart = now;
    const left = state.game.duration - (now - state.game.taskStart) / 1000;
    if (clock) clock.textContent = fmtClock(left);
    if (label) label.textContent = left <= 15 ? 'FINAL SECONDS' : 'ROUND TIME';
    if (left <= 0 && !state.game.locked && !state.game.submitting) submitCurrent(true);
  }

  /* ---------------- game rendering ---------------- */
  function bumpRoundTrack() {
    const box = $('#teamRoundTrack');
    if (!box) return;
    box.classList.remove('advanced');
    void box.offsetWidth;
    box.classList.add('advanced');
    setTimeout(() => box.classList.remove('advanced'), 720);
  }
  function renderGame() {
    const m = state.match;
    if (!m) return;
    const prevIndex = state.game.index;
    const prevTaskId = state.game.taskId;
    const tA = m.teams.find(t => Number(t.team) === 1) || { score: 0, players: [] };
    const tB = m.teams.find(t => Number(t.team) === 2) || { score: 0, players: [] };
    renderTeamPanel(tA, $('#teamPanelA'), 'A', m);
    renderTeamPanel(tB, $('#teamPanelB'), 'B', m);
    const idEl = $('#teamMatchId');
    if (idEl) idEl.textContent = 'MATCH · ' + String(m.id || '').slice(0, 8).toUpperCase() + (m.aiFill ? ' · AI FILL' : '');
    const modeEl = $('#teamModeLabel');
    if (modeEl) modeEl.textContent = m.mode === 'coop' ? 'CO-OP EDITOR' : 'SOLO OUTPUT';
    const tasks = (Array.isArray(m.taskBank) && m.taskBank.length) ? m.taskBank : AD.pickCode(m.language, m.seed, m.questionCount || 3);
    if (m.mode === 'coop') {
      const done = new Set((m.tasks || []).filter(t => Number(t.team) === Number(m.myTeam)).map(t => Number(t.qIndex)));
      let next = 0;
      while (done.has(next) && next < tasks.length) next++;
      if (next > prevIndex && prevTaskId && m.status === 'playing') {
        const bySelf = Number(state.game.selfSubmittedIndex) === prevIndex;
        state.game.selfSubmittedIndex = -1;
        if (!bySelf) {
          const doneRound = prevIndex + 1;
          state.game.coopNotice = next >= tasks.length ? '队友完成最后一题 · 团队结算中' : '队友完成第 ' + doneRound + ' 题';
          bumpRoundTrack();
          toast(next >= tasks.length
            ? '队友完成最后一题 · 团队结算中'
            : '队友完成第 ' + doneRound + ' 题 · 团队进入第 ' + (next + 1) + ' 题');
        }
      }
      state.game.index = next;
    }
    const roundEl = $('#teamRoundLabel');
    if (roundEl) roundEl.textContent = state.game.index >= tasks.length ? 'FINALIZING' : 'ROUND ' + (state.game.index + 1) + ' / ' + tasks.length;
    renderRoundTrack(m, tasks);
    if (state.game.index >= tasks.length) {
      renderWaiting(m);
      return;
    }
    const task = tasks[state.game.index];
    if (!task) { renderWaiting(m); return; }
    if (state.game.taskId !== task.id) {
      state.game.taskId = task.id;
      state.game.task = task;
      state.game.code = task.starter || '';
      if (window.AnswerProof) window.AnswerProof.reset();
      state.game.locked = false;
      state.game.submitting = false;
      state.game.lastScore = 0;
      state.game.taskStart = m.status === 'playing' ? Date.now() : 0;
      const ed = $('#teamCodeEditor');
      if (ed) ed.value = task.starter || '';
      const out = $('#teamRunOutput');
      if (out) { out.className = 'run-output'; out.textContent = ''; }
      state.draft.lastRemote = 0;
      state.draft.lastRemoteRev = 0;
      state.draft.baseUpdatedAt = 0;
      state.draft.baseRev = 0;
      state.draft.baseCode = task.starter || '';
      state.draft.mergeBaseCode = task.starter || '';
      state.draft.pending = null;
      state.draft.dirty = false;
      state.draft.error = '';
      state.draft.remoteAt = 0;
      state.draft.remoteBy = '';
      state.draft.remoteLine = 0;
      state.draft.remoteActiveAt = 0;
      state.draft.typingAt = 0;
      state.draft.pollFail = 0;
      state.draft.longPollSupported = null;
      state.draft.conflictOpen = false;
      state.draft.choices = [];
      state.draft.loadedTaskId = '';
      state.draft.current = { team: m.myTeam, qIndex: state.game.index };
      renderConflictPanel(m);
      renderCoopSync(m, '');
    }
    const title = $('#teamTaskTitle');
    const prompt = $('#teamTaskPrompt');
    const target = $('#teamTarget');
    const meta = $('#teamTaskMeta');
    if (title) title.textContent = task.title || 'CODE TASK';
    if (prompt) prompt.textContent = task.prompt || '';
    if (target) target.textContent = task.target || '';
    if (meta) meta.innerHTML = '<span>' + esc((AD.language(m.language) || {}).name || m.language) + '</span><span>' + esc(task.difficulty || '') + '</span><span>' + ROUND_SECONDS + ' SEC</span><span>' + (m.mode === 'coop' ? 'SHARED DRAFT' : 'INDIVIDUAL') + '</span>';
    const kicker = $('#teamEditorKicker');
    const edTitle = $('#teamEditorTitle');
    const badge = $('#teamModeBadge');
    if (kicker) kicker.textContent = m.mode === 'coop' ? 'TEAM SHARED EDITOR' : 'YOUR CODE';
    if (edTitle) edTitle.textContent = m.mode === 'coop' ? '和队友共用这份代码' : '从零写出目标输出';
    if (badge) { badge.textContent = m.mode === 'coop' ? 'CO-OP' : 'SOLO'; badge.classList.toggle('coop', m.mode === 'coop'); }
    const hint = $('#teamEditorHint');
    if (hint) hint.textContent = m.mode === 'coop' ? '共享草稿自动同步 · Ctrl / ⌘ + Enter 运行 · Ctrl / ⌘ + S 提交' : 'Ctrl / ⌘ + Enter 运行 · Ctrl / ⌘ + S 提交';
    renderRosterStatus(m);
    renderConnectivity(m);
    renderCoopSync(m, state.game.coopNotice || '');
    state.game.coopNotice = '';
    if (m.mode === 'coop' && m.status === 'playing' && state.draft.loadedTaskId !== state.game.taskId) {
      state.draft.loadedTaskId = state.game.taskId;
      loadDraft();
    }
    if (m.status === 'playing' && state.game.task) prepareTeamQuestion(state.game).catch(() => {});
    setEditorEnabled(m.status === 'playing' && !state.game.locked && !state.game.submitting);
    updateSubmitLabels();
  }
  function renderTeamPanel(team, el, label, match) {
    if (!el) return;
    const mine = Number(team.team) === Number(match.myTeam);
    const players = (team.players || []).map(p => {
      const isMe = p.profile && p.profile.id === (state.user && state.user.id);
      // AI 队友和真人一样显示实际得分；作答中显示进度，完成后显示最终 pts。
      const total = Math.max(1, Number(match.questionCount || 3));
      const pts = Number(p.score || 0);
      const points = p.isBot
        ? (p.done ? pts + ' pts' : Math.max(0, Math.min(total, Number(p.answered || 0))) + '/' + total + ' · ' + pts + 'p')
        : pts + ' pts';
      return '<div class="sb-player ' + (isMe ? 'is-me ' : '') + (p.isBot ? 'is-bot' : '') + '">'
        + '<img src="' + esc(avatar(p.profile)) + '" alt="">'
        + '<div><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + '</b><span class="sb-pts">' + points + '</span></div>'
        + (p.isBot ? '<span class="ai-tag">AI</span>' : '') + '</div>';
    }).join('');
    const club = (match.clubs || {})[team.team] || (match.clubs || {})[String(team.team)] || null;
    el.innerHTML = '<div class="sb-team-label">TEAM ' + label + (mine ? ' · YOUR TEAM' : '') + '</div>'
      + (club ? '<div class="sb-club-name">[' + esc(club.tag || '') + '] ' + esc(club.name || '') + '</div>' : '')
      + '<div class="sb-score">' + Number(team.score || 0) + '</div>'
      + '<div class="sb-roster">' + players + '</div>';
    const other = match.teams.find(t => Number(t.team) !== Number(team.team)) || { score: 0 };
    el.classList.toggle('leading', Number(team.score || 0) > Number(other.score || 0));
  }

  /* ---------------- teammate connectivity (z206) ---------------- */
  function agoLabel(ms) {
    if (ms == null || !Number.isFinite(Number(ms))) return '';
    const n = Math.max(0, Number(ms));
    if (n < 1200) return '刚刚';
    if (n < 60000) return Math.floor(n / 1000) + 's 前';
    if (n < 3600000) return Math.floor(n / 60000) + 'm 前';
    return Math.floor(n / 3600000) + 'h 前';
  }
  function connectivityPlayers(match) {
    const c = state.connectivity;
    const team = match && Array.isArray(match.teams)
      ? match.teams.find(t => Number(t.team) === Number(match.myTeam))
      : null;
    const latestBySlot = new Map(((team && team.players) || []).map(p => [Number(p.slot), p]));
    if (c.data) {
      const me = c.data.me ? Object.assign({}, c.data.me, { online: true, status: 'online' }) : null;
      const mates = (c.data.teammates || []).slice();
      return (me ? [me] : []).concat(mates).map(p => {
        const latest = latestBySlot.get(Number(p.slot)) || {};
        return Object.assign({}, latest, p, { profile: p.profile || latest.profile || {} });
      });
    }
    return ((team && team.players) || []).map(p => Object.assign({}, p, {
      profile: p.profile || {}, isBot: Boolean(p.isBot),
      online: Boolean(p.isBot), status: p.isBot ? 'ai' : 'unknown',
      lastSeenMsAgo: null, draftActiveMsAgo: null,
    }));
  }
  function renderConnectivity(match) {
    const box = $('#teamConnectivity');
    if (!box) return;
    if (!match || state.view !== 'game') { box.innerHTML = ''; return; }
    const c = state.connectivity || {};
    const hasData = Boolean(c.data);
    const errors = [];
    if (c.matchError) errors.push('MATCH');
    if (state.chat.error) errors.push('CHAT');
    if (state.draft.error) errors.push('DRAFT');
    const multiClient = Boolean((c.data && c.data.multiClient) || (c.data && c.data.me && c.data.me.multiClient));
    if (multiClient) errors.push('CLIENT');
    const riskScore = Number(c.data && c.data.riskScore || 0);
    const riskFlags = (c.data && Array.isArray(c.data.riskFlags)) ? c.data.riskFlags : [];
    const riskBadge = riskScore > 0
      ? '<span class="conn-risk ' + (riskScore >= 8 ? 'hot' : '') + '" title="' + esc('风控标记：' + (riskFlags.join(' / ') || 'risk') + ' · 不会直接判负') + '">RISK ' + riskScore + '</span>'
      : '';
    const syncLabel = multiClient ? 'CLIENT LOCK' : (errors.length ? errors.join(' / ') + ' RETRY' : (state.draft.dirty ? 'DRAFT DIRTY' : 'SYNC OK'));
    const syncClass = errors.length ? 'bad' : (multiClient ? 'bad' : (state.draft.dirty ? 'warn' : ''));
    const lost = Number(c.failures || 0) >= 2 || Number(c.matchFailures || 0) >= 2;
    const reconnecting = (Boolean(c.error) || Boolean(c.matchError)) && !lost;
    const latency = Number(c.latency);
    const hasLatency = Number.isFinite(latency) && latency > 0;
    const weak = hasLatency && latency > 2500;
    const cls = lost ? 'lost' : reconnecting ? 'reconnecting' : !hasData ? 'connecting' : (weak ? 'weak' : 'linked');
    const linkText = lost ? '链路丢失 · 自动重试' : reconnecting ? ('重连中 · 第 ' + Math.max(Number(c.failures || 1), Number(c.matchFailures || 1)) + ' 次') : !hasData
      ? '正在握手…' : (weak ? '弱网 · ' + latency + 'ms' : hasLatency ? '已连接 · ' + latency + 'ms' : '已连接');
    const players = connectivityPlayers(match);
    const humans = players.filter(p => !p.isBot);
    const online = humans.filter(p => p.online);
    const chips = players.map(p => {
      const isMe = p.profile && String(p.profile.id) === String(state.user && state.user.id);
      const isBot = Boolean(p.isBot);
      const botDone = isBot && Boolean(p.done);
      const typing = !isBot && p.draftActiveMsAgo != null && Number(p.draftActiveMsAgo) < 8000;
      const onlineNow = isMe ? true : Boolean(p.online);
      const dot = isBot ? (botDone ? 'online' : 'ai') : typing ? 'typing' : onlineNow ? 'online' : 'offline';
      let meta = isBot ? (botDone ? 'AI 完成' : 'AI 作答中') : typing ? '输入中' : onlineNow ? '在线' : (p.lastSeenMsAgo != null ? '离线 ' + agoLabel(p.lastSeenMsAgo) : '未连接');
      if (isMe) meta = '你 · ' + (typing ? '输入中' : '在线');
      const nick = (p.profile && (p.profile.nickname || p.profile.username)) || (isMe ? '你' : '队友');
      return '<span class="conn-chip ' + (isMe ? 'is-me ' : '') + (isBot ? 'is-bot ' : '') + (botDone ? 'is-bot-done ' : '') + (!onlineNow && !isBot ? 'is-offline ' : '') + (typing ? 'is-typing' : '') + '" title="' + esc(nick + ' · ' + meta) + '">'
        + '<img src="' + esc(avatar(p.profile || {})) + '" alt="">'
        + '<span class="cn-dot ' + dot + '"></span>'
        + '<span class="cn-copy"><b>' + esc(nick) + '</b><em>' + esc(meta) + '</em></span></span>';
    }).join('');
    const countText = humans.length > 1 ? ('在线 ' + online.length + '/' + humans.length) : (humans.length ? '当前仅你一人' : 'AI 补位');
    box.innerHTML = '<div class="conn-link ' + cls + '"><span class="conn-dot"></span><div><b>LINK</b><span>' + esc(linkText) + '</span></div></div>'
      + '<div class="conn-mates">' + (chips || '<span class="conn-placeholder">等待队友状态</span>') + '<span class="conn-placeholder">' + esc(countText) + '</span></div>'
      + '<div class="conn-tools">' + riskBadge + '<span class="conn-state ' + syncClass + '" title="风险信号 ' + riskScore + '">' + esc(syncLabel) + '</span>'
      + '<button type="button" class="conn-reconnect" data-conn-action="retry" title="立即重新查询队友在线与同步状态">重连</button></div>';
    renderChatBadge();
  }
  function stopConnectivity() {
    if (state.connectivity && state.connectivity.poll) {
      clearInterval(state.connectivity.poll);
      state.connectivity.poll = null;
    }
  }
  async function pollConnectivity(manual) {
    const match = state.match;
    const c = state.connectivity;
    if (!match || state.view !== 'game' || c.polling) return;
    c.polling = true;
    const started = (window.performance && performance.now) ? performance.now() : Date.now();
    try {
      const data = await API.teamPresence(match.id, state.game.index);
      if (!state.match || state.match.id !== match.id) return;
      const nextStatus = {};
      const prevStatus = c.prevStatus || {};
      (data && data.teammates || []).forEach(p => {
        const id = String(p.profile && p.profile.id || '');
        if (!id) return;
        nextStatus[id] = p.status;
        const name = (p.profile && (p.profile.nickname || p.profile.username)) || '队友';
        if (prevStatus[id] && prevStatus[id] !== 'offline' && p.status === 'offline') {
          toast(name + ' 已离线，恢复后会自动重连', 'warn');
        } else if (prevStatus[id] === 'offline' && p.status !== 'offline') {
          toast(name + ' 已恢复在线', 'success');
        }
      });
      c.prevStatus = nextStatus;
      c.data = data || null;
      const measured = Math.max(0, Math.round(((window.performance && performance.now) ? performance.now() : Date.now()) - started));
      c.latencySamples = (c.latencySamples || []).concat(measured).slice(-5);
      c.latency = c.latencySamples.length >= 3 ? Math.min.apply(null, c.latencySamples) : null;
      c.error = '';
      c.failures = 0;
      c.lastOkAt = Date.now();
      if (manual) toast('队友链路已重连', 'success');
    } catch (e) {
      if (!state.match || state.match.id !== match.id) return;
      c.failures = Number(c.failures || 0) + 1;
      c.error = (e && (e.message || e.code)) || 'presence failed';
      if (manual) toast('重连失败，将继续自动重试', 'error');
    } finally {
      c.polling = false;
      renderConnectivity(state.match);
    }
  }
  function startConnectivity(match) {
    stopConnectivity();
    state.connectivity = {
      poll: null, data: null, latency: null, latencySamples: [], error: '', failures: 0, polling: false, lastOkAt: 0,
      matchError: '', matchFailures: 0, lastMatchOkAt: 0, prevStatus: {},
    };
    if (!match) return;
    pollConnectivity(false);
    state.connectivity.poll = setInterval(() => pollConnectivity(false), 3000);
    renderConnectivity(match);
  }

  function renderRosterStatus(match) {
    const box = $('#teamRosterStatus');
    if (!box) return;
    const team = match.teams.find(t => Number(t.team) === Number(match.myTeam));
    if (!team) { box.innerHTML = ''; return; }
    const total = Math.max(1, Number(match.questionCount || 3));
    box.innerHTML = (team.players || []).map(p => {
      const isMe = p.profile && p.profile.id === (state.user && state.user.id);
      const pts = Number(p.score || 0);
      const answered = Math.max(0, Math.min(total, Number(p.answered || 0)));
      const botStatus = (p.done ? 'AI 完成' : 'AI 作答中') + ' · ' + answered + '/' + total + ' · ' + pts + 'p';
      const mateHot = Date.now() - Number(state.draft.remoteAt || 0) < 9000;
      const coopStatus = p.isBot
        ? botStatus
        : (team.done ? '团队完成' : (isMe
          ? (state.draft.saving ? '保存中…' : state.draft.dirty ? '编辑中 · 待同步' : '草稿已同步')
          : (mateHot ? '编辑中 · 刚刚' : '共享草稿')));
      const status = match.mode === 'coop'
        ? coopStatus
        : (p.isBot ? botStatus : (p.done ? '完成' : '作答中') + ' · ' + answered + '/' + total + ' · ' + pts + 'p');
      const rowDone = Boolean(p.done);
      return '<div class="roster-line ' + (rowDone ? 'done ' : '') + (isMe ? 'me ' : '') + (p.isBot ? 'is-bot' : '') + '">'
        + '<span class="rl-dot"></span><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + '</b>'
        + '<span>' + esc(status) + '</span></div>';
    }).join('');
  }
  function renderRoundTrack(match, tasks) {
    const box = $('#teamRoundTrack');
    if (!box) return;
    const count = tasks.length;
    const done = new Set();
    const scoreByQ = new Map();
    if (match.mode === 'coop') {
      (match.tasks || []).filter(t => Number(t.team) === Number(match.myTeam)).forEach(t => {
        const q = Number(t.qIndex);
        done.add(q);
        scoreByQ.set(q, Number(t.score || 0));
      });
    } else {
      for (let i = 0; i < state.game.index; i++) done.add(i);
      if (match.me && match.me.done) for (let i = 0; i < count; i++) done.add(i);
    }
    const current = state.game.index;
    box.innerHTML = '<span class="round-label">ROUNDS</span>' + Array.from({ length: count }).map((_, i) => {
      const cls = done.has(i) ? 'done' : i === current ? 'active' : '';
      const score = scoreByQ.has(i) ? scoreByQ.get(i) + 'p' : (done.has(i) ? '✓' : '');
      const stateText = done.has(i) ? '已完成' : i === current ? '进行中' : '未开始';
      return '<div class="round-pill ' + cls + '" aria-label="第 ' + (i + 1) + ' 题 ' + stateText + (score ? ' ' + score : '') + '">'
        + '<b>R' + (i + 1) + '</b><span class="rp-fill"></span><em>' + score + '</em></div>';
    }).join('') + '<span class="round-label">' + Math.min(count, done.size) + '/' + count + '</span>';
  }
  function renderWaiting(match) {
    const title = $('#teamTaskTitle');
    const prompt = $('#teamTaskPrompt');
    const target = $('#teamTarget');
    const meta = $('#teamTaskMeta');
    if (title) title.textContent = '本题已完成';
    if (prompt) prompt.textContent = '等待队友 / 对手完成，团队结算会自动开始。';
    if (target) target.textContent = 'TEAM A ' + (match.teams.find(t => t.team === 1) || {}).score + '  ·  TEAM B ' + (match.teams.find(t => t.team === 2) || {}).score;
    if (meta) meta.innerHTML = '<span>WAITING</span><span>SCORE SYNC</span>';
    const ed = $('#teamCodeEditor');
    if (ed) ed.disabled = true;
    setEditorEnabled(false);
    updateSubmitLabels(true);
    renderRosterStatus(match);
    renderRoundTrack(match, (Array.isArray(match.taskBank) && match.taskBank.length) ? match.taskBank : AD.pickCode(match.language, match.seed, match.questionCount || 3));
    const clock = $('#teamClock');
    const label = $('#teamClockLabel');
    if (label) label.textContent = 'FINALIZING';
    if (clock) clock.textContent = '--:--';
  }
  function setEditorEnabled(enabled) {
    const ed = $('#teamCodeEditor');
    const run = $('#teamRunBtn');
    const submit = $('#teamSubmitBtn');
    if (ed) ed.disabled = !enabled;
    if (run) run.disabled = !enabled;
    if (submit) submit.disabled = !enabled;
  }
  function updateSubmitLabels(waiting) {
    const run = $('#teamRunBtn');
    const submit = $('#teamSubmitBtn');
    if (run) run.textContent = state.game.submitting ? '运行中…' : '运行';
    if (submit) submit.textContent = waiting ? '等待结算' : state.game.submitting ? '评分中…' : state.game.locked ? '已提交' : '提交本题';
  }
  function renderCoopSync(match, message) {
    const box = $('#teamCoopSync');
    if (!box) return;
    if (!match || match.mode !== 'coop') {
      box.className = 'coop-sync';
      box.innerHTML = '';
      renderMateCaret(null);
      return;
    }
    const mate = (match.teams.find(t => Number(t.team) === Number(match.myTeam)) || {}).players || [];
    const hasBot = mate.some(p => p.isBot);
    const botMate = mate.find(p => p.isBot) || null;
    const botDone = Boolean(botMate && botMate.done);
    const botPts = Number((botMate && botMate.score) || 0);
    const pending = state.draft.pending && typeof state.draft.pending === 'object' ? state.draft.pending : null;
    const mateHot = Date.now() - Number(state.draft.remoteAt || 0) < 9000;
    const mateLine = Number(state.draft.remoteLine || 0);
    const mateFresh = mateLine > 0 && Date.now() - Number(state.draft.remoteActiveAt || 0) < 30000;
    const action = (name, label, primary) => '<button type="button" class="sync-action' + (primary ? ' primary' : '') + '" data-draft-action="' + name + '">' + label + '</button>';
    let tone = '';
    let title = '';
    let sub = '';
    let actions = '';
    if (pending) {
      if (pending.conflict) {
        const count = Number(pending.conflictCount || 0);
        tone = 'conflict';
        title = count ? ('检测到 ' + count + ' 处冲突') : '检测到冲突';
        sub = count
          ? '可逐块选择保留谁的写法 · 所有块都会显示行区间'
          : '同一段代码被双方改过，请选择保留哪一版';
        actions = (count ? action('blocks', '逐块处理', true) : '')
          + action('mine', count ? '全用我的' : '保留我的') + action('theirs', count ? '全用队友' : '用队友版', !count);
      } else {
        tone = 'remote';
        title = '队友有新版本';
        sub = '你的修改会保留，可自动合并后再同步';
        actions = action('merge', '合并', true) + action('theirs', '用队友版');
      }
    } else if (state.draft.loading) {
      tone = 'saving';
      title = '同步草稿…';
      sub = '正在读取队友最新版本';
    } else if (state.draft.saving) {
      tone = 'saving';
      title = '保存中…';
      sub = '正在把当前代码同步给队友';
    } else if (state.draft.error) {
      tone = 'error';
      title = '同步失败';
      sub = esc(state.draft.error) + ' · 会自动重试';
      actions = action('pull', '重试');
    } else if (hasBot) {
      title = botDone ? 'AI 队友已完成' : 'AI 队友作答中';
      sub = botDone
        ? '已贡献 ' + botPts + ' pts · 不会覆盖共享草稿'
        : 'AI 会独立写代码、提交并计入团队分 · 共享草稿由你与队友同步';
      actions = action('pull', '同步');
    } else if (state.draft.dirty) {
      title = '共享草稿 · 修改待保存';
      sub = '停止输入约 0.3 秒后自动同步';
      actions = action('pull', '立即同步');
    } else {
      title = '共享草稿已同步';
      if (mateFresh) {
        sub = '队友正在第 ' + mateLine + ' 行编辑';
        actions = action('jump', '跳到第 ' + mateLine + ' 行') + action('pull', '同步');
      } else {
        sub = mateHot ? '队友在线 · 刚刚编辑' : '双方修改会自动合并';
        actions = action('pull', '同步');
      }
    }
    box.className = 'coop-sync show ' + tone;
    box.innerHTML = '<span class="sync-dot"></span>'
      + '<div class="sync-copy"><b>' + title + '</b><span>' + sub + (message && !pending ? ' · ' + esc(message) : '') + '</span></div>'
      + '<div class="sync-actions">' + actions + '</div>';
    box.onclick = null;
    renderMateCaret(match);
  }

  function conflictLineRanges(segments, picks) {
    const ranges = [];
    let acc = [];
    let ci = 0;
    for (const seg of segments || []) {
      let chosen;
      if (seg.type === 'conflict') {
        const pick = picks && picks[ci];
        chosen = pick === 1 ? (seg.theirs || []) : (seg.out || []);
        const start = acc.length ? acc.length + 1 : 1;
        ranges.push({ index: ci, start, end: start + Math.max(1, chosen.length) - 1 });
        ci++;
      } else {
        chosen = seg.out || [];
      }
      for (const line of chosen) acc.push(line);
    }
    return ranges;
  }

  function renderConflictPanel(match) {
    const box = $('#teamDraftConflict');
    if (!box) return;
    const p = state.draft.pending;
    const show = Boolean(match && match.mode === 'coop' && p && p.conflict && p.segments && state.draft.conflictOpen);
    if (!show) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const total = Math.max(1, Number(p.conflictCount || 0));
    if (!Array.isArray(state.draft.choices) || state.draft.choices.length < total) {
      state.draft.choices = new Array(total).fill(-1);
    }
    const picks = state.draft.choices;
    const ranges = conflictLineRanges(p.segments, picks);
    const clip = (text) => {
      const s = String(text == null ? '' : text);
      return s.length > 340 ? s.slice(0, 340) + '…' : s;
    };
    const blocks = [];
    let ci = 0;
    for (const seg of p.segments) {
      if (seg.type !== 'conflict') continue;
      const idx = ci++;
      const range = ranges[idx] || { start: 1, end: 1 };
      const oursText = String(seg.oursText != null ? seg.oursText : (seg.out || []).join('\n'));
      const theirsText = String(seg.theirsText != null ? seg.theirsText : (seg.theirs || []).join('\n'));
      const pick = Number(picks[idx]);
      blocks.push('<section class="dc-block" data-block="' + idx + '">'
        + '<header><span class="dc-no">' + String(idx + 1).padStart(2, '0') + '</span>'
        + '<span class="dc-range">第 ' + range.start + (range.end > range.start ? '–' + range.end : '') + ' 行</span></header>'
        + '<div class="dc-cols">'
        + '<button type="button" class="dc-col ours' + (pick === 0 ? ' selected' : '') + '" data-block="' + idx + '" data-pick="0" aria-pressed="' + (pick === 0) + '">'
        + '<em>我的</em><code>' + esc(clip(oursText)) + '</code></button>'
        + '<button type="button" class="dc-col theirs' + (pick === 1 ? ' selected' : '') + '" data-block="' + idx + '" data-pick="1" aria-pressed="' + (pick === 1) + '">'
        + '<em>队友</em><code>' + esc(clip(theirsText)) + '</code></button>'
        + '</div></section>');
    }
    const chosen = picks.slice(0, blocks.length).filter(v => Number(v) >= 0).length;
    box.hidden = false;
    box.innerHTML = '<div class="dc-head"><span class="dc-title">逐块选择 · ' + blocks.length + ' 处</span>'
      + '<span class="dc-tip">点击要保留的写法，全部选好后应用</span>'
      + '<button type="button" class="dc-x" data-draft-action="blocks-close" aria-label="收起冲突面板">×</button></div>'
      + '<div class="dc-list">' + blocks.join('') + '</div>'
      + '<div class="dc-foot"><span>已选 ' + chosen + ' / ' + blocks.length + '</span>'
      + '<button type="button" class="dc-apply" data-draft-action="blocks-apply"' + (chosen < blocks.length ? ' data-waiting="1"' : '') + '>'
      + (chosen < blocks.length ? '应用选择并同步' : '应用选择并同步') + '</button></div>';
  }

  function applyConflictChoices() {
    const ctx = draftContext();
    const p = state.draft.pending;
    if (!ctx || !ctx.ed || !p || !p.conflict || !p.segments) return;
    const picks = (state.draft.choices || []).map(v => Number(v) === 1 ? 1 : 0);
    let code = p.remoteCode;
    try {
      code = MERGE.compose(p.segments, picks).join('\n');
    } catch (e) { code = p.remoteCode; }
    applyDraftCode(code, { keepCaret: true });
    state.draft.baseCode = p.remoteCode;
    state.draft.mergeBaseCode = p.remoteCode;
    state.draft.baseUpdatedAt = Number(p.updatedAt || 0);
    if (Number(p.rev || 0) > 0) state.draft.baseRev = Number(p.rev);
    state.draft.pending = null;
    state.draft.conflictOpen = false;
    state.draft.choices = [];
    state.draft.dirty = code !== p.remoteCode;
    state.draft.error = '';
    renderConflictPanel(ctx.m);
    renderCoopSync(ctx.m, state.draft.dirty ? '已按逐块选择合并 · 正在同步' : '已同步队友修改');
    if (state.draft.dirty) queueDraftSave(0);
    else persistDraftLocal();
  }

  function jumpToMateLine() {
    const ed = $('#teamCodeEditor');
    const line = Number(state.draft.remoteLine || 0);
    if (!ed || line < 1) return;
    const lines = ed.value.split('\n');
    let offset = 0;
    for (let i = 0; i < Math.min(line - 1, lines.length); i++) offset += lines[i].length + 1;
    ed.focus();
    ed.setSelectionRange(offset, offset);
    const lh = parseFloat(getComputedStyle(ed).lineHeight) || 21;
    ed.scrollTop = Math.max(0, (line - 1) * lh - ed.clientHeight / 2 + lh);
    renderMateCaret();
    toast('已跳到队友所在行');
  }

  function renderMateCaret(match) {
    const el = $('#teamMateCaret');
    const ed = $('#teamCodeEditor');
    if (!el || !ed) return;
    const m = match || state.match;
    const line = Number(state.draft.remoteLine || 0);
    const fresh = Date.now() - Number(state.draft.remoteActiveAt || 0) < 30000;
    const show = Boolean(m && m.mode === 'coop' && m.status === 'playing' && line > 0 && fresh &&
      state.draft.remoteBy && (!state.user || state.draft.remoteBy !== state.user.id));
    if (!show) {
      el.hidden = true;
      el.removeAttribute('style');
      return;
    }
    const lh = parseFloat(getComputedStyle(ed).lineHeight) || 21;
    const padTop = parseFloat(getComputedStyle(ed).paddingTop) || 0;
    const top = ed.offsetTop + padTop + (state.draft.remoteLine - 1) * lh - ed.scrollTop;
    if (top < ed.offsetTop + padTop - lh || top > ed.offsetTop + ed.clientHeight - 16) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.style.top = Math.round(top) + 'px';
    el.style.right = '16px';
    el.textContent = '队友 L' + line;
  }

  /* ---------------- code judging ---------------- */
  async function runCurrent() {
    const m = state.match;
    const g = state.game;
    if (!m || m.status !== 'playing' || g.locked || g.submitting || !g.task) return;
    const ed = $('#teamCodeEditor');
    if (!ed) return;
    const out = $('#teamRunOutput');
    if (out) { out.className = 'run-output show'; out.textContent = '编译 / 运行中，请稍候…'; }
    const ev = await judgeTask(g.task, ed.value, g);
    if (!state.match || state.match.id !== m.id) return;
    showJudgeResult(ev, false);
  }
  function prepareTeamQuestion(g) {
    const m = state.match;
    if (!g || !g.task || !m) return Promise.reject(new Error('题目或对局不存在'));
    const key = m.id + ':' + g.task.id;
    if (g.issueTaskId === key && g.issuePromise && !g.issueError) return g.issuePromise;
    g.issueTaskId = key;
    g.issueId = '';
    g.issueError = '';
    g.issuePromise = API.teamIssue(m.id, { qIndex: Number(g.index), qid: g.task.id }).then(data => {
      if (!data || !data.issueId) throw new Error('服务端没有返回发题凭证');
      g.issueId = data.issueId;
      return data;
    }).catch(err => {
      g.issueError = err && err.message ? err.message : '发题握手失败';
      throw err;
    });
    return g.issuePromise;
  }

  async function submitCurrent(auto) {
    const m = state.match;
    const g = state.game;
    if (!m || m.status !== 'playing' || g.locked || g.submitting || !g.task) return;
    const ed = $('#teamCodeEditor');
    if (!ed) return;
    if (ed.disabled && !auto) return;
    if (m.mode === 'coop' && (m.tasks || []).some(t => Number(t.team) === Number(m.myTeam) && Number(t.qIndex) === Number(g.index))) {
      g.locked = true;
      setEditorEnabled(false);
      updateSubmitLabels();
      toast('本题已由队友提交 · 团队分已锁定');
      return;
    }
    g.submitting = true;
    g.selfSubmittedIndex = Number(g.index);
    setEditorEnabled(false);
    updateSubmitLabels();
    if (m.mode === 'coop') {
      if (auto) {
        flushDraft().catch(() => {});
      } else {
        const synced = await flushDraft();
        if (!state.match || state.match.id !== m.id) return;
        if (!synced) {
          g.submitting = false;
          g.selfSubmittedIndex = -1;
          g.locked = false;
          setEditorEnabled(true);
          updateSubmitLabels();
          toast('草稿存在冲突，请先选择同步版本再提交');
          return;
        }
      }
    }
    const out = $('#teamRunOutput');
    if (out) { out.className = 'run-output show'; out.textContent = '服务端评分中，请稍候…'; }

    let data = null;
    let error = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await prepareTeamQuestion(g);
        const payload = {
          qIndex: Number(g.index),
          qid: g.task.id,
          issueId: g.issueId,
          code: ed.value,
          timeout: Boolean(auto),
          proof: window.AnswerProof ? window.AnswerProof.snapshot() : null
        };
        if (m.mode === 'coop') {
          payload.team = Number(m.myTeam);
          data = await API.teamSubmit(m.id, payload);
        } else {
          data = await API.teamProgress(m.id, payload);
        }
        if (!data || !data.result) throw new Error('服务端没有返回判题结果');
        break;
      } catch (err) {
        error = err;
        const code = (err && err.data && err.data.code) || (err && err.code);
        const retryMs = Number(err && err.data && err.data.retryAfterMs);
        if (code === 'ANSWER_TOO_FAST' && attempt === 0) {
          await sleep(Math.max(80, Math.min(1000, retryMs || 900)));
          continue;
        }
        if (code === 'QUESTION_NOT_ISSUED' && attempt === 0) {
          g.issueTaskId = '';
          prepareTeamQuestion(g);
          continue;
        }
        break;
      }
    }

    if (!state.match || state.match.id !== m.id) return;
    g.submitting = false;
    if (!data || !data.result) {
      g.selfSubmittedIndex = -1;
      g.locked = false;
      setEditorEnabled(true);
      updateSubmitLabels();
      if (out) {
        const errCode = String((error && (error.code || (error.data && error.data.code))) || '');
        const hints = {
          HUMAN_PROOF_REQUIRED: '未检测到真实编辑。请在代码区输入或修改后再提交；本题未计分。',
          MULTI_CLIENT_ACTIVE: '同一账号在另一个窗口活跃；关闭另一个窗口后约 15 秒自动恢复。',
          ANSWER_TOO_FAST: '作答节奏过快，已自动校准；请稍等片刻再提交。',
          MONITOR_OFFLINE: '监考链路未就绪，请保持页面在前台后重试。',
          MONITOR_STALE: '监考心跳已过期，请等待 HUD 重新连接后重试。',
          MONITOR_THIN: '本局有效监考时间过短，无法确认完整作答；请保持页面在前台，等 HUD 稳定后重试。',
          MONITOR_GAP: '本局出现较长的监考断档，本题未计分；请保持页面在前台后重试。',
          TIMEOUT_TOO_EARLY: '超时提交过早，服务端尚未确认本题到时；请等待计时结束后再提交。',
          HUMAN_VERIFY_REQUIRED: '需要真人安全校验，请返回匹配入口完成校验。'
        };
        const hint = hints[errCode] || '本题未计分，请检查监考心跳后重试。';
        out.className = 'run-output show bad';
        out.innerHTML = '<b>提交失败。</b> ' + hint + '<br><span style="color:var(--a-muted)">'
          + esc((error && error.message) || '网络或监考服务不可用') + '</span>';
      }
      return;
    }

    const result = data.result;
    g.locked = true;
    g.lastScore = Number(result.score || 0);
    showJudgeResult(result, true);
    if (data.match) state.match = data.match;
    if (m.mode === 'solo') rememberAnswered(m.id, g.index);
    if (m.mode === 'coop') {
      state.game.coopNotice = '本题已提交 · 团队分已记录';
      state.draft.pending = null;
      state.draft.dirty = false;
      removeDraftCache(m.id, m.myTeam, g.index);
    }
    if (state.match.status === 'finished') { showResult(); return; }
    setTimeout(() => {
      if (!state.match || state.view !== 'game') return;
      if (state.match.mode === 'solo') state.game.index += 1;
      renderGame();
    }, 1600);
  }
  function showJudgeResult(ev, submitted) {
    const out = $('#teamRunOutput');
    if (!out) return;
    const ok = Number(ev.score) >= 70;
    out.className = 'run-output show ' + (ok ? 'ok' : 'bad');
    out.innerHTML = '<b>' + (ok ? '✓ 通过' : '未通过') + ' · 本题 ' + Number(ev.score || 0) + ' / 100</b><br>'
      + (ev.outputMatch ? '输出完全匹配。' : (ev.run && ev.run.ok ? '输出不匹配：<br>' + esc(ev.output || '（空）') + '<br>期望：<br>' + esc((state.game.task && state.game.task.target) || '') : '运行失败：' + esc((ev.run && ev.run.error) || '未知错误')))
      + ((ev.run && ev.run.source === 'static') ? '<br><span style="color:var(--a-gold)">结构评分（在线判题不可达）</span>' : '')
      + (submitted ? '' : '<br><span style="color:var(--a-muted)">还可以继续修改，再提交本题。</span>');
    updateSubmitLabels();
  }
  function normalizeOut(s) {
    return String(s == null ? '' : s).replace(/\r\n?/g, '\n').split('\n').map(l => l.replace(/[ \t]+$/g, '')).join('\n').trim();
  }
  function structureScore(code, task) {
    const c = String(code || '');
    const words = task.keywords || [];
    const hit = words.filter(w => c.includes(w)).length;
    let score = words.length ? Math.round(hit / words.length * 15) : 8;
    if (c.length > String(task.starter || '').length + 20) score += 3;
    if (!/TODO|pass\s*$/m.test(c) && c.trim().length > 40) score += 2;
    return Math.max(0, Math.min(20, score));
  }
  async function judgeTask(task, code, g) {
    const run = await runInEnvironment(state.match.language, code);
    const outputMatch = run.ok && normalizeOut(run.output) === normalizeOut(task.target);
    const structure = structureScore(code, task);
    const runtimeScore = run.ok ? 10 : 0;
    const duration = g.duration || ROUND_SECONDS;
    const elapsed = (Date.now() - (g.taskStart || Date.now())) / 1000;
    const speed = Math.round(10 * Math.max(0, Math.min(1, (duration - elapsed) / duration)));
    let score = (outputMatch ? 70 : 0) + structure + runtimeScore + speed;
    if (run.source === 'static') score = structure + speed;
    return { score: Math.max(0, Math.min(100, Math.round(score))), outputMatch, structure, speed, run, output: run.output };
  }
  async function runInEnvironment(language, code) {
    if (language === 'javascript') {
      try {
        const r = await runJavaScript(code);
        if (r) return { ...r, source: 'worker' };
      } catch (e) {}
      try {
        const r = await judge0(93, code);
        return { ...r, source: 'judge0' };
      } catch (e) {
        return { ok: false, output: '', error: '浏览器执行与在线判题均不可用：' + (e.message || e), source: 'static' };
      }
    }
    const ids = { python: 71, java: 91, cpp: 105 };
    try {
      const r = await judge0(ids[language] || 71, code);
      return { ...r, source: 'judge0' };
    } catch (e) {
      return { ok: false, output: '', error: '在线判题不可达：' + (e.message || e) + '。已切换结构评分。', source: 'static' };
    }
  }
  function runJavaScript(code) {
    return new Promise((resolve, reject) => {
      let worker;
      const src = "self.onmessage=function(ev){var out=[];function fmt(v){try{if(typeof v==='string')return v;if(v===undefined)return 'undefined';if(v===null)return 'null';if(typeof v==='object')return JSON.stringify(v);return String(v)}catch(e){return String(v)}}var fake={log:function(){out.push(Array.prototype.map.call(arguments,fmt).join(' '))},error:function(){out.push(Array.prototype.map.call(arguments,fmt).join(' '))},warn:function(){out.push(Array.prototype.map.call(arguments,fmt).join(' '))}};try{var fn=new Function('console',ev.data);var r=fn(fake);if(r&&typeof r.then==='function'){r.then(function(){self.postMessage({ok:true,output:out.join('\\n')})},function(e){self.postMessage({ok:false,output:out.join('\\n'),error:String(e&&e.message||e)})})}else{self.postMessage({ok:true,output:out.join('\\n')})}}catch(e){self.postMessage({ok:false,output:out.join('\\n'),error:String(e&&e.message||e)})}};";
      try {
        const blob = new Blob([src], { type: 'text/javascript' });
        worker = new Worker(URL.createObjectURL(blob));
      } catch (e) { reject(e); return; }
      const timer = setTimeout(() => { try { worker.terminate(); } catch (e) {} resolve({ ok: false, output: '', error: '运行超时（5 秒）' }); }, 5000);
      worker.onmessage = (e) => { clearTimeout(timer); try { worker.terminate(); } catch (e) {} resolve(e.data || { ok: false, output: '', error: 'Worker 没有返回结果' }); };
      worker.onerror = (e) => { clearTimeout(timer); try { worker.terminate(); } catch (x) {} resolve({ ok: false, output: '', error: e.message || 'Worker 运行错误' }); };
      worker.postMessage(String(code));
    });
  }
  async function judge0(languageId, code) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    let res;
    try {
      res = await fetch('https://ce.judge0.com/submissions?base64_encoded=false&wait=true', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ source_code: code, language_id: languageId, stdin: '' }),
        signal: ctrl.signal,
      });
    } catch (e) {
      clearTimeout(timer);
      throw new Error(e.name === 'AbortError' ? '判题超时' : '无法连接 Judge0');
    }
    clearTimeout(timer);
    let data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error((data && (data.error || data.message)) || ('Judge0 HTTP ' + res.status));
    const st = data.status || {};
    const output = data.stdout || '';
    const error = data.stderr || data.compile_output || data.message || '';
    return { ok: st.id === 3 || st.description === 'Accepted', output, error, status: st.description || '', time: data.time };
  }

  /* ---------------- shared draft (z178) ---------------- */
  function draftContext() {
    const m = state.match;
    const g = state.game;
    if (!m || m.mode !== 'coop' || m.status !== 'playing' || !g.task || g.index >= (m.questionCount || 3)) return null;
    return {
      m, g, taskId: g.task.id, idx: Number(g.index), team: Number(m.myTeam),
      ed: $('#teamCodeEditor'),
    };
  }
  function draftStale(ctx) {
    const m = state.match;
    const g = state.game;
    return !m || state.view !== 'game' || m.id !== ctx.m.id || m.mode !== 'coop' ||
      g.taskId !== ctx.taskId || Number(g.index) !== ctx.idx;
  }
  function applyDraftCode(code, opts) {
    const ed = $('#teamCodeEditor');
    const text = String(code == null ? '' : code);
    if (ed) {
      const focused = document.activeElement === ed;
      const start = ed.selectionStart || 0;
      const end = ed.selectionEnd || start;
      const scroll = ed.scrollTop;
      if (ed.value !== text) {
        ed.value = text;
        if (opts && opts.keepCaret && focused) {
          try {
            const nextStart = Math.min(start, text.length);
            const nextEnd = Math.min(Math.max(nextStart, end), text.length);
            ed.setSelectionRange(nextStart, nextEnd);
            ed.scrollTop = scroll;
          } catch (e) {}
        }
      }
    }
    state.game.code = text;
  }
  function applyMergedDraft(code, sourceText, caret) {
    const ed = $('#teamCodeEditor');
    const text = String(code == null ? '' : code);
    if (!ed) { state.game.code = text; return; }
    if (ed.value === text) return;
    const source = String(sourceText == null ? ed.value : sourceText);
    const pos = Math.max(0, Number(caret) || 0);
    const linesBefore = source.slice(0, pos).split('\n');
    const lineNo = linesBefore.length;
    const col = linesBefore[linesBefore.length - 1].length;
    const oldLine = source.split('\n')[lineNo - 1] || '';
    const next = text.split('\n');
    let at = -1;
    /* Follow the caret's own line through inserted/deleted lines above it,
     * so a teammate's edit elsewhere in the file never moves the caret. */
    for (let d = 0; d < next.length && at < 0; d++) {
      const up = lineNo - 1 + d;
      const down = lineNo - 1 - d;
      if (up < next.length && next[up] === oldLine) at = up;
      else if (down >= 0 && next[down] === oldLine) at = down;
    }
    if (at < 0) at = Math.min(lineNo - 1, Math.max(0, next.length - 1));
    let offset = 0;
    for (let i = 0; i < at; i++) offset += next[i].length + 1;
    offset += Math.min(col, (next[at] || '').length);
    const scroll = ed.scrollTop;
    ed.value = text;
    try {
      ed.setSelectionRange(offset, offset);
      ed.scrollTop = scroll;
    } catch (e) {}
    state.game.code = text;
  }
  function persistDraftLocal() {
    const ctx = draftContext();
    if (!ctx || !ctx.ed) return;
    writeDraftCache(ctx.m.id, ctx.team, ctx.idx, {
      code: ctx.ed.value,
      baseCode: state.draft.baseCode,
      mergeBaseCode: state.draft.mergeBaseCode,
      baseUpdatedAt: state.draft.baseUpdatedAt,
      baseRev: state.draft.baseRev,
      savedAt: Date.now(),
    });
  }
  function scheduleDraftPersist() {
    if (state.draft.localTimer) clearTimeout(state.draft.localTimer);
    state.draft.localTimer = setTimeout(persistDraftLocal, 220);
  }
  function closeDraftChannel() {
    if (state.draft.channel) {
      try { state.draft.channel.close(); } catch (e) {}
      state.draft.channel = null;
    }
  }
  function openDraftChannel(match) {
    closeDraftChannel();
    if (!match || !window.BroadcastChannel) return;
    try {
      const channel = new BroadcastChannel('courseReader.team.draft.' + match.id);
      channel.onmessage = (event) => {
        const msg = event.data || {};
        if (msg.type !== 'draft' || msg.code == null) return;
        const m = state.match;
        const g = state.game;
        if (!m || !g || m.mode !== 'coop' || Number(msg.team) !== Number(m.myTeam) || Number(msg.qIndex) !== Number(g.index)) return;
        receiveRemoteDraft({
          code: String(msg.code),
          updatedAt: Number(msg.updatedAt || 0),
          updatedBy: msg.updatedBy || '',
        }, { force: true, source: 'channel' });
      };
      state.draft.channel = channel;
    } catch (e) {
      state.draft.channel = null;
    }
  }
  function broadcastDraft(code, updatedAt) {
    const ctx = draftContext();
    if (!ctx || !state.draft.channel) return;
    try {
      state.draft.channel.postMessage({
        type: 'draft', team: ctx.team, qIndex: ctx.idx, code: String(code),
        updatedAt: Number(updatedAt || 0), updatedBy: (state.user && state.user.id) || '',
      });
    } catch (e) {}
  }
  function draftPollDelay() {
    const m = state.match;
    if (!m || m.mode !== 'coop') return DRAFT_POLL_IDLE;
    const fails = Number(state.draft.pollFail || 0);
    if (fails) return Math.min(DRAFT_POLL_IDLE * Math.pow(2, fails), 9000);
    if (document.hidden) return DRAFT_POLL_BG;
    const ed = document.activeElement;
    const hot = Boolean(state.draft.pending) || state.draft.dirty || state.draft.saving ||
      (ed && ed.id === 'teamCodeEditor') ||
      (Date.now() - Number(state.draft.remoteAt || 0) < 9000) ||
      (Date.now() - Number(state.draft.typingAt || 0) < 2600);
    return hot ? DRAFT_POLL_FAST : DRAFT_POLL_IDLE;
  }
  function scheduleDraftPoll(delay) {
    const m = state.match;
    if (state.draft.poll) { clearTimeout(state.draft.poll); state.draft.poll = null; }
    if (!m || m.mode !== 'coop' || m.status !== 'playing') return;
    const matchId = m.id;
    // Once the Worker supports `wait`, the request itself holds the line for
    // up to a second and reconnects immediately. Otherwise keep the bounded
    // short-poll fallback so an old Worker still works.
    const continuous = state.draft.longPollSupported === true && !document.hidden &&
      !state.draft.saving && !state.draft.pollFail;
    const nextDelay = continuous ? 0 : Math.max(0, Number(delay == null ? draftPollDelay() : delay));
    state.draft.poll = setTimeout(async () => {
      state.draft.poll = null;
      await pollDraft(false).catch(() => {});
      const cur = state.match;
      if (cur && cur.id === matchId && cur.mode === 'coop' && cur.status === 'playing') {
        scheduleDraftPoll();
      }
    }, nextDelay);
  }
  function startDraftPolling() {
    if (state.draft.poll) { clearTimeout(state.draft.poll); state.draft.poll = null; }
    scheduleDraftPoll(0);
  }
  function draftOtherEdited(draft) {
    return Boolean(draft && draft.updatedBy && (!state.user || draft.updatedBy !== state.user.id));
  }
  function caretLineOf(ed) {
    if (!ed) return 1;
    const pos = Number(ed.selectionStart || 0);
    let line = 1;
    for (let i = 0; i < pos && i < ed.value.length; i++) if (ed.value.charCodeAt(i) === 10) line++;
    return line;
  }
  /* Revision is the primary freshness signal; fall back to timestamps for
   * older Workers that do not send `rev` yet. */
  function draftRemoteNewer(remote, remoteCode) {
    const remoteRev = Number(remote && remote.rev || 0);
    const localRev = Number(state.draft.baseRev || 0);
    if (remoteRev && localRev) return remoteRev !== localRev;
    if (remoteRev && !localRev) return true;
    const remoteAt = Number(remote && remote.updatedAt || 0);
    return remoteAt > Number(state.draft.baseUpdatedAt || 0) ||
      (remoteAt === Number(state.draft.baseUpdatedAt || 0) && remoteCode !== state.draft.baseCode);
  }
  function conflictPending(baseCode, oursCode, remote) {
    const remoteCode = String(remote && remote.code != null ? remote.code : '');
    let segments = null;
    let count = 0;
    if (MERGE && MERGE.mergeSegments) {
      try {
        const detailed = MERGE.mergeSegments(baseCode, oursCode, remoteCode);
        if (!detailed.ok && Number(detailed.conflictCount) > 0) {
          segments = detailed.segments;
          count = Number(detailed.conflictCount);
        }
      } catch (e) { segments = null; count = 0; }
    }
    return {
      remoteCode, mergedCode: '', updatedAt: Number(remote && remote.updatedAt || 0),
      updatedBy: (remote && remote.updatedBy) || '', rev: Number(remote && remote.rev || 0),
      conflict: true, segments: segments, conflictCount: count,
      conflictOpen: Boolean(segments), choices: count ? new Array(count).fill(-1) : [],
    };
  }


  /* ---------------- co-op team chat ---------------- */
  const CHAT_POLL_MS = 900;
  function chatAvailable(match) {
    return Boolean(match && match.mode === 'coop' && match.status !== 'finished' && match.status !== 'cancelled');
  }
  function chatTeammates(match) {
    if (!match) return [];
    const team = (match.teams || []).find(t => Number(t.team) === Number(match.myTeam)) || { players: [] };
    return (team.players || []).filter(p => !p.isBot && p.profile && (!state.user || p.profile.id !== state.user.id));
  }
  function fmtChatTime(value) {
    const date = new Date(Number(value) || 0);
    if (!Number.isFinite(date.getTime()) || !Number(value)) return '--:--';
    return String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
  }
  function chatName(message) {
    return message && (message.nickname || message.username) ? (message.nickname || message.username) : '队友';
  }
  function renderChatBadge() {
    const toggle = $('#teamChatToggle');
    const badge = $('#teamChatUnread');
    if (toggle) toggle.hidden = !chatAvailable(state.match);
    if (!badge) return;
    const count = Math.max(0, Number(state.chat.unread) || 0);
    badge.hidden = count <= 0;
    badge.textContent = count > 9 ? '9+' : String(count);
    if (toggle) toggle.setAttribute('aria-label', count > 0 ? '队友对话，' + count + ' 条未读' : '打开队友对话');
  }
  function renderChat(forceScroll) {
    const log = $('#teamChatLog');
    const stateEl = $('#teamChatStatus');
    const input = $('#teamChatInput');
    const send = $('#teamChatSend');
    const countEl = $('#teamChatCount');
    if (!log) return;
    const previousTop = log.scrollTop;
    const previousBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 44;
    const teammates = chatTeammates(state.match);
    const messages = state.chat.messages || [];
    if (!messages.length) {
      log.innerHTML = '<div class="chat-empty">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15v10.2H9.8L5.6 19v-3.3H4.5V5.5Z"/><path d="M8 9.2h8M8 12.4h5.6"/></svg>'
        + '<b>' + (teammates.length ? '还没有队友消息' : '当前队友是 AI') + '</b>'
        + '<span>' + (teammates.length ? '说说你的思路，或者提醒队友先跑一遍样例。' : 'AI 队友会写代码、交卷并计分；聊天频道只保留你与真人队友的消息。') + '</span>'
        + '</div>';
    } else {
      log.innerHTML = messages.map(message => {
        const mine = Boolean(state.user && message.userId === state.user.id);
        const name = mine ? '我' : chatName(message);
        const avatarUrl = avatar({ avatar: message.avatar || 'aurora-1' });
        return '<div class="chat-msg' + (mine ? ' self' : '') + '">'
          + '<img src="' + esc(avatarUrl) + '" alt="">'
          + '<div class="chat-bubble"><div class="chat-meta"><b>' + esc(name) + '</b><time>'
          + (message.pending ? '发送中' : fmtChatTime(message.createdAt)) + '</time></div>'
          + '<p>' + esc(message.text || '') + '</p></div></div>';
      }).join('');
    }
    if (stateEl) {
      let status = '';
      if (state.chat.disabled) status = '聊天服务待更新 · 刷新后再试';
      else if (state.chat.error) status = state.chat.error;
      else if (state.chat.sending) status = '发送中…';
      else if (!teammates.length) status = '当前队友为 AI · 消息仅保留在本局';
      else status = '仅本队可见 · 消息保留到本局结束';
      stateEl.textContent = status;
      stateEl.classList.toggle('error', Boolean(state.chat.error || state.chat.disabled));
    }
    if (send) send.disabled = state.chat.sending || state.chat.disabled;
    if (input) input.disabled = state.chat.disabled;
    if (countEl) countEl.textContent = String((input && input.value || '').length) + ' / 240';
    if (forceScroll || previousBottom) log.scrollTop = log.scrollHeight;
    else log.scrollTop = previousTop;
    renderChatBadge();
  }
  function absorbChatMessages(list, opts) {
    const options = opts || {};
    const exists = new Set((state.chat.messages || []).map(message => String(message.id)));
    let added = 0;
    (Array.isArray(list) ? list : []).forEach(raw => {
      if (!raw || raw.id == null) return;
      const id = String(raw.id);
      if (!id || exists.has(id)) return;
      const message = {
        id,
        userId: String(raw.userId || ''),
        username: String(raw.username || ''),
        nickname: String(raw.nickname || ''),
        avatar: String(raw.avatar || 'aurora-1'),
        text: String(raw.text || ''),
        createdAt: Number(raw.createdAt || 0),
        pending: false,
      };
      if (!message.text) return;
      exists.add(id);
      state.chat.messages.push(message);
      added++;
      if (!state.chat.open && message.userId !== (state.user && state.user.id)) state.chat.unread += 1;
    });
    if (added) {
      state.chat.messages.sort((a, b) => {
        const ai = Number(a.id);
        const bi = Number(b.id);
        if (Number.isFinite(ai) && Number.isFinite(bi) && ai !== bi) return ai - bi;
        return Number(a.createdAt || 0) - Number(b.createdAt || 0);
      });
      state.chat.messages = state.chat.messages.slice(-100);
      const serverIds = state.chat.messages.map(message => Number(message.id)).filter(Number.isFinite);
      if (serverIds.length) state.chat.latestId = Math.max(Number(state.chat.latestId) || 0, ...serverIds);
    }
    if (options.initial) state.chat.unread = 0;
    renderChat(Boolean(options.forceScroll));
  }
  async function pollChat(initial, token, wait = 0, signal = null) {
    const match = state.match;
    if (!match || !state.chat.matchId || match.id !== state.chat.matchId || !chatAvailable(match)) return;
    if (state.chat.polling) return;
    if (token != null && token !== state.chat.liveToken) return;
    state.chat.polling = true;
    try {
      const data = await API.teamChat(match.id, state.chat.latestId, wait, signal ? { signal } : {});
      if (!state.match || state.match.id !== match.id || state.chat.matchId !== match.id) return;
      if (token != null && token !== state.chat.liveToken) return;
      if (wait > 0) state.chat.longPollSupported = Boolean(data.longPoll);
      if (data && data.latestId) {
        state.chat.latestId = Math.max(Number(state.chat.latestId) || 0, Number(data.latestId) || 0);
      }
      state.chat.disabled = false;
      state.chat.error = '';
      absorbChatMessages(data && data.messages, { initial: Boolean(initial), forceScroll: Boolean(initial) });
    } catch (error) {
      if (token != null && token !== state.chat.liveToken) return;
      if (error && error.code === 'ABORTED') return;
      if (!state.match || state.match.id !== match.id || state.chat.matchId !== match.id) return;
      state.chat.disabled = error && error.status === 404;
      state.chat.error = error && error.status === 404
        ? '聊天服务待更新 · 稍后刷新'
        : '聊天连接中断 · 正在重试';
      if (state.chat.open || initial) renderChat(false);
      else renderChatBadge();
    } finally {
      state.chat.polling = false;
    }
  }
  function startChat(match) {
    stopChat();
    const toggle = $('#teamChatToggle');
    if (!chatAvailable(match)) {
      if (toggle) toggle.hidden = true;
      return;
    }
    state.chat.matchId = match.id;
    state.chat.messages = [];
    state.chat.latestId = 0;
    state.chat.unread = 0;
    state.chat.error = '';
    state.chat.disabled = false;
    state.chat.polling = false;
    state.chat.sending = false;
    state.chat.longPollSupported = null;
    if (toggle) toggle.hidden = false;
    renderChat(true);
    const run = ++state.chat.liveToken;
    const controller = new AbortController();
    state.chat.controller = controller;
    (async () => {
      await pollChat(true, run, 0, controller.signal);
      while (run === state.chat.liveToken && !controller.signal.aborted &&
        state.chat.matchId === match.id && chatAvailable(state.match)) {
        if (document.hidden) {
          await sleep(700);
          continue;
        }
        const wait = state.chat.longPollSupported === false ? 0 : CHAT_WAIT_SECONDS;
        const startedAt = Date.now();
        await pollChat(false, run, wait, controller.signal);
        if (run !== state.chat.liveToken || controller.signal.aborted) break;
        if (state.chat.longPollSupported === false) await sleep(CHAT_POLL_MS);
        else if (Date.now() - startedAt < 200) await sleep(200);
      }
    })();
  }
  function stopChat() {
    state.chat.liveToken += 1;
    if (state.chat.controller) {
      const controller = state.chat.controller;
      state.chat.controller = null;
      try { controller.abort(); } catch (e) {}
    }
    if (state.chat.poll) { clearInterval(state.chat.poll); state.chat.poll = null; }
    state.chat.matchId = '';
    state.chat.messages = [];
    state.chat.latestId = 0;
    state.chat.unread = 0;
    state.chat.error = '';
    state.chat.disabled = false;
    state.chat.polling = false;
    state.chat.sending = false;
    state.chat.open = false;
    const panel = $('#teamChatPanel');
    if (panel) {
      panel.classList.remove('open');
      panel.hidden = true;
      panel.setAttribute('aria-hidden', 'true');
    }
    const scrim = $('#teamChatScrim');
    if (scrim) scrim.hidden = true;
    const toggle = $('#teamChatToggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.hidden = true;
    }
    const input = $('#teamChatInput');
    if (input) input.value = '';
    document.body.classList.remove('chat-open');
    renderChatBadge();
    if (toggle) toggle.hidden = true;
    const badge = $('#teamChatUnread');
    if (badge) badge.hidden = true;
  }
  function openChat() {
    if (!chatAvailable(state.match) || !state.chat.matchId) return;
    state.chat.open = true;
    state.chat.unread = 0;
    const panel = $('#teamChatPanel');
    if (panel) {
      panel.hidden = false;
      panel.setAttribute('aria-hidden', 'false');
      panel.classList.add('open');
    }
    const toggle = $('#teamChatToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    const mobile = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
    const scrim = $('#teamChatScrim');
    if (scrim) scrim.hidden = !mobile;
    document.body.classList.toggle('chat-open', Boolean(mobile));
    renderChat(true);
    const input = $('#teamChatInput');
    if (input) setTimeout(() => { if (state.chat.open) input.focus({ preventScroll: true }); }, 40);
  }
  function closeChat(restoreFocus) {
    if (!state.chat.open) return;
    state.chat.open = false;
    const panel = $('#teamChatPanel');
    if (panel) {
      panel.classList.remove('open');
      panel.hidden = true;
      panel.setAttribute('aria-hidden', 'true');
    }
    const scrim = $('#teamChatScrim');
    if (scrim) scrim.hidden = true;
    const toggle = $('#teamChatToggle');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus !== false) toggle.focus({ preventScroll: true });
    }
    document.body.classList.remove('chat-open');
    renderChatBadge();
  }
  async function sendChat() {
    const match = state.match;
    const input = $('#teamChatInput');
    if (!input || !match || !chatAvailable(match) || state.chat.sending || state.chat.disabled) return;
    const text = String(input.value || '').replace(/\s+/g, ' ').trim().slice(0, 240);
    if (!text) return;
    state.chat.sending = true;
    state.chat.error = '';
    input.value = '';
    const tempId = 'local-' + Date.now();
    state.chat.messages.push({
      id: tempId,
      userId: (state.user && state.user.id) || '',
      username: (state.user && state.user.username) || '',
      nickname: (state.user && (state.user.nickname || state.user.username)) || '我',
      avatar: (state.user && state.user.avatar) || 'aurora-1',
      text,
      createdAt: Date.now(),
      pending: true,
    });
    renderChat(true);
    try {
      const data = await API.teamChatSend(match.id, { team: Number(match.myTeam), text });
      state.chat.messages = state.chat.messages.filter(message => message.id !== tempId);
      if (data && data.message) absorbChatMessages([data.message], { forceScroll: true });
      else renderChat(true);
      state.chat.disabled = false;
    } catch (error) {
      state.chat.messages = state.chat.messages.filter(message => message.id !== tempId);
      input.value = text;
      state.chat.disabled = error && error.status === 404;
      state.chat.error = error && error.status === 429
        ? '发得太快 · 等一秒再发'
        : (state.chat.disabled ? '聊天服务待更新 · 刷新后再试' : '发送失败 · 请重试');
      renderChat(true);
    } finally {
      state.chat.sending = false;
      renderChat(false);
      setTimeout(() => { if (state.chat.open && !input.disabled) input.focus({ preventScroll: true }); }, 20);
    }
  }
  function bindChatEvents() {
    const toggle = $('#teamChatToggle');
    const close = $('#teamChatClose');
    const scrim = $('#teamChatScrim');
    const form = $('#teamChatForm');
    const input = $('#teamChatInput');
    if (toggle) toggle.addEventListener('click', () => {
      if (state.chat.open) closeChat(true);
      else openChat();
    });
    if (close) close.addEventListener('click', () => closeChat(true));
    if (scrim) scrim.addEventListener('click', () => closeChat(true));
    if (form) form.addEventListener('submit', event => {
      event.preventDefault();
      sendChat();
    });
    if (input) {
      input.addEventListener('input', () => {
        const count = $('#teamChatCount');
        if (count) count.textContent = String(input.value.length) + ' / 240';
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Escape') { event.preventDefault(); closeChat(true); }
      });
    }
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && state.chat.open) closeChat(true);
    });
    window.addEventListener('resize', () => {
      if (!state.chat.open) return;
      const mobile = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
      if (scrim) scrim.hidden = !mobile;
      document.body.classList.toggle('chat-open', Boolean(mobile));
    });
  }

  async function loadDraft() {
    const ctx = draftContext();
    if (!ctx || !ctx.ed) return;
    const { m, g, taskId, idx, team, ed } = ctx;
    const starter = String(g.task.starter || '');
    const cached = readDraftCache(m.id, team, idx);
    if (cached && cached.code !== starter && ed.value === starter && cached.code !== ed.value) {
      applyDraftCode(cached.code, { keepCaret: false });
    }
    let local = ed.value;
    if (!cached && local === starter && state.game.code && state.game.code !== starter) local = state.game.code;
    state.draft.current = { team, qIndex: idx };
    state.draft.loading = true;
    state.draft.error = '';
    state.draft.pending = null;
    state.draft.dirty = false;
    state.draft.baseCode = cached ? String(cached.baseCode || '') : starter;
    state.draft.mergeBaseCode = cached ? String(cached.mergeBaseCode || cached.baseCode || '') : starter;
    state.draft.baseUpdatedAt = cached ? Number(cached.baseUpdatedAt || 0) : 0;
    state.draft.baseRev = cached ? Number(cached.baseRev || 0) : 0;
    try {
      const data = await API.teamDraft(m.id, team, idx, 0);
      if (draftStale(ctx)) return;
      state.draft.pollFail = 0;
      const remote = data && data.draft;
      if (!remote) {
        state.draft.baseRev = 0;
        if (local !== starter) {
          applyDraftCode(local, { keepCaret: false });
          state.draft.baseCode = cached ? String(cached.baseCode || '') : starter;
          state.draft.mergeBaseCode = cached ? String(cached.mergeBaseCode || cached.baseCode || '') : starter;
          state.draft.baseUpdatedAt = cached ? Number(cached.baseUpdatedAt || 0) : 0;
          state.draft.dirty = local !== state.draft.baseCode;
          renderCoopSync(m, state.draft.dirty ? '本地草稿已恢复 · 正在上传' : '草稿已同步');
          if (state.draft.dirty) queueDraftSave(0);
        } else {
          state.draft.baseCode = starter;
          state.draft.mergeBaseCode = starter;
          state.draft.baseUpdatedAt = 0;
          state.draft.dirty = false;
          renderCoopSync(m, '');
        }
        return;
      }
      const remoteCode = String(remote.code == null ? '' : remote.code);
      const remoteAt = Number(remote.updatedAt || 0);
      const remoteRev = Number(remote.rev || 0);
      state.draft.lastRemote = Math.max(Number(state.draft.lastRemote || 0), remoteAt);
      state.draft.lastRemoteRev = Math.max(Number(state.draft.lastRemoteRev || 0), remoteRev);
      if (draftOtherEdited(remote)) {
        state.draft.remoteAt = Date.now();
        state.draft.remoteBy = remote.updatedBy || '';
        state.draft.remoteLine = Number(remote.caretLine || 0);
        state.draft.remoteActiveAt = Number(remote.activeAt || 0) || Date.now();
      }
      if (local === remoteCode) {
        applyDraftCode(remoteCode, { keepCaret: document.activeElement === ed });
        state.draft.baseCode = remoteCode;
        state.draft.mergeBaseCode = remoteCode;
        state.draft.baseUpdatedAt = remoteAt;
        state.draft.baseRev = remoteRev;
        state.draft.dirty = false;
        state.draft.pending = null;
        writeDraftCache(m.id, team, idx, { code: remoteCode, baseCode: remoteCode, mergeBaseCode: remoteCode, baseUpdatedAt: remoteAt, baseRev: remoteRev, savedAt: Date.now() });
        renderCoopSync(m, '共享草稿已同步');
        return;
      }
      if (local === starter && !cached) {
        applyDraftCode(remoteCode, { keepCaret: false });
        state.draft.baseCode = remoteCode;
        state.draft.mergeBaseCode = remoteCode;
        state.draft.baseUpdatedAt = remoteAt;
        state.draft.baseRev = remoteRev;
        state.draft.dirty = false;
        state.draft.pending = null;
        writeDraftCache(m.id, team, idx, { code: remoteCode, baseCode: remoteCode, mergeBaseCode: remoteCode, baseUpdatedAt: remoteAt, baseRev: remoteRev, savedAt: Date.now() });
        renderCoopSync(m, '已载入队友草稿');
        return;
      }
      if (!state.draft.baseCode) state.draft.baseCode = remoteCode;
      if (!state.draft.mergeBaseCode) state.draft.mergeBaseCode = state.draft.baseCode;
      const merged = mergeDrafts(state.draft.mergeBaseCode, local, remoteCode);
      if (merged.ok) {
        applyDraftCode(merged.code, { keepCaret: true });
        state.draft.baseCode = remoteCode;
        state.draft.mergeBaseCode = remoteCode;
        state.draft.baseUpdatedAt = remoteAt;
        state.draft.baseRev = remoteRev;
        state.draft.dirty = merged.code !== remoteCode;
        state.draft.pending = null;
        writeDraftCache(m.id, team, idx, { code: merged.code, baseCode: remoteCode, mergeBaseCode: state.draft.mergeBaseCode, baseUpdatedAt: remoteAt, baseRev: remoteRev, savedAt: Date.now() });
        renderCoopSync(m, state.draft.dirty ? '已合并队友草稿 · 正在上传' : '已同步队友修改');
        if (state.draft.dirty) queueDraftSave(0);
      } else {
        state.draft.pending = conflictPending(state.draft.mergeBaseCode, local, remote);
        state.draft.dirty = true;
        state.draft.conflictOpen = Boolean(state.draft.pending.segments);
        renderConflictPanel(m);
        renderCoopSync(m, '');
      }
    } catch (e) {
      if (!draftStale(ctx)) {
        state.draft.loadedTaskId = '';
        state.draft.error = e && e.message ? e.message : '无法读取共享草稿';
        renderCoopSync(m, '');
      }
    } finally {
      if (!draftStale(ctx)) state.draft.loading = false;
    }
  }

  function receiveRemoteDraft(draft, opts) {
    const ctx = draftContext();
    if (!ctx || !ctx.ed) return;
    const code = String(draft && draft.code != null ? draft.code : '');
    const updatedAt = Number(draft && draft.updatedAt || 0);
    const rev = Number(draft && draft.rev || 0);
    const by = String(draft && draft.updatedBy || '');
    const forced = Boolean(opts && opts.force);
    const lastRev = Number(state.draft.lastRemoteRev || 0);
    const lastAt = Number(state.draft.lastRemote || 0);
    const dup = !forced && (rev > 0
      ? (rev < lastRev || (rev === lastRev && code === state.draft.baseCode))
      : (updatedAt < lastAt || (updatedAt === lastAt && code === state.draft.baseCode)));
    if (dup) {
      if (draftOtherEdited(draft)) {
        const act = Number(draft.activeAt || 0) || updatedAt;
        if (act >= Number(state.draft.remoteActiveAt || 0)) {
          state.draft.remoteLine = Number(draft.caretLine || 0);
          state.draft.remoteActiveAt = act;
          renderCoopSync(ctx.m, '');
        }
      }
      return;
    }
    state.draft.lastRemote = Math.max(lastAt, updatedAt);
    if (rev > 0) state.draft.lastRemoteRev = Math.max(lastRev, rev);
    if (draftOtherEdited(draft)) {
      const act = Number(draft.activeAt || 0) || updatedAt;
      state.draft.remoteAt = Date.now();
      state.draft.remoteBy = by;
      state.draft.remoteLine = Number(draft.caretLine || 0);
      state.draft.remoteActiveAt = act || Date.now();
    }
    const ed = ctx.ed;
    const current = ed.value;
    if (code === current) {
      state.draft.baseCode = code;
      state.draft.mergeBaseCode = code;
      state.draft.baseUpdatedAt = Math.max(Number(state.draft.baseUpdatedAt || 0), updatedAt);
      if (rev > 0) state.draft.baseRev = rev;
      state.draft.dirty = false;
      if (state.draft.pending && (rev > 0
        ? Number(state.draft.pending.rev || 0) <= rev
        : Number(state.draft.pending.updatedAt || 0) <= updatedAt)) {
        state.draft.pending = null;
        state.draft.conflictOpen = false;
        renderConflictPanel(state.match);
      }
      persistDraftLocal();
      renderCoopSync(state.match, '共享草稿已同步');
      return;
    }
    const cleanLocal = !state.draft.dirty && current === state.draft.baseCode &&
      state.draft.mergeBaseCode === state.draft.baseCode;
    if (cleanLocal) {
      applyDraftCode(code, { keepCaret: document.activeElement === ed });
      state.draft.baseCode = code;
      state.draft.mergeBaseCode = code;
      state.draft.baseUpdatedAt = Math.max(Number(state.draft.baseUpdatedAt || 0), updatedAt);
      if (rev > 0) state.draft.baseRev = rev;
      state.draft.dirty = false;
      state.draft.pending = null;
      state.draft.conflictOpen = false;
      renderConflictPanel(state.match);
      persistDraftLocal();
      renderCoopSync(state.match, '已同步队友修改');
      return;
    }
    const base = state.draft.mergeBaseCode || state.draft.baseCode || code;
    const merged = mergeDrafts(base, current, code);
    const focused = document.activeElement === ed;
    if (!focused) {
      if (merged.ok) {
        applyDraftCode(merged.code, { keepCaret: false });
        state.draft.baseCode = code;
        state.draft.mergeBaseCode = code;
        state.draft.baseUpdatedAt = Math.max(Number(state.draft.baseUpdatedAt || 0), updatedAt);
        if (rev > 0) state.draft.baseRev = rev;
        state.draft.dirty = merged.code !== code;
        state.draft.pending = null;
        state.draft.conflictOpen = false;
        renderConflictPanel(state.match);
        persistDraftLocal();
        renderCoopSync(state.match, state.draft.dirty ? '已自动合并队友修改' : '已同步队友修改');
        if (state.draft.dirty) queueDraftSave(0);
      } else {
        state.draft.pending = conflictPending(base, current, draft);
        state.draft.dirty = true;
        state.draft.conflictOpen = Boolean(state.draft.pending.segments);
        renderConflictPanel(state.match);
        renderCoopSync(state.match, '');
      }
      return;
    }
    if (merged.ok) {
      if (focused) applyMergedDraft(merged.code, current, ed.selectionStart || 0);
      else applyDraftCode(merged.code, { keepCaret: false });
      state.draft.baseCode = code;
      state.draft.mergeBaseCode = code;
      state.draft.baseUpdatedAt = Math.max(Number(state.draft.baseUpdatedAt || 0), updatedAt);
      if (rev > 0) state.draft.baseRev = rev;
      state.draft.dirty = merged.code !== code;
      state.draft.pending = null;
      state.draft.conflictOpen = false;
      renderConflictPanel(state.match);
      persistDraftLocal();
      renderCoopSync(state.match, '已自动合并队友修改');
      if (state.draft.dirty) queueDraftSave(0);
      return;
    }
    state.draft.pending = conflictPending(base, current, draft);
    state.draft.conflictOpen = Boolean(state.draft.pending.segments);
    renderConflictPanel(state.match);
    renderCoopSync(state.match, '');
  }

  async function pollDraft(manual) {
    const ctx = draftContext();
    if (!ctx) return;
    if (state.draft.polling || state.draft.saving) return;
    state.draft.polling = true;
    try {
      const wait = manual ? 0 : (state.draft.longPollSupported === false ? 0 : DRAFT_WAIT_SECONDS);
      const data = await API.teamDraft(ctx.m.id, ctx.team, ctx.idx, Number(state.draft.baseRev || 0), wait);
      // An initial empty draft is answered immediately without a `longPoll`
      // field; don't treat that as "unsupported" or we would never upgrade
      // once a teammate creates the first revision.
      if (wait > 0 && data && (data.draft || data.unchanged)) {
        state.draft.longPollSupported = Boolean(data.longPoll);
      }
      if (draftStale(ctx)) return;
      state.draft.pollFail = 0;
      const act = data && data.activity;
      if (data && data.unchanged) {
        // 没有新代码时只刷新队友光标/活跃状态，不重绘编辑器。
        if (act && draftOtherEdited(act)) {
          const activeAt = Number(act.activeAt || 0) || Number(act.updatedAt || 0);
          if (activeAt >= Number(state.draft.remoteActiveAt || 0)) {
            state.draft.remoteAt = Date.now();
            state.draft.remoteBy = act.updatedBy || '';
            state.draft.remoteLine = Number(act.caretLine || 0);
            state.draft.remoteActiveAt = activeAt || Date.now();
            renderCoopSync(ctx.m, '');
          }
        }
        if (manual) toast('共享草稿已是最新');
        return;
      }
      const draft = data && data.draft;
      if (!draft) {
        if (manual) toast('还没有队友草稿');
        return;
      }
      receiveRemoteDraft(draft, { manual: Boolean(manual) });
    } catch (e) {
      if (!draftStale(ctx)) {
        state.draft.pollFail = Number(state.draft.pollFail || 0) + 1;
      }
      if (manual && !draftStale(ctx)) toast(e && e.message ? e.message : '同步失败');
    } finally {
      state.draft.polling = false;
    }
  }

  function queueDraftSave(delay) {
    const ctx = draftContext();
    if (!ctx || !ctx.ed || ctx.g.locked) return;
    if (state.draft.pending && state.draft.pending.conflict) {
      state.draft.dirty = ctx.ed.value !== state.draft.baseCode;
      scheduleDraftPersist();
      renderCoopSync(ctx.m, '');
      return;
    }
    state.draft.dirty = true;
    state.draft.error = '';
    state.draft.current = { team: ctx.team, qIndex: ctx.idx };
    scheduleDraftPersist();
    renderCoopSync(ctx.m, '');
    if (state.draft.saveTimer) clearTimeout(state.draft.saveTimer);
    state.draft.saveTimer = setTimeout(() => { saveDraft().catch(() => {}); }, delay == null ? DRAFT_SAVE_MS : delay);
  }

  async function saveDraft() {
    const ctx = draftContext();
    if (!ctx || !ctx.ed) return true;
    if (state.draft.pending && state.draft.pending.conflict) return false;
    if (state.draft.saving) {
      state.draft.saveAgain = true;
      return state.draft.inflight || true;
    }
    if (state.draft.saveTimer) { clearTimeout(state.draft.saveTimer); state.draft.saveTimer = null; }
    const ed = ctx.ed;
    const snapshot = ed.value;
    if (!state.draft.dirty && snapshot === state.draft.baseCode) return true;
    state.draft.saving = true;
    state.draft.saveAgain = false;
    state.draft.error = '';
    renderCoopSync(ctx.m, '');
    let run;
    run = (async () => {
      const code = snapshot;
      const baseRev = Number(state.draft.baseRev || 0);
      try {
        const saved = await API.teamDraftSave(ctx.m.id, {
          team: ctx.team, qIndex: ctx.idx, code, caretLine: caretLineOf(ed), baseRev,
        });
        if (draftStale(ctx)) return true;
        state.draft.baseCode = code;
        state.draft.mergeBaseCode = code;
        state.draft.baseUpdatedAt = Number((saved && saved.updatedAt) || Date.now());
        const savedRev = Number(saved && saved.rev || 0);
        if (savedRev > 0) {
          state.draft.baseRev = savedRev;
          state.draft.lastRemoteRev = Math.max(Number(state.draft.lastRemoteRev || 0), savedRev);
        }
        state.draft.lastRemote = Math.max(Number(state.draft.lastRemote || 0), state.draft.baseUpdatedAt);
        state.draft.dirty = ed.value !== code;
        state.draft.error = '';
        if (state.draft.pending && (savedRev > 0
          ? Number(state.draft.pending.rev || 0) <= savedRev
          : Number(state.draft.pending.updatedAt || 0) <= state.draft.baseUpdatedAt)) {
          state.draft.pending = null;
          state.draft.conflictOpen = false;
          renderConflictPanel(ctx.m);
        }
        persistDraftLocal();
        broadcastDraft(code, state.draft.baseUpdatedAt);
        renderCoopSync(ctx.m, '');
        return true;
      } catch (e) {
        if (draftStale(ctx)) return false;
        // 服务端条件写拒绝：队友的 rev 已经前进。这里用返回的最新草稿做一次
        // 三方合并，然后把合并结果重新排到保存队列，不再先 GET 再 POST。
        if (e && e.status === 409 && e.data && Object.prototype.hasOwnProperty.call(e.data, 'draft')) {
          const remote = e.data.draft;
          if (remote) {
            receiveRemoteDraft(remote, { force: true });
          } else {
            // 草稿被清空/删除：回到 rev 0 重新建立，不上报成用户可见冲突。
            state.draft.baseRev = 0;
            state.draft.baseCode = '';
            state.draft.baseUpdatedAt = 0;
            state.draft.dirty = true;
          }
          state.draft.error = '';
          if (state.draft.pending && state.draft.pending.conflict) return false;
          if (state.draft.dirty) {
            state.draft.saveAgain = true;
            renderCoopSync(ctx.m, '已合并队友最新草稿 · 正在重试');
            return false;
          }
          return true;
        }
        state.draft.error = e && e.message ? e.message : '同步失败';
        state.draft.dirty = true;
        renderCoopSync(ctx.m, '');
        if (state.draft.retryTimer) clearTimeout(state.draft.retryTimer);
        state.draft.retryTimer = setTimeout(() => {
          if (state.match && state.match.id === ctx.m.id && state.draft.dirty) saveDraft().catch(() => {});
        }, DRAFT_RETRY_MS);
        return false;
      }
    })();
    state.draft.inflight = run;
    try {
      return await run;
    } finally {
      state.draft.saving = false;
      if (state.draft.inflight === run) state.draft.inflight = null;
      renderCoopSync(state.match, '');
      if (state.draft.saveAgain && state.draft.dirty && !(state.draft.pending && state.draft.pending.conflict)) {
        state.draft.saveAgain = false;
        queueDraftSave(0);
      }
    }
  }

  async function flushDraft() {
    if (state.draft.saveTimer) { clearTimeout(state.draft.saveTimer); state.draft.saveTimer = null; }
    if (state.draft.localTimer) { clearTimeout(state.draft.localTimer); state.draft.localTimer = null; persistDraftLocal(); }
    for (let i = 0; i < 4; i++) {
      if (state.draft.inflight) {
        try { await state.draft.inflight; } catch (e) {}
      }
      if (state.draft.pending && state.draft.pending.conflict) return false;
      if (!state.draft.dirty) return true;
      const ok = await saveDraft();
      if (!ok && state.draft.pending && state.draft.pending.conflict) return false;
      if (!ok && state.draft.error) break;
    }
    return !(state.draft.pending && state.draft.pending.conflict);
  }

  function applyRemoteDraft(mode) {
    const ctx = draftContext();
    const p = state.draft.pending;
    if (!ctx || !ctx.ed || !p) return;
    const remoteCode = String(p.remoteCode == null ? '' : p.remoteCode);
    if (mode === 'theirs') {
      applyDraftCode(remoteCode, { keepCaret: true });
      state.draft.baseCode = remoteCode;
      state.draft.mergeBaseCode = remoteCode;
      state.draft.baseUpdatedAt = Number(p.updatedAt || 0);
      if (Number(p.rev || 0) > 0) state.draft.baseRev = Number(p.rev);
      state.draft.dirty = false;
      state.draft.pending = null;
      state.draft.conflictOpen = false;
      state.draft.error = '';
      removeDraftCache(ctx.m.id, ctx.team, ctx.idx);
      renderConflictPanel(ctx.m);
      renderCoopSync(ctx.m, '已采用队友版本');
      return;
    }
    if (mode === 'mine') {
      state.draft.pending = null;
      state.draft.conflictOpen = false;
      state.draft.baseCode = remoteCode;
      state.draft.baseUpdatedAt = Number(p.updatedAt || 0);
      if (Number(p.rev || 0) > 0) state.draft.baseRev = Number(p.rev);
      state.draft.dirty = true;
      state.draft.error = '';
      renderConflictPanel(ctx.m);
      renderCoopSync(ctx.m, '保留我的修改 · 正在同步');
      queueDraftSave(0);
      return;
    }
    if (p.conflict) {
      renderCoopSync(ctx.m, '');
      toast('存在冲突，请选择保留我的或采用队友版本');
      return;
    }
    applyDraftCode(p.mergedCode, { keepCaret: true });
    state.draft.baseCode = remoteCode;
    state.draft.mergeBaseCode = remoteCode;
    state.draft.baseUpdatedAt = Number(p.updatedAt || 0);
    if (Number(p.rev || 0) > 0) state.draft.baseRev = Number(p.rev);
    state.draft.dirty = p.mergedCode !== remoteCode;
    state.draft.pending = null;
    state.draft.conflictOpen = false;
    state.draft.error = '';
    renderConflictPanel(ctx.m);
    renderCoopSync(ctx.m, state.draft.dirty ? '已合并队友修改 · 正在同步' : '已同步队友修改');
    if (state.draft.dirty) queueDraftSave(0);
  }

  function onDraftAction(event) {
    const btn = event.target && event.target.closest ? event.target.closest('[data-draft-action]') : null;
    if (!btn) return;
    event.preventDefault();
    const action = btn.getAttribute('data-draft-action');
    if (action === 'pull') pollDraft(true);
    else if (action === 'merge') applyRemoteDraft('merge');
    else if (action === 'theirs') applyRemoteDraft('theirs');
    else if (action === 'mine') applyRemoteDraft('mine');
    else if (action === 'blocks') {
      state.draft.conflictOpen = true;
      renderConflictPanel(state.match);
      renderCoopSync(state.match, '');
    } else if (action === 'blocks-close') {
      state.draft.conflictOpen = false;
      renderConflictPanel(state.match);
      renderCoopSync(state.match, '');
    } else if (action === 'blocks-apply') applyConflictChoices();
    else if (action === 'jump') jumpToMateLine();
  }

  /* ---------------- result ---------------- */
  function showResult() {
    const m = state.match;
    if (!m || state.resultShown) return;
    state.resultShown = true;
    if (FG) FG.stop({ clear: true });
    stopMatchTimers();
    clearAnswered(m.id);
    clearDraftCache(m.id);
    showView('result');
    const myTeam = Number(m.myTeam);
    const t1 = m.teams.find(t => Number(t.team) === 1) || { score: 0, players: [] };
    const t2 = m.teams.find(t => Number(t.team) === 2) || { score: 0, players: [] };
    const aiScore = team => (team.players || []).filter(p => p.isBot).reduce((n, p) => n + Number(p.score || 0), 0);
    const t1Ai = aiScore(t1);
    const t2Ai = aiScore(t2);
    const voided = Boolean(m.integrity && m.integrity.status === 'void');
    const won = !voided && m.winnerTeam != null && Number(m.winnerTeam) === myTeam;
    const draw = !voided && m.winnerTeam == null;    const mine = m.teams.find(t => Number(t.team) === myTeam) || t1;
    const other = m.teams.find(t => Number(t.team) !== myTeam) || t2;
    const ordered = [...(mine.players || []), ...(other.players || [])];
    const displayScore = new Map();
    if (m.mode === 'solo') {
      [t1, t2].forEach(team => {
        const bots = (team.players || []).filter(p => p.isBot);
        if (!bots.length) return;
        const humans = (team.players || []).filter(p => !p.isBot);
        const humanSum = humans.reduce((n, p) => n + Number(p.score || 0), 0);
        const botTotal = Math.max(0, Number(team.score || 0) - humanSum);
        const current = bots.reduce((n, p) => n + Number(p.score || 0), 0);
        let left = botTotal;
        bots.forEach((p, i) => {
          const raw = i === bots.length - 1
            ? left
            : (current > 0 ? Math.round(botTotal * Number(p.score || 0) / current) : Math.round(botTotal / bots.length));
          const val = Math.max(0, Math.min(left, raw));
          displayScore.set(Number(p.slot), val);
          left -= val;
        });
      });
    }
    const roundCount = Math.max(1, Number(m.questionCount || 3));
    const taskScore = (team, qIndex) => {
      const task = (m.tasks || []).find(t => Number(t.team) === Number(team) && Number(t.qIndex) === Number(qIndex));
      return task ? Number(task.score || 0) : null;
    };
    const rounds = m.mode === 'coop'
      ? Array.from({ length: roundCount }, (_, i) => ({ i, a: taskScore(1, i), b: taskScore(2, i) }))
      : [];
    const mvp = m.mode === 'solo'
      ? ordered.filter(p => !p.isBot).reduce((best, p) => (best == null || Number(p.score || 0) > Number(best.score || 0) ? p : best), null)
      : null;
    const mvpHasScore = Boolean(mvp && Number(mvp.score || 0) > 0);
    const showRoundA = rounds.some(r => r.a != null);
    const showRoundB = rounds.some(r => r.b != null);
    const singleRoundCol = showRoundA !== showRoundB;
    const roundsHtml = rounds.length && (showRoundA || showRoundB)
      ? '<div class="result-rounds' + (singleRoundCol ? ' single' : '') + '"><div class="rr-head"><span>ROUND</span>'
        + (showRoundA ? '<span>TEAM A</span>' : '') + (showRoundB ? '<span>TEAM B</span>' : '') + '</div>'
        + rounds.map(r => {
          const aWin = r.a != null && r.b != null && r.a > r.b;
          const bWin = r.a != null && r.b != null && r.b > r.a;
          return '<div class="rr-row"><b>R' + (r.i + 1) + '</b>'
            + (showRoundA ? '<span class="a' + (aWin ? ' win' : '') + (r.a == null ? ' empty' : '') + '">' + (r.a == null ? '—' : r.a) + '</span>' : '')
            + (showRoundB ? '<span class="b' + (bWin ? ' win' : '') + (r.b == null ? ' empty' : '') + '">' + (r.b == null ? '—' : r.b) + '</span>' : '')
            + '</div>';
        }).join('')
        + (singleRoundCol ? '<p class="rr-note">' + (!showRoundB ? '对手为 AI，逐题分按总分结算。' : '本方没有逐题记录。') + '</p>' : '')
        + '</div>'
      : '';
    const mvpHtml = mvpHasScore
      ? '<div class="result-mvp"><span>本局 MVP</span><b>' + esc((mvp.profile && (mvp.profile.nickname || mvp.profile.username)) || 'PLAYER') + '</b><em>' + Number(mvp.score || 0) + ' pts</em></div>'
      : '';
    const note = voided
      ? '本局不写入 rating、段位、赛季积分、战队积分与战绩；如持续出现异常，账号会进入监考复核。'
      : m.mode === 'coop'
        ? '合作结算：每题取团队提交分，AI 队友会独立作答并计入团队分；个人 rating 按段位、对手强度、团队分差与表现结算，战队 rating 只在与真人战队对局时结算。'
        : '各自输出：团队分为两名队员个人分相加，AI 队友也会写代码并计分；个人 rating 按段位、对手强度、团队分差与个人贡献结算，战队 rating 只在与真人战队对局时结算。';
    const box = $('#teamResultInner');
    if (!box) return;
    box.innerHTML = '<div class="result-kicker">2V2 · MATCH ' + (voided ? 'VOID' : 'COMPLETE') + ' · ' + esc((AD.language(m.language) || {}).name || m.language).toUpperCase() + '</div>'
      + '<h1 class="result-title ' + (voided || !won ? 'lose' : '') + '">' + (voided ? '对局作废' : draw ? '团队平局' : won ? '团队胜利' : '团队落败') + '</h1>'
      + '<p class="result-sub">' + (voided
        ? '系统判定本局存在高风险自动化或异常作答，整局作废：不写入 rating、段位、赛季积分与战绩。'
        : draw ? '两边咬得很紧，谁也没让出这一分。' : won ? '你和队友把团队分打到了对面前面。' : '对面团队分更高，但下一局还可以打回来。') + '</p>'
      + '<div class="result-scoreline">'
      + '<div class="result-team a ' + (m.winnerTeam === 1 ? 'win' : '') + '"><div class="rt-label">TEAM A' + (m.clubs && m.clubs[1] ? ' · ' + esc(m.clubs[1].tag) : '') + '</div><div class="rt-score">' + Number(t1.score || 0) + '</div>' + (t1Ai ? '<div class="rt-ai">AI +' + t1Ai + ' pts</div>' : '') + '</div>'
      + '<div class="result-vs">VS</div>'
      + '<div class="result-team b ' + (m.winnerTeam === 2 ? 'win' : '') + '"><div class="rt-label">TEAM B' + (m.clubs && m.clubs[2] ? ' · ' + esc(m.clubs[2].tag) : '') + '</div><div class="rt-score">' + Number(t2.score || 0) + '</div>' + (t2Ai ? '<div class="rt-ai">AI +' + t2Ai + ' pts</div>' : '') + '</div>'
      + '</div>'
      + (!voided && m.clubs && (m.clubs[1] || m.clubs[2]) ? '<div class="result-club-line">STUDIO MATCH' + (m.teamDeltas && m.teamDeltas[myTeam] != null ? ' · 战队积分 ' + (Number(m.teamDeltas[myTeam]) > 0 ? '+' : '') + Number(m.teamDeltas[myTeam]) : '') + '</div>' : '')
      + roundsHtml
      + mvpHtml
      + '<div class="result-players">' + ordered.map(p => {
        const score = m.mode === 'coop'
          ? (p.isBot ? Number(p.score || 0) : '—')
          : (displayScore.has(Number(p.slot)) ? displayScore.get(Number(p.slot)) : Number(p.score || 0));
        const delta = Number(p.delta || 0);
        const isMvp = mvpHasScore && Number(p.slot) === Number(mvp.slot);
        return '<div class="result-player ' + (p.isBot ? 'bot' : '') + '">'
          + '<img src="' + esc(avatar(p.profile)) + '" alt="">'
          + '<div><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + (isMvp ? '<span class="rp-mvp">MVP</span>' : '') + '</b><span>TEAM ' + (Number(p.team) === 1 ? 'A' : 'B') + (p.isBot ? ' · AI' : ' · ' + (m.mode === 'coop' ? 'SHARED' : 'SOLO')) + '</span></div>'
          + '<span class="rp-score">' + score + '</span>'
          + (delta ? '<span class="rp-delta ' + (delta < 0 ? 'neg' : '') + '">' + (delta > 0 ? '+' : '') + delta + '</span>' : '')
          + '</div>';
      }).join('') + '</div>'
      + '<div class="result-coinline" id="teamResultCoin" hidden><img src="./assets/icons/javacoin.svg?v=20261204z219" alt=""><span>爪哇币 / JAVA COIN</span><b id="teamResultCoinValue">结算中…</b></div>'
      + '<div class="result-actions"><button class="btn btn-primary" id="teamRematchBtn" type="button">再来一局 2V2</button>'
      + '<button class="btn btn-ghost" id="teamBackBtn" type="button">返回配置</button>'
      + '<a class="btn btn-ghost" href="./arena.html?v=20261204z211">回到 1V1</a></div>'
      + '<p class="result-note">' + note + '</p>';
    if (state.user && m.id && !voided && window.ArenaEconomy) {
      const coin = $('#teamResultCoin');
      const coinValue = $('#teamResultCoinValue');
      if (coin) coin.hidden = false;
      const coinOutcome = draw ? 'draw' : (won ? 'win' : 'loss');
      window.ArenaEconomy.awardMatch('2v2', m.id, { outcome: coinOutcome }).then(result => {
        if (!coinValue) return;
        if (!result || result.pending) { coinValue.textContent = '待结算'; coinValue.className = 'pending'; }
        else if (result.unlimited) { coinValue.textContent = '∞ 无限 · 创始人账户'; coinValue.className = 'gain is-infinite'; }
        else if (result.amount > 0) {
          coinValue.textContent = '+' + result.amount + ' 爪哇币';
          coinValue.className = 'gain';
          toast('本局爪哇币 +' + result.amount + '，余额 ' + window.ArenaEconomy.format(result.balance) + '。');
        } else if (result.already) { coinValue.textContent = '本局奖励已领取'; coinValue.className = 'muted'; }
        else { coinValue.textContent = '暂不可用'; coinValue.className = 'muted'; }
      }).catch(() => { if (coinValue) { coinValue.textContent = '暂不可用'; coinValue.className = 'muted'; } });
    }
    const again = $('#teamRematchBtn');
    if (again) again.addEventListener('click', () => {
      state.match = null;
      state.resultShown = false;
      syncMatchParam(null);
      showView('setup');
      startQueue();
    });
    const back = $('#teamBackBtn');
    if (back) back.addEventListener('click', () => {
      state.match = null;
      state.resultShown = false;
      syncMatchParam(null);
      showView('setup');
      renderSetup();
    });
  }

  /* ---------------- events / init ---------------- */
  function bindEvents() {
    document.addEventListener('click', (event) => {
      const lang = event.target.closest('[data-team-language]');
      if (lang) {
        state.setup.language = lang.dataset.teamLanguage;
        renderSetup();
        return;
      }
      const mode = event.target.closest('[data-team-mode]');
      if (mode) {
        state.setup.mode = mode.dataset.teamMode;
        renderSetup();
        return;
      }
      const diff = event.target.closest('[data-team-diff]');
      if (diff) {
        state.setup.difficulty = diff.dataset.teamDiff;
        renderSetup();
        return;
      }
    });
    const start = $('#teamStartBtn');
    if (start) start.addEventListener('click', startQueue);
    const mobileStart = $('#teamMobileStartBtn');
    if (mobileStart) mobileStart.addEventListener('click', startQueue);
    window.addEventListener('resize', syncMobileCta, { passive: true });
    window.addEventListener('scroll', syncMobileCta, { passive: true });
    const cancel = $('#teamQueueCancelBtn');
    if (cancel) cancel.addEventListener('click', cancelQueue);
    const fill = $('#teamFillBtn');
    if (fill) fill.addEventListener('click', fillQueue);

    const login = $('#teamLoginBtn');
    const register = $('#teamRegisterBtn');
    if (login) login.addEventListener('click', () => openAuth('login'));
    if (register) register.addEventListener('click', () => openAuth('register'));
    const close = $('#teamAuthClose');
    if (close) close.addEventListener('click', closeAuth);
    const authModal = $('#teamAuthModal');
    if (authModal) authModal.addEventListener('click', (event) => { if (event.target === authModal) closeAuth(); });
    document.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-team-auth-tab]');
      if (tab) { state.authTab = tab.dataset.teamAuthTab; clearAuthError(); renderAuthTab(); }
    });
    const form = $('#teamAuthForm');
    if (form) form.addEventListener('submit', submitAuth);
    ['teamAuthUsername', 'teamAuthPassword', 'teamAuthNickname'].forEach((id) => {
      const field = $('#' + id);
      if (field) field.addEventListener('input', clearAuthError);
    });
    document.addEventListener('keydown', (event) => {
      if (!authModal || !authModal.classList.contains('open')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAuth();
        return;
      }
      trapFocus(authModal, event);
    });

    const friendsBtn = $('#teamFriendsBtn');
    if (friendsBtn) friendsBtn.addEventListener('click', openFriends);
    const friendsClose = $('#teamFriendsClose');
    if (friendsClose) friendsClose.addEventListener('click', closeFriends);
    const friendsModal = $('#teamFriendsModal');
    if (friendsModal) {
      friendsModal.addEventListener('click', (event) => {
        if (event.target === friendsModal) closeFriends();
        else onFriendAction(event);
      });
    }
    const friendSearchBtn = $('#teamFriendSearchBtn');
    if (friendSearchBtn) friendSearchBtn.addEventListener('click', () => runFriendSearch(false));
    const friendSearchInput = $('#teamFriendSearchInput');
    if (friendSearchInput) {
      friendSearchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') { event.preventDefault(); runFriendSearch(false); }
      });
    }

    const hero = $('.team-hero');
    const visual = $('.duo-visual');
    if (hero && visual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !window.matchMedia('(pointer: coarse)').matches) {
      let raf = 0, px = 0.5, py = 0.5;
      const paintTilt = () => {
        raf = 0;
        visual.style.setProperty('--tilt-x', (-(py - 0.5) * 5.2).toFixed(2) + 'deg');
        visual.style.setProperty('--tilt-y', ((px - 0.5) * 7.2).toFixed(2) + 'deg');
        visual.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        visual.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      };
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        px = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
        py = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
        if (!raf) raf = requestAnimationFrame(paintTilt);
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        px = 0.5; py = 0.5;
        if (!raf) raf = requestAnimationFrame(paintTilt);
      });
    }

    const clubsBtn = $('#teamClubsBtn');
    if (clubsBtn) clubsBtn.addEventListener('click', openClubs);
    const clubsClose = $('#teamClubsClose');
    if (clubsClose) clubsClose.addEventListener('click', closeClubs);
    const clubsModal = $('#teamClubsModal');
    if (clubsModal) {
      clubsModal.addEventListener('click', (event) => {
        if (event.target === clubsModal) closeClubs();
        else onClubAction(event);
      });
      clubsModal.addEventListener('submit', (event) => {
        if (event.target.closest('#clubCreateForm')) submitClubCreate(event);
        else if (event.target.closest('#clubJoinForm')) submitClubJoin(event);
      });
      clubsModal.addEventListener('change', onClubConfigChange);
    }

    // The auth dialog already handled Escape above; keep the two social
    // dialogs consistent so keyboard users are never trapped in them.
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (friendsModal && friendsModal.classList.contains('open')) {
        event.preventDefault();
        closeFriends();
      } else if (clubsModal && clubsModal.classList.contains('open')) {
        event.preventDefault();
        closeClubs();
      }
    });

    const syncBox = $('#teamCoopSync');
    if (syncBox) syncBox.addEventListener('click', onDraftAction);
    const connBox = $('#teamConnectivity');
    if (connBox) connBox.addEventListener('click', (event) => {
      const retry = event.target.closest ? event.target.closest('[data-conn-action="retry"]') : null;
      if (!retry) return;
      event.preventDefault();
      pollConnectivity(true);
    });
    window.addEventListener('online', () => { if (state.match && state.view === 'game') pollConnectivity(true); });
    const conflictBox = $('#teamDraftConflict');
    if (conflictBox) {
      conflictBox.addEventListener('click', onDraftAction);
      conflictBox.addEventListener('click', (event) => {
        const col = event.target.closest ? event.target.closest('.dc-col[data-pick]') : null;
        if (!col) return;
        event.preventDefault();
        const block = Number(col.getAttribute('data-block'));
        const pick = Number(col.getAttribute('data-pick'));
        if (!Array.isArray(state.draft.choices)) state.draft.choices = [];
        state.draft.choices[block] = pick;
        renderConflictPanel(state.match);
        renderCoopSync(state.match, '');
      });
    }
    document.addEventListener('visibilitychange', () => {
      if (!state.match || state.view !== 'game') return;
      if (document.hidden) {
        if (state.match.mode === 'coop') {
          persistDraftLocal();
          flushDraft().catch(() => {});
          scheduleDraftPoll(DRAFT_POLL_BG);
        }
        return;
      }
      // 回到前台后立即补一次对局、在线状态和聊天同步，避免等轮询。
      pollMatch();
      pollConnectivity(true);
      if (chatAvailable(state.match)) pollChat(false);
      if (state.match.mode === 'coop') {
        scheduleDraftPoll(0);
        if (state.draft.dirty) saveDraft().catch(() => {});
      }
    });
    window.addEventListener('online', () => {
      if (!state.match || state.view !== 'game') return;
      pollMatch();
      pollConnectivity(true);
      if (chatAvailable(state.match)) pollChat(false);
      if (state.match.mode === 'coop') {
        scheduleDraftPoll(0);
        saveDraft().catch(() => {});
      }
    });
    window.addEventListener('pagehide', () => {
      if (state.match && state.match.mode === 'coop') {
        persistDraftLocal();
        flushDraft().catch(() => {});
      }
    });
    window.addEventListener('beforeunload', () => {
      if (state.match && state.match.mode === 'coop') persistDraftLocal();
    });

    const ed = $('#teamCodeEditor');
    if (ed) {
      ed.addEventListener('input', () => {
        state.game.code = ed.value;
        if (state.match && state.match.mode === 'coop') {
          state.draft.typingAt = Date.now();
          queueDraftSave();
        }
      });
      ed.addEventListener('focus', () => {
        if (state.match && state.match.mode === 'coop') pollDraft(false);
      });
      ed.addEventListener('blur', () => {
        if (state.match && state.match.mode === 'coop' && state.draft.dirty) queueDraftSave(0);
      });
      ed.addEventListener('scroll', () => renderMateCaret(), { passive: true });
      ed.addEventListener('keydown', (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') { event.preventDefault(); runCurrent(); }
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') { event.preventDefault(); submitCurrent(false); }
        if (event.key === 'Tab') {
          event.preventDefault();
          const start = ed.selectionStart;
          const end = ed.selectionEnd;
          ed.value = ed.value.slice(0, start) + '    ' + ed.value.slice(end);
          ed.selectionStart = ed.selectionEnd = start + 4;
          state.game.code = ed.value;
          if (state.match && state.match.mode === 'coop') queueDraftSave();
        }
      });
    }
    const run = $('#teamRunBtn');
    if (run) run.addEventListener('click', runCurrent);
    const submit = $('#teamSubmitBtn');
    if (submit) submit.addEventListener('click', () => submitCurrent(false));
    const exit = $('#teamExitBtn');
    if (exit) exit.addEventListener('click', async () => {
      const m = state.match;
      if (!m) {
        showView('setup');
        return;
      }
      const confirmText = m.status === 'finished'
        ? '返回 2V2 大厅？'
        : '退出本局会被移出对局，队友可以继续完成；主动退出不计作弊。确定退出？';
      const paused = FG && FG.pause ? FG.pause() : false;
      if (!window.confirm(confirmText)) {
        if (paused && FG) FG.resume();
        return;
      }
      if (m.mode === 'coop') persistDraftLocal();
      if (m.status !== 'finished') {
        // 先停监考，再发退出请求；否则请求期间页面隐藏会被记成 strike。
        if (FG) FG.stop({ clear: true });
        try { await API.teamForfeit(m.id); } catch (err) {}
      }
      stopMatchTimers();
      state.match = null;
      state.game = null;
      state.resultShown = false;
      syncMatchParam(null);
      showView('setup');
      renderSetup();
      toast(m.status === 'finished' ? '已返回大厅' : '已退出本局（主动离场不计作弊）');
    });
  }

  async function init() {
    // Paint the cached identity before /api/me returns; the live response
    // below replaces it. This avoids a 1–2s “登录 / 注册” flash on reload.
    if (API.loggedIn) {
      const cached = readProfileCache();
      if (cached) state.user = cached;
    }
    renderSetup();
    bindEvents();
    bindChatEvents();
    renderAuthSlot();
    if (API.loggedIn) {
      try {
        const data = await API.me();
        if (data && data.user) {
          state.user = data.user;
          writeProfileCache(state.user);
        }
      } catch (e) {
        if (e && e.status === 401) {
          API.clearToken();
          writeProfileCache(null);
          state.user = null;
        }
        // A network blip must not silently log the player out; keep the
        // cached identity and token so a later refresh can verify again.
      }
    }
    if (window.ArenaEconomy) {
      window.ArenaEconomy.onGrant((grant) => {
        if (!grant || !grant.amount) return;
        if (window.ArenaEconomy.state.unlimited) return;
        if (grant.kind === 'welcome') toast('新用户见面礼 +100 爪哇币已到账。');
        else if (grant.kind === 'season_top') toast('赛季周榜第一 · +50 爪哇币已到账。');
        else if (grant.kind === 'team_top') toast('战队周榜第一 · +10 爪哇币已到账。');
      });
      window.ArenaEconomy.bindUser(state.user);
    }
    renderAuthSlot();
    renderSetup();
    if (state.user) {
      startFriendPolling();
      loadFriendData({ silent: true });
      startClubPolling();
      loadClubData({ silent: true });
    }
    const params = new URLSearchParams(location.search);
    const matchId = params.get('match');
    if (matchId && state.user) {
      try {
        const data = await API.teamMatch(matchId);
        if (data.match) enterMatch(data.match);
      } catch (e) {
        toast('无法打开这局 2V2 对局');
      }
    }
    if (state.user && params.get('friends') === '1') openFriends();
    if (params.get('clubs') === '1') {
      if (state.user) openClubs();
      else { state.pendingClubs = true; openAuth('login'); }
    }
    if (!state.user && params.get('auth') === '1') openAuth('login');
  }

  init();
})();
