// Three generations look along the same street. In the second scene only
// the covers move. Ties, tray, bridge reflections and basket shadows stay put.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function street(g, pos) {
  const { r, row, line, dot, oval, record, rnd, polygon } = g;
  g.sky(57);
  oval(101, 21, 14, 14, 'chalk');
  oval(101, 21, 11, 11, 'paper');
  for (let i = 0; i < 22; i++) {
    const x = 4 + i * 11,
      y = 35 + rnd(17);
    r(x, y, 14, 30, 'rock');
    r(x, y, 9, 30, 'far');
    row(x - 1, y, 16, 'chalk');
    if (i % 3 === 0) oval(x + 5, y - 1, 6, 5, 'far');
    r(x + 4, y + 4, 2, 6, 'steep');
  }
  g.palm(139, 60, 31, 4, 10);
  r(0, 58, 240, 30, 'sand');
  polygon(
    [
      [0, 76],
      [120, 58],
      [201, 58],
      [240, 88],
      [0, 88],
    ],
    'peach'
  );
  for (let i = 0; i < 80; i++) row(rnd(240), 59 + rnd(28), 2 + rnd(5), i % 3 ? 'sand' : 'clay');
  for (let j = 0; j < 3; j++) r(0, 79 + 3 * j, 86 - 6 * j, 2, 'earth');
  g.palm(24, 69, 50, 4, 19);
  if (pos !== 2) {
    r(40, 18, 9, 37, 'rock');
    r(41, 17, 5, 36, 'clay');
    r(38, 16, 13, 4, 'earth');
    row(38, 16, 13, 'chalk');
  } else {
    r(65, 7, 19, 35, 'berry');
    for (let k = 0; k < 7; k++) {
      r(66, 10 + k * 4, 13, 3, 'clay');
      row(66, 10 + k * 4, 13, 'peach');
      r(70 + 4 * (k % 2), 10 + k * 4, 1, 3, 'red');
    }
    r(62, 5, 25, 5, 'earth');
    row(62, 5, 25, 'chalk');
    row(63, 6, 18, 'peach');
    r(67, 2, 15, 3, 'deep');
    record('New brick chimney', 62, 2, 25, 37);
  }
  if (pos === 1) {
    for (const x of [26, 85]) {
      r(x, 12, 2, 25, 'earth');
      row(x - 1, 12, 4, 'chalk');
    }
    line(27, 14, 55, 18, 'deep');
    line(55, 18, 86, 14, 'deep');
    for (let i = 0; i < 3; i++) {
      let x = 31 + 18 * i,
        y = i === 1 ? 17 : 15;
      polygon(
        [
          [x, y],
          [x + 14, y],
          [x + 12, y + 12],
          [x - 4, y + 10],
        ],
        'spray'
      );
      polygon(
        [
          [x, y],
          [x + 11, y],
          [x + 8, y + 10],
          [x - 3, y + 9],
        ],
        'white'
      );
      r(x + 1, y - 1, 2, 3, 'burnt');
    }
    record('Cloths on the front roof', 26, 12, 61, 24);
  }
  r(0, 35, 92, 44, 'earth');
  r(0, 35, 76, 43, 'peach');
  r(0, 38, 76, 4, 'clay');
  r(0, 33, 95, 5, 'burnt');
  r(0, 34, 77, 2, 'chalk');
  row(0, 33, 95, 'paper');
  for (let x = 6; x < 92; x += 13) {
    r(x, 36, 6, 6, 'earth');
    r(x, 36, 4, 4, 'sand');
  }
  for (const x of [18, 55]) {
    oval(x, 57, 13, 14, 'clay');
    r(x - 13, 58, 27, 20, 'clay');
    oval(x, 57, 11, 12, 'deep');
    r(x - 11, 58, 23, 20, 'deep');
    r(x - 8, 57, 17, 21, 'burnt');
    for (let i = 0; i < 4; i++) r(x - 8 + i * 4, 57, 1, 21, 'earth');
    if (x === 18) {
      r(2, 68, 32, 10, 'deep');
      for (let k = 0; k < 3; k++) {
        oval(8 + k * 10, 66, 5, 3, 'gold');
        row(6 + 10 * k, 64, 4, 'paper');
      }
      r(2, 68, 32, 3, 'sand');
      row(2, 68, 32, 'chalk');
    }
  }
  r(28, 40, 21, 13, 'night');
  r(29, 41, 19, 10, 'lake');
  oval(38, 46, 6, 3, 'gold');
  for (let i = 0; i < 3; i++) line(35 + 3 * i, 45, 36 + 3 * i, 46, 'white');
  record('Bread sign', 28, 40, 21, 13);
  g.lamp(81, 40, 12);
  if (pos === 0) {
    for (let i = 0; i < 4; i++) {
      const x = 158 + i * 26,
        y = 49 - rnd(18),
        b = 71 + i * 4;
      oval(x, b, 22, 4, 'burnt');
      line(x, b, x - 3, y, 'deep', 5);
      line(x, b, x - 3, y, 'earth', 2);
      line(x, y + 16, x + 10, y, 'deep', 3);
      for (let k = 0; k < 26; k++) {
        const u = x + rnd(32) - 16,
          v = y + rnd(24) - 13;
        oval(u, v, 9, 8, 'forest');
        oval(u - 1, v - 3, 8, 5, k % 3 ? 'cedar' : 'leaf');
        row(u - 4, v - 6, 4, 'pear');
      }
      for (let k = 0; k < 8; k++) {
        let u = x - 16 + rnd(32),
          v = y - 10 + rnd(25);
        oval(u, v, 2, 3, 'berry');
        oval(u - 1, v - 1, 2, 2, 'red');
        dot(u - 1, v - 2, 'pink');
      }
    }
    record('Pomegranate orchard', 140, 5, 100, 83);
  } else {
    r(157, 10, 83, 78, 'burnt');
    r(163, 12, 77, 76, 'sand');
    r(154, 8, 86, 6, 'earth');
    r(155, 8, 85, 3, 'paper');
    row(157, 12, 83, 'peach');
    for (let x = 160; x < 240; x += 12) r(x, 13, 4, 5, 'peach');
    oval(201, 36, 18, 19, 'clay');
    oval(201, 37, 16, 18, 'lake');
    r(185, 36, 33, 21, 'bank');
    r(180, 57, 42, 5, 'clay');
    row(179, 57, 44, 'paper');
    row(179, 58, 44, 'chalk');
    for (const x of [169, 219]) {
      r(x, 27, 14, 29, 'forest');
      r(x + 1, 28, 11, 26, 'cedar');
      for (let y = 30; y < 54; y += 5) row(x + 2, y, 9, 'blue');
      r(x + 8, 41, 3, 3, 'gold');
    }
    for (let x = 169; x < 240; x += 9) r(x, 66, 6, 14, 'peach');
    r(165, 77, 75, 11, 'earth');
    r(165, 77, 75, 3, 'chalk');
    r(198, 19, 4, 38, 'forest');
    for (let x = 187; x < 216; x += 7) r(x, 36, 2, 20, 'lake');
    for (let x of [185, 213]) {
      oval(x, 53, 4, 3, 'burnt');
      row(x - 3, 50, 7, 'earth');
      row(x - 2, 51, 4, 'sand');
      for (let k = 0; k < 4; k++) {
        oval(x - 3 + 2 * k, k % 2 ? 48 : 45, 1, 3, k % 2 ? 'leaf' : 'pear');
        dot(x - 3 + 2 * k, k % 2 ? 45 : 42, 'pink');
      }
    }
    g.lamp(231, 16, 11);
    record('Two shutters and a blue window', 169, 17, 64, 46);
  }
  for (let i = 0; i < 3; i++) {
    const x = 104 + i * 10,
      y = 82 - i * 8;
    for (let j = 0; j < 3; j++) {
      const u = x + j * 14 - 14;
      row(u + 1, y, 13, 'clay');
      r(u, y - 3, 12, 3, 'sand');
      row(u + 1, y - 4, 10, 'chalk');
    }
  }
}
function crossing(g, pos) {
  const { r, row, line, oval, polygon, rnd, record } = g;
  g.sky(39);
  oval(164, 15, 9, 9, 'paper');
  g.water(37, 62, 'lake', 163);
  for (let i = 0; i < 30; i++) {
    const x = i * 9,
      y = 21 + rnd(13);
    r(x, y, 11, 37 - y, 'rock');
    r(x, y, 7, 37 - y, 'far');
    row(x - 1, y, 11, 'chalk');
    r(x + 1, y + 2, 2, 3, 'steep');
  }
  for (let x = 31; x <= 240; x += 60) {
    for (let k = -30; k <= 30; k++) {
      const h = 25 - Math.floor(15 * Math.sqrt(1 - (k / 30) ** 2));
      r(x + k, 15, 1, h, 'deep');
      r(x + k, 16, 1, h - 6, 'burnt');
      r(x + k, 16, 1, h - 8, 'peach');
    }
    r(x - 33, 9, 8, 31, 'earth');
    r(x - 33, 9, 5, 28, 'clay');
    row(x - 34, 9, 10, 'paper');
    r(x - 34, 35, 10, 5, 'burnt');
    row(x - 34, 35, 10, 'sand');
  }
  r(0, 13, 240, 5, 'earth');
  r(0, 13, 240, 2, 'chalk');
  for (let i = 0; i < 240; i += 6) r(i, 16, 2, 2, 'sand');
  for (let x of [0, 223]) {
    r(x, 0, 17, 88, 'night');
    r(x + 2, 0, 10, 82, 'earth');
    r(x + 3, 0, 3, 82, 'peach');
    r(x, 30, 17, 5, 'deep');
    row(x, 30, 17, 'chalk');
  }
  r(0, 59, 240, 29, 'deep');
  for (let j = 0; j < 4; j++) {
    r(0, 59 + j * 7, 240, 6, 'burnt');
    row(0, 59 + j * 7, 240, 'peach');
  }
  for (let i = 0; i < 100; i++) row(rnd(240), 60 + 7 * rnd(4) + rnd(5), rnd(8) + 2, 'earth');
  const colors = [
    ['pine', 'leaf', 'pear'],
    ['berry', 'red', 'pink'],
    ['bank', 'pool', 'aqua'],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 48 + 72 * i,
      y = i === 1 ? 51 : 47;
    const [dark, base, light] = colors[(i - pos + 5) % 3];
    oval(x + 5, y + 27, 31, 4, 'deep');
    for (let k = 0; k < 24; k++) {
      const w = 25 - Math.floor(k / 5);
      row(x - w, y + 3 + k, w * 2, 'earth');
      for (let t = -w + 1; t < w - 3; t += 5)
        row(x + t + (k % 2), y + 3 + k, 4, k % 3 ? 'sand' : 'burnt');
    }
    oval(x, y + 3, 29, 6, 'night');
    oval(x, y + 2, 28, 6, 'sand');
    polygon(
      [
        [x - 27, y],
        [x - 9, y - 11],
        [x + 12, y - 11],
        [x + 28, y],
        [x + 25, y + 15],
        [x + 7, y + 6],
        [x - 5, y + 15],
        [x - 22, y + 7],
        [x - 29, y + 11],
      ],
      dark
    );
    polygon(
      [
        [x - 27, y],
        [x - 9, y - 11],
        [x + 12, y - 11],
        [x + 27, y],
        [x + 24, y + 11],
        [x + 6, y + 3],
        [x - 6, y + 13],
        [x - 22, y + 4],
        [x - 28, y + 8],
      ],
      base
    );
    line(x - 26, y, x - 9, y - 11, light, 2);
    row(x - 9, y - 11, 21, light);
    line(x - 22, y + 2, x - 6, y + 11, light);
    line(x - 6, y + 11, x + 4, y + 3, light);
    line(x - 4, y - 11, x + 3, y + 8, 'gold', 2);
    line(x - 4, y - 11, x + 2, y + 7, 'paper');
    row(x - 27, y + 2, 55, 'chalk');
    row(x - 26, y + 3, 54, 'gold');
    oval(x + 3, y + 2, 3, 2, 'paper');
    row(x + 4, y + 1, 6, 'chalk');
    record('Tied basket ' + (i + 1), x - 29, y - 12, 59, 41);
  }
}
export function paintWindPath(plot, part, position, take) {
  const g = chisels(studio(plot, 'market', take));
  g.r(0, 0, 240, 88, 'night');
  if (part) crossing(g, position);
  else street(g, position);
}
