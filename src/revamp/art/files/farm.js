// A hedge, a field and a low horizon. The clues sit close enough to
// examine their knots, joints, stains and stitches at the native grid.
import { worktop } from './desk.js';

function croft(g, x, y, roof = 'red') {
  const { r, row, polygon, arch, dot, record } = g;
  record('Farmstead', x - 3, y - 23, 36, 24);
  r(x, y - 14, 28, 14, 'earth');
  r(x + 1, y - 13, 20, 13, 'sand');
  r(x + 2, y - 12, 18, 11, 'chalk');
  arch(x + 10, y - 9, 4, 9, 'burnt');
  arch(x + 11, y - 8, 3, 8, 'night');
  r(x + 16, y - 10, 3, 4, 'pool');
  r(x + 23, y - 7, 3, 5, 'deep');
  row(x + 15, y - 6, 5, 'peach');
  r(x + 20, y - 22, 4, 9, 'burnt');
  r(x + 20, y - 22, 2, 7, 'sand');
  row(x + 19, y - 22, 6, 'chalk');
  polygon(
    [
      [x - 3, y - 13],
      [x + 5, y - 20],
      [x + 22, y - 20],
      [x + 31, y - 13],
    ],
    'deep'
  );
  polygon(
    [
      [x - 2, y - 14],
      [x + 6, y - 20],
      [x + 22, y - 20],
      [x + 29, y - 14],
    ],
    roof
  );
  row(x + 4, y - 19, 20, 'peach');
  row(x - 1, y - 15, 30, 'burnt');
  row(x + 5, y - 21, 17, 'chalk');
  for (let i = 0; i < 6; i++) dot(x + 4 + i * 4, y - 17, 'peach');
}

