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
  color-scheme: dark;
  background-color: #17171c;
  background-image: radial-gradient(ellipse at 90% 12%, transparent 0 18%, #75449233 18.3% 23%, transparent 23.4%),
    radial-gradient(ellipse at 0% 72%, transparent 0 21%, #51355e66 21.5% 32%, transparent 32.4%),
    linear-gradient(124deg, #19191e 28%, #27202e 70%, #192223);
  background-attachment: fixed;
}
body.literary-reading #lab { background: transparent; --ink: #f5edf5; --mint: #8ce4d5; }
#lab .lab-heading { border-color: #705775; }
#lab .lab-heading::after { background: linear-gradient(90deg,#85dbcd,#bd88dd,#f2919c); }
#lab .lab-heading-copy h1 { color: #d9aaf2; background: linear-gradient(105deg,#9fe6dc,#dfb2ff 53%,#ffa4ad); background-clip: text; -webkit-text-fill-color: transparent; width: fit-content; }
#lab .lab-heading-copy p { color: #a1ddd1; }
#lab .lab-emblem path { stroke: #b596dc; }
#lab .lab-emblem path:last-child { fill: #c88baf; }
#lab #room .ai-row .chat-card {
  min-width: 0; background: linear-gradient(135deg,#302a36,#242529); color: #f4edf6;
  border: 1px solid #615368; border-radius: 6px 26px 18px 18px;
  padding: clamp(12px,3vw,30px); box-shadow: 0 14px 40px #100e1466;
}
#lab #room .chat-card strong { color: #edb5c2; margin-bottom: 14px; }
#lab .reading-choices { display: grid; gap: 12px; }
#lab .reading-choices[hidden] { display: none; }
#lab .reading-translation {
  --accent: #99e2d6;
  position: relative; isolation: isolate; overflow: hidden;
  display: grid; gap: 12px; padding: 16px 20px;
  background: linear-gradient(110deg,#243738,#25252d 74%);
  border: 1px solid #566369; border-radius: 3px 20px 8px 3px;
  box-shadow: inset 4px 0 #1c2026, inset 5px 0 #667975;
}
#lab .reading-translation::after {
  content: ""; position: absolute; inset: 0 8% auto auto; width: 10px; height: 22px;
  background: var(--accent); clip-path: polygon(0 0,100% 0,100% 100%,50% 75%,0 100%);
  pointer-events: none;
}
#lab .reading-translation:last-child { --accent: #f1b4c5; background: linear-gradient(110deg,#422e3b,#29262f 74%); }
#lab .reading-translation-label { color: var(--accent); font: italic 500 clamp(21px,3vw,29px)/1.2 Georgia,serif; }
#lab .reading-languages { display: flex; flex-wrap: wrap; gap: 8px; }
#lab .reading-languages button {
  font: 600 16px/1.45 Georgia,"Noto Serif Bengali","Noto Serif Devanagari",serif;
  color: #fff4f6; background: #312e38; border: 1px solid #837487; border-bottom: 2px solid var(--accent);
  border-radius: 3px 9px 3px 3px; padding: 6px 12px; min-height: 44px;
}
#lab .reading-languages button:is(:hover,:focus-visible) { background: #48414c; outline: 2px solid var(--accent); outline-offset: 2px; }
#lab #room .chat-text { color: #efe7f2; line-height: 1.9; }
#lab .chat-text[lang=en] { font-family: Georgia,serif; }
#lab [lang=hi] { font-family: "Noto Serif Devanagari","Nirmala UI",Mangal,serif; }
#lab .reading-book {
  position: absolute; z-index: 2; left: 50%; top: 52%; width: 54px; height: 29px;
  transform: translateX(-50%) perspective(90px) rotateX(-32deg) rotate(180deg); pointer-events: none;
  overflow: hidden; border-radius: 3px; background: #6c4872;
}
#lab .reading-book::before, #lab .reading-book::after, #lab .reading-book i {
  content: ""; position: absolute; top: 9%; width: 46%; height: 78%;
  border-radius: 1px 3px 2px 1px;
  background: repeating-linear-gradient(to bottom,#ffedcd 0 4px,#d6bcaa 4px 5px);
}
#lab .reading-book::before { right: 50%; }
#lab .reading-book::after { left: 50%; }
#lab .reading-book i {
  left: 50%; z-index: 1; transform-origin: left center;
  box-shadow: inset 2px 0 3px #79634a80; animation: reading-page 4s ease-in-out infinite;
}
#lab .thinking .reading-book i { animation-duration: 1.5s; }
@keyframes reading-page {
  0%,30% { transform: scaleX(1); }
  52% { transform: scaleX(.06); filter: brightness(.8); }
  78%,100% { transform: scaleX(-1); }
}
@media (max-width: 600px) {
  #lab .chat-row.ai-row { grid-template-columns: clamp(42px,12vw,58px) minmax(0,1fr); gap: 6px; }
  #lab .reading-translation { padding: 10px; }
  #lab .ghost-dock { justify-content: flex-start; padding-left: 0; }
  #lab .reading-book { width: 36px; height: 20px; }
}
#lab .ghost-dock .ghost-traveler { animation: reader-wander 16s ease-in-out infinite; }
@keyframes reader-wander {
  0%,32%,100% { transform: translate(0,0); }
  40% { transform: translate(4px,5px) rotate(8deg); }
  55% { transform: translate(-4px,22px) rotate(-7deg); }
  68% { transform: translate(2px,15px) rotate(5deg); }
  82% { transform: translate(-2px,-4px); }
}
@media (prefers-reduced-motion: reduce) {
  #lab .reading-book i, #lab .ghost-dock .ghost-traveler, #lab .ghost-float { animation: none; }
}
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