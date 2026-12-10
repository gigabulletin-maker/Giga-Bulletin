(function(){
  var d=document;
  d.querySelectorAll('[data-petals]').forEach(function(L){
    var n=+L.dataset.petals;
    for(var i=0;i<n;i++){
      var p=d.createElement('i');p.className='petal';
      p.style.cssText='--l:'+(Math.random()*96).toFixed(1)+'%;--s:'+(8+Math.random()*9).toFixed(1)+'px;--t:'+(20+Math.random()*14).toFixed(1)+'s;--d:-'+(Math.random()*30).toFixed(1)+'s';
      L.appendChild(p);
    }
  });
  var ps=d.querySelectorAll('.poem');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    ps.forEach(function(p){io.observe(p)});
  }else{ps.forEach(function(p){p.classList.add('in')})}

  var pic=d.getElementById('pic'),id='1TLH3dRGP3vo3jrUy472PDdx1xFhh9W-l',ws=[48,400,1200],i=0;
  function next(){
    if(i>=ws.length)return;
    var k=i++,u='https://lh3.googleusercontent.com/d/'+id+'=w'+ws[k],im=new Image();
    im.referrerPolicy='no-referrer';
    im.onload=function(){pic.src=u;pic.className=(k===0?'':k===1?'mq ':'ok ')+'on';next()};
    im.onerror=next;
    im.src=u;
  }
  next();

  var ov=d.getElementById('ov'),close=d.getElementById('x'),timer;
  function show(){ov.style.display='flex';}
  function hide(){
    ov.style.display='none';
    clearTimeout(timer);
    timer=setTimeout(show,180000);
  }
  timer=setTimeout(show,240000);
  close.addEventListener('click',hide);
  ov.addEventListener('click',function(e){if(e.target===ov)hide()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
