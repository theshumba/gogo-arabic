import { palaceDesk } from './PalaceDesk.jsx';
import { volume } from './tales/arbour/index.js';
import * as artwork from './art/arbour.js';
const tasks = [
  [
    'Find your bearings',
    'On the bridge',
    'Read the clues on the page. Stand with Naima and choose a direction.',
  ],
  [
    'Where is it?',
    'On the seed room shelf',
    'Choose the word that best locates the object in the question.',
  ],
  [
    'Read the knots',
    'On the measuring board',
    'Count carefully. The spaces between knots are measurements.',
  ],
  [
    'Follow the flow',
    'At the channel',
    'Which part of the watering system does the question describe?',
  ],
  [
    'Pick the colour',
    'In the writing room',
    'Find the mark or seed card for this part of the plan.',
  ],
  [
    'Read the planting',
    'On the joined plan',
    'Which letter or vowel sign matches that piece of the garden?',
  ],
];
export default palaceDesk({
  volume,
  artwork,
  challenge: (number) => tasks[Math.floor((number - 1) / 4)],
  action: 'locatePlot',
  desk: 'Trace the paths',
  complete: 'Read your survey',
  recordName: 'Naima’s survey',
  subject: 'observations',
  ask: 'Which question goes with this observation?',
  recall: 'Walk back through the story',
  intro:
    'In the morning ten new trees go into the palace garden. Tonight Naima has to work out what her grandfather wrote in the soil before it vanishes. His first clue is a seat without legs.',
  closing: 'A way in',
});
