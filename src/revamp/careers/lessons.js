import { food } from './lessons/food.js';
import { gardens } from './lessons/gardens.js';
import { makers } from './lessons/makers.js';
import { scholars } from './lessons/scholars.js';
import { travel } from './lessons/travel.js';
import { community } from './lessons/community.js';

// Reading career perks in the garden should not build five thousand nodes.
let sheets;
const cache = new Map();
export function lessons(id) {
  if (!sheets)
    sheets = [food, gardens, makers, scholars, travel, community].flatMap((text) =>
      text.trim().split('\n\n')
    );
  if (!cache.has(id))
    cache.set(
      id,
      sheets[id].split('\n').map((line, tier) => ({
        kind: line[0],
        titles: line.slice(2).split('|'),
        tier,
      }))
    );
  return cache.get(id);
}
export const fieldBenefits = [
  'Two extra moves for gold',
  'Three extra trade tokens',
  'One free hint',
  'The first tool use costs no resource',
];
// Every straight path remains valid. Diagonal entrances at each level
// let a baker reach the late receipt skills from a morning practice path.
// Do not derive this code from text players can translate or rename.
export function entrances(id, index) {
  const level = index % 10;
  if (level === 0) return [];
  const row = Math.floor(index / 10);
  const lane = 1 + ((Math.floor(id / 3 ** ((level - 1) % 5)) + level) % 3);
  return [index - 1, ((row + lane) % 4) * 10 + level - 1];
}
export function prior(book, spec) {
  const known = book.learned?.[spec];
  if (known) return new Set(known);
  const set = new Set();
  for (let row = 0; row < 4; row++)
    for (let k = 0; k < book.ranks[spec * 4 + row]; k++) set.add(row * 10 + k);
  return set;
}
export const canLearn = (id, known, n) =>
  Number.isInteger(n) &&
  n >= 0 &&
  n < 40 &&
  !known.has(n) &&
  (n % 10 === 0 || entrances(id, n).some((i) => known.has(i)));
export function buyNode(book, career, spec, n) {
  const set = prior(book, spec);
  if (!canLearn(career * 3 + spec, set, n)) return null;
  const slot = spec * 4 + Math.floor(n / 10);
  const ranks = book.ranks.map((v, i) => v + Number(i === slot));
  const learned = { ...book.learned, [spec]: [...set, n] };
  return { ranks, learned };
}
export function cleanChoices(book, career) {
  const learned = {};
  for (let spec = 0; spec < 3; spec++) {
    const data = book.learned?.[spec],
      set = new Set();
    if (!Array.isArray(data) || data.length > 40) continue;
    const counts = book.ranks.slice(spec * 4, spec * 4 + 4);
    for (const i of data) {
      if (!canLearn(career * 3 + spec, set, i)) break;
      counts[Math.floor(i / 10)]--;
      set.add(i);
    }
    if (!counts.some(Boolean) && set.size === data.length) learned[spec] = data;
  }
  return learned;
}
