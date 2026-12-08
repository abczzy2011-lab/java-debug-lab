/*
 * 极光竞技场 · ACCESS GATE 开屏动画
 * 纯前端过场：四维超立方体、粒子场、身份认证、环形扫描与准入展开。
 * 用户可在过场内关闭，也可在个人主页“体验设置”中重新开启。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'arena_intro_enabled_v1';
  var PENDING_KEY = 'arena_intro_pending_v1';
  var MAX_LOG_LINES = 5;
  var REDUCED = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var active = null;
  var previousFocus = null;

  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

  function readEnabled() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value == null ? true : value !== '0';
    } catch (err) {
      return true;
    }
  }

  function writeEnabled(enabled) {
    try { window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (err) {}
  }

  function notifyEnabled(enabled) {
    try {
      document.dispatchEvent(new CustomEvent('arena:intro-enabled', { detail: { enabled: Boolean(enabled) } }));
    } catch (err) {}
  }

  function isEnabled() { return readEnabled(); }
  function isPlaying() { return Boolean(active); }

  function clearBootGate() {
    try { document.documentElement.classList.remove('arena-intro-boot'); } catch (err) {}
    if (window.__arenaIntroBootTimer) {
      window.clearTimeout(window.__arenaIntroBootTimer);
      window.__arenaIntroBootTimer = 0;
    }
  }

  // 一次性标记：只有“刚完成登录”才允许自动播放。
  function consumePending() {
    try {
      if (window.sessionStorage.getItem(PENDING_KEY) === '1') {
        window.sessionStorage.removeItem(PENDING_KEY);
        return true;
      }
    } catch (err) {}
    return false;
  }

  // 只有从站内其它页面“切换进竞技场”才播；刷新、前进后退、直达都不播。
  function cameFromAnotherPage() {
    try {
      var nav = window.performance && performance.getEntriesByType
        ? performance.getEntriesByType('navigation')[0]
        : null;
      if (nav && nav.type && nav.type !== 'navigate') return false;
      var ref = document.referrer;
      if (!ref) return false;
      var url = new URL(ref);
      if (url.origin !== window.location.origin) return false;
      var page = url.pathname.split('/').pop() || 'index.html';
      return !/^(arena|login)(\.html)?$/.test(page);
    } catch (err) {
      return false;
    }
  }

  function hexFor(text) {
    var hash = 0x7f4a;
    var value = String(text || 'GUEST');
    for (var i = 0; i < value.length; i += 1) {
      hash = ((hash * 31) + value.charCodeAt(i)) >>> 0;
    }
    return '0x' + (hash & 0xffff).toString(16).toUpperCase();
  }

  function logoMarkup() {
    return '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">'
      + '<path d="M20 3 35 11.5v17L20 37 5 28.5v-17L20 3Z" stroke="currentColor" stroke-width="1.1" opacity=".85"/>'
      + '<path d="M20 9 29.5 14.5v11L20 31l-9.5-5.5v-11L20 9Z" stroke="#E9C98B" stroke-width=".9" opacity=".8"/>'
      + '<path d="M20 9v22M10.5 14.5 29.5 25.5M29.5 14.5 10.5 25.5" stroke="currentColor" stroke-width=".7" opacity=".42"/>'
      + '<circle cx="20" cy="20" r="2.4" fill="#EAFFF9"/>'
      + '<circle cx="20" cy="20" r="6" stroke="currentColor" stroke-width=".65" opacity=".5"/>'
      + '</svg>';
  }

  function waveMarkup() {
    var d = 'M0 18';
    for (var i = 1; i <= 80; i += 1) {
      var x = i * 4;
      var y = 18 + Math.sin(i * 0.55) * 5 + Math.sin(i * 0.17) * 2 + (i % 9 === 0 ? -6 : 0);
      d += ' L' + x + ' ' + y.toFixed(1);
    }
    return '<svg class="ai-wave" viewBox="0 0 320 36" preserveAspectRatio="none" aria-hidden="true">'
      + '<path class="ai-wave-base" d="' + d + '"/>'
      + '<path class="ai-wave-live" d="' + d + '"/>'
      + '</svg>';
  }

  function build() {
    var el = document.createElement('div');
    el.id = 'arenaIntro';
    el.className = 'arena-intro';
    el.tabIndex = -1;
    el.setAttribute('data-phase', 'boot');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', '极光竞技场身份认证开屏动画');
    el.innerHTML = ''
      + '<canvas class="ai-field" id="aiField" aria-hidden="true"></canvas>'
      + '<div class="ai-vignette" aria-hidden="true"></div>'
      + '<div class="ai-scanlines" aria-hidden="true"></div>'
      + '<div class="ai-fieldscan" aria-hidden="true"></div>'
      + '<div class="ai-curtain ai-curtain-l" aria-hidden="true"></div>'
      + '<div class="ai-curtain ai-curtain-r" aria-hidden="true"></div>'
      + '<div class="ai-flash" aria-hidden="true"></div>'
      + '<div class="ai-glitch" aria-hidden="true"></div>'
      + '<div class="ai-warp" aria-hidden="true"><i></i><i></i><i></i><b></b></div>'
      + '<div class="ai-grid" aria-hidden="true"></div>'
      + '<div class="ai-aurora" aria-hidden="true"></div>'
      + '<div class="ai-rail ai-rail-l" aria-hidden="true">'
      + '<span>NODE / APAC-07</span><span>LINK / AES-256</span><span>LATTICE / 4D</span><span>CLEARANCE / CHALLENGER</span>'
      + '</div>'
      + '<div class="ai-rail ai-rail-r" aria-hidden="true">'
      + '<span>0x7F4A / 90C2</span><span>SYNC / 12ms</span><span>BIOMETRIC / MATCHED</span><span>GATE / OPEN</span>'
      + '</div>'
      + '<header class="ai-top">'
      + '<div class="ai-brand"><div class="ai-brand-mark">' + logoMarkup() + '</div><div class="ai-brand-copy"><b>极光</b><span>ARENA / ACCESS GATE</span></div></div>'
      + '<div class="ai-top-meta"><span>SECURE HANDSHAKE</span><span class="ai-rec"><i></i>REC</span><span>S1 · 极光</span></div>'
      + '</header>'
      + '<main class="ai-stage">'
      + '<span class="ai-corner tl"></span><span class="ai-corner tr"></span><span class="ai-corner bl"></span><span class="ai-corner br"></span>'
      + '<div class="ai-stage-head"><span class="ai-kicker"><i></i>IDENTITY PROTOCOL // 身份核验</span><span class="ai-head-mid">GATE 01 / SECURE</span><span class="ai-code" id="aiCode">TOKEN / BOOT</span></div>'
      + '<section class="ai-reactor" aria-hidden="true">'
      + '<div class="ai-halo"></div>'
      + '<div class="ai-orbit ai-orbit-a"></div><div class="ai-orbit ai-orbit-b"></div><div class="ai-orbit ai-orbit-c"></div><div class="ai-orbit ai-orbit-d"></div>'
      + '<div class="ai-ticks"></div><div class="ai-brackets"><i></i><i></i><i></i><i></i></div>'
      + '<div class="ai-core"><canvas class="ai-cube" id="aiCube"></canvas><div class="ai-core-logo">' + logoMarkup() + '</div><div class="ai-core-reticle"><i></i><i></i></div></div>'
      + '<div class="ai-scan"></div><div class="ai-scan-dot"></div>'
      + '<div class="ai-reactor-meta"><span>4D LATTICE / LOCKED</span><span id="aiCoreHash">0x7F4A</span></div>'
      + '</section>'
      + '<section class="ai-copy">'
      + '<div class="ai-copy-head"><div class="ai-kicker-sub">BIOMETRIC LINK · SECURE ACCESS</div><div class="ai-tags"><span data-tag="scan">SIG</span><span data-tag="identity">TOKEN</span><span data-tag="verify">CLEARANCE</span></div></div>'
      + '<h1 class="ai-title" data-text="身份核验">身份核验<em>IDENTITY VERIFICATION</em></h1>'
      + '<div class="ai-status" id="aiStatus" aria-live="polite">建立加密链路 / ESTABLISHING SECURE LINK</div>'
      + waveMarkup()
      + '<div class="ai-progress-track"><i id="aiProgressFill"></i><span></span><span></span><span></span></div>'
      + '<div class="ai-progress-meta"><b id="aiPct">00</b><span id="aiPhaseLabel">BOOT</span><span>GATE / 01</span></div>'
      + '<div class="ai-checks" aria-hidden="true">'
      + '<div class="ai-check" data-check="scan"><span>SIGNATURE</span><i></i><b>LOCKED</b></div>'
      + '<div class="ai-check" data-check="identity"><span>BIOMETRY</span><i></i><b>MATCHED</b></div>'
      + '<div class="ai-check" data-check="verify"><span>CLEARANCE</span><i></i><b>CHALLENGER</b></div>'
      + '</div>'
      + '</section>'
      + '<div class="ai-idcard" id="aiIdcard">'
      + '<div class="ai-id-avatar"><img id="aiAvatar" alt="" hidden><div class="ai-id-avatar-inner">' + logoMarkup() + '</div><span>ID</span><i class="ai-id-scan"></i></div>'
      + '<div class="ai-id-copy"><span class="ai-id-kicker">OPERATIVE TOKEN // S1</span><b id="aiHandle">GUEST // LIMITED</b><small id="aiRole">极光 CLEARANCE · VISITOR</small></div>'
      + '<div class="ai-id-barcode" aria-hidden="true"></div>'
      + '<div class="ai-id-seal"><span>VERIFIED</span><b>✓</b></div>'
      + '</div>'
      + '<div class="ai-terminal" aria-hidden="true"><div class="ai-terminal-head"><span>GATE LOG</span><span>LIVE / ENCRYPTED</span></div><div class="ai-log" id="aiLog"></div></div>'
      + '<div class="ai-grant" id="aiGrant" aria-hidden="true">'
      + '<canvas class="ai-grant-cube" id="aiGrantCube" aria-hidden="true"></canvas>'
      + '<div class="ai-grant-rings"><i></i><i></i><i></i><b></b></div>'
      + '<div class="ai-grant-mark">' + logoMarkup() + '</div>'
      + '<div class="ai-grant-line"></div><span class="ai-grant-kicker">极光 ARENA // S1</span><b>ACCESS</b><strong data-ghost="GRANTED">GRANTED</strong><em>欢迎进入极光竞技场</em>'
      + '<div class="ai-grant-meta"><span id="aiGrantHandle">OPERATIVE / GUEST</span><span id="aiGrantHash">0x7F4A</span></div>'
      + '</div>'
      + '</main>'
      + '<footer class="ai-footer">'
      + '<div class="ai-foot-note"><span class="ai-live-dot"></span>SECURE GATE · SESSION ENCRYPTED <span class="ai-key">ESC</span> 跳过</div>'
      + '<div class="ai-actions"><button class="ai-skip" id="aiSkip" type="button">跳过 / SKIP</button><button class="ai-disable" id="aiDisable" type="button">关闭开屏动画</button></div>'
      + '</footer>';
    return el;
  }

  /* ---------------- 全息粒子场 ---------------- */
  function initField(root) {
    var canvas = q('#aiField', root);
    var api = { resize: function () {}, stop: function () {} };
    if (!canvas || !canvas.getContext) return api;
    var ctx = canvas.getContext('2d');
    var stars = [];
    var width = 0;
    var height = 0;
    var raf = 0;
    var running = true;
    var last = 0;
    var lastDraw = 0;
    var warp = 0;

    function resize() {
      var renderScale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.58;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * renderScale));
      canvas.height = Math.max(1, Math.round(height * renderScale));
      ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0);
      var count = clamp(Math.round((width * height) / 17000), 42, 120);
      stars = [];
      for (var i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z: 0.25 + Math.random() * 0.75,
          size: 0.45 + Math.random() * 1.35,
          vx: (Math.random() - 0.5) * 10,
          vy: -(4 + Math.random() * 13),
          gold: Math.random() < 0.13,
          tw: Math.random() * Math.PI * 2,
        });
      }
    }

    function frame(now) {
      if (!running) return;
      if (now - lastDraw < 32) {
        raf = window.requestAnimationFrame(frame);
        return;
      }
      lastDraw = now;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      var phase = root.getAttribute('data-phase') || 'boot';
      var targetWarp = phase === 'exit' ? 1.65 : (phase === 'grant' ? 0.5 : 0);
      warp += (targetWarp - warp) * Math.min(1, dt * 4.2);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';
      var cx = width * 0.5;
      var cy = height * 0.47;
      for (var i = 0; i < stars.length; i += 1) {
        var s = stars[i];
        s.tw += dt * (0.9 + s.z);
        var ox = s.x;
        var oy = s.y;
        var speed = 1 + (phase === 'identity' ? 0.25 : 0) + (phase === 'verify' ? 0.4 : 0);
        var dx = s.vx * speed * dt;
        var dy = s.vy * speed * dt;
        if (warp > 0.01) {
          var nx = s.x - cx;
          var ny = s.y - cy;
          var dist = Math.sqrt(nx * nx + ny * ny) || 1;
          var force = warp * (34 + 190 * (1 - s.z)) * dt;
          dx += (nx / dist) * force;
          dy += (ny / dist) * force;
        }
        s.x += dx;
        s.y += dy;
        if (s.x < -40) s.x = width + 40;
        if (s.x > width + 40) s.x = -40;
        if (s.y < -40) { s.y = height + 40; s.x = Math.random() * width; }
        if (s.y > height + 40) { s.y = -40; s.x = Math.random() * width; }
        var alpha = (0.12 + s.z * 0.42) * (0.78 + Math.sin(s.tw) * 0.22);
        if (warp > 0.2) alpha = Math.min(0.72, alpha + warp * 0.12);
        var rgb = s.gold ? '233,201,139' : '110,247,223';
        ctx.strokeStyle = 'rgba(' + rgb + ',' + alpha.toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.45, s.size * 0.66);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        if (s.size > 1.15 || warp > 0.35) {
          ctx.fillStyle = 'rgba(' + rgb + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.6, s.size * 0.72), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      raf = window.requestAnimationFrame(frame);
    }

    api.resize = resize;
    api.stop = function () {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      stars = [];
    };
    if (REDUCED) {
      canvas.style.display = 'none';
      return api;
    }
    resize();
    window.addEventListener('resize', resize);
    raf = window.requestAnimationFrame(frame);
    return api;
  }

  /* ---------------- 四维超立方体 ---------------- */
  function initCube(root, targetCanvas) {
    var canvas = targetCanvas || q('#aiCube', root);
    var lazy = Boolean(targetCanvas && targetCanvas.id === 'aiGrantCube');
    var api = { pointer: function () {}, resize: function () {}, stop: function () {} };
    if (!canvas || !canvas.getContext) return api;
    var ctx = canvas.getContext('2d');
    var w = 0;
    var h = 0;
    var dpr = 1;
    var raf = 0;
    var running = true;
    var last = 0;
    var spin = 0.1;
    var flash = 0;
    var lastPhase = '';
    var targetX = 0;
    var targetY = 0;
    var px = 0;
    var py = 0;
    var base = [];
    var edges = [];
    var packets = [];

    (function buildGeometry() {
      for (var i = 0; i < 16; i += 1) {
        base.push([
          (i & 1) ? 1 : -1,
          (i & 2) ? 1 : -1,
          (i & 4) ? 1 : -1,
          (i & 8) ? 1 : -1,
        ]);
      }
      for (var a = 0; a < 16; a += 1) {
        for (var bit = 0; bit < 4; bit += 1) {
          if ((a & (1 << bit)) === 0) edges.push([a, a | (1 << bit)]);
        }
      }
      for (var p = 0; p < 9; p += 1) {
        packets.push({
          edge: Math.floor(Math.random() * edges.length),
          t: Math.random(),
          speed: 0.16 + Math.random() * 0.34,
          gold: p % 4 === 1,
        });
      }
    }());

    function resize() {
      var rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotate4(p, a, b, angle) {
      var c = Math.cos(angle);
      var s = Math.sin(angle);
      var u = p[a];
      var v = p[b];
      p[a] = u * c - v * s;
      p[b] = u * s + v * c;
      return p;
    }

    function drawFrame(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      var phase = root.getAttribute('data-phase') || 'boot';
      if (lazy && phase !== 'grant' && phase !== 'exit') {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      if (phase !== lastPhase) {
        lastPhase = phase;
        flash = 1;
      }
      flash = Math.max(0, flash - dt * 3.4);
      var speed = phase === 'exit' ? 2.9 : phase === 'grant' ? 1.55 : phase === 'verify' ? 1.12 : phase === 'identity' ? 0.86 : phase === 'scan' ? 0.62 : 0.48;
      spin += dt * speed;
      px += (targetX - px) * 0.065;
      py += (targetY - py) * 0.065;

      var cx = w * 0.5;
      var cy = h * 0.5;
      var scale = Math.min(w, h) * 0.145;
      var angle1 = spin * 1.38 + 0.4;
      var angle2 = spin * 0.92 + 0.18;
      var angle3 = spin * 0.54;
      var ay = spin * 0.18 + px * 0.38;
      var ax = Math.sin(spin * 0.42) * 0.14 + py * 0.3;
      var cosY = Math.cos(ay);
      var sinY = Math.sin(ay);
      var cosX = Math.cos(ax);
      var sinX = Math.sin(ax);
      var pts = [];

      ctx.clearRect(0, 0, w, h);

      var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(60, scale * 2.4));
      glow.addColorStop(0, 'rgba(234,255,249,' + (0.18 + flash * 0.32).toFixed(3) + ')');
      glow.addColorStop(0.28, 'rgba(110,247,223,' + (0.06 + flash * 0.13).toFixed(3) + ')');
      glow.addColorStop(1, 'rgba(110,247,223,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      for (var i = 0; i < base.length; i += 1) {
        var p = base[i].slice();
        p = rotate4(p, 0, 3, angle1);
        p = rotate4(p, 1, 2, angle2);
        p = rotate4(p, 0, 1, angle3);
        var wf = 2.55 / (2.55 + p[3] * 0.82);
        var x = p[0] * wf;
        var y = p[1] * wf;
        var z = p[2] * wf;
        var x1 = x * cosY - z * sinY;
        var z1 = x * sinY + z * cosY;
        var y1 = y * cosX - z1 * sinX;
        var z2 = y * sinX + z1 * cosX;
        var persp = 5.0 / (5.0 - z2 * 0.94);
        pts.push({
          x: cx + x1 * scale * persp,
          y: cy + y1 * scale * persp,
          z: z2,
          d: clamp((z2 + 1.7) / 3.4, 0, 1),
        });
      }

      ctx.lineCap = 'round';
      for (var e = 0; e < edges.length; e += 1) {
        var edge = edges[e];
        var a = pts[edge[0]];
        var b = pts[edge[1]];
        var isFourD = ((edge[0] >> 3) & 1) !== ((edge[1] >> 3) & 1);
        var depth = (a.d + b.d) * 0.5;
        var alpha = 0.18 + depth * 0.62 + flash * 0.16;
        var rgb = isFourD ? '233,201,139' : '110,247,223';
        ctx.strokeStyle = 'rgba(' + rgb + ',' + clamp(alpha, 0, 0.92).toFixed(3) + ')';
        ctx.lineWidth = 0.55 + depth * 1.35 + (isFourD ? 0.15 : 0);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (var v = 0; v < pts.length; v += 1) {
        var pt = pts[v];
        ctx.fillStyle = 'rgba(' + (pt.d > 0.58 ? '234,255,249' : '110,247,223') + ',' + (0.35 + pt.d * 0.6).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 0.9 + pt.d * 1.55, 0, Math.PI * 2);
        ctx.fill();
      }

      for (var k = 0; k < packets.length; k += 1) {
        var packet = packets[k];
        var pe = edges[packet.edge];
        var pa = pts[pe[0]];
        var pb = pts[pe[1]];
        var t = packet.t;
        var mx = pa.x + (pb.x - pa.x) * t;
        var my = pa.y + (pb.y - pa.y) * t;
        var tx = pa.x + (pb.x - pa.x) * Math.max(0, t - 0.045);
        var ty = pa.y + (pb.y - pa.y) * Math.max(0, t - 0.045);
        var packetColor = packet.gold ? '233,201,139' : '160,255,242';
        ctx.strokeStyle = 'rgba(' + packetColor + ',.8)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(mx, my);
        ctx.stroke();
        ctx.fillStyle = 'rgba(' + packetColor + ',.92)';
        ctx.beginPath();
        ctx.arc(mx, my, 1.6, 0, Math.PI * 2);
        ctx.fill();
        packet.t += dt * packet.speed;
        if (packet.t > 1) {
          packet.t = 0;
          packet.edge = Math.floor(Math.random() * edges.length);
        }
      }
    }

    function loop(now) {
      if (!running) return;
      drawFrame(now);
      raf = window.requestAnimationFrame(loop);
    }

    api.resize = resize;
    api.pointer = function (x, y) {
      targetX = clamp(x, -1, 1);
      targetY = clamp(y, -1, 1);
    };
    api.stop = function () {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };

    resize();
    if (REDUCED) {
      drawFrame(0);
      return api;
    }
    window.addEventListener('resize', resize);
    raf = window.requestAnimationFrame(loop);
    return api;
  }

  function initVisuals(el, run) {
    var field = initField(el);
    var cube = initCube(el);
    var grantCube = initCube(el, q('#aiGrantCube', el));
    var pointerHandler = null;
    var canHover = !REDUCED && window.matchMedia && window.matchMedia('(pointer:fine)').matches;
    if (canHover) {
      pointerHandler = function (event) {
        var nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        var ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        cube.pointer(nx, ny);
        grantCube.pointer(nx, ny);
        el.style.setProperty('--ai-mx', nx.toFixed(3));
        el.style.setProperty('--ai-my', ny.toFixed(3));
      };
      window.addEventListener('pointermove', pointerHandler, { passive: true });
    }
    run.visual = {
      stop: function () {
        field.stop();
        cube.stop();
        grantCube.stop();
        if (pointerHandler) window.removeEventListener('pointermove', pointerHandler);
      },
    };
  }

  function setPhase(el, phase, pct, status, label) {
    if (!el) return;
    el.setAttribute('data-phase', phase);
    var fill = q('#aiProgressFill', el);
    var statusEl = q('#aiStatus', el);
    var labelEl = q('#aiPhaseLabel', el);
    var codeEl = q('#aiCode', el);
    if (fill) fill.style.width = String(clamp(pct, 0, 100)) + '%';
    if (statusEl && status) statusEl.textContent = status;
    if (labelEl && label) labelEl.textContent = label;
    if (codeEl) codeEl.textContent = 'TOKEN / ' + (label || 'BOOT');
    animateCounter(el, pct);
    markTags(el, phase);
    markChecks(el, phase);
    if (phase !== 'exit') {
      el.classList.remove('is-shifting');
      void el.offsetWidth;
      el.classList.add('is-shifting');
      window.clearTimeout(el._shiftTimer);
      el._shiftTimer = window.setTimeout(function () { el.classList.remove('is-shifting'); }, 420);
    }
  }

  function markTags(el, phase) {
    var order = ['scan', 'identity', 'verify', 'grant'];
    var current = order.indexOf(phase);
    qa('[data-tag]', el).forEach(function (tag) {
      var idx = order.indexOf(tag.getAttribute('data-tag'));
      var done = current >= 3 || (current >= 0 && idx < current);
      var active = current >= 0 && idx === current && current < 3;
      tag.classList.toggle('is-done', done);
      tag.classList.toggle('is-active', active);
    });
  }

  function markChecks(el, phase) {
    var order = ['scan', 'identity', 'verify', 'grant'];
    var current = order.indexOf(phase);
    qa('.ai-check', el).forEach(function (check) {
      var idx = order.indexOf(check.getAttribute('data-check'));
      var done = current >= 3 || (current >= 0 && idx < current);
      var active = current >= 0 && idx === current && current < 3;
      check.classList.toggle('is-done', done);
      check.classList.toggle('is-active', active);
    });
  }

  function animateCounter(el, target) {
    var pctEl = q('#aiPct', el);
    if (!pctEl) return;
    var from = Number(pctEl.getAttribute('data-value') || 0);
    pctEl.setAttribute('data-value', String(target));
    if (el._pctRaf) window.cancelAnimationFrame(el._pctRaf);
    if (REDUCED || Math.abs(target - from) < 1) {
      pctEl.textContent = String(target).padStart(2, '0');
      return;
    }
    var started = window.performance.now();
    var duration = 260 + Math.abs(target - from) * 5.2;
    function tick(now) {
      var t = clamp((now - started) / duration, 0, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = Math.round(from + (target - from) * eased);
      pctEl.textContent = String(value).padStart(2, '0');
      if (t < 1 && el.isConnected) {
        el._pctRaf = window.requestAnimationFrame(tick);
      }
    }
    el._pctRaf = window.requestAnimationFrame(tick);
  }

  function appendLog(el, text, tone) {
    var log = q('#aiLog', el);
    if (!log) return;
    var stamp = active && active.startedAt ? ((window.performance.now() - active.startedAt) / 1000).toFixed(2) : '0.00';
    var line = document.createElement('div');
    line.className = 'ai-log-line' + (tone ? ' ' + tone : '');
    line.innerHTML = '<span class="ai-log-time">[' + stamp + 's]</span><span class="ai-log-caret">›</span>';
    line.appendChild(document.createTextNode(' ' + text));
    log.appendChild(line);
    while (log.children.length > MAX_LOG_LINES) log.removeChild(log.firstChild);
  }

  function identityLabel() {
    var chip = q('#userChip b');
    if (!chip) return { handle: 'GUEST // LIMITED', role: '极光 CLEARANCE · VISITOR', name: 'GUEST' };
    var name = String(chip.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 22);
    return name
      ? { handle: 'OPERATIVE // ' + name, role: 'S1 · 极光 CLEARANCE', name: name }
      : { handle: 'GUEST // LIMITED', role: '极光 CLEARANCE · VISITOR', name: 'GUEST' };
  }

  function paintIdentity(el) {
    if (!el) return;
    var info = identityLabel();
    var handle = q('#aiHandle', el);
    var role = q('#aiRole', el);
    var avatar = q('#aiAvatar', el);
    var fallback = q('.ai-id-avatar-inner', el);
    var source = q('#userChip img');
    if (handle) handle.textContent = info.handle;
    if (role) role.textContent = info.role;
    if (avatar && fallback) {
      if (source && source.getAttribute('src')) {
        avatar.src = source.src;
        avatar.hidden = false;
        fallback.hidden = true;
        if (!avatar._wired) {
          avatar._wired = true;
          avatar.addEventListener('error', function () {
            avatar.hidden = true;
            fallback.hidden = false;
          });
        }
      } else {
        avatar.hidden = true;
        fallback.hidden = false;
      }
    }
    var hash = hexFor(info.name);
    var coreHash = q('#aiCoreHash', el);
    var grantHash = q('#aiGrantHash', el);
    var grantHandle = q('#aiGrantHandle', el);
    if (coreHash) coreHash.textContent = hash;
    if (grantHash) grantHash.textContent = hash;
    if (grantHandle) grantHandle.textContent = info.name === 'GUEST' ? 'OPERATIVE / GUEST' : 'OPERATIVE / ' + info.name.toUpperCase();
  }

  function clearTimers(run) {
    if (!run) return;
    run.timers.forEach(function (timer) { window.clearTimeout(timer); });
    run.timers = [];
    if (run.el) {
      window.clearTimeout(run.el._shiftTimer);
      if (run.el._pctRaf) window.cancelAnimationFrame(run.el._pctRaf);
    }
  }

  function restoreFocus() {
    if (!previousFocus || typeof previousFocus.focus !== 'function') return;
    try {
      if (document.contains(previousFocus)) previousFocus.focus({ preventScroll: true });
    } catch (err) {}
    previousFocus = null;
  }

  function finish() {
    clearBootGate();
    var run = active;
    if (!run || run.finishing) return;
    run.finishing = true;
    clearTimers(run);
    if (run.observer) { try { run.observer.disconnect(); } catch (err) {} }
    if (run.hiddenHandler) document.removeEventListener('visibilitychange', run.hiddenHandler);
    if (run.keyHandler) document.removeEventListener('keydown', run.keyHandler);
    if (run.el) {
      run.el.setAttribute('data-phase', 'exit');
      run.el.setAttribute('aria-hidden', 'true');
      run.el.classList.remove('is-on');
      run.el.classList.add('is-exiting');
    }
    document.body.classList.remove('arena-intro-open');
    window.clearTimeout(run.removeTimer);
    run.removeTimer = window.setTimeout(function () {
      if (run.visual) run.visual.stop();
      if (run.el && run.el.parentNode) run.el.parentNode.removeChild(run.el);
      if (active === run) active = null;
      restoreFocus();
      try { window.dispatchEvent(new CustomEvent('arena:intro-done')); } catch (err) {}
    }, REDUCED ? 260 : 760);
  }

  function startTimeline(run) {
    var el = run.el;
    if (!el) return;
    var booting = false;
    try { booting = document.documentElement.classList.contains('arena-intro-boot'); } catch (err) {}
    if (booting) el.classList.add('is-instant');
    el.classList.add('is-on');
    el.setAttribute('aria-hidden', 'false');
    clearBootGate();
    if (booting) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () { el.classList.remove('is-instant'); });
      });
    }
    run.startedAt = window.performance.now();
    setPhase(el, 'boot', 0, '建立加密链路 / ESTABLISHING SECURE LINK', 'BOOT');
    appendLog(el, 'secure socket // opening', 'cyan');
    var schedule = REDUCED
      ? [80, 180, 300, 430]
      // Give the identity card and clearance checks a full beat to be read.
      : [420, 1240, 2360, 3160];
    var phases = [
      ['scan', 26, '扫描竞技场签名 / SCANNING ARENA SIGNATURE', 'SCAN', 'arena signature // S1-极光'],
      ['identity', 52, '匹配身份令牌 / MATCHING IDENTITY TOKEN', 'IDENTITY', 'identity token // matched'],
      ['verify', 78, '校验参赛资格 / VERIFYING CLEARANCE', 'VERIFY', 'clearance // challenger'],
      ['grant', 100, '准入通过 / ACCESS GRANTED', 'GRANTED', 'access // granted'],
    ];
    phases.forEach(function (item, index) {
      var timer = window.setTimeout(function () {
        if (!active || active !== run || run.finishing) return;
        setPhase(el, item[0], item[1], item[2], item[3]);
        appendLog(el, item[4], item[0] === 'grant' ? 'gold' : '');
        if (item[0] === 'identity') paintIdentity(el);
      }, schedule[index]);
      run.timers.push(timer);
    });
    var endTimer = window.setTimeout(function () {
      if (!active || active !== run || run.finishing) return;
      appendLog(el, 'gate // opening', 'gold');
      finish();
    }, REDUCED ? 540 : 5200);
    run.timers.push(endTimer);
  }

  function play(options) {
    var opts = options || {};
    if (active) { clearBootGate(); return false; }
    if (!opts.force && !isEnabled()) { clearBootGate(); return false; }
    if (!document.body) { clearBootGate(); return false; }
    previousFocus = document.activeElement;
    var el = build();
    document.body.appendChild(el);
    document.body.classList.add('arena-intro-open');
    var run = {
      el: el,
      timers: [],
      finishing: false,
      observer: null,
      hiddenHandler: null,
      keyHandler: null,
      removeTimer: 0,
      startedAt: 0,
      visual: null,
    };
    active = run;
    initVisuals(el, run);

    var skip = q('#aiSkip', el);
    var disable = q('#aiDisable', el);
    if (skip) skip.addEventListener('click', finish);
    if (disable) {
      disable.addEventListener('click', function () {
        writeEnabled(false);
        notifyEnabled(false);
        finish();
      });
    }
    run.keyHandler = function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      }
    };
    document.addEventListener('keydown', run.keyHandler);
    try {
      var slot = q('#authSlot');
      if (slot && window.MutationObserver) {
        run.observer = new MutationObserver(function () { paintIdentity(el); });
        run.observer.observe(slot, { childList: true, subtree: true, characterData: true });
      }
    } catch (err) {}
    paintIdentity(el);

    if (document.hidden) {
      run.hiddenHandler = function () {
        if (!document.hidden) {
          document.removeEventListener('visibilitychange', run.hiddenHandler);
          run.hiddenHandler = null;
          if (active === run && !run.finishing) startTimeline(run);
        }
      };
      document.addEventListener('visibilitychange', run.hiddenHandler);
    } else {
      startTimeline(run);
    }
    window.setTimeout(function () {
      if (active === run && !run.finishing) {
        try { el.focus({ preventScroll: true }); } catch (err) {}
      }
    }, 80);
    return true;
  }

  function launch(options) {
    try { return play(options); } catch (err) { clearBootGate(); return false; }
  }

  function setEnabled(enabled) {
    enabled = Boolean(enabled);
    writeEnabled(enabled);
    notifyEnabled(enabled);
    return enabled;
  }

  function init() {
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', init, { once: true });
      return;
    }
    var params = new URLSearchParams(window.location.search);
    var introParam = params.get('intro');
    var pending = consumePending();
    if (introParam === '0' || introParam === 'off') { clearBootGate(); return; }
    if (introParam === '1' || introParam === 'on') {
      launch({ force: true });
      return;
    }
    // 排行榜是数据页，直达或刷新 #board 时不再重播身份核验过场。
    if ((window.location.hash || '').replace(/^#/, '') === 'board') { clearBootGate(); return; }
    if (!isEnabled()) { clearBootGate(); return; }
    // 触发条件只有三种：登录结束、从站内其它页面切进竞技场、点击预览（intro=1）。
    if (pending || cameFromAnotherPage()) launch();
    else clearBootGate();
  }

  window.ArenaIntro = {
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    isPlaying: isPlaying,
    play: play,
    finish: finish,
    key: STORAGE_KEY,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
