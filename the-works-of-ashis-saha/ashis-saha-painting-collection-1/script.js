document.documentElement.className=(innerWidth<760||matchMedia("(pointer:coarse)").matches)?"lite":""
;

const IDS=['1LV028Z99_9ghyDeHBjfY8HmBMPK2l2nU','1iw16FFH1dq55vNXuSIITgSM5WbGcSITG','1z1qLYVBd-PH2iQpP3I5c4xkMdREdqvhU','1Qdg0hy3UVMFlqy9lBDOPO1l_5UOOmWMF','18ljvcBCrbaD0QepqGxhEemr97f5PWA77','1v-_in-6oGZK2-ihg77CzeV7J4lQwZ8hw','1mbt_tCIChIbQqbsv7Lj6JChlxZUwH2x3','1QlWUWZGrFRtL2zC7ooxCBwBQTVmI44oo','1NDLS8g3Ih8_zB-BNTeho3QhyEI3gKNTw','1P7EILjfFZP5H7jAiozyk-blf3dtvB-hA','1Yl-Vs8TloTnpLbUpgZyBefUAPxEqflgK','1NhVWO0fBjuFY7lxhvE_-2wJbiABb3HOp'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;
/* swap to a sharper version only after it is fully loaded AND decoded, so the picture never blanks or blinks */
const swapSrc=(el,t,ok)=>{const go=()=>{if(!ok||ok()){el.decoding='sync';el.src=t.src}};if(t.decode)t.decode().then(go,()=>{});else t.onload=go};

/* ===== title: watercolor wash, English <-> Bengali ===== */
(function(){
  const hero=document.getElementById('hero');
  const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
  const PAL=[['#fbe7bd','#f5d89a'],['#d4e8f7','#b9d6ef'],['#f8d4da','#f1bcc6'],['#cbece3','#b0e0d2'],['#e3daf4','#d0c4ec'],['#e2f1c6','#cfe8ae']];
  const L=[
    {cls:'',v:[['Ashis Saha','a'],['Painting Collection I','b']]},
    {cls:'bn',v:[['আশীষ সাহা','a'],['পেইন্টিং কালেকশন ১','b']]}
  ];
  let uid=0;
  const PIG=['#6fb1e6','#f088a2','#6fcfb0','#b196e0','#f0be5c','#9fd05d'];
  /* smooth closed curve through points */
  const cr=pts=>{const n=pts.length,f=v=>v.toFixed(1);let d='M'+f(pts[0][0])+' '+f(pts[0][1]);for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];d+='C'+f(p1[0]+(p2[0]-p0[0])/6)+' '+f(p1[1]+(p2[1]-p0[1])/6)+','+f(p2[0]-(p3[0]-p1[0])/6)+' '+f(p2[1]-(p3[1]-p1[1])/6)+','+f(p2[0])+' '+f(p2[1])}return d+'Z'};
  /* an irregular pool of pigment */
  const blob=(cx,cy,rx,ry)=>{const p=[],n=14,ph=R(0,6.28);for(let i=0;i<n;i++){const a=i/n*6.283,j=R(.82,1.12)+.06*Math.sin(a*3+ph);p.push([cx+rx*j*Math.cos(a),cy+ry*j*Math.sin(a)])}return cr(p)};
  /* watercolor wash: pigment blooms with darker dried edges, a wet band that drips, flicked spatters */
  function stroke(blk){
    const id='k'+(uid++),n=6;let defs='',body='',html='';
    for(let k=0;k<n;k++){
      const c=P(PIG),c2=P(PIG),cx=60+k*(880/(n-1))+R(-50,50),cy=R(95,205),rx=R(130,230),ry=R(60,110),gi=id+'g'+k;
      defs+='<radialGradient id="'+gi+'"><stop offset="0" stop-color="'+c+'" stop-opacity=".22"/><stop offset=".7" stop-color="'+c+'" stop-opacity=".34"/><stop offset=".92" stop-color="'+c+'" stop-opacity=".62"/><stop offset="1" stop-color="'+c+'" stop-opacity=".4"/></radialGradient>';
      body+='<path class="bl" style="--bd:'+(k*.12).toFixed(2)+'s" d="'+blob(cx,cy,rx,ry)+'" fill="url(#'+gi+')"/>'+
        '<path class="bl" style="--bd:'+(k*.12+.25).toFixed(2)+'s" d="'+blob(cx+R(-30,30),cy+R(-15,15),rx*.55,ry*.55)+'" fill="'+c2+'" fill-opacity=".16"/>';
    }
    const wc=P(PIG),wg=id+'w';
    defs+='<linearGradient id="'+wg+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+wc+'" stop-opacity=".25"/><stop offset=".6" stop-color="'+wc+'" stop-opacity=".6"/><stop offset="1" stop-color="'+wc+'" stop-opacity=".35"/></linearGradient>';
    body+='<path class="bl" style="--bd:.7s" d="'+blob(500,258,470,15)+'" fill="url(#'+wg+')"/>';
    /* only two drips, same pigment as the wet band, one longer and one shorter */
    const xs=[R(20,38),R(60,80)],hs=[R(38,50),R(22,32)];if(Math.random()<.5)hs.reverse();
    for(let k=0;k<2;k++){
      html+='<i class="dr" style="left:'+xs[k].toFixed(1)+'%;--w:3px;--bw:'+R(7,9).toFixed(1)+'px;--h:'+hs[k].toFixed(0)+'px;--c:'+wc+';--dt:'+(k?5.5:6.8)+'s;--dl:'+(k?2.8:1.6)+'s"></i>';
    }
    for(let k=0;k<16;k++){
      const z=R(3,10);
      html+='<i class="sp" style="left:'+R(2,98).toFixed(1)+'%;top:'+R(4,94).toFixed(1)+'%;width:'+z.toFixed(1)+'px;height:'+z.toFixed(1)+'px;--c:'+mixc(P(PIG))+';opacity:'+R(.55,.9).toFixed(2)+';--dl:'+R(.3,1.6).toFixed(2)+'s"></i>';
    }
    const sl=document.createElement('span');sl.className='sl';
    sl.style.cssText='left:-5%;right:-5%;top:-8%;bottom:-8%';
    sl.innerHTML='<svg viewBox="0 0 1000 300" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible" aria-hidden="true"><defs>'+defs+'</defs>'+body+'</svg>'+html;
    blk.insertBefore(sl,blk.firstChild);
  }
  const mixc=h=>h;
  function build(){
    [...hero.querySelectorAll('.blk')].forEach(e=>e.remove());
    L.forEach((g,gi)=>{
      const blk=document.createElement('div');blk.className='blk '+g.cls+(gi===0?' on':'');
      g.v.forEach(([txt,c],li)=>{
        const ln=document.createElement('div');ln.className='ln '+c;
        const t=document.createElement('span');t.className='tx';t.textContent=txt;ln.appendChild(t);
        blk.appendChild(ln);
      });
      hero.appendChild(blk);
    });
  }
  function paint(blk){blk.querySelectorAll('.sl').forEach(e=>e.remove());stroke(blk);blk.querySelectorAll('.ln').forEach((ln,li)=>ln.style.setProperty('--td',(.12+li*.06).toFixed(2)+'s'))}
  function fit(blk){blk.querySelectorAll('.ln').forEach(ln=>{ln.style.fontSize='';let f=parseFloat(getComputedStyle(ln).fontSize),max=hero.clientWidth-28,n=0;while(ln.scrollWidth>max&&f>10&&n++<60){f-=1;ln.style.fontSize=f+'px'}})}
  (function(){
    const bg=document.createElement('div');bg.className='hbg';bg.setAttribute('aria-hidden','true');
    const C=[['#fbe7bd','#f5d89a'],['#d4e8f7','#b9d6ef'],['#f8d4da','#f1bcc6'],['#cbece3','#b0e0d2'],['#e3daf4','#d0c4ec'],['#e2f1c6','#cfe8ae']];
    for(let k=0;k<(document.documentElement.classList.contains('lite')?5:9);k++){
      const e=document.createElement('i'),c=P(C);
      e.style.cssText='left:'+R(-15,70).toFixed(0)+'%;top:'+R(-5,85).toFixed(0)+'%;width:'+R(35,75).toFixed(0)+'%;height:'+R(14,30).toFixed(0)+'%;--c1:'+c[0]+';--c2:'+c[1]+';--o:'+R(.35,.7).toFixed(2)+';--r:'+R(-14,14).toFixed(1)+'deg;--t:'+R(14,24).toFixed(0)+'s;--tx:'+R(-30,30).toFixed(0)+'px;--ty:'+R(-10,10).toFixed(0)+'px;filter:url(#kn'+(1+k%3)+')';
      bg.appendChild(e);
    }
    hero.insertBefore(bg,hero.firstChild);
  })();
  build();
  const blks=hero.querySelectorAll('.blk');let cur=0;
  paint(blks[0]);fit(blks[0]);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fit(blks[cur]));
  addEventListener('resize',()=>fit(blks[cur]));
  /* English stays 12s, Bengali stays 15s */
  (function tick(){
    setTimeout(()=>{
      if(!document.hidden&&!hero.classList.contains('idle')){
        blks[cur].classList.remove('on');cur=1-cur;
        paint(blks[cur]);blks[cur].classList.add('on');fit(blks[cur]);
      }
      tick();
    },cur===0?12000:15000);
  })();
})();

