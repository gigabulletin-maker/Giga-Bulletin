(function(){
  var pop=document.getElementById('pop'),t;
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(t);t=setTimeout(show,180000)} /* every close: reappears after 3 min */
  t=setTimeout(show,150000); /* first: 2.5 min after load */
  document.getElementById('popX').addEventListener('click',hide);
  document.getElementById('popGo').addEventListener('click',hide);
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
  var L=document.querySelectorAll('.letter');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    L.forEach(function(el){io.observe(el)});
  }else{L.forEach(function(el){el.classList.add('in')})}
  var P=document.querySelectorAll('.letter p'),rt;
  function fit(){P.forEach(function(p){p.style.fontSize='';var w=p.clientWidth,s=p.scrollWidth;if(s>w+1){p.style.fontSize=(parseFloat(getComputedStyle(p).fontSize)*w/s*.98)+'px'}})}
  fit();
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fit)}
  addEventListener('load',fit);
  addEventListener('resize',function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(fit)});
  var bar=document.getElementById('bar');
  var h=document.documentElement,tick=false;
  addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';tick=false})},{passive:true});
  var ft=document.getElementById('contribute-footer');
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){ft.classList.toggle('off',!es[0].isIntersecting)}).observe(ft)}
})();
