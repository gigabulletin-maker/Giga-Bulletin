(function(){
var pop=document.querySelector('.pop'),T=180000;
function showPop(){pop.classList.add('on')}
function hidePop(){pop.classList.remove('on');setTimeout(showPop,T)}
pop.querySelector('button').addEventListener('click',hidePop);
addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('on'))hidePop()});
setTimeout(showPop,240000);
var els=document.querySelectorAll('.p');
if(!('IntersectionObserver' in window)){document.body.className='nojs';return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
els.forEach(function(el){io.observe(el)});
})();
