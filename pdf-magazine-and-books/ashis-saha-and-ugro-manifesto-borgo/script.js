(function(){
  var root=document.documentElement;
  try{if(window.self!==window.top)root.classList.add('emb')}catch(e){root.classList.add('emb')}
  var hero=document.getElementById('hero');requestAnimationFrame(function(){hero.classList.add('go')});
  var bar=document.getElementById('bar');

  // Load each magazine shortly before it arrives, so scrolling stays light
  var fr=document.querySelectorAll('.issue iframe');
  if('IntersectionObserver' in window){
    var lo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var f=e.target;f.src=f.dataset.src;lo.unobserve(f)}})},{rootMargin:'500px 0px'});
    fr.forEach(function(f){lo.observe(f)});
    // Pause looping animations while their section is off-screen (saves GPU/CPU on phones)
    var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'120px 0px'});
    document.querySelectorAll('.strip,.feature,.contribute').forEach(function(el){po.observe(el)});
  }else fr.forEach(function(f){f.src=f.dataset.src});

  // Build the animated read button
  document.querySelectorAll('.tap').forEach(function(t){var s=t.textContent.trim();t.setAttribute('aria-label',s);t.innerHTML='<span class="tb"><span class="tb-t">'+s+'</span><span class="tb-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>'});
  // Click to read; page scroll is released again when you click outside the magazine
  document.addEventListener('click',function(e){
    var tap=e.target.closest('.tap'),keep=tap&&tap.parentNode;
    document.querySelectorAll('.view.live').forEach(function(v){if(v!==keep)v.classList.remove('live')});
    if(keep)keep.classList.add('live');
  });

  var links=[].slice.call(document.querySelectorAll('#index a')),nav=document.getElementById('index');
  var issues=[].slice.call(document.querySelectorAll('.issue')),cur=-1,tk2=false,drag=false,tl=[-3,2,-2,3,-1];
  var tops=[],sh=0,vh=0,lastF=-1,lastP=-1,off=68,hold=-1;
  links.forEach(function(a,i){a.style.setProperty('--i',i)});

  // Measure layout once (not on every scroll frame) so scrolling never forces reflow
  var lead=document.getElementById('lead');
  function fitLead(){lead.style.fontSize='';
    for(var n=0;n<3;n++){var cw=lead.clientWidth,sw=lead.scrollWidth;if(sw<=cw+1)break;
      lead.style.fontSize=(parseFloat(getComputedStyle(lead).fontSize)*cw/sw*.98).toFixed(2)+'px'}}
  function measure(){var sy=window.scrollY;tops=issues.map(function(el){return el.getBoundingClientRect().top+sy});sh=root.scrollHeight;vh=root.clientHeight;off=(parseFloat(getComputedStyle(nav).top)||10)+58;lastF=-1}

  function sync(){tk2=false;var sy=window.scrollY;
    var p=sy/((sh-vh)||1);
    if(p!==lastP){lastP=p;bar.style.transform='scaleX('+p+')'}
    var line=innerHeight*.5,idx=0,last=issues.length-1;
    for(var i=0;i<=last;i++){if(tops[i]-sy<=line)idx=i;else break}
    var f=idx;
    if(idx<last){var a=tops[idx]-sy,b=tops[idx+1]-sy;f=idx+Math.min(1,Math.max(0,(line-a)/(b-a)))}
    if(innerHeight+sy>=sh-4)f=last;
    if(hold>=0)f=hold;
    if(Math.abs(f-lastF)<.0005)return;
    lastF=f;var c=Math.floor(f+.001);
    nav.style.setProperty('--f',f.toFixed(3));
    for(var j=0;j<links.length;j++){var g=j-c,k=Math.exp(-g*g/.1);
      var t='rotate('+tl[j%5]+'deg) scale('+((1+.7*k)/1.7).toFixed(3)+')',z=1+Math.round(k*10),L=links[j];
      if(L._t!==t){L._t=t;L.style.transform=t}
      if(L._z!==z){L._z=z;L.style.zIndex=z}}
    var r=c;
    if(r!==cur){cur=r;links.forEach(function(a,j){a.classList.toggle('on',j===r)})}}

  function req(){if(!tk2){tk2=true;requestAnimationFrame(sync)}}
  var sub=document.querySelector('.sub');
  function fitSub(){sub.style.fontSize='';
    for(var n=0;n<3;n++){var cw=sub.clientWidth,sw=sub.scrollWidth;if(sw<=cw+1)break;
      sub.style.fontSize=(parseFloat(getComputedStyle(sub).fontSize)*cw/sw*.98).toFixed(2)+'px'}}
  function remeasure(){fitLead();fitSub();measure();req()}
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',remeasure);
  addEventListener('load',remeasure);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(remeasure);
  if('ResizeObserver' in window){var rt=0;new ResizeObserver(function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(remeasure)}).observe(document.body)}

  function goto(i){scrollTo(0,tops[i]-off)}
  function pick(x){var i=idxAt(x);hold=i;goto(i);req()}
  function idxAt(x){var r=nav.getBoundingClientRect(),p=(x-r.left-22)/(r.width-44);return Math.max(0,Math.min(issues.length-1,Math.round(p*(issues.length-1))))}
  nav.addEventListener('pointerdown',function(e){drag=true;nav.setPointerCapture(e.pointerId);root.style.scrollSnapType='none';pick(e.clientX);e.preventDefault()});
  nav.addEventListener('pointermove',function(e){if(drag)pick(e.clientX)});
  function endDrag(){if(drag){drag=false;root.style.scrollSnapType=''}}
  nav.addEventListener('pointerup',endDrag);nav.addEventListener('pointercancel',endDrag);
  nav.addEventListener('click',function(e){e.preventDefault()});
  function rel(e){if(e.target.closest&&e.target.closest('#index'))return;if(hold>=0){hold=-1;req()}}
  addEventListener('wheel',rel,{passive:true});addEventListener('touchstart',rel,{passive:true});addEventListener('keydown',function(){if(hold>=0){hold=-1;req()}});
  fitLead();fitSub();measure();sync();
})();
