import { SHORE, shoreLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { boxes } from './boxes.js';
import { lamps } from './lamps.js';
import { rain } from './rain.js';
import { roof } from './roof.js';
import { pages } from './pages.js';
import { home } from './home.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
export const years = [
  line(['سَنَةُ الْحَصِيرِ', 'Year one · The mat']),
  line(['سَنَةُ الْمِصْبَاحَيْنِ', 'Year two · Twin lamps']),
  line(['سَنَةُ الْمَطَرِ', 'Year three · Rain']),
  line(['سَنَةُ السَّقْفِ', 'Year four · The roof']),
];
export const shore = tellNights({
  id: SHORE,
  teller: 'Nisrin',
  world: 'SHORE',
  parts: [boxes, lamps, rain, roof, pages, home],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = duties[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const answer = years[+row[0] - 1],
      concern = line(row.slice(1)),
      response = line(row.slice(3));
    const connect = { answer, choices: mix(years, night + ':duty'), hint: row[11] };
    const first = {
      ...reply(
        [
          'أَيُّ عِبَارَةٍ قَرَأْتَ فِي الصَّفْحَةِ الْأُولَى؟',
          'Which phrase did you read on the first page?',
          ...row.slice(7, 11),
          'Check the wording at the start of the night.',
        ],
        2,
        'Find the words'
      ),
      evidence: [evidence[0]],
    };
    const second = {
      ...reply(
        [
          'مَاذَا جَرَى فِي ذَلِكَ الْعَامِ؟',
          'What happened that year?',
          ...row.slice(3, 7),
          row[11],
        ],
        5,
        'Remember the year'
      ),
      traceLabel: 'Read the letter again',
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Read all three pages again',
      evidence,
    };
    return { concern, response, connect, tasks: [first, second, conclusion] };
  },
});
export function nextYear(file) {
  const cursor = file.postmarks ?? 0;
  if (cursor >= shoreLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = shore.slice(start, start + 4);
  const order = years[cursor % 4],
    book = group.find((b) => b.connect.answer === order);
  const choices = mix(
    group.map((b) => b.response),
    book.id + ':suggestion'
  );
  return { cursor, book, answer: book.response, words: order, choices, hint: book.connect.hint };
}
export function fileLetter(log, cursor, value) {
  const file = log.series?.[SHORE],
    job = file && nextYear(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [SHORE]: { ...file, postmarks: cursor + 1 } },
  };
}
