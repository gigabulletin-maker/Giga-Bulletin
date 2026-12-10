(()=>{'use strict';
const $=id=>document.getElementById(id),key='giga-open-lab-solo-v1',reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let name='',history=[],busy=false,flight,chewTimer,waitTimer,expires=0;const ttl=7*86400000,storeKey='giga-open-lab-names-v2';let records=Object.create(null);
let recordId='';let syncingDeletes=false;async function syncDeletes(){if(syncingDeletes||busy||$('room').hidden)return;const current=name;const ids=[...new Set(history.map(m=>m.chatRecordId).filter(Boolean))];if(!ids.length)return;syncingDeletes=true;try{const r=await fetch('/api/lab-record/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'deletion-status',ids})});if(!r.ok)return;const d=await r.json();if(name!==current||busy||$('room').hidden)return;const removed=new Set(d.deleted||[]);const next=history.filter(m=>!removed.has(m.chatRecordId));if(next.length!==history.length){history=next;save();render();}}catch{}finally{syncingDeletes=false;}}setInterval(syncDeletes,15000);window.addEventListener('focus',syncDeletes);function recordLab(text,reply){if(!$('admin-consent').checked||!recordId||$('room').hidden)return;fetch('/api/lab-record/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({consent:true,id:recordId,name,text,reply})}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);}).catch(e=>{console.warn('Optional Lab recording failed',e.message);status('প্রশাসনিক রেকর্ড সংরক্ষণ করা যাচ্ছে না।');});}setInterval(()=>{if(!document.hidden)recordLab()},60000);
const ghost=$('ghost-template').content.firstElementChild.cloneNode(true);
const status=s=>$('status').textContent=s;
function moveGhost(dock,phase='idle'){
 if(!dock)return;
 const old=ghost.getBoundingClientRect();
 flight?.cancel();clearTimeout(chewTimer);document.querySelectorAll('#lab .devoured').forEach(n=>n.classList.remove('devoured'));
 ghost.classList.remove('eating','thinking','vanishing','tongue-out','act-spin','act-blast','act-pee','act-dance');
 dock.append(ghost);
 const next=ghost.getBoundingClientRect(),dx=old.left-next.left,dy=old.top-next.top;
 if(!reduced()&&old.width&&next.width&&Math.abs(dy)<innerHeight*1.5&&typeof ghost.animate==='function'){
  flight=ghost.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate(-7deg)'},{transform:'translate(0,0) rotate(0)'}],{duration:480,easing:'cubic-bezier(.2,.75,.25,1)'});
 }
 if(phase==='eat'){ghost.classList.add('eating');const card=dock.parentElement.querySelector('.chat-card');card?.classList.add('devoured');const letters=Array.from(card?.querySelector('.chat-text')?.textContent||'অক').filter(c=>/\p{L}/u.test(c));ghost.querySelectorAll('.ghost-crumbs i').forEach((n,i)=>n.textContent=letters[i%Math.max(1,letters.length)]||'◈');chewTimer=setTimeout(()=>{ghost.classList.remove('eating');card?.classList.remove('devoured');if(haunt&&!reduced()&&busy)ghost.classList.add('vanishing');},700);}
 if(phase==='think')ghost.classList.add('thinking');
}
function reveal(el){if(el)el.scrollIntoView({block:'nearest',behavior:reduced()?'auto':'smooth'});}
function visible(el){const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight;}
function purge(){const now=Date.now();for(const k of Object.keys(records))if(!records[k]||records[k].expires<=now)delete records[k];try{localStorage.setItem(storeKey,JSON.stringify(records));}catch{}}
function load(){try{const old=JSON.parse(localStorage.getItem(key)||'null');const data=JSON.parse(localStorage.getItem(storeKey)||'{}');for(const [k,v] of Object.entries(data))if(v&&Number.isFinite(v.expires)&&Array.isArray(v.history))records[k]=v;if(old&&typeof old.name==='string'&&Array.isArray(old.history)){const k=old.name.normalize('NFC');if(!records[k])records[k]={expires:Date.now()+ttl,history:old.history.slice(-100)};localStorage.removeItem(key);localStorage.setItem(storeKey,JSON.stringify(records));}name=localStorage.getItem(storeKey+'-name')||old?.name||'';$('username').value=name;purge();}catch{}}
function restore(next){purge();name=next.normalize('NFC');const v=records[name];expires=v?.expires||Date.now()+ttl;history=(v?.history||[]).filter(m=>m&&['user','model'].includes(m.role)&&typeof m.text==='string').slice(-100);}
function save(){try{purge();if(expires<=Date.now()){history=[];expires=Date.now()+ttl;}records[name]={expires,history:history.slice(-100)};localStorage.setItem(storeKey,JSON.stringify(records));localStorage.setItem(storeKey+'-name',name);return true;}catch{return false;}}
function expireActive(){purge();if(!busy&&expires&&expires<=Date.now()){history=[];expires=Date.now()+ttl;if(!$('room').hidden)render();}}
setInterval(expireActive,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)expireActive();});
const faces={pleasant:['M33 25 Q40 18 47 25','M60 24 Q67 17 75 24','M46 49 Q56 64 67 48 Q57 55 46 49 Z'],angry:['M33 20 L47 29','M60 29 L75 19','M47 58 Q56 44 66 57 L58 53 Z'],sad:['M33 28 L47 20','M60 20 L75 28','M47 58 Q56 44 66 58 Q56 52 47 58 Z'],thoughtful:['M33 25 Q40 22 47 24','M60 21 Q68 17 75 25','M48 52 Q57 48 64 53 L57 56 Z'],surprised:['M33 20 Q40 13 47 20','M60 20 Q68 13 75 20','M56 45 C69 45 69 63 56 63 C43 63 43 45 56 45 Z']};
faces.excited=faces.surprised;faces.normal=faces.thoughtful;faces.happy=faces.pleasant;
function mood(value){const m=Object.hasOwn(faces,value)?value:'thoughtful';$('lab').dataset.mood=m;ghost.dataset.mood=m;const b=ghost.querySelectorAll('.vut-brow');const eyes=ghost.querySelectorAll('.vut-eye');const angry=m==='angry';const cheerful=['happy','pleasant'].includes(m);eyes[0].setAttribute('d',angry?'M20 24 L46 38 L29 45 L22 37Z':cheerful?'M23 37 Q33 24 44 34 L40 38 Q32 30 23 37Z':'M23 32 L44 27 L40 39 L29 43 Z');eyes[1].setAttribute('d',angry?'M61 38 L91 24 L82 43 L70 46Z':cheerful?'M61 34 Q73 23 86 38 L80 39 Q71 30 61 34Z':'M61 28 L86 35 L74 44 L64 39 Z');b[0].setAttribute('d',faces[m][0]);b[1].setAttribute('d',faces[m][1]);ghost.querySelector('.vut-mouth').setAttribute('d',faces[m][2]);}
function link(el,label,url){try{const u=new URL(url,location.origin);if(u.protocol==='https:'&&['www.gigabulletin.in','gigabulletin.in'].includes(u.hostname)&&!u.username&&!u.password){const a=document.createElement('a');a.href=u.href;a.textContent=label;a.className='lab-source';el.append(a);return;}}catch{}el.append(document.createTextNode(label));}
function inline(el,text){const re=/(\[[^\]\n]+\]\(https:\/\/[^\s)]+\)|https:\/\/[^\s<>]+|\*\*[^*\n]+\*\*|`[^`\n]+`)/g;let last=0;for(const m of text.matchAll(re)){el.append(document.createTextNode(text.slice(last,m.index)));const md=m[0].match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);if(md||m[0].startsWith('https://')){const url=md?md[2]:m[0].replace(/[.,;।!?]+$/,'');link(el,md?md[1]:url,url);if(!md)el.append(document.createTextNode(m[0].slice(url.length)));last=m.index+m[0].length;continue;}const node=document.createElement(m[0].startsWith('**')?'b':'code');node.textContent=m[0].startsWith('**')?m[0].slice(2,-2):m[0].slice(1,-1);el.append(node);last=m.index+m[0].length;}el.append(document.createTextNode(text.slice(last)));}
function renderText(el,text,ai){
 if(!ai){el.textContent=text;return;}
 const lines=text.split('\n');let code=null;
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(line.startsWith('```')){if(code){code=null;}else{const pre=document.createElement('pre');code=document.createElement('code');pre.append(code);el.append(pre);}continue;}
  if(code){code.append(document.createTextNode(line+'\n'));continue;}
  const heading=line.match(/^#{1,4}\s+(.+)$/);
  if(heading){const h=document.createElement('span');h.className='chat-heading';inline(h,heading[1]);el.append(h);}
  else{inline(el,line.replace(/^[-*]\s+/,'• '));if(i<lines.length-1)el.append(document.createTextNode('\n'));}
 }
}
function appendMessage(m,greeting=false){
 const ai=m.role==='model',row=document.createElement('article'),dock=document.createElement('div'),card=document.createElement('div'),label=document.createElement('strong'),body=document.createElement('div');
 row.className='chat-row '+(ai?'ai-row':'user-row');if(greeting)row.dataset.greeting='true';row.dataset.mood=m.mood||$('lab').dataset.mood||'normal';row.dataset.tone=$('messages').children.length%4<2?'dark':'light';
 dock.className='ghost-dock';card.className='chat-card';label.textContent=ai?'গিগা ভূত':name;body.className='chat-text';renderText(body,m.text,ai);card.append(label,body);
 if(ai&&!greeting){const copy=document.createElement('button');copy.type='button';copy.className='copy-message';copy.textContent='কপি';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(m.text);copy.textContent='কপি হয়েছে';setTimeout(()=>copy.textContent='কপি',1600);}catch{status('কপি করা যায়নি। লেখাটি নির্বাচন করে কপি করো।');}});card.append(copy);}
 if(ai)row.append(dock,card);else row.append(card,dock);$('messages').append(row);return {row,dock};
}
let greetingTimers=[];
function cancelGreeting(){greetingTimers.forEach(clearTimeout);greetingTimers=[];}
function render(){
 cancelGreeting();
 ghost.remove();$('messages').replaceChildren();
 let last;
 if(!history.length){
  last=appendMessage({role:'model',text:'আমি ভূত। অদ্ভুত **কিম্ভূত। গিগা ভূত।**'},true);
  const add=text=>{if($('room').hidden||history.length||busy)return;const next=appendMessage({role:'model',text,mood:'happy'},true);moveGhost(next.dock);};
  greetingTimers.push(setTimeout(()=>add('**কী বলতে চাও কী?**'),1000),setTimeout(()=>add('বলো বলো, ক্ষ্যাপাচাঁদ!'),1500));
 }else for(const m of history)last=appendMessage(m);
 moveGhost(last?.dock||$('composer-dock'));mood(history.at(-1)?.mood||'pleasant');
}
let playful=true,actionTimer;const haunt=true;let hauntTimer,lastHaunt=0,hauntCount=0;
function surprise(force=false,action='none') {
 if(!playful||reduced()||document.hidden||$('room').hidden||Date.now()-lastHaunt<22000||(!force&&Math.random()>.38))return;
 lastHaunt=Date.now();ghost.classList.add('vanishing');
 hauntTimer=setTimeout(()=>{
 if(!playful||document.hidden||$('room').hidden||reduced()){ghost.classList.remove('vanishing');return;}
 const overlay=document.createElement('div');overlay.className='lab-haunt';overlay.setAttribute('aria-hidden','true');
 const positions=['left','right','top','composer','giant'];const position=action==='pee'?'giant':positions[hauntCount++%positions.length];overlay.dataset.position=position;
 const clone=ghost.cloneNode(true);clone.classList.remove('vanishing','eating','thinking','tongue-out','act-spin','act-blast','act-pee','act-dance');if(action==='pee')clone.classList.add('act-pee');
 clone.querySelectorAll('[id]').forEach(n=>{const old=n.id;n.id='haunt-'+old;clone.querySelectorAll('[fill]').forEach(p=>{if(p.getAttribute('fill')==='url(#'+old+')')p.setAttribute('fill','url(#haunt-'+old+')');});});
 overlay.append(clone);document.body.append(overlay);
 setTimeout(()=>{overlay.remove();ghost.classList.remove('vanishing');},position==='giant'?1900:1400);
 },380);
}
setInterval(()=>{if(!busy&&!$('room').hidden&&document.activeElement!==$('message'))surprise(true);},34000);
function perform(action){if(!playful||reduced()||document.hidden)return;clearTimeout(actionTimer);ghost.classList.remove('tongue-out','act-spin','act-blast','act-pee','act-dance','eating');const cls={lick:'tongue-out',spin:'act-spin',blast:'act-blast',pee:'act-pee',bite:'eating',dance:'act-dance'}[action];if(action==='haunt'){surprise(true);return;}if(!cls)return;if(action==='bite'){moveGhost($('composer-dock'));const box=$('composer');box.classList.remove('vut-bitten');void box.offsetWidth;box.classList.add('vut-bitten');setTimeout(()=>box.classList.remove('vut-bitten'),1800);}void ghost.offsetWidth;ghost.classList.add(cls);if(action==='pee'&&Math.random()<.35)surprise(true,'pee');actionTimer=setTimeout(()=>ghost.classList.remove(cls),1800);}
function enter(){playful=true; $('entry-area').hidden=true;$('room').hidden=false;$('identity').textContent=name;render();}
function setBusy(v){busy=v;$('composer').querySelector('button').disabled=v;$('clear').disabled=v;$('leave').disabled=v;$('message').readOnly=v;document.querySelectorAll('#lab [data-prompt]').forEach(b=>b.disabled=v);}
function translateError(code,message){
 const m=String(message||'');
 if(code===429)return 'গিগা ভূতের ব্যবহারের সীমা পূর্ণ হয়েছে। একটু পরে আবার চেষ্টা করো।';
 if(/key|project access|configured|model.*available|configuration/i.test(m))return 'গিগা ভূতের সংযোগ বা অনুমতিতে সমস্যা হচ্ছে। সাইটের প্রশাসককে জানাও।';
 if(code===422)return 'এই কথার উত্তর তৈরি করা গেল না। একটু অন্যভাবে বলো।';
 if(code===400||code===413)return 'বার্তাটি ছোট করে আবার পাঠাও।';
 return 'গিগা ভূতের সঙ্গে সংযোগে সমস্যা হচ্ছে। তোমার বার্তাটি রাখা হয়েছে, আবার পাঠাও।';
}
load();moveGhost($('entry-dock'));mood('pleasant');
$('entry').addEventListener('submit',e=>{e.preventDefault();const next=$('username').value.trim();if(next.length<2||next.length>32){status('নাম ২ থেকে ৩২ অক্ষরের মধ্যে রাখো।');return;}restore(next);enter();syncDeletes();recordId=crypto.randomUUID();recordLab();status(save()?'':'ব্রাউজারে সংরক্ষণ করা যাচ্ছে না।');});
$('clear').onclick=()=>{if(busy||!confirm('এই ব্রাউজারে সংরক্ষিত কথোপকথন মুছে নতুন করে শুরু করবে?'))return;history=[];render();status(save()?'':'কথোপকথন মুছে সংরক্ষণ করা যায়নি।');};
$('leave').onclick=()=>{if(busy)return;cancelGreeting();$('room').hidden=true;$('entry-area').hidden=false;moveGhost($('entry-dock'));$('username').focus();status('');};
$('composer').addEventListener('submit',async e=>{
 e.preventDefault();const text=$('message').value.trim();if(!text||busy||text.length>8000)return;
 cancelGreeting();expireActive();playful=false;clearTimeout(hauntTimer);clearTimeout(actionTimer);document.querySelectorAll('body>.lab-haunt').forEach(n=>n.remove());ghost.classList.remove('tongue-out','act-spin','act-blast','act-pee','act-dance');setBusy(true);status('');mood('thoughtful');
 const context=history.slice(-10).map(m=>({role:m.role,text:m.text.slice(0,4000)}));
 const sent=appendMessage({role:'user',text});moveGhost(sent.dock);$('message').value='';reveal(sent.row);
 waitTimer=setTimeout(()=>{if(!busy)return;$('waiting').hidden=false;moveGhost($('waiting-dock'),'think');if(visible(sent.row))reveal($('waiting'));},850);
 try{
  const r=await fetch('/api/lab-solo/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,context,recording:$('admin-consent').checked&&recordId?{consent:true,id:recordId,name,syncDelete:true}:null}),signal:AbortSignal.timeout(85000)});
  const data=await r.json().catch(()=>null);
  if(!r.ok||typeof data?.reply!=='string'||!data.reply.trim())throw new Error(translateError(r.status,data?.error));
  clearTimeout(waitTimer);
  const follow=visible(sent.row)||(!$('waiting').hidden&&visible($('waiting')))||visible($('composer-area'));
  const reply=data.reply.slice(0,12000);
  if(expires<=Date.now()){history=[];expires=Date.now()+ttl;render();}mood(data.mood);history.push({role:'user',text,chatRecordId:data.chatRecordId},{role:'model',text:reply,mood:$('lab').dataset.mood,chatRecordId:data.chatRecordId});history=history.slice(-100);
  const received=appendMessage({role:'model',text:reply,mood:$('lab').dataset.mood});
  moveGhost(received.dock);$('waiting').hidden=true;
  while($('messages').children.length>101)$('messages').firstElementChild.remove();
  status(save()?'':'উত্তর এসেছে, কিন্তু ব্রাউজারে সংরক্ষণ করা যাচ্ছে না।');
  if(follow)reveal(received.row);playful=data.mode==='chat';if(playful){const action=data.mood==='angry'?'blast':data.action&&data.action!=='none'?data.action:['happy','excited'].includes(data.mood)&&Math.random()<.55?'dance':Math.random()<.3?'spin':Math.random()<.35?'lick':'none';perform(action);if(action==='none')surprise();}
 }catch(err){
  clearTimeout(waitTimer);mood('sad');moveGhost($('composer-dock'));$('waiting').hidden=true;sent.row.remove();$('message').value=text;
  status(err.name==='TimeoutError'?'উত্তর আসতে দেরি হচ্ছে। আবার পাঠাও।':/[\u0980-\u09ff]/.test(err.message)?err.message:'সংযোগে সমস্যা হচ্ছে। বার্তাটি আবার পাঠাও।');
  reveal($('composer-area'));
 }finally{setBusy(false);}
});
$('message').addEventListener('focus',()=>{if(!busy)moveGhost($('composer-dock'));});
$('message').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&!e.isComposing){e.preventDefault();$('composer').requestSubmit();}});
document.querySelectorAll('#lab [data-prompt]').forEach(b=>b.addEventListener('click',()=>{if(busy)return;$('message').value=b.dataset.prompt;$('message').focus();}));
window.visualViewport?.addEventListener('resize',()=>{if(document.activeElement===$('message'))$('composer').scrollIntoView({block:'nearest'});});
})();