import { lanes, neighbours, seasons } from '../town/town.js';
import { byRecipe, seedBank } from './catalog.js';
import { foodGroup } from './nursery.js';

export const fittings = [
  { id: 'weigh', name: 'Brass scales', use: 'Weigh up to three portions from one lot at a time.' },
  { id: 'cart', name: 'Handcart', use: 'Carry both neighbourhood orders on one round.' },
  {
    id: 'bench',
    name: 'Waiting bench',
    use: 'Welcome anyone still waiting, in the order you choose.',
  },
  {
    id: 'cool',
    name: 'Cool cupboard',
    use: 'Yesterday’s harvest still earns the freshness payment on display.',
  },
];
export const openingMarks = [2, 5, 9, 14];
export const seasonIndex = (day) => Math.floor((day - 1) / 7) % 4;
const greens = [
  ['Roots', 'Leaves', 'Pulses', 'Herbs', 'Grain', 'Leaves', 'Roots'],
  ['Summer', 'Herbs', 'Fruit', 'Leaves', 'Citrus', 'Summer', 'Fruit'],
  ['Orchard', 'Grain', 'Nuts and seeds', 'Roots', 'Pulses', 'Orchard', 'Grain'],
  ['Citrus', 'Pulses', 'Roots', 'Grain', 'Orchard', 'Roots', 'Citrus'],
];
const meals = [
  ['Bakery', 'Breakfast', 'Cold table', 'Drinks', 'Hearth', 'Dessert', 'Bakery'],
  ['Drinks', 'Cold table', 'Dessert', 'Preserves', 'Drinks', 'Breakfast', 'Cold table'],
  ['Preserves', 'Hearth', 'Bakery', 'Dessert', 'Breakfast', 'Hearth', 'Bakery'],
  ['Hearth', 'Bakery', 'Drinks', 'Breakfast', 'Dessert', 'Hearth', 'Preserves'],
];
const provisions = [
  [
    ['Flour', 'Egg', 'Oil'],
    ['Milk', 'Butter', 'Sugar'],
  ],
  [
    ['Lemon', 'Salt', 'Oil'],
    ['Milk', 'Tea', 'Sugar'],
  ],
  [
    ['Wheat', 'Flour', 'Onion'],
    ['Honey', 'Butter', 'Coffee'],
  ],
  [
    ['Oil', 'Cheese', 'Flour'],
    ['Tea', 'Milk', 'Honey'],
  ],
];
const reasons = [
  [
    'We have trays of seedlings to sort before noon. Bring something for the gardeners.',
    'There is a long table under the blossom trees. I promised to bring lunch.',
  ],
  [
    'The little awning shades the produce until the evening market.',
    'The water carriers finish at sunset. I’m setting out cups by the gate.',
  ],
  [
    'I need one more parcel for the harvest baskets.',
    'The orchard crew left a place for you on their cart.',
  ],
  [
    'My wall shelves are empty. I need something to go with our winter stores.',
    'The night porters finish before sunrise. There is a little room in the oven.',
  ],
];
const shelves = ['The green crates', 'The corner kitchen'];
export function routeBoard(day) {
  const k = seasonIndex(day),
    i = (day - 1) % 7;
  return { season: seasons[k], produce: greens[k][i], dish: meals[k][i] };
}
export function localVendors(day) {
  const k = seasonIndex(day),
    task = routeBoard(day);
  return shelves.map((shop, index) => {
    const job = index ? 'Baker' : 'Gardener';
    const lane = ((day - 1) * (index ? 3 : 7) + (index ? 11 : 1)) % 25;
    const person = neighbours.find((n) => n.lane === lane && n.job === job);
    return {
      ...person,
      shop,
      index,
      laneName: lanes[lane],
      kind: index ? 'dishes' : 'crops',
      need: index ? task.dish : task.produce,
      offers: provisions[k][index],
      reason: reasons[k][index],
      walk: index ? 3 : 2,
    };
  });
}
export function familyOf(item) {
  return item.kind === 'dishes' ? byRecipe[item.name]?.category : seedBank[item.name]?.family;
}
export function matchesRoute(item, vendor) {
  return !!vendor && vendor.kind === item?.kind && familyOf(item) === vendor.need;
}
export function inDemand(item, board) {
  return !!board && familyOf(item) === (item.kind === 'dishes' ? board.dish : board.produce);
}
export function forIngredient(item) {
  return foodGroup(item.kind === 'dishes' ? byRecipe[item.name].ingredient : item.name);
}
export function queueFor(day) {
  // Five fresh visitors and one returning regular. Each of the 25 lanes
  // takes each of the five places once per round. A step of three passes
  // through all 20 houses before repeating on the fifth round.
  const visitor = (d, position) => {
    const lane = (d * 7 + Math.floor(position / 2) * 11) % 25;
    const turn = position + 5 * Math.floor(d / 25);
    return lane * 20 + ((3 * turn + (lane % 11)) % 20);
  };
  const line = Array.from({ length: 5 }, (_, i) => visitor(day - 1, i));
  return [...line, day === 1 ? visitor(0, 5) : visitor(day - 2, 0)];
}
export function nextFixtures(m) {
  const max = openingMarks.filter((q) => q <= (m.service || 0)).length;
  const held = m.fixtures || [];
  return {
    available: max - held.length,
    at: openingMarks[max],
    options: fittings.filter((f) => !held.includes(f.id)),
  };
}
export function eligibleVisit(item, buyer) {
  if (!buyer) return { available: false, expected: 0 };
  const crop = forIngredient(item);
  const favourite = buyer.likes.includes(seedBank[crop]?.family);
  const dish = buyer.dish && item.kind === 'dishes';
  const wanted = inDemand(item, buyer.today);
  const personal =
    buyer.request?.kind === item.kind &&
    (item.name === buyer.request.name ||
      (item.kind === 'crops' && foodGroup(item.name) === buyer.request.name));
  const expected = favourite || buyer.loyal || dish || wanted || personal ? 2 : 1;
  return { available: item.rate <= expected, expected, favourite, wanted, dish, personal };
}
// The first turn leaves the counter and the last identifies the vendor's
// workplace. Names are existing opening words with complete reveal fields.
const paths = [
  ['bir', 'hadiqa'],
  ['nafidha', 'furn', 'matbakh'],
  ['nakhla', 'suq'],
  ['tariq', 'misbah', 'furn'],
  ['shajara', 'hadiqa'],
  ['bayt', 'bab', 'matbakh'],
  ['madrasa', 'suq'],
  ['nakhla', 'bir', 'furn'],
];
const signs = [...new Set(paths.flat())];
export function routeWord(vendor, day, stop) {
  const walk = paths[((day - 1) % 4) * 2 + vendor.index];
  const answer = walk[stop];
  if (!answer) return null;
  const rest = signs.filter((id) => id !== answer),
    i = (vendor.id + day + stop * 2) % rest.length;
  const choices = [rest[i], rest[(i + 4) % rest.length]];
  choices.splice((i + day) % 3, 0, answer);
  return { answer, choices, previous: walk.slice(0, stop) };
}

