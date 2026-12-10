(function(){
var pop=document.querySelector('.pop');
function showPop(){pop.classList.add('on')}
function hidePop(){pop.classList.remove('on');setTimeout(showPop,180000)}
pop.querySelector('button').addEventListener('click',hidePop);
addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('on'))hidePop()});
setTimeout(showPop,240000);

var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
function R(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* scissor-cut edges: points as [x%, xpx, y%, ypx, edge] */
function poly(r,sc,j,st){
 var a=18*sc+r()*22*sc,b=r()<.6?14*sc+r()*26*sc:0,c=r()<.6?14*sc+r()*26*sc:0,d=r()<.5?12*sc+r()*24*sc:0,P=[],x,y;
 P.push([0,a,0,0,1]);
 for(x=st+4;x<96-st/2;x+=st)P.push([x,0,0,r()*j,1]);
 if(b)P.push([100,-b,0,0,1],[100,0,0,b,0]);else P.push([100,0,0,0,1]);
 for(y=st+4;y<96;y+=st)P.push([100,0,y,0,0]);
 if(c)P.push([100,0,100,-c,2],[100,-c,100,0,2]);else P.push([100,0,100,0,2]);
 for(x=96-st;x>st/2;x-=st)P.push([x,0,100,-r()*j,2]);
 if(d)P.push([0,d,100,0,2],[0,0,100,-d,0]);else P.push([0,0,100,0,2]);
 for(y=96-st;y>st/2;y-=st)P.push([0,0,y,0,0]);
 P.push([0,0,0,a,0]);return P}
function fmt(P,k,S){var n=P.length;return 'polygon('+P.map(function(p,i){var x=p[0],xo=p[1],y=p[2],yo=p[3];
 if(k){var a=-.75*Math.PI+i/n*2*Math.PI,z=S[i],bx=50+35*z*Math.cos(a),by=115+105*z*Math.sin(a);x+=(bx-x)*k;xo*=1-k;y*=1-k;yo=yo*(1-k)+by*k}
 return 'calc('+x.toFixed(2)+'% + '+xo.toFixed(1)+'px) calc('+y.toFixed(2)+'% + '+yo.toFixed(1)+'px)'}).join(',')+')'}
function torn(P,r){var el=[],i,a,b,m,pick={},out=[];
 function kind(a,b){if(a[4]==1&&b[4]==1&&a[2]==0&&b[2]==0&&a[0]<b[0])return 1;if(a[4]==2&&b[4]==2&&a[2]==100&&b[2]==100&&a[0]>b[0])return 2;
  if(a[4]==0&&b[4]==0&&a[0]==100&&b[0]==100&&a[2]<b[2]&&a[2]>0)return 3;if(a[4]==0&&b[4]==0&&a[0]==0&&b[0]==0&&a[2]>b[2]&&b[2]>0)return 4;return 0}
 for(i=0;i<P.length-1;i++)if(kind(P[i],P[i+1]))el.push(i);
 pick[el[Math.floor(r()*el.length)]]=1;pick[el[Math.floor(r()*el.length)]]=1;
 for(i=0;i<P.length;i++){a=P[i];b=P[i+1];out.push(a);
  if(!pick[i])continue;var kd=kind(a,b),n=7;
  for(m=1;m<=n;m++){var f=m/(n+1),d=3+r()*9;
   if(kd==1)out.push([a[0]+(b[0]-a[0])*f,0,0,d,1]);
   else if(kd==2)out.push([a[0]+(b[0]-a[0])*f,0,100,-d,2]);
   else if(kd==3)out.push([100,-d,a[2]+(b[2]-a[2])*f,0,0]);
   else if(kd==4)out.push([0,d,a[2]+(b[2]-a[2])*f,0,0])}}
 return out}
var seed=7;
document.querySelectorAll('[data-cut]').forEach(function(el){var q=el.dataset.cut.split(',').map(Number),r=R(seed+=13),P=poly(r,q[0],q[1],q[2]);if(el.classList.contains("wrap"))P=torn(P,r);
 el.style.setProperty('--cut',fmt(P,0));
 if(el.classList.contains('wrap')){el._P=P;el._S=P.map(function(){return .8+r()*.35})}});

/* crumple facets: shaded triangles, white = lit ridge, brown = shadow valley */
function fac(S,n,al,sd){var r=R(sd),p=[],i,j,o='';
 for(j=0;j<=n;j++)for(i=0;i<=n;i++){var x=i*S/n,y=j*S/n;if(i&&i<n)x+=(r()-.5)*S/n*.85;if(j&&j<n)y+=(r()-.5)*S/n*.85;p.push([x,y])}
 for(j=0;j<n;j++)for(i=0;i<n;i++){var a=p[j*(n+1)+i],b=p[j*(n+1)+i+1],c=p[(j+1)*(n+1)+i],d=p[(j+1)*(n+1)+i+1];
  [[a,b,c],[b,d,c]].forEach(function(t){var v=r()-.5;
   o+='<polygon points="'+t.map(function(q){return q[0].toFixed(0)+','+q[1].toFixed(0)}).join(' ')+'" fill="'+(v>0?'#fff':'#5a3a10')+'" fill-opacity="'+(Math.abs(v)*al).toFixed(3)+'" stroke="#6a4a1a" stroke-opacity="'+(al*.1).toFixed(3)+'" stroke-width=".8"/>'})}
 return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+S+'" height="'+S+'">'+o+'</svg>')+'")'}

