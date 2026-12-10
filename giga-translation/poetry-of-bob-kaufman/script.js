/* ============================================================
   POEM DATA — add future poems by pushing one object here.
   Only three fields needed: number, title, poetry.
   `poetry` is one string; separate lines/paragraphs with "\n".
   Short lines render tight (verse), long lines render justified
   (prose) — this is detected automatically, no `type` needed.
   ============================================================ */
const poemsData = [
  {
    number: "১",
    title: "প্রতিবারের মতোই",
    poetry: "হ্যাঁ, প্রতিবারের মতোই\nপ্রতিবারের ওই কুঠারের মতোই\nপ্রতিবারই ঘাড়ের ঠিক মাঝখানে\nওই প্রতিবারের জায়গাটাতেই\nঠিক প্রতিবারের ওই সময়েই\nপ্রতিবারের মতোই।"
  },
  {
    number: "২",
    title: "ব্যক্তিগত বিষাদ",
    poetry: "এই যে এখানে বসে আছি, শাফেদ বুক পেতে একান্ত বিষাদ নিয়ে, গুঁড়ো অর্জন আমি ঝেড়ে ফেলেছি উটকো ধুলোর মতোন, আমাকে উলোটপালোট করেছে দৃষ্টি, শুধু দেখতে পাচ্ছি সুঠাম প্রাচীরের পাঁজর, ইঁট সুরকির কাঠামোয় জন্মপ্রবাহ, আদতে য্যানো শিকড়গুলো আমায় জড়িয়ে ফেলছে, উদ্ভিদ-মজ্জার চেহারাটা হাঁসফাঁস বেরিয়ে আসছে বিস্ফোরণ, ভেঙে ছিঁড়ে দ্যাখার পরিমিতি ভীষণ পতনের তীব্র,— আমোঘ শান্তির মুখোমুখি যেরকম সব শেষ হয়ে আসে।"
  },
  {
    number: "৩",
    title: "প্রিয়তমাসু মানুষ",
    poetry: "আমাদের দাঁত কেটে\nশামুকের খোলোসে আটকে রেখেছি,\nকতো যত্ন করে বাবার দুধ খেয়েছি,\nওহ, কী হয়েছে তাতে?\nঘরবাড়ি ভেঙে আছে,\nএভাবে দায় এড়ানো যায় না!\nহীরা জহরত যা চাইছো তাই কিনে ফেলছো\nদক্ষিণ আফ্রিকার নিগ্রোদের পেছন মেরে,\nচকমকে খানকিরা সেজে উঠেছে।\nপ্রিয়তমাসু মানুষ,\nচলো এইবারে খেয়ে ফেলি জ্যাজ।"
  },
  {
    number: "৪",
    title: "চূড়ান্ত বিস্ময়",
    poetry: "খুব কনফিডেন্ট হয়ে মূলত মৃত্যুর কথা ভাবি,\nনাঙা আত্মাকে বলি, তৈরি আমি; তারপর ওয়েট করি…\nআমার মাথা কিন্তু বুঝে গ্যাছে—আমি থরথর করে কাঁপছি,\nএকটা বিউটিফুল রহস্য এখানে দানা খসাচ্ছে।"
  },
  {
    number: "৫",
    title: "পিকাসোর বারান্দা",
    poetry: "পেলব সকালের আলো, ছায়ায় ভ্রাম্য মিশে যাচ্ছে, কটকটে দুপুরের রৌদ্রে পৃথিবীকে ভালোলাগছে খুব,—ছিটোনো নীল বলয়ের সমীচীন, বারান্দা বিস্তৃত গুঁড়ো ধুলোর রেখা, গোটা সন্ধ্যেটা যেন আলতো দোল খাচ্ছে, সময়ের কাঁধের ওধার দিয়ে—চূড়ান্ত বুড়ো হচ্ছে, অথচ গিলে ফেলেছে মৃত্যু ও ভালোবাসার সহস্র রাত্রি, সমস্ত নীল, যারা চলে গ্যাছে দূর সমাধির দিকে, কিংবা গোপন যারা কিউবিক হাওয়ার ভেতর, তাদের নিশ্বাসে বিমর্ষ হতাশার শব্দ, নড়ে ওঠে হাড়।\nফুলের আহত পাপড়ি বেয়ে গড়িয়ে পড়ছে ভালোবাসার হাপুসকান্না, তীব্র হাহাকার য্যানো—উফ, ফুঁপিয়ে ওঠা সুর, ছিন্নভিন্ন প্রশ্বাসের আঁশটে এইসব দুঃখ, গভীর কুয়োর চোখে ধুকপুক বুক নিয়ে, এই আস্তরণ হতাশ হাসির সম্পৃক্ত, দেবদুত তার শীতল হাত ছুঁইয়ে রেখেছে যেন, ছড়িয়ে পড়েছে ভরপুর রাত্রির দোঁয়াশ, উদ্দাম নাচ নীল রেখাগুলো জুড়ে, অতীতের নীল ছায়া, গতকালগুলো অথবা সমস্ত আগামী নুড়ি-পাথরের শরীর আর প্রবালের বালুচরে নীল শব্দ করে আছড়ে পড়ে।\nজীবনের স্তূপ য্যানো ফুটন্ত আগ্নেয়মুখ, ভাঁজে কুঁচকানো হাঁ-উন্মুক্ত, হাওয়ার পরমানুগুলোকে নৃশংস শুষে নিচ্ছে, হাওয়ার পরমানুগুলোকে ছড়িয়ে ফেলছে উত্যক্ত রঙিনবিভায় মহাশূন্যে, আলোর টুকরো টুকরো ছড়িয়ে যাচ্ছে রঙ, যেমনটা চকচক করে মসৃণ ওপাল—চোখের ভেতর—আগুনের লালে।\nনীল শিখারা জ্বলে পুড়ছে, মরচে ধরা খাঁড়া পাহাড়ের গায়, দূর থেকে ভেসে উঠছে নীল সমুদ্র, সমস্ত সমস্ত ধ্বংস যেন নীল… এই বিষাদের শরীরে, আহত সমুদ্র-কপোতের উড়োছবি, একাকী তারা আসে আর বরফের শাদা বাতাসে হাহাকার মুখে ঠোকরায়, নক্ষত্রের চিকমিক কুয়োর ভেতর হাহাকার মুখে খুঁটে তোলে শীতসন্ধ্যা, এবং মূহুর্তের শেষরাতে ছুঁড়ে ফ্যালে আগুনের পাথরগুলো আর আধখাওয়া হাড়ের টুকরো, চারদিকে ছেঁড়া ফুলের অবশেষ— দুর্দম চিন্তাগুলো আমার ভালোবাসায় ভেজা, ক্লাসিক ব্যথার ডালপালা এখানে অনন্ত ছায়া ফেলেছে, সেই আদিম নীল ছায়া।\nসময়গুলোকে সরু তারের ধ্বনিতে সুরেসুরে বাঁধি, মুক্তোর মতোন একটি-একটি করে আনত ভোরের গলায় জড়ানো উজ্জ্বলতা, তীব্র হাসির নীচে যে-টুকু দুঃখ থাকে সমুদ্র-কপোতের।"
  },
{
    number: "৬",
    title: "ডিসেম্বর-জনিত কারণ তদন্ত",
    poetry: "ডাইনোসরের উত্তরাধিকারেরা চোরাবালির মানুষ, পবিত্র অপরাধ মগজের ঘুন—\nচুঁইয়ে পড়ে এইসব জঘন্য মিথগুলো\nপ্রথা পুরুষেরা গাছের খোলস ছাড়িয়ে রেখেছিল\nগুঁড়িয়ে থ্যাঁতো করেছিল সময়কে, আর আবিস্কার করেছিল\nরঙ-বেরঙের মাশরুম, ওই যে ঈশ্বরের রবারের আঙুলগুলো\nজ্বলন্ত প্রজাপতিগুলো আচম্বিত আমার পিছু নিয়েছে,\nআর পকেটমারেরা চুরি করে নিয়ে গেছে আমার নাভি।\nচাঁদের দিকে তাক করে, চিৎকার করে, পাথুরে কাকেরা আমাকে জাগিয়ে তুলেছিল; উফ ঘুমের সুঠাম অন্ধকার;\nআর অঝোরে কাঁদছি, চোখ থেকে গলে পড়ছে দৃষ্টি, বুক, জামা সব ভিজে একাকার যেন!\nভন্ড মিস্টিকেরা ফটো তুলে রেখেছে ঈশ্বরের, যেরকম\nদারুণ আনন্দে পিগমিরা শিশু যীশুকে ফিসফিস করে বলে\n“শিশু, একটু হাসো, আজ যে তোমার জন্মদিন।”"
}
];

