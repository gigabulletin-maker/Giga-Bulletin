
const IDS=['1M8i0ujVZWz5zj3LYfDAuUc2_tujRhvn1','1oyi8uzbhrgFybfZKfjxSmVReYWOuXT7j','1ISceMoKjzBz_nmZYSBQlkgEnnNvBU0Oo','1vNQbOy9wIhSHwNX1ZZkLK5PJe_CenqyN','1zBQj33rXaqvrqKaYatqdhBrNBBSZKBtQ','12os2RiBxqGUCeb6vxDixjFeUSNUAAJiM','1dekjCweznmaVL-YIqGwkinNdoTQHGaPu','1lcvLw8dPQXVDdwSwmnCg3VynHiijcGo2','1owmuJflRbrT7nBxmkvmPkWkmR0y0FC3V','1P73MYEN9BnpzwTsA0PrzBrSFG3PMvQHy','14IVm-DVqym-QssN8ow__L8OH7ME9YEcQ','1rbOiGEYQMTmrAS4vUnThQfTeNxJ-lLD8','1LE8tF-bjDmKZMLJ-JUjz3WTqMLztn-V7','1R5gCDsMlE69M3iYvfuVKZ3U0XH-C2pS7'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);

/* gallery: one image after another, top to bottom */
const cols=document.getElementById('cols'),GW=innerWidth<640?720:1000;
IDS.forEach((id,i)=>{
  const f=document.createElement('figure');f.className='cv pic';f.tabIndex=0;f.setAttribute('role','button');f.setAttribute('aria-label','পেইন্টিং '+bn(i+1)+' বড় করে দেখুন');
  const im=document.createElement('img');im.loading=i<2?'eager':'lazy';im.decoding='async';im.alt='পেইন্টিং '+bn(i+1);im.draggable=false;im.src=src(id,GW);
  f.appendChild(im);f.onclick=()=>openLb(i);f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLb(i)}};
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
  li.src=src(IDS[cur],GW);                       /* instant (already cached from gallery) */
  dotEls.forEach((d,k)=>{d.classList.toggle('on',k===cur);if(k===cur)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});
  const hi=src(IDS[cur],big()),t=new Image();t.onload=()=>{if(cur===my)li.src=hi};t.src=hi;   /* then sharpen */
  if(innerWidth>=760)[cur+1,cur-1].forEach(k=>{if(IDS[k]){const p=new Image();p.src=src(IDS[k],big())}});
}
function goTo(j){
  j=Math.max(0,Math.min(LAST,j));if(j===cur||anim)return;
  const dir=j>cur?1:-1;anim=true;
  setX(-dir*innerWidth*.6,'transform .16s ease-in');fig.style.opacity='0';fig.style.transition='transform .16s ease-in,opacity .16s';
  setTimeout(()=>{setImg(j);setX(dir*innerWidth*.6);fig.style.opacity='0';void fig.offsetWidth;
    fig.style.transition='transform .22s ease-out,opacity .22s';fig.style.transform='translateX(0)';fig.style.opacity='1';
    setTimeout(()=>{anim=false},230)},165);
}
function openLb(i){lb.classList.add('on');document.body.style.overflow='hidden';setX(0);fig.style.opacity='1';anim=false;setImg(i);document.getElementById('cx').focus()}
function closeLb(){lb.classList.remove('on');document.body.style.overflow=''}
document.getElementById('cx').onclick=closeLb;
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')goTo(cur+1);if(e.key==='ArrowLeft')goTo(cur-1)});

/* drag / swipe: image follows finger or mouse, release to change */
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
    setTimeout(()=>{setImg(cur+dir);setX(dir*innerWidth);void fig.offsetWidth;setX(0,'transform .22s ease-out');setTimeout(()=>{anim=false},230)},155);
  }else setX(0,'transform .2s ease-out');
}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);

