(function(){
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const secs=[...document.querySelectorAll('.sec')],N=secs.length,A=.3;
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';

/* circular animated numerals + line wrapping */
secs.forEach((s,i)=>{

  s.querySelector('.num').innerHTML='<span class="number-value">'+bn(i+1)+'</span>';
  const t=s.querySelector('.txt');
  t.innerHTML=t.textContent.split('\n').map(x=>x.trim()?'<span class="l">'+x.trim()+'</span>':'<span class="l g"></span>').join('');
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:0,rootMargin:'200px 0px'});
secs.forEach(s=>io.observe(s));
const pv=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)),{rootMargin:'120px'});
const animatedRegions=[...secs,document.querySelector('.hero'),document.querySelector('.contribute')];
animatedRegions.forEach(x=>pv.observe(x));
function restoreVisibleRegions(){
 animatedRegions.forEach(region=>{
  const r=region.getBoundingClientRect();
  if(r.bottom>=-120&&r.top<=innerHeight+120){
   region.classList.remove('off');
   if(region.classList.contains('sec'))region.classList.add('on');
  }
 });
 forceLayoutMeasure=true;measure();
}
addEventListener('pageshow',restoreVisibleRegions);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)restoreVisibleRegions()});

/* ASTROLABE DIAL: rotating bezel, numerals riding the ring on wire spokes, rolling odometer core, orbiting satellite */
const dl=$('dl'),launcher=$('dial-launcher'),launcherNumber=$('launcher-number');
let dialCloseTimer=0,dialInteracting=false;
function closeDial(){
 if(dialInteracting)return;
 dl.classList.remove('is-open');launcher.classList.remove('dial-open');
 launcher.setAttribute('aria-expanded','false');dl.inert=true;
 if(dl.contains(document.activeElement))launcher.focus({preventScroll:true});
}
function queueDialClose(){clearTimeout(dialCloseTimer);if(!dialInteracting)dialCloseTimer=setTimeout(closeDial,3000)}
function openDial(){
 dl.inert=false;dl.classList.add('is-open');launcher.classList.add('dial-open');
 launcher.setAttribute('aria-expanded','true');lf=-1;upd();dl.focus({preventScroll:true});queueDialClose();
}
launcher.addEventListener('click',openDial);
dl.inert=true;
dl.addEventListener('pointerdown',()=>{dialInteracting=true;clearTimeout(dialCloseTimer)},true);
function releaseDial(){dialInteracting=false;queueDialClose()}
dl.addEventListener('pointerup',releaseDial);
dl.addEventListener('pointercancel',releaseDial);
dl.addEventListener('lostpointercapture',releaseDial);
dl.addEventListener('keydown',e=>{if(e.key==='Escape'){dialInteracting=false;closeDial()}else queueDialClose()});
dl.addEventListener('click',queueDialClose);
let ticks='';for(let k=0;k<60;k++){const a=k*Math.PI/30,r2=k%5?91.5:88.5,c=Math.cos(a),sn=Math.sin(a);ticks+='<path d="M'+(96*sn).toFixed(1)+' '+(-96*c).toFixed(1)+'L'+(r2*sn).toFixed(1)+' '+(-r2*c).toFixed(1)+'" stroke="hsl('+(210+40*Math.sin(k/60*Math.PI*2)).toFixed(0)+' 88% 60%)"/>'}
dl.innerHTML='<svg viewBox="-100 -100 200 200"><defs><clipPath id="cc"><circle r="27"/></clipPath><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b6cff"/><stop offset=".4" stop-color="#3d86d8"/><stop offset=".7" stop-color="#4fd1ff"/><stop offset="1" stop-color="#7de9d2"/></linearGradient><linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b4a86"/><stop offset=".55" stop-color="#3d86d8"/><stop offset="1" stop-color="#00b7e0"/></linearGradient><radialGradient id="gc" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#cfe8ff"/><stop offset="1" stop-color="#7fb8f5"/></radialGradient></defs>'
+'<g id="bz" stroke-width="1.9" stroke-linecap="round">'+ticks+'</g>'
+'<circle id="arc" r="83" fill="none" stroke="url(#ga)" stroke-width="3.4" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90)" style="filter:drop-shadow(0 0 3px #4fd1ff)"/>'
+'<circle r="52" fill="none" stroke="#e1eefb" stroke-width="1.5" stroke-dasharray="2 4"/>'
+'<g id="spk" stroke-linecap="round"></g><g id="nums"></g>'
+'<circle r="31" fill="url(#gc)" stroke="url(#ga)" stroke-width="2.5"/>'
+'<g clip-path="url(#cc)"><g id="od"></g></g>'
+'<path d="M-8 -101L8 -101L0 -88Z" fill="#3d86d8"/></svg><i class="dsat"></i><i class="drip"></i>';
dl.insertAdjacentHTML('beforeend','<button class="dial-next" type="button" aria-label="Next poem" title="Next poem"></button>');
dl.title='Drag the ring to explore · Tap the center for the next poem';
const nums=$('nums'),spk=$('spk'),od=$('od'),bz=$('bz'),arc=$('arc'),items=[];
for(let i=0;i<N;i++){
  const g=document.createElementNS(NS,'g'),c=document.createElementNS(NS,'circle'),t=document.createElementNS(NS,'text'),
        l=document.createElementNS(NS,'line'),o=document.createElementNS(NS,'text');
  c.setAttribute('r',19);c.setAttribute('class','hit');c.dataset.i=i;t.textContent=bn(i+1);g.append(c,t);nums.appendChild(g);
  spk.appendChild(l);
  o.textContent=bn(i+1);o.style.fontSize='30px';o.style.fontWeight='900';o.style.fill='url(#gt)';od.appendChild(o);
  items.push({g,t,l,o});
}
const tops=()=>T;
function idx(){const T=tops(),y=scrollY+innerHeight*A;let i=0;while(i<N-1&&T[i+1]<=y)i++;
  const f=i<N-1?i+Math.max(0,(y-T[i])/(T[i+1]-T[i])):N-1;return Math.min(N-1,Math.max(0,f))}
