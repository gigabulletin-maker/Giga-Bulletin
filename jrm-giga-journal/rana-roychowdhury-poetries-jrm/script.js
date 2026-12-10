(function(){
  var root=document.documentElement,secs=[].slice.call(document.querySelectorAll('section')),nav=document.getElementById('nav');
  document.querySelectorAll('.poem').forEach(function(p){
    var ls=p.textContent.replace(/^\n+|\n+$/g,'').split('\n'),f=document.createDocumentFragment();p.textContent='';
    ls.forEach(function(t){var s=document.createElement('span');s.className='l';s.textContent=t===''?'\u00a0':t;f.appendChild(s)});
    p.appendChild(f);
  });
  var nf=document.createDocumentFragment();
  secs.forEach(function(s,i){var a=document.createElement('a');a.href='#p'+(i+1);a.setAttribute('aria-label',s.querySelector('h2').textContent);nf.appendChild(a)});
  nav.appendChild(nf);
  var dots=[].slice.call(nav.children);
  /* colours are parsed once, not on every scroll frame */
  function rgb(h){return[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function mix(a,b,t){return[Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)]}
  function css(c){return'rgb('+c[0]+','+c[1]+','+c[2]+')'}
  /* sky stops: [position, sky, text, accent, sun colour, sun core, sun x%, sun y(vh), sun scale]
     morning: soft peach-gold sun, starts in the title section (right side, level with the title), then rises
     noon: small, bright white-yellow sun at the very top
     evening: big deep orange-red sun sinking low on the left */
  var stops=[
    [0,  rgb('#d9efef'),rgb('#23313c'),rgb('#b8650f'),rgb('#ffcf70'),rgb('#fff4d6'),80,12,1.0],
    [.45,rgb('#e3f1f8'),rgb('#1f2b33'),rgb('#b8650f'),rgb('#fff0a0'),rgb('#ffffff'),50,38,.9],
    [1,  rgb('#ebb59c'),rgb('#3a1f26'),rgb('#8c2f3d'),rgb('#ff5a28'),rgb('#ffd9a0'),16,68,1.25]
  ];
  var NB=rgb('#02040a'),NF=rgb('#f3f0e8'),NA=rgb('#d9c58d');
  var bar=document.getElementById('bar'),orb=document.getElementById('orb'),moon=document.getElementById('moon'),ray=document.querySelector('.ray'),hdr=document.querySelector('header'),p4=document.getElementById('p4'),mainEl=document.querySelector('main');
  var kickEl=hdr.querySelector('.kick'),poetEl=hdr.querySelector('.poet');
  var tick=false,vh=1,vw=1,docEnd=1,nightStart=1,centers=[],curDot=-1,isNight=null,cache={};

  /* moon never moves: position it once */
  moon.style.left='82%';moon.style.top='9vh';moon.style.transform='translateX(-50%)';

  /* layout is measured only on load / resize, never inside the scroll handler */
  function measure(){
    vh=window.innerHeight||1;vw=root.clientWidth;
    docEnd=Math.max(1,root.scrollHeight-vh);
    nightStart=Math.max(1,p4.offsetTop-vh*.72);
    centers=secs.map(function(s){return mainEl.offsetTop+s.offsetTop+s.offsetHeight/2});
    /* starting sun: centred vertically on the title block (kicker to poet name), on the right side of the title section */
    var top=hdr.offsetTop+kickEl.offsetTop,bottom=hdr.offsetTop+poetEl.offsetTop+poetEl.offsetHeight;
    stops[0][7]=((top+bottom)/2-orb.offsetWidth/2)/vh*100;
  }
  function clamp(v){return Math.max(0,Math.min(1,v))}
  /* write a style value only when it really changed */
  function setv(el,name,val,id){if(cache[id]!==val){cache[id]=val;el.style.setProperty(name,val)}}
  function upd(){
    tick=false;
    var sy=window.pageYOffset,p=clamp(sy/docEnd);
    var nightBlend=clamp((sy-nightStart)/Math.max(1,vh*.12));
    var dayProgress=clamp(sy/Math.max(1,nightStart)),i=0;
    while(i<stops.length-2&&dayProgress>stops[i+1][0])i++;
    var a=stops[i],b=stops[i+1],k=clamp((dayProgress-a[0])/(b[0]-a[0]));
    function L(x,y){return x+(y-x)*k}
    setv(root,'--bg',css(mix(mix(a[1],b[1],k),NB,nightBlend)),'bg');
    setv(root,'--fg',css(mix(mix(a[2],b[2],k),NF,nightBlend)),'fg');
    setv(root,'--ac',css(mix(mix(a[3],b[3],k),NA,nightBlend)),'ac');
    var sun=css(mix(a[4],b[4],k));
    setv(ray,'--orb',sun,'rayorb');setv(orb,'--orb',sun,'orborb');
    setv(orb,'--core',css(mix(a[5],b[5],k)),'core');
    setv(ray,'--rayo',String(1-nightBlend*.94),'rayo');
    setv(hdr,'--tq',String(Math.max(0,1-dayProgress*3)),'tq');
    setv(orb,'--ox',(vw*L(a[6],b[6])/100).toFixed(1),'ox');
    setv(orb,'--oy',L(a[7],b[7]).toFixed(2),'oy');
    setv(orb,'--os',L(a[8],b[8]).toFixed(3),'os');
    var oo=String(1-clamp(nightBlend*1.8));if(cache.oo!==oo){cache.oo=oo;orb.style.opacity=oo}
    var mo=String(clamp((nightBlend-.52)/.48));if(cache.mo!==mo){cache.mo=mo;moon.style.opacity=mo}
    var nt=nightBlend>.55;if(nt!==isNight){isNight=nt;root.classList.toggle('night',nt)}
    var bt='scaleX('+p+')';if(cache.bt!==bt){cache.bt=bt;bar.style.transform=bt}
    var cc=vh*.52,cur=0,best=1e9;
    for(var n=0;n<centers.length;n++){var d=Math.abs(centers[n]-sy-cc);if(d<best){best=d;cur=n}}
    if(cur!==curDot){if(dots[curDot])dots[curDot].classList.remove('on');dots[cur].classList.add('on');curDot=cur}
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  var rz=false;
  function remeasure(){if(!rz){rz=true;requestAnimationFrame(function(){rz=false;measure();upd()})}}
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',remeasure);
  if(window.ResizeObserver)new ResizeObserver(remeasure).observe(mainEl);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(remeasure);
  measure();upd();

  /* looping animations (brush strokes, footer badge) only run while on screen */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'80px'});
    secs.forEach(function(s){io.observe(s)});io.observe(document.querySelector('footer'));
  }

  /* title section tilts toward the pointer (one update per frame) */
  var hd=hdr,pend=false,cx=0,cy=0;
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    hd.addEventListener('pointermove',function(e){
      cx=e.clientX;cy=e.clientY;
      if(!pend){pend=true;requestAnimationFrame(function(){pend=false;var r=hd.getBoundingClientRect();hd.style.setProperty('--px',((cx-r.left)/r.width-.5).toFixed(2));hd.style.setProperty('--py',((cy-r.top)/r.height-.5).toFixed(2))})}
    });
    hd.addEventListener('pointerleave',function(){hd.style.setProperty('--px',0);hd.style.setProperty('--py',0)});
  }

  /* popup: 3 min after load, then 2 min after every close */
  var pop=document.getElementById('pop'),timer=setTimeout(show,240000);
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,180000)}
  document.getElementById('pclose').onclick=hide;
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
