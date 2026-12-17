import { mix } from '../../../study/text.js';
import { PLEDGE, pledgeLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { seal } from './seal.js';
import { landing } from './landing.js';
import { loom } from './loom.js';
import { store } from './store.js';
import { beam } from './beam.js';
import { council } from './council.js';
import { summaries } from './summaries.js';
import { cases } from './cases.js';
import { revisions } from './revisions.js';
const notes = orderedRows(cases);
const edits = orderedRows(revisions);
export const rulings = [
  { ar: 'نَعَمْ.', en: 'Yes.' },
  { ar: 'لَا.', en: 'No.' },
  { ar: 'لَا أَدْرِي.', en: 'I don’t know.' },
];
export const pledge = tellNights({
  id: PLEDGE,
  teller: 'Tahir',
  world: 'PLEDGE',
  parts: [seal, landing, loom, store, beam, council],
  summaries,
  prepare({ i, night, number, reply }) {
    const [ar, en, draft, a, b, c, meaning, hint, ...row] = notes[i];
    const belief = row.slice(7, 11),
      [question, english, ruling, reason] = row.slice(11, 15);
    const [changed, translation, second, why] = edits[i];
    const proof = { ar, en },
      source = { night: number, line: proof };
    const pieces = mix(
      [a, b, c].map((ar, k) => ({ ar, en: row[15 + k] })),
      night + ':word'
    );
    const promise = { ar: draft.replace('_', a), en: meaning };
    const insert = {
      ar: draft.replace('_', '[…]'),
      en: 'Complete the sentence from the note.',
      page: 1,
      task: 'Which phrase fits?',
      choices: pieces,
      answer: a,
      hint,
      source,
    };
    const fact = { ...reply(row.slice(0, 7), 5, 'Read the practice note'), source };
    const beliefCheck = {
      ar: belief[0],
      en: belief[1],
      page: 1,
      task: 'Answer from the note alone',
      choices: rulings,
      answer: rulings[+belief[2]].ar,
      hint: belief[3],
      source,
    };
    const change = {
      question: { ar: question, en: english },
      copies: [proof, { ar: changed, en: translation }],
      rulings: [+ruling, +second],
      reasons: [reason, why],
    };
    return { proof, promise, draft, word: a, pieces, change, tasks: [insert, fact, beliefCheck] };
  },
});
export function nextCopy(file) {
  const cursor = file.checked ?? 0,
    idx = Math.floor(cursor / 2);
  if (idx >= pledgeLimit(file)) return null;
  const start = idx - (idx % 4);
  const book = mix(pledge.slice(start, start + 4), 'copies' + start)[idx % 4];
  const { question, copies, rulings: choices, reasons } = book.change;
  const rev = cursor % 2;
  return {
    book,
    cursor,
    question,
    revision: !!rev,
    source: copies[rev],
    answer: rulings[choices[rev]],
    reason: reasons[rev],
  };
}
export function report(log, cursor, answer) {
  const file = log.series?.[PLEDGE],
    item = file && nextCopy(file);
  if (!item || item.cursor !== cursor || answer !== item.answer.ar) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [PLEDGE]: { ...file, checked: cursor + 1 } },
  };
}
