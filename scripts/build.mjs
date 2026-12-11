import { journalRows, ashisRows, flowKey } from './popup-search.mjs';
import { readingPage } from './reading-catalog.mjs';
import { readdir, mkdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { join, relative, dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const domain = 'https://www.gigabulletin.in';
const out = join(root, 'dist');

// Analytics is generated into production HTML without changing page source or design.
const measurementId = 'G-5HRVK1V6F3';
const analyticsTag = `
<script data-giga-analytics>
(function(){
  if(location.hostname !== 'www.gigabulletin.in') return;
  const key='giga-analytics-consent', id='${measurementId}';
  const blocked=navigator.globalPrivacyControl===true || navigator.doNotTrack==='1';
  let choice=null, loaded=false;
  try { choice=localStorage.getItem(key); } catch(e){}
  function start(){
    if(loaded || blocked || choice!=='granted') return;
    loaded=true;
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
    const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(tag);
  }
  function clearCookies(){
    document.cookie.split(';').forEach(function(c){
      const name=c.split('=')[0].trim();
      if(name==='_ga'||name.indexOf('_ga_')===0){
        ['', ';domain='+location.hostname, ';domain=.gigabulletin.in'].forEach(function(d){document.cookie=name+'=;Max-Age=0;path=/'+d+';Secure';});
      }
    });
  }
  function render(){
    const status=document.getElementById('giga-consent-status');
    if(status) status.textContent=blocked?'Analytics disabled by your browser privacy setting.':choice==='granted'?'Analytics accepted.':choice==='denied'?'Analytics rejected.':'Analytics disabled until you accept.';
    document.querySelectorAll('[data-giga-consent]').forEach(function(btn){btn.setAttribute('aria-pressed',String(btn.dataset.gigaConsent===choice));if(blocked&&btn.dataset.gigaConsent==='granted')btn.disabled=true;});
    const banner=document.getElementById('giga-cookie-notice');if(banner && (choice||blocked))banner.remove();
  }
  function choose(value){
    choice=value;try{localStorage.setItem(key,value);}catch(e){}
    if(value==='granted'&&!blocked){if(loaded){window['ga-disable-'+id]=false;gtag('consent','update',{analytics_storage:'granted'});}else start();}
    else {window['ga-disable-'+id]=true;if(loaded)gtag('consent','update',{analytics_storage:'denied'});clearCookies();}
    render();
  }
  if(blocked||choice!=='granted'){window['ga-disable-'+id]=true;clearCookies();}else start();
  function init(){
    if(!choice&&!blocked&&!document.getElementById('giga-consent-status')){
      const box=document.createElement('aside');box.id='giga-cookie-notice';box.setAttribute('aria-label','Cookie preferences');
      box.style.cssText='position:fixed;bottom:72px;left:12px;right:12px;max-width:440px;z-index:2147483000;background:#171717;color:#fff;border:1px solid #777;border-radius:10px;padding:14px;font:14px/1.5 system-ui,sans-serif;box-shadow:0 4px 18px #0004';
      box.innerHTML='<p style="margin:0 0 10px">Optional analytics help us understand readership. <a href="/cookie-policy/" style="color:#fff;text-decoration:underline">Cookie Policy</a></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-giga-consent="granted" style="padding:8px 12px;background:#fff;color:#111;border:1px solid #aaa;border-radius:5px;cursor:pointer">Accept Analytics Cookies</button><button type="button" data-giga-consent="denied" style="padding:8px 12px;background:#fff;color:#111;border:1px solid #aaa;border-radius:5px;cursor:pointer">Reject Analytics Cookies</button></div>';
      document.body.appendChild(box);
    }
    document.addEventListener('click',function(e){const btn=e.target.closest('[data-giga-consent]');if(btn)choose(btn.dataset.gigaConsent);});
    render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
</script>`;

const skip = new Set(['dist', 'scripts', 'api', 'node_modules', 'vercel.json', 'README.md', 'sitemap.xml', 'robots.txt', 'package.json', 'package-lock.json']);
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || (dir === root && skip.has(entry.name))) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile()) files.push(relative(root, path).split(sep).join('/'));
  }
}
await walk(root);
files.sort();
const fileSet = new Set(files);
const config = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const redirects = new Map((config.redirects ?? []).filter(x => !x.source.includes(':')).map(x => [x.source, x.destination]));
const pagePaths = files.filter(f => !f.startsWith('admin/') && (f === 'index.html' || f.endsWith('/index.html')));
const route = f => '/' + f.slice(0, -'index.html'.length).split('/').map(encodeURIComponent).join('/');
const routes = new Set(pagePaths.map(route));
function hasTarget(path) {
  const clean = decodeURIComponent(path).replace(/^\//, '');
  return fileSet.has(clean) || fileSet.has(clean.replace(/\/$/, '') + '/index.html') ||
    (!clean && fileSet.has('index.html')) || routes.has(path) || redirects.has(path) || redirects.has(path.replace(/\/$/, '') + '/');
}
const errors = [], warnings = [], searchIndex = [], labIndex = [];
for (const [from, to] of redirects) {
  if (!hasTarget(to) || redirects.has(to)) errors.push('Invalid redirect: ' + from + ' -> ' + to);
  if (routes.has(from)) errors.push('Redirect shadows a page: ' + from);
}
for (const p of pagePaths) {
  const source = await readFile(join(root, p), 'utf8');
  const url = domain + route(p);
  const head = source.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? '';
  const plain = value => value.replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|#160|#xA0);/gi,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
  const title = plain(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || route(p));
  const descriptionTag = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]).find(t=>/\bname=["']description["']/i.test(t)) || '';
  const description = plain(descriptionTag.match(/\bcontent=(["'])(.*?)\1/i)?.[2] || '');
  const body = source.replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi,'').replace(/<(script|style|nav|footer)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
  const headings = [...body.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map(m=>plain(m[1])).join(' ');
  searchIndex.push({url:route(p),title,description,headings,text:plain(body).slice(0,16000)});
  const rawText = [...source.matchAll(/<script\b[^>]*\b(?:type=["']text\/plain["']|id=["']raw["'])[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]).join('\n');
  labIndex.push({url:route(p),title,description,headings,text:plain(body)+'\n'+rawText});
  if (!head) errors.push(p + ': missing head');
  if (!/<title\b[^>]*>[^<]+<\/title>/i.test(head)) warnings.push(p + ': missing title');
  if (!/<meta\b[^>]*\bname=["']description["']/i.test(head)) warnings.push(p + ': missing description');
  if (!/<link\b[^>]*\brel=["']canonical["']/i.test(head)) warnings.push(p + ': missing canonical');
  for (const tag of source.matchAll(/<(?:a|img|script|link|video|audio|source|iframe|form)\b[^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\b(?:href|src|poster|action|data-src)\s*=\s*(["'])(.*?)\1/gi)) {
      const value = attr[2].replace(/&amp;/g, '&');
      if (!value || /^(?:#|mailto:|tel:|data:|blob:|javascript:)/i.test(value)) continue;
      try {
        const target = new URL(value, url);
        if (target.origin === domain || target.hostname === 'gigabulletin.in' || target.hostname === 'giga-bulletin.vercel.app') {
          if (!hasTarget(target.pathname)) errors.push(p + ': missing internal target ' + value);
        }
      } catch { warnings.push(p + ': invalid URL ' + value); }
    }
  }
}
for (const f of files.filter(f => f.endsWith('.js'))) {
  const checked = spawnSync(process.execPath, ['--check', join(root, f)], { encoding: 'utf8' });
  if (checked.status !== 0) errors.push(f + ': ' + (checked.stderr || checked.error?.message));
}
if (warnings.length) console.warn(warnings.join('\n'));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  [...routes].sort().map(r => '  <url><loc>' + domain + r.replace(/&/g, '&amp;') + '</loc></url>').join('\n') + '\n</urlset>\n';
const robots = 'User-agent: *\nAllow: /\n\nSitemap: ' + domain + '/sitemap.xml\n';
if (process.argv.includes('--sitemap-only')) {
  await writeFile(join(root, 'sitemap.xml'), xml);
  await writeFile(join(root, 'robots.txt'), robots);
} else {
  const readingRows=[];
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  for (const f of files) {
    const dest = join(out, f);
    await mkdir(dirname(dest), { recursive: true });
    if (f.startsWith('admin/')) { await copyFile(join(root,f),dest); } else if (f.endsWith('.html')) {
      const html = (await readFile(join(root, f), 'utf8')).replace(/<nav\b[^>]*\bid=["']gigaNavigation["'][^>]*>[\s\S]*?<\/nav>/gi, nav => {
        const anchor = slug => new RegExp('<a\\b[^>]*\\bhref=["\']/' + slug + '/["\'][^>]*>[\\s\\S]*?<\\/a>', 'i');
        const translation = nav.match(anchor('giga-translation'))?.[0];
        const flow = nav.match(anchor('giga-flow'))?.[0];
        if (!translation || !flow) return nav;
        const lab = nav.match(anchor('giga-open-lab'))?.[0] || '<a href="/giga-open-lab/">Giga Open Lab</a>';
        return nav.replace(anchor('giga-flow'), '').replace(anchor('giga-open-lab'), '').replace(translation, translation + '\n' + lab + '\n' + flow);
      });
      const literary = pagePaths.includes(f) ? await readingPage(html,f,route(f),root) : {html,rows:[]};
      // Uniform social sharing metadata on every public HTML page.
      literary.html = literary.html.replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/i, head => {
        const fields = ['og:title','og:description','twitter:title','twitter:description'];
        head = head.replace(/<meta\b[^>]*>/gi, tag => {
          const key = tag.match(/\b(?:name|property)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
          return fields.includes(key) ? '' : tag;
        });
        return head.replace(/<\/head\s*>/i, end => '<meta property="og:title" content="গিগা বুলেটিন">\n<meta property="og:description" content="কবিতার একবিংশ আয়ুকাল">\n<meta name="twitter:title" content="গিগা বুলেটিন">\n<meta name="twitter:description" content="কবিতার একবিংশ আয়ুকাল">\n'+end);
      });
      readingRows.push(...literary.rows);
      const alreadyTagged = literary.html.includes(measurementId);
      await writeFile(dest, (alreadyTagged ? literary.html : literary.html.replace(/<\/head\s*>/i, end => analyticsTag + '\n' + end)).replace(/<\/head\s*>/i,end=>"<script>(function(){if(location.pathname.startsWith('/admin/'))return;function ping(){try{if(document.hidden||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||localStorage.getItem('giga-analytics-consent')!=='granted')return;let id=sessionStorage.getItem('giga-visitor-id');if(!id){id=crypto.randomUUID();sessionStorage.setItem('giga-visitor-id',id);}fetch('/api/visitor-event/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,browser:(function(){let b=localStorage.getItem('giga-visitor-browser');if(!b){b=crypto.randomUUID();localStorage.setItem('giga-visitor-browser',b);}return b;})(),consent:true,page:location.pathname,title:document.title.slice(0,180)}),keepalive:true}).catch(()=>{});}catch{}}ping();setInterval(ping,60000);document.addEventListener('visibilitychange',ping);document.addEventListener('click',function(e){const b=e.target.closest('[data-giga-consent]');if(b){if(b.dataset.gigaConsent==='denied'){localStorage.removeItem('giga-visitor-browser');sessionStorage.removeItem('giga-visitor-id');}else setTimeout(ping,0);}});})();</script>"+end));
    } else {
      await copyFile(join(root, f), dest);
    }
  }
  // Reuse the original 96px PNG embedded in the existing brand ICO.
  const ico=await readFile(join(root,'favicon.ico'));
  const iconCount=ico.readUInt16LE(4);
  let faviconPng;
  for(let i=0;i<iconCount;i++){
    const at=6+i*16;
    if(ico[at]!==96||ico[at+1]!==96)continue;
    const start=ico.readUInt32LE(at+12),size=ico.readUInt32LE(at+8);
    const bytes=ico.subarray(start,start+size);
    if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))faviconPng=bytes;
  }
  if(!faviconPng)throw Error('96px brand favicon PNG missing');
  await writeFile(join(out,'favicon.png'),faviconPng);
  // Use the same stable favicon on every public HTML page.
  for(const f of files.filter(f=>f.endsWith('.html')&&!f.startsWith('admin/'))){
    const dest=join(out,f);
    const html=await readFile(dest,'utf8');
    await writeFile(dest,html.replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/i,head=>head.replace(/<link\b[^>]*\brel\s*=\s*["'](?:shortcut icon|icon)["'][^>]*>/gi,'').replace(/<\/head\s*>/i,'<link rel="icon" href="/favicon.png" type="image/png" sizes="96x96">\n</head>')));
  }
  const flowPopupRows=[];
  try {
    const flow = await readFile(join(root,'giga-flow/Script/script.js'),'utf8');
    const start=flow.indexOf('const GIGA_INPUT = '), from=flow.indexOf('{',start);
    if(start>=0&&from>=0){let depth=0,quoted=false,escape=false,end=from;for(;end<flow.length;end++){const c=flow[end];if(quoted){if(escape)escape=false;else if(c==='\\')escape=true;else if(c==='"')quoted=false;}else if(c==='"')quoted=true;else if(c==='{')depth++;else if(c==='}'&&--depth===0){end++;break;}}
      const data=JSON.parse(flow.slice(from,end)),keys=new Set();for(const e of data.entries||[]){
        const title=[e.title,e.author].filter(Boolean).join(' — '),row={url:'/giga-flow/',title,description:e.category,headings:e.author||'',text:[e.content,e.beforeImage,e.afterImage].filter(v=>typeof v==='string').join('\n')};
        if(['poetry','text','essays'].includes(e.category)){
          const id=flowKey(e);
          if(!/^[a-zA-Z0-9_-]+$/.test(id)||keys.has(id))throw Error('Invalid or duplicate Giga Flow popup ID: '+id);
          keys.add(id);flowPopupRows.push({...row,url:row.url+'#giga-poem='+id,author:e.author,kind:'popup',literaryType:e.category==='poetry'?'poem':'writing'});
        }else labIndex.push(row);
      }}
  } catch(e){throw new Error('Lab Flow extraction failed: '+e.message);}
  const popupRows = [
    ...flowPopupRows,
    ...journalRows(await readFile(join(root,'ppn-giga/script.js'),'utf8'),'/ppn-giga/','PPN GIGA'),
    ...journalRows(await readFile(join(root,'pab-giga/script.js'),'utf8'),'/pab-giga/','PAB GIGA'),
    ...ashisRows(await readFile(join(root,'the-works-of-ashis-saha/script.js'),'utf8'))
  ];
  readingRows.push(...popupRows.map(r=>({...r,kind:r.literaryType||(/চিঠি/.test(r.description)?'writing':'poem')})));
  const readingCatalog=Object.fromEntries(readingRows.map(r=>[r.url,{title:r.title,author:r.author||'',text:r.text,kind:r.kind}]));
  if(Object.keys(readingCatalog).length!==readingRows.length)throw Error('Duplicate reading catalog source');
  await writeFile(join(out,'reading-catalog.json'),JSON.stringify(readingCatalog));
  console.log('Registered '+readingRows.length+' literary reading selections.');
  searchIndex.push(...popupRows);
  labIndex.push(...popupRows);
  console.log('Indexed '+popupRows.length+' popup literary entries for search and Giga Vut.');
  await writeFile(join(out,'lab-content-index.json'),JSON.stringify(labIndex));
  await writeFile(join(out, 'search-index.json'), JSON.stringify(searchIndex));
  await writeFile(join(out, 'search-quick-index.json'), JSON.stringify(searchIndex.map(({url,title,description,headings})=>({url,title,description,headings}))));
  await writeFile(join(out, 'robots.txt'), robots);
  await writeFile(join(out, 'sitemap.xml'), xml);
}
console.log('Validated ' + pagePaths.length + ' pages and ' + files.filter(f => f.endsWith('.js')).length + ' scripts; generated sitemap with ' + routes.size + ' URLs.');
