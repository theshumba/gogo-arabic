import { chart, mix } from './routes.js';

export const lodge = { x: 10, y: 6 };
export const directions = [
  { name: 'North', icon: '↑', keys: ['ArrowUp', 'KeyW'], dx: 0, dy: -1 },
  { name: 'West', icon: '←', keys: ['ArrowLeft', 'KeyA'], dx: -1, dy: 0 },
  { name: 'East', icon: '→', keys: ['ArrowRight', 'KeyD'], dx: 1, dy: 0 },
  { name: 'South', icon: '↓', keys: ['ArrowDown', 'KeyS'], dx: 0, dy: 1 },
];

const cell = (x, y) => y * 20 + x;
const same = (a, b) => a.x === b.x && a.y === b.y;
// Terrain sprites and collisions share the same grid. Preserve a path from
// every landmark to the lodge, even on the northernmost strip of shoreline.
export function terrain(site) {
  const pins = chart(site);
  const blocks = new Set();
  for (let y = 2; y <= 9; y++) {
    for (let x = 2; x <= 17; x++) {
      if (
        x === lodge.x ||
        pins.some((p) => p.y === y && x >= Math.min(p.x, lodge.x) && x <= Math.max(p.x, lodge.x))
      )
        continue;
      if (mix(site.seed + cell(x, y) * 7919) % 100 < 46) blocks.add(cell(x, y));
    }
  }
  function clear(x, y) {
    if (x < 2 || x > 17 || y < 1 || y > 9) return false;
    if (y === 1)
      return pins.some(
        (p) => p.y === 1 && x >= Math.min(p.x, lodge.x) && x <= Math.max(p.x, lodge.x)
      );
    return !blocks.has(cell(x, y));
  }
  return { pins, blocks, clear };
}

export function startWalk(site, position) {
  const { x, y } = chart(site)[position] ?? lodge;
  return { x, y, path: [], blocked: false, open: false };
}
export const here = (board, walk) => board.pins.find((p) => same(p, walk));

export function step(board, walk, { dx, dy }) {
  const x = walk.x + dx,
    y = walk.y + dy;
  return board.clear(x, y)
    ? { x, y, path: [], open: false, blocked: false }
    : { ...walk, path: [], blocked: true };
}

// Touch routing follows the same single-tile steps as the keyboard.
export function routeTo(board, walk, target) {
  const queue = [{ x: walk.x, y: walk.y, path: [] }],
    seen = new Set([cell(walk.x, walk.y)]);
  for (const pos of queue) {
    if (same(pos, target)) return { ...walk, path: pos.path, open: false, blocked: false };
    for (const d of directions) {
      const x = pos.x + d.dx,
        y = pos.y + d.dy,
        k = cell(x, y);
      if (!board.clear(x, y) || seen.has(k)) continue;
      seen.add(k);
      queue.push({ x, y, path: [...pos.path, { x, y }] });
    }
  }
  return { ...walk, path: [], blocked: true };
}
export function advance(walk) {
  if (!walk.path.length) return walk;
  const [next, ...path] = walk.path;
  return { ...walk, ...next, path };
}
