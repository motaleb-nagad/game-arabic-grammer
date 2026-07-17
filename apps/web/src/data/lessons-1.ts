// Nahw Quest — sections 1–27 (workbook pages 1–27)
const K3 = [{k:'ism',l:'Ism',ar:'اِسْم'},{k:'fil',l:"Fi'l",ar:'فِعْل'},{k:'harf',l:'Harf',ar:'حَرْف'}];
const RNJ = [{k:'r',l:'Raf',ar:'رَفْع'},{k:'n',l:'Nasb',ar:'نَصْب'},{k:'j',l:'Jarr',ar:'جَرّ'}];
const LH = [{k:'l',l:'Light'},{k:'h',l:'Heavy'}];
const FPN = [{k:'f',l:'Fully'},{k:'p',l:'Partly'},{k:'n',l:'Non-flex'}];
const CP = [{k:'c',l:'Common'},{k:'p',l:'Proper'}];
const MF = [{k:'m',l:'Masculine'},{k:'f',l:'Feminine'}];
const YN = [{k:'y',l:'Yes'},{k:'n',l:'No'}];

export const SECTIONS = [
{day:1,title:{en:'Three Kinds of Words',bn:'তিন ধরনের শব্দ'},steps:[
 {t:'story',text:"Ahlan! I'm Noony. Here's the big secret of Arabic: every single word in the Quran is one of just THREE kinds. Learn to spot them, and Arabic starts unlocking itself. Ready?"},
 {t:'teach',kicker:'PAGE 1',title:'The Three Kinds',body:'Every Arabic word is one of these:',points:['Ism — the NAME of a person, place, thing, idea… even adjectives and adverbs!',"Fi'l — a word that has a TENSE (past, present or future).",'Harf — a word that makes NO sense unless another word comes after it.'],examples:[{ar:'كِتَابٌ',en:'a book — ism'},{ar:'ذَهَبَ',en:'he went — fi\'l'},{ar:'مِنْ',en:'from — harf'}]},
 {t:'drill',questions:[
  {p:'Which kind of word carries a TENSE (past, present or future)?',options:["Fi'l",'Ism','Harf'],a:0,why:"A fi'l is DEFINED by having a tense. An ism just names something — no tense. A harf has no meaning on its own at all, let alone a tense."},
  {p:'“Book”, “Makkah”, “peace” — even “loudly”. What kind are they?',options:['Ism','Fi\'l','Harf'],a:0,why:'They all NAME something — a thing, a place, an idea, even a manner (adverbs count as isms in Arabic!). Not fi\'ls: none of them has a tense. Not harfs: each makes sense standing alone.'},
  {p:'Which kind makes NO sense unless another word comes after it?',options:['Harf','Ism','Fi\'l'],a:0,why:'Say “from…” and stop — your listener is left hanging. That incompleteness is the harf. An ism (“book”) or a fi\'l (“he went”) makes sense on its own.'}
 ]},
 {t:'sort',prompt:'Sort each word: ism, fi\'l or harf?',cats:K3,items:[{en:'table',k:'ism'},{en:'from',k:'harf'},{en:'jumps',k:'fil'},{en:'Makkah',k:'ism'},{en:'of',k:'harf'},{en:'slept',k:'fil'},{en:'loudly',k:'ism',note:'Sneaky — adverbs count as isms in Arabic!'},{en:'peace',k:'ism'},{en:'on',k:'harf'}]}
]},
{day:1,title:{en:'The Four Properties',bn:'ইসমের চারটি বৈশিষ্ট্য'},steps:[
 {t:'teach',kicker:'PAGE 2',title:'Every ism has four properties',points:['1. Status — its role in the sentence','2. Number — singular, pair or plural','3. Gender — masculine or feminine','4. Type — common or proper']},
 {t:'teach',title:'Three Forms of Status',points:['Raf (رَفْع) — the DOER of the act (subject)','Nasb (نَصْب) — the DETAIL of the act (object)','Jarr (جَرّ) — the word after “of” (possessive)'],examples:[{en:'“A teacher entered.” → teacher = R'},{en:'“The teacher threw a pencil.” → pencil = N'},{en:'“The teacher’s student woke up.” → teacher’s = J'}]},
 {t:'drill',questions:[
  {p:'Which of these is NOT a property of the ism?',options:['Status','Tense','Gender','Number'],a:1,why:'Tense belongs to the FI\'L only. The ism\'s four properties are status, number, gender and type — status, gender and number are all on the list, so they are wrong picks here.'},
  {p:'What does STATUS tell you about an ism?',options:['Its role in the sentence','How many it is','Whether it is he or she'],a:0,why:'Status = the ism\'s ROLE: doer, detail, or after-“of”. “How many” is the NUMBER property, and “he or she” is GENDER — different properties.'},
  {p:'The DOER of the act has which status?',options:['Raf','Nasb','Jarr'],a:0,why:'Raf marks the doer (subject). Nasb marks the detail of the act — what got acted on — and jarr is only for the word after “of”.'},
  {p:'The DETAIL of the act (what got acted on) has which status?',options:['Raf','Nasb','Jarr'],a:1,why:'Nasb marks the detail. Raf would make it the doer — but it isn\'t doing anything. Jarr needs an “of / ’s” relationship, which a plain object doesn\'t have.'},
  {p:'The word after “of” (possessive) has which status?',options:['Raf','Nasb','Jarr'],a:2,why:'Jarr is the after-“of” status. Raf and nasb are about doing and receiving the act — possession is neither.'},
  {p:'“The teacher threw a pencil.” Status of “pencil”?',options:['Raf — it is the doer','Nasb — it is the detail of the act','Jarr — it comes after “of”'],a:1,why:'The pencil is what got thrown — the detail → nasb. Not raf: the pencil isn\'t doing the throwing (the teacher is). Not jarr: there is no “of” before it.'},
  {p:'“My TEACHER’S student woke up.” Status of “teacher’s”?',options:['Raf','Nasb','Jarr'],a:2,why:'“Teacher’s” = “the student OF the teacher” → jarr. The doer of the waking is the STUDENT (that\'s the raf word), and nothing here is a detail of the act.'}
 ]}
]},
{day:1,title:{en:'Status Practice',bn:'স্ট্যাটাস অনুশীলন'},steps:[
 {t:'teach',kicker:'PAGE 3',title:'Spot R, N and J in English',body:'Before Arabic endings, train your eye on English: who is DOING (R), what is the DETAIL (N), and what follows “of / ’s” (J).'},
 {t:'sort',prompt:'What status is the highlighted word?',cats:RNJ,items:[{en:'teacher — “My TEACHER drinks milk”',k:'r'},{en:'milk — “My teacher drinks MILK”',k:'n'},{en:'vegetables — “He doesn’t like VEGETABLES”',k:'n'},{en:'students — “His STUDENTS like shawarmas”',k:'r'},{en:'teacher’s — “My TEACHER’S student woke up”',k:'j'},{en:'shawarmas — “He buys SHAWARMAS”',k:'n'}]},
 {t:'drill',questions:[
  {p:'“May Allah forgive my teachers.” Status of “Allah”?',options:['Raf — the doer of forgiving','Nasb — the detail','Jarr — after “of”'],a:0,why:'Allah is the one doing the forgiving → raf. Not nasb: “my teachers” are the ones being forgiven (that\'s the detail). Not jarr: there is no “of” before “Allah”.'},
  {p:'Same sentence — status of “teachers”?',options:['Raf','Nasb','Jarr'],a:1,why:'The teachers are being forgiven — the detail of the act → nasb. Not raf: the doer is Allah. Not jarr: “my teachers” is not after an “of”.'},
  {p:'“The STUDENT’S pen fell.” Status of “student’s”?',options:['Raf','Nasb','Jarr'],a:2,why:'“Student’s” = “the pen OF the student” → jarr. Not raf: the thing doing the falling is the PEN. Not nasb: falling has no object here.'}
 ]}
]},
{day:2,title:{en:'How to Tell Status',bn:'স্ট্যাটাস চেনার উপায়'},steps:[
 {t:'teach',kicker:'PAGE 4',title:'Ending sounds give it away',rows:[['','رَفْع Raf','نَصْب Nasb','جَرّ Jarr'],['Singular','-u / -un','-a / -an','-i / -in'],['Pair','-aani','-ayni','-ayni'],['Plural (m)','-oona','-eena','-eena'],['Plural (f)','-aatu(n)','-aati(n)','-aati(n)']],body:'Notice: pair and plural endings are SHARED between nasb and jarr — context decides.'},
 {t:'drill',questions:[
  {p:'A singular ends in -u / -un (ـُ / ـٌ). Its status?',ar:'كِتَابٌ',options:['Raf','Nasb','Jarr','Nasb or Jarr'],a:0,why:'-u/-un is the singular RAF ending. Not nasb (-a/-an, كِتَابًا) and not jarr (-i/-in, كِتَابٍ) — and singular endings are never shared, so “nasb or jarr” is out too.'},
  {p:'A singular ends in -a / -an (ـَ / ـً). Its status?',ar:'كِتَابًا',options:['Raf','Nasb','Jarr','Nasb or Jarr'],a:1,why:'-a/-an is the singular NASB ending. Raf is -u/-un and jarr is -i/-in. Only PAIR and PLURAL endings get shared — singulars always show their exact status.'},
  {p:'A singular ends in -i / -in (ـِ / ـٍ). Its status?',ar:'كِتَابٍ',options:['Raf','Nasb','Jarr'],a:2,why:'-i/-in is the singular JARR ending. Raf would be -u/-un and nasb -a/-an — the kasrah sound is jarr\'s signature.'},
  {p:'A pair ends in -aani (ـَانِ). Its status?',ar:'مُسْلِمَانِ',options:['Raf','Nasb','Jarr','Nasb or Jarr'],a:0,why:'-aani is the RAF pair. It is never shared — the pair only shares the OTHER ending: nasb and jarr both use -ayni (ـَيْنِ).'},
  {p:'A pair ends in -ayni (ـَيْنِ). Its status?',ar:'مُسْلِمَيْنِ',options:['Raf','Nasb only','Jarr only','Nasb or Jarr'],a:3,why:'-ayni is SHARED by nasb and jarr — you cannot pick just one without context. Not raf: the raf pair is -aani (مُسْلِمَانِ).'},
  {p:'A masculine plural ends in -oona (ـُوْنَ). Its status?',ar:'مُسْلِمُوْنَ',options:['Raf','Nasb','Nasb or Jarr'],a:0,why:'-oona is the RAF masculine plural. Nasb and jarr share -eena (ـِيْنَ) — so a plain -oona word can only be raf.'},
  {p:'A masculine plural ends in -eena (ـِيْنَ). Its status?',ar:'مُسْلِمِيْنَ',options:['Raf','Nasb only','Jarr only','Nasb or Jarr'],a:3,why:'-eena is SHARED by nasb and jarr; only context decides which. Not raf: the raf plural is -oona.'},
  {p:'A feminine plural ends in -aatu(n) (ـَاتٌ). Its status?',ar:'مُسْلِمَاتٌ',options:['Raf','Nasb','Nasb or Jarr'],a:0,why:'The dammah on ات = RAF feminine plural. Nasb and jarr share the kasrah form -aati(n) — so the dammah form is raf alone.'},
  {p:'A feminine plural ends in -aati(n) (ـَاتٍ). Its status?',ar:'مُسْلِمَاتٍ',options:['Raf','Nasb only','Jarr only','Nasb or Jarr'],a:3,why:'The kasrah on ات is SHARED by nasb and jarr — the feminine plural never takes a fathah, so nasb borrows this form. Raf would be -aatun with a dammah.'}
 ]}
]},
{day:2,title:{en:'Status of Quran Words',bn:'কুরআনের শব্দে স্ট্যাটাস'},steps:[
 {t:'teach',kicker:'PAGE 5',title:'Real Quran words',body:'Read the ENDING of each word: -u/-un = raf · -a/-an = nasb · -i/-in = jarr · -oona = raf · -eena = nasb/jarr.'},
 {t:'sort',prompt:'What is the status?',cats:RNJ,items:[{ar:'النَّاسُ',k:'r'},{ar:'الْكِتَابَ',k:'n'},{ar:'وَاحِدَةٍ',k:'j'},{ar:'عِوَجًا',k:'n'},{ar:'الْأَرْضِ',k:'j'},{ar:'الْأَقْرَبُوْنَ',k:'r'},{ar:'بِسُلْطَانٍ',k:'j'},{ar:'السَّفِيْنَةُ',k:'r'}]}
]},
{day:2,title:{en:'The Muslim Chart',bn:'মুসলিম চার্ট'},steps:[
 {t:'teach',kicker:'PAGE 6',title:'The Muslim Chart — Masculine',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['رَفْع Raf','مُسْلِمٌ','مُسْلِمَانِ','مُسْلِمُوْنَ'],['نَصْب Nasb','مُسْلِمًا','مُسْلِمَيْنِ','مُسْلِمِيْنَ'],['جَرّ Jarr','مُسْلِمٍ','مُسْلِمَيْنِ','مُسْلِمِيْنَ']]},
 {t:'drill',questions:[
  {p:'Status and number?',ar:'مُسْلِمٌ',options:['Raf · Singular','Nasb · Singular','Raf · Plural'],a:0,why:'The ـٌ (-un) double dammah is the singular RAF ending. Nasb singular would be مُسْلِمًا (-an), and the raf plural is مُسْلِمُوْنَ (-oona) — a much longer word.'},
  {p:'Status and number?',ar:'مُسْلِمًا',options:['Raf · Singular','Nasb · Singular','Jarr · Singular'],a:1,why:'The ـً (-an) fathah tanween = singular NASB. Raf would be مُسْلِمٌ (-un) and jarr مُسْلِمٍ (-in) — read the last vowel sound!'},
  {p:'Status and number?',ar:'مُسْلِمٍ',options:['Raf · Singular','Nasb · Singular','Jarr · Singular'],a:2,why:'The ـٍ (-in) kasrah tanween = singular JARR. Raf is the dammah مُسْلِمٌ, nasb is the fathah مُسْلِمًا.'},
  {p:'Status and number?',ar:'مُسْلِمَانِ',options:['Raf · Pair','Nasb or Jarr · Pair','Raf · Plural'],a:0,why:'-aani (ـَانِ) = RAF pair, “two Muslims (doers)”. The nasb/jarr pair is مُسْلِمَيْنِ (-ayni), and the raf plural is مُسْلِمُوْنَ (-oona).'},
  {p:'Status and number?',ar:'مُسْلِمَيْنِ',options:['Raf · Pair','Nasb or Jarr · Pair','Nasb or Jarr · Plural'],a:1,why:'-ayni (ـَيْنِ) is the SHARED nasb/jarr pair. Not raf: that pair is مُسْلِمَانِ. Not the plural: the plural is مُسْلِمِيْنَ with a LONG ي (-eena) — this one has a short ay sound.'},
  {p:'Status and number?',ar:'مُسْلِمُوْنَ',options:['Raf · Plural','Nasb or Jarr · Plural','Raf · Pair'],a:0,why:'-oona (ـُوْنَ) = RAF masculine plural. The nasb/jarr plural is مُسْلِمِيْنَ (-eena), and the raf pair is مُسْلِمَانِ (-aani).'},
  {p:'Status and number?',ar:'مُسْلِمِيْنَ',options:['Raf · Plural','Nasb or Jarr · Plural','Nasb or Jarr · Pair'],a:1,why:'-eena (long ي) = the SHARED nasb/jarr PLURAL. Not the pair مُسْلِمَيْنِ — that has the short -ayni sound. Not raf: the raf plural is مُسْلِمُوْنَ.'}
 ]},
 {t:'teach',title:'The Muslim Chart — Feminine',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['رَفْع Raf','مُسْلِمَةٌ','مُسْلِمَتَانِ','مُسْلِمَاتٌ'],['نَصْب Nasb','مُسْلِمَةً','مُسْلِمَتَيْنِ','مُسْلِمَاتٍ'],['جَرّ Jarr','مُسْلِمَةٍ','مُسْلِمَتَيْنِ','مُسْلِمَاتٍ']],body:'Memorize this chart — it is the key to reading endings everywhere.'},
 {t:'drill',questions:[
  {p:'Status and number?',ar:'مُسْلِمَةٌ',options:['Raf · Singular','Nasb · Singular','Raf · Plural'],a:0,why:'The ة marks feminine, and ـٌ (-un) = singular RAF. Nasb would be مُسْلِمَةً; the raf feminine plural swaps ة for ات: مُسْلِمَاتٌ.'},
  {p:'Status and number?',ar:'مُسْلِمَةً',options:['Raf · Singular','Nasb · Singular','Jarr · Singular'],a:1,why:'ـً (-an) on the ة = singular NASB. Raf is the dammah مُسْلِمَةٌ and jarr the kasrah مُسْلِمَةٍ.'},
  {p:'Status and number?',ar:'مُسْلِمَةٍ',options:['Raf · Singular','Nasb · Singular','Jarr · Singular'],a:2,why:'ـٍ (-in) = singular JARR. The dammah form is raf, the fathah form is nasb — the kasrah gives jarr away.'},
  {p:'Status and number?',ar:'مُسْلِمَتَانِ',options:['Raf · Pair','Nasb or Jarr · Pair','Raf · Plural'],a:0,why:'-taani = RAF feminine pair. The nasb/jarr pair is مُسْلِمَتَيْنِ (-tayni), and the plural uses ات (مُسْلِمَاتٌ), not تان.'},
  {p:'Status and number?',ar:'مُسْلِمَتَيْنِ',options:['Raf · Pair','Nasb or Jarr · Pair','Nasb or Jarr · Plural'],a:1,why:'-tayni is the SHARED nasb/jarr feminine pair. Not raf: that is مُسْلِمَتَانِ. Not a plural: feminine plurals use ات, and there is none here.'},
  {p:'Status and number?',ar:'مُسْلِمَاتٌ',options:['Raf · Plural','Nasb or Jarr · Plural','Raf · Pair'],a:0,why:'ات + dammah tanween = RAF feminine plural. With kasrah (مُسْلِمَاتٍ) it becomes the shared nasb/jarr form; the pair would use تان.'},
  {p:'Status and number?',ar:'مُسْلِمَاتٍ',options:['Raf · Plural','Nasb or Jarr · Plural','Nasb or Jarr · Pair'],a:1,why:'ات + kasrah = the SHARED nasb/jarr feminine plural — the feminine plural never takes fathah, so nasb borrows this form. Raf is مُسْلِمَاتٌ; the pair would show تين.'}
 ]}
]},
{day:3,title:{en:'Light vs Heavy',bn:'হালকা বনাম ভারী'},steps:[
 {t:'teach',kicker:'PAGE 7',title:'Light vs Heavy',body:'Normally an ism is HEAVY. It becomes LIGHT by removing the extra “n” sound:',points:['Remove the double accent (tanween): مُسْلِمٌ → مُسْلِمُ','Remove the extra ن at the end: مُسْلِمُوْنَ → مُسْلِمُوْ','NOTE: ال doesn’t like tanween, but an ism with ال is NOT considered light.']},
 {t:'sort',prompt:'Light or heavy?',cats:LH,items:[{ar:'كِتَابٌ',k:'h'},{ar:'كِتَابُ',k:'l'},{ar:'مُسْلِمُوْنَ',k:'h'},{ar:'مُسْلِمُوْ',k:'l'},{ar:'مُسْلِمَةً',k:'h'},{ar:'مُسْلِمَتَا',k:'l'}]}
]},
{day:3,title:{en:'Four Reasons for Lightness',bn:'হালকা হওয়ার চার কারণ'},steps:[
 {t:'teach',kicker:'PAGE 8',title:'Only FOUR reasons an ism is light',body:'You will collect these through the course:',points:['1. It is a مُضَاف — the “of” word (Idhafah section)','2. It is the one being called','3. It follows the لَا of absolute negation','4. It is partly flexible — it can never carry tanween']},
 {t:'drill',questions:[
  {p:'Which of these IS one of the four reasons an ism goes light?',options:['It is a مُضَاف (the “of” word)','It has ال','It is plural'],a:0,why:'Being a mudaf is reason #1. ال merely dislikes tanween — an ال word is NOT counted as light. And number (plural) never affects lightness.'},
  {p:'يَا هَارُوْنُ — why is هَارُوْنُ light?',ar:'يَا هَارُوْنُ',options:['It is the one being called','It is a mudaf','It follows لَا'],a:0,why:'يَا means “O Harun!” — the one being CALLED goes light (reason #2). It is not a mudaf (no “of” here) and there is no لَا in sight.'},
  {p:'لَا رَيْبَ — why is رَيْبَ light?',ar:'لَا رَيْبَ',options:['It follows the لَا of absolute negation','It is a proper name','It is partly flexible'],a:0,why:'Reason #3: the لَا of absolute negation (“no doubt AT ALL”) makes its ism light. رَيْب is not a name, and it is fully flexible.'},
  {p:'مَكَّةُ can NEVER carry tanween. Why?',ar:'مَكَّةُ',options:['It is partly flexible','It has ال','It is a feminine plural'],a:0,why:'Reason #4: partly flexible isms (like place names) can never be heavy. There is no ال on مَكَّة, and it is a singular, not a plural.'},
  {p:'الْكِتَابُ has no tanween. Is it light?',ar:'الْكِتَابُ',options:['Yes — no tanween means light','No — ال just dislikes tanween'],a:1,why:'ال removes tanween, but that is NOT lightness — an ism is light only for one of the four reasons, and “having ال” is not one of them.'}
 ]}
]},
{day:3,title:{en:'Flexibility',bn:'ফ্লেক্সিবিলিটি'},steps:[
 {t:'teach',kicker:'PAGE 9',title:'Three categories of flexibility',points:['Fully flexible — most isms: can be heavy or light and show all 3 statuses','Non-flexible — only ONE form, looks the same in every status (words ending in alif like مُوْسَىٰ, ism mowsool like الَّذِيْ, pointing words like هَٰذَا)','Partly flexible — cannot be heavy, cannot take kasrah: one form for raf, one shared form for nasb + jarr']},
 {t:'drill',questions:[
  {p:'Most isms can be heavy or light and show all three statuses. They are…',options:['Fully flexible','Partly flexible','Non-flexible'],a:0,why:'That is the definition of FULLY flexible — the default. Partly flexible words can never be heavy or take kasrah; non-flexible words have just one frozen form.'},
  {p:'How flexible is this word?',ar:'مُوْسَىٰ',options:['Fully flexible','Partly flexible','Non-flexible'],a:2,why:'مُوْسَىٰ ends in alif — words ending in alif NEVER change form, in any status. Not partly: partly flexible words still change between raf and nasb/jarr. Not fully: it shows no endings at all.'},
  {p:'How flexible is the ism mowsool?',ar:'الَّذِيْ',options:['Non-flexible','Fully flexible','Partly flexible'],a:0,why:'الَّذِيْ keeps exactly one form everywhere — ism mowsool is on the non-flexible list, alongside alif-enders and pointing words.'},
  {p:'How flexible is this pointing word?',ar:'هَٰذَا',options:['Fully flexible','Partly flexible','Non-flexible'],a:2,why:'Pointing words like هَٰذَا look the same in every status — non-flexible. Fully or partly flexible words would change their ending.'},
  {p:'A PARTLY flexible ism…',options:['Cannot take tanween or kasrah','Shows every ending normally','Never changes form at all'],a:0,why:'Partly flexible = never heavy (no tanween) and no kasrah: one form for raf, one shared form for nasb + jarr. “Every ending” is fully flexible; “never changes” is NON-flexible.'}
 ]}
]},
{day:3,title:{en:'Partly Flexible: A Closer Look',bn:'আংশিক ফ্লেক্সিবল'},steps:[
 {t:'teach',kicker:'PAGE 10',title:'Who is partly flexible?',points:['Proper names of places (more than 3 letters): مَكَّةُ, بَاكِسْتَانُ','Non-Arab proper names (more than 3 letters): إِبْرَاهِيْمُ','EXCEPTION: 3-letter names are fully flexible: نُوْحٌ, عَدْنٌ','Only four Arab prophets: مُحَمَّدٌ، صَالِحٌ، هُوْدٌ، شُعَيْبٌ — the rest are non-Arab names.']},
 {t:'sort',prompt:'Fully, partly or non-flexible?',cats:FPN,items:[{ar:'مُوْسَىٰ',k:'n',note:'Ends in alif — non-flexible.'},{ar:'مُحَمَّدٌ',k:'f',note:'An Arab prophet’s name — fully flexible.'},{ar:'يُوْسُفُ',k:'p',note:'Non-Arab name, more than 3 letters.'},{ar:'نُوْحٌ',k:'f',note:'Only 3 letters — the exception!'},{ar:'مَكَّةُ',k:'p'},{ar:'هَٰذَا',k:'n'}]}
]},
{day:4,title:{en:'Number',bn:'বচন (Number)'},steps:[
 {t:'teach',kicker:'PAGE 11',title:'Five kinds of plural',points:['1. Normal masculine plural (Muslim chart)','2. Normal feminine plural (Muslim chart)','3. Human broken plural — رُسُلٌ, عُلَمَآءُ','4. Non-human broken plural — كُتُبٌ, مَسَاجِدُ','5. Plural by meaning — نَاسٌ (people), قَوْمٌ (nation)'],body:'Broken plurals have no plural ENDINGS — you only know them through vocabulary. ALL non-human plurals are treated as “she”.'},
 {t:'drill',questions:[
  {p:'What kind of plural?',ar:'مُسْلِمُوْنَ',options:['Normal masculine plural','Human broken plural','Plural by meaning'],a:0,why:'It carries the chart ending -oona — that IS the normal masculine plural. Broken plurals have NO plural ending, and “plural by meaning” words look singular.'},
  {p:'What kind of plural?',ar:'آيَاتٌ',options:['Normal feminine plural','Non-human broken plural','Normal masculine plural'],a:0,why:'The ات ending is the normal feminine plural from the chart. It is not broken (it HAS a plural ending) and certainly not the masculine -oona type.'},
  {p:'What kind of plural?',ar:'رُسُلٌ',options:['Human broken plural','Normal masculine plural','Plural by meaning'],a:0,why:'رُسُلٌ (messengers) has no -oona or ات ending — the word itself broke and changed shape. Messengers are human, so: human broken plural.'},
  {p:'What kind of plural?',ar:'كُتُبٌ',options:['Non-human broken plural','Normal feminine plural','Human broken plural'],a:0,why:'كُتُبٌ (books) is a broken plural — no plural ending. Books are non-human, so it is treated as “she”. Not the ات type, and not human.'},
  {p:'What kind of plural?',ar:'قَوْمٌ',options:['Plural by meaning','Normal masculine plural','Non-human broken plural'],a:0,why:'قَوْمٌ (a nation) LOOKS singular but means many people — plural by meaning. No plural ending (not the chart type) and no broken shape either.'}
 ]},
 {t:'sort',prompt:'How is this plural treated?',cats:[{k:'they',l:'“They”'},{k:'she',l:'“She”'}],items:[{ar:'رُسُلٌ',k:'they',note:'Human broken plural — messengers.'},{ar:'كُتُبٌ',k:'she',note:'Non-human — books are treated as “she”.'},{ar:'الْجِبَالُ',k:'she',note:'Mountains — non-human.'},{ar:'الْمُؤْمِنُوْنَ',k:'they'},{ar:'مَسَاجِدُ',k:'she'},{ar:'آيَاتٌ',k:'she'}]}
]},
{day:4,title:{en:'Feminine — Because the Arabs Said So',bn:'আরবদের কথায় স্ত্রীলিঙ্গ'},steps:[
 {t:'teach',kicker:'PAGE 12',title:'Feminine by convention',body:'Some words look masculine but the Arabs treated them as feminine. The battlefield story carries them: during a حَرْب (war) a soldier gazed at the سَمَآء (sky) till the شَمْس (sun) rose… surrounded by نَار (fire), he crossed the أَرْض (earth) in the hot رِيْح (wind), found a دَار (house), a كَأْس (cup)… and struck it with his عَصَا (staff).'},
 {t:'tag',prompt:'Tap every word that is feminine “because the Arabs said so”',hint:'Think of the soldier’s story!',words:[{w:'شَمْس (sun)',t:true},{w:'قَلَم (pen)',t:false,why:'قَلَم is ordinary masculine.'},{w:'نَار (fire)',t:true},{w:'أَرْض (earth)',t:true},{w:'بَيْت (house)',t:false,why:'بَيْت is masculine — دَار is the feminine one.'},{w:'رِيْح (wind)',t:true},{w:'دَار (home)',t:true},{w:'كِتَاب (book)',t:false,why:'كِتَاب is ordinary masculine.'}]}
]},
{day:4,title:{en:'Gender',bn:'লিঙ্গ (Gender)'},steps:[
 {t:'teach',kicker:'PAGE 13',title:'Masculine is the default',points:['Real feminine — أُمّ (mother), بَقَرَة (cow)','Fake feminine markers — ة، ىٰ، اء (in some cases)','Non-human broken plurals → feminine','Proper names of places → feminine','Body parts that come in pairs → feminine','“Because the Arabs said so” words (page 12)']},
 {t:'drill',questions:[
  {p:'Why is تَذْكِرَة treated as feminine?',ar:'تَذْكِرَةٌ',options:['It ends in ة','It is a place name','The Arabs said so'],a:0,why:'The ة (taa marbutah) is the classic feminine marker. It is not a place, and it does not need the “Arabs said so” list — the ة already decides it.'},
  {p:'Why is الْجِبَالُ (mountains) treated as feminine?',ar:'الْجِبَالُ',options:['Non-human broken plural → “she”','It ends in ة','It is a body part'],a:0,why:'ALL non-human plurals are treated as “she” — that is the rule. There is no ة on it, and mountains are not body parts!'},
  {p:'Why is مَكَّةُ feminine?',ar:'مَكَّةُ',options:['Proper names of places are feminine','It has ال','It is a broken plural'],a:0,why:'Place names are treated as feminine (the ة helps too). ال has nothing to do with gender, and مَكَّة is singular — not a plural at all.'},
  {p:'يَد (hand) is feminine. Why?',ar:'يَدٌ',options:['Body parts that come in pairs are feminine','It ends in ة','It is real feminine'],a:0,why:'Hands come in pairs — paired body parts are treated as feminine. There is no ة on يَد, and a hand is not a living “real feminine” being.'}
 ]},
 {t:'sort',prompt:'Treated as masculine or feminine?',cats:MF,items:[{ar:'بَشَرٌ',k:'m',note:'A person — masculine default.'},{ar:'آيَاتٌ',k:'f'},{ar:'الْجِبَالُ',k:'f',note:'Non-human broken plural → she.'},{ar:'الْمُؤْمِنِيْنَ',k:'m'},{ar:'نِسَآءُ',k:'f'},{ar:'الْفِيْلُ',k:'m',note:'The elephant — masculine.'}]}
]},
{day:4,title:{en:'Status + Number + Gender',bn:'স্ট্যাটাস+বচন+লিঙ্গ'},steps:[
 {t:'teach',kicker:'PAGE 14',title:'Put three properties together',body:'Read the ending for STATUS, the form for NUMBER, and the markers for GENDER.'},
 {t:'drill',questions:[
  {p:'Status / Number / Gender?',ar:'الْإِنْسَانُ',options:['Raf / Singular / Masculine','Nasb / Singular / Masculine','Jarr / Plural / Feminine'],a:0,why:'The -u ending = raf (nasb would end -a, jarr -i). One human = singular, and with no feminine marker it stays the masculine default.'},
  {p:'Status / Number / Gender?',ar:'تَذْكِرَةً',options:['Raf / Singular / Feminine','Nasb / Singular / Feminine','Jarr / Plural / Masculine'],a:1,why:'The -an tanween = nasb (raf would be -un, jarr -in). The ة marks feminine, and the form is singular — no ات or pair ending.'},
  {p:'Status / Number / Gender?',ar:'الْقَمَرِ',options:['Raf / Singular / Masculine','Nasb / Plural / Masculine','Jarr / Singular / Masculine'],a:2,why:'The -i ending = jarr — that rules out raf (-u) and nasb (-a). The moon is one thing (singular) with no feminine marker (masculine).'},
  {p:'Status / Number / Gender?',ar:'الشَّمْسُ',options:['Raf / Singular / Feminine','Raf / Singular / Masculine','Jarr / Singular / Feminine'],a:0,why:'-u = raf, and شَمْس is feminine “because the Arabs said so” (the soldier\'s story!) even without a ة. Jarr would need an -i ending.'},
  {p:'Status / Number / Gender?',ar:'كِتَابًا',options:['Nasb / Singular / Masculine','Raf / Singular / Masculine','Nasb / Plural / Feminine'],a:0,why:'-an = nasb (raf is -un). One book = singular; no feminine marker and no plural shape — masculine.'},
  {p:'Status / Number / Gender?',ar:'الْأَرْضِ',options:['Jarr / Singular / Feminine','Jarr / Singular / Masculine','Raf / Singular / Feminine'],a:0,why:'-i = jarr, and أَرْض is another “Arabs said so” feminine from the battlefield story. Raf would need a dammah.'}
 ]}
]},
{day:5,title:{en:'Common vs Proper',bn:'কমন বনাম প্রপার'},steps:[
 {t:'teach',kicker:'PAGE 15',title:'7 kinds of proper',body:'Common is the default. An ism is PROPER if it is one of:',points:['1. Words with ال','2. Proper names','3. The one being called','4. Pronouns','5. Ism ishaarah (pointing words) — هَٰذِهِ، تِلْكَ','6. Ism mowsool — الَّذِيْ، مَنْ، مَا','7. The word before “of” — if the word after “of” is proper']},
 {t:'drill',questions:[
  {p:'Why is الْكِتَابُ proper?',ar:'الْكِتَابُ',options:['It has ال','It is a proper name','It is a pronoun'],a:0,why:'Rule #1: any word with ال is proper — “THE book” is a specific one. It is not a name of someone, nor a pronoun.'},
  {p:'Why is آدَمُ proper?',ar:'آدَمُ',options:['It is a proper name','It has ال','It is a pointing word'],a:0,why:'Rule #2: names of people are proper. There is no ال on آدَم, and it points at nobody — it NAMES someone.'},
  {p:'يَا نُوْحُ — why is نُوْحُ proper?',ar:'يَا نُوْحُ',options:['It is the one being called','It has ال','It is common'],a:0,why:'Rule #3: the one being called is proper (and light!). No ال here — and being called makes it anything but common.'},
  {p:'Why is هُوَ proper?',ar:'هُوَ',options:['Pronouns are proper','It has ال','It is a name'],a:0,why:'Rule #4: every pronoun is proper — “he” refers to someone specific. It carries no ال and names nobody in particular.'},
  {p:'Why is تِلْكَ proper?',ar:'تِلْكَ',options:['Pointing words are proper','It is a broken plural','It has tanween'],a:0,why:'Rule #5: ism ishaarah (pointing words) are proper — pointing singles something out. It is not a plural, and non-flexible words never take tanween.'},
  {p:'Why is الَّذِيْ proper?',ar:'الَّذِيْ',options:['Ism mowsool is proper','It is being called','It is a place name'],a:0,why:'Rule #6: the ism mowsool (“the one who…”) is proper. Nobody is calling it, and it is not a place.'},
  {p:'رَسُوْلُ اللهِ — is رَسُوْلُ proper?',ar:'رَسُوْلُ اللهِ',options:['Yes — the word after “of” is proper','No — رَسُوْل has no ال'],a:0,why:'Rule #7: the mudaf INHERITS properness from its mudaf ilayh. اللهِ is as proper as it gets, so “the messenger OF Allah” is a specific, proper messenger — no ال needed.'}
 ]}
]},
{day:5,title:{en:'Common / Proper Practice',bn:'কমন/প্রপার অনুশীলন'},steps:[
 {t:'sort',prompt:'Common or proper?',cats:CP,items:[{ar:'آدَمُ',k:'p',note:'A proper name.'},{ar:'الشَّجَرَةَ',k:'p',note:'Has ال.'},{ar:'مَرَضًا',k:'c'},{ar:'هُوَ',k:'p',note:'Pronouns are proper.'},{ar:'النَّاسِ',k:'p'},{ar:'غُلَامٍ',k:'c'},{ar:'ذَٰلِكَ',k:'p',note:'Pointing words are proper.'},{ar:'مُصَدِّقًا',k:'c'}]}
]},
{day:5,title:{en:'Four Properties Practice',bn:'চার বৈশিষ্ট্য অনুশীলন'},steps:[
 {t:'teach',kicker:'PAGE 17',title:'All four: S / N / G / T',body:'Status, Number, Gender, Type — call all four like a pro.'},
 {t:'drill',questions:[
  {p:'S / N / G / T?',ar:'نُوْحًا',options:['Nasb / Singular / Masculine / Proper','Raf / Singular / Masculine / Common','Jarr / Plural / Feminine / Proper'],a:0,why:'-an = nasb (not raf, which needs -un). Nuh is ONE man (singular, masculine) and a NAME (proper — never common). Bonus: 3 letters, so fully flexible!'},
  {p:'S / N / G / T?',ar:'الْمُؤْمِنِيْنَ',options:['Raf / Plural / Masculine / Proper','Nasb or Jarr / Plural / Masculine / Proper','Nasb / Singular / Masculine / Common'],a:1,why:'-eena is the SHARED nasb/jarr plural — it cannot be raf (that is -oona). The masculine plural form + ال makes it proper, not common.'},
  {p:'S / N / G / T?',ar:'آيَةً',options:['Nasb / Singular / Feminine / Common','Jarr / Singular / Feminine / Proper','Raf / Plural / Feminine / Common'],a:0,why:'-an = nasb (jarr would be -in, raf -un). The ة = feminine, singular form, and with no ال, no name, no pointing — it stays common.'},
  {p:'S / N / G / T?',ar:'اللهُ',options:['Raf / Singular / Masculine / Proper','Nasb / Singular / Masculine / Proper','Raf / Singular / Masculine / Common'],a:0,why:'-u = raf (nasb would be -a). Singular, masculine — and the name of Allah is the most proper ism there is; “common” is impossible.'},
  {p:'S / N / G / T?',ar:'رِجَالٍ',options:['Jarr / Plural / Masculine / Common','Raf / Plural / Masculine / Proper','Nasb / Singular / Feminine / Common'],a:0,why:'-in tanween = jarr. رِجَال (men) is a HUMAN broken plural — no plural ending, you know it from vocabulary — masculine, and with no ال or name it is common.'}
 ]}
]},
{day:5,title:{en:'Pronouns',bn:'সর্বনাম চার্ট'},steps:[
 {t:'teach',kicker:'PAGE 18',title:'Independent pronouns',rows:[['','مُفْرَد Singular','مُثَنًّى Pair','جَمْع Plural'],['3rd (m)','هُوَ','هُمَا','هُمْ'],['3rd (f)','هِيَ','هُمَا','هُنَّ'],['2nd (m)','أَنْتَ','أَنْتُمَا','أَنْتُمْ'],['2nd (f)','أَنْتِ','أَنْتُمَا','أَنْتُنَّ'],['1st','أَنَا','—','نَحْنُ']],body:'Attached versions: ـهُ ـهُمْ ـكَ ـكُمْ ـنَا ـيْ… they hook onto fi\'ls, isms and harfs.'},
 {t:'drill',questions:[
  {p:'What does this pronoun mean?',ar:'هُوَ',options:['He','She','They (m)'],a:0,why:'هُوَ = he (3rd person masculine singular). “She” is هِيَ and “they (m)” is هُمْ.'},
  {p:'What does this pronoun mean?',ar:'هِيَ',options:['She','He','You (f)'],a:0,why:'هِيَ = she. هُوَ is “he”, and “you (f)” is أَنْتِ — the أنت family is 2nd person.'},
  {p:'What does this pronoun mean?',ar:'هُمَا',options:['They two','They (m, many)','You two'],a:0,why:'هُمَا = they two (used for both m and f!). Many “they” is هُمْ / هُنَّ, and “you two” is أَنْتُمَا.'},
  {p:'What does this pronoun mean?',ar:'هُمْ',options:['They (m)','They (f)','You all (m)'],a:0,why:'هُمْ = they (masculine). The feminine is هُنَّ with the doubled ن, and “you all” is أَنْتُمْ — spot the أنت start.'},
  {p:'What does this pronoun mean?',ar:'هُنَّ',options:['They (f)','They (m)','You all (f)'],a:0,why:'هُنَّ = they (feminine) — the doubled ن marks the feminine plural. هُمْ is masculine; أَنْتُنَّ would be “you all (f)”.'},
  {p:'What does this pronoun mean?',ar:'أَنْتَ',options:['You (m)','You (f)','I'],a:0,why:'أَنْتَ with a FATHAH = you (masculine). With a kasrah (أَنْتِ) it becomes feminine — and “I” is أَنَا.'},
  {p:'What does this pronoun mean?',ar:'أَنْتِ',options:['You (f)','You (m)','She'],a:0,why:'The KASRAH at the end makes it feminine: you (f). أَنْتَ (fathah) is masculine, and “she” is هِيَ — 3rd person, not 2nd.'},
  {p:'What does this pronoun mean?',ar:'أَنْتُمْ',options:['You all (m)','They (m)','You two'],a:0,why:'أَنْتُمْ = you all (masculine) — أنت start means someone you are TALKING TO. هُمْ is “they”, and “you two” is أَنْتُمَا.'},
  {p:'What does this pronoun mean?',ar:'أَنْتُنَّ',options:['You all (f)','They (f)','You (f, one)'],a:0,why:'أَنْتُنَّ = you all (feminine) — the doubled ن again marks feminine plural. هُنَّ is 3rd person “they (f)”, and one “you (f)” is أَنْتِ.'},
  {p:'What does this pronoun mean?',ar:'أَنَا',options:['I','We','You (m)'],a:0,why:'أَنَا = I. “We” is نَحْنُ, and “you” is the أَنْتَ family.'},
  {p:'What does this pronoun mean?',ar:'نَحْنُ',options:['We','I','They (m)'],a:0,why:'نَحْنُ = we. “I” is أَنَا, and “they” is هُمْ — no ن sound there at all.'},
  {p:'كِتَابُهُ — what does the attached ـهُ mean?',ar:'كِتَابُهُ',options:['his — “his book”','my — “my book”','your — “your book”'],a:0,why:'ـهُ is the attached version of هُوَ → “his book”. “My” would be ـِيْ (كِتَابِيْ) and “your” ـكَ (كِتَابُكَ).'}
 ]}
]},
{day:5,title:{en:'Pronoun Notes',bn:'সর্বনামের নোট'},steps:[
 {t:'teach',kicker:'PAGE 19',title:'The status of pronouns',points:['An INDEPENDENT pronoun is always RAF.','An attached pronoun is NASB in two cases: attached to a fi\'l, or attached to a harf of nasb.','An attached pronoun is JARR in two cases: attached to an ism (idhafah), or after a harf of jarr.']},
 {t:'drill',questions:[
  {p:'هُمْ standing alone — what status?',ar:'هُمْ',options:['Raf','Nasb','Jarr'],a:0,why:'Independent pronouns are ALWAYS raf — no exceptions. Nasb and jarr only happen to ATTACHED pronouns.'},
  {p:'نَصَرَكَ — status of the attached كَ?',ar:'نَصَرَكَ',options:['Nasb — attached to a fi\'l','Jarr — attached to an ism','Raf — independent'],a:0,why:'نَصَرَ is a fi\'l (“he helped”), and a pronoun attached to a fi\'l is NASB: “he helped YOU”. Not jarr — that needs an ism or harf of jarr. Not raf — it is attached, not independent.'},
  {p:'إِنَّكُمْ — status of the attached كُمْ?',ar:'إِنَّكُمْ',options:['Nasb — attached to a harf of nasb','Jarr — after a harf of jarr','Raf'],a:0,why:'إِنَّ is a harf of NASB, so its attached pronoun is nasb — the second nasb case. إِنَّ is not a harf of jarr, and attached pronouns are never raf.'},
  {p:'رَبِّكَ — status of the attached كَ?',ar:'رَبِّكَ',options:['Raf','Nasb','Jarr — attached to an ism'],a:2,why:'رَبّ is an ISM, and pronoun-on-ism is idhafah — “the Lord OF you” → jarr. Not nasb: that needs a fi\'l or harf of nasb before it.'},
  {p:'فِيْهِنَّ — status of the attached هِنَّ?',ar:'فِيْهِنَّ',options:['Raf','Nasb','Jarr — after a harf of jarr'],a:2,why:'فِيْ is a harf of JARR, so the pronoun after it is jarr: “in them (f)”. The nasb cases need a fi\'l or a harf of nasb — فِيْ is neither.'}
 ]}
]},
{day:5,title:{en:'Pronoun Practice',bn:'সর্বনাম অনুশীলন'},steps:[
 {t:'drill',questions:[
  {p:'Properties and meaning?',ar:'هُوَ',options:['Raf / Singular / Masculine — “he”','Nasb / Singular / Feminine — “she”','Jarr / Plural / Masculine — “they”'],a:0,why:'هُوَ is the independent “he” — and independent pronouns are ALWAYS raf. “She” would be هِيَ and “they” هُمْ.'},
  {p:'وَعَدَكُمْ — status of the attached كُمْ?',ar:'وَعَدَكُمْ',options:['Nasb — attached to a fi\'l','Jarr — attached to an ism','Raf — independent'],a:0,why:'وَعَدَ is a fi\'l (“he promised”), so كُمْ is nasb: “he promised YOU ALL”. It is attached (not raf), and وَعَدَ is no ism (not jarr).'},
  {p:'فِيْهِنَّ — status of the attached هِنَّ?',ar:'فِيْهِنَّ',options:['Raf','Nasb','Jarr — after a harf of jarr'],a:2,why:'فِيْ is a harf of jarr → هِنَّ is jarr: “in them (f)”. Attached pronouns are never raf, and nasb needs a fi\'l or harf of nasb.'},
  {p:'لَكُمْ — status of the attached كُمْ?',ar:'لَكُمْ',options:['Jarr — after a harf of jarr','Nasb — attached to a fi\'l','Raf'],a:0,why:'لِ (“for”) is a harf of jarr → “for you all”, jarr. There is no fi\'l here, and attached pronouns cannot be raf.'},
  {p:'إِنَّهُ — status of the attached هُ?',ar:'إِنَّهُ',options:['Nasb — attached to a harf of nasb','Jarr — attached to an ism','Raf'],a:0,why:'إِنَّ is a harf of NASB, so هُ is nasb: “indeed HE…”. إِنَّ is not an ism (so no idhafah/jarr), and attached pronouns are never raf.'},
  {p:'دِيْنِكُمْ — status of the attached كُمْ?',ar:'دِيْنِكُمْ',options:['Jarr — attached to an ism (idhafah)','Nasb — attached to a fi\'l','Raf — independent'],a:0,why:'دِيْن is an ism → idhafah: “the religion OF you all” → jarr. دِيْن is not a fi\'l, and كُمْ here is attached, not independent.'}
 ]}
]},
{day:6,title:{en:'The Idhafah',bn:'ইদাফাহর নিয়ম'},steps:[
 {t:'teach',kicker:'PAGE 21',title:'Primary rules of الْإِضَافَة',points:['1. The مُضَاف (word before “of”): LIGHT + no ال','2. The مُضَاف إِلَيْهِ (word after “of”): JARR status','3. No long-distance relationship','4. The mudaf’s TYPE is dictated by the mudaf ilayh','5. Both must be isms'],examples:[{ar:'إِمَامُ الْمَسْجِدِ',en:'Imam of the masjid'},{ar:'بَيْتُهُ',en:'his house — pronoun idhafah'},{ar:'تَحْتَ الْأَرْضِ',en:'under the earth — special mudaf'}]},
 {t:'drill',questions:[
  {p:'The مُضَاف must be…',options:['Light, with no ال','Heavy, with tanween','In jarr status'],a:0,why:'Rule #1: the mudaf is LIGHT and never carries ال. Heavy + tanween is the opposite of light, and jarr is the mudaf ILAYH\'s status, not the mudaf\'s.'},
  {p:'The مُضَاف إِلَيْهِ must be in which status?',options:['Raf','Nasb','Jarr'],a:2,why:'The word after “of” is ALWAYS jarr — that is rule #2. Its raf/nasb never happens inside an idhafah.'},
  {p:'Can other words squeeze between mudaf and mudaf ilayh?',options:['No — no long-distance relationship','Yes — anywhere in the sentence','Only pronouns can'],a:0,why:'Rule #3: they must sit side by side. The sifah is the one that tolerates distance — NOT the idhafah.'},
  {p:'What dictates the mudaf’s TYPE (common/proper)?',options:['The mudaf ilayh','Its own ال','It is always common'],a:0,why:'Rule #4: the mudaf inherits type from the word after “of” — رَسُوْلُ اللهِ is proper because اللهِ is. The mudaf can never have ال, and it is not locked to common.'},
  {p:'The two words of an idhafah must both be…',options:['Isms','Fi\'ls','A harf + an ism'],a:0,why:'Rule #5: idhafah is an ism-ism relationship. Fi\'ls and harfs can never be mudaf or mudaf ilayh.'}
 ]}
]},
{day:6,title:{en:'Special Mudhafs',bn:'বিশেষ মুদাফ'},steps:[
 {t:'teach',kicker:'PAGE 22',title:'Special mudhafs',body:'They usually don’t translate with “of”. These are NASB by default:',rows:[['فَوْقَ','above'],['تَحْتَ','below'],['بَيْنَ','between'],['بَعْدَ','after'],['قَبْلَ','before'],['عِنْدَ','with / at / has'],['مَعَ','with'],['دُوْنَ','besides / other than'],['خَلْفَ','behind'],['أَمَامَ','in front of']],points:['These can be raf/nasb/jarr: كُلّ (every, all) · بَعْض (some) · أَيّ (which) · غَيْر (other than)']},
 {t:'drill',questions:[
  {p:'What does فَوْقَ mean?',ar:'فَوْقَ',options:['above','below','behind'],a:0,why:'فَوْقَ = above. “Below” is its opposite تَحْتَ, and “behind” is خَلْفَ.'},
  {p:'What does تَحْتَ mean?',ar:'تَحْتَ',options:['below','above','between'],a:0,why:'تَحْتَ = below/under — think “under the tree”. فَوْقَ is above and بَيْنَ is between.'},
  {p:'What does بَيْنَ mean?',ar:'بَيْنَ',options:['between','before','with'],a:0,why:'بَيْنَ = between (bayna-kum = between you). “Before” is قَبْلَ and “with” is مَعَ.'},
  {p:'What does بَعْدَ mean?',ar:'بَعْدَ',options:['after','before','above'],a:0,why:'بَعْدَ = after. Its time-twin قَبْلَ means before — don\'t swap them!'},
  {p:'What does قَبْلَ mean?',ar:'قَبْلَ',options:['before','after','behind'],a:0,why:'قَبْلَ = before (in time). بَعْدَ is after, and خَلْفَ is behind in SPACE, not time.'},
  {p:'What does عِنْدَ mean?',ar:'عِنْدَ',options:['with / at / has','between','other than'],a:0,why:'عِنْدَ = with/at/having — عِنْدَكَ means “you have”. بَيْنَ is between and دُوْنَ is other-than.'},
  {p:'What does مَعَ mean?',ar:'مَعَ',options:['with','in front of','below'],a:0,why:'مَعَ = with (company): مَعَ الصَّابِرِيْنَ “with the patient ones”. أَمَامَ is in-front-of; تَحْتَ is below. And remember مَعَ is a special mudaf — NOT a harf of jarr.'},
  {p:'What does دُوْنَ mean?',ar:'دُوْنَ',options:['besides / other than','with','after'],a:0,why:'دُوْنَ = besides/other than: مِنْ دُوْنِ اللهِ “other than Allah”. مَعَ is with, بَعْدَ is after.'},
  {p:'What does خَلْفَ mean?',ar:'خَلْفَ',options:['behind','in front of','above'],a:0,why:'خَلْفَ = behind. Its opposite أَمَامَ = in front of; فَوْقَ = above.'},
  {p:'What does أَمَامَ mean?',ar:'أَمَامَ',options:['in front of','behind','between'],a:0,why:'أَمَامَ = in front of (think of the imam standing in FRONT). خَلْفَ is behind, بَيْنَ is between.'}
 ]}
]},
{day:6,title:{en:'Idhafah or Not?',bn:'ইদাফাহ চেনা'},steps:[
 {t:'sort',prompt:'Is this an idhafah?',cats:YN,items:[{ar:'رَبُّكُمْ',k:'y',note:'Pronoun attached to an ism = idhafah: “your Lord”.'},{ar:'نَصْرُ اللهِ',k:'y',note:'“The help OF Allah” — light mudaf + jarr.'},{ar:'بَأْسًا شَدِيْدًا',k:'n',note:'Both heavy, same status — that is mowsoof + sifah.'},{ar:'بَيْنَهُمَا',k:'y',note:'Special mudaf + pronoun.'},{ar:'هُوَ اللهُ',k:'n',note:'A pronoun can never be a mudaf.'},{ar:'كُلِّ شَيْءٍ',k:'y'}]}
]},
{day:6,title:{en:'Idhafah with Pronouns',bn:'সর্বনামসহ ইদাফাহ'},steps:[
 {t:'drill',questions:[
  {p:'Translate:',ar:'أَنْفُسُكُمْ',options:['your (pl) selves','our selves','their selves'],a:0,why:'كُمْ = you all → “your selves”. “Our” would be نَا (أَنْفُسُنَا) and “their” هُمْ (أَنْفُسُهُمْ).'},
  {p:'Translate:',ar:'أَمْرُنَا',options:['his command','our command','your command'],a:1,why:'نَا = our → “our command”. “His” would be هُ (أَمْرُهُ) and “your” كُمْ (أَمْرُكُمْ).'},
  {p:'Translate:',ar:'قَوْمَهُمْ',options:['their nation','her nation','my nation'],a:0,why:'هُمْ = their → “their nation”. “Her” is هَا (قَوْمَهَا) and “my” is ـِيْ (قَوْمِيْ).'},
  {p:'Translate:',ar:'رَبِّيْ',options:['my Lord','your Lord','our Lord'],a:0,why:'The ـِيْ = my → “my Lord”. “Your Lord” is رَبُّكَ and “our Lord” رَبُّنَا.'},
  {p:'Translate:',ar:'كِتَابُهَا',options:['her book','his book','my book'],a:0,why:'هَا = her → “her book”. “His” is the dammah هُ (كِتَابُهُ) — listen for the difference — and “my” is كِتَابِيْ.'},
  {p:'Translate:',ar:'دِيْنُكُمْ',options:['your (pl) religion','their religion','our religion'],a:0,why:'كُمْ = you all → “your religion” (لَكُمْ دِيْنُكُمْ!). “Their” would be هُمْ and “our” نَا.'}
 ]}
]},
{day:6,title:{en:'Special Mudhaf Meanings',bn:'বিশেষ মুদাফ অর্থ'},steps:[
 {t:'drill',questions:[
  {p:'Translate:',ar:'تَحْتَ الشَّجَرَةِ',options:['under the tree','above the tree','behind the tree'],a:0,why:'تَحْتَ = under. “Above” would be فَوْقَ and “behind” خَلْفَ — the mudaf carries the meaning, الشَّجَرَةِ just goes jarr after it.'},
  {p:'Translate:',ar:'بَيْنَنَا',options:['after us','between us','before us'],a:1,why:'بَيْنَ = between + نَا = us → “between us”. بَعْدَ would be after and قَبْلَ before.'},
  {p:'Translate:',ar:'بَعْدَ الْفَرِيْضَةِ',options:['before the obligation','with the obligation','after the obligation'],a:2,why:'بَعْدَ = after. “Before” is قَبْلَ and “with” is مَعَ or عِنْدَ.'},
  {p:'Translate:',ar:'عِنْدَ اللهِ',options:['with Allah','above Allah','other than Allah'],a:0,why:'عِنْدَ = with/at → “with Allah” (as in reward kept with Him). دُوْنَ would be “other than”.'},
  {p:'Translate:',ar:'فَوْقَهُمْ',options:['above them','below them','between them'],a:0,why:'فَوْقَ = above + هُمْ = them. “Below them” would be تَحْتَهُمْ and “between them” بَيْنَهُمْ.'},
  {p:'Translate:',ar:'قَبْلَ الصَّلَاةِ',options:['before the prayer','after the prayer','during the prayer'],a:0,why:'قَبْلَ = before. بَعْدَ is after — and “during” isn\'t a special mudaf meaning here at all.'}
 ]}
]},
{day:7,title:{en:'Mowsoof + Sifah',bn:'মাওসুফ + সিফাহ'},steps:[
 {t:'teach',kicker:'PAGE 26',title:'Describing things',points:['The مَوْصُوْف (described) comes FIRST and is only one.','The صِفَة (description) comes AFTER and matches ALL FOUR properties of the mowsoof.','There may be more than one sifah, and it can tolerate a long-distance relationship.','Watch out: non-human plurals take FEMININE sifahs — الْكُتُبُ الصَّغِيْرَةُ “the small books”.'],examples:[{ar:'نَارٌ حَامِيَةٌ',en:'an intensely hot fire'},{ar:'قَوْلًا ثَقِيْلًا',en:'a heavy word'},{ar:'الْفَوْزُ الْكَبِيْرُ',en:'the great attainment'}]},
 {t:'drill',questions:[
  {p:'نَارٌ حَامِيَةٌ — which word is the sifah?',ar:'نَارٌ حَامِيَةٌ',options:['نَارٌ — it comes first','حَامِيَةٌ — it describes and comes after'],a:1,why:'The sifah always FOLLOWS its mowsoof: حَامِيَةٌ (blazing) describes نَارٌ (fire). The first word is the thing being described, never the description.'},
  {p:'How many properties must the sifah match?',options:['Just status','Status and gender','All four'],a:2,why:'Status, number, gender AND type — all four. Matching only one or two is not enough; that is exactly how you tell sifah apart from other pairings.'},
  {p:'Which comes first?',options:['The mowsoof (described)','The sifah (description)','Either order'],a:0,why:'Arabic describes AFTER naming: fire → blazing. If the “description” came first it would not be a sifah structure at all.'},
  {p:'الْكُتُبُ الصَّغِيْرَةُ — why is the sifah FEMININE for “books”?',ar:'الْكُتُبُ الصَّغِيْرَةُ',options:['Non-human plurals take feminine sifahs','كُتُب ends in ة','It is a mistake'],a:0,why:'Non-human plurals are treated as “she”, so their sifah goes feminine singular. كُتُب has no ة — the rule comes from the non-human plural, and the Quran uses it constantly.'},
  {p:'Can a sifah sit far away from its mowsoof?',options:['Yes — sifah tolerates long distance','No — they must touch'],a:0,why:'The SIFAH tolerates a long-distance relationship (and there can even be several sifahs). It is the IDHAFAH that demands its two words stay side by side.'}
 ]}
]},
{day:7,title:{en:'Harf of Jarr',bn:'জারের হারফ'},steps:[
 {t:'teach',kicker:'PAGE 27',title:'The harf of jarr makes its ism JARR',body:'11 harfs of jarr in the Quran. No long-distance relationship — the jarr ism comes right after:',rows:[['بِ','with'],['تَ','swear by Allah only'],['كَ','like (comparison)'],['لِ','for / have'],['وَ','oath (not “and”)'],['مِنْ','from'],['فِيْ','in / about'],['عَنْ','about / away from'],['عَلَىٰ','on / upon / against'],['حَتَّىٰ','until'],['إِلَىٰ','to / towards']]},
 {t:'drill',questions:[
  {p:'What does بِ mean?',ar:'بِالْحَقِّ',options:['with','from','until'],a:0,why:'بِ = with: بِالْحَقِّ “with the truth”. “From” is مِنْ and “until” is حَتَّىٰ.'},
  {p:'The swearing تَ can be used with…',ar:'تَاللهِ',options:['Allah\'s name only','any ism','fi\'ls'],a:0,why:'تَ swears by Allah ONLY: تَاللهِ. Other isms cannot follow it — and no harf of jarr ever works on a fi\'l.'},
  {p:'What does كَ mean?',ar:'كَعَصْفٍ',options:['like (comparison)','for','on'],a:0,why:'كَ = like: كَعَصْفٍ “like straw”. “For” is لِ and “on” is عَلَىٰ.'},
  {p:'What does لِ mean?',ar:'لِرَبِّكَ',options:['for / have','like','away from'],a:0,why:'لِ = for/belongs-to: لِرَبِّكَ “for your Lord”. “Like” is كَ and “away from” is عَنْ.'},
  {p:'The oath وَ (as in وَالْعَصْرِ) means…',ar:'وَالْعَصْرِ',options:['“By…!” — an oath','“and” — a connector','“in”'],a:0,why:'This وَ is a harf of JARR used for oaths — that is why الْعَصْرِ ends in -i. The connector “and” never changes a word\'s status, and “in” is فِيْ.'},
  {p:'What does مِنْ mean?',ar:'مِنْ خَوْفٍ',options:['from','in','to'],a:0,why:'مِنْ = from: “from fear”. “In” is فِيْ and “to” is إِلَىٰ.'},
  {p:'What does فِيْ mean?',ar:'فِيْ دِيْنِ اللهِ',options:['in / about','on','from'],a:0,why:'فِيْ = in/about: “in the religion of Allah”. “On” is عَلَىٰ and “from” is مِنْ.'},
  {p:'What does عَنْ mean?',ar:'عَنْ',options:['about / away from','with','below'],a:0,why:'عَنْ = about/away from: يَسْأَلُوْنَكَ عَنْ… “they ask you ABOUT…”. “With” is بِ or مَعَ, and “below” is the special mudaf تَحْتَ.'},
  {p:'What does عَلَىٰ mean?',ar:'عَلَىٰ',options:['on / upon / against','to / towards','for'],a:0,why:'عَلَىٰ = on/upon/against: عَلَيْهِمْ “upon them”. “Towards” is إِلَىٰ and “for” is لِ.'},
  {p:'What does حَتَّىٰ mean?',ar:'حَتَّىٰ مَطْلَعِ الْفَجْرِ',options:['until','from','like'],a:0,why:'حَتَّىٰ = until: “until the rise of dawn”. “From” is مِنْ and “like” is كَ.'},
  {p:'What does إِلَىٰ mean?',ar:'إِلَىٰ',options:['to / towards','on','about'],a:0,why:'إِلَىٰ = to/towards: إِلَى اللهِ “towards Allah”. “On” is عَلَىٰ and “about” is عَنْ or فِيْ.'}
 ]},
 {t:'sort',prompt:'Is this a harf-of-jarr fragment?',cats:YN,items:[{ar:'بِالْحَقِّ',k:'y'},{ar:'مِنْ خَوْفٍ',k:'y'},{ar:'لِرَبِّكَ',k:'y'},{ar:'مَعَ الْعُسْرِ',k:'n',note:'مَعَ is a special mudaf, not a harf of jarr!'},{ar:'فِيْ دِيْنِ اللهِ',k:'y'},{ar:'نَارٌ حَامِيَةٌ',k:'n',note:'That is mowsoof + sifah.'}]}
]}
];
