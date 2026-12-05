/* ============================================================
   FLIPBOOK
   ============================================================ */
const driveIds = [
"1bHuq9p7JKIWMtufGeeSb-lX7B1mbg3ox",
"1Bcy8CMg3m9zzB6rwr1qbi5o6tKhcmWlC",
"1NZI-k0FiILje0Oe-1ydOq1lIj4QUxbzk",
"1_KTiFEew__xMw0bmT-_nWUIUlneYcRrW",
"17Ijja9vdwRwWUhTJ8PPAr3D8CtZfjRot",
"1dSOS2Su6ohCuuc3PeR5TKL28Rf9wIOve",
"1ofzv-Fxmh8zP8n6smYQQvUEuSsMhMM7f"
];

const urls = driveIds.map(id => `https://lh3.googleusercontent.com/d/${id}`);

const zoomWrap = document.getElementById('zoomWrap');
const stage = document.getElementById('stage');
const dotsEl = document.getElementById('dots');
let current = 0;
const N = urls.length;

// Pick a request width based on the viewport, so small phones don't pull
// full desktop-size images. Desktop/tablet behaviour (and zoom crispness)
// stays exactly as before.
function pickWidth(){
  const w = window.innerWidth;
  if (w <= 480) return 1100;
  if (w <= 900) return 1400;
  return 1600;
}
const IMG_W = pickWidth();

function optimizedUrl(u){
  return u + '=w' + IMG_W;
}

urls.forEach((u,i)=>{
  const p = document.createElement('div');
  p.className = 'page';
  p.style.zIndex = N - i;
  p.dataset.idx = i;
  // Images are not fetched yet — only their target URL is stored in
  // data-src. ensureLoaded() below fills in src just-in-time.
  p.innerHTML = `<div class="imgbox"><img data-src="${optimizedUrl(u)}" decoding="async" draggable="false"><div class="shade"></div></div><div class="pageBack"><div class="imgbox"><img data-src="${optimizedUrl(u)}" decoding="async" draggable="false"></div></div><div class="corner"></div>`;
  zoomWrap.appendChild(p);
  const d = document.createElement('div');
  d.className = 'dot' + (i===0?' active':'');
  dotsEl.appendChild(d);
});
const pages = [...zoomWrap.querySelectorAll('.page')];
const dots = [...dotsEl.children];

// Only load a small window of pages around the current one, instead of
// all 7 pages (front+back = 14 images) at once. Neighbours are kept
// pre-loaded one step ahead so flipping still feels instant.
function ensureLoaded(i){
  if(i<0||i>=N) return;
  const p = pages[i];
  if(p.dataset.loaded) return;
  p.dataset.loaded = '1';
  const frontImg = p.querySelector('.imgbox img');
  const backImg = p.querySelector('.pageBack img');
  frontImg.loading = (i===current) ? 'eager' : 'lazy';
  frontImg.fetchPriority = (i===current) ? 'high' : 'low';
  frontImg.src = frontImg.dataset.src;
  backImg.loading = 'lazy';
  backImg.fetchPriority = 'low';
  backImg.src = backImg.dataset.src;
}
function preloadWindow(){
  for(let i=current-1;i<=current+2;i++) ensureLoaded(i);
}

function setFaces(p, deg){
  // Decide which face is actually facing the viewer at this angle, and show
  // only that one directly (don't rely on the browser's backface-visibility,
  // which some devices render inconsistently and can leave the mirrored
  // front image showing through instead of the readable back).
  const norm = Math.abs(((deg % 360) + 360) % 360);
  const backFacing = norm > 90 && norm < 270;
  p.querySelector('.imgbox').style.opacity = backFacing ? 0 : 1;
  p.querySelector('.pageBack').style.opacity = backFacing ? 1 : 0;
}

