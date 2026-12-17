// The cloth high on the pass and the slow mill in the yard.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function mill(g) {
  const { r, dot, row, line, polygon, oval, record, rnd } = g;
  row(0, 80, 93, 'ink');
  for (let x = 0; x < 59; x += 7) {
    r(x, 71, 6, 9, 'deep');
    r(x, 71, 4, 8, 'clay');
    row(x, 76 + rnd(5), 3, 'peach');
  }
  r(1, 34, 57, 38, 'ink');
  r(1, 36, 55, 34, 'sand');
  r(42, 36, 14, 34, 'clay');
  for (let n = 0; n < 36; n++) {
    const x = 2 + rnd(39),
      y = 41 + rnd(28);
    row(x, y, 2 + rnd(4), n % 2 ? 'peach' : 'chalk');
  }
  for (const x of [7, 27, 45]) {
    r(x, 43, 8, 13, 'earth');
    r(x + 1, 45, 6, 10, 'deep');
    r(x + 1, 46, 2, 5, 'flame');
    r(x + 4, 46, 2, 5, 'gold');
    row(x - 1, 56, 10, 'chalk');
  }
  r(13, 21, 8, 14, 'deep');
  r(13, 21, 5, 14, 'warm');
  r(11, 20, 12, 3, 'berry');
  row(11, 20, 12, 'chalk');
  polygon(
    [
      [-6, 40],
      [6, 26],
      [49, 26],
      [61, 40],
    ],
    'ink'
  );
  polygon(
    [
      [-4, 39],
      [6, 27],
      [48, 27],
      [59, 39],
    ],
    'red'
  );
  for (let i = 0; i < 4; i++) {
    const w = 43 + i * 5;
    row(6 - i * 3, 27 + i * 3, w, 'burnt');
    for (let j = 0; j < w - 3; j += 4) row(6 - i * 3 + j, 27 + i * 3, 3, i % 2 ? 'peach' : 'clay');
  }
  r(4, 25, 48, 2, 'deep');
  row(4, 25, 48, 'sand');
  row(0, 40, 61, 'chalk');
  r(4, 60, 16, 17, 'deep');
  r(6, 61, 13, 15, 'earth');
  for (const x of [7, 11, 15]) r(x, 61, 1, 15, 'clay');
  r(32, 70, 54, 6, 'pine');
  for (const [rad, tone] of [
    [16, 'ink'],
    [15, 'earth'],
    [14, 'peach'],
    [13, 'deep'],
    [12, 'bank'],
    [11, 'pine'],
  ])
    oval(58, 66, rad, rad, tone);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6 + 0.09;
    line(57, 65, 57 + Math.round(12 * Math.cos(a)), 65 + Math.round(12 * Math.sin(a)), 'burnt', 2);
    line(57, 65, 57 + Math.round(12 * Math.cos(a)), 65 + Math.round(12 * Math.sin(a)), 'sand');
    const x = 56 + Math.round(16 * Math.cos(a)),
      y = 65 + Math.round(16 * Math.sin(a));
    r(x, y, 4, 3, 'deep');
    row(x, y, 3, 'clay');
    dot(x, y, 'gold');
  }
  oval(58, 66, 5, 5, 'ink');
  oval(57, 65, 4, 4, 'saffron');
  oval(57, 65, 2, 2, 'deep');
  dot(56, 64, 'paper');
  for (let n = 0; n < 24; n++) row(rnd(92), 81 + rnd(7), 2 + rnd(7), n % 3 ? 'spray' : 'blue');
  record('Water mill and wheel', 0, 20, 76, 64);
}
function lookout(g, p) {
  const { r, row, dot, line, sky, ridge, oval, polygon, water, rnd, record } = g;
  sky(51);
  oval(82, 15, 12, 12, 'chalk');
  oval(82, 15, 10, 10, 'paper');
  ridge(
    65,
    [
      [0, 22],
      [18, 12],
      [41, 29],
      [67, 18],
      [94, 44],
      [119, 32],
      [136, 41],
      [182, 18],
      [201, 25],
      [219, 6],
      [239, 16],
    ],
    'far',
    'chalk'
  );
  ridge(
    74,
    [
      [0, 24],
      [25, 22],
      [63, 40],
      [92, 32],
      [121, 55],
      [167, 35],
      [198, 48],
      [242, 13],
    ],
    'rock',
    'haze'
  );
  ridge(
    82,
    [
      [0, 46],
      [70, 58],
      [127, 45],
      [159, 59],
      [239, 32],
    ],
    'steep',
    'far'
  );
  water(70, 89, 'pool', 'aqua');
  for (let x = 0; x < 240; x += 2 + rnd(9)) {
    const y = 68 + rnd(5),
      h = 7 + rnd(x < 190 ? 20 : 31);
    r(x, y - h, 2, h + 3, 'forest');
    oval(x, y - 2, 5, 4, 'forest');
    for (let z = 0; z < 3; z++) {
      const a = y - h + z * 4;
      polygon(
        [
          [x, a],
          [x - 4 - z, a + 7 + z],
          [x + 4, a + 7 + z],
        ],
        z % 2 ? 'pine' : 'forest'
      );
      line(x, a, x - 4 - z, a + 7 + z, 'leaf');
    }
  }
  mill(g);
  polygon(
    [
      [74, 88],
      [101, 78],
      [122, 75],
      [128, 68],
      [152, 65],
      [156, 60],
      [189, 61],
      [200, 70],
      [224, 64],
      [240, 52],
      [240, 89],
    ],
    'ink'
  );
  for (const [x, y, w] of [
    [151, 62, 39],
    [125, 69, 37],
    [188, 71, 27],
    [216, 65, 29],
    [95, 79, 37],
    [142, 78, 53],
    [201, 82, 41],
  ]) {
    r(x, y, w, 14, 'steep');
    r(x, y, w - 6, 8, 'rock');
    r(x, y, w, 3, 'far');
    row(x + 1, y, w - 2, 'sand');
    line(x, y, x - 8, y + 12, 'rock', 4);
    line(x, y, x - 6, y + 9, 'clay');
    for (let i = 0; i < 10; i++)
      row(x + rnd(w - 3), y + 3 + rnd(9), 1 + rnd(4), i % 2 ? 'steep' : 'far');
  }
  r(167, 13, 6, 49, 'ink');
  r(168, 13, 4, 47, 'burnt');
  r(168, 13, 1, 45, 'gold');
  for (let i = 0; i < 3; i++) row(166, 54 + i * 3, 8, 'sand');
  oval(169, 12, 4, 3, 'deep');
  oval(169, 11, 3, 2, 'gold');
  row(167, 10, 3, 'paper');
  const knots = [
    [
      [165, 19],
      [161, 31],
      [162, 43],
      [159, 55],
    ],
    [
      [165, 19],
      [154, 25],
      [146, 35],
      [136, 41],
    ],
    [
      [165, 19],
      [153, 18],
      [141, 20],
      [129, 19],
    ],
  ][p];
  for (let i = 1; i < 4; i++) {
    const [a, b] = knots[i - 1],
      [x, y] = knots[i];
    line(a - 2, b - 2, x - 2, y - 2, 'night', 6);
    line(a - 1, b - 1, x - 1, y - 1, 'smoke', 4);
    line(a - 1, b - 1, x - 1, y - 1, 'frost', 3);
  }
  for (const [x, y] of knots) {
    oval(x, y, 4, 4, 'deep');
    oval(x, y, 3, 3, 'smoke');
    oval(x - 1, y - 1, 2, 2, 'white');
    dot(x + 1, y + 1, 'paper');
  }
  for (let x = 210; x < 246; x += 5) {
    const y = 66 - rnd(9);
    r(x, y, 2, 25, 'forest');
    for (let j = 0; j < 17; j++) {
      const u = x + rnd(12) - 6,
        b = y + rnd(10);
      r(u, b, 3, 3, 'cedar');
      row(u, b, 2, j % 3 ? 'pear' : 'sand');
    }
  }
  record('Rabi’s pole', 166, 9, 8, 54);
  record('Four white knots', knots[3][0] - 4, 14, 174 - knots[3][0], knots[3][1] - 9);
}
function stone(g, p) {
  const { r, dot, row, line, textile, oval, record, rnd } = g;
  r(0, 0, 240, 88, 'deep');
  for (let y = -12; y < 88; y += 18) {
    r(0, y, 240, 17, 'earth');
    row(0, y, 240, 'clay');
    for (let j = 0; j < 80; j++)
      row(rnd(240), y + 1 + rnd(16), 3 + rnd(12), j % 5 ? 'burnt' : 'clay');
  }
  textile(-5, -3, 61, 95, 'bank', 'lake', 'aqua');
  for (let y = 3; y < 88; y += 5) {
    r(56, y, 6, 3, 'deep');
    row(56, y, 6, 'sand');
  }
  const x = 124,
    y = 41;
  oval(x + 3, y + 9, 48, 36, 'deep');
  for (const [dy, h, tone] of [
    [6, 36, 'ink'],
    [5, 36, 'steep'],
    [3, 36, 'rock'],
    [1, 35, 'far'],
    [-2, 35, 'ink'],
    [-3, 35, 'steep'],
    [-5, 35, 'rock'],
    [-6, 34, 'smoke'],
    [-7, 32, 'chalk'],
    [-7, 31, 'smoke'],
  ])
    oval(x, y + dy, 45, h, tone);
  for (let i = 0; i < 180; i++) {
    const a = rnd(600) / 100,
      l = rnd(40);
    const u = x + Math.round(Math.sin(a) * l),
      v = y - 7 + Math.round(Math.cos(a) * l * 0.74);
    row(u, v, 1 + rnd(2), i % 4 ? 'chalk' : 'far');
  }
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI) / 7;
    const u = x + Math.round(Math.cos(a) * 16),
      v = y - 7 + Math.round(Math.sin(a) * 12);
    const h = x + Math.round(Math.cos(a + 0.24) * 40),
      k = y - 7 + Math.round(Math.sin(a + 0.24) * 29);
    line(u, v, h, k, 'far');
    line(u, v + 1, h, k + 1, 'paper');
  }
  oval(x, y - 7, 10, 8, 'paper');
  oval(x, y - 8, 10, 8, 'rock');
  oval(x, y - 7, 9, 7, 'steep');
  oval(x, y - 6, 8, 6, 'ink');
  for (const [u, v] of [
    [124, 32],
    [126, 37],
    [120, 35],
  ]) {
    oval(u, v, 2, 1, 'saffron');
    dot(u - 1, v, 'paper');
  }
  oval(155, 44, 5, 4, 'bank');
  oval(155, 44, 4, 3, 'pool');
  oval(154, 43, 2, 1, 'blue');
  record('The blue dot and the central hopper', 79, 0, 91, 82);
  for (const [a, b, rr] of [
    [26, 24, 17],
    [26, 63, 14],
    [209, 32, 21],
  ]) {
    oval(a + 1, b + 3, rr + 2, rr - 2, 'night');
    oval(a, b, rr + 2, rr - 2, 'saffron');
    oval(a, b - 1, rr + 2, rr - 2, 'sand');
    oval(a, b - 1, rr, rr - 4, 'berry');
    if (b === 63) oval(a, b - 1, rr - 2, rr - 6, 'lake');
    for (let j = 0; j < (b === 63 ? 7 : 65); j++) {
      const t = j * 2.4,
        rad = b === 63 ? 8 : rnd(rr - 2);
      const u = a + Math.round(Math.cos(t) * rad),
        v = b + Math.round(Math.sin(t) * rad * 0.65);
      oval(u, v, 2, 1, b === 63 ? 'blue' : j % 3 ? 'saffron' : 'clay');
      row(u - 1, v - 1, 2, b === 63 ? 'spray' : 'chalk');
    }
    record(b === 63 ? 'Painted wheat' : 'Grain bowl', a - rr - 2, b - rr, rr * 2 + 4, rr * 2 + 3);
  }
  for (let j = 0; j < 22; j++) {
    const a = 174 + rnd(63),
      b = 56 + rnd(34);
    oval(a, b, 2, 1, 'saffron');
    row(a - 2, b - 1, 2, 'chalk');
  }
  const [u, v] = [
    [93, 44],
    [124, 35],
    [155, 44],
  ][p];
  oval(u + 3, v + 3, 8, 4, 'rock');
  oval(u, v, 5, 4, 'night');
  oval(u, v, 4, 3, 'clay');
  line(u - 5, v - 9, u - 10, v - 28, 'night', 11);
  line(u - 4, v - 8, u - 9, v - 27, 'burnt', 9);
  line(u - 4, v - 4, u - 9, v - 26, 'peach', 5);
  line(u - 3, v - 4, u - 8, v - 26, 'chalk', 2);
  oval(u - 5, v - 24, 6, 5, 'deep');
  oval(u - 5, v - 25, 5, 4, 'chalk');
  oval(u - 5, v - 25, 3, 2, 'peach');
  dot(u - 5, v - 25, 'red');
  for (let i = 0; i < 3; i++) row(u - 6, v - 9 + i * 2, 11, i === 1 ? 'gold' : 'red');
  record('Pomegranate handle', u - 11, v - 30, 18, 36);
}
export function paintPole(plot, part, pos, take) {
  const g = chisels(studio(plot, 'mountain', take));
  if (part) stone(g, pos);
  else lookout(g, pos);
}
