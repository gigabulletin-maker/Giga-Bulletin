/* Anonymous literary reading: one temporary response, no browser history. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),lab=$('lab'),source=new URLSearchParams(location.search).get('read');
$('entry-area').hidden=true;$('room').hidden=false;
$('room').querySelector('.lab-tools').hidden=true;$('composer-area').hidden=true;$('waiting').hidden=true;
const row=document.createElement('article');row.className='chat-row ai-row';row.dataset.tone='dark';row.dataset.mood='thoughtful';
const dock=document.createElement('div');dock.className='ghost-dock';const ghost=$('ghost-template').content.firstElementChild.cloneNode(true);dock.append(ghost);
const card=document.createElement('div');card.className='chat-card';const label=document.createElement('strong');label.textContent='গিগা ভূত';
const choices=document.createElement('div');choices.className='reading-choices';
const result=document.createElement('div');result.className='chat-text';result.hidden=true;
const style=document.createElement('style');style.textContent='#lab .reading-choices{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;min-width:0;container-type:inline-size}#lab .reading-choices button{border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:12px 16px;text-align:left;line-height:1.6}#lab .reading-choices button:hover{background:#48365c}#lab .reading-choices button span{display:block;font-size:13px;color:#d8c7ed}#lab .chat-text[lang=en]{font-family:Georgia,serif;line-height:1.75}#lab .reading-translation{display:flex;align-items:center;flex-wrap:nowrap;gap:.45em;min-width:0;width:100%;box-sizing:border-box;border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:8px .45em;font-size:var(--reading-option-size,clamp(7px,3.8cqi,15px));white-space:nowrap;overflow-x:auto;scrollbar-width:none}#lab .reading-translation-label{font-weight:500;white-space:nowrap;flex:none;overflow-wrap:normal}#lab .reading-languages{display:flex;align-items:center;gap:.3em;flex-wrap:nowrap;flex:0 0 auto;min-width:0}#lab .reading-languages button{display:inline-flex;align-items:center;justify-content:center;flex:none;padding:4px .4em;min-width:0;min-height:38px;background:#21192d;text-align:center;font-size:inherit;line-height:1.4;font-weight:700;white-space:nowrap;overflow-wrap:normal;box-sizing:border-box}#lab .reading-languages button[lang=hi],#lab .chat-text[lang=hi]{font-family:"Noto Serif Devanagari","Nirmala UI",Mangal,serif}#lab .chat-text[lang=hi]{line-height:1.9}';lab.append(style);
const notice='The selected published work is sent to Google Gemini for AI processing. See Privacy Policy in the navigation.';
const messages={
 en:{name:'Giga Vut',loading:'Giga Vut is reading…'},
 hi:{name:'गीगा भूत',loading:'गीगा भूत पढ़ रहा है…'},
 bn:{name:'গিগা ভূত',loading:'গিগা ভূত পড়ছে…'}
};
let controller=null;
const explanationOnly=source?.startsWith('/giga-translation/')===true;
const translationBlock=document.createElement('div');translationBlock.className='reading-translation';
const translationLabel=document.createElement('span');translationLabel.className='reading-translation-label';translationLabel.textContent='Translate in';
const languages=document.createElement('div');languages.className='reading-languages';
for(const [mode,caption,lang] of [['translate','English','en'],['translate-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.title=notice;b.setAttribute('aria-label','Translate in '+caption);b.addEventListener('click',()=>request(mode));languages.append(b);
}
translationBlock.append(translationLabel,languages);if(!explanationOnly)choices.append(translationBlock);
const explanationBlock=document.createElement('div');explanationBlock.className='reading-translation';
const explanationLabel=document.createElement('span');explanationLabel.className='reading-translation-label';explanationLabel.textContent='Explanation in';
const explanationLanguages=document.createElement('div');explanationLanguages.className='reading-languages';
for(const [mode,caption,lang] of [['analyze','বাংলা','bn'],['analyze-en','English','en'],['analyze-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.title=notice;b.setAttribute('aria-label','Explanation in '+caption);b.addEventListener('click',()=>request(mode));explanationLanguages.append(b);
}
explanationBlock.append(explanationLabel,explanationLanguages);choices.append(explanationBlock);
card.append(label,choices,result);row.append(dock,card);$('messages').replaceChildren(row);
// Fit both rows to their real available width, including loaded Bengali/Hindi fonts.
const optionRows=explanationOnly?[explanationBlock]:[translationBlock,explanationBlock];
function fitOptions(){
 if(choices.hidden||!choices.clientWidth)return;
 let low=7,high=15,best=7;
 for(let i=0;i<8;i++){
  const size=(low+high)/2;
  choices.style.setProperty('--reading-option-size',size.toFixed(2)+'px');
  if(optionRows.every(r=>r.scrollWidth<=r.clientWidth)){best=size;low=size}else high=size;
 }
 choices.style.setProperty('--reading-option-size',best.toFixed(2)+'px');
}
let fitWidth=-1;
if(typeof ResizeObserver==='function'){
 const observer=new ResizeObserver(()=>{const w=choices.clientWidth;if(w!==fitWidth){fitWidth=w;fitOptions()}});
 observer.observe(choices);
}
window.addEventListener('resize',fitOptions,{passive:true});
document.fonts?.ready.then(fitOptions);
document.fonts?.addEventListener?.('loadingdone',fitOptions);
fitOptions();
function reset(){label.textContent=messages.bn.name;label.lang='bn';controller?.abort();controller=null;result.textContent='';result.hidden=true;result.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('thinking');fitOptions()}
async function request(mode){
 if(controller||(explanationOnly&&['translate','translate-hi'].includes(mode)))return;const lang=['translate','analyze-en'].includes(mode)?'en':['translate-hi','analyze-hi'].includes(mode)?'hi':'bn',copy=messages[lang];const c=new AbortController();controller=c;choices.hidden=true;result.hidden=false;label.lang=lang;label.textContent=copy.name;result.lang=lang;result.textContent=copy.loading;ghost.classList.add('thinking');const timeout=setTimeout(()=>c.abort(),65000);
 try{const r=await fetch('/api/reading-lab/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,mode}),cache:'no-store',signal:c.signal});const data=await r.json();if(!r.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error('Unavailable');if(controller!==c)return;result.lang=lang;result.textContent=data.reply}
 catch(e){if(controller!==c)return;reset();result.hidden=false;result.lang=lang;result.textContent=lang==='hi'?'उत्तर उपलब्ध नहीं है। कृपया फिर से प्रयास करें।':lang==='en'?'The reading is temporarily unavailable. Please try again.':'এই মুহূর্তে পাঠটি পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।'}
 finally{clearTimeout(timeout);if(controller===c){controller=null;ghost.classList.remove('thinking')}}
}
if(!source||!/^\/(?:[a-z0-9-]+\/)*(?:#giga-(?:work|poem|read)=[a-zA-Z0-9_-]+)?$/.test(source)||source.length>300){choices.hidden=true;result.hidden=false;result.textContent='লেখাটি পাওয়া গেল না।'}
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();