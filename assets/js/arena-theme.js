/* 竞技场明暗主题：与学习页共用 courseReader.theme.v1，避免两个页面状态分裂。 */
(function () {
  'use strict';

  var KEY = 'courseReader.theme.v1';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var darkMeta = '#04070D';
  var lightMeta = '#F6F2E8';

  function normalize(value) {
    return value === 'light' ? 'light' : 'dark';
  }

  function stored() {
    try {
      var query = new URLSearchParams(location.search).get('theme');
      if (query === 'light' || query === 'dark') return query;
      var saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (err) {}
    return 'dark';
  }

  function current() {
    return normalize(root.getAttribute('data-theme'));
  }

  function updateButton(theme) {
    var btn = document.getElementById('arenaThemeToggle');
    if (!btn) return;
    var light = theme === 'light';
    var icon = btn.querySelector('.arena-theme-icon');
    var label = btn.querySelector('.arena-theme-label');
    if (icon) icon.textContent = light ? '☾' : '☀';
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

  function bind() {
    var btn = document.getElementById('arenaThemeToggle');
    if (!btn) return;
    updateButton(current());
    if (btn.getAttribute('data-theme-bound') === '1') return;
    btn.setAttribute('data-theme-bound', '1');
    btn.addEventListener('click', function () {
      apply(current() === 'light' ? 'dark' : 'light', true);
    });
  }

  apply(stored(), false);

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

  window.ArenaTheme = {
    apply: function (theme) { apply(theme, true); },
    toggle: function () { apply(current() === 'light' ? 'dark' : 'light', true); },
    current: current
  };
})();
