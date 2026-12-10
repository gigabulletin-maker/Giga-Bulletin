/* ---------------- TREE BRANCH BUILDER ---------------- */
(function(){
  const BROWN = '#6b4226', LEAF = '#a9773f', PAPER = '#fffcf3', H = 110;
  const NS = 'http://www.w3.org/2000/svg';

  function rng(seed){ let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return ()=> (s = s * 16807 % 2147483647) / 2147483647; }

  function bez(p0,p1,p2,p3,t){
    const u = 1 - t;
    return {
      x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
      y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y
    };
  }
  const f = v => Math.round(v * 10) / 10;

  function build(el, idx){
    const W = el.clientWidth;
    if (!W) return;
    const n = parseInt(el.dataset.n, 10) || 1;
    const toFooter = el.dataset.end === 'footer';
    const rand = rng(idx * 131 + 17);

    const gap = n === 1 ? 0 : Math.min(0.3, 0.68 / (n - 1));
    const spacing = n === 1 ? W * 0.5 : W * gap;
    const twigCount = n === 1 ? 4 : (n <= 3 ? 3 : 2);
    const trunkW = n === 1 ? 5 : (n === 2 ? 4.4 : 3.8);

    let paths = '', leaves = '', knots = '';

    for (let i = 0; i < n; i++){
      const x = W * (0.5 + (i - (n - 1) / 2) * gap);
      const sw = (i % 2 ? 1 : -1) * (10 + rand() * 9);
      const P0 = {x:x,      y:0},
            P1 = {x:x + sw, y:H * 0.3},
            P2 = {x:x - sw, y:H * 0.7},
            P3 = {x:x,      y:H};
      paths += '<path d="M'+f(P0.x)+' 0 C'+f(P1.x)+' '+f(P1.y)+' '+f(P2.x)+' '+f(P2.y)+' '+f(P3.x)+' '+H+'" stroke-width="'+trunkW+'"/>';

      /* twigs alternate sides and get shorter when strands are close together */
      let side = (i + idx) % 2 ? 1 : -1;
      for (let k = 0; k < twigCount; k++){
        const t = 0.16 + (k + 0.5) * (0.72 / twigCount) + (rand() - 0.5) * 0.06;
        const p = bez(P0,P1,P2,P3,t);
        const maxL = n === 1 ? 62 + rand() * 34 : Math.min(spacing * 0.38, 44) + rand() * 8;
        const ex = p.x + side * maxL;
        const ey = Math.max(8, p.y - 8 - rand() * 16);
        const cx = p.x + side * maxL * 0.55, cy = p.y + 2;
        paths += '<path d="M'+f(p.x)+' '+f(p.y)+' Q'+f(cx)+' '+f(cy)+' '+f(ex)+' '+f(ey)+'" stroke-width="'+(k % 2 ? 2.2 : 2.8)+'"/>';
        const ang = Math.atan2(ey - cy, ex - cx) * 180 / Math.PI;
        leaves += '<ellipse cx="'+f(ex)+'" cy="'+f(ey)+'" rx="'+f(6.5 + rand()*2.5)+'" ry="3.2" transform="rotate('+f(ang)+' '+f(ex)+' '+f(ey)+')"/>';
        side = -side;
      }

      /* knots where the strand meets the blocks */
      knots += '<circle cx="'+f(x)+'" cy="0" r="9" fill="'+PAPER+'" stroke="'+BROWN+'" stroke-width="1"/><circle cx="'+f(x)+'" cy="0" r="4.6" fill="'+BROWN+'"/>';
      if (!toFooter){
        knots += '<circle cx="'+f(x)+'" cy="'+H+'" r="9" fill="'+PAPER+'" stroke="'+BROWN+'" stroke-width="1"/><circle cx="'+f(x)+'" cy="'+H+'" r="4.6" fill="'+BROWN+'"/>';
      }
    }

    el.innerHTML =
      '<svg viewBox="0 0 '+f(W)+' '+H+'" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="'+BROWN+'" stroke-linecap="round">'+paths+'</g>' +
      '<g fill="'+LEAF+'">'+leaves+'</g>' + knots + '</svg>';
    el.dataset.w = W;
  }

  const branches = Array.from(document.querySelectorAll('.branch[data-n]'));
  function buildAll(force){
    branches.forEach((el, i)=>{ if (force || el.dataset.w != el.clientWidth) build(el, i); });
  }
  buildAll(true);
  let rt; window.addEventListener('resize', ()=>{ clearTimeout(rt); rt = setTimeout(()=>buildAll(false), 120); });
})();

