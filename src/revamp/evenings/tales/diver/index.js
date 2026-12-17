import { DIVER, diverLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { shell } from './shell.js';
import { weights } from './weights.js';
import { rack } from './rack.js';
import { ink } from './ink.js';
import { beds } from './beds.js';
import { school } from './school.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
export const headings = [
  line(['صَعِدَ مَعِي', 'I brought it up']),
  line(['تَرَكْتُهُ فِي مَكَانِهِ', 'I left it where it was']),
  line(['رَدَدْتُهُ إِلَى صَاحِبِهِ', 'I gave it back to its owner']),
  line(['لَمْ أَرَهُ', 'I did not see it']),
];
export const diver = tellNights({
  id: DIVER,
  teller: 'Salwa',
  world: 'DIVER',
  parts: [shell, weights, rack, ink, beds, school],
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
        [
          'مَاذَا كَتَبَتْ سَلْوَى فِي دَفْتَرِهَا؟',
          'What did Salwa record?',
          ...row.slice(3, 7),
          row[11],
        ],
        5,
        'Record the find'
      ),
      traceLabel: 'Look in her notebook',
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
export function nextTide(file) {
  const cursor = file.soundings ?? 0;
  if (cursor >= diverLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = diver.slice(start, start + 4);
  const book = mix(group, DIVER + ':sounding:' + start)[cursor % 4];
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
export function markTide(log, cursor, value) {
  const file = log.series?.[DIVER],
    job = file && nextTide(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [DIVER]: { ...file, soundings: cursor + 1 } },
  };
}
