import { journalRows, ashisRows } from './popup-search.mjs';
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


// Search metadata is generated from the actual page subject, never a global keyword list.
// Keep the homepage's editorial title/description and all visible page content intact.
const seoHubs = {
  '/giga-bulletin/': ['গিগা বুলেটিন — বাংলা কবিতা ও সাহিত্যপত্রিকা', 'গিগা বুলেটিনের প্রকাশিত সংখ্যা, আধুনিক বাংলা কবিতা, নিরীক্ষামূলক সাহিত্য ও বাংলা লিটল ম্যাগাজিনের সংগ্রহ।'],
  '/giga-journal/': ['গিগা জার্নাল — আধুনিক বাংলা কবিতা, সাহিত্য ও শিল্প', 'সমকালীন বাংলা কবিতা, ছোটগল্প, প্রবন্ধ, পেইন্টিং, ফটোগ্রাফি ও চলচ্চিত্রের প্রকাশিত সংখ্যা পড়ুন ও দেখুন গিগা জার্নালে।'],
  '/giga-flow/': ['গিগা ফ্লো — বাংলা কবিতা, গল্প, চিত্রকলা ও ফটোগ্রাফি', 'নতুন বাংলা কবিতা, আধুনিক ও পরীক্ষামূলক কবিতা, গদ্য, পেইন্টিং, ফটোগ্রাফি ও চলচ্চিত্রের চলমান সংগ্রহ গিগা ফ্লো।'],
  '/giga-translation/': ['গিগা অনুবাদ — বিশ্বকবিতার বাংলা অনুবাদ | Giga Translation', 'বিশ্বের কবি ও লেখকদের নির্বাচিত কবিতা, গল্প ও সাহিত্যের বাংলা অনুবাদ। Read world poetry and literature in Bengali translation at Giga Bulletin.'],
  '/giga-canvas/': ['গিগা ক্যানভাস — ডিজিটাল পেইন্টিং ও অনলাইন আঁকার টুল', 'নিজের ডিজিটাল চিত্রকলা তৈরি করুন গিগা ক্যানভাসে। তুলি, ইঙ্ক, রং ও ক্যানভাস দিয়ে অনলাইন পেইন্টিং এবং নিরীক্ষামূলক শিল্পচর্চা।'],
  '/giga-poetry-ground/': ['গিগা কবিতা গ্রাউন্ড — বাংলা কবিতা লেখার সৃজনশীল টুল', 'শব্দ সাজিয়ে নিজের বাংলা কবিতা লিখুন। আধুনিক ও নিরীক্ষামূলক কবিতার নির্মাণ নিয়ে গিগা কবিতা গ্রাউন্ডের সৃজনশীল পরিসর।'],
  '/faq/': ['বাংলা কবিতা, উত্তর-আধুনিক কবিতা ও গিগা বুলেটিন — জিজ্ঞাসাবাদ', 'গিগা বুলেটিন কী, আধুনিক ও উত্তর-আধুনিক (পোস্ট মডার্ন) বাংলা কবিতা, নিরীক্ষামূলক কবিতা, দৃশ্যশিল্প ও লেখা প্রকাশ সম্পর্কে জানুন।'],
  '/jrm-giga-journal/': ['জড় রঙিন মুক্তি — বাংলা কবিতা ও চিত্রকলা | গিগা জার্নাল', 'গিগা জার্নালের তৃতীয় বিস্তৃতিতে সমকালীন বাংলা কবিতা, গল্প, প্রবন্ধ, বিমূর্ত চিত্রকলা, পেইন্টিং ও ফটোগ্রাফির নির্বাচিত কাজ।'],
  '/ppn-giga/': ['পোস্ট পিক্সেল নীরবতা — বাংলা কবিতা ও শিল্প | গিগা জার্নাল', 'গিগা জার্নালের দ্বিতীয় দ্রুতি: বাংলা কবিতা, গল্প, প্রবন্ধ, কমিক্স, পেইন্টিং, ফটোগ্রাফি ও চলচ্চিত্রের সংগ্রহ।'],
  '/pab-giga/': ['পুনরায় আলোর বৃশ্চিক — বাংলা কবিতা ও সাহিত্য | গিগা জার্নাল', 'গিগা জার্নালের প্রথম সংখ্যায় বাংলা কবিতা, সাহিত্য, কমিক্স ও ফটোগ্রাফির নির্বাচিত প্রকাশনা।'],
  '/ntg-giga-journal/': ['না-তন্দ্রার গ্লীচ — চিত্রকলা ও চলচ্চিত্র | গিগা জার্নাল', 'না-তন্দ্রার গ্লীচ সংখ্যায় শিবাঙ্গী সিংয়ের পেইন্টিং সিরিজ ও চলচ্চিত্রের নির্বাচিত কাজ দেখুন।'],
  '/the-works-of-ashis-saha/': ['আশীষ সাহা — বাংলা কবিতা, পেইন্টিং ও নির্বাচিত শিল্পকর্ম', 'আশীষ সাহার বাংলা কবিতাগুচ্ছ, কবিতার বই ও চিত্রকলা। তাঁর নির্বাচিত সাহিত্য ও পেইন্টিং সংগ্রহ পড়ুন ও দেখুন।'],
  '/magazine-and-books/': ['বাংলা বই ও সাহিত্যপত্রিকা — গিগা বুলেটিন', 'বাংলা সাহিত্য, কবিতার বই ও অন্যান্য ম্যাগাজিনের পরিচিতি, প্রকাশনা এবং প্রাপ্তিস্থানের তথ্য।'],
  '/pdf-magazine-and-books/': ['বাংলা বই ও লিটল ম্যাগাজিন PDF — গিগা বুলেটিন', 'বাংলা বই, সাহিত্যপত্রিকা ও হাংরি জেনারেশন সম্পর্কিত পিডিএফ পাঠের সংগ্রহ।'],
  '/ppn-giga/dip-banerjee-paintings-ppn/': ['দীপ ব্যানার্জি — ভারতীয় বিমূর্ত চিত্রকলা | Dip Banerjee Paintings', 'সমকালীন ভারতীয় চিত্রশিল্পী দীপ ব্যানার্জির পেইন্টিং, বিমূর্ত অভিব্যক্তি ও শিল্পী পরিচিতি। Explore contemporary Indian painting and abstract art.'],
  '/jrm-giga-journal/abhirup-maitra-paintings-jrm/': ['অভিরূপ মৈত্র — বিমূর্ত চিত্রকলা | Abhirup Maitra Paintings', 'অভিরূপ মৈত্রের বিমূর্ত ও অবয়বধর্মী পেইন্টিং সিরিজ এবং চিত্রকর পরিচিতি। Explore his abstract art in Giga Journal.'],
  '/jrm-giga-journal/siddhatha-das-paintings-jrm/': ['Fluid Extravasation — সিদ্ধার্থ দাসের বিমূর্ত শিল্প', 'বালুরঘাটের শিল্পী সিদ্ধার্থ দাসের রং, রেখা ও মিশ্র মাধ্যমের বিমূর্ত শিল্প ও ড্রইং সিরিজ। Abstract art from Bengal in Giga Journal.'],
  '/jrm-giga-journal/somnath-basuthakur-paintings-jrm/': ['সোমনাথ বসুঠাকুর — সাইকেডেলিক বিমূর্ত পেইন্টিং', 'সোমনাথ বসুঠাকুরের রং, রেখা ও টেক্সচারের সাইকেডেলিক বিমূর্ত চিত্রকলা। Explore psychedelic abstract painting in Giga Journal.'],
  '/ntg-giga-journal/shiwangi-singh-painting-series-ntg/': ['What The Colours Said — Shiwangi Singh | Painting Series', 'শিবাঙ্গী সিংয়ের What The Colours Said পেইন্টিং সিরিজ ও শিল্পী পরিচিতি। Explore contemporary painting, thought and emotion in Giga Journal.'],
  '/giga-translation/poetry-of-ono-no-komachi/': ['ওনো নো কোমাচি — জাপানি কবিতার বাংলা অনুবাদ', 'ওনো নো কোমাচির প্রেম, বিরহ ও আকাঙ্ক্ষার কবিতার বাংলা অনুবাদ, অগ্নিভ ভট্টাচার্য্য। Explore Japanese love poetry in Bengali translation.'],
};
const englishPoets = {
  'alejandra-pizarnik':'Alejandra Pizarnik','arthur-rimbaud':'Arthur Rimbaud','bob-kaufman':'Bob Kaufman',
  'charles-bukowski':'Charles Bukowski','friedrich-nietzsche':'Friedrich Nietzsche','gagan-gill':'Gagan Gill',
  'hanshan':'Hanshan','heberto-padilla':'Heberto Padilla','lawrence-ferlinghetti':'Lawrence Ferlinghetti',
  'leonard-cohen':'Leonard Cohen','melih-cevdet-anday':'Melih Cevdet Anday','oktay-rifat':'Oktay Rifat',
  'orhan-veli':'Orhan Veli','paul-celan':'Paul Celan','rainer-maria-rilke':'Rainer Maria Rilke',
  'robert-desnos':'Robert Desnos','shimon-adaf':'Shimon Adaf','steven-seidenberg':'Steven Seidenberg',
  'vladimir-mayakovsky':'Vladimir Mayakovsky','wanda-coleman':'Wanda Coleman','wendy-guerra':'Wendy Guerra',
  'willie-perdomo':'Willie Perdomo'
};
const seoAttr = (tag, name) => tag.match(new RegExp('\\b'+name+'\\s*=\\s*(["\\x27])([\\s\\S]*?)\\1','i'))?.[2] || '';
const seoPlain = s => s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g,' ').trim();
const seoEscape = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function seoMetadata(url, title, description) {
  if (seoHubs[url]) return seoHubs[url];
  const base = title.replace(/\s*(?:—|\|)\s*(?:গিগা বুলেটিন|গিগা জার্নাল|GIGA Bulletin)\s*$/i,'').trim();
  const poet = url.match(/^\/giga-translation\/poetry-of-([^/]+)\/$/)?.[1];
  if (poet && englishPoets[poet]) {
    const name = englishPoets[poet];
    const nextTitle = /বাংলা অনুবাদ|অনুবাদ কবিতা|Poems in Bengali/i.test(title) ? title : base+' — কবিতার বাংলা অনুবাদ';
    return [nextTitle, description.replace(/[।.]$/,'')+'। Read '+name+' poems in Bengali translation.'];
  }
  if (/^\/giga-translation\/story-of-/.test(url)) return [base+' — গল্পের বাংলা অনুবাদ',description];
  if (/^\/jrm-giga-journal\/[^/]+\/$/.test(url) && /(?:-poetry-|-poetries-)/.test(url))
    return [/কবিতা/.test(base)?base:base+' — বাংলা কবিতা',description.replace(/[।.]$/,'')+'। সমকালীন বাংলা কবিতার নির্বাচিত পাঠ।'];
  if (url.includes('/the-works-of-ashis-saha/amra-obossoi-'))
    return [base+' — বাংলা কবিতা', 'আশীষ সাহার আমরা অবশ্যই নই তিনজন ডাকাবুকো দৃশ্যমান একটা গর্তে কবিতাগুচ্ছ। নির্বাচিত বাংলা কবিতা পড়ুন।'];
  if (/\/(?:jrm-giga-journal|ppn-giga)\/[^/]+(?:painting|paintings)[^/]*\/$/.test(url) || /\/the-works-of-ashis-saha\/[^/]*painting[^/]*\/$/.test(url))
    return [/পেইন্টিং|চিত্রকলা|painting/i.test(base)?base:base+' — Painting Series',description.replace(/[।.]$/,'')+'। নির্বাচিত চিত্রকলা ও পেইন্টিং (painting collection)।'];
  if (/\/(?:jrm-giga-journal|ppn-giga)\/[^/]*photography[^/]*\/$/.test(url) || url==='/pab-giga/binayak-dutta-pab/')
    return [/ফ[ো]?টোগ্রাফি|ফটোগ্রাফি|photography/i.test(base)?base:base+' — ফটোগ্রাফি',description.replace(/[।.]$/,'')+'। Explore the photography series in Giga Journal.'];
  if (/\/(?:jrm-giga-journal|ppn-giga)\/[^/]*(?:-story-|-flash-fiction-)[^/]*\/$/.test(url))
    return [/গল্প|ফ্ল্যাশ ফিকশন/.test(base)?base:base+' — বাংলা গল্প',description];
  if (/\/(?:jrm-giga-journal|ppn-giga)\/[^/]*(?:-prose-|-article-)[^/]*\/$/.test(url))
    return [/প্রবন্ধ|গদ্য/.test(base)?base:base+' — বাংলা প্রবন্ধ',description];
  return null;
}
let seoUpdated=0;
function optimizeSeo(html, url) {
  return html.replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/i, head => {
    const title = seoPlain(head.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1] || '');
    const tags = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]);
    const desc = seoPlain(seoAttr(tags.find(t=>seoAttr(t,'name').toLowerCase()==='description')||'','content'));
    const metadata = seoMetadata(url,title,desc);
    if (!metadata || !title || !desc) return head;
    const [nextTitle,nextDesc]=metadata;
    const values = {'name:description':nextDesc,'property:og:title':nextTitle,'property:og:description':nextDesc,'name:twitter:title':nextTitle,'name:twitter:description':nextDesc};
    const seen = new Set();
    let result=head.replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/i,()=>'<title>'+seoEscape(nextTitle)+'</title>');
    result=result.replace(/<meta\b[^>]*>/gi,tag=>{
      const key = ['name','property'].map(k=>k+':'+seoAttr(tag,k).toLowerCase()).find(k=>Object.hasOwn(values,k));
      if(!key)return tag;
      if(seen.has(key))return '';
      seen.add(key);
      const [attr,value]=key.split(/:(.*)/s);
      return '<meta '+attr+'="'+value+'" content="'+seoEscape(values[key])+'">';
    });
    const missing=Object.entries(values).filter(([key])=>!seen.has(key)).map(([key,value])=>{
      const [attr,name]=key.split(/:(.*)/s);
      return '<meta '+attr+'="'+name+'" content="'+seoEscape(value)+'">';
    });
    if(missing.length)result=result.replace(/<\/head\s*>/i,end=>missing.join('\n')+'\n'+end);
    seoUpdated++;
    return result;
  });
}

