
const BANNER_ID="11oiSAP55lB_35yeI3hTD2JL1q8QiSO4M";
const POETS = window.GIGA_TRANSLATION_POETS || [];
function imgUrl(id,w){return `https://lh3.googleusercontent.com/d/${id}=w${w}`}

/* One function builds every poet card — the whole page's poet UI runs through this. */
function buildPosterFrame(poet){
  const frame=document.createElement('div');
  frame.className='poster-frame';

  const link=document.createElement('a');
  link.className='poster-link';
  link.href=poet.link;
  link.target='_self';
  link.rel='noopener noreferrer';
  link.setAttribute('aria-label',`${poet.poetName}${poet.translatorName?', অনুবাদ '+poet.translatorName:''}, সম্পূর্ণ পড়ুন`);

  const bgLayer=document.createElement('div');
  bgLayer.className='bg-layer';
  const bgImg=document.createElement('img');
  bgImg.alt='';
  bgImg.decoding='async';
  bgImg.loading='lazy';
  bgImg.fetchPriority='low';
  // Background slide image: higher resolution since it's stretched to 150% width and drifts across the whole card.
  if(poet.driveId) bgImg.dataset.src=imgUrl(poet.driveId,800);
  bgImg.addEventListener('load',()=>bgImg.classList.add('is-loaded'),{once:true});
  bgLayer.appendChild(bgImg);

  const scrim=document.createElement('div');
  scrim.className='scrim';

  const content=document.createElement('div');
  content.className='content';

  const gemWrap=document.createElement('div');
  gemWrap.className='gem-wrap';
  const gemImg=document.createElement('img');
  gemImg.className='gem-img';
  gemImg.decoding='async';
  gemImg.alt=`${poet.poetName} — কবিতার অলঙ্করণ`;
  // Small foreground gem thumbnail: stays lightweight at 300px, it's never shown large.
  if(poet.driveId) gemImg.dataset.src=imgUrl(poet.driveId,300);
  gemImg.addEventListener('load',()=>gemImg.classList.add('is-loaded'),{once:true});
  gemWrap.appendChild(gemImg);

  const textCard=document.createElement('div');
  textCard.className='text-card';
  const roleLine=document.createElement('p');
  roleLine.className='credit-line';
  roleLine.innerHTML=`<span class="label-tag">${poet.role}:</span><span class="name">${poet.poetName}</span>`;
  textCard.appendChild(roleLine);
  if(poet.translatorName){
    const transLine=document.createElement('p');
    transLine.className='credit-line';
    transLine.innerHTML=`<span class="label-tag">অনুবাদ:</span><span class="name">${poet.translatorName}</span>`;
    textCard.appendChild(transLine);
  }

  if(poet.driveId) content.appendChild(gemWrap);
  else content.style.justifyContent='center';
  content.appendChild(textCard);
  link.appendChild(bgLayer);
  link.appendChild(scrim);
  link.appendChild(content);
  frame.appendChild(link);
  return frame;
}

/* ---------- Hero banner image ---------- */
const bannerImg=document.getElementById('bannerImg');
bannerImg.addEventListener('load',()=>bannerImg.classList.add('is-loaded'),{once:true});
bannerImg.src=imgUrl(BANNER_ID,1200);

/* ================================================================
   POET-NAME SLIDER — text only, no images, so this costs almost
   nothing to load. Each row's content is duplicated once so the
   loop wraps seamlessly; a single requestAnimationFrame loop per
   row auto-scrolls it, and pointer events (covers mouse + touch
   in one code path) let people drag it directly.
   ================================================================ */
function buildNameTrack(trackEl, names, dir){
  trackEl.innerHTML='';
  const list=[...names, ...names]; // duplicated for a seamless loop
  list.forEach(poet=>{
    const a=document.createElement('a');
    a.className='name-btn';
    a.href=poet.link;
    a.target='_self';
    a.rel='noopener noreferrer';
    a.draggable=false; // stop the browser's native "drag a link" gesture from hijacking our pointer drag
    a.textContent=poet.poetName;
    trackEl.appendChild(a);
  });
  trackEl.addEventListener('dragstart',e=>e.preventDefault());

  let pos=0,dragging=false,startX=0,startPos=0,moved=0;
  const speed=dir*0.4; // px per frame, gentle
  const loopWidth=trackEl.scrollWidth/2;

  function tick(){
    if(!dragging) pos-=speed;
    // keep pos inside (-loopWidth, 0] so translation always stays in the duplicated range
    pos=((pos%loopWidth)+loopWidth)%loopWidth-loopWidth;
    trackEl.style.transform=`translate3d(${pos}px,0,0)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  trackEl.addEventListener('pointerdown',e=>{
    dragging=true;moved=0;
    startX=e.clientX;startPos=pos;
    // Listen on window (not via setPointerCapture) so drag tracking works
    // without retargeting the eventual click away from the tapped <a> —
    // pointer capture on trackEl was making every click land on the
    // container instead of the poet's link, silently killing navigation.
    window.addEventListener('pointermove',onMove);
    window.addEventListener('pointerup',onUp);
    window.addEventListener('pointercancel',onUp);
  });
  function onMove(e){
    if(!dragging)return;
    e.preventDefault();
    const dx=e.clientX-startX;
    moved=Math.max(moved,Math.abs(dx));
    pos=startPos+dx;
  }
  function onUp(){
    dragging=false;
    window.removeEventListener('pointermove',onMove);
    window.removeEventListener('pointerup',onUp);
    window.removeEventListener('pointercancel',onUp);
  }
  trackEl.addEventListener('click',e=>{
    if(moved>6)e.preventDefault(); // a real drag shouldn't also open the link
  });
}
buildNameTrack(document.getElementById('nameTrackA'),POETS,1);

/* ---------- Poet grid, lazy-loaded via a single observer ---------- */
const poetGrid=document.getElementById('poetGrid');
const frag=document.createDocumentFragment();
POETS.forEach(p=>frag.appendChild(buildPosterFrame(p)));
poetGrid.appendChild(frag);

const cardObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const frame=entry.target;
    const bgImg=frame.querySelector('.bg-layer img');
    const gemImg=frame.querySelector('.gem-img');
    if(bgImg && bgImg.dataset.src){bgImg.src=bgImg.dataset.src;bgImg.removeAttribute('data-src');}
    if(gemImg && gemImg.dataset.src){gemImg.src=gemImg.dataset.src;gemImg.removeAttribute('data-src');}
    frame.classList.add('is-visible');
    cardObserver.unobserve(frame);
  });
},{rootMargin:'200px 0px'});
document.querySelectorAll('.poet-grid .poster-frame').forEach(f=>cardObserver.observe(f));