function posOf(f){const T=tops(),i=Math.min(N-2,Math.floor(f)),k=f-i;return T[i]+(T[i+1]-T[i])*k-innerHeight*A}
let cur=-1;
function draw(f){
  const c=Math.round(f);if(c!==cur){cur=c;dl.setAttribute('aria-valuenow',c+1);launcherNumber.textContent=bn(c+1);launcher.setAttribute('aria-label','Open poem navigation — '+bn(c+1));dl.setAttribute('aria-valuetext',bn(c+1)+' — '+secs[c].querySelector('h2').textContent)}
  if(!dl.classList.contains('is-open'))return;
  const R=64,step=360/N;
  items.forEach((o,i)=>{
    const d=((i-f)*step+540)%360-180,a=d*Math.PI/180,near=Math.max(0,1-Math.abs(d)/step),
          sn=Math.sin(a),cs=Math.cos(a),sc=.7+.75*near;
    o.g.setAttribute('transform','translate('+(R*sn).toFixed(1)+' '+(-R*cs).toFixed(1)+') scale('+sc.toFixed(2)+')');
    o.t.style.opacity=.4+.6*near;o.t.style.fill=near>.5?'url(#gt)':'#3d86d8';o.l.setAttribute('stroke','hsl('+(225-near*45).toFixed(0)+' 88% '+(70-near*24).toFixed(0)+'%)');
    o.l.setAttribute('x1',(34*sn).toFixed(1));o.l.setAttribute('y1',(-34*cs).toFixed(1));
    o.l.setAttribute('x2',((R-13*sc)*sn).toFixed(1));o.l.setAttribute('y2',(-(R-13*sc)*cs).toFixed(1));
    o.l.setAttribute('stroke-width',(1+2.2*near).toFixed(1));o.l.setAttribute('opacity',(.25+.75*near).toFixed(2));
    const dy=(i-f)*34,ad=Math.abs(dy);
    o.o.setAttribute('transform','translate(0 '+dy.toFixed(1)+') scale('+Math.max(.3,1-ad/70).toFixed(2)+')');
    o.o.style.opacity=Math.max(0,1-ad/34).toFixed(2);
  });
  bz.setAttribute('transform','rotate('+(-f*60)+')');

}
let readingGeometryDirty=true;
let T=[],LT=0,LH=1,lf=-1,lp=-1,tk=0;
let measureFrame=0,layoutWidth=-1,layoutHeight=-1,forceLayoutMeasure=true;
function measure(){
 if(measureFrame)return;
 measureFrame=requestAnimationFrame(()=>{
  measureFrame=0;
  const container=$('line'),width=container.offsetWidth,height=container.offsetHeight;
  // Mobile browser chrome changes viewport height without changing poem layout.
  if(forceLayoutMeasure||width!==layoutWidth||height!==layoutHeight||!T.length){
   forceLayoutMeasure=false;
   layoutWidth=width;layoutHeight=height;readingGeometryDirty=true;
   T=secs.map(x=>x.getBoundingClientRect().top+scrollY);
   const r=container.getBoundingClientRect();LT=r.top+scrollY;LH=r.height;
  }
  lf=-1;findReadingPoem();upd();
 });
}
function upd(){
  for(let i=0;i<N;i++){
 if(T[i]<scrollY+innerHeight+200&&(i===N-1||T[i+1]>scrollY-200)){
  if(!secs[i].classList.contains('on'))secs[i].classList.add('on');
  if(secs[i].classList.contains('off'))secs[i].classList.remove('off');
 }
}
  const f=idx();if(Math.abs(f-lf)>.0004){lf=f;draw(f)}
  const p=Math.min(1,Math.max(0,(innerHeight*.5-(LT-scrollY))/(LH-70)));
  if(Math.abs(p-lp)>.0004){lp=p;$('sp').style.setProperty('--progress',p.toFixed(4));arc.setAttribute('stroke-dashoffset',(100-p*100).toFixed(2))}
}
addEventListener('scroll',()=>{
 if(!readingScrolling){
  readingScrolling=true;clearTimeout(readingTimer);lightLine(null);
  document.documentElement.classList.add('is-scrolling');
 }
 clearTimeout(scrollIdleTimer);
 scrollIdleTimer=setTimeout(finishReadingScroll,160);
 if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;upd()})}
},{passive:true});
function finishReadingScroll(){
 clearTimeout(scrollIdleTimer);
 if(!readingScrolling)return;
 readingScrolling=false;
 document.documentElement.classList.remove('is-scrolling');
 topReadingPoem=-1;topReadingLine=-1;findReadingPoem();
}
if('onscrollend' in document)document.addEventListener('scrollend',finishReadingScroll,{passive:true});
addEventListener('resize',measure);addEventListener('load',measure);
if(window.ResizeObserver)new ResizeObserver(measure).observe($('line'));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{forceLayoutMeasure=true;measure()});
measure();

