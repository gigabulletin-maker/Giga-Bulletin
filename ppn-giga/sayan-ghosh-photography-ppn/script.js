
const IDS=['1WoptsvFX-27WuiNSc4cyEG7JXMDNUdMl','1rz25GGQGlsv94EFx1ZtS75dyhDBJhJ_i','1C4c6ART8qTT7XxbKUCW5NGoqGIGpbCSb','1ih5iloT8V-pqcTlZoBU0cudTr93yC0Wn'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const $=id=>document.getElementById(id);

/* fractured wall: shards share vertices, drift apart on scroll, crack lines draw along the seams */
const P={a:[0,0],b:[46,0],c:[100,0],d:[100,40],e:[100,100],f:[55,100],g:[0,100],h:[0,52],i:[40,30],j:[68,44],k:[34,68],l:[70,80]};
const SH=[['abih',-46,-30,-3,.05],['bcdji',30,-52,2,.12],['hijk',-14,10,-1,0],['hkg',-52,40,3,.1],['kjlfg',-6,52,-2,.06],['jdefl',50,26,3,.14]];
const wall=$('wall');
wall.innerHTML=SH.map((s,n)=>'<div class="sh" style="--c:polygon('+[...s[0]].map(k=>P[k][0]+'% '+P[k][1]+'%').join(',')+');--w:'+s[4]+';--a:-'+n*1.7+'s;--dx:'+s[1]+';--dy:'+s[2]+';--r:'+s[3]+'"></div>').join('');
let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
const jag=(p,q)=>{let d='M'+p[0]+' '+p[1];for(let t=1;t<=5;t++){const u=t/5,o=t<5?(rnd()-.5)*3.2:0;d+='L'+(p[0]+(q[0]-p[0])*u+o).toFixed(1)+' '+(p[1]+(q[1]-p[1])*u+o).toFixed(1)}return d};
$('cr').innerHTML=['bi','ih','ij','jd','hk','kj','kg','jl','lf'].map((e,n)=>{const d=jag(P[e[0]],P[e[1]]),s=' pathLength="1" d="'+d+'" style="--d:'+(n*.55).toFixed(2)+'s"';return'<path class="l"'+s+'/><path class="k"'+s+'/>'}).join('');
const cov=$('top'),shs=[...wall.children];let tick=0,lastP=-1;
addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;
  const p=+Math.min(1,Math.max(0,scrollY/(innerHeight*.55))).toFixed(3);if(p===lastP)return;lastP=p;
  shs.forEach((e,n)=>{const q=SH[n];e.style.translate=(q[1]*p)+'px '+(q[2]*p)+'px';e.style.rotate=(q[3]*p)+'deg'})})},{passive:true});

/* gallery */
const cols=$('cols'),GW=innerWidth<640?720:1000,frag=document.createDocumentFragment();
IDS.forEach((id,i)=>{
  const f=document.createElement('figure');f.className='cv';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','ছবি '+bn(i+1)+' বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<2?'eager':'lazy';im.decoding='async';im.alt='ছবি '+bn(i+1);im.draggable=false;im.src=src(id,GW);
  f.appendChild(im);f.onclick=()=>openLb(i);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(i)}};
  frag.appendChild(f);
});
cols.appendChild(frag);

/* lightbox */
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
function place(anim){strip.style.transition=anim?'transform .36s cubic-bezier(.2,.8,.2,1)':'none';strip.style.transform='translate3d('+(-cur*W())+'px,0,0)'}
function mark(){dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);k===cur?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current')})}
function go(j){cur=Math.max(0,Math.min(LAST,j));mark();need(cur);need(cur+1);need(cur-1);place(true);sharpen(cur)}
function openLb(i){lb.classList.add('on');document.body.classList.add('lbopen');document.body.style.overflow='hidden';cur=Math.max(0,Math.min(LAST,i));mark();need(cur);need(cur+1);need(cur-1);place(false);sharpen(cur);$('cx').focus()}
function closeLb(){lb.classList.remove('on');document.body.classList.remove('lbopen');document.body.style.overflow=''}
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

/* pause animations off-screen */
if('IntersectionObserver' in window){
  const io=(el,cls)=>new IntersectionObserver(([e])=>el.classList.toggle(cls,!e.isIntersecting)).observe(el);
  io(cov,'paused');io(document.querySelector('.contribute'),'off');
}

/* popup: first after 70s, again 50s after closing */
(function(){
  const pop=$('pop');let timer=setTimeout(show,70000);
  function show(){if(lb.classList.contains('on')){timer=setTimeout(show,5000);return}pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,50000)}
  $('pclose').onclick=hide;
  pop.addEventListener('click',e=>{if(e.target===pop)hide()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
