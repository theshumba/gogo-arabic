import { MILL, millLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { orderedRows, tellNights, line } from '../shortSerial.js';
import { paddle } from './paddle.js';
import { flour } from './flour.js';
import { pegs } from './pegs.js';
import { accounts } from './accounts.js';
import { orders } from './orders.js';
import { wheel } from './wheel.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { reasons } from './reasons.js';
const inferences = orderedRows(answers);
const numbers = [
  'وَاحِدٌ',
  'اِثْنَانِ',
  'ثَلَاثَةٌ',
  'أَرْبَعَةٌ',
  'خَمْسَةٌ',
  'سِتَّةٌ',
  'سَبْعَةٌ',
  'ثَمَانِيَةٌ',
  'تِسْعَةٌ',
  'عَشَرَةٌ',
  'أَحَدَ عَشَرَ',
  'اِثْنَا عَشَرَ',
].map((ar, i) => ({ ar, en: String(i + 1) }));
const clock = (n) => numbers[(n + 11) % 12];
const moves = [
  'مَوْضِعًا وَاحِدًا',
  'مَوْضِعَيْنِ',
  'ثَلَاثَةَ مَوَاضِعَ',
  'أَرْبَعَةَ مَوَاضِعَ',
  'خَمْسَةَ مَوَاضِعَ',
];
const directions = [
  { ar: 'إِلَى الْأَمَامِ', en: 'Forward' },
  { ar: 'إِلَى الْخَلْفِ', en: 'Back' },
];
// The two dials pair the same 12 start positions with different moves.
export const turns = [
  1, 1, 2, 1, 2, 3, -1, 2, -2, 3, -3, 1, 4, -4, -2, 5, -1, -5, 3, 3, -2, 4, -4, -1,
];
export const starts = [
  12, 2, 11, 6, 9, 10, 5, 3, 1, 4, 7, 8, 11, 6, 9, 10, 2, 4, 1, 7, 8, 5, 12, 3,
];
export const mill = tellNights({
  id: MILL,
  teller: 'Marwan',
  world: 'MILL',
  parts: [paddle, flour, pegs, accounts, orders, wheel],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const step = turns[i],
      from = starts[i],
      to = from + step,
      amount = Math.abs(step);
    const direction = directions[step > 0 ? 0 : 1];
    const start = clock(from),
      answer = clock(to);
    const prompt = {
      ar: 'حَرِّكِ الْوَتَدَ ' + moves[amount - 1] + ' ' + direction.ar + '.',
      en:
        'Move the peg ' +
        amount +
        (amount === 1 ? ' place ' : ' places ') +
        direction.en.toLowerCase() +
        '.',
    };
    const clue = {
      ar: 'رَقْمُ الْبِدَايَةِ: ' + start.ar + '. ' + prompt.ar,
      en: 'Starting number: ' + start.en + '. ' + prompt.en,
    };
    const pool = [answer, clock(from - step), clock(from), clock(to + Math.sign(step))];
    const connect = {
      choices: mix(pool, night + ':wheel'),
      answer,
      hint:
        'Start at ' +
        from +
        '. Count ' +
        Array.from({ length: amount }, (_, j) => clock(from + Math.sign(step) * (j + 1)).en).join(
          ', '
        ) +
        '.',
    };
    const first = {
      page: 1,
      task: 'Read the instruction',
      ar: 'مَا رَقْمُ الْبِدَايَةِ؟',
      en: 'What was the starting number?',
      source: { night: number, line: clue },
      choices: mix(pool, night + ':start'),
      answer: start.ar,
      hint: 'Read the number before the command.',
    };
    const second = {
      page: 1,
      task: 'Repeat the move',
      ar: 'إِلَى أَيْنَ تَحَرَّكَ الْوَتَدُ؟',
      en: 'Which way did the peg go?',
      source: { night: number, line: clue },
      choices: mix(directions, night + ':move'),
      answer: direction.ar,
      hint: 'Forward increases the number until twelve. Back decreases it until one.',
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'What did you notice?'),
      traceLabel: 'Read the account again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return { start, prompt, clue, connect, tasks: [first, second, conclusion] };
  },
});
export const reports = orderedRows(reasons).map((r, i) => ({
  name: line(r),
  seen: line(r.slice(2)),
  guess: line(r.slice(4)),
  fact: line(r.slice(6)),
  early: [4, 5, 7, 12, 13, 23][i],
  late: [11, 15, 14, 15, 21, 24][i],
}));
export function nextReport(file) {
  const cursor = file.heard ?? 0;
  if (cursor >= millLimit(file)) return null;
  const i = cursor % 6,
    report = reports[i],
    late = cursor >= 6;
  const { seen, guess, fact } = report;
  const book = mill[(late ? report.late : report.early) - 1];
  return {
    cursor,
    i,
    book,
    late,
    report,
    answer: late ? fact : seen,
    choices: mix(
      late ? [fact, reports[(i + 1) % 6].fact, reports[(i + 4) % 6].fact] : [seen, guess],
      MILL + ':report:' + cursor
    ),
    hint: late
      ? 'Read night ' + report.late + ' for the evidence that settles this theory.'
      : 'Choose the event the witness could see or hear. Leave out the explanation.',
  };
}
export function record(log, cursor, answer) {
  const file = log.series?.[MILL],
    job = file && nextReport(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== answer) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [MILL]: { ...file, heard: cursor + 1 } },
  };
}