const skip = new Set(['dist', 'scripts', 'api', 'node_modules', 'vercel.json', 'README.md', 'sitemap.xml', 'robots.txt']);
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
const pagePaths = files.filter(f => f === 'index.html' || f.endsWith('/index.html'));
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
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  for (const f of files) {
    const dest = join(out, f);
    await mkdir(dirname(dest), { recursive: true });
    if (f.endsWith('.html')) {
      const html = (await readFile(join(root, f), 'utf8')).replace(/<nav\b[^>]*\bid=["']gigaNavigation["'][^>]*>[\s\S]*?<\/nav>/gi, nav => {
        const anchor = slug => new RegExp('<a\\b[^>]*\\bhref=["\']/' + slug + '/["\'][^>]*>[\\s\\S]*?<\\/a>', 'i');
        const translation = nav.match(anchor('giga-translation'))?.[0];
        const flow = nav.match(anchor('giga-flow'))?.[0];
        if (!translation || !flow) return nav;
        const lab = nav.match(anchor('giga-open-lab'))?.[0] || '<a href="/giga-open-lab/">Giga Open Lab</a>';
        return nav.replace(anchor('giga-flow'), '').replace(anchor('giga-open-lab'), '').replace(translation, translation + '\n' + lab + '\n' + flow);
      });
      const optimized = optimizeSeo(html, route(f));
      const alreadyTagged = optimized.includes(measurementId);
      await writeFile(dest, alreadyTagged ? optimized : optimized.replace(/<\/head\s*>/i, end => analyticsTag + '\n' + end));
    } else {
      await copyFile(join(root, f), dest);
    }
  }
  try {
    const flow = await readFile(join(root,'giga-flow/Script/script.js'),'utf8');
    const start=flow.indexOf('const GIGA_INPUT = '), from=flow.indexOf('{',start);
    if(start>=0&&from>=0){let depth=0,quoted=false,escape=false,end=from;for(;end<flow.length;end++){const c=flow[end];if(quoted){if(escape)escape=false;else if(c==='\\')escape=true;else if(c==='"')quoted=false;}else if(c==='"')quoted=true;else if(c==='{')depth++;else if(c==='}'&&--depth===0){end++;break;}}
      const data=JSON.parse(flow.slice(from,end));for(const e of data.entries||[]){const title=[e.title,e.author].filter(Boolean).join(' — ');labIndex.push({url:'/giga-flow/',title,description:e.category,headings:e.author||'',text:[e.content,e.beforeImage,e.afterImage].filter(v=>typeof v==='string').join('\n')});}}
  } catch(e){console.warn('Lab Flow extraction unavailable:',e.message);}
  const popupRows = [
    ...journalRows(await readFile(join(root,'ppn-giga/script.js'),'utf8'),'/ppn-giga/','PPN GIGA'),
    ...journalRows(await readFile(join(root,'pab-giga/script.js'),'utf8'),'/pab-giga/','PAB GIGA'),
    ...ashisRows(await readFile(join(root,'the-works-of-ashis-saha/script.js'),'utf8'))
  ];
  searchIndex.push(...popupRows);
  labIndex.push(...popupRows);
  console.log('Indexed '+popupRows.length+' popup literary entries for search and Giga Vut.');
  await writeFile(join(out,'lab-content-index.json'),JSON.stringify(labIndex));
  await writeFile(join(out, 'search-index.json'), JSON.stringify(searchIndex));
  await writeFile(join(out, 'search-quick-index.json'), JSON.stringify(searchIndex.map(({url,title,description,headings})=>({url,title,description,headings}))));
  await writeFile(join(out, 'robots.txt'), robots);
  await writeFile(join(out, 'sitemap.xml'), xml);
}
console.log('SEO metadata optimized for '+seoUpdated+' pages.');
console.log('Validated ' + pagePaths.length + ' pages and ' + files.filter(f => f.endsWith('.js')).length + ' scripts; generated sitemap with ' + routes.size + ' URLs.');
