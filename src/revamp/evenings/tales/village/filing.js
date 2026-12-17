import { canonical, hash } from '../../../study/text.js';
import { VILLAGE, villageLimit } from '../../serialLog.js';
import { village } from './index.js';

// A children's dictionary ordered by the written form, not by roots.
// Ignore short vowels and file ibra under alif. The 24 headwords differ
// within two letters. Never rely on the device's default locale for review.
export const letters = [
  ['أَلِفٌ', 'alif'],
  ['بَاءٌ', 'bāʾ'],
  ['تَاءٌ', 'tāʾ'],
  ['ثَاءٌ', 'thāʾ'],
  ['جِيمٌ', 'jīm'],
  ['حَاءٌ', 'ḥāʾ'],
  ['خَاءٌ', 'khāʾ'],
  ['دَالٌ', 'dāl'],
  ['ذَالٌ', 'dhāl'],
  ['رَاءٌ', 'rāʾ'],
  ['زَايٌ', 'zāy'],
  ['سِينٌ', 'sīn'],
  ['شِينٌ', 'shīn'],
  ['صَادٌ', 'ṣād'],
  ['ضَادٌ', 'ḍād'],
  ['طَاءٌ', 'ṭāʾ'],
  ['ظَاءٌ', 'ẓāʾ'],
  ['عَيْنٌ', 'ʿayn'],
  ['غَيْنٌ', 'ghayn'],
  ['فَاءٌ', 'fāʾ'],
  ['قَافٌ', 'qāf'],
  ['كَافٌ', 'kāf'],
  ['لَامٌ', 'lām'],
  ['مِيمٌ', 'mīm'],
  ['نُونٌ', 'nūn'],
  ['هَاءٌ', 'hāʾ'],
  ['وَاوٌ', 'wāw'],
  ['يَاءٌ', 'yāʾ'],
].map(([ar, en], i) => ({ ar, en, number: i + 1 }));

const filingForm = ({ ar }) => canonical(ar, false).replace(/[أإ]/gu, 'ا');
const alphabet = letters.map((letter) => filingForm(letter)[0]);
const key = (word) =>
  filingForm(word)
    .slice(0, 2)
    .split('')
    .map((c) => alphabet.indexOf(c));
export function spelling(word) {
  return key(word).map((i) => letters[i]);
}
function rank(word) {
  const [first, next] = key(word);
  return 28 * first + next;
}
const byLetter = (a, b) => rank(a.word) - rank(b.word);
export const dictionary = (file) => village.slice(0, file.senses?.length ?? 0).sort(byLetter);

const pen = { number: 0, word: { ar: 'قَلَمٌ', en: 'qalam · pen' } };
export function nextEntry(file) {
  const cursor = file.filed ?? 0;
  if (cursor >= villageLimit(file)) return null;
  const target = village[cursor];
  const shelf = [pen, ...village.slice(0, cursor), target].sort(byLetter);
  const answer = shelf.indexOf(target);
  const rest = shelf.filter((b) => b !== target);
  // Always include the right slot. After night four keep the four
  // nearest consecutive gaps, including any tie on the first letter.
  const start = Math.max(0, Math.min(rest.length - 3, answer - (hash(target.id) % 4)));
  const strip = rest.slice(start, start + 3);
  const choices = Array.from({ length: strip.length + 1 }, (_, i) => {
    const n = start + i;
    return { n, before: rest[n - 1]?.word, after: rest[n]?.word };
  });
  return { cursor, target, choices, answer };
}
export function fileEntry(log, cursor, slot) {
  const file = log.series?.[VILLAGE],
    work = file && nextEntry(file);
  return work && work.cursor === cursor && slot === work.answer
    ? {
        ...log,
        rev: log.rev + 1,
        series: { ...log.series, [VILLAGE]: { ...file, filed: cursor + 1 } },
      }
    : log;
}
