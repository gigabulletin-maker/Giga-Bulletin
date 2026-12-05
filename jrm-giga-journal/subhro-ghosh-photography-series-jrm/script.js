const PH=[
['1naH-G3-8tKoBswZXCXolqBakzDsA4SuC','ভেঙচি'],
['17XJ1npFaHWMnrUO6E9SUS0ntp5zuM43e','ছবিটার দিকে তাকিয়ে থাকলে একটা মুখ ফুটে উঠবে'],
['1D6yHO7qQ8Ea2iNbXf2XTAG_QQ6x0zWnq','গোঁফের দালি না দালির গোঁফ'],
['1fcNFqK9exa2Zy3ClkEz70gABTLrbnIZs','চাঁদখাই পাখি'],
['1TDXZ6lOy4_iVEts2sSPqSFgY7AEegnVk','শিকারী'],
['1BP7t-Zd0Ri6KiT28SCrp37SANUAJmXqu','পাতা হাঁস'],
['1HB9jMRMiyshmoWkN-1urnnCEta4Jtg0o','Peacock']
];
const LAST=PH.length-1;
const src=(i,w)=>'https://lh3.googleusercontent.com/d/'+PH[i][0]+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const $=id=>document.getElementById(id);
$('order').href='https://wa.me/918918802416?text='+encodeURIComponent('গিগা বুলেটিনে প্রকাশিত ছবিগুলির ফোটোবুক আমি কিনতে চাই।');

/* gallery */
const GW=innerWidth<640?720:1000,frag=document.createDocumentFragment();
PH.forEach((p,i)=>{
  const f=document.createElement('figure');f.className='pr';
  const m=document.createElement('div');m.className='mat';m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-label',p[1]+' — বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<2?'eager':'lazy';im.decoding='async';im.alt=p[1];im.draggable=false;im.src=src(i,GW);
  m.appendChild(im);m.onclick=()=>openLb(i);m.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(i)}};
  const w=document.createElement('div');w.className='fr';const c=document.createElement('div');c.className='plate';c.textContent=p[1];w.append(m,c);f.appendChild(w);frag.appendChild(f);
});
$('cols').appendChild(frag);

/* lightbox */
const lb=$('lb'),stage=$('stage'),strip=$('strip'),dots=$('dots'),lcap=$('lcap');
const figs=[],imgs=PH.map((p,i)=>{
  const s=document.createElement('div');s.className='slide';
  const f=document.createElement('figure');f.className='zf';
  const im=document.createElement('img');im.draggable=false;im.decoding='async';im.alt=p[1];
  f.appendChild(im);s.appendChild(f);strip.appendChild(s);figs.push(f);return im;
});
const dotEls=PH.map((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',p[1]);b.onclick=()=>go(i);dots.appendChild(b);return b});
const big=()=>innerWidth<760?1200:1800,W=()=>stage.clientWidth;
const got=new Set(),sharp=new Set();let cur=0,s=1,tx=0,ty=0;
const MAXZ=3;
function need(k){if(k<0||k>LAST||got.has(k))return;got.add(k);imgs[k].src=src(k,GW)}
function sharpen(k){if(sharp.has(k))return;sharp.add(k);const u=src(k,big()),t=new Image();t.onload=()=>{imgs[k].src=u};t.src=u}
function place(anim){strip.style.transition=anim?'transform .36s cubic-bezier(.2,.8,.2,1)':'none';strip.style.transform='translate3d('+(-cur*W())+'px,0,0)'}
function mark(){dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);k===cur?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current')});lcap.textContent=PH[cur][1]}

/* limited zoom: 1x–3x */
let zr=0;function applyZ(){if(zr)return;zr=requestAnimationFrame(()=>{zr=0;figs[cur].style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')'})}
function clampPan(){const f=figs[cur],mx=(s-1)*f.offsetWidth/2,my=(s-1)*f.offsetHeight/2;tx=Math.max(-mx,Math.min(mx,tx));ty=Math.max(-my,Math.min(my,ty))}
function setZ(n){s=Math.max(1,Math.min(MAXZ,n));if(s===1){tx=ty=0}clampPan();applyZ()}
function resetZ(){if(zr){cancelAnimationFrame(zr);zr=0}figs.forEach(f=>f.style.transform='');s=1;tx=ty=0}

function go(j){resetZ();cur=Math.max(0,Math.min(LAST,j));mark();need(cur);need(cur+1);need(cur-1);place(true);sharpen(cur);setTimeout(()=>{need(cur+2);need(cur-2)},400)}
function openLb(i){lb.classList.add('on');document.body.classList.add('lbopen');document.body.style.overflow='hidden';resetZ();cur=Math.max(0,Math.min(LAST,i));mark();need(cur);need(cur+1);need(cur-1);place(false);sharpen(cur);$('cx').focus()}
function closeLb(){lb.classList.remove('on');document.body.classList.remove('lbopen');document.body.style.overflow='';resetZ()}
$('cx').onclick=closeLb;
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight'&&s===1)go(cur+1);if(e.key==='ArrowLeft'&&s===1)go(cur-1)});
addEventListener('resize',()=>{if(lb.classList.contains('on'))place(false)},{passive:true});

/* ctrl + wheel (also trackpad pinch) */
lb.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();setZ(s*Math.exp(-e.deltaY*.01))},{passive:false});
['gesturestart','gesturechange'].forEach(t=>lb.addEventListener(t,e=>e.preventDefault()));
stage.addEventListener('dblclick',()=>setZ(s>1?1:2));

