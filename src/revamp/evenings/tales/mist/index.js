import { MIST, mistLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { ridge } from './ridge.js';
import { market } from './market.js';
import { lookout } from './lookout.js';
import { spool } from './spool.js';
import { flags } from './flags.js';
import { centre } from './centre.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { post } from './post.js';
const mail = orderedRows(post),
  inference = orderedRows(answers);
const neighbours = {
  Z: line(['زَيْنَبُ', 'Zaynab']),
  S: line(['سَعِيدٌ', 'Said']),
  N: line(['نَاصِرٌ', 'Nasir']),
  A: line(['عَادِلَةُ', 'Adila']),
  K: line(['صَاحِبُ الْمَرْصَدِ', 'The lookout keeper']),
  B: line(['خَبَّازُ الْقِمَّةِ', 'The summit baker']),
  F: line(['بَائِعَةُ الدَّقِيقِ', 'The flour seller']),
  T: line(['الْخَيَّاطَةُ', 'The seamstress']),
  M: line(['أُمُّ الْخَيَّاطَةِ', 'The seamstress’s mother']),
  H: line(['أُمُّ الْخَبَّازِ', 'The baker’s mother']),
  W: line(['الشَّيْخُ عِنْدَ الْعَجَلَةِ', 'The old man at the wheel']),
};
export const positions = [
  line(['تَحْتَ', 'under']),
  line(['فَوْقَ', 'above']),
  line(['أَمَامَ', 'in front of']),
  line(['خَلْفَ', 'behind']),
];
// Only this small set of definite singular nouns, all regular and written
// with the final u. After a word of place each takes i. Keep the originals
// intact for reversing the relation and for the listener’s questions.
function relation(a, position, b) {
  const tail = b.ar.replace(/ُ$/u, 'ِ');
  const ar = position.ar + ' ' + tail;
  const en = position.en + ' the ' + b.en;
  return {
    part: { ar, en },
    statement: { ar: a.ar + ' ' + ar + '.', en: 'The ' + a.en + ' is ' + en + '.' },
    blank: { ar: a.ar + ' … ' + tail + '.', en: 'The ' + a.en + ' is … the ' + b.en + '.' },
  };
}
const where = (n) => ({ ar: 'أَيْنَ ' + n.ar + '؟', en: 'Where is the ' + n.en + '?' });
export const mist = tellNights({
  id: MIST,
  teller: 'Adila',
  world: 'MIST',
  parts: [ridge, market, lookout, spool, flags, centre],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = mail[i],
      a = line(row),
      b = line(row.slice(3));
    const at = +row[2],
      opposite = at ^ 1;
    const written = relation(a, positions[at], b);
    const reverse = relation(b, positions[opposite], a);
    const note = { address: neighbours[row[5]], words: line(row.slice(6)), hint: row[8] };
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const connect = {
      answer: positions[opposite],
      choices: mix(positions, night + ':change'),
      hint: 'Swap the objects and change the direction. Above goes with under. In front goes with behind.',
    };
    const first = {
      page: 0,
      task: 'The original view',
      ...where(a),
      choices: mix(
        positions.map((p) => relation(a, p, b).part),
        night + ':where'
      ),
      answer: written.part.ar,
      hint: 'Find ' + a.ar + ' on page one. Read the word immediately after it.',
      evidence: [evidence[0]],
    };
    const second = {
      page: 1,
      task: 'The other way round',
      ...where(b),
      choices: mix(
        positions.map((p) => relation(b, p, a).part),
        night + ':inverse'
      ),
      answer: reverse.part.ar,
      hint: connect.hint,
      evidence: [{ citation: 'The same view', line: written.statement }],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Read the letters again',
      evidence,
    };
    return { written, reverse, note, connect, tasks: [first, second, conclusion] };
  },
});
export function nextMountainPost(file) {
  const cursor = file.mail ?? 0;
  if (cursor >= mistLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const book = mix(mist.slice(start, start + 4), MIST + ':bag:' + start)[cursor % 4];
  const { address: answer, hint, words } = book.note;
  // Keep at least one other recipient from the same part of the story.
  const nearby = mist.slice(start, start + 4).map((b) => b.note.address);
  const pool = mix(Object.values(neighbours), book.id + ':other');
  const others = [...new Set([...nearby, ...pool])].filter((a) => a !== answer);
  const choices = mix([answer, ...others.slice(0, 3)], book.id + ':post');
  return { cursor, book, words, answer, choices, hint };
}
export function deliverLetter(log, cursor, value) {
  const file = log.series?.[MIST],
    job = file && nextMountainPost(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [MIST]: { ...file, mail: cursor + 1 } },
  };
}
