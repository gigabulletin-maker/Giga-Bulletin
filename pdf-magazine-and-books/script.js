(function(){
  var T=200, near='1400px 0px';
  function reveal(el){el.classList.add('unblur');el.classList.remove('blur');el.addEventListener('animationend',function(){el.classList.remove('unblur');},{once:true});}
  function after(t0){return new Promise(function(r){setTimeout(r,Math.max(0,T-(performance.now()-t0)));});}
  function watch(els,fn,margin){
    if(!('IntersectionObserver' in window)){els.forEach(fn);return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);fn(e.target);}});},{rootMargin:margin});
    els.forEach(function(el){io.observe(el);});
  }
  /* covers: tiny blurred preview is already in place; fetch full image shortly before it is needed, swap in and clear once */
  watch([].slice.call(document.querySelectorAll('img[data-full]')),function(img){
    var t0=performance.now(), big=new Image();
    big.onload=function(){var d=big.decode?big.decode().catch(function(){}):Promise.resolve();Promise.all([after(t0),d]).then(function(){img.style.aspectRatio=big.naturalWidth+'/'+big.naturalHeight;img.src=big.src;reveal(img);});};
    big.onerror=function(){reveal(img);};
    big.src=img.dataset.full;
  },near);
  /* PDFs: viewer starts loading shortly before it scrolls into view; blur clears once, after >=0.5s */
  watch([].slice.call(document.querySelectorAll('.sheet iframe')),function(f){
    var t0=performance.now(), done=false;
    function clear(){if(done)return;done=true;after(t0).then(function(){reveal(f);});}
    f.addEventListener('load',clear,{once:true});
    f.src=f.dataset.src;
    setTimeout(clear,4000);
  },near);
  /* footer: pause infinite animations while off-screen */
  var c=document.querySelector('.contribute');
  if(c&&'IntersectionObserver' in window){
    c.classList.add('off');
    new IntersectionObserver(function(es){c.classList.toggle('off',!es[0].isIntersecting);}).observe(c);
  }
})();
