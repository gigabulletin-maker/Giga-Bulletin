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
const style=document.createElement('style');style.textContent='#lab .reading-choices{display:grid;gap:10px}#lab .reading-choices button{border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:12px 16px;text-align:left;line-height:1.6}#lab .reading-choices button:hover{background:#48365c}#lab .reading-choices button span{display:block;font-size:13px;color:#d8c7ed}#lab .chat-text[lang=en]{font-family:Georgia,serif;line-height:1.75}#lab .reading-translation{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:12px 16px}#lab .reading-translation-label{font-weight:500;white-space:nowrap}#lab .reading-languages{display:flex;gap:8px;flex-wrap:wrap}#lab .reading-languages button{padding:6px 12px;min-height:38px;background:#21192d;text-align:center;font-weight:700}#lab .reading-languages button[lang=hi],#lab .chat-text[lang=hi]{font-family:"Noto Serif Devanagari","Nirmala UI",Mangal,serif}#lab .chat-text[lang=hi]{line-height:1.9}';lab.append(style);
const notice='The selected published work is sent to Google Gemini for AI processing. See Privacy Policy in the navigation.';
const messages={
 en:{name:'Giga Vut',loading:'Giga Vut is reading…'},
 hi:{name:'गीगा भूत',loading:'गीगा भूत पढ़ रहा है…'},
 bn:{name:'গিগা ভূত',loading:'গিগা ভূত পড়ছে…'}
};
let controller=null;
const translationBlock=document.createElement('div');translationBlock.className='reading-translation';
const translationLabel=document.createElement('span');translationLabel.className='reading-translation-label';translationLabel.textContent='Translate in';
const languages=document.createElement('div');languages.className='reading-languages';
for(const [mode,caption,lang] of [['translate','English','en'],['translate-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.title=notice;b.setAttribute('aria-label','Translate in '+caption);b.addEventListener('click',()=>request(mode));languages.append(b);
}
translationBlock.append(translationLabel,languages);choices.append(translationBlock);
const explanationBlock=document.createElement('div');explanationBlock.className='reading-translation';
const explanationLabel=document.createElement('span');explanationLabel.className='reading-translation-label';explanationLabel.textContent='Explanation in';
const explanationLanguages=document.createElement('div');explanationLanguages.className='reading-languages';
for(const [mode,caption,lang] of [['analyze','বাংলা','bn'],['analyze-en','English','en'],['analyze-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.title=notice;b.setAttribute('aria-label','Explanation in '+caption);b.addEventListener('click',()=>request(mode));explanationLanguages.append(b);
}
explanationBlock.append(explanationLabel,explanationLanguages);choices.append(explanationBlock);
card.append(label,choices,result);row.append(dock,card);$('messages').replaceChildren(row);
function reset(){label.textContent=messages.bn.name;label.lang='bn';controller?.abort();controller=null;result.textContent='';result.hidden=true;result.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('thinking')}
async function request(mode){
 if(controller)return;const lang=['translate','analyze-en'].includes(mode)?'en':['translate-hi','analyze-hi'].includes(mode)?'hi':'bn',copy=messages[lang];const c=new AbortController();controller=c;choices.hidden=true;result.hidden=false;label.lang=lang;label.textContent=copy.name;result.lang=lang;result.textContent=copy.loading;ghost.classList.add('thinking');const timeout=setTimeout(()=>c.abort(),65000);
 try{const r=await fetch('/api/reading-lab/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,mode}),cache:'no-store',signal:c.signal});const data=await r.json();if(!r.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error('Unavailable');if(controller!==c)return;result.lang=lang;result.textContent=data.reply}
 catch(e){if(controller!==c)return;reset()}
 finally{clearTimeout(timeout);if(controller===c){controller=null;ghost.classList.remove('thinking')}}
}
if(!source||!/^\/(?:[a-z0-9-]+\/)+$/.test(source)||source.length>240){choices.hidden=true;result.hidden=false;result.textContent='লেখাটি পাওয়া গেল না।'}
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();