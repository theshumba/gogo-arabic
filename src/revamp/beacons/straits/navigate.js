// Route weights reward clear stretches while avoiding temporary slow ground.
// Walking through another crew is legal. The rings compare effort, never contact.
import { course, distance, offsets } from './coast.js';

function nextCell(b, a, n, i) {
  const delta = offsets[i];
  let next = n + delta;
  if (b.open.has(next)) return next;
  if (!a.rig || b.d.region === 1) return null;
  // A leap is a straight crossing, never a diagonal or a wrap at a border.
  for (let j = 1; j <= (b.d.region === 2 ? 3 : 2); j++) {
    if (next % 25 === 0 || next % 25 === 24 || next < 50 || next >= 350) return null;
    next += delta;
    if (b.open.has(next)) return next;
  }
  return null;
}
export function forward(g, a, dir) {
  return nextCell(course(g.district), a, a.pos, dir);
}
export function quick(g, a, n, dir) {
  const b = course(g.district);
  return b.fast.has(n) && (dir === g.wind || (a.rig > 0 && b.d.region === 1));
}
export function slowed(g, a, n) {
  return g.rough && course(g.district).soft.has(n) && a.rig === 0 && a.surge === 0 && !a.duration;
}
// Small integer edge costs enable a bucket queue. Each field retains at most
// 24 goal maps, no matter how long a season is played.
const memo = new WeakMap();
function distances(g, b, target, a) {
  let cache = memo.get(b);
  if (!cache) {
    cache = new Map();
    memo.set(b, cache);
  }
  const key = [
    target,
    g.wind,
    Number(g.rough),
    Number(a.surge > 0 || a.duration > 0),
    Number(a.rig > 0),
  ].join('/');
  if (cache.has(key)) return cache.get(key);
  const d = new Int16Array(375);
  d.fill(30000);
  const q = [[target]];
  d[target] = 0;
  for (let k = 0; k < q.length; k++) {
    if (!q[k]) continue;
    for (const n of q[k]) {
      if (d[n] !== k) continue;
      for (const next of b.links[n]) {
        const fee =
          4 +
          Number(slowed(g, a, n)) * 4 -
          Number(quick(g, a, next, offsets.indexOf(n - next))) * 2;
        if (d[next] <= k + fee) continue;
        d[next] = k + fee;
        (q[k + fee] ??= []).push(next);
      }
    }
  }
  if (cache.size >= 24) cache.delete(cache.keys().next().value);
  cache.set(key, d);
  return d;
}
export function courseHeading(g, a, target) {
  const b = course(g.district);
  if (a.pos === target || !b.open.has(target)) return null;
  const d = distances(g, b, target, a);
  let best = 1e6,
    result = null;
  for (let i = 0; i < 4; i++) {
    const n = nextCell(b, a, a.pos, i);
    if (n == null || d[n] >= d[a.pos]) continue;
    const cost =
      d[n] +
      Number(slowed(g, a, n)) * 4 -
      Number(quick(g, a, a.pos, i)) * 2 +
      (a.dir === i ? 0 : 0.1);
    if (cost < best) {
      best = cost;
      result = i;
    }
  }
  return result;
}
export function trace(g, a, target) {
  if (target == null) return [];
  const path = [];
  for (let i = 0; i < 64 && a.pos !== target; i++) {
    const dir = courseHeading(g, a, target);
    if (dir === null) break;
    const n = forward(g, a, dir);
    path.push(n);
    a = { ...a, pos: n, dir, rig: distance(a.pos, n) > 1 ? 0 : Math.max(0, a.rig - 1) };
  }
  return path;
}
