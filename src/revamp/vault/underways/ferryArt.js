import { mix } from '../../expedition/routes.js';

import { kit } from './ink.js';
import { waterway, point, passenger } from './channels.js';
const skin = [
  'straw',
  'coral',
  'ironLight',
  'ice',
  'violet',
  'blush',
  'silver',
  'amber',
  'lemon',
  'mint',
];
function edge(k, night, phase) {
  const { b, box, rail, shade, wall, trim, rim, banner, frame } = k;
  b(0, 0, 432, 32, shade);
  for (let i = 0; i < 18; i++) {
    const x = i * 24;
    box(x, 0, 24, 30, wall);
    box(x + 2, 1, 20, 25, trim, shade);
    b(x + 3, 3, 18, 2, rim);
    for (let j = 0; j < 2; j++) {
      const u = x + 5 + j * 8;
      k.oval(u + 2, 11, 3, 4, 'ink');
      b(u - 1, 11, 7, 8, 'ink');
      b(u, 11, 4, 6, night ? 'amber' : 'inlet');
      b(u + 2, 11, 1, 6, 'grain');
    }
    b(x + 4, 21, 15, 2, banner);
    if (i % 5 === 0) k.lamp(x + 23, 10, 7);
  }
  rail(0, 24, 432, 7, trim);
  b(0, 223, 432, 49, shade);
  for (let j = 0; j < 4; j++)
    for (let x = -10 * (j % 2); x < 432; x += 25) {
      b(x, 227 + j * 11, 24, 10, wall);
      b(x + 1, 228 + j * 11, 21, 2, trim);
    }
  for (let i = 0; i < 6; i++) {
    const x = 8 + i * 72;
    rail(x + 1, 234, 6, 35);
    rail(x + 48, 234, 6, 35);
    rail(x - 2, 230, 59, 6, 'grain');
    for (let j = 0; j < 7; j++) {
      const u = x + j * 8;
      b(u, 236, 8, 13, j % 2 ? banner : 'cream');
      b(u, 246, 8, 2, 'bark');
      b(u + 1, 247, 6, 2, j % 2 ? banner : 'cream');
    }
    if (i % 2 === phase) k.lamp(x + 19, 252, 8);
    else k.vine(x + 17, 248, 15 + (frame % 2));
  }
  for (const x of [0, 408]) {
    b(x, 31, 24, 194, 'ink');
    for (let j = 0; j < 12; j++) {
      const y = 31 + j * 16;
      b(x + 1, y, 22, 15, trim);
      b(x + 1, y, 22, 2, rim);
      b(x + 5, y + 4, 9, 2, wall);
      if (j % 4 === 1) {
        rail(x + 1, y - 7, 22, 5, wall);
        k.lamp(x + 11, y + 3, 5);
      } else if (j % 4 === 0) k.vine(x + 19, y, 16);
    }
  }
}
function island(k, x, y, type, shape, index) {
  const { b, box, rail, oval, ray, vine, trim, rim, shade, wall } = k;
  box(x, y, 32, 32, shade);
  b(x + 1, y + 1, 30, 26, trim);
  b(x + 1, y + 1, 30, 2, rim);
  b(x + 1, y + 24, 30, 3, wall);
  b(x + 2, y + 28, 28, 1, trim);
  for (let i = 1; i < 4; i++) b(x + 1, y + i * 6, 30, 1, wall);
  if (type !== '#') {
    rail(x + 1, y + 20, 30, 6);
    for (const u of [x + 2, x + 25]) {
      box(u, y + 14, 5, 9, 'oak');
      b(u + 1, y + 15, 3, 2, 'straw');
    }
    return;
  }
  const mode = (shape + index) % 7;
  if (mode === 0 || mode === 1) {
    box(x + 5, y + 9, 22, 14, 'umber');
    b(x + 5, y + 8, 22, 4, 'grain');
    b(x + 6, y + 9, 20, 1, 'straw');
    for (let j = 0; j < 6; j++) {
      const u = x + 6 + j * 4;
      oval(u, y + 8 - (j % 2) * 3, 6, 5, 'kelp');
      oval(u, y + 6 - (j % 2) * 3, 4, 4, mode ? 'jade' : 'mint');
      b(u - 1, y + 3 - (j % 2) * 3, 3, 2, 'lemon');
    }
    vine(x + 7, y + 12, 14);
  } else if (mode === 2 || mode === 3) {
    for (let i = 0; i < 3; i++) {
      const u = x + 3 + (i === 2 ? 7 : i * 13),
        v = y + (i === 2 ? 2 : 12);
      box(u, v, 13, 13, 'grain');
      ray(u + 1, v + 2, u + 10, v + 10, 'straw', 2);
      ray(u + 1, v + 10, u + 10, v + 2, 'oak', 2);
    }
  } else if (mode === 4) {
    oval(x + 16, y + 20, 11, 5, 'ink');
    oval(x + 16, y + 18, 10, 5, 'grain');
    for (let l = 0; l < 3; l++) {
      oval(x + 16, y + 16 - 3 * l, 9, 4, 'bark');
      oval(x + 16, y + 15 - 3 * l, 9, 3, 'straw');
      oval(x + 16, y + 15 - 3 * l, 4, 2, 'bark');
    }
    b(x + 14, y + 2, 4, 8, 'ink');
    b(x + 15, y + 3, 2, 6, 'gold');
  } else {
    rail(x + 8, y + 4, 16, 19, wall);
    rail(x + 5, y + 2, 22, 6, trim);
    box(x + 11, y + 8, 10, 10, mode === 5 ? 'inlet' : 'night');
    if (mode === 5) {
      b(x + 13, y + 9, 5, 16, 'wave');
      b(x + 15, y + 9, 2, 16, 'ice');
    } else {
      k.lamp(x + 16, y + 9, 4);
    }
  }
}
function current(k, x, y, arrow) {
  const { ray, frame } = k,
    d = ['>', 'v', '<', '^'].indexOf(arrow);
  const a = [1, 0, -1, 0][d],
    b = [0, 1, 0, -1][d];
  for (let j = -1; j <= 1; j++)
    for (const v of [-1, 1]) {
      const u = x + 16 + (j * 7 + (frame % 5)) * a,
        w = y + 16 + (j * 7 + (frame % 5)) * b;
      ray(u, w, u - 4 * a + 5 * b * v, w - 4 * b + 5 * a * v, j ? 'pool' : 'ice', 2);
    }
}
function dock(k, x, y, active) {
  const { b, rail } = k;
  for (let i = 0; i < 4; i++) rail(x + 4 + i * 6, y + 3, 6, 24);
  b(x + 3, y + 15, 26, 4, active ? 'lemon' : 'cream');
  b(x + 14, y + 6, 4, 19, active ? 'lemon' : 'cream');
}
function lock(k, x, y, open, vertical) {
  const { box, b, rail, frame } = k;
  for (let i = 0; i < 2; i++) {
    const u = x + (vertical ? 0 : i * 24),
      v = y + (vertical ? i * 24 : 0);
    rail(u, v, vertical ? 32 : 8, vertical ? 8 : 32);
  }
  if (open) return;
  for (let i = 0; i < 4; i++) {
    const u = x + 4 + i * 7;
    if (vertical) box(u, y + 4, 5, 25, 'ironLight');
    else box(x + 4, y + 4 + i * 7, 25, 5, 'ironLight');
  }
  box(x + 9, y + 10, 15, 13, 'rust');
  b(x + 11, y + 15, 11, 3, frame % 8 < 4 ? 'amber' : 'gold');
}
function hull(k, x, y, r, row, passenger) {
  const { oval, b, person, frame } = k,
    shape = r.config.machine % 10;
  const u = x + 16,
    v = y + 22 + Number(frame % 9 < 4);
  oval(u, v + 4, 15, 5, 'pool');
  oval(u, v + 3, 15, 5, 'ice');
  oval(u, v + 1, 15, 6, 'ink');
  oval(u, v, 14, 6, 'oak');
  oval(u, v - 2, 13, 4, 'bark');
  person(x + 1, y + 5, row, r.ferry.dir || 'right', 0, r.fit);
  if (r.ferry.load !== null) person(x + 15, y + 5, passenger, 'left');
  else {
    b(x + 20, y + 4, 2, 14, 'ink');
    for (let i = 0; i < 10; i++)
      b(x + 22, y + 5 + i, 1 + Math.floor(i * 0.8), 1, i % 6 ? skin[shape] : 'white');
  }
  b(x + 2, v - 2, 28, 4, shape % 2 ? 'grain' : 'bark');
  b(x + 3, v - 3, 26, 2, 'straw');
  b(x + 5, v + 1, 22, 2, skin[shape]);
  b(x + 11, v + 4, 10, 1, 'oak');
}

