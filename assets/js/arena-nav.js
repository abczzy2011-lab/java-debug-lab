/* ============================================================
   ARENA · nav-aurora behaviour  z277
   Adds a moving active pill, a separate hover pill, a cursor
   spotlight and keyboard traversal to every shared top nav.
   No nav links or app state are changed here.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  function initNav(nav) {
    if (!nav || nav.getAttribute('data-nav-fx') === '1') return;
    nav.setAttribute('data-nav-fx', '1');

    var activePill = document.createElement('span');
    activePill.className = 'nav-glider nav-active-glider';
    activePill.setAttribute('aria-hidden', 'true');

    var hoverPill = document.createElement('span');
    hoverPill.className = 'nav-glider nav-hover-glider';
    hoverPill.setAttribute('aria-hidden', 'true');

    nav.insertBefore(activePill, nav.firstChild);
    nav.insertBefore(hoverPill, nav.firstChild);

    var activeItem = null;
    var updateFrame = 0;

    function place(pill, item) {
      if (!pill || !item) return false;
      var width = Math.round(item.offsetWidth);
      var height = Math.round(item.offsetHeight);
      if (!width || !height) return false;
      pill.style.width = width + 'px';
      pill.style.height = height + 'px';
      pill.style.transform = 'translate3d(' + item.offsetLeft + 'px,' + item.offsetTop + 'px,0)';
      return true;
    }

    function updateActive() {
      var next = nav.querySelector('.nav-btn.active');
      if (!next) {
        activeItem = null;
        nav.classList.remove('nav-has-active');
        return;
      }
      if (next === activeItem && nav.classList.contains('nav-has-active')) {
        place(activePill, next);
        return;
      }
      activeItem = next;
      if (place(activePill, next)) {
        nav.classList.add('nav-has-active');
      }
    }

    function hideHover() {
      nav.classList.remove('is-hovering');
    }

    function showHover(item) {
      if (!item || item === activeItem || item.classList.contains('active')) {
        hideHover();
        return;
      }
      if (place(hoverPill, item)) nav.classList.add('is-hovering');
      else hideHover();
    }

    function centerActive(animate) {
      var current = nav.querySelector('.nav-btn.active');
      if (!current || nav.scrollWidth <= nav.clientWidth + 1) return;
      var left = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2;
      left = Math.max(0, Math.min(left, nav.scrollWidth - nav.clientWidth));
      nav.scrollTo({
        left: left,
        behavior: animate && !reduceMotion ? 'smooth' : 'auto'
      });
    }

    function updateSoon() {
      if (updateFrame) return;
      updateFrame = window.requestAnimationFrame(function () {
        updateFrame = 0;
        updateActive();
      });
    }

    nav.addEventListener('pointerover', function (event) {
      var item = event.target && event.target.closest ? event.target.closest('.nav-btn') : null;
      if (item && nav.contains(item)) showHover(item);
    });

    nav.addEventListener('pointerleave', function () {
      hideHover();
      nav.classList.remove('is-pointing');
    });

    nav.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;
      var rect = nav.getBoundingClientRect();
      nav.style.setProperty('--nav-x', Math.round(event.clientX - rect.left) + 'px');
      nav.style.setProperty('--nav-y', Math.round(event.clientY - rect.top) + 'px');
      nav.classList.add('is-pointing');
    }, { passive: true });

    nav.addEventListener('focusin', function (event) {
      var item = event.target && event.target.closest ? event.target.closest('.nav-btn') : null;
      if (item && nav.contains(item)) showHover(item);
    });

    nav.addEventListener('focusout', function (event) {
      if (!nav.contains(event.relatedTarget)) hideHover();
    });

    nav.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') return;
      var items = Array.prototype.slice.call(nav.querySelectorAll('.nav-btn'));
      var index = items.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      var next = index;
      if (event.key === 'ArrowLeft') next = index > 0 ? index - 1 : items.length - 1;
      else if (event.key === 'ArrowRight') next = index < items.length - 1 ? index + 1 : 0;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = items.length - 1;
      items[next].focus({ preventScroll: true });
    });

    updateActive();
    window.requestAnimationFrame(function () {
      nav.classList.add('nav-fx-ready');
      centerActive(false);
    });

    function handleResize() {
      updateSoon();
      centerActive(false);
    }

    if ('ResizeObserver' in window) {
      var resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(nav);
    }
    window.addEventListener('resize', handleResize, { passive: true });

    if ('MutationObserver' in window) {
      var mutationObserver = new MutationObserver(updateSoon);
      mutationObserver.observe(nav, {
        attributes: true,
        attributeFilter: ['class', 'aria-current'],
        subtree: true
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        updateSoon();
        centerActive(false);
      }).catch(function () {});
    }
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll('.top-nav.nav-aurora'), initNav);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
