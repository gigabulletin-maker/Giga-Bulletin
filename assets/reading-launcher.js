/* Shared, opt-in literary reading launcher. */
(()=>{
'use strict';
if(document.getElementById('giga-reading-launcher'))return;
const source=location.pathname.replace(/\/index\.html$/,'/').replace(/\/?$/,'/');
if(!/^\/(?:[a-z0-9-]+\/)*$/.test(source)||source==='/giga-open-lab/')return;
let config;try{config=JSON.parse(document.getElementById('giga-reading-config')?.textContent||'null')}catch{return}
if(!config)return;
const host=document.createElement('div');host.id='giga-reading-launcher';document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>:host{position:fixed;left:calc(15px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:10001;pointer-events:none}a{display:flex;align-items:center;gap:0;max-width:calc(100vw - 40px);height:46px;padding:0 6px;border:0;border-radius:24px;background:transparent;color:#bba1ed;text-decoration:none;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s ease,visibility 0s linear .25s}a.on{visibility:visible;pointer-events:auto;transition:opacity .25s ease,visibility 0s}a.glow{opacity:1;color:#eadbff}a.glow svg{animation:giga-pulse .75s ease-in-out 2}a.dim{opacity:.25;filter:none}a.fade{opacity:0;visibility:visible;pointer-events:none;transition:opacity 1s ease,visibility 0s}a:focus-visible{outline:2px solid #bba1ed;outline-offset:3px;opacity:1}svg{width:34px;height:34px;flex:none}.tag-wrap{display:block;max-width:0;overflow:hidden;opacity:0;transform:scaleX(.3) rotate(-8deg);transform-origin:left center;transition:max-width .45s ease,opacity .35s ease,transform .45s cubic-bezier(.2,.8,.25,1)}a.tag-open .tag-wrap{max-width:160px;opacity:1;transform:scaleX(1) rotate(0)}.tag{position:relative;display:inline-flex;align-items:center;padding:7px 10px 7px 21px;white-space:nowrap;background:rgba(20,15,28,.82);clip-path:polygon(0 50%,15px 0,100% 0,100% 100%,15px 100%);border-radius:0 5px 5px 0;font:600 11px/1.2 system-ui,sans-serif;color:#eadbff;text-shadow:0 1px 3px #20152b}.tag:before{content:"";position:absolute;left:10px;top:50%;width:5px;height:5px;border:1px solid #bba1ed;border-radius:50%;transform:translateY(-50%);background:rgba(187,161,237,.2)}@keyframes giga-pulse{0%,100%{opacity:.65;filter:drop-shadow(0 0 3px #bba1ed)}50%{opacity:1;filter:drop-shadow(0 0 5px #f0ddff) drop-shadow(0 0 11px #a66bff) drop-shadow(0 0 18px #a36cff)}}@media(prefers-reduced-motion:reduce){a,a.on,a.fade,.tag-wrap{transition:none}a.glow svg{animation:none;filter:drop-shadow(0 0 5px #bba1ed)}}</style><a aria-label="Translate or explain this writing in Giga Open Lab"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M48 14 A24 24 0 1 0 54 33" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20 L26 23 M35 23 L41 20" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M54 33 Q48 29 44 32 Q39 30 34 34 Q44 41 54 33Z" fill="currentColor"/></svg><span class="tag-wrap" aria-hidden="true"><span class="tag">Translate | Explain</span></span></a>';
const a=root.querySelector('a');
if(source.startsWith('/giga-translation/')){a.setAttribute('aria-label','Explain this writing in Giga Open Lab');a.querySelector('.tag').textContent='Explain';}
let timer=0,monitor=0,frame=0,phase=0,selected='',elevated=false;
const phases=[{name:'glow',ms:1500},{name:'dim',ms:6000},{name:'fade',ms:1000},{name:'hidden',ms:1500}];
function isVisible(el){
 if(!el||el.hidden||el.closest('[hidden]'))return false;
 const r=el.getBoundingClientRect(),css=getComputedStyle(el);
 return r.width>0&&r.height>0&&css.display!=='none'&&css.visibility!=='hidden'&&Number(css.opacity)>0;
}
function inView(el){if(!el)return false;const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&isVisible(el)}
function nearest(els){
 const anchor=innerHeight*.38;
 return els.filter(inView).sort((a,b)=>{const score=e=>{const r=e.getBoundingClientRect();return anchor>=r.top&&anchor<=r.bottom?0:Math.min(Math.abs(r.top-anchor),Math.abs(r.bottom-anchor))};return score(a)-score(b)})[0];
}
function popupSource(){
 const hash=location.hash;
 if(!/^#giga-(?:work|poem)=[a-zA-Z0-9_-]+$/.test(hash))return '';
 const selectors={'/giga-flow/':'#rd.on','/pab-giga/':'#ov.on','/ppn-giga/':'#ov.on','/the-works-of-ashis-saha/':'#ov.show'};
 return document.querySelector(selectors[source])?source+hash:'';
}
function readingSource(){
 if(config.mode==='popup')return popupSource();
 if(config.mode==='dynamic'){
  const nodes=[...document.querySelectorAll(config.selector)];
  if(config.byTitle){
   const el=nodes.find(inView);const title=el?.querySelector('h2')?.textContent.trim().replace(/\s+/g,' ');
   const item=config.items.find(i=>i.title===title);return item?source+'#'+item.id:'';
  }
  const visible=config.visible?new Set(document.querySelectorAll(config.visible)):null;
  const current=nearest(nodes.filter(el=>!visible||visible.has(el)));
  const item=config.items[nodes.indexOf(current)];return item?source+'#'+item.id:'';
 }
 const nodes=[...document.querySelectorAll('[data-giga-read]')];
 const el=config.single?nodes.find(isVisible):nearest(nodes);
 if(!el)return '';
 return el.dataset.gigaRead==='page'?source:source+'#'+el.dataset.gigaRead;
}
function blocked(){
 if(document.hidden||document.body.classList.contains('giga-menu-open'))return true;
 const writingOverlay=config.mode==='popup'&&source!=='/giga-flow/'?'ov':null;
 for(const el of document.querySelectorAll('#lb,#pop,#cpop,#popupOverlay,#popup-overlay,#popup,#contributePopup,#ov,#filmReader')){
  if(el.id===writingOverlay)continue;
  if(isVisible(el)&&(el.matches('.on,.show,.visible,.active,.open')||el.id==='cpop'||el.getAttribute('aria-modal')==='true'))return true;
 }
 return false;
}
function paint(){
 const on=!!selected&&phase<3&&!blocked();const active=on&&phase<2;
 a.classList.toggle('on',on);a.classList.toggle('glow',on&&phase===0);a.classList.toggle('dim',on&&phase===1);a.classList.toggle('fade',on&&phase===2);a.classList.toggle('tag-open',on&&phase===0);
 a.tabIndex=active?0:-1;a.setAttribute('aria-hidden',String(!active));
}
function cycle(next){clearTimeout(timer);phase=next;paint();if(selected&&!document.hidden)timer=setTimeout(()=>cycle((next+1)%phases.length),phases[next].ms)}
function update(){
 frame=0;
 const next=blocked()?'':readingSource();
 if(next!==selected){
  const was=selected;selected=next;
  if(next){
   a.href='/giga-open-lab/?read='+encodeURIComponent(next);
   const high=config.mode==='popup'||config.byTitle;
   if(high!==elevated){elevated=high;host.style.zIndex=high?'2147483647':''}
   // Opening a writing starts the approved glow/tag cycle; scrolling between poems does not reset it.
   if(!was)cycle(0);else paint();
  }else{a.removeAttribute('href');clearTimeout(timer);phase=3;paint()}
 }else paint();
}
function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(update)}
a.addEventListener('click',e=>{const next=blocked()?'':readingSource();if(!next){e.preventDefault();schedule();return}a.href='/giga-open-lab/?read='+encodeURIComponent(next)});
function start(){clearInterval(monitor);schedule();monitor=setInterval(schedule,300)}
function stop(){clearInterval(monitor);clearTimeout(timer);if(frame)cancelAnimationFrame(frame);frame=0;selected='';phase=3;paint()}
document.addEventListener('click',schedule,true);
document.addEventListener('scroll',schedule,{passive:true,capture:true});
window.addEventListener('resize',schedule,{passive:true});
window.addEventListener('hashchange',schedule);window.addEventListener('popstate',schedule);
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
window.addEventListener('pagehide',stop);window.addEventListener('pageshow',e=>{if(e.persisted)start()});
start();
})();