/* ===== gallery ===== */
const gal=document.getElementById('gal');
IDS.forEach((id,i)=>{
  const band=document.createElement('section');band.className='band';
  const f=document.createElement('figure');f.className='frame';
  f.innerHTML='<img draggable="false" alt="Painting '+(i+1)+'">';
  f.addEventListener('click',()=>openLb(i));
  band.appendChild(f);gal.appendChild(band);
  const b=document.createElement('div');b.className='break';gal.appendChild(b);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.frame').forEach(f=>io.observe(f));
const imgs=()=>document.querySelectorAll('.frame img');
const LITE=document.documentElement.classList.contains('lite');
/* step 1: every painting appears at once in a small fast version; step 2: it is swapped for the high-quality one as soon as that has loaded and decoded (starts early, before it scrolls into view) */
const FINAL=LITE?1200:1800;
(function(){
  const ims=imgs();
  ims.forEach((im,i)=>{
    im.dataset.i=i;
    im.onload=()=>im.classList.add('ld');
    im.onerror=()=>im.classList.add('ld');
    if(i<2)im.fetchPriority='high';
    im.src=src(IDS[i],360);
  });
  const up=im=>{const t=new Image(),i=+im.dataset.i;t.src=src(IDS[i],FINAL);swapSrc(im,t)};
  const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);up(e.target)}}),{rootMargin:'1500px 0px'});
  ims.forEach(im=>o.observe(im));
})();

