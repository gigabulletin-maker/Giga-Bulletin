(function(){
  var d=document;
  var fig=d.getElementById('fig'),id='1h3eq41TnFAf9bewKHBDSEEGkU1tcMBGL',ws=[48,400,1500],i=0;
  function bad(im,last){
    try{
      var n=16,c=d.createElement('canvas');c.width=c.height=n;
      var x=c.getContext('2d');x.drawImage(im,0,0,n,n);
      var pts=[[0,0],[n-1,0],[0,n-1],[n-1,n-1],[n>>1,0],[0,n>>1]];
      for(var j=0;j<pts.length;j++){
        var p=x.getImageData(pts[j][0],pts[j][1],1,1).data;
        if(p[3]>40&&p[0]+p[1]+p[2]<90)return true;
      }
      return false;
    }catch(e){return !last}
  }
  function load(u,cb,co){
    var im=new Image();im.referrerPolicy='no-referrer';
    if(co)im.crossOrigin='anonymous';
    im.onload=function(){cb(im)};
    im.onerror=function(){co?load(u,cb,false):cb(null)};
    im.src=u;
  }
  function next(){
    if(i>=ws.length)return;
    var k=i++,u='https://lh3.googleusercontent.com/d/'+id+'=w'+ws[k];
    load(u,function(im){
      if(k===ws.length-1||(im&&!bad(im,false))){fig.src=u;fig.className='fig'+(k===0?' lq':k===1?' mq':'')+' on'}
      next();
    },true);
  }
  next();
  var ps=d.querySelectorAll('.poem');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    ps.forEach(function(p){io.observe(p)});
  }else{ps.forEach(function(p){p.classList.add('in')})}
  var ticking=false;
  addEventListener('scroll',function(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      var y=Math.min(scrollY,900);
      fig.style.transform='none';
      ticking=false;
    });
  },{passive:true});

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
