
(function(){
  var d=document;
  var ov=d.getElementById('ov'),close=d.getElementById('x'),timer;
  function show(){ov.style.display='flex';}
  function hide(){
    ov.style.display='none';
    clearTimeout(timer);
    timer=setTimeout(show,150000);
  }
  timer=setTimeout(show,180000);
  close.addEventListener('click',hide);
  ov.addEventListener('click',function(e){if(e.target===ov)hide()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()});
  var h=d.getElementById('hero');
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){h.classList.toggle('paused',!e[0].isIntersecting)}).observe(h);}
})();
