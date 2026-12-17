import { longLimits } from './progress.js';
import { bindMatter } from './testimony.js';

// Keep the card on the desk. Fetch its pages only when it is opened.
export const docket = [
  [
    'HRG-01',
    'Palace',
    'The dog with two families',
    'He visits one family by day and another by night. Is he getting two breakfasts?',
    () => import('./matters/HRG-01.js'),
  ],
  [
    'HRG-02',
    'Palace',
    'A hand’s width of blue paint',
    'A strip of sky is creeping into a yellow yard. Did the gate, the line or the painter move?',
    () => import('./matters/HRG-02.js'),
  ],
  [
    'HRG-03',
    'Palace',
    'Whose recipe?',
    'She invented the recipe. He made the instructions work. Only one name made it onto the card.',
    () => import('./matters/HRG-03.js'),
  ],
  [
    'INQ-01',
    'Oasis',
    'The crooked row of palms',
    'Omar needs a map. Who planted the row, and what were they looking at when they put the fifth tree out of line?',
    () => import('./matters/INQ-01.js'),
  ],
  [
    'HRG-04',
    'Palace',
    'Fallen figs',
    'The tree is in Harun’s yard. The figs land on the washing next door. What is the green leaf for?',
    () => import('./matters/HRG-04.js'),
  ],
  [
    'HRG-05',
    'Palace',
    'The handshake',
    'The friends shake hands and agree to meet after the lesson. Both know which lesson. Or do they?',
    () => import('./matters/HRG-05.js'),
  ],
  [
    'HRG-06',
    'Palace',
    'The horse that was described',
    'Amina needs a quiet horse for her travelling library. Did she mention the cart? There is a strange ringing behind the door.',
    () => import('./matters/HRG-06.js'),
  ],
  [
    'HRG-07',
    'Palace',
    'The rope that broke',
    'One cow, two ropes. Why did everyone think the blue parcel was the right one?',
    () => import('./matters/HRG-07.js'),
  ],
  [
    'HRG-08',
    'Palace',
    'A sundial in the shade',
    'The bindery stops when the sun disappears. Where did ten of its workers go?',
    () => import('./matters/HRG-08.js'),
  ],
  [
    'HRG-09',
    'Palace',
    'The dress nobody will wear',
    'A letter went missing between two sewing rooms. Naima has plans for the white cotton.',
    () => import('./matters/HRG-09.js'),
  ],
  [
    'HRG-10',
    'Palace',
    'A well with no water in it',
    'Four days, three fish and a circle on an old drawing. Whose mistake was it?',
    () => import('./matters/HRG-10.js'),
  ],
  [
    'HRG-11',
    'Palace',
    'The parcel that was opened',
    'Two houses, two women called Hana and twelve little cakes. Three have gone.',
    () => import('./matters/HRG-11.js'),
  ],
  [
    'HRG-12',
    'Palace',
    'A garden watered by mistake',
    'A school, a bakery and a basket so wide it won’t go through the court door.',
    () => import('./matters/HRG-12.js'),
  ],
  [
    'HRG-13',
    'Palace',
    'The pupil who learned nothing',
    'A father wants a month’s fees back. The book is blank. A small hand beckons from the passage.',
    () => import('./matters/HRG-13.js'),
  ],
  [
    'HRG-14',
    'Palace',
    'The pupil who learned too much',
    'A master carpenter and a former pupil both started on a table. The school can pay for one. Look under the sign of the plane.',
    () => import('./matters/HRG-14.js'),
  ],
  [
    'HRG-15',
    'Palace',
    'The loom that starts at dawn',
    'The weaver has an order for six blankets. The baby next door has other ideas. Harith sets out a cup of water.',
    () => import('./matters/HRG-15.js'),
  ],
  [
    'HRG-16',
    'Palace',
    'A present, asked for back',
    'They are no longer friends. It was a very good pan.',
    () => import('./matters/HRG-16.js'),
  ],
  [
    'HRG-17',
    'Palace',
    'The guide who turned round',
    'He says that it was the weather. They say that it was lunch.',
    () => import('./matters/HRG-17.js'),
  ],
  [
    'HRG-18',
    'Palace',
    'Two tickets for one place',
    'The ship has sailed, so there is time to think.',
    () => import('./matters/HRG-18.js'),
  ],
  [
    'HRG-19',
    'Palace',
    'The warning that was not given',
    'He knew about the step. He thought that everybody did.',
    () => import('./matters/HRG-19.js'),
  ],
  [
    'HRG-20',
    'Palace',
    'The warning that was given too quietly',
    'He did say it. Two people agree that he said something.',
    () => import('./matters/HRG-20.js'),
  ],
  [
    'HRG-21',
    'Palace',
    'The ferry that left on time',
    'For the first time in years. Nobody was ready.',
    () => import('./matters/HRG-21.js'),
  ],
  [
    'HRG-22',
    'Palace',
    'A portrait without permission',
    'It is a good likeness. That is what he minds.',
    () => import('./matters/HRG-22.js'),
  ],
  [
    'HRG-23',
    'Palace',
    'The watchman who fell asleep',
    'Nothing happened. Does that matter?',
    () => import('./matters/HRG-23.js'),
  ],
  [
    'HRG-24',
    'Palace',
    'The key that was copied',
    'By somebody who was only trying to be useful.',
    () => import('./matters/HRG-24.js'),
  ],
  [
    'HRG-25',
    'Palace',
    'One chair, three heirs',
    'Nobody wants to sit on it.',
    () => import('./matters/HRG-25.js'),
  ],
  [
    'HRG-26',
    'Palace',
    'The shared donkey',
    'Each of them has been giving it the afternoon off.',
    () => import('./matters/HRG-26.js'),
  ],
  [
    'HRG-27',
    'Palace',
    'Rent paid in onions',
    'It was agreed. It was not agreed how many, or how large.',
    () => import('./matters/HRG-27.js'),
  ],
  [
    'HRG-28',
    'Palace',
    'Smoke',
    'From a bakery that was there first, into a house that was there first.',
    () => import('./matters/HRG-28.js'),
  ],
]
  .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  .map(([id, world, title, brief, load]) => ({
    id,
    world,
    title,
    brief,
    load,
    size: longLimits[id],
  }));
export const matterById = Object.fromEntries(docket.map((c) => [c.id, c]));
export async function readMatter(id) {
  const card = matterById[id];
  const module = await card.load();
  return { ...card, ...bindMatter(id, module.default) };
}
