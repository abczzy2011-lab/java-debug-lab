/* ============================================================
   ARENA · 极光竞技场  z160
   页面状态机 / 匹配 / 答题 / 输出实现 / 结算
   ============================================================ */
(function () {
  'use strict';
  const D = window.ArenaData;
  const API = window.ArenaAPI;
  const FG = window.FocusGuard;
  if (!D || !API) { console.error('Arena modules missing'); return; }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const num = (n, fallback = 0) => { const v = Number(n); return Number.isFinite(v) ? v : fallback; };
  const pad2 = (n) => String(n).padStart(2, '0');
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const AUTH_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const AUTH_USERNAME_RE = /^[A-Za-z0-9_\u4e00-\u9fa5]{3,20}$/;
  const humanRun = (task) => (window.HumanCheck && typeof window.HumanCheck.run === 'function')
    ? window.HumanCheck.run(task) : task();

  const DEFAULT_SEASON = { id: 'aurora', index: 1, nameZh: '极光', nameEn: '极光' };
  const RANKS = [
    { name: '青铜', en: 'BRONZE', min: 0, color: '#b08d6a' },
    { name: '白银', en: 'SILVER', min: 800, color: '#c8d2db' },
    { name: '黄金', en: 'GOLD', min: 1000, color: '#e9c98b' },
    { name: '铂金', en: 'PLATINUM', min: 1200, color: '#8df9e4' },
    { name: '钻石', en: 'DIAMOND', min: 1400, color: '#9fb7ff' },
    { name: '星耀', en: 'ASCENDANT', min: 1600, color: '#c4a7ff' },
    { name: '极光', en: 'MAX', min: 1800, color: '#b8ff7a' }
  ];

  let antiCheatPending = null;
  // 转账失败/响应丢失时复用同一个 requestId 和一次性意图，避免用户手动重试造成二次转账。
  let pendingTransfer = null;

  const state = {
    view: 'home',
    user: null,
    season: DEFAULT_SEASON,
    leaderboard: [],
    boardStats: { players: 0, matches: 0, avgRating: 1000 },
    boardMeta: { updated: 0, myRank: null },
    boardLoaded: false,
    authMode: 'login',
    authTrigger: null,
    matchTrigger: null,
    pendingMatch: null,
    edit: { avatar: 'aurora-1', avatarImage: '', card: 'aurora', cardImage: '' },
    matchSetup: { language: 'java', mode: 'quiz', quizType: 'mixed', opponent: 'human', difficulty: 'standard' },
    queue: { ticketId: null, timer: null, poll: null, started: 0, seconds: 0, autoBotAt: 0, cancelled: false },
    match: null,
    game: null,
    serverOnline: null,
    soundAudio: null,
    killTimer: null,
    pendingPurchase: null,
    transferInboxFor: '',
    transferInboxLoading: false,
    toastCount: 0,
    admin: { data: null, loading: false, query: '', filter: 'all', metrics: null }
  };

  /* ---------------- 基础渲染 ---------------- */
  function rankOf(rating) {
    const r = num(rating, 1000);
    let cur = RANKS[0], next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (r >= RANKS[i].min) cur = RANKS[i];
      if (r < RANKS[i].min) { next = RANKS[i]; break; }
    }
    return { current: cur, next, rating: r };
  }
  function rankName(rating) {
    const r = rankOf(rating);
    return r.current.name + ' ' + r.current.en;
  }
  function seasonLabel(s) {
    s = s || DEFAULT_SEASON;
    return 'S' + num(s.index, 1) + ' · 「' + (s.nameZh || '极光') + '」';
  }
  function seasonName(s) {
    s = s || DEFAULT_SEASON;
    return '「' + (s.nameZh || '极光') + '」';
  }
  function avatarOf(u) { return D.avatarPath(u && u.avatar, u && (u.avatarImage || u.avatar_image)); }
  function cardOf(u) { return D.cardImage(u) ? 'card-custom' : 'card-' + (D.CARDS.some(c => c.id === (u && u.card)) ? u.card : 'aurora'); }
  function applyCardImage(el, u) {
    const bg = el && el.querySelector('.id-bg');
    if (!bg) return;
    const image = D.cardImage(u);
    bg.style.backgroundImage = image ? 'url("' + image + '")' : '';
    bg.style.backgroundSize = image ? 'cover' : '';
    bg.style.backgroundPosition = image ? 'center' : '';
  }
  function soundOf(u) { return D.soundPack(u && u.soundPack); }
  function equippedSoundId() {
    const id = state.user ? soundOf(state.user).id : 'default';
    if (window.ArenaEconomy && window.ArenaEconomy.state.loaded && !window.ArenaEconomy.isOwned(id)) return 'default';
    return id;
  }
  function userDisplay(u) { return (u && (u.nickname || u.username)) || '未登录'; }

  function normUser(raw) {
    if (!raw) return null;
    const u = raw.user || raw;
    return {
      id: u.id || u.userId || u.user_id || '',
      username: u.username || '',
      nickname: u.nickname || u.username || 'Player',
      tagline: u.tagline || '',
      avatar: u.avatar || 'aurora-1',
      avatarImage: u.avatarImage || u.avatar_image || '',
      card: u.card || 'aurora',
      cardImage: u.cardImage || u.card_image || '',
      soundPack: u.soundPack || u.sound_pack || 'default',
      rating: num(u.rating, 1000),
      seasonPoints: num(u.seasonPoints != null ? u.seasonPoints : u.season_points, 0),
      wins: num(u.wins, 0),
      losses: num(u.losses, 0),
      streak: num(u.streak, 0),
      bestStreak: num(u.bestStreak != null ? u.bestStreak : u.best_streak, 0),
      matches: num(u.matches, 0),
      isAdmin: Boolean(u.isAdmin === true || Number(u.isAdmin != null ? u.isAdmin : u.is_admin) === 1),
      bannedUntil: num(u.bannedUntil != null ? u.bannedUntil : u.banned_until, 0),
      bannedReason: String(u.bannedReason != null ? u.bannedReason : (u.banned_reason || '')),
      bannedAt: num(u.bannedAt != null ? u.bannedAt : u.banned_at, 0)
    };
  }
  const PROFILE_CACHE_KEY = 'arena_profile_v1';
  function readCachedUser() {
    try {
      const raw = window.localStorage.getItem(PROFILE_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.id === 'preview-user' || parsed.username === 'preview')) return null;
      return parsed ? normUser(parsed) : null;
    } catch (err) { return null; }
  }
  function writeCachedUser(u) {
    try {
      if (u) window.localStorage.setItem(PROFILE_CACHE_KEY, JSON.stringify(u));
      else window.localStorage.removeItem(PROFILE_CACHE_KEY);
    } catch (err) {}
  }
  function normSeason(raw) {
    if (!raw) return { ...DEFAULT_SEASON };
    const s = raw.season || raw;
    return {
      id: s.id || 'aurora',
      index: num(s.index, 1),
      nameZh: s.nameZh || s.name_zh || '极光',
      nameEn: s.nameEn || s.name_en || '极光',
      startsAt: s.startsAt || s.starts_at || null,
      endsAt: s.endsAt || s.ends_at || null
    };
  }
  function unwrapMatch(raw) {
    if (!raw) return null;
    const m = raw.match || raw.data || raw;
    if (!m || !m.id) return null;
    return m;
  }

  function toast(message, type = '') {
    const root = $('#toast-root');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;
    root.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 240); }, 3600);
  }
  function haptic(pattern) {
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (e) {}
  }
  function showError(el, msg) {
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('show', !!msg);
  }

  function newTransferRequestId() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    } catch (e) {}
    return 'tr' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function updateTransferNoteCount() {
    const input = $('#transferNote');
    const count = $('#transferNoteCount');
    if (!input || !count) return;
    count.textContent = String(input.value || '').length + ' / 200';
  }

  function updateTransferE2EHint() {
    const hint = $('#transferE2EHint');
    if (!hint) return;
    if (!window.ArenaE2E) {
      hint.textContent = '当前页面没有加载端到端加密模块，只能转账，不能附加留言。';
      return;
    }
    if (!window.crypto || !window.crypto.subtle) {
      hint.textContent = '当前浏览器不支持 Web Crypto，无法使用端到端加密附言。';
      return;
    }
    const status = window.ArenaE2E.status();
    if (!status.ready) {
      hint.textContent = '正在准备本设备私钥；私钥只在浏览器本地保存，不会上传。';
    } else if (!status.registered) {
      hint.textContent = '本设备私钥已生成，公钥还在同步；对方已启用密钥后即可附加留言。';
    } else {
      hint.textContent = '本设备端到端密钥已就绪：附言在浏览器内加密，服务端只保存密文。';
    }
  }

  function transferTime(value) {
    const date = value ? new Date(value) : null;
    if (!date || isNaN(date)) return '';
    return (date.getMonth() + 1) + '月' + date.getDate() + '日 '
      + String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
  }

  async function loadTransferInbox(force) {
    const box = $('#transferInbox');
    const list = $('#transferInboxList');
    const hint = $('#transferInboxHint');
    if (!box || !list) return;
    if (!state.user) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    if (state.transferInboxLoading && !force) return;
    state.transferInboxLoading = true;
    list.innerHTML = '<div class="transfer-inbox-empty">正在读取密文并解密…</div>';
    if (hint) hint.textContent = '正在准备本设备私钥…';
    try {
      if (!window.ArenaE2E) throw new Error('端到端加密模块未加载');
      await window.ArenaE2E.ensureIdentity();
      const data = await window.ArenaAPI.transfersInbox(8);
      const items = data && Array.isArray(data.items) ? data.items : [];
      if (!items.length) {
        list.innerHTML = '<div class="transfer-inbox-empty">还没有收到加密附言。对方转账时填写留言，就会出现在这里。</div>';
      } else {
        const decrypted = await Promise.all(items.map(async (item) => {
          let plain = '';
          let error = '';
          try {
            plain = await window.ArenaE2E.decryptNote(item);
          } catch (err) {
            error = '这台设备没有对应的私钥，或附言已损坏。';
          }
          return { item, plain, error };
        }));
        list.innerHTML = decrypted.map(({ item, plain, error }) => {
          const sender = item.senderNickname || item.senderUsername || '匿名玩家';
          const when = transferTime(item.createdAt);
          return '<div class="transfer-message">'
            + '<div class="transfer-message-top"><b>' + esc(sender) + '</b>'
            + '<span>+ ' + Number(item.amount || 0).toLocaleString('zh-CN') + ' 爪哇币</span>'
            + '<small>' + esc(when) + '</small></div>'
            + '<p>' + (plain ? esc(plain) : '<span class="transfer-message-error">' + esc(error) + '</span>') + '</p>'
            + '</div>';
        }).join('');
      }
      const status = window.ArenaE2E.status();
      if (hint) {
        hint.textContent = status.registered
          ? '本设备私钥已就绪。附言只在浏览器内解密，服务端没有明文。'
          : '本设备私钥已生成，但公钥尚未同步；请确认网络后刷新。';
      }
    } catch (err) {
      list.innerHTML = '<div class="transfer-inbox-empty">附言读取失败：' + esc(err && err.message ? err.message : '请稍后重试。') + '</div>';
      if (hint) hint.textContent = '密钥或网络暂时不可用；转账本身不受影响，但暂时读不了加密附言。';
    } finally {
      state.transferInboxLoading = false;
      updateTransferE2EHint();
    }
  }

  async function transferCoins() {
    if (!state.user || !window.ArenaAPI || !window.ArenaAPI.loggedIn) {
      toast('登录后才能转账。', 'error');
      return;
    }
    const toInput = $('#transferTo');
    const amountInput = $('#transferAmount');
    const noteInput = $('#transferNote');
    const btn = $('#transferBtn');
    const error = $('#transferError');
    const success = $('#transferSuccess');
    const to = String(toInput ? toInput.value : '').trim().replace(/^@+/, '');
    const amount = Number(amountInput ? amountInput.value : 0);
    const noteText = String(noteInput ? noteInput.value : '').trim();
    if (!to) {
      showError(error, '请输入对方的用户名或邮箱。');
      if (toInput) toInput.focus();
      return;
    }
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      showError(error, '转账数量必须是大于 0 的整数。');
      if (amountInput) amountInput.focus();
      return;
    }
    if (noteText.length > 200) {
      showError(error, '加密附言最多 200 个字符。');
      if (noteInput) noteInput.focus();
      return;
    }
    showError(error, '');
    if (success) success.classList.remove('show');

    // 失败重试复用同一个 requestId 与意图：即使上一次响应丢了，也只会 already 成功，不会二次扣款。
    const toKey = to.toLowerCase();
    const reuse = pendingTransfer && pendingTransfer.toKey === toKey
      && pendingTransfer.amount === amount
      && String(pendingTransfer.noteText || '') === noteText;
    const requestId = reuse ? pendingTransfer.requestId : newTransferRequestId();
    let intentId = reuse ? pendingTransfer.intentId : '';
    let preparedTo = reuse ? pendingTransfer.toUsername : '';
    let noteHash = reuse ? pendingTransfer.noteHash : '';
    if (btn) { btn.disabled = true; btn.textContent = reuse ? '转账中…' : '准备转账…'; }
    try {
      if (!intentId) {
        let encryptedNote = null;
        if (noteText) {
          if (!window.ArenaE2E) throw new Error('端到端加密模块未加载');
          const recipientKey = await window.ArenaAPI.transferKey(to);
          if (!recipientKey || !recipientKey.publicKey || !recipientKey.id) {
            throw new Error('对方还没有可用的加密公钥，无法附加留言。');
          }
          const encrypted = await window.ArenaE2E.encryptNote(noteText, {
            publicKey: recipientKey.publicKey,
            keyId: recipientKey.keyId,
            alg: recipientKey.alg,
          }, {
            senderId: state.user.id,
            recipientId: recipientKey.id,
            amount,
            requestId,
          });
          encryptedNote = encrypted.envelope;
          noteHash = await window.ArenaE2E.envelopeHash(encryptedNote);
        }
        const prepared = await window.ArenaAPI.economyTransferPrepare(to, amount, requestId, encryptedNote);
        if (!prepared || !prepared.intent) throw new Error('服务器未签发转账意图。');
        if (String(prepared.requestId || '') !== requestId || Number(prepared.amount) !== amount) {
          throw new Error('转账意图校验失败，请重试。');
        }
        if (noteText && (!prepared.hasNote || String(prepared.noteHash || '') !== noteHash)) {
          throw new Error('附言完整性校验失败，已取消。');
        }
        preparedTo = String((prepared.to && prepared.to.username) || '').trim();
        if (!preparedTo) throw new Error('服务器未返回收款账号，已取消。');
        intentId = String(prepared.intent);
        pendingTransfer = {
          toKey, amount, requestId, intentId, toUsername: preparedTo,
          noteText, noteHash, hasNote: Boolean(noteText),
        };
      }
      if (!window.confirm('确认从自己的钱包转出 ' + amount.toLocaleString('zh-CN') + ' 爪哇币给 @' + preparedTo + '？'
          + (noteText ? '\n\n附言（端到端加密）：' + noteText : ''))) return;
      if (btn) btn.textContent = '转账中…';
      const data = await window.ArenaAPI.economyTransfer(to, amount, requestId, intentId);
      pendingTransfer = null;
      if (window.ArenaEconomy && window.ArenaEconomy.applyServerBalance) {
        window.ArenaEconomy.applyServerBalance(data.balance);
      }
      if (toInput) toInput.value = '';
      if (amountInput) amountInput.value = '';
      if (noteInput) noteInput.value = '';
      updateTransferNoteCount();
      if (success) {
        success.textContent = data.already
          ? '这笔转账请求已经处理过，不会重复扣款。'
          : '已转出 ' + amount.toLocaleString('zh-CN') + ' 爪哇币给 @' + (data.to && data.to.username ? data.to.username : preparedTo)
            + (data.hasNote ? '，加密附言已送达。' : '，余额已更新。');
        success.classList.add('show');
      }
      toast(data.already
        ? '这笔转账已经处理过，未重复扣款。'
        : '已转出 ' + amount.toLocaleString('zh-CN') + ' 爪哇币'
          + (data.hasNote ? ' · 加密附言已送达' : ' · 当前余额 ' + Number(data.balance || 0).toLocaleString('zh-CN')), 'gold');
    } catch (err) {
      const code = err && err.data && err.data.code;
      if ([
        'INTENT_REQUIRED', 'INTENT_INVALID', 'INTENT_USED', 'INTENT_MISMATCH', 'INTENT_EXPIRED', 'INTENT_CONFLICT',
        'E2E_KEY_NOT_SET', 'E2E_KEY_ROTATED', 'BAD_NOTE', 'NOTE_INTEGRITY',
      ].includes(code)) {
        pendingTransfer = null;
      }
      showError(error, err && err.message ? err.message : '转账失败，请稍后重试。');
      toast(err && err.message ? err.message : '转账失败，请稍后重试。', 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '确认转账'; }
      updateTransferE2EHint();
    }
  }

  /* ---------------- 视图与导航 ---------------- */
  function syncNav(name) {
    const nav = $('.top-nav');
    const navName = name === 'game' ? 'home' : name;
    $$('.nav-btn').forEach(b => {
      const active = b.dataset.view === navName;
      b.classList.toggle('active', active);
      if (active && b.dataset.view) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const active = nav && nav.querySelector('.nav-btn.active');
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth + 1) return;
    requestAnimationFrame(() => {
      const nr = nav.getBoundingClientRect();
      const br = active.getBoundingClientRect();
      // Keep a small breathing edge so the active pill never sits under the fade mask.
      if (br.left >= nr.left + 14 && br.right <= nr.right - 14) return;
      const left = nav.scrollLeft + (br.left - nr.left) - (nav.clientWidth - br.width) / 2;
      nav.scrollTo({
        left: Math.max(0, left),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
    });
  }
  function setView(name) {
    if (state.game && state.game.active && name !== 'game') {
      toast('对局进行中，先完成这一局或认输退出。', 'error');
      return;
    }
    if (!['home', 'profile', 'sounds', 'board', 'game'].includes(name)) name = 'home';
    state.view = name;
    document.body.classList.toggle('in-game', name === 'game');
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
    syncNav(name);
    try { history.replaceState(null, '', '#' + name); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'profile') renderProfile();
    if (name === 'board') loadLeaderboard(true);
    if (name === 'sounds') renderSounds();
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
  function openAuth(mode, pending) {
    state.authMode = mode === 'register' ? 'register' : 'login';
    state.pendingMatch = pending || null;
    // The normal entry uses the lightweight standalone login page.
    // The in-arena modal remains only for a match that is waiting on identity,
    // so the arena shell does not have to render the full terminal for every login.
    if (!pending) {
      const pageName = location.pathname.split('/').pop() || '';
      const targetPage = pageName === 'arena' ? 'arena' : 'arena.html';
      const target = targetPage + (state.view && state.view !== 'home' ? '#' + state.view : '#home');
      const api = new URLSearchParams(location.search).get('api') || localStorage.getItem('arena_api_base_v1');
      const loginUrl = 'login.html?next=' + encodeURIComponent(target)
        + (api ? '&api=' + encodeURIComponent(api) : '');
      location.href = loginUrl;
      return;
    }
    const modal = $('#authModal');
    if (!modal.classList.contains('open')) {
      const active = document.activeElement;
      state.authTrigger = active && active !== document.body ? active : null;
    }
    syncAuthTab();
    $('#authError').classList.remove('show');
    $('#authUsername').value = '';
    $('#authPassword').value = '';
    $('#authNickname').value = '';
    const out = $('#authOutput');
    if (out) out.innerHTML = '';
    $('#authForm').classList.remove('is-granted');
    $('.auth-terminal').classList.remove('is-granted');
    const last = $('#authLastLogin');
    if (last) {
      const d = new Date();
      last.textContent = 'Last login: ' + d.toLocaleString('en-US', { month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }) + ' on ttys001';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#authUsername').focus({ preventScroll: true }), 120);
  }
  function closeAuth() {
    const modal = $('#authModal');
    if (!modal) return;
    const wasOpen = modal.classList.contains('open');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!$('#matchModal').classList.contains('open')) document.body.classList.remove('no-scroll');
    if (!wasOpen) return;
    const trigger = state.authTrigger;
    state.authTrigger = null;
    setTimeout(() => {
      if (trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
        trigger.focus({ preventScroll: true });
        return;
      }
      const fallback = $('#userChip') || $('#loginBtn') || $('#registerBtn');
      if (fallback) fallback.focus({ preventScroll: true });
    }, 0);
  }
  function syncAuthTab() {
    const reg = state.authMode === 'register';
    $$('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.authTab === state.authMode));
    $('#authTitle').textContent = reg ? '创建极光身份' : '身份核验';
    $('#authSub').textContent = reg ? '使用邮箱创建极光身份；账号只用于竞技匹配与战绩。' : '输入邮箱与密码，验证极光身份；验证通过后进入竞技场。';
    $('#nicknameField').style.display = reg ? '' : 'none';
    const pwIndex = $('#authPasswordIndex');
    if (pwIndex) pwIndex.textContent = reg ? '03' : '02';
    $('#authSubmit').textContent = reg ? '创建并进入' : '验证并进入';
    $('#authCommand').textContent = reg ? 'auth register --email' : 'auth login --email';
    $('#authIdentityHint').textContent = reg ? '注册邮箱不会公开展示；昵称可稍后修改' : '用于登录的邮箱；老账号可直接输入用户名';
    $('#authPassword').setAttribute('autocomplete', reg ? 'new-password' : 'current-password');
    $('#authSwitch').innerHTML = reg
      ? '已经有账号？<button type="button" data-auth-tab="login">直接登录</button>'
      : '还没有账号？<button type="button" data-auth-tab="register">用邮箱 + 密码注册</button>';
    $('#authError').classList.remove('show');
  }

  async function submitAuth(e) {
    e.preventDefault();
    const identity = $('#authUsername').value.trim();
    const password = $('#authPassword').value;
    let nickname = $('#authNickname').value.trim();
    const isEmail = AUTH_EMAIL_RE.test(identity);
    const isLegacyUsername = AUTH_USERNAME_RE.test(identity);
    if (!isEmail && !isLegacyUsername) {
      showError($('#authError'), '请输入有效邮箱，例如 you@example.com；老账号也可输入用户名。');
      $('#authUsername').focus();
      return;
    }
    if (state.authMode === 'register' && !isEmail) {
      showError($('#authError'), '注册请使用有效邮箱地址。');
      $('#authUsername').focus();
      return;
    }
    if (password.length < 6) {
      showError($('#authError'), '密码至少 6 位。');
      $('#authPassword').focus();
      return;
    }
    if (!nickname && isEmail) nickname = identity.split('@')[0].replace(/[^A-Za-z0-9_\u4e00-\u9fa5]/g, '').slice(0, 16);
    const btn = $('#authSubmit');
    btn.disabled = true;
    const old = btn.textContent;
    btn.innerHTML = '<span class="spin"></span> 连接中…';
    try {
      const data = state.authMode === 'register'
        ? await API.register(identity, password, nickname)
        : await API.login(identity, password);
      if (!data || !data.token) throw new Error('服务器没有返回登录凭证');
      API.setToken(data.token);
      state.user = normUser(data.user || data);
      if (window.ArenaE2E) window.ArenaE2E.setUser(state.user);
      if (window.ArenaEconomy) window.ArenaEconomy.bindUser(state.user);
      state.admin.data = null;
      state.season = normSeason(data.season || state.season);
      const grantText = state.authMode === 'register' ? 'ACCOUNT CREATED' : 'ACCESS GRANTED';
      const output = $('#authOutput');
      if (output) {
        output.innerHTML = '';
        const line = document.createElement('div');
        line.className = 'term-output-line ok';
        line.textContent = grantText + ' // ' + (state.user.nickname || identity);
        output.appendChild(line);
      }
      const command = $('#authCommand');
      if (command) command.textContent = 'auth --session established';
      $('#authError').classList.remove('show');
      $('.auth-terminal').classList.add('is-granted');
      btn.textContent = '✓ ' + grantText;
      await sleep(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 480);
      closeAuth();
      renderAll();
      loadLeaderboard(true);
      const bannedUntil = num(state.user.bannedUntil, 0);
      if (bannedUntil === -1 || bannedUntil > Date.now()) {
        toast('这个账号已被封禁，竞技入口暂时锁定。打开个人主页可以查看封禁原因。', 'error');
      } else {
        toast(state.authMode === 'register' ? '账号创建成功，欢迎进入极光赛季。' : '登录成功，竞技场已就绪。', 'gold');
      }
      const pending = state.pendingMatch;
      state.pendingMatch = null;
      if (pending) setTimeout(() => openMatch(pending.mode, pending.language, pending.quizType, pending.opponent), 260);
      else if (state.view === 'profile') renderProfile();
    } catch (err) {
      const output = $('#authOutput');
      if (output) {
        output.innerHTML = '';
        const line = document.createElement('div');
        line.className = 'term-output-line err';
        line.textContent = err.message || 'authentication failed';
        output.appendChild(line);
      }
      showError($('#authError'), err.message || '登录失败');
    } finally {
      btn.disabled = false;
      btn.textContent = old;
    }
  }

  async function loadMe(silent) {
    if (!API.loggedIn) { state.user = null; writeCachedUser(null); updateAuthUI(); return; }
    try {
      const data = await API.me();
      const nextUser = normUser(data.user || data);
      if (!state.user || !nextUser || state.user.id !== nextUser.id) state.admin.data = null;
      state.user = nextUser;
      writeCachedUser(nextUser);
      if (window.ArenaE2E) window.ArenaE2E.setUser(nextUser);
      if (data.season) state.season = normSeason(data.season);
      updateAuthUI();
      renderProfile();
    } catch (err) {
      if (err.status === 401) {
        API.clearToken();
        state.user = null;
        writeCachedUser(null);
        updateAuthUI();
        if (!silent) toast('登录已过期，请重新登录。', 'error');
      } else if (!silent) {
        toast(err.message || '读取账号信息失败', 'error');
      }
    }
  }

  async function logout() {
    if (state.game && state.game.active) {
      const paused = FG && FG.pause ? FG.pause() : false;
      if (!window.confirm('对局进行中，退出账号会同时认输本局；主动退出不计反作弊。确定退出？')) {
        if (paused && FG) FG.resume();
        return;
      }
      // 这里只确认一次； forfeitMatch 内部不再弹第二次确认。
      await forfeitMatch({ skipConfirm: true });
    }
    await API.logout();
    API.clearToken();
    writeCachedUser(null);
    state.user = null;
    state.admin.data = null;
    state.leaderboard = [];
    state.boardLoaded = false;
    state.transferInboxFor = '';
    if (window.ArenaE2E) window.ArenaE2E.setUser(null);
    if (window.ArenaEconomy) window.ArenaEconomy.bindUser(null);
    updateAuthUI();
    renderProfile();
    renderHomeYou();
    setView('home');
    loadLeaderboard(true);
    toast('已退出登录。游客仍可继续使用普通练习。');
  }

  function updateAuthUI() {
    const slot = $('#authSlot');
    if (!slot) return;
    if (state.user) {
      const r = rankOf(state.user.rating);
      slot.innerHTML = '<button class="user-chip" id="userChip" type="button" title="打开个人主页">'
        + '<img src="' + esc(avatarOf(state.user)) + '" alt="">'
        + '<b>' + esc(userDisplay(state.user)) + '</b>'
        + '<span class="rating">' + esc(r.rating) + '</span>'
        + '<span class="wallet-coin" data-coin-balance title="爪哇币余额"><img src="./assets/icons/javacoin.svg?v=20261204z219" alt=""><b data-coin-value>0</b></span>'
        + '</button>'
        + '<button class="btn btn-ghost btn-sm auth-exit" id="navLogoutBtn" type="button" title="退出登录">退出登录</button>';
      $('#userChip').addEventListener('click', () => setView('profile'));
      const navLogout = $('#navLogoutBtn');
      if (navLogout) navLogout.addEventListener('click', logout);
    } else if (API.loggedIn) {
      // 有凭证但 /api/me 还没返回：先显示验证中，避免闪一下“登录/注册”。
      slot.innerHTML = '<span class="auth-booting" role="status"><i></i>身份验证中…</span>';
    } else {
      slot.innerHTML = '<button class="btn btn-ghost btn-sm" id="loginBtn" type="button">登录</button>'
        + '<button class="btn btn-primary btn-sm" id="registerBtn" type="button">注册</button>';
      $('#loginBtn').addEventListener('click', () => openAuth('login'));
      $('#registerBtn').addEventListener('click', () => openAuth('register'));
    }
    if (window.ArenaEconomy) window.ArenaEconomy.render();
  }

  function renderSeason() {
    const label = seasonLabel(state.season);
    $('#seasonPillText').textContent = label;
    $('#heroSeason').textContent = 'SEASON ' + pad2(state.season.index) + ' · ' + (state.season.nameZh || '极光');
    $('#profileSeasonIndex').textContent = pad2(state.season.index);
    $('#profileSeasonName').textContent = seasonName(state.season);
    $('#boardHeroSub').textContent = seasonLabel(state.season) + ' · 实时评分 · 每赛季降两段';
    $('#homeBoardSub').textContent = 'S' + state.season.index + ' · ' + (state.season.nameZh || '极光') + ' · 实时排名 · 每赛季降两段';
    $('#seasonInfo').innerHTML = '<b style="color:var(--a-gold)">' + esc(seasonLabel(state.season)) + '</b><br>'
      + '<b style="color:var(--a-mint)">每赛季降两个段位：</b>新赛季首次结算时 rating 自动下降两档（最低停在青铜）；段位层级 青铜→白银→黄金→铂金→钻石→星耀→极光 与阈值保持不变。每个赛季独立记录赛季积分与赛季榜单。<br>'
      + '<b style="color:var(--a-cyan)">动态结算：</b>每局综合段位、对手强度、比分差、命中率/速度与连胜；段位越高，加分越少、扣分越重。<br>'
      + (state.season.startsAt ? '开始：' + esc(fmtDate(state.season.startsAt)) + '<br>' : '')
      + (state.season.endsAt ? '结束：' + esc(fmtDate(state.season.endsAt)) : '状态：进行中');
    renderBoardMeta();
  }
  function fmtDate(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n)) return String(ts);
    const d = new Date(n < 1e12 ? n * 1000 : n);
    if (isNaN(d.getTime())) return String(ts);
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }

  /* ---------------- 首页 ---------------- */
  function renderHomeLangs() {
    const box = $('#homeLangs');
    box.innerHTML = D.LANGUAGES.map(l =>
      '<button class="lang-tile" data-lang="' + l.id + '" type="button" style="--tile-color:' + l.color + '">'
      + '<img src="' + l.icon + '" alt=""><b>' + l.name + '</b><small>' + esc(l.en) + '</small></button>'
    ).join('');
  }
  function renderHomeYou() {
    const box = $('#homeYouInner');
    if (!box) return;
    if (state.user) {
      const u = state.user, r = rankOf(u.rating), total = u.wins + u.losses;
      box.innerHTML = '<div class="you-head"><img src="' + esc(avatarOf(u)) + '" alt=""><div><h3>' + esc(userDisplay(u)) + '</h3><p>@' + esc(u.username) + ' · ' + esc(rankName(u.rating)) + '</p></div>'
        + '<div class="you-rank"><b>' + esc(r.current.name) + '</b><small>' + esc(r.current.en) + ' · 每赛季降两段</small></div></div>'
        + '<div class="you-stats"><div class="you-stat"><b>' + r.rating + '</b><span>RATING</span></div>'
        + '<div class="you-stat"><b style="color:var(--a-gold)">' + u.seasonPoints + '</b><span>SEASON PTS</span></div>'
        + '<div class="you-stat"><b>' + u.wins + '</b><span>WINS</span></div>'
        + '<div class="you-stat"><b>' + (total ? Math.round(u.wins / total * 100) : 0) + '%</b><span>WIN RATE</span></div></div>'
        + '<button class="btn btn-primary btn-md" id="homePlayBtn" type="button">继续匹配 <span class="arw">→</span></button>';
      $('#homePlayBtn').addEventListener('click', () => openMatch('quiz'));
    } else {
      box.innerHTML = '<div class="you-head"><img src="./assets/img/arena/avatars/aurora-1.svg" alt=""><div><h3>游客模式</h3><p>普通练习可用 · 竞技匹配需要账号</p></div>'
        + '<div class="you-rank"><b>GUEST</b><small>未登录</small></div></div>'
        + '<div class="you-stats"><div class="you-stat"><b>4</b><span>LANGUAGES</span></div><div class="you-stat"><b>2</b><span>MODES</span></div><div class="you-stat"><b>∞</b><span>PRACTICE</span></div><div class="you-stat"><b>0</b><span>RANKED</span></div></div>'
        + '<div class="you-actions"><button class="btn btn-primary btn-md" data-auth="register" type="button">注册并参赛</button><button class="btn btn-ghost btn-md" data-auth="login" type="button">登录</button></div>';
    }
  }
  function renderHomeSounds() {
    const box = $('#homeSounds');
    if (!box) return;
    const eq = equippedSoundId();
    const eco = window.ArenaEconomy;
    box.innerHTML = D.SOUND_PACKS.slice(0, 3).map(p => {
      const owned = eco ? eco.isOwned(p.id) : p.id === 'default';
      return '<button class="sound-mini-card ' + (p.id === eq ? 'selected' : '') + (owned ? '' : ' locked') + '" data-view="sounds" type="button">'
        + '<img src="assets/img/arena/kills/' + p.id + '.png" alt="' + esc(p.name) + '">'
        + (owned ? '<div class="eq"><i></i><i></i><i></i></div>' : '<span class="sm-price"><img src="./assets/icons/javacoin.svg?v=20261204z219" alt="">4,000</span>')
        + '<div class="sm-name">' + esc(p.name) + '<span>' + (owned ? esc(p.en) : '未解锁') + '</span></div></button>';
    }).join('');
  }
  function boardRows(list, limit, compact) {
    if (!list || !list.length) return '<div class="board-empty home-board-empty"><b>虚位以待</b><br>成为第一位登上天梯的人。<button class="board-empty-link" data-view="board" type="button">查看天梯 →</button></div>';
    return list.slice(0, limit).map((u, i) => {
      const id = u.id || u.userId || '';
      const me = state.user && (id === state.user.id || u.username === state.user.username);
      const r = rankOf(u.rating);
      return '<div class="board-row ' + (me ? 'me' : '') + '">'
        + '<span class="board-rank">' + pad2(i + 1) + '</span>'
        + '<img class="board-ava" src="' + esc(D.avatarPath(u.avatar, u.avatarImage)) + '" alt="">'
        + '<div class="board-name">' + esc(u.nickname || u.username || 'Player') + '<small>' + esc(r.current.name + ' · ' + (u.username ? '@' + u.username : '')) + '</small></div>'
        + (compact ? '' : '<span class="board-rating">' + num(u.rating, 1000) + '</span><span class="board-wins">' + num(u.wins, 0) + 'W</span>')
        + '<span class="board-pts">' + num(u.seasonPoints != null ? u.seasonPoints : u.season_points, 0) + '</span></div>';
    }).join('');
  }
  function renderHomeBoard() {
    const box = $('#homeBoard');
    if (!box) return;
    if (!state.boardLoaded) { box.innerHTML = '<div class="loading"><span class="spin"></span>加载赛季排行</div>'; return; }
    box.innerHTML = boardRows(state.leaderboard, 5, true);
  }
  function renderHome() {
    renderHomeLangs();
    renderHomeYou();
    renderHomeSounds();
    renderHomeBoard();
    if (state.user) $('#heroRank').textContent = rankName(state.user.rating);
    else $('#heroRank').textContent = '未定级';
  }

  /* ---------------- 排行榜 ---------------- */
  async function loadLeaderboard(force) {
    if (state.boardLoaded && !force) { renderBoard(); return; }
    try {
      const data = await API.leaderboard(20);
      const list = data.rows || data.leaderboard || data.users || data.data || (Array.isArray(data) ? data : []);
      const stats = data.stats || {};
      state.leaderboard = Array.isArray(list) ? list.map((u, i) => ({
        rank: num(u.rank, i + 1),
        id: u.id || u.userId || '',
        username: u.username || '',
        nickname: u.nickname || u.username || 'Player',
        tagline: u.tagline || '',
        avatar: u.avatar || 'aurora-1',
        rating: num(u.rating, 1000),
        wins: num(u.wins, 0),
        losses: num(u.losses, 0),
        streak: num(u.streak, 0),
        bestStreak: num(u.bestStreak != null ? u.bestStreak : u.best_streak, 0),
        seasonPoints: num(u.seasonPoints != null ? u.seasonPoints : u.season_points, 0)
      })) : [];
      state.boardStats = {
        players: num(stats.players, state.leaderboard.length),
        matches: num(stats.matches, 0),
        avgRating: num(stats.avgRating, 1000)
      };
      state.boardMeta = {
        updated: Date.now(),
        myRank: data.myRank != null ? num(data.myRank, null) : null
      };
      state.boardLoaded = true;
      renderBoard();
      renderHomeBoard();
    } catch (err) {
      state.boardLoaded = true;
      state.leaderboard = [];
      state.boardStats = { players: 0, matches: 0, avgRating: 1000 };
      state.boardMeta = { updated: Date.now(), myRank: null };
      renderBoard(err.message || '排行榜暂时不可用');
      renderHomeBoard();
    }
  }
  function boardTier(u) {
    return rankOf(u.rating).current;
  }
  function renderBoardStats() {
    const s = state.boardStats || {};
    const players = num(s.players, state.leaderboard.length);
    $('#statPlayers').textContent = players;
    $('#statMatches').textContent = num(s.matches, 0);
    $('#statAvg').textContent = players ? num(s.avgRating, 1000) : '—';
  }
  function renderBoardMeta() {
    const s = state.season || DEFAULT_SEASON;
    const start = s.startsAt ? fmtDate(s.startsAt) : '—';
    const end = s.endsAt ? fmtDate(s.endsAt) : '进行中';
    $('#boardSeasonIndex').textContent = 'S' + pad2(num(s.index, 1));
    $('#boardSeasonName').textContent = seasonName(s);
    $('#boardSeasonDates').textContent = start + ' — ' + end;
    $('#seasonCountdown').textContent = seasonRemaining();
    $('#boardUpdated').textContent = 'UPDATED ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  }
  function seasonRemaining() {
    const end = Number(state.season && state.season.endsAt);
    if (!Number.isFinite(end) || !end) return '进行中';
    const ms = end - Date.now();
    if (ms <= 0) return '已结束';
    const d = Math.floor(ms / 86400000);
    const h = Math.floor((ms % 86400000) / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    return d > 0 ? d + 'D ' + pad2(h) + 'H' : pad2(h) + 'H ' + pad2(m) + 'M';
  }
  function podiumCard(u, place) {
    const color = place === 1 ? '#e9c98b' : place === 2 ? '#cfd8df' : '#c9956e';
    const placeLabel = '0' + place;
    if (!u) {
      return '<div class="podium-card p' + place + ' empty" style="--podium:' + color + '">'
        + '<div class="podium-place">' + placeLabel + '</div>'
        + '<div class="podium-ava"><span>?</span></div>'
        + '<div class="podium-name">虚位以待</div>'
        + '<div class="podium-tag">WAITING FOR CHALLENGER</div>'
        + '<div class="podium-rating">—<small>RATING</small></div>'
        + '<div class="podium-meta"><span>— W</span><span>·</span><span>— PTS</span></div>'
        + '</div>';
    }
    const r = boardTier(u);
    const me = state.user && (u.id === state.user.id || u.username === state.user.username);
    return '<div class="podium-card p' + place + (me ? ' me' : '') + '" style="--podium:' + color + '">'
      + '<div class="podium-place">' + placeLabel + '</div>'
      + '<div class="podium-ava"><img src="' + esc(avatarOf(u)) + '" alt=""><b>' + placeLabel + '</b></div>'
      + '<div class="podium-name">' + esc(u.nickname) + (me ? '<em>YOU</em>' : '') + founderChip(u, 'sm') + '</div>'
      + '<div class="podium-tag">@' + esc(u.username) + ' · ' + esc(r.name + ' ' + r.en) + '</div>'
      + '<div class="podium-rating">' + u.rating + '<small>RATING</small></div>'
      + '<div class="podium-meta"><span>' + u.wins + ' W</span><span>·</span><span>' + u.seasonPoints + ' PTS</span></div>'
      + '</div>';
  }
  function renderPodium() {
    const box = $('#boardPodium');
    if (!box) return;
    const list = state.leaderboard || [];
    const slots = [list[1], list[0], list[2]];
    box.innerHTML = slots.map((u, i) => podiumCard(u, [2, 1, 3][i])).join('');
  }
  function founderChip(u, extra) {
    return window.ArenaFounder ? window.ArenaFounder.chip(u, extra) : '';
  }
  function boardRowsMarkup() {
    return state.leaderboard.map((u, i) => {
      const me = state.user && (u.id === state.user.id || u.username === state.user.username);
      const t = boardTier(u);
      const numRank = i + 1;
      return '<div class="board-row ' + (me ? 'me' : '') + '">'
        + '<span class="board-rank ' + (numRank <= 3 ? 'rank-' + numRank : '') + '">' + pad2(numRank) + '</span>'
        + '<div class="board-player"><img class="board-ava" src="' + esc(avatarOf(u)) + '" alt="">'
        + '<div class="board-name">' + esc(u.nickname) + (me ? '<em class="you-tag">YOU</em>' : '') + founderChip(u, 'sm')
        + '<small>@' + esc(u.username) + ' · ' + (u.streak ? u.streak + ' 连击' : '未连击') + '</small></div></div>'
        + '<span class="board-tier" style="--tier:' + t.color + '"><i></i>' + esc(t.name) + '<small>' + esc(t.en) + '</small></span>'
        + '<span class="board-rating">' + u.rating + '</span>'
        + '<span class="board-wins">' + u.wins + ' / ' + u.losses + '</span>'
        + '<span class="board-pts">' + u.seasonPoints + '</span></div>';
    }).join('');
  }
  function renderRankCard() {
    const u = state.user;
    const rating = u ? u.rating : 1000;
    const r = rankOf(rating);
    const fallbackPos = state.leaderboard.findIndex(x => u && (x.id === u.id || x.username === u.username));
    const pos = u ? (state.boardMeta.myRank || (fallbackPos >= 0 ? fallbackPos + 1 : null)) : null;
    const rankCard = document.querySelector('.rank-hero-card');
    if (rankCard) rankCard.classList.toggle('is-guest', !u);
    $('#rankBig').textContent = u ? r.current.name : '访客';
    $('#rankName').textContent = u
      ? (pos ? '天梯第 ' + pad2(pos) + ' 位 · ' + rankName(rating) : '暂未上榜 · ' + rankName(rating))
      : '登录后查看你的天梯位置';
    $('#rankPosition').textContent = u ? (pos ? '#' + pad2(pos) : '—') : '—';
    const cur = r.current.min;
    const next = r.next ? r.next.min : cur + 200;
    const pct = r.next ? clamp((rating - cur) / (next - cur) * 100, 0, 100) : 100;
    $('#rankBar').style.width = pct + '%';
    $('#rankCurrent').textContent = r.current.name + ' ' + cur;
    $('#rankNext').textContent = r.next ? r.next.name + ' ' + next : '极光 MAX';
    $('#rankTiers').innerHTML = RANKS.map(t => '<div class="rank-tier ' + (t.name === r.current.name ? 'active' : '') + '"><span class="rt-dot" style="background:' + t.color + '"></span><span>' + t.name + ' · ' + t.en + '</span><span class="rt-threshold">' + t.min + '</span></div>').join('');
  }
  function renderBoard(error) {
    const table = $('#leaderboardTable');
    if (!table) return;
    const podium = $('#boardPodium');
    const failed = Boolean(error);
    if (podium) {
      podium.style.display = failed ? 'none' : '';
      podium.setAttribute('aria-hidden', failed ? 'true' : 'false');
    }
    renderBoardMeta();
    if (failed) {
      ['statPlayers', 'statMatches', 'statAvg'].forEach(id => {
        const el = $('#' + id);
        if (el) el.textContent = '—';
      });
      const updated = $('#boardUpdated');
      if (updated) updated.textContent = '同步失败 · OFFLINE';
      table.innerHTML = '<div class="board-empty board-empty-rich" role="status" aria-live="polite"><div class="be-mark">!</div><b>排行榜暂时不可用</b><p>' + esc(error) + '</p><button class="btn btn-ghost btn-sm" id="retryBoardBtn" type="button">重试</button></div>';
      const b = $('#retryBoardBtn'); if (b) b.addEventListener('click', () => { state.boardLoaded = false; loadLeaderboard(true); });
      renderRankCard();
      return;
    }
    renderPodium();
    renderBoardStats();
    table.innerHTML = state.leaderboard.length ? boardRowsMarkup()
      : '<div class="board-empty board-empty-rich" role="status" aria-live="polite"><div class="be-mark">◈</div><b>赛季天梯虚位以待</b><p>首位完成定级的玩家会占据榜首。<br>注册后打一场 1V1，名字就会写进极光赛季。</p><button class="btn btn-primary btn-sm" data-auth="register" type="button">注册并抢占首位</button></div>';
    renderRankCard();
  }

  /* ---------------- 音效库 ---------------- */
  function renderSounds() {
    const grid = $('#soundGrid');
    if (!grid) return;
    const eq = equippedSoundId();
    const eco = window.ArenaEconomy;
    const ecoState = eco && eco.state ? eco.state : { balance: 0, allUnlocked: false, loaded: false };
    const owned = id => eco ? eco.isOwned(id) : id === 'default';
    const balance = Number(ecoState.balance || 0);
    const unlimited = Boolean(ecoState.unlimited);
    $('#soundEquippedName').textContent = D.soundPack(eq).name + ' ' + D.soundPack(eq).en;
    grid.innerHTML = D.SOUND_PACKS.map((p, index) => {
      const eager = index < 2;
      const loading = eager ? 'eager' : 'lazy';
      const on = p.id === eq;
      const has = owned(p.id);
      const price = p.id === 'default' ? 0 : (eco ? eco.packPrice(p.id) : 4000);
      const priceText = price ? price.toLocaleString('zh-CN') : '免费';
      const check = on
        ? '<span class="sp-check">✓ 已装备</span>'
        : has
          ? '<span class="sp-check owned">已解锁</span>'
          : '<span class="sp-check locked"><img src="./assets/icons/javacoin.svg?v=20261204z219" alt="">' + priceText + '</span>';
      const hint = on
        ? '当前装备 · 连续答对时自动播放'
        : has
          ? '已解锁 · 装备后永久使用'
          : (state.user
            ? '需要 ' + priceText + ' 爪哇币 · 当前 ' + balance.toLocaleString('zh-CN')
            : '登录后可用 100 初始爪哇币开始收集');
      const action = on
        ? '<button class="btn btn-ghost" data-equip="' + p.id + '" type="button">试听</button>'
        : has
          ? '<button class="btn btn-primary" data-equip="' + p.id + '" type="button">装备</button>'
          : '<button class="btn btn-buy" data-buy="' + p.id + '" data-buy-label="' + (state.user ? priceText + ' 爪哇币解锁' : '登录后解锁') + '" type="button">'
            + (state.user ? '<img src="./assets/icons/javacoin.svg?v=20261204z219" alt="">' + priceText + ' 解锁' : '登录后解锁') + '</button>';
      return '<div class="glass sound-pack ' + (on ? 'equipped' : '') + (has ? '' : ' locked') + '" style="--pack-color:' + p.color + '">'
        + '<div class="sp-head"><div class="sp-cover"><img src="assets/img/arena/kills/' + p.id + '.png" alt="" width="300" height="300" loading="' + loading + '" decoding="async"></div>'
        + '<div class="sp-title"><h3>' + esc(p.name) + '</h3><div class="sp-en">' + esc(p.en) + '</div><p>' + esc(p.desc) + '</p></div>'
        + check + '</div>'
        + '<div class="sp-kills">' + [1, 2, 3, 4, 5].map(n =>
          '<button class="kill-thumb" data-play-sound="' + p.id + '" data-sound-n="' + n + '" type="button" title="试听 ' + n + ' 连击杀">'
          + '<img src="' + D.killImage(p.id, n) + '" alt="' + esc(p.name) + ' ' + n + ' 杀" width="300" height="300" loading="' + loading + '" decoding="async">'
          + '<span class="kt-play">▶</span></button>').join('') + '</div>'
        + '<div class="sp-foot"><span class="sp-hint">' + hint + '</span>' + action + '</div></div>';
    }).join('');
  }
  function playKill(pack, streak) {
    const n = Math.max(1, Math.min(5, num(streak, 1)));
    const requested = D.soundPack(pack);
    const p = window.ArenaEconomy && window.ArenaEconomy.state.loaded && !window.ArenaEconomy.isOwned(requested.id)
      ? D.soundPack('default') : requested;
    try {
      if (state.soundAudio) { state.soundAudio.pause(); state.soundAudio.currentTime = 0; }
      const audio = new Audio(D.packAudio(p.id, n));
      audio.volume = 0.78;
      state.soundAudio = audio;
      audio.play().catch(() => {});
    } catch (e) {}
    const flash = $('#killFlash');
    if (!flash) return;
    const img = $('#kfImg'), count = $('#kfCount'), label = $('#kfPack');
    if (img) img.src = D.killImage(p.id, n);
    if (count) count.innerHTML = n + '<small>KILL</small>';
    if (label) label.textContent = p.en.toUpperCase() + ' · KILL ' + n + ' / 5';
    flash.classList.toggle('legend', n >= 5);
    flash.classList.add('show');
    if (state.killTimer) clearTimeout(state.killTimer);
    state.killTimer = setTimeout(() => { const f = $('#killFlash'); if (f) f.classList.remove('show'); }, 1120);
  }
  function previewSound(pack, n) {
    const p = D.soundPack(pack);
    if (state.soundAudio) { try { state.soundAudio.pause(); } catch (e) {} }
    const audio = new Audio(D.packAudio(p.id, n));
    audio.volume = 0.7;
    state.soundAudio = audio;
    audio.play().catch(() => toast('浏览器拦截了自动播放，请再点一次。', 'error'));
    toast('试听：' + p.name + ' · ' + Math.min(n, 5) + ' 连击杀', 'gold');
  }
  async function equipSound(pack) {
    if (!state.user) { toast('登录后才能保存音效装备。游客可以试听。', 'error'); openAuth('login'); return; }
    if (window.ArenaEconomy && !window.ArenaEconomy.isOwned(pack)) {
      toast('「' + D.soundPack(pack).name + '」还没有解锁，先去音效商城兑换。', 'error');
      setView('sounds');
      return;
    }
    const old = state.user.soundPack;
    state.user.soundPack = pack;
    renderSounds(); renderHomeSounds(); renderProfile();
    try {
      if (window.ArenaEconomy) await window.ArenaEconomy.equip(pack);
      else await API.patchProfile({ soundPack: pack });
      toast('已装备「' + D.soundPack(pack).name + '」击杀音效。', 'gold');
    } catch (err) {
      state.user.soundPack = old;
      if (window.ArenaEconomy) window.ArenaEconomy.state.equipped = old;
      renderSounds(); renderHomeSounds(); renderProfile();
      toast(err.message || '音效保存失败', 'error');
    }
  }

  async function buySound(pack, button) {
    if (!window.ArenaEconomy) { toast('爪哇币服务暂不可用。', 'error'); return; }
    if (!state.user) { openAuth('login'); return; }
    const eco = window.ArenaEconomy;
    const sound = D.soundPack(pack);
    if (eco.state.unlimited) { await equipSound(pack); return; }
    if (eco.isOwned(pack)) { await equipSound(pack); return; }
    if (!eco.state.loaded) await eco.load();
    const price = eco.packPrice(pack);
    if (Number(eco.state.balance || 0) < price) {
      toast('爪哇币不够：还差 ' + (price - Number(eco.state.balance || 0)).toLocaleString('zh-CN') + ' 枚。赢一局 +10，慢慢攒。', 'error');
      return;
    }
    if (state.pendingPurchase !== pack) {
      document.querySelectorAll('[data-buy]').forEach(other => {
        if (other === button) return;
        other.classList.remove('confirm');
        other.disabled = false;
        other.textContent = other.dataset.buyLabel || other.textContent;
      });
      state.pendingPurchase = pack;
      const original = button.dataset.buyLabel || button.textContent;
      button.dataset.buyOriginal = original;
      button.classList.add('confirm');
      button.textContent = '再点一次确认 · -' + price.toLocaleString('zh-CN');
      toast('确认购买「' + sound.name + '」？再点一次按钮扣除 ' + price.toLocaleString('zh-CN') + ' 爪哇币。', 'gold');
      return;
    }
    state.pendingPurchase = null;
    button.disabled = true;
    button.textContent = '正在解锁…';
    try {
      await eco.purchase(pack);
      await equipSound(pack);
      toast('已解锁「' + sound.name + '」并自动装备。', 'gold');
      renderSounds();
      if (state.view === 'sounds') window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      button.disabled = false;
      button.textContent = button.dataset.buyLabel || (price.toLocaleString('zh-CN') + ' 爪哇币解锁');
      toast(err.message || '解锁失败，请稍后重试。', 'error');
    }
  }

  /* ---------------- 个人主页 ---------------- */
  function renderProfile() {
    if (window.ArenaEconomy) window.ArenaEconomy.render();
    const guest = $('#profileGuest'), content = $('#profileContent');
    const refresh = $('#profileRefreshBtn');
    if (refresh) refresh.classList.toggle('hidden', !state.user);
    if (!state.user) {
      guest.classList.remove('hidden'); content.classList.add('hidden');
      const adminPanel = $('#adminPanel');
      if (adminPanel) adminPanel.classList.add('hidden');
      $('#banBanner')?.classList.add('hidden');
      $('#transferInbox')?.setAttribute('hidden', '');
      state.admin.data = null;
      return;
    }
    guest.classList.add('hidden'); content.classList.remove('hidden');
    const u = state.user, r = rankOf(u.rating);
    $('#profileAvatar').src = avatarOf(u);
    $('#profileName').textContent = u.nickname;
    const founderBadge = $('#profileFounderBadge');
    if (founderBadge) founderBadge.hidden = !(window.ArenaFounder && window.ArenaFounder.isFounder(u));
    $('#profileUsername').textContent = '@' + u.username;
    $('#profileTagline').textContent = u.tagline || '这个玩家还没有写下竞技宣言。';
    $('#profileRankBadge').textContent = rankName(u.rating);
    $('#profileSeasonBadge').textContent = 'S' + state.season.index + ' · 赛季';
    $('#profileSeasonBadge').title = '每赛季开始降两个段位；段位层级与阈值不变';
    $('#profileStreakBadge').textContent = u.streak + ' 连胜';
    $('#pRating').textContent = r.rating;
    $('#pPoints').textContent = u.seasonPoints;
    $('#pWins').textContent = u.wins;
    $('#pLosses').textContent = u.losses;
    $('#profileLevel').textContent = 'Lv.' + Math.max(1, Math.floor(r.rating / 100));
    const card = $('#identityCard');
    card.className = 'glass identity-card ' + cardOf(u);
    applyCardImage(card, u);
    $('#editNickname').value = u.nickname;
    $('#editTagline').value = u.tagline || '';
    state.edit.avatar = u.avatar || 'aurora-1';
    state.edit.avatarImage = u.avatarImage || '';
    state.edit.card = u.card || 'aurora';
    state.edit.cardImage = u.cardImage || '';
    renderAvatarPicker(); renderCardPicker();
    const sp = soundOf(u);
    $('#equippedSoundImg').src = 'assets/img/arena/kills/' + sp.id + '.png';
    $('#equippedSoundName').textContent = sp.name + ' ' + sp.en;
    renderBanBanner(u);
    const adminPanel = $('#adminPanel');
    if (adminPanel) adminPanel.classList.toggle('hidden', !u.isAdmin);
    if (u.isAdmin) {
      if (!state.admin.data) loadAdminOverview();
      else renderAdminPanel();
    }
    if (window.ArenaE2E) {
      window.ArenaE2E.setUser(u);
      if (state.transferInboxFor !== String(u.id)) {
        state.transferInboxFor = String(u.id);
        loadTransferInbox();
      }
    }
    loadHistory();
  }

  /* ---------------- 开发者控制台 ---------------- */
  const ADMIN_DURATIONS = [
    ['1h', '封禁 1 小时'], ['1d', '封禁 1 天'], ['3d', '封禁 3 天'],
    ['7d', '封禁 7 天'], ['30d', '封禁 30 天'], ['permanent', '永久封禁']
  ];

  function adminTime(ts) {
    const n = Number(ts);
    if (!Number.isFinite(n) || n <= 0) return '—';
    const d = new Date(n < 1e12 ? n * 1000 : n);
    if (isNaN(d.getTime())) return '—';
    return pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function adminBanLabel(u) {
    const until = num(u && u.bannedUntil, 0);
    if (until === -1) return '永久封禁';
    if (until > Date.now()) return '封禁至 ' + adminTime(until);
    return '';
  }
  function cheatFlagged(u) {
    const c = (u && u.cheat) || {};
    return num(c.penaltyMatches, 0) > 0 || num(c.events, 0) >= 3;
  }
  function adminCheatLabel(u) {
    const c = (u && u.cheat) || {};
    const max = num(c.maxStrike, 0);
    const events = num(c.events, 0);
    const penalties = num(c.penaltyMatches, 0);
    if (penalties > 0) return '已触发 · ' + penalties + ' 场';
    if (events >= 3) return '累计 ' + events + ' 次';
    if (max > 0) return max + '/3 · 观察中';
    return '—';
  }
  function adminRowsFiltered() {
    const data = state.admin.data;
    if (!data) return [];
    const q = String(state.admin.query || '').trim().toLowerCase();
    return (data.users || []).filter(u => {
      if (state.admin.filter === 'cheat' && !cheatFlagged(u)) return false;
      if (state.admin.filter === 'banned' && !u.banned) return false;
      if (!q) return true;
      return [u.username, u.nickname, u.id].join(' ').toLowerCase().includes(q);
    });
  }
  function adminControls(u) {
    if (!u || u.isAdmin) return '<span class="admin-mono">DEVELOPER · 不可封禁</span>';
    const id = esc(u.id);
    if (u.banned) {
      return '<div class="admin-ban-controls"><span class="admin-mono">' + esc(adminBanLabel(u)) + '</span><button class="btn btn-ghost btn-sm" data-admin-unban="' + id + '" type="button">解封</button></div>';
    }
    return '<div class="admin-ban-controls"><select data-admin-duration="' + id + '" aria-label="封禁时长">'
      + ADMIN_DURATIONS.map(([v, label]) => '<option value="' + v + '"' + (v === '7d' ? ' selected' : '') + '>' + label + '</option>').join('')
      + '</select><button class="btn btn-danger btn-sm" data-admin-ban="' + id + '" type="button">封禁</button></div>';
  }
  function adminBadges(u) {
    let out = '';
    if (u.isAdmin) out += '<span class="admin-badge admin">DEVELOPER</span>';
    if (u.banned) out += '<span class="admin-badge ban">封禁中</span>';
    if (cheatFlagged(u)) out += '<span class="admin-badge cheat">作弊 ≥3</span>';
    return out || '<span class="admin-badge ok">正常</span>';
  }

  function adminUserCard(u) {
    const c = u.cheat || {};
    return '<div class="admin-user-card">'
      + '<div class="admin-user-card-head"><img src="' + esc(avatarOf(u)) + '" alt="">'
      + '<div class="who"><b>@' + esc(u.username) + '</b><small>' + esc(u.nickname || '') + ' · ID ' + esc(String(u.id || '').slice(0, 10)) + '…</small></div>'
      + adminBadges(u) + '</div>'
      + '<div class="admin-user-card-grid">'
      + '<div><b>' + num(u.rating, 1000) + '</b><span>RATING</span></div>'
      + '<div><b>' + num(u.wins, 0) + ' / ' + num(u.losses, 0) + '</b><span>W / L</span></div>'
      + '<div><b class="' + (cheatFlagged(u) ? 'danger' : '') + '">' + esc(adminCheatLabel(u)) + '</b><span>作弊记录</span></div>'
      + '<div><b>' + num(c.events, 0) + '</b><span>次事件</span></div>'
      + '</div>'
      + adminControls(u)
      + '</div>';
  }
  function renderAdminPanel() {
    const data = state.admin.data;
    if (!data) return;
    const stats = data.stats || {};
    const diag = $('#adminDiag');
    if (diag) {
      const metric = state.admin.metrics;
      if (!metric) diag.textContent = 'OVERVIEW · 已读取';
      else if (metric.error) diag.textContent = 'OVERVIEW · 请求失败 · ' + metric.error;
      else diag.textContent = 'OVERVIEW · ' + metric.ms + 'ms · ' + num(stats.users, 0) + ' 账号 · ' + num(stats.cheatEvents, 0) + ' 事件 · ' + num(stats.penalties, 0) + ' 判罚';
    }
    const statsEl = $('#adminStats');
    if (statsEl) {
      statsEl.innerHTML = '<div class="admin-stat"><b>' + num(stats.users, 0) + '</b><span>注册账号</span></div>'
        + '<div class="admin-stat"><b>' + num(stats.flagged, 0) + '</b><span>作弊 ≥3</span></div>'
        + '<div class="admin-stat"><b>' + num(stats.banned, 0) + '</b><span>封禁中</span></div>';
    }
    const grantSel = $('#adminGrantUser');
    if (grantSel) {
      const prev = grantSel.value;
      const users = (data.users || []).slice().sort((a, b) => String(a.username || '').localeCompare(String(b.username || '')));
      grantSel.innerHTML = '<option value="">选择账号…</option>' + users.map(u => {
        const label = '@' + u.username + (u.nickname ? ' · ' + u.nickname : '') + (u.banned ? ' · 封禁中' : '');
        return '<option value="' + esc(u.id) + '">' + esc(label) + '</option>';
      }).join('');
      if (prev && users.some(u => String(u.id) === prev)) grantSel.value = prev;
    }
    const rows = adminRowsFiltered();
    const body = $('#adminUsersBody');
    if (body) {
      body.innerHTML = rows.length ? rows.map(u => {
        const c = u.cheat || {};
        return '<tr>'
          + '<td><div class="admin-user"><img src="' + esc(avatarOf(u)) + '" alt="">'
          + '<div><b>@' + esc(u.username) + (u.isAdmin ? '<span class="admin-self">DEV</span>' : '') + '</b>'
          + '<small>' + esc(u.nickname || '') + ' · ' + esc(adminTime(u.createdAt)) + '</small>'
          + '<small title="' + esc(u.id) + '">ID ' + esc(String(u.id || '').slice(0, 10)) + '…</small></div></div></td>'
          + '<td><div class="admin-record"><b>' + num(u.rating, 1000) + '</b><small>' + num(u.wins, 0) + ' W / ' + num(u.losses, 0) + ' L</small></div></td>'
          + '<td><div class="admin-record"><b class="' + (cheatFlagged(u) ? 'danger' : '') + '">' + esc(adminCheatLabel(u)) + '</b>'
          + '<small>' + num(c.events, 0) + ' 次事件 · ' + num(c.penaltyMatches, 0) + ' 场判罚</small>'
          + '<small>' + (c.lastAt ? '最后 ' + esc(adminTime(c.lastAt)) : '暂无记录') + '</small></div></td>'
          + '<td>' + adminBadges(u) + '</td>'
          + '<td>' + adminControls(u) + '</td>'
          + '</tr>';
      }).join('') : '<tr><td colspan="5" class="admin-empty">没有匹配的账号。</td></tr>';
    }
    const cards = $('#adminUserCards');
    if (cards) cards.innerHTML = rows.length ? rows.map(adminUserCard).join('') : '<div class="admin-empty">没有匹配的账号。</div>';
    const records = (data.cheatRecords || []).filter(u => {
      const q = String(state.admin.query || '').trim().toLowerCase();
      if (q && ![u.username, u.nickname, u.id].join(' ').toLowerCase().includes(q)) return false;
      if (state.admin.filter === 'banned' && !u.banned) return false;
      return true;
    });
    const list = $('#adminCheatList');
    const count = $('#adminCheatCount');
    if (count) count.textContent = records.length ? '共 ' + records.length + ' 个账号触发第 3 次 · 最新 ' + adminTime(records[0].cheat.lastAt) : '暂无触发判罚的账号。';
    if (list) {
      list.innerHTML = records.length ? records.map(u => {
        const c = u.cheat || {};
        const matches = (c.matches || []).filter(m => num(m.maxStrike, 0) >= 3).slice(0, 3);
        return '<div class="admin-cheat-card">'
          + '<div class="acc"><div><b>@' + esc(u.username) + '</b><small>' + esc(u.nickname || '') + ' · ' + esc(u.id) + '</small></div>'
          + '<span class="metric">' + num(c.maxStrike, 0) + '/3 · ' + num(c.penaltyMatches, 0) + ' 场</span></div>'
          + '<div class="matches">' + matches.map(m => '<div class="match"><span>' + esc(m.mode === 'team' ? '2V2' : '1V1') + ' · ' + esc(m.matchId) + '</span><span>' + num(m.maxStrike, 0) + '/3 · ' + esc(adminTime(m.lastAt)) + '</span></div>').join('') + '</div>'
          + adminControls(u)
          + '</div>';
      }).join('') : '<div class="admin-empty">暂无触发判罚的账号。</div>';
    }
  }
  async function adminGrantCoins() {
    if (!state.user || !state.user.isAdmin) return;
    const sel = $('#adminGrantUser');
    const input = $('#adminGrantAmount');
    const btn = $('#adminGrantBtn');
    const id = sel ? sel.value : '';
    const amount = Math.trunc(Number(input ? input.value : 0));
    if (!id) { toast('先选择要发放的账号', 'error'); return; }
    if (!Number.isFinite(amount) || amount <= 0) { toast('发放数量要是正整数', 'error'); if (input) input.focus(); return; }
    if (!Number.isSafeInteger(amount)) { toast('数量超出安全整数范围', 'error'); return; }
    const u = (state.admin.data && state.admin.data.users || []).find(x => String(x.id) === id);
    const name = u ? '@' + u.username : '该账号';
    if (!window.confirm('确认给 ' + name + ' 发放 ' + amount.toLocaleString('zh-CN') + ' 爪哇币？')) return;
    if (btn) { btn.disabled = true; btn.textContent = '发放中…'; }
    try {
      const r = await API.economyGrant(id, amount);
      toast('已发放 ' + amount + ' 爪哇币给 ' + name + ' · 当前余额 ' + num(r.balance, 0), 'gold');
      if (input) input.value = '';
      if (state.user && String(state.user.id) === id && window.ArenaEconomy && window.ArenaEconomy.load) {
        window.ArenaEconomy.load(true);
      }
    } catch (err) {
      toast(err.message || '发放失败', 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = '发放爪哇币'; }
    }
  }
  function loadAdminOverview(force = false) {
    if (!state.user || !state.user.isAdmin) return;
    if (state.admin.loading && !force) return;
    state.admin.loading = true;
    if (!state.admin.data) {
      const body = $('#adminUsersBody');
      if (body) body.innerHTML = '<tr><td colspan="5" class="admin-empty">正在读取账号与作弊记录…</td></tr>';
    }
    const started = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    API.adminOverview().then(data => {
      state.admin.loading = false;
      state.admin.data = data;
      state.admin.metrics = {
        ms: Math.round(((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()) - started),
        at: Date.now(),
        error: ''
      };
      renderAdminPanel();
    }).catch(err => {
      state.admin.loading = false;
      state.admin.metrics = {
        ms: Math.round(((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()) - started),
        at: Date.now(),
        error: String(err && err.message || '请求失败').slice(0, 40)
      };
      const diag = $('#adminDiag');
      if (diag) diag.textContent = 'OVERVIEW · 请求失败 · ' + state.admin.metrics.error;
      renderAdminPanel();
      toast(err.message || '开发者数据读取失败', 'error');
    });
  }
  async function adminBanUser(userId, trigger) {
    if (!state.user || !state.user.isAdmin) return;
    const id = String(userId || '');
    const scope = trigger && trigger.closest ? trigger.closest('.admin-ban-controls') : null;
    const select = (scope && scope.querySelector('select')) || document.querySelector('[data-admin-duration="' + id + '"]');
    const duration = select ? select.value : '7d';
    const reason = ($('#adminBanReason') && $('#adminBanReason').value.trim()) || '开发者手动封禁';
    const u = (state.admin.data && state.admin.data.users || []).find(x => x.id === id);
    if (!u) return;
    if (!window.confirm('确认封禁 @' + u.username + '？\n时长：' + (ADMIN_DURATIONS.find(d => d[0] === duration) || ['', duration])[1] + '\n原因：' + reason)) return;
    try {
      await API.adminBan(id, duration, reason);
      toast('已封禁 @' + u.username + ' · ' + (ADMIN_DURATIONS.find(d => d[0] === duration) || ['', duration])[1], 'gold');
      state.admin.data = null;
      loadAdminOverview(true);
    } catch (err) {
      toast(err.message || '封禁失败', 'error');
    }
  }
  async function adminUnbanUser(userId) {
    if (!state.user || !state.user.isAdmin) return false;
    const id = String(userId || '');
    const u = (state.admin.data && state.admin.data.users || []).find(x => x.id === id);
    if (!u) return false;
    if (!window.confirm('确认解封 @' + u.username + '？')) return false;
    try {
      await API.adminUnban(id);
      toast('已解封 @' + u.username, 'gold');
      state.admin.data = null;
      loadAdminOverview(true);
      return true;
    } catch (err) {
      toast(err.message || '解封失败', 'error');
      return false;
    }
  }
  function adminFindUser(term) {
    const q = String(term || '').trim().replace(/^@/, '').toLowerCase();
    if (!q) return null;
    return ((state.admin.data && state.admin.data.users) || []).find(u =>
      String(u.id || '') === String(term || '').trim()
      || String(u.username || '').toLowerCase() === q
      || String(u.nickname || '').toLowerCase() === q
    );
  }
  async function adminUnbanByInput() {
    if (!state.user || !state.user.isAdmin) return;
    const input = $('#adminUnbanTarget');
    const term = input ? input.value.trim() : '';
    if (!term) { toast('请输入要解封的用户名或 ID。', 'error'); return; }
    if (!state.admin.data) {
      loadAdminOverview(true);
      toast('账号列表还没加载好，请稍后再试。', 'error');
      return;
    }
    const u = adminFindUser(term);
    if (!u) { toast('没有找到账号：' + term, 'error'); return; }
    if (!u.banned) { toast('@' + u.username + ' 当前未被封禁。', 'info'); return; }
    const ok = await adminUnbanUser(u.id);
    if (ok && input) input.value = '';
  }
  function adminFindUserForDelete(term) {
    const raw = String(term || '').trim();
    const q = raw.replace(/^@/, '').toLowerCase();
    if (!q) return null;
    return ((state.admin.data && state.admin.data.users) || []).find(u =>
      String(u.id || '') === raw
      || String(u.username || '').toLowerCase() === q
    );
  }
  async function adminDeleteByInput() {
    if (!state.user || !state.user.isAdmin) return;
    const input = $('#adminDeleteTarget');
    const term = input ? input.value.trim() : '';
    if (!term) { toast('请输入要删除的完整用户名或用户 ID。', 'error'); return; }
    if (!state.admin.data) {
      loadAdminOverview(true);
      toast('账号列表还没加载好，请稍后再试。', 'error');
      return;
    }
    const u = adminFindUserForDelete(term);
    if (!u) { toast('没有找到账号：' + term, 'error'); return; }
    if (u.isAdmin) { toast('开发者账号不能删号。', 'error'); return; }
    const typed = window.prompt('删号不可恢复。请输入 @' + u.username + ' 以确认：', '');
    if (typed === null) return;
    const expected = ('@' + u.username).toLowerCase();
    const accepted = new Set([expected, expected + ' 确认', expected + '确认']);
    const normalized = typed.trim().replace(/\s+/g, ' ').toLowerCase();
    if (!accepted.has(normalized)) { toast('输入不匹配，已取消。应为 @' + u.username, 'error'); return; }
    const btn = $('#adminDeleteBtn');
    if (btn) btn.disabled = true;
    try {
      await API.adminDelete(u.id);
      toast('已删除 @' + u.username, 'gold');
      state.admin.data = null;
      loadAdminOverview(true);
      if (input) input.value = '';
    } catch (err) {
      toast(err.message || '删号失败', 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  }
  function banActive(u) {
    const until = num(u && u.bannedUntil, 0);
    return until === -1 || until > Date.now();
  }
  function renderBanBanner(u) {
    const el = $('#banBanner');
    const matchBtn = $('#profileMatchBtn');
    const active = banActive(u);
    if (matchBtn) {
      matchBtn.disabled = active;
      matchBtn.textContent = active ? '账号已封禁' : '打一局';
      matchBtn.title = active ? '封禁期间无法进入竞技匹配' : '';
    }
    if (!el) return;
    if (!active) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    const label = until === -1 ? '永久封禁' : '封禁至 ' + adminTime(until);
    el.classList.remove('hidden');
    el.innerHTML = '<b>竞技账号已被封禁</b> · ' + esc(label)
      + '<small>原因：' + esc((u && u.bannedReason) || '开发者手动封禁') + '。普通浏览仍可用，匹配、对局与 2V2 入口已被锁定。</small>';
  }

  function renderAvatarPicker() {
    const box = $('#avatarPicker'); if (!box) return;
    const custom = D.isImageData(state.edit.avatarImage, 160000);
    box.innerHTML = D.AVATARS.map(a => '<button class="avatar-opt ' + (!custom && a === state.edit.avatar ? 'selected' : '') + '" data-avatar="' + a + '" type="button" title="' + a + '"><img src="' + D.avatarPath(a) + '" alt=""></button>').join('');
    const preview = $('#avatarCustomPreview');
    if (preview) {
      preview.style.backgroundImage = custom ? 'url("' + state.edit.avatarImage + '")' : '';
      preview.classList.toggle('has-image', custom);
    }
    const hint = $('#avatarCustomHint');
    if (hint) hint.textContent = custom ? '已使用自定义头像 · 保存后同步到所有对局' : 'PNG / JPG / WebP，居中裁成方形';
    $('#avatarResetBtn')?.classList.toggle('hidden', !custom);
  }
  function renderCardPicker() {
    const box = $('#cardPicker'); if (!box) return;
    const custom = D.isImageData(state.edit.cardImage, 420000);
    box.innerHTML = D.CARDS.map(c => '<button class="card-opt c-' + c.id + ' ' + (!custom && c.id === state.edit.card ? 'selected' : '') + '" data-card="' + c.id + '" type="button" title="' + c.name + '"><span>' + c.name + '</span></button>').join('');
    const preview = $('#cardCustomPreview');
    if (preview) {
      preview.style.backgroundImage = custom ? 'url("' + state.edit.cardImage + '")' : '';
      preview.classList.toggle('has-image', custom);
    }
    const hint = $('#cardCustomHint');
    if (hint) hint.textContent = custom ? '已使用自定义名片背景 · 保存后同步到所有对局' : 'PNG / JPG / WebP，居中裁成 16:10';
    $('#cardResetBtn')?.classList.toggle('hidden', !custom);
  }

  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('无法读取这张图片，请换一张重试。')); };
      img.src = url;
    });
  }

  async function cropImageFile(file, width, height, quality, maxChars) {
    if (!file) throw new Error('请选择一张图片。');
    if (!/^image\/(?:png|jpeg|webp)$/i.test(file.type || '')) throw new Error('只支持 PNG、JPG 或 WebP 图片。');
    if (file.size > 12 * 1024 * 1024) throw new Error('图片不能超过 12MB。');
    const img = await loadImageFile(file);
    const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
    const sw = width / scale, sh = height / scale;
    const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0b1017'; ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
    let data = canvas.toDataURL('image/jpeg', quality);
    // 极端复杂的图片再降一档质量，避免超过 Worker/D1 上限。
    if (data.length > maxChars) data = canvas.toDataURL('image/jpeg', Math.max(0.45, quality - 0.16));
    if (!D.isImageData(data, maxChars)) throw new Error('压缩后的图片仍然过大，请换一张更小的图片。');
    return data;
  }

  async function uploadProfileImage(kind) {
    const isAvatar = kind === 'avatar';
    const input = $(isAvatar ? '#avatarFile' : '#cardFile');
    const btn = $(isAvatar ? '#avatarUploadBtn' : '#cardUploadBtn');
    const file = input && input.files && input.files[0];
    if (!file || !btn) return;
    const original = btn.textContent;
    btn.disabled = true; btn.textContent = '处理中…';
    showError($('#profileError'), '');
    try {
      const data = isAvatar
        ? await cropImageFile(file, 256, 256, 0.84, 160000)
        : await cropImageFile(file, 960, 600, 0.8, 420000);
      if (isAvatar) state.edit.avatarImage = data;
      else state.edit.cardImage = data;
      if (isAvatar) renderAvatarPicker(); else renderCardPicker();
      toast(isAvatar ? '自定义头像已就绪，保存后生效。' : '自定义名片背景已就绪，保存后生效。');
    } catch (err) {
      showError($('#profileError'), err.message || '图片处理失败');
    } finally {
      input.value = '';
      btn.disabled = false; btn.textContent = original;
    }
  }
  async function saveProfile() {
    if (!state.user) return;
    const nickname = $('#editNickname').value.trim();
    if (nickname.length < 1) { showError($('#profileError'), '昵称不能为空。'); return; }
    if (nickname.length > 18) { showError($('#profileError'), '昵称最多 18 个字符。'); return; }
    showError($('#profileError'), '');
    const btn = $('#saveProfileBtn'); btn.disabled = true; btn.textContent = '保存中…';
    try {
      const patch = {
        nickname,
        tagline: $('#editTagline').value.trim().slice(0, 60),
        avatar: state.edit.avatar || 'aurora-1',
        avatarImage: state.edit.avatarImage || '',
        card: state.edit.card || 'aurora',
        cardImage: state.edit.cardImage || ''
      };
      const data = await API.patchProfile(patch);
      if (data && data.user) state.user = normUser(data.user);
      else Object.assign(state.user, patch, { nickname, tagline: patch.tagline });
      $('#profileSuccess').classList.add('show');
      setTimeout(() => $('#profileSuccess').classList.remove('show'), 2200);
      renderProfile(); renderHomeYou(); updateAuthUI();
      toast('名片已保存。');
    } catch (err) {
      showError($('#profileError'), err.message || '保存失败');
    } finally {
      btn.disabled = false; btn.textContent = '保存名片';
    }
  }
  async function loadHistory() {
    const box = $('#historyList');
    if (!state.user) { box.innerHTML = '<div class="empty">登录后查看你的对局记录。</div>'; return; }
    box.innerHTML = '<div class="loading"><span class="spin"></span>读取对局记录</div>';
    try {
      const data = await API.history();
      const list = data.history || data.matches || data.data || (Array.isArray(data) ? data : []);
      if (!Array.isArray(list) || !list.length) { box.innerHTML = '<div class="empty">这个赛季还没有对局。<br>去打第一场 1V1。</div>'; return; }
      box.innerHTML = list.slice(0, 8).map(m => {
        const win = m.winnerId === state.user.id || m.winner_id === state.user.id;
        const draw = !m.winnerId && !m.winner_id;
        const myScore = m.me ? num(m.me.score, 0) : num(m.myScore != null ? m.myScore : m.my_score, 0);
        const oppScore = m.opponent && m.opponent.score != null ? num(m.opponent.score, 0) : num(m.opponentScore != null ? m.opponentScore : m.opp_score, 0);
        const delta = m.me ? num(m.me.delta, 0) : num(m.myDelta != null ? m.myDelta : m.my_delta != null ? m.my_delta : m.delta, 0);
        const opp = m.opponent || m.opp || {};
        return '<div class="history-row"><span class="history-dot ' + (win ? '' : draw ? 'draw' : 'loss') + '"></span>'
          + '<span class="history-opp">' + (win ? '胜利' : draw ? '平局' : '失败') + ' · vs ' + esc(opp.nickname || opp.username || 'AI 镜像') + founderChip(opp, 'sm') + '</span>'
          + '<span class="history-score">' + myScore + ' : ' + oppScore + '</span>'
          + '<span class="history-delta ' + (delta < 0 ? 'neg' : '') + '">' + (delta > 0 ? '+' : '') + delta + '</span></div>';
      }).join('');
    } catch (err) {
      box.innerHTML = '<div class="empty">' + esc(err.message || '对局记录读取失败') + '</div>';
    }
  }

  /* ---------------- 匹配 ---------------- */
  function openMatch(mode, language, quizType, opponent = 'human') {
    if (state.user && banActive(state.user)) {
      toast('账号已被封禁，暂时无法进入匹配。打开个人主页可以查看封禁原因。', 'error');
      setView('profile');
      return;
    }
    if (mode) state.matchSetup.mode = mode;
    if (language) state.matchSetup.language = language;
    if (quizType) state.matchSetup.quizType = quizType;
    state.matchSetup.opponent = opponent === 'bot' ? 'bot' : 'human';
    if (state.matchSetup.mode === 'code') state.matchSetup.quizType = 'mixed';
    renderMatchSetup();
    const modal = $('#matchModal');
    const wasOpen = modal.classList.contains('open');
    if (!wasOpen) {
      const active = document.activeElement;
      state.matchTrigger = active && active !== document.body ? active : null;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (!wasOpen) setTimeout(() => $('#matchModalClose').focus({ preventScroll: true }), 120);
  }
  function openBotMatch(mode, language, quizType) {
    openMatch(mode || state.matchSetup.mode, language || state.matchSetup.language, quizType || state.matchSetup.quizType, 'bot');
  }
  function closeMatchModal() {
    if (state.queue.ticketId) cancelQueue(true);
    if (state.matchedTimer) { clearInterval(state.matchedTimer); state.matchedTimer = null; }
    const modal = $('#matchModal');
    const wasOpen = modal.classList.contains('open');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!$('#authModal').classList.contains('open') && !(state.game && state.game.active)) document.body.classList.remove('no-scroll');
    if (!wasOpen) return;
    const trigger = state.matchTrigger;
    state.matchTrigger = null;
    setTimeout(() => {
      if (trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
        trigger.focus({ preventScroll: true });
        return;
      }
      const fallback = $('#heroMatchBtn') || $('#heroBotBtn');
      if (fallback) fallback.focus({ preventScroll: true });
    }, 0);
  }
  function selectedLanguage(id) { return D.language(id); }
  function difficultyCards(selected) {
    return D.BOT_DIFFICULTIES.map((d, i) => {
      const bars = [0, 1, 2, 3].map(n => '<i class="' + (n <= i ? 'on' : '') + '"></i>').join('');
      return '<button class="difficulty-card ' + (d.id === selected ? 'selected' : '') + '" data-set-difficulty="' + d.id + '" style="--diff:' + d.color + '" type="button">'
        + '<span class="diff-check">✓</span>'
        + '<span class="diff-line"><b>' + d.name + '</b><em>' + d.en + '</em></span>'
        + '<small>' + d.desc + '</small>'
        + '<span class="diff-bars">' + bars + '</span></button>';
    }).join('');
  }
  function renderMatchSetup() {
    const s = state.matchSetup;
    const lang = selectedLanguage(s.language);
    const type = s.mode === 'code' ? 'mixed' : s.quizType;
    const typeName = s.mode === 'code' ? '输出实现' : D.QUIZ_TYPES[type].name;
    const isBot = s.opponent === 'bot';
    const diff = D.botDifficulty(s.difficulty);
    const body = $('#matchModalBody');
    body.innerHTML = '<div class="match-kind">'
      + '<button class="match-kind-btn ' + (!isBot ? 'active' : '') + '" data-set-opponent="human" type="button"><span class="mk-en">RANKED</span><b>真人匹配</b><small>动态 MMR · 赛季积分</small></button>'
      + '<button class="match-kind-btn ' + (isBot ? 'active' : '') + '" data-set-opponent="bot" type="button"><span class="mk-en">AI DUEL</span><b>人机对战</b><small>4 档 AI 难度</small></button></div>'
      + '<div class="modal-sec"><div class="modal-sec-title"><b>选择语言 / LANGUAGE</b><span>4 AVAILABLE</span></div>'
      + '<div class="choice-cards lang-choice">' + D.LANGUAGES.map(l =>
        '<button class="choice-card ' + (l.id === s.language ? 'selected' : '') + '" data-set-lang="' + l.id + '" type="button">'
        + '<span class="cc-check">✓</span><span class="cc-ico"><img src="' + l.icon + '" alt=""></span><b>' + l.name + '</b><small>' + esc(l.en) + '</small></button>').join('') + '</div></div>'
      + '<div class="modal-sec"><div class="modal-sec-title"><b>选择赛制 / MODE</b><span>' + (isBot ? 'VS AI' : '1V1 ONLY') + '</span></div>'
      + '<div class="choice-cards modes">' + Object.values(D.MODES).map(m =>
        '<button class="choice-card ' + (m.id === s.mode ? 'selected' : '') + '" data-set-mode="' + m.id + '" type="button">'
        + '<span class="cc-check">✓</span><span class="cc-ico" style="font-size:16px;color:var(--a-cyan)">' + m.icon + '</span>'
        + '<span><b>' + m.name + '</b><small>' + esc(m.en) + ' · ' + m.questions + ' 题</small></span></button>').join('') + '</div></div>'
      + (s.mode === 'quiz' ? '<div class="modal-sec"><div class="modal-sec-title"><b>选择题型 / QUESTION TYPE</b><span>MIXED RECOMMENDED</span></div>'
        + '<div class="choice-cards type-choice">' + Object.values(D.QUIZ_TYPES).map(t =>
          '<button class="choice-card ' + (t.id === type ? 'selected' : '') + '" data-set-type="' + t.id + '" type="button">'
          + '<span class="cc-check">✓</span><b>' + t.name + '</b><small>' + esc(t.en) + '</small></button>').join('') + '</div></div>' : ''
        + '<div class="code-side-note" style="margin-top:16px"><span>⌘</span> 输出实现会真实运行代码：JavaScript 在浏览器 Worker，Python / Java / C++ 通过在线判题；输出与结构共同评分。</div>')
      + (isBot ? '<div class="modal-sec difficulty-sec"><div class="modal-sec-title"><b>选择 AI 难度 / DIFFICULTY</b><span>' + diff.en + ' SELECTED</span></div>'
        + '<div class="difficulty-grid">' + difficultyCards(s.difficulty) + '</div></div>' : '')
      + '<div class="match-footer"><div class="modal-summary"><div><div class="ms-label">MATCH CONFIG</div><b>' + lang.name + ' · ' + D.MODES[s.mode].name + ' · ' + typeName + (isBot ? ' · AI ' + diff.name : '') + '</b></div>'
      + '<button class="btn btn-primary btn-md" id="startQueueBtn" type="button">' + (state.user ? (isBot ? '开始人机对战' : '开始匹配') : '登录并开始') + '</button></div>'
      + '<button class="bot-link" data-set-opponent="' + (isBot ? 'human' : 'bot') + '" type="button">' + (isBot ? '切换真人匹配 →' : '人机对战 · 选择 AI 难度 →') + '</button></div>';
    $('#matchModalTitle').textContent = isBot ? '人机对战 · 选择难度' : '创建一场 1V1';
    const sub = $('#matchModalSub');
    if (sub) sub.textContent = isBot
      ? '选择语言、赛制、题型与 AI 难度。人机对战立即开始，会计入战绩，评分变化更保守。'
      : '选择语言、赛制与题型。系统会优先匹配真人；等待过久可召唤 AI 镜像，AI 对局仍计入战绩。';
  }
  function setupClick(e) {
    const kindBtn = e.target.closest('[data-set-opponent]');
    if (kindBtn) { state.matchSetup.opponent = kindBtn.dataset.setOpponent === 'bot' ? 'bot' : 'human'; renderMatchSetup(); return; }
    const diffBtn = e.target.closest('[data-set-difficulty]');
    if (diffBtn) { state.matchSetup.difficulty = diffBtn.dataset.setDifficulty; renderMatchSetup(); return; }
    const langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) { state.matchSetup.language = langBtn.dataset.setLang; renderMatchSetup(); return; }
    const modeBtn = e.target.closest('[data-set-mode]');
    if (modeBtn) { state.matchSetup.mode = modeBtn.dataset.setMode; if (state.matchSetup.mode === 'code') state.matchSetup.quizType = 'mixed'; renderMatchSetup(); return; }
    const typeBtn = e.target.closest('[data-set-type]');
    if (typeBtn) { state.matchSetup.quizType = typeBtn.dataset.setType; renderMatchSetup(); return; }
  }
  async function startQueue() {
    if (!state.user) { openAuth('login', { ...state.matchSetup }); return; }
    if (banActive(state.user)) { toast('账号已被封禁，暂时无法进入匹配。', 'error'); return; }
    const s = state.matchSetup;
    if (s.opponent === 'bot') { await startBot(false); return; }
    const btn = $('#startQueueBtn');
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin"></span> 入队中…'; }
    state.queue.cancelled = false;
    try {
      const data = await humanRun(() => API.startQueue(s.language, s.mode, s.quizType));
      if (data && (data.matchId || data.match_id || data.match)) {
        const mid = data.matchId || data.match_id || (data.match && data.match.id);
        if (mid) { renderMatched(data.match || { id: mid }); return; }
      }
      const rawTicket = data && (data.ticketId || data.ticket_id || data.ticket || data.id);
      const ticket = rawTicket && typeof rawTicket === 'object' ? (rawTicket.id || rawTicket.ticketId || rawTicket.ticket_id) : rawTicket;
      if (!ticket) throw new Error('匹配队列没有返回 ticket');
      state.queue.ticketId = ticket;
      state.queue.started = Date.now();
      state.queue.seconds = 0;
      state.queue.autoBotAt = 20;
      renderQueue();
      pollQueue();
    } catch (err) {
      if (err.status === 401) { API.clearToken(); state.user = null; updateAuthUI(); openAuth('login', { ...s }); }
      else toast(err.message || '进入匹配队列失败', 'error');
      if (btn) { btn.disabled = false; btn.textContent = '开始匹配'; }
    }
  }
  function renderQueue() {
    const s = state.matchSetup, lang = selectedLanguage(s.language);
    $('#matchModalTitle').textContent = '正在寻找对手';
    $('#matchModalBody').innerHTML = '<div class="queue-wrap">'
      + '<div class="radar"><div class="radar-sweep"></div><div class="radar-core"><img src="' + lang.icon + '" alt=""></div><span class="radar-dot d1"></span><span class="radar-dot d2"></span><span class="radar-dot d3"></span></div>'
      + '<div class="queue-title">搜寻同段位对手</div>'
      + '<div class="queue-sub">' + lang.name + ' · ' + D.MODES[s.mode].name + ' · ' + (s.mode === 'quiz' ? D.QUIZ_TYPES[s.quizType].name : '输出实现') + '<br>匹配成功后将有约 4.5 秒准备时间。</div>'
      + '<div class="queue-meta"><div><b id="queueSeconds">00:00</b><span>WAITING</span></div><div><b>' + (state.user ? rankName(state.user.rating).split(' ')[0] : '—') + '</b><span>YOUR RANK</span></div><div><b>' + D.MODES[s.mode].questions + '</b><span>ROUNDS</span></div></div>'
      + '<div class="queue-wait" id="queueWait">正在扫描队列…</div>'
      + '<div class="queue-actions"><button class="btn btn-danger btn-sm" id="cancelQueueBtn" type="button">取消匹配</button><button class="btn btn-gold btn-sm hidden" id="botMatchBtn" type="button">与 AI 镜像对战</button></div>'
      + '<div class="queue-tip">真人优先。若 20 秒内没有合适的对手，系统会自动用 AI 镜像补位，避免你一直空等；AI 对局仍计入战绩，但评分变化更保守。</div></div>';
    if (state.queue.timer) clearInterval(state.queue.timer);
    state.queue.timer = setInterval(() => {
      if (!state.queue.ticketId) return;
      state.queue.seconds = Math.floor((Date.now() - state.queue.started) / 1000);
      const el = $('#queueSeconds'); if (el) el.textContent = pad2(Math.floor(state.queue.seconds / 60)) + ':' + pad2(state.queue.seconds % 60);
      const w = $('#queueWait');
      if (w && state.queue.seconds >= 8) w.textContent = '还在找… 可以继续等真人，或召唤 AI 镜像。';
      const bot = $('#botMatchBtn'); if (bot && state.queue.seconds >= 8) bot.classList.remove('hidden');
      if (state.queue.seconds >= state.queue.autoBotAt && !state.queue.cancelled) {
        if (w) w.textContent = '真人队列等待较久，正在召唤 AI 镜像…';
        startBot(true);
      }
    }, 1000);
  }
  async function pollQueue() {
    if (!state.queue.ticketId || state.queue.cancelled) return;
    try {
      const data = await API.queueStatus(state.queue.ticketId);
      if (state.queue.cancelled) return;
      const mid = data && (data.matchId || data.match_id || (data.match && data.match.id) || (data.status === 'matched' ? data.id : null));
      if (mid) { clearQueueTimers(); renderMatched(data.match || { id: mid }); return; }
      if (data && (data.status === 'cancelled' || data.status === 'expired')) {
        clearQueueTimers(); state.queue.ticketId = null; renderMatchSetup(); toast('匹配队列已失效，请重新开始。', 'error'); return;
      }
      state.queue.poll = setTimeout(pollQueue, 1600);
    } catch (err) {
      if (err.status === 404) {
        clearQueueTimers(); state.queue.ticketId = null; renderMatchSetup(); toast('匹配队列已过期，请重试。', 'error'); return;
      }
      if (state.queue.seconds < 25) state.queue.poll = setTimeout(pollQueue, 2200);
      else { const w = $('#queueWait'); if (w) w.textContent = '队列连接不稳定，可以取消后重试。'; }
    }
  }
  function clearQueueTimers() {
    if (state.queue.timer) { clearInterval(state.queue.timer); state.queue.timer = null; }
    if (state.queue.poll) { clearTimeout(state.queue.poll); state.queue.poll = null; }
  }
  async function cancelQueue(silent) {
    const ticket = state.queue.ticketId;
    state.queue.cancelled = true;
    clearQueueTimers();
    state.queue.ticketId = null;
    if (ticket) API.cancelQueue(ticket);
    if (!silent) { renderMatchSetup(); toast('已取消匹配。'); }
  }
  function renderBotSync(diff) {
    const body = $('#matchModalBody');
    if (!body) return;
    $('#matchModalTitle').textContent = '锻造 AI 镜像';
    const sub = $('#matchModalSub');
    if (sub) sub.textContent = '扫描你的竞技画像，生成一个与你同频的 AI 对手。';
    body.innerHTML = '<div class="bot-sync" style="--bot-diff:' + esc(diff.color || '#e9c98b') + '">'
      + '<div class="bs-eyebrow"><i></i>NEURAL MIRROR FORGE</div>'
      + '<div class="bs-stage" aria-hidden="true">'
      + '<div class="bs-grid"></div>'
      + '<div class="bs-ring bs-ring-a"></div><div class="bs-ring bs-ring-b"></div><div class="bs-ring bs-ring-c"></div>'
      + '<div class="bs-hypercube"><div class="hc-cube hc-outer">' + '<i></i>'.repeat(6) + '</div><div class="hc-cube hc-inner">' + '<i></i>'.repeat(6) + '</div></div>'
      + '<div class="bs-scan"></div>'
      + '<div class="bs-core"><span>AI</span><b>' + esc(diff.en) + '</b></div>'
      + '<span class="bs-spark s1"></span><span class="bs-spark s2"></span><span class="bs-spark s3"></span><span class="bs-spark s4"></span>'
      + '</div>'
      + '<div class="bs-title">正在锻造 <b>' + esc(diff.name) + ' 镜像</b></div>'
      + '<div class="bs-sub">读取你的 rating 与偏好，生成一个 ' + esc(diff.en) + ' 强度的对手。</div>'
      + '<div class="bs-steps">'
      + '<span style="--d:.15s"><i></i>SCAN RATING</span>'
      + '<span style="--d:.55s"><i></i>MAP LANGUAGE</span>'
      + '<span style="--d:.95s"><i></i>FORGE PERSONA</span>'
      + '<span style="--d:1.35s"><i></i>LOCK MIRROR</span>'
      + '</div>'
      + '<div class="bs-bar"><i></i></div>'
      + '<div class="bs-status"><span class="bs-status-dot"></span>SYNCING MIRROR · ' + esc(diff.en) + '</div>'
      + '</div>';
  }
  async function startBot(auto) {
    if (!state.user) { openAuth('login', { ...state.matchSetup }); return; }
    const s = state.matchSetup;
    const difficulty = (!auto && s.opponent === 'bot') ? s.difficulty : 'standard';
    const diff = D.botDifficulty(difficulty);
    if (state.queue.ticketId) await cancelQueue(true);
    clearQueueTimers();
    state.queue.cancelled = true;
    renderBotSync(diff);
    // 让镜像锻造动画至少完整播放一轮，避免接口过快导致画面一闪而过。
    const minSync = new Promise(resolve => setTimeout(resolve, 1850));
    try {
      const data = await humanRun(() => API.startBot(s.language, s.mode, s.quizType, difficulty));
      await minSync;
      let m = data.match || data;
      const mid = data.matchId || data.match_id || (m && m.id);
      if (!m || !m.id) {
        if (mid) { m = normalizeMatch(await API.getMatch(mid)); }
        else throw new Error('AI 对局创建失败');
      }
      if (auto) toast('等待较久，已为你匹配 AI 镜像。', 'gold');
      renderMatched(m);
    } catch (err) {
      await minSync;
      renderMatchSetup();
      toast(err.message || 'AI 镜像创建失败', 'error');
    }
  }
  function normalizeMatch(m) {
    if (!m) return null;
    const me = m.me || {};
    const opp = m.opponent || m.opp || {};
    const rawBotDiff = m.botDifficulty || m.bot_difficulty || (opp.profile && opp.profile.difficulty) || (opp.difficulty) || 'standard';
    const botDifficulty = rawBotDiff && typeof rawBotDiff === 'object' ? rawBotDiff.id : rawBotDiff;
    return {
      ...m,
      id: m.id || m.matchId || m.match_id,
      mySide: m.mySide || m.my_side || me.side || (m.player1_id === (state.user && state.user.id) ? 'player1' : m.player2_id === (state.user && state.user.id) ? 'player2' : 'player1'),
      me: {
        ...me,
        profile: me.profile || me.user || { ...(state.user || {}), nickname: me.nickname || (state.user && state.user.nickname), username: me.username || (state.user && state.user.username), avatar: me.avatar || (state.user && state.user.avatar) },
        score: num(me.score != null ? me.score : m.myScore, 0),
        delta: num(me.delta != null ? me.delta : m.myDelta, 0)
      },
      opponent: {
        ...opp,
        profile: opp.profile || opp.user || { nickname: opp.nickname || (m.isBot || m.is_bot ? 'AI · 镜像' : '等待对手'), username: opp.username || '', avatar: opp.avatar || (m.isBot || m.is_bot ? 'aurora-8' : 'aurora-2'), rating: num(opp.rating, 1000) },
        score: num(opp.score != null ? opp.score : m.oppScore, 0),
        delta: num(opp.delta != null ? opp.delta : m.oppDelta, 0)
      },
      isBot: !!(m.isBot || m.is_bot || opp.isBot || opp.is_bot),
      botDifficulty: D.botDifficulty(botDifficulty).id
    };
  }
  function renderMatched(matchLike) {
    clearQueueTimers();
    state.queue.cancelled = true;
    state.queue.ticketId = null;
    const m = normalizeMatch(matchLike);
    if (!m || !m.id) { renderMatchSetup(); toast('对局信息不完整，请重试。', 'error'); return; }
    const my = m.me.profile || state.user || {};
    const opp = m.opponent.profile || {};
    const lang = selectedLanguage(m.language || state.matchSetup.language);
    const mode = D.MODES[m.mode || state.matchSetup.mode] || D.MODES.quiz;
    const botDiff = D.botDifficulty(m.botDifficulty || state.matchSetup.difficulty);
    const startAt = num(m.startedAt || m.started_at, 0) || (Date.now() + 4500);
    const botStyle = m.isBot ? ' style="--bot-diff:' + esc(botDiff.color || '#e9c98b') + '"' : '';
    $('#matchModalTitle').textContent = m.isBot ? 'AI 镜像已锁定' : '对手已锁定';
    const matchedSub = $('#matchModalSub');
    if (matchedSub) matchedSub.textContent = m.isBot ? '镜像同步完成，正在接入战场。' : '对手已锁定，准备进入战场。';
    $('#matchModalBody').innerHTML = '<div class="matched-wrap' + (m.isBot ? ' bot-match' : '') + '"' + botStyle + '><div class="eyebrow">' + (m.isBot ? 'AI MIRROR · LOCKED' : 'MATCH FOUND') + '</div>'
      + '<div class="vs-line"><div class="vs-player"><div class="vs-frame"><img src="' + esc(avatarOf(my)) + '" alt=""></div><b>' + esc(userDisplay(my)) + '</b><small>' + esc(rankName(my.rating || 1000)) + '</small></div>'
      + '<div class="vs-mid' + (m.isBot ? ' ai-vs' : '') + '"><div class="vs-en">' + (m.isBot ? 'NEURAL LINK' : 'VERSUS') + '</div><div class="vs-x">VS</div>' + (m.isBot ? '<span class="vs-ai-chip">AI</span>' : '') + '</div>'
      + '<div class="vs-player right' + (m.isBot ? ' ai-side' : '') + '"><div class="vs-frame' + (m.isBot ? ' ai-frame' : '') + '"><img src="' + esc(avatarOf(opp)) + '" alt="">' + (m.isBot ? '<span class="vs-frame-scan"></span>' : '') + '</div><b>' + esc(userDisplay(opp)) + '</b><small>' + (m.isBot ? 'AI · ' + botDiff.en : esc(rankName(opp.rating || 1000))) + '</small></div></div>'
      + (m.isBot ? '<div class="matched-ai-line"><span>MIRROR SYNC 100%</span><i></i><span>' + esc(botDiff.en) + ' PROFILE</span></div>' : '')
      + '<div class="countdown' + (m.isBot ? ' bot-countdown' : '') + '" id="matchCountdown">' + Math.max(1, Math.ceil((startAt - Date.now()) / 1000)) + '</div><div class="countdown-label">准备进入战场</div>'
      + '<div class="matched-meta"><span><i></i>' + lang.name + '</span><span><i></i>' + mode.name + '</span><span><i></i>' + mode.questions + ' 题</span><span><i></i>' + (m.isBot ? 'AI · ' + botDiff.name : '真人对手') + '</span></div>'
      + '<div class="queue-actions" style="margin-top:20px"><button class="btn btn-ghost btn-sm" id="matchedCancelBtn" type="button">退出本局</button></div></div>';
    if (state.matchedTimer) clearInterval(state.matchedTimer);
    let began = false;
    const go = () => {
      if (began) return;
      began = true;
      if (state.matchedTimer) { clearInterval(state.matchedTimer); state.matchedTimer = null; }
      beginGame(m);
    };
    state.matchedTimer = setInterval(() => {
      const left = Math.ceil((startAt - Date.now()) / 1000);
      const el = $('#matchCountdown');
      if (el) el.textContent = Math.max(0, left);
      if (left <= 0) go();
    }, 120);
    setTimeout(go, 5600);
  }

  /* ---------------- 反作弊监考 ---------------- */
  function startFocusGuard(m) {
    if (!FG || !m || !m.id) return;
    antiCheatPending = null;
    FG.start({
      key: 'match:' + m.id,
      matchId: m.id,
      mode: 'match',
      debug: Boolean(state.user && state.user.isAdmin) && new URLSearchParams(location.search).has('fgdebug'),
      report: payload => API.antiCheatReport(payload),
      beat: payload => API.antiCheatBeat(payload),
      onFinal: arenaAntiCheatFinal,
      onExit: arenaAntiCheatExit,
      onResume: () => {
        const input = $('#fillInput');
        if (input && !input.disabled) { input.focus(); return; }
        const ed = $('#codeEditor');
        if (ed && !ed.disabled) ed.focus();
      },
      finalTitle: '反作弊判负',
      finalBody: '已记录第 3 次离开答题页。本局按反作弊规则判负并结算，排名分照常计算。',
      finalButton: '查看结果'
    });
  }

  async function arenaAntiCheatFinal(info) {
    const g = state.game;
    if (!g || !info || g.match.id !== info.matchId) return;
    g.done = true;
    clearGameTimers();
    if (g.nextTimer) { clearTimeout(g.nextTimer); g.nextTimer = null; }
    let result = null;
    try {
      const data = await API.leave(g.match.id);
      result = normalizeMatch(unwrapMatch(data) || data);
    } catch (err) {}
    antiCheatPending = { game: g, result, reason: info.reason || '' };
  }

  function antiCheatFallbackResult(g) {
    const opp = (g && g.match && g.match.opponent && g.match.opponent.profile) || {};
    const delta = g && g.isBot ? -10 : -24;
    return {
      id: g ? g.match.id : '',
      status: 'finished',
      mode: g ? g.mode : 'quiz',
      language: g ? g.language : 'java',
      isBot: Boolean(g && g.isBot),
      winnerId: opp.id || 'opponent',
      forfeitedBy: state.user && state.user.id,
      me: { score: g ? g.score : 0, delta, profile: state.user || {} },
      opponent: { score: g ? g.opponentScore : 0, delta: -delta, profile: opp }
    };
  }

  function arenaAntiCheatExit() {
    const pending = antiCheatPending;
    antiCheatPending = null;
    if (pending && state.game === pending.game) {
      const note = pending.reason === 'ui-tamper'
        ? '反作弊判负：监考界面完整性校验失败，本局已按判负结算。'
        : '反作弊判负：检测到第 3 次离开答题页，本局已按判负结算。';
      showResult(pending.result || antiCheatFallbackResult(pending.game), '', note);
    } else {
      if (FG) FG.stop({ clear: true });
      resetGame();
      setView('home');
    }
  }

  /* ---------------- 对局初始化 ---------------- */
  function beginGame(rawMatch) {
    if (state.matchedTimer) { clearInterval(state.matchedTimer); state.matchedTimer = null; }
    const m = normalizeMatch(rawMatch);
    if (!m) return;
    $('#matchModal').classList.remove('open');
    $('#matchModal').setAttribute('aria-hidden', 'true');
    state.matchTrigger = null;
    document.body.classList.remove('no-scroll');
    state.match = m;
    const mode = m.mode || state.matchSetup.mode;
    const language = m.language || state.matchSetup.language;
    const quizType = m.quizType || m.quiz_type || state.matchSetup.quizType;
    const seed = m.seed || m.id;
    // 题库由服务端按题发放：matchView 只给题号/题型，题干与选项在 /issue 握手时取回。
    // 保留旧版完整 questions 的兼容路径；禁止客户端用 seed 自行补题，否则会与服务端题序不一致。
    const totalQuestions = mode === 'quiz'
      ? (Number(m.questionCount || (Array.isArray(m.questions) ? m.questions.length : 0)) || 7)
      : (Number(m.questionCount || (Array.isArray(m.tasks) ? m.tasks.length : 0)) || 3);
    const questions = mode === 'quiz'
      ? Array.from({ length: totalQuestions }, (_, i) => (Array.isArray(m.questions) && m.questions[i]) || {})
      : ((Array.isArray(m.tasks) && m.tasks.length) ? m.tasks : D.pickCode(language, seed, 3));
    const startIndex = mode === 'quiz'
      ? Math.min(Number(m.me && m.me.answered || 0), Math.max(0, totalQuestions - 1))
      : 0;
    const isBot = m.isBot;
    const botDiff = D.botDifficulty(m.botDifficulty || state.matchSetup.difficulty);
    const botTarget = isBot ? (Number(m.botTarget || m.bot_target || 0) || makeBotScore(mode, seed, botDiff.id)) : 0;
    state.game = {
      active: true, mode, language, quizType, seed, questions,
      match: m, isBot, botTarget, botDifficulty: botDiff.id, botTick: botDiff.tick,
      index: startIndex, score: Number(m.me.score || 0), opponentScore: m.opponent.score || 0,
      streak: 0, maxStreak: 0, answers: [], results: [],
      qStart: 0, timeLeft: mode === 'quiz' ? 15 : 90, duration: mode === 'quiz' ? 15 : 90,
      timer: null, poll: null, botTimer: null, locked: false, done: false, finishing: false,
      issueId: '', issuePromise: null, issueError: '', renewOnce: true,
      startedAt: Date.now(), submitted: {}, codeScores: []
    };
    setView('game');
    state.game.active = true;
    $('#hudMeAvatar').src = avatarOf(m.me.profile || state.user || {});
    $('#hudMeName').textContent = userDisplay(m.me.profile || state.user || {});
    $('#hudMeSub').textContent = m.isBot ? 'YOU · PLAYER' : 'YOU · ' + (state.user ? rankName(state.user.rating).split(' ')[0] : 'PLAYER');
    $('#hudOppAvatar').src = avatarOf(m.opponent.profile || {});
    const hudOpp = m.opponent.profile || {};
    const hudOppName = m.isBot ? 'AI · ' + botDiff.name : userDisplay(hudOpp);
    $('#hudOppName').innerHTML = esc(hudOppName) + (m.isBot ? '' : founderChip(hudOpp, 'sm'));
    $('#hudOppSub').textContent = m.isBot ? 'AI MIRROR · ' + botDiff.en : (m.opponent.profile && m.opponent.profile.rating ? 'RATING ' + m.opponent.profile.rating : 'OPPONENT');
    updateHud();
    startOpponentPolling();
    if (mode === 'quiz') renderQuizQuestion(startIndex);
    else renderCodeQuestion(0);
    startFocusGuard(m);
  }

  function makeBotScore(mode, seed, difficulty) {
    const diff = D.botDifficulty(difficulty);
    const rand = D.rng('bot:' + diff.id + ':' + seed);
    if (mode === 'code') return diff.codeMin + Math.round(rand() * (diff.codeMax - diff.codeMin));
    const baseCorrect = Math.round(diff.accuracy * 7);
    const correct = Math.min(7, baseCorrect + (rand() < 0.35 + diff.accuracy * 0.5 ? 1 : 0));
    const bonusMax = 15 + Math.round(diff.accuracy * 35);
    let total = 0;
    for (let i = 0; i < correct; i++) total += 100 + Math.round(rand() * bonusMax);
    return total;
  }

  function updateHud() {
    const g = state.game; if (!g) return;
    $('#hudMeScore').textContent = g.score;
    $('#hudOppScore').textContent = g.opponentScore;
    $('#hudRoundLabel').textContent = g.mode === 'quiz' ? 'ROUND ' + Math.min(g.index + 1, 7) + ' / 7' : 'TASK ' + Math.min(g.index + 1, 3) + ' / 3';
    const total = g.mode === 'quiz' ? 7 : 3;
    const dots = [];
    for (let i = 0; i < total; i++) {
      const a = g.answers[i];
      dots.push('<i class="' + (a ? (a.correct ? 'on' : 'bad') : (i < g.index ? 'on' : '')) + '"></i>');
    }
    $('#hudProgress').innerHTML = dots.join('');
  }
  function startOpponentPolling() {
    const g = state.game;
    if (!g || g.isBot) {
      if (g && g.isBot) {
        g.botTimer = setInterval(() => {
          if (!state.game || state.game.done) return;
          const remain = Math.max(0, g.botTarget - g.opponentScore);
          if (remain > 0) {
            g.opponentScore = Math.min(g.botTarget, g.opponentScore + Math.max(1, Math.round(g.botTarget / 5)));
            updateHud();
          }
        }, g.botTick || 2400);
      }
      return;
    }
    g.poll = setInterval(async () => {
      if (!state.game || state.game.done || state.game.finishing) return;
      try {
        const data = await API.getMatch(g.match.id);
        const m = normalizeMatch(data);
        if (!m) return;
        g.opponentScore = m.opponent.score;
        updateHud();
        if (m.status === 'finished' || m.winnerId || m.finishedAt || m.finished_at) {
          clearGameTimers();
          state.game.done = true;
          showResult(m);
        }
      } catch (e) {}
    }, 2600);
  }
  function clearGameTimers() {
    const g = state.game;
    if (!g) return;
    if (g.timer) { clearInterval(g.timer); g.timer = null; }
    if (g.botTimer) { clearInterval(g.botTimer); g.botTimer = null; }
    if (g.poll) { clearInterval(g.poll); g.poll = null; }
  }
  function setClock(value, warn) {
    const el = $('#hudClock');
    if (!el) return;
    el.textContent = Math.ceil(Math.max(0, value));
    el.classList.toggle('warn', !!warn);
  }
  function timerTick(g, ring, onEnd) {
    const left = Math.max(0, g.duration - (Date.now() - g.qStart) / 1000);
    g.timeLeft = left;
    setClock(left, left <= 5);
    if (ring) {
      const pct = clamp(left / g.duration * 100, 0, 100);
      ring.style.setProperty('--p', pct + '%');
      ring.classList.toggle('warn', left <= 5);
    }
    const t = $('#qTimeText'); if (t) t.textContent = Math.ceil(left) + 's';
    if (left <= 0) { clearInterval(g.timer); g.timer = null; onEnd(); }
  }

  // On phones a long answer card can leave the next question rendered above
  // the current scroll position. Bring the card back under the sticky HUD,
  // but leave the page alone when the user is already looking at the question.
  function ensureQuestionVisible() {
    if (!window.matchMedia('(max-width: 760px)').matches) return;
    const g = state.game;
    if (!g || !g.active) return;
    const card = $('#gameBody .game-main') || $('#gameBody .code-wrap');
    if (!card) return;
    const hud = $('#matchHud');
    const topbar = $('.topbar');
    const hudBottom = hud ? hud.getBoundingClientRect().bottom : 0;
    const topbarBottom = topbar ? topbar.getBoundingClientRect().bottom : 0;
    // Once the HUD has scrolled away its rect can be negative; still keep a
    // top comfort gap instead of treating that as a valid anchor.
    const top = Math.max(8, Math.max(hudBottom, topbarBottom, 0) + 8);
    const r = card.getBoundingClientRect();
    if (r.top >= top - 8 && r.top <= window.innerHeight * 0.55) return;
    const y = Math.max(0, window.scrollY + r.top - top);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }
  function scheduleQuestionVisible() {
    requestAnimationFrame(ensureQuestionVisible);
    // Scroll anchoring can move the card after the first layout pass.
    setTimeout(ensureQuestionVisible, 180);
  }

  /* ---------------- 答题模式 ---------------- */
  function sideHtml(g) {
    const opp = g.match.opponent.profile || {};
    const nodes = [1, 2, 3, 4, 5].map(n => '<div class="kill-mini ' + (g.streak >= n ? 'active' : '') + '"><img src="' + D.killImage(equippedSoundId(), n) + '" alt=""><span><b>' + n + ' KILL</b>' + (g.streak >= n ? '已点燃' : '待触发') + '</span></div>').join('');
    return '<aside class="game-side">'
      + '<div class="side-card"><h4>STREAK / 连杀音效</h4><div class="streak-rail">' + [1, 2, 3, 4, 5].map(n => '<span class="streak-node ' + (g.streak >= n ? 'on' : '') + '"></span>').join('') + '</div>'
      + '<div class="streak-label"><span>当前连对</span><b>' + g.streak + ' / 5</b></div>'
      + '<div class="kill-queue">' + nodes + '</div></div>'
      + '<div class="side-card"><h4>OPPONENT / 对手状态</h4><div class="opp-avatar-row"><img src="' + esc(avatarOf(opp)) + '" alt=""><div><b>' + esc(userDisplay(opp)) + '</b><small>' + (g.isBot ? 'AI MIRROR · ' + D.botDifficulty(g.botDifficulty).en : 'LIVE OPPONENT') + '</small></div></div>'
      + '<div class="opp-status"><span class="dot"></span><span>' + (g.isBot ? '镜像正在作答，分数会实时逼近' : '分数每 2.6 秒同步一次') + '</span></div>'
      + '<div style="margin-top:11px"><button class="btn btn-danger btn-sm" id="forfeitBtn" type="button" style="width:100%">认输退出</button></div></div></aside>';
  }
  function prepareQuestion(g) {
    const q = g && g.questions && g.questions[g.index];
    if (!q || !q.id) {
      g.issuePromise = Promise.reject(new Error('题目缺少服务端 ID'));
      return g.issuePromise;
    }
    if (g.issuePromise && g.issueIndex === g.index && g.issueId) return g.issuePromise;
    g.issueId = '';
    g.issueError = '';
    g.issueIndex = g.index;
    g.issuePromise = API.issueQuestion(g.match.id, { index: g.index, qid: q.id, renew: Boolean(g.renewOnce) }).then(data => {
      if (!data || !data.issueId) throw new Error('服务端没有返回发题凭证');
      g.issueId = data.issueId;
      g.renewOnce = false;
      if (data.question) g.questions[g.index] = data.question;
      return data;
    }).catch(err => {
      g.issueError = err && err.message ? err.message : '发题握手失败';
      throw err;
    });
    return g.issuePromise;
  }

  function renderQuizQuestion(index) {
    const g = state.game; if (!g) return;
    g.index = index; g.locked = false; g.qStart = Date.now(); g.timeLeft = g.duration = 15;
    if (window.AnswerProof) window.AnswerProof.reset();
    let q = g.questions[index];
    // 新协议只下发题号/题型；题干与选项必须走 /issue，服务端只放行当前待答题。
    if (!q || !q.q || (q.type === 'choice' && !Array.isArray(q.options))) {
      if (g.timer) { clearInterval(g.timer); g.timer = null; }
      g.locked = true;
      const total = g.questions.length || 7;
      $('#gameBody').innerHTML = '<div class="game-grid"><div class="glass game-main">'
        + '<div class="quiz-head"><div class="q-tags"><span class="q-tag lang">' + selectedLanguage(g.language).name + '</span><span class="q-tag type">服务端发题</span></div>'
        + '<div class="q-index"><b>Q' + (index + 1) + '</b> / ' + pad2(total) + '</div></div>'
        + '<div class="question" style="opacity:.7">正在校验发题凭证…</div>'
        + '<div class="issue-loading"><span class="issue-pulse"></span><span>SERVER ISSUE HANDSHAKE</span></div>'
        + '<div class="answer-feedback show pending" role="status" aria-live="polite" aria-atomic="true" style="display:block"><b>正在领取本题。</b> 题面只会在服务端确认当前题序后下发。</div>'
        + '</div>' + sideHtml(g) + '</div>';
      updateHud();
      scheduleQuestionVisible();
      const retry = (err) => {
        if (!state.game || state.game !== g || g.index !== index) return;
        g.locked = false;
        const fb = $('#answerFeedback');
        if (fb) {
          fb.className = 'answer-feedback show bad';
          fb.innerHTML = '<b>发题失败。</b> ' + esc((err && err.message) || '网络或监考服务不可用')
            + '<br><span style="color:var(--a-muted)">请检查网络后重试；本题尚未计分。</span>'
            + '<div style="margin-top:10px"><button class="btn btn-ghost btn-sm" id="issueRetryBtn" type="button">重新领取</button></div>';
          const b = $('#issueRetryBtn');
          if (b) b.addEventListener('click', () => { if (state.game === g) renderQuizQuestion(index); });
        }
      };
      prepareQuestion(g).then(() => {
        if (!state.game || state.game !== g || g.index !== index) return;
        const loaded = g.questions[index];
        if (!loaded || !loaded.q) { retry(new Error('服务端没有返回题面')); return; }
        renderQuizQuestion(index);
      }).catch(retry);
      return;
    }
    const isChoice = q.type !== 'fill';
    const typeName = isChoice ? '选择题' : '填空题';
    const lang = selectedLanguage(g.language);
    const body = isChoice
      ? '<div class="options">' + q.options.map((o, i) =>
        '<button class="option" data-opt="' + i + '" type="button" aria-pressed="false"><span class="opt-key">' + String.fromCharCode(65 + i) + '</span><span>' + esc(o) + '</span><span class="opt-mark">✓</span></button>').join('') + '</div>'
      : '<div class="fill-wrap"><input id="fillInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="输入答案，回车提交"><button class="btn btn-primary" id="fillSubmit" type="button">提交</button></div>';
    $('#gameBody').innerHTML = '<div class="game-grid"><div class="glass game-main">'
      + '<div class="quiz-head"><div class="q-tags"><span class="q-tag lang">' + lang.name + '</span><span class="q-tag type">' + typeName + '</span><span class="q-tag">极光题库</span></div>'
      + '<div class="q-index"><b>Q' + (index + 1) + '</b> / ' + pad2(g.questions.length) + '</div></div>'
      + '<div class="question">' + esc(q.q).replace(/\n/g, '<br>') + '</div>' + body
      + '<div class="answer-feedback" id="answerFeedback" role="status" aria-live="polite" aria-atomic="true"></div>'
      + '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:18px;padding-top:13px;border-top:1px solid rgba(126,226,215,.08)"><div class="question-timer"><span class="timer-ring" id="timerRing"></span><span id="qTimeText">15s</span></div><span class="mono" style="font-size:8px;color:var(--a-muted)">SERVER JUDGE · BONUS UP TO +50</span></div>'
      + '</div>' + sideHtml(g) + '</div>';
    updateHud();
    scheduleQuestionVisible();
    if (!g.issueId) prepareQuestion(g).catch(() => {});
    const ring = $('#timerRing');
    g.timer = setInterval(() => timerTick(g, ring, () => {
      if (g.locked) return;
      submitQuizAnswer(g, null, null, true);
    }), 100);
  }


  function showJudging() {
    const fb = $('#answerFeedback');
    if (!fb) return;
    fb.className = 'answer-feedback show pending';
    fb.innerHTML = '<b>判题中。</b> 服务端正在校验答案与作答节奏，请稍候…';
  }
  function answerChoice(i) {
    const g = state.game; if (!g || g.locked) return;
    haptic(8);
    const opts = $$('.option', $('#gameBody'));
    opts.forEach((el, idx) => {
      el.classList.add('disabled');
      el.setAttribute('aria-disabled', 'true');
      el.setAttribute('aria-pressed', idx === i ? 'true' : 'false');
      if (idx === i) el.classList.add('selected');
    });
    showJudging();
    submitQuizAnswer(g, i, null, false);
  }

  function answerFill() {
    const g = state.game; if (!g || g.locked) return;
    const input = $('#fillInput'); if (!input) return;
    const val = input.value.trim();
    if (!val) { input.focus(); return; }
    input.disabled = true;
    haptic(8);
    showJudging();
    submitQuizAnswer(g, null, val, false);
  }

  function applyAnswerResult(g, q, data) {
    const result = (data && data.result) || {};
    const correct = Boolean(result.correct);
    const gained = Number(result.points || 0);
    const authoritative = data && data.match && data.match.me && Number(data.match.me.score);
    g.score = Number.isFinite(Number(authoritative)) ? Number(data.match.me.score) : (g.score + (correct ? gained : 0));
    if (correct) {
      g.streak += 1;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      playKill(equippedSoundId(), g.streak);
    } else {
      g.streak = 0;
    }
    g.answers[g.index] = { correct, timeout: Boolean(result.timeout), timeMs: Number(result.timeMs || 0), points: gained };
    haptic(correct ? [12, 40, 18] : 24);
    updateHud();

    const fb = $('#answerFeedback');
    if (fb) {
      fb.className = 'answer-feedback show ' + (correct ? 'ok' : 'bad');
      if (correct) {
        fb.innerHTML = '<b>+ ' + gained + '</b> 分 · 服务端判定正确 · 连对 <b>' + g.streak + '</b> 题';
      } else {
        const answerText = result.answerText || '';
        if (result.answerSealed || !answerText) {
          fb.innerHTML = (result.timeout ? '<b>时间到。</b>' : '<b>答错了。</b>')
            + ' 本题答案已封存，避免被脚本批量采集；答对后才会显示解析。';
        } else {
          fb.innerHTML = (result.timeout ? '<b>时间到。</b>' : '<b>答错了。</b>')
            + ' 正确答案：<b>' + esc(answerText) + '</b><br>' + esc(result.explain || '');
        }
      }
    }

    // 服务端已判定后，只按服务端返回的正确答案着色；客户端不再持有 answer。
    if (q && q.type === 'choice' && Array.isArray(q.options)) {
      const correctIdx = q.options.findIndex(o => String(o) === String(result.answerText));
      const options = $$('.option', $('#gameBody'));
      const selectedIdx = options.findIndex(el => el.classList.contains('selected'));
      options.forEach((el, idx) => {
        if (idx === correctIdx) el.classList.add('correct');
        else if (idx === selectedIdx) el.classList.add('wrong');
        el.setAttribute('aria-pressed', idx === selectedIdx ? 'true' : 'false');
      });
    }
    if (q && q.type === 'fill') {
      const input = $('#fillInput');
      if (input) input.classList.add(correct ? 'correct' : 'wrong');
    }

    const next = () => {
      if (!state.game || state.game.done) return;
      if (g.index + 1 >= g.questions.length) finishMatch();
      else renderQuizQuestion(g.index + 1);
    };
    g.nextTimer = setTimeout(next, correct ? 950 : 1450);
  }

  function submitErrorCopy(error, fallback) {
    const code = String((error && (error.code || (error.data && error.data.code))) || '');
    if (code === 'MULTI_CLIENT_ACTIVE') {
      return {
        title: '检测到多端冲突。',
        hint: '同一账号在另一个答题窗口活跃；关闭另一个窗口后约 15 秒自动恢复，本题未计分。'
      };
    }
    if (code === 'ANSWER_TOO_FAST') {
      return {
        title: '作答节奏过快。',
        hint: '系统正在校准提交节奏，请稍等片刻再试；本题未计分。'
      };
    }
    if (code === 'HUMAN_VERIFY_REQUIRED') {
      return {
        title: '需要真人安全校验。',
        hint: '请返回匹配入口完成一次安全校验后再开始计分对局。'
      };
    }
    if (code === 'HUMAN_PROOF_REQUIRED') {
      return {
        title: '未检测到真实作答。',
        hint: '请在题目区完成选择、输入或编辑后再提交；本题未计分。'
      };
    }
    if (code === 'MONITOR_OFFLINE' || code === 'MONITOR_STALE') {
      return {
        title: '监考链路未就绪。',
        hint: '请保持答题页在前台，等待监考 HUD 重新连接后再提交；本题未计分。'
      };
    }
    if (code === 'MONITOR_THIN') {
      return {
        title: '监考心跳不足。',
        hint: '本局有效监考时间过短，无法确认完整作答；请保持答题页在前台，等 HUD 稳定后重试。'
      };
    }
    if (code === 'MONITOR_GAP') {
      return {
        title: '监考心跳中断。',
        hint: '本局出现较长的监考断档，本题未计分；请保持答题页在前台后重试。'
      };
    }
    if (code === 'TIMEOUT_TOO_EARLY') {
      return {
        title: '超时提交过早。',
        hint: '服务端尚未确认本题到时，请等待计时结束后再提交；本题未计分。'
      };
    }
    return {
      title: '提交失败。',
      hint: '本题未计分，请检查监考心跳后重试。'
    };
  }

  async function submitQuizAnswer(g, choice, text, timeout) {
    if (!g || g.locked) return;
    g.locked = true;
    clearInterval(g.timer); g.timer = null;
    const q = g.questions[g.index];
    const body = { index: g.index, qid: q && q.id };
    if (timeout) body.timeout = true;
    else if (typeof choice === 'number') body.choice = choice;
    else body.answer = String(text == null ? '' : text);
    body.proof = window.AnswerProof ? window.AnswerProof.snapshot() : null;

    let lastError = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        if (!g.issuePromise) prepareQuestion(g);
        await g.issuePromise;
        body.issueId = g.issueId;
        const data = await API.progress(g.match.id, body);
        if (!data || !data.result) throw new Error('服务端没有返回判题结果');
        applyAnswerResult(g, q, data);
        return;
      } catch (err) {
        lastError = err;
        const code = (err && err.data && err.data.code) || (err && err.code);
        const retryMs = Number(err && err.data && err.data.retryAfterMs);
        if (code === 'ANSWER_TOO_FAST' && attempt === 0) {
          await sleep(Math.max(80, Math.min(1000, retryMs || 900)));
          continue;
        }
        if (code === 'QUESTION_NOT_ISSUED' && attempt === 0) {
          prepareQuestion(g);
          continue;
        }
        break;
      }
    }

    // 失败时不产生任何本地分数；允许用户再试，避免“网络失败=白答”。
    g.locked = false;
    const fb = $('#answerFeedback');
    if (fb) {
      const failure = submitErrorCopy(lastError, g.issueError);
      fb.className = 'answer-feedback show bad';
      fb.innerHTML = '<b>' + esc(failure.title) + '</b> ' + esc(failure.hint) + '<br><span style="color:var(--a-muted)">'
        + esc((lastError && lastError.message) || g.issueError || '网络或监考服务不可用') + '</span>';
    }
    $$('.option', $('#gameBody')).forEach(el => {
      el.classList.remove('disabled', 'selected', 'correct', 'wrong');
      el.removeAttribute('aria-disabled');
      el.setAttribute('aria-pressed', 'false');
    });
    const input = $('#fillInput');
    if (input) input.disabled = false;
    g.timer = setInterval(() => timerTick(g, null, () => {
      if (g.locked) return;
      submitQuizAnswer(g, null, null, true);
    }), 100);
  }

  /* ---------------- 输出实现模式 ---------------- */
  function renderCodeQuestion(index) {
    const g = state.game; if (!g) return;
    g.index = index; g.locked = false; g.qStart = Date.now(); g.timeLeft = g.duration = 90;
    if (window.AnswerProof) window.AnswerProof.reset();
    const task = g.questions[index];
    if (!task) { finishMatch(); return; }
    const lang = selectedLanguage(g.language);
    const side = sideHtml(g);
    $('#gameBody').innerHTML = '<div class="glass code-wrap">'
      + '<div class="code-head"><div><div class="eyebrow" style="font-size:8px">OUTPUT DUEL · ' + esc(lang.en) + '</div><h2>' + esc(task.title) + ' <span class="mono" style="font-size:9px;color:var(--a-muted);font-weight:400">' + esc(task.difficulty) + '</span></h2></div>'
      + '<div class="code-meta"><span class="q-tag lang">' + lang.name + '</span><span class="q-tag type">TASK ' + (index + 1) + ' / 3</span><span class="mono" style="font-size:9px;color:var(--a-muted)">STREAK ' + g.streak + '</span></div></div>'
      + '<div class="code-body"><div class="code-left">'
      + '<div class="code-prompt"><b>目标：</b>' + esc(task.prompt) + '</div>'
      + '<div class="terminal"><div class="term-head"><span class="term-dots"><i></i><i></i><i></i></span><span class="term-title">EXPECTED OUTPUT / 目标输出</span></div><div class="term-body"><span class="prompt-sign">$</span>' + esc(task.target) + '</div></div>'
      + '<div class="code-side-note"><span>⌘</span><span>输出需完全一致（忽略行尾空白）。通过一题会触发一次连杀音效；3 题全部提交后结算。</span></div>'
      + '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-danger btn-sm" id="forfeitBtn" type="button">认输退出</button><span class="mono" style="font-size:8px;color:var(--a-muted);align-self:center">SCORE 0–100 / TASK</span></div>'
      + '</div><div class="code-right"><div class="code-editor">'
      + '<div class="ed-head"><span class="ed-file">' + esc(lang.ext) + '</span><span class="ed-lang">' + esc(lang.en) + ' · LIVE JUDGE</span></div>'
      + '<textarea id="codeEditor" spellcheck="false" autocapitalize="off" autocomplete="off">' + esc(task.starter) + '</textarea>'
      + '<div class="ed-foot"><span class="hint">先运行看输出，再提交。90 秒内完成，提前提交有速度分。</span><div class="ed-actions"><button class="btn btn-ghost" id="runCodeBtn" type="button">运行</button><button class="btn btn-primary" id="submitCodeBtn" type="button">提交本题</button></div></div>'
      + '</div><div class="run-output" id="runOutput"></div></div></div></div>'
      + '<div style="margin-top:15px">' + side + '</div>';
    updateHud();
    scheduleQuestionVisible();
    prepareQuestion(g).catch(() => {});
    const ring = null;
    g.timer = setInterval(() => timerTick(g, ring, () => {
      if (g.locked) return;
      if (g.codeSubmitting) return;
      const ed = $('#codeEditor');
      if (ed) submitCode(true);
    }), 200);
    $('#codeEditor').addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); runCode(); }
      if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); submitCode(false); }
    });
  }
  async function runCode() {
    const g = state.game; if (!g || g.locked || g.codeSubmitting || g.done) return;
    const ed = $('#codeEditor'); if (!ed) return;
    const task = g.questions[g.index];
    const btn = $('#runCodeBtn');
    if (btn) { btn.disabled = true; btn.textContent = '运行中…'; }
    const out = $('#runOutput'); if (out) { out.className = 'run-output show'; out.textContent = '编译 / 运行中，请稍候…'; }
    const ev = await judgeTask(task, ed.value, g);
    if (!state.game || state.game !== g) return;
    if (out) {
      out.className = 'run-output show ' + (ev.outputMatch ? 'ok' : ev.run.ok ? '' : 'bad');
      out.innerHTML = '<b>' + (ev.outputMatch ? '✓ 输出匹配' : ev.run.ok ? '输出不匹配' : '运行失败') + '</b> · 预估 ' + ev.score + ' / 100<br>'
        + (ev.output ? 'stdout:<br>' + esc(ev.output) : '')
        + (ev.run.error ? '<br><span style="color:var(--a-red)">' + esc(ev.run.error).slice(0, 420) + '</span>' : '')
        + (ev.run.source === 'static' ? '<br><span style="color:var(--a-gold)">在线判题不可达，当前为结构评分预览，提交后仍会重试。</span>' : '');
    }
    if (btn) { btn.disabled = false; btn.textContent = '运行'; }
  }
  async function submitCode(auto) {
    const g = state.game; if (!g || g.codeSubmitting || g.done) return;
    if (g.locked && !auto) return;
    const ed = $('#codeEditor'); if (!ed) return;
    const task = g.questions[g.index];
    g.codeSubmitting = true;
    const btn = $('#submitCodeBtn'); if (btn) { btn.disabled = true; btn.textContent = '服务端评分中…'; }
    const out = $('#runOutput'); if (out) { out.className = 'run-output show'; out.textContent = '代码已交给服务端 Judge0 评分，请稍候…'; }
    if (g.timer) { clearInterval(g.timer); g.timer = null; }

    let data = null;
    let error = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        if (!g.issuePromise) prepareQuestion(g);
        await g.issuePromise;
        data = await API.progress(g.match.id, {
          index: g.index,
          qid: task && task.id,
          issueId: g.issueId,
          code: ed.value,
          timeout: Boolean(auto),
          proof: window.AnswerProof ? window.AnswerProof.snapshot() : null
        });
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
          prepareQuestion(g);
          continue;
        }
        break;
      }
    }

    if (!state.game || state.game !== g) return;
    g.codeSubmitting = false;
    if (!data || !data.result) {
      g.locked = false;
      if (btn) { btn.disabled = false; btn.textContent = '提交本题'; }
      if (out) {
        const failure = submitErrorCopy(error, null);
        out.className = 'run-output show bad';
        out.innerHTML = '<b>' + esc(failure.title) + '</b> ' + esc(failure.hint) + '<br><span style="color:var(--a-muted)">'
          + esc((error && error.message) || '网络或监考服务不可用') + '</span>';
      }
      g.timer = setInterval(() => timerTick(g, null, () => {
        if (g.locked) return;
        submitCode(true);
      }), 200);
      return;
    }

    const result = data.result;
    const score = Number(result.score || result.points || 0);
    g.locked = true;
    g.codeScores[g.index] = score;
    g.results[g.index] = result;
    g.answers[g.index] = { correct: Boolean(result.correct), score, done: true, timeMs: Number(result.timeMs || 0) };
    const authoritative = data.match && data.match.me && Number(data.match.me.score);
    g.score = Number.isFinite(authoritative) ? authoritative : (g.score + score);
    if (score >= 70) {
      g.streak += 1;
      g.maxStreak = Math.max(g.maxStreak, g.streak);
      playKill(equippedSoundId(), g.streak);
    } else {
      g.streak = 0;
    }
    updateHud();
    if (out) {
      const run = result.run || {};
      out.className = 'run-output show ' + (score >= 70 ? 'ok' : 'bad');
      out.innerHTML = '<b>' + (score >= 70 ? '✓ 通过' : '未通过') + ' · 本题 ' + score + ' / 100</b><br>'
        + (result.outputMatch ? '输出完全匹配。' : (run.ok ? '输出不匹配：<br>' + esc(result.output || '（空）') + '<br>期望：<br>' + esc(task.target) : '运行失败：' + esc(run.error || '未知错误')))
        + '<br><span style="color:var(--a-muted)">服务端判定 · 客户端分数已失效</span>';
    }
    if (btn) { btn.disabled = false; btn.textContent = '提交本题'; }
    g.nextTimer = setTimeout(() => {
      if (!state.game || state.game.done) return;
      if (g.index + 1 >= g.questions.length) finishMatch();
      else renderCodeQuestion(g.index + 1);
    }, 1900);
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
    return clamp(score, 0, 20);
  }
  async function judgeTask(task, code, g) {
    const run = await runInEnvironment(g.language, code);
    const outputMatch = run.ok && normalizeOut(run.output) === normalizeOut(task.target);
    const structure = structureScore(code, task);
    const runtimeScore = run.ok ? 10 : 0;
    const speed = Math.round(10 * clamp((g.duration - (Date.now() - g.qStart) / 1000) / g.duration, 0, 1));
    let score = (outputMatch ? 70 : 0) + structure + runtimeScore + speed;
    if (run.source === 'static') score = structure + speed;
    return { score: clamp(Math.round(score), 0, 100), outputMatch, structure, speed, run, output: run.output };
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
        signal: ctrl.signal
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

  /* ---------------- 结算 ---------------- */
  async function finishMatch() {
    const g = state.game; if (!g || g.finishing || g.done) return;
    g.finishing = true;
    clearGameTimers();
    if (g.nextTimer) clearTimeout(g.nextTimer);
    g.done = true;
    const score = g.score;
    const botScore = g.isBot ? g.botTarget : undefined;
    const main = $('#gameBody');
    if (main) {
      main.innerHTML = '<div class="glass game-main" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:360px;text-align:center">'
        + '<div class="loading" style="padding:0"><span class="spin"></span>正在结算对局</div>'
        + '<div class="mono" style="font-size:9px;color:var(--a-muted);margin-top:14px">SYNCING RESULT · ' + esc(g.match.id.slice(0, 8)) + '</div></div>';
    }
    let m = null, error = '';
    try {
      const data = await API.finish(g.match.id, score, botScore);
      m = unwrapMatch(data);
      if (!m && data && (data.status || data.winnerId || data.winner_id || data.me)) m = normalizeMatch(Object.assign({}, g.match, data));
      if (m && (m.status === 'playing' || m.status === 'ready' || m.status === 'active' || m.status === 'waiting' || m.waitingForOpponent) && !g.isBot) {
        m = await waitForOpponent(m.id, 30);
      }
    } catch (err) {
      error = err.message || '结算请求失败';
    }
    if (!m) m = localResult(score, error);
    if (!state.game || state.game !== g) return;
    showResult(m, error);
  }
  async function waitForOpponent(id, seconds) {
    const started = Date.now();
    while (Date.now() - started < seconds * 1000) {
      await sleep(1800);
      if (!state.game || state.game.done !== true) return null;
      try {
        const data = await API.getMatch(id);
        const m = normalizeMatch(unwrapMatch(data) || data);
        if (m && (m.status === 'finished' || m.winnerId || m.finishedAt || m.finished_at)) return m;
      } catch (e) {}
    }
    return localResult(state.game.score, '等待对手超时，已按当前分数本地结算');
  }
  function localResult(score, note) {
    const g = state.game;
    const opp = g ? g.opponentScore : 0;
    const myId = state.user ? state.user.id : '';
    const oppProfile = g ? g.match.opponent.profile : {};
    const win = score > opp;
    const draw = score === opp;
    const delta = g && g.isBot ? (win ? 12 : draw ? 0 : -10) : (win ? 24 : draw ? 0 : -24);
    return {
      id: g ? g.match.id : '',
      status: 'finished',
      mode: g ? g.mode : 'quiz',
      language: g ? g.language : 'java',
      isBot: g ? g.isBot : false,
      winnerId: draw ? null : (win ? myId : (oppProfile.id || 'opponent')),
      me: { score, delta, profile: state.user || {}, seasonPointsDelta: win ? 30 : draw ? 10 : 5, local: true },
      opponent: { score: opp, delta: -delta, profile: oppProfile },
      note: note || ''
    };
  }
  function showResult(m, error, customNote) {
    const g = state.game;
    if (!g) return;
    g.active = false;
    if (FG) FG.stop({ clear: true });
    clearGameTimers();
    const myProfile = (m.me && m.me.profile) || state.user || {};
    const oppProfile = (m.opponent && m.opponent.profile) || {};
    const myScore = num(m.me && m.me.score, g.score);
    const oppScore = num(m.opponent && m.opponent.score, g.opponentScore);
    const winnerId = m.winnerId || m.winner_id || '';
    const voided = Boolean(m.integrity && m.integrity.status === 'void');
    let outcome;
    if (voided) outcome = 'void';
    else if (!winnerId) outcome = myScore === oppScore ? 'draw' : myScore > oppScore ? 'win' : 'loss';
    else outcome = winnerId === (state.user && state.user.id) ? 'win' : 'loss';
    if (!voided && m.winnerSide && m.winnerSide === g.mySide) outcome = 'win';
    const tieBreak = !voided && Boolean(winnerId) && myScore === oppScore && !m.forfeitedBy;
    const label = voided ? 'VOID' : outcome === 'win' ? 'VICTORY' : outcome === 'loss' ? 'DEFEAT' : 'DRAW';
    const zh = voided
      ? '对局作废'
      : outcome === 'win'
        ? (tieBreak ? '同分 · 用时判定胜' : '胜利')
        : outcome === 'loss'
          ? (tieBreak ? '同分 · 用时判定负' : '惜败')
          : '平局';
    let delta = voided ? 0 : (m.me && m.me.delta != null ? num(m.me.delta, 0) : null);
    if (!voided && delta == null && m.status === 'finished' && winnerId) delta = g.isBot ? (outcome === 'win' ? 12 : -10) : (outcome === 'win' ? 24 : -24);
    if (delta == null) delta = 0;
    let pts = voided ? 0 : (m.me && (m.me.seasonPointsDelta != null ? m.me.seasonPointsDelta : m.me.pointsDelta));
    if (pts == null) pts = outcome === 'win' ? 30 : outcome === 'draw' ? 10 : 5;
    const mode = D.MODES[m.mode || g.mode] || D.MODES.quiz;
    const lang = selectedLanguage(m.language || g.language);
    const botDiff = D.botDifficulty(m.botDifficulty || g.botDifficulty || (oppProfile && oppProfile.difficulty));
    const note = voided
      ? '系统判定本局存在高风险自动化或异常作答，整局作废：不写入 rating、段位、赛季积分与战绩。'
      : customNote || (error ? '结算请求异常：' + error + '。本局以本地分数展示，可能未写入服务器。' : (m.me && m.me.local ? (m.note || '本局为本地结算。') : '本局已写入赛季战绩。'));
    const deltaCls = delta < 0 ? 'neg' : '';
    const beforeRating = state.user ? num(state.user.rating, 1000) : null;
    const afterRating = beforeRating != null ? Math.max(100, beforeRating + delta) : num(myProfile.rating, 1000);
    const beforeRank = rankOf(beforeRating != null ? beforeRating : afterRating);
    const afterRank = rankOf(afterRating);
    const rankLine = voided ? 'rating 未变动' : (beforeRating == null ? '' : (afterRank.current.name !== beforeRank.current.name
      ? (afterRank.current.min > beforeRank.current.min ? '晋级至 ' : '跌至 ') + afterRank.current.name + ' ' + afterRank.current.en
      : (afterRank.next ? '距 ' + afterRank.next.name + ' 还差 ' + Math.max(0, afterRank.next.min - afterRating) + ' 分' : '已达极光顶段')));
    const rankCls = afterRank.current.min < beforeRank.current.min ? 'neg' : 'gold';
    $('#resultCard').className = 'result-card ' + (voided || outcome === 'loss' ? 'defeat' : '');
    $('#resultInner').innerHTML = '<div class="result-kicker">' + (m.isBot ? 'AI MIRROR · ' + botDiff.en : 'RANKED 1V1') + ' · ' + esc(lang.name) + ' · ' + esc(mode.en) + '</div>'
      + '<div class="result-title">' + label + '</div><div class="result-sub">' + zh + ' · ' + esc(mode.name) + ' · ' + (m.isBot ? 'AI 镜像 · ' + botDiff.name : '真人对手') + '</div>'
      + '<div class="result-scoreline"><div class="rs-side"><img src="' + esc(avatarOf(myProfile)) + '" alt=""><div class="rs-name">' + esc(userDisplay(myProfile)) + '</div><div class="rs-score">' + myScore + '</div></div>'
      + '<div class="rs-vs">VS</div>'
      + '<div class="rs-side right"><img src="' + esc(avatarOf(oppProfile)) + '" alt=""><div class="rs-name">' + esc(userDisplay(oppProfile)) + '</div><div class="rs-score">' + oppScore + '</div></div></div>'
      + '<div class="result-deltas"><div class="rd-chip"><span>RATING</span><b class="' + deltaCls + '">' + (delta > 0 ? '+' : '') + delta + '</b></div>'
      + '<div class="rd-chip"><span>RANK</span><b class="' + rankCls + '">' + esc(afterRank.current.name) + '</b></div>'
      + '<div class="rd-chip"><span>SEASON PTS</span><b class="gold">+' + pts + '</b></div>'
      + '<div class="rd-chip"><span>MAX STREAK</span><b>' + g.maxStreak + '</b></div></div>'
      + '<div class="result-coinline" id="resultCoinLine" hidden><img src="./assets/icons/javacoin.svg?v=20261204z219" alt=""><span>爪哇币 / JAVA COIN</span><b id="resultCoinValue">结算中…</b></div>'
      + '<div class="result-actions"><button class="btn btn-primary btn-md" data-result-action="again" type="button">再来一局</button>'
      + '<button class="btn btn-ghost btn-md" data-result-action="home" type="button">返回竞技场</button>'
      + '<button class="btn btn-ghost btn-md" data-result-action="board" type="button">看排行</button></div>'
      + '<div class="result-meta">' + (tieBreak ? '双方同分，服务端按完成用时判定胜负。<br>' : '') + (rankLine ? '段位进度：' + esc(rankLine) + '<br>' : '') + esc(note) + '<br>' + esc(seasonLabel(state.season)) + ' · MATCH ' + esc(String(m.id || '').slice(0, 8)) + '</div>';
    $('#resultOverlay').classList.add('open');
    document.body.classList.add('no-scroll');
    if (state.user && m.id && !voided && !(m.me && m.me.local) && window.ArenaEconomy) {
      const line = $('#resultCoinLine');
      const value = $('#resultCoinValue');
      if (line) line.hidden = false;
      window.ArenaEconomy.awardMatch('1v1', m.id, { outcome }).then(result => {
        if (!value) return;
        if (!result || result.pending) {
          value.textContent = '待结算';
          value.className = 'pending';
        } else if (result.unlimited) {
          value.textContent = '∞ 无限 · 创始人账户';
          value.className = 'gain is-infinite';
        } else if (result.amount > 0) {
          value.textContent = '+' + result.amount + ' 爪哇币';
          value.className = 'gain';
          toast('本局爪哇币 +' + result.amount + '，余额 ' + window.ArenaEconomy.format(result.balance) + '。', 'gold');
        } else if (result.already) {
          value.textContent = '本局奖励已领取';
          value.className = 'muted';
        } else {
          value.textContent = '暂不可用';
          value.className = 'muted';
        }
      }).catch(() => {
        if (value) { value.textContent = '暂不可用'; value.className = 'muted'; }
      });
    }
    if (state.user && (!m.me || !m.me.local)) setTimeout(() => loadMe(true), 700);
  }
  function resetGame() {
    if (FG) FG.stop({ clear: true });
    antiCheatPending = null;
    clearGameTimers();
    if (state.game && state.game.nextTimer) clearTimeout(state.game.nextTimer);
    state.game = null; state.match = null;
    $('#resultOverlay').classList.remove('open');
    $('#gameBody').innerHTML = '';
    document.body.classList.remove('no-scroll');
  }
  async function forfeitMatch(opts) {
    if (!state.game) return;
    const skipConfirm = Boolean(opts && opts.skipConfirm);
    // 原生确认框可能触发 blur；先暂停监考，取消后再恢复。
    if (!skipConfirm) {
      const paused = FG && FG.pause ? FG.pause() : false;
      if (!window.confirm('认输并退出本局？本局会记为失败并结算；主动退出不计反作弊。')) {
        if (paused && FG) FG.resume();
        return;
      }
    }
    const id = state.game.match.id;
    // 主动退出先停监考，避免 API 请求期间的 pagehide/blur 被记成切屏。
    if (FG) FG.stop({ clear: true });
    clearGameTimers();
    state.game.done = true;
    try { await API.leave(id); } catch (err) {}
    resetGame();
    setView('home');
    toast('已认输退出本局（主动离场不计作弊）。', 'error');
    loadMe(true);
  }

  /* ---------------- 事件 ---------------- */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const adminBan = e.target.closest('[data-admin-ban]');
      if (adminBan) { adminBanUser(adminBan.dataset.adminBan, adminBan); return; }
      const adminUnban = e.target.closest('[data-admin-unban]');
      if (adminUnban) { adminUnbanUser(adminUnban.dataset.adminUnban); return; }
      const ledgerBtn = e.target.closest('[data-ledger]');
      if (ledgerBtn) {
        e.preventDefault();
        if (window.ArenaEconomy) window.ArenaEconomy.openLedger();
        else toast('爪哇币服务未加载，请刷新重试。', 'error');
        return;
      }
      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        const from = state.view;
        setView(viewBtn.dataset.view);
        if (viewBtn.classList.contains('nav-btn') && viewBtn.dataset.view === 'home'
          && from !== 'home' && state.view === 'home' && window.ArenaIntro) {
          window.ArenaIntro.play();
        }
        return;
      }
      const modeBtn = e.target.closest('[data-mode]');
      if (modeBtn) { openMatch(modeBtn.dataset.mode); return; }
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn) { openMatch('quiz', langBtn.dataset.lang); return; }
      const authBtn = e.target.closest('[data-auth]');
      if (authBtn) { openAuth(authBtn.dataset.auth); return; }
      const tabBtn = e.target.closest('[data-auth-tab]');
      if (tabBtn) { state.authMode = tabBtn.dataset.authTab; syncAuthTab(); return; }
      const playBtn = e.target.closest('[data-play-sound]');
      if (playBtn) { previewSound(playBtn.dataset.playSound, num(playBtn.dataset.soundN, 1)); return; }
      const buyBtn = e.target.closest('[data-buy]');
      if (buyBtn) { buySound(buyBtn.dataset.buy, buyBtn); return; }
      const equipBtn = e.target.closest('[data-equip]');
      if (equipBtn) {
        const pack = D.soundPack(equipBtn.dataset.equip);
        previewSound(pack.id, 1);
        equipSound(pack.id);
        return;
      }
      const avBtn = e.target.closest('[data-avatar]');
      if (avBtn) { state.edit.avatar = avBtn.dataset.avatar; state.edit.avatarImage = ''; renderAvatarPicker(); return; }
      const cardBtn = e.target.closest('[data-card]');
      if (cardBtn) { state.edit.card = cardBtn.dataset.card; state.edit.cardImage = ''; renderCardPicker(); return; }
      const setOpponent = e.target.closest('[data-set-opponent]');
      if (setOpponent) { state.matchSetup.opponent = setOpponent.dataset.setOpponent === 'bot' ? 'bot' : 'human'; renderMatchSetup(); return; }
      const setDifficulty = e.target.closest('[data-set-difficulty]');
      if (setDifficulty) { state.matchSetup.difficulty = setDifficulty.dataset.setDifficulty; renderMatchSetup(); return; }
      const setLang = e.target.closest('[data-set-lang]');
      if (setLang) { state.matchSetup.language = setLang.dataset.setLang; renderMatchSetup(); return; }
      const setMode = e.target.closest('[data-set-mode]');
      if (setMode) { state.matchSetup.mode = setMode.dataset.setMode; if (state.matchSetup.mode === 'code') state.matchSetup.quizType = 'mixed'; renderMatchSetup(); return; }
      const setType = e.target.closest('[data-set-type]');
      if (setType) { state.matchSetup.quizType = setType.dataset.setType; renderMatchSetup(); return; }
      const startBtn = e.target.closest('#startQueueBtn');
      if (startBtn) { startQueue(); return; }
      const botBtn = e.target.closest('#botMatchBtn');
      if (botBtn) { startBot(false); return; }
      const cancelBtn = e.target.closest('#cancelQueueBtn');
      if (cancelBtn) { cancelQueue(false); return; }
      const matchedCancel = e.target.closest('#matchedCancelBtn');
      if (matchedCancel) { resetMatched(); closeMatchModal(); return; }
      const resultBtn = e.target.closest('[data-result-action]');
      if (resultBtn) { resultAction(resultBtn.dataset.resultAction); return; }
    });

    function goArenaHome() {
      const from = state.view;
      setView('home');
      if (from !== 'home' && state.view === 'home' && window.ArenaIntro) window.ArenaIntro.play();
    }
    $('#brandHome').addEventListener('click', goArenaHome);
    $('#brandHome').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') goArenaHome(); });
    $('#heroMatchBtn').addEventListener('click', () => openMatch('quiz', null, null, 'human'));
    $('#heroBotBtn')?.addEventListener('click', () => openBotMatch('quiz'));
    $('#profileMatchBtn').addEventListener('click', () => openMatch('quiz', null, null, 'human'));
    $('#loginBtn')?.addEventListener('click', () => openAuth('login'));
    $('#registerBtn')?.addEventListener('click', () => openAuth('register'));
    $('#authForm').addEventListener('submit', submitAuth);
    $('#authModalClose').addEventListener('click', closeAuth);
    $('#guestBtn').addEventListener('click', () => { closeAuth(); setView('home'); toast('游客模式：可浏览题库、排行与音效，竞技匹配需要登录。'); });
    $('#matchModalClose').addEventListener('click', () => { if (state.game && state.game.active) return; resetMatched(); closeMatchModal(); });
    $('#editProfileBtn').addEventListener('click', () => {
      $('#editPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => $('#editNickname').focus(), 420);
    });
    $('#saveProfileBtn').addEventListener('click', saveProfile);
    $('#avatarUploadBtn')?.addEventListener('click', () => $('#avatarFile').click());
    $('#cardUploadBtn')?.addEventListener('click', () => $('#cardFile').click());
    $('#avatarFile')?.addEventListener('change', () => uploadProfileImage('avatar'));
    $('#cardFile')?.addEventListener('change', () => uploadProfileImage('card'));
    $('#avatarResetBtn')?.addEventListener('click', () => {
      state.edit.avatarImage = '';
      renderAvatarPicker();
    });
    $('#cardResetBtn')?.addEventListener('click', () => {
      state.edit.cardImage = '';
      renderCardPicker();
    });
    $('#logoutBtn').addEventListener('click', logout);
    $('#profileRefreshBtn').addEventListener('click', () => {
      loadMe(); loadLeaderboard(true);
      if (state.user && state.user.isAdmin) loadAdminOverview(true);
      toast('正在刷新…');
    });
    $('#adminRefreshBtn')?.addEventListener('click', () => { loadAdminOverview(true); toast('正在刷新账号与作弊记录…'); });
    $('#adminSearch')?.addEventListener('input', (e) => { state.admin.query = e.target.value || ''; renderAdminPanel(); });
    $('#adminFilter')?.addEventListener('change', (e) => { state.admin.filter = e.target.value || 'all'; renderAdminPanel(); });
    $('#adminGrantBtn')?.addEventListener('click', adminGrantCoins);
    $('#transferBtn')?.addEventListener('click', transferCoins);
    $('#transferNote')?.addEventListener('input', updateTransferNoteCount);
    $('#transferInboxRefresh')?.addEventListener('click', () => loadTransferInbox(true));
    updateTransferNoteCount();
    updateTransferE2EHint();
    $('#transferAmount')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); transferCoins(); }
    });
    $('#transferTo')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); $('#transferAmount')?.focus(); }
    });
    $('#adminGrantAmount')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); adminGrantCoins(); }
    });
    $('#adminUnbanBtn')?.addEventListener('click', adminUnbanByInput);
    $('#adminUnbanTarget')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); adminUnbanByInput(); }
    });
    $('#adminDeleteBtn')?.addEventListener('click', adminDeleteByInput);
    $('#adminDeleteTarget')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); adminDeleteByInput(); }
    });
    $('#gameBody').addEventListener('click', (e) => {
      const opt = e.target.closest('[data-opt]');
      if (opt) { answerChoice(num(opt.dataset.opt, 0)); return; }
      if (e.target.closest('#fillSubmit')) { answerFill(); return; }
      if (e.target.closest('#runCodeBtn')) { runCode(); return; }
      if (e.target.closest('#submitCodeBtn')) { submitCode(false); return; }
      if (e.target.closest('#forfeitBtn')) { forfeitMatch(); return; }
    });
    $('#gameBody').addEventListener('keydown', (e) => {
      if (e.target.id === 'fillInput' && e.key === 'Enter') { e.preventDefault(); answerFill(); }
    });
    $('#resultInner').addEventListener('click', (e) => {
      const b = e.target.closest('[data-result-action]');
      if (b) resultAction(b.dataset.resultAction);
    });
    document.addEventListener('keydown', (e) => {
      const authModal = $('#authModal');
      if (authModal && authModal.classList.contains('open')) {
        if (e.key === 'Escape') { e.preventDefault(); closeAuth(); return; }
        if (e.key === 'Tab') { trapFocus(authModal, e); return; }
      }
      const matchModal = $('#matchModal');
      if (matchModal && matchModal.classList.contains('open') && !(state.game && state.game.active)) {
        if (e.key === 'Escape') { e.preventDefault(); resetMatched(); closeMatchModal(); return; }
        if (e.key === 'Tab') { trapFocus(matchModal, e); return; }
      }
      if (e.key !== 'Escape') return;
      if ($('#resultOverlay').classList.contains('open')) return;
    });
    window.addEventListener('hashchange', () => {
      const h = location.hash.replace('#', '');
      if (['home', 'profile', 'sounds', 'board'].includes(h)) setView(h);
    });
  }
  function resetMatched() {
    if (state.matchedTimer) { clearInterval(state.matchedTimer); state.matchedTimer = null; }
    state.queue.cancelled = true;
    clearQueueTimers();
    state.queue.ticketId = null;
    if (state.game && !state.game.active) state.game = null;
  }
  function resultAction(action) {
    if (action === 'again') {
      const setup = state.match ? {
        language: state.match.language || state.matchSetup.language,
        mode: state.match.mode || state.matchSetup.mode,
        quizType: state.match.quizType || state.match.quiz_type || state.matchSetup.quizType,
        opponent: state.match.isBot ? 'bot' : 'human',
        difficulty: state.match.botDifficulty || state.matchSetup.difficulty
      } : { ...state.matchSetup };
      resetGame();
      state.matchSetup.difficulty = setup.difficulty || 'standard';
      setTimeout(() => openMatch(setup.mode, setup.language, setup.quizType, setup.opponent), 180);
    } else if (action === 'board') {
      resetGame(); setView('board'); loadLeaderboard(true);
    } else {
      resetGame(); setView('home');
    }
  }

  /* ---------------- 初始化 ---------------- */
  async function loadSeason() {
    try {
      const data = await API.season();
      if (data) state.season = normSeason(data);
    } catch (e) {}
    renderSeason();
  }
  function renderAll() {
    renderSeason();
    updateAuthUI();
    renderHome();
    if (state.view === 'profile') renderProfile();
    if (state.view === 'sounds') renderSounds();
  }
  function bindIntroSettings() {
    const toggle = $('#introEnabledToggle');
    const preview = $('#introPreviewBtn');
    const intro = window.ArenaIntro;
    if (!toggle || toggle.dataset.introBound === '1') return;
    toggle.dataset.introBound = '1';
    if (intro) toggle.checked = intro.isEnabled();
    toggle.addEventListener('change', () => {
      if (!window.ArenaIntro) return;
      const enabled = Boolean(toggle.checked);
      window.ArenaIntro.setEnabled(enabled);
      toast(enabled ? '开屏动画已开启 · 下次进入生效' : '开屏动画已关闭 · 之后可直接进入', enabled ? 'success' : 'info');
    });
    if (preview) {
      preview.addEventListener('click', () => {
        if (!window.ArenaIntro) return;
        if (!window.ArenaIntro.play({ force: true })) toast('过场正在播放，请稍候。', 'info');
      });
    }
    document.addEventListener('arena:intro-enabled', (event) => {
      const enabled = Boolean(event && event.detail && event.detail.enabled);
      toggle.checked = enabled;
    });
  }

  async function init() {
    bindEvents();
    bindIntroSettings();
    renderSeason();
    // 先用上次登录缓存占位，避免已登录用户首屏闪出“登录/注册”。
    if (API.loggedIn) {
      const cached = readCachedUser();
      if (cached) state.user = cached;
    }
    renderHome();
    updateAuthUI();
    renderBoard();
    if (location.hash) {
      const h = location.hash.replace('#', '');
      if (['home', 'profile', 'sounds', 'board'].includes(h)) {
        state.view = h;
        $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + h));
        $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === h));
      }
    }
    loadSeason();
    loadLeaderboard(true);
    if (window.ArenaEconomy) {
      window.ArenaEconomy.onGrant((grant) => {
        if (!grant || !grant.amount) return;
        if (window.ArenaEconomy.state.unlimited) return;
        if (grant.kind === 'welcome') toast('新用户见面礼 +100 爪哇币已到账。', 'gold');
        else if (grant.kind === 'season_top') toast('赛季周榜第一 · +50 爪哇币已到账。', 'gold');
        else if (grant.kind === 'team_top') toast('战队周榜第一 · +10 爪哇币已到账。', 'gold');
      });
      window.ArenaEconomy.onChange(() => {
        renderHomeSounds();
        if (state.view === 'sounds') renderSounds();
      });
    }
    await loadMe(true);
    if (window.ArenaEconomy) window.ArenaEconomy.bindUser(state.user);
    renderHome();
    if (state.view === 'profile') renderProfile();
    if (state.view === 'sounds') renderSounds();
    // 后台健康检查，不打扰用户；仅用于确认服务器状态
    API.health().then(() => { state.serverOnline = true; }).catch(() => { state.serverOnline = false; });
  }

  window.Arena = {
    state,
    openMatch,
    openAuth,
    setView,
    startQueue,
    startBot,
    renderAll,
    rankOf
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
