const IDS=['1ArVF93bLa3kSnuwj2XOiZVPGeVpxL3ka','1aHlgKw91iopuWxnb13wMzGnIAfXwhIQa','1h60VMwmO_Z1yAc8cggoMh4DQBzRQ8HBG','1nI19k-qsfNBFJxWzkFS2xX_dlBVBlpjY','1wMnMjFxMOw66ap6w6_PLKgs4bil3AAWf','19tGKM57AhyUZcJX9HREuQQeyRfP1q1nf','1U33sc8vKjOywLU8ZAkJAB95mRoqYdBRd'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;

/* name switch every 10s */
(function(){
  const el=document.getElementById('name'),v=[['Painter: Ashis Saha',''],['পেইন্টার: আশীষ সাহা','bn']];let i=0;
  setInterval(()=>{el.classList.add('out');setTimeout(()=>{i=1-i;el.textContent=v[i][0];el.className='name out '+v[i][1];requestAnimationFrame(()=>el.classList.remove('out'))},700)},10000);
})();

/* gallery: each painting centered in a hidden 4:5 slot */
const gal=document.getElementById('gal');
IDS.forEach((id,i)=>{
  const band=document.createElement('section');band.className='band';
  const slot=document.createElement('div');slot.className='slot';
  const f=document.createElement('figure');f.className='frame';
  f.innerHTML='<img draggable="false" alt="Painting '+(i+1)+'" src="'+src(id,300)+'">';
  f.addEventListener('click',()=>openLb(i));
  slot.appendChild(f);band.appendChild(slot);gal.appendChild(band);
  const b=document.createElement('div');b.className='break';gal.appendChild(b);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.frame').forEach(f=>io.observe(f));
const imgs=()=>document.querySelectorAll('.frame img');
function upgrade(im,id,ws){let k=0;(function next(){if(k>=ws.length)return;const t=new Image();t.onload=()=>{im.src=t.src;k++;next()};t.src=src(id,ws[k])})()}
function boost(){imgs().forEach((im,i)=>setTimeout(()=>upgrade(im,IDS[i],[600,900,1200]),i*200))}
if(document.readyState==='complete')boost();else addEventListener('load',boost);

/* lightbox */
const lb=document.getElementById('lb'),li=document.getElementById('li'),dots=document.getElementById('dots');let cur=0;
var setImg=function(i){
  cur=(i+IDS.length)%IDS.length;const my=cur;
  li.src=imgs()[cur].src;[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===cur));
  const t=new Image();t.onload=()=>{if(cur===my)li.src=t.src};t.src=src(IDS[cur],1600);
};
function show(i,dir){
  if(!dir){setImg(i);return}
  li.style.setProperty('--d',dir>0?'-60px':'60px');li.classList.add('sw');
  setTimeout(()=>{setImg(i);li.style.setProperty('--d',dir>0?'60px':'-60px');requestAnimationFrame(()=>li.classList.remove('sw'))},200);
}
function fitLb(){lb.style.height=innerHeight+'px';lb.style.bottom='auto'}
addEventListener('resize',fitLb);addEventListener('orientationchange',fitLb);
function openLb(i){fitLb();lb.classList.add('on');document.body.style.overflow='hidden';show(i,0)}
function closeLb(){lb.classList.remove('on');document.body.style.overflow=''}
document.getElementById('cx').onclick=closeLb;
document.getElementById('nx').onclick=()=>show(cur+1,1);
document.getElementById('pv').onclick=()=>show(cur-1,-1);
li.draggable=false;
IDS.forEach((_,k)=>{const d=document.createElement('button');d.setAttribute('aria-label','Painting '+(k+1));d.onclick=()=>{if(k!==cur)show(k,k>cur?1:-1)};dots.appendChild(d)});
/* zoom (two fingers / Ctrl+wheel, limited 1x–3x) + pan + swipe */
const MAXZ=3;let sc=1,tx=0,ty=0;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function applyZ(){
  const r=li.parentElement.getBoundingClientRect();
  const mx=(sc-1)*r.width/2,my=(sc-1)*r.height/2;
  tx=clamp(tx,-mx,mx);ty=clamp(ty,-my,my);
  li.style.transform=(sc===1&&!tx&&!ty)?'':'translate('+tx+'px,'+ty+'px) scale('+sc+')';
}
function resetZ(){sc=1;tx=0;ty=0;li.style.transition='';li.style.transform=''}
const _setImg=setImg;setImg=function(i){resetZ();_setImg(i)};
const P=new Map();let mode='',x0=0,y0=0,dx=0,pd=0,ps=1,tx0=0,ty0=0;
const dist=()=>{const [a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
function begin(){
  if(P.size>=2){mode='pinch';pd=dist();ps=sc}
  else if(P.size===1){const q=[...P.values()][0];x0=q.x;y0=q.y;dx=0;tx0=tx;ty0=ty;mode=sc>1?'pan':'swipe'}
}
lb.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  P.set(e.pointerId,{x:e.clientX,y:e.clientY});li.style.transition='none';
  try{lb.setPointerCapture(e.pointerId)}catch(_){}
  begin();
});
lb.addEventListener('pointermove',e=>{
  if(!P.has(e.pointerId))return;
  P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(mode==='pinch'&&P.size>=2){sc=clamp(ps*dist()/pd,1,MAXZ);applyZ()}
  else if(mode==='pan'){tx=tx0+e.clientX-x0;ty=ty0+e.clientY-y0;applyZ()}
  else if(mode==='swipe'){dx=e.clientX-x0;li.style.transform='translateX('+dx+'px)'}
});
const endDrag=e=>{
  if(!P.has(e.pointerId))return;
  P.delete(e.pointerId);
  if(mode==='swipe'){
    li.style.transition='';li.style.transform='';
    if(Math.abs(dx)>50)show(cur+(dx<0?1:-1),dx<0?1:-1);
    mode='';dx=0;return;
  }
  if(sc<1.02)resetZ();
  if(P.size)begin();else{mode='';li.style.transition=''}
};
lb.addEventListener('pointerup',endDrag);lb.addEventListener('pointercancel',endDrag);
lb.addEventListener('wheel',e=>{
  if(!e.ctrlKey)return;
  e.preventDefault();
  sc=clamp(sc*Math.exp(-e.deltaY*0.01),1,MAXZ);
  li.style.transition='none';applyZ();
  if(sc<1.02)resetZ();
},{passive:false});
addEventListener('keydown',e=>{
  if(lb.classList.contains('on')){if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(cur+1,1);if(e.key==='ArrowLeft')show(cur-1,-1)}
});

/* footer slider */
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
  const draw=()=>{t.style.transform='translateX('+pos+'px)'};
  (function f(){if(!drag&&vis){pos-=.6;wr();draw()}requestAnimationFrame(f)})();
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
