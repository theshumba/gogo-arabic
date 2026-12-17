import { HELM, helmLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { rail } from './rail.js';
import { hold } from './hold.js';
import { mast } from './mast.js';
import { cabin } from './cabin.js';
import { pilot } from './pilot.js';
import { port } from './port.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';

const duties = orderedRows(watch),
  inference = orderedRows(answers);
export const crew = [
  line(['صَفِيَّةُ، دَلِيلَةُ الْبَحْرِ', 'Safiya, navigator']),
  line(['سَعْدٌ، النَّجَّارُ', 'Saad, carpenter']),
  line(['نَهْلَةُ، الطَّبَّاخَةُ', 'Nahla, cook']),
  line(['نَدَى، خَيَّاطَةُ الْأَشْرِعَةِ', 'Nada, sailmaker']),
  line(['جَمِيلٌ، الْكَاتِبُ', 'Jamil, clerk']),
  line(['سَامِي، أَمِينُ الْمَخْزَنِ', 'Sami, storekeeper']),
];
export const helm = tellNights({
  id: HELM,
  teller: 'Captain Safiya',
  world: 'HELM',
  parts: [rail, hold, mast, cabin, pilot, port],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = duties[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const answer = crew[+row[0] - 1],
      concern = line(row.slice(1)),
      response = line(row.slice(3));
    const connect = { answer, choices: mix(crew, night + ':duty'), hint: row[11] };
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
          'مَاذَا اقْتَرَحَ صَاحِبُ هَذَا الرَّأْيِ؟',
          'What did the speaker propose?',
          ...row.slice(3, 7),
          row[11],
        ],
        5,
        'A way forward'
      ),
      traceLabel: 'Read the suggestion again',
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
export function nextMotion(file) {
  const cursor = file.motions ?? 0;
  if (cursor >= helmLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = helm.slice(start, start + 4);
  const book = mix(group, HELM + ':vote:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.response),
    book.id + ':suggestion'
  );
  return {
    cursor,
    book,
    answer: book.response,
    words: book.concern,
    choices,
    hint: 'Find the change this person asked for. Read the second page again for the proposal.',
  };
}
export function backMotion(log, cursor, value) {
  const file = log.series?.[HELM],
    job = file && nextMotion(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [HELM]: { ...file, motions: cursor + 1 } },
  };
}
