const POSTERS = [
    { driveId: "1twr1x6eE0vM_24wdpWC33roelErKRB4y", link: "/ntg-giga-journal/shiwangi-singh-painting-series-ntg/", label: "পেইন্টিং সিরিজ", title: "What The Colours Said", sub: "", en: "", creditLabel: "চিত্রকর:", creditName: "শিবাঙ্গী সিং" },
    { driveId: "15hCcgdtVd16HddUXKwKl4-c8p2n94G6w", link: "/ntg-giga-journal/two-and-the-half-souvik-saha-film-ntg/", label: "ফিল্ম", title: "2½", sub: "", en: "", creditLabel: "পরিচালনা, সিনেমাটোগ্রাফি, স্টোরি:", creditName: "সৌভিক সাহা, শুভ্রায়ন সমাজদার, অগ্নিভ ভট্টাচার্য্য" }
];
;

/* GIGA / JOURNAL / CONTRIBUTE use Bebas Neue: stay hidden until that exact font is loaded, so a fallback shape never shows */
(function(){var d=document,r=d.documentElement,done=function(){r.classList.add('bb')};
if(!d.fonts||!d.fonts.load){done();return}
Promise.race([d.fonts.load('1em "Bebas Neue"','GIGA JOURNAL CONTRIBUTE TO'),new Promise(function(x){setTimeout(x,5000)})]).then(done,done);})();
;

