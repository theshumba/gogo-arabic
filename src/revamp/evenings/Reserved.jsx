import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/reserved/index.js';
import * as artwork from './art/reserved.js';
const tasks = [
  ['What’s the object?', 'In the manuscript room', 'What would you point to as evidence?'],
  [
    'Read the marks',
    'Under the lens',
    'Match each clue to a word on the cards. Look at the vowel marks.',
  ],
  [
    'Read the engravings',
    'Behind the rail',
    'Which first person verb best describes the moment in the clue?',
  ],
  [
    'Where was it?',
    'The great hall',
    'Place the event from the clue. Take the speaker’s point of view.',
  ],
  ['Match the materials', 'In the writing room', 'Which material does the clue point to?'],
  ['Whose part was it?', 'At the table', 'Decide which person is being described.'],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'identifyTrace',
  desk: 'Follow the traces',
  complete: 'Open the record',
  recordName: 'Rashida’s record',
  subject: 'findings',
  ask: 'Which clue goes with this finding?',
  recall: 'Study the record',
  intro:
    'An empty green chair in the manuscript room. A blank in Ghassan’s book. If Rashida can’t give the keeper a name by the end of the month, the chair goes into storage.',
  closing: 'Someone to listen',
});
