import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/deputy/index.js';
import * as artwork from './art/deputy.js';
const tasks = [
  [
    'Is that a decision?',
    'In the corridor',
    'Read just this sentence. Is it a yes, a no, a delay or a question?',
  ],
  [
    'Make a note in the register',
    'In the petitions office',
    'What is the speaker doing with these words?',
  ],
  [
    'Choose the matching note',
    'Voices near the seal',
    'Hear the force of these words, including a possible reply. A request for information can look like an order.',
  ],
  [
    'Put it into reported speech',
    'At the bridge',
    'Which report preserves the speaker’s intention?',
  ],
  [
    'What has the council heard?',
    'A line for the minutes',
    'File conditional agreement as acceptance. Waiting to decide belongs with delays.',
  ],
  ['What follows?', 'At the desks', 'How do these words change the situation?'],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'hearOpinion',
  desk: 'Read the minutes',
  complete: 'Read the decisions',
  recordName: 'The clerk’s minutes',
  subject: 'rulings',
  ask: 'Which line goes with this scene?',
  recall: 'Look back at the meeting',
  intro:
    'One red ribbon is enough for a young clerk to be mistaken for the deputy. People are taking down every word he says. Two sellers need an answer before their figs spoil.',
  closing: 'The notebook closes',
});