export function drawFerry(canvas, cast, r, row = 0, frame = 0, t = 1) {
  const shape = r.config.machine % 10,
    c = waterway(r.config, r.phase),
    f = r.ferry;
  const k = kit(canvas.getContext('2d'), cast, frame, shape);
  const { b, person } = k;
  const dark = shape === 4 || r.phase === 1;
  b(0, 0, 432, 272, dark ? 'inlet' : 'water');
  for (let i = 0; i < 442; i++) {
    const n = mix(i + 49 * shape),
      x = ((n % 432) + (i % 2 ? 1 : -1) * Math.floor(frame / 3) + 43200) % 432;
    b(
      x,
      30 + (n % 195),
      3 + (n % 14),
      1 + (n % 2),
      dark ? (i % 2 ? 'water' : 'abyss') : i % 2 ? 'inlet' : 'wave'
    );
    if (i % 5 === 2) b(x + 1, 30 + (n % 195), 4, 1, 'pool');
  }
  edge(k, dark, r.phase);
  for (let i = 0; i < 72; i++) {
    const [x, y] = point(i),
      ch = c.cells[i];
    if ('#AB'.includes(ch)) {
      island(k, x, y, ch, shape, mix(i + shape));
      if ('AB'.includes(ch)) {
        const j = ch === 'A' ? 0 : 1;
        if (!f.landed.includes(j) && f.load !== j) {
          person(x + 7, y + 6, passenger(r, j).row, 'down');
          b(x + 25, y + 1, 2, 16, 'ink');
          k.box(x + 20, y + 1, 12, 13, 'ink', j ? 'coral' : 'gold');
          k.num(x + 23, y + 3, j + 1, 'white', 1);
          b(x + 26, y + 3, 3, 8, j ? 'coral' : 'gold');
        }
      }
    } else if (ch === 'E') {
      dock(k, x, y, true);
      if (f.load !== null) k.glow(x + 16, y + 16, 12, 'lemon');
    } else if (ch === 'G') lock(k, x, y, f.open, c.cells[i - 1] !== '#');
    else if ('^v<>'.includes(ch)) current(k, x, y, ch);
  }
  for (const p of r.route ?? []) {
    const [x, y] = point(p);
    k.box(x + 13, y + 13, 6, 6, 'gold');
  }
  const [a, d] = point(f.previous),
    [x, y] = point(f.pos);
  hull(
    k,
    Math.round(a + (x - a) * t),
    Math.round(d + (y - d) * t),
    r,
    row,
    passenger(r, f.load ?? 0).row
  );
}
export function ferryThings(r) {
  const c = waterway(r.config, r.phase),
    f = r.ferry;
  const things = [];
  for (let q = 0; q < 72; q++) {
    const [x, y] = point(q);
    const add = (name, kind) =>
      things.push({ name, kind, x: x / 16, y: y / 16, w: 2, h: 2, note: c.name });
    if (q === f.pos) add('Rescue crew', 'launch');
    if (c.pick.includes(q)) add('Wait on the dock', 'person');
    if (c.cells[q] === '#') add('Dry quay', 'island');
    if (q === c.sluice) add('Water gate', 'lock');
    if (q === c.end) add('Dry berth', 'landing');
  }
  return things;
}
