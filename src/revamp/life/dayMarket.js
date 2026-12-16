import { foodGroup } from './nursery.js';
import { seedBank, kitchenWords } from './catalog.js';
import { specialPick, takePicking } from './pickings.js';
import { stopsFor, streetAreas } from './streetMap.js';
import { WORDS } from '../../data/opening/learning.js';

// Site types share one buying round per day. Rebuilding or moving an
// address never duplicates demand. A selected crop stays in the pantry
// until the host accepts it, so walking away cannot lose a portion.
const wants = {
  Bakery: ['Wheat', 'Grain', 'Egg', 'Milk'],
  'Date store': ['Date'],
  'Fruit stall': ['Orchard', 'Citrus', 'Fruit'],
  'Honey stall': ['Honey'],
  'Weaving room': ['Wool'],
  'Spice shop': ['Herbs', 'Nuts and seeds'],
  Farmhouse: ['Egg', 'Milk', 'Pulses'],
  'Farm kitchen': ['Grain', 'Roots', 'Leaves', 'Summer', 'Pulses', 'Herbs'],
  'Garden hut': ['Roots', 'Summer', 'Leaves'],
  Market: ['All'],
};
export function batchKey(v) {
  return [v.day, v.place, v.i, v.name, v.label, v.bloom].join('/');
}
const accepts = (v, id) => {
  const needs = wants[id];
  return needs?.some(
    (n) => n === 'All' || n === foodGroup(v.name) || n === seedBank[v.name]?.family
  );
};
export function buyerFor(farm, v) {
  const doors = streetAreas.flatMap((place) => stopsFor(farm, place));
  for (const id of Object.keys(wants)) {
    if (!accepts(v, id) || farm.fieldSales?.[id]?.day === farm.day) continue;
    const door = doors.find((d) => d.id === id);
    if (door) return door;
  }
  return null;
}
export function localFood(farm, id) {
  if (farm.fieldSales?.[id]?.day === farm.day || !Object.hasOwn(wants, id)) return [];
  return (farm.pickings || []).filter((v) => accepts(v, id));
}
export const premium = (f, v, id) =>
  (id === 'Market' ? 1 : 3) + (specialPick(v) ? 4 : 0) + Number(f.day === v.day);
export function tagQuestion(v, day) {
  const id =
    kitchenWords[v.name] ||
    kitchenWords[foodGroup(v.name)] ||
    (v.name === 'Wool'
      ? 'suf'
      : ['Milk', 'Egg'].includes(v.name)
        ? 'salla'
        : seedBank[v.name]?.orchard
          ? 'shajara'
          : 'hasad');
  const answer = Object.hasOwn(WORDS, id) ? id : 'hasad';
  const pool = ['qamh', 'tuffah', 'jazar', 'asal', 'basal', 'hadiqa', 'matar', 'tamatim'].filter(
    (k) => k !== answer
  );
  const index = (v.i + day + v.name.length) % pool.length;
  const choices = [pool[index], pool[(index + 3) % pool.length]];
  choices.splice((day + v.i) % 3, 0, answer);
  return { answer, choices };
}
export function sellToHost(farm, act, price) {
  const { place, i, batch, answer } = act;
  const b = streetAreas.includes(place) && stopsFor(farm, place)[i];
  const v = b?.host && localFood(farm, b.id).find((r) => batchKey(r) === batch);
  if (!v) return [null, 'This harvest or buyer is no longer available.'];
  if (tagQuestion(v, farm.day).answer !== answer) return [null, 'Read the label once more.'];
  const paid = price(farm, v.name) + premium(farm, v, b.id);
  if (!takePicking(farm, v)) return [null, 'Choose an available lot.'];
  farm.fieldSales ||= {};
  farm.fieldSales[b.id] = {
    day: farm.day,
    name: v.name,
    paid,
    host: b.host.id,
    visits: (farm.fieldSales[b.id]?.visits || 0) + 1,
  };
  farm.sold++;
  farm.coins += paid;
  if (v.day === farm.day && farm.fresh?.[v.name]) farm.fresh[v.name]--;
  return [farm, b.host.name + ' paid ' + paid + ' coins for ' + v.name + '.'];
}
export function restoreFieldSales(farm) {
  if (farm.fieldSales === undefined) return;
  farm.fieldSales = Object.fromEntries(
    Object.entries(farm.fieldSales || {}).filter(
      ([id, v]) =>
        Object.hasOwn(wants, id) &&
        v &&
        typeof v.name === 'string' &&
        (Object.hasOwn(seedBank, v.name) || ['Honey', 'Milk', 'Egg', 'Wool'].includes(v.name)) &&
        Number.isSafeInteger(v.paid) &&
        v.paid > 0 &&
        Number.isSafeInteger(v.day) &&
        v.day > 0 &&
        v.day <= farm.day &&
        Number.isSafeInteger(v.visits) &&
        v.visits >= 1 &&
        Number.isInteger(v.host) &&
        v.host >= 0
    )
  );
}
