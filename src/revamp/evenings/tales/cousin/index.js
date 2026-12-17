import { COUSIN, cousinLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { first } from './first.js';
import { bucket } from './bucket.js';
import { pass } from './pass.js';
import { yard } from './yard.js';
import { lining } from './lining.js';
import { both } from './both.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { accounts } from './accounts.js';
const inferences = orderedRows(answers),
  edits = orderedRows(accounts);
// Two people can agree about where and still disagree about who was there.
// Only offer alternatives which leave a unique answer in this pair of lines.
export const changes = [
  { ar: 'مَنْ؟', en: 'Who?' },
  { ar: 'مَتَى؟', en: 'When?' },
  { ar: 'مَاذَا؟', en: 'What thing or detail?' },
  { ar: 'أَيْنَ؟', en: 'Where?' },
  { ar: 'لِمَاذَا؟', en: 'Why?' },
  { ar: 'كَيْفَ؟', en: 'How?' },
  { ar: 'هَلْ عَرَفَتْ؟', en: 'Did she know?' },
];
const other = [
  [1, 3],
  [0, 3],
  [1, 3],
  [0, 1],
  [0, 1],
  [0, 1],
  [0, 1],
];
export const cousin = tellNights({
  id: COUSIN,
  teller: 'Yusra',
  world: 'COUSIN',
  parts: [first, bucket, pass, yard, lining, both],
  summaries,
  prepare({ i, night, pages, reply }) {
    const data = edits[i],
      old = line(data),
      fresh = line(data.slice(2)),
      shared = line(data.slice(4));
    const kind = +data[6],
      reason = data[7];
    const connect = {
      answer: changes[kind],
      choices: mix(
        [kind, ...other[kind]].map((j) => changes[j]),
        night + ':change'
      ),
      hint: reason,
    };
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const original = {
      page: 0,
      task: 'The pink notebook',
      ar: 'مَاذَا قَالَتْ يُسْرَى أَوَّلًا؟',
      en: 'What did Yusra say at first?',
      choices: mix([fresh, old], night + ':before'),
      answer: old.ar,
      hint: 'Read her first words before the correction.',
      evidence: [evidence[0]],
    };
    const revised = {
      page: 1,
      task: 'The second notebook',
      ar: 'بِأَيِّ عِبَارَةٍ صَحَّحَتْ كَلَامَهَا؟',
      en: 'Which line gives the correction?',
      choices: mix([fresh, shared, old], night + ':after'),
      answer: fresh.ar,
      hint: 'Find a detail which appears only in the second telling.',
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the account again',
      evidence,
    };
    return { old, fresh, shared, reason, connect, tasks: [original, revised, conclusion] };
  },
});
export function nextPairing(file) {
  const cursor = file.versions ?? 0;
  if (cursor >= cousinLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const book = mix(cousin.slice(start, start + 4), COUSIN + ':batch:' + start)[cursor % 4];
  return {
    cursor,
    book,
    answer: book.shared,
    choices: mix([book.old, book.fresh, book.shared], COUSIN + ':agreed:' + cursor),
    hint: book.reason,
  };
}
export function keepBoth(log, cursor, value) {
  const file = log.series?.[COUSIN],
    job = file && nextPairing(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [COUSIN]: { ...file, versions: cursor + 1 } },
  };
}
