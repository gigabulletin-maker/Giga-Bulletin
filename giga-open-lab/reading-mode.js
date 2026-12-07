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
document.body.classList.add('literary-reading');
lab.querySelector('.lab-heading-copy h1').textContent='গিগা পাঠঘর';
lab.querySelector('.lab-heading-copy p').textContent='গিগা ওপেন ল্যাব';
const book=document.createElement('span');
book.className='reading-book';
book.setAttribute('aria-hidden','true');
book.append(document.createElement('i'));
ghost.querySelector('.ghost-float').append(book);
const style=document.createElement('style');
style.textContent=`
body.literary-reading {
  color-scheme: light;
  background: radial-gradient(ellipse at 15% 0%, #c7a2ed 0, transparent 55%),
              linear-gradient(145deg, #ac87d7, #9472c1 62%, #aa88cf);
  color: #30213e;
}
body.literary-reading #lab { background: transparent; --ink: #30213e; --mint: #5b2780; }
#lab .lab-heading { border-color: #745395; }
#lab .lab-heading::after { background: #593773; width: 4rem; }
#lab .lab-heading-copy h1, #lab .lab-heading-copy p { color: #2c163d; text-shadow: none; }
#lab .lab-emblem path { stroke: #45245d; }
#lab .lab-emblem path:last-child { fill: #45245d; }
#lab #room .ai-row .chat-card {
  background: #fffaf5; color: #32253b; border: 1px solid #decfe7;
  border-radius: 6px 24px 24px 6px; padding: clamp(16px,4vw,32px);
  box-shadow: 0 10px 30px #48295722;
}
#lab #room .chat-card strong { color: #54316e; font-size: 1rem; margin-bottom: 14px; }
#lab .reading-choices { display: grid; gap: 12px; }
#lab .reading-translation {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 10px 20px; background: #f3eaf9; color: #382047; padding: 12px 16px;
  border-radius: 12px; border-inline-start: 3px solid #9264ae;
}
#lab .reading-translation-label { font: 600 1rem/1.5 system-ui,sans-serif; }
#lab .reading-languages { display: flex; flex-wrap: wrap; gap: 6px; }
#lab .reading-languages button {
  border: 1px solid #baa1c9; border-radius: 20px; background: #fffcff;
  color: #382047; font-size: 15px; font-weight: 600; padding: 7px 14px; min-height: 44px;
}
#lab .reading-languages button:is(:hover,:focus-visible) { background: #e5d3f3; border-color: #71478b; }
#lab #room .chat-text { color: #30243b; line-height: 1.9; }
#lab .chat-text[lang=en] { font-family: Georgia,serif; }
#lab [lang=hi] { font-family: "Noto Serif Devanagari","Nirmala UI",Mangal,serif; }
#lab .reading-book {
  position: absolute; z-index: 2; left: 50%; top: 52%; width: 54px; height: 29px;
  transform: translateX(-50%) rotate(-5deg); pointer-events: none; perspective: 120px;
}
#lab .reading-book::before, #lab .reading-book::after, #lab .reading-book i {
  content: ""; position: absolute; width: 50%; height: 100%; border: 1px solid #65447a;
  border-bottom: 3px solid #724886; border-radius: 2px 5px 2px 2px;
  background: repeating-linear-gradient(to bottom,#fff5de 0 6px,#d9c4bc 6px 7px);
}
#lab .reading-book::before { left: 0; transform: skewY(10deg); }
#lab .reading-book::after { right: 0; transform: skewY(-10deg); }
#lab .reading-book i { right: 0; z-index: 1; transform-origin: left; animation: reading-page 4s ease-in-out infinite; }
#lab .thinking .reading-book i { animation-duration: 1.5s; }
@keyframes reading-page {
  0%,32% { transform: skewY(-10deg) rotateY(0deg); }
  76%,100% { transform: skewY(-10deg) rotateY(-170deg); }
}
@media (max-width: 600px) {
  #lab .chat-row.ai-row { grid-template-columns: minmax(0,1fr); gap: 0; }
  #lab .reading-translation { padding: 10px; }
  #lab .ghost-dock { justify-content: flex-start; padding-left: 16px; }
  #lab .reading-book { width: 36px; height: 20px; }
}
@media (prefers-reduced-motion: reduce) { #lab .reading-book i { animation: none; } }
`;
lab.append(style);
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
const explanationLabel=document.createElement('span');explanationLabel.className='reading-translation-label';explanationLabel.textContent='Explain in';
const explanationLanguages=document.createElement('div');explanationLanguages.className='reading-languages';
for(const [mode,caption,lang] of [['analyze','বাংলা','bn'],['analyze-en','English','en'],['analyze-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.title=notice;b.setAttribute('aria-label','Explain in '+caption);b.addEventListener('click',()=>request(mode));explanationLanguages.append(b);
}
explanationBlock.append(explanationLabel,explanationLanguages);choices.append(explanationBlock);
card.append(label,choices,result);row.append(dock,card);$('messages').replaceChildren(row);
function reset(){label.textContent=messages.bn.name;label.lang='bn';controller?.abort();controller=null;result.textContent='';result.hidden=true;result.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('thinking')}
async function request(mode){
 if(controller||(explanationOnly&&['translate','translate-hi'].includes(mode)))return;const lang=['translate','analyze-en'].includes(mode)?'en':['translate-hi','analyze-hi'].includes(mode)?'hi':'bn',copy=messages[lang];const c=new AbortController();controller=c;choices.hidden=true;result.hidden=false;label.lang=lang;label.textContent=copy.name;result.lang=lang;result.textContent=copy.loading;ghost.classList.add('thinking');const timeout=setTimeout(()=>c.abort(),65000);
 try{const r=await fetch('/api/reading-lab/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,mode}),cache:'no-store',signal:c.signal});const data=await r.json();if(!r.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error('Unavailable');if(controller!==c)return;result.lang=lang;result.textContent=data.reply}
 catch(e){if(controller!==c)return;reset();result.hidden=false;result.lang=lang;result.textContent=lang==='hi'?'उत्तर उपलब्ध नहीं है। कृपया फिर से प्रयास करें।':lang==='en'?'The reading is temporarily unavailable. Please try again.':'এই মুহূর্তে পাঠটি পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।'}
 finally{clearTimeout(timeout);if(controller===c){controller=null;ghost.classList.remove('thinking')}}
}
if(!source||!/^\/(?:[a-z0-9-]+\/)*(?:#giga-(?:work|poem|read)=[a-zA-Z0-9_-]+)?$/.test(source)||source.length>300){choices.hidden=true;result.hidden=false;result.textContent='লেখাটি পাওয়া গেল না।'}
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();