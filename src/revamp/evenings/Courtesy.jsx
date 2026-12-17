import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/courtesy/index.js';
import * as artwork from './art/courtesy.js';
const tasks = [
  [
    'Who’s listening?',
    'On the steps',
    'Who is being addressed here? Listen for names and the endings of the verbs.',
  ],
  [
    'Who’s listening?',
    'Under the tree',
    'Match the line to whoever is being spoken to. One speaker may be addressing both friends.',
  ],
  ['Who is speaking?', 'In the council chamber', 'This time choose the person who might say this.'],
  [
    'Where do we write it?',
    'The clerk’s desk',
    'Who gets credit? Mahmoud’s column is on the right. Ziyad’s is on the left.',
  ],
  [
    'Count the listeners',
    'At the gate',
    'How many people does this sentence address? Watch the endings.',
  ],
  ['What’s the intention?', 'Beside the tea table', 'What is the speaker doing with these words?'],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'hearFriend',
  desk: 'Balance the gifts',
  complete: 'Read the ledger',
  recordName: 'Hilal’s ledger',
  subject: 'exchanges',
  ask: 'Which line goes with this scene?',
  recall: 'Read the exchange',
  intro:
    'Two old friends have come to see the last piece of silk they wove together. One chair. Two invitations to sit. Hilal is still counting.',
  closing: 'One last stripe',
});
