// What the player knows and what may come next: the one-new-letter rule, word strength and the
// trial's readiness. No drawing here; core.js asks, ui.js shows.
import { WORDS, LETTERS, ALPHABET, DISTRICT } from './data.js';

const MARK = '[\\u064B-\\u0652\\u0670]';
const MARKS = new RegExp(MARK, 'g');
const UNITS = new RegExp(`[^\\u064B-\\u0652\\u0670]${MARK}*`, 'g');
const SAME = { 'أ': 'ء', 'إ': 'ء', 'ؤ': 'ء', 'ئ': 'ء', 'آ': 'ء', 'ى': 'ي' };
const ZWJ = '\u200d';

export const now = () => Date.now() / 1000;
const baseOf = (ch) => SAME[ch] || ch;

export function lettersOf(ar) {
  return [...new Set([...ar.replace(MARKS, '')].map(baseOf).filter((c) => /[\u0621-\u064A]/.test(c)))];
}
export const unknownIn = (ar, known) => lettersOf(ar).filter((c) => !known[c]);

// The letter this word may light up now: the next step tied to the word, and the only letter not yet known.
export function letterFor(wordId, known) {
  const step = LETTERS.find((s) => s.word === wordId && !known[s.letter]);
  if (!step) return null;
  const unknown = unknownIn(WORDS[wordId].ar, known);
  return unknown.length === 1 && unknown[0] === step.letter ? step : null;
}

// The word as HTML with one letter lit. Joiners keep the letters connected across the colour change.
export function litWord(ar, letter) {
  const units = ar.match(UNITS) || [];
  const last = units.length - 1;
  return units.map((u, i) => {
    if (baseOf(u[0]) !== letter) return u;
    const before = i ? ZWJ : '', after = i < last ? ZWJ : '';
    return `${before}<span class="lit">${before}${u}${after}</span>${after}`;
  }).join('');
}

export const ALL_KNOWN = Object.fromEntries(ALPHABET.map((l) => [l, 'known']));

export function progress(save) {
  const learned = DISTRICT.words.filter((id) => save.words[id] === 'learned');
  const strong = learned.filter((id) => save.strong[id]).length;
  const ratio = learned.length ? strong / learned.length : 0;
  return { total: DISTRICT.words.length, learned: learned.length, strong, ratio, ready: learned.length === DISTRICT.words.length && ratio >= DISTRICT.strong };
}

// Learned words not yet strong whose review time has come, oldest first.
export function dueWords(save, at = now()) {
  return DISTRICT.words.filter((id) => save.words[id] === 'learned' && !save.strong[id] && (save.due[id] ?? Infinity) <= at)
    .sort((a, b) => save.due[a] - save.due[b]);
}
