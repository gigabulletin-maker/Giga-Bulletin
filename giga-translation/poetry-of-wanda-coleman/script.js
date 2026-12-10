(function(){document.getElementById('fnt').media='all';var pop=document.querySelector('.pop'),T=180000;
function show(){pop.classList.add('on')}
function hide(){pop.classList.remove('on');setTimeout(show,T)}
pop.querySelector('button').addEventListener('click',hide);
addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('on'))hide()});
setTimeout(show,240000);
var els=document.querySelectorAll('.w');
if(!('IntersectionObserver' in window)){document.body.classList.add('nojs');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.06});
els.forEach(function(el){io.observe(el)})})();