/* drag to spin / tap numeral / arrow keys */
let drag=null,dragFrame=0;
const clamp=f=>Math.min(N-1,Math.max(0,f));
const ang=e=>Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx)*180/Math.PI;
function flushDrag(){dragFrame=0;if(drag&&drag.moved){scrollTo({top:posOf(drag.f),behavior:'instant'});upd()}}
dl.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('.dial-next'))return;
 const b=dl.getBoundingClientRect();
 drag={id:e.pointerId,cx:b.left+b.width/2,cy:b.top+b.height/2,f:idx(),moved:false,x:e.clientX,y:e.clientY,t:e.target};
 drag.a=ang(e);dl.setPointerCapture(e.pointerId);scrollTo({top:scrollY,behavior:'instant'});
});
dl.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
 if(!drag.moved)return;
 const a=ang(e),d=((a-drag.a+540)%360)-180;drag.a=a;
 if(Math.hypot(e.clientX-drag.cx,e.clientY-drag.cy)>12)drag.f=clamp(drag.f-d/(360/N));
 if(!dragFrame)dragFrame=requestAnimationFrame(flushDrag);
});
function endDrag(e,cancelled=false){
 if(!drag||e.pointerId!==drag.id)return;
 if(dragFrame){cancelAnimationFrame(dragFrame);dragFrame=0}
 if(drag.moved)flushDrag();
 else if(!cancelled){const c=drag.t.dataset&&drag.t.dataset.i;if(c!==undefined)scrollTo({top:posOf(+c),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 drag=null;
}
dl.addEventListener('pointerup',e=>endDrag(e));
dl.addEventListener('pointercancel',e=>endDrag(e,true));
dl.addEventListener('lostpointercapture',e=>endDrag(e,true));
dl.querySelector('.dial-next').addEventListener('click',()=>{
 const next=(Math.round(idx())+1)%N;
 scrollTo({top:posOf(next),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
dl.addEventListener('keydown',e=>{const k={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];
  if(k){e.preventDefault();scrollTo({top:posOf(Math.min(N-1,Math.max(0,Math.round(idx())+k))),behavior:'smooth'})}});

/* One reading timer for the poem at the reading position. */
const poemLines=secs.map(s=>[...s.querySelectorAll('.l:not(.g)')]);
const lineDurations=new WeakMap();
let hot=null,readingPoem=-1,readingLine=0,readingTimer=0,readingFrame=0;
let readingScrolling=false,scrollIdleTimer=0;
function lightLine(line){
 if(hot===line)return;
 if(hot)hot.classList.remove('hot');
 hot=line;if(hot)hot.classList.add('hot');
}
function lineDelay(line){
 if(lineDurations.has(line))return lineDurations.get(line);
 const words=line.textContent.trim().split(/\s+/u).filter(Boolean).length;
 const duration=Math.min(5000,Math.max(3000,words*350));
 lineDurations.set(line,duration);return duration;
}
function playLine(){
 clearTimeout(readingTimer);
 if(readingPoem<0||document.hidden||readingScrolling)return;
 const lines=poemLines[readingPoem],line=lines[readingLine];
 if(!line)return;
 lightLine(line);
 readingTimer=setTimeout(()=>{
  if(readingLine+1<lines.length){readingLine++;playLine()}
 },lineDelay(line));
}
let topReadingPoem=-1,topReadingLine=-1,readingGeometry=[];
function layoutTop(element){
 let top=0;
 for(let node=element;node;node=node.offsetParent)top+=node.offsetTop;
 return top;
}
function cacheReadingGeometry(){
 readingGeometry=[];
 poemLines.forEach((lines,poem)=>lines.forEach((line,index)=>{
  const top=layoutTop(line);
  readingGeometry.push({top,bottom:top+line.offsetHeight,poem,index});
 }));
 readingGeometryDirty=false;
}
function findReadingPoem(){
 readingFrame=0;
 if(document.hidden||readingScrolling)return;
 // Cache layout; scrolling uses a binary search without DOM measurements.
 if(readingGeometryDirty)cacheReadingGeometry();
 const edge=scrollY+Math.min(64,innerHeight*.08),limit=scrollY+innerHeight*.65;
 let low=0,high=readingGeometry.length;
 while(low<high){const mid=(low+high)>>>1;if(readingGeometry[mid].bottom<=edge)low=mid+1;else high=mid}
 const line=readingGeometry[low];
 const visible=line&&line.top<limit;
 const next=visible?line.poem:-1,start=visible?line.index:-1;
 if(next===topReadingPoem&&start===topReadingLine)return;
 topReadingPoem=next;topReadingLine=start;
 clearTimeout(readingTimer);readingPoem=next;readingLine=Math.max(0,start);
 lightLine(null);if(next>=0)playLine();
}
function scheduleReading(){if(!readingFrame)readingFrame=requestAnimationFrame(findReadingPoem)}
addEventListener('resize',scheduleReading,{passive:true});
addEventListener('load',scheduleReading,{once:true});
if(document.fonts)document.fonts.ready.then(scheduleReading);
document.addEventListener('visibilitychange',()=>{
 clearTimeout(readingTimer);
 if(!document.hidden){findReadingPoem();playLine()}
});
document.addEventListener('click',e=>{
 const line=e.target.closest&&e.target.closest('.l:not(.g)');
 if(!line)return;
 const section=line.closest('.sec'),i=secs.indexOf(section);
 if(i<0)return;
 readingPoem=i;readingLine=poemLines[i].indexOf(line);playLine();
});
findReadingPoem();

/* popup: first after 3 min, then 2 min after every close, repeating */
const ov=$('ov');let tm;
const show=()=>{ov.style.display='flex'};
const hide=()=>{ov.style.display='none';clearTimeout(tm);tm=setTimeout(show,180000)};
tm=setTimeout(show,240000);
$('x').addEventListener('click',hide);$('pa').addEventListener('click',hide);
ov.addEventListener('click',e=>{if(e.target===ov)hide()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
