(function(){
  var IMG = "https://lh3.googleusercontent.com/d/";
  // image appears BEFORE the poem with this number
  var IMAGES = {
    11:"1r3a61Z6ZAqW46mxXktzatY6e-ZS7NOO3",
    21:"1tURVDCaMsPteWRgOQImSxI0awiT8YBOn",
    31:"1KyonQ560Fatny7jFskjzdLxEq9SpjjvD",
    51:"1nY0_emPxk6x0l5xoMh9GSP3UMBqWtbiz",
    71:"1syxmAGpd0fNR6cDd264BlitBdiE9CQe1",
    91:"1H8fzo3O-BCLQCsp9DFO6DdJOZe23E0sJ"
  };
  var DIG = "০১২৩৪৫৬৭৮৯";
  function bn(n){return String(n).replace(/\d/g,function(d){return DIG[d]})}
  function en(s){return s.replace(/[০-৯]/g,function(d){return DIG.indexOf(d)})}

  // ---- parse raw text ----
  var raw = document.getElementById('raw').textContent.replace(/\r/g,'').replace(/\\n/g,'\n');
  var poems = [], cur = null;
  raw.split('\n').forEach(function(line){
    var m = line.match(/^\[([০-৯]+)\]\s*(.*)$/);
    if (m){ cur = {n:parseInt(en(m[1]),10), head:m[2].trim(), lines:[]}; poems.push(cur); return; }
    if (cur) cur.lines.push(line.replace(/\s+$/,''));
  });

  var main = document.getElementById('poems');
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:.08, rootMargin:'360px 0px'}) : null;
  function reveal(el){ if(io) io.observe(el); else el.classList.add('in'); }
  document.querySelectorAll('.shot').forEach(reveal);

  poems.forEach(function(p){
    while(p.lines.length && !p.lines[0].trim()) p.lines.shift();
    var head = p.head;
    if(!head && p.lines.length) head = p.lines.shift().trim();
    var tm = head.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
    var title = tm ? tm[1] : head, sub = tm ? tm[2] : '';
    while(p.lines.length && !p.lines[p.lines.length-1].trim()) p.lines.pop();

    if (IMAGES[p.n]){
      var f = document.createElement('figure'); f.className='shot';
      var artImg = document.createElement('img');
      var id = IMAGES[p.n];
      var localImages = ['1r3a61Z6ZAqW46mxXktzatY6e-ZS7NOO3', '1tURVDCaMsPteWRgOQImSxI0awiT8YBOn', '1KyonQ560Fatny7jFskjzdLxEq9SpjjvD', '1H8fzo3O-BCLQCsp9DFO6DdJOZe23E0sJ'];
      var imageUrl = function(width){ return localImages.indexOf(id) !== -1 ? "/assets/restored/"+id+".webp" : IMG+id+"=w"+width; };
      artImg.alt=''; artImg.loading='lazy'; artImg.decoding='async'; artImg.fetchPriority='low';
      artImg.sizes='(max-width: 600px) 88vw, 760px';
      artImg.src=imageUrl(200);
      artImg.style.filter='blur(8px) sepia(.25) saturate(.85) contrast(1.02)';
      artImg.style.transition='filter .32s ease-out,transform .32s ease-out';
      f.appendChild(artImg);
      function upgradeImage(width, blur, done){
        var next = new Image();
        next.decoding='async';
        next.onload=function(){
          artImg.src=next.src;
          artImg.style.filter='blur('+blur+'px) sepia(.25) saturate(.85) contrast(1.02)';
          if(width===1000){
            artImg.classList.add('clear');
            artImg.style.filter='blur(0) sepia(.25) saturate(.85) contrast(1.02)';
          }
          if(done) done();
        };
        next.onerror=function(){if(done) done()};
        next.src=imageUrl(width);
      }
      artImg.addEventListener('load',function(){
        f.classList.add('loaded');
        requestAnimationFrame(function(){f.classList.add('in')});
        upgradeImage(1000,0);
      },{once:true});
      artImg.addEventListener('error',function(){
        f.classList.add('loaded','in');
      },{once:true});
      main.appendChild(f);
      if(io) io.observe(f);
    }

    var a = document.createElement('article');
    a.className='poem '+(p.n%2===0?'poem-right':'poem-left'); a.id='p'+p.n; a.dataset.n=p.n;
    var num = bn(p.n);
    var h = '<div class="head"><div class="badge'+(num.length>1?' long':'')+'">'+num+'</div>'
          + '<div class="title">'+(sub?'<small>'+sub+'</small>':'')+title+'</div></div><div class="body">';
    p.lines.forEach(function(l,i){
      if(!l.trim()) return;
      var next = p.lines[i+1];
      var gap = (next !== undefined && !next.trim());
      var el = document.createElement('p'); el.textContent = l.trim();
      var t=l.trim(), cls=gap?'gap':'';
      if(t==='(কবির মৃত্যুর পর তাঁর টুথব্রাশের সাথে জড়ানো অবস্থায় পাওয়া এই কবিতাটি অসমাপ্ত।)') cls+=' unfinished-note';
      if(/^[কখগঘ]\.$/.test(t)){ h += '<p class="circ"><span>'+t.replace('.','')+'</span></p>'; }
      else { if(/^[০-৯]+\.\s/.test(t)) cls+=' sub'; h += '<p'+(cls?' class="'+cls.trim()+'"':'')+'>'+el.innerHTML+'</p>'; }
    });
    a.innerHTML = h+'</div>';
    main.appendChild(a); reveal(a);
  });

  // ---- jump panel 1–95 ----
  var have = {}; poems.forEach(function(p){have[p.n]=true});
  var grid = document.getElementById('grid'), panel = document.getElementById('panel');
  for (var i=1;i<=95;i++){
    (function(i){
      var b = document.createElement('button'); b.textContent = bn(i); b.style.setProperty('--i',i); b.className = have[i] ? 'hx' : 'hx na';
      b.onclick = function(){
        var t=null;
        for (var k=i;k<=95;k++){ if(have[k]){t=document.getElementById('p'+k);break;} }
        if(!t) t = main.lastElementChild;
        panel.classList.remove('open');
        if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
      };
      var row = (i-1)%7===0 ? grid.appendChild(Object.assign(document.createElement('div'),{className:'hrow'+(Math.floor((i-1)/7)%2?' odd':'')})) : grid.lastChild; row.appendChild(b);
    })(i);
  }
  document.getElementById('jumpBtn').onclick=function(){panel.classList.add('open')};
  var cn=document.getElementById('curN'), ps=[].slice.call(document.querySelectorAll('.poem'));
  var scrollUpdatePending=false;
  function upd(){
    if(scrollUpdatePending)return;
    scrollUpdatePending=true;
    requestAnimationFrame(function(){
      scrollUpdatePending=false;
      var target=innerHeight*.45,lo=0,hi=ps.length-1,best=0;
      while(lo<=hi){var mid=(lo+hi)>>1;if(ps[mid].getBoundingClientRect().top<target){best=mid;lo=mid+1}else hi=mid-1}
      var c=ps[best];
      if(c&&cn){cn.textContent=bn(c.dataset.n);document.getElementById('jumpBtn').style.setProperty('--p',(c.dataset.n/95*100)+'%')}
    });
  }
  addEventListener('scroll',upd,{passive:true});upd();
  document.getElementById('closeBtn').onclick=function(){panel.classList.remove('open')};
  (function(){
    grid.style.display='none';
    var nest=document.createElement('div'); nest.className='nest';
    var scene=document.createElement('div'); scene.className='scene'; nest.appendChild(scene);
    var hint=document.createElement('div'); hint.className='hint'; hint.textContent='‹  আঙুলে টেনে ঘোরান  ›';
    grid.parentNode.insertBefore(nest,grid); 
    var R=107,N=16,step=360/N,rows=6,rings=[],moved=false,drag=null;
    scene.style.setProperty('--s',Math.min(1.3,(innerWidth-40)/300));
    function goTo(i){var t=null;for(var k=i;k<=95;k++){if(have[k]){t=document.getElementById('p'+k);break;}}if(!t)t=main.lastElementChild;panel.classList.remove('open');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});}
    var wheelDrawCount=0;
  function draw(g){
    g.el.style.transform='rotateY('+g.a+'deg)';
    /* Cell shading updates every third draw, while ring transforms update every frame. */
    if((++wheelDrawCount%3)!==0)return;
    g.cells.forEach(function(c){var f=Math.cos((c.base+g.a)*Math.PI/180);c.b.style.opacity=(.3+.7*Math.max(0,f)).toFixed(2);});
  }
    for(var r=0;r<rows;r++){
      var el=document.createElement('div'); el.className='ring'; el.style.top=((r-2.5)*36)+'px';
      var g={el:el,a:r%2?step/2:0,v:0,cells:[]};
      for(var k=0;k<N;k++){
        var n=r*N+k+1; if(n>95)break;
        (function(n,k){
          var b=document.createElement('button'); b.className='cell'+(have[n]?'':' na'); b.textContent=bn(n);
          b.style.transform='rotateY('+(k*step)+'deg) translateZ('+R+'px)';
          b.onclick=function(){if(!moved)goTo(n)};
          el.appendChild(b); g.cells.push({b:b,base:k*step});
        })(n,k);
      }
      scene.appendChild(el); rings.push(g); draw(g);
    }
    nest.addEventListener('pointerdown',function(e){
      var re=e.target.closest&&e.target.closest('.ring');
      var tg=rings;
      drag={tg:tg,x:e.clientX,sx:e.clientX}; moved=false; tg.forEach(function(g){g.v=0});
    });
    var inertiaFrame=0;
    function scheduleInertia(){if(!inertiaFrame)inertiaFrame=requestAnimationFrame(tick)}
    function tick(){
      inertiaFrame=0;var moving=false;
      rings.forEach(function(g){
        if((!drag||drag.tg.indexOf(g)<0)&&Math.abs(g.v)>.02){g.a+=g.v;g.v*=.95;draw(g);if(Math.abs(g.v)>.02)moving=true}
      });
      if(moving)scheduleInertia();
    }
    window.addEventListener('pointermove',function(e){
      if(!drag)return; var dx=e.clientX-drag.x; drag.x=e.clientX;
      if(Math.abs(e.clientX-drag.sx)>6)moved=true;
      drag.tg.forEach(function(g){g.a+=dx*.5;g.v=dx*.5;draw(g)});
    });
    window.addEventListener('pointerup',function(){drag=null;scheduleInertia();setTimeout(function(){moved=false},60)});
    window.addEventListener('pointercancel',function(){drag=null;scheduleInertia();setTimeout(function(){moved=false},60)});
  })();
  panel.onclick=function(e){if(e.target===panel)panel.classList.remove('open')};
})();
;

(function(){
  var img=document.querySelector('.bio-photo img');
  if(!img)return;
  function clear(){requestAnimationFrame(function(){img.classList.add('clear')});}
  if(img.complete && img.naturalWidth) clear();
  else {img.addEventListener('load',clear,{once:true});img.addEventListener('error',function(){img.classList.add('clear')},{once:true});}
})();
;

(function(){
  var timer=0;
  window.addEventListener('scroll',function(){
    if(!document.body.classList.contains('is-scrolling'))document.body.classList.add('is-scrolling');
    clearTimeout(timer);
    timer=setTimeout(function(){document.body.classList.remove('is-scrolling')},140);
  },{passive:true});
})();
