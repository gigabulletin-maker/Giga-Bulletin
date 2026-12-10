/* ================= DATA ================= */
const poems = [


  { title:"লিচটওয়াং থেকে", text:
`স্মৃতির টুকরো দৃশ্যের টুকরো পল্লির মধ্যে একহাজার আর অতিরিক্ত একটা
দিন যেটা রাত ঘেঁষা, ভাল্লুকটা দাগময়, আমরা আরেকবার শিক্ষিত হচ্ছি
তারা তোমাকে তাদের মতো আবার বানিয়ে দেবে` },

  { title:"লিচটওয়াং থেকে", text:
`রাত তাকে চড়ছে সে তার চেতনা ফিরে পায়
এই অনাথপট্টি তার পতাকা, আর কখনো ছাইদানির দিকে যাব না
যেটা তাকে সোজা রাখে
এটা যেন, এটা যেন ইউরোপের চিরসবুজ ঝোপ থেকে
ঝুলন্ত কমলালেবু
এই ঝুলে থাকা কোন কাজেই আসলো না
কিন্তু তার প্রথম জন্মদাগ
ফুটে উঠলো রহস্যময় চামড়ায় মোজেসের নির্দেশের মতো` },

  { title:"হাতগুলো", text:
`দাও, দিয়ে দাও, সরু লিপি দিয়ে নোংরা করা চূর্ণ পাথর আমাদের কথপোকথনগুলো চূড়া থেকে চুড়ায় ঘুরে বেড়াচ্ছে
আগুনের অনুপযুক্ত বাতাস ছিড়ে নিতে নিতে
একটা দাগ এদের চুল আচড়ে দেয়
মাথা চুদে যাওয়া স্নায়ুর রক উৎসবে
উত্তর গোছানোর যত্নে` },

  { title:"", text:
`আমরা শুয়ে ছিলাম গভীর একটা দাগের ওপর
সময়ের ধাক্কায় শেষ পর্যন্ত তুমি উঠে গেলে
কিন্তু আমরা তোমাকে নিয়ে অন্ধকারেও কিছু খারাপ ভাবতে পারিনি
আলোর উদাহরন গুলো ছুটি নিচ্ছে` },

  { title:"", text:
`এটা সেটা
যেটা আমাদেরকে একত্রিত করে
শুরুর মুহুর্তে আমাদের ছিটকে দেয়
পৃথিবীর হিমবাহ, সুর্যের রিমোট, আবছা ঝঙ্কার` },

  { title:"ব্রঙ্কসে আমরা দুজন", text:
`যদি এগুলোর মধ্যে থেকে একটা পাথর দিয়ে দিতে হয় কোনটা তাকে চুপ করিয়ে রাখবে? এখানে বা কাছাকাছি রাখবে?
বৃদ্ধ মানুষটার লাঠির মধ্যে
এটা খুলে যায় একটা ক্ষতর মতো
যেখানে তোমাকে ডুবে যেতে হবে একা
আমার চিৎকারের থেকে দূরে
যেটা ইতিমধ্যেই খুবলে তোলার পর সাদা হয়ে গ্যাছে` },

  { title:"টোডেনবার্গ", text:
`আর্নিকা, উজ্জ্বল চোখ
কুয়োর ভেতরে ঢেউ
উপরে নক্ষত্রখচিত মৃত্যু
কুঁড়েঘরে সেই রেখা
আমার আগে এই বইটা কে নিয়েছিল?
বইয়ের ভেতরে সেই দাগগুলো আবার উত্তেজিত করছে আমাকে
চিন্তাশিল মানুষের হৃদয়ে শব্দ ফিরে আসছে
কাঠের আস্তাবল, অসমান অর্কিড এবং অর্কিডের স্তূপ একাকী মৃতদেহ নিয়ে কথা বলবো না পরে পরিস্কার কিছু ফিরিয়ে দেব কে আমাদের চালিয়ে নিয়ে যাচ্ছে? সেই আমাদের কথা শোনে নিস্পৃহ পিচ ঢালা রাস্তার অর্ধেক জুড়ে হেঁটে যাই উচ্চতার প্রান্তরে
অনিচ্ছায় ভেজা
যেহেতু ওক গাছগুলোও জ্বলছে
আমি বইটা চিবিয়ে খাচ্ছি এর পরিচয়পত্র সমেত` },



  { title:"", text:
`এশিয়ার একজন ভাইকে
যে বন্দুকেরা নিজেরাই নিজেদেরকে বানায়
স্বর্গের দিকে তাদের মুখ ঘোরানো
দশজন সন্ত্রাসবাদী হাই তুল তুলছে
গুলি করছে ফুলগুলো আকস্মিক শান্তির আবহে একমুঠো ভাত
যতক্ষন না মৃত্যু তোমার প্রকৃত বন্ধু হচ্ছে -` },

  { title:"", text:
`তুমি কিভাবে আমার ভেতরে মরছো?
একদম শেষ পৃষ্টায় খুলে গ্যাছে নিঃশ্বাসের গিঁট
আমরা সেখানেই আছি জীবনের পঙতি টাঙ্গিয়ে...` },

  { title:"", text:
`আমি এখনো তোমাকে দেখতে পাই প্রতিধ্বনি
যেটা এন্টেনায় ধরা পড়ে, শব্দ-
বিচ্ছেদের সীমান্তে তোমার মুখ হঠাৎ লজ্জা পায়
যখন হঠাৎ সেখানে লণ্ঠনের আলোর মতো আলো আমার ভেতর জ্বলছে...
যখন ব্যাথায় কাতর একজন বলে "আর কখনো নয়"` },

  { title:"", text:
`যখন অন্তহীনতা তার মুখে অতীতের থাপ্পড় মেরে চলে গেল
যখন অগ্নিকান্ড নিভে গ্যাছে সবাইকে মোমবাতি করে দিয়ে
একটি হরিৎ যেটা এখানের নয়, যেটা পাথরের চোয়াল দিয়ে ঢাকা
যেটা একটা অনাথ শিশু পুতছে এবং আবার পুঁতছে...` },

  { title:"১২", text:
`একজন আইরীশ মেয়ে স্থাপত্য হয়ে গেল বিচ্ছেদের পর আমি দুরন্তের থেকেও বেশি দ্রুত
তার তাকানোর নীলাভ পদ্ধতি তাকে
এফোঁড় ওফোঁড় করে দেখতে পাচ্ছি
একইজিনিস নিয়ে তার জয় এবং পরাজয়
তুমি চোখে আঙুল ঢুকিয়ে দেওয়া চুল্লি` },

  { title:"", text:
`আর কোন অর্ধেক কাঠ নয়
এখানে বলির কাঠগড়ায় কোন উপনিবেশীয় প্রসঙ্গ নেই
সীমান্তের কুয়াশা এবং তার গন্ধ
সেই বিভাগগুলোকে চালু করে
এবং সড়কচিহ্নগুলোর প্রতিক্ষণতা
তাদেরকে মৃত ঘোষনা করছে` },

  { title:"ওরানিয়েন ট্রেসি", text:
`আমার হাতে টিন গজিয়ে ওঠে
আমি জানি না কি করবো
কারোর থেকে উৎসাহিত হওয়ার আমার দরকার নেই তার কোন উৎসাহ নেই আমাকে পড়ার
যদি এখন অটিজেস্কির মদের শেষ গ্লাসটা ফিরে পাওয়া যেত
আমি টিনের টুকরোকে তার থেকে কিছু শিখতে বলতাম একজন তীর্থযাত্রী হ্যালান দিয়ে আছে পাথরের দেয়ালে সময়কে হারিয়ে দিচ্ছে...` },

  { title:"মিশে যাওয়া", text:
`ঠিক আছে অসভ্যতা করা যায়
উপরে দুটো পোদের দিবাস্বপ্ন
ছাইদের চূর্নতার আংটি প্রতিটা নিঃশ্বাসে জড়িয়ে
সেই ঘর যেখানে তোমাকে ফেলে রেখে এসেছি
হামাগুড়ি দিয়েছি তোমাকে ছোঁয়ার জন্য
হৃদয় নির্দেশ দেয় সেই তুষারকে
যা আমদের দ্রুত জমিয়ে দিত
ব্যাবচ্ছেদের মুখ-গহ্বরে
পেচ্ছাপের মাঠে তোমার জন্য কোন ফুল নেই
এবং আমি একটা পান্ডুলিপী বইছি
গোল কাঠের টুকরোর থেকে কোণ মূল্যবান কথা শোনা যায় না
এবং কোনো পরী বেরিয়ে আসে না মাটির বাড়ি থেকে` },

  { title:"", text:
`ফাঁপা কন্ঠস্বর আছড়ে পড়ে আন্তরিকতার গভীরতা থেকে
শব্দ নেই আর কিছু নেই
একটা অনন্য নাম ঘিরে যেকারোর
গেঁথে আছে তোমার পতনের জন্য দায়ী
গেঁথে আছে তোমাকে ওড়াবে বলে
পৃথিবীর কালশিটে শস্য -` },

  { title:"", text:
`নিষ্ঠুর ভবিষ্যত আমি তোমার দিকে যাওয়ার রাস্তার নিলাম করেছি
আমার নীরবতা বাসা বাঁধে তোমার মধ্যে
আমরা শান্ত জায়গায় সঙ্গীত
সম্প্রতি অমরত্বের সুর ঘেটে গ্যাছে
আড়ালে চলে যায় প্রাসঙ্গিক ভবিষ্যত আদর
আমরা ভ্রমণ করি
সব থেকে সেরা হলো শব্দের শেষ বাটিটাও আমাদের স্বাগত জানায়
উগ্র হৃদয়ের গতি মহাকাশের বাইরে ঝাঁপায়
পৃথিবীর অক্ষ রেখার টানে ফিরে আসে...` },

  { title:"", text:
`অভ্র আমার চোখের মধ্যে সম্মানিত
তুমি আর সেখানে থাকোনা
এড়িয়ে যাও কবরগুলোকে আর সেগুলোতে যারা শুয়ে আছে
এড়িয়ে যাও জেগে ওঠো আর হাটো
তোমার হাতের পাথুড়ে এলাকা গুলোয়
তাদের স্বপ্ন নিয়ে
বাতিল উপমা গুলো নিয়ে চিন্তা করো
আমার অস্থায়ী হাড়ের আঁশ, মহান ভবঘুরে কাটা চামচের দিকে তাকায়
তোমার কথা ভাবছি তিনবার এবং নবার` },


  { title:"ঝাঁপ শতাব্দী", text:
`সেকেন্ড টপকাচ্ছি জন্ম টপকাচ্ছি মৃত্য টপকাচ্ছি
জমানো মধুর চাঁক, চিপসে বসানো কামড়
বার্লিনে বসে লেখা একঘেয়ে কবিতাগুলো উলটো পাগলাগারদ
অসংরক্ষিত অনিমন্ত্রিত অস্তিত্ব
জীবন্ত?
দেরী করে আসা শব্দের মধ্যে ঢুকে পড়ছি, কোটেশান
আকাশের বিস্ফোরণ ক্ষমতাকে বাচিয়ে রাখছি
দুটো বাক্য একটা আগুনের শিখার
অনুভূতি যেন তুষারের বিপথগামীতা
শান্ত নক্ষত্র যেন হিমোগ্লোবিন...` },

  { title:"", text:
`কাজে বেশি ডুবে যেও না
কাউকে দূরে পাঠিও না দাড়াও এর মধ্যে এসে
ভেতরে ঢোকো নিঃস্বতার দ্বারা পুনরাবিষ্কৃত
তোমার প্রার্থনা কাউকে ভারী করে নি
পান্ডুলীপির অতীত চেহারার টুকরো অংশ
কেউ ছিনিয়ে নিতে পারবে না
বাড়িতে থাকলে আমি তোমাকে বানাই
সব কাজ ফেলে রেখে -` },

  { title:"", text:
`আমার ঠোটের দিকে নয় তোমার মুখের দিকে তাকাও দরজার দিকে অপরিচিত অতিথীর জন্য তাকিয়ে থেকো না
চোখের ভেতরে ডুবে যেও না কান্না খোজার জন্য
সাতটা রাত রক্তাক্ত রক্তের লোভে
সাতটা হৃদয় গভীরভাবে কাতর অনুভুতি নিয়ে কড়া নাড়ছে
একটা ঝর্ণাকে থেতলে দিচ্ছে সাতটা গোলাপ` },

  { title:"", text:
`উঁচু দরজা
একটা পরী ঘরের এপ্রান্ত থেকে ওপ্রান্তে হাটছে
তুমি দাড়িয়ে আছো একটা বন্ধ বইয়ের পাশে
নিশ্চুপ,
আমি আরো ক্ষুধার্ত
দুবার খুজে পেলাম নরক
ঝামেলা প্রবণ তার যমজ শরীরে` },

  { title:"", text:
`অন্ধকার থেকে অন্ধকারে
তুমি চোখ খুললে আমি আমার অন্ধকার জীবন দেখি ভেবেছিলাম এটা বিছানা থেকে চুইয়ে পড়ছে
সেখানে আমার জন্য কিছু নেই শুধু ঠোট ছাড়া

এটা কি কোনো ফেরেস্তা?
তোমাকে কে বানিয়েছে?
জেগে আছো?
কার গড়াচ্ছে প্রস্রাব আমার পাহাড়ে-
নৌকা চালকদের সৌজন্যতায়!` },

  { title:"একটা কিছুর মধ্যে মন দিয়ে ডুবছি", text:
`ফেব্রুয়ারির তেরো তারিখ, সবকিছু গুলিয়ে যাচ্ছে হৃৎপিণ্ডে একটা মুখ গজিয়ে ওঠে তোমার সমসাময়িক প্যারিসের আঞ্চলিক কবিরা তাদের দলে পারসিক কেউ নেই

ছোট একটা ভেড়া তার বাঁদিকে, সে অঙ্ক জানে না হুসেস্কা থেকে আসা বুড়ো লোকটা তার কুকুরের সাথে হাটছিল
মাঠের ভেতর, হাপিয়ে যাচ্ছিল
আকাশে দড়ি বেঁধে আত্মহত্যা করেছিল
মানুষের আদর্শকে জিতিয়ে দেওয়ার জন্য
আমাদের হাতদুটো কথা বলছে তার প্রয়োজনীয় শব্দদের সাথে
কথাগুলো স্প্যানিশে লিখছি আর এটার মধ্যে আছে ক্রুজারের বরফে চোবানো মেরুজ্যতি, বেশ্যাদের হাত ধরার ধরণ
চোখ থেকে কাপড় খুলে গ্যাছে শব্দদের প্রশিক্ষণে
প্রেটোপলিস তোমাকে ঘিরে নাচতে থাকা শহরকে কখনো ভুলবো না
তুরস্কের গ্রামগুলো তোমার হৃদয়ের খুব কাছকাছি শুয়ে স্বপ্ন দেখতো` },

  { title:"২৫", text:
`পেঁচাদের ঝগড়ায়, কাছাকাছি ছড়ানো আছে ক্ষত
রক্তে ভেসে যাওয়া হাত, বিশ্বাসঘাতকতার সবচেয়ে টাটকা স্মৃতি
উপরে বন্দুক পরীক্ষা করার জায়গায়
দেয়ালদের ফুটো ফুটো করে দিচ্ছিল কেউ
তাকে দেখা যাচ্ছে আবার, সেই ছন্দবদ্ধ গানের কথারা প্রিয় প্লাজমা হো হো পুরোহিতের বরফ তাই তাদের মন্দিরও টাটকা
একটা ক্ষমতালোভী চাঁদ কিছুটা উজ্জ্বল রাতে কিছুই হারিয়ে যায় নি
হো হো সানা, পেঁচাদের ঝগড়া শুনে কথা থেমে যায় আমাদের
দিনটা ধূসর, জলে মুখ ডুবিয়ে এইসব কবিতা লেখা যেত...` },

  { title:"এক চোখ খোলা", text:
`সময়গুলো মে মাসের রঙীন, ঠান্ডা
তাদের নাম ধরে ডাকার কোন দরকার নেই, উষ্ণতা ঘুমের মধ্যে চিৎকার করছে
মানুষের গলার আওয়াজ শোনা যাচ্ছে না
রেটিনার ব্যথায় কাঁদছি
চোখের ঢাকনা
তার রাস্তা আটকাতে পারে নি
চোখের পাতাদের ভ্রুক্ষেপ নেই কে ভেতরে ঢুকছে চোখের জল অর্ধেক সত্যি
ধারালো দৃষ্টি আসা যাওয়া করছে গলিতে
তোমার বাড়ির ছবি একে দিচ্ছে হাতের মুঠোয় -` }
];

