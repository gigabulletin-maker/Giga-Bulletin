/* Single source of truth for the Giga Translation cards and homepage dial. */
(function(){
/* ============================================================
   এখানে নতুন কবি/লেখক যোগ করুন — একদম সহজ পদ্ধতি।
   প্রতিটি লাইনে ৫টি জিনিস, "|" চিহ্ন দিয়ে আলাদা করা থাকবে, এই ক্রমে:

   driveId | link | কবির নাম | অনুবাদকের নাম | ভূমিকা(ঐচ্ছিক)

   # দিয়ে শুরু করা লাইন বা ফাঁকা লাইন বাদ যাবে (নোটের জন্য ব্যবহার করুন)।
   নতুন এন্ট্রি যোগ করতে শুধু নিচে একটা নতুন লাইন বসান, JS নিয়ে ভাবার দরকার নেই।
   ============================================================ */
const POETS_RAW = `
1fw_xJT307O2N4k1uF8X6RuIqMRf2n5JB | /giga-translation/poetry-of-arthur-rimbaud/ | জাঁ আর্তুর র‍্যাঁবো | অগ্নিভ ভট্টাচার্য্য | কবি
1Un79mMLf3IWSzgtlxk7eKbpmeqFmKakA | /giga-translation/poetry-of-paul-celan/ | পল সেলিন | আশীষ সাহা | কবি
1TLH3dRGP3vo3jrUy472PDdx1xFhh9W-l | /giga-translation/poetry-of-rainer-maria-rilke/ | রাইনার মারিয়া রিলকে | শুভদীপ সান্যাল | কবি
1SZB4GFdDlhMkCs1mRXK_aVeYp3aAPPAD | /giga-translation/poetry-of-heberto-padilla/ | হারবার্তো প্যাদিয়া | সৌমাল্য চট্টোপাধ্যায় | কবি
1yYwpTFyenXk--t2MPorC2meh6vluRCE3 | /giga-translation/poetry-of-leonard-cohen/ | লিওনার্ড কোহেন | অগ্নিভ ভট্টাচার্য্য | কবি
1Mg4lpmlQF9q4whnbhMLA8a1Y_lH7UqUz | /giga-translation/poetry-of-hanshan/ | হানশান | শুভদীপ মৈত্র | কবি
1O-wPC9dk4IPTpk1DoBFEBLPm7FlLzCXa | /giga-translation/poetry-of-gagan-gill/ | গগন গিল | সব্যসাচী রায় | কবি
1DzT5kdubsDAtPbPsa_WcEcDKtD-m0XAT | /giga-translation/poetry-of-charles-bukowski/ | চার্লস বুকাওস্কি | সব্যসাচী রায় | কবি
1P2fqBrLCXhebteDC3n9exD_7yWZvND84 | /giga-translation/story-of-sadat-hasan-manto/ | সাদাত হাসান মান্টো | সব্যসাচী সেন | লেখক
1H29Y21C0WEmkhWpFqO50GoA8CgPlhrt7 | /giga-translation/poetry-of-vladimir-mayakovsky/ | ভ্লাদিমির মায়াকোভস্কি | অগ্নিভ ভট্টাচার্য্য | কবি
1OKPSD868et0y00Ag7LGucrspyJku5i23 | /giga-translation/poetry-of-steven-seidenberg/ | স্টিভেন সেডেনবার্গ | উজ্জ্বল বন্দ্যোপাধ্যায় | কবি
1kgALs7cD6B6fv0Rkz6jxOgq-w_cI-eGt | /giga-translation/story-of-chuck-palahniuk/ | চাক পালানিউক | রৌনিক রায় | লেখক
1zIyd7AlVQYWZfSxPAcNpPsS0fX4Lcp9D | /giga-translation/poetry-of-friedrich-nietzsche/ | ফ্রেডরিখ নীৎসে | শুভদীপ সান্যাল | কবি
102Y1e7TMH09eggyMauMkCdHeIYr6zRb3 | /giga-translation/poetry-of-oktay-rifat/ | ওকতায় রিফাত | সব্যসাচী রায় | কবি
1HuZFrffLEEO6fmhOqkiuc3_30hUPbrzy | /giga-translation/poetry-of-orhan-veli/ | ওর্হান ভেলি | সব্যসাচী রায় | কবি
1OeyVE7NganqvEZCYJ56wsKhdMuznr19D | /giga-translation/poetry-of-ono-no-komachi/ | ওনো নো কোমাচি | অগ্নিভ ভট্টাচার্য্য | কবি
1uAYp-gFYkkh1-_edm8aS9YDTb5lC7W3z | /giga-translation/poetry-of-robert-desnos/ | রবার্ট দেসনস | আশীষ সাহা | কবি
1ApxtNmk1zN2T9euZcHWBktZ1boy_PBmU | /giga-translation/poetry-of-melih-cevdet-anday/ | মেলিহ জেভদেত আন্দায় | সব্যসাচী রায় | কবি
1ge3Fvb-w_cKv7sdWQQiN1S08izPfmhZg | /giga-translation/poetry-of-wendy-guerra/ | ওয়েন্দে গেরে | উজ্জ্বল বন্দ্যোপাধ্যায় | কবি
1PQgbyMm3U36qgTkr0RJbnFCzLAgwQicf | /giga-translation/poetry-of-bob-kaufman/ | বব কফম্যান | শুভদীপ সান্যাল | কবি
1I0sUI8zkOfBkrOFIxCT72_U6pph-9dXt | /giga-translation/poetry-of-shimon-adaf/ | শিমোন আদাফ | সব্যসাচী রায় | কবি
11ehfnB5AfnHjjwE8wDMMtKqFdhE-5unM | /giga-translation/poetry-of-lawrence-ferlinghetti/ | লরেন্স ফের্লিনহেটি | সোমরাজ বন্দ্যোপাধ্যায় | কবি
1zy8CrtKU0UMS-wbQIIbmwWjjTI3n4WdE | /giga-translation/milan-kundera-the-book-of-laughter-and-forgetting-bengali-translation/ | মিলান কুন্দেরা | সব্যসাচী রায় | লেখক


1Fu17f6i-e0-hURTMJQYeV1LmxAP7VsE3 | /giga-translation/poetry-of-wanda-coleman/ | ওয়ান্ডা কোলম্যান |  | কবি
13fnZjAxxa0IG8uYm-TJiOR5JvzUT1s-j | /giga-translation/poetry-of-alejandra-pizarnik/ | আলেহান্দ্রা পিজার্নিক |  | কবি
1P9PcOHR0cGAIvWfyhZu4R4BpbaPeRCDZ | /giga-translation/poetry-of-willie-perdomo/ | উইলি পারডোমো |  | কবি
`;

function parsePoets(raw){
  return raw.split('\n').map(l=>l.trim()).filter(l=>l && !l.startsWith('#')).map(line=>{
    const [driveId,link,poetName,translatorName,role]=line.split('|').map(s=>s.trim());
    return {driveId,link,poetName,translatorName,role:role||'কবি'};
  });
}
window.GIGA_TRANSLATION_POETS = parsePoets(POETS_RAW);
})();
