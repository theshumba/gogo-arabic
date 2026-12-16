// A picking is a label on food already in the household, never a second
// stockpile. If a shop, guest or the kitchen uses some, keep only labels
// which still fit the remaining cupboard. Oldest portions are used first.
import { homeCount } from './purchases.js';
import { seedBank, plots } from './catalog.js';
import { nectarKinds } from './fieldwork.js';
const labels = [
  'Hand picked',
  'Season pick',
  'Rich soil',
  'Nursery goal',
  'Mixed grove',
  'Selected fruit',
  'Garden honey',
  'Single bloom',
  'Herd care',
  'Foraged',
];
const foods = ['Honey', 'Egg', 'Milk', 'Wool'];
const cap = 120;
const positive = (n) => Number.isSafeInteger(n) && n > 0;
export const specialPick = (record) =>
  !!record &&
  [
    'Nursery goal',
    'Mixed grove',
    'Selected fruit',
    'Single bloom',
    'Herd care',
    'Rich soil',
  ].includes(record.label);
export function notePicking(farm, name, count, place, i, label = 'Hand picked', bloom = '') {
  if (!count) return;
  farm.pickings ||= [];
  farm.pickings.unshift({ name, count, place, i, day: farm.day, label, bloom });
  if (farm.pickings.length > cap) farm.pickings.length = cap;
}
export function validLots(farm) {
  if (!Array.isArray(farm.pickings)) return [];
  const left = Object.fromEntries(
      Object.keys(farm.crops).map((name) => [name, homeCount(farm, name)])
    ),
    list = [];
  for (const r of farm.pickings.slice(0, cap)) {
    if (
      !r ||
      !positive(r.count) ||
      !positive(r.day) ||
      r.day > farm.day ||
      !plots.includes(r.place) ||
      !Number.isInteger(r.i) ||
      r.i < 0 ||
      r.i >= 20 ||
      typeof r.name !== 'string' ||
      (!Object.hasOwn(seedBank, r.name) && !foods.includes(r.name)) ||
      !labels.includes(r.label) ||
      !positive(left[r.name])
    )
      continue;
    const count = Math.min(left[r.name], r.count);
    const bloom = r.name === 'Honey' && nectarKinds.includes(r.bloom) ? r.bloom : '';
    left[r.name] -= count;
    list.push({ name: r.name, count, place: r.place, i: r.i, day: r.day, label: r.label, bloom });
  }
  return list;
}
export function settlePickings(farm) {
  if (farm.pickings !== undefined) farm.pickings = validLots(farm);
}
export function cropGrade(c, inSeason) {
  if (c.bonus) return 'Nursery goal';
  if (c.soil === 3) return 'Rich soil';
  return inSeason ? 'Season pick' : 'Hand picked';
}
export function produceGrade(cell) {
  if (cell.item === 'Orchard')
    return cell.selected ? 'Selected fruit' : cell.paired ? 'Mixed grove' : 'Hand picked';
  return cell.careLot ? 'Herd care' : 'Hand picked';
}
export function jarLabel(name) {
  return name && name !== 'Wildflower' ? 'Single bloom' : 'Garden honey';
}
export function takePicking(farm, label, n = 1) {
  if (
    !positive(n) ||
    !label ||
    !farm.pickings?.includes(label) ||
    label.count < n ||
    !(farm.crops[label.name] >= n)
  )
    return false;
  label.count -= n;
  farm.crops[label.name] -= n;
  if (!farm.crops[label.name]) delete farm.crops[label.name];
  settlePickings(farm);
  return true;
}
export function fromCrop(r) {
  return r.bloom ? r.bloom.toLowerCase() + ' honey' : r.name;
}
