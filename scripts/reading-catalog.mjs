// Build-time literary catalog. No page scripts are executed except isolated literal data.
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const voids=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const blocks=new Set('article section main div p pre h1 h2 h3 h4 h5 h6 li blockquote figure figcaption tr td'.split(' '));
const omitted=new Set('script style nav footer header button select input svg figure img video audio iframe canvas noscript'.split(' '));
const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…',bull:'•',zwnj:'\u200c',zwj:'\u200d'};
function decode(s){return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi,(m,k)=>{if(k[0]==='#'){const n=k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1));return n>0&&n<=0x10ffff?String.fromCodePoint(n):m}return entities[k]??m})}
function parse(source){
 const root={tag:'root',attrs:{},children:[]},stack=[root];
 const token=/<(?:!--[\s\S]*?-->|![^>]*|\/?[a-z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>)|[^<]+|</gi;let m;
 while((m=token.exec(source))){
  const raw=m[0],parent=stack.at(-1);
  if(/^<!/.test(raw))continue;
  const close=raw.match(/^<\/([\w:-]+)/);
  if(close){const at=stack.findLastIndex(n=>n.tag===close[1].toLowerCase());if(at>0)stack.length=at;continue}
  const open=raw.match(/^<([\w:-]+)/);
  if(!open){parent.children.push(decode(raw));continue}
  const tag=open[1].toLowerCase(),attrs={};
  for(const a of raw.slice(open[0].length,-1).matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))attrs[a[1].toLowerCase()]=decode(a[2]??a[3]??a[4]??'');
  const n={tag,attrs,children:[],start:m.index,end:token.lastIndex-1,parent};parent.children.push(n);
  if(tag==='script'||tag==='style'){
   const end=new RegExp('</'+tag+'\\s*>','ig');end.lastIndex=token.lastIndex;const e=end.exec(source);
   n.raw=source.slice(token.lastIndex,e?.index??source.length);token.lastIndex=e?end.lastIndex:source.length;continue;
  }
  if(!voids.has(tag)&&!raw.endsWith('/>'))stack.push(n);
 }
 return root;
}
function nodes(n){return n.children.flatMap(c=>typeof c==='string'?[]:[c,...nodes(c)])}
function cls(n,c){return (n.attrs.class||'').split(/\s+/).includes(c)}
function match(n,s){return s.split(',').some(sel=>{const m=sel.trim().match(/^([a-z0-9-]+)?((?:\.[\w-]+)*)(?:#([\w-]+))?$/i);return m&&(!m[1]||m[1]===n.tag)&&(!m[3]||m[3]===n.attrs.id)&&m[2].split('.').filter(Boolean).every(c=>cls(n,c))})}
function text(n,{skipHeading=false}={}){
 function walk(x){if(typeof x==='string')return x;if(omitted.has(x.tag)||x.attrs['aria-hidden']==='true'||Object.hasOwn(x.attrs,'hidden')||/^(?:none|true)$/.test(x.attrs['data-reading-ignore']||'')||['bio','poet-bio','bio-wrap','contribute','popup-overlay','popup-box','end-mark','poem-panel-close','margin-line'].some(c=>cls(x,c)))return '';
  if(skipHeading&&/^h[1-6]$/.test(x.tag))return '';
  if(x.tag==='br')return '\n';
  const val=x.children.map(walk).join('');
  return blocks.has(x.tag)||cls(x,'l')?'\n'+val+'\n':val;
 }
 return walk(n).replace(/\r/g,'').replace(/[\t ]+\n/g,'\n').replace(/\n[\t ]+/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
}
const collectionSelectors={
 'poetry-of-alejandra-pizarnik':'section.p',
 'poetry-of-arthur-rimbaud':'article.poem-card',
 'poetry-of-charles-bukowski':'article.p',
 'poetry-of-friedrich-nietzsche':'section.poem',
 'poetry-of-gagan-gill':'article.p',
 'poetry-of-hanshan':'section.house',
 'poetry-of-heberto-padilla':'article.sheet',
 'poetry-of-lawrence-ferlinghetti':'article.sheet',
 'poetry-of-leonard-cohen':'article.poem',
 'poetry-of-melih-cevdet-anday':'article.p',
 'poetry-of-oktay-rifat':'article.poem-card',
 'poetry-of-ono-no-komachi':'article.poem',
 'poetry-of-rainer-maria-rilke':'article.poem',
 'poetry-of-steven-seidenberg':'section.poem-section',
 'poetry-of-vladimir-mayakovsky':'section.verse',
 'poetry-of-wanda-coleman':'section.p',
 'poetry-of-wendy-guerra':'article.poem',
 'poetry-of-willie-perdomo':'article.w',
 'ashis-saha-poetry-series-jrm':'article.poem',
 'debaprasad-bandyopadhyay-poetry-jrm':'article.verse',
 'debkumar-das-poetry-series-jrm':'section.poem-box',
 'jaya-basak-poetry-series-jrm':'section.poem-sec',
 'jayanta-das-poetry-series-jrm':'section.house',
 'pratyush-banerjee-poetry-series-jrm':'article.letter',
 'rana-roychowdhury-poetries-jrm':'section#p1,section#p2,section#p3,section#p4',
 'sabyasachi-roy-poetry-series-jrm':'section.sec',
 'samiran-ghosh-poetry-series-jrm':'div.poem',
 'tapas-kumar-dey-poetry-series-jrm':'article.card',
 'yea-sin-poetry-series-jrm':'section.poem-block',
 'down-by-ashis-saha':'section.verse',
 'amra-obossoi-noi-tinjon-dakabuko-drissoman-ekta-gorte-ashis-saha':'article.poem',
 'milan-kundera-the-book-of-laughter-and-forgetting-bengali-translation':'div.part',
 'subhadip-maitra-flash-fiction-ppn':'article.story'
};
const dynamic={
 'poetry-of-bob-kaufman':{array:'poemsData',title:'title',body:'poetry',selector:'.panel-card',visible:'.poem-node.is-open .panel-card'},
 'poetry-of-robert-desnos':{array:'poemsData',title:'title',body:'stanzas',selector:'#poemsContainer article.poem'},
 'poetry-of-paul-celan':{array:'poems',title:'title',body:'text',selector:'.num-wrap .poem-panel',visible:'.num-wrap .poem-panel.open'},
 'poetry-of-orhan-veli':{selector:'#poems article.poem',raw:true},
 'poetry-of-shimon-adaf':{array:'poems',selector:'#rd.on #rt .in',shimon:true}
};
const popupPaths=new Set(['/giga-flow/','/pab-giga/','/ppn-giga/','/the-works-of-ashis-saha/']);
const excluded=/\b(?:painting[s]?|photograph(?:y|s|er)?|comics?|film\d*|canvas|gallery|pdf)\b/i;
const writingSlug=/(?:^|[-/])(?:poetry|poetries|poem[s]?|story|stories|article[s]?|essay[s]?|prose|drama|fiction|writings?|literature|novel|haiku|letter[s]?|manifesto|manual)(?:[-/]|$)/i;
const legacy=new Set(['rounik-ray-pab','sayak-ray-pab','soumalya-chatterjee-pab','surjabha-biswas-pab','down-by-ashis-saha','amra-obossoi-noi-tinjon-dakabuko-drissoman-ekta-gorte-ashis-saha']);
function literalArray(source,name){
 const m=new RegExp('\\b(?:const|let|var)\\s+'+name+'\\s*=\\s*\\[').exec(source);if(!m)throw Error('Missing array '+name);
 const start=m.index+m[0].length-1;let level=0,q='',escape=false,lineComment=false,blockComment=false;
 for(let i=start;i<source.length;i++){const c=source[i],next=source[i+1];
  if(lineComment){if(c==='\n')lineComment=false;continue}if(blockComment){if(c==='*'&&next==='/'){blockComment=false;i++}continue}
  if(q){if(escape)escape=false;else if(c==='\\')escape=true;else if(c===q)q='';continue}
  if(c==='/'&&next==='/'){lineComment=true;i++;continue}if(c==='/'&&next==='*'){blockComment=true;i++;continue}
  if(c==='"'||c==="'"||c==='`'){q=c;continue}
  if(c==='[')level++;if(c===']'&&--level===0)return runInNewContext('('+source.slice(start,i+1)+')',Object.create(null),{timeout:100,contextCodeGeneration:{strings:false,wasm:false}});
 }
 throw Error('Unterminated literal array '+name);
}
const cleanTitle=s=>s.trim().replace(/\s+/g,' ').slice(0,220);
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const id=(title,body)=>createHash('sha256').update(title+'\n'+body).digest('hex').slice(0,16);
function safeJson(value){return JSON.stringify(value).replace(/</g,'\\u003c')}
function addScript(html,config){
 // Replace the original single-page opt-in, preserving its placement and timing.
 html=html.replace(/<script\b[^>]*\bsrc=["']\/assets\/reading-launcher\.js(?:\?[^"']*)?["'][^>]*>\s*<\/script>/gi,'');
 const tag='<script type="application/json" id="giga-reading-config">'+safeJson(config)+'</script>\n<script src="/assets/reading-launcher.js?v=5" defer></script>\n';
 return html.replace(/<\/body\s*>/i,tag+'$&');
}
function heading(n){const all=nodes(n);const h=all.find(x=>/^h[1-6]$/.test(x.tag)&&text(x))||all.find(x=>['ptitle','poem-title','title','ttl','pt','hd'].some(c=>cls(x,c))&&text(x));return h?cleanTitle(text(h)):''}
function row(url,title,body,author='',kind='poem'){return {url,title:cleanTitle(title),author:cleanTitle(author),text:body.trim(),kind}}
export async function readingPage(source,path,route,root){
 if(popupPaths.has(route))return {html:addScript(source,{mode:'popup'}),rows:[]};
 if(['/giga-open-lab/','/giga-poetry-ground/','/giga-translation/','/giga-journal/','/giga-bulletin/','/magazine-and-books/','/contact-us/','/feedback-for-giga/','/contribute-to-giga/','/privacy-policy/','/cookie-policy/','/faq/'].includes(route)||excluded.test(route))return {html:source,rows:[]};
 const doc=parse(source),all=nodes(doc),body=all.find(n=>n.tag==='body'),main=all.find(n=>n.tag==='main')||body;
 if(!body)return {html:source,rows:[]};
 const slug=route.split('/').filter(Boolean).at(-1)||'',pageTitle=cleanTitle(text(all.find(n=>n.tag==='title')||{tag:'title',attrs:{},children:[slug]}));
 const meta=all.find(n=>n.tag==='meta'&&n.attrs.name==='giga-content-type')?.attrs.content||'';
 const explicit=all.filter(n=>Object.hasOwn(n.attrs,'data-giga-writing'));
 if(/^(?:visual|painting|photography|film|gallery)$/i.test(meta))return {html:source,rows:[]};
 const titleParts=pageTitle.split(/\s*[|—–]\s*/);
 const author=slug==='down-by-ashis-saha'?'Ashis Saha':slug.startsWith('milan-kundera-')?'মিলান কুন্দেরা':slug==='poetry-of-vladimir-mayakovsky'?'ভ্লাদিমির মায়াকোভস্কি':slug==='story-of-chuck-palahniuk'?'চাক পালানিউক':slug==='poetry-of-paul-celan'?'পল সেলিন':route.startsWith('/giga-translation/')?titleParts[0]:(titleParts[1]&&!/giga|গিগা/i.test(titleParts[1])?titleParts[1]:all.find(n=>n.tag==='meta'&&n.attrs.name==='author')?.attrs.content||'');
 // Dynamic existing collections: the catalog is derived from the same data that the readers render.
 if(dynamic[slug]){
  const spec=dynamic[slug];let entries=[];
  if(spec.raw){
   const raw=source.match(/<script\b[^>]*\bid=["']raw["'][^>]*>([\s\S]*?)<\/script>/i)?.[1]||'';
   let current=null;for(const line of raw.replace(/\r/g,'').replace(/\\n/g,'\n').split('\n')){const m=line.match(/^\[([০-৯]+)\]\s*(.*)$/);if(m){current={title:m[2].trim(),lines:[]};entries.push(current)}else if(current)current.lines.push(line)}
   entries=entries.map(e=>{while(e.lines.length&&!e.lines[0].trim())e.lines.shift();return {title:e.title||e.lines.shift()||'',body:e.lines.join('\n').trim()}});
  }else{
   const script=await readFile(join(root,dirname(path),'script.js'),'utf8'),data=literalArray(script,spec.array);
   if(spec.shimon){
    const parts=data[1].x.split(/^##/m).filter(s=>s.trim()).map(s=>{const n=s.indexOf('\n');return {title:s.slice(0,n).trim(),body:s.slice(n+1).trim()}});
    const a='পৃথিবীর সঙ্গে দেখা করেছিলাম',b='কেউ একজন অন্য কারও সম্বন্ধে লিখছে',x=data[2].x,i=x.indexOf(a+'\n'),j=x.indexOf(b+'\n');if(i<0||j<0)throw Error('Shimon reader sections changed');
    entries=[{title:data[0].t,body:data[0].x},...parts,{title:data[2].t,body:x.slice(0,i).trim()},{title:a,body:x.slice(i+a.length,j).trim()},{title:b,body:x.slice(j+b.length).trim()}];
   }else entries=data.map(e=>({title:e[spec.title]||'',body:spec.body==='stanzas'?e.stanzas.map(s=>s.join('\n')).join('\n\n'):e[spec.body]}));
  }
  const rows=entries.map((e,i)=>row(route+'#giga-read=d-'+(i+1),e.title||'কবিতা '+bn(i+1),e.body,author));
  if(!rows.length||rows.some(r=>!r.text))throw Error('Empty dynamic writing: '+route);
  return {html:addScript(source,{mode:'dynamic',selector:spec.selector,visible:spec.visible||'',byTitle:!!spec.shimon,items:rows.map(r=>({id:r.url.split('#')[1],title:r.title}))}),rows};
 }
 const isLiterary=explicit.length||/^(?:poetry|story|article|essay|prose|drama|fiction|literary|writing|novel)$/i.test(meta)||collectionSelectors[slug]||legacy.has(slug)||writingSlug.test(route);
 // Homepage manifesto is the only actual published text on the otherwise non-reading homepage.
 const home=route==='/'?all.filter(n=>cls(n,'manifesto')):[];
 if(!isLiterary&&!home.length){
  // Future semantic article pages in a journal/translation collection, not navigation indexes.
  const candidate=all.filter(n=>n.tag==='article'&&text(n).length>90);
  if(!/^\/(?:[\w-]+\/)[\w-]+\/$/.test(route)||(!candidate.length&&!(main!==body&&text(main).length>400)))return {html:source,rows:[]};
  if(!/journal|translation/.test(route))return {html:source,rows:[]};
 }
 let units=explicit.length?explicit:home.length?home:collectionSelectors[slug]?nodes(main).filter(n=>match(n,collectionSelectors[slug])&&!cls(n,'bio')):[];
 const multi=/(?:poetr|poem|haiku)/.test(slug);
 if(!units.length&&multi&&slug!=='agnibha-bhattacharjee-poetry-jrm'){
  units=nodes(main).filter(n=>n.tag==='article'&&text(n).length>=10&&!cls(n,'bio'));
  if(!units.length)units=nodes(main).filter(n=>n.tag==='section'&&text(n).length>=20&&!cls(n,'bio')&&!cls(n,'contribute'));
 }
 if(!units.length){const articles=nodes(main).filter(n=>n.tag==='article'&&text(n).length>90&&!cls(n,'bio'));if(articles.length>1)units=articles;else units=[main]}
 const single=units.length===1&&!home.length,rows=[],inserts=[],used=new Set();
 for(const [i,n] of units.entries()){
  let title=n.attrs['data-giga-title']||(single&&n===main?pageTitle:home.length?'গিগা বুলেটিন — ইশতেহার':heading(n)||'কবিতা '+bn(i+1));
  if(/^[০-৯0-9.()\s]+$/.test(title))title=pageTitle.split(/\s*[|—–]\s*/)[0]+' — কবিতা '+title;
  if(slug.startsWith('milan-kundera-'))title='মিলান কুন্দেরা — পর্ব '+bn(i+1);
  let content=text(n);if(!content||content.length<8)continue;
  if(slug==='agnibha-bhattacharjee-poetry-jrm'){title='অ্যাসাইলামের আলো';content=nodes(n).filter(x=>x.tag==='p'&&cls(x,'poem')).map((x,i)=>(i+1)+'.\n'+text(x)).join('\n\n');if(!content)throw Error('Original poem extraction failed')}
  const key=single?route:route+'#giga-read='+id(title,content);
  if(used.has(key))throw Error('Duplicate literary selection: '+key);used.add(key);
  rows.push(row(key,title,content,n.attrs['data-giga-author']||author,multi||slug==='down-by-ashis-saha'||slug.startsWith('amra-obossoi')?'poem':'writing'));
  inserts.push([n.end,' data-giga-read="'+(single?'page':key.split('#')[1])+'"']);
 }
 if(!rows.length)return {html:source,rows:[]};
 let html=source;for(const [at,tag] of inserts.sort((a,b)=>b[0]-a[0]))html=html.slice(0,at)+tag+html.slice(at);
 return {html:addScript(html,{mode:'static',single,onlyVisible:!!home.length}),rows};
}
