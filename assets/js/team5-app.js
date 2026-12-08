(function () {
  'use strict';
  const API = window.ArenaAPI;
  const AD = window.ArenaData;
  const $ = (sel) => document.querySelector(sel);
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const humanRun = (task) => (window.HumanCheck && typeof window.HumanCheck.run === 'function')
    ? window.HumanCheck.run(task)
    : task();
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
  const MATCH_WAIT_SECONDS = 3;
  const MATCH_LIVE_IDLE_MS = 800;
  const state = {
    user: null,
    team: null,
    match: null,
    view: null,
    questions: [],
    answers: {},
    index: 0,
    submitted: false,
    submitting: false,
    currentIssueId: '',
    autoSubmitted: false,
    clockOffset: 0,
    clockTimer: null,
    matchPoll: null,
    matchSync: '',
    matchPollToken: 0,
    matchLiveSupported: null,
    matchLiveController: null,
    queuePoll: null,
    ticketId: null,
    queueStartedAt: 0,
    queueTeams: 1,
    queueBusy: false,
    loading: false,
    tacticsTimer: null,
    toastTimer: null,
  };
  const els = {
    guest: $('#team5Guest'),
    noTeam: $('#team5NoTeam'),
    lobby: $('#team5Lobby'),
    match: $('#team5Match'),
    result: $('#team5Result'),
    resultInner: $('#team5ResultInner'),
    auth: $('#team5AuthSlot'),
    teamTag: $('#team5TeamTag'),
    teamName: $('#team5TeamName'),
    teamRating: $('#team5TeamRating'),
    roster: $('#team5Roster'),
    rosterCount: $('#team5RosterCount'),
    rosterNote: $('#team5RosterNote'),
    language: $('#team5Language'),
    difficulty: $('#team5Difficulty'),
    startBtn: $('#team5StartBtn'),
    cancelBtn: $('#team5CancelBtn'),
    fillBtn: $('#team5FillBtn'),
    queueStatus: $('#team5QueueStatus'),
    error: $('#team5Error'),
    toast: $('#team5Toast'),
    matchId: $('#team5MatchId'),
    clock: $('#team5Clock'),
    clockLabel: $('#team5ClockLabel'),
    scoreboard: $('#team5Scoreboard'),
    questionKicker: $('#team5QuestionKicker'),
    questionTitle: $('#team5QuestionTitle'),
    questionType: $('#team5QuestionType'),
    questionNav: $('#team5QuestionNav'),
    questionPrompt: $('#team5QuestionPrompt'),
    options: $('#team5Options'),
    prevBtn: $('#team5PrevBtn'),
    nextBtn: $('#team5NextBtn'),
    submitBtn: $('#team5SubmitBtn'),
    waiting: $('#team5Waiting'),
    submitError: $('#team5SubmitError'),
    questionPanel: $('#team5QuestionPanel'),
    tacticsLog: $('#team5TacticsLog'),
  };

  function toast(message, isError) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.toggle('error', !!isError);
    els.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }
  function setFormError(target, message) {
    if (!target) return;
    target.textContent = message || '';
    target.classList.toggle('show', Boolean(message));
  }
  function avatarOf(user) {
    const image = user && (user.avatarImage || user.avatar_image);
    if (/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(String(image || ''))) return image;
    const id = String((user && user.avatar) || '');
    return './assets/img/arena/avatars/' + (/^aurora-[1-8]$/.test(id) ? id : 'aurora-1') + '.svg';
  }
  function nameOf(user) {
    return String((user && (user.nickname || user.username)) || 'Player');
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
  function isMe(user) {
    return Boolean(state.user && user && user.id === state.user.id);
  }
  function showView(name) {
    const views = [els.guest, els.noTeam, els.lobby, els.match, els.result];
    views.forEach(el => { if (el) { el.hidden = true; el.classList.remove('active'); } });
    const target = name === 'guest' ? els.guest : name === 'noteam' ? els.noTeam : name === 'match' ? els.match : name === 'result' ? els.result : els.lobby;
    if (target) { target.hidden = false; target.classList.add('active'); }
  }
  function stopPoll(timerKey) {
    if (timerKey === 'matchPoll') {
      state.matchPollToken += 1;
      if (state.matchLiveController) {
        try { state.matchLiveController.abort(); } catch (e) {}
        state.matchLiveController = null;
      }
      state.matchPoll = null;
      return;
    }
    if (state[timerKey]) { clearInterval(state[timerKey]); state[timerKey] = null; }
  }

  async function boot() {
    if (API && API.loggedIn) {
      const cached = readProfileCache();
      if (cached) { state.user = cached; renderAuth(); }
    }
    if (!API || !API.loggedIn) {
      state.user = null;
      renderAuth();
      showView('guest');
      return;
    }
    try {
      const data = await API.me();
      state.user = data && data.user;
      if (!state.user) {
        API.clearToken();
        writeProfileCache(null);
        state.user = null;
        renderAuth();
        showView('guest');
        return;
      }
      writeProfileCache(state.user);
      renderAuth();
      await refreshTeam();
    } catch (error) {
      if (error && error.status === 401) {
        API.clearToken();
        writeProfileCache(null);
        state.user = null;
        renderAuth();
        showView('guest');
        return;
      }
      toast(error.message || '5V5 加载失败', true);
      showView('noteam');
    }
  }
  function renderAuth() {
    if (!els.auth) return;
    if (!state.user) {
      if (API && API.loggedIn) {
        els.auth.innerHTML = authBootingMarkup();
        return;
      }
      els.auth.innerHTML = '<a class="btn btn-ghost btn-sm" href="./login.html?next=team5.html">登录</a><a class="btn btn-primary btn-sm" href="./login.html?tab=register&next=team5.html">注册</a>';
      return;
    }
    els.auth.innerHTML = '<a class="btn btn-ghost btn-sm" href="./profile.html">' + esc(nameOf(state.user)) + '</a><button class="btn btn-ghost btn-sm" id="team5Logout" type="button">退出</button>';
    const logout = $('#team5Logout');
    if (logout) logout.addEventListener('click', () => {
      API.clearToken();
      writeProfileCache(null);
      location.href = './login.html?next=team5.html';
    });
  }

  async function refreshTeam() {
    const data = await API.clubMine();
    const view = data && data.team;
    state.team = view && view.team ? {
      ...view.team,
      members: view.members || [],
      lineup: view.lineup || {},
      me: view.me || null,
      isOwner: Boolean(view.isOwner),
      canManage: Boolean(view.canManage),
      queue: view.queue || null,
      activeMatchId: view.activeMatchId || null,
    } : null;
    if (!state.team) { showView('noteam'); return; }
    renderLobby();
    showView('lobby');
    try {
      const active = await API.team5Active();
      if (active && active.activeMatchId) {
        await enterMatch(active.activeMatchId);
      }
    } catch (_) {}
  }
  function renderLobby() {
    const team = state.team;
    if (!team) return;
    if (els.teamTag) els.teamTag.textContent = String(team.tag || 'TEAM').toUpperCase();
    if (els.teamName) els.teamName.textContent = team.name || '未命名战队';
    if (els.teamRating) els.teamRating.textContent = 'R ' + Number(team.rating || 1000);
    const seats = (team.lineup && team.lineup.seats) || [];
    const bySeat = new Map(seats.map(item => [Number(item.seat), item.user]));
    if (els.roster) {
      els.roster.innerHTML = [1, 2, 3, 4, 5].map((seat) => {
        const user = bySeat.get(seat) || null;
        if (!user) {
          return '<div class="team5-seat empty"><span class="seat-no">SEAT 0' + seat + '</span><span class="seat-avatar-empty">+</span><b>空位</b><small>待入座</small></div>';
        }
        return '<div class="team5-seat' + (isMe(user) ? ' me' : '') + '"><span class="seat-no">SEAT 0' + seat + '</span>'
          + '<img src="' + esc(avatarOf(user)) + '" alt="" loading="lazy">'
          + '<b title="' + esc(nameOf(user)) + '">' + esc(nameOf(user)) + '</b>'
          + '<small>' + (isMe(user) ? '<span class="seat-you">YOU · </span>' : '') + 'R ' + Number(user.rating || 1000) + '</small></div>';
      }).join('');
    }
    const filled = [1, 2, 3, 4, 5].filter(seat => bySeat.get(seat)).length;
    if (els.rosterCount) els.rosterCount.textContent = filled + ' / 5';
    if (els.rosterNote) {
      els.rosterNote.classList.toggle('warn', filled < 5);
      els.rosterNote.textContent = filled < 5
        ? '还差 ' + (5 - filled) + ' 人。先在战队页把五个座位坐满，或邀请好友加入。'
        : '五人已就位。选好语言和 AI 强度，开始 5V5 排位。';
    }
    populateSelects();
    updateQueueUi();
  }
  function populateSelects() {
    if (!AD) return;
    const languages = AD.LANGUAGES || [];
    const difficulties = AD.BOT_DIFFICULTIES || [];
    if (els.language && !els.language.options.length) {
      els.language.innerHTML = languages.map(item => '<option value="' + esc(item.id) + '">' + esc(item.name) + '</option>').join('');
      els.language.value = 'java';
    }
    if (els.difficulty && !els.difficulty.options.length) {
      els.difficulty.innerHTML = difficulties.map(item => '<option value="' + esc(item.id) + '">' + esc(item.name) + '</option>').join('');
      els.difficulty.value = 'standard';
    }
  }
  function updateQueueUi() {
    const filled = state.team && state.team.lineup && state.team.lineup.complete5;
    const queued = Boolean(state.ticketId);
    if (els.startBtn) {
      els.startBtn.disabled = !filled || queued || state.loading;
      els.startBtn.textContent = queued ? '正在匹配…' : '开始 5V5 排位 →';
    }
    if (els.cancelBtn) els.cancelBtn.hidden = !queued;
    if (els.fillBtn) els.fillBtn.hidden = !queued;
    if (els.queueStatus) els.queueStatus.hidden = !queued;
  }

  async function startQueue() {
    if (state.loading || state.ticketId) return;
    if (!state.team || !state.team.lineup || !state.team.lineup.complete5) { toast('五个座位必须全部坐满。', true); return; }
    const language = els.language.value;
    const difficulty = els.difficulty.value;
    state.loading = true;
    setFormError(els.error, '');
    updateQueueUi();
    try {
      const data = await humanRun(() => API.team5Queue(language, difficulty));
      if (data && data.matchId) { await enterMatch(data.matchId); return; }
      state.ticketId = data.ticketId;
      state.queueStartedAt = Date.now();
      state.queueTeams = Number(data.teams || 1);
      renderQueueStatus();
      startQueuePoll();
      toast('已进入 5V5 队列。');
    } catch (error) {
      setFormError(els.error, error.message || '排队失败');
    } finally {
      state.loading = false;
      updateQueueUi();
    }
  }
  function startQueuePoll() {
    stopPoll('queuePoll');
    state.queuePoll = setInterval(async () => {
      if (!state.ticketId || document.hidden) return;
      try {
        const data = await API.team5QueueStatus(state.ticketId);
        if (data && data.matchId) { await enterMatch(data.matchId); return; }
        state.queueTeams = Number(data.teams || state.queueTeams || 1);
        state.queueStartedAt = Date.now() - Number(data.seconds || 0) * 1000;
        renderQueueStatus();
      } catch (error) {
        if (error && (error.status === 410 || error.status === 404)) {
          resetQueue();
        }
      }
    }, 1600);
  }
  function renderQueueStatus() {
    if (!els.queueStatus || !state.ticketId) return;
    const seconds = Math.max(0, Math.floor((Date.now() - state.queueStartedAt) / 1000));
    els.queueStatus.hidden = false;
    els.queueStatus.innerHTML = '<b>已在队列 ' + pad2(Math.floor(seconds / 60)) + ':' + pad2(seconds % 60) + '</b> · '
      + '当前 ' + state.queueTeams + ' 支战队 · ' + (seconds >= 6 ? 'AI 正在补位…' : '6 秒无对手自动 AI 补位');
  }
  function resetQueue() {
    stopPoll('queuePoll');
    state.ticketId = null;
    state.queueStartedAt = 0;
    state.queueTeams = 1;
    if (els.queueStatus) { els.queueStatus.hidden = true; els.queueStatus.textContent = ''; }
    updateQueueUi();
  }
  async function cancelQueue() {
    if (!state.ticketId) return;
    const id = state.ticketId;
    resetQueue();
    try { await API.team5QueueCancel(id); } catch (_) {}
    toast('已取消 5V5 排队。');
  }
  async function fillQueue() {
    if (!state.ticketId || state.queueBusy) return;
    state.queueBusy = true;
    try {
      const data = await API.team5QueueFill(state.ticketId);
      if (data && data.matchId) await enterMatch(data.matchId);
    } catch (error) {
      toast(error.message || '补位失败', true);
    } finally {
      state.queueBusy = false;
    }
  }

  async function enterMatch(matchId) {
    if (!matchId) return;
    stopPoll('queuePoll');
    state.ticketId = null;
    state.loading = true;
    try {
      const view = await API.team5Match(matchId);
      applyView(view);
      loadTactics();
    } catch (error) {
      toast(error.message || '对局加载失败', true);
      await refreshTeam();
    } finally {
      state.loading = false;
    }
  }
  function applyView(view) {
    if (!view || !view.match) return;
    const nextMatch = view.match;
    const same = state.match && state.match.id === nextMatch.id;
    state.view = view;
    state.match = nextMatch;
    state.matchSync = String(nextMatch.sync || '');
    const count = Math.max(1, Number(nextMatch.questionCount || 5));
    if (!same) {
      state.questions = [];
      state.answers = {};
      state.index = 0;
      state.submitted = false;
      state.submitting = false;
      state.currentIssueId = '';
      state.autoSubmitted = false;
    }
    state.questions.length = count;
    const current = view.currentQuestion || null;
    if (current && current.question) {
      state.index = Number(current.qIndex || 0);
      state.questions[state.index] = current.question;
      if (state.currentIssueId !== String(current.issueId || '')) {
        state.currentIssueId = String(current.issueId || '');
        delete state.answers[state.index];
        setFormError(els.submitError, '');
        if (window.AnswerProof) window.AnswerProof.reset();
      }
    }
    state.submitted = Boolean(nextMatch.meDone);
    state.clockOffset = Number(nextMatch.serverNow || Date.now()) - Date.now();

    if (nextMatch.status === 'finished') {
      stopPoll('matchPoll');
      stopClock();
      if (window.FocusGuard) window.FocusGuard.stop({ clear: false });
      renderResult(view);
      return;
    }
    showView('match');
    if (els.matchId) els.matchId.textContent = 'TEAM5 · ' + String(nextMatch.id).slice(0, 8).toUpperCase();
    renderScoreboard();
    if (nextMatch.status === 'ready') renderReady();
    else renderQuestion();
    if (nextMatch.status === 'playing' && !nextMatch.meDone && window.FocusGuard) {
      window.FocusGuard.start({
        key: 'team5:' + nextMatch.id + ':' + state.user.id,
        matchId: nextMatch.id,
        mode: 'team5',
        monitorOnly: true,
        beat: (payload) => API.antiCheatBeat(payload),
        report: (payload) => API.antiCheatReport(payload),
      });
    } else if ((nextMatch.meDone || nextMatch.status !== 'playing') && window.FocusGuard) {
      window.FocusGuard.stop({ clear: false });
    }
    startClock();
    ensureMatchPoll();
  }
  function ensureMatchPoll() {
    if (state.matchPoll) return;
    const token = ++state.matchPollToken;
    const controller = new AbortController();
    state.matchPoll = true;
    state.matchLiveController = controller;
    (async () => {
      while (state.matchPoll && token === state.matchPollToken && !controller.signal.aborted) {
        const m = state.match;
        if (!m) break;
        if (document.hidden) { await sleep(MATCH_LIVE_IDLE_MS); continue; }
        const wait = state.matchLiveSupported === false ? 0 : MATCH_WAIT_SECONDS;
        const startedAt = Date.now();
        try {
          const view = await API.team5Match(m.id, state.matchSync || '', wait, { signal: controller.signal });
          if (!state.match || state.match.id !== m.id) break;
          if (view && view.unchanged) {
            if (wait > 0) state.matchLiveSupported = true;
          } else if (view && view.match) {
            if (wait > 0) state.matchLiveSupported = Boolean(view.longPoll);
            applyView(view);
          }
          if (state.matchLiveSupported === false) await sleep(900);
          else if (Date.now() - startedAt < 160) await sleep(160);
        } catch (error) {
          if (controller.signal.aborted) break;
          if (error && (error.code === 'ABORTED' || error.name === 'AbortError')) break;
          if (error && (error.status === 404 || error.status === 403)) {
            stopPoll('matchPoll');
            toast(error.message || '对局已结束', true);
            await refreshTeam();
            break;
          }
          await sleep(1200);
        }
      }
    })();
  }

  function teamLabel(teamNumber, clubs) {
    const club = clubs && clubs[teamNumber];
    if (club && club.name) return { name: club.name, tag: club.tag || 'TEAM' };
    if (state.team && state.team.id === (state.match && state.match['team' + teamNumber + 'Id'])) {
      return { name: state.team.name, tag: state.team.tag };
    }
    return { name: '对手战队', tag: 'RIVAL' };
  }
  function renderScoreboard() {
    if (!els.scoreboard || !state.match || !state.view) return;
    const match = state.match;
    const teams = state.view.teams || [];
    const clubs = state.view.clubs || {};
    els.scoreboard.innerHTML = [1, 2].map((teamNo) => {
      const team = teams.find(item => Number(item.team) === teamNo) || { score: 0, players: [] };
      const club = teamLabel(teamNo, clubs);
      const label = match.myTeam === teamNo ? 'YOUR SQUAD' : 'RIVAL';
      const side = teamNo === 2 ? ' b' : '';
      const players = (team.players || []).map((player) => {
        const user = player.profile || { nickname: player.isBot ? 'AI ' + player.seat : 'Player', avatar: 'aurora-1' };
        return '<span class="team5-score-player' + (isMe(user) ? ' is-me' : '') + (player.done ? ' is-done' : '') + '" title="' + esc(nameOf(user)) + '">'
          + '<img src="' + esc(avatarOf(user)) + '" alt="" loading="lazy"><b>' + esc(nameOf(user)) + '</b><em>' + Number(player.score || 0) + '</em></span>';
      }).join('');
      return '<div class="team5-score-team' + side + '"><div class="team5-score-head"><span>' + label + '</span><b>' + Number(team.score || 0) + '</b><em>' + esc(club.name) + '</em></div>'
        + '<div class="team5-score-players">' + (players || '<span class="team5-score-player"><b>等待阵容</b></span>') + '</div></div>';
    }).join('<div class="team5-score-vs">VS</div>');
  }
  function renderReady() {
    if (els.questionKicker) els.questionKicker.textContent = 'MATCH READY';
    if (els.questionTitle) els.questionTitle.textContent = '对局即将开始';
    if (els.questionType) els.questionType.textContent = 'SYNC';
    if (els.questionPrompt) els.questionPrompt.textContent = '倒计时结束后逐题发放。每题提交后进入下一题，刷新会从当前题继续。';
    if (els.options) els.options.innerHTML = '<div class="team5-empty-state">正在同步双方阵容与题目种子…</div>';
    if (els.questionNav) els.questionNav.innerHTML = '';
    if (els.prevBtn) els.prevBtn.hidden = true;
    if (els.nextBtn) els.nextBtn.hidden = true;
    if (els.submitBtn) els.submitBtn.hidden = true;
    if (els.waiting) els.waiting.hidden = true;
  }
  function renderQuestion() {
    const match = state.match;
    const question = state.questions[state.index];
    if (!match) return;
    if (!question) {
      if (els.questionPrompt) els.questionPrompt.textContent = state.submitted ? '本题组已完成，等待队友。' : '正在领取当前题，请保持监考在线…';
      if (els.options) els.options.innerHTML = '';
      if (els.submitBtn) els.submitBtn.hidden = true;
      if (els.waiting) els.waiting.hidden = !state.submitted;
      return;
    }
    if (els.prevBtn) els.prevBtn.hidden = true;
    if (els.nextBtn) els.nextBtn.hidden = true;
    if (els.submitBtn) els.submitBtn.hidden = false;
    if (els.questionKicker) els.questionKicker.textContent = 'QUESTION ' + (state.index + 1) + ' / ' + state.questions.length;
    if (els.questionTitle) els.questionTitle.textContent = '第 ' + (state.index + 1) + ' 题';
    if (els.questionType) els.questionType.textContent = question.type === 'choice' ? 'CHOICE' : 'FILL';
    if (els.questionPrompt) els.questionPrompt.textContent = question.q || '';
    if (els.questionNav) {
      els.questionNav.innerHTML = Array.from({ length: state.questions.length }, (_, index) => {
        const answered = index < Number(match.meAnswered || 0);
        return '<button class="team5-qdot' + (index === state.index ? ' active' : '') + (answered ? ' answered' : '') + '" type="button" data-q="' + index + '" disabled aria-label="第 ' + (index + 1) + '题' + (answered ? '，已提交' : index === state.index ? '，当前题' : '，未解锁') + '">' + (index + 1) + '</button>';
      }).join('');
    }
    if (els.options) {
      if (question.type === 'choice') {
        const selected = state.answers[state.index] && state.answers[state.index].choice;
        els.options.innerHTML = (question.options || []).map((option, index) =>
          '<button class="team5-option' + (Number(selected) === index ? ' selected' : '') + '" type="button" data-choice="' + index + '"' + (state.submitted ? ' disabled' : '') + '>'
          + '<span class="opt-key">' + String.fromCharCode(65 + index) + '</span><span>' + esc(option) + '</span></button>',
        ).join('');
      } else {
        const value = state.answers[state.index] && state.answers[state.index].answer || '';
        els.options.innerHTML = '<label class="team5-fill"><span>填写答案</span><input id="team5FillInput" type="text" autocomplete="off" placeholder="输入答案…" value="' + esc(value) + '"' + (state.submitted ? ' disabled' : '') + '></label>';
        const input = $('#team5FillInput');
        if (input) input.addEventListener('input', () => {
          state.answers[state.index] = { answer: input.value };
          renderNavDots();
        });
      }
    }
    if (els.prevBtn) els.prevBtn.disabled = true;
    if (els.nextBtn) els.nextBtn.disabled = true;
    if (els.submitBtn) {
      els.submitBtn.disabled = state.submitted || state.submitting;
      els.submitBtn.innerHTML = state.submitted ? '已提交' : state.submitting ? '提交中…' : state.index === state.questions.length - 1 ? '提交并完成 <span class="arw">→</span>' : '提交本题 <span class="arw">→</span>';
    }
    if (els.waiting) els.waiting.hidden = !state.submitted;
  }
  function renderNavDots() {
    if (!els.questionNav) return;
    els.questionNav.querySelectorAll('[data-q]').forEach((button) => {
      const index = Number(button.dataset.q);
      const answered = index < Number(state.match && state.match.meAnswered || 0);
      button.classList.toggle('answered', answered);
      button.disabled = true;
    });
  }
  function choose(index) {
    if (state.submitted) return;
    state.answers[state.index] = { choice: Number(index) };
    renderQuestion();
  }
  function go(delta) {
    const next = state.index + delta;
    if (next < 0 || next >= state.questions.length) return;
    state.index = next;
    renderQuestion();
  }
  async function submitAnswers(force) {
    if (!state.match || state.match.status !== 'playing' || state.submitted || state.submitting) return;
    const question = state.questions[state.index];
    const submittedIndex = state.index;
    const issueId = state.currentIssueId;
    if (!question || !issueId) { setFormError(els.submitError, '当前题尚未领取，请稍后重试。'); return; }
    const answer = state.answers[state.index] || {};
    const payload = {
      qIndex: state.index,
      issueId,
      proof: window.AnswerProof ? window.AnswerProof.snapshot() : null,
      // Same window id the focus guard heartbeats with; the server compares
      // both to spot answers posted from another window or machine.
      clientId: window.FocusGuard && window.FocusGuard.clientId ? window.FocusGuard.clientId() : '',
      timeout: Boolean(force),
    };
    if (question.type === 'choice') payload.choice = answer.choice == null ? null : Number(answer.choice);
    else payload.answer = String(answer.answer || '');
    state.submitting = true;
    setFormError(els.submitError, '');
    renderQuestion();
    try {
      const data = await API.team5Answer(state.match.id, payload);
      applyView(data.view || data);
      if (data.duplicate) toast('这道题已提交，已恢复服务端进度。');
      else if (data.view && data.view.match && data.view.match.status !== 'finished') {
        toast('第 ' + (submittedIndex + 1) + ' 题已提交。');
      }
    } catch (error) {
      const code = error && (error.code || (error.data && error.data.code));
      if (code === 'TEAM5_OUT_OF_ORDER' || code === 'TEAM5_ISSUE_REQUIRED') {
        try { applyView(await API.team5Match(state.match.id)); } catch (_) {}
      }
      setFormError(els.submitError, error.message || '提交失败');
    } finally {
      state.submitting = false;
      renderQuestion();
    }
  }

  function startClock() {
    stopClock();
    tickClock();
    state.clockTimer = setInterval(tickClock, 1000);
  }
  function stopClock() { if (state.clockTimer) { clearInterval(state.clockTimer); state.clockTimer = null; } }
  function tickClock() {
    if (!state.match || !els.clock) return;
    const remaining = Math.max(0, Number(state.match.deadlineAt || 0) - (Date.now() + state.clockOffset));
    const seconds = Math.ceil(remaining / 1000);
    els.clock.textContent = pad2(Math.floor(seconds / 60)) + ':' + pad2(seconds % 60);
    if (els.clockLabel) els.clockLabel.textContent = state.match.status === 'ready' ? 'STARTING IN' : 'TIME LEFT';
    if (remaining <= 0 && state.match.status === 'playing' && !state.submitted && !state.autoSubmitted) {
      state.autoSubmitted = true;
      submitAnswers(true);
    }
  }

  function renderResult(view) {
    const match = view.match;
    const teams = view.teams || [];
    const clubs = view.clubs || {};
    const myTeam = match.myTeam;
    const mine = teams.find(team => Number(team.team) === myTeam) || { score: 0 };
    const other = teams.find(team => Number(team.team) !== myTeam) || { score: 0 };
    const won = match.winnerTeam === myTeam;
    const draw = match.winnerTeam == null;
    const club = teamLabel(myTeam, clubs);
    const rival = teamLabel(myTeam === 1 ? 2 : 1, clubs);
    const delta = myTeam === 1 ? Number(match.team1Delta || 0) : Number(match.team2Delta || 0);
    const label = draw ? 'DRAW / 平局' : won ? 'VICTORY / 胜利' : 'DEFEAT / 惜败';
    const title = draw ? '五五开，再来一局。' : won ? '五个人，一起赢。' : '差一点，下一把。';
    if (!els.resultInner) return;
    els.resultInner.innerHTML = '<div class="team5-result-label">' + label + '</div><h1>' + title + '</h1>'
      + '<p>' + esc(club.name) + ' vs ' + esc(rival.name) + ' · ' + esc(String(match.language || '').toUpperCase()) + ' · 五题冲刺</p>'
      + '<div class="team5-result-scores"><div class="team5-result-score' + (won ? ' win' : '') + '"><b>' + Number(mine.score || 0) + '</b><span>' + esc(club.name) + '</span></div>'
      + '<div class="team5-result-vs">VS</div>'
      + '<div class="team5-result-score b' + (!won && !draw ? ' win' : '') + '"><b>' + Number(other.score || 0) + '</b><span>' + esc(rival.name) + '</span></div></div>'
      + '<p class="team5-result-delta">战队积分 ' + (delta >= 0 ? '+' : '') + delta + ' · 赛季积分已结算</p>'
      + renderReview(view)
      + '<div class="team5-result-actions"><button class="btn btn-primary" id="team5BackLobby" type="button">回到 5V5 大厅</button><button class="btn btn-ghost" id="team5OpenChannelResult" type="button">战队频道</button><a class="btn btn-text" href="./team.html">查看战队</a></div>';
    showView('result');
    const back = $('#team5BackLobby');
    if (back) back.addEventListener('click', async () => { await refreshTeam(); });
    const channel = $('#team5OpenChannelResult');
    if (channel) channel.addEventListener('click', openChannel);
  }
  function renderReview(view) {
    if (!Array.isArray(view.review) || !view.review.length) return '';
    return '<div class="team5-review">' + view.review.map((row, index) => {
      return '<div class="team5-review-row' + (row.correct ? '' : ' bad') + '"><b>' + (index + 1) + '</b><div><span>' + (row.correct ? '答对' : '答错') + '</span><em>正确答案：' + esc(row.answerText || '') + (row.explain ? ' · ' + esc(row.explain) : '') + '</em></div></div>';
    }).join('') + '</div>';
  }

  async function exitMatch() {
    if (!state.match) { showView('lobby'); return; }
    if (state.match.status === 'playing' && !state.submitted) {
      if (!window.confirm('现在退出会按弃权结算，确定退出？')) return;
      try { await API.team5Forfeit(state.match.id); } catch (_) {}
    }
    stopPoll('matchPoll');
    stopClock();
    if (window.FocusGuard) window.FocusGuard.stop({ clear: false });
    state.match = null;
    state.view = null;
    state.submitted = false;
    await refreshTeam();
  }
  function openChannel() {
    if (window.TeamChannel && typeof window.TeamChannel.open === 'function') window.TeamChannel.open();
    else toast('战队频道正在加载，请稍后。', true);
  }
  async function loadTactics() {
    if (!els.tacticsLog) return;
    try {
      const data = await API.teamChannel(0, 6);
      const messages = Array.isArray(data.messages) ? data.messages.slice(-6) : [];
      if (!messages.length) {
        els.tacticsLog.innerHTML = '<div class="team5-tactics-empty">频道还很安静。开局前先定一下谁负责哪一题。</div>';
        return;
      }
      els.tacticsLog.innerHTML = messages.map((message) => {
        const sender = message.sender || {};
        const text = message.kind === 'image' ? '[图片]' : String(message.text || '').slice(0, 80);
        return '<div class="tac-line"><b>' + esc(nameOf(sender)) + '</b>' + esc(text) + '</div>';
      }).join('');
    } catch (_) {}
  }

  function bind() {
    if (els.startBtn) els.startBtn.addEventListener('click', startQueue);
    if (els.cancelBtn) els.cancelBtn.addEventListener('click', cancelQueue);
    if (els.fillBtn) els.fillBtn.addEventListener('click', fillQueue);
    if (els.questionNav) els.questionNav.addEventListener('click', (event) => {
      const dot = event.target.closest('[data-q]');
      if (!dot) return;
      state.index = Number(dot.dataset.q);
      renderQuestion();
    });
    if (els.options) els.options.addEventListener('click', (event) => {
      const option = event.target.closest('[data-choice]');
      if (option) choose(Number(option.dataset.choice));
    });
    if (els.prevBtn) els.prevBtn.addEventListener('click', () => go(-1));
    if (els.nextBtn) els.nextBtn.addEventListener('click', () => go(1));
    if (els.submitBtn) els.submitBtn.addEventListener('click', () => submitAnswers(false));
    const exit = $('#team5ExitBtn');
    if (exit) exit.addEventListener('click', exitMatch);
    ['team5OpenChannel', 'team5TacticsBtn', 'team5TacticsOpenBtn'].forEach((id) => {
      const button = document.getElementById(id);
      if (button) button.addEventListener('click', openChannel);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { stopPoll('queuePoll'); }
      else if (state.ticketId) startQueuePoll();
    });
  }

  bind();
  boot();
})();
