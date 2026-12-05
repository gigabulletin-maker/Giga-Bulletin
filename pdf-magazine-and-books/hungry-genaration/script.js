(function(){
var d=document,has='IntersectionObserver' in window;
/* PDFs: low-res preview first; full viewer loads on tap, one at a time; far-away ones unload */
var q=[],busy=false;
function nx(){if(busy||!q.length)return;var f=q.shift(),k=(f._k=(f._k||0)+1);f._l=1;f._d=0;busy=true;var fin=function(){if(f._k!==k||f._d)return;f._d=1;busy=false;f.classList.add('ok');f.parentNode.classList.add('lv');nx()};f.onload=fin;setTimeout(fin,9000);f.src=f.dataset.src}
function ld(f){if(f._l||q.indexOf(f)>-1)return;q.push(f);nx()}
function ul(f){var i=q.indexOf(f);if(i>-1)q.splice(i,1);if(!f._l)return;f._k=(f._k||0)+1;f.onload=null;f.classList.remove('ok');f.parentNode.classList.remove('lv','go');var tt=f.parentNode.querySelector('.tp');if(tt)tt.textContent='খুলতে ট্যাপ করুন';f.src='about:blank';if(!f._d)busy=false;f._l=0;f._d=0;nx()}
var ifs=[].slice.call(d.querySelectorAll('.fr iframe'));
if(has){var fo=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)ul(e.target)})},{rootMargin:'200% 0px'});ifs.forEach(function(f){fo.observe(f);var b=f.parentNode;b.addEventListener('click',function(){if(f._l)return;b.classList.add('go');var t=b.querySelector('.tp');if(t)t.textContent='লোড হচ্ছে…';ld(f)})})}else{ifs.forEach(function(f){ld(f)})}
/* pause offscreen border animation */
if(has){var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'100px 0px'});d.querySelectorAll('.fr').forEach(function(e){po.observe(e)})}
/* contribute popup */
var ov=d.getElementById('ov'),t;
function show(){ov.style.display='flex'}
function hide(){ov.style.display='none';clearTimeout(t);t=setTimeout(show,150000)}
t=setTimeout(show,180000);
d.getElementById('x').onclick=hide;
ov.onclick=function(e){if(e.target===ov)hide()};
d.onkeydown=function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()};
})();
