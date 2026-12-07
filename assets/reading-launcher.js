/* Shared, opt-in literary reading launcher. */
(()=>{
'use strict';
if(document.getElementById('giga-reading-launcher'))return;
const source=location.pathname.replace(/\/index\.html$/,'/').replace(/\/?$/,'/');
if(!/^\/(?:[a-z0-9-]+\/)+$/.test(source)||source==='/giga-open-lab/')return;
const host=document.createElement('div');host.id='giga-reading-launcher';document.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>:host{position:fixed;left:calc(15px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:10001;pointer-events:none}a{display:flex;align-items:center;gap:0;max-width:calc(100vw - 40px);height:46px;padding:0 6px;border:0;border-radius:24px;background:transparent;color:#bba1ed;text-decoration:none;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s ease,visibility 0s linear .25s}a.on{visibility:visible;pointer-events:auto;transition:opacity .25s ease,visibility 0s}a.glow{opacity:1;color:#eadbff;filter:drop-shadow(0 0 4px #e8d1ff) drop-shadow(0 0 10px #a66bff) drop-shadow(0 0 16px #a36cff);animation:giga-pulse 1s ease-in-out 2}a.dim{opacity:.38;filter:none}a:focus-visible{outline:2px solid #bba1ed;outline-offset:3px;opacity:1}svg{width:34px;height:34px;flex:none}.tag{display:inline-flex;align-items:center;padding:6px 9px;background:rgba(20,15,28,.78);border:1px solid rgba(187,161,237,.35);border-radius:4px 9px 9px 4px;font:600 11px/1.2 system-ui,sans-serif;white-space:nowrap;color:inherit;text-shadow:0 1px 3px #20152b} @keyframes giga-pulse{0%,100%{opacity:.72}50%{opacity:1}}@media(prefers-reduced-motion:reduce){a,a.on{transition:none}a.glow{animation:none}}</style><a aria-label="Translate or explain this writing in Giga Open Lab"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M48 14 A24 24 0 1 0 54 33" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20 L26 23 M35 23 L41 20" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M54 33 Q48 29 44 32 Q39 30 34 34 Q44 41 54 33Z" fill="currentColor"/></svg><span class="tag">Translate | Explain</span></a>';
const a=root.querySelector('a');a.href='/giga-open-lab/?read='+encodeURIComponent(source);
let timer=0,phase=0;
const phases=[{name:'glow',ms:2000},{name:'dim',ms:2000},{name:'hidden',ms:3000}];
function paint(){const blocked=document.hidden||document.getElementById('ov')?.classList.contains('visible')||document.body.classList.contains('giga-menu-open');const on=phase!==2&&!blocked;a.classList.toggle('on',on);a.classList.toggle('glow',on&&phase===0);a.classList.toggle('dim',on&&phase===1);a.tabIndex=on?0:-1;a.setAttribute('aria-hidden',String(!on))}
function cycle(next){clearTimeout(timer);phase=next;paint();if(!document.hidden)timer=setTimeout(()=>cycle((next+1)%phases.length),phases[next].ms)}
new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['class']});const ov=document.getElementById('ov');if(ov)new MutationObserver(paint).observe(ov,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);phase=2;paint()}else cycle(0)});
window.addEventListener('pagehide',()=>clearTimeout(timer));window.addEventListener('pageshow',e=>{if(e.persisted)cycle(0)});cycle(0);
})();