// A 27 by 17 tile court. Leave the four marked railings, the outer circuit
// and the walkways between them open in every district. Each console is a
// painted floor plate. The player never occupies a machine or a water tile.
import { mix } from '../expedition/routes.js';
import { tile, xy, start, stride, path, routes } from './works.js';
export const points = [
  { name: 'North', word: 'shamal', outer: tile(13, 3), inner: tile(13, 5) },
  { name: 'East', word: 'sharq', outer: tile(20, 8), inner: tile(16, 8) },
  { name: 'South', word: 'janub', outer: tile(13, 13), inner: tile(13, 11) },
  { name: 'West', word: 'gharb', outer: tile(6, 8), inner: tile(10, 8) },
];
export const plates = points.flatMap((d) => [d.outer, d.inner]);
export const isMill = (x, y) => x >= 11 && x <= 15 && y >= 6 && y <= 10;
// Coordinates refer to each bridge's row. The second pair lists the
// columns where the middle basin can be crossed from the north and south.
export const plans = [
  ['Four quays', [3, 8, 13], [3, 8, 13], [13], [13]],
  ['Mill bypass', [5, 11], [5, 11], [10, 16], [10, 16]],
  ['The west hook', [5], [7, 10, 13], [11, 15], [13]],
  ['The east hook', [3, 6, 9], [11], [13], [11, 15]],
  ['Crossing lanes', [3, 10], [6, 13], [10], [16]],
  ['Lower landing', [11, 13], [9, 11], [10, 16], [12, 14]],
  ['The long lift', [8], [8], [13, 16], [10, 13]],
  ['The upper forks', [3, 5, 7], [3, 5], [12, 14], [10, 16]],
];
export const layout = (c, phase) => ((c.course % 8) + c.variant + 3 * phase) % plans.length;
const cache = new Map();
export function court(config, phase = 0) {
  const { course, variant } = config;
  const key = [course, variant, phase].join('/');
  if (cache.has(key)) return cache.get(key);
  const seed = mix(routes[course].seed + variant * 1591 + phase * 17);
  const open = new Set(),
    basin = new Set(),
    posts = new Set(),
    bridges = new Set();
  const plan = layout(config, phase);
  const [, left, right, top, bottom] = plans[plan];
  for (let y = 3; y <= 14; y++)
    for (let x = 4; x <= 22; x++) {
      const p = tile(x, y);
      if (isMill(x, y)) continue;
      // All consoles are connected to the governor walk. Some plans have
      // no straight route. Altering a layout changes both bridges and costs.
      const deck = x >= 10 && x <= 16 && y >= 5 && y <= 11;
      if (x === 8 || x === 18) {
        if ((x === 8 ? left : right).includes(y)) {
          bridges.add(p);
          open.add(p);
        } else basin.add(p);
        continue;
      }
      if ((y === 4 || y === 12) && x >= 10 && x <= 16) {
        if ((y === 4 ? top : bottom).includes(x)) {
          open.add(p);
          bridges.add(p);
        } else basin.add(p);
        continue;
      }
      if (
        p === start ||
        deck ||
        ([6, 20].includes(x) && y <= 13) ||
        ([3, 13].includes(y) && x >= 6 && x <= 20)
      ) {
        open.add(p);
        continue;
      }
      if (y === 14 || [4, 22].includes(x)) {
        basin.add(p);
        continue;
      }
      const crossings = x < 13 ? left : right;
      if (crossings.includes(y) && [7, 9, 17, 19].includes(x)) {
        open.add(p);
        continue;
      }
      const mark = mix(seed + p * 173);
      if ((x === 9 || x === 17) && [4, 12].includes(y)) basin.add(p);
      else if (
        ((plan === 2 && x < 13) || (plan === 3 && x > 13) || plan === 6) &&
        x !== 5 &&
        x !== 21
      )
        basin.add(p);
      else if (mark % 11 < (course % 8 === 5 ? 5 : 2)) posts.add(p);
      else if (mark % 3 === 0 || x === 9 || x === 17) basin.add(p);
      else open.add(p);
    }
  const seen = new Set([start]);
  for (const here of seen)
    for (const d of Object.values(stride)) {
      const next = here + d;
      if (open.has(next)) seen.add(next);
    }
  for (const p of open) if (!seen.has(p)) posts.add(p);
  const result = { open: seen, basin, posts, bridges, seed, phase, plan };
  if (cache.size >= 64) cache.clear();
  cache.set(key, result);
  return result;
}
export function approach(c, phase, p, q) {
  return path(court(c, phase).open, p, q);
}
export const crewBanks = [
  ...Array.from({ length: 2 }, (_, side) =>
    Array.from({ length: 10 }, (_, i) =>
      tile((side ? 26 : 0) + (side ? -2 : 2) * (i % 2), 4 + Math.floor(i / 2) * 2)
    )
  ),
  [tile(0, 14), tile(2, 14), ...Array.from({ length: 8 }, (_, i) => tile(4 + i, 16))],
  [tile(26, 14), tile(24, 14), ...Array.from({ length: 8 }, (_, i) => tile(22 - i, 16))],
];
export function workerHome(i) {
  const bank = i % 4;
  // Smaller groups occupy central stations before spreading along the banks.
  return crewBanks[bank][[4, 1, 6, 8, 2, 5, 0, 3, 7, 9][Math.floor(i / 4)]];
}
export const at = (p) => xy(p).map((z) => z * 16);
export function compass(p) {
  const [x, y] = xy(p);
  return Math.abs(x - 13) > Math.abs(y - 8) ? (x > 13 ? 1 : 3) : y > 8 ? 2 : 0;
}
