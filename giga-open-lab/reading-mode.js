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
lab.querySelector('.lab-heading-copy h1').textContent='গিগা ওপেন ল্যাব';
lab.querySelector('.lab-heading-copy p').textContent='গিগা ভূত চেম্বার';
const fonts=document.createElement('link');
fonts.rel='stylesheet';
fonts.href='https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Noto+Sans+Devanagari:wght@600&display=swap';
document.head.append(fonts);
const style=document.createElement('style');
style.textContent=`
body.literary-reading {
  color-scheme: dark;
  background: #17171c;
  isolation: isolate;
}
body.literary-reading::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: #17171c;
  background-image: radial-gradient(ellipse at 90% 12%, transparent 0 18%, #75449233 18.3% 23%, transparent 23.4%),
    radial-gradient(ellipse at 0% 72%, transparent 0 21%, #51355e66 21.5% 32%, transparent 32.4%),
    linear-gradient(124deg, #19191e 28%, #27202e 70%, #192223);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  animation: none;
  transition: none;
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
  --accent: #9ce4da; --tint: #215854;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px 20px;
  padding: 16px; border: 1px solid transparent; border-radius: 16px 5px 16px 5px;
  background: radial-gradient(ellipse at 84% -125%,transparent 0 57%,#b89ad424 57.5% 63%,transparent 63.5%) padding-box,
    radial-gradient(ellipse at 4% 110%,var(--tint),transparent 74%) padding-box,
    linear-gradient(#24232c,#24232c) padding-box,
    linear-gradient(120deg,var(--accent),#484351 42%,#78608b) border-box;
}
#lab .reading-translation:last-child { --accent: #f4b4c1; --tint: #623549; }
#lab #room .ai-row .chat-card:has(.reading-choices:not([hidden])),
#lab #room .ai-row:has(.ghost-traveler.thinking) .chat-card:not(.has-reading) {
  background: radial-gradient(ellipse at 8% 0%,#b896f736,transparent 66%),
    linear-gradient(138deg,#443450df,#292232eb 65%,#493351e0);
  border-color: #b598d18c;
  box-shadow: inset 0 1px 0 #f4e7ff42,0 0 24px #ac74f030,0 12px 34px #100e1455;
  backdrop-filter: blur(12px);
}
#lab .reading-choices .reading-translation {
  background: linear-gradient(158deg,#f5eaff20,transparent 40%) padding-box,
    linear-gradient(116deg,var(--tint),#493651 58%,#352b42) padding-box,
    linear-gradient(120deg,var(--accent),#7f6795 48%,#c5a1d9) border-box;
  box-shadow: inset 0 1px 0 #f7eaff24,0 2px 12px #b282ef17;
}
#lab .reading-translation-label {
  display: inline-grid; gap: 5px; color: white;
  font: 700 1.15rem/1.25 "DM Sans",system-ui,sans-serif; letter-spacing: -.025em;
}
#lab .reading-translation-label::after {
  content: ""; width: 1.6em; height: 2px; background: linear-gradient(90deg,var(--accent),transparent);
}
#lab .reading-languages button:lang(bn) { font-family: "Noto Serif Bengali",serif; }
#lab .reading-languages button:lang(en) { font-family: "DM Sans",system-ui,sans-serif; }
#lab .reading-languages button:lang(hi) { font-family: "Noto Sans Devanagari","Nirmala UI",sans-serif; }
#lab .reading-languages { display: flex; flex-wrap: wrap; gap: 7px; }
#lab .reading-languages button {
  font: 600 15px/1.5 system-ui,"Nirmala UI",sans-serif;
  color: #173c3b; background: linear-gradient(135deg,#e3e5e6 0%,#d5e9e6 38%,#afd9d4 100%); border: 1px solid #b8dfda;
  border-radius: 22px; padding: 7px 14px; min-height: 44px;
}
#lab .reading-languages button:is(:hover,:focus-visible) { background: linear-gradient(135deg,#eceeef,#c6e9e3); color: #173c3b; outline: 2px solid #a9d9d3; outline-offset: 2px; }
#lab #room .chat-text { color: #efe7f2; line-height: 1.9; }
#lab #room .ai-row .chat-card.has-reading {
  color-scheme: light; color: #261d31; border-color: #c1a8d5;
  background: linear-gradient(125deg,#f5edfc,#e5d5f2);
}
#lab #room .has-reading .chat-text { color: #261d31; }
#lab #room .has-reading strong { color: #634c75; }
#lab #room .reading-work-title {
  color: #382043; margin: .3em 0 .75em; padding-bottom: .42em;
  border-bottom: 1px solid #bfa5cd;
  font: 700 clamp(1.35rem,3vw,2rem)/1.45 "Noto Serif Bengali",Georgia,serif;
  overflow-wrap: anywhere;
}
#lab .chat-text[lang=en] { font-family: Georgia,serif; }
#lab [lang=hi] { font-family: "Noto Serif Devanagari","Nirmala UI",Mangal,serif; }
#lab .chat-row.ai-row { container-type: inline-size; }
#lab .ghost-dock { z-index: 2; pointer-events: none; }
#lab #room .ai-row:has(.has-reading) .ghost-dock { z-index: 0; position: relative; }
#lab #room .ai-row .chat-card.has-reading { position: relative; z-index: 1; }
#lab .flight-layer {
  position: fixed; inset: 0 auto auto 0; padding: 0; margin: 0; border: 0;
  background: transparent; overflow: visible; pointer-events: none;
  offset-anchor: 50% 43%; offset-rotate: 0deg;
}
#lab .flight-layer.close-look .vut-face {
  animation: close-look-shake 1150ms ease-in-out both;
}
@keyframes close-look-shake {
  0%,48%,83%,100% { transform: rotate(0deg); }
  56%,72% { transform: translateX(-2px) rotate(-11deg); }
  64%,78% { transform: translateX(2px) rotate(9deg); }
}
#lab .flight-layer::backdrop { background: transparent; pointer-events: none; }
#lab .flight-layer .ghost-float { animation: none; }
#lab .flight-layer .vut-fangs { opacity: 1; transform-box: fill-box; transform-origin: center; }
@media (max-width: 600px) {
  #lab .chat-row.ai-row { grid-template-columns: clamp(42px,12vw,58px) minmax(0,1fr); gap: 6px; }
  #lab .reading-translation { display: grid; grid-template-columns: minmax(0,1fr); gap: 9px; padding: clamp(5px,2vw,12px); }
  #lab .reading-languages { display: flex; flex-wrap: nowrap; gap: clamp(2px,.8vw,6px); }
  #lab .reading-languages button { flex: 1 1 auto; min-width: 0; white-space: nowrap; padding-inline: clamp(1px,.8vw,6px); font-size: clamp(12px,3.3vw,15px); }
  #lab .ghost-dock { justify-content: flex-start; }
}
@media (prefers-reduced-motion: reduce) {
  #lab .ghost-dock :is(.ghost-traveler,.ghost-float,.vut-face,.plane-b) { animation: none; }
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
const englishSourcePages=new Set(['/the-works-of-ashis-saha/down-by-ashis-saha/']);
const englishSource=englishSourcePages.has(source?.split('#')[0]);
const explanationOnly=source?.startsWith('/giga-translation/')===true;
const translationBlock=document.createElement('div');translationBlock.className='reading-translation';
const translationLabel=document.createElement('span');translationLabel.className='reading-translation-label';translationLabel.textContent='Translate in';
const languages=document.createElement('div');languages.className='reading-languages';
for(const [mode,caption,lang] of [englishSource?['translate-bn','বাংলা','bn']:['translate','English','en'],['translate-hi','हिन्दी','hi']]){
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
const flightLayer=document.createElement('div');
flightLayer.className='flight-layer';
flightLayer.setAttribute('popover','manual');
dock.append(flightLayer);
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let flight=null;
let bite=null;
let expression=0;
let previousActivity;
let completedTour=false;
function land(){
  flight?.cancel();flight=null;
  bite?.cancel();bite=null;
  flightLayer.classList.remove('close-look');
  ghost.style.removeProperty('clip-path');
  if(ghost.parentNode===flightLayer)dock.prepend(ghost);
  if(flightLayer.matches(':popover-open'))flightLayer.hidePopover();
}
async function swoop(){
  if(document.hidden||reducedMotion.matches||flight)return;
  if(card.classList.contains('has-reading')){
    const home=ghost.getBoundingClientRect(),edge=card.getBoundingClientRect();
    if(home.bottom<0||home.top>=innerHeight||!home.width)return;
    const shift=Math.max(0,edge.left-home.left-home.width*.25);
    const hide=Math.max(shift,edge.left-home.left+home.width*.12);
    ghost.dataset.mood='happy';
    bite=ghost.animate([
      {transform:'translateX(0)'},
      {offset:.25,transform:'translateX('+hide+'px)'},
      {offset:.45,transform:'translateX('+shift+'px) rotate(-8deg)'},
      {offset:.65,transform:'translateX('+shift+'px) rotate(-8deg)'},
      {offset:.8,transform:'translateX('+hide+'px)'},
      {transform:'translateX(0)'}
    ],{duration:2400,easing:'ease-in-out'});
    try{await bite.finished}catch(e){if(e.name!=='AbortError')throw e}finally{land()}
    return;
  }
  const home=ghost.getBoundingClientRect();
  if(home.bottom<0||home.top>=innerHeight||!home.width)return;
  const dockStart=dock.getBoundingClientRect();
  const origin=[home.left+home.width*.5,home.top+home.height*.43];
  let current=origin;
  const w=innerWidth,h=innerHeight;
  const targets={
    upperRight:[w*.91,h*.13],upperLeft:[w*.13,h*.12],
    lowerRight:[w*.88,h*.82],lowerMiddle:[w*.50,h*.82],
    middle:[w*.55,h*.4]
  };
  async function travel(end,control,duration,scale=1){
    flight?.cancel();
    flightLayer.style.offsetPath='path("M '+current.join(' ')+' Q '+control.join(' ')+' '+end.join(' ')+'")';
    flight=flightLayer.animate([{offsetDistance:'0%',scale:1},{offsetDistance:'100%',scale}],{duration,fill:'forwards',easing:'ease-in-out'});
    await flight.finished;
    current=end;
  }
  flightLayer.append(ghost);
  flightLayer.showPopover();
  try{
    const count=4+Math.floor(Math.random()*2);
    for(let step=0;step<count;step++){
      const routes=Object.keys(targets);
      if(!choices.hidden)routes.push('bite');
      if(card.classList.contains('has-reading'))return;
      const available=routes.filter(route=>route!==previousActivity);
      const route=available[Math.floor(Math.random()*available.length)];
      previousActivity=route;
      ghost.dataset.mood=['surprised','angry','happy'][expression++%3];
      let end=targets[route];
      let panel;
      if(route==='bite'||route==='peek'){
        panel=route==='peek'?card:choices.children[Math.floor(Math.random()*choices.children.length)];
        const edge=panel.getBoundingClientRect();
        end=route==='bite'?[edge.left+2,edge.top+7]:[edge.right-home.width*.55,edge.top-home.height*.1];
      }
      const curve=[current[0]+(end[0]-current[0])*.65,
        Math.max(8,Math.min(h-8,(current[1]+end[1])/2+(step%2?1:-1)*h*.28))];
      await travel(end,curve,380+Math.random()*170);
      if(route==='middle'||route==='peek'||route==='bite'){
        const close=route==='middle',peek=route==='peek';
        if(close)flightLayer.classList.add('close-look');
        if(peek)ghost.style.clipPath='inset(14% 0 48% 0)';
        if(route==='bite'){
          panel.animate([{transform:'translateX(0)'},{transform:'translateX(3px)'},{transform:'translateX(0)'}],{duration:160,iterations:2});
        }
        const target=route==='bite'?ghost.querySelector('.vut-fangs'):ghost;
        const frames=close?[{scale:1},{offset:.3,scale:2.4},{offset:.8,scale:2.4},{scale:1}]:
          peek?[{opacity:0},{offset:.25,opacity:1},{offset:.8,opacity:1},{opacity:0}]:
          [{transform:'scaleY(.4)'},{transform:'scaleY(1.25)'},{transform:'scaleY(.4)'}];
        bite=target.animate(frames,{duration:close?1150:peek?600:320});
        await bite.finished;
        flightLayer.classList.remove('close-look');
        ghost.style.removeProperty('clip-path');
      }
    }
    const dockRect=dock.getBoundingClientRect();
    const end=[origin[0]+dockRect.left-dockStart.left,origin[1]+dockRect.top-dockStart.top];
    await travel(end,[end[0],Math.min(current[1],end[1])-home.height*.55],540);
    completedTour=true;
  }catch(error){if(error.name!=='AbortError')throw error;}
  finally{land();}
}
if(typeof flightLayer.showPopover==='function'&&CSS.supports('offset-path','path("M 0 0 L 2 2")')){
  let timer,version=0;
  function schedule(){
    clearTimeout(timer);
    const token=++version;
    if(document.hidden||reducedMotion.matches)return;
    timer=setTimeout(async()=>{
      try{await swoop();}finally{if(token===version)schedule();}
    },card.classList.contains('has-reading')?22000:completedTour?12000:10000+Math.random()*2000);
  }
  document.addEventListener('visibilitychange',()=>{land();schedule();});
  window.addEventListener('pagehide',()=>{version++;clearTimeout(timer);land();});
  window.addEventListener('pageshow',schedule);
  reducedMotion.addEventListener('change',()=>{land();schedule();});
  schedule();
}
function showReading(data){
 const body=data.reply.trim();
 const title=typeof data.title==='string'?data.title.trim():'';
 land();
 card.classList.add('has-reading');
 result.replaceChildren();
 if(title){
  const heading=document.createElement('h2');
  heading.className='reading-work-title';
  heading.lang=/[\u0980-\u09ff]/u.test(title)?'bn':'';
  heading.textContent=title;
  result.append(heading);
 }
 const lines=body.split(/\r?\n/);
 if(lines[0].trim()===title)lines.shift();
 result.append(document.createTextNode(lines.join('\n').trimStart()));
}
function reset(){card.classList.remove('has-reading');label.textContent=messages.bn.name;label.lang='bn';controller?.abort();controller=null;result.textContent='';result.hidden=true;result.removeAttribute('lang');choices.hidden=false;ghost.classList.remove('thinking')}
async function fetchReading(mode,signal,lang){
 const retryText={bn:'উত্তর পেতে দেরি হচ্ছে। আবার চেষ্টা চলছে…',hi:'उत्तर आने में देर हो रही है। फिर कोशिश जारी है…',en:'The reading is taking longer. Trying again…'};
 const options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,mode}),cache:'no-store',signal};
 for(let attempt=0;attempt<2;attempt++){
  let response;
  try{response=await fetch('/api/reading-lab/',options);}
  catch(error){if(signal.aborted||attempt)throw error;}
  if(response?.ok){
   const data=await response.json();
   if(typeof data.reply==='string'&&data.reply.trim())return data;
   throw Error('Empty reading');
  }
  if(attempt||(response&&![408,429,500,502,503,504].includes(response.status)))throw Error('Unavailable');
  result.textContent=retryText[lang];
  const seconds=Number(response?.headers.get('Retry-After'))||2;
  await new Promise(resolve=>setTimeout(resolve,1000*Math.min(60,Math.max(1,seconds))));
  signal.throwIfAborted();
 }
}
async function request(mode){
 if(controller||(explanationOnly&&['translate','translate-hi','translate-bn'].includes(mode)))return;const lang=['translate','analyze-en'].includes(mode)?'en':['translate-hi','analyze-hi'].includes(mode)?'hi':'bn',copy=messages[lang];const c=new AbortController();controller=c;choices.hidden=true;result.hidden=false;label.lang=lang;label.textContent=copy.name;result.lang=lang;result.textContent=copy.loading;ghost.classList.add('thinking');const timeout=setTimeout(()=>c.abort(),300000);
 try{const data=await fetchReading(mode,c.signal,lang);if(controller!==c)return;result.lang=lang;showReading(data)}
 catch(e){if(controller!==c)return;reset();result.hidden=false;result.lang=lang;result.textContent=lang==='hi'?'उत्तर उपलब्ध नहीं है। कृपया फिर से प्रयास करें।':lang==='en'?'The reading is temporarily unavailable. Please try again.':'এই মুহূর্তে পাঠটি পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।'}
 finally{clearTimeout(timeout);if(controller===c){controller=null;ghost.classList.remove('thinking')}}
}
if(!source||!/^\/(?:[a-z0-9-]+\/)*(?:#giga-(?:work|poem|read)=[a-zA-Z0-9_-]+)?$/.test(source)||source.length>300){choices.hidden=true;result.hidden=false;result.textContent='লেখাটি পাওয়া গেল না।'}
window.addEventListener('pagehide',reset);window.addEventListener('pageshow',e=>{if(e.persisted)reset()});
})();