/* ===== lightbox with limited zoom (two-finger pinch, Ctrl + wheel / trackpad pinch) ===== */
const lb=document.getElementById('lb'),li=document.getElementById('li'),dots=document.getElementById('dots'),stage=document.getElementById('stage');
let cur=0;
const MAXZ=3;
let s=1,tx=0,ty=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let rq=0;
function rend(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;render(true)})}
function render(live){
  if(!live&&rq){cancelAnimationFrame(rq);rq=0}
  li.classList.toggle('live',!!live);
  li.style.transform=(s===1&&tx===0&&ty===0)?'':'translate('+tx+'px,'+ty+'px) scale('+s+')';
}
function limitPan(){
  const mx=stage.clientWidth*(s-1)/2,my=stage.clientHeight*(s-1)/2;
  tx=clamp(tx,-mx,mx);ty=clamp(ty,-my,my);
}
let hiFor=-1;
function loadHi(){
  if(hiFor===cur)return;hiFor=cur;const my=cur,t=new Image();
  t.src=src(IDS[cur],LITE?2400:3200);swapSrc(li,t,()=>cur===my);
}
function setZoom(ns){
  ns=clamp(ns,1,MAXZ);
  const k=ns/s;tx*=k;ty*=k;s=ns;if(s>1.05)loadHi();
  if(s===1){tx=0;ty=0}else limitPan();
  rend();
}
function resetZoom(){s=1;tx=0;ty=0;li.style.transform='';li.classList.remove('live')}

