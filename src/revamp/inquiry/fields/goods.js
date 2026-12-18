// A view through the little door at the other end of the weigh house.
// The upright carries the beam. The three cords in either pan hang
// vertically from moving hooks, independently of the beam angle.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';

export const counterSize = [240, 108];
const cloth = [
  ['peach', 'berry', 'sand'],
  ['blue', 'pine', 'spray'],
  ['gold', 'warm', 'chalk'],
  ['pear', 'forest', 'lime'],
  ['pink', 'red', 'paper'],
  ['smoke', 'bank', 'frost'],
  ['haze', 'earth', 'chalk'],
  ['leaf', 'pine', 'pear'],
  ['pool', 'bank', 'aqua'],
];

// Label the little trade packs twice, by stitch count and by colour.
// No clue in a sprite tells the player which pack is different.
export function bag(g, x, y, n) {
  const { r, oval, row, line, dot, record } = g;
  const [face, shade, light] = cloth[n];
  oval(x + 1, y + 1, 7, 2, 'deep');
  oval(x, y - 6, 7, 7, 'night');
  oval(x, y - 6, 6, 6, shade);
  oval(x - 1, y - 7, 5, 5, face);
  row(x - 4, y, 9, 'night');
  r(x - 4, y - 9, 1, 5, light);
  row(x - 3, y - 11, 5, light);
  for (const d of [-1, 1]) {
    line(x, y - 12, x + d * 4, y - 17, 'night', 2);
    line(x, y - 12, x + d * 3, y - 16, shade);
  }
  r(x - 3, y - 17, 7, 5, shade);
  row(x - 3, y - 17, 7, light);
  r(x - 2, y - 16, 2, 4, face);
  r(x - 4, y - 14, 9, 3, 'night');
  row(x - 4, y - 14, 8, 'saffron');
  row(x - 4, y - 14, 5, 'gold');
  dot(x - 2, y - 14, 'white');
  r(x - 3, y - 10, 7, 8, shade);
  r(x - 3, y - 10, 7, 7, 'paper');
  for (let i = 0; i <= n; i++) dot(x - 2 + (i % 3) * 2, y - 9 + 2 * Math.floor(i / 3), 'night');
  record('Bag ' + (n + 1), x - 7, y - 17, 15, 19);
}
function morning(g) {
  const { r, row, line, oval, rnd, record } = g;
  r(0, 0, 240, 108, 'sky');
  r(0, 13, 240, 75, 'mid');
  r(0, 22, 240, 67, 'low');
  for (const [x, y] of [
    [51, 9],
    [107, 14],
    [185, 8],
    [84, 19],
  ]) {
    row(x, y, 19, 'cloud');
    row(x + 6, y - 1, 9, 'cloud');
    row(x + 8, y - 2, 4, 'cloud');
  }
  oval(169, 23, 12, 12, 'chalk');
  oval(169, 23, 10, 10, 'paper');
  for (let x = 20; x < 216; x += 16) {
    const y = 27 + rnd(10);
    r(x, y, 20, 28, 'far');
    row(x, y, 19, 'sand');
    r(x + 2, y + 4, 2, 5, 'rock');
    r(x + 6, y + 4, 2, 5, 'rock');
    if (x % 48 === 4) oval(x + 11, y - 1, 8, 5, 'far');
  }
  for (let x = 0; x < 240; x += 48) {
    r(x, 46, 50, 29, 'clay');
    r(x, 47, 37, 26, 'peach');
    g.arch(x + 18, 52, 9, 21, 'earth');
    g.arch(x + 18, 52, 7, 21, 'burnt');
    row(x, 46, 48, 'sand');
    row(x, 45, 49, 'chalk');
  }
  for (const x of [0, 213]) {
    r(x, 0, 27, 73, 'deep');
    r(x + 1, 0, 25, 73, 'earth');
    r(x + 2, 0, 19, 72, 'burnt');
    r(x + 3, 0, 6, 72, 'clay');
    for (let j = 0; j < 8; j++) {
      row(x, j * 10 + 2, 26, 'deep');
      row(x + 2, j * 10 + 3, 18, 'peach');
    }
    for (const y of [0, 55]) {
      r(x - 3, y, 33, 8, 'deep');
      r(x - 2, y, 31, 6, 'warm');
      r(x - 2, y, 8, 6, 'saffron');
      row(x - 2, y, 31, 'gold');
      oval(x + 14, y + 3, 2, 2, 'earth');
      row(x + 13, y + 2, 2, 'chalk');
    }
  }
  for (const d of [-1, 1]) {
    const x = 120 + 100 * d;
    line(x, 6, x - d * 33, 0, 'deep', 2);
    for (let i = 0; i < 4; i++) {
      let u = x - d * i * 9,
        v = 7 - i * 2;
      g.polygon(
        [
          [u - 4, v],
          [u + 4, v - 1],
          [u, v + 6],
        ],
        i % 2 ? 'red' : 'pine'
      );
      row(u - 2, v + 1, 5, 'gold');
    }
  }
  r(0, 67, 240, 41, 'earth');
  r(0, 67, 240, 35, 'clay');
  r(0, 67, 240, 14, 'peach');
  row(0, 67, 240, 'chalk');
  for (let j = 0; j < 70; j++) row(rnd(238), 68 + rnd(12), 1 + rnd(8), j % 2 ? 'sand' : 'clay');
  r(0, 80, 240, 2, 'burnt');
  r(0, 82, 240, 21, 'deep');
  r(0, 82, 240, 19, 'earth');
  r(0, 83, 240, 15, 'burnt');
  row(0, 100, 240, 'sand');
  row(0, 105, 240, 'night');
  for (const x of [6, 227]) {
    r(x, 81, 7, 25, 'deep');
    r(x + 1, 81, 5, 24, 'warm');
    r(x + 1, 81, 2, 24, 'gold');
    for (const y of [84, 101]) oval(x + 3, y, 1, 1, 'chalk');
  }
  record('The bench at the little door', 0, 67, 240, 40);
}
function spindle(g, rise, spread) {
  const { r, row, oval, line, record } = g;
  oval(124, 70, 32, 6, 'earth');
  r(111, 6, 19, 66, 'night');
  r(113, 6, 14, 63, 'earth');
  r(115, 6, 6, 63, 'peach');
  r(115, 6, 2, 62, 'chalk');
  r(95, 65, 51, 9, 'deep');
  r(96, 65, 49, 6, 'warm');
  row(96, 65, 49, 'gold');
  for (const y of [31, 56]) {
    r(109, y, 22, 6, 'night');
    r(110, y, 20, 4, 'saffron');
    row(111, y, 18, 'gold');
    row(111, y, 6, 'chalk');
  }
  for (const d of [-1, 1]) {
    line(119, 20, 119 + spread * d, 20 - d * rise, 'night', 5);
    line(119, 21, 119 + spread * d, 21 - d * rise, 'warm', 3);
    line(119, 21, 119 + spread * d, 21 - d * rise, 'gold', 1);
  }
  oval(120, 22, 9, 9, 'deep');
  oval(120, 21, 8, 8, 'saffron');
  oval(119, 20, 6, 6, 'gold');
  oval(120, 21, 4, 4, 'warm');
  oval(120, 21, 3, 3, 'deep');
  oval(119, 20, 1, 1, 'white');
  record(
    'The moving beam',
    120 - spread,
    19 - Math.abs(rise),
    spread * 2 + 4,
    7 + 2 * Math.abs(rise)
  );
}
function carrier(g, x, y, bags, name) {
  const { row, oval, line, record } = g;
  oval(x, y, 4, 4, 'night');
  oval(x, y, 3, 3, 'gold');
  oval(x, y, 1, 1, 'earth');
  for (const d of [-1, 1]) {
    line(x - 1, y + 2, x - 1 + 29 * d, y + 35, 'night', 2);
    line(x, y + 2, x + 29 * d, y + 35, 'paper');
  }
  line(x, y + 3, x, y + 33, 'earth');
  line(x + 1, y + 3, x + 1, y + 33, 'gold');
  oval(x, y + 36, 31, 6, 'night');
  oval(x, y + 35, 30, 5, 'saffron');
  oval(x, y + 34, 29, 4, 'earth');
  row(x - 23, y + 38, 47, 'gold');
  row(x - 22, y + 38, 12, 'chalk');
  bags.forEach((k, i) => bag(g, x + (i * 2 - bags.length + 1) * 8, y + 34, k));
  record(name, x - 31, y - 4, 63, 47);
}
export function marketScale(plot, count, picked, tilt, take) {
  const g = chisels(studio(plot, 'market', take, counterSize));
  const rise = Math.round(13 * Math.max(-1.12, Math.min(1.12, tilt)));
  const spread = Math.round(Math.sqrt(60 * 60 - rise * rise));
  morning(g);
  spindle(g, rise, spread);
  carrier(
    g,
    120 - spread,
    22 + rise,
    picked.filter((_, i) => !(i % 2)),
    'Left pan'
  );
  carrier(
    g,
    120 + spread,
    22 - rise,
    picked.filter((_, i) => i % 2),
    'Right pan'
  );
  for (let n = 0; n < count; n++) {
    const x = 120 + 23 * (n - (count - 1) / 2);
    g.oval(x + 1, 98, 10, 2, 'deep');
    g.r(x - 9, 79, 19, 19, 'earth');
    g.row(x - 9, 79, 19, 'sand');
    if (!picked.includes(n)) bag(g, x, 97, n);
    else {
      g.r(x - 6, 86, 13, 8, 'deep');
      g.r(x - 5, 86, 11, 7, 'burnt');
      for (let i = 0; i <= n; i++) g.dot(x - 2 + (i % 3) * 2, 87 + 2 * Math.floor(i / 3), 'sand');
    }
  }
}