/* ---------------- REVEAL ON SCROLL ---------------- */
(function(){
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if (en.isIntersecting){
        en.target.classList.add('in'); io.unobserve(en.target);
        en.target.addEventListener('transitionend', ()=>{ en.target.style.willChange = 'auto'; }, {once:true});
      }
    });
  }, {threshold:0.08, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();

/* ---------------- FOOTER TICKER ---------------- */
(function(){
  const wrapper = document.getElementById('tickerWrapper');
  const ticker  = document.getElementById('ticker');

  /* clone the set twice so the loop is seamless on wide screens */
  const originals = Array.from(ticker.children);
  const n = originals.length;
  for (let k = 0; k < 2; k++){
    originals.forEach(el=>{
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden','true');
      c.tabIndex = -1;
      ticker.appendChild(c);
    });
  }

  let autoSpeed = 0.6;
  let pos = 0, dragging = false, startX = 0, startPos = 0, period = 0, dragMoved = false;
  let tickerVisible = true;

  if ('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      entries.forEach(en=>{ tickerVisible = en.isIntersecting; });
    }, {threshold:0}).observe(wrapper);

    const btnObserver = new IntersectionObserver(entries=>{
      entries.forEach(en=>{ en.target.classList.toggle('offscreen', !en.isIntersecting); });
    }, {root:wrapper, threshold:0});
    Array.from(ticker.children).forEach(btn=>btnObserver.observe(btn));
  }

  function measure(){
    period = ticker.children[n].offsetLeft - ticker.children[0].offsetLeft;
  }
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  function wrapPos(){
    if (period <= 0) return;
    if (pos <= -period) pos += period;
    if (pos > 0) pos -= period;
  }
  function render(){ ticker.style.transform = 'translateX(' + pos + 'px)'; }

  function frame(){
    if (!dragging && tickerVisible){ pos -= autoSpeed; wrapPos(); render(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function dragStart(x){ dragging = true; dragMoved = false; startX = x; startPos = pos; wrapper.classList.add('dragging'); }
  function dragMove(x){
    if (!dragging) return;
    const dx = x - startX;
    if (Math.abs(dx) > 3) dragMoved = true;
    pos = startPos + dx; wrapPos(); render();
  }
  function dragEnd(){ dragging = false; wrapper.classList.remove('dragging'); }

  wrapper.addEventListener('mousedown', e=>{ dragStart(e.clientX); e.preventDefault(); });
  window.addEventListener('mousemove', e=>{ if (dragging) dragMove(e.clientX); });
  window.addEventListener('mouseup', dragEnd);

  wrapper.addEventListener('click', e=>{
    if (dragMoved){ e.preventDefault(); e.stopPropagation(); }
  }, true);

  wrapper.addEventListener('touchstart', e=>dragStart(e.touches[0].clientX), {passive:true});
  wrapper.addEventListener('touchmove',  e=>dragMove(e.touches[0].clientX), {passive:true});
  wrapper.addEventListener('touchend', dragEnd);
  wrapper.addEventListener('touchcancel', dragEnd);

  wrapper.addEventListener('wheel', e=>{
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)){
      pos -= e.deltaX; wrapPos(); render(); e.preventDefault();
    }
  }, {passive:false});
})();

/* ---------------- POPUP: first at 70s, then 50s after every close ---------------- */
(function(){
  const overlay  = document.getElementById('popupOverlay');
  const closeBtn = document.getElementById('popupClose');
  let timer = null;

  function showPopup(){ overlay.style.display = 'flex'; }
  function hidePopup(){
    overlay.style.display = 'none';
    clearTimeout(timer);
    timer = setTimeout(showPopup, 180000);   // repeat after 180 sec
  }

  timer = setTimeout(showPopup, 240000);     // first appearance after 240 sec

  closeBtn.addEventListener('click', hidePopup);
  overlay.addEventListener('click', e=>{ if (e.target === overlay) hidePopup(); });
  document.addEventListener('keydown', e=>{
    if (e.key === 'Escape' && overlay.style.display === 'flex') hidePopup();
  });
})();
