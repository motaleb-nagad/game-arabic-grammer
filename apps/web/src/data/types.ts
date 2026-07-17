// Shared shapes for the Nahw Quest lesson content.
// The step objects are intentionally loose: each `t` (step type) uses a
// different subset of fields, so most are optional plus an index escape hatch.

export type Lang = 'en' | 'bn';

export interface Bilingual {
  en: string;
  bn: string;
}

export interface Category {
  k: string;
  l: string;
  ar?: string;
}

export interface Step {
  t: 'story' | 'teach' | 'quiz' | 'drill' | 'tag' | 'sort' | 'timed';
  // story
  text?: string;
  // teach
  kicker?: string;
  title?: string;
  body?: string;
  points?: string[];
  rows?: string[][];
  examples?: { ar?: string; en?: string }[];
  // quiz
  prompt?: string;
  ar?: string;
  options?: string[];
  a?: number;
  why?: string;
  // drill
  questions?: {
    p: string;
    ar?: string;
    options: string[];
    a: number;
    why: string;
  }[];
  // tag
  hint?: string;
  words?: { w: string; t?: boolean; why?: string }[];
  // sort / timed
  cats?: Category[];
  items?: { ar?: string; en?: string; k: string; note?: string }[];
  secs?: number;
  // escape hatch for anything the renderer reads dynamically
  [key: string]: unknown;
}

export interface Section {
  day: number;
  title: Bilingual;
  steps: Step[];
}
