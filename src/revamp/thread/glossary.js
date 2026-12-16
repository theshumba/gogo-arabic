import { WORDS } from '../../data/opening/learning.js';

// A case ending can change with context. Removing internal vowels would turn
// the library's sentences (jumal) into a camel (jamal). Keep both intact.
const clean = (text) =>
  text
    .normalize('NFC')
    .replace(/[،.؟!]/gu, '')
    .trim();
const stem = (text) => clean(text).replace(/[\u064b-\u0650]$/u, '');
const exact = new Map(),
  declined = new Map();
function add(list, key, word) {
  if (!list.has(key)) list.set(key, word);
  else if (list.get(key)?.en !== word.en) list.set(key, null);
}
for (const [id, w] of Object.entries(WORDS)) {
  if (!w.ar || !w.en || w.ar.includes(' ')) continue;
  const card = { ...w, id };
  add(exact, clean(w.ar), card);
  if (/[\u064b-\u064d]$/u.test(clean(w.ar))) add(declined, stem(w.ar), card);
}
export function assists(ar) {
  const found = new Set();
  for (const part of ar.split(/\s+/)) {
    const key = clean(part);
    // Prefer silence over an uncertain gloss. Only remove the definite
    // article where the same vowels still point to one dictionary entry.
    const word = exact.has(key) ? exact.get(key) : declined.get(stem(key).replace(/^الْ?/u, ''));
    if (word) found.add(word);
  }
  return [...found].slice(0, 3);
}
