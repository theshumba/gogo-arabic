// Folded in the chest, then opened along the seven benches.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function diamonds(g, x, y, w, dark) {
  const { r, row, dot, line } = g;
  for (let k = 0; k < w - 10; k += 10) {
    const u = x + k + 5;
    for (let t = -3; t <= 3; t++) {
      const b = 3 - Math.abs(t);
      row(u - b, y + t, 1 + 2 * b, dark ? 'plum' : 'peach');
    }
    line(u - 3, y, u, y - 3, 'sand');
    line(u, y - 3, u + 3, y, 'sand');
    line(u - 3, y, u, y + 3, 'gold');
    line(u, y + 3, u + 3, y, 'gold');
    dot(u, y, 'paper');
  }
  r(x, y - 6, w, 1, dark ? 'plum' : 'peach');
  row(x, y + 6, w, dark ? 'plum' : 'peach');
}
function darn(g, x, y) {
  const { r, row, record } = g;
  r(x - 6, y - 4, 13, 9, 'deep');
  for (let d = -4; d < 5; d += 2) r(x + d, y - 5, 1, 11, 'chalk');
  for (let i = -3; i <= 3; i += 2) row(x - 7, y + i, 15, 'sand');
  record('Little darn', x - 7, y - 5, 15, 11);
}
function chest(g, pos) {
  const { r, row, line, oval, dot, record, rnd } = g;
  for (let j = 0; j < 10; j++) {
    r(0, 8 + j * 8, 240, 7, 'earth');
    row(0, 8 + j * 8, 240, 'burnt');
    for (let i = 0; i < 14; i++) row(rnd(240), 9 + j * 8 + rnd(6), 15, 'deep');
  }
  for (let x of [0, 218]) {
    r(x, 0, 22, 88, 'deep');
    r(x + 1, 0, 19, 80, 'burnt');
    r(x + 3, 0, 3, 79, 'peach');
    for (let y of [6, 56]) {
      r(x - 1, y, 24, 18, 'bank');
      r(x, y + 2, 23, 14, 'lake');
      oval(x + 10, y + 9, 5, 5, 'deep');
      oval(x + 10, y + 8, 4, 4, 'saffron');
      dot(x + 9, y + 6, 'paper');
    }
  }
  const depth = [
    [2, 1, 2],
    [1, 2, 2],
    [2, 2, 1],
  ][pos];
  for (let j = 0; j < 3; j++) {
    const x = 27 + 63 * j,
      y = depth[j] === 2 ? 10 : 17;
    r(x + 2, y + 2, 59, 65, 'night');
    for (let k = 0; k < depth[j] * 2; k++) {
      r(x, y + 3 * k, 57, 54, k % 2 ? 'red' : 'berry');
      row(x, y + 53 + 3 * k, 56, 'peach');
      row(x, y + 54 + 3 * k, 56, 'deep');
    }
    r(x, y, 57, 51, 'red');
    row(x + 1, y, 55, 'pink');
    row(x, y + 1, 2, 'clay');
    r(x + 54, y + 2, 3, 48, 'berry');
    for (let i = 0; i < 80; i++) row(x + rnd(51), y + 3 + rnd(46), 3, 'clay');
    for (let n of [0, 1, 2]) {
      const u = x + (n === 2 ? 48 : 4 + n * 4);
      r(u, y + 1, 3, 49, 'bank');
      r(u, y + 1, 1, 49, 'blue');
    }
    diamonds(g, x + 13, y + 13, 32, false);
    diamonds(g, x + 13, y + 38, 32, false);
    if (depth[j] === 1) darn(g, x + 28, y + 33);
    const b = y + 24;
    row(x, b, 56, 'night');
    row(x, b - 1, 56, 'berry');
    row(x, b - 2, 56, 'pink');
    for (let u of [16, 40]) {
      oval(x + u, b, 5, 4, 'deep');
      oval(x + u, b - 1, 4, 3, 'red');
      line(x + u - 2, b - 3, x + u + 1, b + 1, 'pink', 2);
    }
    line(x + 18, b + 1, x + 22, b + 6, 'berry', 2);
    row(x + 22, b + 6, 12, 'pink');
    line(x + 34, b + 6, x + 38, b, 'red', 2);
    record('Folded piece with a pair of knots', x, y, 59, 65);
  }
  r(0, 77, 240, 11, 'deep');
  r(0, 78, 240, 8, 'burnt');
  row(0, 78, 240, 'sand');
  r(105, 74, 30, 14, 'night');
  r(107, 75, 26, 13, 'saffron');
  row(107, 75, 26, 'gold');
  r(115, 78, 9, 9, 'deep');
  oval(119, 80, 4, 3, 'night');
}
function curtain(g, pos) {
  const { r, row, line, polygon, oval, record, rnd } = g;
  g.sky(45);
  oval(59, 14, 10, 10, 'paper');
  g.ridge(
    58,
    [
      [0, 12],
      [27, 29],
      [58, 24],
      [90, 43],
      [130, 13],
      [170, 29],
      [200, 14],
      [240, 31],
    ],
    'rock',
    'far'
  );
  r(0, 54, 240, 34, 'sand');
  for (let i = 0; i < 140; i++) row(rnd(240), 53 + rnd(35), rnd(6) + 1, 'peach');
  for (let x of [-19, 191]) {
    polygon(
      [
        [x, 55],
        [x + 26, 21],
        [x + 62, 55],
      ],
      'earth'
    );
    line(x + 9, 44, x + 27, 22, 'chalk', 3);
    line(x + 27, 22, x + 50, 45, 'peach', 3);
  }
  for (let x of [10, 224]) {
    r(x, 4, 6, 69, 'night');
    r(x, 4, 3, 68, 'burnt');
    r(x, 5, 1, 62, 'chalk');
    r(x - 2, 65, 10, 6, 'earth');
  }
  r(7, 9, 226, 4, 'earth');
  row(7, 9, 226, 'chalk');
  const pieces = [
    [1, 2, 2],
    [2, 2, 1],
    [2, 1, 2],
  ][pos];
  let start = 15;
  for (const [j, n] of [...pieces, 2].entries()) {
    const w = n * 30,
      dark = j === 3;
    r(start, 13, w, 33, dark ? 'deep' : 'berry');
    r(start, 14, w - 1, 29, dark ? 'plum' : 'red');
    for (let i = 0; i < w - 2; i += 3) r(start + i, 14, 1, 28, dark ? 'deep' : 'clay');
    diamonds(g, start, 29, w - 1, dark);
    for (let x = 0; x < w; x += 4) r(start + x, 45, 2, 3 + (x % 3), dark ? 'plum' : 'red');
    if (!dark)
      for (let k of [2, 6, w - 4]) {
        r(start + k, 14, 3, 31, 'bank');
        r(start + k, 14, 1, 31, 'aqua');
      }
    if (n === 1) darn(g, start + 16, 29);
    if (j > 0) {
      r(start - 1, 13, 2, 33, 'gold');
      for (let y = 14; y < 45; y += 5) row(start - 2, y, 4, 'paper');
    }
    record(dark ? 'Zahra’s darker cloth' : 'Borrowed piece ' + (j + 1), start, 13, w, 37);
    start += w;
  }
  for (let i = 0; i < 7; i++) {
    const x = 17 + 30 * i;
    oval(x + 16, 76, 15, 3, 'peach');
    for (let k of [2, 19]) {
      r(x + k, 64, 5, 12, 'earth');
      r(x + k, 64, 2, 11, 'burnt');
    }
    r(x, 56, 26, 11, 'deep');
    r(x + 1, 57, 24, 5, 'peach');
    row(x + 2, 57, 21, 'chalk');
    row(x, 63, 26, 'sand');
    r(x + 3, 64, 2, 2, 'saffron');
    r(x + 21, 64, 2, 2, 'saffron');
  }
  record('Seven school benches', 15, 56, 210, 21);
}
export function paintCampCloth(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) curtain(g, pos);
  else chest(g, pos);
}
