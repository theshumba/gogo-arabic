import { slips } from './dockets.js';
// Four spoken questions and five ledger tasks per night. Tasks use the named
// crew and objects in these pages. Nothing about the next departure is filed
// until the player has actually established the passenger, reason and object.
import { mix } from '../../../study/text.js';
import { CARAVAN } from '../../serialLog.js';
import { stones } from './stones.js';
import { shelter } from './shelter.js';
import { landing } from './landing.js';
import { stairs } from './stairs.js';
import { mill } from './mill.js';
import { court } from './court.js';
import { summaries } from './summaries.js';

const key = (i, kind) => CARAVAN + '-' + i + '-' + kind;
const pair = ([ar, en]) => ({ ar, en });
const posts = [
  'The standing stones',
  'Safiya’s shelter',
  'The ferry landing',
  'The mountain stairs',
  'The tide mill',
  'The coastal fair',
];
const tale = [stones, shelter, landing, stairs, mill, court]
  .join('\n\n')
  .trim()
  .split('\n\n')
  .map((part, i) => {
    const [header, trader, ...rows] = part.split('\n').map((r) => r.split('|'));
    const [number, title] = header;
    if (+number !== i + 1 || trader.length !== 8 || rows.length !== 9)
      throw Error('Missing caravan lines on night ' + (i + 1));
    const [name, trade, reason, cargo] = [0, 2, 4, 6].map((j) => pair(trader.slice(j, j + 2)));
    const passenger = { name, trade, reason, cargo };
    const pages = rows.slice(0, 3).map(pair);
    const dialogue = rows.slice(3, 7).map(([ar, en, answer, right, no, wrong, hint], j) => ({
      ar,
      en,
      answer,
      hint,
      page: Math.min(2, j),
      choices: mix(
        [
          { ar: answer, en: right },
          { ar: no, en: wrong },
        ],
        key(i, ar)
      ),
      task: j === 3 ? 'One last question' : 'On the road',
    }));
    const keepsakes = rows.slice(7).map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
    return {
      id: CARAVAN + ':' + number,
      number: +number,
      title,
      world: 'CARAVAN',
      teller: 'Captain Rashid',
      listener: 'Captain Rashid',
      post: posts[Math.floor(i / 4)],
      passenger,
      pages,
      dialogue,
      keepsakes,
    };
  });
const every = tale.map((_, i) => i);
const byName = (i) => tale[i].passenger.name;
const alternatives = (i, kind, indices, count) =>
  mix(
    indices.filter((n) => n !== i),
    key(i, kind)
  ).slice(0, count);
const nobody = { ar: 'لَمْ يَبْقَ أَحَدٌ', en: 'Nobody remains' };

function docket(i, kind, task, ar, en, hint) {
  const book = tale[i],
    right = book.passenger[kind];
  const options = alternatives(i, kind, every, 2).map((n) => tale[n].passenger[kind]);
  return {
    ar,
    en,
    answer: right.ar,
    page: 2,
    task,
    choices: mix([right, ...options], key(i, ar)),
    hint,
  };
}
function crew(i) {
  // The roll is taken after the passenger on the new slip has left.
  const others = every.slice(i + 1),
    departed = every.slice(0, i + 1);
  const next = mix(others, key(i, 'staying'))[0];
  const right = next == null ? nobody : byName(next);
  const wrong = mix(departed, key(i, 'returning')).slice(0, 2).map(byName);
  if (wrong.length === 1) wrong.push(nobody);
  return {
    task: 'Roll call',
    page: 2,
    ar: 'مَنْ بَقِيَ فِي الْقَافِلَةِ بَعْدَ هَذَا الْوَدَاعِ؟',
    en: 'Who is still in the caravan after this farewell?',
    hint: 'Look at the patches still hanging on the cord. The ledger shows who has just left.',
    answer: right.ar,
    choices: mix([right, ...wrong], key(i, 'roll')),
  };
}
function remember(i) {
  if (!i)
    return {
      task: 'First patch',
      page: 0,
      ar: 'مَاذَا يَصْنَعُ رَاشِدٌ إِذَا رَجَعَ أَحَدُ رِفَاقِهِ؟',
      en: 'What does Rashid do when one of his party turns back?',
      answer: 'يُنْزِلُ رُقْعَةً',
      choices: [
        { ar: 'يُضِيفُ رُقْعَةً', en: 'He adds a patch' },
        { ar: 'يُنْزِلُ رُقْعَةً', en: 'He takes down a patch' },
      ],
      hint: 'The number of patches tells you how many people are still travelling.',
    };
  // Deliberately space recalls across stations, returning to the first on night 24.
  const back =
    [0, 1, 2, 1, 3, 5, 2, 7, 4, 8, 9, 6, 10, 11, 7, 13, 12, 16, 14, 15, 18, 5, 11, 1][i] - 1;
  const past = tale[back],
    item = past.passenger.cargo;
  const ar = 'مَنْ تَرَكَ لَنَا هَذَا الشَّيْءَ؟ «' + item.ar + '»';
  const en = 'Who left this with us? “' + item.en + '”';
  const right = byName(back);
  const pool = every.slice(0, Math.max(i + 1, 3));
  const others = alternatives(back, 'recall' + i, pool, 2).map(byName);
  return {
    task: 'Earlier luggage',
    ar,
    en,
    answer: right.ar,
    choices: mix([right, ...others], key(i, ar)),
    page: 2,
    source: { night: past.number, line: past.pages[2] },
    hint: 'Check the return slip filed on night ' + past.number + '.',
  };
}
function tasks(book, i) {
  const [name, purpose, item] = slips[i];
  return [
    ...book.dialogue.slice(0, 3),
    docket(i, 'name', 'Return slip · Name', ...name, 'Check who leaves in the third part.'),
    docket(
      i,
      'reason',
      'Return slip · Purpose',
      ...purpose,
      'Look for the job that needs doing back home.'
    ),
    docket(i, 'cargo', 'Return slip · Item', ...item, 'What stayed behind with the company?'),
    crew(i),
    remember(i),
    book.dialogue[3],
  ];
}
export const caravan = tale.map((book, i) => {
  const questions = tasks(book, i);
  const { dialogue, ...rest } = book;
  if (dialogue.length !== 4) throw Error('Incomplete conversation');
  return { ...rest, questions };
});
const evidence = {
  6: [
    [1, 1],
    [2, 3],
    [3, 2],
    [5, 2],
    [6, 3],
  ],
  12: [
    [7, 3],
    [8, 3],
    [9, 3],
    [11, 2],
    [12, 3],
  ],
  18: [
    [13, 3],
    [14, 3],
    [15, 3],
    [17, 3],
    [18, 3],
  ],
  24: [
    [19, 3],
    [21, 3],
    [22, 2],
    [23, 2],
    [24, 2],
  ],
};
for (const part of summaries.trim().split('\n\n')) {
  const [night, ...lines] = part.split('\n');
  caravan[+night - 1].recap = lines.map((row, j) => {
    const [n, p] = evidence[night][j],
      book = caravan[n - 1];
    return {
      ...pair(row.split('|')),
      evidence: [
        { citation: 'Night ' + n + ' · ' + book.title + ' · Page ' + p, line: book.pages[p - 1] },
      ],
    };
  });
}