/* poems: "N|text" = indent, blank line = stanza gap */
document.querySelectorAll('[data-poem]').forEach(function(d){
 var h='';d.textContent.split('\n').forEach(function(l){
  if(!l.trim()){h+='<span class="gap"></span>';return}
  var m=l.match(/^(\d+)\|(.*)$/),i=0;if(m){i=m[1];l=m[2]}
  h+='<span class="ln"'+(i?' style="--i:'+i+'"':'')+'>'+l+'</span>'});
 d.innerHTML=h});

if(!('IntersectionObserver' in window))return;
root.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.snap,.portrait,.bq').forEach(function(el){io.observe(el)});
/* Plain blurred preview: bio 0.5s, middle photo 1s; reveal after decoding. */
var imageObserver=new IntersectionObserver(function(entries){entries.forEach(function(e){
 if(!e.isIntersecting)return;imageObserver.unobserve(e.target);loadPhoto(e.target);
})},{rootMargin:'100% 0px'});
function loadPhoto(low){
 var box=document.createElement('span');box.className='progressive-image';
 low.parentNode.insertBefore(box,low);box.appendChild(low);low.classList.add('progressive-preview');
 var shown=new Promise(function(resolve){
  function ready(){setTimeout(function(){box.classList.add('preview-clear');resolve()},low.closest('.portrait')?500:1000)}
  if(low.complete&&low.naturalWidth)ready();else{low.addEventListener('load',ready,{once:true});low.addEventListener('error',resolve,{once:true})}
 });
 var high=new Image();high.className='progressive-full';high.alt='';high.setAttribute('aria-hidden','true');high.decoding='async';high.referrerPolicy='no-referrer';
 high.onload=function(){
  var decoded=high.decode?high.decode().catch(function(){}):Promise.resolve();
  Promise.all([shown,decoded]).then(function(){box.classList.add('ready')});
 };
 var target=Math.min(Number(low.dataset.full.match(/=w(\d+)/)[1]),Math.ceil((low.getBoundingClientRect().width||600)*Math.min(devicePixelRatio||1,2)));
 high.src=low.dataset.full.replace(/=w\d+$/,'=w'+target);box.appendChild(high);
}
document.querySelectorAll('img[data-full]').forEach(function(img){imageObserver.observe(img)});
if(reduce)return;

/* paper folded vertically in thirds (two fold lines) and once across the middle: unfolds as it scrolls in */
function ease(t){return t*t*(3-2*t)}
function cl(v){return Math.max(0,Math.min(1,v))}
function el(t,c){var e=document.createElement(t);e.className=c;return e}
function mk(w){var sheet=w.querySelector('.sheet'),f=el('div','fold'),ps=el('div','persp'),sds=[];
 function col(c){var v=el('div','vp c'+c),win=el('div','win'),x=sheet.cloneNode(true),sd=el('i','sd');
  x.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id')});
  x.style.setProperty('--c',c);win.appendChild(x);win.appendChild(el('i','cr'));win.appendChild(sd);v.appendChild(win);
  if(c!=1){var bk=el('div','bk pp'),sb=el('i','sd');bk.appendChild(el('i','cr'));bk.appendChild(sb);v.appendChild(bk);sds.push(sd,sb)}
  return v}
 var c0=col(0),c1=col(1),c2=col(2);c1.appendChild(c0);c1.appendChild(c2);ps.appendChild(c1);f.appendChild(ps);f.setAttribute('aria-hidden','true');w.appendChild(f);
 return{w:w,f:f,c0:c0,c2:c2,sds:sds,k:-1}}
