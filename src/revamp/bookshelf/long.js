// Load only the longer chapter the reader asks for. Original book keys,
// paragraph numbers and slips never move as more pages are added.
import { canonical } from '../study/text.js';
import { targetWords, sittingCounts } from './catalogue.js';
import { chapterKey, maxLine } from './longMarks.js';

// Extra word counts keep the catalogue small. Each is compared with its
// text in long.test.js, before any reader chooses a length.
const inserts = [
  ['SHE-6-02/6', 964, () => import('./sixth/long/SHE-6-02/06.js')],
  ['SHE-6-02/5', 965, () => import('./sixth/long/SHE-6-02/05.js')],
  ['SHE-6-02/4', 958, () => import('./sixth/long/SHE-6-02/04.js')],
  ['SHE-4-05/3', 419, () => import('./long/SHE-4-05/03.js')],
  ['SHE-4-03/8', 365, () => import('./long/SHE-4-03/08.js')],
  ['SHE-4-03/7', 382, () => import('./long/SHE-4-03/07.js')],
  ['SHE-4-03/6', 385, () => import('./long/SHE-4-03/06.js')],
  ['SHE-4-03/5', 379, () => import('./long/SHE-4-03/05.js')],
  ['SHE-4-03/4', 389, () => import('./long/SHE-4-03/04.js')],
  ['SHE-4-03/3', 372, () => import('./long/SHE-4-03/03.js')],
  ['SHE-4-03/2', 384, () => import('./long/SHE-4-03/02.js')],
  ['SHE-4-03/1', 434, () => import('./long/SHE-4-03/01.js')],
  ['SHE-4-02/8', 387, () => import('./long/SHE-4-02/08.js')],
  ['SHE-4-02/7', 389, () => import('./long/SHE-4-02/07.js')],
  ['SHE-4-02/6', 398, () => import('./long/SHE-4-02/06.js')],
  ['SHE-4-02/5', 387, () => import('./long/SHE-4-02/05.js')],
  ['SHE-6-02/3', 956, () => import('./sixth/long/SHE-6-02/03.js')],
  ['SHE-6-02/2', 965, () => import('./sixth/long/SHE-6-02/02.js')],
  ['SHE-6-02/1', 971, () => import('./sixth/long/SHE-6-02/01.js')],
  ['SHE-4-02/4', 368, () => import('./long/SHE-4-02/04.js')],
  ['SHE-4-02/3', 376, () => import('./long/SHE-4-02/03.js')],
  ['SHE-4-02/2', 382, () => import('./long/SHE-4-02/02.js')],
  ['SHE-4-02/1', 368, () => import('./long/SHE-4-02/01.js')],
  ['CIR-01/5', 532, () => import('./long/CIR-01/05.js')],
  ['CIR-01/4', 517, () => import('./long/CIR-01/04.js')],
  ['CIR-01/3', 527, () => import('./long/CIR-01/03.js')],
  ['CIR-01/2', 508, () => import('./long/CIR-01/02.js')],
  ['CIR-01/1', 484, () => import('./long/CIR-01/01.js')],
  ['SHE-6-01/20', 1003, () => import('./sixth/long/SHE-6-01/20.js')],
  ['SHE-6-01/19', 1001, () => import('./sixth/long/SHE-6-01/19.js')],
  ['SHE-6-01/18', 1002, () => import('./sixth/long/SHE-6-01/18.js')],
  ['SHE-6-01/17', 1001, () => import('./sixth/long/SHE-6-01/17.js')],
  ['SHE-6-01/16', 1004, () => import('./sixth/long/SHE-6-01/16.js')],
  ['SHE-6-01/15', 1013, () => import('./sixth/long/SHE-6-01/15.js')],
  ['SHE-6-01/14', 1007, () => import('./sixth/long/SHE-6-01/14.js')],
  ['SHE-6-01/13', 995, () => import('./sixth/long/SHE-6-01/13.js')],
  ['SHE-6-01/12', 1006, () => import('./sixth/long/SHE-6-01/12.js')],
  ['SHE-6-01/11', 996, () => import('./sixth/long/SHE-6-01/11.js')],
  ['SHE-6-01/10', 1005, () => import('./sixth/long/SHE-6-01/10.js')],
  ['SHE-6-01/9', 1000, () => import('./sixth/long/SHE-6-01/09.js')],
  ['SHE-6-01/8', 999, () => import('./sixth/long/SHE-6-01/08.js')],
  ['SHE-6-01/7', 1004, () => import('./sixth/long/SHE-6-01/07.js')],
  ['SHE-6-01/6', 1014, () => import('./sixth/long/SHE-6-01/06.js')],
  ['SHE-6-01/5', 1005, () => import('./sixth/long/SHE-6-01/05.js')],
  ['SHE-6-01/4', 1001, () => import('./sixth/long/SHE-6-01/04.js')],
  ['SHE-6-01/3', 1008, () => import('./sixth/long/SHE-6-01/03.js')],
  ['SHE-6-01/2', 1011, () => import('./sixth/long/SHE-6-01/02.js')],
  ['SHE-4-05/2', 438, () => import('./long/SHE-4-05/02.js')],
  ['SHE-6-01/1', 999, () => import('./sixth/long/SHE-6-01/01.js')],
  ['SHE-4-05/1', 430, () => import('./long/SHE-4-05/01.js')],
];
export const readings = new Map(inserts.map(([key, , load]) => [key, load]));
const additions = new Map(inserts.map(([key, n]) => [key, n]));
export function lengthsFor(t) {
  const total = sittingCounts[t.grade];
  let added = 0,
    count = 0;
  for (let n = 0; n < total; n++) {
    const words = additions.get(chapterKey(t.id, n));
    if (words) {
      added += words;
      count++;
    }
  }
  const both = count === total;
  const label = both
    ? 'Two lengths'
    : count
      ? count + ' of ' + total + (t.isCircle ? ' longer evenings' : ' longer chapters')
      : t.shortEdition
        ? 'Short edition'
        : '';
  const words =
    t.wordCount.toLocaleString('en-GB') +
    (count ? ' or ' + (t.wordCount + added).toLocaleString('en-GB') : '');
  return { count, both, added, label, words };
}
export function hasReading(t, index) {
  return readings.has(chapterKey(t.id, index));
}
function structure(id, base, source) {
  const rows = source
    .trim()
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const title = rows.shift(),
    test = rows.pop();
  const ensure = (ok, why) => {
    if (!ok) throw Error(id + ' · ' + why);
  };
  ensure(/^~[^|]+$/u.test(title) && test?.startsWith('!'), 'Heading or question');
  const extras = [],
    terms = [],
    groups = new Map();
  let pos = -1;
  const texts = new Set(base.lines.map((l) => canonical(l.ar)));
  for (const row of rows) {
    if (/^:\d+$/u.test(row)) {
      const n = Number(row.slice(1));
      ensure(n > pos && n <= base.lines.length, 'Insertion point ' + row);
      pos = n;
      groups.set(n, []);
      continue;
    }
    if (row.startsWith('@')) {
      const parts = row.slice(1).split('|');
      ensure(parts.length === 3 && parts.every((s) => s.trim()), 'Glossary entry');
      terms.push({ ar: parts[0], say: parts[1], en: parts[2] });
      continue;
    }
    const cols = row.split('|').map((v) => v.trim());
    const [ar, en] = cols,
      key = canonical(ar);
    ensure(
      cols.length === 2 && key && en && pos >= 0 && /\p{Script=Arabic}/u.test(ar),
      'Passage ' + (extras.length + 1)
    );
    ensure(!texts.has(key), 'Repeated passage ' + (extras.length + 1));
    const line = { ar, en, words: ar.split(/\s+/u) };
    ensure(line.words.length <= 50, 'More than 50 words at ' + (extras.length + 1));
    texts.add(key);
    groups.get(pos).push(line);
    extras.push(line);
  }
  const lines = [...(groups.get(0) || [])];
  for (const [i, line] of base.lines.entries()) lines.push(line, ...(groups.get(i + 1) || []));
  const fields = test.slice(1).split('|');
  ensure(fields.length === 7 && fields.every((s) => s.trim()), 'Evidence question');
  const [ask, answer, yes, miss, no, ref, why] = fields;
  const at = lines.indexOf(extras[Number(ref) - 1]);
  ensure(
    at !== -1 && canonical(answer) !== canonical(miss) && yes !== no,
    'Evidence page or alternatives'
  );
  ensure(
    lines.length < maxLine && extras.length >= 1 && [...groups.values()].every((g) => g.length),
    'Empty or oversized chapter'
  );
  const check = { ask, answer: { ar: answer, en: yes }, miss: { ar: miss, en: no }, at, why };
  const chapter = {
    name: title.slice(1),
    start: 0,
    picture: base.picture,
    index: base.index,
    lines,
    check,
  };
  return { chapter, terms, extras };
}

const words = (l) => l.reduce((n, line) => n + line.words.length, 0);
export function insertPages(t, index, source) {
  const base = t.chapters[index];
  if (!base) throw Error(t.id + ' · no chapter ' + (index + 1));
  const { chapter, extras, terms } = structure(t.id, base, source);
  const total = words(chapter.lines);
  if (total < targetWords[t.grade]) throw Error(t.id + ' · ' + total + ' words in ' + chapter.name);
  // A note can clarify an existing word. A duplicate must not cancel
  // an exact glossary hit when the reader presses an underlined word.
  const vocabulary = [
    ...new Map([...t.vocabulary, ...terms].map((x) => [canonical(x.ar), x])).values(),
  ];
  return {
    chapter,
    base,
    extras,
    total,
    added: words(extras),
    volume: { ...t, vocabulary },
    terms,
  };
}
export async function unfold(t, index) {
  const load = readings.get(chapterKey(t.id, index));
  if (!load) throw Error('No longer chapter');
  return insertPages(t, index, (await load()).default);
}
