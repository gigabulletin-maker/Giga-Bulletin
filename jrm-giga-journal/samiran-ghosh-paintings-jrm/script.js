document.documentElement.className=(innerWidth<760||matchMedia("(pointer:coarse)").matches)?"lite":"";

const IDS=['14WxfunnGCNFZtbxzJB1Xtv9kK9iaxfC2','1omzv7Hgs36KTtwNlO52jmwnGdN1dBQxb','1mlG7clWHLbfWNAmFOiE4uAXOeqNTZXCR','1zlY5MowAdzoIwwkievBlmHhpgos5swxx','1aHXzWL8Vc3ZJimMpRJAkfxnVNeJOeZk3','1e0hTfYgsjBTnpv7fIQTtnzPWA6KpIGEa','1LL6Vm9GnvfpcFLHkF4h6kWFoYIHHEwZ4','1rDatlSDKLny3olgmjsRq_GG98CQWUfwI'];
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

/* hero: slow layered pastel painting — washes, bristle brush bars, curved swooshes; repainted gently */
(()=>{
  const hd=document.getElementById('top'),box=document.getElementById('paint');
  const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
  const COL=['#a8e6d6','#b9e3f7','#c6f1b8','#9fd8ef','#bdeedd','#d4f7c5','#a5d6f5','#c9f0ea','#8fdcc8','#9ecbf0'];
  const DEEP=['#6fcfbf','#7ab8e8','#82d9a3','#5fb5c9','#93d7b4'];
  const jag=()=>{const n=9,t=[],b=[];for(let k=0;k<=n;k++){t.push((k/n*100).toFixed(0)+'% '+R(0,28).toFixed(0)+'%');b.push(((n-k)/n*100).toFixed(0)+'% '+R(72,100).toFixed(0)+'%')}return 'polygon('+t.concat(b).join(',')+')'};
  const NS='http://www.w3.org/2000/svg';
  function bar(k,wash,mob){
    const i=document.createElement('i'),c=P(COL),c2=P(COL);
    const w=wash?R(55,100):R(30,80),h=wash?R(50,110):R(12,42);
    const bristle=wash?'':'repeating-linear-gradient(180deg,rgba(255,255,255,.38) 0 1px,transparent 1px 3px),';
    i.className=wash?'wash':'';
    i.style.cssText='left:'+R(-15,55)+'%;top:'+R(-8,92)+'%;width:'+w+'%;height:'+h+'px;background:'+bristle+'linear-gradient(90deg,'+c+','+c2+');'+(wash?'':'clip-path:'+jag()+';')+'--r:'+R(-8,8).toFixed(1)+'deg;--o:'+(wash?R(.3,.5):R(.45,.85)).toFixed(2)+';--d:'+(k*.35).toFixed(2)+'s;--bd:'+R(2.6,4.5).toFixed(1)+'s;--s:'+R(12,20).toFixed(1)+'s;--tx:'+R(-30,30).toFixed(0)+'px;--ty:'+R(-8,8).toFixed(0)+'px';
    box.appendChild(i);
  }
  function swooshes(n){
    const sv=document.createElementNS(NS,'svg');sv.setAttribute('viewBox','0 0 1000 300');sv.setAttribute('preserveAspectRatio','none');
    for(let k=0;k<n;k++){
      const p=document.createElementNS(NS,'path'),y=R(10,290);
      p.setAttribute('d','M'+R(-80,150).toFixed(0)+' '+y.toFixed(0)+' C'+R(180,380).toFixed(0)+' '+R(-40,340).toFixed(0)+','+R(520,760).toFixed(0)+' '+R(-40,340).toFixed(0)+','+R(900,1100).toFixed(0)+' '+R(10,290).toFixed(0));
      p.setAttribute('pathLength','1');
      p.style.cssText='stroke:'+P(DEEP)+';stroke-width:'+R(5,22).toFixed(0)+'px;opacity:'+R(.35,.7).toFixed(2)+';--dl:'+(.6+k*.55).toFixed(2)+'s;--ds:'+R(4,7).toFixed(1)+'s;--fs:'+R(14,24).toFixed(0)+'s;--tx:'+R(-24,24).toFixed(0)+'px;--ty:'+R(-10,10).toFixed(0)+'px';
      sv.appendChild(p);
    }
    box.appendChild(sv);
  }
  function paint(){
    box.className='';box.innerHTML='';
    const m=innerWidth<640;
    for(let k=0;k<2;k++)bar(k,true);
    for(let k=0;k<(m?2:3);k++)bar(k+1,false);
    swooshes(m?2:3);
  }
  paint();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  let vis=true;
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{vis=e.isIntersecting;hd.classList.toggle('idle',!vis)}).observe(hd);
  setInterval(()=>{if(!vis||document.hidden)return;box.className='out';setTimeout(paint,1300)},22000);
})();

/* title: painted straight away; a few translucent drips run down slowly */
(()=>{
  const top=document.getElementById('top'),h=top.querySelector('h1'),tb=document.getElementById('tb');
  const C=['#2fa59f','#2b86c9','#2fb985','#0f7f8c','#5fc9b4','#4aa3df'];
  const R=(a,b)=>a+Math.random()*(b-a);
  h.querySelectorAll('.w').forEach((w,wi)=>{
    const base=.3+wi*.5+1.0;
    for(let k=0;k<1;k++){
      const d=document.createElement('i');d.className='dr';
      d.style.cssText='left:'+R(30,70).toFixed(0)+'%;--c:'+C[Math.floor(R(0,6))]+';--dh:'+R(.9,1.25).toFixed(2)+'em;--dt:'+R(9,12).toFixed(1)+'s;--dd:'+(base+wi*.8+R(0,.6)).toFixed(2)+'s';
      w.appendChild(d);
    }
  });
  h.classList.add('go');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!tb||document.documentElement.classList.contains('lite'))return;
  let seed=3,vis=true;
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(top);
  setInterval(()=>{if(vis&&!document.hidden&&h.classList.contains('go'))tb.setAttribute('seed',seed=(seed%40)+1)},320);
})();

/* keep title on one line on every screen */
(()=>{
  const top=document.getElementById('top'),h=top.querySelector('h1');
  function fit(){h.style.fontSize='';let f=parseFloat(getComputedStyle(h).fontSize),max=top.clientWidth-28,n=0;
    while(h.scrollWidth>max&&f>10&&n++<40){f-=1;h.style.fontSize=f+'px'}}
  fit();addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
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
