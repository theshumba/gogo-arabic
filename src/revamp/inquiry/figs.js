// Two neighbours share the same branch and see different parts of it.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function fig(g, x, y) {
  const { r, oval, dot, row } = g;
  oval(x, y, 5, 5, 'ink');
  r(x - 3, y - 6, 7, 5, 'night');
  oval(x, y, 4, 4, 'plum');
  r(x - 2, y - 6, 5, 6, 'plum');
  r(x - 1, y - 8, 2, 3, 'forest');
  row(x - 1, y - 8, 2, 'pear');
  dot(x - 3, y - 2, 'pink');
  dot(x - 2, y - 3, 'paper');
  dot(x + 1, y + 2, 'clay');
}
function weave(g, x, y, w, h, open) {
  const { r, row, oval, tether, line, record } = g;
  for (let i = 0; i < h; i++) {
    const d = Math.round((i * w) / (7 * h));
    row(x + d, y + i, w - d * 2, 'ink');
    if (i === h - 1) continue;
    row(x + d + 1, y + i, w - 2 * d - 2, 'earth');
    row(x + d + 2, y + i, Math.round(0.76 * (w - 2 * d)) - 1, i % 4 === 3 ? 'clay' : 'saffron');
    const k = i % 8 > 3 ? 4 : 0;
    for (let j = x + 3 + d + k; j < x + w - d - 5; j += 8) {
      row(
        j,
        y + i,
        4,
        i % 4 === 3 ? 'burnt' : j < x + 0.77 * w ? (i % 4 ? 'sand' : 'chalk') : 'clay'
      );
      if (i % 4 !== 0) row(j + 4, y + i, 3, j < x + 0.77 * w ? 'clay' : 'earth');
    }
  }
  if (open) {
    for (let i = 0; i < 5; i++)
      row(x + Math.floor(w * 0.59) - i, y + h - 5 + i, 11 + 2 * i, 'deep');
    line(
      x + Math.floor(w * 0.59) + 9,
      y + h - 5,
      x + Math.floor(w * 0.59) + 16,
      y + h + 1,
      'burnt',
      2
    );
  }
  oval(x + (w >> 1), y, Math.floor(w / 2) + 1, 5, 'ink');
  oval(x + (w >> 1), y - 1, Math.floor(w / 2), 4, 'sand');
  oval(x + (w >> 1), y - 2, Math.floor(w / 2) - 2, 3, 'earth');
  for (let i = 0; i < 2; i++) {
    const u = x + 4 + i * (w - 8);
    r(u - 2, y - 3, 5, 15, 'earth');
    r(u - 1, y - 4, 3, 14, i ? 'clay' : 'peach');
    r(u - 1, y - 2, 1, 11, 'sand');
    for (let j = 0; j < 3; j++) {
      oval(u, y + 3 + j * 3, 4, 1, 'deep');
      row(u - 3, y + 2 + j * 3, 6, j === 2 ? 'gold' : 'peach');
    }
  }
  if (w > 45)
    for (const [dy, c] of [
      [1, 'deep'],
      [0, 'earth'],
      [-1, 'gold'],
      [-2, 'peach'],
      [-3, 'earth'],
    ])
      tether(x + 4, y - 3 + dy, x + w - 4, y - 3 + dy, -23, c);
  record('Basket', x, y - 2, w, h + 2);
}
function bean(g, x, y) {
  const { oval, row, dot } = g;
  oval(x, y, 4, 3, 'ink');
  oval(x, y - 1, 3, 2, 'clay');
  row(x - 3, y - 2, 4, 'gold');
  dot(x - 2, y - 2, 'paper');
}
function leaf(g, x, y) {
  const { oval, line, dot } = g;
  for (const k of [-1, 1]) {
    oval(x + 5 * k, y, 6, 5, 'pine');
    oval(x + 6 * k, y - 1, 5, 3, 'leaf');
    line(x, y + 2, x + 7 * k, y - 1, 'pear');
  }
  oval(x, y - 5, 5, 7, 'cedar');
  oval(x - 1, y - 6, 4, 6, 'leaf');
  line(x, y + 7, x - 1, y - 11, 'lime');
  dot(x - 2, y - 10, 'chalk');
}
function lift(g, pos) {
  const { r, row, textile, dot, oval, plant, record, line } = g;
  r(0, 0, 240, 88, 'deep');
  for (let i = 0; i < 5; i++) {
    const x = 48 * i;
    r(x + 1, 0, 46, 44, 'earth');
    r(x + 3, 0, 42, 42, 'burnt');
    r(x + 7, 0, 2, 42, 'clay');
    r(x + 10, 0, 31, 4, 'peach');
    r(x + 10, 6, 31, 29, 'earth');
    row(x + 10, 36, 31, 'clay');
    for (let j = 0; j < 3; j++) {
      oval(x + 22, 18, 6 - j * 2, 7 - j * 2, ['deep', 'peach', 'earth'][j]);
      dot(x + 22, 17, 'gold');
    }
  }
  for (let v = 42; v <= 88; v += 10) {
    r(0, v, 240, 9, 'clay');
    row(0, v, 240, 'peach');
    row(0, v + 8, 240, 'burnt');
    for (let j = v % 20 === 2 ? 12 : 36; j < 240; j += 48) r(j, v, 1, 9, 'earth');
  }
  textile(19, 51, 202, 34, 'berry', 'gold', 'clay');
  r(22, 57, 196, 23, 'red');
  for (let u = 30; u < 217; u += 10) {
    for (const d of [-1, 1]) line(u + d * 4, 69, u, 69 + d * 5, 'berry');
  }
  for (let x = 9; x <= 28; x += 6) plant(x, 45, 8, 'pine', 'leaf', x === 21);
  for (const x of [41, 54, 65]) fig(g, x, 70 - (x === 54 ? 8 : 0));
  const lift = [0, 16, 10][pos],
    y = 48 - lift;
  oval(126, 70, 40, 5, 'berry');
  weave(g, 83, y, 77, 23, pos === 1);
  if (pos === 1) {
    bean(g, 134, 59);
    bean(g, 143, 70);
    row(145, 74, 6, 'clay');
    for (let j = 0; j < 4; j++) dot(133 + (j % 2), 57 + j, 'gold');
    record('Loose weave', 126, 49, 20, 11);
  } else if (pos === 2) {
    for (let i = 0; i < 4; i++) line(127 + i * 4, y + 20, 129 + i * 4, y + 23, 'pine', 2);
    line(126, y + 20, 138, y + 20, 'pear');
    record('Widad’s green thread', 126, y + 20, 19, 5);
  }
  for (let j = 0; j < 6; j++) {
    if (pos === 1 && (j === 3 || j === 4)) continue;
    bean(g, 96 + j * 10, y - 2 - (j % 2));
  }
  r(191, 37, 18, 28, 'ink');
  r(192, 38, 16, 25, 'paper');
  for (let i = 0; i < 17; i++) row(191, 42 + i, 18, i % 3 ? 'cedar' : 'pear');
  row(190, 37, 20, 'chalk');
  row(190, 62, 20, 'sand');
  line(194, 60, 182, 72, 'forest');
  line(182, 72, 170, 68, 'leaf');
  line(170, 68, 158, 70, 'pine');
  line(196, 76, 175, 67, 'deep', 2);
  line(195, 76, 175, 67, 'paper');
  dot(195, 75, 'gold');
  leaf(g, 41, 52);
  record('The green leaf', 29, 40, 25, 20);
}
function lower(g, pos) {
  const { sky, ridge, rampart, r, row, line, oval, polygon, rnd, plant, dot, record } = g;
  sky(49);
  ridge(
    49,
    [
      [0, 24],
      [82, 9],
      [146, 21],
      [177, 8],
      [240, 19],
    ],
    'far',
    'cloud'
  );
  oval(145, 12, 8, 8, 'paper');
  rampart(49, 'earth', 'peach', 'burnt', 'chalk');
  r(0, 49, 240, 39, 'sand');
  for (let k = 0; k < 116; k++) row(rnd(240), 49 + rnd(39), 2 + rnd(8), k % 2 ? 'chalk' : 'peach');
  r(180, 0, 60, 55, 'clay');
  r(181, 1, 56, 51, 'peach');
  r(189, 4, 38, 34, 'burnt');
  r(190, 4, 34, 32, 'deep');
  r(191, 5, 31, 29, 'pine');
  r(188, 34, 38, 4, 'earth');
  row(187, 34, 40, 'chalk');
  r(206, 5, 2, 29, 'earth');
  g.awning(189, 2, 6, 6, 4, 'cedar', 'pool');
  for (let i = 0; i < 3; i++) r(187 + 13 * i, 13, 1, 21, 'earth');
  for (let x = 5; x < 77; x += 7)
    plant(x, 51, rnd(8) + 6, 'cedar', x % 2 ? 'leaf' : 'lime', x === 5);
  oval(48, 66, 36, 6, 'peach');
  polygon(
    [
      [11, 67],
      [23, 53],
      [27, 32],
      [19, 4],
      [33, 4],
      [40, 22],
      [66, 8],
      [96, 14],
      [58, 22],
      [42, 32],
      [38, 54],
      [52, 66],
    ],
    'deep'
  );
  polygon(
    [
      [14, 65],
      [26, 54],
      [30, 31],
      [23, 6],
      [29, 7],
      [39, 27],
      [65, 11],
      [86, 15],
      [57, 21],
      [39, 31],
      [36, 55],
      [48, 65],
    ],
    'burnt'
  );
  line(28, 55, 34, 27, 'peach', 3);
  line(26, 57, 14, 65, 'clay', 2);
  line(32, 29, 22, 10, 'earth', 2);
  for (const [u, v] of [
    [32, 3],
    [51, 11],
    [69, 6],
    [87, 12],
    [108, 9],
    [122, 13],
    [11, 17],
    [8, 0],
  ]) {
    for (let i = 0; i < 12; i++) {
      const x = u + rnd(22) - 11,
        y = v + rnd(10) - 5;
      oval(x, y, 8, 6, 'forest');
      oval(x - 1, y - 2, 8, 5, i % 2 ? 'pine' : 'cedar');
      for (let j = 0; j < 5; j++) row(x - 5 + rnd(8), y - 2 - rnd(4), 4, i % 3 ? 'leaf' : 'pear');
    }
  }
  for (const x of [57, 74, 102, 121]) fig(g, x, x % 2 ? 20 : 24);
  r(55, 31, 14, 37, 'earth');
  r(56, 31, 10, 36, 'clay');
  row(55, 32, 14, 'sand');
  for (let i = 0; i < 6; i++) row(56, 37 + 5 * i, 12, 'burnt');
  r(54, 30, 16, 4, 'burnt');
  row(54, 30, 15, 'chalk');
  record('The low wall', 54, 30, 16, 38);
  for (const x of [71, 165]) {
    r(x, 30, 4, 42, 'earth');
    r(x + 1, 30, 1, 40, 'sand');
    row(x - 1, 30, 6, 'gold');
  }
  const left = [34, 45, 56][pos],
    right = 90 - left;
  polygon(
    [
      [74, left],
      [165, right],
      [171, right + 9],
      [80, left + 9],
    ],
    'deep'
  );
  polygon(
    [
      [74, left],
      [164, right],
      [170, right + 8],
      [80, left + 8],
    ],
    'pool'
  );
  line(75, left, 164, right, 'paper', 2);
  line(78, left + 4, 167, right + 4, 'aqua', 2);
  line(79, left + 7, 169, right + 7, 'bank');
  for (const [x, y] of [
    [74, left],
    [165, right],
    [80, left + 8],
    [171, right + 8],
  ]) {
    oval(x, y, 3, 3, 'earth');
    oval(x, y, 2, 2, 'gold');
    dot(x, y, 'deep');
  }
  record('The old curtain', 71, Math.min(left, right) - 3, 104, Math.abs(left - right) + 15);
  oval(168, 80, 22, 5, 'clay');
  weave(g, 147, 65, 37, 15, false);
  for (let i = 0; i < 3; i++) {
    const x = pos === 0 ? 154 + 11 * i : pos === 1 ? 103 + 14 * i : 74 + 12 * i;
    const y = pos === 0 ? 61 - (i % 2) * 3 : pos === 1 ? 39 : 51 - i * 3;
    const c = ['berry', 'gold', 'pool'][i];
    oval(x, y, 6, 6, 'deep');
    oval(x - 1, y - 1, 5, 5, c);
    for (let k = 0; k < 4; k++)
      line(
        x - 4 + k * 2,
        y - 3,
        x - 1 + k * 2,
        y + 3,
        i === 0 ? 'pink' : i === 1 ? 'burnt' : 'aqua'
      );
    row(x - 3, y - 5, 4, 'paper');
    record('Ball of wool', x - 6, y - 6, 13, 13);
  }
  r(198, 46, 27, 4, 'deep');
  r(199, 46, 25, 2, 'clay');
  r(220, 30, 5, 36, 'earth');
  r(222, 32, 2, 31, 'peach');
  r(201, 49, 4, 16, 'burnt');
  for (let i = 0; i < 4; i++) line(201 + i * 6, 33, 196 + i * 5, 46, i % 2 ? 'paper' : 'chalk', 4);
  r(197, 43, 9, 16, 'paper');
  r(198, 52, 7, 1, 'sky');
  for (let j = 0; j < 4; j++) plant(212 + j * 7, 77 + j * 2, 11, 'cedar', 'leaf', true);
}
export function paintFigs(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take));
  if (part === 0) lift(g, pos);
  else lower(g, pos);
}
