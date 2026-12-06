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
<!-- GIGA Bulletin GA4 -->
<script data-giga-analytics>
(function () {
  if (location.hostname !== 'www.gigabulletin.in' || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('js', new Date());
  gtag('config', '${measurementId}', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=${measurementId}';
  document.head.appendChild(tag);
})();
</script>`;

const skip = new Set(['dist', 'scripts', 'node_modules', 'vercel.json', 'README.md', 'sitemap.xml', 'robots.txt']);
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
const errors = [], warnings = [];
for (const [from, to] of redirects) {
  if (!hasTarget(to) || redirects.has(to)) errors.push('Invalid redirect: ' + from + ' -> ' + to);
  if (routes.has(from)) errors.push('Redirect shadows a page: ' + from);
}
for (const p of pagePaths) {
  const source = await readFile(join(root, p), 'utf8');
  const url = domain + route(p);
  const head = source.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? '';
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
      const html = await readFile(join(root, f), 'utf8');
      const alreadyTagged = html.includes(measurementId);
      await writeFile(dest, alreadyTagged ? html : html.replace(/<\/head\s*>/i, end => analyticsTag + '\n' + end));
    } else {
      await copyFile(join(root, f), dest);
    }
  }
  await writeFile(join(out, 'robots.txt'), robots);
  await writeFile(join(out, 'sitemap.xml'), xml);
}
console.log('Validated ' + pagePaths.length + ' pages and ' + files.filter(f => f.endsWith('.js')).length + ' scripts; generated sitemap with ' + routes.size + ' URLs.');
