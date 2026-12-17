import { ISLAND, islandLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { stripes } from './stripes.js';
import { stalls } from './stalls.js';
import { shelves } from './shelves.js';
import { seats } from './seats.js';
import { counter } from './counter.js';
import { posts } from './posts.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
const claims = duties.map((row) => line(row.slice(1)));
export const island = tellNights({
  id: ISLAND,
  teller: 'Mays',
  world: 'ISLAND',
  parts: [stripes, stalls, shelves, seats, counter, posts],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = duties[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const offset = i - (i % 4),
      headings = claims.slice(offset, offset + 4);
    const answer = headings[+row[0] - 1],
      concern = claims[i],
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
          'مَا الَّذِي تَعْرِفُهُ مِنَ الصَّفْحَةِ الثَّانِيَةِ؟',
          'What do you learn on the second page?',
          ...row.slice(3, 7),
          row[11],
        ],
        5,
        'Check the claim'
      ),
      traceLabel: 'Read the description again',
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
export function nextTicket(file) {
  const cursor = file.claims ?? 0;
  if (cursor >= islandLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = island.slice(start, start + 4);
  const book = mix(group, ISLAND + ':property:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.response),
    book.id + ':record'
  );
  return {
    cursor,
    book,
    answer: book.response,
    words: book.concern,
    choices,
    hint: book.connect.hint,
  };
}
export function pinTicket(log, cursor, value) {
  const file = log.series?.[ISLAND],
    job = file && nextTicket(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [ISLAND]: { ...file, claims: cursor + 1 } },
  };
}