/* ================= NUMBER FIELD ================= */
const bnDigits = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
function toBn(n){ return String(n).split('').map(d => bnDigits[+d]).join(''); }

const numbersField = document.getElementById('numbersField');
const seeds = [];    // button elements
const panels = [];   // panel elements
const wraps = [];    // num-wrap / photo-wrap elements (for re-centering on open)
const wrapJitter = []; // the horizontal scatter offset (px) for each wrap, 0 for none

/* deterministic pseudo-random, seeded by index so layout is stable on reload */
function pr(seed, salt){
  const x = Math.sin(seed * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/* cluster sizes: tight groups of a few numbers, then a gap, then the next group */
const clusterSizes = [1, 3, 1, 2, 3, 1, 4, 2, 3, 2, 4, 2, 1];
const alignments = ['align-left', 'align-right', 'align-center'];

let idx = 0;
clusterSizes.forEach((size, ci) => {
  const cluster = document.createElement('div');
  cluster.className = 'cluster ' + alignments[ci % alignments.length];

  for (let k = 0; k < size && idx < poems.length; k++, idx++){
    const i = idx;
    const p = poems[i];

    const wrap = document.createElement('div');
    wrap.className = 'num-wrap';
    const jitter = Math.round((pr(i, 20) * 30) - 15);
    wrap.style.marginTop = jitter + 'px';

    /* scatter some shapes further toward the left/right edges, more so for lone shapes in a cluster */
    const edgeBoost = window.innerWidth > 640 ? (size === 1 ? 2.4 : 1) : 0.4;
    const jitterX = Math.round(((pr(i, 35) * 90) - 45) * edgeBoost);
    wrap.style.transform = `translateX(${jitterX}px)`;
    const btn = document.createElement('button');
    btn.className = 'num-seed';
    btn.type = 'button';
    const angle = Math.round((pr(i, 15) * 90) - 45);
    btn.style.setProperty('--rot', angle + 'deg');
    btn.setAttribute('aria-label', 'কবিতা ' + toBn(i + 1) + (p.title ? ', ' + p.title : ''));
    btn.setAttribute('aria-expanded', 'false');

    const label = document.createElement('span');
    label.className = 'num-label';
    label.style.transform = `rotate(${-angle}deg)`;
    label.textContent = toBn(i + 1);
    btn.appendChild(label);

    /* inline accordion panel, anchored right under this specific shape */
    const panel = document.createElement('div');
    panel.className = 'poem-panel';

    const panelInner = document.createElement('div');
    panelInner.className = 'poem-panel-inner';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'poem-panel-close';
    closeBtn.setAttribute('aria-label', 'বন্ধ করুন');
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closePanel(i); });

    const num = document.createElement('div');
    num.className = 'poem-panel-number';
    num.textContent = 'কবিতা ' + toBn(i + 1);
    panelInner.appendChild(num);

    if (p.title){
      const t = document.createElement('div');
      t.className = 'poem-panel-title';
      t.textContent = p.title;
      panelInner.appendChild(t);
    }

    const txt = document.createElement('div');
    txt.className = 'poem-panel-text';
    txt.textContent = p.text;

    panelInner.appendChild(closeBtn);
    panelInner.appendChild(txt);
    panel.appendChild(panelInner);

    btn.addEventListener('click', () => handleSeedClick(i, btn));

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    cluster.appendChild(wrap);

    seeds.push(btn);
    panels.push(panel);
    wraps.push(wrap);
    wrapJitter.push(jitterX);
  }

  numbersField.appendChild(cluster);
});

