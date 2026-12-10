/* hero thread: fixed tangled loops that end exactly on the page thread */
(function(){
  const hero=document.querySelector('.hero'),wrap=document.getElementById('wrap'),svg=document.getElementById('loop');
  const lp=document.getElementById('lp'),l2=document.getElementById('l2'),lg=document.getElementById('lg');
  const sm=u=>u*u*(3-2*u);
  function strand(W,H,tx,N,Rm,ph,sw){
    const pts=[],n=1400,TH=Math.PI*2*N;
    for(let i=0;i<=n;i++){
      const u=i/n,th=u*TH+ph,env=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.04)),2),
        R=Rm*env*(.72+.28*Math.sin(th/2.3+ph)),
        xc=W/2+(tx-W/2)*sm(Math.max(0,(u-.35)/.65))+sw*Math.sin(u*Math.PI*2.4)*(1-u)*(1-u),
        yc=-10+(H+12)*u;
      pts.push((xc+R*Math.cos(th)).toFixed(1)+' '+(yc+R*Math.sin(th)*.9).toFixed(1));
    }
    return 'M'+pts.join(' L')+' L'+tx.toFixed(1)+' '+(H+2);
  }
  function build(){
    const W=hero.offsetWidth,H=hero.offsetHeight;
    const tx=wrap.getBoundingClientRect().left+scrollX+23,Rm=Math.min(W*.3,H*.34,150);
    lp.setAttribute('d',strand(W,H,tx,6,Rm,0,W*.1));
    lg.setAttribute('d',lp.getAttribute('d'));
    l2.setAttribute('d',strand(W,H,tx,5,Rm*.7,1.9,-W*.08));
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
  }
  build();addEventListener('resize',build);addEventListener('load',build);
  /* Floating petals spread throughout the full poem, rather than only
     the original iframe viewport. They animate continuously while scrolling. */
  const pe=document.getElementById('petals');
  function placePetals(){
    const pageHeight=Math.max(document.body.scrollHeight,document.documentElement.scrollHeight);
    const count=Math.min(170,Math.max(32,Math.ceil(pageHeight/85)));
    pe.replaceChildren();
    const fragment=document.createDocumentFragment();
    for(let i=0;i<count;i++){
      const e=document.createElement('i');
      e.style.setProperty('--leaf-top',(40+Math.random()*Math.max(1,pageHeight-80))+'px');
      e.style.setProperty('--leaf-left',(Math.random()*100)+'%');
      e.style.setProperty('--dx',((Math.random()-.5)*170)+'px');
      e.style.setProperty('--r',(Math.random()*540)+'deg');
      e.style.setProperty('--duration',(22+Math.random()*20)+'s');
      e.style.setProperty('--delay',(-Math.random()*42)+'s');
      e.style.setProperty('--leaf-scale',(.6+Math.random()*.9).toFixed(2));
      fragment.appendChild(e);
    }
    pe.appendChild(fragment);
  }
  placePetals();
  let lastPageHeight=document.body.scrollHeight;
  addEventListener('load',()=>{if(Math.abs(document.body.scrollHeight-lastPageHeight)>100)placePetals()});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hero.querySelector('.b1').style.translate=(x*40)+'px '+(y*40)+'px';hero.querySelector('.b2').style.translate=(x*-50)+'px '+(y*-50)+'px'});
})();

/* thread progress + reveal + index */
(function(){
  const bn='১২৩৪৫৬৭৮৯'.split(''),lab=i=>i<9?bn[i]:'১০';
  const boxes=[...document.querySelectorAll('.poem-box')],nav=document.getElementById('nav'),th=document.getElementById('th'),wrap=document.getElementById('wrap');
  const nl=document.createElement('div');nl.className='nl';
  const nt=document.createElement('button');nt.className='nt';nt.type='button';nt.setAttribute('aria-label','সূচি');nt.textContent='১';
  nav.appendChild(nl);nav.appendChild(nt);
  const R=innerWidth<400?104:122;nav.style.setProperty('--R',R+'px');
  const ring=document.createElement('i');ring.className='ring';nl.appendChild(ring);
  boxes.forEach((b,i)=>{const a=document.createElement('a'),t=(-90+i*(180/(boxes.length-1)))*Math.PI/180;a.href='#'+b.id;a.textContent=lab(i);a.style.cssText='--i:'+i+';--x:'+(-R*Math.cos(t)).toFixed(1)+'px;--y:'+(R*Math.sin(t)).toFixed(1)+'px';nl.appendChild(a)});
  const links=[...nl.querySelectorAll('a')];
  nt.addEventListener('click',e=>{e.stopPropagation();nav.classList.toggle('open')});
  addEventListener('click',e=>{if(!nav.contains(e.target))nav.classList.remove('open')});
  links.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();nav.classList.remove('open');boxes[i].classList.add('in');scrollTo({top:boxes[i].getBoundingClientRect().top+scrollY-36,behavior:'smooth'})}));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
  boxes.forEach(b=>io.observe(b));
  function upd(){
    const r=wrap.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.5-r.top)/r.height));
    th.parentElement.style.setProperty('--p',(p*100)+'%');th.style.height=(p*100)+'%';
    let cur=0;boxes.forEach((b,i)=>{if(b.getBoundingClientRect().top<innerHeight*.5)cur=i});
    links.forEach((a,i)=>a.classList.toggle('on',i===cur));nt.textContent=lab(cur);nav.classList.toggle('show',boxes[0].getBoundingClientRect().top<120);
  }
  addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();
})();

/* footer slider: auto-scroll + drag */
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

/* popup: first at 70s, then 90s after each close */
(function(){
  const ov=document.getElementById('ov');let tm;
  const show=()=>{ov.style.display='flex'};
  const hide=()=>{ov.style.display='none';clearTimeout(tm);tm=setTimeout(show,180000)};
  tm=setTimeout(show,240000);
  document.getElementById('x').addEventListener('click',hide);
  ov.addEventListener('click',e=>{if(e.target===ov)hide()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
