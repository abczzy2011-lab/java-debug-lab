(function () {
  'use strict';

  var cfg = null;
  var chapters = [];
  var allLessons = [];
  var total = 0;
  var PART_META = {};
  var STORE_KEY = '';
  var LAST_KEY = '';
  var completed = new Set();
  var toastTimer = 0;
  var currentId = '';
  var navOpen = false;
  var renderSeq = 0;

  function partOf(chapter) {
    if (chapter && chapter.part) return Number(chapter.part) || 1;
    return 1;
  }
  function chapterNo(chapter, index) {
    return String(chapter && chapter.number || String(index + 1).padStart(2, '0'));
  }
  function lessonWord() {
    return cfg && cfg.lessonUnit || '节';
  }
  function cleanGoal(goal) {
    return String(goal || '').replace(/[。；;.！!]+$/, '');
  }
  function chapterGoals(chapter) {
    return (chapter && chapter.goals && chapter.goals.length) ? chapter.goals.map(cleanGoal) : [];
  }
  function sourceLabel() {
    return cfg && cfg.defaultSource || '教材综合改写';
  }
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  // 课程页全局开了 scroll-behavior:smooth，深课时切换时平滑回顶会拖很久。
  // 需要瞬时回顶时临时关掉平滑，滚动完成再恢复。
  function scrollTopInstant() {
    var root = document.documentElement;
    var old = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    if (old) root.style.scrollBehavior = old;
    else root.style.removeProperty('scroll-behavior');
  }
  function scrollToYInstant(y) {
    var root = document.documentElement;
    var old = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    if (old) root.style.scrollBehavior = old;
    else root.style.removeProperty('scroll-behavior');
  }

  function precisionOf(chapter) {
    if (chapter && chapter.precision) return chapter.precision;
    if (!chapter) return null;
    var lessons = chapter.lessons || [];
    var rules = [];
    var errors = [];
    var code = '';
    var output = '';
    var lang = '';
    lessons.forEach(function (lesson) {
      (lesson.points || []).forEach(function (point) {
        if (rules.length < 4 && rules.indexOf(point) < 0) rules.push(point);
      });
      (lesson.sections || []).forEach(function (section) {
        if (!code && section.code) {
          code = section.code;
          output = section.output || '';
          lang = section.lang || '';
        }
        if (section.tip && errors.length < 4 && errors.indexOf(section.tip) < 0) errors.push(section.tip);
      });
    });
    if (!chapter.summary && !rules.length && !errors.length) return null;
    return {
      thesis: chapter.summary || '',
      goals: chapter.goals || [],
      rules: rules,
      errors: errors,
      code: code,
      output: output,
      lang: lang,
      boundary: chapter.source || (cfg && cfg.sourceNote) || ''
    };
  }

  function precisionText(p) {
    if (!p) return '';
    return [p.thesis || ''].concat(p.goals || [], p.rules || [], p.errors || [], [p.code || '', p.output || '', p.boundary || '']).join('');
  }

  function precisionHTML(chapter, open) {
    var p = precisionOf(chapter);
    if (!p) return '';
    var goals = (p.goals || []).map(function (item) { return '<li>' + inline(item) + '</li>'; }).join('');
    var rules = (p.rules || []).map(function (item) { return '<li>' + inline(item) + '</li>'; }).join('');
    var errors = (p.errors || []).map(function (item) { return '<li>' + inline(item) + '</li>'; }).join('');
    var code = p.code
      ? '<div class="cp-code"><pre><code>' + escapeHTML(p.code) + '</code></pre>' +
        (p.output ? '<div class="cp-out"><span>运行结果</span><pre>' + escapeHTML(p.output) + '</pre></div>' : '') + '</div>'
      : '';
    return '<details class="chapter-precision"' + (open ? ' open' : '') + '>' +
      '<summary><span>PRECISION</span><b>本章精度手册</b><i>术语 · 规则 · 排错</i></summary>' +
      '<div class="cp-body">' +
        (p.thesis ? '<p class="cp-thesis">' + inline(p.thesis) + '</p>' : '') +
        (goals ? '<div class="cp-block"><h4>学完必须能解释</h4><ol>' + goals + '</ol></div>' : '') +
        (rules ? '<div class="cp-block"><h4>精确规则</h4><ul>' + rules + '</ul></div>' : '') +
        code +
        (errors ? '<div class="cp-block cp-errors"><h4>常见失败</h4><ul>' + errors + '</ul></div>' : '') +
        (p.boundary ? '<p class="cp-boundary"><b>边界：</b>' + inline(p.boundary) + '</p>' : '') +
      '</div>' +
    '</details>';
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function loadJSON(key, fallback) {
    try {
      var value = JSON.parse(localStorage.getItem(key) || 'null');
      return value == null ? fallback : value;
    } catch (err) { return fallback; }
  }

  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function replaceBracketCode(text) {
    var out = '';
    var i = 0;
    while (i < text.length) {
      if (text.charAt(i) === '[' && text.charAt(i + 1) === '[') {
        var start = i + 2;
        var found = -1;
        for (var j = start; j < text.length - 1; j += 1) {
          if (text.charAt(j) !== ']' || text.charAt(j + 1) !== ']') continue;
          var balance = 0;
          var ok = true;
          for (var k = start; k < j; k += 1) {
            if (text.charAt(k) === '[') balance += 1;
            if (text.charAt(k) === ']') balance -= 1;
            if (balance < 0) { ok = false; break; }
          }
          if (ok && balance === 0) { found = j; break; }
        }
        if (found >= 0) {
          out += '<code>' + text.slice(start, found) + '</code>';
          i = found + 2;
          continue;
        }
      }
      out += text.charAt(i);
      i += 1;
    }
    return out;
  }

  function inline(value) {
    var text = escapeHTML(value);
    text = replaceBracketCode(text);
    text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return text;
  }

  function paragraphs(value) {
    return String(value == null ? '' : value)
      .split(/\n{2,}/)
      .map(function (part) { return part.trim(); })
      .filter(Boolean)
      .map(function (part) { return '<p>' + inline(part) + '</p>'; })
      .join('');
  }

  function displayTitle(lesson) {
    return String(lesson && lesson.title || '').replace(/^\d+\.\d+\s*/, '');
  }

  function lessonById(id) {
    for (var i = 0; i < chapters.length; i += 1) {
      var lessons = chapters[i].lessons || [];
      for (var j = 0; j < lessons.length; j += 1) {
        if (lessons[j].id === id) return { chapter: chapters[i], lesson: lessons[j], chapterIndex: i, lessonIndex: j };
      }
    }
    return null;
  }

  function firstLesson(chapter) {
    return (chapter.lessons && chapter.lessons[0]) ? chapter.lessons[0].id : '';
  }

  function nextLesson(id) {
    var at = allLessons.findIndex(function (lesson) { return lesson.id === id; });
    return at >= 0 && at < allLessons.length - 1 ? allLessons[at + 1].id : '';
  }

  function prevLesson(id) {
    var at = allLessons.findIndex(function (lesson) { return lesson.id === id; });
    return at > 0 ? allLessons[at - 1].id : '';
  }

  function chapterDone(chapter) {
    var lessons = chapter.lessons || [];
    return lessons.filter(function (lesson) { return completed.has(lesson.id); }).length;
  }

  function updateProgress() {
    var done = allLessons.filter(function (lesson) { return completed.has(lesson.id); }).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var top = $('#topProgress');
    var side = $('#sideCount');
    var bar = $('#sideBar');
    if (top) top.textContent = done + ' / ' + total;
    if (side) side.textContent = done + ' / ' + total + ' 已完成';
    if (bar) bar.style.width = pct + '%';
  }

  function alignSidebarActive() {
    var sidebar = $('#sidebar');
    var nav = $('#courseNav');
    if (!sidebar || !nav) return;
    var active = nav.querySelector('.les.active');
    if (!active) return;
    // 对齐到当前章节顶部，而不是把课时居中；否则顶上会露出半行上一章。
    var chapter = active.closest ? active.closest('.ch') : null;
    var target = chapter || active;
    var top = target.getBoundingClientRect().top - sidebar.getBoundingClientRect().top + sidebar.scrollTop;
    sidebar.scrollTop = Math.max(0, top - 8);
  }

  function renderNav() {
    var nav = $('#courseNav');
    if (!nav) return;
    var lastPart = 0;
    nav.innerHTML = chapters.map(function (chapter, index) {
      var done = chapterDone(chapter);
      var part = partOf(chapter);
      var prefix = '';
      if (part !== lastPart) {
        var meta = PART_META[part] || PART_META[1] || { title: '', note: '' };
        prefix = '<div class="part-label"><b>PART ' + String(part).padStart(2, '0') + '</b><span>' + escapeHTML(meta.title) + '</span></div>';
        lastPart = part;
      }
      var lessonTotal = (chapter.lessons || []).length;
      var pct = lessonTotal ? Math.round(done / lessonTotal * 100) : 0;
      var lessons = (chapter.lessons || []).map(function (lesson, lessonIndex) {
        var isDone = completed.has(lesson.id);
        var isActive = lesson.id === currentId;
        return '<a class="les' + (isDone ? ' done' : '') + (isActive ? ' active' : '') + '" href="#' + escapeHTML(lesson.id) + '"' +
          (isActive ? ' aria-current="page"' : '') + '>' +
          '<span class="num">' + escapeHTML(chapterNo(chapter, index)) + '.' + String(lessonIndex + 1) + '</span>' +
          '<span class="txt">' + escapeHTML(displayTitle(lesson)) + '</span>' +
          '<span class="ok" aria-label="已完成">✓</span></a>';
      }).join('');
      var chapterTotal = (chapter.lessons || []).length;
      var hasActive = (chapter.lessons || []).some(function (lesson) { return lesson.id === currentId; });
      var chapterDoneAll = chapterTotal > 0 && done === chapterTotal;
      return prefix + '<div class="ch' + (hasActive ? ' is-current' : '') + '">' +
        '<a class="ch-head" href="#' + escapeHTML(firstLesson(chapter)) + '"' + (hasActive ? ' aria-current="true"' : '') + '>' +
          '<span class="ch-no">' + escapeHTML(chapterNo(chapter, index)) + '</span>' +
          '<span class="ch-name">' + escapeHTML(chapter.title) + (chapterDoneAll ? '<em class="ch-done" aria-label="本章已完成">✓</em>' : '') + '<span>' + done + ' / ' + chapterTotal + ' ' + lessonWord() + '完成</span></span>' +
        '</a>' +
        '<i class="ch-bar" aria-hidden="true"><b style="width:' + pct + '%"></b></i>' +
        '<div class="lessons">' + lessons + '</div>' +
      '</div>';
    }).join('');
    alignSidebarActive();
  }

  function totalContentChars(list) {
    var total = 0;
    (list || []).forEach(function (chapter) {
      (chapter.lessons || []).forEach(function (lesson) {
        if (lesson.chars) { total += Number(lesson.chars) || 0; return; }
        (lesson.sections || []).forEach(function (section) {
          ['h', 'p', 'code', 'output', 'tip'].forEach(function (key) {
            if (section[key]) total += String(section[key]).length;
          });
        });
      });
      total += precisionText(precisionOf(chapter)).length;
    });
    return total;
  }

  function renderOverview() {
    renderSeq += 1;
    currentId = '';
    clearRail();
    var done = allLessons.filter(function (lesson) { return completed.has(lesson.id); }).length;
    var last = '';
    try { last = localStorage.getItem(LAST_KEY) || ''; } catch (err) {}
    var resume = lessonById(last) ? last : (allLessons.find(function (lesson) { return !completed.has(lesson.id); }) || {}).id;
    var resumeLesson = resume ? lessonById(resume) : null;
    var resumeTitle = resumeLesson ? displayTitle(resumeLesson.lesson) : '从第 1 ' + lessonWord() + '开始';
    var chars = totalContentChars(chapters);
    var parts = [];
    chapters.forEach(function (chapter, index) {
      var part = partOf(chapter);
      var group = parts.filter(function (item) { return item.part === part; })[0];
      if (!group) {
        group = { part: part, meta: PART_META[part] || PART_META[1] || { title: '', note: '' }, chapters: [] };
        parts.push(group);
      }
      group.chapters.push({ chapter: chapter, index: index });
    });
    var partSections = parts.map(function (group) {
      var cards = group.chapters.map(function (entry) {
        var chapter = entry.chapter, index = entry.index;
        var doneCount = chapterDone(chapter);
        var chapterTotal = (chapter.lessons || []).length;
        var chapterPct = chapterTotal ? Math.round(doneCount / chapterTotal * 100) : 0;
        var statusText = doneCount === chapterTotal && chapterTotal ? '已完成' : (doneCount > 0 ? '进行中' : '已上线');
        var statusClass = doneCount === chapterTotal && chapterTotal ? ' is-done' : (doneCount > 0 ? ' is-progress' : '');
        var lessons = (chapter.lessons || []).map(function (lesson, lessonIndex) {
          return '<span><b>' + escapeHTML(chapterNo(chapter, index)) + '.' + String(lessonIndex + 1) + '</b>' + escapeHTML(displayTitle(lesson)) + '</span>';
        }).join('');
        return '<a class="ch-card" href="#' + escapeHTML(firstLesson(chapter)) + '">' +
          '<div class="ch-card-top"><span class="ch-card-no">CHAPTER ' + escapeHTML(chapterNo(chapter, index)) + '</span>' +
            '<span class="ch-card-status' + statusClass + '">' + statusText + '</span></div>' +
          '<h3>' + escapeHTML(chapter.title) + '</h3>' +
          '<p>' + inline(chapter.summary) + '</p>' +
          '<div class="ch-card-list">' + lessons + '</div>' +
          '<div class="ch-card-foot"><span>' + doneCount + ' / ' + chapterTotal + ' ' + lessonWord() + '完成</span><span aria-hidden="true">→</span></div>' +
          '<i class="ch-card-bar" aria-hidden="true"><b style="width:' + chapterPct + '%"></b></i>' +
        '</a>';
      }).join('');
      var partHeading = '第' + ['一','二','三','四','五'][group.part - 1] + '篇' + (group.meta.title ? ' · ' + escapeHTML(group.meta.title) : '');
      return '<section class="part-block" id="part-' + group.part + '">' +
        '<div class="part-title"><div><div class="part-kicker">PART ' + String(group.part).padStart(2, '0') + '</div>' +
        '<h2>' + partHeading + '</h2></div>' +
        '<p>' + escapeHTML(group.meta.note) + '</p></div>' +
        '<div class="chapter-grid">' + cards + '</div>' +
      '</section>';
    }).join('');
    var outcomes = (cfg.outcomes || []).map(function (item) {
      return '<div class="outcome"><b>' + escapeHTML(item.title) + '</b><p>' + escapeHTML(item.desc) + '</p></div>';
    }).join('');

    $('#content').innerHTML = '<div class="panel"><div class="overview">' +
      '<section class="hero-box">' +
        '<div class="kicker">' + escapeHTML(cfg.kicker) + '</div>' +
        '<h1>' + (function(t){
          var html = escapeHTML(t);
          if(t === 'JavaScript 核心编程与浏览器实战') return 'JavaScript 核心<br class="hero-br">编程与浏览器实战';
          return html.replace(/编程与/g, '编程<br class="hero-br">与');
        })(cfg.overviewTitle) + '</h1>' +
        '<p class="sub">' + cfg.overviewSub + '</p>' +
        '<div class="hero-stats">' +
          '<span class="stat"><b>' + chapters.length + '</b> 章</span>' +
          '<span class="stat"><b>' + total + '</b> ' + lessonWord() + '</span>' +
          '<span class="stat"><b>' + parts.length + '</b> 篇</span>' +
          '<span class="stat"><b>' + Math.round(chars / 10000) + '</b> 万字<span class="stat-note"> · ' + escapeHTML(cfg.materialLabel || '教材') + '</span></span>' +
          '<span class="stat"><b>' + done + '</b> ' + lessonWord() + '已完成</span>' +
        '</div>' +
        '<div class="hero-actions">' +
          (resume ? '<a class="btn" href="#' + escapeHTML(resume) + '">继续学习 · ' + escapeHTML(resumeTitle) + ' <span aria-hidden="true">→</span></a>' : '') +
          '<a class="btn ghost" href="#' + escapeHTML(chapters[0] ? firstLesson(chapters[0]) : '') + '">从第 1 ' + lessonWord() + '开始</a>' +
          (cfg.apiHref ? '<a class="btn ghost" href="' + escapeHTML(cfg.apiHref) + '">' + escapeHTML(cfg.apiLabel || '查 API') + ' <span aria-hidden="true">→</span></a>' : '') +
        '</div>' +
        '<div class="outcomes">' + outcomes + '</div>' +
      '</section>' +
      '<div class="sec-title"><h2>' + (parts.length === 5 ? '五篇' : parts.length === 6 ? '六篇' : parts.length + ' 篇') + '课程目录</h2><span>' + chapters.length + ' CHAPTERS · ' + total + ' LESSONS</span></div>' +
      partSections +
      '<div class="reader-note">' + escapeHTML(cfg.routeNote) + '</div>' +
    '</div></div>';
    renderNav();
    var sidebar = $('#sidebar');
    if (sidebar) sidebar.scrollTop = 0;
    updateProgress();
    window.scrollTo(0, 0);
    document.title = cfg.overviewDocTitle || cfg.overviewTitle;
  }

  function renderSection(section, index) {
    var out = '<section class="section" aria-labelledby="sec-' + index + '">' +
      '<div class="section-no">SECTION ' + String(index + 1).padStart(2, '0') + '</div>' +
      '<h2 id="sec-' + index + '">' + inline(section.h) + '</h2>' +
      paragraphs(section.p);
    if (section.code) {
      out += '<div class="code-card">' +
        '<div class="code-head"><span>' + escapeHTML((section && section.lang) || cfg.languageLabel || 'code') + '<em class="code-lines"> · ' + String(section.code).replace(/\n+$/, '').split('\n').length + ' 行</em></span><button class="copy" type="button" data-copy="' + escapeHTML(encodeURIComponent(section.code)) + '" aria-label="复制这段代码">复制</button></div>' +
        '<pre><code>' + escapeHTML(section.code) + '</code></pre>' +
      '</div>';
    }
    if (section.output) {
      out += '<div class="output"><span>运行结果</span><pre>' + escapeHTML(section.output) + '</pre></div>';
    }
    if (section.tip) {
      out += '<div class="tip"><b>坑点 / 记住这一点：</b>' + inline(section.tip) + '</div>';
    }
    out += '</section>';
    return out;
  }

  /* 桌面长课时：右侧小节导轨，滚动时标出当前小节，点击直达。 */
  var railEl = null;
  var railIndex = -1;

  function clearRail() {
    if (railEl && railEl.parentNode) railEl.parentNode.removeChild(railEl);
    railEl = null;
    railIndex = -1;
    var toc = document.querySelectorAll('.lesson-toc [data-jump]');
    for (var i = 0; i < toc.length; i += 1) toc[i].classList.remove('is-current');
  }

  function syncRail(force) {
    if (!railEl) return;
    var dots = railEl.querySelectorAll('.rail-dot');
    if (!dots.length) return;
    var index = 0;
    var line = Math.min((window.innerHeight || 800) * 0.32, 280);
    for (var i = 0; i < dots.length; i += 1) {
      var sec = document.getElementById('sec-' + i);
      if (sec && sec.getBoundingClientRect().top <= line) index = i;
    }
    if (!force && index === railIndex) return;
    railIndex = index;
    for (var j = 0; j < dots.length; j += 1) {
      if (j === index) dots[j].classList.add('is-current');
      else dots[j].classList.remove('is-current');
    }
    var count = railEl.querySelector('.rail-count b');
    if (count) count.textContent = String(index + 1).padStart(2, '0');
    var tocPos = document.getElementById('tocPos');
    if (tocPos) tocPos.textContent = String(index + 1).padStart(2, '0');
    var toc = document.querySelectorAll('.lesson-toc [data-jump]');
    for (var k = 0; k < toc.length; k += 1) {
      toc[k].classList.toggle('is-current', Number(toc[k].getAttribute('data-jump')) === index);
    }
  }

  function buildRail(sections) {
    clearRail();
    if (!sections || sections.length <= 3) return;
    var rail = document.createElement('nav');
    rail.className = 'lesson-rail';
    rail.setAttribute('aria-label', '本课小节导航');
    var html = '<span class="rail-count" aria-hidden="true"><b>01</b><i>/</i><em>' + String(sections.length).padStart(2, '0') + '</em></span>';
    for (var i = 0; i < sections.length; i += 1) {
      var label = String(sections[i].h || '').replace(/<[^>]+>/g, '');
      html += '<button type="button" class="rail-dot" data-jump="' + i + '" aria-label="第 ' + (i + 1) + ' 节：' + escapeHTML(label) + '">' +
        '<i></i><span class="rail-tip"><b>' + String(i + 1).padStart(2, '0') + '</b>' + inline(sections[i].h) + '</span></button>';
    }
    rail.innerHTML = html;
    document.body.appendChild(rail);
    railEl = rail;
    syncRail(true);
  }

  async function renderLesson(id, opts) {
    opts = opts || {};
    var seq = ++renderSeq;
    var found = lessonById(id);
    if (!found) { renderOverview(); return; }
    clearRail();
    var chapter = found.chapter;
    var lesson = found.lesson;
    var chapterIndex = found.chapterIndex;
    var lessonIndex = found.lessonIndex;
    currentId = id;
    try { localStorage.setItem(LAST_KEY, id); } catch (err) {}

    if (!lesson.sections && cfg.loadLessonBody) {
      $('#content').innerHTML = '<div class="panel"><div class="reader">' +
        '<div class="breadcrumb"><a href="#overview">课程总览</a><i>/</i><span>' + escapeHTML(displayTitle(lesson)) + '</span></div>' +
        '<header class="lesson-head"><div class="lesson-eyebrow"><span>第 ' + String(chapterIndex + 1).padStart(2, '0') + ' 章</span><span>第 ' + String(lessonIndex + 1) + ' ' + lessonWord() + '</span></div>' +
        '<h1>' + escapeHTML(displayTitle(lesson)) + '</h1><p class="lesson-lead">' + inline(lesson.lead) + '</p></header>' +
        '<div class="empty">正在载入本' + lessonWord() + '正文…</div></div></div>';
      try {
        await cfg.loadLessonBody(lesson);
      } catch (err) {
        if (seq === renderSeq) {
          $('#content').innerHTML = '<div class="panel"><div class="reader"><div class="empty">本' + lessonWord() + '正文载入失败。请确认本地服务已启动，然后刷新重试。</div></div></div>';
        }
        return;
      }
      if (seq !== renderSeq || currentId !== id) return;
    }

    var sections = (lesson.sections || []).map(renderSection).join('');
    var points = (lesson.points || []).length
      ? '<div class="points">' + lesson.points.map(function (point, i) {
          return '<div class="point"><b>KEY ' + String(i + 1).padStart(2, '0') + '</b>' + inline(point) + '</div>';
        }).join('') + '</div>'
      : '';
    var brief = lessonIndex === 0
      ? '<aside class="chapter-brief"><h2>本章要解决什么</h2><p>' + inline(chapter.summary) +
        (chapterGoals(chapter).length ? ' <b>学完本章，你应该能：</b>' + inline(chapterGoals(chapter).join('；')) + '。' : '') + '</p></aside>'
      : '';
    var precision = precisionHTML(chapter, lessonIndex === 0);
    var prev = prevLesson(id);
    var next = nextLesson(id);
    var prevInfo = prev ? lessonById(prev) : null;
    var nextInfo = next ? lessonById(next) : null;
    var prevTitle = prevInfo ? ' title="上一' + lessonWord() + '：' + escapeHTML(displayTitle(prevInfo.lesson)) + '"' : '';
    var nextTitle = nextInfo ? ' title="下一' + lessonWord() + '：' + escapeHTML(displayTitle(nextInfo.lesson)) + '"' : '';
    var isDone = completed.has(id);
    var sectionCount = (lesson.sections || []).length || lesson.sectionsCount || 0;
    /* 字数只统计正文与要点，不含代码，给读者一个“这课有多长”的直觉 */
    var charCount = String(lesson.lead || '').length;
    (lesson.sections || []).forEach(function (sec) {
      charCount += String(sec.h || '').length + String(sec.p || '').length + String(sec.tip || '').length;
    });
    (lesson.points || []).forEach(function (point) { charCount += String(point).length; });
    var charLabel = charCount >= 300 ? String(Math.round(charCount / 100) * 100).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' 字' : '';
    var toc = (lesson.sections && lesson.sections.length > 3)
      ? '<details class="lesson-toc"><summary><span>本课目录</span><b class="toc-count"><span id="tocPos">01</span> / ' + sectionCount + ' 小节</b><i aria-hidden="true"></i></summary><ol>' +
        lesson.sections.map(function (item, i) {
          return '<li><button type="button" data-jump="' + i + '"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + inline(item.h) + '</span></button></li>';
        }).join('') + '</ol></details>'
      : '';

    $('#content').innerHTML = '<div class="panel"><div class="reader">' +
      '<div class="breadcrumb"><a href="#overview">课程总览</a><i>/</i><a href="#' + escapeHTML(firstLesson(chapter)) + '">' + escapeHTML(chapter.title) + '</a><i>/</i><span>' + escapeHTML(displayTitle(lesson)) + '</span></div>' +
      '<header class="lesson-head">' +
        '<div class="lesson-eyebrow"><span>第 ' + String(chapterIndex + 1).padStart(2, '0') + ' 章</span><span>第 ' + String(lessonIndex + 1) + ' ' + lessonWord() + '</span><span>' + escapeHTML(lesson.minutes || 25) + ' 分钟</span></div>' +
        '<h1>' + escapeHTML(displayTitle(lesson)) + '</h1>' +
        '<p class="lesson-lead">' + inline(lesson.lead) + '</p>' +
        '<div class="lesson-meta"><span>所属章节 <b>' + escapeHTML(chapter.title) + '</b></span><span>' + sectionCount + ' 个小节</span>' + (charLabel ? '<span>约 ' + charLabel + '</span>' : '') + '<span>可运行代码 · 来源：' + escapeHTML(lesson.source || sourceLabel()) + '</span></div>' +
      '</header>' +
      toc + brief + precision + sections + points +
      (lesson.practice ? '<div class="practice"><h2>本节练习 / 动手检查</h2><p>' + inline(lesson.practice) + '</p></div>' : '') +
      (lesson.source ? '<div class="source"><b>取材与改写：</b>' + escapeHTML(lesson.source) + '。' + escapeHTML(cfg.sourceNote || '正文为课程改写，不逐字复制原书段落。') + '</div>' : '') +
      (cfg.extraLessonHtml ? cfg.extraLessonHtml(lesson, chapter) : '') +
      '<footer class="lesson-foot">' +
        '<div class="foot-links">' +
          '<a class="foot-btn" href="#overview"><span aria-hidden="true">←</span> 总览</a>' +
          '<a class="foot-btn" ' + (prev ? 'href="#' + escapeHTML(prev) + '"' + prevTitle : 'aria-disabled="true"') + '><span aria-hidden="true">←</span> 上一' + lessonWord() + '</a>' +
          '<a class="foot-btn" id="nextLesson" ' + (next ? 'href="#' + escapeHTML(next) + '"' + nextTitle : 'aria-disabled="true"') + '>下一' + lessonWord() + ' <span aria-hidden="true">→</span></a>' +
          '<span class="foot-hint" aria-hidden="true">键盘 <kbd>←</kbd><kbd>→</kbd> 切换</span>' +
        '</div>' +
        '<button class="done-btn' + (isDone ? ' is-done' : '') + '" type="button" id="markDone" ' + (isDone ? 'disabled' : '') + '>' +
          (isDone ? '✓ 本' + lessonWord() + '已完成' : '标记本' + lessonWord() + '完成') +
        '</button>' +
      '</footer>' +
      '<div class="reader-note">读完一' + lessonWord() + '再标记完成；进度只保存在本机浏览器，不上传服务器。' + (total ? ' 当前共 ' + total + ' ' + lessonWord() + '。' : '') + '</div>' +
    '</div></div>';

    markCodeOverflow();
    buildRail(lesson.sections || []);
    var doneBtn = $('#markDone');
    if (doneBtn && !isDone) {
      doneBtn.addEventListener('click', function () {
        var keep = window.pageYOffset || document.documentElement.scrollTop || 0;
        completed.add(id);
        saveJSON(STORE_KEY, Array.from(completed));
        showToast('已完成：' + displayTitle(lesson));
        renderLesson(id, { keepScroll: keep, focusDone: true });
      });
    }

    renderNav();
    updateProgress();
    document.title = displayTitle(lesson) + ' · ' + (cfg.lessonDocSuffix || cfg.overviewTitle);
    if (typeof opts.keepScroll === 'number') {
      scrollToYInstant(opts.keepScroll);
      if (opts.focusDone) {
        var focusTarget = document.getElementById('nextLesson');
        if (!focusTarget || !focusTarget.getAttribute('href')) {
          focusTarget = document.querySelector('.foot-links a[href="#overview"]');
        }
        if (!focusTarget) focusTarget = $('#markDone');
        if (focusTarget) { try { focusTarget.focus({ preventScroll: true }); } catch (err) {} }
      }
    } else {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (!reducedMotion() && y > 0 && y < 720) window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      else scrollTopInstant();
    }
  }

  function markCodeOverflow() {
    if (!window.__fxCodeFadeResize) {
      window.__fxCodeFadeResize = 1;
      window.addEventListener('resize', function () { markCodeOverflow(); }, { passive: true });
    }
    var cards = Array.prototype.slice.call(document.querySelectorAll('.code-card'));
    cards.forEach(function (card) {
      var pre = card.querySelector('pre');
      if (!pre) return;
      function sync() {
        var more = pre.scrollWidth - pre.clientWidth - pre.scrollLeft > 2;
        card.classList.toggle('is-scrollable', more);
      }
      if (!pre.dataset.fxCodeFade) {
        pre.dataset.fxCodeFade = '1';
        pre.addEventListener('scroll', sync, { passive: true });
      }
      sync();
    });
  }

  function showToast(message) {
    var toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 1900);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', 'readonly');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); resolve(); } catch (err) { reject(err); }
      document.body.removeChild(area);
    });
  }

  function setNav(open) {
    navOpen = open;
    var sidebar = $('#sidebar');
    var scrim = $('#scrim');
    var toggle = $('#navToggle');
    if (!sidebar || !scrim || !toggle) return;
    sidebar.classList.toggle('open', open);
    scrim.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      var active = sidebar.querySelector('.les.active') || sidebar.querySelector('.ch-head');
      if (active) {
        active.focus({ preventScroll: true });
        alignSidebarActive();
      }
    } else {
      toggle.focus({ preventScroll: true });
    }
  }

  function route() {
    var id = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (!id || id === 'overview') { renderOverview(); return; }
    if (lessonById(id)) { renderLesson(id); return; }
    renderOverview();
  }

  function init() {
    if (!chapters.length) {
      $('#content').innerHTML = '<div class="panel"><div class="empty">' + escapeHTML(cfg.emptyMessage || '课程数据未载入。') + '</div></div>';
      return;
    }
    renderOverview();
    route();
    window.addEventListener('hashchange', function () {
      if (navOpen) setNav(false);
      route();
    });
    var toggle = $('#navToggle');
    if (toggle) toggle.addEventListener('click', function () { setNav(!navOpen); });
    var scrim = $('#scrim');
    if (scrim) scrim.addEventListener('click', function () { setNav(false); });
    var railRaf = 0;
    window.addEventListener('scroll', function () {
      if (!railEl || railRaf) return;
      railRaf = window.requestAnimationFrame(function () { railRaf = 0; syncRail(false); });
    }, { passive: true });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navOpen) { setNav(false); return; }
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (navOpen || !currentId) return;
      var node = event.target;
      var tag = (node && node.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (node && node.isContentEditable)) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      var targetId = event.key === 'ArrowLeft' ? prevLesson(currentId) : nextLesson(currentId);
      if (!targetId) return;
      event.preventDefault();
      location.hash = targetId;
    });
    // 课时目录：按钮直达小节，不走 hash，避免和课时路由冲突。
    // 远距离平滑滚动要 1 秒左右，起点的闪烁用户看不到，落点再补一次。
    var pulseToken = 0, pulseTimer = 0;
    function pulseSection(el, token) {
      if (token !== pulseToken) return;
      el.classList.remove('is-flash');
      void el.offsetWidth;
      el.classList.add('is-flash');
      window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(function () {
        if (token === pulseToken) el.classList.remove('is-flash');
      }, 1200);
    }
    document.addEventListener('click', function (event) {
      var jump = event.target && event.target.closest ? event.target.closest('[data-jump]') : null;
      if (!jump) return;
      var idx = parseInt(jump.getAttribute('data-jump'), 10);
      var target = document.getElementById('sec-' + idx);
      if (!target) return;
      var top = target.getBoundingClientRect().top + (window.pageYOffset || 0) - 74;
      if (reducedMotion()) scrollToYInstant(Math.max(0, top));
      else window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
      pulseToken += 1;
      var token = pulseToken;
      pulseSection(target, token);
      var retried = false;
      var again = function () {
        if (retried) return;
        retried = true;
        pulseSection(target, token);
      };
      if (!reducedMotion() && 'onscrollend' in window) window.addEventListener('scrollend', again, { once: true });
      window.setTimeout(again, 950);
      var details = jump.closest('details');
      if (details && window.innerWidth <= 760) details.open = false;
    });
    document.addEventListener('click', function (event) {
      var copy = event.target.closest('[data-copy]');
      if (!copy) return;
      var text = decodeURIComponent(copy.getAttribute('data-copy') || '');
      copyText(text).then(function () {
        copy.classList.add('ok');
        copy.textContent = '✓ 已复制';
        showToast('代码已复制到剪贴板');
        window.setTimeout(function () { copy.classList.remove('ok'); copy.textContent = '复制'; }, 1600);
      }).catch(function () {
        showToast('复制失败，请手动选择代码');
      });
    });
    document.addEventListener('click', function (event) {
      var link = event.target.closest('.les, .ch-head');
      if (link && navOpen) setNav(false);
    });
  }

  function start(config) {
    cfg = config || {};
    chapters = (cfg.chapters || []).slice();
    allLessons = [];
    chapters.forEach(function (ch) {
      (ch.lessons || []).forEach(function (lesson) { allLessons.push(lesson); });
    });
    total = allLessons.length;
    PART_META = cfg.partMeta || {};
    STORE_KEY = cfg.storageKey || 'courseReader.progress.v1';
    LAST_KEY = cfg.lastKey || 'courseReader.lastLesson.v1';
    completed = new Set(loadJSON(STORE_KEY, []));
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
      init();
    }
  }

  window.CourseReader = { start: start };
})();
