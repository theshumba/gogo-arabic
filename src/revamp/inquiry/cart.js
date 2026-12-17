// A travelling library. The animal stays with the field keeper while the readers investigate.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function wheel(g, x, y) {
  const { oval, line, dot, record } = g;
  for (const [d, c] of [
    [14, 'night'],
    [13, 'burnt'],
    [12, 'peach'],
    [11, 'earth'],
    [10, 'deep'],
  ])
    oval(x, y, d, d, c);
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4;
    const u = x + 11 * Math.sin(a),
      v = y + 11 * Math.cos(a);
    line(x, y, u, v, 'burnt', 2);
    line(x, y, u, v, 'sand');
    dot(u, v, 'gold');
  }
  oval(x, y, 4, 4, 'night');
  oval(x, y, 3, 3, 'clay');
  oval(x, y, 2, 2, 'gold');
  dot(x - 1, y - 1, 'white');
  record('Cart wheel', x - 14, y - 14, 29, 29);
}
function basket(g, x, y) {
  const { r, oval, row, line, record } = g;
  oval(x, y - 7, 14, 4, 'earth');
  for (let j = 0; j < 8; j++) {
    const w = 13 - Math.floor(j / 3);
    row(x - w, y - 7 + j, w * 2 + 1, j % 3 === 0 ? 'deep' : 'clay');
    for (let i = x - w + 1 + (j % 2); i < x + w - 1; i += 4) row(i, y - 7 + j, 2, 'sand');
  }
  r(x - 14, y - 8, 29, 2, 'burnt');
  row(x - 14, y - 8, 27, 'gold');
  oval(x + 3, y - 9, 9, 2, 'paper');
  line(x + 4, y - 9, x + 8, y - 3, 'spray', 3);
  line(x + 7, y - 10, x + 11, y - 5, 'white', 2);
  record('Basket covered with a handkerchief', x - 14, y - 11, 29, 14);
}
function yard(g, pos) {
  const { r, row, sky, oval, ridge, rnd, line, plant, awning, palm, record, polygon, dot } = g;
  sky(49);
  oval(29, 19, 12, 12, 'chalk');
  oval(29, 19, 10, 10, 'paper');
  ridge(
    51,
    [
      [0, 34],
      [23, 40],
      [39, 32],
      [95, 48],
      [145, 24],
      [195, 36],
      [221, 26],
      [240, 31],
    ],
    'far',
    'cloud'
  );
  ridge(
    57,
    [
      [0, 47],
      [44, 37],
      [97, 50],
      [157, 38],
      [202, 44],
      [240, 37],
    ],
    'steep',
    'rock'
  );
  r(0, 48, 240, 40, 'pear');
  for (let i = 0; i < 170; i++)
    row(rnd(240), 48 + rnd(17), rnd(7) + 1, i % 4 === 1 ? 'leaf' : 'lime');
  for (let x = 0; x < 240; x += 21) {
    r(x, 46, 3, 17, 'earth');
    r(x, 45, 2, 17, 'peach');
    row(x - 1, 45, 4, 'paper');
    for (const y of [49, 55]) {
      r(x, y, 22, 2, 'burnt');
      row(x, y, 21, 'sand');
    }
    plant(x - 3, 63, 10, 'cedar', 'leaf', true);
  }
  palm(4, 60, 42, 5, 17, 'earth');
  palm(146, 62, 39, -4, 14, 'earth');
  polygon(
    [
      [0, 65],
      [115, 62],
      [240, 67],
      [240, 88],
      [0, 88],
    ],
    'sand'
  );
  for (let k = 0; k < 105; k++) row(rnd(240), 66 + rnd(22), 1 + rnd(6), k % 2 ? 'peach' : 'chalk');
  oval(74, 77, 57, 4, 'clay');
  // A library on wheels, with the front door folded back.
  r(38, 26, 69, 38, 'ink');
  r(40, 27, 66, 35, 'burnt');
  r(43, 28, 60, 33, 'deep');
  for (const y of [43, 57]) {
    for (let x = 44; x < 99; ) {
      const w = 2 + rnd(4),
        h = 6 + rnd(6);
      const c = ['cedar', 'red', 'lake', 'earth', 'blue', 'berry'][rnd(6)];
      r(x, y - h, w, h, c);
      row(x, y - h, w, 'sand');
      row(x, y - 2, w, 'gold');
      dot(x, y - h + 2, 'chalk');
      x += w + 1;
    }
    r(40, y, 66, 3, 'earth');
    row(41, y, 64, 'peach');
  }
  r(108, 26, 17, 33, 'earth');
  r(110, 27, 13, 30, 'clay');
  for (let i = 0; i < 3; i++) r(111 + i * 4, 28, 1, 28, 'peach');
  for (const y of [30, 52]) r(106, y, 11, 2, 'deep');
  oval(118, 42, 4, 4, 'deep');
  oval(118, 42, 3, 3, 'gold');
  oval(118, 42, 2, 2, 'burnt');
  dot(116, 40, 'paper');
  awning(39, 19, 6, 12, 7, 'lake', 'cedar', 'aqua');
  r(34, 18, 79, 3, 'earth');
  row(35, 18, 77, 'chalk');
  basket(g, 72, 17);
  r(19, 60, 95, 5, 'night');
  r(19, 60, 95, 2, 'peach');
  row(19, 60, 94, 'chalk');
  wheel(g, 52, 64);
  wheel(g, 93, 64);
  record('Two shelves and a folding door', 34, 18, 91, 47);
  const [u, v] = [
    [50, 75],
    [118, 42],
    [72, 11],
  ][pos];
  const bend = pos === 2 ? 3 : pos ? 37 : 81;
  line(u, v, 136, bend, 'ink', 2);
  line(136, bend, 167, 46, 'ink', 2);
  line(u, v, 136, bend, 'paper');
  line(136, bend, 167, 46, 'paper');
  oval(u, v, 3, 3, 'night');
  oval(u, v, 2, 2, 'gold');
  dot(u, v, 'paper');
  const x = 194,
    y = 44;
  for (const [d, c] of [
    [40, 'ink'],
    [38, 'gold'],
    [37, 'burnt'],
    [35, 'chalk'],
    [34, 'earth'],
  ])
    oval(x, y, d, d, c);
  for (let j = -30; j <= 30; j++) {
    const w = Math.floor(Math.sqrt(970 - j * j));
    row(x - w, y + j, 2 * w + 1, ['clay', 'peach', 'sand', 'peach'][(j + 32) % 4]);
  }
  if (pos === 0) {
    for (const dx of [-9, 10]) {
      line(x + dx - 7, y - 25, x + dx - 1, y - 6, 'burnt', 3);
      line(x + dx + 5, y - 22, x + dx + 3, y + 2, 'clay', 3);
      row(x + dx - 6, y + 5, 11, 'burnt');
    }
    for (let i = 0; i < 22; i++) {
      const a = rnd(42) - 21,
        b = rnd(22) - 7;
      row(x + a, y + b, rnd(4) + 1, i % 2 ? 'earth' : 'chalk');
    }
    for (let i = 0; i < 3; i++) {
      oval(x - 11 + i * 8, y + 18 - i * 4, 4, 2, 'earth');
      oval(x - 12 + i * 8, y + 17 - i * 4, 3, 1, 'chalk');
    }
    record('Tracks and pale stones', 165, 17, 57, 49);
  } else if (pos === 1) {
    oval(x, y, 17, 19, 'earth');
    oval(x, y - 1, 15, 18, 'gold');
    oval(x, y, 12, 15, 'saffron');
    oval(x, y, 10, 13, 'earth');
    r(x - 6, y - 25, 13, 10, 'deep');
    r(x - 5, y - 24, 11, 7, 'burnt');
    for (const d of [-3, 3]) dot(x + d, y - 20, 'gold');
    line(x - 13, y - 9, x - 10, y - 13, 'paper', 2);
    row(x + 6, y + 13, 4, 'chalk');
    record('Brass ring on a door', 177, 18, 35, 45);
  } else {
    for (let i = -1; i <= 1; i += 2) {
      const a = x + 13 * i;
      oval(a, y + 4, 12, 11, 'night');
      oval(a, y + 2, 11, 10, 'smoke');
      oval(a, y + 1, 10, 9, 'white');
      oval(a, y + 1, 9, 8, 'pool');
      oval(a, y + 1, 8, 7, 'spray');
      oval(a, y + 1, 5, 5, 'smoke');
      for (let j = -3; j <= 3; j++)
        row(a - 3 + Math.abs(j), y + 1 + j, 7 - 2 * Math.abs(j), 'paper');
      line(a - 7, y - 6, a - 5, y - 8, 'white');
    }
    polygon(
      [
        [166, 32],
        [180, 18],
        [193, 13],
        [210, 16],
        [222, 30],
        [211, 33],
        [201, 28],
        [192, 34],
        [181, 29],
      ],
      'paper'
    );
    for (let i = 0; i < 2; i++) line(174 + i, 26 + i * 2, 190 + i, 20 + i * 2, 'aqua');
    record('Two coins under the white cloth', 165, 13, 57, 48);
  }
}
function cabinet(g, pos) {
  const { r, row, oval, rnd, line, record, dot, polygon, textile, lamp } = g;
  r(0, 0, 240, 88, 'ink');
  for (let y = 0; y < 88; y += 11) {
    r(0, y, 240, 10, 'deep');
    row(0, y, 240, 'earth');
    for (let i = 0; i < 20; i++) row(rnd(240), y + rnd(8) + 1, rnd(13) + 2, 'night');
  }
  for (const x of [0, 224]) {
    r(x, 0, 16, 88, 'earth');
    r(x + 2, 0, 10, 88, 'burnt');
    r(x + 2, 0, 2, 88, 'clay');
  }
  for (let x = 21; x < 68; ) {
    const w = 6 + rnd(6),
      h = 36 + rnd(18);
    r(x, 60 - h, w, h, ['lake', 'red', 'cedar', 'plum'][rnd(4)]);
    r(x, 60 - h, 2, h, 'clay');
    r(x, 59 - h, w, 3, 'chalk');
    row(x, 65 - h, w, 'gold');
    row(x, 55, w, 'gold');
    dot(x + 4, 51, 'paper');
    x += w + 1;
  }
  for (const [j, hue] of ['berry', 'lake', 'cedar'].entries()) {
    const y = 49 - 10 * j;
    r(61 - j * 3, y, 41 + j * 2, 10, hue);
    r(66 - j * 3, y + 2, 33 + j * 2, 6, 'paper');
    row(70, y + 3, 28, 'sand');
    row(72, y + 6, 26, 'peach');
  }
  r(17, 60, 99, 9, 'earth');
  r(17, 60, 98, 4, 'peach');
  row(17, 60, 98, 'paper');
  row(18, 66, 96, 'clay');
  textile(19, 70, 70, 14, 'lake', 'blue', 'chalk');
  // A crescent at the projecting edge of the shelf.
  for (let k = 0; k < 23; k++) {
    const dx = Math.round(15 * Math.sqrt(1 - ((k - 11) / 11) ** 2));
    const n = Math.min(5, Math.ceil(Math.min(k, 22 - k) / 2));
    const u = 119 - dx,
      y = 37 + k;
    if (k > 0)
      line(u, y, 119 - Math.round(15 * Math.sqrt(1 - ((k - 12) / 11) ** 2)), y - 1, 'gold', 2);
    row(u - 2, y, 5 + n, 'earth');
    row(u, y, n + 2, 'saffron');
    row(u + 1, y, n, 'gold');
    dot(u, y, 'chalk');
  }
  r(112, 57, 9, 4, 'burnt');
  row(112, 57, 8, 'gold');
  line(115, 61, 115, 65, 'saffron');
  record('Crescent on the shelf', 95, 36, 27, 27);
  const u = [124, 157, 183][pos];
  r(u + 18, 0, 220 - u, 88, 'burnt');
  for (let k = u + 18; k < 221; k += 15) {
    r(k, 1, 2, 87, 'earth');
    r(k + 2, 0, 2, 87, 'peach');
    for (let j = 0; j < 12; j++) r(k + 4 + rnd(9), rnd(86), 1, rnd(9) + 2, 'clay');
  }
  for (const y of [3, 68]) {
    r(u + 18, y, 222 - u - 18, 11, 'deep');
    r(u + 19, y + 1, 221 - u - 18, 8, 'earth');
    oval(u + 26, y + 4, 3, 3, 'night');
    oval(u + 26, y + 4, 2, 2, 'gold');
    dot(u + 25, y + 3, 'paper');
  }
  const v = pos === 2 ? 46 : 37;
  const x = u + 9;
  oval(x, v, 14, 17, 'night');
  oval(x, v - 1, 13, 16, 'saffron');
  oval(x - 1, v - 2, 12, 15, 'gold');
  oval(x, v, 10, 12, 'deep');
  oval(x, v - 1, 9, 11, 'night');
  for (const d of [0, 1]) line(x - 9 + d, v - 12, x - 6 + d, v - 15, 'paper');
  polygon(
    [
      [u + 20, 19],
      [x + 3, v - 17],
      [x + 1, v - 11],
      [u + 22, 29],
    ],
    'ink'
  );
  line(u + 23, 22, x + 2, v - 14, 'clay', 3);
  if (pos === 0) {
    for (let a = 0; a < 8; a++) {
      const t = (a * Math.PI) / 4;
      line(
        119 + Math.cos(t) * 5,
        37 + Math.sin(t) * 5,
        119 + Math.cos(t) * (a % 2 ? 9 : 13),
        37 + Math.sin(t) * (a % 2 ? 9 : 13),
        'gold'
      );
    }
    oval(119, 37, 3, 3, 'white');
  } else if (pos === 2) {
    for (let k = 0; k < 3; k++) line(x - 17 - k * 4, v - 4, x - 19 - k * 5, v + 4, 'peach');
  }
  lamp(87, 0, 6);
  record('Inside of the swinging door', x - 14, 18, 239 - x + 14, 61);
}
export function paintCart(plot, part, pos, take) {
  const g = chisels(studio(plot, part ? 'market' : 'farm', take));
  if (!part) yard(g, pos);
  else cabinet(g, pos);
}