// One specific request is the first choice. A guest who has already sat
// at a player's table can ask for that plate when they reach the shop.
const workBaskets = {
  Baker: ['Wheat', 'Carrot', 'Barley', 'Onion'],
  Gardener: ['Mint', 'Spinach', 'Basil', 'Chard'],
  'Tea seller': ['Orange', 'Lemon', 'Strawberry', 'Raspberry'],
  Bookbinder: ['Lentil', 'Fava bean', 'Spinach', 'Chickpea'],
  Courier: ['Date', 'Apple', 'Strawberry', 'Plum'],
  Carpenter: ['Wheat', 'Date', 'Barley', 'Apple'],
  Beekeeper: ['Almond', 'Raspberry', 'Pistachio', 'Strawberry'],
  Weaver: ['Mint', 'Orange', 'Lemon', 'Coriander'],
  Potter: ['Tomato', 'Onion', 'Potato', 'Carrot'],
  Dyer: ['Tomato', 'Date', 'Apple', 'Plum'],
};
export function requestFor(h, person) {
  const supper = h.farm?.suppers?.[person.id];
  if (supper && supper.plate?.name && Object.hasOwn(byRecipe, supper.plate.name))
    return { name: supper.plate.name, kind: 'dishes', line: 'From our table on day ' + supper.day };
  const prev = h.market.records?.find((r) => r.id === person.id && r.vendor === undefined);
  if (prev) return { name: prev.name, kind: prev.kind, line: 'Like last time, on day ' + prev.day };
  const list = workBaskets[person.job] || workBaskets.Baker;
  const name = list[(person.id + person.lane + h.day - 1) % list.length];
  return { name, kind: 'crops', line: 'First choice' };
}
