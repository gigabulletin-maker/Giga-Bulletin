/* Ephemeral reading lab, exclusive to Asylum Light. */
(()=>{
'use strict';
if(location.pathname.replace(/\/index\.html$|\/$/,'')!=='/jrm-giga-journal/agnibha-bhattacharjee-poetry-jrm')return;
const host=document.createElement('div');host.id='asylum-reading-lab';document.body.append(host);
const root=host.attachShadow({mode:'open'});
const emblem='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M48 14 A24 24 0 1 0 54 33" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20 L26 23 M35 23 L41 20" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><path d="M54 33 Q48 29 44 32 Q39 30 34 34 Q44 41 54 33Z" fill="currentColor"/></svg>';
root.innerHTML='<style>'+
':host{position:fixed;left:calc(15px + env(safe-area-inset-left,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:10001;font-family:"Noto Serif Bengali",serif;color:#f3eaf9}'+
'*,*::before,*::after{box-sizing:border-box}button{font:inherit;cursor:pointer}button:focus-visible{outline:2px solid #bba1ed;outline-offset:4px}[hidden]{display:none!important}'+
'.launch{width:46px;height:46px;border:1px solid #e4d8f9;border-radius:50%;padding:7px;background:#fff;color:#9366ce;box-shadow:0 0 9px #bba1ed99,0 0 21px #a17cdb55;display:grid;place-items:center;transition:opacity .2s}.launch svg{width:100%;height:100%}'+
'dialog{position:fixed;inset:auto;margin:auto;top:50%;left:50%;transform:translate(-50%,-50%);width:min(680px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);padding:0;border:1px solid #8469aa;border-radius:20px;background:#211b2b;color:#f3eaf9;box-shadow:0 20px 70px #0008;overflow:hidden}dialog::backdrop{background:#100b1c99;backdrop-filter:blur(5px)}'+
'.panel{position:relative;display:flex;flex-direction:column;max-height:calc(100dvh - 34px);padding:22px 20px 16px;gap:14px}.close{position:absolute;right:12px;top:12px;width:36px;height:36px;border:1px solid #a995c2;border-radius:50%;background:#32283f;color:#fff;font:25px/1 Arial,sans-serif}.ghost{width:46px;height:46px;color:#bba1ed;filter:drop-shadow(0 0 8px #bba1ed55);flex:none}.ghost svg{width:100%;height:100%}'+
'.choices{display:grid;gap:10px;padding:6px 0}.choices button{border:1px solid #8c75b0;border-radius:12px;padding:13px 16px;background:#352943;color:#fff;text-align:left;line-height:1.5}.choices button:hover{background:#48365c}.choices strong{display:block;font-size:15px}.choices span{display:block;font-size:13px;color:#d8c7ed;margin-top:4px}'+
'.reply{min-height:0;overflow:auto;overscroll-behavior:contain;white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.85;padding:14px;background:#2b2237;border:1px solid #5c496e;border-radius:12px;scrollbar-color:#8469aa transparent}.reply[lang=en]{font-family:Georgia,serif;line-height:1.65}.privacy{font-size:11px;color:#d4c7e2;line-height:1.6;margin:0}.loading{animation:breathe 1.5s ease-in-out infinite}@keyframes breathe{50%{opacity:.5}}@media(prefers-reduced-motion:reduce){.loading{animation:none}.launch{transition:none}}'+
'</style><button class="launch" type="button" aria-label="গিগা ওপেন ল্যাব" aria-haspopup="dialog" hidden>'+emblem+'</button><dialog aria-label="গিগা ওপেন ল্যাব"><div class="panel"><button class="close" type="button" aria-label="বন্ধ করুন">×</button><div class="ghost">'+emblem+'</div><div class="choices"><button type="button" data-mode="translate"><strong>Translate in English</strong><span>ইংলিশ ভাষান্তর</span></button><button type="button" data-mode="analyze"><strong>Understand Writing</strong><span>বিস্তারিত বিশ্লেষণ</span></button></div><div class="reply" role="status" aria-live="polite" tabindex="0" hidden></div><p class="privacy">এই উত্তর এখানে সংরক্ষণ করা হয় না। প্রকাশিত কবিতাটি উত্তর তৈরির জন্য বাইরের AI পরিষেবায় পাঠানো হয়।</p></div></dialog>';
const launch=root.querySelector('.launch'),dialog=root.querySelector('dialog'),choices=root.querySelector('.choices'),reply=root.querySelector('.reply'),ghost=root.querySelector('.ghost'),close=root.querySelector('.close');
let timer=0,flight=null,visible=false;
function blocked(){return document.hidden||dialog.open||document.body.classList.contains('giga-menu-open')||document.getElementById('ov')?.classList.contains('visible')}
function paint(){launch.hidden=!visible||blocked()}
function cycle(show){clearTimeout(timer);visible=show;paint();if(!dialog.open&&!document.hidden)timer=setTimeout(()=>cycle(!show),show?6000:20000)}
function clearReply(){if(flight){flight.abort();flight=null}reply.textContent='';reply.hidden=true;reply.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('loading')}
launch.addEventListener('click',()=>{if(blocked())return;clearTimeout(timer);clearReply();dialog.showModal();paint();close.focus()});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{clearReply();cycle(false)});
choices.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-mode]');if(!b||flight||!dialog.open)return;
 const mode=b.dataset.mode,controller=new AbortController();flight=controller;choices.hidden=true;reply.hidden=false;reply.lang='bn';reply.textContent='গিগা ভূত কবিতাটি পড়ছে…';ghost.classList.add('loading');
 const timeout=setTimeout(()=>controller.abort(),65000);
 try{
  const r=await fetch('/api/asylum-reading',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({mode}),signal:controller.signal,cache:'no-store',credentials:'same-origin'});
  const data=await r.json();
  if(!r.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error(data.error||'উত্তর তৈরি করা গেল না।');
  if(flight!==controller||!dialog.open)return;
  reply.lang=mode==='translate'?'en':'bn';reply.textContent=data.reply;reply.scrollTop=0;reply.focus({preventScroll:true});
 }catch(e){
  if(flight!==controller||!dialog.open)return;
  reply.lang='bn';reply.textContent=e.name==='AbortError'?'সময়সীমা পেরিয়ে গেছে। আবার চেষ্টা করো।':'এই মুহূর্তে উত্তর তৈরি করা গেল না। আবার চেষ্টা করো।';choices.hidden=false;
 }finally{clearTimeout(timeout);if(flight===controller){flight=null;ghost.classList.remove('loading')}}
});
new MutationObserver(paint).observe(document.body,{attributes:true,attributeFilter:['class']});
const ov=document.getElementById('ov');if(ov)new MutationObserver(paint).observe(ov,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);visible=false;paint()}else if(!dialog.open)cycle(true)});
window.addEventListener('pagehide',()=>{clearTimeout(timer);clearReply();if(dialog.open)dialog.close()});
window.addEventListener('pageshow',e=>{if(e.persisted)cycle(true)});
cycle(true);
})();