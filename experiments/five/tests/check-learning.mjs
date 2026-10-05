// Checks the learning rules without a browser: the opening's letters match the learning journey's
// letter path, each lights up only as the one unknown letter, and lit words keep every letter.
// node experiments/five/tests/check-learning.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WORDS, PHRASES, LETTERS, ALPHABET, DISTRICT, SPACES } from '../shared/data.js';
import { lettersOf, unknownIn, letterFor, litWord, progress, dueWords, ALL_KNOWN } from '../shared/learning.js';

const path = JSON.parse(readFileSync(new URL('../../../docs/learning-journey/letter-path.json', import.meta.url), 'utf8')).steps;
const check = (name, fn) => { fn(); console.log('  ok ·', name); };

check('the opening teaches the first six letters of the learning journey, in order', () => {
  assert.deepEqual(LETTERS.map((s) => s.letter), path.slice(0, 6).map((s) => s.letter));
  for (const [i, s] of LETTERS.entries()) assert.equal(WORDS[s.word].ar, path[i].word, `${s.letter}: ${WORDS[s.word].ar} vs ${path[i].word}`);
});

check('after the first word, each letter is the only unknown letter in its word', () => {
  const known = {};
  for (const s of LETTERS) {
    if (s.word !== 'khubz') assert.deepEqual(unknownIn(WORDS[s.word].ar, known), [s.letter], s.letter);
    known[s.letter] = 'learned';
  }
});

check('a letter waits until it is the only one left', () => {
  assert.equal(letterFor('bab', {}), null);
  assert.equal(letterFor('bab', { 'خ': 1, 'ب': 1, 'ز': 1 }).letter, 'ا');
  assert.equal(letterFor('bayt', { 'خ': 1, 'ب': 1, 'ز': 1, 'ا': 1 }), null, 'bayt still has two unknown letters');
  assert.equal(letterFor('bayt', { 'خ': 1, 'ب': 1, 'ز': 1, 'ا': 1, 'ي': 1 }).letter, 'ت');
  assert.equal(letterFor('bayt', ALL_KNOWN), null);
});

check('Mum’s sign is readable once ب ي ت are known', () => {
  assert.deepEqual(lettersOf(PHRASES.bayti.ar).sort(), ['ب', 'ت', 'ي'].sort());
  assert.deepEqual(unknownIn(PHRASES.bayti.ar, { 'ب': 1, 'ي': 1, 'ت': 1 }), []);
});

check('a lit word keeps every letter and mark, and lights only the asked letter', () => {
  for (const s of LETTERS) {
    const html = litWord(WORDS[s.word].ar, s.letter);
    assert.equal(html.replace(/<[^>]+>/g, '').replace(/\u200d/g, ''), WORDS[s.word].ar);
    const lit = [...html.matchAll(/<span class="lit">([^<]*)<\/span>/g)].map((m) => m[1].replace(/\u200d/g, ''));
    assert.ok(lit.length >= 1 && lit.every((u) => u.startsWith(s.letter)), `${s.letter} in ${WORDS[s.word].ar}`);
  }
  assert.equal(litWord('زَبِيبٌ', 'ي').match(/class="lit"/g).length, 1);
});

check('the alphabet has 28 letters and the trial words all exist and can be found', () => {
  assert.equal(ALPHABET.length, 28);
  assert.equal(DISTRICT.words.length, 16);
  const found = new Set(Object.values(SPACES).flatMap((sp) => sp.objects.flatMap((o) => [o.word, o.teach].filter(Boolean))));
  for (const id of DISTRICT.words) {
    assert.ok(WORDS[id], id);
    assert.ok(found.has(id) || id === 'bab', `${id} has something in the world to look at`);
  }
});

check('progress needs every word learned and 97% strong', () => {
  const save = { words: {}, strong: {}, due: {} };
  assert.equal(progress(save).ready, false);
  for (const id of DISTRICT.words) save.words[id] = 'learned';
  assert.equal(progress(save).ratio, 0);
  for (const id of DISTRICT.words.slice(1)) save.strong[id] = true;
  assert.equal(progress(save).ready, false, '15 of 16 is under 97%');
  save.strong[DISTRICT.words[0]] = true;
  assert.equal(progress(save).ready, true);
});

check('reviews come due in order and skip strong words', () => {
  const save = { words: { khubz: 'learned', bab: 'learned', tamr: 'learned' }, strong: { tamr: true }, due: { khubz: 20, bab: 10, tamr: 5 } };
  assert.deepEqual(dueWords(save, 15), ['bab']);
  assert.deepEqual(dueWords(save, 30), ['bab', 'khubz']);
});
console.log('learning rules: all checks passed');
