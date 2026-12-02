/* 2V2 TEAM ARENA · z163
 * 四席匹配 / 各自输出 / 合作共写 / 共享草稿 / 团队结算
 */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const API = window.ArenaAPI;
  const AD = window.ArenaData;
  const ROUND_SECONDS = 90;
  const TEAM_SIZE = 4;

  const state = {
    user: null,
    setup: { language: 'java', mode: 'solo', difficulty: 'standard' },
    view: 'setup',
    authTab: 'login',
    pendingStart: false,
    queue: { ticketId: null, poll: null, seconds: 0, players: 1 },
    match: null,
    matchPoll: null,
    clock: null,
    resultShown: false,
    game: {
      index: 0, task: null, taskId: null, code: '', locked: false,
      submitting: false, taskStart: 0, duration: ROUND_SECONDS,
      lastScore: 0, lastMatchId: '',
    },
    draft: { poll: null, saveTimer: null, lastRemote: 0, pending: null, current: null },
  };

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmtClock(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function avatar(profile) {
    return AD.avatarPath(profile && profile.avatar ? profile.avatar : 'aurora-1');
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
    state.view = name;
    const map = { setup: 'teamSetupView', game: 'teamGameView', result: 'teamResultView' };
    $$('.team-view').forEach(el => el.classList.remove('active'));
    const el = document.getElementById(map[name]);
    if (el) el.classList.add('active');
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
      slot.innerHTML = '<a class="team-user-chip" href="./arena.html?v=20261202z163" title="打开 1V1 个人主页">'
        + '<img src="' + esc(avatar(state.user)) + '" alt="">'
        + '<div><b>' + esc(name) + '</b><small>2V2 READY</small></div></a>'
        + '<button class="btn btn-ghost btn-sm" id="teamLogoutBtn" type="button">退出</button>';
      const out = $('#teamLogoutBtn');
      if (out) out.addEventListener('click', async () => {
        await API.logout();
        API.clearToken();
        state.user = null;
        renderAuthSlot();
        renderSetup();
        toast('已退出账号');
      });
    } else {
      slot.innerHTML = '<button class="btn btn-ghost btn-sm" id="teamLoginBtn" type="button">登录</button>'
        + '<button class="btn btn-primary btn-sm" id="teamRegisterBtn" type="button">注册</button>';
      bindAuthButtons();
    }
  }
  function bindAuthButtons() {
    const login = $('#teamLoginBtn');
    const register = $('#teamRegisterBtn');
    if (login) login.addEventListener('click', () => openAuth('login'));
    if (register) register.addEventListener('click', () => openAuth('register'));
  }
  function openAuth(tab) {
    state.authTab = tab || 'login';
    const modal = $('#teamAuthModal');
    if (!modal) return;
    modal.classList.add('open');
    const err = $('#teamAuthError');
    if (err) { err.textContent = ''; err.classList.remove('show'); }
    renderAuthTab();
    setTimeout(() => { const input = $('#teamAuthUsername'); if (input) input.focus(); }, 80);
  }
  function closeAuth() {
    const modal = $('#teamAuthModal');
    if (modal) modal.classList.remove('open');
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
    const err = $('#teamAuthError');
    const submit = $('#teamAuthSubmit');
    const username = String(($('#teamAuthUsername') || {}).value || '').trim();
    const password = String(($('#teamAuthPassword') || {}).value || '');
    const nickname = String(($('#teamAuthNickname') || {}).value || '').trim();
    if (err) { err.textContent = ''; err.classList.remove('show'); }
    if (submit) { submit.disabled = true; submit.textContent = '连接中…'; }
    try {
      const data = state.authTab === 'register'
        ? await API.register(username, password, nickname)
        : await API.login(username, password);
      API.setToken(data.token);
      state.user = data.user;
      closeAuth();
      renderAuthSlot();
      renderSetup();
      toast(state.authTab === 'register' ? '账号已创建，开始组队' : '已登录，开始组队');
      if (state.pendingStart) {
        state.pendingStart = false;
        startQueue();
      }
    } catch (e2) {
      if (err) { err.textContent = e2.message || '登录失败，请重试。'; err.classList.add('show'); }
    } finally {
      if (submit) { submit.disabled = false; renderAuthTab(); }
    }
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
      ? '你已登录。开始匹配后，队友与对手会按加入顺序分配；人数不足 6 秒后 AI 补位。'
      : '登录后开始匹配，队友可能是真人，也可能是 AI。';
    updateStartLabel();
  }
  function renderPreview() {
    const box = $('#teamPreviewSlots');
    if (!box) return;
    const name = state.user ? (state.user.nickname || state.user.username) : 'YOU';
    box.innerHTML = '<div class="preview-slot filled"><span class="ps-avatar">01</span><div><b>' + esc(name) + '</b><span>' + (state.user ? 'READY' : 'LOGIN') + '</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">02</span><div><b>队友</b><span>TEAMMATE</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">03</span><div><b>对手</b><span>RIVAL</span></div></div>'
      + '<div class="preview-slot"><span class="ps-avatar">04</span><div><b>对手</b><span>RIVAL</span></div></div>';
  }
  function updateStartLabel() {
    const btn = $('#teamStartBtn');
    if (!btn) return;
    btn.innerHTML = (state.user ? '开始 2V2 匹配' : '登录后开始 2V2') + ' <span class="arw">→</span>';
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
    const qp = $('#teamQueuePanel');
    if (qp) { qp.classList.remove('hidden'); setTimeout(() => qp.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); }
    renderQueueSlots(1);
    updateQueueUI();
    try {
      const data = await API.teamQueue(state.setup.language, state.setup.mode, state.setup.difficulty);
      if (data.match) { enterMatch(data.match); return; }
      state.queue.ticketId = data.ticketId;
      state.queue.players = Number(data.players || 1);
      state.queue.seconds = Number(data.seconds || 0);
      renderQueueSlots(state.queue.players);
      updateQueueUI();
      state.queue.poll = setInterval(pollQueue, 1500);
    } catch (e) {
      document.body.classList.remove('queueing');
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

  /* ---------------- match lifecycle ---------------- */
  function enterMatch(match) {
    stopQueuePolling();
    document.body.classList.remove('queueing');
    const qp = $('#teamQueuePanel');
    if (qp) qp.classList.add('hidden');
    state.match = match;
    state.resultShown = false;
    state.game = {
      index: 0, task: null, taskId: null, code: '', locked: false,
      submitting: false, taskStart: 0, duration: ROUND_SECONDS,
      lastScore: 0, lastMatchId: match.id,
    };
    state.draft.lastRemote = 0;
    state.draft.pending = null;
    state.draft.current = null;
    showView('game');
    renderGame();
    startMatchPolling();
    startDraftPolling();
    startClock();
    if (match.status === 'finished') showResult();
  }
  function stopMatchTimers() {
    if (state.matchPoll) { clearInterval(state.matchPoll); state.matchPoll = null; }
    if (state.clock) { clearInterval(state.clock); state.clock = null; }
    if (state.draft.poll) { clearInterval(state.draft.poll); state.draft.poll = null; }
    if (state.draft.saveTimer) { clearTimeout(state.draft.saveTimer); state.draft.saveTimer = null; }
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
      if (data.match) applyMatch(data.match);
    } catch (e) {
      if (e.status === 403 || e.status === 404) {
        stopMatchTimers();
        toast('对局已结束或不可访问');
        showView('setup');
      }
    }
  }
  function applyMatch(match) {
    state.match = match;
    if (match.status === 'finished') {
      renderGame();
      showResult();
      return;
    }
    if (state.view === 'game') renderGame();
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
  function renderGame() {
    const m = state.match;
    if (!m) return;
    const tA = m.teams.find(t => Number(t.team) === 1) || { score: 0, players: [] };
    const tB = m.teams.find(t => Number(t.team) === 2) || { score: 0, players: [] };
    renderTeamPanel(tA, $('#teamPanelA'), 'A', m);
    renderTeamPanel(tB, $('#teamPanelB'), 'B', m);
    const idEl = $('#teamMatchId');
    if (idEl) idEl.textContent = 'MATCH · ' + String(m.id || '').slice(0, 8).toUpperCase() + (m.aiFill ? ' · AI FILL' : '');
    const modeEl = $('#teamModeLabel');
    if (modeEl) modeEl.textContent = m.mode === 'coop' ? 'CO-OP EDITOR' : 'SOLO OUTPUT';
    const tasks = AD.pickCode(m.language, m.seed, m.questionCount || 3);
    if (m.mode === 'coop') {
      const done = new Set((m.tasks || []).filter(t => Number(t.team) === Number(m.myTeam)).map(t => Number(t.qIndex)));
      let next = 0;
      while (done.has(next) && next < tasks.length) next++;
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
      state.game.locked = false;
      state.game.submitting = false;
      state.game.lastScore = 0;
      state.game.taskStart = m.status === 'playing' ? Date.now() : 0;
      const ed = $('#teamCodeEditor');
      if (ed) ed.value = task.starter || '';
      const out = $('#teamRunOutput');
      if (out) { out.className = 'run-output'; out.textContent = ''; }
      state.draft.lastRemote = 0;
      state.draft.pending = null;
      state.draft.current = { team: m.myTeam, qIndex: state.game.index };
      renderCoopSync(m, '');
      if (m.mode === 'coop') loadDraft();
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
    renderCoopSync(m, '');
    setEditorEnabled(m.status === 'playing' && !state.game.locked && !state.game.submitting);
    updateSubmitLabels();
  }
  function renderTeamPanel(team, el, label, match) {
    if (!el) return;
    const mine = Number(team.team) === Number(match.myTeam);
    const players = (team.players || []).map(p => {
      const isMe = p.profile && p.profile.id === (state.user && state.user.id);
      return '<div class="sb-player ' + (isMe ? 'is-me ' : '') + (p.isBot ? 'is-bot' : '') + '">'
        + '<img src="' + esc(avatar(p.profile)) + '" alt="">'
        + '<div><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + '</b><span class="sb-pts">' + (match.mode === 'coop' ? (p.isBot ? 'REVIEW' : 'SHARED') : Number(p.score || 0) + ' pts') + '</span></div>'
        + (p.isBot && match.mode !== 'coop' ? '<span class="ai-tag">AI</span>' : '') + '</div>';
    }).join('');
    el.innerHTML = '<div class="sb-team-label">TEAM ' + label + (mine ? ' · YOUR TEAM' : '') + '</div>'
      + '<div class="sb-score">' + Number(team.score || 0) + '</div>'
      + '<div class="sb-roster">' + players + '</div>';
    const other = match.teams.find(t => Number(t.team) !== Number(team.team)) || { score: 0 };
    el.classList.toggle('leading', Number(team.score || 0) > Number(other.score || 0));
  }
  function renderRosterStatus(match) {
    const box = $('#teamRosterStatus');
    if (!box) return;
    const team = match.teams.find(t => Number(t.team) === Number(match.myTeam));
    if (!team) { box.innerHTML = ''; return; }
    box.innerHTML = (team.players || []).map(p => {
      const isMe = p.profile && p.profile.id === (state.user && state.user.id);
      const status = match.mode === 'coop'
        ? (p.isBot ? 'AI 协审 +8/题' : (team.done ? '团队完成' : '共享编辑'))
        : (p.isBot ? (p.done ? 'AI 已完成' : 'AI 作答中') : (p.done ? '已完成' : Number(p.score || 0) + ' pts'));
      return '<div class="roster-line ' + (p.done ? 'done ' : '') + (isMe ? 'me' : '') + '">'
        + '<span class="rl-dot"></span><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + '</b>'
        + '<span>' + esc(status) + '</span></div>';
    }).join('');
  }
  function renderRoundTrack(match, tasks) {
    const box = $('#teamRoundTrack');
    if (!box) return;
    const count = tasks.length;
    const done = new Set();
    if (match.mode === 'coop') {
      (match.tasks || []).filter(t => Number(t.team) === Number(match.myTeam)).forEach(t => done.add(Number(t.qIndex)));
    } else {
      for (let i = 0; i < state.game.index; i++) done.add(i);
      if (match.me && match.me.done) for (let i = 0; i < count; i++) done.add(i);
    }
    const current = state.game.index;
    box.innerHTML = '<span class="round-label">ROUNDS</span>' + Array.from({ length: count }).map((_, i) => {
      const cls = done.has(i) ? 'done' : i === current ? 'active' : '';
      return '<div class="round-pill ' + cls + '"><span></span></div>';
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
    renderRoundTrack(match, AD.pickCode(match.language, match.seed, match.questionCount || 3));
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
    if (match.mode !== 'coop') { box.classList.remove('show'); box.innerHTML = ''; return; }
    box.classList.add('show');
    const mate = (match.teams.find(t => Number(t.team) === Number(match.myTeam)) || {}).players || [];
    const hasBot = mate.some(p => p.isBot);
    const pending = state.draft.pending;
    if (pending) {
      box.classList.add('remote');
      box.innerHTML = '<span class="sync-dot"></span><span>队友更新了草稿，<b>点击同步</b> 获取最新版本</span>';
      box.onclick = () => applyRemoteDraft();
    } else {
      box.classList.remove('remote');
      box.innerHTML = '<span class="sync-dot"></span><span>' + (hasBot ? 'AI 队友协审中 · 每题团队 +8' : '共享草稿 · 修改会自动同步给队友') + (message ? ' · ' + esc(message) : '') + '</span>';
      box.onclick = null;
    }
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
  async function submitCurrent(auto) {
    const m = state.match;
    const g = state.game;
    if (!m || m.status !== 'playing' || g.locked || g.submitting || !g.task) return;
    const ed = $('#teamCodeEditor');
    if (!ed) return;
    if (ed.disabled && !auto) return;
    g.submitting = true;
    setEditorEnabled(false);
    updateSubmitLabels();
    const out = $('#teamRunOutput');
    if (out) { out.className = 'run-output show'; out.textContent = '评分中，请稍候…'; }
    const ev = await judgeTask(g.task, ed.value, g);
    if (!state.match || state.match.id !== m.id) return;
    g.submitting = false;
    g.locked = true;
    g.lastScore = ev.score;
    showJudgeResult(ev, true);
    const timeMs = Math.max(0, Date.now() - (g.taskStart || Date.now()));
    try {
      let data;
      if (m.mode === 'coop') {
        data = await API.teamSubmit(m.id, { team: Number(m.myTeam), qIndex: Number(g.index), score: ev.score, timeMs });
      } else {
        data = await API.teamProgress(m.id, { qIndex: Number(g.index), score: ev.score, timeMs });
      }
      if (data && data.match) state.match = data.match;
      if (state.match.status === 'finished') { showResult(); return; }
      setTimeout(() => {
        if (!state.match || state.view !== 'game') return;
        if (state.match.mode === 'solo') state.game.index += 1;
        renderGame();
      }, 1600);
    } catch (e) {
      g.locked = false;
      setEditorEnabled(true);
      updateSubmitLabels();
      toast(e.message || '提交失败，请重试');
    }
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

  /* ---------------- shared draft ---------------- */
  function startDraftPolling() {
    if (state.draft.poll) clearInterval(state.draft.poll);
    state.draft.poll = setInterval(pollDraft, 2400);
  }
  async function loadDraft() {
    const m = state.match;
    const g = state.game;
    if (!m || m.mode !== 'coop' || m.status !== 'playing' || !g.task || g.index >= (m.questionCount || 3)) return;
    const taskId = g.task.id;
    try {
      const data = await API.teamDraft(m.id, Number(m.myTeam), Number(g.index));
      if (!state.match || state.game.taskId !== taskId) return;
      const draft = data && data.draft;
      if (!draft || !draft.code) return;
      state.draft.lastRemote = Number(draft.updatedAt || 0);
      const ed = $('#teamCodeEditor');
      if (ed && document.activeElement === ed && ed.value.trim() && ed.value !== draft.code) {
        state.draft.pending = draft.code;
        renderCoopSync(m, '');
      } else if (ed) {
        ed.value = draft.code;
        g.code = draft.code;
        renderCoopSync(m, '已载入队友草稿');
      }
    } catch (e) {}
  }
  async function pollDraft() {
    const m = state.match;
    const g = state.game;
    if (!m || m.mode !== 'coop' || m.status !== 'playing' || !g.task) return;
    const taskId = g.task.id;
    const idx = g.index;
    try {
      const data = await API.teamDraft(m.id, Number(m.myTeam), Number(idx));
      if (!state.match || state.game.taskId !== taskId || state.game.index !== idx) return;
      const draft = data && data.draft;
      if (!draft || !draft.code) return;
      if (draft.updatedBy === (state.user && state.user.id)) return;
      if (Number(draft.updatedAt) <= Number(state.draft.lastRemote)) return;
      state.draft.lastRemote = Number(draft.updatedAt);
      const ed = $('#teamCodeEditor');
      if (!ed || ed.value === draft.code) return;
      if (document.activeElement === ed && ed.value.trim()) {
        state.draft.pending = draft.code;
        renderCoopSync(m, '队友刚刚更新');
      } else {
        ed.value = draft.code;
        g.code = draft.code;
        renderCoopSync(m, '已同步队友修改');
      }
    } catch (e) {}
  }
  function queueDraftSave() {
    const m = state.match;
    const g = state.game;
    if (!m || m.mode !== 'coop' || m.status !== 'playing' || !g.task || g.locked) return;
    if (state.draft.current && (state.draft.current.qIndex !== g.index || state.draft.current.team !== m.myTeam)) {
      state.draft.current = { team: m.myTeam, qIndex: g.index };
    }
    if (state.draft.saveTimer) clearTimeout(state.draft.saveTimer);
    state.draft.saveTimer = setTimeout(saveDraft, 850);
  }
  async function saveDraft() {
    const m = state.match;
    const g = state.game;
    if (!m || m.mode !== 'coop' || m.status !== 'playing' || !g.task) return;
    const ed = $('#teamCodeEditor');
    if (!ed) return;
    try {
      const saved = await API.teamDraftSave(m.id, { team: Number(m.myTeam), qIndex: Number(g.index), code: ed.value });
      state.draft.lastRemote = Number((saved && saved.updatedAt) || Date.now());
    } catch (e) {}
  }
  function applyRemoteDraft() {
    const code = state.draft.pending;
    if (code == null) return;
    const ed = $('#teamCodeEditor');
    if (ed) ed.value = code;
    state.game.code = code;
    state.draft.pending = null;
    renderCoopSync(state.match, '已同步队友修改');
  }

  /* ---------------- result ---------------- */
  function showResult() {
    const m = state.match;
    if (!m || state.resultShown) return;
    state.resultShown = true;
    stopMatchTimers();
    showView('result');
    const myTeam = Number(m.myTeam);
    const t1 = m.teams.find(t => Number(t.team) === 1) || { score: 0, players: [] };
    const t2 = m.teams.find(t => Number(t.team) === 2) || { score: 0, players: [] };
    const won = m.winnerTeam != null && Number(m.winnerTeam) === myTeam;
    const draw = m.winnerTeam == null;
    const mine = m.teams.find(t => Number(t.team) === myTeam) || t1;
    const other = m.teams.find(t => Number(t.team) !== myTeam) || t2;
    const ordered = [...(mine.players || []), ...(other.players || [])];
    const box = $('#teamResultInner');
    if (!box) return;
    box.innerHTML = '<div class="result-kicker">2V2 · MATCH COMPLETE · ' + esc((AD.language(m.language) || {}).name || m.language).toUpperCase() + '</div>'
      + '<h1 class="result-title ' + (won ? '' : 'lose') + '">' + (draw ? '团队平局' : won ? '团队胜利' : '团队落败') + '</h1>'
      + '<p class="result-sub">' + (draw ? '两边咬得很紧，谁也没让出这一分。' : won ? '你和队友把团队分打到了对面前面。' : '对面团队分更高，但下一局还可以打回来。') + '</p>'
      + '<div class="result-scoreline">'
      + '<div class="result-team a ' + (m.winnerTeam === 1 ? 'win' : '') + '"><div class="rt-label">TEAM A</div><div class="rt-score">' + Number(t1.score || 0) + '</div></div>'
      + '<div class="result-vs">VS</div>'
      + '<div class="result-team b ' + (m.winnerTeam === 2 ? 'win' : '') + '"><div class="rt-label">TEAM B</div><div class="rt-score">' + Number(t2.score || 0) + '</div></div>'
      + '</div>'
      + '<div class="result-players">' + ordered.map(p => {
        const team = Number(p.team) === 1 ? t1 : t2;
        const score = m.mode === 'coop' ? '—' : Number(p.score || 0);
        const delta = Number(p.delta || 0);
        return '<div class="result-player ' + (p.isBot ? 'bot' : '') + '">'
          + '<img src="' + esc(avatar(p.profile)) + '" alt="">'
          + '<div><b>' + esc((p.profile && (p.profile.nickname || p.profile.username)) || 'PLAYER') + '</b><span>TEAM ' + (Number(p.team) === 1 ? 'A' : 'B') + (p.isBot ? ' · AI' : ' · ' + (m.mode === 'coop' ? 'SHARED' : 'SOLO')) + '</span></div>'
          + '<span class="rp-score">' + score + '</span>'
          + (delta ? '<span class="rp-delta ' + (delta < 0 ? 'neg' : '') + '">' + (delta > 0 ? '+' : '') + delta + '</span>' : '')
          + '</div>';
      }).join('') + '</div>'
      + '<div class="result-actions"><button class="btn btn-primary" id="teamRematchBtn" type="button">再来一局 2V2</button>'
      + '<button class="btn btn-ghost" id="teamBackBtn" type="button">返回配置</button>'
      + '<a class="btn btn-ghost" href="./arena.html?v=20261202z163">回到 1V1</a></div>'
      + '<p class="result-note">团队结算：胜 +25 赛季分 / 平 +8 / 负 +3；个人 rating 胜 +10 / 负 -8。合作共写的团队分已包含 AI 协审加成（如有）。</p>';
    const again = $('#teamRematchBtn');
    if (again) again.addEventListener('click', () => {
      state.match = null;
      state.resultShown = false;
      showView('setup');
      startQueue();
    });
    const back = $('#teamBackBtn');
    if (back) back.addEventListener('click', () => {
      state.match = null;
      state.resultShown = false;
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
      if (tab) { state.authTab = tab.dataset.teamAuthTab; renderAuthTab(); }
    });
    const form = $('#teamAuthForm');
    if (form) form.addEventListener('submit', submitAuth);

    const ed = $('#teamCodeEditor');
    if (ed) {
      ed.addEventListener('input', () => {
        state.game.code = ed.value;
        if (state.match && state.match.mode === 'coop') queueDraftSave();
      });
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
    if (exit) exit.addEventListener('click', () => {
      stopMatchTimers();
      state.match = null;
      state.resultShown = false;
      showView('setup');
      renderSetup();
      toast('已离开对局视图，重新匹配会恢复未完成对局');
    });
  }

  async function init() {
    renderSetup();
    bindEvents();
    if (API.loggedIn) {
      try {
        const data = await API.me();
        state.user = data.user;
      } catch (e) {
        API.clearToken();
        state.user = null;
      }
    }
    renderAuthSlot();
    renderSetup();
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
    if (!state.user && params.get('auth') === '1') openAuth('login');
  }

  init();
})();
