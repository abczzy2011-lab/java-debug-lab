/* 全站明暗主题：在页面 CSS 之前落主题，DOM 就绪后绑定或注入统一开关。 */
(function () {
  'use strict';

  var KEY = 'courseReader.theme.v1';
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var darkMeta = meta ? meta.getAttribute('content') : '#080A0E';
  var lightMeta = '#F6F2E8';
  var embedded = /(?:^|[?&])embed=1(?:&|$)/.test(location.search) || window.self !== window.top;

  if (!meta && document.head) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = darkMeta;
    document.head.appendChild(meta);
  }

  function normalize(value) {
    return value === 'light' ? 'light' : 'dark';
  }

  function stored() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (err) {}
    return 'dark';
  }

  function current() {
    return normalize(root.getAttribute('data-theme'));
  }

  function updateButton(theme) {
    var buttons = [];
    var existing = document.getElementById('themeToggle');
    if (existing) buttons.push(existing);
    var injected = document.querySelectorAll('.site-theme-toggle');
    for (var i = 0; i < injected.length; i++) buttons.push(injected[i]);
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var icon = btn.querySelector('.theme-icon, .site-theme-icon');
      var text = btn.querySelector('.theme-text, .site-theme-text');
      var isLight = theme === 'light';
      if (icon) icon.textContent = isLight ? '☾' : '☀';
      if (text) text.textContent = isLight ? '深色' : '浅色';
      var label = isLight ? '切换到深色主题' : '切换到浅色主题';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }
  }

  function apply(theme, persist, notify) {
    theme = normalize(theme);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
    if (meta) meta.setAttribute('content', theme === 'light' ? lightMeta : darkMeta);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (err) {}
    }
    updateButton(theme);
    if (notify) {
      try {
        window.dispatchEvent(new CustomEvent('site-theme-change', { detail: { theme: theme } }));
      } catch (err) {}
    }
    return theme;
  }

  function syncSavedTheme() {
    var next = stored();
    if (next !== current()) apply(next, false, true);
  }

  function pickHeader() {
    var headers = document.querySelectorAll('.subbar, .py-topbar, .term-topbar, .api-topbar, .exam-topbar');
    for (var i = 0; i < headers.length; i++) {
      if (headers[i].getClientRects().length) return headers[i];
    }
    return null;
  }

  function placeToggle(btn) {
    if (!btn) return;
    var header = pickHeader();
    if (header) {
      var nav = header.querySelector('.nav-toggle');
      if (btn.parentNode !== header || (nav && btn.nextSibling !== nav)) {
        header.insertBefore(btn, nav || null);
      }
      btn.classList.add('is-inline');
      btn.classList.remove('is-fab');
    } else {
      if (btn.parentNode !== document.body) document.body.appendChild(btn);
      btn.classList.add('is-fab');
      btn.classList.remove('is-inline');
    }
  }

  function createToggle() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'site-theme-toggle';
    btn.innerHTML = '<span class="site-theme-icon" aria-hidden="true"></span><span class="site-theme-text"></span>';
    document.body.appendChild(btn);
    placeToggle(btn);
    return btn;
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* z283 · 主题切换从按钮位置向外扩散，和竞技场保持同一种空间感。
     不支持 View Transitions 或减少动画时直接切换，功能不受影响。 */
  function commit(theme, origin) {
    theme = normalize(theme);
    if (!document.startViewTransition || reducedMotion()) {
      apply(theme, true, true);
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
      transition = document.startViewTransition(function () { apply(theme, true, true); });
    } catch (err) {
      apply(theme, true, true);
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

  function bind() {
    if (embedded) {
      updateButton(current());
      return;
    }
    var btn = document.getElementById('themeToggle') || document.querySelector('.site-theme-toggle');
    if (!btn) btn = createToggle();
    placeToggle(btn);
    updateButton(current());
    if (btn.getAttribute('data-theme-bound') === '1') return;
    btn.setAttribute('data-theme-bound', '1');
    btn.addEventListener('click', function () {
      commit(current() === 'light' ? 'dark' : 'light', btn);
    });
  }

  apply(stored(), false, false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind, { once: true });
  } else {
    bind();
  }

  window.addEventListener('storage', function (event) {
    if (event.key === KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      apply(event.newValue, false, true);
    }
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) syncSavedTheme();
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) syncSavedTheme();
  });

  window.SiteTheme = {
    apply: function (theme) { return apply(theme, true, true); },
    toggle: function () { commit(current() === 'light' ? 'dark' : 'light', document.querySelector('.site-theme-toggle')); },
    place: function () {
      placeToggle(document.querySelector('.site-theme-toggle'));
      updateButton(current());
    },
    current: current,
    key: KEY
  };
})();