function setImg(i){
  cur=(i+IDS.length)%IDS.length;const my=cur;hiFor=-1;
  resetZoom();
  li.src=imgs()[cur].src||src(IDS[cur],FINAL);[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===cur));
  const t=new Image();t.src=src(IDS[cur],LITE?1600:2200);swapSrc(li,t,()=>cur===my);
}
function show(i,dir){
  if(!dir){setImg(i);return}
  li.style.setProperty('--d',dir>0?'-60px':'60px');li.classList.add('sw');
  setTimeout(()=>{setImg(i);li.style.setProperty('--d',dir>0?'60px':'-60px');requestAnimationFrame(()=>li.classList.remove('sw'))},200);
}
function fitLb(){lb.style.height=innerHeight+'px';lb.style.bottom='auto'}
addEventListener('resize',fitLb);addEventListener('orientationchange',fitLb);
function openLb(i){fitLb();lb.classList.add('on');document.body.style.overflow='hidden';show(i,0)}
function closeLb(){lb.classList.remove('on');document.body.style.overflow='';resetZoom()}
document.getElementById('cx').onclick=closeLb;
document.getElementById('nx').onclick=()=>show(cur+1,1);
document.getElementById('pv').onclick=()=>show(cur-1,-1);
li.draggable=false;
IDS.forEach((_,k)=>{const d=document.createElement('button');d.setAttribute('aria-label','Painting '+(k+1));d.onclick=()=>{if(k!==cur)show(k,k>cur?1:-1)};dots.appendChild(d)});

/* pointers: 1 = swipe (s=1) or pan (zoomed); 2 = pinch */
const ptrs=new Map();
let x0=0,y0=0,dx=0,sx0=0,sy0=0,pd0=0,ps0=1,pinching=false;
const dist=()=>{const [a,b]=[...ptrs.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
lb.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  try{lb.setPointerCapture(e.pointerId)}catch(_){}
  if(ptrs.size===2){pinching=true;pd0=dist();ps0=s}
  else if(ptrs.size===1){x0=e.clientX;y0=e.clientY;dx=0;sx0=tx;sy0=ty;li.classList.add('live')}
});
lb.addEventListener('pointermove',e=>{
  if(!ptrs.has(e.pointerId))return;
  ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinching&&ptrs.size>=2){setZoom(ps0*dist()/pd0);return}
  if(ptrs.size!==1)return;
  if(s>1){tx=sx0+e.clientX-x0;ty=sy0+e.clientY-y0;limitPan();rend()}
  else{dx=e.clientX-x0;tx=dx;rend()}
});
function endPtr(e){
  if(!ptrs.has(e.pointerId))return;
  ptrs.delete(e.pointerId);
  if(pinching){
    if(ptrs.size<2){pinching=false;if(s<1.05)resetZoom();
      const r=[...ptrs.values()][0];if(r){x0=r.x;y0=r.y;sx0=tx;sy0=ty}}
    return;
  }
  if(ptrs.size===0){
    li.classList.remove('live');
    if(s===1){
      const m=Math.abs(dx)>50;tx=0;render(false);
      if(m)show(cur+(dx<0?1:-1),dx<0?1:-1);
    }
  }
}
lb.addEventListener('pointerup',endPtr);lb.addEventListener('pointercancel',endPtr);

/* Ctrl + wheel (also trackpad pinch) */
lb.addEventListener('wheel',e=>{
  e.preventDefault();
  if(e.ctrlKey)setZoom(s*Math.exp(-e.deltaY*0.01));
  else if(s>1){tx-=e.deltaX;ty-=e.deltaY;limitPan();rend()}
},{passive:false});
/* iOS Safari pinch gestures */
lb.addEventListener('gesturestart',e=>e.preventDefault());