function crown(g, x, y, w, dye = 'gold', fruit = true) {
  const { r, oval, line, rnd, dot, record } = g;
  record('Orchard', x - w - 2, y - w * 2 - 10, 2 * w + 6, w * 2 + 11);
  r(x - 2, y - w - 8, 5, w + 9, 'deep');
  r(x - 1, y - w - 7, 2, w + 7, 'burnt');
  r(x - 1, y - w, 1, w - 3, 'peach');
  line(x, y - 4, x - w + 2, y - w - 5, 'deep', 2);
  line(x, y - 6, x + w - 2, y - w - 8, 'earth', 2);
  const a = y - w - 6;
  oval(x, a, w, w - 2, 'forest');
  for (let i = 0; i < 7; i++) {
    const u = x + Math.round((w - 3) * Math.cos(i * 0.9)),
      v = a + Math.round((w - 4) * Math.sin(i * 0.9));
    oval(u, v, 6, 6, 'forest');
    oval(u, v - 2, 6, 5, 'cedar');
    oval(u - 1, v - 3, 5, 3, 'leaf');
    oval(u - 2, v - 5, 3, 1, 'pear');
    dot(u - 2, v - 5, 'lime');
    if (fruit) {
      r(u - 2, v + 1, 3, 3, 'earth');
      r(u - 2, v, 3, 3, dye);
      dot(u - 2, v, 'chalk');
    }
  }
  for (let i = 0; i < 15; i++)
    r(x - w + rnd(2 * w), a - 5 + rnd(10), 2, 1, i % 2 ? 'pear' : 'leaf');
}
function fields(g, dusk, scene, seed) {
  const { r, rnd, sky, oval, line, row, ridge, record, water } = g;
  record('Beyond the terrace', 0, 0, 192, 59);
  for (let n = 0; n < seed; n++) rnd(20);
  sky(33, dusk ? 46 : 0);
  const sun = 27 + ((seed * 17) % 131);
  oval(sun, 12, 8, 8, dusk ? 'haze' : 'chalk');
  oval(sun, 12, 6, 6, 'paper');
  if (dusk) oval(sun + 2, 11, 5, 5, 'mid');
  ridge(
    33,
    [
      [0, 17],
      [16, 11 + rnd(7)],
      [39, 16],
      [57, 9 + rnd(9)],
      [76, 17],
      [106, 14],
      [113, 10 + rnd(7)],
      [141, 19],
      [180, 9],
      [239, 16],
    ],
    'far',
    'haze'
  );
  ridge(
    32,
    [
      [0, 24],
      [23, 17],
      [44, 25],
      [78, 20],
      [107, 25],
      [140, 15],
      [158, 19],
      [182, 12],
      [234, 22],
    ],
    'rock',
    'far'
  );
  const wheat = scene === 'harvest' || scene === 'barn';
  for (let j = 0; j < 23; j++) {
    const x = j * 9;
    oval(x, 29 - rnd(5), 6, 3 + rnd(3), 'steep');
    r(x, 24 + rnd(3), 4, 1, 'leaf');
  }
  r(0, 28, 192, 35, wheat ? 'saffron' : 'cedar');
  row(0, 28, 192, wheat ? 'gold' : 'lime');
  for (let x = -120; x < 330; x += 13) {
    const x1 = 80 + (x - 80) * 0.44;
    line(x1, 29, x, 60, wheat ? 'burnt' : 'forest', 3);
    line(x1 + 1, 29, x + 1, 60, wheat ? 'sand' : 'pear', 2);
    line(x1 + 2, 30, x + 4, 60, wheat ? 'gold' : 'leaf', 2);
  }
  for (let j = 0; j < 120; j++) row(rnd(192), 29 + rnd(21), 1 + rnd(4), wheat ? 'gold' : 'lime');
  if (scene === 'canal' || scene === 'ferry') {
    water(30, 57, 'lake', 'aqua', 3);
    r(0, 31, 192, 1, 'pool');
    for (let i = 0; i < 6; i++) row(12 + rnd(130), 32 + rnd(20), 4 + rnd(13), 'paper');
  }
  if (scene === 'orchard') {
    for (let j = 0; j < 5; j++) {
      if (seed === 1 && j === 2) continue;
      crown(g, 12 + j * 45, 32 + rnd(6), 7, j % 2 ? 'red' : 'gold');
    }
  } else {
    const reverse = seed % 2 === 0;
    croft(g, reverse ? 136 : 23, 30, seed % 3 ? 'red' : 'pine');
    crown(g, reverse ? 22 : 164, 33, 8, 'flame', false);
  }
  if (dusk) {
    for (let j = 0; j < 25; j++) r(rnd(192), 29 + rnd(22), 1, 1, 'gold');
  }
}
function plank(g, x, y, w, h, tint = 'clay') {
  const { r, row, dot } = g;
  r(x, y, w, h, 'ink');
  r(x + 1, y + 1, w - 2, h - 2, tint);
  row(x + 1, y + 1, w - 2, 'sand');
  r(x + 1, y + 1, 1, h - 2, 'peach');
  if (w > 8) {
    row(x + 4, y + h - 2, w - 6, 'burnt');
    dot(x + 2, y + 2, 'earth');
    dot(x + w - 3, y + 2, 'earth');
  } else {
    r(x + w - 3, y + 2, 2, h - 3, 'burnt');
    dot(x + 2, y + 2, 'chalk');
  }
}
function ground(g, style, color) {
  const { record, r, plant, row, rnd } = g;
  if (style === 'out') {
    record('Verges and stems', 0, 51, 192, 13);
    r(0, 53, 192, 11, 'forest');
    r(0, 57, 192, 7, 'deep');
    for (let i = 0; i < 27; i++) plant(rnd(192), 55 + rnd(8), 7, 'cedar', 'pear', i % 3 === 1);
  } else {
    record('A work surface by the open hatch', 0, 36, 192, 28);
    r(0, 37, 192, 27, 'night');
    plank(g, -2, 37, 197, 22, 'burnt');
    for (let i = 0; i < 70; i++) row(rnd(192), 41 + rnd(16), rnd(9) + 1, i % 3 ? 'earth' : 'peach');
    g.textile(48, 39, 99, 18, color, 'deep', 'sand');
    for (const x of [4, 180]) {
      plank(g, x, -2, 8, 40);
      r(x - 1, 2, 10, 4, 'deep');
      row(x - 1, 2, 10, 'sand');
      if (style === 'store') g.lamp(x < 10 ? 21 : 168, 0, 16);
    }
  }
  row(0, 58, 192, 'night');
  row(0, 59, 192, 'earth');
  r(0, 60, 192, 4, 'deep');
  row(0, 63, 192, 'burnt');
}
function hoop(g, x, y, size, colour, deep = 1) {
  for (let j = 0; j < 160; j++) {
    const t = (j * Math.PI) / 80;
    g.r(x + Math.cos(t) * size, y + Math.sin(t) * size, deep, deep, colour);
  }
}
function spoke(g, x, y, size, n = 10) {
  const { line, dot, oval } = g;
  for (let j = 0; j < n; j++) {
    const t = (j * 2 * Math.PI) / n;
    const u = x + Math.cos(t) * size,
      v = y + Math.sin(t) * size;
    line(x, y, u, v, 'deep', 3);
    line(x, y, u, v, 'peach');
    dot(u, v, 'sand');
  }
  hoop(g, x, y, size, 'deep', 4);
  hoop(g, x, y, size, 'burnt', 3);
  hoop(g, x, y, size, 'sand');
  oval(x, y, 5, 5, 'deep');
  oval(x, y, 4, 4, 'clay');
  oval(x - 1, y - 1, 2, 2, 'gold');
  dot(x - 1, y - 1, 'chalk');
}
function ear(g, x, y, u, v, straw = 'gold') {
  const { line, r, dot } = g;
  line(x, y, u, v, 'earth', 2);
  line(x, y, u, v, 'sand');
  for (let j = 0; j < 6; j++) {
    const a = Math.round(u + (x - u) * j * 0.08),
      b = v + j * 2;
    const d = j % 2 === 0 ? 1 : -2;
    r(a + d, b, 3, 4, 'warm');
    r(a + d - 1, b, 3, 3, straw);
    dot(a + d, b, 'paper');
  }
}
function bunch(g, x, y, tone = 'gold') {
  g.record('Tied sheaf', x - 18, y - 35, 37, 36);
  for (let i = 0; i < 12; i++)
    ear(g, x + 6 - i, y, x - 16 + i * 3, y - 25 - g.rnd(9), i % 3 ? tone : 'sand');
  g.r(x - 9, y - 12, 19, 6, 'deep');
  g.r(x - 9, y - 11, 19, 3, 'berry');
  g.row(x - 9, y - 10, 19, 'pink');
  g.medallion(x + 3, y - 10, 3, 'red');
  g.r(x - 10, y - 9, 21, 3, 'berry');
  g.row(x - 10, y - 8, 21, 'pink');
}
function tag(g, x, y, pigment = 'red') {
  g.record('The owner’s mark', x - 7, y - 4, 15, 22);
  g.line(x - 3, y - 5, x + 1, y + 4, 'deep', 2);
  g.line(x - 3, y - 5, x + 1, y + 4, 'gold');
  g.r(x - 6, y + 1, 14, 16, 'deep');
  g.r(x - 5, y + 2, 12, 13, pigment);
  g.r(x - 3, y + 2, 8, 1, 'sand');
  g.r(x - 3, y + 13, 8, 1, 'sand');
  g.medallion(x, y + 8, 4, 'berry');
  g.dot(x - 1, y + 7, 'paper');
}
function fence(g, x, y, n = 4) {
  const { record, line, dot, row } = g;
  record('The pen', x, y, 30 * (n - 1) + 11, 42);
  for (const yy of [y + 8, y + 26]) plank(g, x - 6, yy, (n - 1) * 30 + 24, 8);
  for (let j = 0; j < n; j++) {
    const a = x + j * 30;
    plank(g, a, y, 10, 41, 'burnt');
    row(a - 1, y + 1, 12, 'chalk');
    row(a - 1, y, 12, 'deep');
    for (let z of [y + 10, y + 29]) {
      g.r(a + 2, z, 5, 3, 'night');
      dot(a + 3, z, 'paper');
    }
    if (j === 2) continue;
    line(a + 9, y + 27, a + 29, y + 11, 'deep', 5);
    line(a + 9, y + 27, a + 29, y + 11, 'peach', 3);
    line(a + 9, y + 27, a + 29, y + 11, 'chalk');
  }
}
function basket(g, x, y, w = 44, cloth = 'blue', load) {
  const { r, row, record, shadow, dot } = g;
  record('Woven basket', x - w / 2 - 2, y - 36, w + 6, 38);
  shadow(x, y, w / 2);
  const a = x - w / 2;
  for (let j = 0; j < 93; j++) {
    const ang = (j * Math.PI) / 92,
      u = Math.round(x + Math.cos(ang) * (w / 2 - 3)),
      v = Math.round(y - 15 - Math.sin(ang) * 18);
    r(u - 1, v, 4, 4, 'deep');
    r(u, v + 1, 2, 2, 'peach');
    dot(u, v + 1, 'chalk');
  }
  r(a, y - 15, w, 14, 'deep');
  r(a + 2, y - 14, w - 4, 13, 'burnt');
  row(a, y - 3, w, 'sand');
  for (let i = 2; i < w - 3; i += 4) {
    r(a + i, y - 13, 2, 9, 'clay');
    r(a + i + 1, y - 9, 2, 4, 'peach');
    dot(a + i, y - 10, 'chalk');
  }
  r(a + 1, y - 17, w - 2, 5, 'deep');
  load?.(g, x, y - 16, w);
  r(a - 2, y - 15, w + 4, 4, 'deep');
  row(a - 1, y - 14, w + 2, 'peach');
  row(a, y - 13, w, 'sand');
  for (let i = 0; i < 4; i++) {
    const v = a + 4 + i * 4;
    r(v, y - 16, 4, 8, cloth);
    row(v, y - 9, 3, 'paper');
    r(v + 1, y - 7, 2, 2, cloth);
    dot(v + 1, y - 15, 'chalk');
  }
}
function tiles(g, x, y, n) {
  for (let j = 0; j < n; j++) {
    const u = x + j * 6;
    g.r(u, y, 5, 5, 'ink');
    g.r(u + 1, y + 1, 3, 3, 'lake');
    g.dot(u + 2, y + 2, 'paper');
  }
}
function bread({ oval, row, line }, x, y) {
  oval(x, y + 2, 12, 5, 'night');
  oval(x, y, 12, 5, 'burnt');
  oval(x, y - 1, 11, 4, 'peach');
  row(x - 7, y - 4, 14, 'chalk');
  for (let j = 0; j < 3; j++) line(x - 6 + j * 4, y, x - 3 + j * 4, y - 3, 'sand', 2);
}
function seedling(g, x, y, h, c = 'pool') {
  const { r, line, oval, dot } = g;
  line(x, y, x + 1, y - h, 'forest', 3);
  line(x, y, x + 1, y - h, 'pear');
  for (const side of [-1, 1]) {
    const a = x + side * 6,
      b = y - h + 7 + side * 2;
    oval(a, b, 6, 3, 'forest');
    oval(a, b - 1, 5, 2, 'leaf');
    line(x + side, b + 1, a + 4 * side, b - 2, 'lime');
  }
  for (const [i, j] of [
    [-4, -2],
    [0, -5],
    [4, -2],
    [3, 2],
    [-3, 2],
  ]) {
    oval(x + i, y - h + j, 3, 3, 'bank');
    oval(x + i, y - h + j - 1, 3, 2, c);
    dot(x + i - 1, y - h + j - 2, 'aqua');
  }
  r(x - 1, y - h - 2, 3, 3, 'gold');
  dot(x, y - h - 2, 'paper');
}
function ladder(g, x, y, n) {
  const { line, r, record, dot } = g;
  record('Picking ladder', x, y - 9 * n, 48, 9 * n + 3);
  for (const u of [x, x + 22]) {
    line(u, y, u + n * 3, y - n * 9, 'deep', 5);
    line(u + 1, y, u + 1 + n * 3, y - n * 9, 'clay', 3);
    line(u + 1, y, u + 1 + n * 3, y - n * 9, 'sand');
  }
  for (let i = 0; i < n; i++) {
    const a = x + 3 + i * 3,
      b = y - 5 - i * 9;
    r(a, b, 23, 4, 'deep');
    r(a + 1, b, 21, 2, 'peach');
    r(a + 2, b, 19, 1, 'chalk');
    dot(a + 2, b + 1, 'earth');
    dot(a + 19, b + 1, 'earth');
  }
}

