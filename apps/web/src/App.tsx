import { Component, type CSSProperties, type ReactNode } from 'react';
import { loadSections } from './data/lessons';
import type { Lang, Section, Step } from './data/types';
import { UI, DAYS, type Strings } from './i18n';

/* Config that the design prototype exposed as editor props. */
const CFG = {
  qaMode: true,
  language: 'en' as Lang,
  startHearts: 5,
  lightningSeconds: 30,
};

type Screen = 'map' | 'lesson' | 'reward' | 'nohearts';
type FeedbackAction = 'next' | 'drillNext' | 'stay';

interface Feedback {
  ok: boolean;
  title: string;
  msg: string;
  action: FeedbackAction;
}
interface SortFlash {
  ok: boolean;
  msg: string;
  hold: boolean;
}

interface State {
  loaded: boolean;
  lang: Lang | null;
  qa: boolean | null;
  screen: Screen;
  secIndex: number;
  stepIndex: number;
  hearts: number;
  lessonXP: number;
  combo: number;
  feedback: Feedback | null;
  tagSel: Record<number, boolean>;
  sortIndex: number;
  sortFlash: SortFlash | null;
  sortQueue: number[] | null;
  drillIndex: number;
  drillMiss: boolean;
  timedPhase: 'intro' | 'run' | 'done';
  timedIndex: number;
  timedScore: number;
  timeLeft: number;
  xp: number;
  streak: number;
  completed: number[];
  toast: string | null;
}

const S = (o: CSSProperties): CSSProperties => o;

export interface AppProps {
  // Called after a section is completed, so the shell can sync earned points
  // to the backend. Optional so the game still runs standalone.
  onSectionComplete?: (sectionIndex: number, earnedXP: number) => void;
  onOpenRewards?: () => void;
  onLogout?: () => void;
}

export default class App extends Component<AppProps, State> {
  private SECTIONS: Section[] | null = null;
  private _timer: number | undefined;
  private _toastT: number | undefined;
  private _flashT: number | undefined;
  private _timedSecs = 0;
  private _lastDay: string | undefined;
  private confettiData = Array.from({ length: 22 }, (_, i) => ({
    left: (i * 37) % 100,
    size: 6 + (i % 3) * 3,
    size2: 10 + (i % 4) * 3,
    color: ['#ffffff', '#201e1d', '#f3f2f2'][i % 3],
    dur: 2.6 + (i % 5) * 0.5,
    delay: (i % 10) * 0.28,
  }));

  state: State = {
    loaded: false,
    lang: null,
    qa: null,
    screen: 'map',
    secIndex: 0,
    stepIndex: 0,
    hearts: 5,
    lessonXP: 0,
    combo: 0,
    feedback: null,
    tagSel: {},
    sortIndex: 0,
    sortFlash: null,
    sortQueue: null,
    drillIndex: 0,
    drillMiss: false,
    timedPhase: 'intro',
    timedIndex: 0,
    timedScore: 0,
    timeLeft: 30,
    xp: 0,
    streak: 0,
    completed: [],
    toast: null,
  };

  /* ---------------------------------------------------------------- helpers */
  curLang(): Lang {
    return this.state.lang ?? CFG.language ?? 'en';
  }
  strings(): Strings {
    return UI[this.curLang()];
  }
  qaOn(): boolean {
    return this.state.qa ?? CFG.qaMode ?? true;
  }
  bnNum(n: number | string): string {
    const d = '০১২৩৪৫৬৭৮৯';
    return String(n).replace(/\d/g, (x) => d[+x]);
  }
  num(n: number | string): string {
    return this.curLang() === 'bn' ? this.bnNum(n) : String(n);
  }

  /* -------------------------------------------------------------- lifecycle */
  componentDidMount() {
    try {
      const s = JSON.parse(localStorage.getItem('nahw-quest-v3') || 'null');
      if (s)
        this.setState({
          xp: s.xp || 0,
          streak: s.streak || 0,
          completed: s.completed || [],
          lang: s.lang || null,
          qa: typeof s.qa === 'boolean' ? s.qa : null,
        });
      this._lastDay = s && s.lastDay;
    } catch (e) {
      /* ignore */
    }
    loadSections()
      .then((sections) => {
        this.SECTIONS = sections;
        this.setState({ loaded: true });
      })
      .catch((e) =>
        this.setState({ toast: 'Could not load lesson data: ' + e.message }),
      );
  }
  componentWillUnmount() {
    clearInterval(this._timer);
    clearTimeout(this._toastT);
    clearTimeout(this._flashT);
  }

  save() {
    const { xp, streak, completed, lang, qa } = this.state;
    try {
      localStorage.setItem(
        'nahw-quest-v3',
        JSON.stringify({ xp, streak, completed, lang, qa, lastDay: this._lastDay }),
      );
    } catch (e) {
      /* ignore */
    }
  }

