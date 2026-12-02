/* ============================================================
   z95 · 全站光影与滚动节奏（z133 体验打磨版）
   - 首页 / 学科入口 / 课程目录 / 终端 / 考试页的轻量入场
   - IntersectionObserver 滚动揭示，动画完即清理类，恢复原有 hover
   - 桌面精细指针下的卡片微倾
   - 顶部阅读进度条
   - z133：指针柔光与环形高亮、回到顶部、跳到主要内容
   只使用 transform / opacity；减少动画时不挂载。
   ============================================================ */
(function(){
  'use strict';
  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var motionOn = false;
  var observer = null;
  var introEls = [];
  var revealEls = [];
  var tiltEls = [];
  var raf = 0;
  var glassPending = null;
  var tiltPending = null;
  var tiltRaf = 0;

  function slice(list){ return Array.prototype.slice.call(list); }
  function canMove(){ return !(reduceQuery && reduceQuery.matches); }

  // rAF 在后台/被节流的窗口里可能不执行；所有仅用于“开始动画”的首帧
  // 都用这个兜底，避免 Hero 一直停在 opacity:0。
  function nextFrame(fn){
    var called = false, frame = 0;
    function run(){
      if(called) return;
      called = true;
      if(frame) window.cancelAnimationFrame(frame);
      fn();
    }
    frame = window.requestAnimationFrame(run);
    window.setTimeout(run, 120);
  }

  function boot(){
    addSkipLink();
    addProgress();
    addBackTop();
    initCursor();
    try { initMotion(); } catch (err) { root.classList.remove('fx-motion'); }
    bindEnvironment();
    bindPointer();
    initQuickNav();
    initClickables();
    initEgg();
  }

  /* z153 · 让所有“看起来能点”的卡片都能用键盘到达。
     首页学科卡、学习中心科目卡、课程课节、术语条目等是脚本生成的
     div + onclick；这里统一补 role / tabindex / Enter / Space，
     不改视觉，也不碰原生 button / a，避免破坏现有语义。 */
  function initClickables(){
    if(window.__fxClickableInit) return;
    window.__fxClickableInit = true;
    var seen = window.WeakSet ? new WeakSet() : null;
    var pending = [];
    var scheduled = false;

    function mark(el){
      if(!el || el.nodeType !== 1) return;
      if(seen && seen.has(el)) return;
      if(el.hasAttribute('data-fx-kbd')) return;
      if(!el.hasAttribute('onclick')) return;
      if(/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY|LABEL)$/.test(el.tagName)) return;
      if(el.getAttribute('aria-hidden') === 'true') return;
      if(el.querySelector('button,a[href],input,select,textarea')) return;
      var name = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.textContent || '').trim();
      if(!name) return;
      var code = el.getAttribute('onclick') || '';
      var isLink = /location\.(href|assign|replace)|window\.open/.test(code);
      var role = isLink ? 'link' : 'button';
      el.setAttribute('data-fx-kbd', role);
      if(!el.hasAttribute('role')) el.setAttribute('role', role);
      if(!el.hasAttribute('tabindex')) el.tabIndex = 0;
      var short = el.querySelector('.subject-name,.sc-name,.di-n,.tg-n');
      if(short && short.textContent.trim() && !el.hasAttribute('aria-label')){
        el.setAttribute('aria-label', short.textContent.trim());
      }
      el.addEventListener('keydown', function(event){
        if(event.key === 'Enter' || (event.key === ' ' && role === 'button')){
          event.preventDefault();
          el.click();
        }
      });
      if(seen) seen.add(el);
    }

    /* 术语词典一次渲染两千多条，全部给 tabindex=0 会让 Tab 键
       在弹层里走几千次。这里对超长列表改成 roving tabindex：
       整组只占一个 Tab 位，进入后用 ↑↓ / Home / End 移动。 */
    function applyRoving(){
      var groups = [];
      var parentIndex = [];
      slice(document.querySelectorAll('[data-fx-kbd]')).forEach(function(el){
        var parent = el.parentElement;
        if(!parent) return;
        var at = parentIndex.indexOf(parent);
        if(at < 0){
          at = groups.length;
          parentIndex.push(parent);
          groups.push({ parent: parent });
        }
        if(!groups[at].items) groups[at].items = [];
        groups[at].items.push(el);
      });
      groups.forEach(function(group){
        var parent = group.parent;
        var roving = parent.hasAttribute('data-fx-roving');
        if(group.items.length < 80 && !roving) return;
        function items(){
          return slice(parent.querySelectorAll('[data-fx-kbd]')).filter(function(el){
            return el.offsetParent !== null;
          });
        }
        if(!parent.hasAttribute('data-fx-roving')){
          parent.setAttribute('data-fx-roving', '1');
          parent.addEventListener('focusin', function(event){
            var item = event.target.closest ? event.target.closest('[data-fx-kbd]') : null;
            if(!item || item.parentElement !== parent) return;
            items().forEach(function(el){ el.tabIndex = -1; });
            item.tabIndex = 0;
          });
          parent.addEventListener('keydown', function(event){
            if(['ArrowDown','ArrowUp','Home','End'].indexOf(event.key) < 0) return;
            var list = items();
            if(!list.length) return;
            var current = list.indexOf(document.activeElement);
            if(current < 0) current = 0;
            var next = current;
            if(event.key === 'ArrowDown') next = Math.min(list.length - 1, current + 1);
            else if(event.key === 'ArrowUp') next = Math.max(0, current - 1);
            else if(event.key === 'Home') next = 0;
            else if(event.key === 'End') next = list.length - 1;
            if(next !== current){
              event.preventDefault();
              list[next].focus();
            }
          });
        }
        var first = true;
        group.items.forEach(function(el){
          if(first && el.offsetParent !== null){ el.tabIndex = 0; first = false; }
          else el.tabIndex = -1;
        });
      });
    }

    function scan(node){
      if(!node || node.nodeType !== 1) return;
      mark(node);
      if(node.querySelectorAll){
        slice(node.querySelectorAll('[onclick]')).forEach(mark);
      }
    }

    function flush(){
      scheduled = false;
      var batch = pending;
      pending = [];
      batch.forEach(scan);
      applyRoving();
    }

    function queue(node){
      pending.push(node);
      if(!scheduled){
        scheduled = true;
        window.requestAnimationFrame(flush);
      }
    }

    scan(document.body);
    applyRoving();
    if(!window.MutationObserver) return;
    new MutationObserver(function(mutations){
      for(var i = 0; i < mutations.length; i++){
        var added = mutations[i].addedNodes;
        for(var j = 0; j < added.length; j++){
          if(added[j].nodeType === 1) queue(added[j]);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* z136 · 彩蛋：控制台留一句提示，在页面里（不在输入框）敲 javis，
     会散出一把金色代码碎片，并弹一句 Javis 的话。减少动画时只留提示。 */
  var eggSeenKey = 'javaLabEggSeen';
  var eggToastTimer = 0;

  function eggToast(message, variant){
    var toast = document.getElementById('fxEggToast');
    if(!toast){
      toast = document.createElement('div');
      toast.id = 'fxEggToast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.className = 'fx-egg-toast' + (variant ? ' ' + variant : '');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(eggToastTimer);
    eggToastTimer = window.setTimeout(function(){ toast.classList.remove('show'); }, 3600);
  }

  function eggBurst(){
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce || !window.Element || !Element.prototype.animate) return;
    var glyphs = ['{', '}', '</>', ';', '#', '(', ')', '<', '>', '=>'];
    var colors = ['rgba(200,169,118,.95)', 'rgba(153,246,228,.85)', 'rgba(232,201,146,.95)'];
    for(var i = 0; i < 34; i += 1){
      var bit = document.createElement('i');
      var glyph = i % 3 === 0;
      bit.className = 'fx-egg-bit' + (glyph ? ' is-glyph' : '');
      if(glyph){ bit.textContent = glyphs[i % glyphs.length]; }
      else {
        var size = 3.5 + Math.random() * 4;
        bit.style.width = size + 'px';
        bit.style.height = size + 'px';
        bit.style.background = colors[i % colors.length];
      }
      bit.style.left = (46 + Math.random() * 8) + '%';
      bit.style.top = (66 + Math.random() * 6) + '%';
      document.body.appendChild(bit);
      flyBit(bit, i);
    }
  }

  function flyBit(bit, seed){
    var angle = (-172 + Math.random() * 164) * Math.PI / 180;
    var dist = 120 + Math.random() * 210;
    var dx = Math.cos(angle) * dist;
    var dy = Math.sin(angle) * dist;
    var spin = Math.round(Math.random() * 220 - 110);
    var anim;
    try {
      anim = bit.animate([
        { transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 },
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: 0.16 },
        { transform: 'translate(calc(-50% + ' + dx.toFixed(0) + 'px),calc(-50% + ' + dy.toFixed(0) + 'px)) scale(.25) rotate(' + spin + 'deg)', opacity: 0 }
      ], { duration: 1000 + Math.random() * 700, easing: 'cubic-bezier(.16,.84,.28,1)' });
    } catch(err) {
      if(bit.parentNode) bit.parentNode.removeChild(bit);
      return;
    }
    anim.onfinish = function(){ if(bit.parentNode) bit.parentNode.removeChild(bit); };
    anim.oncancel = anim.onfinish;
    if(seed % 5 === 0){
      /* 兜底：动画被浏览器暂停或页面切走时也要收干净 */
      window.setTimeout(function(){ if(bit.parentNode) bit.parentNode.removeChild(bit); }, 2600);
    }
  }

  function fireEgg(){
    var again = false;
    try { again = window.localStorage.getItem(eggSeenKey) === '1'; window.localStorage.setItem(eggSeenKey, '1'); } catch(err) {}
    eggBurst();
    eggToast(again
      ? '彩蛋 · 又见面了。Javis 说：这次别停在第三课。'
      : '彩蛋 · 你找到了 Javis。它只重复一句：别只收藏，去把这一课跑一遍。');
  }

  /* 代码雨：从视口顶部落下，给 Konami 用。 */
  function rainBit(bit, seed){
    var drift = Math.round(Math.random() * 140 - 70);
    var spin = Math.round(Math.random() * 460 - 230);
    var delay = Math.round(Math.random() * 420);
    var dur = 1800 + Math.round(Math.random() * 1200);
    var anim;
    try {
      anim = bit.animate([
        { transform: 'translate(-50%,0) rotate(0deg)', opacity: 0 },
        { opacity: .86, offset: .12 },
        { transform: 'translate(calc(-50% + ' + drift + 'px),108vh) rotate(' + spin + 'deg)', opacity: 0 }
      ], { duration: dur, delay: delay, easing: 'linear', fill: 'both' });
    } catch(err) {
      if(bit.parentNode) bit.parentNode.removeChild(bit);
      return;
    }
    anim.onfinish = function(){ if(bit.parentNode) bit.parentNode.removeChild(bit); };
    anim.oncancel = anim.onfinish;
    if(seed % 6 === 0){
      window.setTimeout(function(){ if(bit.parentNode) bit.parentNode.removeChild(bit); }, dur + delay + 700);
    }
  }

  function glyphRain(count){
    if(!canMove() || !window.Element || !Element.prototype.animate) return;
    var glyphs = ['{', '}', '</>', ';', '#', '()', '=>', '01', '[]'];
    for(var i = 0; i < count; i += 1){
      var bit = document.createElement('i');
      var glyph = i % 2 === 0;
      bit.className = 'fx-egg-bit is-rain' + (glyph ? ' is-glyph' : '');
      if(glyph){ bit.textContent = glyphs[i % glyphs.length]; }
      else {
        var size = 2.5 + Math.random() * 3;
        bit.style.width = size + 'px';
        bit.style.height = size + 'px';
        bit.style.background = i % 4 === 0 ? 'rgba(153,246,228,.8)' : 'rgba(200,169,118,.9)';
      }
      bit.style.left = (Math.random() * 96 + 2) + '%';
      bit.style.top = '-3vh';
      document.body.appendChild(bit);
      rainBit(bit, i);
    }
  }

  function konamiEgg(){
    eggToast('↑↑↓↓←→←→BA · 30 条命不发了，618 课管够。', 'is-konami');
    glyphRain(72);
  }

  var debugBadge = null;
  function debugEgg(){
    var on = document.documentElement.classList.toggle('fx-debug');
    if(on){
      if(!debugBadge){
        debugBadge = document.createElement('div');
        debugBadge.id = 'fxDebugBadge';
        debugBadge.className = 'fx-debug-badge';
        debugBadge.setAttribute('aria-hidden', 'true');
        debugBadge.textContent = 'DEBUG · 布局检查';
      }
      document.body.appendChild(debugBadge);
      eggToast('调试视图：所有盒子现形。再敲一次 debug 关掉。', 'is-debug');
    } else {
      if(debugBadge && debugBadge.parentNode) debugBadge.parentNode.removeChild(debugBadge);
      eggToast('调试视图已关，页面回到干净状态。', 'is-debug');
    }
  }

  var buildFlashTimer = 0;
  function buildEgg(){
    eggToast('BUILD SUCCESSFUL · 0.42s · 618 课已编译', 'is-build');
    document.body.classList.add('fx-build-ok');
    window.clearTimeout(buildFlashTimer);
    buildFlashTimer = window.setTimeout(function(){ document.body.classList.remove('fx-build-ok'); }, 2200);
    if(canMove()){
      var flash = document.createElement('div');
      flash.className = 'fx-build-flash';
      flash.setAttribute('aria-hidden', 'true');
      document.body.appendChild(flash);
      window.setTimeout(function(){ if(flash.parentNode) flash.parentNode.removeChild(flash); }, 1500);
    }
  }

  function initEgg(){
    if(window.self !== window.top) return;
    try {
      if(window.console && console.log){
        console.log('%cJAVA DEBUG LAB', 'font:800 22px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#C8A976;text-shadow:0 0 18px rgba(200,169,118,.35)');
        console.log('%c618 课都在这里。彩蛋：不在输入框里，敲 javis、debug、mvn，或者试试 ↑↑↓↓←→←→BA。', 'color:#8FA6A0;font-size:12px;letter-spacing:.02em');
      }
    } catch(err) {}
    var buffer = '';
    var last = 0;
    var seq = [];
    var konami = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
    function tailMatches(count){
      if(seq.length < count) return false;
      for(var i = 0; i < count; i += 1){
        if(seq[seq.length - count + i] !== konami[i]) return false;
      }
      return true;
    }
    /* 捕获阶段监听：课程页用 ←/→ 翻课，Konami 的左/右必须在这里截住，
       否则会把当前课时切走。只在序列确实对得上时拦截，不影响正常翻课。 */
    window.addEventListener('keydown', function(event){
      if(event.metaKey || event.ctrlKey || event.altKey) return;
      var node = event.target;
      var tag = (node && node.tagName || '').toLowerCase();
      if(tag === 'input' || tag === 'textarea' || tag === 'select' || (node && node.isContentEditable)) return;
      var key = event.key || '';
      if(!key) return;
      var lower = key.toLowerCase();
      seq.push(lower);
      if(seq.length > konami.length) seq.shift();
      if((lower === 'arrowleft' && (tailMatches(5) || tailMatches(7))) ||
         (lower === 'arrowright' && (tailMatches(6) || tailMatches(8)))){
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      if(seq.length === konami.length && tailMatches(konami.length)){
        seq = [];
        konamiEgg();
        return;
      }
      if(key.length !== 1) return;
      var now = Date.now();
      if(now - last > 1600) buffer = '';
      last = now;
      buffer = (buffer + lower).slice(-12);
      var hit = buffer.match(/(javis|debug|mvn)$/);
      if(hit){
        buffer = '';
        if(hit[1] === 'javis') fireEgg();
        else if(hit[1] === 'debug') debugEgg();
        else buildEgg();
      }
    }, true);
  }

  function addProgress(){
    if(!document.body) return;
    var bar = document.createElement('div');
    bar.className = 'fx-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var barRaf = 0;
    function update(){
      barRaf = 0;
      var body = document.body;
      var max = Math.max(0, (body.scrollHeight || 0) - (window.innerHeight || 0));
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var ratio = max > 140 ? Math.min(1, Math.max(0, y / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      bar.classList.toggle('fx-on', max > 140);
    }
    function schedule(){
      if(!barRaf) barRaf = window.requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('load', schedule, { once: true });
    update();
  }

  /* z133 · 跳到主要内容：键盘用户按 Tab 的第一个落点，平时不占布局。 */
  function addSkipLink(){
    if(window.self !== window.top) return;
    if(!document.body || document.getElementById('fxSkip')) return;
    var main = document.querySelector('main, [role="main"], #content, #subject, .hub, .entry-shell');
    if(!main) return;
    if(!main.id) main.id = 'fxMain';
    var link = document.createElement('a');
    link.id = 'fxSkip';
    link.className = 'fx-skip';
    link.href = '#' + main.id;
    link.textContent = '跳到主要内容';
    link.addEventListener('click', function(event){
      /* 不真的改 hash：课程页把 hash 当作课时号，跳过去会把当前课时冲掉 */
      event.preventDefault();
      if(!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var y = Math.max(0, Math.round(main.getBoundingClientRect().top + window.pageYOffset - 74));
      try { window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } catch (err) { window.scrollTo(0, y); }
      try { main.focus({ preventScroll: true }); } catch (err) {}
    });
    document.body.insertBefore(link, document.body.firstChild);
  }

  /* z133 · 回到顶部：长文与深色页面里的固定出口。
     有 Javis 悬浮球的页面自动上移，避免叠在一起。 */
  function addBackTop(){
    if(window.self !== window.top) return;
    if(!document.body || document.getElementById('fxTop')) return;
    var btn = document.createElement('button');
    btn.id = 'fxTop';
    btn.type = 'button';
    btn.className = 'fx-top';
    btn.setAttribute('aria-label', '回到页面顶部');
    btn.title = '回到顶部';
    btn.innerHTML = '<svg class="fx-top-ring" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><circle cx="22" cy="22" r="20.5"></circle></svg>' +
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(btn);
    var ring = btn.querySelector('.fx-top-ring circle');
    var ringLen = 2 * Math.PI * 20.5;
    if(ring){ ring.style.strokeDasharray = ringLen.toFixed(1); ring.style.strokeDashoffset = ringLen.toFixed(1); }

    function markOrb(){
      if(document.querySelector('.jv-orb') || document.querySelector('.jv-launcher')){
        document.body.classList.add('fx-has-orb');
      }
    }
    markOrb();
    if(window.MutationObserver){
      var watcher = new MutationObserver(markOrb);
      try { watcher.observe(document.body, { childList: true, subtree: true }); } catch (err) {}
      window.setTimeout(function(){ watcher.disconnect(); }, 9000);
    }

    var rafId = 0;
    function sync(){
      rafId = 0;
      var doc = document.documentElement;
      var y = window.pageYOffset || doc.scrollTop || 0;
      btn.classList.toggle('is-on', y > Math.max(560, (window.innerHeight || 720) * 0.6));
      /* 进度环：滚到底正好补满一圈 */
      if(ring){
        var max = Math.max(1, (doc.scrollHeight || 0) - (window.innerHeight || 0));
        var p = Math.max(0, Math.min(1, y / max));
        ring.style.strokeDashoffset = (ringLen * (1 - p)).toFixed(1);
        btn.setAttribute('aria-label', '回到页面顶部（已读 ' + Math.round(p * 100) + '%）');
        btn.title = '回到顶部 · 已读 ' + Math.round(p * 100) + '%';
      }
    }
    function schedule(){ if(!rafId) rafId = window.requestAnimationFrame(sync); }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    sync();

    btn.addEventListener('click', function(){
      var main = document.querySelector('main, [role="main"], #content, #subject');
      window.scrollTo({ top: 0, left: 0, behavior: canMove() ? 'smooth' : 'auto' });
      if(main){
        if(!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        try { main.focus({ preventScroll: true }); } catch (err) {}
      }
    });
  }

  /* z133 · 指针光效：一层跟随鼠标的柔光。
     直接使用指针坐标，不做缓动，避免大屏上“光斑追不上鼠标”；
     悬停可点元素时放大，静止 2.6 秒后自动变淡。
     触屏与减少动画时完全不挂载。 */
  function initCursor(){
    if(window.self !== window.top) return;
    if(!canMove() || !window.matchMedia) return;
    if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if(document.getElementById('fxCursor')) return;
    var layer = document.createElement('div');
    layer.id = 'fxCursor';
    layer.className = 'fx-cursor';
    layer.setAttribute('aria-hidden', 'true');
    /* 只保留一层很淡的跟随光，不再画圆环：圆环在大屏上太像一个“球”。 */
    layer.innerHTML = '<i class="fx-cursor-glow"><b></b></i>';
    document.body.appendChild(layer);
    var glow = layer.firstChild;
    var HOT = 'a,button,[role="button"],[role="link"],summary,label,select,input,textarea,' +
      '.les,.ch-head,.fx-palette-row,.fx-quick-trigger,.theme-toggle,.nav-toggle,.foot-btn,.done-btn';
    var tx = (window.innerWidth || 0) / 2, ty = (window.innerHeight || 0) / 2;
    var rafId = 0, idleTimer = 0, shown = false;

    function frame(){
      rafId = 0;
      glow.style.setProperty('--fx-x', tx.toFixed(2) + 'px');
      glow.style.setProperty('--fx-y', ty.toFixed(2) + 'px');
    }
    function wake(){
      layer.classList.remove('is-idle');
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(function(){ layer.classList.add('is-idle'); }, 2600);
    }
    function show(){
      if(shown) return;
      shown = true;
      layer.classList.add('is-on');
    }
    function hide(){
      shown = false;
      layer.classList.remove('is-on', 'is-hot');
      window.clearTimeout(idleTimer);
    }
    function move(event){
      if(event.pointerType === 'touch') return;
      tx = event.clientX; ty = event.clientY;
      if(!shown){
        gx = tx; gy = ty;
        show();
      }
      wake();
      if(!rafId) rafId = window.requestAnimationFrame(frame);
    }
    function over(event){
      var target = event.target;
      if(!target || !target.closest) return;
      layer.classList.toggle('is-hot', !!target.closest(HOT));
    }

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide, { passive: true });
    document.documentElement.addEventListener('pointerenter', show, { passive: true });
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', function(){ if(document.hidden) hide(); });
  }

  function initMotion(){
    if(!canMove() || root.classList.contains('fs-motion')) return;
    if(!('IntersectionObserver' in window)) return;
    if(root.classList.contains('fx-motion')) return;
    root.classList.add('fx-motion');
    motionOn = true;

    // 如果窗口被遮挡、后台节流或 frame clock 暂停，动画永远不会前进。
    // 300ms 内没有拿到一帧，就退回静态页面，绝不让内容停在 opacity:0。
    var frameSeen = false;
    window.requestAnimationFrame(function(){ frameSeen = true; });
    window.setTimeout(function(){ if(!frameSeen) clearMotion(); }, 300);

    markIntro();
    startIntro(introEls);
    markReveal();
    observer = new IntersectionObserver(onIntersect, {
      rootMargin: '0px 0px -7% 0px',
      threshold: 0
    });
    revealEls.forEach(function(item){ observer.observe(item.el); });

    // 已在视口中的元素也走一次观察，避免首屏出现半截。
    function revealInView(){
      var vh = window.innerHeight || document.documentElement.clientHeight || 720;
      revealEls.forEach(function(item){
        if(item.el.getBoundingClientRect().top < vh * 0.96) {
          reveal(item.el);
        }
      });
    }
    nextFrame(revealInView);
    window.setTimeout(revealInView, 360);
    window.setTimeout(revealInView, 900);

    buildTilt();
  }

  function markIntro(){
    var home = document.getElementById('subject');
    if(home){
      addIntro(home.querySelector('.brand'), 0);
      addIntro(home.querySelector('.landing-sub'), .075);
      addIntro(home.querySelector('.subject-actions'), .15);
    }
    [
      '.hero > *',
      '.hub-hero > *',
      '.hero-box > *',
      '.term-hero-copy > *',
      '.guide-hero-copy > *',
      '.quiz-hero-copy > *',
      '.exam-hero > *',
      '.hero-icon',
      '.hero-kicker',
      '.hero-title',
      '.hero-sub',
      '.hero-actions'
    ].forEach(function(sel){
      var nodes = slice(document.querySelectorAll(sel));
      nodes.slice(0, 9).forEach(function(el){
        addIntro(el);
      });
    });
  }

  function addIntro(el, delay){
    if(!el || el.classList.contains('fx-intro')) return false;
    if(el.dataset && el.dataset.fxDone) return false;
    if(!el.getClientRects().length) return false;
    if(delay == null) delay = 0.025 + introEls.length * 0.055;
    el.classList.add('fx-intro');
    el.style.setProperty('--fx-delay', delay.toFixed(3) + 's');
    el.addEventListener('animationend', function(e){
      if(e.animationName === 'fx-rise') finish(el);
    }, { once: true });
    introEls.push({ el: el, timeout: 0 });
    return true;
  }

  function startIntro(items){
    if(!items.length) return;
    nextFrame(function(){
      items.forEach(function(item){
        item.el.classList.add('fx-in');
        item.timeout = window.setTimeout(function(){ finish(item.el); }, 1500);
      });
    });
  }

  function markReveal(){
    var specs = [
      { sel: '#subject .subject-cards > *', step: 0.05 },
      { sel: '#subject .utility-cards > *', step: 0.05 },
      { sel: '.fullstack-subjects .fs-sub-head', step: 0 },
      { sel: '.fullstack-subjects .fs-sub-grid > *', step: 0.045 },
      { sel: '.fullstack-subjects .fs-sub-note', step: 0 },
      { sel: '#subject .landing-footer', step: 0 },
      { sel: '.hub .entry-grid > *', step: 0.055 },
      { sel: '.hub .output-spotlight', step: 0 },
      { sel: '.hub .note', step: 0 },
      { sel: '.hub-shell .entry-grid > *', step: 0.055 },
      { sel: '.hub-shell .hub-sec-title', step: 0 },
      { sel: '.content .part-title', step: 0 },
      { sel: '.content .ch-card', step: 0.04, max: 5 },
      { sel: '.content .module-card', step: 0.04, max: 4 },
      { sel: '.exam-blueprint .exam-section-head', step: 0 },
      { sel: '.exam-blueprint .exam-scope > *', step: 0.04, max: 5 },
      { sel: '.term-window', step: 0 },
      { sel: '.guide-route > *', step: 0.045, max: 6 },
      { sel: '.quiz-window', step: 0 },
      /* 题库 / 改错页的动态主面板：让首屏和题卡也有统一的入场节奏 */
      { sel: '.quiz-panel .term-panel-head', step: 0 },
      { sel: '.quiz-panel .quiz-os-tabs > *', step: 0.035 },
      { sel: '.quiz-panel .quiz-meta-bar', step: 0 },
      { sel: '.quiz-panel #quizStage', step: 0 },
      { sel: '.quiz-panel .quiz-nav', step: 0 },
      { sel: '.py-landing-inner .levels > *', step: 0.05 },
      { sel: '.py-landing-inner .landing-stats > *', step: 0.04 },
      { sel: '.py-landing-inner .landing-note', step: 0 }
    ];
    specs.forEach(function(spec){
      var nodes = [];
      try { nodes = slice(document.querySelectorAll(spec.sel)); } catch (e) { nodes = []; }
      var n = 0;
      nodes.forEach(function(el){
        if(!el.getClientRects().length || el.classList.contains('fx-intro')) return;
        // 超长容器（如终端指令总面板）不做整层透明动画：既看不到揭示，也会制造巨大的合成层。
        if(el.offsetHeight > window.innerHeight * 2) return;
        if(el.dataset && el.dataset.fxDone) return;
        if(!el.classList.contains('fx-reveal')){
          el.classList.add('fx-reveal');
          // 同组元素再多，也只让前几项承担错峰延迟；后面的卡片进入视口时立即开始，
          // 避免长列表末尾等待近 1 秒才出现。
          var stepIndex = Math.min(n, spec.max == null ? 6 : spec.max);
          el.style.setProperty('--fx-delay', (stepIndex * spec.step).toFixed(3) + 's');
          el.addEventListener('animationend', function(e){
            if(e.animationName === 'fx-reveal') finish(el);
          }, { once: true });
          revealEls.push({ el: el, timeout: 0 });
          n++;
        }
      });
    });
  }

  function onIntersect(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting) reveal(entry.target);
    });
  }

  function reveal(el){
    var item = null;
    for(var i = 0; i < revealEls.length; i++){
      if(revealEls[i].el === el){ item = revealEls[i]; break; }
    }
    if(!item || el.classList.contains('fx-in')) return;
    if(el.dataset && el.dataset.fxDone) return;
    el.classList.add('fx-in');
    item.timeout = window.setTimeout(function(){ finish(el); }, 1500);
    if(observer) observer.unobserve(el);
  }

  function finish(el){
    if(!el) return;
    if(el.dataset) el.dataset.fxDone = '1';
    el.classList.remove('fx-intro', 'fx-reveal', 'fx-in');
    el.style.removeProperty('--fx-delay');
  }


  function refreshMotion(){
    if(!motionOn || !observer) return;
    var introBefore = introEls.length;
    markIntro();
    startIntro(introEls.slice(introBefore));
    buildTilt();
    var revealBefore = revealEls.length;
    markReveal();
    revealEls.slice(revealBefore).forEach(function(item){
      observer.observe(item.el);
      if(item.el.getBoundingClientRect().top < window.innerHeight * 0.96) reveal(item.el);
    });
  }

  function clearMotion(){
    if(observer){ observer.disconnect(); observer = null; }
    slice(document.querySelectorAll('.fx-intro,.fx-reveal,.fx-tilt')).forEach(function(el){
      el.classList.remove('fx-intro', 'fx-reveal', 'fx-in', 'fx-tilt');
      el.style.removeProperty('--fx-delay');
      el.style.removeProperty('--fx-rx');
      el.style.removeProperty('--fx-ry');
      el.style.removeProperty('--fx-gx');
      el.style.removeProperty('--fx-gy');
    });
    introEls = [];
    revealEls = [];
    tiltEls = [];
    root.classList.remove('fx-motion');
    motionOn = false;
  }

  function buildTilt(){
    if(!canMove() || !window.matchMedia) return;
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if(!fine || window.innerWidth <= 760) return;
    var selector = '';
    if(document.getElementById('subject')) selector = '.subject-card,.fs-subject';
    else if(document.querySelector('.hub,.hub-shell')) selector = '.entry';
    else if(document.querySelector('.ch-card,.module-card')) selector = '.ch-card,.module-card';
    if(!selector) return;
    var nodes = slice(document.querySelectorAll(selector));
    nodes.forEach(function(el){
      if(!el.getClientRects().length || el.classList.contains('fx-tilt')) return;
      el.classList.add('fx-tilt');
      var wantGlint = !el.classList.contains('subject-card');
      if(wantGlint) el.classList.add('fx-glint-host');
      if(wantGlint && !el.querySelector('.fx-glint')){
        var glint = document.createElement('span');
        glint.className = 'fx-glint';
        glint.setAttribute('aria-hidden', 'true');
        el.appendChild(glint);
      }
      el.addEventListener('pointerenter', resetTilt, { passive: true });
      el.addEventListener('pointerleave', resetTilt, { passive: true });
      tiltEls.push(el);
    });
  }

  function resetTilt(event){
    var el = event.currentTarget;
    if(!el) return;
    el.style.setProperty('--fx-rx', '0deg');
    el.style.setProperty('--fx-ry', '0deg');
    el.style.setProperty('--fx-gx', '50%');
    el.style.setProperty('--fx-gy', '50%');
  }

  function bindPointer(){
    var needGlass = !window.__JGL_POINTER__ && !root.dataset.jglPointer;
    var GLASS = '.subject-card,.card,.study-card,.lesson-item,.sec-card,.wb-card,.wb-stat .box,.dict-item,.hw-qcard,.logic-qcard,.review,.to-box,.panel-card,.panel-card.elevated,.score-card,.trial-card,.bug-card,.know-card,.lq-rcard,.term-card,.api-cn-item,.study-wrap,.hw-opt,.logic-choice,.subject-icon';
    document.addEventListener('pointermove', function(e){
      if(e.pointerType === 'touch') return;
      var glass = needGlass && e.target && e.target.closest ? e.target.closest(GLASS) : null;
      if(glass){
        var r = glass.getBoundingClientRect();
        glassPending = { el: glass, x: e.clientX - r.left, y: e.clientY - r.top };
      }
      var tilt = e.target && e.target.closest ? e.target.closest('.fx-tilt') : null;
      if(tilt){
        var tr = tilt.getBoundingClientRect();
        var nx = (e.clientX - tr.left) / Math.max(1, tr.width) - 0.5;
        var ny = (e.clientY - tr.top) / Math.max(1, tr.height) - 0.5;
        tiltPending = {
          el: tilt,
          ry: (-nx * 3).toFixed(2) + 'deg',
          rx: (ny * 2.4).toFixed(2) + 'deg',
          gx: ((e.clientX - tr.left) / Math.max(1, tr.width) * 100).toFixed(1) + '%',
          gy: ((e.clientY - tr.top) / Math.max(1, tr.height) * 100).toFixed(1) + '%'
        };
      }
      if((glassPending || tiltPending) && !raf) raf = window.requestAnimationFrame(paintPointer);
    }, { passive: true });
  }

  function paintPointer(){
    raf = 0;
    if(glassPending){
      glassPending.el.style.setProperty('--jgl-x', glassPending.x.toFixed(1) + 'px');
      glassPending.el.style.setProperty('--jgl-y', glassPending.y.toFixed(1) + 'px');
      glassPending = null;
    }
    if(tiltPending){
      tiltPending.el.style.setProperty('--fx-rx', tiltPending.rx);
      tiltPending.el.style.setProperty('--fx-ry', tiltPending.ry);
      tiltPending.el.style.setProperty('--fx-gx', tiltPending.gx);
      tiltPending.el.style.setProperty('--fx-gy', tiltPending.gy);
      tiltPending = null;
    }
  }

  function bindEnvironment(){
    function wake(){
      if(motionOn || !canMove() || root.classList.contains('fx-motion')) return;
      try { initMotion(); } catch (err) { root.classList.remove('fx-motion'); }
    }
    window.addEventListener('focus', wake);
    document.addEventListener('visibilitychange', function(){ if(!document.hidden) wake(); });
    if(reduceQuery){
      var handler = function(){
        if(reduceQuery.matches){
          clearMotion();
          var cursor = document.getElementById('fxCursor');
          if(cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
        } else {
          try { initMotion(); } catch (err) { root.classList.remove('fx-motion'); }
          try { initCursor(); } catch (err) {}
        }
      };
      if(reduceQuery.addEventListener) reduceQuery.addEventListener('change', handler);
      else if(reduceQuery.addListener) reduceQuery.addListener(handler);
    }
    var resizeTimer = 0;
    window.addEventListener('resize', function(){
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function(){
        if(window.innerWidth <= 760){
          tiltEls.forEach(function(el){
            el.classList.remove('fx-tilt');
            el.style.removeProperty('--fx-rx');
            el.style.removeProperty('--fx-ry');
            el.style.removeProperty('--fx-gx');
            el.style.removeProperty('--fx-gy');
          });
          tiltEls = [];
        } else if(motionOn && !tiltEls.length){
          buildTilt();
        }
      }, 160);
    }, { passive: true });
  }

  /* ==========================================================
     z118 · 全站快速跳转
     43 个页面入口 + 本地最近记录；⌘K / Ctrl+K 或左下角入口打开。
     只在顶层页面挂载，iframe 内不重复注入。
     ========================================================== */
  var NAV_PAGES = [
    {r:'index.html', n:'学科地图', d:'Java / Python / JavaScript / AI / 全栈 / 终端与题库总入口', c:'学科', b:'MAP', h:'home', t:'首页 主页 学科 地图 导航 学习中心 错题本 全栈 终端 题库 考试'},
    {r:'subjects/java-hub.html', n:'Java 学科', d:'改错 / 基础 / 课程 / API / 算法 / 输出实现场', c:'学科', b:'JAVA', h:'java', t:'java 学科 入口 改错 基础 api 算法 输出'},
    {r:'subjects/java.html', n:'Java 改错实验室', d:'练习室入口 · 三档难度与真实编译运行', c:'题库', b:'JAVA', h:'java', t:'java 改错 实验室 练习室 debug'},
    {r:'subjects/java-basics.html', n:'Java 基础练习室', d:'基础语法与面向对象练习入口', c:'题库', b:'JAVA', h:'java', t:'java 基础 语法 练习 练习室'},
    {r:'subjects/java-course.html', n:'Java 核心编程', d:'五篇 18 章 50 课 · 从语法到工程实战', c:'课程', b:'JAVA', h:'java', t:'java 课程 核心 编程 学习资料 18章 50课'},
    {r:'subjects/java-output.html', n:'Java 输出实现场', d:'54 题 162 组 · 从空白写完整程序', c:'题库', b:'JAVA', h:'java', t:'java 输出 实现场 判题 javac 54题'},
    {r:'subjects/api.html', n:'Java API 文档', d:'Java API 完整文档与练习室', c:'速查', b:'API', h:'java', t:'java api 文档 完整 速查 练习室'},
    {r:'subjects/algorithm.html', n:'算法与代码逻辑', d:'算法与代码逻辑练习室', c:'题库', b:'ALGO', h:'java', t:'算法 代码逻辑 练习室 algorithm'},
    {r:'subjects/python.html', n:'Python 科目', d:'改错 / 输出 / 课程 / API 全量索引', c:'学科', b:'PY', h:'python', t:'python 科目 入口 改错 输出 课程 api'},
    {r:'python-debug-lab.html', n:'Python 改错实验室', d:'三档难度 · 真实 CPython 判题', c:'题库', b:'PY', h:'python', t:'python 改错 实验室 练习室 cpython debug'},
    {r:'subjects/python-course.html', n:'Python 核心编程', d:'五篇 18 章 76 节 · 三本教材综合版', c:'课程', b:'PY', h:'python', t:'python 课程 核心 编程 学习资料 18章 76节'},
    {r:'subjects/python-output.html', n:'Python 输出实现场', d:'60 题 180 组 · 真实 CPython 运行', c:'题库', b:'PY', h:'python', t:'python 输出 实现场 判题 cpython 60题'},
    {r:'subjects/python-api.html', n:'Python API 全量索引', d:'18,700+ 条 Python 3.13 官方文档', c:'速查', b:'PY', h:'python', t:'python api 索引 官方文档 全量 速查'},
    {r:'subjects/cpp-hub.html', n:'C++ 学科', d:'课程 / 改错 / 输出 / 站内 API 速查', c:'学科', b:'C++', h:'cpp', t:'cpp c++ 学科 入口 课程 改错 输出 api'},
    {r:'subjects/cpp-course.html', n:'C++ 现代编程', d:'五篇 18 章 96 课 · C++20 工程实战', c:'课程', b:'C++', h:'cpp', t:'cpp c++ 课程 现代 编程 学习资料 18章 96课'},
    {r:'subjects/cpp-output.html', n:'C++ 输出实现场', d:'102 题 306 组 · GCC 14.1 真实编译', c:'题库', b:'C++', h:'cpp', t:'cpp c++ 输出 实现场 判题 gcc 102题'},
    {r:'subjects/cpp-debug-lab.html', n:'C++ 改错实验室', d:'3 档 102 题 · C++20 改错与用例比对', c:'题库', b:'C++', h:'cpp', t:'cpp c++ 改错 实验室 练习室 102题'},
    {r:'subjects/cpp-api.html', n:'C++ API 速查', d:'12 组 164 条高频标准库条目', c:'速查', b:'API', h:'cpp', t:'cpp c++ api 标准库 速查 164条'},
    {r:'subjects/javascript-hub.html', n:'JavaScript 学科', d:'课程 / 改错 / 输出 / 练习 / 速查', c:'学科', b:'JS', h:'js', t:'javascript js 学科 入口 课程 改错 输出 练习 api'},
    {r:'subjects/javascript-course.html', n:'JavaScript 核心编程', d:'五篇 18 章 76 节 · 浏览器实战', c:'课程', b:'JS', h:'js', t:'javascript js 课程 核心 编程 学习资料 18章 76节'},
    {r:'subjects/javascript-debug-lab.html', n:'JavaScript 改错实验室', d:'3 档 84 题 · Worker 真实运行', c:'题库', b:'JS', h:'js', t:'javascript js 改错 实验室 练习室 84题'},
    {r:'subjects/javascript-output.html', n:'JavaScript 输出实现场', d:'3 档 66 题 · 198 组用例', c:'题库', b:'JS', h:'js', t:'javascript js 输出 实现场 判题 66题'},
    {r:'subjects/javascript-practice.html', n:'JavaScript 练习场', d:'3 档 54 题 · 输出预测与错题本', c:'题库', b:'JS', h:'js', t:'javascript js 练习 练习场 54题 错题本'},
    {r:'subjects/javascript-reference.html', n:'JavaScript API 速查', d:'8 组 97 条高频 API 与坑点', c:'速查', b:'JS', h:'js', t:'javascript js api 速查 97条'},
    {r:'subjects/ai-hub.html', n:'AI 学科', d:'人工智能 / 大模型 / 硬件知识', c:'学科', b:'AI', h:'ai', t:'ai 人工智能 大模型 llm 硬件 学科 入口'},
    {r:'subjects/ai.html', n:'AI 练习室', d:'人工智能练习入口', c:'题库', b:'AI', h:'ai', t:'ai 人工智能 练习室 练习'},
    {r:'subjects/llm.html', n:'大模型 LLM 全景', d:'大模型知识与练习入口', c:'题库', b:'LLM', h:'ai', t:'大模型 llm 练习室 练习 全景'},
    {r:'subjects/hardware.html', n:'硬件知识答题', d:'硬件知识答题练习室', c:'题库', b:'HW', h:'ai', t:'硬件 知识 答题 练习室 hardware'},
    {r:'subjects/fullstack.html', n:'全栈开发路线', d:'10 大科目 558 课与毕业标准', c:'课程', b:'FS', h:'fs', t:'全栈 fullstack 路线 课程 毕业 标准 558课'},
    {r:'subjects/fullstack-exam.html', n:'全栈结业考试', d:'10 科 60 题 · 100 分结业考试', c:'题库', b:'EXAM', h:'fs', t:'全栈 结业 考试 60题 100分 测评'},
    {r:'subjects/foundation-course.html', n:'工程基础与 Git', d:'Git / Linux / 调试 / 工程基础', c:'课程', b:'GIT', h:'fs', t:'git linux 工程 基础 调试 课程'},
    {r:'subjects/backend-course.html', n:'后端工程', d:'Spring Boot / FastAPI / Express', c:'课程', b:'BE', h:'fs', t:'后端 backend spring boot fastapi express 课程'},
    {r:'subjects/frontend-course.html', n:'前端工程', d:'TypeScript / React / Vue / Vite', c:'课程', b:'FE', h:'fs', t:'前端 frontend typescript react vue vite 课程'},
    {r:'subjects/network-course.html', n:'计算机网络与 HTTP', d:'TCP/IP / DNS / TLS / HTTP', c:'课程', b:'NET', h:'fs', t:'网络 network tcp ip dns tls http 课程'},
    {r:'subjects/database-course.html', n:'数据库系统', d:'SQL / 建模 / 事务 / 索引 / Redis', c:'课程', b:'DB', h:'fs', t:'数据库 database sql 建模 事务 索引 redis 课程'},
    {r:'subjects/api-auth-course.html', n:'API 设计与认证', d:'REST / OpenAPI / GraphQL / 认证', c:'课程', b:'API', h:'fs', t:'api 认证 auth rest openapi graphql 课程'},
    {r:'subjects/testing-course.html', n:'测试与质量', d:'单元 / 集成 / 组件 / CI 质量门禁', c:'课程', b:'TEST', h:'fs', t:'测试 testing 质量 ci 单元 集成 课程'},
    {r:'subjects/devops-course.html', n:'DevOps 与云部署', d:'Linux / Docker / Nginx / K8s', c:'课程', b:'OPS', h:'fs', t:'devops 云部署 linux docker nginx k8s 课程'},
    {r:'subjects/security-performance-course.html', n:'安全、性能与架构', d:'OWASP / XSS / CSRF / 性能', c:'课程', b:'SEC', h:'fs', t:'安全 性能 架构 owasp xss csrf 课程'},
    {r:'subjects/capstone-course.html', n:'全栈项目实战', d:'从选题、PRD 到部署与监控', c:'课程', b:'CAP', h:'fs', t:'全栈 项目 实战 capstone 部署 监控 课程'},
    {r:'subjects/node-course.html', n:'Node.js 服务端', d:'运行时 / Stream / Express / Fastify / 数据库与部署 · 30 课', c:'课程', b:'NODE', h:'fs', t:'node nodejs 服务端 后端 express fastify stream 事件循环 课程'},
    {r:'subjects/websocket-course.html', n:'WebSocket 实时通信', d:'握手 / 帧 / 心跳 / 断线重连 / 集群 · 30 课', c:'课程', b:'WS', h:'fs', t:'websocket 实时 通信 ws 握手 心跳 重连 集群 课程'},
    {r:'subjects/terminal.html', n:'终端指令全集', d:'3,095 条三平台命令与 45 道题', c:'速查', b:'TERM', h:'term', t:'终端 terminal 命令 三平台 macos linux windows 速查'},
    {r:'subjects/terminal-guide.html', n:'终端入门教程', d:'macOS / Linux / Windows 手把手 8 节', c:'课程', b:'TERM', h:'term', t:'终端 terminal 教程 入门 macos linux windows'},
    {r:'subjects/terminal-quiz.html', n:'终端指令题库', d:'45 道三平台场景单选题', c:'题库', b:'TERM', h:'term', t:'终端 terminal 指令 题库 45题 单选'}
  ];
  var QUICK_CATS = ['全部', '学科', '课程', '题库', '速查'];
  var QUICK_GROUPS = ['学科', '课程', '题库', '速查'];
  var quickWrap = null;
  var quickTrigger = null;
  var quickInput = null;
  var quickList = null;
  var quickCount = null;
  var quickChips = null;
  var quickClear = null;
  var quickRows = [];
  var quickActive = 0;
  var quickFilter = '全部';
  var quickOpen = false;
  var quickBuilt = false;
  var quickLastFocus = null;
  var quickPrevOverflow = '';
  var quickHideTimer = 0;

  function quickEsc(value){
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function quickNorm(value){
    return String(value == null ? '' : value).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function quickScore(page, query){
    var name = quickNorm(page.n);
    var desc = quickNorm(page.d);
    var tags = quickNorm(page.t);
    var cat = quickNorm(page.c);
    var score = 0;
    query.split(' ').forEach(function(term){
      if(!term) return;
      var prefix = false;
      if(name === term) score += 160;
      else if(name.indexOf(term) === 0){ score += 110; prefix = true; }
      else if(name.indexOf(term) >= 0) score += 70;
      // 搜“java / python”时，学科入口应排在题库与应用之前。
      if(prefix && page.c === '学科') score += 35;
      if(desc.indexOf(term) >= 0) score += 16;
      if(tags.indexOf(term) >= 0) score += 8;
      if(cat.indexOf(term) >= 0) score += 4;
    });
    return score;
  }

  function quickHighlight(text, query){
    var raw = String(text == null ? '' : text);
    var terms = (query || '').split(' ').filter(Boolean).map(function(term){ return quickNorm(term); });
    if(!terms.length) return quickEsc(raw);
    var lower = raw.toLowerCase();
    var out = '';
    var pos = 0;
    while(pos < raw.length){
      var best = -1;
      var bestLen = 0;
      terms.forEach(function(term){
        var at = lower.indexOf(term, pos);
        if(at < 0) return;
        if(best < 0 || at < best || (at === best && term.length > bestLen)){
          best = at;
          bestLen = term.length;
        }
      });
      if(best < 0){ out += quickEsc(raw.slice(pos)); break; }
      out += quickEsc(raw.slice(pos, best)) + '<mark>' + quickEsc(raw.substr(best, bestLen)) + '</mark>';
      pos = best + bestLen;
    }
    return out;
  }

  function quickRoot(){
    var path = location.pathname || '/';
    if(/\/$/.test(path)){
      return /\/subjects\/$/.test(path) ? path.replace(/subjects\/$/, '') : path;
    }
    if(/\/[^/]+\.[^/]+$/.test(path)) path = path.replace(/\/[^/]+$/, '/');
    else path += '/';
    return /\/subjects\/$/.test(path) ? path.replace(/subjects\/$/, '') : path;
  }

  function quickPageByRoute(route){
    for(var i = 0; i < NAV_PAGES.length; i += 1){
      if(NAV_PAGES[i].r === route) return NAV_PAGES[i];
    }
    return null;
  }

  function quickCurrentPage(){
    var last = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if(last === 'java-debug-lab.html') return quickPageByRoute('index.html');
    if(last === 'python-study.html') return quickPageByRoute('subjects/python-course.html');
    for(var i = 0; i < NAV_PAGES.length; i += 1){
      if(NAV_PAGES[i].r.split('/').pop().toLowerCase() === last) return NAV_PAGES[i];
    }
    return null;
  }

  function quickHref(page){
    return quickRoot() + page.r;
  }

  function readQuickRecent(){
    try{
      var list = JSON.parse(localStorage.getItem('fxQuickRecent.v1') || '[]');
      if(!Array.isArray(list)) return [];
      return list.filter(function(route){ return typeof route === 'string' && quickPageByRoute(route); }).slice(0, 6);
    }catch(err){ return []; }
  }

  function noteQuickRecent(route){
    try{
      var list = readQuickRecent();
      list = list.filter(function(item){ return item !== route; });
      list.unshift(route);
      localStorage.setItem('fxQuickRecent.v1', JSON.stringify(list.slice(0, 6)));
    }catch(err){}
  }

  function quickHasJavis(){
    // Javis 在首页与 java-debug-lab.html 用 ⌘K 打开助教；快速跳转在这些页面
    // 改用 ⌘⇧K，避免同一次按键同时打开两个面板。
    return !!document.querySelector('script[src*="javis.js"]');
  }

  function bindQuickAutoHide(trigger){
    if(!trigger) return;
    var lastY = window.pageYOffset || 0;
    var ticking = false;
    // 手机上首屏先收起：悬浮入口不再压住“开始答题”等主按钮；
    // 往下读时继续收起，往回滚时才出现，回到页首再隐藏。
    if(window.innerWidth <= 760) trigger.classList.add('is-quiet');
    function apply(){
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if(window.innerWidth > 760){ trigger.classList.remove('is-quiet'); lastY = y; return; }
      var delta = y - lastY;
      if(y < 80) trigger.classList.add('is-quiet');
      else if(delta > 8 && y > 150){ trigger.classList.add('is-quiet'); }
      else if(delta < -8){ trigger.classList.remove('is-quiet'); }
      lastY = y;
    }
    window.addEventListener('scroll', function(){
      if(!ticking){ ticking = true; window.requestAnimationFrame(apply); }
    }, { passive: true });
    window.addEventListener('resize', function(){
      if(window.innerWidth > 760) trigger.classList.remove('is-quiet');
    }, { passive: true });
    trigger.addEventListener('focus', function(){ trigger.classList.remove('is-quiet'); });
    trigger.addEventListener('pointerdown', function(){ trigger.classList.remove('is-quiet'); }, { passive: true });
  }

  function buildQuickNav(){
    if(quickBuilt || !document.body) return;
    quickBuilt = true;
    var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || '');
    var javisPage = quickHasJavis();
    var keyLabel = javisPage ? (isMac ? '⌘⇧K' : 'Ctrl Shift K') : (isMac ? '⌘K' : 'Ctrl K');
    var searchIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.2 4.2"></path></svg>';

    quickTrigger = document.createElement('button');
    quickTrigger.type = 'button';
    quickTrigger.className = 'fx-quick-trigger';
    quickTrigger.setAttribute('aria-label', '打开全站快速跳转（' + keyLabel + '）');
    quickTrigger.title = '打开全站快速跳转（' + keyLabel + '）';
    quickTrigger.setAttribute('aria-haspopup', 'dialog');
    quickTrigger.setAttribute('aria-controls', 'fxPalette');
    quickTrigger.setAttribute('aria-expanded', 'false');
    quickTrigger.innerHTML = '<span class="fx-quick-icon" aria-hidden="true">' + searchIcon + '</span>' +
      '<span class="fx-quick-label">快速跳转</span>' +
      '<kbd class="fx-quick-kbd">' + keyLabel + '</kbd>';
    quickTrigger.addEventListener('click', openQuickNav);
    document.body.appendChild(quickTrigger);
    bindQuickAutoHide(quickTrigger);
    if(window.innerWidth <= 760) document.body.classList.add('fx-mobile-safe');

    quickWrap = document.createElement('div');
    quickWrap.className = 'fx-palette';
    quickWrap.id = 'fxPalette';
    quickWrap.hidden = true;
    quickWrap.setAttribute('aria-hidden', 'true');
    quickWrap.innerHTML = '<div class="fx-palette-scrim" data-fx-palette-close></div>' +
      '<section class="fx-palette-panel" role="dialog" aria-modal="true" aria-labelledby="fxPaletteTitle">' +
        '<header class="fx-palette-head">' +
          '<div class="fx-palette-heading"><span class="fx-palette-kicker">QUICK NAV · ' + NAV_PAGES.length + ' PAGES</span><h2 id="fxPaletteTitle">全站快速跳转</h2></div>' +
          '<button class="fx-palette-close" type="button" data-fx-palette-close aria-label="关闭快速跳转"><span>关闭</span><kbd>ESC</kbd></button>' +
        '</header>' +
        '<div class="fx-palette-search">' +
          '<span class="fx-palette-search-icon" aria-hidden="true">' + searchIcon + '</span>' +
          '<input id="fxPaletteInput" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="搜索学科、课程、题库、API…" aria-label="搜索全站页面" aria-controls="fxPaletteList" aria-autocomplete="list">' +
          '<button class="fx-palette-clear" type="button" aria-label="清除搜索" hidden>清除</button>' +
        '</div>' +
        '<div class="fx-palette-chips" role="group" aria-label="页面分类"></div>' +
        '<div class="fx-palette-list" id="fxPaletteList" role="listbox" aria-label="页面结果"></div>' +
        '<footer class="fx-palette-foot">' +
          '<span id="fxPaletteCount"></span>' +
          '<span class="fx-palette-keys"><kbd>↑</kbd><kbd>↓</kbd> 选择 <kbd>↵</kbd> 打开 <kbd>ESC</kbd> 关闭</span>' +
        '</footer>' +
      '</section>';
    document.body.appendChild(quickWrap);

    quickInput = document.getElementById('fxPaletteInput');
    quickList = document.getElementById('fxPaletteList');
    quickCount = document.getElementById('fxPaletteCount');
    quickChips = quickWrap.querySelector('.fx-palette-chips');
    quickClear = quickWrap.querySelector('.fx-palette-clear');

    QUICK_CATS.forEach(function(cat){
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'fx-palette-chip';
      chip.dataset.filter = cat;
      chip.textContent = cat;
      chip.addEventListener('click', function(){
        quickFilter = cat;
        updateQuickChips();
        renderQuick(quickInput.value);
      });
      quickChips.appendChild(chip);
    });
    updateQuickChips();

    quickWrap.addEventListener('click', function(event){
      if(event.target.closest('[data-fx-palette-close]')) closeQuickNav();
    });
    quickList.addEventListener('click', function(event){
      var row = event.target.closest('.fx-palette-row');
      if(!row) return;
      var route = row.getAttribute('data-route');
      if(row.getAttribute('data-current') === '1'){
        event.preventDefault();
        closeQuickNav();
        return;
      }
      noteQuickRecent(route);
    });
    quickInput.addEventListener('input', function(){
      quickClear.hidden = !quickInput.value;
      renderQuick(quickInput.value);
    });
    quickClear.addEventListener('click', function(){
      quickInput.value = '';
      quickClear.hidden = true;
      renderQuick('');
      quickInput.focus();
    });
    quickInput.addEventListener('keydown', function(event){
      if(event.isComposing) return;
      if(event.key === 'ArrowDown'){
        event.preventDefault();
        moveQuick(1);
      } else if(event.key === 'ArrowUp'){
        event.preventDefault();
        moveQuick(-1);
      } else if(event.key === 'Home'){
        event.preventDefault();
        if(quickRows.length){ quickActive = 0; updateQuickActive(); }
      } else if(event.key === 'End'){
        event.preventDefault();
        if(quickRows.length){ quickActive = quickRows.length - 1; updateQuickActive(); }
      } else if(event.key === 'Enter'){
        event.preventDefault();
        chooseQuick();
      }
    });
    document.addEventListener('keydown', onQuickKeydown);
  }

  function updateQuickChips(){
    if(!quickChips) return;
    slice(quickChips.querySelectorAll('.fx-palette-chip')).forEach(function(chip){
      var on = chip.dataset.filter === quickFilter;
      chip.classList.toggle('is-on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function quickRowHTML(page, index, current, query){
    var now = current ? '<span class="fx-palette-now">当前</span>' : '';
    return '<a class="fx-palette-row' + (current ? ' is-current' : '') + '"' +
      ' href="' + quickEsc(quickHref(page)) + '"' +
      ' id="fxPaletteOpt' + index + '"' +
      ' data-index="' + index + '"' +
      ' data-route="' + quickEsc(page.r) + '"' +
      ' role="option" aria-selected="false"' +
      (current ? ' data-current="1" aria-current="page"' : '') + '>' +
      '<span class="fx-palette-badge fx-tone-' + quickEsc(page.h) + '" aria-hidden="true">' + quickEsc(page.b) + '</span>' +
      '<span class="fx-palette-copy"><b>' + quickHighlight(page.n, query) + '</b><small>' + quickHighlight(page.d, query) + '</small></span>' +
      '<span class="fx-palette-meta"><em>' + quickEsc(page.c) + '</em>' + now + '<i aria-hidden="true">↵</i></span>' +
      '</a>';
  }

  function renderQuick(value){
    if(!quickList) return;
    var query = quickNorm(value);
    var current = quickCurrentPage();
    var items = NAV_PAGES.filter(function(page){
      if(quickFilter !== '全部' && page.c !== quickFilter) return false;
      if(!query) return true;
      var haystack = quickNorm(page.n + ' ' + page.d + ' ' + page.c + ' ' + page.b + ' ' + page.t + ' ' + page.r);
      return query.split(' ').every(function(part){ return haystack.indexOf(part) >= 0; });
    });
    if(query){
      items.sort(function(a, b){
        return (quickScore(b, query) - quickScore(a, query)) || (NAV_PAGES.indexOf(a) - NAV_PAGES.indexOf(b));
      });
    }
    var html = '';
    var index = 0;
    function addGroup(label, pages){
      if(!pages.length) return;
      html += '<div class="fx-palette-label">' + quickEsc(label) + '</div>';
      pages.forEach(function(page){
        html += quickRowHTML(page, index, current && page.r === current.r, query);
        index += 1;
      });
    }

    if(!query && quickFilter === '全部'){
      if(current) addGroup('当前页面', [current]);
      var recentRoutes = readQuickRecent();
      var recentPages = [];
      recentRoutes.forEach(function(route){
        var page = quickPageByRoute(route);
        if(page && (!current || page.r !== current.r) && recentPages.indexOf(page) < 0) recentPages.push(page);
      });
      if(recentPages.length) addGroup('最近打开', recentPages.slice(0, 4));
      var used = [];
      if(current) used.push(current.r);
      recentPages.slice(0, 4).forEach(function(page){ used.push(page.r); });
      QUICK_GROUPS.forEach(function(group){
        addGroup(group, items.filter(function(page){
          return page.c === group && used.indexOf(page.r) < 0;
        }));
      });
    } else {
      addGroup(query ? '搜索结果' : '全部页面', items);
    }

    if(!index){
      html = '<div class="fx-palette-empty"><b>没有找到匹配页面</b><span>试试 “java”、“python”、“api”、“终端” 或 “课程”</span><button type="button" data-fx-palette-empty-clear>清除搜索</button></div>';
    }
    quickList.innerHTML = html;
    quickRows = slice(quickList.querySelectorAll('.fx-palette-row'));
    quickActive = 0;
    if(quickRows.length) updateQuickActive();
    else quickInput.removeAttribute('aria-activedescendant');
    quickCount.textContent = (query || quickFilter !== '全部') ? (quickRows.length + ' 个结果') : (NAV_PAGES.length + ' 个页面');
    quickClear.hidden = !quickInput.value;
    var emptyClear = quickList.querySelector('[data-fx-palette-empty-clear]');
    if(emptyClear){
      emptyClear.addEventListener('click', function(){
        quickInput.value = '';
        quickFilter = '全部';
        updateQuickChips();
        renderQuick('');
        quickInput.focus();
      });
    }
  }

  function updateQuickActive(){
    if(!quickRows.length) return;
    if(quickActive < 0) quickActive = quickRows.length - 1;
    if(quickActive >= quickRows.length) quickActive = 0;
    quickRows.forEach(function(row, index){
      var on = index === quickActive;
      row.classList.toggle('is-active', on);
      row.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var active = quickRows[quickActive];
    quickInput.setAttribute('aria-activedescendant', active.id);
    if(quickOpen) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function moveQuick(delta){
    if(!quickRows.length) return;
    quickActive = (quickActive + delta + quickRows.length) % quickRows.length;
    updateQuickActive();
  }

  function chooseQuick(){
    if(!quickRows.length) return;
    quickRows[quickActive].click();
  }

  function openQuickNav(){
    if(quickOpen || !quickBuilt) return;
    quickOpen = true;
    quickLastFocus = document.activeElement;
    quickPrevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('fx-palette-open');
    window.clearTimeout(quickHideTimer);
    quickWrap.hidden = false;
    quickWrap.setAttribute('aria-hidden', 'false');
    quickTrigger.setAttribute('aria-expanded', 'true');
    quickInput.value = '';
    quickFilter = '全部';
    updateQuickChips();
    renderQuick('');
    window.requestAnimationFrame(function(){ quickWrap.classList.add('is-open'); });
    window.setTimeout(function(){
      if(quickOpen) quickInput.focus({ preventScroll: true });
    }, 60);
  }

  function closeQuickNav(){
    if(!quickOpen) return;
    quickOpen = false;
    quickWrap.classList.remove('is-open');
    document.documentElement.classList.remove('fx-palette-open');
    quickTrigger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = quickPrevOverflow;
    window.clearTimeout(quickHideTimer);
    quickHideTimer = window.setTimeout(function(){
      if(quickOpen) return;
      quickWrap.hidden = true;
      quickWrap.setAttribute('aria-hidden', 'true');
    }, 220);
    if(quickLastFocus && quickLastFocus.focus){
      try{ quickLastFocus.focus({ preventScroll: true }); }catch(err){}
    }
  }

  function onQuickKeydown(event){
    if(event.isComposing) return;
    var key = event.key;
    if((event.metaKey || event.ctrlKey) && (key === 'k' || key === 'K')){
      // 有 Javis 的页面保留它的 ⌘K，快速跳转走 ⌘⇧K。
      if(quickHasJavis() && !event.shiftKey) return;
      event.preventDefault();
      if(quickOpen) closeQuickNav();
      else openQuickNav();
      return;
    }
    if(!quickOpen) return;
    if(key === 'Escape'){
      event.preventDefault();
      event.stopPropagation();
      closeQuickNav();
      return;
    }
    if(key !== 'Tab') return;
    var focusables = slice(quickWrap.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')).filter(function(el){
      return el.offsetParent !== null;
    });
    if(!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if(event.shiftKey && document.activeElement === first){
      event.preventDefault();
      last.focus();
    } else if(!event.shiftKey && document.activeElement === last){
      event.preventDefault();
      first.focus();
    }
  }

  function initQuickNav(){
    if(window.self !== window.top) return;
    if(location.search.indexOf('embed=1') >= 0) return;
    if(document.documentElement.classList.contains('fx-quick-off')) return;
    // iframe 包装页的滚动发生在子页面里，外层固定入口既收不起来，也会盖住
    // 练习区；手机上交给页面自身的返回/导航按钮。
    if(window.innerWidth <= 760 && document.querySelector('.frame-wrap iframe')) return;
    buildQuickNav();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else {
    boot();
    if(document.readyState === 'interactive') document.addEventListener('DOMContentLoaded', refreshMotion, { once: true });
  }
})();