/* ================= HANGING PHOTOGRAPH (poet bio) ================= */
(function(){
  const photoIndex = seeds.length; // continues right after the last poem

  const cluster = document.createElement('div');
  cluster.className = 'cluster align-center';

  const wrap = document.createElement('div');
  wrap.className = 'photo-wrap';

  const btn = document.createElement('button');
  btn.className = 'photo-seed';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'কবি পরিচিতি');
  btn.setAttribute('aria-expanded', 'false');

  const img = document.createElement('img');
  img.src = 'https://lh3.googleusercontent.com/d/1Un79mMLf3IWSzgtlxk7eKbpmeqFmKakA=w1000';
  img.alt = 'পল সেলিন';
  img.loading = 'lazy';
  btn.appendChild(img);

  const caption = document.createElement('span');
  caption.className = 'num-label';
  caption.textContent = 'পল সেলিন';
  btn.appendChild(caption);

  const panel = document.createElement('div');
  panel.className = 'poem-panel';

  const panelInner = document.createElement('div');
  panelInner.className = 'poem-panel-inner';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'poem-panel-close';
  closeBtn.setAttribute('aria-label', 'বন্ধ করুন');
  closeBtn.textContent = '✕';
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closePanel(photoIndex); });

  const t = document.createElement('div');
  t.className = 'poem-panel-title';
  t.textContent = 'কবি পরিচিতি:';

  const txt = document.createElement('div');
  txt.className = 'poem-panel-text';
  txt.textContent = 'পল সেলিন ১৯২০ সালে রোমানিয়ায় এক জার্মান জিউ পরিবারে জন্মেছিল। ১৯৩৮ সালে প্যারিসে মেডিসিন পড়তে এসেও দ্বিতীয় বিশ্বযুদ্ধ শুরু হওয়ার কারনে তাকে রোমানিয়া ফিরে যেতে হয়, এবং যুদ্ধ চলাকালীন লেবারক্যম্পে কাজ করতে হয়, তখন তাঁর বাবা আর মা দুজনেই বন্দী ছিলেন কনসেনট্রেশান ক্যাম্পে। সেখানেই বাবা অসুস্থ হয়ে মারা যান এবং তার মাকে শ্রম করার ক্ষমতা হারানোর জন্য গুলি করে মারা হয়। পড়ে লেবারক্যম্প থেকে পালিয়ে প্রথমে ভিএনা পরে স্থায়ীভাবে প্যারিসে থাকতে শুরু করে এবং বিশ্ববিদ্যালয়ে জার্মান ভাষা ও সাহিত্য পড়ানোর কাজ পায় এবং একইসাথে অনুবাদকের কাজ করার জন্য তখন সেলিন ভালো মাইনে পেত। কমপক্ষে ছটা ভাষা তার জানা ছিল। সিলিন অনুবাদ করেছে রবার্ট ফ্রস্ট, আর্তুর র‍্যাবো, চার্লস বোদলেয়ার এর কবিতা জীবনের বেশিরভাগ সময়টাই তার প্যরিসে কেটেছে, কিন্তু নিজে সবসময় কবিতা লিখেছে জার্মান ভাষায়। পল সেলিন এর কবিতার অনুবাদগুলি আশীষ সাহার অনুবাদ কাব্যগ্রন্থ "ঘরের মধ্যে বৃষ্টি পড়ছে"-থেকে সংগৃহীত। ১৯৭০-এ পল সেলিন আত্মহত্যা করে। তার কবিতা স্যুররিয়াল, জ্যন্ত, যেন সবকিছুই একটা দীর্ঘ উন্মাদনার প্রতিফলন, এই একবিংশ শতাব্দীতে সেলিনের কবিতার প্রয়োজনীতা অপরিসীম।';

  panelInner.appendChild(closeBtn);
  panelInner.appendChild(t);
  panelInner.appendChild(txt);
  panel.appendChild(panelInner);

  btn.addEventListener('click', () => handleSeedClick(photoIndex, btn));

  wrap.appendChild(btn);
  wrap.appendChild(panel);
  cluster.appendChild(wrap);
  numbersField.appendChild(cluster);

  seeds.push(btn);
  panels.push(panel);
  wraps.push(wrap);
  wrapJitter.push(0);
})();

