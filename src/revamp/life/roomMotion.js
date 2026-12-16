import { orderBounds } from './joinery.js';
import { roomNames, roomLabels, findPiece, designFor, wallHeight } from './furnishings.js';

// The editor packs a 48px plot tightly. On foot the same objects keep their
// native scale, with a 16px passage between even the widest adjacent suites.
export const unit = 8,
  tile = 64,
  cols = 6,
  rows = 4,
  roomWidth = cols * tile,
  roomHeight = rows * tile + wallHeight;
const columns = roomWidth / unit;
const stride = 72;
const visualStep = 86;
export const heading = { up: [0, -unit], left: [-unit, 0], down: [0, unit], right: [unit, 0] };
const doorway = {
  Home: 'Village',
  Hearth: 'Kitchen',
  Studio: 'Workshop',
  Loft: 'Garden',
  Veranda: 'Orchards',
};
export function doors(place) {
  const i = roomNames.indexOf(place),
    n = roomNames.length;
  return [roomNames[(i + n - 1) % n], doorway[place], roomNames[(i + 1) % n]].map((to, k) => ({
    to,
    title: roomLabels[to] || to,
    x: tile * (1 + 2 * k),
    y: wallHeight + unit,
    entry: k === 1 ? null : { x: k === 0 ? roomWidth - tile : tile, y: wallHeight + unit },
  }));
}
export const atPlot = ({ x, y }) =>
  Math.floor(x / tile) + cols * Math.floor((y - wallHeight) / tile);
const pad = (part) => (part === 'left' ? -16 : part === 'right' ? 16 : 0);
export const landing = (index, part, turn = 0) => ({
  x: (index % cols) * tile + tile / 2 + pad(part) * (turn === 2 ? -1 : 1),
  y: wallHeight + (1 + Math.floor(index / cols)) * tile - unit,
});
export const inBounds = ({ x, y }) =>
  x >= unit && x <= roomWidth - unit && y >= wallHeight + unit && y <= roomHeight - unit;
const key = ({ x, y }) => (columns * y) / unit + x / unit;
const position = (k) => ({ x: (k % columns) * unit, y: Math.floor(k / columns) * unit });
const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const mats = new Set(['rug', 'roundrug', 'runner', 'kilim', 'halfmat', 'quilt', 'mat']);
const narrow = new Set([
  'stool',
  'lamp',
  'plant',
  'candleTable',
  'pot',
  'paperlamp',
  'spindle',
  'tallwax',
  'floorlamp',
]);
export function footprint(cell) {
  const piece = findPiece(cell?.item);
  if (!piece) return null;
  const d = designFor(piece.s);
  if (mats.has(d.model)) return null;
  const side = cell.turn % 2 === 1,
    bed = d.group === 'Beds' || d.family?.kind === 'beds';
  let width = d.main ? 27 : narrow.has(d.model) || d.group === 'Lighting' ? 9 : bed ? 18 : 21;
  if (side) width = d.main ? 20 : bed ? 22 : 13;
  if (d.plan) width = orderBounds(d, cell.turn).w / 2 + 3;
  const centre = 32 + (cell.shift || 0);
  return {
    left: cell.railLeft ? 0 : centre - width,
    right: cell.railRight ? 64 : centre + width,
    top: bed ? 14 : d.main ? 19 : 25,
    bottom: 51,
  };
}
export function fieldFor(room) {
  const bounds = Array.from({ length: cols * rows }, (_, i) => footprint(room[i]));
  return ({ x, y }) => {
    if (!inBounds({ x, y })) return false;
    const box = bounds[atPlot({ x, y })];
    if (!box) return true;
    const u = x % tile,
      v = (y - wallHeight) % tile;
    return u < box.left || u > box.right || v < box.top || v > box.bottom;
  };
}
export function route(from, to, clear) {
  if (!clear(from) || !clear(to)) return null;
  const begin = key(from),
    goal = key(to);
  // Stable breadth first search. Straight stretches take priority over
  // otherwise equal zigzags, avoiding a new direction on every footstep.
  const parents = new Int32Array((columns * roomHeight) / unit).fill(-1);
  const queue = [begin];
  parents[begin] = begin;
  for (const k of queue) {
    if (k === goal) {
      const steps = [];
      for (let end = goal; end !== begin; end = parents[end]) steps.push(position(end));
      return steps.reverse();
    }
    const { x, y } = position(k),
      prev = position(parents[k]);
    const choices = [];
    for (const [dx, dy] of Object.values(heading)) {
      const pt = { x: x + dx, y: y + dy };
      const n = key(pt);
      if (parents[n] !== -1 || !clear(pt)) continue;
      const same = dx === x - prev.x && dy === y - prev.y;
      choices.push({ n, score: distance(pt, to) + (same ? 0 : 1) });
    }
    choices.sort((a, b) => a.score - b.score);
    for (const { n } of choices) {
      parents[n] = k;
      queue.push(n);
    }
  }
  return null;
}
const direction = (a, b) => (b.x < a.x ? 'left' : b.x > a.x ? 'right' : b.y < a.y ? 'up' : 'down');
export function createRover(start, clear) {
  let feet = { ...start },
    face = 'up',
    swing = null,
    holding = null,
    once = null;
  let waypoints = [],
    target = null,
    anim = 0;
  function cancel() {
    if (swing && swing.time >= stride / 2) feet = swing.to;
    swing = null;
    holding = null;
    once = null;
    waypoints = [];
    target = null;
  }
  function press(dir, continuous = true) {
    if (!Object.hasOwn(heading, dir)) return;
    if (target) cancel();
    once = dir;
    holding = continuous ? dir : null;
  }
  function release(dir) {
    if (!dir || dir === holding) holding = null;
  }
  function travel(to, job) {
    cancel();
    const path = route(feet, to, clear);
    if (!path) return false;
    waypoints = path;
    target = job;
    return true;
  }
  function advance(ms, reduced = false) {
    let budget = Math.max(0, Math.min(ms, 120));
    let arrived = null;
    if (reduced && target) {
      feet = waypoints.at(-1) || feet;
      waypoints = [];
      swing = null;
    }
    for (let n = 0; n < 4; n++) {
      if (!swing) {
        let next = waypoints.shift();
        if (!next && target) {
          arrived = target;
          target = null;
          face = 'up';
          break;
        }
        const dir = once || holding;
        if (!next && dir) {
          once = null;
          const [dx, dy] = heading[dir];
          face = dir;
          next = { x: feet.x + dx, y: feet.y + dy };
          if (!clear(next)) break;
        }
        if (!next) break;
        face = direction(feet, next);
        swing = { to: next, time: 0 };
      }
      const spent = Math.min(budget, stride - swing.time);
      budget -= spent;
      swing.time += spent;
      anim += spent;
      if (swing.time < stride) break;
      feet = swing.to;
      swing = null;
      if (!budget && holding) break;
    }
    const fraction = swing && !reduced ? swing.time / stride : 0;
    const x = swing ? Math.round(feet.x + (swing.to.x - feet.x) * fraction) : feet.x;
    const y = swing ? Math.round(feet.y + (swing.to.y - feet.y) * fraction) : feet.y;
    return {
      x,
      y,
      dir: face,
      step: swing && !reduced ? Math.floor(anim / visualStep) % 4 : 0,
      index: atPlot(feet),
      arrived,
      trail: target && !reduced ? waypoints : [],
      busy: !!target,
      moving: !!(swing || holding || once || target),
    };
  }
  return {
    press,
    release,
    cancel,
    travel,
    advance,
    position: () => feet,
    near: (to) => distance(feet, to) <= unit,
    clear,
  };
}
