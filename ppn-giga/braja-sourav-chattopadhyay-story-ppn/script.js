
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
})();

;

(function(){
  var s=document.querySelector('.spread'),st=document.querySelector('.spread-stage');
  if(!s||!st)return;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(rm)return;
  if('IntersectionObserver' in window){
    s.classList.add('pre');
    var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){s.classList.remove('pre');io.disconnect();}},{threshold:.25});
    io.observe(st);
  }
  st.addEventListener('pointermove',function(e){
    var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    s.style.setProperty('--tx',(x*10)+'deg');s.style.setProperty('--ty',(-y*6)+'deg');
  });
  st.addEventListener('pointerleave',function(){s.style.setProperty('--tx','0deg');s.style.setProperty('--ty','0deg');});
})();