var activeFolds=[],running=false;
/* The middle third stays fixed. Open left first, then right, in 900ms. */
function pose(o,p){
 var l=1-ease(cl(p/.48)),r=1-ease(cl((p-.50)/.50));
 o.f.style.setProperty('--k',Math.max(l,r));
 o.c0.style.transform='translateZ('+(3*l)+'px) rotateY('+(179.5*l)+'deg)';
 o.c2.style.transform='translateZ('+(1.5*r)+'px) rotateY('+(-179.5*r)+'deg)';
 o.sds.forEach(function(d,i){var a=i<2?l:r;d.style.opacity=(Math.abs(Math.sin(a*Math.PI))*.3).toFixed(3)});
}
/* Prepare only nearby sheets; keep distant poems out of the 3D layer tree. */
var foldStates=new WeakMap();
function prepare(w){
 var o=foldStates.get(w);if(o)return o;
 o=mk(w);o.start=null;o.done=false;foldStates.set(w,o);
 w.classList.add('fl');o.f.style.display='block';pose(o,0);return o;
}
/* Sample the existing motion once, then let the compositor play it. */
function settle(o){
 if(!o||o.done)return;o.done=true;o.w.classList.remove('fl');
 if(o.animations)o.animations.forEach(function(a){a.cancel()});
 o.f.remove();
}
function begin(w){
 var o=prepare(w);if(o.done||o.queued)return;o.queued=true;
 requestAnimationFrame(function(){requestAnimationFrame(function(){
  if(o.done)return;var rect=w.getBoundingClientRect();
  if(rect.bottom<=0||rect.top>=innerHeight){settle(o);return}
  if(!o.c0.animate){fallback(o);return}
  var left=[],right=[],shadesL=[],shadesR=[],crease=[];
  for(var i=0;i<=60;i++){
   var p=i/60,l=1-ease(cl(p/.48)),r=1-ease(cl((p-.5)/.5));
   left.push({offset:p,transform:'translateZ('+(3*l)+'px) rotateY('+(179.5*l)+'deg)'});
   right.push({offset:p,transform:'translateZ('+(1.5*r)+'px) rotateY('+(-179.5*r)+'deg)'});
   shadesL.push({offset:p,opacity:Math.abs(Math.sin(l*Math.PI))*.3});
   shadesR.push({offset:p,opacity:Math.abs(Math.sin(r*Math.PI))*.3});
   crease.push({offset:p,opacity:Math.max(l,r)});
  }
  var opts={duration:900,fill:'forwards',easing:'linear'},animations=[];
  animations.push(o.c0.animate(left,opts),o.c2.animate(right,opts));
  o.sds.forEach(function(d,i){animations.push(d.animate(i<2?shadesL:shadesR,opts))});
  o.f.querySelectorAll('.cr').forEach(function(d){animations.push(d.animate(crease,opts))});
  o.animations=animations;animations[1].finished.then(function(){settle(o)}).catch(function(){});
 })});
}
function fallback(o){
 var start=null;function tick(now){if(o.done)return;if(start===null)start=now;var p=cl((now-start)/900);pose(o,p);
 if(p<1)requestAnimationFrame(tick);else{settle(o)}}
 requestAnimationFrame(tick);
}
var prepareObserver=new IntersectionObserver(function(entries){
 entries.forEach(function(e){if(e.isIntersecting){prepare(e.target);prepareObserver.unobserve(e.target)}});
},{rootMargin:'100% 0px',threshold:0});
var foldObserver=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
  var o=foldStates.get(e.target);
  if(e.isIntersecting){begin(e.target)}
  else if(o&&o.queued){settle(o);foldObserver.unobserve(e.target)}
  else if(e.boundingClientRect.bottom<=0){
   /* A fast fling can jump over the entry area between observer samples. */
   if(o)settle(o);else foldStates.set(e.target,{done:true});
   prepareObserver.unobserve(e.target);foldObserver.unobserve(e.target);
  }
 });
},{rootMargin:'0px 0px -12% 0px',threshold:0});
document.querySelectorAll('.wrap').forEach(function(w){prepareObserver.observe(w);foldObserver.observe(w)});
})();