  toggleLang() {
    this.setState({ lang: this.curLang() === 'en' ? 'bn' : 'en' }, () => this.save());
  }
  toggleQa() {
    this.setState({ qa: !this.qaOn() }, () => this.save());
  }
  startHearts() {
    return CFG.startHearts ?? 5;
  }
  showToast(msg: string) {
    clearTimeout(this._toastT);
    this.setState({ toast: msg });
    this._toastT = window.setTimeout(() => this.setState({ toast: null }), 2600);
  }
  resetStep(extra?: Partial<State>) {
    clearInterval(this._timer);
    clearTimeout(this._flashT);
    this.setState(
      Object.assign(
        {
          feedback: null,
          tagSel: {},
          sortIndex: 0,
          sortFlash: null,
          sortQueue: null,
          drillIndex: 0,
          drillMiss: false,
          timedPhase: 'intro',
          timedIndex: 0,
          timedScore: 0,
        },
        extra || {},
      ) as Pick<State, never>,
    );
  }
  startLesson(i: number) {
    this.resetStep({
      screen: 'lesson',
      secIndex: i,
      stepIndex: 0,
      hearts: this.startHearts(),
      lessonXP: 0,
      combo: 0,
    });
  }
  bumpCombo() {
    const c = this.state.combo + 1;
    this.setState({ combo: c });
    return c;
  }
  breakCombo() {
    this.setState({ combo: 0 });
  }
  comboBonus(c: number) {
    return c >= 5 ? 5 : c >= 3 ? 3 : 0;
  }
  winTitle(c: number, base: string) {
    const t = this.strings();
    if (c >= 5) return `${t.combo5} ×${this.num(c)}`;
    if (c >= 3) return `${t.combo3} ×${this.num(c)}`;
    if (c >= 2) return t.combo2;
    return base;
  }
  winMsg(c: number, why?: string) {
    const b = this.comboBonus(c);
    if (b > 0) {
      const t = this.strings();
      return `+${this.num(b)} XP ${t.comboBonus} ${why || ''}`;
    }
    return why || '';
  }
  jumpStep(i: number) {
    this.resetStep({ stepIndex: i });
  }
  exitLesson() {
    clearInterval(this._timer);
    this.setState({ screen: 'map', feedback: null });
  }
  curSection(): Section | null {
    return this.SECTIONS ? this.SECTIONS[this.state.secIndex] : null;
  }
  next() {
    const sec = this.curSection();
    const n = this.state.stepIndex + 1;
    if (!sec || n >= sec.steps.length) return this.completeLesson();
    this.resetStep({ stepIndex: n });
  }
  loseHeart() {
    const h = this.state.hearts - 1;
    if (h <= 0) {
      clearInterval(this._timer);
      this.setState({ hearts: 0, feedback: null, screen: 'nohearts' });
      return false;
    }
    this.setState({ hearts: h });
    return true;
  }
  gain(n: number) {
    this.setState((s) => ({ lessonXP: s.lessonXP + n }));
  }
  completeLesson() {
    const today = new Date().toDateString();
    let { streak } = this.state;
    if (this._lastDay !== today) {
      streak += 1;
      this._lastDay = today;
    }
    const i = this.state.secIndex;
    const earned = this.state.lessonXP;
    this.setState(
      (s) => ({
        xp: s.xp + s.lessonXP,
        streak,
        completed: s.completed.includes(i) ? s.completed : [...s.completed, i],
        screen: 'reward' as Screen,
      }),
      () => {
        this.save();
        // Sync earned reward points to the backend (best-effort).
        this.props.onSectionComplete?.(i, earned);
      },
    );
  }

  /* ------------------------------------------------------------- step logic */
  answerQuiz(idx: number) {
    if (this.state.feedback) return;
    const t = this.strings();
    const step = this.curSection()!.steps[this.state.stepIndex];
    if (idx === step.a) {
      const c = this.bumpCombo();
      this.gain(10 + this.comboBonus(c));
      this.setState({
        feedback: { ok: true, title: this.winTitle(c, t.nice), msg: this.winMsg(c, step.why), action: 'next' },
      });
    } else {
      this.breakCombo();
      if (this.loseHeart())
        this.setState({ feedback: { ok: false, title: t.notQuite, msg: step.why || '', action: 'next' } });
    }
  }
  answerDrill(idx: number) {
    if (this.state.feedback) return;
    const t = this.strings();
    const step = this.curSection()!.steps[this.state.stepIndex];
    const q = step.questions![Math.min(this.state.drillIndex, step.questions!.length - 1)];
    if (idx === q.a) {
      if (this.state.drillMiss) {
        this.gain(5);
        this.setState({ feedback: { ok: true, title: t.gotIt, msg: q.why, action: 'drillNext' } });
      } else {
        const c = this.bumpCombo();
        this.gain(10 + this.comboBonus(c));
        this.setState({
          feedback: { ok: true, title: this.winTitle(c, t.nice), msg: this.winMsg(c, q.why), action: 'drillNext' },
        });
      }
    } else {
      this.breakCombo();
      if (this.loseHeart())
        this.setState({
          drillMiss: true,
          feedback: { ok: false, title: t.notQuite, msg: `${t.correctIs}: “${q.options[q.a]}”. ${q.why}`, action: 'stay' },
        });
    }
  }
  drillNext() {
    const step = this.curSection()!.steps[this.state.stepIndex];
    const n = this.state.drillIndex + 1;
    if (n >= step.questions!.length) return this.next();
    this.setState({ drillIndex: n, drillMiss: false });
  }
  checkTag() {
    if (this.state.feedback) return;
    const t = this.strings();
    const step = this.curSection()!.steps[this.state.stepIndex];
    const sel = this.state.tagSel;
    const words = step.words!;
    const wrongPick = words.findIndex((w, i) => sel[i] && !w.t);
    const missed = words.findIndex((w, i) => !sel[i] && w.t);
    if (wrongPick === -1 && missed === -1) {
      const c = this.bumpCombo();
      this.gain(15 + this.comboBonus(c));
      this.setState({
        feedback: { ok: true, title: this.winTitle(c, t.perfect), msg: this.winMsg(c, step.hint || ''), action: 'next' },
      });
    } else {
      this.breakCombo();
      if (this.loseHeart()) {
        const w = wrongPick !== -1 ? words[wrongPick] : words[missed];
        const lead = wrongPick !== -1 ? `${t.wrongWord} “${w.w}”.` : `${t.missedWord} “${w.w}”.`;
        this.setState({ feedback: { ok: false, title: t.almost, msg: `${lead} ${w.why || ''} ${t.tagAdjust}`, action: 'stay' } });
      }
    }
  }
  sortPick(key: string) {
    const s = this.state;
    if (s.sortFlash && s.sortFlash.hold) return;
    const step = this.curSection()!.steps[s.stepIndex];
    const items = step.items!;
    const queue = s.sortQueue || items.map((_, i) => i);
    const it = items[queue[s.sortIndex]];
    if (it == null) return;
    const ok = key === it.k;
    let alive = true;
    if (ok) {
      const c = this.bumpCombo();
      this.gain(5 + this.comboBonus(c));
    } else {
      this.breakCombo();
      alive = this.loseHeart();
    }
    if (!alive) return;
    const t = this.strings();
    const cat = step.cats!.find((c) => c.k === it.k)!;
    const word = it.ar || it.en;
    const L = this.curLang();
    const xpTxt = L === 'bn' ? '+৫ XP' : '+5 XP';
    const isTxt = `“${word}” → ${cat.l}`;
    const newQueue = ok ? queue : [...queue, queue[s.sortIndex]];
    const msg = ok
      ? `${xpTxt} — ${it.note || isTxt}`
      : `${isTxt}${it.note ? ' — ' + it.note : ''} ${t.comesBack}`;
    clearTimeout(this._flashT);
    const last = s.sortIndex + 1 >= newQueue.length;
    this.setState({ sortQueue: newQueue, sortFlash: { ok, msg, hold: !ok }, sortIndex: s.sortIndex + 1 });
    this._flashT = window.setTimeout(
      () => {
        this.setState({ sortFlash: null });
        if (last) this.next();
      },
      ok ? 950 : 2400,
    );
  }
  timedStart() {
    clearInterval(this._timer);
    const step = this.curSection()!.steps[this.state.stepIndex];
    const secs = CFG.lightningSeconds ?? step.secs ?? 30;
    this._timedSecs = secs;
    this.setState({ timedPhase: 'run', timeLeft: secs, timedIndex: 0, timedScore: 0 });
    this._timer = window.setInterval(() => {
      const t = this.state.timeLeft - 1;
      if (t <= 0) {
        clearInterval(this._timer);
        this.gain(this.state.timedScore * 5);
        this.setState({ timeLeft: 0, timedPhase: 'done' });
      } else this.setState({ timeLeft: t });
    }, 1000);
  }
  timedAnswer(key: string) {
    const s = this.state;
    const step = this.curSection()!.steps[s.stepIndex];
    const it = step.items![s.timedIndex % step.items!.length];
    this.setState({ timedScore: s.timedScore + (key === it.k ? 1 : 0), timedIndex: s.timedIndex + 1 });
  }

