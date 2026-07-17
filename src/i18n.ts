// UI strings and day labels — copied verbatim from the prototype so the
// English/Bengali experience is identical.
import type { Bilingual } from './data/types';

export interface Strings {
  subtitle: string;
  letsGo: string;
  continueBtn: string;
  check: string;
  ltTitle: string;
  start: string;
  timesUp: string;
  sortedRight: string;
  claim: string;
  questComplete: string;
  cleared: string;
  dayStreak: string;
  backToMap: string;
  outOfHearts: string;
  heartsMsg: string;
  refillBtn: string;
  backMap2: string;
  nice: string;
  notQuite: string;
  perfect: string;
  almost: string;
  comboTag: string;
  combo2: string;
  combo3: string;
  combo5: string;
  comboBonus: string;
  tagAdjust: string;
  missedWord: string;
  wrongWord: string;
  gotIt: string;
  correctIs: string;
  drillQ: string;
  noSkip: string;
  comesBack: string;
  toastLocked: string;
  streakTag: string;
  doneTag: string;
  stDone: string;
  stCurrent: string;
  stLocked: string;
  stQa: string;
  qaNote: string;
  qaJump: string;
  nextUp: string;
  allDone: string;
}

export const UI: Record<'en' | 'bn', Strings> = {
  en: {
    subtitle: 'The full 53-section Nahw workbook, one quest at a time',
    letsGo: "Let's go!",
    continueBtn: 'Continue',
    check: 'Check',
    ltTitle: 'Lightning Round!',
    start: 'Start',
    timesUp: "Time's up!",
    sortedRight: 'answered right',
    claim: 'Claim reward',
    questComplete: 'Section Complete!',
    cleared: 'cleared',
    dayStreak: 'DAY STREAK',
    backToMap: 'Back to the map',
    outOfHearts: 'Out of hearts!',
    heartsMsg: 'Even Noony fumbles his harakat sometimes. Refill and jump back in.',
    refillBtn: 'Refill hearts',
    backMap2: 'Back to map',
    nice: 'Nice! +10 XP',
    notQuite: 'Not quite…',
    perfect: 'Perfect! +15 XP',
    almost: 'Almost!',
    comboTag: 'COMBO',
    combo2: 'Two in a row!',
    combo3: "You're on fire!",
    combo5: 'Unstoppable!',
    comboBonus: 'combo bonus!',
    tagAdjust: 'Adjust your picks and check again.',
    missedWord: 'You missed',
    wrongWord: 'Not this one:',
    gotIt: 'Got it! +5 XP',
    correctIs: 'The correct answer is',
    drillQ: 'QUESTION',
    noSkip: 'Every question must be answered correctly — no skipping.',
    comesBack: 'It will come back around until you get it right!',
    toastLocked: 'Finish the previous section to unlock — or turn on QA mode.',
    streakTag: 'STREAK',
    doneTag: 'DONE',
    stDone: 'DONE',
    stCurrent: 'START',
    stLocked: 'LOCKED',
    stQa: 'QA OPEN',
    qaNote:
      'QA mode is on — all 53 sections are unlocked. Tap any section to enter; use the step jumper inside a lesson.',
    qaJump: 'QA · JUMP TO STEP',
    nextUp: 'Next up:',
    allDone: 'Mashallah — you finished the whole workbook!',
  },
  bn: {
    subtitle: 'পুরো ৫৩ সেকশনের নাহু ওয়ার্কবুক — এক কোয়েস্ট করে করে',
    letsGo: 'চলো শুরু করি!',
    continueBtn: 'চালিয়ে যাও',
    check: 'যাচাই করো',
    ltTitle: 'লাইটনিং রাউন্ড!',
    start: 'শুরু',
    timesUp: 'সময় শেষ!',
    sortedRight: 'টি সঠিক',
    claim: 'পুরস্কার নাও',
    questComplete: 'সেকশন সম্পূর্ণ!',
    cleared: 'সম্পন্ন',
    dayStreak: 'দিনের স্ট্রিক',
    backToMap: 'ম্যাপে ফিরে যাও',
    outOfHearts: 'হার্ট শেষ!',
    heartsMsg: 'নূনিরও মাঝে মাঝে হারাকাত গুলিয়ে যায়। হার্ট রিফিল করে আবার ঝাঁপিয়ে পড়ো।',
    refillBtn: 'হার্ট রিফিল',
    backMap2: 'ম্যাপে ফেরো',
    nice: 'দারুণ! +১০ XP',
    notQuite: 'ঠিক হলো না…',
    perfect: 'একদম ঠিক! +১৫ XP',
    almost: 'প্রায় হয়ে গিয়েছিল!',
    comboTag: 'কম্বো',
    combo2: 'পরপর দুইটা!',
    combo3: 'তুমি তো দুর্দান্ত!',
    combo5: 'থামানো যাচ্ছে না!',
    comboBonus: 'কম্বো বোনাস!',
    tagAdjust: 'আবার বেছে নিয়ে যাচাই করো।',
    missedWord: 'বাদ পড়েছে:',
    wrongWord: 'এটা নয়:',
    gotIt: 'হয়ে গেছে! +৫ XP',
    correctIs: 'সঠিক উত্তর',
    drillQ: 'প্রশ্ন',
    noSkip: 'প্রতিটি প্রশ্ন সঠিক উত্তর না দিলে এগোনো যাবে না।',
    comesBack: 'সঠিক না হওয়া পর্যন্ত এটা আবার ঘুরে আসবে!',
    toastLocked: 'আগের সেকশনটা শেষ করলে খুলবে — অথবা QA মোড চালু করো।',
    streakTag: 'স্ট্রিক',
    doneTag: 'সম্পন্ন',
    stDone: 'সম্পন্ন',
    stCurrent: 'শুরু করো',
    stLocked: 'লকড',
    stQa: 'QA খোলা',
    qaNote:
      'QA মোড চালু — ৫৩টি সেকশনই খোলা। যেকোনো সেকশনে ঢুকতে ট্যাপ করো; ভেতরে স্টেপ জাম্পার আছে।',
    qaJump: 'QA · স্টেপে যাও',
    nextUp: 'এরপর:',
    allDone: 'মাশাআল্লাহ — পুরো ওয়ার্কবুক শেষ!',
  },
};