addEventListener('keydown',e=>{
  if(!lb.classList.contains('on'))return;
  if(e.key==='Escape')closeLb();
  if(e.key==='ArrowRight')show(cur+1,1);
  if(e.key==='ArrowLeft')show(cur-1,-1);
  if((e.ctrlKey||e.metaKey)&&(e.key==='+'||e.key==='='||e.key==='-'||e.key==='0')){
    e.preventDefault();
    if(e.key==='0')resetZoom();else setZoom(s*(e.key==='-'?0.8:1.25));
  }
});

/* ===== footer slider ===== */
(function(){
  const w=document.getElementById('tw'),t=document.getElementById('tk');
  const orig=[...t.children],n=orig.length;
  for(let k=0;k<2;k++)orig.forEach(e=>{const c=e.cloneNode(true);c.setAttribute('aria-hidden','true');c.tabIndex=-1;t.appendChild(c)});
  let pos=0,per=0,drag=false,sx=0,sp=0,moved=false,vis=true;
  const measure=()=>{per=t.children[n].offsetLeft-t.children[0].offsetLeft};
  measure();addEventListener('resize',measure);addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  new IntersectionObserver(es=>es.forEach(e=>vis=e.isIntersecting)).observe(w);
  const wr=()=>{if(per>0){if(pos<=-per)pos+=per;if(pos>0)pos-=per}};
  const draw=()=>{t.style.transform='translate3d('+pos+'px,0,0)'};
  (function f(){if(!drag&&vis&&!lb.classList.contains('on')){pos-=.6;wr();draw()}requestAnimationFrame(f)})();
  const ds=x=>{drag=true;moved=false;sx=x;sp=pos;w.classList.add('d')};
  const dm=x=>{if(!drag)return;if(Math.abs(x-sx)>3)moved=true;pos=sp+x-sx;wr();draw()};
  const de=()=>{drag=false;w.classList.remove('d')};
  w.addEventListener('mousedown',e=>{ds(e.clientX);e.preventDefault()});
  addEventListener('mousemove',e=>dm(e.clientX));addEventListener('mouseup',de);
  w.addEventListener('touchstart',e=>ds(e.touches[0].clientX),{passive:true});
  w.addEventListener('touchmove',e=>dm(e.touches[0].clientX),{passive:true});
  w.addEventListener('touchend',de);w.addEventListener('touchcancel',de);
  w.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true);
})();
/* match Bengali ink height to English (measured with the real fonts) */
(function(){
  const h=document.getElementById('hero');
  const ink=(f,t)=>{const c=document.createElement('canvas').getContext('2d');c.font=f;const m=c.measureText(t);return (m.actualBoundingBoxAscent||0)+(m.actualBoundingBoxDescent||0)};
  const pairs=[['--bsa',"900 100px 'Playfair Display'",'Ashis Saha',"800 100px 'Noto Serif Bengali'",'আশীষ সাহা'],['--bsb',"700 100px 'Playfair Display'",'Painting Collection I',"800 100px 'Noto Serif Bengali'",'পেইন্টিং কালেকশন ১']];
  const run=()=>{pairs.forEach(([v,ef,et,bf,bt])=>{const e=ink(ef,et),b=ink(bf,bt);if(e>0&&b>0)h.style.setProperty(v,Math.max(.6,Math.min(1.6,e/b)).toFixed(3))});dispatchEvent(new Event('resize'))};
  if(document.fonts&&document.fonts.load)Promise.all(pairs.flatMap(p=>[document.fonts.load(p[1],p[2]),document.fonts.load(p[3],p[4])])).then(run).catch(run);
})();
/* performance: lighter filters on phones, pause hero off-screen */
(function(){
  const h=document.getElementById('hero');
  if(document.documentElement.classList.contains('lite'))document.querySelectorAll('feTurbulence').forEach(t=>t.setAttribute('numOctaves','1'));
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>h.classList.toggle('idle',!e.isIntersecting)).observe(h);
})();
