import { WINTERS, wintersLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { beds } from './beds.js';
import { sledge } from './sledge.js';
import { scales } from './scales.js';
import { ledger } from './ledger.js';
import { plates } from './plates.js';
import { supper } from './supper.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { claims } from './claims.js';
const inference = orderedRows(answers),
  pairs = orderedRows(claims);
export const days = [1, 2, 3, 6, 10, 15, 24, 30];
export const tellers = ['Hana', 'Fawzi', 'Lubna'];
export const categories = [
  { ar: 'رَأَيْتُ', en: 'I saw' },
  { ar: 'ظَنَنْتُ', en: 'I thought' },
];
const prompts = [
  { ar: 'مَا الَّذِي رَآهُ صَاحِبُ الْحِكَايَةِ؟', en: 'Which did the speaker see directly?' },
  { ar: 'مَا الَّذِي ظَنَّهُ صَاحِبُ الْحِكَايَةِ؟', en: 'Which did the speaker suppose?' },
];
export const winters = tellNights({
  id: WINTERS,
  teller: tellers[0],
  world: 'WINTERS',
  parts: [beds, sledge, scales, ledger, plates, supper],
  summaries,
  prepare({ i, night, pages, reply }) {
    const teller = tellers[Math.floor(i / 8)],
      day = days[i % 8],
      row = pairs[i];
    const seen = line(row),
      supposed = line(row.slice(2));
    const observation = [seen, supposed];
    const start = i - (i % 4),
      at = mix([0, 0, 1, 1], WINTERS + ':view:' + start)[i % 4];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const connect = {
      answer: categories[at],
      choices: categories,
      hint: 'Look for the verb just before that detail on page two. A thought can turn out to be true. It is still a thought.',
    };
    const verb = line(row.slice(4)),
      alternative = line(row.slice(6));
    const task = {
      page: 0,
      task: 'From the first page',
      ar: 'أَيُّ فِعْلٍ وَرَدَ فِي الصَّفْحَةِ الْأُولَى؟',
      en: 'Which verb form did you read on page one?',
      answer: verb.ar,
      choices: mix([verb, alternative], night + ':verb'),
      hint: 'The endings can tell you who did it. Check the vowel marks on page one.',
      evidence: [evidence[0]],
    };
    const opposite = 1 - at;
    const other = {
      page: 1,
      task: 'Evidence and guesses',
      ...prompts[opposite],
      choices: mix(observation, night + ':pair'),
      answer: observation[opposite].ar,
      hint: 'Read the sentence starting with ' + categories[opposite].ar + '.',
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Whose winter?'),
      traceLabel: 'Look at the account again',
      evidence,
    };
    return {
      teller,
      listener: teller,
      day,
      seen,
      supposed,
      statement: observation[at],
      connect,
      tasks: [task, other, conclusion],
    };
  },
});
// First match the thought to the observation on the same day. Later
// compare explanations of that day across completed accounts only.
export function readingsByDay(file) {
  return days.map((day) => winters.slice(0, file.marks.length).filter((b) => b.day === day));
}
export function nextWinter(file) {
  const cursor = file.seasons ?? 0;
  if (cursor >= wintersLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const group = winters.slice(start, start + 4);
  const book = mix(group, WINTERS + ':bag:' + start)[cursor % 4];
  return {
    cursor,
    book,
    answer: book.seen,
    choices: mix(
      group.map((b) => b.seen),
      book.id + ':match'
    ),
    hint: 'Open the original page. Match the words after I thought to the detail following I saw.',
  };
}
export function pairWinter(log, cursor, value) {
  const file = log.series?.[WINTERS],
    job = file && nextWinter(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [WINTERS]: { ...file, seasons: cursor + 1 } },
  };
}
