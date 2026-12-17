import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function rim(g, x, y, i) {
  const { r, row, oval, line, polygon, dot, record } = g;
  oval(x + 1, y + 33, 32, 6, 'night');
  oval(x, y + 32, 18, 4, 'deep');
  oval(x, y + 30, 17, 4, 'gold');
  r(x - 14, y + 25, 29, 5, 'lake');
  oval(x + 26, y + 15, 12, 11, 'night');
  oval(x + 26, y + 14, 11, 10, 'blue');
  oval(x + 26, y + 14, 7, 7, 'earth');
  polygon(
    [
      [x - 30, y],
      [x + 30, y],
      [x + 20, y + 28],
      [x - 20, y + 28],
    ],
    'night'
  );
  polygon(
    [
      [x - 28, y],
      [x + 28, y],
      [x + 19, y + 26],
      [x - 19, y + 26],
    ],
    'bank'
  );
  polygon(
    [
      [x - 27, y],
      [x + 17, y],
      [x + 10, y + 27],
      [x - 18, y + 27],
    ],
    'lake'
  );
  polygon(
    [
      [x - 26, y],
      [x - 14, y],
      [x - 9, y + 26],
      [x - 17, y + 26],
    ],
    'pool'
  );
  oval(x, y + 1, 30, 7, 'night');
  oval(x, y, 29, 6, 'aqua');
  oval(x, y - 1, 27, 5, 'bank');
  oval(x, y, 23, 3, 'lake');
  row(x - 16, y, 11, 'pool');
  line(x - 24, y + 16, x - 18, y + 23, 'blue');
  line(x - 18, y + 23, x + 16, y + 23, 'blue');
  line(x + 16, y + 23, x + 22, y + 16, 'blue');
  for (const k of [
    [-15, 6, 15],
    [-15, 0, 15],
    [-15, -6, 15],
  ][i]) {
    oval(x + k, y + 12, 3, 3, 'bank');
    oval(x + k, y + 11, 3, 3, 'white');
    dot(x + k - 1, y + 13, 'spray');
  }
  for (let j = -2; j <= 2; j++) {
    const u = x + j * 6;
    row(u - 2, y + 18, 5, 'blue');
    r(u, y + 17, 1, 3, 'aqua');
  }
  record('Glazed cup', x - 30, y - 7, 70, 46);
}
function kitchen(g, pos) {
  const { r, row, oval, rnd } = g;
  r(0, 0, 240, 88, 'earth');
  for (let j = 0; j < 6; j++) {
    for (let u = j % 2 ? 0 : -11; u < 240; u += 24) {
      r(u, j * 10, 23, 9, 'burnt');
      row(u + 1, j * 10, 21, 'peach');
      row(u + 4, j * 10 + 5, 6, 'clay');
    }
  }
  r(35, 0, 168, 32, 'deep');
  r(40, 0, 158, 27, 'bank');
  r(42, 0, 154, 26, 'lake');
  for (let u = 45; u < 194; u += 17) {
    oval(u + 6, 8, 7, 9, 'cedar');
    oval(u + 4, 6, 5, 6, 'leaf');
    row(u, 3, 5, 'pear');
    r(u, 12, 11, 12, 'deep');
    r(u + 1, 12, 8, 10, 'clay');
    row(u, 12, 10, 'gold');
  }
  for (let x of [45, 116, 187]) {
    r(x, 0, 7, 28, 'earth');
    r(x + 1, 0, 2, 28, 'sand');
  }
  r(32, 24, 175, 6, 'earth');
  row(32, 24, 175, 'chalk');
  g.lamp(17, 0, 6);
  g.lamp(222, 0, 6);
  r(0, 50, 240, 38, 'night');
  for (let j = 0; j < 5; j++) {
    r(0, 50 + 8 * j, 240, 7, 'burnt');
    row(0, 50 + 8 * j, 240, 'peach');
    for (let k = 0; k < 30; k++) row(rnd(240), 51 + j * 8 + rnd(6), 1 + rnd(6), 'earth');
  }
  for (let x of [40, 116, 192]) {
    oval(x, 72, 31, 8, 'peach');
    oval(x, 72, 28, 6, 'earth');
    rim(g, x, 38, pos);
  }
}
function purse(g, x, y) {
  const { r, row, oval, line } = g;
  oval(x + 1, y + 2, 22, 10, 'deep');
  oval(x, y, 22, 11, 'red');
  oval(x - 3, y - 3, 16, 8, 'clay');
  r(x - 9, y - 15, 16, 7, 'berry');
  row(x - 9, y - 14, 16, 'pink');
  row(x - 9, y - 10, 18, 'gold');
  line(x + 6, y - 9, x + 11, y + 3, 'gold');
  line(x + 11, y + 3, x + 15, y + 3, 'chalk');
}
function accounts(g, pos) {
  const { r, row, oval, dot, rnd, record, line } = g;
  for (let i = 0; i < 9; i++) {
    r(0, i * 10, 240, 9, 'earth');
    row(0, i * 10, 240, 'burnt');
    for (let k = 0; k < 20; k++) row(rnd(240), 1 + 10 * i + rnd(7), 5 + rnd(6), 'deep');
  }
  r(9, 5, 119, 76, 'deep');
  r(8, 4, 118, 74, 'pine');
  r(10, 6, 114, 70, 'leaf');
  r(12, 8, 110, 65, 'sand');
  r(12, 8, 110, 63, 'paper');
  r(67, 8, 2, 63, 'peach');
  r(65, 8, 2, 63, 'chalk');
  for (let y = 14; y < 69; y += 6) {
    row(16, y, 46, 'chalk');
    row(72, y, 46, 'chalk');
  }
  for (let i = 0; i < 3; i++) {
    const y = 19 + i * 18;
    for (let j = 0; j < 4; j++) {
      const x = 21 + j * 12;
      r(x - 3, y + 3, 7, 2, 'bank');
      r(x - 4, y - 1, 9, 5, 'lake');
      row(x - 4, y - 1, 9, 'blue');
      oval(x, y - 2, 5, 2, 'pool');
      row(x - 3, y - 3, 7, 'bank');
      dot(x - 3, y + 1, 'spray');
    }
  }
  purse(g, 94, 43);
  line(87, 26, 87, 17, 'pine');
  line(87, 17, 84, 20, 'pine');
  line(87, 17, 90, 20, 'pine');
  for (let i = 0; i < 3; i++) {
    oval(85 + i * 10, 62, 4, 4, 'earth');
    oval(85 + i * 10, 62, 2, 2, 'saffron');
  }
  r(140, 5, 89, 77, 'deep');
  r(139, 4, 88, 76, 'burnt');
  r(141, 6, 84, 72, 'sand');
  r(143, 8, 80, 68, 'bank');
  row(144, 8, 78, 'aqua');
  for (let k = 0; k < 12; k++) {
    const x = 154 + (k % 4) * 19,
      y = 21 + 21 * Math.floor(k / 4);
    oval(x, y, 8, 8, 'night');
    oval(x, y, 6, 6, 'forest');
  }
  const count = [9, 6, 12][pos];
  for (let k = 0; k < count; k++) {
    const x = 154 + (k % 4) * 19,
      y = 20 + 21 * Math.floor(k / 4);
    oval(x, y + 1, 8, 8, 'warm');
    oval(x, y, 8, 8, 'gold');
    oval(x, y, 6, 6, 'saffron');
    oval(x, y, 5, 5, 'gold');
    row(x - 3, y - 6, 7, 'chalk');
    r(x - 2, y - 2, 5, 5, 'saffron');
    r(x - 1, y - 1, 3, 3, 'earth');
    dot(x - 4, y - 4, 'white');
  }
  record('Twelve cups in the green book', 11, 8, 57, 64);
  record('The guesthouse purse', 71, 26, 47, 42);
  record('Tray for the remaining payment', 139, 4, 90, 78);
}
export function paintBlueCups(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) accounts(g, pos);
  else kitchen(g, pos);
}
