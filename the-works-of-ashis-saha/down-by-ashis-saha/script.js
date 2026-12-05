const H=[
"Your soft voice/Makes me/Soundproof",
"A church;/Reduced density/Of humanity",
"Green noise;/Learning How to read/Your skin",
"Truth is/A stab/In time",
"This, a strong smell/Of flesh/Without hesitations",
"Flying youth/Two Questions/In my mind",
"Elevator isn't enough/To forgive/Einstein",
"Learning how to read/Their dreams/Another day",
"Spending 2am with collapsed engines/Burning in rain/Foreign tourists and there is a kid/Weaving at the door",
"3 feet away from moon/A old person/From west park street",
"A Group of cars/Waiting for/Revolution",
"Advertising is a trick/To steal your money,/A thief's death",
"A Bottle of wine/White bones/Truth is dying",
"I am not smart enough to have a decent job/There are Police allover in the city/Like cockroaches",
"It was me/There/Into the world",
"My head is spinning/Around a lamp/Nearly frozen",
"Hand twisted/Like a rope/With fire",
"A Long day is not ending/Frustrating conversations/With a police",
"I don't know you/Maybe who shouldn't be there/Into the night",
"Scientists are playing/With an atom/In An escalator"];
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
document.getElementById('flow').innerHTML=H.map((t,i)=>{
 const rot=((R()-.5)*11).toFixed(1),dy=Math.round(R()*70-20),mx=Math.round(R()*5)+'vw',px=Math.round(15+R()*70),pc=R()>.5?'#111':'#8a8a86';
 return '<div class="h" style="transform:translateY('+dy+'px) rotate('+rot+'deg);margin:'+Math.round(R()*30)+'px '+mx+';--px:'+px+'%;--pc:'+pc+'"><i>'+String(i+1).padStart(2,'0')+'</i>'+t.split('/').map(l=>'<span>'+l+'</span>').join('')+'</div>'}).join('');

const B=[["গিগা বুলেটিন","giga-bulletin"],["গিগা জার্নাল","giga-journal"],["গিগা অনুবাদ","giga-translation"],["গিগা পোয়েট্রি গ্রাউন্ড","giga-poetry-ground"],["গিগা ক্যানভাস","giga-canvas"],["অন্যান্য পত্রিকা ও বই","magazine-and-books"],["লেখা পাঠান","contribute-to-giga"],["যোগাযোগ","contact-us"],["FAQ","faq"],["প্রাইভেসি পলিসি","privacy-policy"]];
const tk=document.getElementById('tk'),tw=document.getElementById('tw');
const mk=()=>B.map(b=>'<a class="btn" href="/'+b[1]+'/">'+b[0]+'</a>').join('');
tk.innerHTML=mk()+mk();
let x=0,drag=false,sx=0,ox=0,moved=0;
const half=()=>tk.scrollWidth/2;
function wrap(){const h=half();if(x<=-h)x+=h;if(x>0)x-=h}
let vis=true,run=false;
function loop(){if(!vis||document.hidden){run=false;return}run=true;if(!drag){x+=.6;wrap()}tk.style.transform='translate3d('+x+'px,0,0)';requestAnimationFrame(loop)}
function kick(){if(!run&&vis&&!document.hidden)loop()}
if('IntersectionObserver' in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()}).observe(tw);
document.addEventListener('visibilitychange',kick);
tw.addEventListener('pointerdown',e=>{drag=true;moved=0;sx=e.clientX;ox=x;tw.classList.add('dragging')});
addEventListener('pointermove',e=>{if(!drag)return;moved=Math.abs(e.clientX-sx);x=ox+(e.clientX-sx);wrap()});
addEventListener('pointerup',()=>{drag=false;tw.classList.remove('dragging')});
tw.addEventListener('click',e=>{if(moved>6)e.preventDefault()},true);
loop();
;

(function(){
  var box=document.querySelector('.box');
  if(!box)return;
  var span=document.createElement('span');
  span.className='fit';
  while(box.firstChild)span.appendChild(box.firstChild);
  box.appendChild(span);
  function fit(){
    var cs=getComputedStyle(box);
    var avail=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    box.style.fontSize='100px';
    var w=span.getBoundingClientRect().width;
    if(w>0&&avail>0)box.style.fontSize=(100*avail/w*0.995)+'px';
  }
  fit();
  addEventListener('resize',fit);
  addEventListener('load',fit);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
;

(function(){
  var d=document.documentElement;
  d.classList.add('nm-wait');
  function show(){d.classList.remove('nm-wait')}
  if(document.fonts&&document.fonts.load){
    document.fonts.load("400 1em 'Comfortaa'","ashis saha").then(show,show);
    setTimeout(show,2500);
  }else{show()}
})();