function render(){
  preloadWindow();
  pages.forEach(p=>{
    const i = +p.dataset.idx;
    const deg = i < current ? -180 : 0;
    p.style.transform = `rotateY(${deg}deg)`;
    p.style.zIndex = i < current ? i : N - i;
    p.style.willChange = (i===current || i===current-1) ? 'transform' : 'auto';
    p.querySelector('.shade').style.opacity = 0;
    setFaces(p, deg);
  });
  dots.forEach((d,i)=>d.classList.toggle('active', i===current));
  document.getElementById('prevBtn').disabled = current===0;
  document.getElementById('nextBtn').disabled = current===N;
}
function next(){ if(current<N){ current++; render(); } }
function prev(){ if(current>0){ current--; render(); } }
document.getElementById('nextBtn').onclick = next;
document.getElementById('prevBtn').onclick = prev;

const DRAG_MIN = 6;
const activePointers = new Map();
let startX=null, activePage=null, pageDragId=null, dragMoved=false;
let isPinching=false, lastDist=null, lastMidX=null, lastMidY=null;
let scale=1, panX=0, panY=0;

function clampPan(){
  const rect = stage.getBoundingClientRect();
  const maxX = (rect.width * (scale-1)) / (2*scale);
  const maxY = (rect.height * (scale-1)) / (2*scale);
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
}
function applyZoom(){
  clampPan();
  zoomWrap.style.transform = `scale(${scale}) translate(${panX}px,${panY}px)`;
}
function pinchDist(){
  const pts=[...activePointers.values()];
  return Math.hypot(pts[0].x-pts[1].x, pts[0].y-pts[1].y);
}
function pinchMid(){
  const pts=[...activePointers.values()];
  return { x:(pts[0].x+pts[1].x)/2, y:(pts[0].y+pts[1].y)/2 };
}
function cancelPageDrag(){
  if(activePage) activePage.classList.remove('dragging');
  render();
  activePage=null; startX=null; pageDragId=null; dragMoved=false;
}

pages.forEach(p=>{
  p.addEventListener('pointerdown', e=>{
    activePointers.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if(activePointers.size===2){
      cancelPageDrag();
      isPinching = true;
      lastDist = pinchDist();
      const mid = pinchMid();
      lastMidX = mid.x; lastMidY = mid.y;
      return;
    }
    if(activePointers.size===1 && !isPinching){
      const i = +p.dataset.idx;
      if(i!==current && i!==current-1) return;
      ensureLoaded(i);
      pageDragId = e.pointerId; startX = e.clientX; activePage = p; dragMoved=false;
    }
  });
});

window.addEventListener('pointermove', e=>{
  if(!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, {x:e.clientX, y:e.clientY});

  if(isPinching && activePointers.size>=2){
    const dist = pinchDist();
    const mid = pinchMid();
    if(lastDist){
      scale = Math.min(3, Math.max(1, scale * (dist/lastDist)));
    }
    if(lastMidX!==null){
      panX += (mid.x - lastMidX) / scale;
      panY += (mid.y - lastMidY) / scale;
    }
    if(scale===1){panX=0;panY=0;}
    applyZoom();
    lastDist = dist;
    lastMidX = mid.x; lastMidY = mid.y;
    return;
  }

  if(pageDragId===null || e.pointerId!==pageDragId || startX===null) return;
  const dx = e.clientX - startX;
  if(!dragMoved){
    if(Math.abs(dx) < DRAG_MIN) return;
    dragMoved = true;
    activePage.classList.add('dragging');
  }
  const i = +activePage.dataset.idx;
  const shade = activePage.querySelector('.shade');
  if(i===current){
    const deg = Math.max(-180, Math.min(0, dx/2));
    activePage.style.transform = `rotateY(${deg}deg)`;
    shade.style.opacity = Math.min(1, Math.abs(deg)/130);
  } else if(i===current-1){
    const deg = Math.max(-180, Math.min(0, -180+dx/2));
    activePage.style.transform = `rotateY(${deg}deg)`;
    shade.style.opacity = Math.min(1, (180-Math.abs(deg))/130);
  }
});