  /* --------------------------------------------------------------- derive */
  renderVals() {
    const s = this.state;
    const L = this.curLang(),
      t = this.strings();
    const qa = this.qaOn();
    const loaded = s.loaded && this.SECTIONS;
    const level = Math.floor(s.xp / 100) + 1;
    const sec = loaded ? this.SECTIONS![s.secIndex] : null;
    const step: Step = (sec ? sec.steps[s.stepIndex] || ({} as Step) : ({} as Step)) as Step;
    const days: { label: string; nodes: any[] }[] = [];
    if (loaded) {
      const firstOpen = (() => {
        for (let i = 0; i < this.SECTIONS!.length; i++) if (!s.completed.includes(i)) return i;
        return -1;
      })();
      DAYS.forEach((d, di) => {
        const nodes: any[] = [];
        this.SECTIONS!.forEach((sc, i) => {
          if (sc.day !== di + 1) return;
          const done = s.completed.includes(i);
          const st = done ? 'done' : i === firstOpen ? 'current' : qa ? 'qa' : 'locked';
          nodes.push({
            num: this.num(i + 1),
            title: sc.title[L],
            stateLabel:
              st === 'done' ? t.stDone : st === 'current' ? t.stCurrent : st === 'qa' ? t.stQa : t.stLocked,
            bg: st === 'current' ? 'var(--color-accent)' : st === 'done' ? 'var(--color-text)' : 'transparent',
            fg: st === 'current' || st === 'done' ? '#ffffff' : 'var(--color-text)',
            border:
              st === 'current' ? 'var(--color-accent)' : st === 'done' ? 'var(--color-text)' : 'var(--color-divider)',
            op: st === 'locked' ? 0.45 : 1,
            tap: st !== 'locked' ? () => this.startLesson(i) : () => this.showToast(t.toastLocked),
          });
        });
        if (nodes.length) days.push({ label: d[L], nodes });
      });
    }
    const isAr = (x?: string) => /[؀-ۿ]/.test(x || '');
    const catBtns = (cats: any[] | undefined, pick: (k: string) => void) =>
      (cats || []).map((c) => ({ label: c.l, ar: c.ar || '', hasAr: !!c.ar, pick: () => pick(c.k) }));
    const gridCols = (n?: number) => `repeat(${Math.min(n || 3, 4)},1fr)`;
    const sortQueue = step.t === 'sort' ? s.sortQueue || step.items!.map((_, i) => i) : [];
    const sortItem: any =
      step.t === 'sort' ? step.items![sortQueue[Math.min(s.sortIndex, sortQueue.length - 1)]] || {} : {};
    const dq: any = step.t === 'drill' ? step.questions![Math.min(s.drillIndex, step.questions!.length - 1)] || {} : {};
    const tw: any = step.t === 'timed' ? step.items![s.timedIndex % step.items!.length] : {};
    const secs = this._timedSecs || (CFG.lightningSeconds ?? step.secs ?? 30);
    const f = s.feedback;
    const nextSec = loaded && s.secIndex + 1 < this.SECTIONS!.length ? this.SECTIONS![s.secIndex + 1] : null;
    return {
      tr: t,
      langBtn: L === 'en' ? 'বাংলা' : 'EN',
      toggleLang: () => this.toggleLang(),
      loading: !loaded,
      qaOn: qa,
      toggleQa: () => this.toggleQa(),
      qaState: qa ? 'ON' : 'OFF',
      qaBg: qa ? 'var(--color-accent)' : 'transparent',
      qaFg: qa ? '#ffffff' : 'var(--color-neutral-600)',
      qaBorder: qa ? 'var(--color-accent)' : 'var(--color-divider)',
      qaSteps: sec
        ? sec.steps.map((_, i) => ({
            n: this.num(i + 1),
            bg: i === s.stepIndex ? 'var(--color-accent)' : 'transparent',
            fg: i === s.stepIndex ? '#ffffff' : 'var(--color-text)',
            border: i === s.stepIndex ? 'var(--color-accent)' : 'var(--color-divider)',
            go: () => this.jumpStep(i),
          }))
        : [],
      isMap: s.screen === 'map',
      isLesson: s.screen === 'lesson' && !!sec,
      isReward: s.screen === 'reward',
      isNoHearts: s.screen === 'nohearts',
      level: this.num(level),
      xp: this.num(s.xp),
      xpPct: s.xp % 100,
      streak: this.num(s.streak),
      doneCount: this.num(s.completed.length),
      days,
      questTitle: sec ? `${this.num(s.secIndex + 1)} · ${sec.title[L]}` : '',
      progressPct: sec ? Math.round((s.stepIndex / sec.steps.length) * 100) : 0,
      heartIcons: Array.from({ length: this.startHearts() }, (_, i) => ({
        color: i < s.hearts ? 'var(--color-accent)' : 'var(--color-neutral-300)',
      })),
      lessonXP: this.num(s.lessonXP),
      exitLesson: () => this.exitLesson(),
      advance: () => this.next(),
      stepStory: step.t === 'story',
      stepTeach: step.t === 'teach',
      stepQuiz: step.t === 'quiz',
      stepTag: step.t === 'tag',
      stepSort: step.t === 'sort',
      stepTimed: step.t === 'timed',
      stepDrill: step.t === 'drill',
      sText: step.text || '',
      tHasKicker: !!step.kicker,
      tKicker: step.kicker || '',
      tTitle: step.title || '',
      tHasBody: !!step.body,
      tBody: step.body || '',
      tHasPoints: !!(step.points && step.points.length),
      tPoints: (step.points || []).map((p) => ({ text: p })),
      tHasRows: !!(step.rows && step.rows.length),
      tCols: step.rows && step.rows.length ? gridCols(step.rows[0].length) : '1fr',
      tRows: (step.rows || []).map((r) => ({
        cells: r.map((c) => {
          const hasAr = isAr(c),
            hasEn = /[A-Za-z]/.test(c || ''),
            pure = hasAr && !hasEn;
          return {
            text: c,
            ff: pure
              ? "'Scheherazade New',serif"
              : hasAr
                ? "var(--font-body),'Scheherazade New','Hind Siliguri',sans-serif"
                : "var(--font-body),'Hind Siliguri',sans-serif",
            fs: pure ? 22 : 13,
            fw: pure ? 700 : 600,
            ta: (pure ? 'center' : 'right') as CSSProperties['textAlign'],
          };
        }),
      })),
      tHasExamples: !!(step.examples && step.examples.length),
      tExamples: (step.examples || []).map((e) => ({ ar: e.ar || '', hasAr: !!e.ar, en: e.en || '' })),
      qPrompt: step.prompt || '',
      qHasAr: !!step.ar,
      qAr: step.ar || '',
      qOptions: (step.options || []).map((o, i) => ({ label: o, pick: () => this.answerQuiz(i) })),
      drillCounter:
        step.t === 'drill'
          ? `${t.drillQ} ${this.num(Math.min(s.drillIndex + 1, step.questions!.length))} / ${this.num(step.questions!.length)}`
          : '',
      dPrompt: dq.p || '',
      dHasAr: !!dq.ar,
      dAr: dq.ar || '',
      dOptions: (dq.options || []).map((o: string, i: number) => ({ label: o, pick: () => this.answerDrill(i) })),
      tagPrompt: step.prompt || '',
      tagHasHint: !!step.hint,
      tagHint: step.hint || '',
      tagWords: (step.words || []).map((w, i) => ({
        w: w.w,
        bg: s.tagSel[i] ? 'var(--color-accent)' : 'transparent',
        fg: s.tagSel[i] ? '#ffffff' : 'var(--color-text)',
        border: s.tagSel[i] ? 'var(--color-accent)' : 'var(--color-neutral-300)',
        toggle: () => this.setState((st) => ({ tagSel: { ...st.tagSel, [i]: !st.tagSel[i] } })),
      })),
      checkTag: () => this.checkTag(),
      sortPrompt: step.prompt || '',
      sortCounter:
        step.t === 'sort'
          ? L === 'bn'
            ? `${this.bnNum(sortQueue.length)}টির মধ্যে ${this.bnNum(Math.min(s.sortIndex + 1, sortQueue.length))}`
            : `${Math.min(s.sortIndex + 1, sortQueue.length)} OF ${sortQueue.length}`
          : '',
      sortHasAr: !!sortItem.ar,
      sortAr: sortItem.ar || '',
      sortHasEn: !sortItem.ar,
      sortEn: sortItem.en || '',
      sortFlashShow: !!s.sortFlash,
      sortFlashMsg: s.sortFlash ? s.sortFlash.msg : '',
      sortFlashColor: s.sortFlash && s.sortFlash.ok ? 'var(--color-text)' : 'var(--color-accent-700)',
      sortCols: gridCols(step.cats ? step.cats.length : 3),
      sortButtons: catBtns(step.cats, (k) => this.sortPick(k)),
      timedIntro: s.timedPhase === 'intro',
      timedRun: s.timedPhase === 'run',
      timedDone: s.timedPhase === 'done',
      ltDesc:
        L === 'bn'
          ? `${this.bnNum(secs)} সেকেন্ডে যত পারো কুরআনের শব্দ সাজাও। প্রতিটিতে +৫ XP — হার্ট হারাবে না!`
          : `Sort as many Quran words as you can in ${secs} seconds. +5 XP each — no hearts lost!`,
      timeLeft: s.timeLeft,
      timePct: Math.round((s.timeLeft / secs) * 100),
      timedScore: this.num(s.timedScore),
      timedBonus: this.num(s.timedScore * 5),
      twAr: tw.ar || '',
      timedCols: gridCols(step.cats ? step.cats.length : 3),
      timedButtons: catBtns(step.cats, (k) => this.timedAnswer(k)),
      timedStart: () => this.timedStart(),
      comboShow: s.screen === 'lesson' && s.combo >= 2,
      comboN: this.num(s.combo),
      fbShow: !!f,
      fbBg: f && f.ok ? 'var(--color-bg)' : 'var(--color-accent-100)',
      fbColor: f && f.ok ? 'var(--color-accent)' : 'var(--color-accent-700)',
      fbMascotAnim: f && f.ok ? 'hop' : 'wobble',
      fbStars: !!(f && f.ok),
      fbStarList: f && f.ok
        ? [
            { left: 8, top: 18, size: 20, delay: 0 },
            { left: 20, top: 62, size: 14, delay: 0.12 },
            { left: 82, top: 24, size: 22, delay: 0.06 },
            { left: 92, top: 66, size: 15, delay: 0.18 },
            { left: 68, top: 12, size: 13, delay: 0.24 },
            { left: 40, top: 8, size: 16, delay: 0.3 },
          ]
        : [],
      fbTitle: f ? f.title : '',
      fbMsg: f ? f.msg || '' : '',
      fbContinue: () => {
        const fb = s.feedback;
        this.setState({ feedback: null });
        if (fb && fb.action === 'next') this.next();
        else if (fb && fb.action === 'drillNext') this.drillNext();
      },
      confetti: s.screen === 'reward' ? this.confettiData : [],
      rewardNum: this.num(s.secIndex + 1),
      rewardTitle: sec ? sec.title[L] : '',
      rewardNext: nextSec
        ? `${t.nextUp} ${this.num(s.secIndex + 2)} · ${nextSec.title[L]}`
        : t.allDone,
      backToMap: () => this.setState({ screen: 'map' }),
      refill: () => this.setState({ screen: 'lesson', hearts: this.startHearts(), feedback: null, tagSel: {}, sortFlash: null }),
      toastShow: !!s.toast,
      toastMsg: s.toast || '',
    };
  }

