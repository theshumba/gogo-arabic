import { mix } from '../../../study/text.js';
import { DOORS } from '../../serialLog.js';
import { roomAt } from './house.js';
import { vestibule } from './vestibule.js';
import { loom } from './loom.js';
import { dates } from './dates.js';
import { loft } from './loft.js';
import { roof } from './roof.js';
import { clay } from './clay.js';
import { lamp } from './lamp.js';
import { returning } from './returning.js';
import { family, materials } from './people.js';
import { summaries } from './summaries.js';
const line = ([ar, en]) => ({ ar, en });
const rows = (table) =>
  table
    .trim()
    .split('\n')
    .map((s, i) => {
      const [n, ...fields] = s.split('|');
      if (Number(n) !== i + 1) throw Error('Missing entry in the house book');
      return fields;
    });
export const household = rows(family).map((cells) =>
  Object.fromEntries(
    ['name', 'kin', 'relation', 'door', 'colour', 'stud', 'item', 'work'].map((key, i) => [
      key,
      line(cells.slice(2 * i)),
    ])
  )
);
const objects = rows(materials).map((cells) => ({
  item: line(cells),
  riddle: line(cells.slice(2)),
}));
const choicesOf = (all, i, id) =>
  mix(
    [
      all[i],
      ...mix(
        all.filter((_, k) => k !== i),
        id
      ).slice(0, 2),
    ],
    id + ':cards'
  );
const actions = (rows) => rows.map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
const questionsByVisit = [
  ['name', 'kin', ['مَا صِلَةُ الْقَرَابَةِ بَيْنَنَا؟', 'How is this person related to me?']],
  ['door', 'colour', ['مَا لَوْنُ هَذَا الْبَابِ؟', 'What colour is this door?']],
  [
    'item',
    'door',
    ['أَيُّ بَابٍ يُؤَدِّي إِلَى هَذَا الْمَكَانِ؟', 'Which door leads to this place?'],
  ],
  ['name', 'work', ['مَا عَمَلُ هَذَا الشَّخْصِ؟', 'What does this person do?']],
  ['stud', 'item', ['مَاذَا وَرَاءَ الْبَابِ؟', 'What is behind the door?']],
  ['relation', 'name', ['مَا اسْمُ هَذَا الشَّخْصِ؟', 'What is this person’s name?']],
];
function night(text, i) {
  const [header, ...rows] = text.split('\n').map((s) => s.split('|'));
  const number = i + 1,
    id = DOORS + ':' + number,
    room = roomAt(number),
    person = household[room];
  if (+header[0] !== number || rows.length !== 13 || !person || !objects[i])
    throw Error('Incomplete night ' + number);
  const pages = rows.slice(0, 3).map(line);
  // One spare slot keeps the last answer unpredictable and prevents
  // all six two-way questions on a night from landing on one side.
  const places = mix([0, 0, 0, 1, 1, 1, i % 2], id + ':story');
  const story = rows.slice(5, 11).map(([ar, en, answer, right, no, wrong, hint], j) => ({
    ar,
    en,
    answer,
    hint,
    task: j < 4 ? 'What happened?' : 'What did Husna learn?',
    page: Math.floor(j / 2),
    choices: places[j]
      ? [
          { ar: no, en: wrong },
          { ar: answer, en: right },
        ]
      : [
          { ar: answer, en: right },
          { ar: no, en: wrong },
        ],
  }));
  const householdClue = (index) => {
    const [from, to, question] = questionsByVisit[index];
    return {
      page: 0,
      task: 'Husna’s family',
      ar: person[from].ar + '، ' + question[0],
      en: person[from].en + ' · ' + question[1],
      answer: person[to].ar,
      choices: choicesOf(
        household.map((p) => p[to]),
        room,
        id + ':' + to
      ),
      traceLabel: 'Husna’s notes',
      hint: 'Look under Husna’s words for her notes about this room.',
      evidence: [from, to].map((key, k) => ({
        citation: 'Door ' + (room + 1) + (k ? ' · Match' : ' · Clue'),
        line: person[key],
      })),
    };
  };
  const { item, riddle } = objects[i];
  const secret = {
    ...riddle,
    task: 'Name the object',
    page: Math.floor(i % 3),
    answer: item.ar,
    choices: choicesOf(
      objects.map((o) => o.item),
      i,
      id + ':item'
    ),
    hint: 'Find the object Husna describes. Her notes name it in both languages.',
    traceLabel: 'Name of the object',
    evidence: [{ citation: 'In Husna’s notebook', line: item }],
  };
  const questions = [
    ...story.slice(0, 2),
    householdClue(i % 3),
    ...story.slice(2, 4),
    secret,
    ...story.slice(4),
    householdClue(3 + (i % 3)),
  ];
  return {
    id,
    number,
    title: header[1],
    world: 'DOORS',
    teller: 'Husna',
    listener: 'Husna',
    room,
    pages,
    questions,
    traces: actions(rows.slice(3, 5)),
    keepsakes: actions(rows.slice(11)),
    object: item,
  };
}
export const doors = [vestibule, loom, dates, loft, roof, clay, lamp, returning]
  .flatMap((s) => s.trim().split('\n\n'))
  .map(night);
for (const section of summaries.trim().split('\n\n')) {
  const [n, ...text] = section.split('\n');
  doors[Number(n) - 1].recap = text.map((row) => {
    const [refs, ar, en] = row.split('|');
    const evidence = refs.split(' ').map((ref) => {
      const [number, page] = ref.split('.').map(Number),
        b = doors[number - 1];
      return {
        citation: 'Night ' + number + ' · ' + b.title + ' · Page ' + page,
        line: b.pages[page - 1],
      };
    });
    return { ar, en, evidence };
  });
}
