
(function(){
  var d=document,$=function(i){return d.getElementById(i)};
  var ids=["1LAp1Q8hrrg8rEIiXOJytu59A7U5NcKou","1i5HY1ZVP-Yme2MmL9kC03w8uaL_TQCFn","1fC2EcntaIheEaUKbrrLHUtZ8DnJfNT2H","1yJKcMuG0XeSgMg24e083Kcu9UxiVR9In","1lz1RMwd_8dhxZS6erg2HM5QXwq70-MBQ","1Kq8y41LRwc5r5vV3WjC_A6GOV-0VUNZQ","1WeOk-t3wdCq43iGnt19DodfFrmzEq70T","1uSYwMQC6Jh7HBr-GKFuzIPJBXy3GEzoJ","1wpO8Ab4KojHI7vl2cQzj72w-UULVWV9s","1cViYsZeT55-baL_oP1Iesa0kN4cCEMC6","1TR3-JZ72xIuxnV4WFfGbwU8ERfYtO5pM","1hVeqORYUra4a1PFoeWtQl8I2qlU-L1Wl","1Zn6gEpajPz8khjI5QyVHQfvEYu3ZI14L","1NsSWvxi4w5rzFjEIqSXkFpTcjToyaIti","1lWNdXNKvv_qvp4rW-rHwiSB98ss9nejN"];
  var N=ids.length,U=[],cur=0,act=0,backing=false,busy=false,W=0,H=0,Cy=0,drag=null,hiD={},pend=null,raf=0,HW=innerWidth<=700?1280:1700;
  var zw=$('zw'),view=$('view'),bk=$('bk'),un=$('un'),fr=$('fr'),sh=$('sh'),fw=$('fw'),fl=$('fl'),st=$('st'),pv=$('pv'),nx=$('nx');
  function size(){
    // Mobile: devote nearly the full viewport width to the landscape page.
    // Keep the updated 8/7W book geometry and 1280:853 page ratio.
    var mobile=innerWidth<=700;
    W=Math.min(innerWidth*(mobile?.985:.80)/(8/7),innerHeight*(mobile?.88:.76)*1280/853,960);H=W*853/1280;
    view.style.setProperty('--W',W+'px');
    view.style.width=(W*8/7)+'px';view.style.height=H+'px';zw.style.width=(W*8/7)+'px';zw.style.height=H+'px';sh.style.width=(2*(W+H))+'px';sh.style.height='90px';sh.style.left='0';sh.style.top='0';sh.style.transformOrigin='0 0';
    bk.style.left=(W/7)+'px';bk.style.width=W+'px';bk.style.height=H+'px';
    Cy=H;rest();
  }
  function refresh(){
    fr.style.backgroundImage=U[act]||'none';
    un.style.backgroundImage=(act+1<N&&U[act+1])?U[act+1]:'none';
  }
  function strip(){st.style.display=((backing?cur-1:cur)>0)?'block':'none';pv.disabled=cur===0;nx.disabled=cur>=N-1}
  function rest(){act=cur;backing=false;view.classList.remove('turning');refresh();strip();draw(W,H,0);hi(cur-1);hi(cur);hi(cur+1);hi(cur+2)}
  function clip(R,sg,ux,uy,Mx,My){
    var o=[],n=R.length;
    for(var i=0;i<n;i++){
      var a=R[i],b=R[(i+1)%n],sa=sg*((a[0]-Mx)*ux+(a[1]-My)*uy),sb=sg*((b[0]-Mx)*ux+(b[1]-My)*uy);
      if(sa>=0)o.push(a);
      if((sa>=0)!==(sb>=0)){var k=sa/(sa-sb);o.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}
    }
    return o;
  }
  function poly(p){return 'polygon('+p.map(function(q){return q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px'}).join(',')+')'}
  // Reuse page geometry and avoid unnecessary layout work on every animation frame.
  var pageRect=[[0,0],[0,0],[0,0],[0,0]];
  var targetX=0,targetY=0,paintX=0,paintY=0,dragFrame=0;
  var lastFoldAngle=0;
  function draw(Px,Py,t){
    var Cx=W,ux=Px-Cx,uy=Py-Cy,dd=Math.hypot(ux,uy);
    if(dd<1.5){fr.style.clipPath='none';fr.style.visibility='visible';fw.style.display='none';sh.style.display='none';return}
    ux/=dd;uy/=dd;
    var Mx=(Cx+Px)/2,My=(Cy+Py)/2,R=pageRect;
    R[1][0]=W;R[2][0]=W;R[2][1]=H;R[3][1]=H;
    var A=clip(R,1,ux,uy,Mx,My),B=clip(R,-1,ux,uy,Mx,My);
    if(A.length<3||t>.995){fr.style.visibility='hidden';sh.style.display='none'}
    else{
      fr.style.visibility='visible';fr.style.clipPath=poly(A);
      var ph=Math.atan2(ux,-uy),L=2*(W+H);
      sh.style.display='block';
      sh.style.transform='translate('+Mx+'px,'+My+'px) rotate('+ph+'rad) translate('+(-L/2)+'px,0)';
    }
    if(B.length<3){fw.style.display='none';return}
    fw.style.display='block';fl.style.clipPath=poly(B);
    var m=Mx*ux+My*uy;
    fl.style.transform='matrix('+(1-2*ux*ux)+','+(-2*ux*uy)+','+(-2*ux*uy)+','+(1-2*uy*uy)+','+(2*m*ux)+','+(2*m*uy)+')';
    // Soft multi-stop paper shading follows the fold; geometry and page assets are unchanged.
    var th=Math.atan2(ux,-uy),Lg=Math.abs(W*Math.sin(th))+Math.abs(H*Math.cos(th)),pf=(Mx-W/2)*ux+(My-H/2)*uy+Lg/2;
    var bend=Math.sin(Math.PI*Math.max(0,Math.min(1,t)));
    var reach=35+48*bend,edge=8+15*bend;
    fl.style.background='linear-gradient('+th+'rad,'+
      '#fff 0px,#fff '+Math.max(1,pf-reach)+'px,'+
      '#fcfcfb '+Math.max(2,pf-reach*.68)+'px,'+
      '#f4f3f0 '+Math.max(3,pf-reach*.38)+'px,'+
      '#e8e6e1 '+Math.max(4,pf-edge)+'px,'+
      '#d8d6d0 '+Math.max(5,pf)+'px)';
  }
  function py(t,dy){
    var arc=Math.sin(Math.PI*Math.max(0,Math.min(1,t)));
    var v=Cy+(Cy>0?-1:1)*.22*H*arc+(dy||0)*.4;
    return Math.max(-.3*H,Math.min(1.3*H,v));
  }
  function anim(from,to,cb){
    var t0=performance.now(),dur=Math.max(210,520*Math.abs(to-from));
    (function step(now){
      var u=Math.min(1,(now-t0)/dur),e=u*u*u*(u*(u*6-15)+10),t=from+(to-from)*e;
      draw(W-2*W*t,py(t,0),t);
      if(u<1)requestAnimationFrame(step);else cb();
    })(t0);
  }
  function start(fwd,y){
    setZoom(1);Cy=y>H/2?H:0;backing=!fwd;act=fwd?cur:cur-1;view.classList.add('turning');refresh();strip();
  }
  function next(y){
    if(busy||cur>=N-1)return;busy=true;start(true,y==null?H:y);
    anim(0,1,function(){cur++;busy=false;Cy=H;rest()});
  }
  function prev(y){
    if(busy||cur<=0)return;busy=true;start(false,y==null?H:y);
    anim(1,0,function(){cur--;busy=false;Cy=H;rest()});
  }
  pv.onclick=function(){prev()};nx.onclick=function(){next()};
  d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')next();if(e.key==='ArrowLeft')prev()});
  var pts=new Map(),scale=1,panX=0,panY=0,pinch=null,pan=null;
  function dist(){var a=Array.from(pts.values());return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1}
  function center(){var a=Array.from(pts.values());return {x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}}
  function apply(){var mx=zw.offsetWidth*(scale-1)/2,my=H*(scale-1)/2;panX=Math.max(-mx,Math.min(mx,panX));panY=Math.max(-my,Math.min(my,panY));view.style.transform=scale>1?'translate('+panX+'px,'+panY+'px) scale('+scale+')':'none';zw.classList.toggle('z',scale>1)}
  function setZoom(s){scale=Math.max(1,Math.min(2.5,s));if(scale===1){panX=0;panY=0}apply()}
  function cancelDrag(){pend=null;if(raf){cancelAnimationFrame(raf);raf=0}if(!drag)return;var g=drag;drag=null;if(!g.moved)return;busy=true;anim(g.t,g.fwd?0:1,function(){busy=false;Cy=H;rest()})}
  zw.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();setZoom(scale*Math.exp(-e.deltaY*.01))},{passive:false});
  view.addEventListener('pointerdown',function(e){
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){
      cancelDrag();pan=null;
      var c=center(),r=zw.getBoundingClientRect();
      pinch={d:dist(),s:scale,x:c.x,y:c.y,px:panX,py:panY,ox:c.x-(r.left+r.width/2),oy:c.y-(r.top+r.height/2)};
      view.classList.add('pinching');
      try{view.setPointerCapture(e.pointerId)}catch(_){}
      return;
    }
    if(scale>1){pan={x:e.clientX,y:e.clientY,px:panX,py:panY};try{view.setPointerCapture(e.pointerId)}catch(_){}return}
    if(busy)return;
    var r=view.getBoundingClientRect(),x=e.clientX-r.left-W/7,y=e.clientY-r.top;
    var fwd=x>0;
    if(fwd&&cur>=N-1)return;
    if(!fwd&&cur<=0)return;
    drag={fwd:fwd,x0:e.clientX,y0:e.clientY,y:y,moved:false,t:fwd?0:1};
    try{view.setPointerCapture(e.pointerId)}catch(_){}
  });
  view.addEventListener('pointermove',function(e){
    if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&pts.size>=2){
      var c=center(),newScale=Math.max(1,Math.min(2.5,pinch.s*dist()/pinch.d));
      scale=newScale;
      panX=pinch.px+(c.x-pinch.x)+pinch.ox*(1-newScale/pinch.s);
      panY=pinch.py+(c.y-pinch.y)+pinch.oy*(1-newScale/pinch.s);
      apply();return;
    }
    if(pan){panX=pan.px+(e.clientX-pan.x);panY=pan.py+(e.clientY-pan.y);apply();return}
    if(!drag)return;
    var dx=e.clientX-drag.x0;
    if(!drag.moved){
      if(Math.abs(dx)<6)return;
      drag.moved=true;start(drag.fwd,drag.y);
    }
    // Only paint once per display frame; follow the finger without queuing stale frames.
    pend=[e.clientX,e.clientY];
    if(!raf)raf=requestAnimationFrame(function(){
      raf=0;if(!pend||!drag)return;
      var q=pend,g=drag;pend=null;
      var px=Math.max(-W,Math.min(W,(g.fwd?W:-W)+2*(q[0]-g.x0)));
      var t=(W-px)/(2*W);g.t=t;
      draw(px,py(t,q[1]-g.y0),t);
    });
  });
  function end(){
    if(raf){cancelAnimationFrame(raf);raf=0}
    if(pend&&drag&&drag.moved){var px=Math.max(-W,Math.min(W,(drag.fwd?W:-W)+2*(pend[0]-drag.x0)));drag.t=(W-px)/(2*W)}
    pend=null;if(!drag)return;var g=drag;drag=null;
    if(!g.moved){g.fwd?next(g.y):prev(g.y);return}
    busy=true;
    if(g.fwd){
      if(g.t>.25)anim(g.t,1,function(){cur++;busy=false;Cy=H;rest()});
      else anim(g.t,0,function(){busy=false;Cy=H;rest()});
    }else{
      if(g.t<.75)anim(g.t,0,function(){cur--;busy=false;Cy=H;rest()});
      else anim(g.t,1,function(){busy=false;Cy=H;rest()});
    }
  }
  function up(e){pts.delete(e.pointerId);if(pinch){if(pts.size<2){pinch=null;view.classList.remove('pinching')}return}if(pan){pan=null;return}end()}
  view.addEventListener('pointerup',up);view.addEventListener('pointercancel',function(e){pts.delete(e.pointerId);if(drag){cancelDrag()}else{pinch=null;pan=null;view.classList.remove('pinching')}});
  addEventListener('resize',size);
  size();

  function load(u,cb){var im=new Image();im.referrerPolicy='no-referrer';im.onload=cb;im.onerror=cb;im.src=u}
  function raw(id,w){return 'https://lh3.googleusercontent.com/d/'+id+'=w'+w}
  function setU(i,w){U[i]='url("'+raw(ids[i],w)+'")';if(i===act||i===act+1)refresh()}
  ids.forEach(function(id,i){load(raw(id,150),function(){if(!U[i])setU(i,150)})});
  function hi(k){if(k<0||k>=N||hiD[k])return;hiD[k]=1;load(raw(ids[k],HW),function(){setU(k,HW)})}
  hi(0);hi(1);

  var ov=$('ov'),close=$('x'),timer;
  function show(){ov.style.display='flex'}
  function hide(){ov.style.display='none';clearTimeout(timer);timer=setTimeout(show,240000)}
  timer=setTimeout(show,240000);
  close.addEventListener('click',hide);
  ov.addEventListener('click',function(e){if(e.target===ov)hide()});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.style.display==='flex')hide()});
})();
