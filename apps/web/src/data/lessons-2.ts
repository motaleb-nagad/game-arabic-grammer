// Nahw Quest — sections 28–53 (workbook pages 28–53)
const YN = [{k:'y',l:'Yes'},{k:'n',l:'No'}];
const NLT = [{k:'n',l:'Normal'},{k:'l',l:'Light'},{k:'t',l:'Lightest'}];
const CFO = [{k:'c',l:'Command'},{k:'f',l:'Forbidding'},{k:'o',l:'Observation'}];
const K3 = [{k:'ism',l:'Ism',ar:'اِسْم'},{k:'fil',l:"Fi'l",ar:'فِعْل'},{k:'harf',l:'Harf',ar:'حَرْف'}];

export const SECTIONS = [
{day:7,title:{en:'Harf of Nasb',bn:'নাসবের হারফ'},steps:[
 {t:'teach',kicker:'PAGE 28',title:'The harf of nasb makes its ism NASB',body:'Unlike the harf of jarr, it CAN tolerate a long-distance relationship:',rows:[['إِنَّ','certainly, for sure'],['أَنَّ','that'],['كَأَنَّ','as though, as if'],['لَٰكِنَّ','however'],['لَعَلَّ','so that, hopefully'],['لَيْتَ','alas (regret)'],['بِأَنَّ','because']],points:['إِنَّ + نِيْ can shrink: إِنَّنِيْ or إِنِّيْ · إِنَّنَا or إِنَّا']},
 {t:'drill',questions:[
  {p:'What does إِنَّ mean?',ar:'إِنَّ',options:['certainly, for sure','that','however'],a:0,why:'إِنَّ = certainly/indeed — it opens a sentence with emphasis. “That” is أَنَّ (hamzah with fathah) and “however” is لَٰكِنَّ.'},
  {p:'What does أَنَّ mean?',ar:'أَنَّ',options:['that','certainly','alas'],a:0,why:'أَنَّ = “that” (joining sentences: “know THAT…”). إِنَّ with kasrah is “certainly”, and “alas” is لَيْتَ.'},
  {p:'What does كَأَنَّ mean?',ar:'كَأَنَّ',options:['as though, as if','because','so that'],a:0,why:'كَأَنَّ = as though — كَ (like) glued to أَنَّ. “Because” is بِأَنَّ and “so that” is لَعَلَّ.'},
  {p:'What does لَٰكِنَّ mean?',ar:'لَٰكِنَّ',options:['however','until','hopefully'],a:0,why:'لَٰكِنَّ = however/but. “Until” is حَتَّىٰ (a harf of jarr!) and “hopefully” is لَعَلَّ.'},
  {p:'What does لَعَلَّ mean?',ar:'لَعَلَّ',options:['so that, hopefully','as if','for sure'],a:0,why:'لَعَلَّ = so that/hopefully: لَعَلَّكُمْ تَشْكُرُوْنَ “so that you may be grateful”. “As if” is كَأَنَّ, “for sure” is إِنَّ.'},
  {p:'What does لَيْتَ mean?',ar:'لَيْتَ',options:['alas (regret)','that','however'],a:0,why:'لَيْتَ = alas/if only — a word of regret. “That” is أَنَّ and “however” is لَٰكِنَّ.'},
  {p:'إِنَّا is short for…',ar:'إِنَّا',options:['إِنَّ + نَا (certainly we)','إِنَّ + نِيْ (certainly I)','أَنَّ + هَا'],a:0,why:'إِنَّ + نَا shrinks to إِنَّا: “certainly WE…” (إِنَّا أَنْزَلْنَاهُ). “Certainly I” shrinks to إِنِّيْ instead.'}
 ]},
 {t:'sort',prompt:'Does this contain a harf of nasb?',cats:YN,items:[{ar:'إِنَّ الْإِنْسَانَ',k:'y'},{ar:'لَعَلَّكُمْ تَشْكُرُوْنَ',k:'y'},{ar:'لَنْ نَدْعُوَ',k:'n',note:'لَنْ works on fi\'ls (light harf), not isms.'},{ar:'نَارٌ مُؤْصَدَةٌ',k:'n',note:'Mowsoof + sifah.'},{ar:'إِنَّا جَعَلْنَا',k:'y',note:'إِنَّا = إِنَّ + نَا.'},{ar:'كَأَنَّ فِيْ أُذُنَيْهِ وَقْرًا',k:'y'}]}
]},
{day:7,title:{en:'Quran Examples: Jarr & Nasb',bn:'কুরআনের উদাহরণ'},steps:[
 {t:'teach',kicker:'PAGE 29',title:'Harfs in the Quran',examples:[{ar:'بِالْمُؤْمِنِيْنَ',en:'with the believers — بِ'},{ar:'تَاللهِ',en:'“By Allah!” — تَ'},{ar:'كَعَصْفٍ مَأْكُوْلٍ',en:'like eaten straw — كَ'},{ar:'وَالْعَصْرِ',en:'By the passage of time! — وَ oath'},{ar:'حَتَّىٰ مَطْلَعِ الْفَجْرِ',en:'until the rise of dawn — حَتَّىٰ'},{ar:'إِنَّ اللهَ',en:'Certainly Allah — إِنَّ'},{ar:'لَعَلَّكُمْ تَشْكُرُوْنَ',en:'so that you may be grateful — لَعَلَّ'}]},
 {t:'drill',questions:[
  {p:'بِالْمُؤْمِنِيْنَ — why does الْمُؤْمِنِيْنَ end in -eena?',ar:'بِالْمُؤْمِنِيْنَ',options:['بِ is a harf of jarr — the plural shows its jarr form','It is the doer','إِنَّ made it nasb'],a:0,why:'بِ forces jarr, and the masculine plural\'s jarr form is -eena. A doer would be raf (-oona), and there is no إِنَّ anywhere here.'},
  {p:'تَاللهِ — what is happening?',ar:'تَاللهِ',options:['An oath: “By Allah!” — تَ is a harf of jarr','تَ means “you”','It is an idhafah'],a:0,why:'The swearing تَ works on Allah\'s name only and puts it in jarr (-i). It is not the pronoun prefix of a fi\'l, and one word cannot be an idhafah.'},
  {p:'كَعَصْفٍ مَأْكُوْلٍ — why is عَصْفٍ jarr?',ar:'كَعَصْفٍ مَأْكُوْلٍ',options:['كَ (like) is a harf of jarr','It is a mudaf','It is the detail of an act'],a:0,why:'كَ = “like”, a harf of jarr → عَصْفٍ takes -in. A mudaf would be LIGHT before another ism; a detail would be nasb (-an), not -in. مَأْكُوْلٍ then matches it as a sifah.'},
  {p:'وَالْعَصْرِ — what is this وَ?',ar:'وَالْعَصْرِ',options:['The connector “and”','A harf of jarr used for oaths','A harf of nasb'],a:1,why:'The oath وَ is a harf of JARR — that is exactly why الْعَصْرِ ends in -i. The connector “and” would change nothing, and a harf of nasb would give a fathah.'},
  {p:'حَتَّىٰ مَطْلَعِ الْفَجْرِ — why is مَطْلَعِ jarr?',ar:'حَتَّىٰ مَطْلَعِ الْفَجْرِ',options:['حَتَّىٰ (until) is a harf of jarr','It is a sifah','لَعَلَّ made it nasb'],a:0,why:'حَتَّىٰ = until, harf of jarr → مَطْلَعِ ends in -i (and then مَطْلَعِ الْفَجْرِ is an idhafah: “the rise OF dawn”). No لَعَلَّ here, and a sifah must FOLLOW something it matches.'},
  {p:'إِنَّ اللهَ — why does اللهَ end with a fathah?',ar:'إِنَّ اللهَ',options:['إِنَّ is a harf of nasb — its ism goes nasb','It is the doer','Harfs of jarr give fathah'],a:0,why:'إِنَّ makes its ism NASB → the fathah. A doer would be raf (dammah), and harfs of jarr give KASRAH, never fathah.'},
  {p:'لَعَلَّكُمْ تَشْكُرُوْنَ — what is لَعَلَّ doing to كُمْ?',ar:'لَعَلَّكُمْ',options:['Making the attached pronoun nasb — “so that YOU…”','Making it jarr','Nothing — كُمْ is independent'],a:0,why:'لَعَلَّ is a harf of NASB, so its attached pronoun كُمْ is nasb. Jarr needs an ism or harf of jarr — and an ATTACHED pronoun is never independent.'}
 ]}
]},
{day:8,title:{en:'Pointing Words',bn:'ইশারার শব্দ'},steps:[
 {t:'teach',kicker:'PAGE 30',title:'أَسْمَاءُ الْإِشَارَة',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['Near (m)','هَٰذَا','هَٰذَانِ','هَٰؤُلَآءِ'],['Near (f)','هَٰذِهِ','هَاتَانِ','هَٰؤُلَآءِ'],['Far (m)','ذَٰلِكَ','ذَانِكَ','أُوْلَٰٓئِكَ'],['Far (f)','تِلْكَ','تَانِكَ','أُوْلَٰٓئِكَ']],body:'Pairs change for nasb/jarr (هَٰذَيْنِ، هَاتَيْنِ) — the rest keep one form.'},
 {t:'drill',questions:[
  {p:'هَٰذَا points at…',ar:'هَٰذَا',options:['Near masculine singular — “this”','Near feminine singular','Far masculine singular'],a:0,why:'هَٰذَا = “this (m)” — near and masculine. The feminine near is هَٰذِهِ, and the far masculine is ذَٰلِكَ.'},
  {p:'هَٰذِهِ points at…',ar:'هَٰذِهِ',options:['Near feminine singular — “this (f)”','Near masculine singular','Far feminine singular'],a:0,why:'هَٰذِهِ = “this (f)”. The masculine is هَٰذَا, and the FAR feminine is تِلْكَ.'},
  {p:'هَٰذَانِ points at…',ar:'هَٰذَانِ',options:['These two (m)','These two (f)','Those two (m)'],a:0,why:'هَٰذَانِ = “these two (m)” — near masculine pair. The feminine pair is هَاتَانِ, and the far pair is ذَانِكَ.'},
  {p:'هَاتَانِ points at…',ar:'هَاتَانِ',options:['These two (f)','These two (m)','Those two (f)'],a:0,why:'هَاتَانِ = “these two (f)”. Masculine would be هَٰذَانِ; the FAR feminine pair is تَانِكَ.'},
  {p:'هَٰؤُلَآءِ points at…',ar:'هَٰؤُلَآءِ',options:['These (plural, near — m and f!)','Those (plural, far)','These two'],a:0,why:'هَٰؤُلَآءِ = “these” — the near plural, shared by masculine AND feminine. The far plural is أُوْلَٰٓئِكَ, and pairs use هَٰذَانِ/هَاتَانِ.'},
  {p:'ذَٰلِكَ points at…',ar:'ذَٰلِكَ',options:['Far masculine singular — “that”','Near masculine singular','Far plural'],a:0,why:'ذَٰلِكَ = “that (m)” — far. Near would be هَٰذَا, and the far plural is أُوْلَٰٓئِكَ.'},
  {p:'تِلْكَ points at…',ar:'تِلْكَ',options:['Near masculine singular','Far feminine singular — “that (f)”','Far plural'],a:1,why:'تِلْكَ = “that (f)” — far, feminine, singular (تِلْكَ آيَاتُ…). Near masculine is هَٰذَا, and the far plural is أُوْلَٰٓئِكَ.'},
  {p:'أُوْلَٰٓئِكَ points at…',ar:'أُوْلَٰٓئِكَ',options:['Those (plural, far — m and f!)','These (plural, near)','That one (far, m)'],a:0,why:'أُوْلَٰٓئِكَ = “those” — far plural for both genders (أُوْلَٰٓئِكَ هُمُ الْمُفْلِحُوْنَ). Near plural is هَٰؤُلَآءِ; one far thing is ذَٰلِكَ/تِلْكَ.'},
  {p:'Which pointing words change form for nasb/jarr?',options:['Only the pairs (هَٰذَيْنِ، هَاتَيْنِ)','All of them','None of them'],a:0,why:'Only the PAIRS flex: هَٰذَانِ → هَٰذَيْنِ, هَاتَانِ → هَاتَيْنِ. Every other pointing word is non-flexible — one frozen form in all statuses.'}
 ]}
]},
{day:8,title:{en:'Fragment or Sentence?',bn:'বাক্য না ফ্র্যাগমেন্ট'},steps:[
 {t:'teach',kicker:'PAGE 31',title:'Using pointers',points:['Pointer + ال word → FRAGMENT: هَٰذَا الْبَيْتِ “this house”','Pointer + word WITHOUT ال → SENTENCE with an invisible “is”: هَٰذَا بَيْتٌ “This IS a house.”','For fragments the pointer and pointed-at must match all 4 properties.']},
 {t:'sort',prompt:'Sentence or fragment?',cats:[{k:'s',l:'Sentence'},{k:'f',l:'Fragment'}],items:[{ar:'هَٰذَا الْقُرْآنُ',k:'f',note:'“this Quran” — pointer + ال.'},{ar:'هَٰذَا رَبِّيْ',k:'s',note:'“This IS my Lord.”'},{ar:'تِلْكَ آيَاتُ الْكِتَابِ',k:'s',note:'“Those ARE the verses of the Book.”'},{ar:'بِهَٰذَا الْحَدِيْثِ',k:'f'},{ar:'هَٰذِهِ نَاقَةُ اللهِ',k:'s',note:'“This IS the she-camel of Allah.”'},{ar:'فِيْ هَٰذِهِ الْحَيَاةِ',k:'f'}]}
]},
{day:8,title:{en:'Jumlah Ismiyyah',bn:'জুমলা ইসমিয়্যাহ'},steps:[
 {t:'teach',kicker:'PAGE 32',title:'Finding the invisible IS',points:['1. Independent pronoun → أَنَا مُسْلِمٌ “I AM a Muslim.”','2. Pointer + word without ال → هَٰذَا بَيْتٌ “This IS a house.”','3. Harf of nasb + its ism → إِنَّ اللهَ… “Indeed Allah IS…”','4. Proper followed by common → الْكُتُبُ صَغِيْرَةٌ “The books ARE small.”','5. A break in the chain → الرَّجُلُ فِي الدَّارِ “The man IS in the house.”']},
 {t:'drill',questions:[
  {p:'Translate:',ar:'أَنَا مُسْلِمٌ',options:['I, a Muslim…','I AM a Muslim.','My Muslim'],a:1,why:'Sign #1: an independent pronoun starts a jumlah ismiyyah — the invisible IS lands right after أَنَا. “My Muslim” would need an attached ـِيْ, and “I, a Muslim…” leaves the sentence unfinished.'},
  {p:'هَٰذَا بَيْتٌ — sentence or fragment, and why?',ar:'هَٰذَا بَيْتٌ',options:['Sentence — pointer + word WITHOUT ال','Fragment — pointer + ال','Fragment — it is an idhafah'],a:0,why:'Sign #2: بَيْتٌ has NO ال, so the pointer makes a sentence: “This IS a house.” With ال (هَٰذَا الْبَيْتُ) it would be the fragment “this house”. No idhafah — بَيْتٌ is heavy.'},
  {p:'إِنَّ اللهَ غَفُوْرٌ — where is the invisible IS?',ar:'إِنَّ اللهَ غَفُوْرٌ',options:['After the harf of nasb\'s ism: “Indeed Allah IS forgiving”','There is none','Before إِنَّ'],a:0,why:'Sign #3: a harf of nasb + its ism promises a sentence — the IS lands after اللهَ. There must be one (إِنَّ starts a full statement), and nothing can come before إِنَّ.'},
  {p:'الْكُتُبُ صَغِيْرَةٌ — why is this a SENTENCE?',ar:'الْكُتُبُ صَغِيْرَةٌ',options:['Proper (ال) followed by common — the types clash','It is an idhafah','صَغِيْرَةٌ has ة'],a:0,why:'Sign #4: a sifah must match TYPE — proper الْكُتُبُ + common صَغِيْرَةٌ cannot be mowsoof+sifah, so it must be “The books ARE small.” Not idhafah: the first word has ال. The ة only marks gender.'},
  {p:'الرَّجُلُ فِي الدَّارِ — where is the invisible IS?',ar:'الرَّجُلُ فِي الدَّارِ',options:['There is none','After الرَّجُلُ — a break in the chain','Inside فِي'],a:1,why:'Sign #5: a raf ism followed by a jarr fragment breaks the chain — the IS fills the break: “The man IS in the house.” A harf can never hide an IS inside itself.'}
 ]}
]},
{day:9,title:{en:'Past Tense',bn:'অতীত কাল চার্ট'},steps:[
 {t:'teach',kicker:'PAGE 33',title:'الْفِعْلُ الْمَاضِيْ — “helped”',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['3rd (m)','نَصَرَ','نَصَرَا','نَصَرُوْا'],['3rd (f)','نَصَرَتْ','نَصَرَتَا','نَصَرْنَ'],['2nd (m)','نَصَرْتَ','نَصَرْتُمَا','نَصَرْتُمْ'],['2nd (f)','نَصَرْتِ','نَصَرْتُمَا','نَصَرْتُنَّ'],['1st','نَصَرْتُ','—','نَصَرْنَا']]},
 {t:'drill',questions:[
  {p:'Translate:',ar:'نَصَرَ',options:['He helped','I helped','They helped'],a:0,why:'The bare form hides هُوَ: “HE helped”. “I helped” needs the ـتُ (نَصَرْتُ) and “they” the ـُوْا (نَصَرُوْا).'},
  {p:'Translate:',ar:'نَصَرَا',options:['They two (m) helped','They (m) helped','You two helped'],a:0,why:'The ـَا = “they two (m)”. Many “they” is نَصَرُوْا with و, and “you two” is نَصَرْتُمَا with the ت of “you”.'},
  {p:'Translate:',ar:'نَصَرُوْا',options:['They (m) helped','You all helped','We helped'],a:0,why:'The ـُوْا = “they (m)”. “You all” is نَصَرْتُمْ (that ت again!) and “we” is نَصَرْنَا.'},
  {p:'Translate:',ar:'نَصَرَتْ',options:['She helped','You (m) helped','I helped'],a:0,why:'The resting ـَتْ = “she”. Careful: نَصَرْتَ (sukoon BEFORE the ت, fathah on it) is “you (m)”, and نَصَرْتُ is “I”.'},
  {p:'Translate:',ar:'نَصَرَتَا',options:['They two (f) helped','They two (m) helped','You two helped'],a:0,why:'ـَتَا = feminine pair: “they two (f)”. The masculine pair drops the ت (نَصَرَا), and “you two” is نَصَرْتُمَا.'},
  {p:'Translate:',ar:'نَصَرْنَ',options:['They (f) helped','We helped','She helped'],a:0,why:'The ـْنَ = “they (f)”. Watch for نَصَرْنَا — one extra alif — which means “WE helped”. “She” is نَصَرَتْ.'},
  {p:'Translate:',ar:'نَصَرْتَ',options:['You (m) helped','You (f) helped','I helped'],a:0,why:'ـتَ with a FATHAH = “you (m)”. The kasrah ـتِ is “you (f)” and the dammah ـتُ is “I” — the vowel on the ت decides everything!'},
  {p:'Translate:',ar:'نَصَرْتِ',options:['You (f) helped','You (m) helped','She helped'],a:0,why:'ـتِ with a KASRAH = “you (f)”. The fathah version is masculine, and “she” is نَصَرَتْ — sukoon on the ت, vowel before it.'},
  {p:'Translate:',ar:'نَصَرْتُمَا',options:['You two helped','They two helped','You all helped'],a:0,why:'ـتُمَا = “you two” (m or f — it is shared!). “They two” has no ت (نَصَرَا / نَصَرَتَا), and “you all” is نَصَرْتُمْ.'},
  {p:'Translate:',ar:'نَصَرْتُمْ',options:['You all (m) helped','They (m) helped','We helped'],a:0,why:'ـتُمْ = “you all (m)”. “They” is نَصَرُوْا — no ت — and “we” is نَصَرْنَا.'},
  {p:'Translate:',ar:'نَصَرْتُنَّ',options:['You all (f) helped','They (f) helped','You (f) helped'],a:0,why:'ـتُنَّ = “you all (f)”. “They (f)” is نَصَرْنَ (no ت), and one “you (f)” is نَصَرْتِ.'},
  {p:'Translate:',ar:'نَصَرْتُ',options:['I helped','You (m) helped','She helped'],a:0,why:'ـتُ with a DAMMAH = “I”. Fathah = you (m), and “she” is نَصَرَتْ with the sukoon ت.'},
  {p:'Translate:',ar:'نَصَرْنَا',options:['We helped','They (f) helped','You all helped'],a:0,why:'ـنَا = “we”. Without the alif (نَصَرْنَ) it flips to “they (f)” — that alif is the whole difference. “You all” is نَصَرْتُمْ.'}
 ]}
]},
{day:9,title:{en:'Pronoun Behind the Past Tense',bn:'ফিʼলের পেছনের সর্বনাম'},steps:[
 {t:'sort',prompt:'Which pronoun hides inside?',cats:[{k:'huwa',l:'هُوَ (he)'},{k:'hum',l:'هُمْ (they)'},{k:'nahnu',l:'نَحْنُ (we)'},{k:'antum',l:'أَنْتُمْ (you all)'}],items:[{ar:'قَالَ',k:'huwa'},{ar:'نَصَرُوْا',k:'hum'},{ar:'خَلَقْنَا',k:'nahnu'},{ar:'كُنْتُمْ',k:'antum'},{ar:'جَعَلْنَا',k:'nahnu'},{ar:'قُلْتُمْ',k:'antum'}]}
]},
{day:9,title:{en:'Attaching Pronouns to Fi\'ls',bn:'ফিʼলে যুক্ত সর্বনাম'},steps:[
 {t:'teach',kicker:'PAGE 35',title:'The 4-step method',points:['1. Spot and set aside the attached pronoun','2. Translate the fi\'l by itself','3. Translate the pronoun by itself','4. Put it together'],examples:[{ar:'نَصَرَنِيْ',en:'he helped + me = “He helped me”'},{ar:'عَلَّمْنَاكُنَّ',en:'we taught + you (f pl) = “We taught all of you”'},{ar:'قَالُوْهُ',en:'they said + it = “They said it”'}]},
 {t:'drill',questions:[
  {p:'Translate:',ar:'نَصَرَنِيْ',options:['He helped me','I helped him','They helped us'],a:0,why:'نَصَرَ = he helped + نِيْ = me. “I helped him” would be نَصَرْتُهُ — the doer sits INSIDE the fi\'l, the attached pronoun is always the receiver.'},
  {p:'Translate:',ar:'عَلَّمْنَاكُنَّ',options:['We taught you all (f)','You taught us','They taught you'],a:0,why:'عَلَّمْنَا = we taught + كُنَّ = you all (f). The نَا BEFORE the pronoun marks the doer “we”; كُنَّ can only be the one receiving.'},
  {p:'Translate:',ar:'قَالُوْهُ',options:['They said it','He said it','We said it'],a:0,why:'قَالُوْا = they said (the و!) + هُ = it. “He said it” is قَالَهُ, and “we” would need نَا: قُلْنَاهُ.'},
  {p:'Translate:',ar:'خَلَقْنَاكُمْ',options:['You created us','We created you all','He created us'],a:1,why:'خَلَقْنَا = we created + كُمْ = you all. “You created us” would flip the pronouns (خَلَقْتُمُوْنَا), and “he” would be the bare خَلَقَ.'},
  {p:'Translate:',ar:'نَصَرَكَ',options:['He helped you','You helped him','We helped you'],a:0,why:'نَصَرَ = he helped + كَ = you. “You helped him” is نَصَرْتَهُ, and “we helped you” is نَصَرْنَاكَ.'},
  {p:'Translate:',ar:'رَزَقَنَا',options:['He provided for us','We provided for him','They provided for us'],a:0,why:'رَزَقَ = he provided + نَا = us. Here نَا comes AFTER a complete هُوَ fi\'l, so it is the receiver — in رَزَقْنَا (sukoon on ق) the نَا would be the doer “we”.'}
 ]}
]},
{day:9,title:{en:'Translate Practice I',bn:'অনুবাদ অনুশীলন ১'},steps:[
 {t:'drill',questions:[
  {p:'“to come” — translate:',ar:'جَآءَهُمْ',options:['He came to them','They came to him','We came to you'],a:0,why:'جَآءَ = he came + هُمْ = them. “They came” would need جَآءُوْا, and there is no نَا or كَ here for “we/you”.'},
  {p:'“to destroy” — translate:',ar:'أَهْلَكْنَاهَا',options:['She destroyed us','We destroyed it (her)','They destroyed us'],a:1,why:'أَهْلَكْنَا = we destroyed + هَا = it/her. “She destroyed” would be أَهْلَكَتْ, and “they” أَهْلَكُوْا.'},
  {p:'“to wrong” — translate:',ar:'ظَلَمْنَآ أَنْفُسَنَا',options:['We wronged ourselves','They wronged us','You wronged yourself'],a:0,why:'ظَلَمْنَا = we wronged + أَنْفُسَنَا = our selves. “They” would be ظَلَمُوْا and “you” ظَلَمْتَ — both missing here.'},
  {p:'“to deny” — translate:',ar:'كَذَّبُوْهُ',options:['They denied him','He denied them','You denied him'],a:0,why:'كَذَّبُوْا = they denied (the و) + هُ = him. “He denied them” flips both: كَذَّبَهُمْ. “You” would need a ت.'},
  {p:'“to ask” — translate:',ar:'سَأَلَهُمْ',options:['He asked them','They asked him','We asked them'],a:0,why:'سَأَلَ = he asked + هُمْ = them. “They asked him” is سَأَلُوْهُ, and “we” needs نَا: سَأَلْنَاهُمْ.'},
  {p:'“to provide” — translate:',ar:'رَزَقْنَاهُمْ',options:['We provided for them','They provided for us','He provided for them'],a:0,why:'رَزَقْنَا = we provided + هُمْ = them (وَمِمَّا رَزَقْنَاهُمْ يُنْفِقُوْنَ!). “They…us” flips it, and “he” would be the bare رَزَقَ.'}
 ]}
]},
{day:9,title:{en:'Fill the Pronouns I',bn:'সর্বনাম বসাও ১'},steps:[
 {t:'drill',questions:[
  {p:'___ created ___',ar:'خَلَقَكُمْ',options:['He created you all','We created them','You created us'],a:0,why:'خَلَقَ = he created (bare هُوَ form) + كُمْ = you all. “We created” needs نَا (خَلَقْنَا), and “you created” needs ـتَ.'},
  {p:'___ touched ___',ar:'مَسَّتْهُمْ',options:['He touched us','It (she) touched them','They touched her'],a:1,why:'مَسَّتْ = she/it touched (the ـَتْ!) + هُمْ = them. “He” would be مَسَّ without the ت, and “they touched” would be مَسُّوْا.'},
  {p:'___ rescued ___',ar:'نَجَّيْنَاكُمْ',options:['We rescued you all','You rescued us','He rescued them'],a:0,why:'نَجَّيْنَا = we rescued + كُمْ = you all (وَإِذْ نَجَّيْنَاكُمْ مِنْ آلِ فِرْعَوْنَ). “You rescued us” flips both pronouns, and “he” would be نَجَّى.'},
  {p:'___ taught ___',ar:'عَلَّمَكَ',options:['He taught you','You taught him','We taught you'],a:0,why:'عَلَّمَ = he taught + كَ = you (وَعَلَّمَكَ مَا لَمْ تَكُنْ تَعْلَمُ). “You taught” needs ـتَ, “we” needs نَا.'},
  {p:'___ heard ___',ar:'سَمِعْنَاهُ',options:['We heard it','He heard us','They heard it'],a:0,why:'سَمِعْنَا = we heard (sukoon + نَا doer) + هُ = it. “He heard us” is سَمِعَنَا with a fathah on the ع — one vowel changes the whole meaning!'}
 ]}
]},
{day:9,title:{en:'Fill the Pronouns II',bn:'সর্বনাম বসাও ২'},steps:[
 {t:'drill',questions:[
  {p:'___ sent ___ down',ar:'أَنْزَلْنَاهُ',options:['We sent it down','He sent us down','They sent you down'],a:0,why:'أَنْزَلْنَا = we sent down + هُ = it — إِنَّا أَنْزَلْنَاهُ فِيْ لَيْلَةِ الْقَدْرِ. “He sent us” would be أَنْزَلَنَا (fathah before نَا), and “they” أَنْزَلُوْا.'},
  {p:'___ lied against ___',ar:'كَذَّبُوْكَ',options:['You lied against them','They lied against you','We lied against him'],a:1,why:'كَذَّبُوْا = they lied (و doer) + كَ = you. “You lied” needs ـتَ as the doer, and “we” needs نَا — neither is here.'},
  {p:'___ helped ___',ar:'نَصَرَكُمْ',options:['He helped you all','You helped him','We helped them'],a:0,why:'نَصَرَ = he helped + كُمْ = you all (وَلَقَدْ نَصَرَكُمُ اللهُ بِبَدْرٍ). “You helped” = نَصَرْتُمْ, “we helped” = نَصَرْنَا.'},
  {p:'___ sent ___',ar:'أَرْسَلْنَاكَ',options:['We sent you','You sent us','He sent them'],a:0,why:'أَرْسَلْنَا = we sent + كَ = you (إِنَّا أَرْسَلْنَاكَ شَاهِدًا). “You sent us” flips the pronouns, and “he” would be أَرْسَلَ.'},
  {p:'___ created ___',ar:'خَلَقَهُمْ',options:['He created them','They created him','We created you'],a:0,why:'خَلَقَ = he created + هُمْ = them. “They created” would carry the و (خَلَقُوْا), and “we…you” needs نَا + كَ.'}
 ]}
]},
{day:9,title:{en:'Present Tense',bn:'বর্তমান কাল চার্ট'},steps:[
 {t:'teach',kicker:'PAGE 39',title:'الْفِعْلُ الْمُضَارِعُ — “helps”',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['3rd (m)','يَنْصُرُ','يَنْصُرَانِ','يَنْصُرُوْنَ'],['3rd (f)','تَنْصُرُ','تَنْصُرَانِ','يَنْصُرْنَ'],['2nd (m)','تَنْصُرُ','تَنْصُرَانِ','تَنْصُرُوْنَ'],['2nd (f)','تَنْصُرِيْنَ','تَنْصُرَانِ','تَنْصُرْنَ'],['1st','أَنْصُرُ','—','نَنْصُرُ']]},
 {t:'drill',questions:[
  {p:'Translate:',ar:'يَنْصُرُ',options:['He helps','She helps','I help'],a:0,why:'The يـ start = he/they, and the bare ending = one person: “he helps”. “She” starts with تـ (تَنْصُرُ) and “I” with أ (أَنْصُرُ).'},
  {p:'تَنْصُرُ can mean…',ar:'تَنْصُرُ',options:['“She helps” OR “you (m) help” — the form is shared!','Only “she helps”','Only “you help”'],a:0,why:'The تـ start covers BOTH “she” and “you (m)” — this one form is genuinely shared, and only context decides. Picking just one reading is the classic trap.'},
  {p:'Translate:',ar:'أَنْصُرُ',options:['I help','We help','He helps'],a:0,why:'The أ start = “I”. “We” starts with نـ (نَنْصُرُ) and “he” with يـ (يَنْصُرُ).'},
  {p:'Translate:',ar:'نَنْصُرُ',options:['We help','I help','They (f) help'],a:0,why:'The نـ start = “we”. “I” is the أ start, and “they (f)” is يَنْصُرْنَ — a يـ start with the ـْنَ ending.'},
  {p:'Translate:',ar:'يَنْصُرَانِ',options:['They two (m) help','They (m) help','You two help'],a:0,why:'يـ + ـَانِ = “they two (m)”. Many “they” is يَنْصُرُوْنَ, and “you two” starts with تـ: تَنْصُرَانِ.'},
  {p:'Translate:',ar:'يَنْصُرُوْنَ',options:['They (m) help','You all (m) help','We help'],a:0,why:'يـ + ـُوْنَ = “they (m)”. “You all” has the same ending but a تـ start (تَنْصُرُوْنَ) — read the FIRST letter first!'},
  {p:'Translate:',ar:'تَنْصُرُوْنَ',options:['You all (m) help','They (m) help','You (f) help'],a:0,why:'تـ + ـُوْنَ = “you all (m)”. “They” starts with يـ, and “you (f)” is تَنْصُرِيْنَ with the ـِيْنَ ending.'},
  {p:'Translate:',ar:'تَنْصُرِيْنَ',options:['You (f) help','They (f) help','You all (m) help'],a:0,why:'تـ + ـِيْنَ = “you (f)” — the ONLY present form with -eena. “They (f)” is يَنْصُرْنَ, and “you all (m)” is تَنْصُرُوْنَ.'},
  {p:'Translate:',ar:'يَنْصُرْنَ',options:['They (f) help','We help','They (m) help'],a:0,why:'يـ + ـْنَ = “they (f)”. “We” is the نـ START (نَنْصُرُ) — here the ن is at the END. “They (m)” is يَنْصُرُوْنَ.'},
  {p:'تَنْصُرَانِ can mean…',ar:'تَنْصُرَانِ',options:['“They two (f)” OR “you two” — shared!','Only “they two (f)”','Only “you two (m)”'],a:0,why:'تـ + ـَانِ covers the feminine pair AND both you-two forms — three slots share it. Only context can pin it down, so “only one meaning” is never safe.'},
  {p:'Translate:',ar:'تَنْصُرْنَ',options:['You all (f) help','You all (m) help','We help'],a:0,why:'تـ + ـْنَ = “you all (f)” (it also matches يَنْصُرْنَ\'s pattern but with تـ). “You all (m)” is تَنْصُرُوْنَ and “we” is نَنْصُرُ.'}
 ]}
]},
{day:9,title:{en:'Present Tense Tips',bn:'বর্তমান কালের টিপস'},steps:[
 {t:'teach',kicker:'PAGE 40',title:'Read the first letter',points:['يـ = he / they','تـ = she / you','أ = I','نـ = we','Then read the ending: ـَانِ pair · ـُوْنَ plural · ـِيْنَ you (f)']},
 {t:'drill',questions:[
  {p:'A present-tense fi\'l starts with يـ. The doer is…',options:['He or they','She or you','I'],a:0,why:'يـ = he/they (3rd person masculine, or the feminine plural). She/you take تـ, and “I” takes أ.'},
  {p:'A present-tense fi\'l starts with تـ. The doer is…',options:['She or you','He or they','We'],a:0,why:'تـ = she or you — that is why تَنْصُرُ is ambiguous. He/they = يـ, and “we” = نـ.'},
  {p:'A present-tense fi\'l starts with نـ. The doer is…',options:['We','They (f)','I'],a:0,why:'نـ at the START = we. Don\'t confuse it with ـْنَ at the END, which marks the feminine plural. “I” is أ.'},
  {p:'Translate:',ar:'أَعْلَمُ',options:['I know','We know','He knows'],a:0,why:'The أ start = “I know” (إِنِّيْ أَعْلَمُ مَا لَا تَعْلَمُوْنَ). “We” would be نَعْلَمُ and “he” يَعْلَمُ.'},
  {p:'Translate:',ar:'يَعْلَمُوْنَ',options:['You all know','They know','We know'],a:1,why:'يـ + ـُوْنَ = they (m). “You all” would start with تـ (تَعْلَمُوْنَ), and “we” is نَعْلَمُ.'},
  {p:'The ending ـِيْنَ on a present fi\'l (تَنْصُرِيْنَ) marks…',options:['You (f)','A jarr plural','They (f)'],a:0,why:'On a FI\'L, -eena = you (feminine). The jarr plural -eena lives on ISMS — same sound, different world. “They (f)” is the ـْنَ ending.'}
 ]}
]},
{day:9,title:{en:'Translate Practice II',bn:'অনুবাদ অনুশীলন ২'},steps:[
 {t:'drill',questions:[
  {p:'“to say” — translate:',ar:'يَقُوْلُوْنَ',options:['They say','We say','You say'],a:0,why:'يـ + ـُوْنَ = they. “We say” is نَقُوْلُ (نـ start) and “you say” تَقُوْلُ (تـ start).'},
  {p:'“to fear” — translate:',ar:'نَخَافُ',options:['I fear','We fear','They fear'],a:1,why:'The نـ start = we (إِنَّا نَخَافُ مِنْ رَبِّنَا). “I” is أَخَافُ and “they” يَخَافُوْنَ.'},
  {p:'“to walk” — translate:',ar:'يَمْشُوْنَ',options:['They walk','She walks','You all walk'],a:0,why:'يـ + ـُوْنَ = they walk. “She walks” is تَمْشِيْ (تـ start), and “you all” would be تَمْشُوْنَ.'},
  {p:'“to know” — translate:',ar:'تَعْلَمُوْنَ',options:['You all know','They know','We know'],a:0,why:'تـ + ـُوْنَ = you all (سَوْفَ تَعْلَمُوْنَ!). “They” starts with يـ, and “we” is نَعْلَمُ.'},
  {p:'“to say” — translate:',ar:'أَقُوْلُ',options:['I say','We say','He says'],a:0,why:'The أ start = “I say”. “We” is نَقُوْلُ and “he” is يَقُوْلُ.'},
  {p:'“to enter” — translate:',ar:'يَدْخُلُوْنَ',options:['They enter','You all enter','We enter'],a:0,why:'يـ + ـُوْنَ = they enter (يَدْخُلُوْنَ فِيْ دِيْنِ اللهِ أَفْوَاجًا). “You all” = تَدْخُلُوْنَ, “we” = نَدْخُلُ.'}
 ]}
]},
{day:9,title:{en:'Present Tense + Pronouns',bn:'বর্তমান কাল + সর্বনাম'},steps:[
 {t:'drill',questions:[
  {p:'“to advise” — translate:',ar:'يَعِظُكُمْ',options:['He advises you all','You advise him','They advise us'],a:0,why:'يَعِظُ = he advises (يـ start, singular) + كُمْ = you all. “You advise” needs a تـ start, and “they” the ـُوْنَ ending.'},
  {p:'“to ask” — translate:',ar:'يَسْأَلُوْنَكَ',options:['You ask them','They ask you','We ask him'],a:1,why:'يَسْأَلُوْنَ = they ask + كَ = you — the Quran\'s famous “they ask YOU…”. “You ask” would start with تـ, “we” with نـ.'},
  {p:'“to teach” — translate:',ar:'يُعَلِّمُكَ',options:['He teaches you','You teach him','They teach us'],a:0,why:'يُعَلِّمُ = he teaches + كَ = you. “You teach him” flips both (تُعَلِّمُهُ), and “they” needs ـُوْنَ.'},
  {p:'“to worship” — translate:',ar:'نَعْبُدُهُ',options:['We worship him','He worships us','They worship him'],a:0,why:'نَعْبُدُ = we worship (نـ start) + هُ = him. “He worships” is يَعْبُدُ, “they” يَعْبُدُوْنَ.'},
  {p:'“to provide” — translate:',ar:'يَرْزُقُهُمْ',options:['He provides for them','They provide for him','We provide for you'],a:0,why:'يَرْزُقُ = he provides + هُمْ = them. “They provide” needs ـُوْنَ (يَرْزُقُوْنَ), and “we” the نـ start.'},
  {p:'“to fear” — translate:',ar:'يَخَافُوْنَهُ',options:['They fear him','He fears them','You all fear us'],a:0,why:'يَخَافُوْنَ = they fear + هُ = him. “He fears” is the singular يَخَافُ, and “you all” starts with تـ.'}
 ]}
]},
{day:9,title:{en:'Inside vs Outside Doer',bn:'ভেতরের বনাম বাইরের কর্তা'},steps:[
 {t:'teach',kicker:'PAGE 43',title:'Who did it?',points:['If the doer is a pronoun → INSIDE doer: كَتَبْتُ “I wrote.”','If the doer is named → OUTSIDE doer: كَتَبَ مُحَمَّدٌ','The outside doer comes AFTER the fi\'l and is RAF.','The fi\'l stays in the هُوَ or هِيَ form only: قَالَ مُسْلِمُوْنَ “Muslims said.”']},
 {t:'drill',questions:[
  {p:'Who is the doer?',ar:'قَالَ مُوْسَىٰ',options:['An inside pronoun','مُوْسَىٰ — an outside doer','No doer'],a:1,why:'Musa is NAMED right after the fi\'l — an outside doer (raf, though the alif hides it). The hidden هُوَ only applies when nobody is named, and every fi\'l has a doer.'},
  {p:'Who is the doer?',ar:'سَيَقُوْلُ السُّفَهَآءُ',options:['السُّفَهَآءُ — the foolish ones','An inside “he”','سَ'],a:0,why:'“The foolish will say” — the named doer follows the fi\'l, in raf (-u). The inside “he” disappears once a doer is named, and سَ is just the future marker.'},
  {p:'Who is the doer?',ar:'كَتَبْتُ',options:['The inside pronoun “I” (ـتُ)','An outside doer','كَتَبَ'],a:0,why:'No one is named, so the doer lives INSIDE: the ـتُ = “I wrote”. An outside doer would appear as a raf ism after the fi\'l.'},
  {p:'قَالَ مُسْلِمُوْنَ — why is the fi\'l SINGULAR with a plural doer?',ar:'قَالَ مُسْلِمُوْنَ',options:['With an outside doer the fi\'l stays in the هُوَ form','It is a mistake','قَالَ is actually plural'],a:0,why:'Rule: with an OUTSIDE doer the fi\'l freezes in its هُوَ (or هِيَ) form — “Muslims said” keeps قَالَ singular. It is perfectly correct, and قَالَ by itself is the singular form.'},
  {p:'The outside doer always takes which status?',options:['Raf','Nasb','Jarr'],a:0,why:'The doer is raf — always. Nasb belongs to the detail of the act, and jarr needs an “of” or a harf of jarr.'}
 ]}
]},
{day:10,title:{en:'Making Present Tense Light',bn:'বর্তমান কাল হালকা করা'},steps:[
 {t:'teach',kicker:'PAGE 44',title:'Light (مَنْصُوْب) present tense',points:['The هُنَّ and أَنْتُنَّ versions never change.','Ends in ـُ ? → change it to ـَ : يَنْصُرُ → يَنْصُرَ','Ends in ن ? → remove the ن : يَنْصُرُوْنَ → يَنْصُرُوْا']},
 {t:'drill',questions:[
  {p:'Make it light:',ar:'يَنْصُرُوْنَ',options:['يَنْصُرُوْا','يَنْصُرْنَ','يَنْصُرُ'],a:0,why:'It ends in ن → drop the ن: يَنْصُرُوْا. يَنْصُرْنَ is the “they (f)” form — a different word entirely — and يَنْصُرُ is just the singular.'},
  {p:'Make it light:',ar:'تَنْصُرُ',options:['تَنْصُرْ','تَنْصُرَ','تَنْصُرِ'],a:1,why:'It ends in ـُ → swap to fathah: تَنْصُرَ. The sukoon (تَنْصُرْ) is the LIGHTEST form, and a kasrah ending doesn\'t exist for fi\'ls.'},
  {p:'Make it light:',ar:'أَنْصُرُ',options:['أَنْصُرَ','أَنْصُرْ','أَنْصُرُوْا'],a:0,why:'Dammah → fathah: أَنْصُرَ. Sukoon would be lightest, and أَنْصُرُوْا mixes “I” with a plural ending — impossible.'},
  {p:'Make it light:',ar:'تَنْصُرِيْنَ',options:['تَنْصُرِيْ','تَنْصُرِيْنَ — unchanged','تَنْصُرْنَ'],a:0,why:'It ends in ن → drop it: تَنْصُرِيْ. Only هُنَّ and أَنْتُنَّ versions stay unchanged — “you (f)” is not one of them. تَنْصُرْنَ IS the أَنْتُنَّ form.'},
  {p:'Make it light:',ar:'يَنْصُرْنَ',options:['يَنْصُرْنَ — it never changes!','يَنْصُرُوْا','يَنْصُرَ'],a:0,why:'The هُنَّ (they f) version NEVER changes — light or lightest, it stays يَنْصُرْنَ. Its ن is part of the doer, not an ending to drop.'}
 ]}
]},
{day:10,title:{en:'Light Harfs',bn:'হালকা করার হারফ'},steps:[
 {t:'teach',kicker:'PAGE 45',title:'These harfs make the present tense LIGHT',rows:[['أَنْ','to (connector)'],['لَنْ','will not'],['لِكَيْ','so that (also كَيْ، لِ)'],['إِذَنْ','in that case'],['حَتَّىٰ','until']],examples:[{ar:'لَنْ نُشْرِكَ',en:'we will NOT associate'},{ar:'حَتَّىٰ يَقُوْلَ الرَّسُوْلُ',en:'until the Messenger says'}]},
 {t:'drill',questions:[
  {p:'What does أَنْ mean?',ar:'أَنْ',options:['to (connector)','will not','if'],a:0,why:'أَنْ = “to”: أُمِرْتُ أَنْ أَعْبُدَ “I was commanded TO worship”. “Will not” is لَنْ, and “if” is إِنْ — a LIGHTEST harf.'},
  {p:'What does لَنْ mean?',ar:'لَنْ',options:['did not','will not','not yet'],a:1,why:'لَنْ = will not — a strong future denial (and it makes the fi\'l light). “Did not” is لَمْ and “not yet” لَمَّا — both LIGHTEST harfs.'},
  {p:'What does لِكَيْ mean?',ar:'لِكَيْ',options:['so that','in that case','until'],a:0,why:'لِكَيْ (also كَيْ or plain لِ) = so that. “In that case” is إِذَنْ and “until” is حَتَّىٰ.'},
  {p:'What does إِذَنْ mean?',ar:'إِذَنْ',options:['in that case','so that','because'],a:0,why:'إِذَنْ = in that case. “So that” is لِكَيْ, and “because” is بِأَنَّ — a harf of nasb for ISMS, not fi\'ls.'},
  {p:'حَتَّىٰ يَقُوْلَ — what is حَتَّىٰ doing here?',ar:'حَتَّىٰ يَقُوْلَ',options:['Making the present fi\'l LIGHT (fathah)','Making an ism jarr','Making it lightest'],a:0,why:'Before a FI\'L, حَتَّىٰ makes it light — see the fathah on يَقُوْلَ. Before an ISM it would be a harf of jarr instead. Lightest would show a sukoon.'}
 ]}
]},
{day:10,title:{en:'Making Present Tense Lightest',bn:'সবচেয়ে হালকা করা'},steps:[
 {t:'teach',kicker:'PAGE 46',title:'Lightest (مَجْزُوْم) present tense',points:['The هُنَّ and أَنْتُنَّ versions never change.','Ends in ـُ ? → change it to sukoon ـْ : يَنْصُرُ → يَنْصُرْ','Ends in ن ? → remove the ن : يَنْصُرُوْنَ → يَنْصُرُوْا']},
 {t:'drill',questions:[
  {p:'Make it lightest:',ar:'تَنْصُرُ',options:['تَنْصُرَ','تَنْصُرْ','تَنْصُرُوْا'],a:1,why:'Dammah → SUKOON for lightest: تَنْصُرْ. The fathah (تَنْصُرَ) is only LIGHT, and تَنْصُرُوْا belongs to “you all”.'},
  {p:'Make it lightest:',ar:'يَنْصُرُوْنَ',options:['يَنْصُرُوْا','يَنْصُرْ','يَنْصُرْنَ'],a:0,why:'Ends in ن → drop it: يَنْصُرُوْا — same surgery as light! For ن-enders, light and lightest look identical. يَنْصُرْ is the SINGULAR lightest, and يَنْصُرْنَ is “they (f)”.'},
  {p:'Make it lightest:',ar:'نَنْصُرُ',options:['نَنْصُرْ','نَنْصُرَ','نَنْصُرُوْنَ'],a:0,why:'Dammah → sukoon: نَنْصُرْ. The fathah is light, and نَنْصُرُوْنَ doesn\'t exist — “we” never takes a plural ending.'},
  {p:'Make it lightest:',ar:'تَنْصُرْنَ',options:['تَنْصُرْنَ — it never changes!','تَنْصُرُوْا','تَنْصُرْ'],a:0,why:'The أَنْتُنَّ (you all f) version never changes — normal, light and lightest are all تَنْصُرْنَ. Its ن belongs to the doer, so it never gets dropped.'}
 ]}
]},
{day:10,title:{en:'Lightest Harfs',bn:'সবচেয়ে হালকার হারফ'},steps:[
 {t:'teach',kicker:'PAGE 47',title:'These harfs make the present tense LIGHTEST',rows:[['إِنْ','if'],['لَمْ','did not (pushes meaning to past)'],['لَمَّا','not yet'],['لِ','should']],examples:[{ar:'لَمْ تَجِدُوْا',en:'you all did NOT find'},{ar:'فَلْيَنْظُرْ',en:'then he SHOULD look'}]},
 {t:'drill',questions:[
  {p:'What does إِنْ mean?',ar:'إِنْ',options:['if','certainly','did not'],a:0,why:'إِنْ (light ن, no shaddah) = “if”. Don\'t confuse it with إِنَّ (“certainly”) — the shaddah changes everything. “Did not” is لَمْ.'},
  {p:'Translate:',ar:'لَمْ تَجِدُوْا',options:['You all will not find','You all did not find','Do not find!'],a:1,why:'لَمْ pushes present-tense meaning into the PAST: “did not find”. “Will not” is لَنْ, and forbidding needs لَا + 2nd person, not لَمْ.'},
  {p:'What does لَمَّا mean?',ar:'لَمَّا',options:['not yet','never','so that'],a:0,why:'لَمَّا = not yet — the action hasn\'t happened SO FAR. “Never (future)” is closer to لَنْ, and “so that” is لِكَيْ, a light harf.'},
  {p:'فَلْيَنْظُرْ — what is the لِ doing?',ar:'فَلْيَنْظُرْ',options:['“should” — he SHOULD look (lightest)','“for” — a harf of jarr','making it light'],a:0,why:'This لِ before a fi\'l = “should”, and it makes the fi\'l LIGHTEST (see the sukoon on يَنْظُرْ). The jarr لِ only works on isms, and light would show a fathah.'}
 ]}
]},
{day:10,title:{en:'Normal, Light or Lightest?',bn:'N/L/T অনুশীলন'},steps:[
 {t:'sort',prompt:'Normal, light or lightest?',cats:NLT,items:[{ar:'لَمْ يَجْعَلْ',k:'t',note:'لَمْ = lightest.'},{ar:'لَنْ نَدْعُوَ',k:'l',note:'لَنْ = light.'},{ar:'نَقُصُّ عَلَيْكَ',k:'n'},{ar:'أَنْ يَقُوْلُوْا',k:'l',note:'أَنْ = light (the ن dropped).'},{ar:'فَلْيَنْظُرْ',k:'t',note:'The لِ of “should” = lightest.'},{ar:'يَعْلَمُوْنَ',k:'n'}]}
]},
{day:10,title:{en:'Forbidding',bn:'নিষেধ করা'},steps:[
 {t:'teach',kicker:'PAGE 49',title:'لَا + lightest 2nd person',points:['You can’t command or forbid in the past tense, yourself, or someone not there.','Forbid: take the 2nd person present → make it LIGHTEST → put لَا in front.','تَذْهَبُ → تَذْهَبْ → !لَا تَذْهَبْ “Don’t go!”','Statement vs command: لَا تَكْتُبُ “you don’t write” · لَا تَكْتُبْ “DON’T write!”']},
 {t:'drill',questions:[
  {p:'Which one is FORBIDDING?',options:['لَا تَكْتُبُ — ends in dammah','لَا تَكْتُبْ — ends in sukoon'],a:1,why:'Forbidding = لَا + the LIGHTEST form, and lightest means SUKOON. The dammah version is a normal fi\'l — just an observation: “you don\'t write”.'},
  {p:'Make the forbidding of:',ar:'تَدْخُلُ',options:['لَا تَدْخُلْ','لَا تَدْخُلُ','لَمْ تَدْخُلْ'],a:0,why:'Lightest (sukoon) + لَا = لَا تَدْخُلْ “Don\'t enter!”. Keeping the dammah gives a statement, and لَمْ means “did not” — the past, not a prohibition.'},
  {p:'Can you forbid someone in the PAST tense?',options:['No — you can only forbid what hasn\'t happened yet','Yes, with لَا','Yes, with لَمْ'],a:0,why:'You cannot command or forbid the past — it already happened! That is why forbidding is built ONLY on the present tense, whatever harf you pick.'},
  {p:'لَا تَقُوْلُ vs لَا تَقُلْ — what is the difference?',options:['Statement “you don\'t say” vs command “Don\'t say!”','They mean the same','The first is plural'],a:0,why:'The ending decides: dammah = observation, sukoon/lightest = forbidding. They are NOT the same, and neither is plural — the plural would show ـُوْنَ or ـُوْا.'}
 ]}
]},
{day:10,title:{en:'Commanding',bn:'আদেশ করা'},steps:[
 {t:'teach',kicker:'PAGE 50',title:'Creating a command',points:['1. Start with the lightest 2nd person: تَذْهَبْ','2. Remove the first ت: ذْهَبْ','3. Can’t be read? Add a helper alif: اذْهَبْ','4. Helper alif gets ـُ if the middle letter has ـُ (like اُنْصُرْ) — otherwise ـِ : اِذْهَبْ'],examples:[{ar:'اِذْهَبْ',en:'Go!'},{ar:'اُنْصُرْنَ',en:'Help! (you all, f)'}]},
 {t:'drill',questions:[
  {p:'What is step 1 of building a command?',options:['Take the LIGHTEST 2nd person form','Take the past tense','Add لَا in front'],a:0,why:'Commands start from the lightest 2nd person (تَذْهَبْ). The past tense cannot command, and لَا builds FORBIDDING, not commands.'},
  {p:'Make the command of:',ar:'تَذْهَبُ',options:['اِذْهَبْ','لَا تَذْهَبْ','ذَهَبَ'],a:0,why:'Lightest → drop the ت → can\'t read ذْهَبْ → helper alif with kasrah: اِذْهَبْ “Go!”. لَا تَذْهَبْ is forbidding (“don\'t go”), and ذَهَبَ is just past tense.'},
  {p:'Why does اُنْصُرْ take a DAMMAH on its helper alif?',ar:'اُنْصُرْ',options:['The middle letter has a dammah (نْصُرْ)','Commands always take dammah','It is feminine'],a:0,why:'Rule #4: helper alif copies ـُ when the MIDDLE letter has ـُ (the ص in نْصُرْ does). Otherwise it takes kasrah — like اِذْهَبْ. Gender has nothing to do with it.'},
  {p:'Make the command of:',ar:'تَكْتُبُ',options:['اُكْتُبْ','اِكْتُبْ','لَا تَكْتُبْ'],a:0,why:'Lightest تَكْتُبْ → drop ت → كْتُبْ → helper alif, and the middle ت has a dammah, so: اُكْتُبْ “Write!”. Kasrah would break rule #4, and لَا تَكْتُبْ forbids instead of commands.'},
  {p:'فَاكْتُبُوْهُ means…',ar:'فَاكْتُبُوْهُ',options:['“Write it down!” — a command with هُ attached','“They wrote it”','“Don\'t write it”'],a:0,why:'It is the command اُكْتُبُوْا (write, you all!) + هُ (it) — from Ayat al-Dayn. “They wrote” would be كَتَبُوْهُ (past), and forbidding needs لَا.'}
 ]}
]},
{day:10,title:{en:'Command, Forbid or Observe?',bn:'আদেশ/নিষেধ/বর্ণনা'},steps:[
 {t:'sort',prompt:'Command, forbidding or observation?',cats:CFO,items:[{ar:'اِذْهَبْ',k:'c',note:'“Go!”'},{ar:'لَا تُطِعْ',k:'f',note:'“Don’t obey!” — lightest with لا.'},{ar:'لَا يَذُوْقُوْنَ',k:'o',note:'“They do not taste” — 3rd person, just a statement.'},{ar:'اُسْجُدُوْا',k:'c',note:'“Prostrate, all of you!”'},{ar:'فَاكْتُبُوْهُ',k:'c',note:'“Write it down!”'},{ar:'لَا تَخَافَا',k:'f',note:'“Don’t (you two) fear!”'}]}
]},
{day:10,title:{en:'Cumulative Ayaat',bn:'সমন্বিত আয়াত'},steps:[
 {t:'teach',kicker:'PAGE 52',title:'Label real ayaat',examples:[{ar:'فَلْيَنْظُرِ الْإِنْسَانُ إِلَىٰ طَعَامِهِ',en:'“Then let man look at his food” — lightest لِ + outside doer + harf of jarr + idhafah'},{ar:'إِنَّهُ لَقَوْلُ رَسُوْلٍ كَرِيْمٍ',en:'“It is the word of a noble messenger” — harf of nasb + idhafah + sifah'},{ar:'فَبَشِّرْهُمْ بِعَذَابٍ أَلِيْمٍ',en:'“So give them tidings of a painful punishment” — command + pronoun + jarr fragment'}]},
 {t:'drill',questions:[
  {p:'فَلْيَنْظُرِ — what makes يَنْظُر lightest?',ar:'فَلْيَنْظُرِ',options:['The لِ of “should” — “then let him look”','لَمْ','It is a command form'],a:0,why:'The لِ = “should/let him” makes the fi\'l lightest. There is no لَمْ here, and a true command form would have dropped the يـ prefix — this is 3rd person.'},
  {p:'فَلْيَنْظُرِ الْإِنْسَانُ — what is الْإِنْسَانُ?',ar:'الْإِنْسَانُ',options:['The outside doer — raf','The detail — nasb','A mudaf ilayh'],a:0,why:'“Let MAN look” — the named doer follows the fi\'l, in raf (-u). Nasb would need a fathah, and a mudaf ilayh would be jarr after a light ism.'},
  {p:'إِلَىٰ طَعَامِهِ — why is طَعَامِ jarr?',ar:'إِلَىٰ طَعَامِهِ',options:['إِلَىٰ is a harf of jarr','It is a sifah','إِنَّ made it nasb'],a:0,why:'إِلَىٰ (towards) forces jarr → طَعَامِ. Then ـهِ makes an idhafah: “HIS food”. It describes nothing (not a sifah), and there is no إِنَّ — which would give fathah anyway.'},
  {p:'إِنَّهُ لَقَوْلُ رَسُوْلٍ كَرِيْمٍ — why is رَسُوْلٍ jarr?',ar:'لَقَوْلُ رَسُوْلٍ',options:['It follows a harf of jarr','It is the مُضَاف إِلَيْهِ — “the word OF a messenger”','It is the doer'],a:1,why:'قَوْلُ is LIGHT (no tanween — a mudaf!) and رَسُوْلٍ is its mudaf ilayh → jarr. No harf of jarr appears before it, and a doer would be raf.'},
  {p:'…رَسُوْلٍ كَرِيْمٍ — what is كَرِيْمٍ?',ar:'رَسُوْلٍ كَرِيْمٍ',options:['A sifah matching رَسُوْلٍ in all four','Another mudaf','The detail of the act'],a:0,why:'كَرِيْمٍ (noble) DESCRIBES the messenger and matches him: jarr, singular, masculine, common — all four. A mudaf would be light and followed by jarr; a detail would be nasb.'},
  {p:'فَبَشِّرْهُمْ is a…',ar:'فَبَشِّرْهُمْ',options:['Command — “give them tidings!”','Forbidding','Observation'],a:0,why:'It follows the command recipe (lightest, ت dropped) with هُمْ attached: “give THEM tidings”. Forbidding would need لَا, and an observation would keep its normal dammah.'}
 ]}
]},
{day:11,title:{en:'Quran Boss Challenge',bn:'কুরআন বস চ্যালেঞ্জ'},steps:[
 {t:'story',text:"This is it — the final boss! Everything comes back to the three kinds. Sort real Quran words as fast as you can. Bismillah!"},
 {t:'timed',secs:30,cats:K3,items:[{ar:'قَلَمٌ',k:'ism'},{ar:'فِيْ',k:'harf'},{ar:'خَلَقَ',k:'fil'},{ar:'اللهُ',k:'ism'},{ar:'إِلَىٰ',k:'harf'},{ar:'يَعْلَمُ',k:'fil'},{ar:'نُوْرٌ',k:'ism'},{ar:'عَنْ',k:'harf'},{ar:'قَالَ',k:'fil'},{ar:'جَنَّةٌ',k:'ism'},{ar:'ذَهَبَ',k:'fil'},{ar:'مِنْ',k:'harf'},{ar:'إِنَّ',k:'harf'},{ar:'رَسُوْلٌ',k:'ism'},{ar:'يَنْصُرُ',k:'fil'}]}
]}
];
