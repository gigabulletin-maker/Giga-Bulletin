document.documentElement.className=(innerWidth<760||matchMedia("(pointer:coarse)").matches)?"lite":"";

document.addEventListener("DOMContentLoaded", function () {
const IDS=['1yWyt1fu1BvHJOeIWFbZ6e7eGFWZhVkIK', '18cv5wKNUctKNvV_AsZcYQrj_tRZGbbp9', '1ecK4gYEOGRO6SRM___LV1EIOJ6ekoyAs', '1SL6Am-aKbZw4rqOWfQ61eMbBJSzHI6bD', '1twr1x6eE0vM_24wdpWC33roelErKRB4y', '1D3mO-cWfgvVAtkF0bESDWl6mAVfys4Pg', '1SBPJ_Z-ZXpg_G0UBKgn955anUivlLFZ1'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* gallery: one image after another, top to bottom */
const cols=document.getElementById('cols'),GW=innerWidth<640?900:1500;
const PREVIEW=innerWidth<640?240:360;
const upgradeQueue=[];let upgrading=0;
function drainUpgrades(){while(upgrading<2&&upgradeQueue.length){const {im,id}=upgradeQueue.shift();upgrading++;const hi=new Image();hi.decoding="async";hi.fetchPriority="low";hi.onload=async()=>{try{await hi.decode()}catch(_){} im.src=hi.src;upgrading--;drainUpgrades()};hi.onerror=()=>{upgrading--;drainUpgrades()};hi.src=src(id,GW)}}
const qualityObserver="IntersectionObserver" in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){qualityObserver.unobserve(e.target);e.target.dataset.near="1";queueQuality(e.target)}}),{rootMargin:"350px"}):null;
function queueQuality(im){if(im.dataset.queued||!im.dataset.near||!im.complete||!im.naturalWidth)return;im.dataset.queued="1";upgradeQueue.push({im,id:im.dataset.id});drainUpgrades()}
const rv='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hid');rv.unobserve(e.target)}}),{threshold:.08}):null;
IDS.forEach((id,i)=>{
  const f=document.createElement('figure');f.className='cv pic';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','পেইন্টিং '+bn(i+1)+' বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<1?'eager':'lazy';if(i<1)im.fetchPriority='high';im.decoding='async';im.alt='পেইন্টিং '+bn(i+1);im.draggable=false;im.dataset.id=id;im.onload=()=>queueQuality(im);im.src=src(id,PREVIEW);
  if(qualityObserver)qualityObserver.observe(im);else im.dataset.near="1";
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
  const galleryImage=cols.children[cur].querySelector("img");
  li.src=galleryImage.complete&&galleryImage.naturalWidth?galleryImage.src:src(IDS[cur],PREVIEW);
  dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);if(k===cur)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  const hi=src(IDS[cur],big()),t=new Image();t.onload=()=>{if(cur===my)li.src=hi};t.src=hi;
  [cur+1,cur-1].forEach(k=>{if(IDS[k]){const p=new Image();p.src=src(IDS[k],PREVIEW)}});

}
function ready(i,cb){const t=new Image();t.src=src(IDS[i],PREVIEW);if(t.complete)cb();else{let d=0;const f=()=>{if(!d){d=1;cb()}};t.onload=t.onerror=f;setTimeout(f,4000)}}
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
addEventListener('keydown',e=>{if(document.getElementById('pop').style.display==='flex'||!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')goTo(cur+1);if(e.key==='ArrowLeft')goTo(cur-1)});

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

/* Curved, layered dry-brush ribbons with fine pigment filaments */
(()=>{const box=document.getElementById('paint'),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 1200 360');svg.setAttribute('preserveAspectRatio','xMidYMid slice');const colors=['#b73d58','#e8aa32','#397e8b','#6951a1','#dc7042','#548c58','#305caa'];let seed=91;const r=()=>{seed=seed*16807%2147483647;return seed/2147483647};for(let i=0;i<65;i++){const x=r()*1400-100,y=r()*420-30,len=65+r()*220,dy=(r()-.5)*150,c=colors[i%colors.length];for(let j=0;j<5;j++){const p=document.createElementNS(ns,'path');p.setAttribute('d',`M${x} ${y+j*3} C${x+len*.22} ${y+dy-45+j*3},${x+len*.72} ${y-dy+35+j*3},${x+len} ${y+dy*.3+j*3}`);p.setAttribute('stroke',c);p.setAttribute('stroke-width',j===0?8+r()*8:1+r()*3);p.setAttribute('opacity',.25+r()*.55);svg.appendChild(p)}}box.appendChild(svg)})();
/* English first; alternate languages every 13 seconds */
(()=>{const paper=document.getElementById('titlePaper'),h=paper.querySelector('h1'),label=paper.querySelector('.series-label'),artist=paper.querySelector('.artist');let bengali=false;function fit(){h.style.fontSize='';let f=parseFloat(getComputedStyle(h).fontSize);while(h.scrollWidth>h.clientWidth+1&&f>12){h.style.fontSize=(--f)+'px'}}function swap(){bengali=!bengali;paper.lang=bengali?'bn':'en';label.textContent=bengali?'পেইন্টিং সিরিজ':'Painting Series';artist.textContent=bengali?'চিত্রকর: শিবাঙ্গী সিং':'Painter: Shiwangi Singh';fit();paper.classList.remove('changing')}setInterval(()=>{paper.classList.add('changing');setTimeout(swap,350)},13000);fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit)})();
const ctb=document.querySelector('.contribute');
if(ctb&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>ctb.classList.toggle('off',!e.isIntersecting)).observe(ctb);
(function(){
  /* first popup after page load, repeats three minutes after closing */
  var pop=document.getElementById('pop'),timer;
  function schedule(){clearTimeout(timer);timer=setTimeout(show,180000)}
  if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
  function show(){pop.style.display='flex';document.getElementById('pclose').focus()}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,180000)}
  document.getElementById('pclose').onclick=hide;
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
});
