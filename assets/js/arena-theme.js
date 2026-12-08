/* 竞技场明暗主题：与学习页共用 courseReader.theme.v1，避免两个页面状态分裂。 */
(function () {
  'use strict';

  var KEY = 'courseReader.theme.v1';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var darkMeta = meta ? meta.getAttribute('content') : '#04070D';
  var lightMeta = '#F6F2E8';

  if (!meta && document.head) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = darkMeta;
    document.head.appendChild(meta);
  }

  function normalize(value) {
    return value === 'light' ? 'light' : 'dark';
  }

  function savedTheme() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (err) {}
    return null;
  }

  function queryTheme() {
    try {
      var query = new URLSearchParams(location.search).get('theme');
      if (query === 'light' || query === 'dark') return query;
    } catch (err) {}
    return null;
  }

  function current() {
    return normalize(root.getAttribute('data-theme'));
  }

  function updateButton(theme) {
    var btn = document.getElementById('arenaThemeToggle');
    if (!btn) return;
    var light = theme === 'light';
    var label = btn.querySelector('.arena-theme-label');
    if (label) label.textContent = light ? '深色' : '浅色';
    btn.setAttribute('aria-pressed', light ? 'true' : 'false');
    btn.setAttribute('aria-label', light ? '切换到深色主题' : '切换到浅色主题');
    btn.setAttribute('title', light ? '切换到深色主题' : '切换到浅色主题');
  }

  /* z283 · 聊天 / 群聊 / 团队页复用同一枚主题按钮。
     这些页面共用 arena-theme.js，但顶栏没有写死按钮；这里补在账号区前，
     不改变导航结构，也不影响没有顶栏的登录页。 */
  function createToggle() {
    var topbar = document.querySelector('.topbar.nav-aurora, .topbar');
    if (!topbar) return null;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'arenaThemeToggle';
    btn.className = 'icon-btn arena-theme-btn';
    btn.setAttribute('aria-label', '切换到浅色主题');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span class="arena-theme-icon" aria-hidden="true">' +
      '<svg class="ico-sun" viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.35 5.35l1.5 1.5M17.15 17.15l1.5 1.5M18.65 5.35l-1.5 1.5M6.85 17.15l-1.5 1.5"/></svg>' +
      '<svg class="ico-moon" viewBox="0 0 24 24" focusable="false"><path d="M20.2 14.3A8.45 8.45 0 0 1 9.7 3.8a8.5 8.5 0 1 0 10.5 10.5Z"/><path d="M16.8 4.2v2.1M15.75 5.25h2.1"/></svg>' +
      '</span><span class="arena-theme-label sr-only">浅色</span>';
    var slot = topbar.querySelector('.auth-slot');
    topbar.insertBefore(btn, slot || null);
    return btn;
  }

  function apply(theme, persist) {
    theme = normalize(theme);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
    if (meta) meta.setAttribute('content', theme === 'light' ? lightMeta : darkMeta);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (err) {}
    }
    updateButton(theme);
  }

  function clearThemeQuery() {
    try {
      var url = new URL(location.href);
      if (!url.searchParams.has('theme')) return;
      url.searchParams.delete('theme');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (err) {}
  }

  /* 页面不可见时暂停背景动画，减少隐藏标签页的合成与样式开销。 */
  function syncVisibility() {
    root.classList.toggle('arena-page-hidden', !!document.hidden);
  }
  if (document.addEventListener) {
    document.addEventListener('visibilitychange', syncVisibility, { passive: true });
  }
  syncVisibility();

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* 从按钮位置扩散切换主题；不支持 View Transitions 时直接切换。 */
  function commit(theme, origin) {
    theme = normalize(theme);
    clearThemeQuery();
    if (!document.startViewTransition || reducedMotion()) {
      apply(theme, true);
      return;
    }

    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    if (origin && origin.getBoundingClientRect) {
      var rect = origin.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
    var rx = Math.max(x, window.innerWidth - x);
    var ry = Math.max(y, window.innerHeight - y);
    var radius = Math.sqrt(rx * rx + ry * ry);
    var transition;

    try {
      transition = document.startViewTransition(function () { apply(theme, true); });
    } catch (err) {
      apply(theme, true);
      return;
    }

    if (!transition || !transition.ready) return;
    transition.ready.then(function () {
      document.documentElement.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 460, easing: 'cubic-bezier(.22,.8,.24,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function () {});
  }

  function syncSavedTheme() {
    if (queryTheme()) return;
    var saved = savedTheme();
    if (saved && saved !== current()) apply(saved, false);
  }

  function initialTheme() {
    return queryTheme() || savedTheme() || 'dark';
  }

  function bind() {
    var btn = document.getElementById('arenaThemeToggle') || createToggle();
    if (!btn) return;
    updateButton(current());
    if (btn.getAttribute('data-theme-bound') === '1') return;
    btn.setAttribute('data-theme-bound', '1');
    btn.addEventListener('click', function () {
      commit(current() === 'light' ? 'dark' : 'light', btn);
    });
  }

  apply(initialTheme(), false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind, { once: true });
  } else {
    bind();
  }

  window.addEventListener('storage', function (event) {
    if (event.key === KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      apply(event.newValue, false);
    }
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) syncSavedTheme();
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) syncSavedTheme();
  });

  window.ArenaTheme = {
    apply: function (theme) { apply(theme, true); },
    toggle: function () { commit(current() === 'light' ? 'dark' : 'light', document.getElementById('arenaThemeToggle')); },
    current: current
  };
})();
