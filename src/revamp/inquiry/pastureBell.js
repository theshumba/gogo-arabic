// What the two neighbours saw. Filfil is out in the pasture.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function yard(g) {
  const { r, row, oval, rnd, line, polygon, dot, ridge } = g;
  g.sky(33);
  ridge(
    36,
    [
      [0, 33],
      [20, 22],
      [39, 29],
      [80, 21],
      [113, 31],
      [146, 19],
      [158, 27],
      [191, 15],
      [230, 28],
      [240, 22],
    ],
    'rock',
    'far'
  );
  r(0, 33, 240, 55, 'leaf');
  for (let y = 37; y < 88; y += 5) {
    for (let k = 0; k < 21; k++) row(rnd(239), y + rnd(3), 2 + rnd(9), k % 3 ? 'pear' : 'cedar');
  }
  // Field hut, a pair of hay bales and shade by the canal.
  r(150, 22, 49, 25, 'deep');
  r(151, 23, 47, 22, 'earth');
  r(157, 24, 35, 19, 'burnt');
  r(165, 27, 18, 18, 'ink');
  r(167, 29, 14, 14, 'night');
  r(154, 28, 8, 7, 'deep');
  r(155, 29, 6, 5, 'lime');
  for (let x = 186; x < 197; x += 4) r(x, 27, 1, 16, 'earth');
  polygon(
    [
      [143, 24],
      [157, 11],
      [188, 11],
      [205, 24],
    ],
    'deep'
  );
  polygon(
    [
      [146, 22],
      [158, 12],
      [188, 12],
      [202, 22],
    ],
    'red'
  );
  for (let y = 13; y <= 22; y += 3) row(158 - (y - 12), y, 32 + (y - 12) * 2, 'berry');
  row(143, 23, 62, 'clay');
  row(158, 11, 32, 'sand');
  for (const [x, b] of [
    [146, 44],
    [196, 45],
    [205, 48],
  ]) {
    oval(x, b, 10, 2, 'pine');
    oval(x, b - 4, 9, 5, 'saffron');
    for (let i = -6; i <= 6; i += 2) line(x + i, b - 6, x + i - 2, b - 2, 'gold');
    row(x - 7, b - 6, 14, 'chalk');
    row(x - 8, b - 3, 17, 'earth');
  }
  for (const x of [5, 34, 80, 227]) {
    const y = 10 + rnd(11);
    r(x - 2, y, 6, 44 - y, 'earth');
    r(x - 1, y, 1, 43 - y, 'clay');
    line(x, y + 15, x - 11, y + 2, 'earth', 2);
    line(x, y + 16, x + 12, y + 5, 'earth', 2);
    for (const [dx, dy] of [
      [-13, 5],
      [11, 6],
      [0, -3],
      [-8, 2],
      [12, -2],
    ]) {
      oval(x + dx, y + dy, 15, 8, 'pine');
      oval(x + dx - 3, y + dy - 3, 13, 7, 'cedar');
      oval(x + dx - 4, y + dy - 5, 10, 5, 'leaf');
      for (let k = 0; k < 14; k++) dot(x + dx + rnd(18) - 11, y + dy - 9 + rnd(7), 'pear');
    }
  }
  r(0, 48, 240, 40, 'sand');
  for (let x = 0; x < 240; x += 16) {
    r(x, 40, 3, 12, 'deep');
    row(x, 40, 3, 'chalk');
    r(x, 41, 1, 9, 'peach');
  }
  for (const y of [43, 48]) {
    r(0, y, 240, 2, 'earth');
    row(0, y - 1, 240, 'peach');
  }
  for (let k = 0; k < 150; k++) row(rnd(240), 53 + rnd(35), 2 + rnd(4), k % 4 ? 'peach' : 'chalk');
}
function basket(g, x, y) {
  const { r, row, oval, polygon, line, record } = g;
  oval(x, y + 18, 23, 5, 'earth');
  polygon(
    [
      [x - 24, y],
      [x + 24, y],
      [x + 19, y + 20],
      [x - 18, y + 20],
    ],
    'deep'
  );
  for (let j = 0; j < 17; j++) {
    const w = 21 - Math.floor(j / 4);
    row(x - w, y + 1 + j, 2 * w + 1, j % 3 ? 'peach' : 'burnt');
    for (let a = -14; a <= 15; a += 6) row(x + a - (j % 2), y + 1 + j, 2, j % 2 ? 'clay' : 'chalk');
  }
  for (const d of [-1, 1]) {
    line(x + d * 16, y, x + d * 13, y + 18, 'earth', 2);
  }
  r(x - 24, y - 4, 49, 7, 'earth');
  row(x - 24, y - 3, 49, 'gold');
  row(x - 24, y - 2, 49, 'sand');
  for (let a = x - 23; a <= x + 22; a += 3) r(a, y - 3, 1, 5, 'burnt');
  row(x - 24, y + 1, 49, 'chalk');
  record('Fig basket', x - 24, y - 4, 49, 25);
}
function leaf(g, x, y, left) {
  const { line, row, r, dot } = g;
  const d = left ? -1 : 1;
  for (let i = 0; i < 16; i++) {
    const a = i % 6 > 3 ? 1 : 0,
      u = x + d * a,
      w = 20 - Math.floor(i / 5);
    row(left ? u - w : u, y + i, w, i % 4 ? 'cedar' : 'forest');
    row(left ? u - w + 3 : u + 6, y + i, 9, i % 4 ? 'leaf' : 'pine');
    dot(left ? u - w + 4 : u + 6, y + i, i % 2 ? 'lime' : 'leaf');
  }
  line(x + 3 * d, y, x + 2 * d, y + 13, 'pear');
  r(left ? x - 19 : x, y, 20, 2, 'pine');
  row(left ? x - 19 : x, y, 20, 'lime');
}
function shoots(g, x, y) {
  const { line, oval } = g;
  line(x, y - 23, x, y, 'pine', 2);
  for (const [d, dy] of [
    [1, -8],
    [-1, -13],
    [1, -19],
  ]) {
    oval(x + d * 7, y + dy, 7, 4, 'forest');
    oval(x + d * 7, y + dy - 1, 6, 3, 'leaf');
    line(x, y + dy + 3, x + 11 * d, y + dy - 2, 'lime');
  }
}
function tear(g, pos) {
  const { r, row, oval, line, dot, rnd, record } = g;
  r(0, 50, 240, 38, 'earth');
  for (let y = 50; y < 88; y += 6) {
    r(0, y + 1, 240, 5, 'burnt');
    row(0, y, 240, 'deep');
    row(0, y + 1, 240, 'clay');
  }
  for (let j = 0; j < 84; j++) row(rnd(240), 53 + rnd(33), rnd(8), 'earth');
  for (let i = 0; i < 7; i++) {
    oval(33 + i * 5, 53 - (i % 3) * 4, 5, 6, 'berry');
    oval(32 + i * 5, 52 - (i % 3) * 4, 4, 5, 'plum');
    r(32 + i * 5, 44 - (i % 3) * 4, 2, 4, 'leaf');
    row(31 + i * 5, 49 - (i % 3) * 4, 2, 'pink');
  }
  if (pos === 0) leaf(g, 70, 44, true);
  basket(g, 45, 57);
  line(58, 57, 62, 49, 'earth', 2);
  line(58, 57, 61, 49, 'chalk');
  oval(136, 75, 27, 6, 'deep');
  for (let j = 0; j < 112; j++) {
    const x = 87 + rnd(74),
      y = 73 + rnd(10);
    row(x, y, 2 + rnd(2), j % 4 ? 'night' : 'sand');
  }
  shoots(g, 135, 58);
  leaf(g, 134, 58, false);
  if (pos === 1) leaf(g, 110, 58, true);
  if (pos === 2) {
    leaf(g, 134, 58, true);
    r(113, 64, 43, 3, 'forest');
    row(113, 64, 43, 'aqua');
    r(121, 63, 4, 5, 'pine');
    row(121, 63, 4, 'spray');
    line(122, 66, 118, 77, 'aqua');
    line(123, 66, 130, 74, 'blue');
  } else {
    line(173, 74, 198, 69, 'aqua', 2);
  }
  for (let j = 0; j < 3; j++) {
    oval(204, 65, 16 - j * 3, 11 - j * 2, j % 2 ? 'blue' : 'aqua');
    oval(204, 65, 14 - j * 3, 9 - j * 2, 'pine');
  }
  oval(204, 65, 7, 5, 'earth');
  dot(123, 45, 'spray');
  record('Leaf pot', 112, 32, 43, 45);
}
function dayoff(g, pos) {
  const { r, row, oval, rnd, dot, line, polygon, record } = g;
  // The fence, empty board by the trough and the gate to pasture.
  for (const [x, y] of [
    [24, 60],
    [83, 55],
    [195, 60],
  ]) {
    oval(x + 5, 75, 17, 4, 'clay');
    r(x - 3, 27, 8, 48, 'ink');
    r(x - 2, 28, 5, 46, 'earth');
    r(x - 2, 28, 2, 45, 'peach');
    r(x - 5, 24, 12, 4, 'deep');
    row(x - 5, 24, 12, 'chalk');
    r(x - 1, y - 21, 4, 5, 'night');
  }
  for (const y of [46, 54, 62]) {
    r(24, y, 61, 6, 'ink');
    r(25, y + 1, 59, 4, 'burnt');
    row(24, y, 61, 'sand');
    dot(27, y + 2, 'gold');
  }
  line(25, 64, 81, 47, 'deep', 4);
  line(25, 63, 81, 46, 'clay', 3);
  r(124, 41, 9, 31, 'earth');
  r(124, 43, 3, 27, 'burnt');
  r(98, 31, 62, 32, 'deep');
  r(100, 33, 58, 27, 'earth');
  for (let k = 0; k < 7; k++) {
    const x = 102 + 8 * k;
    r(x, 35, 6, 22, 'sand');
    r(x, 36, 6, 7, k % 2 ? 'pool' : 'berry');
    row(x + 1, 38, 4, 'chalk');
    oval(x + 2, 49, 2, 2, 'burnt');
    dot(x + 2, 49, 'chalk');
  }
  for (const [x, y] of [
    [124, 7],
    [24, 35],
    [195, 35],
  ]) {
    r(x - 3, y, 12, 4, 'deep');
    row(x - 3, y, 12, 'peach');
    r(x + 4, y - 1, 5, 4, 'burnt');
    row(x + 4, y - 1, 5, 'chalk');
  }
  r(122, 10, 6, 21, 'earth');
  r(122, 10, 2, 21, 'peach');
  row(106, 31, 44, 'sand');
  for (let j = 0; j < 6; j++) {
    const x = 100 + j * 12,
      y = 67 + rnd(16);
    oval(x, y, 3, 2, 'earth');
    oval(x, y + 1, 2, 1, 'sand');
  }
  oval(197, 80, 36, 5, 'earth');
  polygon(
    [
      [161, 57],
      [233, 57],
      [225, 80],
      [169, 80],
    ],
    'night'
  );
  polygon(
    [
      [164, 58],
      [230, 58],
      [224, 78],
      [170, 78],
    ],
    'burnt'
  );
  for (let y = 66; y < 78; y += 5) row(169, y, 55, 'peach');
  r(162, 55, 70, 9, 'earth');
  r(163, 55, 68, 8, 'peach');
  r(164, 56, 66, 5, 'pool');
  row(165, 56, 63, 'blue');
  for (let i = 0; i < 13; i++) row(164 + rnd(61), 56 + rnd(5), 4, i % 3 ? 'aqua' : 'white');
  for (const x of [172, 220]) {
    r(x, 62, 4, 18, 'deep');
    r(x + 1, 63, 2, 16, 'rock');
    dot(x + 1, 67, 'chalk');
  }
  const [x, y] = [
    [195, 35],
    [24, 35],
    [124, 7],
  ][pos];
  // The bell has no clapper.
  oval(x + 5, y + 4, 5, 6, 'deep');
  oval(x + 5, y + 4, 3, 4, 'gold');
  oval(x + 5, y + 4, 2, 3, 'plum');
  oval(x + 5, y + 12, 9, 7, 'ink');
  oval(x + 5, y + 12, 8, 6, 'saffron');
  for (let i = 0; i <= 7; i++) {
    row(x - 4 - i / 2, y + 12 + i, 19 + i, 'deep');
    row(x - 3 - i / 2, y + 11 + i, 17 + i, 'gold');
    row(x - 1 - i / 2, y + 11 + i, 4, 'chalk');
    row(x + 9, y + 11 + i, 3 + i / 2, 'flame');
  }
  r(x - 9, y + 18, 29, 4, 'deep');
  row(x - 9, y + 18, 29, 'paper');
  row(x - 8, y + 19, 27, 'gold');
  record('Silent bell', x - 9, y - 2, 29, 24);
}
export function paintPastureBell(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  yard(g);
  if (part) dayoff(g, pos);
  else tear(g, pos);
}
