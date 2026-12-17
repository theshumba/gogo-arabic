// The two journeys in RETURN, 01 and 09.
import { letHimTell, threeQuestions } from '../road/palace.js';
import { WORDS } from '../../data/opening/learning.js';
import { remember } from './morning.js';

const line = (who, en) => ({ kind: 'line', who, en });
const ask = (who, en, options) => ({ kind: 'ask', who, en, options });
const card = (id) => ({ kind: 'page', page: { word: WORDS[id], wordId: id } });

export function kitchen(o) {
  const f = o.facts;
  if (f.boundManuscript)
    return [
      line(
        null,
        'Two knots, one drawn tight and one already coming loose. Mum has put the pages side by side.'
      ),
    ];
  if (!f.errand)
    return [line(null, 'A checked cloth stirs in the draught from the door. Mum is by the fire.')];
  const options = [];
  if (!f.sawLoaf)
    options.push({
      key: 'cloth',
      label: 'Lift the checked cloth',
      then: () => [
        line(
          null,
          'A second loaf. Still warm. On its underside is the pattern of this very basket.'
        ),
        remember('sawLoaf'),
        line(
          'Mum',
          'Yes, I baked. If I’d left it in there, you’d have eaten breakfast without saying a word to Fatima.'
        ),
      ],
    });
  if (f.basketKnot && !f.openedKnot)
    options.push({
      key: 'thread',
      label: 'Undo the knot',
      then: () => [
        line(
          null,
          'Seven thin pages lie sewn into the lining. Every one begins with Mum’s handwriting.'
        ),
        remember('openedKnot'),
        line(
          'Mum',
          'I got as far as the sea. Tie them back in for me. Sakina will know what to do.'
        ),
      ],
    });
  return options.length
    ? [
        ask(null, 'A loose thread on the handle catches your sleeve.', [
          ...options,
          { key: 'leave', label: 'Leave it be' },
        ]),
      ]
    : [line(null, 'A folded cloth. Crumbs in every crease.')];
}

export const loafChoice = () =>
  ask(
    'Fatima',
    'Hassan has walked all night. Layla is already halfway to the stones. Where will you take the loaf?',
    [
      {
        key: 'family',
        label: 'Straight home',
        then: () => [
          remember('loafHome'),
          line(null, 'The crust crackles through the cloth. You turn towards your door.'),
        ],
      },
      {
        key: 'share',
        label: 'Give Hassan half',
        then: () => [
          remember('loafShared'),
          line('Hassan', 'Take the bigger half. You’ll be the one explaining.'),
        ],
      },
      {
        key: 'stones',
        label: 'Catch up with Layla',
        then: () => [
          remember('loafLayla'),
          line(
            'Layla',
            'I’ll tell you how it ends. We both get there. Now go back before your bread gets cold.'
          ),
        ],
      },
    ]
  );
export function breakfast(f) {
  if (f.loafShared) return line('Mum', 'Half a loaf? Good thing I baked. Here, lift the cloth.');
  if (f.loafLayla) return line('Mum', 'Cold already. Did Layla tell you the ending first?');
  if (f.sawLoaf) return line('Mum', 'Put the two loaves together. Can you tell which is mine?');
  return line('Mum', 'You got here before the butter softened.');
}

export function firstMorning(f, fromHall = false) {
  const want = f.cup ? 'maa' : 'khubz';
  const memory = f.loafShared
    ? 'Hassan carried half away.'
    : f.loafLayla
      ? 'You ran after Layla.'
      : f.loafHome
        ? 'You took it straight home.'
        : 'You brought it home.';
  return [
    ask('Faris', 'What did you ask Fatima for first? I’ll tell Rashida how you set out.', [
      ...['khubz', 'tamr', 'maa'].map((id) => ({
        key: id,
        ar: WORDS[id].ar,
        voice: id,
        then: () => [
          card(id),
          line(
            'Faris',
            id === want
              ? 'I’ll write that down.'
              : f.cup
                ? 'Wait. The cup came first, didn’t it?'
                : 'Fatima remembers you asking for bread first.'
          ),
          ...(id === want ? [] : [card(want)]),
          line(
            'Faris',
            (f.cup ? 'Water, then bread. ' : 'Bread. ') + memory + ' Did I get it right?'
          ),
          ask(null, 'Faris holds out his note.', [
            { key: 'agree', label: 'Let him tell it', then: () => letHimTell(f, fromHall) },
            {
              key: 'questions',
              label: 'Tell him the whole story',
              then: () => threeQuestions(f, fromHall),
            },
            { key: 'again', label: 'Start again', then: () => firstMorning(f, fromHall) },
          ]),
        ],
      })),
      { key: 'later', label: 'Another evening' },
    ]),
  ];
}

export function lining(f) {
  if (f.boundManuscript || !f.basketKnot) return [];
  return [
    line(
      'Sakina',
      f.openedKnot
        ? 'This knot is yours. Will you read her pages to me?'
        : 'She said you’d leave this one for me.'
    ),
    line(
      null,
      'She empties the basket. Seven pages slide out of the lining. A slip of paper falls from the second.'
    ),
    line(
      'Sakina',
      'I wrote that. My dots were dreadful. I asked her for ink and she brought me bread.'
    ),
    line('Sakina', 'Very good bread.'),
    line(
      null,
      'She turns over the seventh page, looking for another. Then she ties the thread back, rather too neatly.'
    ),
    line('Sakina', 'Leave this one for your mother.'),
  ];
}

export function homecoming(f) {
  if (!f.basketKnot || f.heardMumRoad) return [];
  return [
    line(null, 'Mum works a fingernail under the thread.'),
    line('Mum', 'Still pulls her knots too tight.'),
    ask('Mum', 'Where shall I begin?', [
      {
        key: 'sea',
        label: 'Why did you turn back at the sea?',
        then: () => [
          line('Mum', 'My mother was ill. That letter was the first thing I ever read on my own.'),
        ],
      },
      {
        key: 'snow',
        label: 'Who taught you to read?',
        then: () => [
          line(
            'Mum',
            'Nine days snowed in, with Sakina and a book about a camel. I still owe the Library that book.'
          ),
        ],
      },
    ]),
    line('Mum', 'That letter beside the sea. Let’s sit down together when we come to that part.'),
    line(
      null,
      'Mum draws up a second chair. At the kitchen table, open Mum’s road and find The letter under Coast.'
    ),
    remember('heardMumRoad'),
  ];
}
