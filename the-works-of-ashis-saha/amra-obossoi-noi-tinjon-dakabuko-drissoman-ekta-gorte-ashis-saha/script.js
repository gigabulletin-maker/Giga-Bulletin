(function () {
  function initTicker() {
    var wrapper = document.getElementById('tickerWrapper');
    var ticker = document.getElementById('ticker');
    if (!wrapper || !ticker || ticker.getAttribute('data-ready') === '1') return;
    ticker.setAttribute('data-ready', '1');

    var originalItems = Array.prototype.slice.call(ticker.children);
    if (!originalItems.length) return;
    originalItems.forEach(function (item) {
      var copy = item.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.setAttribute('tabindex', '-1');
      ticker.appendChild(copy);
    });

    var x = 0;
    var startX = 0;
    var startOffset = 0;
    var dragging = false;
    var frame = null;
    var last = 0;
    var speed = 28;
    var cycle = 0;

    function measure() {
      cycle = ticker.scrollWidth / 2;
      if (!isFinite(cycle) || cycle < 1) cycle = 0;
    }
    function paint() {
      ticker.style.transform = 'translate3d(' + x + 'px,0,0)';
    }
    function wrap() {
      if (!cycle) return;
      while (x <= -cycle) x += cycle;
      while (x > 0) x -= cycle;
    }
    function animate(now) {
      if (!last) last = now;
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dragging && !document.hidden && cycle) {
        x -= speed * dt;
        wrap();
        paint();
      }
      frame = window.requestAnimationFrame(animate);
    }
    function begin(clientX) {
      dragging = true;
      startX = clientX;
      startOffset = x;
      wrapper.classList.add('dragging');
    }
    function drag(clientX) {
      if (!dragging) return;
      x = startOffset + clientX - startX;
      wrap();
      paint();
    }
    function finish() {
      dragging = false;
      wrapper.classList.remove('dragging');
    }

    wrapper.addEventListener('mousedown', function (e) {
      if (e.button === 0) begin(e.clientX);
    });
    window.addEventListener('mousemove', function (e) { drag(e.clientX); });
    window.addEventListener('mouseup', finish);
    wrapper.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) begin(e.touches[0].clientX);
    }, { passive: true });
    wrapper.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length === 1) drag(e.touches[0].clientX);
    }, { passive: true });
    wrapper.addEventListener('touchend', finish, { passive: true });
    wrapper.addEventListener('touchcancel', finish, { passive: true });
    wrapper.addEventListener('wheel', function (e) {
      var delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      x -= delta;
      wrap();
      paint();
    }, { passive: true });

    measure();
    paint();
    window.addEventListener('resize', measure);
    if (window.requestAnimationFrame) frame = window.requestAnimationFrame(animate);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTicker);
  } else {
    initTicker();
  }
})();
;

(function () {
  const note = document.querySelector('.collection-note');
  if (!note) return;

  function fitPublicationLines() {
    const available = note.clientWidth;
    if (!available) return;

    note.querySelectorAll('strong').forEach(function (line) {
      line.style.fontSize = '16px';
      line.style.width = 'max-content';
      const naturalWidth = line.getBoundingClientRect().width;
      const fittedSize = Math.max(7, Math.min(32, 16 * available / naturalWidth));
      line.style.fontSize = fittedSize + 'px';
      line.style.width = '100%';
    });
  }

  fitPublicationLines();
  if ('ResizeObserver' in window) {
    new ResizeObserver(fitPublicationLines).observe(note);
  } else {
    window.addEventListener('resize', fitPublicationLines);
  }
  window.addEventListener('load', fitPublicationLines);
})();
