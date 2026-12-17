import { WITNESS, witnessLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { desk } from './desk.js';
import { towers } from './towers.js';
import { crates } from './crates.js';
import { wheel } from './wheel.js';
import { glimmer } from './glimmer.js';
import { verdict } from './verdict.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
export const headings = [
  line(['رَأَيْتُ', 'I saw or read it']),
  line(['سَمِعْتُ', 'I heard it']),
  line(['ظَنَنْتُ', 'It was my inference']),
  line(['لَا أَدْرِي', 'I don’t know']),
];
export const verdictChoices = [
  line(['فَرَجٌ', 'Faraj']),
  line(['خَالِدٌ', 'Khalid']),
  line(['هَالَةُ', 'Hala']),
  line(['بَسْمَةُ', 'Basma']),
];
export const witness = tellNights({
  id: WITNESS,
  teller: 'Luay',
  world: 'WITNESS',
  parts: [desk, towers, crates, wheel, glimmer, verdict],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const row = duties[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const chart = number === 24 ? verdictChoices : headings;
    const answer = chart[+row[0] - 1],
      concern = line(row.slice(1)),
      response = line(row.slice(3));
    const connect = { answer, choices: mix(chart, night + ':duty'), hint: row[11] };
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
          'مَا الَّذِي جَاءَ فِي الصَّفْحَةِ الثَّانِيَةِ؟',
          'What appears in the second page?',
          ...row.slice(3, 7),
          row[11],
        ],
        5,
        'Read the record'
      ),
      traceLabel: 'Read the record again',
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
export function nextDeposition(file) {
  const cursor = file.statements ?? 0;
  if (cursor >= witnessLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = witness.slice(start, start + 4);
  const book = mix(group, WITNESS + ':deposition:' + start)[cursor % 4];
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
export function fileTestimony(log, cursor, value) {
  const file = log.series?.[WITNESS],
    job = file && nextDeposition(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [WITNESS]: { ...file, statements: cursor + 1 } },
  };
}
