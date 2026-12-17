import { canonical, mix } from '../text.js';
import { splitFirstLetter } from '../../shell/letters.js';

// A guide is never assembled from hidden alternatives. The parent passes
// exactly the line the reader has already been shown.
const arabic = /[ء-غف-يٱ]/u;
const stop = /[.،؛؟!…]["'»”)]*$/u;
const textOf = (x) => (typeof x === 'string' ? x : x?.ar);
export function folded(row) {
  const ar = textOf(row);
  if (!ar || typeof ar !== 'string' || !arabic.test(ar)) return [];
  const out = [];
  const units = ar.trim().split(/\s+/u);
  let chunk = [];
  // Keep the displayed punctuation on the paper. Lines are short windows,
  // not a claim about where a sentence or grammatical unit should finish.
  for (let i = 0; i < units.length; i++) {
    const token = units[i];
    chunk.push(token);
    if (!arabic.test(chunk.join(' '))) continue;
    const remain = units.length - 1 - i;
    if ((chunk.length >= 5 && remain >= 2) || stop.test(token) || chunk.length >= 6) {
      out.push(chunk);
      chunk = [];
    }
  }
  if (chunk.length) {
    if (
      out.length &&
      (!arabic.test(chunk.join(' ')) ||
        (chunk.length === 1 && out.at(-1).length <= 5 && !stop.test(out.at(-1).at(-1))))
    )
      out[out.length - 1].push(...chunk);
    else out.push(chunk);
  }
  return out;
}
const other = {
  أ: 'alif with hamza above',
  إ: 'alif with hamza below',
  ؤ: 'hamza on wāw',
  ء: 'hamza',
  ئ: 'hamza on yā',
  آ: 'alif with madda',
  ٱ: 'alif with waṣla',
  ة: 'tā marbūṭa',
  ى: 'alif maqṣūra',
};
const marks = {
  'َ': 'fatḥa · a',
  'ِ': 'kasra · i',
  'ُ': 'ḍamma · u',
  'ّ': 'shadda · doubled',
  'ْ': 'sukūn · no short vowel',
  'ً': 'fatḥatān · an',
  'ٍ': 'kasratān · in',
  'ٌ': 'ḍammatān · un',
  'ٰ': 'small alif',
};
export function beads(raw) {
  const list = canonical(raw).match(/[ء-غف-يٱ]\p{Mark}*/gu) || [];
  return list.map((g) => {
    const [base, ...more] = [...g];
    return {
      glyph: g,
      base,
      name: other[base] || splitFirstLetter(g).name || '',
      marks: more.map((c) => marks[c]).filter(Boolean),
    };
  });
}
const clean = (t) => canonical(t).replace(/[^\p{Script=Arabic}\p{Mark}]/gu, '');
export function lineOf(group) {
  return group.map(clean).filter((s) => arabic.test(s));
}
export function trayOf(group) {
  const words = lineOf(group);
  let blocks = words.length > 1 ? words : beads(words[0] || '').map((g) => g.glyph);
  const letters = words.length <= 1;
  // With identical blocks there is nothing to reconstruct. Let the reader
  // examine the letters instead of inventing an extra choice.
  if (new Set(blocks).size <= 1) return null;
  const row = mix(blocks, group.join(' '));
  if (row.every((v, i) => v === blocks[i])) row.push(row.shift());
  return { slots: blocks, tray: row, letters };
}
export function compare(attempt, plan) {
  const mark = attempt.findIndex((w, i) => w !== plan.slots[i]);
  if (mark >= 0)
    return {
      wrong: mark,
      sameBase: canonical(attempt[mark], false) === canonical(plan.slots[mark], false),
    };
  if (attempt.length === plan.slots.length) return { complete: true };
  return { next: attempt.length };
}
