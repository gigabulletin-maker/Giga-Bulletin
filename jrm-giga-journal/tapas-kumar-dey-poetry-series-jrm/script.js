/* ---- scroll-driven oval reveal: small oval -> full poem at viewport centre ---- */
(function(){
  const cards=[...document.querySelectorAll('.card')],stage=document.getElementById('stage');
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
  const GAP=26,PAD=24;
  let H=[],top=0,vw=innerWidth,tick=false,last=-1,prev=[];
  /* measure once (not every frame) so scrolling never forces layout reads */
  function measure(){
    H=cards.map(c=>c.offsetHeight);
    top=stage.getBoundingClientRect().top+scrollY+PAD;
    prev=[];last=-1;update();
  }
  function update(){
    tick=false;
    const vh=innerHeight,sy=scrollY;
    if(sy===last&&prev.length)return;
    last=sy;
    const mid=sy+vh/2;
    let y=top;
    for(let i=0;i<cards.length;i++){
      const c=cards[i];let h=H[i],p=1,s=1;
      /* Cards at/above the screen centre are always full size, so nothing above the
         reader ever changes height and the page never shifts under the finger.
         Only cards still coming up from below grow. */
      if(!calm&&y>mid){
        p=1-Math.min(1,(y-mid)/(vh*.55));
        s=.28+.72*ss(0,1,p);h=H[i]*s;
      }
      const key=h.toFixed(1)+'|'+s.toFixed(3)+'|'+p.toFixed(3);
      if(prev[i]!==key){                 /* only touch the DOM when something changed */
        prev[i]=key;
        c.parentElement.style.height=h+'px';
        c.style.setProperty('--s',s.toFixed(3));
        c.style.setProperty('--t',ss(.55,.95,p).toFixed(3));
        c.style.setProperty('--so',(1-ss(.2,.7,p)).toFixed(3));
        c.style.setProperty('--o',(.35+.65*ss(0,.35,p)).toFixed(3));
        c.style.willChange=(p>0&&p<1)?'transform,opacity':'auto';
      }
      y+=h+GAP;
    }
  }
  const req=()=>{if(!tick){tick=true;requestAnimationFrame(update)}};
  addEventListener('scroll',req,{passive:true});
  /* mobile fires resize when the URL bar hides while scrolling: only re-measure on real width change */
  let rt;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;clearTimeout(rt);rt=setTimeout(measure,150)}else req()});
  addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  cards.forEach(c=>c.querySelectorAll('img').forEach(i=>{i.addEventListener('load',measure);i.addEventListener('error',measure)}));
  measure();
  /* pause the header ring animation once it is off screen */
  const rings=document.querySelector('.rings');
  if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>rings.classList.toggle('off',!e.isIntersecting))).observe(rings);
})();

/* ---- footer slider: auto-scroll + drag ---- */
(function(){
  const w=document.getElementById('tw'),t=document.getElementById('tk');
  const orig=[...t.children],n=orig.length;
  for(let k=0;k<2;k++)orig.forEach(e=>{const c=e.cloneNode(true);c.setAttribute('aria-hidden','true');c.tabIndex=-1;t.appendChild(c)});
  let pos=0,per=0,drag=false,sx=0,sp=0,moved=false,vis=true;
  const measure=()=>{per=t.children[n].offsetLeft-t.children[0].offsetLeft};
  measure();addEventListener('resize',measure);addEventListener('load',measure);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
  if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>vis=e.isIntersecting)).observe(w);
  const wrap=()=>{if(per>0){if(pos<=-per)pos+=per;if(pos>0)pos-=per}};
  const draw=()=>{t.style.transform='translateX('+pos+'px)'};
  (function f(){if(!drag&&vis){pos-=.6;wrap();draw()}requestAnimationFrame(f)})();
  const ds=x=>{drag=true;moved=false;sx=x;sp=pos;w.classList.add('d')};
  const dm=x=>{if(!drag)return;if(Math.abs(x-sx)>3)moved=true;pos=sp+x-sx;wrap();draw()};
  const de=()=>{drag=false;w.classList.remove('d')};
  w.addEventListener('mousedown',e=>{ds(e.clientX);e.preventDefault()});
  addEventListener('mousemove',e=>dm(e.clientX));addEventListener('mouseup',de);
  w.addEventListener('touchstart',e=>ds(e.touches[0].clientX),{passive:true});
  w.addEventListener('touchmove',e=>dm(e.touches[0].clientX),{passive:true});
  w.addEventListener('touchend',de);w.addEventListener('touchcancel',de);
  w.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation()}},true);
})();

/* ---- popup: first at 70s, then 90s after each close ---- */
(function(){
  const ov=document.getElementById('ov');let tm;
  const show=()=>{ov.style.display='flex'};
  const hide=()=>{ov.style.display='none';clearTimeout(tm);tm=setTimeout(show,180000)};
  tm=setTimeout(show,240000);
  document.getElementById('x').addEventListener('click',hide);
  ov.addEventListener('click',e=>{if(e.target===ov)hide()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
