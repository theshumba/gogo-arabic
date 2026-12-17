import { mix } from '../study/text.js';

export const stoppers = ['ا', 'د', 'ذ', 'ر', 'ز', 'و'];
const tails = [...stoppers, 'ء', 'أ', 'إ', 'آ', 'ؤ', 'ة', 'ى'];
const formsOfHamza = ['أ', 'إ', 'ؤ', 'ئ', 'ء'];
const little = /[\u064b-\u0652\u0670]/u;
const plain = (s) =>
  s
    .normalize('NFKC')
    .replace(/[\u200b-\u200f\u0640\u061c]/gu, '')
    .trim();
export function units(text) {
  const parts = [];
  for (const c of plain(text)) {
    if (little.test(c) && parts.length) parts[parts.length - 1] += c;
    else parts.push(c);
  }
  return parts;
}
export const bare = (text) =>
  units(text)
    .map((p) => p[0])
    .join('');
export function forms(l) {
  if (l.number > 28) return [];
  const g = l.glyph,
    join = '\u0640';
  return tails.includes(g)
    ? [
        [g, 'alone'],
        [join + g, 'end'],
      ]
    : [
        [g, 'alone'],
        [g + join, 'start'],
        [join + g + join, 'middle'],
        [join + g, 'end'],
      ];
}
// Unit numbers are from the right. For the final lesson identify the
// letter making a break rather than drawing an extra space into the word.
export function spots(l, text) {
  const parts = units(text);
  return parts.flatMap((p, i) => {
    const g = p[0],
      end = i === parts.length - 1;
    switch (l.number) {
      case 29:
        return p.includes('ِ') ? [i] : [];
      case 30:
        return p.includes('ْ') ? [i] : [];
      case 31:
        return p.includes('ّ') ? [i] : [];
      case 32:
        return /[ًٌٍ]/u.test(p) ? [i] : [];
      case 34:
        return formsOfHamza.includes(g) ? [i] : [];
      case 35:
        return g === 'ل' && parts[i + 1]?.[0] === 'ا' ? [i, i + 1] : [];
      case 36:
        return !end && stoppers.includes(g) ? [i] : [];
      default:
        return g === l.glyph ? [i] : [];
    }
  });
}
export function solutions(l, row) {
  return l.racks[row].flatMap((w, i) => (spots(l, w.ar).length ? [i] : []));
}
export function keysFor(l, w) {
  const active = [...new Set([...bare(w.ar), ...l.near])];
  const keys = mix(active, l.id + '-' + w.id);
  // Short vowel contrasts, including endings, are real keystrokes.
  // No single button fills a whole word or an entire marked syllable.
  return { keys, accents: l.marks ? Array.from('ًٌٍَُِّْ') : [] };
}
export function attempt(l, w, input) {
  const typed = units(input),
    answer = units(w.ar);
  if (!typed.length) return { feedback: 'Start with the letter on the right.' };
  if (!typed.every((t) => /^[ء-غف-يآأإؤئ][\u064b-\u0652\u0670]*$/u.test(t)))
    return { feedback: 'Use one Arabic word. Leave out spaces and punctuation.' };
  for (let i = 0; i < Math.max(typed.length, answer.length); i++) {
    const a = answer[i],
      t = typed[i];
    const n = i + 1;
    if (!t) return { feedback: 'The letters so far agree. Add the next one on the left.' };
    if (!a)
      return {
        feedback: 'The word ends before letter ' + n + '. Take the extra letters off the left.',
      };
    if (t[0] !== a[0])
      return {
        at: i,
        feedback: 'Compare letter ' + n + ' from the right. Check its shape and dots.',
      };
    if ((l.marks || t.length > 1) && t !== a) {
      return {
        at: i,
        feedback:
          'Check the marks on letter ' + n + ' from the right. Put its marks immediately after it.',
      };
    }
  }
  return { ok: true };
}
export function append(text, c) {
  if (text.length >= 36) return text;
  if (little.test(c)) {
    const tail = units(text).at(-1);
    if (!tail || tail.includes(c)) return text;
  }
  return text + c;
}
export function nextDesk(n, current) {
  for (let k = 1; k <= 4; k++) {
    const j = (current + k) % 4,
      need = [3, 12, 16, 32][j];
    if ((n & need) !== need) return j;
  }
  return -1;
}
export function journey(from, to, ms) {
  let { x, y } = from,
    budget = ms * 0.092;
  // The open rug runs north-south between both desks.
  for (const [u, v] of [
    [x, 114],
    [to.x, 114],
    [to.x, to.y],
  ]) {
    const span = Math.abs(u - x) + Math.abs(v - y);
    if (span > budget) {
      return {
        x: Math.round(x + Math.sign(u - x) * budget),
        y: Math.round(y + Math.sign(v - y) * budget),
        dir: x < u ? 'right' : x > u ? 'left' : y < v ? 'down' : 'up',
        step: Math.floor(ms / 92) % 4,
        walking: true,
      };
    }
    x = u;
    y = v;
    budget -= span;
  }
  return to;
}
