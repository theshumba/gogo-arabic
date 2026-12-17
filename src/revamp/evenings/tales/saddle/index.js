import { SADDLE, saddleLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { gate } from './gate.js';
import { dye } from './dye.js';
import { weave } from './weave.js';
import { ridge } from './ridge.js';
import { cart } from './cart.js';
import { tall } from './tall.js';
import { colors } from './colors.js';
import { forms } from './forms.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { reports } from './reports.js';
const inferences = orderedRows(answers),
  practice = orderedRows(colors),
  accounts = orderedRows(reports);
export const shades = orderedRows(forms).map((row) => [0, 2, 4, 6].map((j) => line(row.slice(j))));
const categories = ['masculine singular', 'feminine singular', 'masculine dual', 'feminine dual'];
const prompt = (noun, form) =>
  noun.en +
  ' · ' +
  (noun.en.startsWith('Two ') || /^(A |An )/.test(noun.en)
    ? categories[form]
    : 'plural of things, so use feminine singular');
const phrase = (noun, colour) => ({
  ar: noun.ar + ' ' + colour.ar,
  en: noun.en.replace(/^(An? |Two )?(.+)$/u, (_, amount, word) => {
    const adjective = colour.en.toLowerCase();
    return (
      (amount ? (amount === 'An ' ? 'A ' : amount) + adjective : colour.en) +
      ' ' +
      word.toLowerCase()
    );
  }),
});
export const verdicts = [
  { ar: 'يُخَالِفُ الْخَبَرَ.', en: 'Contradicted by the account.' },
  { ar: 'يُوَافِقُ الْخَبَرَ.', en: 'Supported by the account.' },
  { ar: 'لَا نَعْرِفُ مِنَ الْخَبَرِ.', en: 'The account does not tell us.' },
];
export const saddle = tellNights({
  id: SADDLE,
  teller: 'Rafi',
  world: 'SADDLE',
  parts: [gate, dye, weave, ridge, cart, tall],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const r = practice[i],
      noun = line(r),
      next = line(r.slice(4)),
      shade = shades[+r[3]];
    const form = +r[2],
      changed = +r[6],
      answer = shade[form];
    const joined = phrase(noun, answer),
      switched = phrase(next, shade[changed]);
    const connect = {
      answer,
      choices: mix(shade, night + ':colour'),
      hint: prompt(noun, form) + '.',
    };
    const first = {
      page: 1,
      task: 'Match the noun',
      ar: 'أَيُّ الِاسْمَيْنِ تُنَاسِبُهُ هَذِهِ الصِّفَةُ: «' + answer.ar + '»؟',
      en: 'Which noun takes this form of “' + answer.en.toLowerCase() + '”?',
      source: { night: number, line: joined },
      choices: mix([noun, next], night + ':noun'),
      answer: noun.ar,
      hint: connect.hint,
    };
    const second = {
      page: 1,
      task: 'Change the noun',
      ar: 'مَا الصِّفَةُ الْمُنَاسِبَةُ لِهَذَا الِاسْمِ: «' + next.ar + '»؟',
      en: 'Now describe “' + next.en + '” using the same colour.',
      source: { night: number, line: joined },
      choices: mix(shade, night + ':new'),
      answer: shade[changed].ar,
      hint: prompt(next, changed) + '.',
    };
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the account again',
      evidence,
    };
    const [kind, refs, ar, en, reason] = accounts[i];
    const report = {
      line: { ar, en },
      reason,
      answer: verdicts[+kind],
      evidence: refs.split(' ').map((n) => evidence[n - 1]),
    };
    return { noun, next, joined, switched, connect, report, tasks: [first, second, conclusion] };
  },
});
// Compare the two independent sightings against the earlier page.
saddle[2].questions[8].evidence.unshift({ citation: 'Night 2 · Page 2', line: saddle[1].pages[1] });
export function nextSighting(file) {
  const cursor = file.testimony ?? 0;
  if (cursor >= saddleLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const book = mix(saddle.slice(start, start + 4), SADDLE + ':batch:' + start)[cursor % 4];
  return {
    ...book.report,
    cursor,
    book,
    choices: mix(verdicts, SADDLE + ':source:' + cursor),
    hint: 'Use just the passage above. ' + book.report.reason,
  };
}
export function recordReport(log, cursor, value) {
  const file = log.series?.[SADDLE],
    job = file && nextSighting(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [SADDLE]: { ...file, testimony: cursor + 1 } },
  };
}