/* ============================================================
   BIO DATA — the separate stone below the series, right side.
   ============================================================ */
const bioData = {
  label: "বব কফম্যান",
  introBold: "কবি পরিচিতি:",
  text: "বব কফম্যান বিট জেনারেশনের এক অনন্য, প্রায় বিস্মৃত কবি—যাঁর কবিতায় জ্যাজের তাৎক্ষণিকতা, বিদ্রোহ ও অস্তিত্বের অন্ধকার বীভৎস হয়ে ওঠে। কবিতা যে শুধু লিখিত শব্দ তা কখনোই তিনি মনে করতেন না; উচ্চারণ, ছন্দ, শব্দের থুৎকার এবং নীরবতার মধ্য দিয়েই তাঁর কবিতা জীবন্ত হয়ে উঠত। কেনেডির হত্যার পর তিনি বৌদ্ধ নীরবতার ব্রত নিয়ে প্রায় এক দশক কথা বলেননি—তাঁর সেই দীর্ঘ নীরবতাও যেন এক কবিতা ও প্রতিবাদ। স্বেচ্ছায় মুখ বুঁজে থাকা, এবং দশ বছর পরবর্তী যখন তিনি কথা বলছেন, কবিতা লিখছেন—তিনি যেন জন্মের ভিতরে শব্দের মূর্ত খোলস ছাড়িয়ে এক অন্য ভাষা আবিষ্কার করেছিলেন—যেখানে নীরবতা, জ্যাজ, বর্ণবিদ্বেষ, যন্ত্রণা ও মুক্তির আকাঙ্ক্ষা, নির্বাণ একই ছন্দে ধ্বনিত হয়। ১৯৮৬ সালের ১২ জানুয়ারি সান ফ্রান্সিসকোতে এমফিসেমায় তাঁর মৃত্যু হয়, তাঁর জীবন, যাপন, রক্ত অবদমন, ঘৃণা, হেরে যাওয়া, ভালোবাসা, মৌনতা, লেখা, শব্দ, উচ্চারণ, সঙ্গীত, জ্যাজ, স্যাক্সোফোন সবটাই কবিতা।"
};

