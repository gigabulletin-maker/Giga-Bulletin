
const IDS=['11KesoW0qhMP36LCI1g_b8x6yfhQgYXr6','1xyggGcg3rCtaH8iOsQXoMcF9NCGwJJYX','1ofrTw8gI8jdRTlCvwAuXv_xJgRlSVVNF','16ddfJl4t7A3sLF5p3Cvx3lrnEz_DidMr','1DWFxUi54Oafi9Mm_dP1X3-vRrEYlpgYG','1oB0lVitxHggOKizlQIo-xrIQhhAQW9kT','1YbW-In2EuWluiU5vMzrKReHkKVihxwTF','15n9pAzmbyc_S3RBH4mHEKfga9175Ebqq','1ZF2mg-piYrconx-yuHyaeBAWFUkoACaq','1MyBf2iP-Iig3Zm8Gwe0uPe_gZTdwJ26T'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const $=id=>document.getElementById(id);

/* gallery */
const cols=$('cols'),GW=innerWidth<640?720:1000,frag=document.createDocumentFragment();
IDS.forEach((id,i)=>{
  const f=document.createElement('figure');f.className='cv';f.dataset.index=String(i+1).padStart(2,'0');f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','ছবি '+bn(i+1)+' বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<2?'eager':'lazy';im.decoding='async';im.alt='ছবি '+bn(i+1);im.draggable=false;im.src=src(id,GW);
  f.appendChild(im);f.onclick=()=>openLb(i);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(i)}};
  frag.appendChild(f);
});
cols.appendChild(frag);

/* lightbox: lazy sliding strip */
const lb=$('lb'),stage=$('stage'),strip=$('strip'),dots=$('dots'),LAST=IDS.length-1;
const imgs=IDS.map((_,i)=>{
  const s=document.createElement('div');s.className='slide';
  const f=document.createElement('figure');f.className='cv';
  const im=document.createElement('img');im.draggable=false;im.decoding='async';im.alt='ছবি '+bn(i+1);
  f.appendChild(im);s.appendChild(f);strip.appendChild(s);return im;
});
const dotEls=IDS.map((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','ছবি '+bn(i+1));b.onclick=()=>go(i);dots.appendChild(b);return b});
const big=()=>innerWidth<760?1200:1800,W=()=>stage.clientWidth;
const got=new Set(),sharp=new Set();let cur=0;
function need(k){if(k<0||k>LAST||got.has(k))return;got.add(k);imgs[k].src=src(IDS[k],GW)}
function sharpen(k){if(sharp.has(k))return;sharp.add(k);const u=src(IDS[k],big()),t=new Image();t.onload=()=>{imgs[k].src=u};t.src=u}
function place(anim,extra){strip.style.transition=anim?'transform .36s cubic-bezier(.2,.8,.2,1)':'none';strip.style.transform='translate3d('+(-cur*W()+(extra||0))+'px,0,0)'}
function mark(){dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);k===cur?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current')})}
function go(j){cur=Math.max(0,Math.min(LAST,j));mark();need(cur);need(cur+1);need(cur-1);place(true);sharpen(cur);setTimeout(()=>{need(cur+2);need(cur-2)},400)}
function openLb(i){lb.classList.add('on');document.body.classList.add('lbopen');eyeRun();document.body.style.overflow='hidden';cur=Math.max(0,Math.min(LAST,i));mark();need(cur);need(cur+1);need(cur-1);place(false);sharpen(cur);$('cx').focus()}
function closeLb(){lb.classList.remove('on');document.body.classList.remove('lbopen');eyeRun();document.body.style.overflow=''}
$('cx').onclick=closeLb;
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
addEventListener('resize',()=>{if(lb.classList.contains('on'))place(false)},{passive:true});

/* drag / swipe */
let x0=0,dx=0,t0=0,base=0,dr=false,raf=0;
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  dr=true;x0=e.clientX;dx=0;t0=Date.now();
  base=new DOMMatrix(getComputedStyle(strip).transform).m41;
  strip.style.transition='none';strip.style.transform='translate3d('+base+'px,0,0)';
  try{stage.setPointerCapture(e.pointerId)}catch(_){}stage.style.cursor='grabbing';
});
stage.addEventListener('pointermove',e=>{
  if(!dr)return;dx=e.clientX-x0;
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;
    let x=base+dx;const min=-LAST*W();if(x>0)x/=3;else if(x<min)x=min+(x-min)/3;
    strip.style.transform='translate3d('+x+'px,0,0)';
  });
});
function endDrag(){
  if(!dr)return;dr=false;stage.style.cursor='';if(raf){cancelAnimationFrame(raf);raf=0}
  const v=Math.abs(dx)/Math.max(1,Date.now()-t0),moved=(base+dx)/-W();
  let j=Math.round(moved);
  if(v>.35&&Math.abs(dx)>24)j=dx<0?Math.ceil(moved-.001):Math.floor(moved+.001);
  go(j);
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);

/* lens (SMIL) pauses off-screen, while viewer is open, and for reduced motion */
const eyeSvg=document.querySelector('.eye-svg'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let eyeSeen=true;
function eyeRun(){if(!eyeSvg)return;(eyeSeen&&!lb.classList.contains('on')&&!rm)?eyeSvg.unpauseAnimations():eyeSvg.pauseAnimations()}
eyeRun();
/* pause animations when off-screen */
if('IntersectionObserver' in window){
  const io=(el,cls)=>new IntersectionObserver(([e])=>el.classList.toggle(cls,!e.isIntersecting)).observe(el);
  new IntersectionObserver(([e])=>{eyeSeen=e.isIntersecting;eyeRun()}).observe($('top'));io($('top'),'paused');io(document.querySelector('.contribute'),'off');
}

/* popup: first after 70s, again 50s after closing */
(function(){
  const pop=$('pop');let timer=setTimeout(show,70000);
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,50000)}
  $('pclose').onclick=hide;
  pop.addEventListener('click',e=>{if(e.target===pop)hide()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