/* pointers: swipe (1x), pan (zoomed), pinch (two fingers) */
const pts=new Map();let mode=null,x0=0,y0=0,dx=0,t0=0,base=0,raf=0,d0=1,s0=1,tx0=0,ty0=0;
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  try{stage.setPointerCapture(e.pointerId)}catch(_){}
  if(pts.size===2){
    if(mode==='swipe'){if(raf){cancelAnimationFrame(raf);raf=0}place(true)}
    const [a,b]=[...pts.values()];d0=Math.hypot(a.x-b.x,a.y-b.y)||1;s0=s;mode='pinch';return;
  }
  if(pts.size>2)return;
  x0=e.clientX;y0=e.clientY;
  if(s>1){mode='pan';tx0=tx;ty0=ty}
  else{mode='swipe';dx=0;t0=Date.now();base=new DOMMatrix(getComputedStyle(strip).transform).m41;strip.style.transition='none';strip.style.transform='translate3d('+base+'px,0,0)';stage.style.cursor='grabbing'}
});
stage.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId))return;
  pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(mode==='pinch'&&pts.size===2){const [a,b]=[...pts.values()];setZ(s0*Math.hypot(a.x-b.x,a.y-b.y)/d0)}
  else if(mode==='pan'){tx=tx0+e.clientX-x0;ty=ty0+e.clientY-y0;clampPan();applyZ()}
  else if(mode==='swipe'){
    dx=e.clientX-x0;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;let x=base+dx;const min=-LAST*W();if(x>0)x/=3;else if(x<min)x=min+(x-min)/3;strip.style.transform='translate3d('+x+'px,0,0)'});
  }
});
function endPtr(e){
  if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
  if(mode==='swipe'){
    stage.style.cursor='';if(raf){cancelAnimationFrame(raf);raf=0}
    const v=Math.abs(dx)/Math.max(1,Date.now()-t0),moved=(base+dx)/-W();let j=Math.round(moved);
    if(v>.35&&Math.abs(dx)>24)j=dx<0?Math.ceil(moved-.001):Math.floor(moved+.001);
    mode=null;go(j);
  }else if(mode==='pinch'&&pts.size===1){
    const p=[...pts.values()][0];
    if(s>1){mode='pan';x0=p.x;y0=p.y;tx0=tx;ty0=ty}else mode='wait';
  }else if(pts.size===0)mode=null;
}
stage.addEventListener('pointerup',endPtr);stage.addEventListener('pointercancel',endPtr);

/* pause header animation off-screen */
if('IntersectionObserver' in window){
  new IntersectionObserver(([e])=>$('top').classList.toggle('paused',!e.isIntersecting)).observe($('top'));
}

/* popup: first after 2 min, then 3 min after every close */
(function(){
  const pop=$('pop');let timer=setTimeout(show,120000);
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,180000)}
  $('pclose').onclick=hide;
  pop.addEventListener('click',e=>{if(e.target===pop)hide()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
