// Read snapshots only. No separate counters or currency transfers.
import { WORDS } from '../../data/opening/learning.js';
import { remember } from './morning.js';

export const invitations = [
  [
    'homestead',
    'Cook a dish in Homestead',
    'tabaq',
    'You told me what you cooked. Now what shall I put it on?',
    'A plate. Get the blue one down. Leave a little room at the edge for pickles.',
    (s) => Object.keys(s.found || {}).length > 0,
  ],
  [
    'field-guide',
    'Record a fish in Field guide',
    'samaka',
    'Show me the animal you entered in your notebook.',
    'A fish. See this thumb mark in the margin? Your first book had one on every page.',
    (s) => Object.keys(s.guide || {}).length > 0,
  ],
  [
    'town',
    'Bring a gift to a neighbour in Town square',
    'suq',
    'Where could I go to buy a gift in return?',
    'The market. We’ll go together. You can tell me which stall to visit.',
    (s) => Object.values(s.friends || {}).some((n) => Number.isInteger(n?.gift)),
  ],
  [
    'expeditions',
    'Visit a second site in Expeditions',
    'tariq',
    'Which word marks the road on your map?',
    'A road. Your grandfather would draw the whole way home on the table in spilled flour.',
    (s) => Object.keys(s.visited || {}).length > 1,
  ],
  [
    'careers',
    'Fill an order in Careers',
    'salla',
    'How would you carry an order?',
    'A basket. Take mine. It’s got a good strong handle.',
    (s) => Object.values(s.books || {}).some((b) => b.orders > 0),
  ],
  [
    'beacons',
    'Win a Beacon trial',
    'maa',
    'You’ve run all that way. What shall I pour you?',
    'Water. Drink it slowly, then tell me who got to the tower first.',
    (s) => s.wins > 0,
  ],
  [
    'post',
    'Send a letter after the village trial',
    'safha',
    'What did you turn over to write on the back?',
    'A page. You used every corner. I know someone else who does that.',
    (s) => Object.values(s).some((x) => x === 0 || x === 1),
  ],
];
export function supperProgress(f, storage) {
  let book;
  try {
    book = JSON.parse((storage || globalThis.localStorage).getItem('gogo-revamp:household-v1'));
  } catch {
    /* older saves don't have a household yet */
  }
  const list = invitations.map(([key, task, word, question, answer, ready], i) => {
    const done = !!f['supper' + i];
    let unlocked = done;
    try {
      const household = key === 'homestead' ? book?.farm : key === 'town' ? book?.town : null;
      unlocked ||= ready(
        household ??
          JSON.parse(
            (storage || globalThis.localStorage).getItem('gogo-revamp:' + key + '-v1') || '{}'
          )
      );
    } catch {
      /* unavailable */
    }
    return { i, task, word, question, answer, unlocked, done };
  });
  return {
    next: list.find((a) => a.unlocked && !a.done),
    later: list.find((a) => !a.unlocked),
    count: list.filter((a) => a.done).length,
  };
}
export function kitchenTable(f, storage) {
  const { next, count } = supperProgress(f, storage);
  if (!next || !f.delivered) return [];
  const { i, word, question, answer } = next;
  const options = [
    word,
    ...invitations
      .map((a) => a[2])
      .filter((x) => x !== word)
      .slice(i % 4, (i % 4) + 2),
  ];
  return [
    {
      kind: 'ask',
      who: 'Mum',
      en: 'I’ll put the kettle on. Do you have time for a word?',
      options: [
        {
          key: 'talk',
          label: 'Sit together',
          then: () => [
            {
              kind: 'ask',
              who: 'Mum',
              en: question,
              keepOrder: false,
              options: options.map((k) => ({
                key: k,
                ar: WORDS[k].ar,
                voice: k,
                correct: k === word,
                gentle: 'That means ' + WORDS[k].en + '. Have another go.',
                then: () => [
                  { kind: 'line', who: 'Mum', en: answer },
                  remember('supper' + i),
                  ...(count === invitations.length - 1
                    ? [
                        {
                          kind: 'line',
                          who: 'Mum',
                          en: 'Seven little stories. I wrote them on the back of a flour sack. It’s in your bag. Read them to me tomorrow.',
                        },
                      ]
                    : []),
                ],
              })),
            },
          ],
        },
        { key: 'later', label: 'I’ll come back' },
      ],
    },
  ];
}
