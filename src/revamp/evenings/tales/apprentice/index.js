import { APPRENTICE, apprenticeLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { bench } from './bench.js';
import { dots } from './dots.js';
import { pan } from './pan.js';
import { lineup } from './lineup.js';
import { bundles } from './bundles.js';
import { year } from './year.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { requests } from './requests.js';
const visits = orderedRows(requests),
  inference = orderedRows(answers);
const language = [
  { ar: 'أُرِيدُ', en: 'I want' },
  { ar: 'لَا أُرِيدُ', en: 'I don’t want' },
];
const say = (object, negative = 0) => ({
  ar: language[negative].ar + ' ' + object.ar + '.',
  en: language[negative].en + ' ' + object.en + '.',
});
export const apprentice = tellNights({
  id: APPRENTICE,
  teller: 'Anwar',
  world: 'APPRENTICE',
  parts: [bench, dots, pan, lineup, bundles, year],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = visits[i],
      early = line(row),
      late = line(row.slice(2));
    const positive = line(row.slice(4)),
      negative = line(row.slice(6)),
      action = line(row.slice(8));
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const asks = mix([true, false], night + ':ask')[0];
    const connect = {
      answer: asks ? positive : negative,
      choices: mix([positive, negative], night + ':negation'),
      hint: 'Read to the end of the line. Look for lā before urīdu. It changes the meaning to “I don’t want”.',
    };
    const order = mix([true, false], night + ':order')[0];
    const first = {
      page: 0,
      task: 'Read in order',
      ...(order
        ? {
            ar: 'أَيُّ الْعِبَارَتَيْنِ قَرَأْتَ أَوَّلًا؟',
            en: 'Which phrase did you read first?',
          }
        : {
            ar: 'أَيُّ الْعِبَارَتَيْنِ قَرَأْتَ ثَانِيًا؟',
            en: 'Which phrase did you read second?',
          }),
      choices: mix([early, late], night + ':time'),
      answer: (order ? early : late).ar,
      hint: 'Find both phrases in the first paragraph. Follow the order on the page.',
      evidence: [evidence[0]],
    };
    const want = say(positive),
      decline = say(negative, 1);
    const second = {
      ar: 'مَا الْعِبَارَةُ الَّتِي تُوَافِقُ الْكَلَامَ؟',
      en: 'Which statement agrees with the speaker?',
      page: 1,
      task: 'Read the whole request',
      choices: mix(asks ? [decline, say(negative)] : [want, say(positive, 1)], night + ':listen'),
      answer: (asks ? decline : want).ar,
      hint: connect.hint,
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Read the visit again',
      evidence,
    };
    return {
      early,
      late,
      want,
      decline,
      action,
      asks,
      connect,
      tasks: [first, second, conclusion],
    };
  },
});
export function nextListener(file) {
  const cursor = file.gestures ?? 0;
  if (cursor >= apprenticeLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = apprentice.slice(start, start + 4);
  const book = mix(group, APPRENTICE + ':visits:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.action),
    book.id + ':gesture'
  );
  return {
    cursor,
    book,
    answer: book.action,
    words: book.want,
    choices,
    hint: 'Find the action that would help. Some people want a place to sit, some need room to speak.',
  };
}
export function helpVisitor(log, cursor, value) {
  const file = log.series?.[APPRENTICE],
    job = file && nextListener(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [APPRENTICE]: { ...file, gestures: cursor + 1 } },
  };
}