  /* ---------------------------------------------------------------- render */
  render(): ReactNode {
    const v: any = this.renderVals();
    const chip: CSSProperties = {
      border: '2px solid var(--color-divider)',
      padding: '5px 10px',
      fontFamily: "var(--font-heading),sans-serif",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: '.5px',
    };
    return (
      <div
        data-screen-label="Nahw Quest"
        style={S({
          minHeight: '100dvh',
          fontFamily: "var(--font-body),'Hind Siliguri',sans-serif",
          color: 'var(--color-text)',
          background: 'var(--color-bg)',
          display: 'flex',
          flexDirection: 'column',
        })}
      >
        {/* ===================================================== MAP SCREEN */}
        {v.isMap && (
          <div style={S({ display: 'flex', flexDirection: 'column', flex: 1 })}>
            <div
              className="map-header safe-pad"
              style={S({
                position: 'sticky',
                top: 0,
                zIndex: 5,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                padding: '14px 24px',
                background: 'var(--color-bg)',
                borderBottom: '2px solid var(--color-divider)',
              })}
            >
              <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 16, letterSpacing: '1.5px' })}>
                NAHW QUEST
              </div>
              <div style={S({ flex: 1 })} />
              <div style={S({ display: 'flex', alignItems: 'center', gap: 8, ...chip })}>
                <span>LV {v.level}</span>
                <div style={S({ width: 56, height: 8, background: 'var(--color-neutral-200)', overflow: 'hidden' })}>
                  <div style={S({ height: '100%', width: `${v.xpPct}%`, background: 'var(--color-accent)' })} />
                </div>
                <span style={S({ color: 'var(--color-neutral-600)' })}>{v.xp} XP</span>
              </div>
              <div className="hide-xs" style={chip}>{v.tr.streakTag} {v.streak}</div>
              <div className="hide-xs" style={chip}>{v.tr.doneTag} {v.doneCount}/53</div>
              <button onClick={v.toggleLang} className="ghost-btn" style={S({ padding: '5px 12px', fontSize: 12, textAlign: 'left' })}>
                {v.langBtn}
              </button>
              <button
                onClick={v.toggleQa}
                style={S({ border: `2px solid ${v.qaBorder}`, background: v.qaBg, color: v.qaFg, padding: '5px 12px', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '.5px', cursor: 'pointer', textAlign: 'left' })}
              >
                QA {v.qaState}
              </button>
              {this.props.onOpenRewards && (
                <button
                  onClick={this.props.onOpenRewards}
                  style={S({ border: '2px solid var(--color-accent)', background: 'var(--color-accent)', color: '#fff', padding: '5px 12px', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '.5px', cursor: 'pointer', textAlign: 'left' })}
                >
                  ★ REWARDS
                </button>
              )}
              {this.props.onLogout && (
                <button onClick={this.props.onLogout} className="ghost-btn hide-xs" style={S({ padding: '5px 12px', fontSize: 12, textAlign: 'left' })}>
                  LOGOUT
                </button>
              )}
            </div>
            <div style={S({ maxWidth: 1080, width: '100%', margin: '0 auto', boxSizing: 'border-box', padding: '0 24px 64px' })}>
              <div style={S({ display: 'flex', alignItems: 'center', gap: 18, padding: '32px 0 24px', borderBottom: '2px solid var(--color-divider)' })}>
                <div style={S({ width: 72, height: 72, background: 'var(--color-accent)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 40, color: '#fff' })}>
                  ن
                </div>
                <div>
                  <div className="title-lg" style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 36, lineHeight: 1.05, letterSpacing: '-.5px' })}>
                    Nahw Quest
                  </div>
                  <div style={S({ fontSize: 15, color: 'var(--color-neutral-600)', marginTop: 4 })}>{v.tr.subtitle}</div>
                </div>
              </div>
              {v.qaOn && (
                <div style={S({ padding: '12px 0', borderBottom: '2px solid var(--color-divider)', fontSize: 13, fontWeight: 600, color: 'var(--color-accent-700)' })}>
                  {v.tr.qaNote}
                </div>
              )}
              {v.loading && (
                <div style={S({ padding: '32px 0', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '1px', color: 'var(--color-neutral-600)' })}>
                  LOADING 53 SECTIONS…
                </div>
              )}
              {v.days.map((d: any, di: number) => (
                <div key={di} style={S({ padding: '22px 0', borderBottom: '2px solid var(--color-divider)' })}>
                  <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '2px', color: 'var(--color-accent-700)', marginBottom: 12 })}>
                    {d.label}
                  </div>
                  <div style={S({ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 10 })}>
                    {d.nodes.map((it: any, ii: number) => (
                      <button
                        key={ii}
                        onClick={it.tap}
                        className="map-card"
                        style={S({ textAlign: 'left', cursor: 'pointer', border: `2px solid ${it.border}`, background: it.bg, color: it.fg, opacity: it.op, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 6, fontFamily: "var(--font-body),'Hind Siliguri',sans-serif" })}
                      >
                        <span style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '1px' })}>
                          {it.num} · {it.stateLabel}
                        </span>
                        <span style={S({ fontWeight: 700, fontSize: 15, lineHeight: 1.3 })}>{it.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================================================== LESSON SCREEN */}
        {v.isLesson && (
          <div style={S({ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '100dvh' })}>
            <div className="safe-pad" style={S({ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '12px 24px', borderBottom: '2px solid var(--color-divider)', background: 'var(--color-bg)' })}>
              <button onClick={v.exitLesson} className="ghost-btn" style={S({ width: 36, height: 36, fontSize: 16, flexShrink: 0 })}>
                ×
              </button>
              <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 14, letterSpacing: '.5px', flex: 1, minWidth: 140 })}>
                {v.questTitle}
              </div>
              <div style={S({ display: 'flex', gap: 2 })}>
                {v.heartIcons.map((h: any, i: number) => (
                  <span key={i} style={S({ color: h.color, fontSize: 19 })}>♥</span>
                ))}
              </div>
              {v.comboShow && (
                <div style={S({ display: 'flex', alignItems: 'center', gap: 6, border: '2px solid var(--color-accent)', background: 'var(--color-accent)', color: '#fff', padding: '4px 11px', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 12, letterSpacing: '.5px', animation: 'pulse .5s ease' })}>
                  <span style={S({ fontSize: 14 })}>★</span>
                  <span>{v.tr.comboTag} ×{v.comboN}</span>
                </div>
              )}
              <div style={S({ border: '2px solid var(--color-divider)', padding: '4px 10px', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 12 })}>
                {v.lessonXP} XP
              </div>
              <button onClick={v.toggleLang} className="ghost-btn" style={S({ padding: '4px 10px', fontSize: 12, textAlign: 'left' })}>
                {v.langBtn}
              </button>
            </div>
            <div style={S({ height: 8, background: 'var(--color-neutral-200)' })}>
              <div style={S({ height: '100%', width: `${v.progressPct}%`, background: 'var(--color-accent)', transition: 'width .4s' })} />
            </div>
            {v.qaOn && (
              <div style={S({ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', padding: '10px 24px', borderBottom: '2px solid var(--color-divider)' })}>
                <span style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: '1.5px', color: 'var(--color-accent-700)' })}>
                  {v.tr.qaJump}
                </span>
                {v.qaSteps.map((q: any, i: number) => (
                  <button key={i} onClick={q.go} className="qa-step" style={S({ width: 32, height: 32, border: `2px solid ${q.border}`, background: q.bg, color: q.fg, fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 13, cursor: 'pointer' })}>
                    {q.n}
                  </button>
                ))}
              </div>
            )}
            <div style={S({ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' })}>
              <div style={S({ maxWidth: 680, width: '100%', margin: '0 auto', boxSizing: 'border-box', padding: '28px 24px 190px', display: 'flex', flexDirection: 'column', flex: 1 })}>
                {/* STORY */}
                {v.stepStory && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 })}>
                    <div style={S({ width: 96, height: 96, background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 54, color: '#fff' })}>ن</div>
                    <div style={S({ fontSize: 17, lineHeight: 1.6, maxWidth: 480 })}>{v.sText}</div>
                    <button onClick={v.advance} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 16, padding: '14px 40px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>
                      {v.tr.letsGo}
                    </button>
                  </div>
                )}
                {/* TEACH */}
                {v.stepTeach && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' })}>
                    {v.tHasKicker && (
                      <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '2px', color: 'var(--color-accent-700)' })}>{v.tKicker}</div>
                    )}
                    <div style={S({ border: '2px solid var(--color-text)', padding: 24, animation: 'pop .3s ease', display: 'flex', flexDirection: 'column', gap: 14 })}>
                      <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 24, lineHeight: 1.15 })}>{v.tTitle}</div>
                      {v.tHasBody && (
                        <div style={S({ fontSize: 15.5, lineHeight: 1.6, color: 'var(--color-neutral-700)' })}>{v.tBody}</div>
                      )}
                      {v.tHasPoints && (
                        <div style={S({ display: 'flex', flexDirection: 'column', gap: 8 })}>
                          {v.tPoints.map((p: any, i: number) => (
                            <div key={i} style={S({ display: 'flex', gap: 10, fontSize: 15, lineHeight: 1.5 })}>
                              <span style={S({ color: 'var(--color-accent)', fontWeight: 800, flexShrink: 0 })}>—</span>
                              <span className="wrap-anywhere">{p.text}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {v.tHasRows && (
                        <div style={S({ display: 'flex', flexDirection: 'column', border: '2px solid var(--color-neutral-300)', overflowX: 'auto' })}>
                          {v.tRows.map((r: any, ri: number) => (
                            <div key={ri} dir="rtl" style={S({ display: 'grid', gridTemplateColumns: v.tCols, borderBottom: '1px solid var(--color-neutral-300)' })}>
                              {r.cells.map((c: any, ci: number) => (
                                <div key={ci} style={S({ padding: '9px 12px', fontFamily: c.ff, fontSize: c.fs, fontWeight: c.fw, lineHeight: 1.6, borderLeft: '1px solid var(--color-neutral-300)', textAlign: c.ta })}>{c.text}</div>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                      {v.tHasExamples && (
                        <div style={S({ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(170px,1fr))', gap: 10 })}>
                          {v.tExamples.map((ex: any, i: number) => (
                            <div key={i} style={S({ border: '2px solid var(--color-neutral-300)', padding: '10px 14px' })}>
                              {ex.hasAr && (
                                <div dir="rtl" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 24, lineHeight: 1.6, textAlign: 'left' })}>{ex.ar}</div>
                              )}
                              <div style={S({ fontSize: 12.5, color: 'var(--color-neutral-600)', lineHeight: 1.45 })}>{ex.en}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <button onClick={v.advance} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 15, padding: '13px 36px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>
                      {v.tr.continueBtn}
                    </button>
                  </div>
                )}
                {/* QUIZ */}
                {v.stepQuiz && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' })}>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 21, lineHeight: 1.25 })}>{v.qPrompt}</div>
                    {v.qHasAr && (
                      <div style={S({ border: '2px solid var(--color-text)', padding: 24, textAlign: 'center', animation: 'pop .3s ease' })}>
                        <div dir="rtl" className="ar-display" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 52, lineHeight: 1.6 })}>{v.qAr}</div>
                      </div>
                    )}
                    <div style={S({ display: 'flex', flexDirection: 'column', gap: 10 })}>
                      {v.qOptions.map((o: any, i: number) => (
                        <button key={i} onClick={o.pick} className="opt wrap-anywhere">{o.label}</button>
                      ))}
                    </div>
                  </div>
                )}
                {/* DRILL */}
                {v.stepDrill && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' })}>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '1.5px', color: 'var(--color-accent-700)' })}>{v.drillCounter}</div>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 21, lineHeight: 1.25 })}>{v.dPrompt}</div>
                    {v.dHasAr && (
                      <div style={S({ border: '2px solid var(--color-text)', padding: 24, textAlign: 'center', animation: 'pop .3s ease' })}>
                        <div dir="rtl" className="ar-display" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 52, lineHeight: 1.6 })}>{v.dAr}</div>
                      </div>
                    )}
                    <div style={S({ display: 'flex', flexDirection: 'column', gap: 10 })}>
                      {v.dOptions.map((o: any, i: number) => (
                        <button key={i} onClick={o.pick} className="opt wrap-anywhere">{o.label}</button>
                      ))}
                    </div>
                    <div style={S({ fontSize: 12.5, color: 'var(--color-neutral-600)' })}>{v.tr.noSkip}</div>
                  </div>
                )}
                {/* TAG */}
                {v.stepTag && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' })}>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 21, lineHeight: 1.3 })}>{v.tagPrompt}</div>
                    {v.tagHasHint && <div style={S({ fontSize: 14, color: 'var(--color-neutral-600)' })}>{v.tagHint}</div>}
                    <div style={S({ display: 'flex', flexWrap: 'wrap', gap: 10, border: '2px solid var(--color-divider)', padding: '24px 18px' })}>
                      {v.tagWords.map((w: any, i: number) => (
                        <button key={i} onClick={w.toggle} className="tag-word" style={S({ fontFamily: "var(--font-body),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 17, padding: '9px 16px', cursor: 'pointer', background: w.bg, color: w.fg, border: `2px solid ${w.border}` })}>
                          {w.w}
                        </button>
                      ))}
                    </div>
                    <button onClick={v.checkTag} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 15, padding: '13px 36px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>
                      {v.tr.check}
                    </button>
                  </div>
                )}
                {/* SORT */}
                {v.stepSort && (
                  <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' })}>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 21, lineHeight: 1.3 })}>{v.sortPrompt}</div>
                    <div style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700, fontSize: 12, letterSpacing: '1px', color: 'var(--color-neutral-600)' })}>{v.sortCounter}</div>
                    <div style={S({ border: '2px solid var(--color-text)', padding: 26, textAlign: 'center', animation: 'pop .3s ease' })}>
                      {v.sortHasAr && (
                        <div dir="rtl" className="ar-display" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 48, lineHeight: 1.6 })}>{v.sortAr}</div>
                      )}
                      {v.sortHasEn && (
                        <div style={S({ fontFamily: "var(--font-body),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 24, lineHeight: 1.4 })}>{v.sortEn}</div>
                      )}
                    </div>
                    {v.sortFlashShow && (
                      <div style={S({ fontWeight: 700, fontSize: 15, color: v.sortFlashColor, animation: 'pop .25s ease', lineHeight: 1.5 })}>{v.sortFlashMsg}</div>
                    )}
                    <div style={S({ display: 'grid', gridTemplateColumns: v.sortCols, gap: 10 })}>
                      {v.sortButtons.map((b: any, i: number) => (
                        <button key={i} onClick={b.pick} className="sort-btn" style={S({ padding: '12px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, fontFamily: "var(--font-body),'Hind Siliguri',sans-serif" })}>
                          {b.hasAr && (
                            <span dir="rtl" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 22, lineHeight: 1.4 })}>{b.ar}</span>
                          )}
                          <span style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 13.5, lineHeight: 1.3 })}>{b.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {/* TIMED */}
                {v.stepTimed && (
                  <>
                    {v.timedIntro && (
                      <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 })}>
                        <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 28 })}>{v.tr.ltTitle}</div>
                        <div style={S({ fontSize: 16, lineHeight: 1.6, maxWidth: 420 })}>{v.ltDesc}</div>
                        <button onClick={v.timedStart} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 16, padding: '14px 40px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>
                          {v.tr.start}
                        </button>
                      </div>
                    )}
                    {v.timedRun && (
                      <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' })}>
                        <div style={S({ display: 'flex', alignItems: 'center', gap: 10 })}>
                          <span style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--color-accent-700)', minWidth: 44 })}>{v.timeLeft}s</span>
                          <div style={S({ flex: 1, height: 10, background: 'var(--color-neutral-200)', overflow: 'hidden' })}>
                            <div style={S({ height: '100%', width: `${v.timePct}%`, background: 'var(--color-accent)', transition: 'width 1s linear' })} />
                          </div>
                          <span style={S({ fontWeight: 800 })}>✓ {v.timedScore}</span>
                        </div>
                        <div style={S({ border: '2px solid var(--color-text)', padding: 26, textAlign: 'center' })}>
                          <div dir="rtl" className="ar-display-lg" style={S({ fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 54, lineHeight: 1.6 })}>{v.twAr}</div>
                        </div>
                        <div style={S({ display: 'grid', gridTemplateColumns: v.timedCols, gap: 10 })}>
                          {v.timedButtons.map((b: any, i: number) => (
                            <button key={i} onClick={b.pick} className="sort-btn" style={S({ padding: '14px 8px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 16 })}>{b.label}</button>
                          ))}
                        </div>
                      </div>
                    )}
                    {v.timedDone && (
                      <div style={S({ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 })}>
                        <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 28 })}>{v.tr.timesUp}</div>
                        <div style={S({ border: '2px solid var(--color-text)', padding: '24px 32px', alignSelf: 'flex-start', animation: 'pop .3s ease' })}>
                          <div style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 44, color: 'var(--color-accent-700)' })}>{v.timedScore}</div>
                          <div style={S({ fontSize: 14, color: 'var(--color-neutral-600)' })}>{v.tr.sortedRight}</div>
                          <div style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 16, marginTop: 8 })}>+{v.timedBonus} XP</div>
                        </div>
                        <button onClick={v.advance} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 15, padding: '14px 40px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>
                          {v.tr.claim}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
            {/* FEEDBACK BAR */}
            {v.fbShow && (
              <div className="safe-bottom" style={S({ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 20, borderTop: '2px solid var(--color-text)', background: v.fbBg, animation: 'slideup .28s ease', overflow: 'hidden' })}>
                {v.fbStars && (
                  <div style={S({ position: 'absolute', inset: 0, pointerEvents: 'none' })}>
                    {v.fbStarList.map((st: any, i: number) => (
                      <div key={i} style={S({ position: 'absolute', left: `${st.left}%`, top: `${st.top}%`, color: 'var(--color-accent)', fontSize: st.size, animation: `starpop .9s ease ${st.delay}s both` })}>★</div>
                    ))}
                  </div>
                )}
                <div style={S({ maxWidth: 680, margin: '0 auto', boxSizing: 'border-box', padding: '20px 24px 24px', display: 'flex', gap: 16, alignItems: 'flex-start', position: 'relative' })}>
                  <div style={S({ width: 56, height: 56, flexShrink: 0, background: v.fbColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Scheherazade New',serif", fontWeight: 700, fontSize: 32, color: '#fff', animation: `${v.fbMascotAnim} .6s ease` })}>ن</div>
                  <div style={S({ flex: 1 })}>
                    <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 20, color: v.fbColor })}>{v.fbTitle}</div>
                    <div style={S({ fontSize: 15, lineHeight: 1.55, marginTop: 4 })}>{v.fbMsg}</div>
                    <button onClick={v.fbContinue} className="btn btn-primary" style={S({ marginTop: 14, fontSize: 15, padding: '13px 36px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>{v.tr.continueBtn}</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================== REWARD SCREEN */}
        {v.isReward && (
          <div className="safe-pad safe-bottom" style={S({ flex: 1, minHeight: '100dvh', background: 'var(--color-accent)', color: '#fff', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' })}>
            {v.confetti.map((c: any, i: number) => (
              <div key={i} style={S({ position: 'absolute', top: 0, left: `${c.left}%`, width: c.size, height: c.size2, background: c.color, animation: `fall ${c.dur}s linear ${c.delay}s infinite` })} />
            ))}
            <div style={S({ maxWidth: 680, width: '100%', margin: '0 auto', boxSizing: 'border-box', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' })}>
              <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: '3px' })}>NAHW QUEST · {v.rewardNum}/53</div>
              <div className="headline-xl" style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 48, lineHeight: 1, letterSpacing: '-1px', animation: 'pop .4s ease' })}>{v.tr.questComplete}</div>
              <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 700, fontSize: 20 })}>“{v.rewardTitle}” — {v.tr.cleared}</div>
              <div style={S({ display: 'flex', gap: 12, flexWrap: 'wrap' })}>
                <div style={S({ border: '2px solid #fff', padding: '14px 22px' })}>
                  <div style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 26 })}>+{v.lessonXP}</div>
                  <div style={S({ fontSize: 12, letterSpacing: '1px' })}>XP</div>
                </div>
                <div style={S({ border: '2px solid #fff', padding: '14px 22px' })}>
                  <div style={S({ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 800, fontSize: 26 })}>{v.streak}</div>
                  <div style={S({ fontSize: 12, letterSpacing: '1px' })}>{v.tr.dayStreak}</div>
                </div>
              </div>
              <div style={S({ fontSize: 15, lineHeight: 1.55, maxWidth: 420, opacity: 0.92 })}>{v.rewardNext}</div>
              <button onClick={v.backToMap} className="reward-btn" style={S({ alignSelf: 'flex-start', border: 'none', background: '#fff', color: 'var(--color-accent-700)', padding: '14px 40px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 16, textAlign: 'left' })}>{v.tr.backToMap}</button>
            </div>
          </div>
        )}

        {/* ================================================ OUT OF HEARTS */}
        {v.isNoHearts && (
          <div className="safe-pad" style={S({ flex: 1, minHeight: '100dvh', display: 'flex', alignItems: 'center' })}>
            <div style={S({ maxWidth: 680, width: '100%', margin: '0 auto', boxSizing: 'border-box', padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: 18 })}>
              <div style={S({ fontSize: 52, color: 'var(--color-accent)', animation: 'shake .5s ease' })}>♥</div>
              <div style={S({ fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif", fontWeight: 800, fontSize: 30 })}>{v.tr.outOfHearts}</div>
              <div style={S({ fontSize: 15, color: 'var(--color-neutral-600)', maxWidth: 360, lineHeight: 1.55 })}>{v.tr.heartsMsg}</div>
              <button onClick={v.refill} className="btn btn-primary" style={S({ alignSelf: 'flex-start', fontSize: 15, padding: '14px 36px', fontFamily: "var(--font-heading),'Hind Siliguri',sans-serif" })}>{v.tr.refillBtn}</button>
              <button onClick={v.exitLesson} className="ghost-btn" style={S({ alignSelf: 'flex-start', padding: '12px 28px', fontSize: 14, textAlign: 'left' })}>{v.tr.backMap2}</button>
            </div>
          </div>
        )}

        {/* ============================================================ TOAST */}
        {v.toastShow && (
          <div className="safe-bottom" style={S({ position: 'fixed', bottom: 26, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 30, pointerEvents: 'none' })}>
            <div style={S({ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--color-text)', color: '#fff', padding: '12px 18px', animation: 'pop .25s ease', maxWidth: '88%' })}>
              <div style={S({ width: 26, height: 26, background: 'var(--color-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Scheherazade New',serif", fontWeight: 700, color: '#fff', fontSize: 15, flexShrink: 0 })}>ن</div>
              <div style={S({ fontSize: 14, fontWeight: 600, fontFamily: "var(--font-body),'Hind Siliguri',sans-serif" })}>{v.toastMsg}</div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
