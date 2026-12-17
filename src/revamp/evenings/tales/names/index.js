import { NAMES, namesLimit } from '../../serialLog.js';
import { mix, canonical } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { empty } from './empty.js';
import { pour } from './pour.js';
import { slips } from './slips.js';
import { keys } from './keys.js';
import { basin } from './basin.js';
import { register } from './register.js';
import { cards } from './cards.js';
import { letters } from './letters.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
const inferences = orderedRows(answers);
export const signs = letters.split('\n').map((row) => {
  const [n, ar, en] = row.split('|');
  return { glyph: String.fromCodePoint(+n), ar, en };
});
const bare = (text) =>
  canonical(text, false).replace(/[\u0623\u0625]/gu, String.fromCodePoint(1575));
const shape = (glyph) => signs.find((s) => s.glyph === glyph);
export const slipsInOrder = orderedRows(cards).map((r) => {
  const name = line(r),
    clue = line(r.slice(2)),
    written = bare(name.ar);
  return { name, clue, first: shape(written[0]), last: shape(written.at(-1)) };
});
function letterQuestion(card, night, number, last) {
  const edge = last ? card.last : card.first;
  const where = signs.indexOf(edge);
  const choices = mix(
    [edge, signs[(where + 1) % signs.length], signs[(where + signs.length - 1) % signs.length]],
    night + ':' + last
  );
  return {
    page: 1,
    task: last ? 'End of a name' : 'Beginning of a name',
    ar:
      card.name.ar +
      ' · ' +
      (last ? 'مَا آخِرُ حَرْفٍ فِي هَذَا الِاسْمِ؟' : 'مَا أَوَّلُ حَرْفٍ فِي هَذَا الِاسْمِ؟'),
    en:
      card.name.en +
      ' · ' +
      (last
        ? 'Name the last letter.'
        : 'Name the first letter. Count an initial hamza on alif as alif here.'),
    choices,
    answer: edge.ar,
    hint: (last ? 'Read the left end. ' : 'Start at the right. ') + edge.glyph + ' · ' + edge.en,
    source: { night: number, line: card.name },
  };
}
export const names = tellNights({
  id: NAMES,
  teller: 'Nahla',
  world: 'NAMES',
  parts: [empty, pour, slips, keys, basin, register],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const card = slipsInOrder[i],
      answer = card.name;
    const third = slipsInOrder[(i + 21) % 24].name;
    const choices = mix([answer, slipsInOrder[(i + 1) % 24].name, third], night + ':copy');
    const connect = {
      answer,
      choices,
      hint:
        'Copy ' +
        answer.en +
        ' from page two. Take the name on its own. Its final vowel may change.',
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the visit again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return {
      card,
      connect,
      tasks: [
        letterQuestion(card, night, number, false),
        letterQuestion(card, night, number, true),
        conclusion,
      ],
    };
  },
});
// Build from solved initials and keep the join between nights where a
// word straddles two stops. The vowels are added to a complete word only.
export const phrase = [
  { ar: 'اِسْمِي', en: 'My name' },
  { ar: 'تَحْتَ', en: 'is under' },
  { ar: 'مَقْعَدِ', en: 'the seat' },
  { ar: 'الضَّيْفِ', en: 'of the guest' },
  { ar: 'عِنْدَ', en: 'by' },
  { ar: 'الْبَابِ', en: 'the door' },
];
export function messageAt(count) {
  const initial = slipsInOrder
    .slice(0, count)
    .map((c) => c.first.glyph)
    .join('');
  let from = 0;
  const complete = [];
  for (const part of phrase) {
    const expected = bare(part.ar);
    if (!initial.startsWith(expected, from)) break;
    from += expected.length;
    complete.push(part);
  }
  return {
    ar: complete.map((c) => c.ar).join(' '),
    en: complete.map((c) => c.en).join(' '),
    pending: initial.slice(from),
  };
}
export function nextName(file) {
  const cursor = file.initials ?? 0;
  if (cursor >= namesLimit(file)) return null;
  const book = names[cursor],
    start = cursor - (cursor % 4);
  return {
    cursor,
    book,
    answer: book.card.name,
    choices: mix(
      names.slice(start, start + 4).map((b) => b.card.name),
      NAMES + ':line:' + cursor
    ),
    hint: 'Look back at night ' + book.number + ' and find the name on page two.',
  };
}
export function setName(log, cursor, value) {
  const file = log.series?.[NAMES],
    job = file && nextName(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [NAMES]: { ...file, initials: cursor + 1 } },
  };
}
