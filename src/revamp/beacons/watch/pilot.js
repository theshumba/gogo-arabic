import { layout, winds, neighbour, xOf, yOf } from './lanes.js';

// A single beat pays for a move, a climb at rest, a mooring or a winch turn.
// An updraft fills the glider. A lock admits a boat on high water. A winding
// wheel lowers the next bridge. A slow manual crossing is always possible.
export const names = ['North', 'Middle', 'South'];
export const gates = ['Cloud bank', 'Tide gate', 'Lifting bridge'];
export const engines = ['Glider', 'Sailing boat', 'Handcart'];
export const holds = ['Climb', 'Wait', 'Wind rope'];
export const limits = [
  'Climb twice or fly over a spiral.',
  'Wait for high tide.',
  'Wind the rope three times or use a wheel.',
];
export const maxOrders = 240;
export function chart(col, stage, target, season = 0, works = [], kit = 0) {
  const b = layout(col, stage);
  const stock = works.includes(0),
    shelter = works.includes(1),
    light = works.includes(2);
  // The last crew can send a rope (save a turn on gates) or a screen (steady the wind).
  return {
    ...b,
    target,
    season: season % 4,
    stock,
    shelter,
    light,
    kit,
    limit: stage === 0 ? 2 : stage === 2 ? 3 : 0,
    offset: (col + season + stage) % 4,
    reversed: season % 4 >= 2,
    ripple: stage === 1 ? 2 : 1,
  };
}
export function launchPoint(b) {
  return { pos: b.start, charge: b.light ? b.limit : 0, picked: false, clock: b.offset, steps: 0 };
}
export const flood = (b, g) => g.clock < (b.kit === 1 ? 3 : 2);
export function passes(b, g, n) {
  if (n < 0 || b.mask[n] === '#') return false;
  return b.mask[n] !== '=' || (b.stage === 1 ? flood(b, g) : g.charge >= b.limit);
}
export const atPost = (b, g) => b.posts.indexOf(g.pos);
export const returned = (b, g) => g.picked && g.pos === b.end;
export function drift(b, n) {
  const k = winds.indexOf(b.mask[n]);
  return k < 0 ? k : b.reversed ? (k + 2) % 4 : k;
}
export function steady(b, g) {
  return !!(b.kit === 2 || (b.shelter && g.steps < 6) || (b.stage === 1 && g.picked));
}
export function ride(b, g, order) {
  if (returned(b, g)) return g;
  const wait = order === 4,
    next = neighbour(g.pos, order),
    open = wait || passes(b, g, next);
  let pos = open ? next : g.pos,
    charge = g.charge;
  let wave = -1,
    missed = -1,
    message = '';
  let picked = g.picked;
  const post = atPost(b, g);
  if (!open) {
    message =
      b.mask[next] === '='
        ? gates[b.stage] + '. ' + limits[b.stage]
        : 'No passage. Steer around it.';
  } else if (wait && post >= 0 && !picked) {
    if (post === b.target) {
      picked = true;
      if (b.stock) charge = b.limit;
      message = 'Together. Head for the chequered arch.';
    } else {
      missed = post;
      message = 'The call came from another post.';
    }
  } else if (wait) {
    if (b.stage !== 1) charge = Math.min(b.limit, charge + 1 + Number(b.kit === 1));
  } else {
    if (b.mask[next] === '=') charge = 0;
    if (['T', '*'].includes(b.mask[next])) charge = b.limit;
    const current = drift(b, pos);
    if (current >= 0 && !steady(b, g)) {
      const other = neighbour(pos, current);
      // Drift can never smuggle a boat past a lock or consume a second span.
      if (passes(b, g, other) && b.mask[other] !== '=') {
        wave = pos;
        pos = other;
        if (['T', '*'].includes(b.mask[pos])) charge = b.limit;
      }
    }
  }
  const now = {
    pos,
    charge,
    picked,
    clock: (g.clock + 1) % 4,
    steps: g.steps + 1,
    wave,
    missed,
    message,
  };
  if (!message && pos === b.end && !picked)
    now.message = 'A crew is still waiting. Meet them at one of the three posts.';
  return now;
}
export function replay(b, orders) {
  let g = launchPoint(b);
  for (const code of orders) g = ride(b, g, +code);
  return g;
}
export function path(b, start, goal = null) {
  // Earliest safe schedule, including tide phase, remaining charge and shelter expiry.
  const hit = goal === null ? (g) => returned(b, g) : (g) => g.pos === goal;
  if (hit(start)) return '';
  const q = [start],
    paths = [''],
    seen = new Set();
  const key = (g) =>
    (((g.pos * 2 + Number(g.picked)) * 4 + g.clock) * 4 + g.charge) * 7 +
    (b.shelter ? Math.min(6, g.steps) : 0);
  seen.add(key(start));
  for (let i = 0; i < q.length; i++) {
    const g = q[i];
    for (const dir of [0, 3, 1, 2, 4]) {
      if (dir !== 4 && !passes(b, g, neighbour(g.pos, dir))) continue;
      const j = ride(b, g, dir);
      if (j.missed >= 0) continue;
      const k = key(j);
      if (seen.has(k)) continue;
      if (hit(j)) return paths[i] + dir;
      seen.add(k);
      q.push(j);
      paths.push(paths[i] + dir);
    }
  }
  return null;
}
export function report(b, g) {
  const coords = (n) => 'column ' + (xOf(n) + 1) + ', row ' + (yOf(n) + 1);
  return (
    [
      engines[b.stage] + ' at ' + coords(g.pos),
      ...b.posts.map((p, j) => names[j] + ' post at ' + coords(p)),
      'Arch at ' + coords(b.end),
    ].join('. ') + '.'
  );
}
