import { FLOWERS, flowersLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { box } from './box.js';
import { orchard } from './orchard.js';
import { petals } from './petals.js';
import { meadow } from './meadow.js';
import { wax } from './wax.js';
import { letter } from './letter.js';
import { threads } from './threads.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { beds } from './beds.js';
const words = orderedRows(threads);
const inferences = orderedRows(answers);
export const bridges = [
  { ar: 'الَّذِي', en: 'Who or which · masculine singular' },
  { ar: 'الَّتِي', en: 'Who or which · feminine singular' },
  { ar: 'اللَّذَانِ', en: 'Who or which · two masculine' },
  { ar: 'اللَّتَانِ', en: 'Who or which · two feminine' },
];
export const flowers = tellNights({
  id: FLOWERS,
  teller: 'Rafa',
  world: 'FLOWERS',
  parts: [box, orchard, petals, meadow, wax, letter],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const r = words[i],
      noun = line(r),
      kind = +r[2],
      relative = line(r.slice(3)),
      predicate = line(r.slice(5));
    const answer = bridges[kind];
    const sentence = (middle) => ({
      ar: [noun.ar, middle, relative.ar, predicate.ar].join(' ') + '.',
      en: [noun.en, relative.en, predicate.en].join(' ') + '.',
    });
    const joined = sentence(answer.ar);
    const plural = i === 9 || i === 21;
    const connect = {
      answer,
      choices: mix(bridges, night + ':join'),
      hint:
        noun.en +
        ' · ' +
        (plural
          ? 'A plural for things. Here it takes feminine singular agreement.'
          : answer.en.split(' · ')[1] + '. Match the noun at the start.'),
    };
    const source = { night: number, line: joined };
    const first = {
      page: 1,
      task: 'Find the link',
      ar: 'مَا الِاسْمُ الَّذِي تَصِفُهُ جُمْلَةُ الصِّلَةِ؟',
      en: 'Which noun does the relative clause describe?',
      source,
      choices: mix([noun, relative, predicate], night + ':noun'),
      answer: noun.ar,
      hint: 'Read up to ' + answer.ar + '.',
    };
    const second = {
      page: 1,
      task: 'Read without the link',
      ar: 'مَا خَبَرُ الْمُبْتَدَإِ؟',
      en: 'Which part tells us something about the subject once we leave the relative clause out?',
      source,
      choices: mix([predicate, relative], night + ':tail'),
      answer: predicate.ar,
      hint: 'Skip ' + answer.ar + ' ' + relative.ar + '. Read the words that follow.',
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the memory again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return {
      noun,
      relative,
      predicate,
      joined,
      frame: sentence('…'),
      connect,
      tasks: [first, second, conclusion],
    };
  },
});
export const labels = orderedRows(beds).map((r, i) => ({
  book: flowers[i],
  where: line(r),
  what: line(r.slice(2)),
}));
// No later label appears as a distractor until the player has finished all four readings.
export function nextBed(file) {
  const cursor = file.labelled ?? 0;
  if (cursor >= flowersLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const group = labels.slice(start, start + 4);
  const { book, where, what } = mix(group, FLOWERS + ':set:' + start)[cursor % 4];
  const back = cursor % 2 === 1;
  const answer = back ? where : what;
  return {
    cursor,
    book,
    back,
    answer,
    prompt: back ? what : where,
    choices: mix(
      group.map((item) => (back ? item.where : item.what)),
      FLOWERS + ':label:' + cursor
    ),
    hint: 'Look at night ' + book.number + ' · ' + book.title + '. Read the pages below.',
  };
}
export function markPlace(log, cursor, value) {
  const file = log.series?.[FLOWERS],
    job = file && nextBed(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [FLOWERS]: { ...file, labelled: cursor + 1 } },
  };
}
