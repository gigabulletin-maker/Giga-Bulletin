(function(){
function circle(col){var j=function(){return+(Math.random()*5-2.5).toFixed(1)};
 var d='M'+(50+j())+' 4 C'+(86+j())+' 2 98 '+(34+j())+' 95 '+(56+j())+' C92 '+(84+j())+' '+(62+j())+' 97 '+(40+j())+' 94 C10 '+(88+j())+' 2 '+(62+j())+' 5 '+(38+j())+' C8 '+(14+j())+' '+(34+j())+' 4 '+(66+j())+' 8';
 var d2='M'+(52+j())+' 9 C'+(80+j())+' 5 93 '+(30+j())+' 90 '+(52+j())+' C87 '+(78+j())+' '+(64+j())+' 92 '+(42+j())+' 90 C16 '+(84+j())+' 8 '+(60+j())+' 10 '+(40+j());
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><g filter="url(#pastel)"><path d="'+d+'" stroke="'+col+'"/><path d="'+d2+'" stroke="'+col+'"/></g></svg>'}
document.querySelectorAll('.part').forEach(function(p){p.querySelector('.num').textContent=p.dataset.n});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.4}):null;
document.querySelectorAll('.num').forEach(function(n){var t=n.textContent;n.innerHTML=circle(n.dataset.col||'#8fb3c9')+'<span style="position:relative">'+t+'</span>';io?io.observe(n):n.classList.add('in')});

var a=document.querySelector('.author'),pb=a.querySelector('.pimg'),trigger=a.querySelector('.author-trigger'),letter=a.querySelector('.letter');
function toggleAuthor(){var o=!a.classList.contains('open');a.classList.toggle('open',o);trigger.setAttribute('aria-expanded',o);pb.setAttribute('aria-expanded',o);}
trigger.addEventListener('click',toggleAuthor);
pb.addEventListener('click',toggleAuthor);

var shelf=document.querySelector('.tabs');
if(shelf){var down=false,startX=0,startScroll=0,moved=false;
 shelf.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;down=true;moved=false;startX=e.clientX;startScroll=shelf.scrollLeft;shelf.classList.add('dragging');if(e.pointerType==='mouse')e.preventDefault()});
 window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-startX;if(Math.abs(dx)>5)moved=true;if(moved)shelf.scrollLeft=startScroll-dx});
 window.addEventListener('pointerup',function(){down=false;shelf.classList.remove('dragging');setTimeout(function(){moved=false},0)});
 shelf.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
 shelf.addEventListener('dragstart',function(e){e.preventDefault()});
}

var tabs=document.querySelectorAll('.tab'),panels=document.querySelectorAll('.panel');
tabs.forEach(function(t){t.addEventListener('click',function(){
 tabs.forEach(function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
 panels.forEach(function(p){p.classList.toggle('on',p.dataset.i===t.dataset.i)});
 t.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});
 panels.forEach(function(p){if(p.classList.contains('on'))p.querySelectorAll('.num').forEach(function(n){n.classList.add('in')})})})});

var nextSpines=document.querySelectorAll('.next-spine');
nextSpines.forEach(function(nextSpine){nextSpine.addEventListener('click',function(){var active=Array.from(tabs).findIndex(function(t){return t.classList.contains('on')});var next=tabs[active+1];if(next){next.click();document.querySelector('#chapters').scrollIntoView({behavior:'smooth',block:'start'})}else{nextSpine.querySelector('span').textContent='সব অধ্যায় পড়া হয়েছে';nextSpine.disabled=true;nextSpine.setAttribute('aria-disabled','true')}})})

var pop=document.querySelector('.pop'), popTimer;
function show(){clearTimeout(popTimer);pop.classList.add('on')}
function hide(){if(!pop.classList.contains('on'))return;pop.classList.remove('on');clearTimeout(popTimer);popTimer=setTimeout(show,360000)}
pop.querySelector('.pclose').addEventListener('click',hide);
pop.addEventListener('click',function(e){if(e.target===pop)hide()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('on'))hide()});
popTimer=setTimeout(show,180000);
})();
;

(function(){
  var cover=document.querySelector('.cover');
  if(cover){
    var img=cover.querySelector('.cover-image');
    if(img){
      function reveal(){
        if(!img.naturalWidth)return;
        if(img.decode){
          img.decode().catch(function(){}).then(function(){
            requestAnimationFrame(function(){
              img.classList.remove('is-loading');
              img.classList.add('is-clear');
            });
          });
        }else{
          requestAnimationFrame(function(){img.classList.remove('is-loading');img.classList.add('is-clear');});
        }
      }
      img.addEventListener('load',reveal,{once:true});
      img.addEventListener('error',function(){img.classList.remove('is-loading');},{once:true});
      if(img.complete&&img.naturalWidth)reveal();
    }
    cover.addEventListener('click',function(){cover.classList.toggle('is-lifted');});
    cover.setAttribute('tabindex','0');cover.setAttribute('role','button');cover.setAttribute('aria-label','প্রচ্ছদে ক্লিক করে ছায়ার প্রভাব দেখুন');
    cover.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();cover.classList.toggle('is-lifted');}});
  }
})();
;

/* Keep the page readable and interactive, but disable copying its text. */
document.addEventListener('copy',function(e){e.preventDefault();});
document.addEventListener('cut',function(e){e.preventDefault();});
document.addEventListener('dragstart',function(e){if(e.target && e.target.tagName!=='BUTTON' && e.target.tagName!=='A')e.preventDefault();});
