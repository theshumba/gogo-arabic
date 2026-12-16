// Only the three distinct orders per trade. The later variants reuse their Arabic.
// Draft reading activities. The model manifest is present, its WAVs are absent.
import { PROFESSION_DEPTH_PATHS } from '../../data/oasis/professionDepthDefinitions.js';
import { professionDepthConversation } from '../../data/oasis/professionDepthDialogue.js';
import { store } from '../../store/store.js';
import { completeWorkTurn } from '../../store/slices/openingSlice.js';

const hosts = {
  cook: ['souk-bakery', 'suha', 'Suha'],
  calligrapher: ['letter-workshop', 'najwa-in', 'Najwa'],
  blacksmith: ['metalwork', 'idris', 'Idris'],
  herbalist: ['farm-square', 'hajar', 'Hajar', { x: 15, y: 14, dir: 'up' }],
  weaver: ['loom-tent', 'haniya', 'Haniya'],
  builder: ['joinery', 'imran', 'Imran'],
};
export const trades = Object.entries(hosts).map(([id, [to, person, who, at]]) => ({
  id,
  to,
  person,
  who,
  at,
  name: PROFESSION_DEPTH_PATHS[id].name,
  jobs: PROFESSION_DEPTH_PATHS[id].jobs,
}));

// English choices describe the Arabic itself. Several old English job notes include
// details the customer has not actually mentioned, so they cannot be used as glosses.
const orders = {
  'shelf-labels': ['Two shelf labels', 'Different labels', 'Matching copies', 'Only one label'],
  'copy-card': ['A clear copy', 'Ink note first', 'Pen note first', 'Leave out the pen note'],
  'receipt-card': [
    'A record of the price',
    'Paper included',
    'Charge for paper',
    'Bring your own paper',
  ],
  'bread-table': [
    'Two pieces of bread',
    'Two separate pieces',
    'One large piece',
    'Three small pieces',
  ],
  'bank-meal': ['Fish for a meal', 'One fish only', 'Two fish', 'No fish'],
  'changed-order': ['Bread instead of more fish', 'Bread only', 'Bread and fish', 'Fish only'],
  'table-fastening': [
    'Two nails for a table',
    'Fit both holes',
    'Fit one hole',
    'Make a third hole',
  ],
  'tool-repair': ['A tool repair', 'Repair the fastening', 'Make a new tool', 'Replace the handle'],
  'hardware-set': [
    'Matching iron pieces',
    'Keep the pair together',
    'Separate the pieces',
    'Add a third piece',
  ],
  'seed-bed': ['Plant a seed', 'Use this seed', 'Use the old crop', 'Bring a different seed'],
  'plant-sort': [
    'Separate two plants',
    'Separate the samples',
    'Mix the samples',
    'Keep one sample',
  ],
  'bed-return': [
    'Compare a plant with its record',
    'Keep both notes',
    'Replace the old record',
    'Discard the new note',
  ],
  'cloth-width': [
    'Cloth to measure',
    'Use the measured width',
    'Double the width',
    'Halve the width',
  ],
  'mended-cloth': ['A cloth repair', 'Mend this cloth', 'Buy new cloth', 'Replace the cloth'],
  'paired-bands': [
    'Two patterns',
    'Change the second pattern',
    'Repeat the first pattern',
    'Make just one piece',
  ],
  'supported-shelf': [
    'A shelf with two supports',
    'Both supports first',
    'One support first',
    'Shelf first',
  ],
  'survey-route': [
    'Check two points',
    'Check both and return',
    'Return after one',
    'Continue after both',
  ],
  'repair-plan': [
    'Repair a piece of wood',
    'Only this piece',
    'The whole route',
    'Every piece of wood',
  ],
};
export const progress = (o, trade) => o.work?.[trade.id] || 0;
export const workDone = (o) => trades.reduce((sum, t) => sum + Math.floor(progress(o, t) / 3), 0);
export function nextJob(o, trade) {
  const turn = progress(o, trade);
  const index = Math.floor(turn / 3),
    job = trade.jobs[index];
  if (!job) return [];
  const [request, clarification, wrongA, wrongB] = orders[job.id];
  const tasks = [
    [
      'request',
      'What did they ask for?',
      request,
      trade.jobs.filter((j) => j !== job).map((j) => orders[j.id][0]),
      'Read the request again. Which order fits?',
    ],
    [
      'clarify',
      'What detail matters?',
      clarification,
      [wrongA, wrongB],
      'Look at the detail they added.',
    ],
    [
      'offer',
      'What total goes in the book?',
      job.price,
      [3, 4, 5, 6].filter((n) => n !== job.price),
      'Check the number before you agree.',
    ],
  ];
  const steps = tasks.slice(turn % 3).map(([phase, en, right, others, gentle], offset) => {
    const line = professionDepthConversation(trade.id, index, phase);
    const label = (v) => (typeof v === 'number' ? v + ' units' : v);
    return {
      kind: 'choice',
      step: {
        who: trade.who,
        ar: line.ar,
        en,
        hint: label(right),
        options: [right, ...others].map((value) => ({
          key: String(value),
          label: label(value),
          correct: value === right,
          gentle,
        })),
        onPick: (option) => {
          if (option.correct)
            store.dispatch(completeWorkTurn({ trade: trade.id, turn: turn + offset }));
        },
      },
    };
  });
  steps.push({
    kind: 'line',
    who: trade.who,
    en: request + '. ' + clarification + '. ' + job.price + ' units. I’ve written that down.',
  });
  return steps;
}

export function workVisit(o, place, key, ordinary) {
  if (!o.facts?.boundManuscript) return ordinary;
  const trade = trades.find((t) => t.to === place && t.person === key);
  if (!trade) return ordinary;
  const turn = progress(o, trade);
  const job = nextJob(o, trade);
  const options = [];
  if (job.length)
    options.push({
      key: 'job',
      label: turn % 3 ? 'Finish the order' : 'Read the next order',
      then: () => job,
    });
  if (turn >= 3)
    options.push({
      key: 'book',
      label: 'See our orders',
      then: () =>
        trade.jobs.slice(0, Math.floor(turn / 3)).map((j, i) => ({
          kind: 'line',
          who: trade.who,
          ar: professionDepthConversation(trade.id, i, 'request').ar,
          en: orders[j.id][1] + '. ' + j.price + ' units.',
        })),
    });
  if (ordinary?.length)
    options.push({ key: 'visit', label: 'Just visiting', then: () => ordinary });
  options.push({ key: 'leave', label: 'Another time' });
  return [
    {
      kind: 'ask',
      who: trade.who,
      en: turn === 9 ? 'All three orders are in the book.' : 'Will you help me with an order?',
      options,
    },
  ];
}
