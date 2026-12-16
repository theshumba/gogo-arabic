// Six true-scale close-ups for the field desk, in original 240 x 88 pixels.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function ground(g) {
  const { r, row, dot, rnd } = g;
  r(0, 0, 240, 88, 'sand');
  for (let j = 0; j < 95; j++) {
    const x = rnd(240),
      y = rnd(88);
    row(x, y, 3 + rnd(18), j % 2 ? 'chalk' : 'peach');
    dot(x - 2, y, 'peach');
  }
  for (let i = 0; i < 276; i++) {
    const x = rnd(240),
      y = rnd(88);
    row(x, y, 1 + rnd(3), i % 3 ? 'peach' : 'clay');
    dot(x - 1, y - 1, 'paper');
  }
}
function plank(g) {
  const { r, row, rnd, oval } = g;
  r(0, 0, 240, 88, 'deep');
  for (let y = -3; y < 88; y += 14) {
    r(0, y, 240, 13, 'earth');
    r(0, y, 240, 10, 'burnt');
    row(0, y, 240, 'peach');
    for (let j = 0; j < 38; j++) {
      row(rnd(240), y + rnd(10) + 1, rnd(23) + 1, j % 2 ? 'earth' : 'clay');
    }
    for (const x of [6, 233]) {
      oval(x, y + 7, 2, 2, 'deep');
      row(x - 1, y + 6, 3, 'peach');
      row(x - 1, y + 7, 2, 'saffron');
    }
  }
}
function rock(g, x, y, a, b) {
  const { oval, polygon, line, row, dot } = g;
  oval(x + 4, y + 1, a + 3, 4, 'clay');
  oval(x + 2, y, a + 2, 3, 'earth');
  const h = a >> 1;
  polygon(
    [
      [x - a - 1, y - 5],
      [x - h, y - b],
      [x + h, y - b - 1],
      [x + a, y - b + 4],
      [x + a + 1, y - 4],
      [x + h, y + 2],
      [x - h, y + 3],
    ],
    'berry'
  );
  polygon(
    [
      [x - a, y - 5],
      [x - h, y - b + 1],
      [x + h, y - b],
      [x + a - 2, y - b + 5],
      [x + h - 2, y - 2],
      [x - h - 3, y - 1],
    ],
    'red'
  );
  polygon(
    [
      [x - a, y - 5],
      [x - h, y - b + 1],
      [x + h, y - b],
      [x + a - 3, y - b + 4],
      [x + 2, y - b + 7],
      [x - h - 2, y - b + 6],
    ],
    'clay'
  );
  line(x - h, y - b + 1, x + h - 1, y - b, 'sand');
  line(x - h, y - b + 2, x - a + 1, y - 5, 'peach');
  row(x - h + 1, y - b + 3, 4, 'peach');
  dot(x + 4, y - b + 4, 'earth');
  line(x + 3, y - b, x + 1, y - b + 3, 'burnt');
}
function pebble(g, x, y, k = 5) {
  const { oval, row, dot } = g;
  oval(x + 2, y + 2, k + 1, k - 2, 'burnt');
  oval(x, y, k, k - 1, 'earth');
  oval(x, y - 1, k - 1, k - 2, 'chalk');
  oval(x - 1, y - 2, k - 2, k - 3, 'paper');
  row(x - k + 1, y, 2 * k - 2, 'pool');
  row(x + 1, y + 1, k - 2, 'lake');
  dot(x - 1, y - 3, 'white');
}
function dateBasket(g, x, y) {
  const { r, row, oval, line, dot } = g;
  oval(x + 6, y, 26, 6, 'clay');
  oval(x + 2, y, 23, 4, 'earth');
  for (let i = 0; i < 20; i++) {
    const a = 15 + Math.floor(i / 3);
    row(x - a - 1, y - i, 2 * a + 3, 'deep');
    row(x - a, y - i, 2 * a, i % 4 === 0 ? 'earth' : 'saffron');
    if (i % 4)
      for (let k = -a + 1 + ((i >> 2) % 2) * 3; k < a - 2; k += 6) {
        row(x + k, y - i, 3, k > 7 ? 'burnt' : 'gold');
        if (i % 4 === 3) row(x + k, y - i, 3, 'sand');
      }
  }
  oval(x, y - 20, 23, 7, 'ink');
  oval(x, y - 21, 22, 6, 'gold');
  oval(x, y - 21, 20, 5, 'earth');
  for (let i = 0; i < 14; i++) {
    const u = x - 16 + (i % 6) * 6 + (i > 11 ? 9 : 0),
      v = y - 21 - ((i / 6) | 0) * 4 + (i % 2);
    oval(u, v, 3, 3, 'deep');
    r(u - 2, v - 2, 4, 4, i % 2 ? 'red' : 'burnt');
    line(u - 2, v, u, v - 2, 'peach');
    dot(u - 1, v - 2, 'chalk');
  }
  g.record('First dates', x - 23, y - 32, 47, 34);
}
function brush(g, x, y) {
  const { line, polygon, r, dot } = g;
  line(x, y + 5, x + 43, y - 30, 'burnt', 6);
  line(x, y, x + 40, y - 32, 'ink', 6);
  line(x + 1, y, x + 40, y - 31, 'earth', 4);
  line(x + 1, y, x + 40, y - 31, 'clay', 2);
  line(x + 2, y, x + 40, y - 31, 'sand');
  polygon(
    [
      [x + 2, y - 1],
      [x + 11, y + 7],
      [x - 6, y + 21],
      [x - 20, y + 6],
    ],
    'deep'
  );
  for (let a = -6; a <= 7; a++) {
    const u = x + a + 3,
      v = y + 3 + Math.round(a / 2);
    line(
      u,
      v,
      x - 13 + a,
      y + 14 + a + ((a + 8) % 3),
      ['gold', 'saffron', 'peach', 'clay', 'sand'][(a + 10) % 5],
      2
    );
  }
  for (let i = 0; i < 3; i++)
    line(x - 2 + i * 2, y - 3 - i * 2, x + 7 + i * 2, y + 9 - i * 2, 'forest', 3);
  for (let i = 0; i < 3; i++)
    line(x - 2 + i * 2, y - 3 - i * 2, x + 6 + i * 2, y + 7 - i * 2, 'blue');
  r(x + 1, y - 3, 3, 3, 'gold');
  dot(x + 2, y - 3, 'paper');
  g.record('Palm brush', x - 20, y - 33, 66, 57);
}
function dust(g, position) {
  const { oval, r, polygon, row, plant, rnd, line, record, dot } = g;
  ground(g);
  polygon(
    [
      [0, 0],
      [107, 0],
      [73, 12],
      [63, 11],
      [50, 20],
      [0, 43],
    ],
    'peach'
  );
  for (let i = 0; i < 5; i++) {
    const u = i * 44 + 32;
    line(u, -4, u - 24, 9, 'clay', 2);
    for (let j = 0; j < 5; j++) {
      line(u - 4 * j, 1 + j * 2, u - 9 - 5 * j, 16 - (j % 3), 'peach', 2);
      line(u - 4 * j + 4, -5 + j * 3, u + 11 - 2 * j, 9 + j * 2, 'peach', 2);
    }
  }
  for (const [x, y] of [
    [21, 21],
    [46, 18],
    [60, 24],
    [211, 22],
    [28, 47],
    [7, 55],
    [184, 8],
    [201, 15],
    [226, 17],
  ])
    plant(x, y, 11, 'pine', 'leaf', x === 46);
  dateBasket(g, 30, 44);
  const x = 114,
    y = 46;
  oval(x + 3, y + 2, 65, 19, 'peach');
  for (let i = 0; i < 36; i++)
    row(57 + rnd(109), 28 + rnd(32), rnd(8) + 1, i % 2 ? 'sand' : 'clay');
  if (position === 2) {
    const tile = [
      [90, 48],
      [120, 22],
      [151, 44],
      [140, 48],
      [133, 46],
      [124, 50],
      [113, 48],
      [98, 52],
    ];
    polygon(
      tile.map(([a, b]) => [a + 2, b + 3]),
      'earth'
    );
    polygon(tile, 'bank');
    polygon(
      [
        [94, 47],
        [120, 24],
        [148, 44],
        [142, 46],
        [132, 44],
        [124, 48],
        [114, 46],
        [98, 50],
      ],
      'pool'
    );
    polygon(
      [
        [108, 47],
        [120, 37],
        [134, 45],
        [124, 49],
      ],
      'blue'
    );
    for (const [d, c] of [
      [0, 'blue'],
      [1, 'paper'],
      [2, 'white'],
      [3, 'lake'],
    ]) {
      line(99, 47 + d, 120, 29 + d, c);
      line(120, 29 + d, 142, 45 + d, c);
    }
    for (const [u, v] of [
      [114, 43],
      [120, 40],
      [126, 43],
    ]) {
      line(u - 2, v, u, v - 2, 'aqua');
      line(u, v - 2, u + 2, v, 'spray');
      dot(u, v, 'lake');
    }
    row(115, 34, 4, 'white');
    dot(120, 30, 'white');
    record('White line turning on the tile', 94, 22, 56, 30);
  }
  rock(g, 76, 54, 17, 19);
  rock(g, 157, 51, 15, 17);
  for (const [u, v] of [
    [56, 57],
    [67, 63],
    [86, 60],
    [98, 54],
    [131, 52],
    [160, 63],
    [166, 56],
    [148, 54],
    [177, 47],
  ]) {
    oval(u, v, 3, 2, 'burnt');
    row(u - 2, v - 2, 4, 'clay');
    dot(u - 1, v - 2, 'sand');
  }
  if (position !== 0) {
    for (let k = 0; k < 4; k++) row(109 + k * 2, 69 - k * 5, 2, 'clay');
    pebble(g, 117, 55, 7);
  } else pebble(g, 109, 72, 7);
  record('Salim’s ninth stone', position === 0 ? 102 : 110, position === 0 ? 65 : 48, 15, 14);
  if (position === 0) brush(g, 183, 63);
  if (position === 1) brush(g, 126, 33);
  if (position === 2) brush(g, 176, 62);
  for (let i = 0; i < 4; i++) {
    const v = 72 + 4 * i;
    polygon(
      [
        [-2, v],
        [21 + i * 3, v - 11],
        [33 + 4 * i, v - 7],
        [53 + 4 * i, v + 2],
        [-2, v + 7],
      ],
      i % 2 ? 'pine' : 'cedar'
    );
    line(0, v + 4, 23 + i * 3, v - 10, 'leaf');
    line(22 + i * 3, v - 10, 52 + i * 4, v + 1, 'pear');
    line(247, v, 213 - i * 7, v - 7, i % 2 ? 'forest' : 'cedar', 3);
    line(248, v - 1, 215 - i * 7, v - 9, 'pear');
  }
  r(89, 59, 3, 1, 'paper');
}
function lawn(g) {
  const { sky, oval, ridge, rampart, r, row, palm, plant, rnd, polygon, record } = g;
  sky(27);
  oval(186, 10, 7, 7, 'paper');
  ridge(
    28,
    [
      [0, 18],
      [19, 9],
      [43, 20],
      [79, 8],
      [99, 21],
      [152, 16],
      [182, 24],
      [209, 10],
      [240, 13],
    ],
    'far',
    'cloud'
  );
  for (let x = 0; x < 250; x += 12) {
    const h = 5 + rnd(9);
    r(x, 27 - h, 12, h + 3, 'peach');
    r(x + 9, 27 - h, 4, h, 'clay');
    row(x - 1, 26 - h, 15, 'chalk');
    r(x + 2, 29 - h, 2, 3, 'burnt');
  }
  rampart(29, 'clay', 'sand', 'earth', 'paper');
  r(0, 29, 240, 59, 'sand');
  for (let i = 0; i < 132; i++) {
    row(rnd(240), 30 + rnd(59), 2 + rnd(8), i % 2 ? 'chalk' : 'peach');
  }
  polygon(
    [
      [0, 44],
      [44, 37],
      [63, 39],
      [31, 43],
      [0, 53],
    ],
    'peach'
  );
  for (let i = 0; i < 46; i++)
    plant(rnd(240), 31 + rnd(4), 7, 'cedar', i % 3 ? 'leaf' : 'pear', i % 6 === 0);
  palm(16, 36, 25, 2, 19, 'earth', 'pine', 'cedar', 'leaf');
  palm(228, 34, 26, -3, 22, 'earth', 'pine', 'cedar', 'leaf');
  record('Garden wall', 0, 21, 240, 8);
}
function strings(g, position) {
  const { oval, row, r, line, dot, record, plant } = g;
  lawn(g);
  const x = (i) => 16 + i * 26;
  const y = 57;
  for (let i = 0; i < 9; i++) {
    const u = x(i);
    oval(u + 3, 63, 10, 2, 'clay');
    line(u, 63, u + 11, 61, 'burnt', 2);
    r(u - 3, 43, 7, 21, 'deep');
    r(u - 2, 44, 5, 18, 'earth');
    r(u - 2, 44, 3, 18, 'peach');
    row(u - 2, 52, 5, 'clay');
    r(u - 4, 41, 9, 9, 'bank');
    r(u - 3, 42, 7, 7, 'lake');
    r(u - 3, 42, 4, 7, 'blue');
    row(u - 2, 42, 5, 'aqua');
    dot(u - 2, 43, 'white');
    record('Peg ' + (i + 1), u - 4, 41, 9, 23);
  }
  for (const a of [16, 224]) {
    oval(a, y - 2, 7, 4, 'earth');
    oval(a, y - 2, 6, 3, 'gold');
    oval(a, y - 2, 5, 2, 'sand');
    r(a - 2, y - 4, 4, 4, 'peach');
    row(a - 4, y - 5, 8, 'paper');
  }
  r(15, y, 211, 4, 'deep');
  r(16, y, 209, 2, 'gold');
  for (let u = 16; u < 225; u += 4) {
    line(u, y, u + 2, y + 1, 'paper');
    dot(u + 3, y + 2, 'clay');
  }
  const count = [6, 7, 8][position];
  for (let i = 1; i <= count; i++) {
    const u = Math.round(16 + (i * 208) / (count + 1));
    line(u - 1, y + 1, u + 4, y + 12, 'deep', 3);
    line(u - 1, y + 1, u + 4, y + 11, 'red', 2);
    line(u, y + 1, u, y + 10, 'red', 2);
    line(u - 1, y + 3, u - 1, y + 8, 'pink');
    oval(u, y, 5, 4, 'deep');
    oval(u, y, 4, 3, 'burnt');
    oval(u - 1, y - 1, 3, 2, 'gold');
    row(u - 2, y - 2, 4, 'paper');
    r(u - 1, y - 3, 2, 7, 'red');
    dot(u - 1, y - 2, 'pink');
    record('Red thread ' + i, u - 5, y - 4, 12, 17);
  }
  for (let i = 0; i < 12; i++) {
    plant(
      i < 6 ? i * 12 : 240 - (i - 6) * 12,
      81 + (i % 3) * 3,
      10,
      'cedar',
      i % 2 ? 'pear' : 'leaf',
      i % 4 === 0
    );
  }
}
function bean(g, x, y, i) {
  const { oval, r, row, dot, record } = g;
  oval(x + 2, y + 2, 7, 4, 'deep');
  oval(x, y, 7, 4, 'ink');
  oval(x, y - 1, 6, 4, 'saffron');
  oval(x - 1, y - 2, 5, 3, 'gold');
  row(x - 4, y - 4, 6, 'paper');
  r(x - 2, y, 4, 2, 'burnt');
  row(x - 2, y, 3, 'earth');
  dot(x + 1, y - 1, 'clay');
  record('Bean ' + i, x - 7, y - 5, 17, 12);
}
function curve(g, position) {
  plank(g);
  const { r, oval, textile, record, row, line, dot } = g;
  textile(20, 4, 200, 80, 'pine', 'sand', 'lake');
  r(25, 10, 190, 68, 'forest');
  for (let x = 30; x <= 210; x += 8) {
    row(x, 45, 4, 'pool');
    dot(x + 1, 46, 'cedar');
  }
  for (let i = 0; i < 2; i++) {
    const y = i ? 66 : 18;
    for (let x = 31; x <= 210; x += 14) {
      line(x - 3, y, x, y - 3, 'cedar');
      line(x, y - 3, x + 3, y, 'cedar');
      line(x - 3, y, x, y + 3, 'pine');
      line(x, y + 3, x + 3, y, 'pine');
    }
  }
  for (let i = 0; i < 2; i++) {
    const a = i ? 1 : -1;
    let u = 120,
      v = 26;
    for (let n = 0; n <= 50; n++) {
      const x = 120 + a * n,
        y = 26 - Math.round((n * n) / 145);
      line(u, v + 3, x, y + 3, 'deep', 3);
      line(u, v, x, y, 'clay', 4);
      line(u, v, x, y, 'sand', 2);
      if (n % 5 === 0) line(x, y, x + a, y + 2, 'paper');
      u = x;
      v = y;
    }
  }
  for (let i = 0; i < 3; i++) {
    r(108, 14 + 5 * i, 25, 5, 'deep');
    r(109, 14 + 5 * i, 23, 4, 'earth');
    r(110, 14 + 5 * i, 21, 2, 'peach');
    row(110, 14 + 5 * i, 12, 'chalk');
  }
  record('Mazin’s steps', 108, 14, 25, 15);
  for (let i = 0; i < 9; i++) {
    const u = 40 + i * 20;
    const shift =
      position === 0
        ? 0
        : position === 1
          ? [0, 0, 0, 10, 20, 10, 0, 0, 0][i]
          : [0, 0, 0, 20, 10, 20, 0, 0, 0][i];
    if (shift) {
      oval(u, 45, 4, 2, 'bank');
      line(u, 46, u, 45 + shift - 3, 'aqua');
      line(u - 2, 45 + shift - 7, u, 45 + shift - 5, 'aqua');
      line(u, 45 + shift - 5, u + 2, 45 + shift - 7, 'aqua');
    }
    bean(g, u, 45 + shift, i + 1);
  }
  for (let side = 0; side < 2; side++) {
    const x = side ? 233 : 5,
      y = side ? 69 : 22;
    for (let k = 0; k < 4; k++) {
      oval(x, y, 11 - k * 2, 11 - k * 2, k % 2 ? 'gold' : 'earth');
      oval(x, y - 1, 10 - k * 2, 10 - k * 2, k % 2 ? 'peach' : 'sand');
      row(x - 5, y - 9 + k * 2, 7, 'paper');
    }
    oval(x, y, 3, 3, 'ink');
  }
}
function sheet(g, x, y, w, h) {
  const { r, row, rnd, dot } = g;
  r(x + 4, y + 3, w, h, 'deep');
  r(x - 1, y - 1, w + 2, h + 2, 'earth');
  r(x, y, w, h, 'peach');
  r(x, y, w - 1, h - 2, 'chalk');
  r(x + 1, y + 1, w - 3, h - 5, 'paper');
  for (let i = 0; i < 87; i++) {
    const u = x + rnd(w - 4) + 2,
      v = y + rnd(h - 5) + 1;
    row(u, v, rnd(4) + 1, 'chalk');
    dot(u + 1, v - 1, 'white');
  }
  for (const v of [y + 4, y + h - 7]) {
    row(x + 5, v, w - 10, 'sand');
    row(x + 6, v + 2, w - 13, 'chalk');
  }
}
function weight(g, x, y) {
  const { oval, row, r, dot, record } = g;
  oval(x + 3, y + 1, 11, 6, 'clay');
  oval(x, y, 10, 6, 'deep');
  oval(x, y - 1, 9, 5, 'saffron');
  oval(x, y - 3, 9, 5, 'gold');
  oval(x, y - 4, 7, 3, 'earth');
  oval(x, y - 3, 6, 2, 'peach');
  r(x - 3, y - 9, 7, 6, 'burnt');
  r(x - 3, y - 9, 4, 6, 'gold');
  r(x - 1, y - 9, 2, 6, 'sand');
  oval(x, y - 10, 4, 2, 'earth');
  oval(x, y - 11, 4, 2, 'gold');
  row(x - 2, y - 12, 5, 'white');
  row(x - 6, y - 6, 4, 'paper');
  dot(x - 8, y - 4, 'white');
  record('Brass paperweight', x - 10, y - 13, 23, 21);
}
function arc(g, x, y, scale = 1, color = 'lake') {
  let a = x,
    b = y;
  for (let i = -48; i <= 48; i++) {
    const u = x + i * scale,
      v = y + Math.round(27 * scale * Math.sqrt(1 - (i / 48) ** 2));
    if (i > -48) g.line(a, b, u, v, color, 2);
    a = u;
    b = v;
  }
}
function seal(g, x, y) {
  const { oval, dot, line, row } = g;
  oval(x + 1, y + 2, 9, 8, 'earth');
  oval(x, y, 9, 8, 'berry');
  oval(x - 1, y - 1, 8, 7, 'red');
  oval(x - 1, y - 1, 6, 6, 'pink');
  oval(x - 1, y, 5, 5, 'red');
  for (const k of [-4, 0, 4]) line(x - 1, y + 3, x + k - 1, y - 3, 'gold');
  row(x - 5, y - 6, 5, 'paper');
  dot(x, y - 7, 'pink');
}
function receipt(g, pos) {
  const { r, row, line, dot, oval, record, polygon } = g;
  plank(g);
  for (const x of [20, 219]) {
    for (let i = 0; i < 3; i++) {
      r(x - 10 + i, 5 + i * 4, 21, 73 - i * 5, 'night');
      r(x - 9 + i, 5 + i * 4, 19, 71 - i * 5, i % 2 ? 'pine' : 'lake');
      for (const y of [10 + i * 4, 68]) {
        r(x - 9 + i, y, 19, 3, 'earth');
        row(x - 9 + i, y, 18, 'gold');
      }
    }
  }
  sheet(g, 46, 6, 147, 75);
  if (pos === 0) {
    for (let i = 0; i < 9; i++) {
      const u = 66 + 13 * i,
        y = 32;
      for (const dir of [-1, 1]) {
        line(u, y + 5, u + dir * 5, y - 3, 'cedar', 2);
        line(u + dir, y + 1, u + dir * 5, y - 5, 'leaf');
        line(u, y + 1, u + dir * 2, y - 8, 'pine');
      }
      r(u - 3, y + 5, 7, 8, 'lake');
      r(u - 2, y + 5, 5, 7, 'aqua');
      row(u - 3, y + 8, 7, 'pool');
      dot(u, y + 13, 'burnt');
      record('Offshoot ' + (i + 1), u - 5, y - 8, 12, 22);
    }
    row(60, 49, 117, 'peach');
    row(60, 51, 117, 'sand');
    r(62, 56, 57, 10, 'sand');
    r(63, 57, 55, 8, 'chalk');
    for (let i = 0; i < 9; i++) line(67 + i * 6, 63, 68 + i * 6, 58, 'earth', 2);
    seal(g, 158, 61);
    row(126, 67, 19, 'peach');
  } else {
    arc(g, 119, 21);
    row(69, 22, 4, 'lake');
    row(166, 22, 4, 'lake');
    for (let i = 0; i < 3; i++) {
      const u = 109 + i * 2,
        v = 42 - 5 * i;
      row(u, v, 21 - i * 4, 'bank');
      row(u, v - 1, 20 - i * 4, 'pool');
    }
    for (const side of [-1, 1]) {
      const x = 119 + side * 11;
      for (let d = 0; d < 4; d++) {
        const yy = 55 + (d % 2) * 6;
        const xx = x + side * d * 6;
        oval(xx, yy, 2, 1, 'earth');
        dot(xx - side * 3, yy, 'burnt');
      }
    }
    oval(118, 68, 2, 2, 'lake');
    dot(115, 66, 'pool');
    dot(120, 65, 'bank');
    record('Maryam’s sketch', 71, 21, 98, 49);
    if (pos === 1) {
      polygon(
        [
          [47, 31],
          [192, 28],
          [191, 73],
          [47, 76],
        ],
        'sand'
      );
      polygon(
        [
          [47, 30],
          [191, 27],
          [190, 70],
          [47, 73],
        ],
        'chalk'
      );
      line(47, 31, 191, 28, 'paper');
      line(47, 73, 190, 70, 'peach');
      row(63, 65, 113, 'sand');
      line(70, 68, 176, 66, 'peach');
    }
  }
  weight(g, 56, 23);
  weight(g, 183, 66);
  for (let i = 0; i < 2; i++) {
    const x = 201 + i * 7;
    line(x, 78, x + 20, 21, 'deep', 4);
    line(x, 76, x + 19, 20, 'saffron', 3);
    line(x, 75, x + 19, 20, 'sand');
    line(x, 76, x - 1, 81, 'ink');
    row(x + 15, 29, 4, 'lake');
  }
}
function pair(g, x, y, w, dir, tone) {
  const { oval, dot, line } = g;
  for (let i = 0; i < w; i++) {
    const u = x + i * dir * 9,
      v = y + (i % 2) * 5;
    oval(u, v, 3, 1, tone);
    oval(u + dir * 2, v - 1, 2, 1, tone);
    dot(u - dir * 5, v, tone);
  }
  const u = x + w * dir * 9 + dir * 1;
  line(u - dir * 3, y + 3, u + dir * 4, y + 3, tone, 2);
  line(u, y - 1, u + dir * 4, y + 3, tone, 2);
  line(u, y + 7, u + dir * 4, y + 3, tone, 2);
}
function basin(g, position) {
  const { oval, r, row, plant, line, dot, record, rnd, palm } = g;
  ground(g);
  oval(120, -3, 82, 37, 'earth');
  oval(120, -4, 81, 35, 'burnt');
  oval(120, -4, 78, 32, 'forest');
  oval(120, -6, 76, 31, 'leaf');
  for (let i = 0; i < 58; i++) {
    const x = 55 + rnd(129),
      v = rnd(20);
    if (((x - 120) / 74) ** 2 + ((v + 6) / 30) ** 2 < 0.95)
      plant(x, v, 5, 'cedar', 'pear', i % 8 === 0);
  }
  for (let i = 0; i < 15; i++) {
    const u = 120 + Math.round(80 * Math.cos((Math.PI * i) / 14)),
      v = -2 + Math.round(33 * Math.sin((Math.PI * i) / 14));
    if (Math.abs(u - 120) > 24) rock(g, u, v, 9, 8);
  }
  for (let j = 0; j < 3; j++) {
    const y = 15 + j * 7;
    r(96, y, 49, 8, 'earth');
    r(97, y, 47, 5, 'clay');
    row(97, y, 46, 'sand');
    row(99, y + 3, 19, 'peach');
    row(121, y + 2, 20, 'peach');
    if (j === 1) {
      r(116, y, 14, 6, 'peach');
      r(117, y, 12, 4, 'chalk');
      row(117, y, 12, 'paper');
    }
    r(107 + j * 4, y, 1, 5, 'burnt');
  }
  record('Three steps', 96, 15, 49, 22);
  for (let j = 0; j < 3; j++) {
    const u = 72 + 48 * j,
      y = j === 1 ? 66 : 51;
    oval(u + 6, y + 4, 12, 5, 'clay');
    r(u - 5, y - 4, 11, 9, 'bank');
    r(u - 4, y - 3, 9, 7, 'blue');
    r(u - 3, y - 2, 7, 5, 'lake');
    line(u - 3, y, u, y - 2, 'paper');
    line(u, y - 2, u + 3, y, 'paper');
    dot(u, y + 2, 'paper');
    record('Blue corner', u - 5, y - 4, 11, 9);
  }
  for (const [u, v, a] of [
    [4, 78, 18],
    [44, 85, 18],
    [197, 84, 20],
    [230, 76, 23],
  ])
    palm(u, v, 36, u < 100 ? -5 : 6, a);
  for (const [u, v] of [
    [66, 84],
    [175, 83],
    [120, 91],
  ]) {
    for (let i = 0; i < 4; i++) {
      line(u - 9 + i * 6, v - 1, u, v - 16, 'earth', 4);
      line(u - 8 + i * 6, v - 1, u, v - 16, 'clay', 2);
    }
    r(u - 4, v - 25, 8, 17, 'burnt');
    for (let k = 0; k < 4; k++) {
      row(u - 4, v - 11 - 4 * k, 8, 'earth');
      row(u - 3, v - 12 - 4 * k, 5, 'peach');
    }
  }
  if (position === 0) {
    pair(g, 83, 42, 7, 1, 'lake');
    pair(g, 154, 54, 7, -1, 'berry');
  } else if (position === 1) {
    r(118, 29, 6, 55, 'deep');
    r(119, 30, 4, 53, 'clay');
    for (const y of [30, 80]) {
      r(106, y - 3, 30, 7, 'deep');
      r(107, y - 2, 28, 5, 'burnt');
      row(107, y - 2, 26, 'peach');
      for (let i = 0; i < 7; i++) dot(109 + i * 4, y, 'sand');
    }
    for (let i = 0; i < 5; i++) {
      r(98 + i * 10, 40, 9, 30, 'earth');
      r(98 + i * 10, 40, 7, 28, 'saffron');
      r(99 + i * 10, 41, 2, 26, 'gold');
    }
    r(92, 40, 6, 30, 'berry');
    r(144, 40, 5, 31, 'berry');
    line(148, 42, 177, 42, 'burnt', 3);
    line(148, 66, 177, 66, 'burnt', 3);
    record('Wheel over the repaired step', 106, 27, 30, 7);
  } else {
    r(60, 49, 121, 3, 'deep');
    r(60, 49, 120, 1, 'gold');
    for (let u = 61; u < 180; u += 5) row(u, 50, 2, 'paper');
    pair(g, 86, 39, 6, 1, 'lake');
    for (let i = 0; i < 2; i++) {
      oval(161 - 6 * i, 44, 3, 2, 'berry');
      dot(158 - 6 * i, 43, 'red');
    }
  }
}
function map(g, pos) {
  const { r, row, oval, record, line, dot, polygon } = g;
  plank(g);
  sheet(g, 27, 3, 187, 80);
  arc(g, 120, 15, 0.56, 'earth');
  for (let i = 0; i < 3; i++) row(113 + i, 25 - 3 * i, 15 - i * 2, 'burnt');
  oval(45, 26, 7, 5, 'lake');
  oval(45, 26, 5, 3, 'aqua');
  row(40, 25, 6, 'blue');
  for (const x of [38, 51]) r(x, 15, 2, 12, 'earth');
  r(36, 14, 19, 3, 'earth');
  r(37, 14, 17, 1, 'peach');
  r(181, 14, 20, 15, 'burnt');
  r(182, 15, 15, 13, 'sand');
  r(186, 18, 6, 10, 'earth');
  r(179, 12, 24, 4, 'clay');
  row(179, 12, 24, 'peach');
  row(186, 17, 7, 'chalk');
  for (let i = 0; i < 9; i++) {
    const x = 48 + 18 * i,
      y = 46 + [0, 0, 0, 7, 14, 7, 0, 0, 0][i];
    oval(x, y, 6, 2, 'sand');
    line(x, y, x, y - 8, 'earth', 2);
    for (const a of [-1, 1]) {
      line(x, y - 8, x + a * 6, y - 5, 'forest', 2);
      line(x, y - 8, x + a * 3, y - 12, 'cedar', 2);
      line(x, y - 8, x + a * 5, y - 9, 'leaf');
    }
    dot(x, y - 6, 'clay');
    record('Tree on the map ' + (i + 1), x - 6, y - 12, 14, 15);
  }
  for (let i = 0; i < 3; i++) pebble(g, 103 + i * 17, i === 1 ? 37 : 33, 4);
  line(64, 19, 85, 19, 'saffron');
  line(155, 19, 175, 19, 'saffron');
  r(68, 63, 104, 14, 'clay');
  r(69, 64, 102, 12, 'paper');
  for (let x = 75; x < 167; x += 6) row(x, 71, 4, 'sand');
  if (pos === 0) {
    for (let j = 0; j < 3; j++) {
      oval(120, 70, 15 - 3 * j, 6 - j, 'burnt');
      oval(120, 69, 14 - 3 * j, 5 - j, 'gold');
      oval(120, 69, 12 - 3 * j, 4 - j, 'paper');
    }
    line(106, 66, 94, 71, 'earth', 2);
    line(134, 66, 150, 72, 'burnt', 2);
    for (let i = 0; i < 3; i++) r(138 + 4 * i, 68, 2, 5, 'red');
  }
  if (pos === 1) {
    for (let k = 0; k < 9; k++) line(96 + k * 6, 73, 98 + k * 6, 66, 'lake', 2);
    for (const x of [91, 150]) {
      oval(x, 69, 4, 4, 'red');
      oval(x - 1, 68, 2, 2, 'gold');
      dot(x - 1, 67, 'paper');
    }
  }
  for (const x of [17, 220]) {
    r(x, 3, 5, 79, 'night');
    r(x + 1, 3, 3, 79, 'clay');
    r(x + 1, 3, 1, 78, 'gold');
    for (const y of [10, 74]) {
      oval(x + 2, y, 7, 5, 'deep');
      oval(x + 2, y - 1, 6, 5, 'saffron');
      oval(x + 1, y - 2, 5, 4, 'gold');
      oval(x + 1, y - 2, 3, 3, 'pine');
      dot(x, y - 3, 'white');
    }
  }
  polygon(
    [
      [175, 79],
      [178, 71],
      [222, 35],
      [228, 42],
      [185, 76],
    ],
    'ink'
  );
  line(182, 72, 224, 37, 'peach', 4);
  line(181, 72, 223, 37, 'gold', 2);
  for (let k = 0; k < 3; k++)
    line(185 + k * 3, 68 - k * 3, 189 + k * 3, 73 - k * 3, k === 1 ? 'gold' : 'berry', 2);
  record('Space for the planter', 68, 63, 104, 14);
}
const visits = [dust, strings, curve, receipt, basin, map];
export function paintPalms(plot, part, position, take) {
  const g = chisels(studio(plot, part === 3 ? 'library' : 'oasis', take));
  visits[part](g, position);
}