function endPointer(e){
  activePointers.delete(e.pointerId);
  if(isPinching){
    if(activePointers.size<2){ isPinching=false; lastDist=null; lastMidX=null; lastMidY=null; }
    return;
  }
  if(pageDragId===null || e.pointerId!==pageDragId) return;
  const dx = e.clientX - startX;
  if(activePage) activePage.classList.remove('dragging');
  if(dragMoved && Math.abs(dx) > 60){
    if(dx < 0) next(); else prev();
  } else {
    render();
  }
  startX=null; activePage=null; pageDragId=null; dragMoved=false;
}
window.addEventListener('pointerup', endPointer);
window.addEventListener('pointercancel', endPointer);

stage.addEventListener('wheel', e=>{
  if(!e.ctrlKey) return;
  e.preventDefault();
  scale = Math.min(3, Math.max(1, scale - e.deltaY*0.01));
  if(scale===1){panX=0;panY=0;}
  applyZoom();
}, {passive:false});

render();

/* ============================================================
   TICKER
   ============================================================ */
(function(){
  const wrapper = document.getElementById('tickerWrapper');
  const ticker  = document.getElementById('ticker');

  let autoSpeed   = 0.6;
  let pos         = 0;
  let dragging    = false;
  let startX2     = 0;
  let startPos    = 0;
  let halfWidth   = 0;
  let dragMoved2  = false;

  function measure(){
    halfWidth = ticker.scrollWidth / 2;
  }
  measure();
  window.addEventListener('resize', measure);

  function wrapPos(){
    if (halfWidth <= 0) return;
    if (pos <= -halfWidth) pos += halfWidth;
    if (pos > 0) pos -= halfWidth;
  }

  function renderTicker(){
    ticker.style.transform = 'translateX(' + pos + 'px)';
  }

  function frame(){
    if (!dragging){
      pos -= autoSpeed;
      wrapPos();
      renderTicker();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function dragStart(clientX){
    dragging  = true;
    dragMoved2 = false;
    startX2    = clientX;
    startPos  = pos;
    wrapper.classList.add('dragging');
  }

  function dragMove(clientX){
    if (!dragging) return;
    const dx = clientX - startX2;
    if (Math.abs(dx) > 3) dragMoved2 = true;
    pos = startPos + dx;
    wrapPos();
    renderTicker();
  }

  function dragEnd(){
    dragging = false;
    wrapper.classList.remove('dragging');
  }

  wrapper.addEventListener('mousedown', (e) => {
    dragStart(e.clientX);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) dragMove(e.clientX);
  });
  window.addEventListener('mouseup', dragEnd);

  wrapper.addEventListener('click', (e) => {
    if (dragMoved2){
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  wrapper.addEventListener('touchstart', (e) => {
    dragStart(e.touches[0].clientX);
  }, {passive:true});
  wrapper.addEventListener('touchmove', (e) => {
    dragMove(e.touches[0].clientX);
  }, {passive:true});
  wrapper.addEventListener('touchend', dragEnd);
  wrapper.addEventListener('touchcancel', dragEnd);

  wrapper.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)){
      pos -= e.deltaX;
      wrapPos();
      renderTicker();
      e.preventDefault();
    }
  }, {passive:false});
})();

/* ============================================================
   POPUP — first appearance at 120s, then every 90s after close
   ============================================================ */
(function(){
  const overlay = document.getElementById('popupOverlay');
  const box     = document.getElementById('popupBox');
  const closeBtn= document.getElementById('popupClose');

  function showPopup(){
    box.style.transform = 'scale(1)';
    overlay.style.display = 'flex';
  }

  function hidePopup(){
    overlay.style.display = 'none';
    setTimeout(showPopup, 90000);
  }

  setTimeout(showPopup, 120000);

  closeBtn.addEventListener('click', hidePopup);
  overlay.addEventListener('click', function(e){
    if (e.target === overlay) hidePopup();
  });
})();