const stoneClasses = ["stone-1", "stone-2", "stone-3", "stone-4", "stone-5"];
const PROSE_THRESHOLD = 70; // characters — longer lines render as justified paragraphs

function renderConstellation(data){
  const container = document.getElementById('constellation');

  data.forEach((poem, idx) => {
    const node = document.createElement('div');
    node.className = 'poem-node';

    const panelId = 'panel-' + idx;

    const badgeFloat = document.createElement('div');
    badgeFloat.className = 'badge-float';

    const badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'badge stone ' + stoneClasses[idx % stoneClasses.length];
    badge.setAttribute('aria-expanded', 'false');
    badge.setAttribute('aria-controls', panelId);
    badge.innerHTML = '<span class="num">' + poem.number + '</span>';

    badgeFloat.appendChild(badge);

    const panelWrap = document.createElement('div');
    panelWrap.className = 'panel-wrap';
    panelWrap.id = panelId;

    const panelInner = document.createElement('div');
    panelInner.className = 'panel-inner';

    const card = document.createElement('div');
    card.className = 'panel-card';

    const title = document.createElement('div');
    title.className = 'panel-title';
    title.textContent = poem.number + '. ' + poem.title;

    card.appendChild(title);

    poem.poetry.split('\n').forEach(rawLine => {
      const line = rawLine.trim();
      if (!line) return;
      const p = document.createElement('p');
      p.className = line.length > PROSE_THRESHOLD ? 'para' : 'line';
      p.textContent = line;
      card.appendChild(p);
    });

    panelInner.appendChild(card);
    panelWrap.appendChild(panelInner);

    node.appendChild(badgeFloat);
    node.appendChild(panelWrap);
    container.appendChild(node);

    function toggle(){
      const isOpen = node.classList.toggle('is-open');
      badge.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen){
        setTimeout(() => {
          node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }
    }

    badge.addEventListener('click', toggle);
  });
}
renderConstellation(poemsData);

function renderBio(data){
  const container = document.getElementById('bioSection');

  const node = document.createElement('div');
  node.className = 'bio-node';

  const panelId = 'panel-bio';

  const badgeFloat = document.createElement('div');
  badgeFloat.className = 'badge-float';

  const badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'badge stone stone-bio';
  badge.setAttribute('aria-expanded', 'false');
  badge.setAttribute('aria-controls', panelId);
  badge.innerHTML = '<span class="label">' + data.label + '</span>';

  badgeFloat.appendChild(badge);

  const panelWrap = document.createElement('div');
  panelWrap.className = 'panel-wrap';
  panelWrap.id = panelId;

  const panelInner = document.createElement('div');
  panelInner.className = 'panel-inner';

  const card = document.createElement('div');
  card.className = 'panel-card';

  const p = document.createElement('p');
  p.className = 'para';

  const strong = document.createElement('strong');
  strong.textContent = data.introBold;
  p.appendChild(strong);
  p.appendChild(document.createTextNode(' ' + data.text));

  card.appendChild(p);
  panelInner.appendChild(card);
  panelWrap.appendChild(panelInner);

  node.appendChild(badgeFloat);
  node.appendChild(panelWrap);
  container.appendChild(node);

  function toggle(){
    const isOpen = node.classList.toggle('is-open');
    badge.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen){
      setTimeout(() => {
        node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 120);
    }
  }

  badge.addEventListener('click', toggle);
}
renderBio(bioData);

/* background photo: stays black until it finishes loading, then
   fades in and unblurs into place */
(function(){
  const layer = document.getElementById('bgImage');
  const url = 'https://lh3.googleusercontent.com/d/1T7N7uy9grA94ScpNNL--9WonmnCKa23H=w1200';
  const img = new Image();
  img.onload = () => layer.classList.add('is-loaded');
  img.src = url;
  if (img.complete) layer.classList.add('is-loaded');
})();

/* title-block hero reveal on scroll */
(function(){
  const hero = document.getElementById('titleBlock');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  io.observe(hero);
})();

/* reading progress bar */
(function(){
  const bar = document.getElementById('progressBar');
  function updateBar(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = height > 0 ? (scrolled / height) * 100 : 0;
    bar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
})();

/* ---------------- TICKER (unchanged) ---------------- */
(function(){
  const wrapper = document.getElementById('tickerWrapper');
  const ticker  = document.getElementById('ticker');

  let autoSpeed   = 0.6;
  let pos         = 0;
  let dragging    = false;
  let startX      = 0;
  let startPos    = 0;
  let halfWidth   = 0;
  let dragMoved   = false;

  function measure(){
    halfWidth = ticker.scrollWidth / 2;
  }
  measure();
  window.addEventListener('resize', measure);

  function wrapPos(){
    if (halfWidth <= 0) return;
    if (pos <= -halfWidth) pos += halfWidth;
    if (pos > 0) pos -= halfWidth;
  }

  function render(){
    ticker.style.transform = 'translateX(' + pos + 'px)';
  }

  function frame(){
    if (!dragging){
      pos -= autoSpeed;
      wrapPos();
      render();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function dragStart(clientX){
    dragging  = true;
    dragMoved = false;
    startX    = clientX;
    startPos  = pos;
    wrapper.classList.add('dragging');
  }

  function dragMove(clientX){
    if (!dragging) return;
    const dx = clientX - startX;
    if (Math.abs(dx) > 3) dragMoved = true;
    pos = startPos + dx;
    wrapPos();
    render();
  }

  function dragEnd(){
    dragging = false;
    wrapper.classList.remove('dragging');
  }

  wrapper.addEventListener('mousedown', (e) => {
    dragStart(e.clientX);
    e.preventDefault();
  });
  window.addEventListener('mousemove', (e) => {
    if (dragging) dragMove(e.clientX);
  });
  window.addEventListener('mouseup', dragEnd);

  wrapper.addEventListener('click', (e) => {
    if (dragMoved){
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  wrapper.addEventListener('touchstart', (e) => {
    dragStart(e.touches[0].clientX);
  }, {passive:true});
  wrapper.addEventListener('touchmove', (e) => {
    dragMove(e.touches[0].clientX);
  }, {passive:true});
  wrapper.addEventListener('touchend', dragEnd);
  wrapper.addEventListener('touchcancel', dragEnd);

  wrapper.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)){
      pos -= e.deltaX;
      wrapPos();
      render();
      e.preventDefault();
    }
  }, {passive:false});
})();

/* ---------------- POPUP LOOP (unchanged) ---------------- */
(function(){
  const overlay = document.getElementById('popupOverlay');
  const box     = document.getElementById('popupBox');
  const closeBtn= document.getElementById('popupClose');

  function showPopup(){
    box.style.transform = 'scale(1)';
    overlay.style.display = 'flex';
  }

  function hidePopup(){
    overlay.style.display = 'none';
    setTimeout(showPopup, 180000);
  }

  setTimeout(showPopup, 240000);

  closeBtn.addEventListener('click', hidePopup);
  overlay.addEventListener('click', function(e){
    if (e.target === overlay) hidePopup();
  });
})();
