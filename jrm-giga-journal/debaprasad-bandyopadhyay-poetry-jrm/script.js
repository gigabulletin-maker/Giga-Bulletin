if(window.innerWidth>650&&'IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.05});document.querySelectorAll('.verse.reveal').forEach(el=>observer.observe(el))}else{document.querySelectorAll('.verse.reveal').forEach(el=>el.classList.add('visible'))}
;

/* Progressive image: show small version immediately, then swap only after full-resolution download. */
(function(){
  const art=document.getElementById('poetry-art-progressive');
  if(!art)return;
  const high='https://lh3.googleusercontent.com/d/1uT8x2r3Fe67aRIGnnGEwYk9dAy4VYReT=w1600';
  const full=new Image();
  full.decoding='async';
  full.onload=function(){art.src=high;};
  full.src=high;
})();
