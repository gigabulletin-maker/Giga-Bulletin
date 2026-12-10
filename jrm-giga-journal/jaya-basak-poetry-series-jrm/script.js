(function(){
  /* split each poem into lines so they ink in one after another */
  document.querySelectorAll('.poem').forEach(function(p){
    var lines=p.textContent.replace(/^\n+|\n+$/g,'').split('\n');
    p.textContent='';
    lines.forEach(function(t,i){
      var s=document.createElement('span');s.className='l';
      s.style.setProperty('--i',Math.min(i,14));
      s.textContent=t===''?'\u00a0':t;p.appendChild(s);
    });
  });

  /* image: starts at w300, swaps to w1000 once fully loaded */
  var art=document.getElementById('art');
  if(art){
    var bigImg=new Image(),artId=art.getAttribute('data-id');
    bigImg.onload=function(){art.src=bigImg.src;art.classList.remove('lo');setTimeout(function(){measure();prog()},60)};
    bigImg.onerror=function(){art.classList.remove('lo')};
    bigImg.src='https://lh3.googleusercontent.com/d/'+artId+'=w1000';
    art.addEventListener('load',function(){if(typeof measure==='function'){measure();petals()}});
  }

  /* mobile: shrink each poem's font so its longest line fits on one line inside the card (min 9px, then it scrolls sideways) */
  var poems=[].slice.call(document.querySelectorAll('.poem'));
  function fitPoems(){
    var mob=window.innerWidth<=700;
    poems.forEach(function(p){
      p.style.fontSize='';
      if(!mob)return;
      var card=p.parentElement,cs=getComputedStyle(card);
      var avail=card.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      var base=parseFloat(getComputedStyle(p).fontSize),sw=p.scrollWidth;
      if(sw>avail+1){p.style.fontSize=Math.max(9,Math.floor(base*avail/sw*10)/10)+'px'}
    });
  }
  fitPoems();
  window.addEventListener('load',function(){fitPoems();measure();prog()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fitPoems();measure();prog()});
  var ft;window.addEventListener('resize',function(){clearTimeout(ft);ft=setTimeout(function(){fitPoems();measure();prog()},150)});

  var secs=[].slice.call(document.querySelectorAll('.poem-sec'));
  if('IntersectionObserver' in window){
    document.documentElement.classList.add('js');
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
    secs.forEach(function(s){io.observe(s)});
  }

  /* ink thread fills as you scroll */
  var flow=document.getElementById('flow'),fill=document.getElementById('fill'),tick=false,fTop=0,fH=1,items=[];
  function measure(){var r=flow.getBoundingClientRect();fTop=r.top+window.pageYOffset;fH=r.height||1}
  function prog(){
    var sy=window.pageYOffset,vh=window.innerHeight,y=sy+vh*0.6-fTop,lo=sy-vh*0.3,hi=sy+vh*1.3,k,it,v;
    fill.style.transform='scaleY('+Math.max(0,Math.min(1,y/fH))+')';
    /* only petals/flowers near the screen are rendered; off-screen ones are switched off (same look, far fewer layers) */
    for(k=0;k<items.length;k++){it=items[k];v=it.t+it.h>lo&&it.t<hi;if(v!==it.v){it.v=v;it.e.style.display=v?'':'none'}}
    tick=false;
  }
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});
  window.addEventListener('resize',function(){measure();prog()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){measure();prog()});
  measure();prog();

  /* drifting petals across the whole page, denser at the top */
  var stage=document.querySelector('.stage'),pw=document.getElementById('petals'),fwl=document.getElementById('flowers');
  function petals(){
    pw.innerHTML='';items=[];var H=stage.scrollHeight,W=stage.clientWidth,mob=W<700,n=Math.round(H/(mob?48:18)),i,e,top,y,side,k=0,sz,h='';
    for(i=0;i<n+(mob?20:55);i++){
      e=document.createElement('i');e.className='pt';
      top=i<(mob?20:55)?Math.random()*Math.min(620,H):Math.random()*H;
      e.style.cssText='left:'+(Math.random()*100)+'%;top:'+top+'px;--s:'+(8+Math.random()*14)+'px;--o:'+(.55+Math.random()*.4)+
        ';--r:'+(Math.random()*360)+'deg;--x:'+(Math.random()*90-45)+'px;--y:'+(30+Math.random()*80)+'px;--t:'+(7+Math.random()*9)+'s;--d:-'+(Math.random()*10)+'s';
      pw.appendChild(e);
    }
    /* flowers sit in the gaps between the blocks (above/below them), alternating sides */
    function fw(sym,vb,sz,y,left,right,t,dir){
      return '<svg class="fw" viewBox="'+vb+'" style="top:'+y+'px;'+(left!==null?'left:'+left+'px;':'right:'+right+'px;')+'width:'+sz+'px;height:'+sz+'px;--t:'+t+'s;--dir:'+dir+';--dl:-'+(Math.random()*t).toFixed(1)+'s" aria-hidden="true"><use href="#'+sym+'"/></svg>';
    }
    var big=W<600?110:190,sm=W<600?44:66,sr=stage.getBoundingClientRect(),rs=secs.map(function(s){var r=s.getBoundingClientRect();return{t:r.top-sr.top,b:r.bottom-sr.top}}),mid,s1,s2;
    fwl.innerHTML='';
    for(k=0;k<rs.length;k++){
      side=k%2===0;
      mid=(rs[k].b+(k<rs.length-1?rs[k+1].t:rs[k].b+(W<600?90:150)))/2;
      s1=big+Math.random()*40;s2=sm+Math.random()*20;
      h+=fw('fl','-66 -66 132 132',s1,mid-s1/2,side?-s1*.3:null,side?null:-s1*.3,24+Math.random()*8,side?'normal':'reverse');
      h+=fw('fs','-36 -36 72 72',s2,mid-s2/2+(W<600?0:30),side?null:W*.08,side?W*.08:null,16+Math.random()*6,side?'reverse':'normal');
    }
    fwl.insertAdjacentHTML('beforeend',h);
    [].concat([].slice.call(pw.children),[].slice.call(fwl.children)).forEach(function(el){items.push({e:el,t:parseFloat(el.style.top)||0,h:(parseFloat(el.style.height)||(parseFloat(el.style.getPropertyValue('--s'))||10))+120,v:true})});
    measure();prog();
  }
  petals();window.addEventListener('load',petals);
  var rt,lw=stage.clientWidth;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(stage.clientWidth!==lw){lw=stage.clientWidth;petals()}},250)});

  /* popup: first after 70s, then 50s after each close */
  var pop=document.getElementById('pop'),timer=setTimeout(show,240000);
  function show(){pop.style.display='flex'}
  function hide(){pop.style.display='none';clearTimeout(timer);timer=setTimeout(show,180000)}
  document.getElementById('pclose').onclick=hide;
  pop.addEventListener('click',function(e){if(e.target===pop)hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.style.display==='flex')hide()});
})();
