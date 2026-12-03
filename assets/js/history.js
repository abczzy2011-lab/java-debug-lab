(function () {
  'use strict';
  const fallback = Array.isArray(window.ARENA_SEASONS) ? window.ARENA_SEASONS : [
    { id: 'aurora', index: 1, nameZh: '极光', nameEn: 'Aurora', active: true }
  ];
  const $ = (sel) => document.querySelector(sel);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');

  function seasonMarkup(s) {
    const active = !!s.active;
    return '<article class="season-card' + (active ? ' current' : '') + '">'
      + '<div class="season-num"><span>SEASON</span><b>' + esc(pad2(s.index || 1)) + '</b></div>'
      + '<div class="season-main"><h3>' + esc(s.nameZh || '极光') + '</h3>'
      + '<div class="season-en">' + esc(s.nameEn || 'Aurora') + '</div></div>'
      + '<div class="season-side"><span class="season-badge' + (active ? '' : ' archived') + '">' + (active ? '● CURRENT' : 'ARCHIVED') + '</span></div>'
      + '</article>';
  }

  function render(seasons) {
    const box = $('#histSeasonList');
    const count = $('#histSeasonCount');
    const current = $('#histCurrentCount');
    const active = seasons.filter((s) => s.active).length;
    if (count) count.textContent = pad2(seasons.length || 1);
    if (current) current.textContent = pad2(active || 1);
    if (!box) return;
    if (!seasons.length) {
      box.innerHTML = '<div class="season-empty">暂无赛季记录。当前赛季为 S1「极光」。</div>';
      return;
    }
    box.innerHTML = seasons.map(seasonMarkup).join('');
  }

  async function load() {
    let seasons = fallback;
    try {
      const base = String(window.ARENA_API_BASE || '').replace(/\/+$/, '');
      if (base) {
        const res = await fetch(base + '/api/seasons', { headers: { Accept: 'application/json' } });
        if (res.ok) {
          const payload = await res.json();
          if (Array.isArray(payload.seasons) && payload.seasons.length) seasons = payload.seasons;
        }
      }
    } catch (_) {}
    render(seasons);
  }

  render(fallback);
  load();
})();
