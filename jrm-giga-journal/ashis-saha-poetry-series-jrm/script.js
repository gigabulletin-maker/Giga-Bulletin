(function () {
  const popup = document.getElementById('contributePop');
  const closeBtn = document.getElementById('contributePopClose');
  const contributeLink = document.getElementById('contributePopLink');
  if (!popup || !closeBtn) return;
  let timer;
  function showPopup() { popup.style.display = 'flex'; }
  function hidePopup() {
    popup.style.display = 'none';
    clearTimeout(timer);
    timer = setTimeout(showPopup, 180000); // reappears 180s after closing
  }
  timer = setTimeout(showPopup, 240000); // first appearance: 240s after load
  closeBtn.addEventListener('click', hidePopup);
  if (contributeLink) contributeLink.addEventListener('click', hidePopup);
  popup.addEventListener('click', function (e) { if (e.target === popup) hidePopup(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && popup.style.display === 'flex') hidePopup();
  });
  // pause animations while a section is outside the viewport (saves CPU/GPU on mobile)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('offscreen', !en.isIntersecting); });
    }, { rootMargin: '120px 0px' });
    document.querySelectorAll('.hero, .poem, .image-paper, .supplied-footer').forEach(function (el) { io.observe(el); });
  }
})();
