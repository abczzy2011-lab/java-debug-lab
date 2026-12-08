(function () {
  'use strict';

  const API = window.ArenaAPI;
  const $ = (sel) => document.querySelector(sel);
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = window.matchMedia('(pointer: coarse)');
  const MAX_IMAGE_FILE = 15 * 1024 * 1024;
  const IMAGE_TARGET = 680000;
  const IMAGE_HARD_LIMIT = 890000;

  const els = {
    authSlot: $('#chatAuthSlot'),
    guest: $('#chatGuest'),
    shell: $('#chatShell'),
    threadList: $('#threadList'),
    threadFilter: $('#threadFilter'),
    threadCount: $('#threadCount'),
    friendCount: $('#friendCount'),
    unreadCount: $('#unreadCount'),
    requestBadge: $('#requestBadge'),
    newFriendBtn: $('#newFriendBtn'),
    requestsBtn: $('#requestsBtn'),
    emptyAddFriend: $('#emptyAddFriend'),
    emptyAddLabel: $('#emptyAddLabel'),
    empty: $('#chatEmpty'),
    active: $('#chatActive'),
    back: $('#chatBack'),
    peerAvatar: $('#peerAvatar'),
    peerName: $('#peerName'),
    peerMeta: $('#peerMeta'),
    introPeerName: $('#introPeerName'),
    chatDayLabel: $('#chatDayLabel'),
    messageList: $('#messageList'),
    messageRows: $('#messageRows'),
    input: $('#messageInput'),
    sendBtn: $('#sendBtn'),
    pickImageBtn: $('#pickImageBtn'),
    imageInput: $('#imageInput'),
    imagePreview: $('#imagePreview'),
    previewImage: $('#previewImage'),
    previewSize: $('#previewSize'),
    removeImageBtn: $('#removeImageBtn'),
    toast: $('#chatToast'),
    friendModal: $('#friendModal'),
    friendModalClose: $('#friendModalClose'),
    friendModalDone: $('#friendModalDone'),
    friendSearchInput: $('#friendSearchInput'),
    friendSearchBtn: $('#friendSearchBtn'),
    friendSearchResults: $('#friendSearchResults'),
    incomingList: $('#incomingList'),
    outgoingList: $('#outgoingList'),
    incomingCount: $('#incomingCount'),
    outgoingCount: $('#outgoingCount'),
    lightbox: $('#imageLightbox'),
    lightboxImage: $('#lightboxImage'),
    lightboxClose: $('#lightboxClose'),
  };

  const state = {
    user: null,
    threads: [],
    friends: [],
    incoming: [],
    outgoing: [],
    searchResults: [],
    searchQuery: '',
    activePeer: null,
    messages: [],
    latestId: 0,
    openToken: 0,
    pendingImage: null,
    sending: false,
    pollTimer: null,
    pollBusy: false,
    metaTimer: null,
    metaBusy: false,
    liveController: null,
    liveToken: 0,
    longPollSupported: null,
    pendingSeq: 0,
    lastFriendPoll: 0,
    lastThreadPoll: 0,
    searchTimer: null,
    searchToken: 0,
    toastTimer: null,
  };

  /* ---------- tiny helpers ---------- */
  function avatarOf(user) {
    const image = user && (user.avatarImage || user.avatar_image);
    if (/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(String(image || ''))) return image;
    const id = String((user && user.avatar) || '');
    return './assets/img/arena/avatars/' + (/^aurora-[1-8]$/.test(id) ? id : 'aurora-1') + '.svg';
  }
  function nameOf(user) {
    return String((user && (user.nickname || user.username)) || 'Player');
  }
  function cachedProfile() {
    try {
      const raw = localStorage.getItem('arena_profile_v1');
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && (parsed.id === 'preview-user' || parsed.username === 'preview')) return null;
      return parsed;
    } catch (_) { return null; }
  }
  function clearCachedProfile() {
    try { localStorage.removeItem('arena_profile_v1'); } catch (_) {}
  }
  function toast(message, isError) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.toggle('error', !!isError);
    els.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2800);
  }
  function timeOf(ts) {
    const n = Number(ts || 0);
    return n ? new Date(n) : null;
  }
  function dayKey(ts) {
    const d = timeOf(ts);
    if (!d) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function isToday(ts) {
    return dayKey(ts) === dayKey(Date.now());
  }
  function formatClock(ts) {
    const d = timeOf(ts);
    if (!d) return '';
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function formatDay(ts) {
    const d = timeOf(ts);
    if (!d) return '今天';
    if (isToday(ts)) return '今天';
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (dayKey(ts) === dayKey(yesterday.getTime())) return '昨天';
    const sameYear = d.getFullYear() === new Date().getFullYear();
    return sameYear ? (d.getMonth() + 1) + '月' + d.getDate() + '日' : d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
  }
  function formatThreadTime(ts) {
    if (!ts) return '';
    if (isToday(ts)) return formatClock(ts);
    const d = timeOf(ts);
    if (!d) return '';
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (dayKey(ts) === dayKey(yesterday.getTime())) return '昨天';
    return (d.getMonth() + 1) + '/' + d.getDate();
  }
  function isNearBottom() {
    if (!els.messageList) return true;
    return els.messageList.scrollHeight - els.messageList.scrollTop - els.messageList.clientHeight < 140;
  }
  function scrollMessages(smooth) {
    if (!els.messageList) return;
    els.messageList.scrollTo({
      top: els.messageList.scrollHeight,
      behavior: smooth && !prefersReduced.matches ? 'smooth' : 'auto',
    });
  }
  function handleApiError(err, fallback) {
    if (err && err.status === 401) {
      API.clearToken();
      clearCachedProfile();
      stopPolling();
      showGuest();
      toast('登录已过期，请重新登录。', true);
      return true;
    }
    if (err && err.code === 'NOT_FRIENDS') {
      closeThread();
      loadThreads().catch(() => {});
      toast('你们已经不是好友了。', true);
      return true;
    }
    toast((err && err.message) || fallback || '网络开小差了，请稍后再试。', true);
    return false;
  }

  /* ---------- auth ---------- */
  function showGuest() {
    if (els.guest) els.guest.hidden = false;
    if (els.shell) els.shell.hidden = true;
    if (els.authSlot) {
      els.authSlot.innerHTML = '<a class="btn btn-ghost btn-sm" href="./login.html?next=chat.html&v=20261204z218">登录</a>'
        + '<a class="btn btn-primary btn-sm" href="./login.html?tab=register&next=chat.html&v=20261204z218">注册</a>';
    }
    state.user = null;
    state.activePeer = null;
    state.threads = [];
    state.messages = [];
  }

  function renderAuth(user) {
    if (!els.authSlot) return;
    const name = nameOf(user);
    const rating = user && user.rating != null ? String(user.rating) : '';
    els.authSlot.innerHTML = '<a class="user-chip" href="./arena.html?v=20261204z218" title="打开个人主页">'
      + '<img src="' + esc(avatarOf(user)) + '" alt="">'
      + '<b>' + esc(name) + '</b>'
      + (rating ? '<span class="rating">' + esc(rating) + '</span>' : '')
      + '</a>'
      + '<button class="btn btn-ghost btn-sm" id="chatLogoutBtn" type="button">退出</button>';
    const btn = $('#chatLogoutBtn');
    if (btn) {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.textContent = '退出中…';
        try { await API.logout(); } catch (_) {}
        API.clearToken();
        clearCachedProfile();
        stopPolling();
        state.activePeer = null;
        showGuest();
        toast('已退出登录。');
      });
    }
  }

  async function initAuth() {
    if (!API) {
      showGuest();
      return;
    }
    if (!API.loggedIn) {
      showGuest();
      return;
    }
    els.authSlot.innerHTML = '<span class="auth-booting" role="status"><i></i>身份验证中…</span>';
    let user = null;
    try {
      const data = await API.me();
      const live = data && (data.user || data.me || data);
      if (live && (live.username || live.nickname)) user = live;
    } catch (err) {
      if (err && err.status === 401) {
        API.clearToken();
        clearCachedProfile();
        showGuest();
        return;
      }
      // Keep the cached profile when the API is briefly unreachable.
    }
    user = user || cachedProfile();
    if (!user) user = { nickname: 'Player', username: 'player', rating: 1000, avatar: 'aurora-1' };
    state.user = user;
    renderAuth(user);
    els.guest.hidden = true;
    els.shell.hidden = false;
    await bootChat();
  }

  async function bootChat() {
    if (els.threadList) {
      els.threadList.innerHTML = '<div class="chat-skeleton" aria-hidden="true"><i></i><div><b></b><span></span></div></div>'
        + '<div class="chat-skeleton" aria-hidden="true"><i></i><div><b></b><span></span></div></div>';
    }
    const [friendResult, threadResult] = await Promise.allSettled([loadFriends(), loadThreads()]);
    if (friendResult.status === 'rejected') handleApiError(friendResult.reason, '好友列表读取失败。');
    if (threadResult.status === 'rejected') handleApiError(threadResult.reason, '会话列表读取失败。');
    startPolling();
    const wanted = new URLSearchParams(location.search).get('peer');
    if (wanted) {
      const target = state.threads.find((thread) => thread.user.id === wanted);
      if (target) openThread(target);
    }
  }

  /* ---------- data ---------- */
  async function loadFriends() {
    const data = await API.friendList();
    state.friends = Array.isArray(data.friends) ? data.friends : [];
    state.incoming = Array.isArray(data.incoming) ? data.incoming : [];
    state.outgoing = Array.isArray(data.outgoing) ? data.outgoing : [];
    state.lastFriendPoll = Date.now();
    renderRequestBadge();
    renderFriendLists();
  }

  async function loadThreads() {
    const data = await API.dmThreads();
    state.threads = Array.isArray(data.threads) ? data.threads : [];
    state.lastThreadPoll = Date.now();
    renderThreads();
    updateCounts();
    if (state.activePeer) {
      const current = state.threads.find((thread) => thread.user.id === state.activePeer.id);
      if (!current) {
        closeThread();
      } else {
        state.activePeer = current.user;
        renderPeer(current.user);
      }
    }
  }

  function renderRequestBadge() {
    const count = state.incoming.length;
    if (els.requestBadge) {
      els.requestBadge.textContent = String(count);
      els.requestBadge.hidden = !count;
    }
    if (els.incomingCount) els.incomingCount.textContent = String(count);
    if (els.outgoingCount) els.outgoingCount.textContent = String(state.outgoing.length);
  }

  function updateCounts() {
    if (els.emptyAddLabel) {
      els.emptyAddLabel.textContent = state.threads.length ? '添加更多好友' : '添加第一个好友';
    }
    if (els.threadCount) els.threadCount.textContent = String(state.threads.length);
    if (els.friendCount) els.friendCount.textContent = String(state.threads.length);
    if (els.unreadCount) {
      els.unreadCount.textContent = String(state.threads.reduce((sum, thread) => sum + Number(thread.unread || 0), 0));
    }
  }

  function threadMatches(thread, query) {
    if (!query) return true;
    const q = query.toLowerCase();
    return nameOf(thread.user).toLowerCase().includes(q)
      || String(thread.user.username || '').toLowerCase().includes(q);
  }

  function renderThreads() {
    if (!els.threadList) return;
    const query = String(els.threadFilter && els.threadFilter.value || '').trim();
    const items = state.threads.filter((thread) => threadMatches(thread, query));
    if (!items.length) {
      if (!state.threads.length) {
        els.threadList.innerHTML = '<div class="thread-empty"><b>还没有好友</b>添加好友后，这里会出现你们的私聊入口。<br><button class="btn btn-ghost btn-sm" type="button" data-action="open-friends" style="margin-top:11px">去添加</button></div>';
      } else {
        els.threadList.innerHTML = '<div class="thread-empty"><b>没有找到</b>换一个昵称或用户名试试。</div>';
      }
      return;
    }
    els.threadList.innerHTML = items.map((thread) => {
      const peer = thread.user;
      const last = thread.lastMessage;
      const preview = !last ? '新好友 · 打个招呼'
        : (last.kind === 'image' || last.preview === '[图片]' ? '图片' : (last.preview || ''));
      const isImage = !!(last && (last.kind === 'image' || last.preview === '[图片]'));
      const active = state.activePeer && state.activePeer.id === peer.id;
      return '<button class="thread-item' + (active ? ' active' : '') + '" type="button" data-peer-id="' + esc(peer.id) + '" aria-label="和 ' + esc(nameOf(peer)) + ' 聊天">'
        + '<img class="thread-avatar" src="' + esc(avatarOf(peer)) + '" alt="" loading="lazy">'
        + '<div class="thread-main"><div class="thread-name-line"><span class="thread-name">' + esc(nameOf(peer)) + '</span><i class="thread-friend-dot"></i></div>'
        + '<div class="thread-preview' + (isImage ? ' image-preview-text' : '') + '">' + esc(preview) + '</div></div>'
        + '<div class="thread-side"><span class="thread-time">' + esc(formatThreadTime(thread.lastAt)) + '</span>'
        + (thread.unread ? '<b class="unread-dot">' + esc(thread.unread > 99 ? '99+' : thread.unread) + '</b>' : '')
        + '</div></button>';
    }).join('');
  }

  /* ---------- conversation ---------- */
  function renderPeer(peer) {
    if (!peer) return;
    if (els.peerAvatar) els.peerAvatar.src = avatarOf(peer);
    if (els.peerAvatar) els.peerAvatar.alt = nameOf(peer);
    if (els.peerName) els.peerName.textContent = nameOf(peer);
    if (els.peerMeta) {
      const rating = peer.rating != null ? 'RATING ' + peer.rating : '好友';
      els.peerMeta.textContent = '好友 · ' + rating;
    }
    if (els.introPeerName) els.introPeerName.textContent = nameOf(peer);
    if (els.input) els.input.placeholder = '发消息给' + nameOf(peer) + '…';
  }

  function findThreadByPeer(peerId) {
    return state.threads.find((thread) => thread.user.id === peerId) || null;
  }

  async function openThread(thread) {
    if (!thread || !thread.user) return;
    stopThreadLive();
    state.activePeer = thread.user;
    state.messages = [];
    state.latestId = 0;
    state.openToken += 1;
    const token = state.openToken;
    els.empty.hidden = true;
    els.active.hidden = false;
    els.shell.classList.add('mobile-chat-open');
    els.imagePreview.hidden = true;
    state.pendingImage = null;
    els.imageInput.value = '';
    els.input.value = '';
    autoGrow();
    updateSendState();
    renderPeer(thread.user);
    renderThreads();
    if (els.messageRows) els.messageRows.innerHTML = '<div class="chat-inline-loading"><span class="spin"></span>正在接入频道</div>';
    if (els.chatDayLabel && els.chatDayLabel.parentElement) els.chatDayLabel.parentElement.hidden = true;
    try {
      const incoming = await loadMessages(true, token);
      if (state.openToken !== token) return;
      if ((incoming || []).some((msg) => msg.senderId !== (state.user && state.user.id) && !msg.readAt)) {
        await markRead(thread.user.id);
      }
      if (state.openToken === token) startThreadLive();
      if (!coarsePointer.matches) els.input.focus();
    } catch (err) {
      if (state.openToken === token) handleApiError(err, '消息读取失败。');
    }
  }

  function closeThread() {
    stopThreadLive();
    state.activePeer = null;
    state.messages = [];
    state.latestId = 0;
    state.openToken += 1;
    if (els.active) els.active.hidden = true;
    if (els.empty) els.empty.hidden = false;
    if (els.shell) els.shell.classList.remove('mobile-chat-open');
    if (els.messageRows) els.messageRows.innerHTML = '';
    renderThreads();
  }

  function mergeMessages(list) {
    const map = new Map(state.messages.map((msg) => [msg.id, msg]));
    for (const msg of list || []) map.set(msg.id, msg);
    state.messages = Array.from(map.values()).sort((a, b) => {
      const ap = String(a.id).indexOf('pending-') === 0;
      const bp = String(b.id).indexOf('pending-') === 0;
      if (ap !== bp) return ap ? 1 : -1;
      const ai = Number(a.id);
      const bi = Number(b.id);
      if (Number.isFinite(ai) && Number.isFinite(bi) && ai !== bi) return ai - bi;
      return Number(a.createdAt || 0) - Number(b.createdAt || 0);
    });
    for (const msg of state.messages) state.latestId = Math.max(state.latestId, Number(msg.id || 0));
  }

  function reconcilePending(incoming) {
    if (!incoming || !incoming.length) return;
    state.messages = state.messages.filter((msg) => {
      if (!msg.pending) return true;
      const hit = incoming.some((item) => !item.pending &&
        item.senderId === msg.senderId &&
        item.kind === msg.kind &&
        (msg.kind === 'image' ? item.image === msg.image : String(item.text || '') === String(msg.text || '')));
      return !hit;
    });
  }

  function pendingMessage(payload) {
    return {
      id: 'pending-' + (++state.pendingSeq),
      senderId: (state.user && state.user.id) || '',
      kind: payload.kind === 'image' ? 'image' : 'text',
      text: payload.text || '',
      image: payload.image || '',
      createdAt: Date.now(),
      pending: true,
    };
  }

  async function loadMessages(initial, token, opts = {}) {
    if (!state.activePeer) return [];
    const peerId = state.activePeer.id;
    const since = initial ? 0 : state.latestId;
    const wait = initial ? 0 : Math.max(0, Number(opts.wait) || 0);
    const data = await API.dmMessages(peerId, since, 30, wait, opts.signal ? { signal: opts.signal } : {});
    if (state.openToken !== token || !state.activePeer || state.activePeer.id !== peerId) return [];
    if (wait > 0) state.longPollSupported = Boolean(data.longPoll);
    const incoming = Array.isArray(data.messages) ? data.messages : [];
    if (initial) {
      state.messages = incoming.slice();
      state.latestId = Number(data.latestId || 0);
      if (incoming.length) state.latestId = Math.max(state.latestId, ...incoming.map((msg) => Number(msg.id || 0)));
    } else {
      reconcilePending(incoming);
      mergeMessages(incoming);
    }
    if (data.peer) {
      state.activePeer = data.peer;
      renderPeer(data.peer);
    }
    const stick = initial || isNearBottom() || incoming.some((msg) => msg.senderId === (state.user && state.user.id));
    if (initial || incoming.length) renderMessages();
    if (incoming.length) updateThreadAfterMessage(incoming[incoming.length - 1]);
    if (stick && (initial || incoming.length)) scrollMessages(!initial);
    return incoming;
  }

  function messageRow(msg, animate) {
    const mine = state.user && msg.senderId === state.user.id;
    const user = mine ? state.user : state.activePeer;
    const body = msg.kind === 'image'
      ? '<div class="msg-bubble image-bubble"><img src="' + esc(msg.image) + '" alt="聊天图片" loading="lazy" data-lightbox="' + esc(msg.image) + '" tabindex="0" role="button" aria-label="查看大图"></div>'
      : '<div class="msg-bubble">' + esc(msg.text) + '</div>';
    const stateText = msg.pending ? '发送中' : (msg.readAt ? '已读' : '已发送');
    const stateClass = 'msg-state' + (!msg.pending && msg.readAt ? ' read' : '');
    const meta = '<div class="msg-meta"><span>' + esc(formatClock(msg.createdAt)) + '</span>'
      + (mine ? '<span class="' + stateClass + '">' + stateText + '</span>' : '')
      + '</div>';
    return '<div class="msg-row' + (mine ? ' mine' : '') + (msg.pending ? ' pending' : '') + (animate ? ' msg-enter' : '') + '" data-msg-id="' + esc(msg.id) + '">'
      + '<img class="msg-avatar" src="' + esc(avatarOf(user)) + '" alt="" loading="lazy">'
      + '<div class="msg-stack">' + body + meta + '</div></div>';
  }

  function renderMessages() {
    if (!els.messageRows) return;
    if (!state.messages.length) {
      els.messageRows.innerHTML = '<div class="chat-zero"><b>频道已建立</b>还没有消息。发第一句吧。</div>';
      if (els.chatDayLabel && els.chatDayLabel.parentElement) els.chatDayLabel.parentElement.hidden = true;
      return;
    }
    const dayDivider = els.chatDayLabel && els.chatDayLabel.parentElement;
    if (dayDivider) {
      dayDivider.hidden = false;
      els.chatDayLabel.textContent = formatDay(state.messages[0].createdAt);
    }
    const renderedIds = new Set(Array.from(els.messageRows.querySelectorAll('[data-msg-id]')).map((row) => row.getAttribute('data-msg-id')));
    let lastDay = dayKey(state.messages[0].createdAt);
    let html = '';
    state.messages.forEach((msg, index) => {
      const currentDay = dayKey(msg.createdAt);
      if (index > 0 && currentDay !== lastDay) {
        html += '<div class="chat-day-divider msg-day"><span>' + esc(formatDay(msg.createdAt)) + '</span></div>';
        lastDay = currentDay;
      }
      html += messageRow(msg, !renderedIds.has(String(msg.id)));
    });
    els.messageRows.innerHTML = html;
  }

  async function markRead(peerId) {
    if (!peerId) return;
    try {
      await API.dmRead(peerId);
      const thread = findThreadByPeer(peerId);
      if (thread) {
        thread.unread = 0;
        updateCounts();
        renderThreads();
      }
    } catch (_) {}
  }

  function updateThreadAfterMessage(msg) {
    if (!state.activePeer) return;
    const thread = findThreadByPeer(state.activePeer.id);
    if (!thread) {
      loadThreads().catch(() => {});
      return;
    }
    thread.lastAt = Number(msg.createdAt || Date.now());
    thread.lastMessage = {
      id: Number(msg.id || 0),
      senderId: msg.senderId,
      preview: msg.kind === 'image' ? '[图片]' : String(msg.text || '').slice(0, 80),
      kind: msg.kind,
      createdAt: Number(msg.createdAt || Date.now()),
    };
    thread.hasMessages = true;
    thread.unread = 0;
    state.threads.sort((a, b) => Number(b.lastAt || 0) - Number(a.lastAt || 0));
    renderThreads();
    updateCounts();
  }

  /* ---------- live receive + metadata polling ---------- */
  const LIVE_WAIT_SECONDS = 5;
  const THREAD_REFRESH_MS = 5000;
  const FRIEND_REFRESH_MS = 15000;

  function startPolling() {
    stopPolling();
    pollMeta();
    state.metaTimer = setInterval(pollMeta, THREAD_REFRESH_MS);
    if (state.activePeer) startThreadLive();
  }
  function stopPolling() {
    if (state.metaTimer) clearInterval(state.metaTimer);
    state.metaTimer = null;
    stopThreadLive();
  }
  function stopThreadLive() {
    state.liveToken += 1;
    if (state.liveController) {
      const controller = state.liveController;
      state.liveController = null;
      try { controller.abort(); } catch (e) {}
    }
  }
  async function pollMeta() {
    if (state.metaBusy || document.hidden || !state.user) return;
    state.metaBusy = true;
    try {
      if (Date.now() - Number(state.lastThreadPoll || 0) >= THREAD_REFRESH_MS - 100) {
        await loadThreads();
      }
      if (Date.now() - Number(state.lastFriendPoll || 0) > FRIEND_REFRESH_MS) {
        await loadFriends();
      }
    } catch (err) {
      if (err && err.status === 401) handleApiError(err);
    } finally {
      state.metaBusy = false;
    }
  }
  function startThreadLive() {
    stopThreadLive();
    const peerId = state.activePeer && state.activePeer.id;
    if (!peerId || !state.user) return;
    const openToken = state.openToken;
    const run = ++state.liveToken;
    const controller = new AbortController();
    state.liveController = controller;
    (async () => {
      while (run === state.liveToken && !controller.signal.aborted &&
        state.openToken === openToken && state.activePeer && state.activePeer.id === peerId) {
        if (document.hidden) {
          await sleep(700);
          continue;
        }
        const wait = state.longPollSupported === false ? 0 : LIVE_WAIT_SECONDS;
        const startedAt = Date.now();
        try {
          const incoming = await loadMessages(false, openToken, { wait, signal: controller.signal });
          if (run !== state.liveToken || controller.signal.aborted) break;
          if (incoming && incoming.some((msg) => msg.senderId !== (state.user && state.user.id) && !msg.readAt)) {
            // Fire-and-forget: waiting for the read receipt delayed the next
            // long poll by one full round trip, which showed up as lag right
            // after a teammate spoke.
            markRead(peerId).catch(() => {});
          }
          if (state.longPollSupported === false) await sleep(900);
          else if (Date.now() - startedAt < 250) await sleep(250);
        } catch (err) {
          if (run !== state.liveToken || controller.signal.aborted || (err && err.code === 'ABORTED')) break;
          if (err && err.status === 401) handleApiError(err);
          await sleep(1200);
        }
      }
    })();
  }

  /* ---------- composer / sending ---------- */
  function autoGrow() {
    if (!els.input) return;
    els.input.style.height = 'auto';
    els.input.style.height = Math.min(els.input.scrollHeight, 118) + 'px';
  }
  function updateSendState() {
    if (!els.sendBtn) return;
    const hasText = !!(els.input && els.input.value.trim());
    const hasImage = !!state.pendingImage;
    els.sendBtn.disabled = state.sending || (!hasText && !hasImage);
    els.sendBtn.setAttribute('aria-disabled', els.sendBtn.disabled ? 'true' : 'false');
  }

  async function sendOne(payload) {
    const peerId = state.activePeer ? state.activePeer.id : '';
    if (!peerId) throw new Error('还没有选择聊天对象。');
    const optimistic = pendingMessage(payload);
    state.messages.push(optimistic);
    renderMessages();
    scrollMessages(true);
    try {
      const data = await API.dmSend(peerId, payload);
      if (!data || !data.message) throw new Error('消息没有送达。');
      if (state.activePeer && state.activePeer.id === peerId) {
        state.messages = state.messages.filter((msg) => msg.id !== optimistic.id);
        mergeMessages([data.message]);
        renderMessages();
        scrollMessages(true);
        updateThreadAfterMessage(data.message);
      }
      return data.message;
    } catch (err) {
      if (state.activePeer && state.activePeer.id === peerId) {
        state.messages = state.messages.filter((msg) => msg.id !== optimistic.id);
        renderMessages();
      }
      throw err;
    }
  }

  async function sendCurrent() {
    if (state.sending || !state.activePeer) return;
    const text = String(els.input.value || '').trim();
    const image = state.pendingImage;
    const peerId = state.activePeer.id;
    if (!text && !image) return;
    state.sending = true;
    if (text) {
      els.input.value = '';
      autoGrow();
    }
    updateSendState();
    let sentImage = false;
    let sentText = false;
    try {
      if (image) {
        await sendOne({ kind: 'image', image: image.data });
        sentImage = true;
        state.pendingImage = null;
        els.imagePreview.hidden = true;
        els.imageInput.value = '';
        if (text) {
          await sendOne({ kind: 'text', text });
          sentText = true;
        }
      } else {
        await sendOne({ kind: 'text', text });
        sentText = true;
      }
      if (sentImage || sentText) autoGrow();
      updateSendState();
      if (!coarsePointer.matches) els.input.focus();
    } catch (err) {
      if (!sentText && text && state.activePeer && state.activePeer.id === peerId && !String(els.input.value || '').trim()) {
        els.input.value = text;
        autoGrow();
      }
      if (!handleApiError(err, '消息发送失败。')) {
        if (sentImage) toast('图片已发出，文字没有发出去。', true);
      }
    } finally {
      state.sending = false;
      updateSendState();
    }
  }

  async function prepareImage(file) {
    if (!file) return;
    if (!/^image\//.test(String(file.type || ''))) {
      toast('请选择 PNG、JPG 或 WebP 图片。', true);
      return;
    }
    if (file.size > MAX_IMAGE_FILE) {
      toast('图片不能超过 15MB。', true);
      return;
    }
    toast('正在压缩图片…');
    try {
      const raw = await readFileAsDataURL(file);
      const image = await loadImage(raw);
      let scale = Math.min(1, 1440 / Math.max(image.naturalWidth || 1, image.naturalHeight || 1));
      let quality = 0.84;
      let data = '';
      for (let attempt = 0; attempt < 7; attempt += 1) {
        const width = Math.max(1, Math.round((image.naturalWidth || 1) * scale));
        const height = Math.max(1, Math.round((image.naturalHeight || 1) * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.fillStyle = '#0b131e';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(image, 0, 0, width, height);
        const webp = canvas.toDataURL('image/webp', quality);
        if (/^data:image\/webp;base64,/.test(webp) || /^data:image\/png;base64,/.test(webp)) {
          data = webp;
        } else {
          data = canvas.toDataURL('image/jpeg', quality);
        }
        if (data.length <= IMAGE_TARGET) break;
        quality = Math.max(0.46, quality - 0.1);
        if (attempt >= 3) scale *= 0.8;
      }
      if (data.length > IMAGE_HARD_LIMIT) {
        toast('这张图片压缩后还是太大，请换一张。', true);
        return;
      }
      state.pendingImage = {
        data,
        name: file.name || 'image',
        label: Math.max(1, Math.round(data.length * 0.75 / 1024)) + ' KB',
      };
      els.previewImage.src = data;
      els.previewSize.textContent = state.pendingImage.label + ' · 已压缩';
      els.imagePreview.hidden = false;
      updateSendState();
      toast('图片已就绪。');
    } catch (err) {
      toast('图片读取失败，请换一张试试。', true);
    }
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('read failed'));
      reader.readAsDataURL(file);
    });
  }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('decode failed'));
      img.src = src;
    });
  }

  /* ---------- friend modal ---------- */
  function openFriendModal() {
    if (!els.friendModal) return;
    els.friendModal.hidden = false;
    renderFriendLists();
    loadFriends().catch((err) => handleApiError(err, '好友列表读取失败。'));
    setTimeout(() => els.friendSearchInput && els.friendSearchInput.focus(), 60);
  }
  function closeFriendModal() {
    if (els.friendModal) els.friendModal.hidden = true;
  }

  function renderFriendLists() {
    renderRequestBadge();
    if (els.incomingList) {
      els.incomingList.innerHTML = state.incoming.length
        ? state.incoming.map((request) => {
          const user = request.user || {};
          return '<div class="friend-request">'
            + '<img src="' + esc(avatarOf(user)) + '" alt="">'
            + '<div class="friend-request-main"><b>' + esc(nameOf(user)) + '</b><span>@' + esc(user.username || 'player') + ' · 想加你为好友</span></div>'
            + '<div class="friend-request-actions">'
            + '<button class="friend-action accept" type="button" data-action="accept-friend" data-request-id="' + esc(request.requestId) + '">接受</button>'
            + '<button class="friend-action decline" type="button" data-action="decline-friend" data-request-id="' + esc(request.requestId) + '">拒绝</button>'
            + '</div></div>';
        }).join('')
        : '<p class="friend-hint">暂时没有人向你发申请。</p>';
    }
    if (els.outgoingList) {
      els.outgoingList.innerHTML = state.outgoing.length
        ? state.outgoing.map((request) => {
          const user = request.user || {};
          return '<div class="friend-request">'
            + '<img src="' + esc(avatarOf(user)) + '" alt="">'
            + '<div class="friend-request-main"><b>' + esc(nameOf(user)) + '</b><span>@' + esc(user.username || 'player') + ' · 等待对方验证</span></div>'
            + '<span class="friend-action done">已发送</span></div>';
        }).join('')
        : '<p class="friend-hint">还没有等待验证的申请。</p>';
    }
  }

  function renderSearchResults() {
    if (!els.friendSearchResults) return;
    if (!state.searchResults.length) {
      els.friendSearchResults.innerHTML = state.searchQuery
        ? '<p class="friend-hint">没有找到匹配的玩家，换一个用户名或昵称试试。</p>'
        : '<p class="friend-hint">输入用户名或昵称，找到你想加的人。</p>';
      return;
    }
    els.friendSearchResults.innerHTML = state.searchResults.map((result) => {
      const user = result.user || {};
      let action = '';
      if (result.relation === 'friend') action = '<span class="friend-action done">已是好友</span>';
      else if (result.relation === 'outgoing') action = '<span class="friend-action done">已发送</span>';
      else if (result.relation === 'incoming') action = '<button class="friend-action" type="button" data-action="accept-friend" data-request-id="' + esc(result.requestId) + '">接受申请</button>';
      else action = '<button class="friend-action" type="button" data-action="add-friend" data-user-id="' + esc(user.id) + '">加好友</button>';
      return '<div class="friend-result">'
        + '<img src="' + esc(avatarOf(user)) + '" alt="">'
        + '<div class="friend-result-name"><b>' + esc(nameOf(user)) + '</b><span>@' + esc(user.username || 'player') + ' · ' + esc(user.rating == null ? 1000 : user.rating) + ' RATING</span></div>'
        + action + '</div>';
    }).join('');
  }

  async function runFriendSearch() {
    const q = String(els.friendSearchInput.value || '').trim();
    state.searchQuery = q;
    if (!q) {
      state.searchResults = [];
      renderSearchResults();
      return;
    }
    const token = ++state.searchToken;
    els.friendSearchResults.innerHTML = '<p class="friend-hint"><span class="spin"></span>搜索中…</p>';
    try {
      const data = await API.friendSearch(q);
      if (token !== state.searchToken) return;
      state.searchResults = Array.isArray(data.results) ? data.results : [];
      renderSearchResults();
    } catch (err) {
      if (token !== state.searchToken) return;
      els.friendSearchResults.innerHTML = '<p class="friend-hint">搜索失败，请稍后再试。</p>';
      handleApiError(err, '搜索失败。');
    }
  }

  async function refreshAfterFriendChange() {
    await Promise.allSettled([loadFriends(), loadThreads()]);
    if (state.searchQuery) await runFriendSearch();
  }

  async function acceptFriend(requestId) {
    if (!requestId) return;
    const data = await API.friendAccept(requestId);
    toast('好友申请已接受。');
    await refreshAfterFriendChange();
    closeFriendModal();
    const user = data && data.friend && data.friend.user;
    if (user) {
      const thread = findThreadByPeer(user.id);
      if (thread) openThread(thread);
    }
  }

  async function declineFriend(requestId) {
    if (!requestId) return;
    await API.friendDecline(requestId);
    toast('已拒绝好友申请。');
    await refreshAfterFriendChange();
  }

  async function addFriend(userId) {
    if (!userId) return;
    const data = await API.friendRequest(userId);
    if (data && data.state === 'friend') toast('你们已经是好友了。');
    else if (data && data.state === 'incoming') toast('对方已经申请过，去“新的朋友”里接受吧。');
    else toast('好友申请已发送。');
    await refreshAfterFriendChange();
  }

  function bindFriendListActions(container) {
    if (!container) return;
    container.addEventListener('click', async (event) => {
      const button = event.target.closest('button[data-action]');
      if (!button || button.disabled) return;
      button.disabled = true;
      try {
        if (button.dataset.action === 'accept-friend') await acceptFriend(button.dataset.requestId);
        else if (button.dataset.action === 'decline-friend') await declineFriend(button.dataset.requestId);
        else if (button.dataset.action === 'add-friend') await addFriend(button.dataset.userId);
      } catch (err) {
        handleApiError(err, '操作没有完成。');
        button.disabled = false;
      }
    });
  }

  /* ---------- events ---------- */
  els.threadList.addEventListener('click', (event) => {
    const openFriends = event.target.closest('[data-action="open-friends"]');
    if (openFriends) {
      openFriendModal();
      return;
    }
    const item = event.target.closest('.thread-item');
    if (!item) return;
    const thread = state.threads.find((row) => row.user.id === item.dataset.peerId);
    if (thread) openThread(thread);
  });

  els.threadFilter.addEventListener('input', renderThreads);

  els.newFriendBtn.addEventListener('click', openFriendModal);
  els.requestsBtn.addEventListener('click', openFriendModal);
  els.emptyAddFriend.addEventListener('click', openFriendModal);
  els.friendModalClose.addEventListener('click', closeFriendModal);
  els.friendModalDone.addEventListener('click', closeFriendModal);
  els.friendModal.querySelector('[data-close-friends]').addEventListener('click', closeFriendModal);

  els.friendSearchBtn.addEventListener('click', runFriendSearch);
  els.friendSearchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      clearTimeout(state.searchTimer);
      runFriendSearch();
    }
  });
  els.friendSearchInput.addEventListener('input', () => {
    clearTimeout(state.searchTimer);
    const q = els.friendSearchInput.value.trim();
    if (!q) {
      state.searchQuery = '';
      state.searchResults = [];
      renderSearchResults();
      return;
    }
    state.searchTimer = setTimeout(runFriendSearch, 420);
  });
  bindFriendListActions(els.friendSearchResults);
  bindFriendListActions(els.incomingList);
  bindFriendListActions(els.outgoingList);

  els.back.addEventListener('click', closeThread);
  els.input.addEventListener('input', () => { autoGrow(); updateSendState(); });
  els.input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !coarsePointer.matches) {
      event.preventDefault();
      sendCurrent();
    }
  });
  els.sendBtn.addEventListener('click', sendCurrent);

  els.pickImageBtn.addEventListener('click', () => els.imageInput.click());
  els.imageInput.addEventListener('change', () => {
    const file = els.imageInput.files && els.imageInput.files[0];
    if (file) prepareImage(file);
  });
  els.removeImageBtn.addEventListener('click', () => {
    state.pendingImage = null;
    els.imagePreview.hidden = true;
    els.imageInput.value = '';
    updateSendState();
  });

  document.addEventListener('paste', (event) => {
    if (!state.activePeer || !event.clipboardData) return;
    const items = Array.from(event.clipboardData.items || []);
    const imageItem = items.find((item) => item.type && item.type.indexOf('image/') === 0);
    if (!imageItem) return;
    const file = imageItem.getAsFile();
    if (file) {
      event.preventDefault();
      prepareImage(file);
    }
  });

  els.messageRows.addEventListener('click', (event) => {
    const image = event.target.closest('[data-lightbox]');
    if (!image) return;
    els.lightboxImage.src = image.getAttribute('data-lightbox');
    els.lightbox.hidden = false;
  });
  els.messageRows.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const image = event.target.closest('[data-lightbox]');
    if (!image) return;
    event.preventDefault();
    els.lightboxImage.src = image.getAttribute('data-lightbox');
    els.lightbox.hidden = false;
  });
  els.lightboxClose.addEventListener('click', () => { els.lightbox.hidden = true; });
  els.lightbox.addEventListener('click', (event) => {
    if (event.target === els.lightbox) els.lightbox.hidden = true;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!els.lightbox.hidden) els.lightbox.hidden = true;
    else if (!els.friendModal.hidden) closeFriendModal();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopThreadLive();
      return;
    }
    pollMeta();
    if (state.activePeer) startThreadLive();
  });
  window.addEventListener('beforeunload', stopPolling);

  updateSendState();
  initAuth();
})();
