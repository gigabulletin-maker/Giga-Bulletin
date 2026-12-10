/* Drive IDs — add/remove freely. Frame widths vary (flexible) via the W list. */
const IDS=['1j2zTR8w7fq4peFnq7E9VH3EwmdeK-7a1','1cdiNrgtyd7XCaSBORID65EijVAhK6Gcv','1NRkDIErPIfE1GV1PEP5nsOFuzSGrWiFd','1PVnlSVsgl4Bww4R2DcVXgi487reGeGMb','1lJNCxrpthws1ZErcRnuKLsHNis4ew9YS','191EnF1x_K8epDdpP1_iS9rIxSQtE0lLc','1ZgS-LEZ7hpuObC8DBOZv2NyeWa2PSNZV','1RQPrwOEy3xhf8aK-dXzXkslWcEHj1RGj','1qVLZgETvbvVMF1A6FEPt1wQ2-O4IhfLA','1msmja3YLcZtHpiAlBraam6T8d5uVKqzV','1GSO9_faJNbwEzkuUmJli9gQred1qFv4o'];
const src=(id,w)=>'https://lh3.googleusercontent.com/d/'+id+'=w'+w;

/* name switch every 10s */
(function(){
  const el=document.getElementById('name'),v=[['Painter: Pramod Prakash',''],['পেইন্টার: প্রমোদ প্রকাশ','bn']];let i=0;
  setInterval(()=>{el.classList.add('out');setTimeout(()=>{i=1-i;el.textContent=v[i][0];el.className='name out '+v[i][1];requestAnimationFrame(()=>el.classList.remove('out'))},700)},10000);
})();

/* gallery: same width, natural height; starts at w300, upgrades after full page load */
const gal=document.getElementById('gal');
IDS.forEach((id,i)=>{
  const band=document.createElement('section');band.className='band';
  const f=document.createElement('figure');f.className='frame';
  f.innerHTML='<img draggable="false" alt="Painting '+(i+1)+'" src="'+src(id,300)+'">';
  f.addEventListener('click',()=>openLb(i));
  band.appendChild(f);gal.appendChild(band);
  const b=document.createElement('div');b.className='break';gal.appendChild(b);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('.frame').forEach(f=>io.observe(f));
const imgs=()=>document.querySelectorAll('.frame img');
function upgrade(im,id,ws){let k=0;(function next(){if(k>=ws.length)return;const t=new Image();t.onload=()=>{im.src=t.src;k++;next()};t.src=src(id,ws[k])})()}
function boost(){imgs().forEach((im,i)=>setTimeout(()=>upgrade(im,IDS[i],[600,900,1200]),i*200))}
if(document.readyState==='complete')boost();else addEventListener('load',boost);

/* lightbox: close button; drag (finger or mouse), arrows, keys */
const lb=document.getElementById('lb'),li=document.getElementById('li'),dots=document.getElementById('dots');let cur=0;
function setImg(i){
  cur=(i+IDS.length)%IDS.length;const my=cur;
  li.src=imgs()[cur].src;[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===cur));
  const t=new Image();t.onload=()=>{if(cur===my)li.src=t.src};t.src=src(IDS[cur],1600);
}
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
let x0=0,dx=0,dr=false;
lb.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dr=true;x0=e.clientX;dx=0;li.style.transition='none';lb.setPointerCapture(e.pointerId)});
lb.addEventListener('pointermove',e=>{if(!dr)return;dx=e.clientX-x0;li.style.transform='translateX('+dx+'px)'});
const endDrag=()=>{if(!dr)return;dr=false;li.style.transition='';li.style.transform='';if(Math.abs(dx)>50)show(cur+(dx<0?1:-1),dx<0?1:-1)};
lb.addEventListener('pointerup',endDrag);lb.addEventListener('pointercancel',endDrag);
addEventListener('keydown',e=>{
  if(lb.classList.contains('on')){if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(cur+1,1);if(e.key==='ArrowLeft')show(cur-1,-1)}
  else if(e.key==='Escape'&&ov.style.display==='flex')hide();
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

/* popup: first at 70s, then 90s after each close */
const ov=document.getElementById('ov');let tm;
const showPop=()=>{ov.style.display='flex'};
function hide(){ov.style.display='none';clearTimeout(tm);tm=setTimeout(showPop,180000)}
tm=setTimeout(showPop,240000);
document.getElementById('x').onclick=hide;
ov.addEventListener('click',e=>{if(e.target===ov)hide()});
