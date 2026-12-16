import { worktop, room } from './desk.js';
// Keep facts visible. The seal shows who owns the result, never which answer
// is right. A fold added after each delivery stays with the paper on return.
function bread(g, x, y, w, half = false) {
  const { row, oval, dot, record, r } = g;
  const h = Math.round(w * 0.57);
  record(half ? 'The broken loaf' : 'Loaf', x - w, y - h, half ? w : 2 * w + 1, h * 2 + 1);
  for (let j = -h; j <= h; j++) {
    const l = Math.round(Math.sqrt(1 - (j / (h + 0.1)) ** 2) * w);
    const n = half ? l + (j % 3) : l * 2 + 1;
    row(x - l + 1, y + j + 2, n, 'deep');
    row(x - l, y + j, n, 'warm');
    row(x - l + 1, y + j - 1, n - 2, j < 0 ? 'gold' : 'saffron');
    if (half) r(x + (j % 3) - 2, y + j, 3, 1, j % 3 ? 'chalk' : 'sand');
  }
  oval(x - w * 0.48, y - h * 0.4, Math.max(1, Math.round(w / 4)), 1, 'chalk');
  for (let j = 0; j < (half ? 2 : 3); j++) {
    const i = x - Math.round(w * 0.55) + j * Math.ceil(w * 0.42);
    g.line(i, y + 1, i + 2, y - 2, 'burnt');
    dot(i, y - 1, 'chalk');
  }
}
function rule(g, x, y, w) {
  g.record('Measure', x, y, w, 7);
  g.board(x, y, w, 7, 'sand', 'gold');
  for (let j = 4; j < w - 2; j += 3) g.r(x + j, y + 1, 1, j % 4 ? 2 : 4, 'earth');
}
function ring(g, x, y, a, b, c = 'gold', w = 1) {
  for (let i = 0; i < 72; i++) {
    const z = (i / 36) * Math.PI;
    g.r(x + Math.cos(z) * a, y + Math.sin(z) * b, w, w, c);
  }
}
function key(g, x, y, c = 'gold', n = 2) {
  g.record('Key', x - 6, y - 6, 14, 30);
  g.oval(x + 1, y + 1, 6, 6, 'night');
  g.oval(x, y, 5, 5, c);
  g.oval(x, y, 3, 3, 'deep');
  g.row(x - 2, y - 4, 4, 'chalk');
  g.r(x - 1, y + 4, 4, 19, 'deep');
  g.r(x - 1, y + 4, 3, 18, c);
  g.r(x - 1, y + 5, 1, 16, 'paper');
  for (let i = 0; i < n; i++) {
    g.r(x + 2, y + 20 - i * 4, 5 - i, 3, 'deep');
    g.r(x + 2, y + 19 - i * 4, 4 - i, 3, c);
  }
}
function pail(g, x, y) {
  const { r, row, oval, record } = g;
  record('Water pail', x - 17, y - 39, 35, 41);
  ring(g, x, y - 18, 13, 21, 'night', 3);
  ring(g, x, y - 18, 13, 21, 'chalk');
  g.shadow(x, y, 16);
  for (let i = 0; i < 21; i++) {
    const l = 12 + Math.floor(i / 5);
    row(x - l, y - i, l * 2, 'deep');
    row(x - l + 1, y - i, l * 2 - 3, 'earth');
    row(x - l + 2, y - i, l + 2, 'clay');
    row(x - l + 3, y - i, 4, 'peach');
  }
  for (let k = -2; k < 3; k++) g.line(x + k * 4, y - 1, x + k * 6, y - 20, 'burnt');
  for (let k = 0; k < 2; k++) {
    const j = y - k * 11 - 4;
    r(x - 12 - k * 2, j, 25 + k * 4, 3, 'night');
    row(x - 12 - k * 2, j, 24 + k * 4, 'smoke');
    row(x - 9 - k * 2, j, 6, 'paper');
  }
  oval(x, y - 20, 17, 5, 'deep');
  oval(x, y - 21, 16, 4, 'sand');
  oval(x, y - 21, 14, 3, 'earth');
  oval(x, y - 20, 13, 2, 'pool');
  row(x - 9, y - 20, 8, 'aqua');
  row(x + 2, y - 19, 4, 'spray');
}
function bough(g, x, y, w, d) {
  const { plant, record, line, rnd, oval } = g;
  record('Leaves and dates', x, y - 13, w + 6, 34);
  line(x, y, x + w, y + d, 'earth', 4);
  line(x, y, x + w, y + d, 'burnt', 2);
  for (let j = 0; j < w; j += 5) {
    const v = y + Math.round((d * j) / w);
    if (j % 3) plant(x + j, v, 7 + rnd(5), 'pine', 'pear');
    else
      for (let i = 0; i < 4; i++) {
        const u = x + j + rnd(6);
        line(u, v, u - 1, v + 6, 'cedar');
        oval(u, v + 4 + rnd(4), 2, 3, 'berry');
        oval(u - 1, v + 5, 1, 2, 'flame');
      }
  }
}
function post(g, x, y) {
  g.record('Road marker', x - 11, y - 30, 25, 32);
  g.shadow(x, y, 13);
  g.r(x - 3, y - 29, 7, 29, 'deep');
  g.r(x - 2, y - 29, 4, 28, 'clay');
  g.r(x - 2, y - 29, 1, 24, 'sand');
  g.board(x - 10, y - 26, 21, 13, 'gold', 'chalk');
  g.r(x - 5, y - 20, 11, 2, 'earth');
  g.line(x + 2, y - 23, x + 6, y - 19, 'earth', 2);
  g.line(x + 2, y - 17, x + 6, y - 20, 'earth', 2);
  g.oval(x - 3, y - 3, 6, 3, 'steep');
  g.oval(x - 4, y - 4, 5, 2, 'smoke');
}
export const plates = {
  twelve: [
    'oasis',
    'oven',
    'pine',
    'cedar',
    false,
    (g) => {
      g.record('Two trays for the inn', 57, 13, 77, 42);
      for (let k = 0; k < 2; k++) {
        const y = 27 + k * 19;
        g.board(57, y - 9, 78, 16, 'burnt', 'gold');
        for (let i = 0; i < 6; i++) bread(g, 66 + i * 12, y - 3, 6);
        g.r(56, y + 2, 80, 6, 'earth');
        g.row(56, y + 2, 80, 'chalk');
        for (let x = 58; x < 133; x += 5) g.r(x, y + 4, 4, 2, 'peach');
      }
    },
  ],
  latch: [
    'palace',
    'gate',
    'lake',
    'pool',
    true,
    (g) => {
      const { r, row, record } = g;
      record('Two leaves of the gate', 80, 9, 47, 41);
      g.board(80, 9, 47, 41, 'pine', 'chalk');
      for (let i = 0; i < 7; i++) {
        r(83 + 6 * i, 11, 4, 35, 'cedar');
        r(83 + 6 * i, 11, 1, 33, 'blue');
      }
      r(103, 11, 2, 37, 'deep');
      g.board(73, 26, 49, 8, 'gold', 'chalk');
      for (const x of [85, 110]) {
        r(x, 22, 7, 15, 'night');
        r(x + 1, 23, 4, 13, 'earth');
        row(x + 1, 24, 4, 'sand');
        g.dot(x + 2, 34, 'gold');
      }
      g.paper(57, 32, 18, 18);
      key(g, 135, 29);
    },
  ],
  turns: [
    'coast',
    'mill',
    'plum',
    'rock',
    false,
    (g) => {
      pail(g, 83, 51);
      g.board(108, 14, 19, 34, 'bank', 'pool');
      for (let i = 0; i < 4; i++) g.row(111, 19 + i * 6, 6 + (i % 2) * 5, 'paper');
      g.record('Two clay counters', 108, 42, 29, 13);
      g.medallion(114, 48, 6, 'lake');
      g.medallion(129, 48, 6, 'burnt');
      g.plant(60, 48, 18, 'pine', 'pear', true);
    },
  ],
  halter: [
    'farm',
    'palm',
    'red',
    'peach',
    true,
    (g) => {
      const { r, oval, record, row } = g;
      record('Halter and bell', 56, 10, 77, 44);
      for (let j = 0; j < 4; j++) {
        ring(g, 85, 32, 24 - j, 19 - j, ['deep', 'earth', 'clay', 'gold'][j], 2);
        ring(g, 89, 38, 17 - j, 11 - j, ['deep', 'earth', 'clay', 'gold'][j], 2);
      }
      g.rope(91, 12, 135, 21, 18);
      ring(g, 119, 29, 4, 5, 'deep', 3);
      ring(g, 119, 29, 4, 5, 'chalk');
      oval(120, 44, 11, 11, 'earth');
      r(110, 41, 20, 8, 'saffron');
      oval(118, 41, 8, 7, 'gold');
      r(112, 38, 3, 8, 'paper');
      r(108, 46, 24, 4, 'earth');
      row(109, 46, 21, 'chalk');
      row(109, 47, 21, 'gold');
      oval(119, 50, 2, 3, 'burnt');
      g.medallion(66, 47, 5, 'pine');
    },
  ],
  honey: [
    'market',
    'palm',
    'bank',
    'pool',
    false,
    (g) => {
      g.record('Honey with the stone beside it', 47, 14, 31, 39);
      g.jar(63, 52, 14, 37, 'saffron', 'warm', 'gold');
      g.r(59, 29, 8, 11, 'gold');
      g.r(59, 28, 3, 6, 'paper');
      g.oval(60, 40, 2, 3, 'gold');
      g.record('Scales', 74, 10, 66, 44);
      g.board(96, 46, 28, 7);
      g.r(107, 12, 6, 36, 'deep');
      g.r(108, 12, 2, 35, 'gold');
      g.line(87, 20, 130, 13, 'deep', 3);
      g.line(87, 20, 130, 13, 'gold');
      for (const [x, y] of [
        [87, 21],
        [130, 14],
      ]) {
        g.line(x - 10, y + 19, x, y, 'night');
        g.line(x + 10, y + 19, x, y, 'night');
        g.oval(x, y + 19, 11, 3, 'earth');
        g.row(x - 11, y + 18, 23, 'paper');
        g.row(x - 9, y + 19, 19, 'gold');
      }
      g.medallion(109, 16, 5, 'burnt');
      g.oval(87, 36, 7, 4, 'plum');
      g.oval(86, 35, 6, 3, 'smoke');
      g.row(84, 33, 4, 'paper');
      g.r(126, 24, 8, 8, 'bank');
      g.row(126, 24, 8, 'blue');
    },
  ],
  shrink: [
    'farm',
    'gate',
    'berry',
    'red',
    true,
    (g) => {
      g.record('Two cuts from the same loom', 58, 8, 82, 45);
      for (const x of [82, 109]) {
        g.textile(
          x,
          9,
          22,
          x === 82 ? 35 : 27,
          x === 82 ? 'lake' : 'pine',
          x === 82 ? 'aqua' : 'pear',
          'paper'
        );
        g.roll(x - 2, 7, 27, 'burnt', 'earth', 'sand');
      }
      g.roll(58, 37, 48, 'pine', 'forest', 'pear');
      g.roll(62, 44, 65, 'lake', 'bank', 'aqua');
      rule(g, 74, 49, 68);
    },
  ],
  sandal: [
    'coast',
    'mill',
    'lake',
    'blue',
    false,
    (g) => {
      g.record('One worn sandal', 73, 10, 39, 43);
      for (let k = 0; k < 2; k++) {
        const c = k ? 'saffron' : 'deep',
          x = 94 - k;
        g.oval(x, 25, 15 - k, 13, c);
        g.oval(x, 40, 12 - k, 11, c);
        g.r(x - 11, 23, 23, 17, c);
      }
      g.oval(93, 25, 12, 10, 'sand');
      g.oval(93, 41, 8, 7, 'peach');
      g.line(93, 21, 81, 35, 'earth', 4);
      g.line(93, 21, 103, 35, 'earth', 4);
      g.line(93, 21, 81, 35, 'red', 2);
      g.line(93, 21, 104, 35, 'red', 2);
      g.medallion(94, 22, 4, 'berry');
      g.row(90, 46, 5, 'chalk');
      for (const [x, y] of [
        [67, 40],
        [54, 44],
        [122, 46],
        [130, 42],
        [115, 50],
      ]) {
        g.oval(x, y, 4, 2, 'bank');
        g.oval(x - 1, y - 1, 3, 1, 'aqua');
        g.dot(x - 1, y - 1, 'paper');
      }
    },
  ],
  shade: [
    'oasis',
    'oven',
    'pine',
    'leaf',
    true,
    (g) => {
      bough(g, 50, 13, 87, 17);
      g.board(62, 38, 71, 14);
      bread(g, 75, 43, 11);
      bread(g, 101, 44, 10);
      g.plant(123, 49, 19, 'forest', 'pear', true);
    },
  ],
  attendance: [
    'mountain',
    'gate',
    'plum',
    'rock',
    false,
    (g) => {
      g.record('Slate with five days', 67, 10, 62, 40);
      g.board(68, 11, 60, 39, 'forest', 'chalk');
      g.r(71, 14, 54, 33, 'bank');
      for (let i = 0; i < 5; i++) {
        const x = 76 + i * 11;
        g.r(x - 4, 17, 1, 27, 'lake');
        g.line(x, 18, x + 3, 22, 'spray');
        g.line(x, 22, x + 3, 18, 'spray');
        ring(g, x + 1, 31, 2, 2, 'aqua');
        g.row(x, 40, 5, 'spray');
      }
      g.roll(116, 45, 17, 'paper', 'sand', 'chalk');
      g.paper(53, 35, 23, 13);
      g.reed(67, 50, 13);
    },
  ],
  guests: [
    'library',
    'palm',
    'plum',
    'pink',
    true,
    (g) => {
      g.record('Twin room keys and ledger', 60, 11, 76, 43);
      g.board(63, 24, 70, 28);
      g.paper(65, 24, 32, 25);
      g.paper(98, 24, 32, 25);
      g.r(96, 25, 2, 21, 'peach');
      g.r(91, 24, 3, 28, 'red');
      g.rope(80, 10, 114, 10, 8);
      key(g, 80, 17);
      key(g, 114, 17, 'blue', 3);
      g.medallion(131, 48, 5);
    },
  ],
  short: [
    'oasis',
    'mill',
    'berry',
    'peach',
    false,
    (g) => {
      pail(g, 75, 52);
      g.rope(74, 12, 113, 23, 12);
      g.record('Knotted rope', 88, 17, 56, 37);
      for (let i = 0; i < 5; i++)
        ring(g, 114, 35, 21 - i * 2, 16 - i * 2, i % 2 ? 'earth' : 'gold', 2);
      g.rope(90, 40, 140, 28, 9);
      for (const [x, y] of [
        [99, 43],
        [111, 42],
        [125, 38],
      ])
        g.medallion(x, y, 3, 'saffron');
      rule(g, 87, 47, 52);
    },
  ],
  spice: [
    'palace',
    'palm',
    'pine',
    'cedar',
    true,
    (g) => {
      g.record('The loose label and three jars', 57, 15, 82, 40);
      g.jar(74, 48, 13, 33, 'red', 'berry', 'flame');
      g.jar(100, 46, 13, 38, 'plum', 'deep', 'pink');
      g.jar(123, 51, 11, 26, 'cedar', 'pine', 'lime');
      g.r(68, 29, 13, 10, 'chalk');
      g.r(117, 37, 12, 7, 'chalk');
      g.row(70, 33, 8, 'earth');
      g.row(119, 40, 7, 'earth');
      g.paper(86, 44, 21, 11);
      g.plant(56, 49, 13, 'cedar', 'pear');
    },
  ],
  markers: [
    'market',
    'gate',
    'earth',
    'saffron',
    false,
    (g) => {
      g.record('Road map and the two stones', 56, 12, 78, 42);
      g.board(60, 19, 61, 34, 'chalk', 'paper');
      bough(g, 60, 29, 14, 4);
      g.rope(67, 41, 115, 26, -7);
      for (let i = 0; i < 3; i++) {
        const x = 78 + i * 9;
        g.polygon(
          [
            [x, 43],
            [x + 5, 35 - i],
            [x + 9, 43],
          ],
          'earth'
        );
        g.line(x + 4, 36 - i, x + 7, 42, 'sand');
      }
      post(g, 122, 45);
      g.medallion(61, 47, 5, 'red');
    },
  ],
  drink: [
    'mountain',
    'palm',
    'lake',
    'aqua',
    true,
    (g) => {
      bough(g, 52, 12, 51, 11);
      pail(g, 112, 52);
      g.jar(68, 50, 10, 24, 'bank', 'lake', 'blue');
      g.plant(78, 50, 15, 'pine', 'pear', true);
      g.rope(127, 36, 153, 48, 8);
    },
  ],
  present: [
    'camp',
    'gate',
    'berry',
    'red',
    false,
    (g) => {
      g.parcel(61, 24, 37, 26, 'red', 'chalk');
      g.parcel(101, 29, 32, 21, 'lake', 'paper');
      g.record('Two well used pens', 85, 10, 30, 41);
      g.jar(93, 53, 10, 23, 'pine', 'cedar', 'blue');
      g.reed(93, 33, 12);
      g.reed(91, 33, -7, 'blue');
      g.medallion(108, 50, 4, 'gold');
    },
  ],
  half: [
    'market',
    'oven',
    'lake',
    'bank',
    true,
    (g) => {
      g.board(62, 18, 69, 34, 'clay', 'sand');
      g.r(65, 21, 63, 28, 'earth');
      g.paper(99, 22, 26, 23);
      bread(g, 94, 34, 24, true);
      g.medallion(124, 42, 5, 'berry');
      for (let i = 0; i < 12; i++) g.r(96 + g.rnd(13), 32 + g.rnd(20), 2, 1, 'chalk');
    },
  ],
};
export function drawEvidence(plot, id, take, turn = 0, chosen = null) {
  const [tone, mood, color, other, flip, subject] = plates[id];
  const g = worktop(plot, take, tone, flip);
  room(g, mood, color, other);
  subject(g);
  for (let j = 0; j < Math.min(8, turn); j++) {
    g.row(12 + j * 3, 39, 2, 'red');
    g.r(12 + j * 3, 40, 1, 2, 'berry');
  }
  if (chosen != null) {
    g.record('Decision tucked under the paper', 28, 46, 13, 13);
    g.medallion(34, 52, 6, chosen === 0 ? 'pine' : 'red');
  }
}
