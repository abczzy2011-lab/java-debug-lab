(function () {
  'use strict';
  const API = window.ArenaAPI;
  const $ = (sel) => document.querySelector(sel);
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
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
  const MAX_IMAGE_FILE = 15 * 1024 * 1024;
  const IMAGE_TARGET = 680000;
  const IMAGE_HARD_LIMIT = 890000;
  const state = {
    user: null,
    groups: [],
    friends: [],
    activeGroup: null,
    messages: [],
    latestId: 0,
    openToken: 0,
    pendingImage: null,
    sending: false,
    pollTimer: null,
    liveController: null,
    liveToken: 0,
    longPollSupported: null,
    pendingSeq: 0,
    listTimer: null,
    busy: false,
    toastTimer: null,
  };
  const els = {
    guest: $('#groupGuest'),
    shell: $('#groupShell'),
    authSlot: $('#groupAuthSlot'),
    list: $('#groupList'),
    filter: $('#groupFilter'),
    count: $('#groupCount'),
    countFoot: $('#groupCountFoot'),
    unread: $('#groupUnread'),
    empty: $('#groupEmpty'),
    active: $('#groupActive'),
    back: $('#groupBack'),
    avatar: $('#groupAvatar'),
    name: $('#groupName'),
    meta: $('#groupMeta'),
    inviteBtn: $('#inviteBtn'),
    messageList: $('#groupMessageList'),
    messageRows: $('#groupMessageRows'),
    dayLabel: $('#groupDayLabel'),
    input: $('#groupInput'),
    send: $('#groupSend'),
    imageBtn: $('#groupPickImage'),
    imageInput: $('#groupImageInput'),
    imagePreview: $('#groupImagePreview'),
    previewImage: $('#groupPreviewImage'),
    previewSize: $('#groupPreviewSize'),
    removeImage: $('#groupRemoveImage'),
    toast: $('#groupToast'),
    modal: $('#groupModal'),
    modalClose: $('#groupModalClose'),
    nameInput: $('#groupNameInput'),
    friendList: $('#groupFriendList'),
    friendCount: $('#groupFriendCount'),
    modalError: $('#groupModalError'),
    createSubmit: $('#groupCreateSubmit'),
    inviteModal: $('#inviteModal'),
    inviteClose: $('#inviteModalClose'),
    inviteList: $('#inviteFriendList'),
    inviteCount: $('#inviteFriendCount'),
    inviteError: $('#inviteModalError'),
    inviteSubmit: $('#inviteSubmit'),
    lightbox: $('#groupLightbox'),
    lightboxImage: $('#groupLightboxImage'),
    lightboxClose: $('#groupLightboxClose'),
  };

  function toast(message, isError) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.toggle('error', !!isError);
    els.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2800);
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
  function groupInitial(group) {
    return String((group && group.name) || 'G').trim().slice(0, 1).toUpperCase();
  }
  function fmtClock(ts) {
    const date = new Date(Number(ts || 0));
    if (!Number(ts)) return '';
    return pad2(date.getHours()) + ':' + pad2(date.getMinutes());
  }
  function fmtThreadTime(ts) {
    const n = Number(ts || 0);
    if (!n) return '';
    const date = new Date(n);
    const now = new Date();
    if (date.toDateString() === now.toDateString()) return fmtClock(n);
    if (date.getFullYear() === now.getFullYear()) return (date.getMonth() + 1) + '/' + date.getDate();
    return (date.getMonth() + 1) + '/' + date.getDate();
  }
  function handleApiError(error, fallback) {
    if (error && error.status === 401) {
      API.clearToken();
      location.href = './login.html?next=groups.html';
      return true;
    }
    toast((error && error.message) || fallback, true);
    return false;
  }

  async function boot() {
    if (API && API.loggedIn) {
      const cached = readProfileCache();
      if (cached) { state.user = cached; renderAuth(); }
    } else {
      state.user = null;
      renderAuth();
    }
    if (!API || !API.loggedIn) {
      if (els.guest) els.guest.hidden = false;
      return;
    }
    try {
      const data = await API.me();
      state.user = data && data.user;
      if (!state.user) throw new Error('登录状态已失效');
      writeProfileCache(state.user);
      if (els.guest) els.guest.hidden = true;
      if (els.shell) els.shell.hidden = false;
      renderAuth();
      await Promise.all([loadGroups(), loadFriends()]);
      state.listTimer = setInterval(() => { if (!document.hidden) loadGroups(true); }, 6000);
    } catch (error) {
      if (error && error.status === 401) {
        API.clearToken();
        writeProfileCache(null);
        state.user = null;
        if (els.guest) els.guest.hidden = false;
        renderAuth();
        return;
      }
      toast(error.message || '群聊加载失败', true);
    }
  }

  function renderAuth() {
    if (!els.authSlot) return;
    if (!state.user) {
      if (API && API.loggedIn) {
        els.authSlot.innerHTML = authBootingMarkup();
        return;
      }
      els.authSlot.innerHTML = '<a class="btn btn-ghost btn-sm" href="./login.html?next=groups.html">登录</a><a class="btn btn-primary btn-sm" href="./login.html?tab=register&next=groups.html">注册</a>';
      return;
    }
    els.authSlot.innerHTML = '<a class="btn btn-ghost btn-sm" href="./arena.html">' + esc(nameOf(state.user)) + '</a><button class="btn btn-ghost btn-sm" id="groupLogout" type="button">退出</button>';
    const logout = $('#groupLogout');
    if (logout) logout.addEventListener('click', () => {
      API.clearToken();
      writeProfileCache(null);
      location.reload();
    });
  }

  async function loadGroups(silent) {
    try {
      const data = await API.groupList();
      state.groups = Array.isArray(data.groups) ? data.groups : [];
      renderGroups();
      updateCounts();
    } catch (error) {
      if (!silent) handleApiError(error, '群聊列表读取失败');
    }
  }
  async function loadFriends() {
    try {
      const data = await API.friendList();
      state.friends = (data.friends || []).map(item => item.user).filter(Boolean);
    } catch (error) {
      if (error && error.status === 401) handleApiError(error);
    }
  }

  function renderGroups() {
    if (!els.list) return;
    const q = String(els.filter && els.filter.value || '').trim().toLowerCase();
    const items = state.groups.filter(group => !q || String(group.name || '').toLowerCase().includes(q));
    if (!items.length) {
      els.list.innerHTML = '<div class="thread-empty"><b>' + (state.groups.length ? '没有找到' : '还没有群聊') + '</b>'
        + (state.groups.length ? '换一个群名试试。' : '创建群聊，把好友拉进来。')
        + (state.groups.length ? '' : '<br><button class="btn btn-ghost btn-sm" type="button" data-action="create" style="margin-top:11px">创建群聊</button>')
        + '</div>';
      return;
    }
    els.list.innerHTML = items.map((group) => {
      const last = group.lastMessage;
      const preview = !last ? '新群 · 说第一句' : (last.kind === 'image' || last.preview === '[图片]' ? '图片' : (last.preview || ''));
      const active = state.activeGroup && state.activeGroup.id === group.id;
      return '<button class="thread-item' + (active ? ' active' : '') + '" type="button" data-group-id="' + esc(group.id) + '">'
        + '<div class="group-avatar">' + esc(groupInitial(group)) + '</div>'
        + '<div class="thread-main"><div class="thread-name-line"><span class="thread-name">' + esc(group.name) + '</span><i class="thread-friend-dot"></i></div>'
        + '<div class="thread-preview' + (last && last.kind === 'image' ? ' image-preview-text' : '') + '">' + esc(preview) + '</div></div>'
        + '<div class="thread-side"><span class="thread-time">' + esc(fmtThreadTime(group.lastAt)) + '</span>'
        + (group.unread ? '<b class="unread-dot">' + esc(group.unread > 99 ? '99+' : group.unread) + '</b>' : '')
        + '</div></button>';
    }).join('');
  }
  function updateCounts() {
    const unread = state.groups.reduce((sum, group) => sum + Number(group.unread || 0), 0);
    if (els.count) els.count.textContent = String(state.groups.length);
    if (els.countFoot) els.countFoot.textContent = String(state.groups.length);
    if (els.unread) els.unread.textContent = String(unread);
  }

  function findGroup(id) { return state.groups.find(group => group.id === id) || null; }

  const LIVE_WAIT_SECONDS = 5;
  function stopGroupLive() {
    state.liveToken += 1;
    if (state.liveController) {
      const controller = state.liveController;
      state.liveController = null;
      try { controller.abort(); } catch (e) {}
    }
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
  }
  function startGroupLive() {
    stopGroupLive();
    const group = state.activeGroup;
    if (!group) return;
    const token = state.openToken;
    const groupId = group.id;
    const run = ++state.liveToken;
    const controller = new AbortController();
    state.liveController = controller;
    (async () => {
      while (run === state.liveToken && !controller.signal.aborted &&
        state.openToken === token && state.activeGroup && state.activeGroup.id === groupId) {
        if (document.hidden) {
          await sleep(700);
          continue;
        }
        const wait = state.longPollSupported === false ? 0 : LIVE_WAIT_SECONDS;
        const startedAt = Date.now();
        try {
          const list = await loadMessages(false, token, { wait, signal: controller.signal });
          if (run !== state.liveToken || controller.signal.aborted) break;
          if (list && list.some((message) => message.senderId !== (state.user && state.user.id) && !message.readAt)) {
            // Do not block the next long poll on the read receipt round trip.
            markRead().catch(() => {});
          }
          if (state.longPollSupported === false) await sleep(900);
          else if (Date.now() - startedAt < 250) await sleep(250);
        } catch (error) {
          if (run !== state.liveToken || controller.signal.aborted || (error && error.code === 'ABORTED')) break;
          if (error && (error.status === 401 || error.status === 403 || error.status === 404)) {
            if (state.openToken === token) handleApiError(error, '群聊连接已断开');
            break;
          }
          await sleep(1200);
        }
      }
    })();
  }

  async function openGroup(group) {
    if (!group) return;
    stopGroupLive();
    state.activeGroup = group;
    state.messages = [];
    state.latestId = 0;
    state.openToken += 1;
    const token = state.openToken;
    if (els.empty) els.empty.hidden = true;
    if (els.active) els.active.hidden = false;
    if (els.shell) els.shell.classList.add('mobile-chat-open');
    if (els.imagePreview) els.imagePreview.hidden = true;
    state.pendingImage = null;
    if (els.input) els.input.value = '';
    renderGroupHeader(group);
    renderGroups();
    if (els.messageRows) els.messageRows.innerHTML = '<div class="chat-inline-loading"><span class="spin"></span>正在接入群聊</div>';
    try {
      await loadMessages(true, token);
      await markRead();
      if (!window.matchMedia('(pointer: coarse)').matches) els.input.focus();
    } catch (error) {
      if (state.openToken === token) handleApiError(error, '群聊消息读取失败');
    }
    if (state.openToken === token) startGroupLive();
  }
  function closeGroup() {
    stopGroupLive();
    state.activeGroup = null;
    state.messages = [];
    state.latestId = 0;
    state.openToken += 1;
    if (els.active) els.active.hidden = true;
    if (els.empty) els.empty.hidden = false;
    if (els.shell) els.shell.classList.remove('mobile-chat-open');
    renderGroups();
  }
  function renderGroupHeader(group) {
    if (!group) return;
    if (els.avatar) els.avatar.textContent = groupInitial(group);
    if (els.name) els.name.textContent = group.name;
    const metaText = Number(group.memberCount || 0) + ' 人 · 好友群';
    if (els.meta) {
      els.meta.textContent = metaText;
      els.meta.title = metaText + ' · 文字与图片';
    }
    if (els.input) els.input.placeholder = '在「' + group.name + '」里说点什么…';
  }

  function pendingMessage(payload) {
    return {
      id: 'pending-' + (++state.pendingSeq),
      groupId: state.activeGroup && state.activeGroup.id,
      senderId: (state.user && state.user.id) || '',
      kind: payload.kind === 'image' ? 'image' : 'text',
      text: payload.text || '',
      image: payload.image || '',
      createdAt: Date.now(),
      pending: true,
    };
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

  async function loadMessages(initial, token, opts = {}) {
    const group = state.activeGroup;
    if (!group) return [];
    const since = initial ? 0 : state.latestId;
    const wait = initial ? 0 : Math.max(0, Number(opts.wait) || 0);
    const data = await API.groupMessages(group.id, since, 30, wait, opts.signal ? { signal: opts.signal } : {});
    if (state.openToken !== token || !state.activeGroup || state.activeGroup.id !== group.id) return [];
    if (wait > 0) state.longPollSupported = Boolean(data.longPoll);
    if (data.group) {
      state.activeGroup = data.group;
      const index = state.groups.findIndex(item => item.id === data.group.id);
      if (index >= 0) state.groups[index] = { ...state.groups[index], ...data.group };
      renderGroupHeader(state.activeGroup);
    }
    const list = Array.isArray(data.messages) ? data.messages : [];
    if (initial) {
      state.messages = list.slice();
      state.latestId = Number(data.latestId || 0);
    } else {
      reconcilePending(list);
      const map = new Map(state.messages.map(m => [m.id, m]));
      for (const message of list) map.set(message.id, message);
      state.messages = Array.from(map.values()).sort((a, b) => {
        const ap = String(a.id).indexOf('pending-') === 0;
        const bp = String(b.id).indexOf('pending-') === 0;
        if (ap !== bp) return ap ? 1 : -1;
        const ai = Number(a.id);
        const bi = Number(b.id);
        if (Number.isFinite(ai) && Number.isFinite(bi) && ai !== bi) return ai - bi;
        return Number(a.createdAt || 0) - Number(b.createdAt || 0);
      });
      state.latestId = Math.max(state.latestId, Number(data.latestId || 0));
    }
    const stick = initial || isNearBottom() || list.some(message => message.senderId === (state.user && state.user.id));
    if (initial || list.length) renderMessages();
    if (list.length) updateGroupAfterMessage(list[list.length - 1]);
    if (stick && (initial || list.length)) scrollMessages(!initial);
    return list;
  }
  function isNearBottom() {
    const list = els.messageList;
    return !list || list.scrollHeight - list.scrollTop - list.clientHeight < 48;
  }
  function scrollMessages(smooth) {
    if (!els.messageList) return;
    els.messageList.scrollTo({ top: els.messageList.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
  }
  async function markRead() {
    if (!state.activeGroup || !state.latestId) return;
    try { await API.groupRead(state.activeGroup.id, state.latestId); } catch (_) {}
    const group = findGroup(state.activeGroup.id);
    if (group) { group.unread = 0; updateCounts(); renderGroups(); }
  }

  function senderOf(group, senderId) {
    const member = (group && group.members || []).find(item => item.user && item.user.id === senderId);
    return member ? member.user : { id: senderId, nickname: '群成员', avatar: 'aurora-1' };
  }
  function updateGroupAfterMessage(message) {
    if (!state.activeGroup || !message) return;
    const group = findGroup(state.activeGroup.id);
    if (!group) { loadGroups(true).catch(() => {}); return; }
    group.lastAt = Number(message.createdAt || Date.now());
    group.lastMessage = {
      id: Number(message.id || 0),
      senderId: message.senderId,
      preview: message.kind === 'image' ? '[图片]' : String(message.text || '').slice(0, 80),
      kind: message.kind,
      createdAt: Number(message.createdAt || Date.now()),
    };
    group.unread = 0;
    state.groups.sort((a, b) => Number(b.lastAt || 0) - Number(a.lastAt || 0));
    renderGroups();
    updateCounts();
  }

  function renderMessages() {
    if (!els.messageRows) return;
    if (!state.messages.length) {
      els.messageRows.innerHTML = '<div class="chat-zero"><b>群聊已建立</b>发第一句，或者约一场 5V5。</div>';
      return;
    }
    const group = state.activeGroup;
    const renderedIds = new Set(Array.from(els.messageRows.querySelectorAll('[data-msg-id]')).map((row) => row.getAttribute('data-msg-id')));
    els.messageRows.innerHTML = state.messages.map((message) => {
      const mine = state.user && message.senderId === state.user.id;
      const sender = mine ? state.user : senderOf(group, message.senderId);
      const body = message.kind === 'image'
        ? '<div class="msg-bubble image-bubble"><img src="' + esc(message.image) + '" alt="群聊图片" loading="lazy" data-group-image="' + esc(message.image) + '" tabindex="0" role="button"></div>'
        : '<div class="msg-bubble">' + esc(message.text) + '</div>';
      return '<div class="msg-row' + (mine ? ' mine' : '') + (message.pending ? ' pending' : '') + (renderedIds.has(String(message.id)) ? '' : ' msg-enter') + '" data-msg-id="' + esc(message.id) + '">'
        + '<img class="msg-avatar" src="' + esc(avatarOf(sender)) + '" alt="" loading="lazy">'
        + '<div class="msg-stack">' + (mine ? '' : '<div class="group-msg-sender">' + esc(nameOf(sender)) + '</div>') + body
        + '<div class="msg-meta"><span>' + esc(fmtClock(message.createdAt)) + '</span>' + (mine ? '<span class="msg-state">' + (message.pending ? '发送中' : '已发送') + '</span>' : '') + '</div></div></div>';
    }).join('');
  }

  async function sendGroupMessage(payload) {
    const groupId = state.activeGroup && state.activeGroup.id;
    if (!groupId) throw new Error('还没有选择群聊。');
    const optimistic = pendingMessage(payload);
    state.messages.push(optimistic);
    renderMessages();
    scrollMessages(true);
    try {
      const data = await API.groupSend(groupId, payload);
      if (!data || !data.message) throw new Error('消息没有送达');
      if (state.activeGroup && state.activeGroup.id === groupId) {
        state.messages = state.messages.filter((message) => message.id !== optimistic.id);
        // The live poll may already have delivered this row while the POST was
        // in flight; merge by id so the same message never gets two bubbles.
        const byId = new Map(state.messages.map((message) => [message.id, message]));
        byId.set(data.message.id, data.message);
        state.messages = Array.from(byId.values());
        state.messages.sort((a, b) => {
          const ap = String(a.id).indexOf('pending-') === 0;
          const bp = String(b.id).indexOf('pending-') === 0;
          if (ap !== bp) return ap ? 1 : -1;
          return Number(a.id) - Number(b.id);
        });
        state.latestId = Math.max(state.latestId, Number(data.message.id || 0));
        renderMessages();
        scrollMessages(true);
        updateGroupAfterMessage(data.message);
      }
      return data.message;
    } catch (error) {
      if (state.activeGroup && state.activeGroup.id === groupId) {
        state.messages = state.messages.filter((message) => message.id !== optimistic.id);
        renderMessages();
      }
      throw error;
    }
  }

  async function send() {
    if (state.sending || !state.activeGroup) return;
    const text = String(els.input.value || '').trim();
    const pendingImage = state.pendingImage;
    const groupId = state.activeGroup.id;
    if (!text && !pendingImage) return;
    state.sending = true;
    if (text) {
      els.input.value = '';
      autoGrow();
    }
    updateSendState();
    let textSent = false;
    try {
      if (pendingImage) {
        await sendGroupMessage({ kind: 'image', image: pendingImage.data });
        // 图片确认写入后再清预览；失败时保留，用户可以直接重试。
        clearImage();
      }
      if (text) {
        await sendGroupMessage({ kind: 'text', text });
        textSent = true;
      }
      if (!window.matchMedia('(pointer: coarse)').matches) els.input.focus();
    } catch (error) {
      // 发送失败时把文字放回输入框，避免用户重新输入；用户已经续写则不覆盖。
      if (!textSent && text && state.activeGroup && state.activeGroup.id === groupId && !String(els.input.value || '').trim()) {
        els.input.value = text;
        autoGrow();
      }
      handleApiError(error, '消息发送失败');
    } finally {
      state.sending = false;
      updateSendState();
    }
  }
  function updateSendState() {
    if (els.send) els.send.disabled = state.sending;
  }
  function autoGrow() {
    if (!els.input) return;
    els.input.style.height = 'auto';
    els.input.style.height = Math.min(120, els.input.scrollHeight) + 'px';
  }
  function clearImage() {
    state.pendingImage = null;
    if (els.imagePreview) els.imagePreview.hidden = true;
    if (els.imageInput) els.imageInput.value = '';
  }
  async function onImageFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!/^image\//.test(String(file.type || ''))) { toast('请选择 PNG、JPG 或 WebP 图片。', true); return; }
    if (file.size > MAX_IMAGE_FILE) { toast('图片不能超过 15MB。', true); return; }
    toast('正在压缩图片…');
    try {
      const raw = await readFile(file);
      const image = await loadImage(raw);
      let scale = Math.min(1, 1440 / Math.max(image.naturalWidth || 1, image.naturalHeight || 1));
      let quality = 0.84;
      let data = '';
      for (let attempt = 0; attempt < 7; attempt++) {
        const width = Math.max(1, Math.round((image.naturalWidth || 1) * scale));
        const height = Math.max(1, Math.round((image.naturalHeight || 1) * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
        ctx.fillStyle = '#0b131e'; ctx.fillRect(0, 0, width, height);
        ctx.drawImage(image, 0, 0, width, height);
        const webp = canvas.toDataURL('image/webp', quality);
        data = /^data:image\/(?:webp|png);base64,/.test(webp) ? webp : canvas.toDataURL('image/jpeg', quality);
        if (data.length <= IMAGE_TARGET) break;
        quality = Math.max(0.46, quality - 0.1);
        if (attempt >= 3) scale *= 0.8;
      }
      if (data.length > IMAGE_HARD_LIMIT) { toast('这张图片压缩后还是太大，请换一张。', true); return; }
      state.pendingImage = { data };
      els.previewImage.src = data;
      els.previewSize.textContent = Math.max(1, Math.round(data.length * 0.75 / 1024)) + ' KB · 已压缩';
      els.imagePreview.hidden = false;
      toast('图片已就绪。');
    } catch (_) {
      toast('图片读取失败，请换一张。', true);
    }
  }
  function readFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function openModal(modal) { if (modal) modal.hidden = false; }
  function closeModal(modal) { if (modal) modal.hidden = true; }
  function friendRow(user, checked, disabled) {
    return '<label class="group-friend-row' + (disabled ? ' is-member' : '') + '">'
      + '<input type="checkbox" value="' + esc(user.id) + '"' + (checked ? ' checked' : '') + (disabled ? ' disabled' : '') + '>'
      + '<img src="' + esc(avatarOf(user)) + '" alt="" loading="lazy">'
      + '<div><b>' + esc(nameOf(user)) + '</b><small>@' + esc(user.username || '') + ' · R ' + Number(user.rating || 1000) + '</small></div></label>';
  }
  function openCreateModal() {
    if (!state.user) return;
    els.modalError.textContent = '';
    els.nameInput.value = '';
    if (!state.friends.length) {
      els.friendList.innerHTML = '<div class="group-empty-inline">还没有好友。先去聊天页添加好友，再回来拉群。</div>';
      els.friendCount.textContent = '0 位好友';
    } else {
      els.friendList.innerHTML = state.friends.map(user => friendRow(user, false, false)).join('');
      els.friendCount.textContent = state.friends.length + ' 位好友';
    }
    openModal(els.modal);
    setTimeout(() => els.nameInput.focus(), 40);
  }
  async function createGroup() {
    const name = String(els.nameInput.value || '').trim();
    if (name.length < 2) { els.modalError.textContent = '群名至少 2 个字符。'; return; }
    const memberIds = Array.from(els.friendList.querySelectorAll('input[type="checkbox"]:checked')).map(input => input.value);
    els.createSubmit.disabled = true;
    els.createSubmit.textContent = '创建中…';
    try {
      const data = await API.groupCreate({ name, memberIds });
      closeModal(els.modal);
      await loadGroups(true);
      const group = data.group || findGroup(data.group && data.group.id);
      if (group) await openGroup(group);
      toast('群聊已创建');
    } catch (error) {
      els.modalError.textContent = error.message || '创建失败';
    } finally {
      els.createSubmit.disabled = false;
      els.createSubmit.textContent = '创建群聊';
    }
  }
  function openInviteModal() {
    if (!state.activeGroup) return;
    els.inviteError.textContent = '';
    const memberIds = new Set((state.activeGroup.members || []).map(item => item.user && item.user.id));
    const candidates = state.friends.filter(user => !memberIds.has(user.id));
    if (!candidates.length) {
      els.inviteList.innerHTML = '<div class="group-empty-inline">没有可邀请的好友了。先去聊天页添加更多好友。</div>';
      els.inviteCount.textContent = '0 位';
    } else {
      els.inviteList.innerHTML = candidates.map(user => friendRow(user, false, false)).join('');
      els.inviteCount.textContent = candidates.length + ' 位';
    }
    openModal(els.inviteModal);
  }
  async function inviteMembers() {
    if (!state.activeGroup) return;
    const memberIds = Array.from(els.inviteList.querySelectorAll('input[type="checkbox"]:checked')).map(input => input.value);
    if (!memberIds.length) { els.inviteError.textContent = '先勾选至少一位好友。'; return; }
    els.inviteSubmit.disabled = true;
    els.inviteSubmit.textContent = '邀请中…';
    try {
      const data = await API.groupInvite(state.activeGroup.id, memberIds);
      if (data.group) {
        state.activeGroup = data.group;
        renderGroupHeader(data.group);
        const index = state.groups.findIndex(group => group.id === data.group.id);
        if (index >= 0) state.groups[index] = { ...state.groups[index], ...data.group };
      }
      closeModal(els.inviteModal);
      renderGroups();
      toast('已把好友拉进群');
    } catch (error) {
      els.inviteError.textContent = error.message || '邀请失败';
    } finally {
      els.inviteSubmit.disabled = false;
      els.inviteSubmit.textContent = '拉进群';
    }
  }

  function bind() {
    if (els.filter) els.filter.addEventListener('input', renderGroups);
    if (els.list) els.list.addEventListener('click', (event) => {
      const create = event.target.closest('[data-action="create"]');
      if (create) { openCreateModal(); return; }
      const item = event.target.closest('[data-group-id]');
      if (item) { const group = findGroup(item.dataset.groupId); if (group) openGroup(group); }
    });
    const createBtn = $('#createGroupBtn');
    if (createBtn) createBtn.addEventListener('click', openCreateModal);
    const emptyCreate = $('#emptyCreateGroup');
    if (emptyCreate) emptyCreate.addEventListener('click', openCreateModal);
    if (els.back) els.back.addEventListener('click', closeGroup);
    if (els.inviteBtn) els.inviteBtn.addEventListener('click', openInviteModal);
    if (els.send) els.send.addEventListener('click', send);
    if (els.input) {
      els.input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          send();
        }
      });
      els.input.addEventListener('input', autoGrow);
    }
    if (els.imageBtn) els.imageBtn.addEventListener('click', () => els.imageInput.click());
    if (els.imageInput) els.imageInput.addEventListener('change', onImageFile);
    if (els.removeImage) els.removeImage.addEventListener('click', clearImage);
    if (els.messageRows) els.messageRows.addEventListener('click', (event) => {
      const img = event.target.closest('[data-group-image]');
      if (!img) return;
      els.lightboxImage.src = img.dataset.groupImage;
      els.lightbox.hidden = false;
    });
    if (els.lightboxClose) els.lightboxClose.addEventListener('click', () => { els.lightbox.hidden = true; });
    if (els.modalClose) els.modalClose.addEventListener('click', () => closeModal(els.modal));
    if (els.modal) els.modal.addEventListener('click', (event) => { if (event.target === els.modal || event.target.closest('[data-close-group]')) closeModal(els.modal); });
    if (els.createSubmit) els.createSubmit.addEventListener('click', createGroup);
    if (els.inviteClose) els.inviteClose.addEventListener('click', () => closeModal(els.inviteModal));
    if (els.inviteModal) els.inviteModal.addEventListener('click', (event) => { if (event.target === els.inviteModal || event.target.closest('[data-close-invite]')) closeModal(els.inviteModal); });
    if (els.inviteSubmit) els.inviteSubmit.addEventListener('click', inviteMembers);
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!els.lightbox.hidden) els.lightbox.hidden = true;
      else if (!els.modal.hidden) closeModal(els.modal);
      else if (!els.inviteModal.hidden) closeModal(els.inviteModal);
      else if (state.activeGroup) closeGroup();
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopGroupLive();
      return;
    }
    if (state.activeGroup) startGroupLive();
  });

  bind();
  boot();
})();
