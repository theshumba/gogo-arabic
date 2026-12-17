import { PROMISE, promiseLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { model } from './model.js';
import { knots } from './knots.js';
import { paper } from './paper.js';
import { shadows } from './shadows.js';
import { stones } from './stones.js';
import { span } from './span.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { calls } from './calls.js';
const pairs = orderedRows(calls),
  inference = orderedRows(answers);
const people = {
  N: ['نَادِرٌ', 'Nadir', 'نَادِرًا'],
  Y: ['يَاسِرٌ', 'Yasir', 'يَاسِرًا'],
  S: ['سَمَرُ', 'Samar', 'سَمَرَ'],
  H: ['هِنْدٌ', 'Hind', 'هِنْدًا'],
  T: ['نَوَالُ', 'Nawal', 'نَوَالَ'],
  L: ['لَيْلَى', 'Layla', 'لَيْلَى'],
  M: ['لَامِيَةُ', 'Lamia', 'لَامِيَةَ'],
};
function trace(a, b) {
  const [ar, en] = people[a],
    [, name, object] = people[b];
  return {
    ar: (a === 'N' || a === 'Y' ? 'وَعَدَ' : 'وَعَدَتْ') + ' ' + ar + ' ' + object,
    en: en + ' promised ' + name,
  };
}
export const promise = tellNights({
  id: PROMISE,
  teller: 'Imad',
  world: 'PROMISE',
  parts: [model, knots, paper, shadows, stones, span],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = pairs[i],
      [a, b] = row,
      pledge = trace(a, b),
      reverse = trace(b, a),
      words = line(row.slice(6));
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const giver = line(people[a]),
      recipient = line(people[b]);
    const connect = {
      answer: giver,
      choices: mix([giver, recipient], night + ':who'),
      hint: 'Find the phrase beginning with waʿada or waʿadat. In each of these reports the first name makes the promise. The second receives it.',
    };
    const first = {
      ...reply(
        [
          'أَيُّ عِبَارَةٍ وَرَدَتْ فِي الصَّفْحَةِ الْأُولَى؟',
          'Which phrase appeared on the first page?',
          ...row.slice(2, 6),
          'Read the first page for the exact words.',
        ],
        2,
        'The scene'
      ),
      evidence: [evidence[0]],
    };
    const second = {
      page: 1,
      task: 'A promise recalled',
      ar: 'مَنْ وَعَدَ مَنْ؟',
      en: 'Who promised whom?',
      choices: mix([pledge, reverse], night + ':whom'),
      answer: pledge.ar,
      hint: connect.hint,
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Look for evidence',
      evidence,
    };
    return {
      giver,
      recipient,
      words,
      pledge,
      reverse,
      connect,
      tasks: [first, second, conclusion],
    };
  },
});
export function nextPledge(file) {
  const cursor = file.bridges ?? 0;
  if (cursor >= promiseLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = promise.slice(start, start + 4);
  const book = mix(group, PROMISE + ':pages:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.pledge),
    book.id + ':letter'
  );
  return {
    cursor,
    book,
    answer: book.pledge,
    words: book.words,
    choices,
    hint: 'Which two people were linked by those words? The person making the promise comes first in these reports.',
  };
}
export function keepWord(log, cursor, value) {
  const file = log.series?.[PROMISE],
    job = file && nextPledge(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [PROMISE]: { ...file, bridges: cursor + 1 } },
  };
}
