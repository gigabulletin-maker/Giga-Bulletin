document.documentElement.className=(innerWidth<760||matchMedia("(pointer:coarse)").matches)?"lite":"";

document.addEventListener("DOMContentLoaded", function () {
const IDS=['1tMtrgy3r9a_f92jgmjKod3lwyL5CDJkG','1mybD9-3j01JgVOP0OkD6SEgUvD6Kq0W1','19OGfCd1h2p9JC4lBs3kyKrJ0y0L9q6HY','1PBTBexu6bkAw4xBIK9KS0IK7m_ENcGd0','1PBTBexu6bkAw4xBIK9KS0IK7m_ENcGd0','1HS00Vn8Rfc93T8x1aEmoUAYIC5M-3-NM','1TJxBb-IchJs6JfjXmjitW9B-GQN27red','1r7gQj0K0kJ9oW6azXWBj8841-wbYqCEw'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* gallery: one image after another, top to bottom */
const cols=document.getElementById('cols'),GW=innerWidth<640?720:1000;
const rv='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hid');rv.unobserve(e.target)}}),{threshold:.08}):null;
IDS.forEach((id,i)=>{
  const f=document.createElement('figure');f.className='cv pic';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','পেইন্টিং '+bn(i+1)+' বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<1?'eager':'lazy';if(i<1)im.fetchPriority='high';im.decoding='async';im.alt='পেইন্টিং '+bn(i+1);im.draggable=false;im.src=src(id,GW);
    f.appendChild(im);f.onclick=()=>openLb(i);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(i)}};
  if(rv&&i>0){f.classList.add('hid');rv.observe(f)}
  cols.appendChild(f);
});

/* lightbox */
const lb=document.getElementById('lb'),li=document.getElementById('li'),fig=li.parentNode,dots=document.getElementById('dots'),stage=document.getElementById('stage'),LAST=IDS.length-1;
let cur=0,anim=false;
const dotEls=IDS.map((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','পেইন্টিং '+bn(i+1));b.onclick=()=>goTo(i);dots.appendChild(b);return b});
const big=()=>innerWidth<760?1200:1800;
const setX=(x,tr)=>{fig.style.transition=tr||'none';fig.style.transform='translateX('+x+'px)'};
function setImg(i){
  cur=Math.max(0,Math.min(LAST,i));const my=cur;
  li.alt='পেইন্টিং '+bn(cur+1);
  li.src=src(IDS[cur],GW);
  dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);if(k===cur)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  const hi=src(IDS[cur],big()),t=new Image();t.onload=()=>{if(cur===my)li.src=hi};t.src=hi;
  [cur+1,cur-1].forEach(k=>{if(IDS[k]){const p=new Image();p.src=src(IDS[k],GW)}});
  if(innerWidth>=760)[cur+1,cur-1].forEach(k=>{if(IDS[k]){const p=new Image();p.src=src(IDS[k],big())}});
}
function ready(i,cb){const t=new Image();t.src=src(IDS[i],GW);if(t.complete)cb();else{let d=0;const f=()=>{if(!d){d=1;cb()}};t.onload=t.onerror=f;setTimeout(f,4000)}}
function goTo(j){
  j=Math.max(0,Math.min(LAST,j));if(j===cur||anim)return;
  const dir=j>cur?1:-1;anim=true;
  setX(-dir*innerWidth*.6,'transform .16s ease-in');fig.style.opacity='0';fig.style.transition='transform .16s ease-in,opacity .16s';
  const t0=Date.now();
  ready(j,()=>setTimeout(()=>{setImg(j);setX(dir*innerWidth*.6);fig.style.opacity='0';void fig.offsetWidth;
    fig.style.transition='transform .22s ease-out,opacity .22s';fig.style.transform='translateX(0)';fig.style.opacity='1';
    setTimeout(()=>{anim=false},230)},Math.max(0,165-(Date.now()-t0))));
}
function openLb(i){lb.classList.add('on');document.body.style.overflow='hidden';setX(0);fig.style.opacity='1';anim=false;setImg(i);document.getElementById('cx').focus()}
function closeLb(){lb.classList.remove('on');document.body.style.overflow=''}
document.getElementById('cx').onclick=closeLb;
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')goTo(cur+1);if(e.key==='ArrowLeft')goTo(cur-1)});

/* drag / swipe */
let x0=0,dx=0,t0=0,dr=false;
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{if(anim||(e.pointerType==='mouse'&&e.button!==0))return;dr=true;x0=e.clientX;dx=0;t0=Date.now();try{stage.setPointerCapture(e.pointerId)}catch(_){}stage.style.cursor='grabbing'});
let raf=0,px=0;
stage.addEventListener('pointermove',e=>{if(!dr)return;dx=e.clientX-x0;const edge=(cur===0&&dx>0)||(cur===LAST&&dx<0);px=edge?dx/3:dx;if(!raf)raf=requestAnimationFrame(()=>{raf=0;setX(px)})});
function endDrag(){
  if(!dr)return;dr=false;stage.style.cursor='';if(raf){cancelAnimationFrame(raf);raf=0}
  const dir=dx<0?1:-1,v=Math.abs(dx)/Math.max(1,Date.now()-t0);
  const go=(Math.abs(dx)>innerWidth*.14||(v>.35&&Math.abs(dx)>24))&&cur+dir>=0&&cur+dir<=LAST;
  if(go){
    anim=true;setX(-dir*innerWidth,'transform .15s ease-in');
    const n=cur+dir,t1=Date.now();
    ready(n,()=>setTimeout(()=>{setImg(n);setX(dir*innerWidth);void fig.offsetWidth;setX(0,'transform .22s ease-out');setTimeout(()=>{anim=false},230)},Math.max(0,155-(Date.now()-t1))));
  }else setX(0,'transform .2s ease-out');
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);

const ctb=document.querySelector('.contribute');
if(ctb&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>ctb.classList.toggle('off',!e.isIntersecting)).observe(ctb);
(function(){
  /* first popup after 70 seconds, reappears 50 seconds after closing */
  var pop=document.getElementById('pop'),timer=setTimeout(show,240000);
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,180000)}
  document.getElementById('pclose').onclick=hide;
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
});
