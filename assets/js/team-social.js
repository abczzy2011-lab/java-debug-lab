/*
 * Shared persistent team channel drawer.
 * Include on any page that already loads arena-api.js and team.css.
 * Adds a header entry, a right-side drawer, text/image messages, and polling.
 */
(function () {
  'use strict';
  const API = window.ArenaAPI;
  if (!API) return;

  const MAX_IMAGE_FILE = 15 * 1024 * 1024;
  const IMAGE_TARGET = 680000;
  const IMAGE_HARD_LIMIT = 890000;
  const state = {
    open: false,
    latestId: 0,
    messages: [],
    team: null,
    poll: null,
    liveToken: 0,
    liveController: null,
    longPollSupported: null,
    busy: false,
    pendingImage: null,
    toastTimer: null,
  };
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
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
  function fmtClock(ts) {
    const date = new Date(Number(ts || 0));
    if (!Number(ts)) return '';
    return String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
  }
  function toast(message, isError) {
    let el = document.getElementById('teamChannelToast');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('error', !!isError);
    el.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function inject() {
    if (document.getElementById('teamChannelPanel')) return;
    const actions = document.querySelector('.team-social-actions') || document.querySelector('.topbar');
    if (actions) {
      const btn = document.createElement('button');
      btn.className = 'btn btn-ghost btn-sm team-channel-entry';
      btn.id = 'teamChannelBtn';
      btn.type = 'button';
      btn.textContent = '战队频道';
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.addEventListener('click', open);
      actions.insertBefore(btn, actions.firstChild);
    }
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="team-chat-scrim" id="teamChannelScrim" hidden></div>
      <aside class="team-chat-panel team-channel-panel" id="teamChannelPanel" aria-label="战队频道" aria-hidden="true" hidden>
        <div class="chat-head">
          <div class="chat-head-copy">
            <div class="chat-kicker">TEAM CHANNEL / 战队频道</div>
            <b id="teamChannelTitle">战队频道</b>
            <span id="teamChannelSub">五人战队 · 文字与图片 · 局内可用</span>
          </div>
          <button class="chat-close" id="teamChannelClose" type="button" aria-label="关闭战队频道">✕</button>
        </div>
        <div class="chat-log" id="teamChannelLog" role="log" aria-live="polite"></div>
        <div class="chat-state" id="teamChannelState" role="status" aria-live="polite"></div>
        <div class="team-channel-preview" id="teamChannelPreview" hidden>
          <img id="teamChannelPreviewImg" alt="待发送图片预览">
          <span id="teamChannelPreviewSize">已压缩</span>
          <button type="button" id="teamChannelRemoveImage" aria-label="移除图片">×</button>
        </div>
        <form class="chat-form" id="teamChannelForm" novalidate>
          <button class="chat-image-btn" id="teamChannelImageBtn" type="button" aria-label="发送图片" title="发送图片">＋</button>
          <input id="teamChannelInput" type="text" maxlength="500" autocomplete="off" placeholder="和战队讨论战术…" aria-label="战队频道消息">
          <button class="chat-send" id="teamChannelSend" type="submit">发送</button>
        </form>
        <div class="chat-foot"><span>ENTER 发送</span><span id="teamChannelCount">0 / 500</span></div>
        <input id="teamChannelFile" type="file" accept="image/png,image/jpeg,image/webp" hidden>
      </aside>
      <div class="team-channel-toast" id="teamChannelToast" role="status" aria-live="polite"></div>
      <div class="team-channel-lightbox" id="teamChannelLightbox" hidden role="dialog" aria-modal="true" aria-label="图片预览">
        <button type="button" id="teamChannelLightboxClose" aria-label="关闭图片">×</button>
        <img id="teamChannelLightboxImg" alt="聊天图片">
      </div>`;
    document.body.appendChild(wrap);

    document.getElementById('teamChannelClose').addEventListener('click', close);
    document.getElementById('teamChannelScrim').addEventListener('click', close);
    document.getElementById('teamChannelForm').addEventListener('submit', send);
    const input = document.getElementById('teamChannelInput');
    input.addEventListener('input', () => {
      document.getElementById('teamChannelCount').textContent = input.value.length + ' / 500';
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        document.getElementById('teamChannelForm').requestSubmit();
      }
    });
    document.getElementById('teamChannelImageBtn').addEventListener('click', () => {
      document.getElementById('teamChannelFile').click();
    });
    document.getElementById('teamChannelFile').addEventListener('change', onFile);
    document.getElementById('teamChannelRemoveImage').addEventListener('click', clearImage);
    document.getElementById('teamChannelLog').addEventListener('click', (event) => {
      const img = event.target.closest('img[data-team-channel-image]');
      if (!img) return;
      document.getElementById('teamChannelLightboxImg').src = img.src;
      document.getElementById('teamChannelLightbox').hidden = false;
    });
    document.getElementById('teamChannelLightboxClose').addEventListener('click', () => {
      document.getElementById('teamChannelLightbox').hidden = true;
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!document.getElementById('teamChannelLightbox').hidden) {
        document.getElementById('teamChannelLightbox').hidden = true;
      } else if (state.open) close();
    });
  }

  async function open() {
    if (!localStorage.getItem('arena_token_v1')) {
      location.href = './login.html?next=' + encodeURIComponent('team5.html');
      return;
    }
    state.open = true;
    document.getElementById('teamChannelPanel').hidden = false;
    document.getElementById('teamChannelPanel').classList.add('open');
    document.getElementById('teamChannelScrim').hidden = false;
    document.getElementById('teamChannelPanel').setAttribute('aria-hidden', 'false');
    document.body.classList.add('team-channel-open');
    // 没有战队时不要进入聊天轮询：否则每 2.5s 都会打一次 403，
    // 控制台会被刷屏，而且用户只会看到一段重复错误。
    let mine = null;
    try {
      mine = await API.clubMine();
    } catch (error) {
      if (error && error.status === 401) {
        location.href = './login.html?next=' + encodeURIComponent('team5.html');
        return;
      }
    }
    if (mine && !mine.team) {
      state.team = null;
      const stateEl = document.getElementById('teamChannelState');
      if (stateEl) {
        stateEl.textContent = '先加入一支战队，才能使用战队频道。';
        stateEl.classList.add('error');
      }
      const log = document.getElementById('teamChannelLog');
      if (log) log.innerHTML = '<div class="chat-empty"><b>还没有战队</b>创建或加入五人战队后，这里会建立频道。</div>';
      return;
    }
    await load(true);
    if (window.matchMedia('(max-width:760px)').matches) {
      document.getElementById('teamChannelPanel').scrollIntoView({ block: 'end' });
    } else {
      document.getElementById('teamChannelInput').focus();
    }
    if (!state.poll) startLive();
  }
  function stopLive() {
    state.liveToken += 1;
    if (state.liveController) {
      const controller = state.liveController;
      state.liveController = null;
      try { controller.abort(); } catch (e) {}
    }
    state.poll = null;
  }
  /* The channel used to be polled every 2.5s, so a teammate message could be
     up to 2.5s late. A bounded long poll returns within ~120ms of the row
     being written and costs less than the old interval polling. */
  function startLive() {
    stopLive();
    if (!state.open || !state.team) return;
    const token = state.liveToken;
    const controller = new AbortController();
    state.liveController = controller;
    state.poll = true;
    (async () => {
      while (state.open && token === state.liveToken && !controller.signal.aborted) {
        if (document.hidden) {
          await sleep(800);
          continue;
        }
        const wait = state.longPollSupported === false ? 0 : 5;
        const startedAt = Date.now();
        try {
          await load(false, wait, controller.signal);
          if (!state.open || token !== state.liveToken || controller.signal.aborted) break;
          if (state.longPollSupported === false) await sleep(900);
          else if (Date.now() - startedAt < 250) await sleep(250);
        } catch (error) {
          if (token !== state.liveToken || controller.signal.aborted) break;
          if (error && error.code === 'ABORTED') break;
          if (error && error.status === 401) {
            location.href = './login.html?next=' + encodeURIComponent('team5.html');
            break;
          }
          await sleep(1200);
        }
      }
    })();
  }
  function close() {
    state.open = false;
    document.getElementById('teamChannelPanel').classList.remove('open');
    document.getElementById('teamChannelPanel').hidden = true;
    document.getElementById('teamChannelPanel').setAttribute('aria-hidden', 'true');
    document.getElementById('teamChannelScrim').hidden = true;
    document.body.classList.remove('team-channel-open');
    stopLive();
  }

  async function load(initial, wait, signal) {
    if (state.busy) return;
    state.busy = true;
    try {
      const data = await API.teamChannel(initial ? 0 : state.latestId, 30, initial ? 0 : Math.max(0, Number(wait) || 0), signal ? { signal } : {});
      if (!initial && data && data.longPoll) state.longPollSupported = true;
      else if (!initial && wait > 0 && data && !data.longPoll) state.longPollSupported = false;
      state.team = data.team || state.team;
      const list = Array.isArray(data.messages) ? data.messages : [];
      if (initial) {
        state.messages = list.slice();
        state.latestId = Number(data.latestId || 0);
      } else {
        const map = new Map(state.messages.map(m => [m.id, m]));
        for (const message of list) map.set(message.id, message);
        state.messages = Array.from(map.values()).sort((a, b) => Number(a.id) - Number(b.id));
        state.latestId = Math.max(state.latestId, Number(data.latestId || 0));
      }
      const title = document.getElementById('teamChannelTitle');
      const sub = document.getElementById('teamChannelSub');
      if (title) title.textContent = state.team ? ('[' + (state.team.tag || 'TEAM') + '] ' + (state.team.name || '战队频道')) : '战队频道';
      if (sub) sub.textContent = state.team ? '五人战队 · 文字与图片 · 局内可用' : '先加入一支战队';
      render(initial);
      document.getElementById('teamChannelState').textContent = '';
      document.getElementById('teamChannelState').classList.remove('error');
    } catch (error) {
      if (error && error.status === 401) {
        location.href = './login.html?next=' + encodeURIComponent('team5.html');
        return;
      }
      const el = document.getElementById('teamChannelState');
      if (el) {
        el.textContent = error && error.status === 403 ? '先加入一支战队，才能使用战队频道。' : (error.message || '战队频道读取失败。');
        el.classList.toggle('error', true);
      }
    } finally {
      state.busy = false;
    }
  }

  function render(scroll) {
    const log = document.getElementById('teamChannelLog');
    if (!log) return;
    if (!state.messages.length) {
      log.innerHTML = '<div class="chat-empty"><b>战队频道已建立</b>发第一句战术，或者先约一场 5V5。</div>';
      return;
    }
    const me = (() => {
      try { return JSON.parse(localStorage.getItem('arena_profile_v1') || 'null'); } catch (_) { return null; }
    })();
    const stick = scroll || isNearBottom();
    log.innerHTML = state.messages.map((message) => {
      const mine = me && message.senderId === me.id;
      const sender = message.sender || { nickname: mine && me ? (me.nickname || me.username) : '队友', avatar: 'aurora-1' };
      const body = message.kind === 'image'
        ? '<div class="chat-bubble chat-image-bubble"><img src="' + esc(message.image) + '" alt="战队图片" loading="lazy" data-team-channel-image></div>'
        : '<div class="chat-bubble"><p>' + esc(message.text) + '</p></div>';
      return '<div class="chat-msg' + (mine ? ' self' : '') + '">'
        + '<img src="' + esc(avatarOf(sender)) + '" alt="" loading="lazy">'
        + '<div>' + body + '<div class="chat-meta"><b>' + esc(mine ? '你' : nameOf(sender)) + '</b><time>' + esc(fmtClock(message.createdAt)) + '</time></div></div></div>';
    }).join('');
    if (stick) log.scrollTop = log.scrollHeight;
  }
  function isNearBottom() {
    const log = document.getElementById('teamChannelLog');
    return !log || log.scrollHeight - log.scrollTop - log.clientHeight < 44;
  }

  async function send(event) {
    event.preventDefault();
    const input = document.getElementById('teamChannelInput');
    const text = String(input.value || '').trim();
    const pendingImage = state.pendingImage;
    if (!text && !pendingImage) return;
    const btn = document.getElementById('teamChannelSend');
    if (btn.disabled) return;
    btn.disabled = true;
    const status = document.getElementById('teamChannelState');
    let textSent = false;
    try {
      if (pendingImage) {
        const data = await API.teamChannelSend({ kind: 'image', image: pendingImage.data });
        clearImage();
        if (data.message) {
          state.messages.push(data.message);
          state.latestId = Math.max(state.latestId, Number(data.message.id || 0));
          render(true);
        }
        // 图片成功后等过文字限流窗口，避免“图片+说明”第二条被 429 吞掉。
        if (text) await new Promise(resolve => setTimeout(resolve, 820));
      }
      if (text) {
        const data = await API.teamChannelSend({ kind: 'text', text });
        textSent = true;
        if (data.message) {
          state.messages.push(data.message);
          state.latestId = Math.max(state.latestId, Number(data.message.id || 0));
          render(true);
        }
      }
      if (textSent) {
        input.value = '';
        document.getElementById('teamChannelCount').textContent = '0 / 500';
      }
      if (status) { status.textContent = ''; status.classList.remove('error'); }
    } catch (error) {
      // 图已经发出、文字失败时保留输入，避免用户重抄一遍。
      if (status) {
        status.textContent = error.message || '发送失败。';
        status.classList.add('error');
      }
    } finally {
      btn.disabled = false;
      if (!window.matchMedia('(pointer: coarse)').matches) input.focus();
    }
  }

  function clearImage() {
    state.pendingImage = null;
    const preview = document.getElementById('teamChannelPreview');
    if (preview) preview.hidden = true;
    const file = document.getElementById('teamChannelFile');
    if (file) file.value = '';
  }

  async function onFile(event) {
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
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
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
      document.getElementById('teamChannelPreviewImg').src = data;
      document.getElementById('teamChannelPreviewSize').textContent = Math.max(1, Math.round(data.length * 0.75 / 1024)) + ' KB · 已压缩';
      document.getElementById('teamChannelPreview').hidden = false;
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
  window.TeamChannel = { open, close, refresh: () => load(false) };
})();
