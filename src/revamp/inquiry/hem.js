// The old street signs both carry blue thread. One end can be mistaken for a reel.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function spool(g, x, y) {
  const { r, line, row, oval } = g;
  oval(x, y + 6, 10, 4, 'ink');
  oval(x, y + 5, 9, 3, 'clay');
  r(x - 7, y - 6, 15, 13, 'ink');
  r(x - 6, y - 5, 13, 11, 'bank');
  r(x - 6, y - 5, 9, 11, 'lake');
  for (let j = 0; j < 3; j++) {
    line(x - 6, y + j * 3, x + 4, y - 5 + j * 3, 'pool');
    line(x - 6, y + 1 + j * 3, x - 1, y - 2 + j * 3, 'aqua');
  }
  oval(x, y - 6, 10, 3, 'ink');
  oval(x, y - 6, 9, 2, 'peach');
  oval(x - 2, y - 7, 6, 1, 'chalk');
  row(x - 2, y - 7, 5, 'earth');
}
function shop(g, pos) {
  const { r, oval, line, row, record } = g;
  g.sky(47);
  g.ridge(
    49,
    [
      [0, 29],
      [30, 16],
      [45, 22],
      [184, 29],
      [216, 16],
      [239, 27],
    ],
    'far',
    'haze'
  );
  r(0, 39, 240, 49, 'clay');
  r(0, 52, 240, 35, 'peach');
  g.strata(0, 52, 240, 31, 'sand', 'clay', 164);
  r(32, 0, 174, 78, 'ink');
  r(33, 0, 172, 76, 'earth');
  r(37, 0, 165, 76, 'peach');
  for (let j = 0; j < 6; j++) {
    const y = j * 14 + 4;
    row(37, y, 165, 'clay');
    for (let x = 39 + (j % 2) * 14; x < 198; x += 28) {
      r(x, y - 13, 1, 13, 'clay');
      row(x + 2, y + 1, 7, 'sand');
    }
  }
  const baker = pos === 1,
    first = pos === 0;
  const wood = baker ? 'burnt' : first ? 'pine' : 'berry',
    panel = baker ? 'clay' : first ? 'pool' : 'red';
  r(70, 28, 99, 51, 'deep');
  r(74, 30, 91, 48, wood);
  for (let x = 75; x < 165; x += 9) {
    r(x, 30, 6, 47, panel);
    r(x + 1, 35, 1, 33, wood);
    for (const y of [41, 68]) {
      r(x + 1, y, 2, 2, 'ink');
      row(x + 1, y, 2, 'gold');
    }
  }
  r(119, 34, 2, 44, 'night');
  r(65, 75, 109, 6, 'ink');
  r(66, 75, 107, 4, 'earth');
  row(67, 75, 105, 'sand');
  r(61, 80, 118, 5, 'deep');
  row(62, 80, 116, 'chalk');
  for (const x of [65, 174]) {
    r(x - 3, 24, 7, 52, 'ink');
    r(x - 2, 26, 5, 49, 'clay');
    r(x - 2, 25, 2, 49, 'sand');
    for (const y of [28, 69]) {
      r(x - 4, y, 10, 4, 'deep');
      row(x - 3, y, 8, 'gold');
    }
  }
  r(63, 2, 113, 35, 'night');
  r(65, 3, 108, 31, 'clay');
  r(67, 5, 104, 27, 'earth');
  r(69, 7, 100, 22, 'deep');
  row(66, 3, 106, 'chalk');
  row(69, 30, 100, 'sand');
  if (baker) {
    for (const x of [98, 138]) {
      oval(x, 18, 16, 8, 'ink');
      oval(x, 17, 15, 7, 'saffron');
      oval(x - 1, 15, 13, 5, 'gold');
      for (let j = -8; j <= 6; j += 7) {
        line(x + j, 16, x + 3 + j, 12, 'sand', 2);
        line(x + j, 15, x + 3 + j, 12, 'paper');
      }
    }
    g.arch(117, 35, 20, 42, 'ink');
    g.arch(117, 38, 18, 37, 'deep');
    row(94, 75, 48, 'earth');
    row(95, 76, 46, 'gold');
    for (let j = 0; j < 10; j++) {
      const x = 99 + 4 * j;
      oval(x, 71, 3, 2 + (j % 4), 'red');
      oval(x, 71, 1, 2, 'gold');
    }
    record('The sign of two loaves', 79, 8, 80, 21);
  } else {
    spool(g, 90, 18);
    spool(g, 118, 18);
    if (first) {
      g.tether(166, 0, 145, 18, 4, 'blue', 'aqua');
      for (const [x, y] of [
        [143, 18],
        [148, 14],
        [149, 20],
      ]) {
        oval(x, y, 5, 4, 'ink');
        oval(x, y, 4, 3, 'lake');
        row(x - 2, y - 2, 5, 'blue');
      }
      line(149, 21, 156, 25, 'pool', 2);
      record('Two reels and a knotted cord', 79, 8, 80, 21);
    } else {
      spool(g, 146, 18);
      record('Three matching reels', 79, 8, 80, 21);
    }
    r(97, 44, 46, 28, 'deep');
    r(98, 44, 42, 25, 'burnt');
    row(99, 44, 40, 'chalk');
    r(102, 46, 34, 4, 'ink');
    row(104, 50, 31, 'sand');
    for (const d of [-1, 1]) {
      const x = 118 + 5 * d;
      oval(x, 63, 4, 4, 'deep');
      oval(x, 63, 3, 3, 'gold');
      oval(x, 63, 1, 1, 'burnt');
      line(x, 61, 118 - (first ? 1 : 10) * d, 52, 'ink', 3);
      line(x, 61, 118 - (first ? 1 : 10) * d, 52, 'spray', 2);
    }
    g.dot(119, 59, 'warm');
    record(first ? 'A closed pair' : 'An open pair', 97, 44, 46, 28);
  }
  for (const [x, c, d] of [
    [0, 'berry', 'red'],
    [194, 'pine', 'cedar'],
  ]) {
    r(x, 26, 45, 36, 'night');
    r(x + 2, 28, 41, 34, 'earth');
    for (let i = 0; i < 4; i++) {
      const b = x + 3 + i * 10;
      r(b, 34, 9, 23, i % 2 ? c : d);
      for (let y = 35; y < 54; y += 4) row(b + 1, y, 6, i % 2 ? 'sand' : 'peach');
    }
    g.awning(x + 5, 16, 4, 11, 10, c, d);
    g.textile(x, 56, 46, 8, c, d, 'gold');
    g.plant(x + 21, 77, 10, 'pine', 'pear', true);
  }
  g.lamp(50, 0, 13);
  g.lamp(187, 0, 14);
}
function band(g, pos) {
  const { r, line, oval, row, record } = g;
  r(0, 0, 240, 88, 'deep');
  for (let y = 0; y < 87; y += 13) {
    r(0, y, 240, 12, 'burnt');
    row(0, y, 240, 'clay');
    g.strata(0, y + 1, 240, 10, 'clay', 'earth', y + 17);
  }
  const lift = pos === 1;
  const mid = lift ? 23 : 40;
  // Cotton folds pick up light where the band comes away.
  r(12, 0, 216, 80, 'ink');
  r(14, 0, 211, 78, 'paper');
  r(20, 0, 197, 76, 'white');
  for (let j = 0; j < 7; j++) {
    const x = 21 + j * 29;
    g.polygon(
      [
        [x, 1],
        [x + 11, 0],
        [x + 17, 73],
        [x + 9, 74],
      ],
      'cloud'
    );
    line(x + 12, 1, x + 19, 74, 'paper', 3);
    row(x, 75, 18, 'chalk');
  }
  for (let y = 65; y < 74; y += 4) {
    row(15, y, 207, 'chalk');
    for (let x = 15; x < 222; x += 7) row(x, y, 4, 'peach');
  }
  const len = pos === 0 ? 24 : 31;
  r(17, mid - 17, 208, 40, lift ? 'clay' : 'peach');
  r(16, mid - 19, 207, 39, 'ink');
  r(17, mid - 18, 205, 37, 'berry');
  r(20, mid - 16, 199, 33, 'red');
  for (const y of [mid - 16, mid + 16]) {
    row(17, y, 205, 'pink');
    for (let x = 19; x < 218; x += 6) row(x, y, 3, 'gold');
  }
  for (let j = 0; j < 6; j++) {
    const x = 37 + j * len,
      y = mid + (pos === 0 ? (j % 2) * 3 - 2 : 0);
    const green = j === 5 && pos === 2;
    line(x, y, x + (green ? 0 : 6), mid + 13, 'forest', 3);
    line(x, y, x + (green ? 0 : 6), mid + 13, 'pear');
    if (green) {
      line(x, mid + 9, x, 78, 'pine', 3);
      line(x, mid + 10, x, 77, 'leaf');
    }
    for (const d of [-1, 1]) {
      g.polygon(
        [
          [x + d * 12, y + 5],
          [x + d * 9, y + 10],
          [x + 1, y + 11],
          [x + d * 5, y + 7],
        ],
        'pine'
      );
      line(x + d * 5, y + 9, x + d * 11, y + 6, 'pear', 2);
    }
    for (const [a, b] of [
      [-6, -1],
      [6, -1],
      [0, -7],
      [-4, -6],
      [4, -6],
      [0, 4],
    ]) {
      oval(x + a, y + b, 4, 4, 'berry');
      oval(x + a, y + b - 1, 3, 3, j % 2 ? 'chalk' : 'pink');
      row(x + a - 2, y + b - 3, 4, 'paper');
    }
    oval(x, y, 5, 5, 'earth');
    oval(x, y - 1, 4, 4, 'gold');
    row(x - 2, y - 3, 4, 'paper');
  }
  for (let j = 1; j <= 5; j++) {
    const x = 37 + j * len;
    const a = pos === 0 ? (j % 2 ? 3 : -3) : 0;
    line(x - len, mid - a, x, mid + a, 'bank', 4);
    line(x - len, mid - a - 1, x, mid + a - 1, 'blue', 1);
  }
  line(37, mid, pos === 0 ? 0 : 21, mid - 5, 'bank', 3);
  line(37, mid - 1, pos === 0 ? 0 : 21, mid - 6, 'blue');
  if (lift) {
    line(20, 72, 56, 58, 'earth', 3);
    line(20, 71, 56, 57, 'gold', 2);
    for (let i = 0; i < 6; i++) {
      oval(37 + i * 31, 54, 2, 2, 'earth');
    }
    line(56, 58, 119, 78, 'earth', 3);
    line(56, 57, 119, 77, 'gold', 2);
    line(119, 78, 186, 83, 'warm', 3);
    line(119, 77, 186, 82, 'gold', 2);
    record('Six empty stitch holes in the cotton', 34, 51, 161, 6);
  } else {
    for (const x of [37, 99, 161]) {
      line(x, 56, x + 31, 57, 'earth', 4);
      line(x, 55, x + 31, 56, 'gold', 2);
      for (const k of [x, x + 31]) oval(k, 56, 2, 2, 'deep');
    }
    line(20, 72, 37, 56, 'earth', 4);
    line(20, 71, 37, 55, 'gold', 2);
  }
  for (const x of [15, 22]) {
    oval(x, 72, 5, 5, 'deep');
    oval(x, 71, 4, 4, 'gold');
    oval(x, 71, 2, 2, 'warm');
  }
  record('A yellow knot beside the first flower', 9, 65, 20, 13);
  record('Six flowers strung on blue thread', 24, mid - 14, 25 + 5 * len, 28);
  if (pos === 2) record('The green stem runs straight down', 191, mid, 3, 39);
}

export function paintHem(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part) band(g, pos);
  else shop(g, pos);
}
