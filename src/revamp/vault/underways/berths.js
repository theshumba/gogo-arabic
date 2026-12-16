// Reserve water outside the walking deck, its widening piers and every
// possible bridge for the cargo and dispatch boats. Never paint a hull or
// an occupant over the player, even if the shortcut opens mid-trip.
import { tile } from '../works.js';
import { mix } from '../../expedition/routes.js';
import { neighbours } from '../../town/town.js';
const spots = new WeakMap();
export function berthPoints(m) {
  if (spots.has(m.footing)) return spots.get(m.footing);
  const used = new Set([...m.open, ...m.bridges.flat()]);
  const fits = (x, y, w, h) => {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) if (used.has(tile(i, j))) return false;
    return true;
  };
  const berths = [],
    list = [];
  for (let j = 6; j < 13; j++)
    for (let i = 2; i <= 22; i++) list.push([i, j, mix(m.seed + tile(i, j))]);
  list.sort((a, b) => a[2] - b[2]);
  for (const [width, height, limit] of [
    [4, 3, 1],
    [3, 3, 2],
    [2, 2, 4],
  ]) {
    for (const [x, y] of list) {
      if (berths.length >= limit) break;
      if (x + width > 25 || y + height > 14 || !fits(x, y, width, height)) continue;
      berths.push([x * 16, y * 16, width * 16, height * 16]);
      for (let j = y - 1; j < y + height + 1; j++)
        for (let i = x - 1; i < x + width + 1; i++) used.add(tile(i, j));
    }
  }
  spots.set(m.footing, berths);
  return berths;
}
export function drawBerths(k, m, r) {
  const { box, b, rail, frame, oval, ray, person, glow, vine, banner } = k;
  const berths = berthPoints(m);
  const shape = r.config.machine % 10;
  berths.forEach(([x, y, w, h], index) => {
    const u = x + w / 2,
      v = y + h - 8;
    if (w < 48) {
      if ((index + shape) % 2 === 0) {
        oval(u, v, 12, 4, 'abyss');
        box(u - 7, v - 12, 14, 14, 'bark');
        box(u - 8, v - 15, 16, 7, 'grain');
        b(u - 6, v - 14, 12, 1, 'straw');
        b(u - 5, v - 5, 10, 1, 'straw');
        b(u - 5, v - 3, 10, 1, 'oak');
        if (shape % 3 === 0) {
          b(u - 2, v - 21, 4, 7, 'ink');
          b(u - 1, v - 20, 2, 5, 'gold');
          glow(u, v - 18, 9, 'amber');
        } else vine(u, v - 10, 9);
      } else {
        oval(u, v, 11, 3, 'wave');
        oval(u, v - 3, 8, 5, 'jade');
        oval(u - 1, v - 4, 5, 4, 'mint');
        for (let i = -1; i < 2; i++) {
          b(u + i * 4, v - 11, 1, 7, 'lemon');
          b(u + i * 4 - 1, v - 11 - i, 3, 4, 'blush');
        }
      }
      return;
    }
    const z = v - 3 - (frame % 9 < 4 ? 1 : 0);
    oval(u, v, w / 2 - 2, 5, 'abyss');
    oval(u, z, w / 2 - 5, 6, 'ink');
    oval(u, z - 2, w / 2 - 6, 6, 'grain');
    oval(u, z - 4, w / 2 - 8, 5, 'bark');
    if (index === 0) {
      const row = neighbours[(m.seed + 211) % neighbours.length].row;
      person(u - 15, z - 18, row, r.cleared ? 'right' : 'up', 0);
    }
    if (index === 0 && (shape === 1 || shape === 4 || shape === 8)) {
      for (const u1 of [x + 7, x + w - 10]) rail(u1, z - 30, 3, 27);
      rail(x + 4, z - 33, w - 8, 4);
      for (let j = 0; j < w - 8; j += 5)
        b(x + 4 + j, z - 32, 4, j % 2 === 0 ? 5 : 6, j % 2 ? 'ivory' : banner);
      b(u + 5, z - 24, 2, 9, 'ink');
      box(u + 3, z - 16, 6, 8, 'gold');
      glow(u + 6, z - 14, 10, 'amber');
    } else if (index === 0 && (shape === 2 || shape === 9)) {
      for (let i = 0; i < 3; i++) {
        box(u + 2, z - 6 - i * 5, 15, 6, i === 1 ? 'ironMid' : 'ironLight');
      }
      b(u + 5, z - 15, 2, 12, 'bark');
      b(u + 12, z - 15, 2, 12, 'bark');
    } else if (r.aided || shape === 3 || shape === 7 || index === 1) {
      const crate = u + (index === 1 ? -7 : 2);
      box(crate, z - 16, 14, 14, 'grain');
      ray(crate + 2, z - 14, crate + 10, z - 6, 'straw', 2);
      ray(crate + 2, z - 6, crate + 10, z - 14, 'oak', 2);
      if (index === 1) rail(u - 12, z - 19, 24, 5);
    } else {
      b(u + 2, z - 31, 2, 26, 'bark');
      for (let i = 0; i < 17; i++)
        b(u + 4, z - 28 + i, 1 + Math.floor(i * 0.84), 1, i % 9 === 0 ? banner : 'cream');
      b(u - 5, z - 31, 9, 3, banner);
    }
    b(x + 7, z - 3, w - 14, 3, 'oak');
    b(x + 8, z - 3, w - 16, 1, 'straw');
    b(x + 13, v + 4, w - 26, 1, 'pool');
    b(x + 16, v + 5, w - 30, 1, 'wave');
  });
}
