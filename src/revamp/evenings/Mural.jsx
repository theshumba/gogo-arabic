import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/mural/index.js';
import * as artwork from './art/mural.js';
const tasks = [
  ['What do they want?', 'A caller at the door', 'Sort the request by what the caller needs.'],
  [
    'What could you say back?',
    'A request from the queue',
    'Pick a reply that offers the right help.',
  ],
  [
    'Say it another way',
    'A question from the lesson',
    'Keep the speaker’s intention when you change the words.',
  ],
  [
    'Where does this belong?',
    'A petition for the register',
    'Read the purpose of the request. Which heading on the register fits?',
  ],
  ['Report the request', 'Voices across the wall', 'Describe the help needed to somebody else.'],
  [
    'What will you do?',
    'The last calls',
    'Choose the action that answers this particular request.',
  ],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'readRequest',
  desk: 'Follow the visitors',
  complete: 'Read the queue',
  recordName: 'Badia’s queue',
  subject: 'requests',
  ask: 'Which request belongs with this detail?',
  recall: 'Read the visitor’s story',
  intro:
    'Someone keeps knocking on a door that’s only a drawing. Badia has until morning to give it a name. Listen for what each person wants and see why a wall can do the work of a door.',
  closing: 'A knock for you',
});
