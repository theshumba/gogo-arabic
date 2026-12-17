import { ids as storyIds } from '../episodes/archive.js';
import { site as storySite } from '../episodes/locations.js';
import { ids as roadIds } from '../threeRoads/archive.js';
import { episodes as roadStops } from '../threeRoads/sites.js';
import { eveningInvitations } from './rooftops.js';
// Optional side trips. Story actions always have first refusal on the same object.
export const stops = [
  ...eveningInvitations,
  ...roadStops
    .filter((e) => roadIds.includes(e.id))
    .map((e) => [e.place, e.object, 'threeRoads', e.action, e.id]),
  ['downstairs', 'shelf', 'reading', 'Open the reading room'],
  ['date-store', 'storage jars', 'reading', 'Ask about the ladder'],
  ['courier-desk', 'paper', 'reading', 'Read the messages'],
  ['archive-hall', 'boxes', 'reading', 'Find an old paper'],
  ['bedroom', 'chest', 'wardrobe', 'Try on an outfit'],
  ['bedroom', 'writing desk', 'study', 'Sit at the long table'],
  ['kuttab', 'slate board', 'study', 'Find your letters'],
  ['catalogue-hall', 'dictionaries', 'study', 'Read at the long table'],
  ['library-court', 'reading stand', 'study', 'Read at the long table'],
  ['courier-desk', 'pen', 'study', 'Practise writing'],
  ['small-council', 'Sadiqa’s table', 'inquiry', 'Sit with Sadiqa', 'court'],
  ['script-class', 'slate board', 'hands', 'Visit the copying bench'],
  ['script-court', 'lesson board', 'inquiry', 'Sit with Tasnim', 'PAT-001'],
  ['letter-workshop', 'writing table', 'study', 'Practise writing'],
  ['archive-hall', 'registers', 'study', 'Read the records'],
  ['observatory-court', 'sundial', 'study', 'Read weather reports'],
  ['coastal-scholar-room', 'folio table', 'study', 'Study the coast'],
  ['palace-scholar-room', 'folio table', 'study', 'Study the palace'],
  ['bedroom', 'bed', 'homestead', 'Arrange your home'],
  ['bedroom', 'bookshelf', 'letters', 'Read your letters'],
  ['downstairs', 'table', 'mumsRoad', 'Sit with Mum'],
  ['downstairs', 'hearth', 'homestead', 'Visit your kitchen'],
  ['bakery', 'dough', 'careers', 'Learn a trade'],
  ['village-corner', 'pond', 'nature', 'Go fishing'],
  ['village-corner', 'well', 'cisterns', 'Follow the water underground'],
  ['village-corner', 'cart', 'expedition', 'Set out on an expedition'],
  ['village-corner', 'laundry line', 'town', 'Meet the neighbours'],
  ['north-road', 'milestone', 'expedition', 'Choose a route'],
  ['spring', 'fish', 'nature', 'Go fishing'],
  ['spring-cave', 'cave pool', 'cisterns', 'Find the cisterns'],
  ['palm-groves', 'date palm', 'inquiry', 'Follow the crooked row', 'INQ-01'],
  ['palm-groves', 'planting table', 'homestead', 'Tend your garden'],
  ['date-store', 'counted orders', 'careers', 'Find work'],
  ['souk', 'the square', 'town', 'Visit the market'],
  ['caravan-road', 'route board', 'expedition', 'Choose a route'],
  ['caravan-road', 'horse', 'nature', 'Visit the paddocks'],
  ['courier-desk', 'letters', 'letters', 'Read your letters'],
  ['library', 'globe', 'expedition', 'Explore the atlas'],
  ['binders-yard', 'book press', 'careers', 'Learn a trade'],
  ['observatory-court', 'weather vane', 'expedition', 'Plan an expedition'],
  ['market-arrival', 'camel', 'nature', 'Visit the paddocks'],
  ['makers-court', 'workbench', 'careers', 'Take an order'],
  ['exchange-plaza', 'coin table', 'town', 'Trade in the square'],
  ['evening-square', 'the courtyard', 'town', 'Visit the neighbours'],
  ['farm-square', 'seed bed', 'homestead', 'Plant your plot'],
  ['keepers-yard', 'pasture', 'nature', 'Visit the paddocks'],
  ['canal-junction', 'basin', 'cisterns', 'Follow the channel'],
  ['harvest-green', 'the fields', 'homestead', 'Check your crops'],
  ['camp-arrival', 'well', 'cisterns', 'Visit the cisterns'],
  ['watch-ground', 'first stop', 'beacons', 'Enter a beacon trial'],
  ['story-circle', 'campfire', 'letters', 'Read letters from home'],
  ['weather-station', 'upper station', 'expedition', 'Choose a route'],
  ['shelter-yard', 'timber', 'careers', 'Take an order'],
  ['harbour-quay', 'lighthouse', 'beacons', 'Join a beacon trial'],
  ['harbour-quay', 'the ship', 'expedition', 'Plan a voyage'],
  ['islets', 'the ferry', 'nature', 'Go fishing'],
  ['boatyard', 'the hull', 'careers', 'Learn a trade'],
  ['departure-quay', 'the ship', 'expedition', 'Plan a voyage'],
  ['palace-gardens', 'the water channels', 'cisterns', 'Visit the cisterns'],
  ['palace-gardens', 'the young beds', 'homestead', 'Tend your garden'],
  ['gallery-court', 'passage board', 'letters', 'Read your letters'],
  ['chancery-court', "the runner's horse", 'nature', 'Visit the paddocks'],
  ['manuscript-hall', 'the manuscript', 'manuscript', 'Read your pages'],
  ['palace-gate', 'petition board', 'work', 'See who needs a hand'],
  ...storyIds.map((id) => {
    const { place, object, label } = storySite[id];
    return [place, object, 'episodes', label, id];
  }),
  ['downstairs', 'lamp', 'episodes', 'Remember the people you met', 'home'],
];
const destinations = new Set(['homecoming', 'thread', 'conversations', 'bookshelf', 'writers', ...stops.map((s) => s[2])]);
export function stopAt(place, object) {
  const row = stops.find(([p, o]) => place === p && object === o);
  if (!row) return undefined;
  const [, , id, label] = row;
  let entry = row[4];
  if (id === 'reading' && object === 'storage jars') entry = 'ladder';
  if (id === 'homestead')
    entry = object === 'bed' ? 'home' : object === 'hearth' ? 'kitchen' : 'garden';
  if (id === 'nature') entry = ['pond', 'fish', 'the ferry'].includes(object) ? 'fish' : 'paddocks';
  if (id === 'town' && object === 'coin table') entry = 'Exchange';
  if (id === 'town' && object === 'the square') entry = 'Market';
  return { id, label, entry };
}
export function tripAvailable(id, opening, panelFor) {
  return !!(destinations.has(id) && opening && panelFor(id)?.unlocked(opening));
}

