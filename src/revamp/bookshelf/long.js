// Load only the longer chapter the reader asks for. Original book keys,
// paragraph numbers and slips never move as more pages are added.
import { canonical } from '../study/text.js';
import { targetWords } from './catalogue.js';
import { chapterKey, maxLine } from './longMarks.js';

export const readings = new Map([
  ['CIR-01/5', () => import('./long/CIR-01/05.js')],
  ['CIR-01/4', () => import('./long/CIR-01/04.js')],
  ['CIR-01/3', () => import('./long/CIR-01/03.js')],
  ['CIR-01/2', () => import('./long/CIR-01/02.js')],
  ['CIR-01/1', () => import('./long/CIR-01/01.js')],
  ['SHE-6-01/20', () => import('./sixth/long/SHE-6-01/20.js')],
  ['SHE-6-01/19', () => import('./sixth/long/SHE-6-01/19.js')],
  ['SHE-6-01/18', () => import('./sixth/long/SHE-6-01/18.js')],
  ['SHE-6-01/17', () => import('./sixth/long/SHE-6-01/17.js')],
  ['SHE-6-01/16', () => import('./sixth/long/SHE-6-01/16.js')],
  ['SHE-6-01/15', () => import('./sixth/long/SHE-6-01/15.js')],
  ['SHE-6-01/14', () => import('./sixth/long/SHE-6-01/14.js')],
  ['SHE-6-01/13', () => import('./sixth/long/SHE-6-01/13.js')],
  ['SHE-6-01/12', () => import('./sixth/long/SHE-6-01/12.js')],
  ['SHE-6-01/11', () => import('./sixth/long/SHE-6-01/11.js')],
  ['SHE-6-01/10', () => import('./sixth/long/SHE-6-01/10.js')],
  ['SHE-6-01/9', () => import('./sixth/long/SHE-6-01/09.js')],
  ['SHE-6-01/8', () => import('./sixth/long/SHE-6-01/08.js')],
  ['SHE-6-01/7', () => import('./sixth/long/SHE-6-01/07.js')],
  ['SHE-6-01/6', () => import('./sixth/long/SHE-6-01/06.js')],
  ['SHE-6-01/5', () => import('./sixth/long/SHE-6-01/05.js')],
  ['SHE-6-01/4', () => import('./sixth/long/SHE-6-01/04.js')],
  ['SHE-6-01/3', () => import('./sixth/long/SHE-6-01/03.js')],
  ['SHE-6-01/2', () => import('./sixth/long/SHE-6-01/02.js')],
  ['SHE-4-05/2', () => import('./long/SHE-4-05/02.js')],
  ['SHE-6-01/1', () => import('./sixth/long/SHE-6-01/01.js')],
  ['SHE-4-05/1', () => import('./long/SHE-4-05/01.js')],
]);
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
