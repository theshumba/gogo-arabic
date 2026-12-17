// The hearings use only wrappers, string and the two shop signs.
// The letter inside the packet is never an illustration.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function bench(g) {
  const { r, row, oval, rnd, dot, record, line } = g;
  r(0, 0, 240, 88, 'night');
  for (let j = 0; j < 9; j++) {
    r(0, 10 * j, 240, 9, 'earth');
    row(0, 10 * j, 240, 'clay');
    for (let k = 0; k < 21; k++) {
      const x = rnd(240),
        y = 1 + j * 10 + rnd(7);
      row(x, y, 3 + rnd(14), k % 3 ? 'burnt' : 'deep');
      dot(x - 2, y, 'burnt');
    }
  }
  for (const x of [32, 204]) {
    r(x, 0, 5, 88, 'plum');
    r(x + 1, 0, 2, 88, 'deep');
    for (let y = 5; y < 85; y += 20) {
      oval(x + 1, y, 1, 1, 'burnt');
      dot(x + 1, y - 1, 'peach');
    }
  }
  for (let x of [6, 11, 17, 24]) {
    r(x, 0, 5, 37 - (x % 3), 'night');
    r(x, 0, 4, 35 - (x % 3), x % 2 ? 'lake' : 'berry');
    row(x, 5, 4, 'gold');
    row(x, 30, 4, 'sand');
    row(x, 32, 4, 'gold');
  }
  r(0, 37, 30, 5, 'night');
  row(0, 37, 30, 'peach');
  for (let i = 0; i < 3; i++) {
    oval(18, 65 - i * 3, 11, 9, 'deep');
    oval(17, 64 - i * 3, 10, 7, i % 2 ? 'gold' : 'clay');
  }
  oval(17, 56, 7, 5, 'night');
  oval(17, 55, 5, 3, 'ink');
  row(13, 54, 5, 'blue');
  line(17, 55, 10, 42, 'chalk');
  line(11, 44, 7, 31, 'paper', 3);
  line(10, 42, 4, 36, 'spray', 2);
  line(10, 43, 11, 34, 'spray', 2);
  record('A pen in ink', 4, 31, 25, 43);
  for (let j = 0; j < 2; j++) {
    const y = 61 + j * 8;
    r(214 + j * 4, y, 27, 8, 'night');
    r(215 + j * 4, y + 1, 26, 6, j ? 'red' : 'pool');
    r(219 + j * 4, y + 1, 2, 6, 'chalk');
    r(227 + j * 4, y + 1, 2, 6, 'gold');
  }
  oval(225, 31, 12, 13, 'deep');
  oval(225, 29, 11, 12, 'burnt');
  oval(225, 27, 10, 10, 'peach');
  oval(225, 26, 9, 9, 'red');
  oval(225, 26, 6, 6, 'berry');
  for (let i = 0; i < 6; i++) {
    let a = Math.round(225 + 4 * Math.cos((i * Math.PI) / 3)),
      b = Math.round(26 + 4 * Math.sin((i * Math.PI) / 3));
    r(a, b, 2, 2, 'flame');
  }
  dot(225, 26, 'gold');
  record('Stamp in its saucer', 212, 13, 26, 32);
}
function parcel(g) {
  const { r, row, polygon, line, record } = g;
  r(48, 16, 151, 65, 'deep');
  r(45, 11, 150, 66, 'night');
  for (let j = 0; j < 4; j++) {
    r(47, 19 - j * 2, 146, 56, 'peach');
    row(48, 73 - j * 2, 144, j % 2 ? 'chalk' : 'sand');
  }
  r(47, 12, 146, 56, 'paper');
  row(47, 12, 146, 'white');
  r(191, 12, 2, 56, 'chalk');
  polygon(
    [
      [47, 12],
      [133, 56],
      [193, 12],
      [193, 17],
      [133, 60],
      [47, 16],
    ],
    'chalk'
  );
  line(47, 67, 101, 40, 'sand');
  line(193, 66, 149, 41, 'sand');
  r(53, 17, 134, 45, 'chalk');
  r(54, 18, 132, 43, 'paper');
  row(55, 19, 130, 'sand');
  row(55, 59, 130, 'sand');
  for (let x of [56, 183]) r(x, 19, 1, 40, 'sand');
  record('Outer wrapping', 45, 11, 150, 66);
}
function string(g, x) {
  const { r, row, line } = g;
  r(x + 1, 11, 10, 67, 'clay');
  r(x, 10, 10, 66, 'berry');
  r(x + 1, 10, 7, 66, 'red');
  for (let i = 0; i < 16; i++) {
    line(x + 2, 13 + 4 * i, x + 6, 10 + 4 * i, 'berry');
    line(x + 2, 14 + 4 * i, x + 6, 11 + 4 * i, 'pink');
  }
  row(x + 1, 10, 7, 'pink');
  row(x, 68, 10, 'berry');
  row(x + 1, 69, 8, 'clay');
}
function wrap(g, pos) {
  const { r, row, oval, dot, record, line } = g;
  for (let i = 0; i < 3; i++) {
    const x = 77 + i * 42;
    if (i === 0) {
      for (let k = 0; k < 8; k++)
        oval(x + g.rnd(18) - 8, 36 + g.rnd(12) - 6, 6, 5, k % 3 ? 'chalk' : 'sand');
      continue;
    }
    for (let k = 0; k < 3; k++) {
      const y = 28 + k * 5;
      row(x - 11, y, 21, 'earth');
      r(x + 8, y - 2, 2, 2, 'burnt');
      row(x - 8 + k * 3, y - 1, 4, 'clay');
      dot(x + 5, y + 2, 'deep');
    }
  }
  row(63, 45, 113, 'burnt');
  row(63, 46, 113, 'sand');
  dot(62, 45, 'earth');
  dot(176, 45, 'earth');
  const x = [70, 151, 101][pos];
  for (let k = 0; k < 3; k++) string(g, x + k * 12);
  for (let d of [-1, 1]) {
    oval(x + 17 + 11 * d, 55, 10, 5, 'berry');
    oval(x + 17 + 11 * d, 54, 9, 4, 'red');
    oval(x + 17 + 11 * d, 54, 5, 2, 'clay');
    row(x + 12 + 11 * d, 50, 9, 'pink');
    line(x + 17, 55, x + 17 + d * 25, 71, 'berry', 4);
    line(x + 17, 55, x + 17 + d * 25, 71, 'pink');
  }
  oval(x + 17, 55, 6, 6, 'berry');
  oval(x + 16, 53, 5, 4, 'red');
  row(x + 12, 51, 7, 'pink');
  record('Three turns of wool', x - 10, 10, 55, 68);
}
function shopLabel(g, pos) {
  const { r, row, line, oval, polygon, record } = g;
  string(g, 114);
  r(48, 35, 145, 6, 'berry');
  r(48, 36, 145, 3, 'red');
  row(48, 36, 145, 'pink');
  r(76, 16, 92, 56, 'earth');
  r(73, 14, 92, 55, 'night');
  r(74, 15, 90, 53, 'pool');
  r(76, 17, 86, 49, 'lake');
  for (let x of [79, 157]) {
    oval(x, 25, 3, 3, 'gold');
    oval(x, 25, 2, 2, 'deep');
    line(x, 25, x - 5, 11, 'red', 2);
    line(x - 1, 25, x - 6, 11, 'pink');
  }
  for (let x = 79; x < 159; x += 6) {
    row(x, 62, 3, 'blue');
    row(x, 19, 3, 'blue');
  }
  if (pos === 0) {
    for (let d of [-1, 1]) {
      const n = 119 + d * 26;
      polygon(
        [
          [119, 29],
          [n, 23],
          [n, 51],
          [119, 56],
        ],
        'deep'
      );
      polygon(
        [
          [119, 31],
          [n - d * 3, 25],
          [n - d * 3, 50],
          [119, 53],
        ],
        'gold'
      );
      polygon(
        [
          [119, 28],
          [n - d * 5, 23],
          [n - d * 5, 47],
          [119, 51],
        ],
        'paper'
      );
      for (let y = 33; y < 49; y += 4) line(119 + 4 * d, y, n - 8 * d, y - 3, 'peach');
    }
    line(119, 28, 119, 52, 'earth');
    line(119, 48, 119, 57, 'red', 2);
  } else if (pos === 1) {
    line(97, 45, 132, 27, 'night', 7);
    line(132, 27, 139, 33, 'night', 7);
    line(139, 33, 104, 52, 'night', 7);
    line(97, 45, 104, 52, 'night', 7);
    line(100, 48, 135, 30, 'gold', 4);
    line(135, 30, 142, 36, 'gold', 4);
    line(142, 36, 107, 55, 'gold', 3);
    line(100, 48, 107, 55, 'gold', 3);
    for (let k = 1; k <= 5; k++) line(100 + k * 6, 48 - k * 3, 107 + k * 6, 55 - k * 3, 'sand', 2);
  } else {
    line(100, 42, 133, 24, 'deep', 16);
    line(101, 37, 133, 24, 'chalk', 14);
    line(102, 38, 133, 25, 'paper', 8);
    oval(108, 48, 9, 9, 'burnt');
    oval(108, 47, 9, 8, 'paper');
    oval(108, 47, 6, 6, 'sand');
    oval(108, 47, 5, 4, 'white');
    oval(108, 47, 3, 3, 'burnt');
    row(107, 45, 4, 'chalk');
    line(117, 31, 127, 47, 'red', 4);
    line(117, 31, 127, 47, 'pink', 1);
    line(125, 38, 137, 45, 'berry', 3);
  }
  record(['Bookbinder', 'Cloth merchant', 'Stationer'][pos], 73, 14, 92, 55);
}
export function paintHasanString(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  bench(g);
  parcel(g);
  if (part) shopLabel(g, pos);
  else wrap(g, pos);
}
