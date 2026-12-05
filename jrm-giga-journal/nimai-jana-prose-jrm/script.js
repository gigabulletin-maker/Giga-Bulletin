(function(){
  const image=document.querySelector('.art img[data-high-src]');
  if(!image)return;
  let started=false;
  function upgrade(){
    if(started)return;
    started=true;
    const high=new Image();
    high.decoding='async';
    high.onload=function(){
      image.src=high.src;
      image.removeAttribute('data-high-src');
    };
    high.src=image.dataset.highSrc;
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(function(entries){
      if(entries.some(entry=>entry.isIntersecting)){
        observer.disconnect();
        upgrade();
      }
    },{rootMargin:'180px 0px'});
    observer.observe(image);
  }else{
    window.addEventListener('load',upgrade,{once:true});
  }
})();
