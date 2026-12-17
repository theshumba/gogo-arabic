import { FENCE, fenceLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { neighbours } from './neighbours.js';
import { grain } from './grain.js';
import { washing } from './washing.js';
import { apples } from './apples.js';
import { cart } from './cart.js';
import { invitation } from './invitation.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { goods } from './goods.js';
import { verbs } from './verbs.js';
import { order } from './order.js';
const inferences = orderedRows(answers),
  objects = orderedRows(goods),
  hands = orderedRows(verbs);
export const owners = [
  { ar: 'خَلِيلٌ', en: 'Khalil' },
  { ar: 'مُنِيرٌ', en: 'Munir' },
];
const sides = [
  { ar: 'مِنَ الْغَرْبِ', en: 'From the west' },
  { ar: 'مِنَ الشَّرْقِ', en: 'From the east' },
];
// Each verb gets a turn in both the "I" and "you" forms. The first six
// transfer an item away from the subject. The other six bring it towards him.
const exchanges = [
  1, 5, -4, -3, 6, -2, -7, 10, 8, -12, -9, 11, -6, 3, -5, 9, 2, -11, 7, 12, -10, -8, 4, -1,
];
const say = (person, verb, item) => {
  const en = verb.en.includes('%') ? verb.en.replace('%', item.en) : verb.en + ' ' + item.en;
  return { ar: person.ar + ': ' + verb.ar + ' ' + item.ar + '.', en: person.en + ': ' + en + '.' };
};
export const fence = tellNights({
  id: FENCE,
  teller: 'Salih',
  world: 'FENCE',
  parts: [neighbours, grain, washing, apples, cart, invitation],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const verbIndex = Math.abs(exchanges[i]) - 1;
    const row = hands[verbIndex],
      forms = [line(row), line(row.slice(2))];
    const person = Number(exchanges[i] < 0),
      speakerIndex = (i + Math.floor(i / 4)) % 2;
    const subject = (person + speakerIndex) % 2,
      sourceIndex = verbIndex >= 6 ? 1 - subject : subject;
    const speaker = owners[speakerIndex],
      partner = owners[1 - speakerIndex],
      from = owners[sourceIndex],
      to = owners[1 - sourceIndex];
    const item = line(objects[i]),
      different = line(objects[i].slice(2));
    const intro = say(speaker, forms[person], item),
      answer = say(partner, forms[1 - person], item);
    const choices = forms.flatMap((f) => [
      say(partner, f, different),
      f === forms[person] ? say(partner, f, item) : answer,
    ]);
    const connect = {
      choices: mix(choices, night + ':voice'),
      answer,
      hint:
        'Keep ' +
        item.en +
        '. ' +
        speaker.en +
        ' says “' +
        (person ? 'you' : 'I') +
        '”. ' +
        partner.en +
        ' must say “' +
        (person ? 'I' : 'you') +
        '”.',
    };
    const source = { night: number, line: intro };
    const first = {
      page: 1,
      task: 'Before the exchange',
      ar: 'مِنْ أَيِّ جِهَةٍ جَاءَ الشَّيْءُ؟',
      en: 'Which side did the item come from?',
      source,
      choices: mix(sides, night + ':side'),
      answer: sides[sourceIndex].ar,
      hint: 'Khalil is in the west. Munir is in the east. Begin on the side that handed it over.',
    };
    const second = {
      page: 1,
      task: 'After the exchange',
      ar: 'عِنْدَ مَنْ صَارَ الشَّيْءُ؟',
      en: 'Who ended up with the item?',
      source: { night: number, line: answer },
      choices: mix(owners, night + ':receive'),
      answer: to.ar,
      hint: 'It went from ' + from.en + ' to his neighbour.',
    };
    const last = {
      ...reply(inferences[i], 8, 'Look back'),
      traceLabel: 'Read the pages again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return { intro, partner, from, to, item, connect, tasks: [first, second, last] };
  },
});
export const history = orderedRows(order).map((r, i) => ({ book: fence[i], event: line(r) }));
// A decade takes three turns. Fix the ends, then settle the middle pair.
export function nextNotch(file) {
  const cursor = file.bench ?? 0;
  if (cursor >= fenceLimit(file)) return null;
  const decade = Math.floor(cursor / 3),
    turn = cursor % 3;
  const batch = history.slice(4 * decade, 4 * decade + 4);
  const visible = batch.slice(turn ? 1 : 0, turn === 2 ? 3 : 4);
  const { book, event: answer } = batch[[0, 3, 1][turn]];
  return {
    cursor,
    decade,
    turn,
    batch,
    visible,
    book,
    answer,
    choices: mix(
      visible.map((row) => row.event),
      FENCE + ':bench:' + cursor
    ),
    hint: 'Read night ' + book.number + ' to find this memory. Check the year in the title.',
  };
}
export function arrange(log, cursor, value) {
  const file = log.series?.[FENCE],
    job = file && nextNotch(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [FENCE]: { ...file, bench: cursor + 1 } },
  };
}
