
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
  var a=document.querySelector('.art'),h=document.querySelector('.hero');
  if(!a||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(e){a.classList.toggle('off',!e[0].isIntersecting)},{threshold:0}).observe(h);
  document.addEventListener('visibilitychange',function(){a.classList.toggle('off',document.hidden)});
})();
