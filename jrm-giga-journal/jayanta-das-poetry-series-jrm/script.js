(function(){
var d=document,st=d.querySelector('.stem i'),mn=d.querySelector('main'),q=0;
var coarse=matchMedia('(max-width:700px),(pointer:coarse)').matches;

/* stem grows with scroll: metrics cached, scroll only writes one transform */
var sp=st.parentNode,T=0,Hh=1,M=1,ly=-1;
function mt(){var r=sp.getBoundingClientRect();T=r.top+scrollY;Hh=Math.max(1,r.height);M=Math.max(1,d.documentElement.scrollHeight-innerHeight);u()}
function u(){q=0;var y=scrollY;if(y===ly)return;ly=y;var t=Math.min(1,Math.max(0,y/M)),g=(innerHeight*(.65+.35*t)-(T-y))/Hh;st.style.transform='scaleY('+Math.min(1,Math.max(0,g)).toFixed(3)+')'}
addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(u)},{passive:true});
addEventListener('resize',function(){ly=-1;mt()});
addEventListener('load',function(){ly=-1;mt()});
if('ResizeObserver' in window)new ResizeObserver(function(){ly=-1;mt()}).observe(mn);
mt();

/* poem number leaf */
d.querySelectorAll('.house').forEach(function(h){var w=h.querySelector('.wall'),t=d.createElement('div');t.className='top';t.innerHTML='<b>'+h.querySelector('.num').textContent+'</b>';w.insertBefore(t,w.querySelector('.poem'))});

/* grass: built once, static; tips bend by hover or touch */
d.querySelectorAll('.house').forEach(function(h,i){var f=d.createElement('div');f.className='field gap'+((innerWidth<=700||i%2==0)?'':' r');f.dataset.n=46;f.dataset.a=8;f.dataset.b=30;f.dataset.w=7;h.appendChild(f)});
var fs=[].slice.call(d.querySelectorAll('.field[data-n]'));
fs.forEach(function(f){
var gap=f.classList.contains('gap'),n=+f.dataset.n,a=+f.dataset.a,b=+f.dataset.b,w=+f.dataset.w;
if(coarse)n=gap?64:Math.round(n*.4);
var W=f.offsetWidth||1000,H=f.offsetHeight||110,a1=.62*W,a2=Math.hypot(.24*W,.6*H),L=a1*2+a2,fr=d.createDocumentFragment();
for(var i=0;i<n;i++){
var e=d.createElement('i'),h=a+Math.random()*(b-a),p,pos;
if(gap){p=(i+Math.random()*.8)/n*96+1;var k=Math.sin(Math.PI*p/100);if(Math.random()>.12+.88*k*k)continue;h*=.4+.6*k;pos='left:'+p.toFixed(1)+'%'}
else{var s=(i+.5)/n*L,X,Y;
if(s<a1){X=s;Y=.18*H}else if(s<a1+a2){var t=(s-a1)/a2;X=.62*W-.24*W*t;Y=.18*H+.6*H*t}else{X=.38*W+(s-a1-a2);Y=.78*H}
p=X/W*100;pos='left:'+p.toFixed(2)+'%;bottom:'+(100-Y/H*100).toFixed(2)+'%'}
e.className='blade';e.style.cssText=pos+';--h:'+h.toFixed(0)+'px;--w:'+((gap&&coarse?5:w)+Math.random()*3).toFixed(0)+'px';
e._p=p;fr.appendChild(e)}
f.appendChild(fr);f._c=[].slice.call(f.children)});

/* skip grass that is off screen */
if('IntersectionObserver' in window){var vio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._v=e.isIntersecting})},{rootMargin:'100px 0px'});fs.forEach(function(f){vio.observe(f)})}

var px=-999,py=-999,ra=0,R=coarse?70:80;
function bend(){ra=0;fs.forEach(function(f){
if(f._v===false)return;
var r=f.getBoundingClientRect(),near=py>r.top-60&&py<r.bottom+40;
if(!near&&!f._o)return;f._o=near;var fw=r.width;
f._c.forEach(function(b){
var v=0;
if(near){var dx=r.left+fw*b._p/100-px;if(dx<R&&dx>-R){var g=1-Math.abs(dx)/R;v=Math.round((dx>0?1:-1)*g*g*8)*2}}
if(b._v!==v){b._v=v;b.style.setProperty('--d',v+'px')}})})}
function go(x,y){px=x;py=y;if(!ra)ra=requestAnimationFrame(bend)}
addEventListener('pointermove',function(e){if(e.pointerType!=='touch')go(e.clientX,e.clientY)},{passive:true});
d.documentElement.addEventListener('pointerleave',function(){go(-999,-999)});
function tc(e){var t=e.touches[0];if(t)go(t.clientX,t.clientY)}
addEventListener('touchstart',tc,{passive:true});
addEventListener('touchmove',tc,{passive:true});
function te(){setTimeout(function(){go(-999,-999)},250)}
addEventListener('touchend',te,{passive:true});
addEventListener('touchcancel',te,{passive:true});

/* image: tiny blurred preview first, sharp version loads when near */
var im=d.querySelector('.bloom img');
function full(){var x=new Image();x.referrerPolicy='no-referrer';x.onload=function(){im.src=x.src;im.classList.remove('lq')};x.src=im.dataset.full}
if('IntersectionObserver' in window){var iio=new IntersectionObserver(function(es){if(es[0].isIntersecting){iio.disconnect();full()}},{rootMargin:'600px 0px'});iio.observe(im)}else full();

/* fade-in on scroll */
if('IntersectionObserver' in window){d.documentElement.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.04});d.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}

/* contribute popup */
var ov=d.getElementById('ov'),t;
function show(){ov.style.display='flex'}
function hide(){ov.style.display='none';clearTimeout(t);t=setTimeout(show,180000)}
t=setTimeout(show,240000);
d.getElementById('x').onclick=hide;
ov.onclick=function(e){if(e.target===ov)hide()};
d.onkeydown=function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()};
})();
