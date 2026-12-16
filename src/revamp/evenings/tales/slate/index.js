import { mix } from '../../../study/text.js';
import { SLATE } from '../../serialLog.js';
import { canopy } from './canopy.js';
import { vats } from './vats.js';
import { stairs } from './stairs.js';
import { oven } from './oven.js';
import { hall } from './hall.js';
import { shade } from './shade.js';
import { summaries } from './summaries.js';
import { visitors, reasoning, clues } from './customers.js';

const line = ([ar, en]) => ({ ar, en });
const rows = (table) =>
  table.split('\n').map((s, i) => {
    const [n, ...fields] = s.split('|');
    if (Number(n) !== i + 1) throw Error('A night is missing from the price book');
    return fields;
  });
const visitorsByNight = rows(visitors).map((cells) => {
  const strips = [2, 4, 6].map((index) => line(cells.slice(index)));
  const model = { ar: strips.map((c) => c.ar).join(' '), en: cells[11] };
  return { wish: line(cells), strips, model, other: line(cells.slice(8)), hint: cells[10] };
});
const notes = rows(reasoning).map(line);
const advice = rows(clues).map(line);
export const tags = [
  ['بِلَا ثَمَنٍ', 'No charge'],
  ['تَمْرَةٌ وَاحِدَةٌ', 'One date'],
  ['تَمْرَتَانِ', 'Two dates'],
  ['ثَلَاثُ تَمَرَاتٍ', 'Three dates'],
].map(line);
export const kinds = [
  ['سُؤَالٌ لِلنَّفْسِ', 'A question for yourself'],
  ['مَعْلُومَةٌ وَاحِدَةٌ', 'One fact'],
  ['مُقَارَنَةٌ', 'A comparison'],
  ['تَجْرِبَةٌ', 'A test'],
].map(line);
export const booths = [
  'The striped shade',
  'The dyers above the market',
  'The wind stair',
  'The bakery in the west alley',
  'The records hall',
  'The new classroom',
];
const mixed = (choices, id, salt) => mix(choices, id + ':' + salt);
function night(text, i) {
  const [header, start, setup, sold, end, ...rows] = text.split('\n').map((s) => s.split('|'));
  const [n, title, price] = header,
    number = Number(n),
    tag = Number(price),
    id = SLATE + ':' + n;
  if (number !== i + 1 || rows.length !== 7 || !tags[tag] || !visitorsByNight[i] || !notes[i])
    throw Error('Incomplete night ' + n);
  const pages = [
    line(start),
    { ar: setup[0] + ' «' + sold[0] + '»', en: setup[1] + ' “' + sold[1] + '”' },
    line(end),
  ];
  const why = notes[i],
    sale = line(sold),
    visitor = visitorsByNight[i];
  const ask = (task, page, phrase, correct, answers, hint) => ({
    ...phrase,
    page,
    task,
    hint,
    answer: correct.ar,
    choices: mixed(answers, id, phrase.ar),
  });
  const oral = rows.slice(0, 5).map(([ar, en, answer, right, no, wrong, hint], j) => {
    const correct = { ar: answer, en: right };
    return ask(
      j > 2 ? 'After the answer' : 'What happened?',
      [0, 0, 1, 2, 2][j],
      { ar, en },
      correct,
      [correct, { ar: no, en: wrong }],
      hint
    );
  });
  const questions = [
    ...oral.slice(0, 3),
    ask(
      'The original words',
      1,
      line(['أَيُّ سُؤَالٍ سَمِعْتَ فِي الْحِكَايَةِ؟', 'Which question came up in the story?']),
      sale,
      [sale, line(sold.slice(2))],
      'Check the question at the end of the second page.'
    ),
    ask(
      'The price',
      2,
      line(['مَا ثَمَنُ هَذَا السُّؤَالِ؟', 'What was the price of this question?']),
      tags[tag],
      tags,
      'Read the first line of the third page.'
    ),
    {
      ...ask(
        'The reason',
        1,
        line(['مَا نَوْعُ هَذَا السُّؤَالِ؟', 'What sort of question is this?']),
        kinds[tag],
        kinds,
        'Check the explanation below the shaykh’s words.'
      ),
      traceLabel: 'Why this price',
      evidence: [{ citation: 'How the price works', line: why }],
    },
    ...oral.slice(3),
    {
      ...ask(
        'Choose a question for this visitor',
        1,
        visitor.wish,
        visitor.model,
        [visitor.model, visitor.other],
        visitor.hint
      ),
      traceLabel: 'Advice from the stall',
      evidence: [{ citation: 'A clue for this visitor', line: advice[i] }],
    },
  ];
  const keepsakes = rows.slice(5).map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
  return {
    id,
    number,
    title,
    tag,
    sale,
    why,
    visitor,
    world: 'SLATE',
    teller: 'Shaykh Tariq',
    listener: 'Shaykh Tariq',
    pages,
    questions,
    keepsakes,
  };
}
export const slate = [canopy, vats, stairs, oven, hall, shade]
  .flatMap((s) => s.trim().split('\n\n'))
  .map(night);
for (const section of summaries.trim().split('\n\n')) {
  const [n, ...text] = section.split('\n');
  slate[Number(n) - 1].recap = text.map((row) => {
    const [refs, ar, en] = row.split('|');
    const evidence = refs.split(' ').map((ref) => {
      const [number, page] = ref.split('.').map(Number),
        b = slate[number - 1];
      return {
        citation: 'Night ' + number + ' · ' + b.title + ' · Page ' + page,
        line: b.pages[page - 1],
      };
    });
    return { ar, en, evidence };
  });
}
