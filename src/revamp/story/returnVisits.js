// A person can ask for one due word while the player is visiting. The same scheduler
// owns the review in the book, so an answer here also clears that review there.
import { openingDueWords } from '../../data/opening/learning.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { taughtOpeningDistractors } from '../../data/opening/questionChoices.js';

export const neighbours = [
  ['village', 'bakery', 'customer', 'Zahra', 'khubz daqiq maa', 'Help me read the next order.'],
  [
    'groves',
    'date-store',
    'husna',
    'Husna',
    'tamr jarra khatam',
    'Which label belongs on this shelf?',
  ],
  [
    'spring',
    'spring',
    'fisher',
    'Yahya',
    'samaka nabta jarra',
    'What did I pull out of the water?',
  ],
  [
    'souk',
    'travellers-inn',
    'rima',
    'Rima',
    'asal sabun khubz',
    'Which item did the guest ask for?',
  ],
  [
    'scholars',
    'scholars',
    'pupil1',
    'Salim',
    'kitab qalam waraqa',
    'Which thing do I need for class?',
  ],
  [
    'caravan',
    'traveller-tent',
    'traveller',
    'Hafsa',
    'matar rih sahab',
    'What weather did the rider report?',
  ],
  [
    'libraryEntrance',
    'bookstall',
    'basim',
    'Basim',
    'risala kitab waraqa',
    'Help me sort this delivery.',
  ],
  [
    'binders',
    'drying-room',
    'muna-in',
    'Muna',
    'khayt ibra samgh',
    'What does Farid need for the repair?',
  ],
  [
    'catalogue',
    'catalogue-hall',
    'reader-b',
    'Sahar',
    'mujam qissa majalla',
    'Which reading request is mine?',
  ],
  [
    'script',
    'script-class',
    'pupil-in',
    'Hamid',
    'tabashir mimha daftar',
    'What did I leave in the classroom?',
  ],
  [
    'observatory',
    'observatory-roof',
    'watcher',
    'Hisham',
    'najm qamar shams',
    'Which light should I mark on my chart?',
  ],
  [
    'archives',
    'archive-hall',
    'latif-in',
    'Latif',
    'khatm tawqi tarikh',
    'What is missing from the record?',
  ],
];

export function returnVisit(o, place, person, ordinary, at = Date.now()) {
  const visit = neighbours.find(([, p, k]) => place === p && person === k);
  if (!visit) return ordinary;
  const [district, , , who, terms, prompt] = visit;
  if (!o.facts?.[NATIVE_TRIALS[district].fact]) return ordinary;
  const pool = terms.split(' ');
  const word = openingDueWords(o, at).find(
    (id) => pool.includes(id) && taughtOpeningDistractors(o, id, o.words[id].primary).length
  );
  if (!word) return ordinary;
  const invitation = {
    kind: 'ask',
    who,
    en: 'Can you help for a moment?',
    options: [
      {
        key: 'help',
        label: 'Of course.',
        then: () => [{ kind: 'quiz', who, word, prompt, context: 'visit.' + district }],
      },
      { key: 'later', label: 'Another time.' },
    ],
  };
  return [...(ordinary || []), invitation];
}