/* cover glitch: brown strokes + random slices + negative bands */
(()=>{
  const box=document.getElementById('coverBox'),base=document.getElementById('cover'),url=base.src;
  const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
  const BR=['#3b2414','#5c3a1e','#7a4a22','#8b5a2b','#a67c1a','#b8901f','#c9a227','#cdb98a','#d9c48a','#e3d3a0'];
  const fx=document.createElement('div');fx.className='fx';box.appendChild(fx);
  const el=css=>{const d=document.createElement('div');d.style.cssText=css;fx.appendChild(d);return d};
  const jag=()=>{const n=8,t=[],b=[];for(let k=0;k<=n;k++){t.push((k/n*100).toFixed(0)+'% '+R(0,35).toFixed(0)+'%');b.push(((n-k)/n*100).toFixed(0)+'% '+R(65,100).toFixed(0)+'%')}return 'polygon('+t.concat(b).join(',')+')'};
  function stroke(op){
    const c=P(BR),k=Math.random();let w,h,rot;
    if(k<.5){w=R(10,65);h=R(.4,3.2);rot=R(-9,9)}          /* brush bar */
    else if(k<.8){w=R(.4,2.2);h=R(8,40);rot=R(-6,6)}       /* drip */
    else{w=R(2,9);h=R(.8,5);rot=R(-50,50)}                 /* dab */
    el('left:'+R(-3,97)+'%;top:'+R(0,98)+'%;width:'+w+'%;height:'+h+'%;background:'+c+';opacity:'+(op*R(.55,1))+';transform:rotate('+rot+'deg);clip-path:'+jag());
  }
  function slice(){
    const t=R(0,92),h=R(1.5,9),neg=Math.random()<.5,dx=R(-3,3);
    const f=neg?'invert(1) sepia(.75) saturate(1.6) brightness(.85)':P(['sepia(1) saturate(4) hue-rotate(-22deg) brightness(.55) contrast(1.2)','sepia(1) saturate(3) hue-rotate(-8deg) brightness(.85)','sepia(.8) saturate(2) brightness(1.05) contrast(.9)']);
    el('background-image:url("'+url+'");clip-path:inset('+t+'% 0 '+Math.max(0,100-t-h)+'% 0);transform:translateX('+dx+'%);filter:'+f).className='sl';
  }
  /* whole top section: long strokes, negative bands, scan line, title jitter */
  const hd=document.querySelector('.top'),h1=hd.querySelector('h1');
  const hx=document.createElement('div');hx.className='hx';hd.appendChild(hx);
  const hel=(css,cls)=>{const d=document.createElement('div');d.style.cssText=css;if(cls)d.className=cls;hx.appendChild(d);return d};
  function hstroke(op,sweep){
    const k=Math.random(),w=k<.6?R(20,100):R(.3,1.4),h=k<.6?R(.3,2.2):R(10,60);
    hel('left:'+R(-5,90)+'%;top:'+R(0,98)+'%;width:'+w+'%;height:'+h+'%;background:'+P(BR)+';opacity:'+(op*R(.5,1))+';clip-path:'+jag()+(sweep?'':';transform:rotate('+R(-5,5)+'deg)'),sweep?'st':'');
  }
  function nband(){
    const l=Math.random()<.5?0:R(0,45),r=Math.random()<.5?0:R(0,45);
    hel('top:'+R(0,94)+'%;height:'+R(1,9)+'%;left:'+l+'%;right:'+r+'%;backdrop-filter:invert(1) sepia(.75) saturate(1.6) brightness(.85);-webkit-backdrop-filter:invert(1) sepia(.75) saturate(1.6) brightness(.85)');
  }
  function title(on){
    if(!on){h1.style.transform='';h1.style.textShadow='';return}
    h1.style.transform='translateX('+R(-3,3)+'px) skewX('+R(-2,2)+'deg)';
    h1.style.textShadow=R(-4,4)+'px 0 rgba(166,124,26,.7),'+R(-4,4)+'px 0 rgba(92,58,30,.55)';
  }
  function rest(){
    fx.innerHTML='';for(let k=0;k<7;k++)stroke(.55);base.style.transform='';
    hx.innerHTML='';for(let k=0;k<3;k++)hstroke(.28,false);title(false);
  }
  function frame(){
    fx.innerHTML='';
    const ns=Math.round(R(2,5));for(let k=0;k<ns;k++)slice();
    const nt=Math.round(R(5,9));for(let k=0;k<nt;k++)stroke(.95);
    base.style.transform='translateX('+R(-.5,.5)+'%)';
    hx.innerHTML='';
    const nh=Math.round(R(3,6));for(let k=0;k<nh;k++)hstroke(.85,true);
    const nb=Math.round(R(1,2));for(let k=0;k<nb;k++)nband();
    hel('','scan');
    if(Math.random()<.06)hel('inset:0;backdrop-filter:invert(1) sepia(.75) saturate(1.6) brightness(.85);-webkit-backdrop-filter:invert(1) sepia(.75) saturate(1.6) brightness(.85)');
    title(true);
  }
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){rest();return}
  let vis=true;
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{vis=e.isIntersecting},{threshold:0}).observe(hd);
  function run(){
    if(!vis||document.hidden){setTimeout(run,800);return}
    let n=Math.round(R(2,4));
    (function step(){if(n--<=0){rest();setTimeout(run,R(2800,5200));return}frame();setTimeout(step,R(450,800))})();
  }
  rest();setTimeout(run,1200);
})();
const ctb=document.querySelector('.contribute');
if(ctb&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>ctb.classList.toggle('off',!e.isIntersecting)).observe(ctb);
(function(){
  /* first popup after 70 seconds, reappears 50 seconds after closing */
  var pop=document.getElementById('pop'),timer=setTimeout(show,70000);
  function show(){if(lb.classList.contains('on')){timer=setTimeout(show,5000);return}pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,50000)}
  document.getElementById('pclose').onclick=hide;
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