export const DAYS: Bilingual[] = [
  { en: 'DAY 1 · THE THREE KINDS & STATUS', bn: 'দিন ১ · তিন ধরন ও স্ট্যাটাস' },
  { en: 'DAY 2 · HOW TO TELL STATUS', bn: 'দিন ২ · স্ট্যাটাস চেনা' },
  { en: 'DAY 3 · LIGHT, HEAVY & FLEXIBILITY', bn: 'দিন ৩ · হালকা, ভারী ও ফ্লেক্সিবিলিটি' },
  { en: 'DAY 4 · NUMBER & GENDER', bn: 'দিন ৪ · বচন ও লিঙ্গ' },
  { en: 'DAY 5 · TYPES & PRONOUNS', bn: 'দিন ৫ · ধরন ও সর্বনাম' },
  { en: 'DAY 6 · IDHAFAH', bn: 'দিন ৬ · ইদাফাহ' },
  { en: 'DAY 7 · DESCRIBING & HARFS', bn: 'দিন ৭ · বর্ণনা ও হারফ' },
  { en: 'DAY 8 · POINTERS & SENTENCES', bn: 'দিন ৮ · ইশারা ও বাক্য' },
  { en: "DAY 9 · THE FI'L: PAST & PRESENT", bn: 'দিন ৯ · ফিʼল: অতীত ও বর্তমান' },
  { en: 'DAY 10 · LIGHT, LIGHTEST & COMMANDS', bn: 'দিন ১০ · হালকা, হালকাতম ও আদেশ' },
  { en: 'FINAL', bn: 'ফাইনাল' },
];