export const plates = {
  fence: [
    'pasture',
    'out',
    'day',
    'A post tied to the wrong side',
    (g) => {
      crown(g, 12, 50, 19, 'red');
      fence(g, 41, 17, 4);
      g.rope(76, 32, 108, 22, 6);
      g.rope(107, 23, 153, 51, 8);
      tag(g, 108, 23, 'pool');
      g.plant(132, 57, 10, 'cedar', 'lime', true);
      g.plant(47, 57, 12, 'leaf', 'lime');
      for (const x of [18, 23, 28, 161, 166]) g.oval(x, 45 + (x % 4), 2, 1, 'deep');
    },
  ],
  blueSeed: [
    'orchard',
    'bench',
    'day',
    'A packet of beans and a blue blossom',
    (g) => {
      g.board(53, 24, 31, 32, 'sand', 'chalk');
      g.paper(56, 28, 26, 21);
      for (const x of [64, 74]) {
        g.oval(x, 39, 3, 5, 'earth');
        g.oval(x + 1, 39, 2, 4, 'clay');
        g.dot(x + 1, 37, 'chalk');
      }
      g.jar(112, 55, 16, 23, 'clay', 'burnt', 'chalk');
      g.r(100, 34, 25, 4, 'earth');
      seedling(g, 105, 34, 21);
      seedling(g, 119, 36, 15, 'lake');
      g.roll(17, 47, 35, 'pine', 'forest', 'lime');
      g.medallion(87, 50, 5, 'red');
      g.plant(166, 53, 10, 'cedar', 'pear', true);
    },
  ],
  yoke: [
    'barn',
    'out',
    'dusk',
    'A yoke resting beside the byre',
    (g) => {
      for (const x of [53, 123]) {
        for (const u of [x, x + 23]) plank(g, u, 17, 6, 27, 'peach');
        for (let j = 0; j < 57; j++) {
          const t = (j * Math.PI) / 56;
          g.r(x + 12 + Math.cos(t) * 12, 42 + Math.sin(t) * 10, 5, 5, 'night');
          g.r(x + 13 + Math.cos(t) * 12, 43 + Math.sin(t) * 10, 3, 3, 'clay');
          g.dot(x + 13 + Math.cos(t) * 12, 43 + Math.sin(t) * 10, 'chalk');
        }
      }
      plank(g, 31, 19, 128, 13);
      plank(g, 82, 15, 17, 21);
      for (const x of [41, 48, 72, 105, 147]) {
        g.r(x, 17, 5, 16, 'deep');
        g.r(x + 1, 19, 3, 12, 'lake');
        g.r(x + 2, 20, 1, 8, 'aqua');
      }
      g.rope(83, 19, 122, 22, 24);
      tag(g, 112, 37, 'gold');
      bunch(g, 22, 56);
    },
  ],
  hay: [
    'harvest',
    'out',
    'day',
    'Hay bound before the storm',
    (g) => {
      for (let i = 0; i < 8; i++)
        g.oval(110 + i * 11, 7 - (i % 3) * 4, 21, 7, i % 2 ? 'bank' : 'rock');
      for (let i = 0; i < 35; i++) {
        const x = 124 + g.rnd(74),
          y = 11 + g.rnd(26);
        g.line(x, y, x - 2, y + 4, 'spray');
      }
      for (const x of [31, 137]) bunch(g, x, 51, 'sand');
      for (const x of [52, 84, 116]) bunch(g, x, 56);
      g.rope(43, 45, 122, 45, 7);
    },
  ],
  coat: [
    'pasture',
    'out',
    'day',
    'Dawud’s coat on a crossbar',
    (g) => {
      g.polygon(
        [
          [71, 22],
          [76, 18],
          [95, 19],
          [111, 17],
          [138, 31],
          [134, 40],
          [111, 29],
          [112, 56],
          [68, 56],
          [71, 31],
          [46, 41],
          [42, 32],
        ],
        'night'
      );
      plank(g, 87, 6, 7, 51);
      plank(g, 33, 18, 115, 6, 'peach');
      for (const [u, v] of [
        [71, 45],
        [107, 134],
      ]) {
        g.line(u, 25, v, 33, 'pine', 7);
        g.line(u, 25, v, 33, 'blue', 2);
      }
      g.polygon(
        [
          [72, 20],
          [84, 18],
          [102, 18],
          [108, 21],
          [110, 54],
          [70, 54],
        ],
        'pine'
      );
      g.r(74, 21, 30, 30, 'pool');
      g.r(87, 21, 4, 32, 'bank');
      g.r(87, 21, 1, 32, 'gold');
      g.r(75, 35, 9, 9, 'pine');
      g.row(75, 35, 9, 'aqua');
      for (let y = 24; y <= 49; y += 6) g.r(89, y, 2, 2, 'chalk');
      g.polygon(
        [
          [79, 17],
          [86, 17],
          [90, 25],
          [82, 23],
        ],
        'spray'
      );
      g.polygon(
        [
          [98, 17],
          [104, 17],
          [98, 23],
          [91, 25],
        ],
        'aqua'
      );
      g.row(71, 52, 39, 'gold');
      g.rope(35, 20, 69, 20, 2);
      g.rope(112, 20, 149, 18, 2);
      g.plant(60, 58, 10, 'leaf', 'lime');
      g.plant(105, 58, 13, 'leaf', 'pear', true);
    },
  ],
  leak: [
    'canal',
    'out',
    'day',
    'The trickle under the sluice',
    (g) => {
      g.water(36, 59, 'pool', 'blue', 2);
      for (const x of [43, 119]) {
        plank(g, x, 11, 11, 43);
        g.r(x - 1, 13, 13, 4, 'bank');
        g.row(x - 1, 13, 13, 'aqua');
        g.r(x, 44, 11, 10, 'lake');
      }
      for (let i = 0; i < 3; i++) plank(g, 51, 15 + 10 * i, 72, 11, 'burnt');
      g.board(63, 19, 16, 17, 'earth', 'peach');
      g.line(98, 16, 91, 34, 'ink', 3);
      g.line(91, 33, 95, 39, 'night', 2);
      g.oval(96, 38, 5, 3, 'bank');
      for (const [x, d] of [
        [93, 'aqua'],
        [95, 'paper'],
        [97, 'blue'],
        [99, 'pool'],
      ]) {
        g.line(x, 38, x + 5, 44, d, 2);
        g.line(x + 5, 44, x + 6, 50, d, 2);
      }
      for (let j = 0; j < 13; j++)
        g.row(87 + g.rnd(22), 50 + g.rnd(5), 2 + g.rnd(6), j % 2 ? 'paper' : 'aqua');
      g.plant(134, 53, 18, 'cedar', 'lime');
      g.plant(32, 55, 12, 'forest', 'pear', true);
    },
  ],
  fruitLadder: [
    'orchard',
    'out',
    'day',
    'Ladder between two kinds of fruit',
    (g) => {
      crown(g, 59, 52, 21, 'red');
      crown(g, 136, 52, 20, 'gold');
      ladder(g, 71, 55, 5);
      tag(g, 61, 25, 'pool');
      basket(g, 140, 56, 34, 'berry', ({ oval, dot }, x, y) => {
        for (let i = 0; i < 5; i++) {
          const u = x - 11 + i * 6,
            v = y - (i % 2) * 4;
          oval(u, v, 5, 4, 'earth');
          oval(u, v - 1, 4, 4, 'red');
          dot(u - 1, v - 3, 'pink');
        }
      });
    },
  ],
  shear: [
    'pasture',
    'bench',
    'day',
    'Two coloured loops in a clean fleece',
    (g) => {
      g.shadow(95, 55, 45);
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 8; i++) {
          const x = 57 + i * 10 + (j % 2) * 5,
            y = 26 + j * 5 + Math.round(Math.abs(i - 4) * 1.6) - g.rnd(3);
          g.oval(x, y, 10, 7, 'earth');
          g.oval(x, y, 9, 6, 'sand');
          g.oval(x - 1, y - 2, 8, 6, 'chalk');
          g.oval(x - 3, y - 4, 5, 3, 'paper');
        }
      g.rope(45, 32, 149, 30, 9);
      tag(g, 75, 35, 'pool');
      tag(g, 113, 33, 'red');
      g.roll(13, 43, 34, 'pine', 'lake', 'lime');
      g.roll(141, 46, 33, 'berry', 'red', 'peach');
    },
  ],
  hook: [
    'barn',
    'store',
    'day',
    'The one brass hook still bare',
    (g) => {
      g.board(44, 7, 105, 46, 'burnt', 'sand');
      for (let x = 49; x < 147; x += 9) {
        g.r(x, 11, 1, 39, 'earth');
        g.row(x - 2, 11 + g.rnd(34), 3, 'peach');
      }
      for (const [i, x] of [53, 79, 105, 131].entries()) {
        g.r(x - 3, 14, 10, 10, 'deep');
        g.r(x - 2, 15, 8, 8, 'earth');
        g.r(x, 14, 3, 8, 'gold');
        g.r(x, 21, 8, 2, 'gold');
        g.r(x + 6, 18, 2, 4, 'gold');
        g.dot(x + 1, 15, 'paper');
        if (i === 2) {
          g.row(x - 3, 28, 12, 'chalk');
          g.r(x, 29, 5, 16, 'clay');
          g.row(x - 3, 45, 9, 'peach');
          continue;
        }
        hoop(g, x + 3, 22, 4, 'night', 2);
        hoop(g, x + 3, 22, 4, 'sand');
        plank(g, x, 25, 6, 17, 'peach');
        if (i === 0) {
          plank(g, x - 5, 37, 17, 5);
          for (let j = 0; j < 5; j++) g.r(x - 4 + j * 3, 41, 2, 6, 'aqua');
        } else if (i === 1) {
          g.r(x - 4, 36, 15, 10, 'bank');
          g.r(x - 3, 37, 13, 6, 'lake');
          g.r(x - 3, 37, 9, 2, 'aqua');
          g.row(x - 4, 45, 14, 'pool');
        } else {
          g.polygon(
            [
              [x - 5, 34],
              [x + 10, 34],
              [x + 6, 45],
              [x - 2, 45],
            ],
            'gold'
          );
          g.r(x - 2, 40, 9, 3, 'berry');
          g.row(x - 2, 40, 9, 'pink');
        }
      }
    },
  ],
  hiss: [
    'orchard',
    'store',
    'day',
    'The hissing jar and the open shutter',
    (g) => {
      g.board(48, 48, 95, 8, 'earth', 'peach');
      tiles(g, 57, 49, 13);
      g.jar(90, 48, 22, 36, 'pine', 'pool', 'aqua');
      g.r(71, 9, 38, 5, 'deep');
      g.r(72, 10, 36, 3, 'gold');
      g.row(73, 10, 33, 'paper');
      g.r(71, 15, 38, 3, 'berry');
      g.row(73, 15, 33, 'pink');
      for (let j = 0; j < 5; j++) {
        const x = 105 + j * 4,
          y = 10 + j * 4;
        g.line(x, y, x + 5, y - 3, 'paper');
        g.line(x + 5, y - 3, x + 8, y - 2, 'aqua');
      }
      g.oval(90, 32, 8, 8, 'earth');
      g.oval(90, 31, 7, 7, 'sand');
      g.plant(90, 36, 8, 'cedar', 'leaf');
      g.paper(17, 38, 30, 17);
      g.reed(39, 54, 12);
      g.jar(158, 54, 11, 23, 'clay', 'earth', 'chalk');
    },
  ],
  nodding: [
    'barn',
    'bench',
    'day',
    'The model and a second joint',
    (g) => {
      g.paper(20, 35, 35, 18);
      g.reed(38, 55, 17);
      for (const x of [58, 106]) {
        g.board(x, 15, 32, 37, 'peach', 'chalk');
        plank(g, x + 5, 19, 22, 8, 'earth');
        plank(g, x + 5, 39, 22, 8, 'earth');
        tiles(g, x + 8, 27, 3);
      }
      plank(g, 71, 23, 7, 22, 'clay');
      g.r(74, 24, 1, 18, 'paper');
      g.line(112, 26, 128, 39, 'night', 5);
      g.line(113, 26, 129, 39, 'clay', 3);
      g.line(114, 26, 130, 39, 'chalk');
      g.medallion(74, 23, 4, 'pine');
      g.medallion(114, 25, 4, 'berry');
      g.medallion(129, 40, 3, 'berry');
      g.roll(146, 43, 32, 'red', 'berry', 'pink');
    },
  ],
  picnic: [
    'harvest',
    'out',
    'day',
    'Lunch tied up for the fields',
    (g) => {
      g.textile(32, 40, 128, 18, 'berry', 'red', 'chalk');
      basket(g, 93, 53, 63, 'pool', (g, x, y) => {
        for (let j = 0; j < 3; j++) bread(g, x - 16 + j * 17, y - (j % 2) * 6);
      });
      g.jar(47, 53, 9, 24, 'lake', 'pool', 'aqua');
      g.oval(136, 51, 12, 4, 'night');
      g.oval(135, 49, 11, 4, 'paper');
      for (const [x, y] of [
        [130, 46],
        [135, 44],
        [140, 47],
      ]) {
        g.oval(x, y, 4, 4, 'berry');
        g.oval(x, y - 1, 3, 3, 'red');
        g.dot(x - 2, y - 2, 'pink');
        g.row(x - 1, y - 5, 4, 'pear');
      }
    },
  ],
  bees: [
    'orchard',
    'out',
    'day',
    'Honeycomb in the old tree',
    (g) => {
      crown(g, 36, 55, 27, 'gold', false);
      for (const x of [33, 38, 44]) g.line(x, 28, 107, 8, 'earth', 6);
      g.line(32, 27, 104, 8, 'peach', 2);
      for (const x of [60, 90, 114]) {
        g.oval(x, 4, 26, 11, 'forest');
        g.oval(x + 2, 2, 24, 9, 'cedar');
        g.oval(x + 3, 0, 19, 8, 'leaf');
      }
      g.oval(84, 27, 26, 18, 'warm');
      g.oval(84, 26, 24, 17, 'saffron');
      for (let j = 0; j < 5; j++) {
        const n = [3, 5, 6, 4, 3][j];
        for (let i = 0; i < n; i++) {
          const x = 84 - (n - 1) * 4 + 8 * i,
            y = 14 + j * 6;
          g.oval(x, y, 4, 4, 'gold');
          g.oval(x, y, 3, 3, 'warm');
          g.oval(x, y, 2, 2, 'saffron');
          g.row(x - 1, y + 2, 3, 'paper');
        }
      }
      for (const [x, y] of [
        [78, 39],
        [91, 40],
        [100, 34],
      ]) {
        g.r(x, y, 2, 5, 'gold');
        g.dot(x, y + 4, 'paper');
      }
      g.r(112, 0, 4, 20, 'earth');
      tag(g, 115, 18, 'pool');
      g.plant(126, 56, 13, 'leaf', 'lime', true);
    },
  ],
  squeak: [
    'canal',
    'out',
    'dusk',
    'A mill wheel after dark',
    (g) => {
      croft(g, 121, 31, 'berry');
      for (const x of [128, 135, 144]) {
        g.r(x, 23, 3, 5, 'gold');
        g.row(x, 23, 3, 'paper');
      }
      plank(g, 48, 16, 10, 41);
      plank(g, 110, 18, 11, 39);
      spoke(g, 87, 31, 24, 12);
      for (let i = 0; i < 12; i++) {
        const t = (Math.PI * i) / 6,
          x = 87 + Math.cos(t) * 25,
          y = 31 + Math.sin(t) * 25;
        g.r(x - 4, y - 3, 8, 7, 'deep');
        g.r(x - 3, y - 2, 6, 5, 'pine');
        g.r(x - 3, y - 2, 6, 2, 'aqua');
      }
      plank(g, 51, 29, 35, 7);
      g.medallion(88, 32, 5, 'red');
      for (let j = 0; j < 13; j++) g.row(68 + g.rnd(39), 51 + g.rnd(6), 4 + g.rnd(4), 'spray');
    },
  ],
  axle: [
    'ferry',
    'out',
    'day',
    'Cart and rails measured from the footbridge',
    (g) => {
      for (let y = 29; y < 58; y += 6) {
        let n = (y - 29) * 1.3;
        plank(g, 68 - n, y, 56 + 2 * n, 7, 'clay');
      }
      for (const [x, u] of [
        [49, 28],
        [137, 154],
      ]) {
        plank(g, x, 15, 7, 22);
        plank(g, u, 18, 10, 40);
        g.line(x, 18, u, 30, 'deep', 6);
        g.line(x, 18, u, 30, 'peach', 3);
        g.line(x, 18, u, 30, 'chalk');
      }
      g.r(43, 30, 106, 8, 'night');
      g.r(46, 31, 100, 4, 'burnt');
      g.row(46, 31, 100, 'chalk');
      for (let i = 0; i < 3; i++) plank(g, 62, 12 + i * 7, 67, 8);
      for (const x of [53, 130]) {
        plank(g, x, 21, 12, 31, 'burnt');
        for (let i = 1; i < 5; i++) g.row(x + 2, 20 + i * 6, 8, 'deep');
      }
      g.rope(29, 25, 159, 26, 14);
      tag(g, 96, 37, 'red');
    },
  ],
  unripe: [
    'orchard',
    'bench',
    'day',
    'A branch of early fruit',
    (g) => {
      g.line(29, -9, 53, 5, 'deep', 8);
      g.line(28, -10, 54, 6, 'burnt', 6);
      g.line(29, -10, 54, 5, 'peach', 2);
      g.oval(40, 1, 12, 5, 'forest');
      g.oval(38, 0, 11, 4, 'leaf');
      g.line(51, 4, 135, 27, 'deep', 7);
      g.line(51, 4, 135, 27, 'burnt', 5);
      g.line(51, 4, 136, 27, 'peach', 2);
      for (const [x, y, s, c, b] of [
        [63, 9, 10, 'pear', 'lime'],
        [93, 16, 13, 'leaf', 'pear'],
        [124, 23, 12, 'red', 'peach'],
      ]) {
        g.line(x, y, x - 5, y + 11, 'deep', 2);
        g.line(x, y, x - 5, y + 11, 'clay');
        g.oval(x + 6, y - 1, 9, 5, 'forest');
        g.oval(x + 5, y - 2, 7, 4, 'cedar');
        g.line(x - 1, y + 1, x + 10, y - 4, 'lime');
        g.oval(x - 5, y + 10 + s, s + 1, s + 1, 'deep');
        g.oval(x - 5, y + 10 + s, s, s, c);
        g.oval(x - 8, y + 9 + s, s - 4, s - 2, b);
        g.r(x - 11, y + 13, 4, 3, 'chalk');
        g.dot(x - 9, y + 11, 'paper');
      }
      g.paper(23, 41, 23, 12);
      g.reed(159, 54, 9);
      g.medallion(82, 51, 5);
    },
  ],
  shelter: [
    'barn',
    'out',
    'dusk',
    'Six spaces sheltered for the night',
    (g) => {
      for (const x of [18, 100]) {
        g.board(x, 11, 74, 39, 'earth', 'clay');
        g.polygon(
          [
            [x - 6, 11],
            [x + 10, 2],
            [x + 62, 2],
            [x + 79, 11],
          ],
          'red'
        );
        g.r(x - 5, 10, 84, 3, 'deep');
        g.row(x - 4, 10, 82, 'peach');
        for (let i = 0; i < 3; i++) {
          const a = x + 3 + i * 24;
          g.arch(a + 10, 16, 10, 31, 'sand');
          g.arch(a + 10, 17, 9, 30, 'night');
          g.r(a + 1, 42, 18, 5, 'burnt');
          g.lamp(a + 9, 15, 7);
          plank(g, a, 32, 20, 7, 'burnt');
          for (let j = 0; j < 7; j++) g.row(a + g.rnd(13), 44 + g.rnd(5), 5, 'gold');
        }
      }
      g.plant(89, 57, 16, 'cedar', 'lime');
      g.plant(173, 55, 14, 'leaf', 'pear');
    },
  ],
  missed: [
    'pasture',
    'out',
    'day',
    'A cart rut beside a load left behind',
    (g) => {
      g.polygon(
        [
          [158, 28],
          [166, 28],
          [139, 59],
          [37, 59],
        ],
        'sand'
      );
      for (const [x, u] of [
        [158, 54],
        [164, 122],
      ]) {
        g.line(x, 28, u, 56, 'burnt', 2);
        g.line(x, 28, u, 56, 'clay');
        for (let j = 0; j < 7; j++) g.row(x + ((u - x) * j) / 7, 28 + j * 4, 6, 'earth');
      }
      g.parcel(25, 32, 36, 22, 'red', 'sand');
      g.parcel(60, 32, 28, 22, 'pine');
      g.parcel(39, 15, 34, 19, 'lake');
      tag(g, 69, 30, 'berry');
      g.oval(155, 52, 12, 2, 'deep');
      plank(g, 150, 9, 7, 43, 'burnt');
      plank(g, 130, 12, 47, 14, 'pine');
      g.line(137, 18, 165, 18, 'gold', 2);
      g.line(162, 15, 166, 18, 'gold', 2);
      g.line(166, 18, 162, 22, 'gold', 2);
    },
  ],
  forecast: [
    'pasture',
    'out',
    'day',
    'A weather vane and the first few drops',
    (g) => {
      for (const [x, w] of [
        [6, 16],
        [31, 21],
        [54, 16],
        [65, 13],
        [176, 18],
      ]) {
        g.oval(x, 4, w, 9, 'bank');
        g.oval(x, 2, w, 8, 'rock');
      }
      for (let j = 0; j < 16; j++) {
        const x = g.rnd(65),
          y = 8 + g.rnd(24);
        g.line(x, y, x - 3, y + 6, 'frost');
      }
      plank(g, 95, 7, 8, 50, 'burnt');
      g.medallion(98, 8, 5, 'red');
      g.r(58, 16, 77, 5, 'ink');
      g.r(59, 17, 75, 3, 'gold');
      g.polygon(
        [
          [133, 10],
          [150, 18],
          [133, 26],
        ],
        'deep'
      );
      g.polygon(
        [
          [134, 12],
          [147, 18],
          [134, 24],
        ],
        'flame'
      );
      g.polygon(
        [
          [69, 11],
          [83, 11],
          [74, 19],
          [83, 26],
          [69, 26],
          [58, 18],
        ],
        'berry'
      );
      g.row(67, 14, 9, 'pink');
      g.row(66, 21, 8, 'peach');
      g.medallion(98, 18, 5, 'pine');
      g.board(80, 28, 36, 12, 'lake', 'aqua');
      tiles(g, 87, 31, 4);
      bunch(g, 34, 56);
      g.r(123, 35, 17, 21, 'bank');
      g.r(125, 36, 13, 19, 'pool');
      g.r(125, 48, 13, 6, 'blue');
      g.row(125, 48, 13, 'spray');
      g.r(126, 37, 1, 14, 'aqua');
      for (let y = 37; y < 55; y += 3) g.row(132, y, 7, 'paper');
      g.row(122, 35, 19, 'frost');
    },
  ],
  cheese: [
    'orchard',
    'store',
    'dusk',
    'An empty cheese cloth with a single corner left',
    (g) => {
      g.board(39, 37, 102, 17, 'peach', 'sand');
      g.oval(85, 44, 37, 10, 'earth');
      g.oval(84, 42, 36, 10, 'chalk');
      g.oval(86, 43, 30, 8, 'sand');
      g.oval(84, 42, 26, 7, 'paper');
      for (const x of [67, 82, 86, 99, 109]) g.r(x, 40 + g.rnd(6), 2, 2, 'peach');
      g.polygon(
        [
          [97, 35],
          [121, 19],
          [140, 36],
          [137, 45],
          [97, 43],
        ],
        'earth'
      );
      g.polygon(
        [
          [98, 34],
          [121, 20],
          [139, 34],
          [97, 38],
        ],
        'gold'
      );
      g.polygon(
        [
          [98, 37],
          [139, 33],
          [137, 44],
          [98, 43],
        ],
        'saffron'
      );
      g.line(98, 36, 138, 33, 'paper');
      for (const [x, y] of [
        [109, 31],
        [119, 25],
        [128, 30],
        [124, 39],
        [132, 37],
      ]) {
        g.oval(x, y, 2, 2, 'warm');
        g.row(x - 1, y + 1, 3, 'sand');
      }
      g.roll(144, 48, 34, 'lake', 'pine', 'aqua');
      g.jar(27, 53, 10, 26, 'clay', 'peach', 'paper');
    },
  ],
};
export function drawFarm(plot, id, take, turn = 0, chosen = null) {
  const [scene, style, time, label, draw] = plates[id];
  const dusk = time === 'dusk',
    n = Object.keys(plates).indexOf(id);
  const g = worktop(plot, take, dusk ? 'camp' : 'farm');
  fields(g, dusk, scene, n);
  ground(g, style, ['berry', 'lake', 'pine', 'plum'][n % 4]);
  g.record(label, 30, 7, 127, 51);
  draw(g);
  for (let j = 0; j < Math.min(8, turn); j++) g.r(56 + 10 * j, 60, 6, 2, 'gold');
  if (chosen != null) {
    g.record('Farm mark', 166, 39, 18, 19);
    g.medallion(175, 48, 8, chosen ? 'red' : 'pine');
  }
}
