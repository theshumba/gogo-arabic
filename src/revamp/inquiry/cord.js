// Shift the foreground scales further than the counter as the viewer steps sideways.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function board(g, y, h) {
  const { r, row, rnd } = g;
  r(0, y, 240, h, 'deep');
  for (let j = y; j < y + h - 2; j += 11) {
    r(0, j, 240, 10, 'burnt');
    row(0, j, 240, 'peach');
    row(0, j + 9, 240, 'earth');
    for (let i = 0; i < 28; i++)
      row(rnd(238), j + 1 + rnd(8), rnd(15) + 1, rnd(3) ? 'clay' : 'earth');
  }
}
function parcel(g, x, y, blue) {
  const { r, row, oval, line, record } = g;
  const [dark, c, f, l] = blue
    ? ['bank', 'lake', 'blue', 'aqua']
    : ['warm', 'saffron', 'gold', 'chalk'];
  oval(x + 3, y + 1, 23, 4, 'deep');
  for (let k = 0; k <= 23; k++) {
    const w = Math.min(22, 10 + k, 52 - k * 2);
    row(x - w, y - 23 + k, 2 * w + 1, 'night');
    if (!k || k === 23) continue;
    row(x - w + 1, y - 23 + k, 2 * w - 1, dark);
    row(x - w + 1, y - 23 + k, w + 13 - (k >> 1), k < 18 ? c : dark);
    row(x - w + 2, y - 23 + k, w + 8 - (k >> 1), k < 13 ? f : c);
    if (k < 10) row(x - w + 3, y - 23 + k, 5, l);
  }
  for (const d of [-1, 1]) {
    line(x, y - 20, x + 18 * d, y - 9, dark);
    line(x + d, y - 24, x + d * 8, y - 30, 'ink', 4);
    line(x + d, y - 24, x + d * 8, y - 30, f, 2);
    line(x - d, y - 21, x + d * 14, y - 5, l);
  }
  r(x - 5, y - 26, 11, 5, dark);
  r(x - 4, y - 26, 9, 3, 'ink');
  r(x - 4, y - 26, 6, 2, 'sand');
  line(x, y - 24, x - 2, y - 14, 'deep', 2);
  oval(x - 2, y - 11, 7, 7, 'ink');
  oval(x - 2, y - 11, 6, 6, 'sand');
  oval(x - 3, y - 12, 5, 5, 'paper');
  row(x - 6, y - 11, 8, 'earth');
  row(x - 4, y - 9, 5, 'earth');
  r(x - 2, y - 15, 1, 4, 'earth');
  r(x, y - 14, 1, 3, 'earth');
  if (!blue) {
    for (let i = 0; i < 3; i++) {
      line(x + 9 + i * 3, y - 21 + i * 3, x + 15 + i * 3, y - 14 + i * 3, 'gold', 2);
      g.dot(x + 9 + i * 3, y - 21 + i * 3, 'chalk');
    }
    line(x + 7, y - 3, x + 20, y - 8, 'gold', 2);
  }
  if (blue) record('Blue cloth beside the milk', x - 22, y - 31, 45, 32);
}
function brass(g, x, y) {
  const { r, row, line, oval } = g;
  for (const d of [-1, 1]) {
    line(x, 9, x + d * 28, y, 'ink', 2);
    line(x, 9, x + d * 28, y, 'sand');
  }
  oval(x, y, 32, 5, 'night');
  oval(x, y, 30, 4, 'gold');
  oval(x, y, 28, 3, 'earth');
  oval(x + 2, y, 25, 2, 'deep');
  for (let i = 0; i <= 24; i++) {
    const w = 31 - Math.floor((i * i) / 34);
    row(x - w, y + 2 + i, w * 2 + 1, 'ink');
    if (i === 24) break;
    row(x - w + 1, y + 2 + i, 2 * w - 2, i < 4 ? 'gold' : 'earth');
    if (i < 4) continue;
    row(x - w + 2, y + 2 + i, w + 10, 'warm');
    row(x - w + 3, y + 2 + i, w + (i % 5 ? 2 : -3), i === 4 ? 'deep' : i < 20 ? 'saffron' : 'warm');
    if (i < 20) row(x - w + 7, y + 2 + i, i < 11 ? 7 : 4, i < 13 ? 'chalk' : 'gold');
    row(x - w + 18, y + 2 + i, 2, 'gold');
    row(x + w - 3, y + 2 + i, 2, 'peach');
  }
  r(x - 13, y + 26, 27, 4, 'ink');
  row(x - 12, y + 26, 25, 'peach');
  row(x - 9, y + 27, 12, 'gold');
  for (let k = -24; k <= 24; k += 6) {
    r(x + k, y + 2, 2, 2, 'earth');
    row(x + k, y + 2, 2, 'chalk');
  }
}
function shop(g, pos) {
  const { r, oval, dot, line, row, record } = g;
  g.sky(54);
  g.ridge(
    37,
    [
      [0, 28],
      [38, 18],
      [72, 32],
      [121, 12],
      [175, 35],
      [240, 20],
    ],
    'far',
    'haze'
  );
  g.water(40, 55, 'lake', 'aqua');
  const shift = [0, 4, 13][pos];
  for (let i = 0; i < 4; i++) {
    const x = 22 + shift + i * 32;
    g.arch(x, 31, 17, 22, 'earth');
    g.arch(x, 35, 14, 20, 'sand');
    g.arch(x, 36, 12, 20, 'lake');
    g.arch(x, 37, 11, 19, 'blue');
    row(x - 17, 31, 34, 'chalk');
    r(x - 2, 26, 4, 6, 'earth');
    r(x - 2, 26, 2, 5, 'sand');
  }
  g.palm(47 + shift, 39, 18, 2, 11);
  const u = 151 + shift;
  r(u, 0, 100, 54, 'deep');
  r(u, 0, 9, 54, 'earth');
  r(u, 0, 4, 54, 'peach');
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      const x = u + 19 + j * 20,
        y = 6 + i * 18,
        c = ['blue', 'pink', 'lime', 'sand', 'smoke'][(i + j) % 5];
      oval(x, y, 8, 8, 'plum');
      oval(x - 1, y - 1, 7, 6, c);
      for (let t = -3; t < 6; t += 3) line(x - 6, y + t, x + 2, y + t - 4, 'deep');
      for (let t = 1; t < 6; t += 3) line(x + t, y - 4, x + t - 4, y + 4, 'earth');
      row(x - 4, y - 6, 5, 'chalk');
    }
    r(u + 9, 13 + i * 18, 86, 4, 'earth');
    row(u + 8, 13 + i * 18, 88, 'sand');
  }
  g.awning(-4, -5, 11, 16, 10, 'berry', 'red');
  r(0, 0, 10, 56, 'deep');
  r(6, 0, 3, 56, 'earth');
  board(g, 53, 35);
  const a = 23 + shift;
  oval(a + 4, 66, 17, 4, 'plum');
  r(a - 5, 24, 11, 21, 'ink');
  r(a - 3, 25, 7, 20, 'pool');
  r(a - 6, 21, 13, 6, 'ink');
  r(a - 5, 22, 11, 3, 'sand');
  row(a - 4, 22, 6, 'paper');
  oval(a, 46, 10, 10, 'ink');
  r(a - 10, 46, 21, 19, 'ink');
  oval(a, 64, 10, 3, 'ink');
  oval(a, 46, 9, 9, 'blue');
  r(a - 9, 46, 19, 18, 'pool');
  r(a - 8, 46, 15, 18, 'spray');
  oval(a - 1, 63, 8, 2, 'spray');
  r(a - 7, 47, 11, 17, 'white');
  r(a - 3, 27, 2, 13, 'aqua');
  line(a - 3, 39, a - 7, 44, 'white', 2);
  dot(a + 4, 43, 'spray');
  for (const [x, y, w] of [
    [19, 70, 9],
    [29, 73, 3],
    [8, 69, 2],
    [4, 70, 1],
  ])
    oval(a + x, y, w, 2, 'paper');
  record('Milk on the counter', a - 10, 21, 42, 55);
  parcel(g, 61 + shift, 76, true);
  const yellow = 176 + Math.round(shift / 2);
  parcel(g, yellow, 65, false);
  const balance = 176 - [0, 20, 52][pos];
  r(balance - 10, 0, 21, 4, 'ink');
  r(balance - 2, 0, 5, 12, 'ink');
  row(balance - 8, 1, 17, 'gold');
  oval(balance, 9, 4, 4, 'ink');
  oval(balance, 9, 3, 3, 'sand');
  oval(balance, 9, 1, 1, 'earth');
  oval(balance + 1, 72, 36, 4, 'deep');
  brass(g, balance, 40);
  if (pos)
    record(
      pos === 1 ? 'A corner of yellow' : 'Maryam’s round label',
      pos === 1 ? yellow + 16 : yellow - 8,
      47,
      pos === 1 ? 7 : 14,
      13
    );
  record('Brass scale pan', balance - 32, 35, 65, 35);
  g.textile(0, 78, 240, 8, 'berry', 'red', 'gold');
}
function pictures(g, pos) {
  const { r, row, oval, line, dot, record } = g;
  board(g, 0, 88);
  g.textile(0, 2, 240, 15, 'pine', 'pool', 'spray');
  g.textile(0, 70, 240, 14, 'pine', 'pool', 'spray');
  r(14, 15, 215, 62, 'deep');
  r(11, 12, 216, 62, 'ink');
  r(12, 13, 214, 60, 'sand');
  r(13, 14, 211, 57, 'chalk');
  r(16, 15, 206, 54, 'paper');
  for (let i = 0; i < 54; i++) {
    const x = 13 + i * 4;
    row(x, 13, 2, i % 3 ? 'chalk' : 'sand');
    dot(x, 71, 'earth');
  }
  g.strata(16, 17, 201, 48, 'chalk', 'white', 92);
  for (let x = 25; x < 216; x += 7) row(x, 61, 4, 'sand');
  for (const x of [37, 95]) {
    r(x, 28, 7, 30, 'ink');
    r(x + 1, 29, 5, 28, 'peach');
    r(x + 3, 32, 2, 25, 'earth');
    r(x - 1, 27, 9, 3, 'night');
    row(x, 27, 6, 'clay');
  }
  for (let i = 0; i < 3; i++) {
    const y = 32 + i * 9;
    r(42, y, 55, 6, 'ink');
    r(43, y + 1, 53, 4, 'clay');
    row(43, y + 1, 53, 'peach');
    for (const x of [45, 93]) r(x, y + 2, 2, 2, 'deep');
  }
  r(62, 27, 11, 2, 'ink');
  oval(67, 23, 5, 5, 'berry');
  oval(67, 23, 4, 4, 'red');
  row(65, 20, 4, 'pink');
  dot(64, 21, 'chalk');
  record('Three boards and the red lamp', 36, 17, 67, 42);
  for (let j = 0; j < 19; j++) {
    const y = 23 + ((j * 13) % 33);
    const bend = 39 + Math.round((y - 39) / 2.7);
    const a = 139 + (j % 6),
      b = 205 - (j % 8);
    line(a, y, 171, bend, 'earth', 2);
    line(171, bend, b, 80 - y, 'earth', 2);
    const c = ['saffron', 'sand', 'gold', 'warm'][j % 4];
    line(a + 2, y, 171, bend, c);
    line(171, bend, b - 3, 80 - y, c);
  }
  r(165, 30, 12, 20, 'ink');
  r(166, 31, 10, 18, 'pine');
  r(167, 31, 4, 18, 'blue');
  for (let y = 32; y < 49; y += 4) line(165, y, 175, y - 2, 'forest');
  record('A bound sheaf of straw', 139, 22, 67, 37);
  const x = [73, 119, 187][pos];
  r(x + 1, 13, 2, 60, 'sand');
  for (let j = 0; j < 10; j++) r(x - 1, 14 + j * 6, 2, 4, 'red');
  for (const d of [-1, 1]) {
    const y = d < 0 ? 12 : 73;
    for (let j = 0; j < 7; j++) {
      row(x - j, y + d * j, 2 * j + 1, 'ink');
      if (j > 1) row(x - j + 1, y + d * j, 2 * j - 1, 'gold');
    }
  }
  record('Proposed cut', x - 2, 12, 5, 61);
}
export function paintCord(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'market' : 'oasis', take));
  if (part) pictures(g, pos);
  else shop(g, pos);
}
