// From below, the yellow lip can hide most of the latch.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function board(g, x, y, w, h, grain = false) {
  const { r, row, rnd, dot } = g;
  r(x, y, w, h, 'deep');
  r(x + 1, y + 1, w - 3, h - 3, 'burnt');
  r(x + 1, y + 1, w - 5, h - 5, 'clay');
  r(x + 1, y + 1, w - 6, Math.min(3, h - 4), 'sand');
  r(x + 1, y + 2, 2, h - 6, 'peach');
  for (let i = 0; i < Math.ceil((w * h) / 100); i++) {
    const a = x + 3 + rnd(w - 6),
      b = y + 3 + rnd(h - 6),
      c = i % 3 ? 'burnt' : 'peach';
    if (grain) r(a, b, 1, Math.min(y + h - b - 3, rnd(18)), c);
    else row(a, b, Math.min(x + w - a - 4, rnd(25)), c);
    dot(a - 1, b - 1, 'peach');
  }
}
function pin(g, x, y, n) {
  const { oval, row, dot } = g;
  oval(x + 1, y + 2, n + 1, n + 1, 'earth');
  oval(x, y, n + 1, n + 1, 'ink');
  oval(x, y, n, n, 'lake');
  oval(x - 1, y - 1, n - 1, n - 1, 'blue');
  row(x - n + 1, y - 1, 2, 'spray');
  dot(x, y - n, 'white');
}
function low(g, pos) {
  const { r, row, oval, rnd, line, polygon, record } = g;
  g.sky(86);
  oval(45, 30, 18, 18, 'chalk');
  oval(45, 30, 15, 15, 'white');
  g.palm(10, 88, 62, 1, 26);
  g.palm(221, 91, 57, 6, 20);
  board(g, 162, -3, 44, 98, true);
  board(g, 21, 40, 132, 23);
  board(g, 73, 0, 39, 93, true);
  polygon(
    [
      [75, 43],
      [82, 45],
      [110, 63],
      [110, 77],
      [75, 54],
    ],
    'earth'
  );
  for (let i = 0; i < 9; i++) row(42 + i * 3, 64 + i, rnd(9) + 2, 'paper');
  // Far wall of the iron catch.
  r(173, 31, 20, 37, 'ink');
  r(175, 32, 15, 34, 'bank');
  r(176, 33, 3, 27, 'pool');
  pin(g, 183, 39, 4);
  const v = [16, 53, 30][pos],
    y = (x) => Math.round(48 + ((x - 50) * (v - 48)) / 144);
  for (let x = 38; x < 197; x++) {
    const b = y(x);
    r(x, b - 14, 1, 21, 'deep');
    r(x, b - 13, 1, 17, 'earth');
    if (x === 196) break;
    r(x, b - 12, 1, 13, 'clay');
    r(x, b - 12, 1, 3, 'peach');
    r(x, b - 12, 1, 1, 'chalk');
    r(x, b, 1, 2, 'burnt');
    if (x % 23 === 3) r(x, b - 9, 1, 9, 'peach');
  }
  // Keep even the raised bar inside Nuha's view.
  for (let i = 0; i < 27; i++) {
    const x = 48 + rnd(133),
      yy = rnd(8);
    for (let u = 0; u < 3 + rnd(9); u++)
      r(x + u, y(x + u) - 9 + yy, 1, 1, i % 4 ? 'burnt' : 'sand');
  }
  pin(g, 52, 44, 6);
  for (let x = 117; x <= 125; x++) r(x, y(x) - 15, 1, 23, 'bank');
  r(119, y(119) - 15, 3, 22, 'blue');
  r(120, y(120) - 13, 1, 15, 'spray');
  line(120, y(120) - 10, 116, -1, 'bank', 5);
  line(121, y(120) - 10, 117, -1, 'aqua', 2);
  // Squared, curved outer cheek, forward rim and the painted spot.
  polygon(
    [
      [145, 34],
      [166, 34],
      [166, 54],
      [193, 54],
      [193, 66],
      [166, 69],
      [148, 64],
      [145, 56],
    ],
    'ink'
  );
  polygon(
    [
      [147, 36],
      [164, 36],
      [164, 56],
      [191, 56],
      [191, 64],
      [166, 67],
      [149, 62],
      [147, 55],
    ],
    'bank'
  );
  r(147, 36, 16, 20, 'lake');
  r(147, 36, 4, 20, 'pool');
  row(147, 36, 16, 'spray');
  row(147, 37, 16, 'blue');
  line(148, 56, 151, 60, 'blue');
  line(151, 60, 163, 63, 'pool');
  row(166, 57, 21, 'lake');
  oval(155, 44, 5, 5, 'saffron');
  oval(154, 43, 4, 4, 'gold');
  row(152, 41, 4, 'white');
  record('Yellow paint on the lip of the hook', 149, 38, 11, 12);
  if (pos === 1) record('Bar seated behind the hook', 139, 39, 56, 21);
}
function basket(g, x, y) {
  const { r, line, oval, row, dot } = g;
  oval(x + 3, y + 21, 17, 7, 'earth');
  for (const d of [-1, 0, 1]) {
    line(x - 12, y + 13, x, y + d, d ? 'earth' : 'gold');
    line(x, y + d, x + 11, y + 13, d ? 'earth' : 'sand');
  }
  for (let k = 0; k < 15; k++) {
    const size = 15 - Math.floor(k / 3),
      a = y + 12 + k;
    row(x - size, a, 2 * size + 1, 'deep');
    row(x - size + 1, a, 2 * size - 1, k % 4 ? 'saffron' : 'burnt');
    for (let u = x - size + 2 + (k % 2); u < x + size - 1; u += 4)
      row(u, a, 2, k % 4 ? 'gold' : 'peach');
  }
  r(x - 16, y + 12, 33, 4, 'earth');
  row(x - 15, y + 12, 30, 'chalk');
  row(x - 14, y + 14, 29, 'sand');
  for (let i = -9; i < 11; i += 5) dot(x + i, y + 16, 'paper');
}
function yard(g, pos) {
  const { r, row, oval, rnd, line, polygon, dot, record } = g;
  g.sky(31);
  g.ridge(
    36,
    [
      [0, 27],
      [21, 19],
      [52, 29],
      [84, 15],
      [103, 19],
      [138, 29],
      [197, 13],
      [223, 21],
      [240, 17],
    ],
    'far',
    'haze'
  );
  g.ridge(
    41,
    [
      [0, 32],
      [55, 23],
      [98, 35],
      [118, 26],
      [169, 32],
      [195, 29],
      [220, 21],
      [240, 22],
    ],
    'rock',
    'steep'
  );
  r(0, 36, 240, 52, 'pear');
  for (let i = 0; i < 285; i++)
    row(rnd(240), 37 + rnd(51), 2 + rnd(8), ['leaf', 'lime', 'cedar', 'pear'][i % 4]);
  g.palm(13, 44, 32, 2, 16);
  g.palm(225, 43, 27, -5, 16);
  g.palm(194, 46, 33, 2, 12);
  polygon(
    [
      [75, 42],
      [144, 42],
      [205, 88],
      [35, 88],
    ],
    'sand'
  );
  polygon(
    [
      [75, 47],
      [163, 56],
      [197, 78],
      [72, 78],
    ],
    'peach'
  );
  for (let i = 0; i < 48; i++)
    row(73 + rnd(90), 60 + rnd(29), 2 + rnd(6), i % 4 ? 'chalk' : 'clay');
  for (const y of [37, 53]) {
    board(g, -3, y, 61, 9);
    board(g, 177, y, 69, 9);
  }
  for (const x of [30, 174]) {
    oval(x + 21, 73, 24, 4, 'burnt');
    board(g, x, 12, 20, 62, true);
    r(x, 14, 19, 4, 'earth');
    r(x - 1, 9, 21, 6, 'deep');
    r(x, 10, 19, 3, 'peach');
    row(x, 10, 17, 'chalk');
  }
  line(58, 57, 145, 20, 'deep', 9);
  line(59, 57, 146, 20, 'burnt', 6);
  line(60, 57, 147, 20, 'peach');
  for (const y of [17, 40, 58]) board(g, 49, y, 123, 11);
  for (const x of [55, 153]) {
    board(g, x, 14, 11, 56, true);
    pin(g, x + 5, 63, 2);
    pin(g, x + 5, 21, 2);
  }
  for (const y of [18, 59]) {
    r(44, y, 15, 6, 'ink');
    r(45, y + 1, 13, 3, 'lake');
    row(46, y + 1, 9, 'blue');
  }
  const h = pos === 1 ? 33 : 44;
  for (let k = 0; k < 9; k++)
    line(
      106,
      37 + k,
      184,
      h - 8 + k,
      ['deep', 'chalk', 'peach', 'sand', 'peach', 'peach', 'clay', 'earth', 'deep'][k]
    );
  pin(g, 110, 41, 3);
  r(171, 34, 7, 14, 'ink');
  r(172, 35, 4, 10, 'lake');
  r(172, 35, 4, 3, 'gold');
  r(172, 44, 14, 3, 'bank');
  // The ribbon clears the basket at the far left. Its lower end passes behind the peg near the catch.
  const [a, b] = [
    [39, 32],
    [141, 53],
    [185, 29],
  ][pos];
  if (pos === 1) basket(g, a, b);
  const loop = pos === 1 ? 56 : 46;
  for (const [shift, col] of [
    [0, 'bank'],
    [2, 'blue'],
    [3, 'spray'],
  ]) {
    line(152 + shift, h, 147 + shift, 13, col, shift === 3 ? 1 : 3);
    line(147 + shift, 13, 139 + shift, 13, col, shift === 3 ? 1 : 3);
    line(139 + shift, 13, 139 + shift, loop - 8, col, shift === 3 ? 1 : 3);
    line(139 + shift, loop - 8, 133 + shift, loop - 3, col, shift === 3 ? 1 : 2);
    line(133 + shift, loop - 3, 139 + shift, loop + 3, col, shift === 3 ? 1 : 2);
    line(139 + shift, loop + 3, 145 + shift, loop - 3, col, shift === 3 ? 1 : 2);
    line(145 + shift, loop - 3, 139 + shift, loop - 8, col, shift === 3 ? 1 : 2);
  }
  pin(g, 145, 15, 2);
  if (pos !== 1) basket(g, a, b);
  oval(a, b, 5, 4, 'deep');
  oval(a - 1, b - 1, 4, 3, 'clay');
  row(a - 3, b - 2, 5, 'sand');
  dot(a - 2, b - 2, 'white');
  for (let i = 2; i < 230; i += 13)
    if (i < 66 || i > 185) g.plant(i, 75 + rnd(14), 9, 'cedar', 'lime', i % 3 === 0);
  record('The third hand and Zaynab’s basket', a - 17, b - 5, 34, 33);
}
export function paintPasture(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  g.r(0, 0, 240, 88, 'night');
  if (part === 0) low(g, pos);
  else yard(g, pos);
}
