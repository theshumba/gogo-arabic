import { VOYAGES, voyagesLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { bench } from './bench.js';
import { cloud } from './cloud.js';
import { chart } from './chart.js';
import { mirror } from './mirror.js';
import { passage } from './passage.js';
import { returning } from './returning.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
export const headings = [
  line(['الْعَدَدُ', 'Number']),
  line(['الزَّمَانُ', 'Time']),
  line(['اللَّوْنُ', 'Colour']),
  line(['الْمَكَانُ', 'Place']),
];
export const voyages = tellNights({
  id: VOYAGES,
  teller: 'Zaki',
  world: 'VOYAGES',
  parts: [bench, cloud, chart, mirror, passage, returning],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = duties[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const answer = headings[+row[0] - 1],
      concern = line(row.slice(1)),
      response = line(row.slice(3));
    const connect = { answer, choices: mix(headings, night + ':duty'), hint: row[11] };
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
        ['مَاذَا قَالَ زَكِيٌّ أَوَّلًا؟', 'What did Zaki say first?', ...row.slice(3, 7), row[11]],
        5,
        'Remember his first account'
      ),
      traceLabel: 'Hear both accounts again',
      evidence: evidence.slice(0, 2),
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Read all three pages again',
      evidence,
    };
    return { concern, response, connect, tasks: [first, second, conclusion] };
  },
});
export function nextContradiction(file) {
  const cursor = file.crossings ?? 0;
  if (cursor >= voyagesLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = voyages.slice(start, start + 4);
  const book = mix(group, VOYAGES + ':contradiction:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.concern),
    book.id + ':record'
  );
  return {
    cursor,
    book,
    answer: book.concern,
    words: book.response,
    choices,
    hint: book.connect.hint,
  };
}
export function enterChange(log, cursor, value) {
  const file = log.series?.[VOYAGES],
    job = file && nextContradiction(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [VOYAGES]: { ...file, crossings: cursor + 1 } },
  };
}