// Keep the place save on the player's square. Side trips keep their own independent progress.
const marker = 'gogo-revamp:current-activity';
function section(name) {
  return typeof name === 'string' && /^[a-zA-Z0-9 -]{1,26}$/.test(name) ? name : undefined;
}
export function rememberTrip(id, storage, entry, stack = []) {
  try {
    const db = storage ?? globalThis.localStorage;
    if (destinations.has(id)) {
      const path = [...stack.slice(-3), { id, entry }].map(
        (t) => t.id + (section(t.entry) ? '~' + t.entry : '')
      );
      db.setItem(marker, path.join('|'));
    } else db.removeItem(marker);
  } catch {
    /* Storage is optional. */
  }
}
export function lastTrip(opening, panelFor, storage) {
  if (opening?.trial?.status === 'active') return null;
  try {
    const raw = (storage ?? globalThis.localStorage).getItem(marker);
    if (!raw) return null;
    const stack = raw
      .split('|')
      .slice(-4)
      .map((part) => {
        const [id, entry] = part.split('~');
        return { id, entry: section(entry) };
      });
    if (!stack.every((t) => tripAvailable(t.id, opening, panelFor))) return null;
    const { id, entry } = stack.pop();
    return { ...panelFor(id), entry, stack };
  } catch {
    /* Continue from the square. */
  }
  return null;
}
