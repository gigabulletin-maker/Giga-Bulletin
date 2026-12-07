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
const disclosure=document.createElement('a');disclosure.className='reading-privacy';disclosure.href='/privacy-policy/#open-lab-reading';disclosure.textContent='AI · Privacy';disclosure.title='The selected published work is sent to an external AI provider; no chat history is saved here.';
const style=document.createElement('style');style.textContent='#lab .reading-choices{display:grid;gap:10px}#lab .reading-choices button{border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:12px 16px;text-align:left;line-height:1.6}#lab .reading-choices button:hover{background:#48365c}#lab .reading-choices button span{display:block;font-size:13px;color:#d8c7ed}#lab .reading-privacy{display:inline-block;margin-top:10px;font-size:11px;color:#cdb9f1;text-decoration:underline}#lab .chat-text[lang=en]{font-family:Georgia,serif;line-height:1.75}#lab .reading-translation{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;border:1px solid #846ca6;background:#352943;color:#f3eaf9;border-radius:12px;padding:12px 16px}#lab .reading-translation-label{font-weight:500;white-space:nowrap}#lab .reading-languages{display:flex;gap:8px;flex-wrap:wrap}#lab .reading-languages button{padding:6px 12px;min-height:38px;background:#21192d;text-align:center;font-weight:700}#lab .reading-languages button[lang=hi],#lab .chat-text[lang=hi]{font-family:"Noto Serif Devanagari","Nirmala UI",Mangal,serif}#lab .chat-text[lang=hi]{line-height:1.9}';lab.append(style);
let controller=null;
const translationBlock=document.createElement('div');translationBlock.className='reading-translation';
const translationLabel=document.createElement('span');translationLabel.className='reading-translation-label';translationLabel.textContent='Translate in';
const languages=document.createElement('div');languages.className='reading-languages';
for(const [mode,caption,lang] of [['translate','English','en'],['translate-hi','हिन्दी','hi']]){
 const b=document.createElement('button');b.type='button';b.textContent=caption;b.lang=lang;b.setAttribute('aria-label','Translate in '+caption);b.addEventListener('click',()=>request(mode));languages.append(b);
}
translationBlock.append(translationLabel,languages);choices.append(translationBlock);
const analysis=document.createElement('button');analysis.type='button';analysis.textContent='Understand Writing';const span=document.createElement('span');span.textContent='বিস্তারিত বিশ্লেষণ';analysis.append(span);analysis.addEventListener('click',()=>request('analyze'));choices.append(analysis);
card.append(label,choices,result,disclosure);row.append(dock,card);$('messages').replaceChildren(row);
function reset(){controller?.abort();controller=null;result.textContent='';result.hidden=true;result.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('thinking')}
async function request(mode){
 if(controller)return;const c=new AbortController();controller=c;choices.hidden=true;result.hidden=false;result.lang='bn';result.textContent='গিগা ভূত পড়ছে…';ghost.classList.add('thinking');const timeout=setTimeout(()=>c.abort(),65000);
 try{const r=await fetch('/api/reading-lab/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,mode}),cache:'no-store',signal:c.signal});const data=await r.json();if(!r.ok||typeof data.reply!=='string'||!data.reply.trim())throw Error('Unavailable');if(controller!==c)return;result.lang=mode==='translate'?'en':mode==='translate-hi'?'hi':'bn';result.textContent=data.reply}
 catch(e){if(controller!==c)return;result.lang='bn';result.textContent=e.name==='AbortError'?'সময়সীমা পেরিয়ে গেছে। আবার চেষ্টা করো।':'এই মুহূর্তে উত্তর তৈরি করা গেল না। আবার চেষ্টা করো।';choices.hidden=false}
 finally{clearTimeout(timeout);if(controller===c){controller=null;ghost.classList.remove('thinking')}}
}
if(!source||!/^\/(?:[a-z0-9-]+\/)+$/.test(source)||source.length>240){choices.hidden=true;result.hidden=false;result.textContent='লেখাটি পাওয়া গেল না।'}
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();