/* ================= ACCORDION / SHAPE-ANCHORED DROPDOWN LOGIC ================= */
let openIndex = null;

/* Every panel opens centered on the SAME exact horizontal point — the center of the
   poem field itself — instead of centering under its own shape. Shapes are scattered
   left/right/center across the page, so anchoring per-shape made some panels (like #5)
   crowd into a corner; this keeps every panel landing in the same middle spot, clamped
   just enough to stay fully on-screen on narrow viewports. */
function keepPanelOnscreen(panel, wrap){
  const margin = 12;
  const container = document.querySelector('.field-wrap');
  const containerRect = container.getBoundingClientRect();
  const wrapRect = wrap.getBoundingClientRect();
  const panelWidth = panel.getBoundingClientRect().width || panel.offsetWidth;

  let targetCenter = containerRect.left + containerRect.width / 2;
  const minCenter = margin + panelWidth / 2;
  const maxCenter = window.innerWidth - margin - panelWidth / 2;
  targetCenter = Math.min(Math.max(targetCenter, minCenter), maxCenter);

  const wrapCenter = wrapRect.left + wrapRect.width / 2;
  const shift = targetCenter - wrapCenter;
  panel.style.transform = `translateX(calc(-50% + ${shift}px))`;
}

function openPanel(i){
  if (openIndex !== null && openIndex !== i){
    closePanel(openIndex, true);
  }

  const btn = seeds[i];
  const panel = panels[i];
  const wrap = wraps[i];

  btn.classList.add('active');
  btn.setAttribute('aria-expanded', 'true');
  panel.classList.add('open');
  panel.style.maxHeight = panel.scrollHeight + 'px';

  openIndex = i;

  /* bring this shape into a comfortable view without overshooting past the top of the page */
  requestAnimationFrame(() => {
    keepPanelOnscreen(panel, wrap);
    btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  refreshThreadsSoon();
}

function closePanel(i, skipStateReset){
  const btn = seeds[i];
  const panel = panels[i];

  panel.style.maxHeight = panel.scrollHeight + 'px';
  requestAnimationFrame(() => {
    panel.style.maxHeight = '0px';
  });
  panel.classList.remove('open');
  btn.classList.remove('active');
  btn.setAttribute('aria-expanded', 'false');

  /* land back at the top of this shape rather than leaving the page
     scrolled to wherever the (now-collapsed) panel used to end — but only
     when the user actually closed it, not when we're switching to a
     different panel (that case scrolls to the newly-opened one instead) */
  if (!skipStateReset){
    requestAnimationFrame(() => {
      btn.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (!skipStateReset) openIndex = null;

  refreshThreadsSoon();
}

function handleSeedClick(i, btn){
  btn.classList.remove('zap');
  void btn.offsetWidth;
  btn.classList.add('zap');
  setTimeout(() => btn.classList.remove('zap'), 340);

  if (openIndex === i){
    closePanel(i);
  } else {
    openPanel(i);
  }
}

/* keep panel height correct, and its horizontal position centered, if the viewport is resized while open */
window.addEventListener('resize', () => {
  if (openIndex !== null){
    const panel = panels[openIndex];
    panel.style.maxHeight = panel.scrollHeight + 'px';
    keepPanelOnscreen(panel, wraps[openIndex]);
  }
});

/* ================= FULL-PAGE CONNECTING THREAD WEB ================= */
const threadLayer = document.getElementById('threadLayer');
const svgNS = 'http://www.w3.org/2000/svg';

/* Perf note: instead of tearing down and rebuilding every <line> element on
   every open/close/resize (which was the main cause of jank on mobile), the
   SVG and its <line> elements are created ONCE and then simply have their
   x1/y1/x2/y2 attributes updated in place on every refresh. Same exact
   visual result, far less DOM churn / garbage collection. */
let threadSvg = null;
let threadLineEls = [];

function computeLinePairs(points, docWidth, docHeight){
  const heroBottom = document.querySelector('.hero').getBoundingClientRect().bottom + window.scrollY;
  const tickerTop = docHeight - 84;

  const lines = [];

  /* 1) a connecting chain through every single shape, guarantees nothing is left isolated */
  for (let i = 0; i < points.length - 1; i++){
    lines.push([points[i], points[i + 1]]);
  }

  /* 2) a few extra cross-links between nearby and far shapes — thinned down further,
     the base chain above already guarantees every shape stays connected */
  const extra = Math.round(points.length * 0.15);
  for (let k = 0; k < extra; k++){
    const a = Math.floor(pr(k, 501) * points.length);
    let b = Math.floor(pr(k, 907) * points.length);
    if (a === b) b = (b + 1) % points.length;
    lines.push([points[a], points[b]]);
  }

  /* 3) a light scatter of threads reaching in from the left edge, right edge, below the
     hero title, and above the ticker */
  const edgeCount = Math.max(3, Math.round(points.length * 0.08));
  for (let k = 0; k < edgeCount; k++){
    const p = points[Math.floor(pr(k, 111) * points.length)];

    /* left edge */
    lines.push([p, { x: 0, y: heroBottom + pr(k, 222) * (tickerTop - heroBottom) }]);
    /* right edge */
    lines.push([p, { x: docWidth, y: heroBottom + pr(k, 333) * (tickerTop - heroBottom) }]);
  }

  const topBottomCount = Math.max(2, Math.round(points.length * 0.05));
  for (let k = 0; k < topBottomCount; k++){
    const p1 = points[Math.floor(pr(k, 444) * points.length)];
    const p2 = points[Math.floor(pr(k, 555) * points.length)];
    /* just under the hero title background */
    lines.push([p1, { x: pr(k, 666) * docWidth, y: heroBottom }]);
    /* just above the button slider */
    lines.push([p2, { x: pr(k, 777) * docWidth, y: tickerTop }]);
  }

  return lines;
}

function buildThreadWeb(){
  /* collapse the thread layer before measuring — otherwise its own height (set at
     the end of this function) leaks into document.documentElement.scrollHeight and
     the page can only ever grow taller over time, never shrink back down once a
     panel that pushed the layout closes again. This is what caused the growing
     dead-space gap after the last shape. */
  threadLayer.style.height = '0px';

  const docWidth = document.documentElement.clientWidth;
  const docHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);

  /* center point of every shape, in document (page) coordinates */
  const points = seeds.map((btn) => {
    const r = btn.getBoundingClientRect();
    return {
      x: r.left + r.width / 2 + window.scrollX,
      y: r.top + r.height / 2 + window.scrollY
    };
  });

  const lines = computeLinePairs(points, docWidth, docHeight);

  threadLayer.style.height = docHeight + 'px';

  if (!threadSvg){
    /* first run: create the SVG + all line elements once */
    threadSvg = document.createElementNS(svgNS, 'svg');
    lines.forEach(() => {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('stroke', 'var(--thread)');
      line.setAttribute('stroke-width', '1.3');
      line.setAttribute('opacity', '0.45');
      threadSvg.appendChild(line);
      threadLineEls.push(line);
    });
    threadLayer.appendChild(threadSvg);
  }

  threadSvg.setAttribute('width', docWidth);
  threadSvg.setAttribute('height', docHeight);

  /* line count is deterministic (based on seeds.length) and never changes
     after first build, so we can safely just update attributes in place */
  for (let idx = 0; idx < lines.length; idx++){
    const [p1, p2] = lines[idx];
    const line = threadLineEls[idx];
    line.setAttribute('x1', p1.x);
    line.setAttribute('y1', p1.y);
    line.setAttribute('x2', p2.x);
    line.setAttribute('y2', p2.y);
  }
}

/* Keeps every thread endpoint glued to its shape for the duration of the panel's
   open/close animation, instead of waiting until it settles — so nothing ever looks
   disconnected while a dropdown is mid-load. Safe to run every frame now that the
   line count above has been thinned right down. */
let threadAnimFrame = null;
let threadAnimStopAt = 0;

function refreshThreadsSoon(){
  if (document.hidden) return; /* skip work while tab isn't visible */
  threadAnimStopAt = performance.now() + 450; /* covers the .36s max-height transition + settle */
  if (threadAnimFrame) return; /* a sync loop is already running, it'll pick up the new stop time */

  const step = () => {
    buildThreadWeb();
    if (performance.now() < threadAnimStopAt && !document.hidden){
      threadAnimFrame = requestAnimationFrame(step);
    } else {
      threadAnimFrame = null;
    }
  };
  threadAnimFrame = requestAnimationFrame(step);
}

requestAnimationFrame(() => requestAnimationFrame(buildThreadWeb));

let threadResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(threadResizeTimer);
  threadResizeTimer = setTimeout(buildThreadWeb, 200);
});

/* rebuild once fonts finish loading (label/shape sizes can shift slightly) */
if (document.fonts && document.fonts.ready){
  document.fonts.ready.then(buildThreadWeb).catch(() => {});
}

/* rebuild once when the tab becomes visible again, in case sizes shifted while hidden */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) buildThreadWeb();
});

