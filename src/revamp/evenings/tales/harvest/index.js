import { HARVEST, harvestLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { orderedRows, tellNights, line } from '../shortSerial.js';
import { nails } from './nails.js';
import { wheat } from './wheat.js';
import { shelves } from './shelves.js';
import { ribbon } from './ribbon.js';
import { packets } from './packets.js';
import { home } from './home.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { timeline } from './timeline.js';
import { labels } from './labels.js';
const pairs = orderedRows(timeline).map((r) => [line(r), line(r.slice(2))]);
const inferences = orderedRows(answers);
const before = { ar: 'قَبْلَ ذَلِكَ', en: 'Before that' },
  after = { ar: 'بَعْدَ ذَلِكَ', en: 'After that' };
const backward = mix(
  Array.from({ length: 24 }, (_, i) => i % 2 === 0),
  HARVEST + ':direction'
);
const earlier = { ar: 'مَاذَا حَدَثَ أَوَّلًا؟', en: 'What happened first?' };
const later = {
  ar: 'أَيُّ الْأَمْرَيْنِ حَدَثَ لَاحِقًا؟',
  en: 'Which of the two happened later?',
};
export const harvest = tellNights({
  id: HARVEST,
  teller: 'Samah',
  world: 'HARVEST',
  parts: [nails, wheat, shelves, ribbon, packets, home],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const order = backward[i] ? 1 : 0;
    const start = pairs[i][order],
      end = pairs[i][1 - order],
      answer = order ? before : after;
    const phrase = {
      ar: start.ar + '. ' + answer.ar + ' ' + end.ar + '.',
      en: start.en + '. ' + answer.en + ' · ' + end.en + '.',
    };
    const connect = {
      choices: [before, after],
      answer,
      hint: order
        ? 'The second event on the card had already happened.'
        : 'The second event on the card came later.',
    };
    const tasks = mix([0, 1], night + ':question').map((k, j) => ({
      ...(k ? later : earlier),
      task: 'Put the events back in order',
      page: 1,
      source: { night: number, line: phrase },
      choices: mix(pairs[i], night + ':order:' + j),
      answer: pairs[i][k].ar,
      hint: k
        ? 'Which action follows the other in time?'
        : 'Look at the linking words, even when the later event is printed first.',
    }));
    const conclusion = {
      ...reply(inferences[i], 8, 'What did you notice?'),
      traceLabel: 'Read the incident again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };

    return { start, end, phrase, connect, tasks: [...tasks, conclusion] };
  },
});
harvest[23].questions[8].evidence.unshift({
  citation: 'Night 4 · Page 2',
  line: harvest[3].pages[1],
});
export const slips = orderedRows(labels).map((r, i) => ({
  year: i + 1,
  book: harvest[i * 3 + 3],
  lost: line(r),
  kept: line(r.slice(2)),
  name: line(r.slice(4)),
  other: line(r.slice(6)),
  note: line(r.slice(8)),
}));
const prompts = [
  { ar: 'مَاذَا فَقَدْنَا؟', en: 'What did we lose?' },
  { ar: 'مَاذَا بَقِيَ لَنَا؟', en: 'What did we keep?' },
  { ar: 'أَيُّ اِسْمٍ كَتَبْنَا؟', en: 'Whose name did we write?' },
];
export function nextTag(file) {
  const cursor = file.hung ?? 0;
  if (cursor >= harvestLimit(file)) return null;
  const folded = cursor >= 14,
    turn = folded ? 2 : cursor % 2;
  const i = folded ? cursor - 14 : Math.floor(cursor / 2);
  const slip = slips[i],
    source = folded ? harvest[22] : slip.book;
  const { book, lost, kept, name, other, note } = slip;
  const pool = folded
    ? [name, slips[(i + 1) % 7].name, slips[(i + 4) % 7].name]
    : [lost, kept, other];
  const answer = [lost, kept, name][turn];
  const hint = folded
    ? 'Check the order of the names in night 23.'
    : 'Read the year’s closing pages. The slip lists the loss first and what remained second.';
  return {
    cursor,
    year: slip.year,
    book,
    source,
    turn,
    slip,
    clue: folded ? note : null,
    question: prompts[turn],
    choices: mix(pool, HARVEST + ':tag:' + cursor),
    answer,
    hint,
  };
}
export function hang(log, cursor, answer) {
  const file = log.series?.[HARVEST],
    job = file && nextTag(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== answer) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [HARVEST]: { ...file, hung: cursor + 1 } },
  };
}
