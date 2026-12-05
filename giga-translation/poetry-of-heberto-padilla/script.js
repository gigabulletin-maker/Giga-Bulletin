(function(){
  var d=document;
  (function(){
    var id='1ZGhbqMH2YQaXBwg-Pk2Djgw5Bgl5UnUX',ws=[48,480,1600],i=0;
    function next(){
      if(i>=ws.length)return;
      var u='https://lh3.googleusercontent.com/d/'+id+'=w'+ws[i++],im=new Image();
      im.referrerPolicy='no-referrer';
      im.onload=function(){d.documentElement.style.setProperty('--img','url("'+u+'")');next()};
      im.onerror=next;
      im.src=u;
    }
    next();
  })();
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