const grid = document.getElementById('grid');
  const PAL = [['#ff3d5e','#ffd400','#ffffff'],['#00f5ff','#c08bff','#ffffff'],['#ffb347','#ff5fa2','#fff6e6'],
               ['#7fff9b','#00c2ff','#ffffff'],['#ff9b92','#e5262a','#ffd400'],['#c08bff','#ff5fa2','#00f5ff']];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  /* split text into units that never cut a Bengali conjunct/vowel-sign cluster (prevents reshaping glitches) */
  function units(t) {
    const out = [];
    for (const c of [...t]) {
      const prev = out.length ? out[out.length - 1] : '';
      const last = prev ? [...prev].pop() : '';
      if (out.length && (/\p{M}/u.test(c) || c === '\u200c' || c === '\u200d' || c === '\u2060' || last === '\u09cd' || last === '\u200d')) out[out.length - 1] += c;
      else out.push(c);
    }
    return out;
  }
  const reduceM = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const blocks = [];

  POSTERS.forEach((p, i) => {
    const pal = PAL[i % PAL.length], segs = [];
    const cell = document.createElement('div'); cell.className = 'cell';
    const f = document.createElement('div'); f.className = 'poster-frame ' + (Math.random() < .5 ? 'cut-l' : 'cut-r');
    f.style.cssText = `--c1:${pal[0]};--c2:${pal[1]};--c3:${pal[2]};--sp:${6 + (i % 5) * 1.4}s`;
    const credits = ['', '2', '3'].map(k => [p['creditLabel' + k] || '', p['creditName' + k] || '']).filter(c => c[1]);
    const a = document.createElement('a');
    a.className = 'poster-link'; a.href = p.link; a.target = '_self'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', `${p.title}, ${credits.map(c => c.join(' ')).join(', ')}, সম্পূর্ণ দেখুন`);
    a.innerHTML = `<div class="pz-img" data-id="${p.driveId}" style="--d:${-(i % 6) * 4.5}s"></div><div class="scrim"></div><div class="content"><div class="text-block"><p class="series-line"></p><p class="credit-line"></p></div></div>`;
    const sl = a.querySelector('.series-line'), cl = a.querySelector('.credit-line');
    const seg = (parent, cls, txt) => {
      if (cls === 'label') {
        txt = txt.replace(/\s*[:：]\s*$/, '');                      // base: no colon
        if (parent !== sl) txt += ':';                              // bottom credit labels keep ":"  (কবি:, লেখক:)
      }
      txt = txt.replace(/-/g, '-\u2060'); const s = document.createElement('span'); if (cls) s.className = cls;
      const ty = document.createElement('span'); ty.className = 'ty';
      const rs = document.createElement('span'); rs.className = 'rs'; rs.textContent = txt;
      s.append(ty, rs); parent.appendChild(s); segs.push({ ty, rs, txt }); return s;
    };
    if (p.label) seg(sl, 'label', p.label);
    seg(sl, 'name f' + (i % 4), p.title);
    if (p.sub) seg(sl, 'sub', p.sub);
    if (p.en) seg(sl, 'en', '‘' + p.en + '’');
    credits.forEach(([l, n]) => {
      const row = document.createElement('span'); row.className = 'row'; cl.appendChild(row);
      if (l) seg(row, 'label', l);
      seg(row, 'name', n);
    });
    f.appendChild(a); cell.appendChild(f); grid.appendChild(cell);
    const wt = p.big || Math.min(2.8, Math.max(.9, (segs.reduce((q, z) => q + z.txt.length, 0) + 10) / 35));   // p.big = bigger block (normal ≈ 1)
    blocks.push({ cell, f, a, segs, wt, fx: p.fontScale ? p.fontScale * Math.min(1.15, Math.max(.7, 22 / segs.reduce((q, z) => q + z.txt.length, 0))) : 1, tk: 0, vis: false, started: false });
  });

  /* jigsaw layout: the whole area is cut into exactly N blocks of different sizes, so it ends flush.
     Columns grow with the window width, so zooming out gives more blocks per row. */
  const PL = {};
  function split(x, y, w, h, lo, n, out, ctx) {
    if (++ctx.steps > 20000) return false;
    if (n === 1) { const r = w / h; if (r > 2.4 || r < 1 / 2.4) return false; out.push([x, y, w, h]); return true; }
    const P = ctx.pre, tot = P[lo + n] - P[lo];
    const cap = (a, b) => Math.floor(a / ctx.mw) * Math.floor(b / ctx.mh);
    const cand = [];
    for (let n1 = 1; n1 < n; n1++) {
      const n2 = n - n1, fr = (P[lo + n1] - P[lo]) / tot;
      for (const d of ['v', 'h']) for (const j of [0, -1, 1]) {
        const base = Math.abs(n1 / n - .5) + Math.random() * .45 + Math.abs(j) * .1;
        if (d === 'v') { const a = Math.round(w * fr) + j; if (a < ctx.mw || w - a < ctx.mw || cap(a, h) < n1 || cap(w - a, h) < n2) continue; cand.push({ n1, d, a, s: base }); }
        else { const a = Math.round(h * fr) + j; if (a < ctx.mh || h - a < ctx.mh || cap(w, a) < n1 || cap(w, h - a) < n2) continue; cand.push({ n1, d, a, s: base - .2 }); }
      }
    }
    cand.sort((p, q) => p.s - q.s);
    for (const c of cand) {
      const mark = out.length;
      const ok = c.d === 'v'
        ? split(x, y, c.a, h, lo, c.n1, out, ctx) && split(x + c.a, y, w - c.a, h, lo + c.n1, n - c.n1, out, ctx)
        : split(x, y, w, c.a, lo, c.n1, out, ctx) && split(x, y + c.a, w, h - c.a, lo + c.n1, n - c.n1, out, ctx);
      if (ok) return true;
      out.length = mark;
      if (ctx.steps > 20000) return false;
    }
    return false;
  }
  function plan(C, mw, mh, cw, W) {
    const key = C + '-' + mw + '-' + mh;
    if (PL[key]) return PL[key];
    const n = blocks.length, tw = Math.min(300, W * .5), avg = (tw / cw) * (tw / cw);
    let R = Math.max(Math.ceil(n / Math.max(1, Math.floor(C / mw))) * mh, Math.round(n * avg / C));
    for (let t = 0; t < 80; t++) {
      const out = [], pre = [0]; blocks.forEach(q => pre.push(pre[pre.length - 1] + q.wt));
      const ctx = { steps: 0, mw, mh, pre };
      if (split(0, 0, C, R, 0, n, out, ctx)) return PL[key] = { R, items: out };
      if (t % 10 === 9) R++;
    }
    /* fallback: even rows, stretched to fill every row */
    const k = Math.max(1, Math.floor(C / mw)), items = []; let y = 0;
    for (let i = 0; i < n; i += k) {
      const cnt = Math.min(k, n - i); let x = 0;
      for (let j = 0; j < cnt; j++) { const w = Math.floor(C / cnt) + (j < C % cnt ? 1 : 0); items.push([x, y, w, mh + 1]); x += w; }
      y += mh + 1;
    }
    return PL[key] = { R: y, items };
  }
  function place() {
    const W = grid.clientWidth; if (!W) return;
    const g = parseFloat(getComputedStyle(grid).columnGap) || 12;
    const sm = W < 600, C = sm ? 6 : Math.max(4, Math.round(W / 98));
    const cw = (W - (C - 1) * g) / C;
    const mw = sm ? 2 : Math.max(1, Math.ceil(Math.min(190, W * .42) / (cw + g)));
    const mh = Math.max(2, Math.ceil((sm ? 190 : 230) / (cw + g)));
    let pl;
    if (blocks.length === 1) {
      if (sm) { const R = Math.max(mh, Math.ceil(C / 2)); pl = { R, items: [[0, 0, C, R]] }; }
      else {
        /* desktop: a single block stays a comfortable size (about 460px wide) and sits centred, instead of stretching across the whole window */
        const span = Math.max(2, Math.min(C, Math.round((460 + g) / (cw + g)))), R = Math.max(mh, Math.round(span * .75));
        pl = { R, items: [[Math.floor((C - span) / 2), 0, span, R]] };
      }
    } else pl = plan(C, mw, mh, cw, W);
    pl.items.forEach((it, i) => {
      const el = blocks[i].cell;
      el.style.gridColumn = (it[0] + 1) + ' / span ' + it[2];
      el.style.gridRow = (it[1] + 1) + ' / span ' + it[3];
    });
    grid.style.gridTemplateColumns = `repeat(${C},minmax(0,1fr))`;
    grid.style.gridTemplateRows = `repeat(${pl.R},${cw}px)`;
  }

  /* auto-fit: biggest font that still fits the block */
  function fit(b) {
    const f = b.f, tb = f.querySelector('.text-block'), lk = b.a, max = Math.min(innerWidth < 600 ? 24 : 36, f.clientWidth * .12, f.clientHeight * .14) * b.fx;
    const ok = s => { f.style.setProperty('--fs', s + 'px'); return tb.offsetHeight <= lk.clientHeight - 40 && tb.scrollWidth <= tb.clientWidth + 1; };
    let fs;
    if (ok(max)) fs = max; else { let lo = 11, hi = max; while (hi - lo > .5) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } fs = lo; }
    f.style.setProperty('--fs', fs + 'px');
  }
  const fitAll = () => blocks.forEach(fit);
  place();
  fitAll();
  if (document.fonts) document.fonts.ready.then(fitAll);
  let lw = innerWidth, rt;
  addEventListener('resize', () => { if (innerWidth === lw) return; lw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { place(); fitAll(); }, 150); });

  /* fast typing when scrolled into view, then retyped every 9-15 s (random per block, per cycle) */
  function resetB(b) { b.segs.forEach(s => { s.ty.textContent = ''; s.ty.classList.remove('cur'); s.rs.textContent = s.txt; }); }
  async function typeIt(b) {
    const k = ++b.tk; resetB(b);
    const total = b.segs.reduce((q, s) => q + units(s.txt).length, 0);
    b.sp = Math.max(4, Math.min(rnd(8, 30), 1500 / total));   // whole block types in ≤ ~1.5 s
    for (const s of b.segs) {
      const ch = units(s.txt); s.ty.classList.add('cur');
      const step = Math.max(1, Math.round(16 / b.sp)), tick = Math.max(16, b.sp);   // one DOM update per frame at most
      let n = 0;
      while (n < ch.length) {
        if (b.tk !== k) return;
        n = Math.min(n + step, ch.length);
        s.ty.textContent = ch.slice(0, n).join(''); s.rs.textContent = ch.slice(n).join('');
        await sleep(tick);
      }
      s.ty.classList.remove('cur');
    }
  }
  async function life(b) {
    await sleep(rnd(0, 600));
    await typeIt(b);
    for (;;) {
      await sleep(rnd(9000, 15000));
      while (!b.vis || document.hidden) await sleep(500);
      await typeIt(b);
    }
  }
  const tio = new IntersectionObserver(es => es.forEach(x => {
    const b = blocks.find(q => q.f === x.target); if (!b) return;
    b.vis = x.isIntersecting;
    if (x.isIntersecting && !b.started) { b.started = true; if (reduceM) b.segs.forEach(s => { s.ty.textContent = s.txt; s.rs.textContent = ''; }); else life(b); }
  }), { threshold: .05 });
  blocks.forEach(b => tio.observe(b.f));

  /* performance (phones): rest heavy motion while scrolling */
  if (matchMedia('(max-width:800px), (pointer:coarse)').matches) {
    const root = document.documentElement; let st;
    addEventListener('scroll', () => { root.classList.add('scrolling'); window.isScrolling = true; clearTimeout(st); st = setTimeout(() => { root.classList.remove('scrolling'); window.isScrolling = false; }, 140); }, { passive: true });
  }

  /* performance: pause CSS animations of anything off-screen */
  const pio = new IntersectionObserver(es => es.forEach(x => x.target.classList.toggle('paused', !x.isIntersecting)), { rootMargin: '120px' });
  blocks.forEach(b => pio.observe(b.f));
  document.querySelectorAll('.hero, .motto, .contribute, .now').forEach(el => pio.observe(el));

  // images load when near the viewport
  const seen = new WeakSet();
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target;
    if (e.isIntersecting && !seen.has(el)) {
      seen.add(el); io.unobserve(el);
      const u = `https://lh3.googleusercontent.com/d/${el.dataset.id}=w${innerWidth < 700 ? (el.dataset.w ? 1400 : 800) : (el.dataset.w || 1200)}`;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { el.style.backgroundImage = `url("${u}")`; el.classList.add('is-ready'); });
      im.src = u;
    }
  }), { rootMargin: '300px' });
  document.querySelectorAll('.bg-pan, .pz-img').forEach(el => io.observe(el));
  requestAnimationFrame(() => document.getAnimations().forEach(a => { if (a.animationName === 'cine') a.startTime = 0; }));

  // typed motto + subtitle, retyped 10 s after each finish
  (function () {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const spans = [...document.querySelectorAll('#mh span')];
    const sub = document.getElementById('ms');
    const full = spans.map(s => s.textContent);
    const subTxt = sub.dataset.t;
    const caret = document.createElement('i'); caret.className = 'caret';
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { sub.textContent = subTxt; return; }
    let vis = false, started = false, measured = false;
    async function typeInto(el, txt, sp) {
      const tn = document.createTextNode(''); el.textContent = ''; el.appendChild(tn);
      for (const c of units(txt)) { tn.appendData(c); await wait(sp); }
    }
    async function once() {
      if (!measured) {
        await (document.fonts ? document.fonts.ready : Promise.resolve());
        spans.forEach((s, i) => { s.textContent = full[i]; s.style.minWidth = s.offsetWidth + 'px'; });
        sub.textContent = subTxt; sub.style.minHeight = sub.offsetHeight + 'px';
        measured = true;
      }
      spans.forEach(s => { s.textContent = ''; }); sub.textContent = '';
      for (let i = 0; i < spans.length; i++) {
        spans[i].after(caret);
        await typeInto(spans[i], full[i], i === 0 || i === spans.length - 1 ? 45 : 50);
        await wait(i === 0 ? 60 : 100);
      }
      await wait(100);
      const tn = document.createTextNode(''); sub.appendChild(tn); sub.appendChild(caret);
      for (const c of units(subTxt)) { tn.appendData(c); await wait(22); }
    }
    async function loop() {
      for (;;) {
        await once();
        await wait(10000);
        while (!vis || document.hidden) await wait(500);
      }
    }
    spans.forEach(s => s.textContent = '');
    new IntersectionObserver(es => es.forEach(x => { vis = x.isIntersecting; if (vis && !started) { started = true; loop(); } }), { threshold: .35 })
      .observe(document.getElementById('motto'));
  })();
