(function(){
var d=document,has='IntersectionObserver' in window;
/* progressive images: tiny blurred first, sharp version later */
function full(im){var x=new Image();x.referrerPolicy='no-referrer';x.onload=function(){im.src=x.src;im.classList.remove('lq')};x.src=im.dataset.full}
d.querySelectorAll('img[data-full]').forEach(function(im){
if(!has||im.closest('.hero')){full(im);return}
var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();full(im)}},{rootMargin:'600px 0px'});o.observe(im)});
/* fade-in on scroll */
if(has){d.documentElement.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});d.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}
/* contribute popup */
var ov=d.getElementById('ov'),t;
function show(){ov.style.display='flex'}
function hide(){ov.style.display='none';clearTimeout(t);t=setTimeout(show,150000)}
t=setTimeout(show,180000);
d.getElementById('x').onclick=hide;
ov.onclick=function(e){if(e.target===ov)hide()};
d.onkeydown=function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()};
})();
