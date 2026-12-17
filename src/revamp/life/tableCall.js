import { WORDS } from '../../data/opening/learning.js';
import { neighbours, wares } from '../town/town.js';
import { byRecipe, kitchenWords, findPiece, designFor } from './catalog.js';
import { roomPlans, furnish } from './addresses.js';
import { foodGroup } from './nursery.js';
import { latestPlate, cleanPlate } from './dishLabels.js';
import { specialPick, fromCrop } from './pickings.js';
import { stopsFor, streetAreas } from './streetMap.js';
import { gain } from './workshop.js';

// A site's work sets the shared menu. A resident will also welcome a dish
// using a favourite food from Town square. Eligible gifts draw on actual
// ingredient stock types, and never award language points or extra visits.
const menus = {
  House: ['Breakfast', 'Hearth', 'Cold table', 'Dessert'],
  Bakery: ['Bakery', 'Breakfast', 'Drinks'],
  'Date palm': ['Drinks', 'Preserves', 'Dessert'],
  'Date store': ['Preserves', 'Dessert', 'Bakery'],
  'Fruit tree': ['Cold table', 'Drinks', 'Breakfast'],
  'Fruit stall': ['Dessert', 'Cold table', 'Preserves'],
  Market: ['Hearth', 'Preserves', 'Drinks', 'Bakery'],
  'Spice shop': ['Drinks', 'Bakery', 'Hearth'],
  Farmhouse: ['Breakfast', 'Hearth', 'Bakery'],
  'Honey stall': ['Bakery', 'Drinks', 'Dessert'],
  'Farm kitchen': ['Hearth', 'Cold table', 'Breakfast'],
};
const staples = {
  Bakery: 'Flour',
  Drinks: 'Sugar',
  'Cold table': 'Oil',
  Hearth: 'Onion',
  Breakfast: 'Egg',
  Dessert: 'Milk',
  Preserves: 'Lemon',
};
const whole = ['Breakfast', 'Hearth', 'Cold table', 'Dessert', 'Bakery', 'Drinks', 'Preserves'];
const means = {
  'Window kitchen': 'I could see your lamp from here. The water glass is just where I like it.',
  'Kitchen round': 'I saw you lay out every ingredient first. That’s how I learnt, too.',
  Hearth: 'You let it settle before you brought it over.',
  'Pastry board': 'I’ll take the piece on the corner. That crisp edge is my favourite.',
  'Measured pour': 'Two cups ready, and we can pass the jug around.',
};
export function houseCall(farm, door, name) {
  const { host, id } = door;
  const menu = menus[id] || whole;
  const category = menu[(farm.day - 1) % menu.length];
  const recipe = byRecipe[name],
    plate = latestPlate(farm, name);
  const word = wares[host.like];
  const favourite =
    !!recipe &&
    ['tamr', 'khubz', 'shay', 'asal'].includes(word) &&
    (Object.keys(recipe.ingredients).some((s) => kitchenWords[foodGroup(s)] === word) ||
      (word === 'khubz' && ['Bread', 'Flatbread'].includes(recipe.method)) ||
      (word === 'shay' && recipe.method === 'Tea'));
  const wanted = recipe?.category === category || favourite;
  const prepared = !!plate && (!!plate.picking || plate.style !== 'Kitchen');
  const memory = farm.suppers?.[host.id];
  const gift = prepared && wanted && memory?.giftDay !== farm.day ? staples[category] : '';
  const count = gift ? (specialPick(plate.picking) ? 2 : 1) : 0;
  return { category, favourite, wanted, prepared, memory, gift, count };
}
function findDiningSpot(room) {
  const tables = [];
  for (const [i, piece] of Object.entries(room.pieces)) {
    const d = designFor(findPiece(piece.item)?.s);
    if (!d?.slots || !['serve', 'tea'].includes(d.use)) continue;
    tables.push({ i: +i, shape: d.shape });
  }
  return tables.find((t) => /table/i.test(t.shape)) || tables[0];
}
export function tastingRooms(farm, name) {
  if (!name || !farm.dishes[name] || !Object.hasOwn(byRecipe, name)) return [];
  const result = [];
  for (const area of streetAreas) {
    for (const door of stopsFor(farm, area)) {
      if (!door.host || !Object.hasOwn(roomPlans, door.id)) continue;
      const room = door.cell.inside || furnish(roomPlans[door.id]);
      if (room.lastMeal?.day === farm.day) continue;
      const spot = findDiningSpot(room);
      if (!spot) continue;
      const call = houseCall(farm, door, name);
      const score = 4 * Number(!!call.gift) + 2 * Number(call.wanted) + Number(call.favourite);
      result.push({ ...call, door, spot, score });
    }
  }
  return result.sort((a, b) => b.score - a.score);
}
export function sharedMeal(farm, door, meal, call) {
  if (!meal.plate) return '';
  const id = door.host.id;
  const { gift, count, memory, favourite } = call;
  if (gift) gain(farm.crops, gift, count);
  farm.suppers ||= {};
  const record = {
    day: farm.day,
    plate: meal.plate,
    visits: (memory?.visits || 0) + Number(memory?.day !== farm.day),
    giftDay: gift ? farm.day : memory?.giftDay || 0,
    favourite,
  };
  if (gift) {
    record.gift = gift;
    record.count = count;
  }
  farm.suppers[id] = record;
  return gift ? ' Took home ' + count + ' ' + gift.toLowerCase() + '.' : '';
}
export function replyFor(record) {
  const { plate } = record,
    source = plate.picking;
  if (source?.bloom)
    return (
      'I can taste the ' + fromCrop(source) + '. Leave me the label so I can ask for it next time.'
    );
  if (source?.label === 'Mixed grove' || source?.label === 'Selected fruit')
    return (
      'Which tree was that ' +
      source.name.toLowerCase() +
      ' from? Let’s mark it on the orchard map.'
    );
  if (source?.label === 'Herd care')
    return 'I remember watching you tend the herd. I’ll bring the basket back to the pasture.';
  if (source?.label === 'Foraged')
    return 'Was that from the gathering path? Show me the way when we finish.';
  if (['Milk', 'Egg'].includes(source?.name))
    return 'Fresh from the ranch. Keep the basket here while we eat.';
  if (source)
    return (
      'You grew the ' +
      (foodGroup(source.name) === source.name ? source.name.toLowerCase() : source.name) +
      ' for this? Save me a little for tomorrow.'
    );
  if (record.favourite)
    return 'You remembered my favourite. I left the best seat by the window for you.';
  return means[plate.style] || 'I’ll bring out an extra plate. Sit with me for a while.';
}
export function restoreSuppers(farm) {
  if (farm.suppers === undefined) return;
  const clean = {};
  for (const [key, v] of Object.entries(farm.suppers || {})) {
    if (
      String(+key) !== key ||
      !neighbours[key] ||
      !v ||
      !Number.isSafeInteger(v.day) ||
      v.day < 1 ||
      v.day > farm.day ||
      !Number.isSafeInteger(v.visits) ||
      v.visits < 1 ||
      v.visits > v.day
    )
      continue;
    const plate = cleanPlate(v.plate, v.day);
    if (!plate) continue;
    const giftDay =
      Number.isSafeInteger(v.giftDay) && v.giftDay >= 1 && v.giftDay <= v.day ? v.giftDay : 0;
    const item = { plate, day: v.day, visits: v.visits, giftDay, favourite: v.favourite === true };
    if (giftDay === v.day && Object.values(staples).includes(v.gift) && [1, 2].includes(v.count)) {
      item.gift = v.gift;
      item.count = v.count;
    }
    clean[key] = item;
  }
  farm.suppers = clean;
}

export const placeCards = (recipe, plate) => {
  const names = [
    plate?.picking?.name,
    recipe.ingredient,
    ...Object.keys(recipe.ingredients),
  ].filter(Boolean);
  const ids = names
    .map((name) => kitchenWords[foodGroup(name)])
    .filter((id) => Object.hasOwn(WORDS, id));
  if (['Bread', 'Flatbread'].includes(recipe.method)) ids.push('khubz');
  if (recipe.method === 'Tea') ids.push('shay');
  if (recipe.method === 'Coffee') ids.push('qahwa');
  const setting =
    recipe.category === 'Bakery'
      ? ['siniyya', 'mandil', 'tabaq']
      : recipe.category === 'Drinks'
        ? ['siniyya', 'milaqa', 'maa']
        : ['milaqa', 'maida', 'tabaq'];
  const unique = [...new Set(ids)].slice(0, 2);
  const offset = recipe.name.length % 3;
  for (let i = 0; unique.length < 3 && i < 3; i++) unique.push(setting[(i + offset) % 3]);
  if (unique.length < 3) unique.push('tawila');
  return [...new Set([...unique, 'tawila', 'mandil', 'milaqa'])].slice(0, 3);
};
