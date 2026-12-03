(function () {
  'use strict';
  const data = window.ARENA_HISTORY || { versions: [], versionCount: 0, totalCommits: 0, startVersion: 73, endVersion: 197, generatedAt: '' };
  const versions = Array.isArray(data.versions) ? data.versions.slice().sort((a, b) => b.number - a.number) : [];
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const fmtDate = (d) => String(d || '').replace(/-/g, '.');
  const catClass = { '竞技场': 'arena', '学习页': 'learn', 'Javis': 'javis', '站点': '' };
  const state = { filter: 'all', query: '' };

  function updateStats() {
    const total = Number(data.versionCount || versions.length) || versions.length;
    const commits = Number(data.totalCommits) || 0;
    const vc = $('#histVersionCount'); if (vc) vc.textContent = String(total);
    const cc = $('#histCommitCount'); if (cc) cc.textContent = String(commits);
    const updated = $('#histUpdated');
    if (updated) updated.textContent = data.generatedAt || '2026-12-04';
    const range = $('.archive-sub');
    if (range && data.startVersion && data.endVersion) {
      range.innerHTML = '从 <b>z' + esc(data.startVersion) + '</b> 到 <b>z' + esc(data.endVersion) + '</b>，收录仓库内全部可追溯的版本节点。每一个版本都保留日期、更新摘要和对应提交，方便回到任何一次改动。';
    }
  }

  function versionMarkup(v) {
    const cls = catClass[v.category] || '';
    const title = String(v.title || '').replace(/^[a-z]/, (c) => c.toUpperCase());
    return '<article class="version-row' + (v.current ? ' current' : '') + '">'
      + '<div class="version-node"><b>' + esc(v.version) + '</b><small>' + esc(v.season || 'EARLY') + '</small></div>'
      + '<div class="version-body">'
      + '<div class="version-top">'
      + '<span class="version-date">' + esc(fmtDate(v.date)) + '</span>'
      + '<span class="version-cat ' + cls + '">' + esc(v.category) + '</span>'
      + (v.season ? '<span class="version-season">' + esc(v.season) + ' · SEASON</span>' : '')
      + (v.current ? '<span class="version-current">CURRENT</span>' : '')
      + '</div>'
      + '<h3>' + esc(title) + '</h3>'
      + '<div class="version-foot"><span class="commit">' + esc(v.short) + '</span>'
      + '<a href="' + esc(v.url) + '" target="_blank" rel="noopener">查看提交 ↗</a></div>'
      + '</div></article>';
  }

  function visibleVersions() {
    const q = state.query.trim().toLowerCase();
    return versions.filter((v) => {
      if (state.filter !== 'all' && v.category !== state.filter) return false;
      if (!q) return true;
      return (v.version + ' ' + v.title + ' ' + v.date + ' ' + v.category + ' ' + (v.season || '')).toLowerCase().includes(q);
    });
  }

  function renderVersions() {
    const list = $('#histVersionList');
    const empty = $('#histEmpty');
    const label = $('#histResultLabel');
    if (!list) return;
    const rows = visibleVersions();
    list.innerHTML = rows.map(versionMarkup).join('');
    if (empty) empty.classList.toggle('hidden', rows.length > 0);
    if (label) label.textContent = '显示 ' + rows.length + ' / ' + versions.length + ' 个版本';
    const total = versions.length;
    $$('#histFilters .archive-chip').forEach((btn) => {
      const f = btn.dataset.filter || 'all';
      const count = f === 'all' ? total : versions.filter((v) => v.category === f).length;
      let small = btn.querySelector('small');
      if (!small) { small = document.createElement('small'); btn.appendChild(small); }
      small.textContent = String(count);
    });
  }

  async function loadSeasons() {
    const box = $('#histSeasonList');
    const fallback = Array.isArray(window.ARENA_HISTORY_SEASONS) ? window.ARENA_HISTORY_SEASONS : [];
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
    const current = seasons.find((s) => s.active) || seasons[0];
    const count = $('#histSeasonCount'); if (count) count.textContent = pad2(seasons.length || 1);
    if (!box) return;
    if (!seasons.length) {
      box.innerHTML = '<div class="season-empty">暂无赛季记录。当前赛季为 S1「极光」。</div>';
      return;
    }
    box.innerHTML = seasons.map((s) => {
      const active = !!s.active || (current && s.id === current.id);
      const start = s.startsAt || s.starts_at || 0;
      const end = s.endsAt || s.ends_at || 0;
      const range = (start ? fmtDate(new Date(Number(start)).toISOString().slice(0, 10)) : '—')
        + ' — ' + (end ? fmtDate(new Date(Number(end)).toISOString().slice(0, 10)) : '进行中');
      return '<article class="season-card' + (active ? ' current' : '') + '">'
        + '<div class="season-num"><span>SEASON</span><b>' + esc(pad2(s.index || 1)) + '</b></div>'
        + '<div class="season-main"><h3>' + esc(s.nameZh || s.name_zh || '极光') + '</h3>'
        + '<div class="season-en">' + esc(s.nameEn || s.name_en || 'AURORA') + '</div>'
        + '<p>' + esc(range) + ' · ' + (active ? '当前赛季，榜单与积分正在记录' : '已归档赛季，保留最终榜单') + '</p></div>'
        + '<div class="season-side"><span class="season-badge">' + (active ? '● CURRENT' : 'ARCHIVED') + '</span><small>S' + esc(s.index || 1) + ' · SEASON</small></div>'
        + '</article>';
    }).join('');
  }

  function bind() {
    const search = $('#histSearch');
    if (search) search.addEventListener('input', () => { state.query = search.value; renderVersions(); });
    const filters = $('#histFilters');
    if (filters) filters.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.archive-chip');
      if (!btn) return;
      state.filter = btn.dataset.filter || 'all';
      $$('#histFilters .archive-chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderVersions();
    });
    const reset = $('#histReset');
    if (reset) reset.addEventListener('click', () => {
      state.filter = 'all'; state.query = '';
      if (search) search.value = '';
      $$('#histFilters .archive-chip').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      renderVersions();
    });
  }

  updateStats();
  bind();
  renderVersions();
  loadSeasons();
})();
