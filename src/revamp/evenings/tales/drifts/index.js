import { DRIFTS, driftsLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { tray } from './tray.js';
import { steps } from './steps.js';
import { bridge } from './bridge.js';
import { pillars } from './pillars.js';
import { spring } from './spring.js';
import { tomorrow } from './tomorrow.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { marks } from './marks.js';
const inferences = orderedRows(answers),
  drawings = orderedRows(marks);
export const placeWords = [
  { ar: 'الْعَلَامَةُ الْأُولَى', en: 'The first mark' },
  { ar: 'الْعَلَامَةُ الثَّانِيَةُ', en: 'The second mark' },
  { ar: 'الْعَلَامَةُ الثَّالِثَةُ', en: 'The third mark' },
];
const ask = [
  { ar: 'مَا الْعَلَامَةُ الْأُولَى؟', en: 'What came first?' },
  { ar: 'مَا الْعَلَامَةُ الْوُسْطَى؟', en: 'What was in the middle?' },
  { ar: 'مَا الْعَلَامَةُ الْأَخِيرَةُ؟', en: 'What came last?' },
];
const gap = { ar: '…', en: '…' };
const route = (words) => ({
  ar: words.map((w) => w.ar).join(' ثُمَّ '),
  en: words.map((w) => w.en).join(' · '),
});
export const drifts = tellNights({
  id: DRIFTS,
  teller: 'Mahdi',
  world: 'DRIFTS',
  parts: [tray, steps, bridge, pillars, spring, tomorrow],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = drawings[i],
      at = +row[0],
      marks = [1, 3, 5].map((k) => line(row.slice(k)));
    const original = route(marks),
      blown = route(marks.map((m, j) => (j === at ? gap : m)));
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const connect = { answer: marks[at], choices: mix(marks, night + ':fill'), hint: row[7] };
    const previous = (at + 1 + (i % 2)) % 3;
    const first = {
      page: 0,
      task: 'On the sand',
      ...ask[previous],
      choices: mix(marks, night + ':before'),
      answer: marks[previous].ar,
      hint: 'Find the three words linked by ثُمَّ on page one.',
      evidence: [evidence[0]],
    };
    const second = {
      page: 1,
      task: 'When the wind rose',
      ar: 'أَيُّ عَلَامَةٍ مَحَتْهَا الرِّيحُ؟',
      en: 'Which mark did the wind wipe away?',
      choices: mix(placeWords, night + ':after'),
      answer: placeWords[at].ar,
      hint: 'Count from the start of the drawing. ' + row[7],
      evidence: evidence.slice(0, 2),
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the account again',
      evidence,
    };
    return { at, marks, original, blown, connect, tasks: [first, second, conclusion] };
  },
});
// Every exercise at the table uses all three original marks. To make a
// return journey, reverse the order once. Every near miss is one swap away.
export const instructions = [
  {
    ar: 'اِبْدَأْ مِنَ الْأَوَّلِ، ثُمَّ اِمْضِ إِلَى الْآخِرِ.',
    en: 'Start at the first and go to the last.',
  },
  {
    ar: 'اِبْدَأْ مِنَ الْآخِرِ، ثُمَّ اِرْجِعْ إِلَى الْأَوَّلِ.',
    en: 'Start at the last and go back to the first.',
  },
];
export function nextTrail(file) {
  const cursor = file.routes ?? 0;
  if (cursor >= driftsLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const book = mix(drifts.slice(start, start + 4), DRIFTS + ':batch:' + start)[cursor % 4];
  const back = mix([false, true, false, true], DRIFTS + ':order:' + start)[cursor % 4];
  const [a, b, c] = back ? book.marks.slice().reverse() : book.marks;
  const answer = route([a, b, c]),
    choices = mix(
      [answer, route([a, c, b]), route([c, b, a]), route([b, a, c])],
      DRIFTS + ':order:' + cursor
    );
  return {
    cursor,
    book,
    back,
    answer,
    choices,
    prompt: instructions[Number(back)],
    hint: back
      ? 'The last word now comes first. Leave the middle word in place.'
      : 'Follow the order on the first page. Look for ثُمَّ between the marks.',
  };
}
export function traceTrail(log, cursor, value) {
  const file = log.series?.[DRIFTS],
    job = file && nextTrail(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [DRIFTS]: { ...file, routes: cursor + 1 } },
  };
}
