
  // embers rising in the hero
  const em = document.getElementById('embers'), r = Math.random;
  const emberCount = window.matchMedia('(max-width:768px)').matches ? 10 : 24;
  for (let i = 0; i < emberCount; i++) {
    const s = document.createElement('span');
    s.style.cssText = `left:${r()*100}%;--s:${2 + r()*4}px;--x:${(r()-.5)*180}px;animation-duration:${7 + r()*9}s;animation-delay:${-r()*16}s`;
    em.appendChild(s);
  }

  // lazy-load hero background
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target;
    if (e.isIntersecting) {
      io.unobserve(el);
      const u = `https://lh3.googleusercontent.com/d/${el.dataset.id}=w${el.dataset.w || 1200}`;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => { el.style.backgroundImage = `url("${u}")`; el.classList.add('is-ready'); };
      im.src = u;
    }
  }), { rootMargin: '300px' });
  document.querySelectorAll('.bg-pan').forEach(el => io.observe(el));



  // pause animations when sections are offscreen
  const po = new IntersectionObserver(entries => entries.forEach(e =>
    e.target.classList.toggle('is-paused', !e.isIntersecting)
  ));
  document.querySelectorAll('[data-watch]').forEach(el => po.observe(el));
