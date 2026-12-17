import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/tongues/index.js';
import * as artwork from './art/tongues.js';
const tasks = [
  [
    'Who wrote or said this?',
    'Two letters',
    'Find the voice behind the words. It could be one side or a person in the office.',
  ],
  [
    'When did that happen?',
    'At the bridge',
    'Which part of Jumana’s day is this? Follow the sail, the bread and the times of her meals.',
  ],
  [
    'What is the speaker doing?',
    'Behind the lattice',
    'Decide what kind of sentence you’ve heard. Some meanings are indirect.',
  ],
  [
    'What force do the words have?',
    'By the fountain',
    'An instruction, a prohibition, a statement about the future or a report of what is happening now?',
  ],
  [
    'What changed?',
    'Three versions',
    'Compare the line to the original message. Did Jumana add, omit or keep the meaning? She may be speaking for herself.',
  ],
  [
    'Which baskets?',
    'At the lock',
    'Choose what moves on the first day, the second day or in a high wind. Today is the first day. The empty fig baskets have dots.',
  ],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'interpretLine',
  desk: 'Read both ways',
  complete: 'Open both letters',
  recordName: 'Jumana’s letters',
  subject: 'readings',
  ask: 'Which line goes with this scene?',
  recall: 'Read the passages',
  intro:
    'Jumana’s mother steers a boat. Her father tends an orchard. Her first day as a Palace interpreter starts with an argument between the two banks of the canal.',
  closing: 'Two ways of asking',
});
