/* Pause footer animations while offscreen */
(function(){
  var ft=document.querySelector('.contribute');
  if(!ft||!('IntersectionObserver' in window))return;
  ft.classList.add('paused');
  new IntersectionObserver(function(e){
    ft.classList.toggle('paused',!e[0].isIntersecting);
  },{rootMargin:'100px'}).observe(ft);
})();

/* Popup: first after 2 min, then 80 sec after every close */
(function(){
  var ov=document.getElementById('ov'),tm;
  function show(){ov.style.display='flex'}
  function hide(){ov.style.display='none';clearTimeout(tm);tm=setTimeout(show,180000)}
  tm=setTimeout(show,240000);
  document.getElementById('x').addEventListener('click',hide);
  ov.addEventListener('click',function(e){if(e.target===ov)hide()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
