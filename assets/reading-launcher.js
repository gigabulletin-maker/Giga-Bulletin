/* Shared, opt-in literary reading launcher. */
(()=>{
'use strict';
if(document.getElementById('giga-reading-launcher'))return;
const source=location.pathname.replace(/\/index\.html$/,'/').replace(/\/?$/,'/');
if(!/^\/(?:[a-z0-9-]+\/)+$/.test(source)||source==='/giga-open-lab/')return;
const host=document.createElement('div');host.id='giga-reading-launcher';document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>:host{position:fixed;left:calc(15px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:10001;pointer-events:none}a{display:grid;place-items:center;width:46px;height:46px;padding:6px;border:0;border-radius:50%;background:transparent;color:#bba1ed;filter:drop-shadow(0 0 3px #d9c7ff) drop-shadow(0 0 7px #9d6fe799);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .85s ease,visibility 0s linear .85s}a.on{opacity:.9;visibility:visible;pointer-events:auto;transition:opacity .45s ease,visibility 0s}a:focus-visible{outline:2px solid #bba1ed;outline-offset:3px;opacity:1}svg{width:100%;height:100%}@media(prefers-reduced-motion:reduce){a,a.on{transition:none}}</style><a aria-label="গিগা ওপেন ল্যাব"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M48 14 A24 24 0 1 0 54 33" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20 L26 23 M35 23 L41 20" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M54 33 Q48 29 44 32 Q39 30 34 34 Q44 41 54 33Z" fill="currentColor"/></svg></a>';
const a=root.querySelector('a');a.href='/giga-open-lab/?read='+encodeURIComponent(source);
let timer=0,visible=false;
function paint(){const blocked=document.hidden||document.getElementById('ov')?.classList.contains('visible')||document.body.classList.contains('giga-menu-open');const on=visible&&!blocked;a.classList.toggle('on',on);a.tabIndex=on?0:-1;a.setAttribute('aria-hidden',String(!on))}
function cycle(on){clearTimeout(timer);visible=on;paint();if(!document.hidden)timer=setTimeout(()=>cycle(!on),on?6000:5000)}
new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['class']});const ov=document.getElementById('ov');if(ov)new MutationObserver(paint).observe(ov,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);visible=false;paint()}else cycle(true)});
window.addEventListener('pagehide',()=>clearTimeout(timer));window.addEventListener('pageshow',e=>{if(e.persisted)cycle(true)});cycle(true);
})();