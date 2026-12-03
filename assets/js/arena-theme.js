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
    var btn = document.getElementById('arenaThemeToggle');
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
