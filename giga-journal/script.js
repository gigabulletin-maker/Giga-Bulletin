
  // Featured block (layout "gl") sits alone on top; the other three sit together below.
  const JOURNALS = [
    { layout:"gl", sub:"সাম্প্রতিক ধারাবাহিক সংখ্যা", driveId:"1b-ajjQUoDAGL4R5Zn8WEzpovBvAnUWGU",
      link:"/ntg-giga-journal/",
      words:[{text:"না-তন্দ্রার",cls:"w-white"},{text:"গ্লীচ",cls:"w-neon"}],
      desc:"গিগা বুলেটিন জার্নালের সাম্প্রতিক সংখ্যা, ঘুম ও আচমকা ভাঙা পাঁজরের সশব্দ নিজেকে ছোঁয়া, উল্লাস বিস্মৃতি, জন্মের মতো আবহ সিনেমা, কবিতা, চিৎকারের কমিক্স, রঙ বিবর্ণতার পেইন্টিং জমাটরক্ত, সেলফির খুন, ফটোগ্রাফির ক্যামেরা নাইফ, ভুলবশত যেরকম বেরিয়ে আসে নীল জিহ্বা" },
    { layout:"pab", sub:"প্রথম সংখ্যা", driveId:"1we5M1uThIBZpriWc5n3mY6H5YGmFRBB7",
      link:"/pab-giga/",
      words:[{text:"পুনরায়",cls:"w-silverred"},{text:"আলোর",cls:"w-red"},{text:"বৃশ্চিক",cls:"w-white"}],
      desc:"গিগা বুলেটিনের প্রথম জার্নাল, নির্দিষ্ট কবিতা, গল্প, কমিক্স, পেইন্টিং, ফটোগ্রাফি, গান... ক্লিক করে একে একে ডোপামিন বিস্ফোরণ ঘটান, বিস্কুট ভেঙে পড়ার আগে ছোঁ-মেরে খেয়ে ফেলুন" },
    { layout:"ppn", sub:"দ্বিতীয় দ্রুতি", driveId:"1l4tw4V8UO-kZ1SaBC5A0ZGcdubUBW5am",
      link:"/ppn-giga/",
      words:[{text:"পোস্ট",cls:"w-white"},{text:"পিক্সেল",cls:"w-yellow"},{text:"নীরবতা",cls:"w-silverred"}],
      desc:"গিগা বুলেটিনের দ্বিতীয় প্রকাশিত জার্নাল, দুরন্ত সব ফিল্ম, কবিতা, ফ্ল্যাশ ফিকশন, গল্প, কমিক্স, পেইন্টিং, প্রবন্ধ, চিঠি, ফটোগ্রাফি... ক্লিক করে একে খুঁটে দিন পিক্সেলের নীরবতা, হলুদ আলোর সন্ধ্যা তোমাকে ডুবিয়ে নেবে বিকেলের উরুসজ্জায়" },
    { layout:"jro", sub:"তৃতীয় বিস্তৃতি", driveId:"1BANYYXh1iwh7CGYMyvppz46-bXInblu2",
      link:"/jrm-giga-journal/",
      words:[{text:"জড়",cls:"w-silver"},{text:"রঙিন",cls:"w-darkblue"},{text:"মুক্তি",cls:"w-turquoise-silver"}],
      desc:"গিগা বুলেটিন জার্নালের তৃতীয় বিস্তৃতি, সমস্ত নতুন কিছুর বিস্ফোরণ, আরও আলোড়ন, আরও নিমজ্জন, শব্দ খেয়ে ফ্যালে যেরকম আলোর ভ্রম, সেই তল্লাট উন্মুক্ত, আর্টওয়ার্ক, কবিতা, লেখা, চিহ্নসমূহ এখানেই দৃশ্যের দাঁত ফুটে উঠবে।" }
];



  const W = j => j.words.map(w => `<span class="w ${w.cls}">${w.text}</span>`).join('');
  // তৃতীয় বিস্তৃতি: split into letter-clusters so each can drift outward from the centre
  const lab = j => {
    if (j.layout !== 'jro') return j.sub;
    const seg = (window.Intl && Intl.Segmenter) ? [...new Intl.Segmenter('bn', { granularity:'grapheme' }).segment(j.sub)].map(x => x.segment) : Array.from(j.sub);
    const c = (seg.length - 1) / 2;
    return seg.map((g, i) => g === ' ' ? ' ' : `<b style="--k:${(i - c).toFixed(1)}">${g}</b>`).join('');
  };
  const TX = j => `<div class="tx"><span class="sub"><i>${lab(j)}</i></span><h3 class="t">${W(j)}</h3><p class="d">${j.desc}</p></div>`;
  const T = {
    gl:  j => `<div class="im"></div><div class="band b1"></div><div class="band b2"></div><div class="in"><div><span class="sub">${j.sub}</span><h3 class="t">${W(j)}</h3></div><p class="d">${j.desc}</p></div>`,
    pab: j => `<div class="im"></div>${TX(j)}`,
    ppn: j => `<div class="im"></div><div class="px"></div>${TX(j)}`,
    jro: j => `<div class="im"></div>${TX(j)}`
  };

  // outlines (must match the clip-path polygons in the CSS): desktop 12 x 8 cells, mobile 6 x 14 cells
  const PTS_D = { a:'0,0 5,0 5,2 4,2 4,3 3,3 3,5 0,5', b:'5,0 7,0 7,1 8,1 8,4 9,4 9,5 3,5 3,3 4,3 4,2 5,2', c:'7,0 12,0 12,5 9,5 9,4 8,4 8,1 7,1' };
  const PTS_M = { a:'0,0 6,0 6,3 4,3 4,4 0,4', b:'4,3 6,3 6,7 2,7 2,8 0,8 0,4 4,4', c:'2,7 6,7 6,11 0,11 0,8 2,8' };
  const seamSvg = (cls, vb, pts) => `<svg class="seam ${cls}" viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true"><defs>${Object.entries(pts).map(([k, p]) => `<clipPath id="cp-${cls}-${k}"><polygon points="${p}"/></clipPath>`).join('')}</defs>${Object.entries(pts).map(([k, p]) => `<polygon class="s-${k}" clip-path="url(#cp-${cls}-${k})" points="${p}"/>`).join('')}</svg>`;
  const slot = { pab:'a', ppn:'b', jro:'c' };

  const grid = document.getElementById('grid');
  const puzzle = document.createElement('div'); puzzle.className = 'puzzle';
  const board = document.createElement('div'); board.className = 'board';
  puzzle.appendChild(board);
  JOURNALS.forEach(j => {
    const a = document.createElement('a');
    a.href = j.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.dataset.id = j.driveId;
    a.setAttribute('aria-label', j.words.map(w => w.text).join(' '));
    a.className = j.layout === 'gl' ? 'card c-gl' : `pz pz-${slot[j.layout]}`;
    a.innerHTML = T[j.layout](j);
    (j.layout === 'gl' ? grid : board).appendChild(a);
  });
  board.insertAdjacentHTML('beforeend', '<div class="cells"></div>' + seamSvg('seam-d','0 0 12 5',PTS_D) + seamSvg('seam-m','0 0 6 11',PTS_M));
  grid.appendChild(puzzle);

  // embers
  const em = document.getElementById('embers'), r = Math.random;
  for (let i = 0; i < 34; i++) {
    const s = document.createElement('span');
    s.style.cssText = `left:${r()*100}%;--s:${2 + r()*4}px;--x:${(r()-.5)*180}px;animation-duration:${7 + r()*9}s;animation-delay:${-r()*16}s`;
    em.appendChild(s);
  }

  // lazy-load: hero uses background-image; cards expose the image as --img to their layers
  const dpr = window.devicePixelRatio || 1;
  // request only as many pixels as the screen can actually show (same sharpness, far less decoding on phones)
  const wFor = el => el.dataset.w
    ? Math.max(1000, Math.min(+el.dataset.w, Math.ceil(innerWidth * dpr * 1.3)))
    : Math.max(800, Math.min(1400, Math.ceil(Math.min(innerWidth, 980) * dpr * 1.2)));
  const seen = new WeakSet();
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target;
    if (e.isIntersecting && !seen.has(el)) {
      seen.add(el); io.unobserve(el);
      const u = `https://lh3.googleusercontent.com/d/${el.dataset.id}=w${wFor(el)}`;
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        if (el.classList.contains('bg-pan')) el.style.backgroundImage = `url("${u}")`;
        else el.style.setProperty('--img', `url("${u}")`);
        el.classList.add('is-ready');
      };
      im.src = u;
    }
  }), { rootMargin: '300px' });
  document.querySelectorAll('.bg-pan, .card, .pz').forEach(el => io.observe(el));

  // pause CSS animations of whatever is scrolled out of view
  const off = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '80px' });
  document.querySelectorAll('.hero, .intro-head, .now, .c-gl, .puzzle, .contribute').forEach(el => off.observe(el));