/* ================= CONTRIBUTE POPUP ================= */
const popupOverlay = document.getElementById('popupOverlay');
const popupClose = document.getElementById('popupClose');

let contributionTimer; const showContribution=()=>popupOverlay.classList.add('show'); const hideContribution=()=>{if(!popupOverlay.classList.contains('show'))return;popupOverlay.classList.remove('show');clearTimeout(contributionTimer);contributionTimer=setTimeout(showContribution,180000);}; contributionTimer=setTimeout(showContribution,240000);
popupClose.addEventListener('click', hideContribution);
popupOverlay.addEventListener('click', (e) => { if (e.target === popupOverlay) hideContribution(); });

/* ================= TICKER ================= */
(function(){
  const wrapper = document.getElementById('tickerWrapper');
  const ticker  = document.getElementById('ticker');

  let autoSpeed = 0.6;
  let pos = 0;
  let dragging = false;
  let startX = 0;
  let startPos = 0;
  let halfWidth = 0;
  let dragMoved = false;
  let running = true; /* paused while tab is hidden, to save CPU/battery */

  function measure(){ halfWidth = ticker.scrollWidth / 2; }
  measure();
  window.addEventListener('resize', measure);

  function wrapPos(){
    if (halfWidth <= 0) return;
    if (pos <= -halfWidth) pos += halfWidth;
    if (pos > 0) pos -= halfWidth;
  }

  function render(){ ticker.style.transform = 'translateX(' + pos + 'px)'; }

  function frame(){
    if (!dragging && running){
      pos -= autoSpeed;
      wrapPos();
      render();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
  });

  function dragStart(clientX){
    dragging = true;
    dragMoved = false;
    startX = clientX;
    startPos = pos;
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

  wrapper.addEventListener('mousedown', (e) => { dragStart(e.clientX); e.preventDefault(); });
  window.addEventListener('mousemove', (e) => { if (dragging) dragMove(e.clientX); });
  window.addEventListener('mouseup', dragEnd);

  wrapper.addEventListener('click', (e) => {
    if (dragMoved){ e.preventDefault(); e.stopPropagation(); }
  }, true);

  wrapper.addEventListener('touchstart', (e) => { dragStart(e.touches[0].clientX); }, {passive:true});
  wrapper.addEventListener('touchmove', (e) => { dragMove(e.touches[0].clientX); }, {passive:true});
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
