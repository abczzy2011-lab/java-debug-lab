/* z186 · 滚动时暂停纯装饰动画，避免 3D 立方体与光斑和滚动合成抢同一帧。 */
(function () {
  var root = document.documentElement;
  var idleTimer = 0;
  var scheduled = false;

  function markScrolling() {
    if (!root.classList.contains('arena-scrolling')) {
      root.classList.add('arena-scrolling');
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      root.classList.remove('arena-scrolling');
    }, 140);
  }

  function onScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      markScrolling();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pagehide', function () {
    clearTimeout(idleTimer);
    root.classList.remove('arena-scrolling');
  });
})();
