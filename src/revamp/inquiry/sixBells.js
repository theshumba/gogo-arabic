// The breakfast ferry and the keeper's two baskets. Hold the clock against
// the quay so a change of camera cannot supply a false sense of movement.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function morning(g) {
  const { r, sky, oval, polygon, row, ridge, line, water, record, dot } = g;
  sky(36);
  oval(132, 19, 12, 12, 'sand');
  oval(132, 19, 10, 10, 'paper');
  ridge(
    36,
    [
      [0, 19],
      [20, 12],
      [42, 28],
      [83, 24],
      [106, 32],
      [141, 33],
      [166, 22],
      [204, 17],
      [240, 30],
    ],
    'far',
    'haze'
  );
  for (let x = 5; x <= 58; x += 9) {
    const y = 18 + g.rnd(10);
    r(x, y, 10, 36 - y, 'rock');
    r(x, y, 7, 36 - y, 'clay');
    row(x - 1, y, 12, 'peach');
    r(x + 2, y + 2, 2, 3, 'chalk');
  }
  water(36, 88, 'lake', 132, 12);
  polygon(
    [
      [166, 40],
      [176, 31],
      [210, 29],
      [237, 34],
      [245, 44],
      [186, 45],
    ],
    'rock'
  );
  polygon(
    [
      [168, 39],
      [177, 32],
      [212, 31],
      [237, 35],
      [192, 36],
    ],
    'peach'
  );
  line(171, 42, 187, 45, 'blue', 2);
  row(180, 45, 33, 'aqua');
  row(196, 47, 37, 'pool');
  // Twin lanterns are a clue seen even in the far position.
  polygon(
    [
      [187, 34],
      [190, 10],
      [201, 10],
      [204, 35],
    ],
    'night'
  );
  polygon(
    [
      [189, 33],
      [191, 11],
      [199, 11],
      [202, 33],
    ],
    'clay'
  );
  polygon(
    [
      [189, 33],
      [191, 11],
      [196, 11],
      [197, 33],
    ],
    'chalk'
  );
  r(190, 23, 11, 4, 'red');
  r(190, 24, 7, 2, 'pink');
  r(194, 29, 3, 6, 'earth');
  r(193, 16, 2, 4, 'deep');
  r(189, 5, 13, 8, 'deep');
  r(191, 6, 9, 5, 'gold');
  r(192, 7, 6, 3, 'paper');
  r(195, 6, 1, 5, 'saffron');
  row(187, 12, 17, 'night');
  row(188, 13, 16, 'peach');
  polygon(
    [
      [187, 6],
      [195, 0],
      [203, 6],
    ],
    'red'
  );
  line(187, 6, 195, 0, 'warm');
  record('Village lighthouse', 185, 0, 22, 36);
  // The next landing is so far away it has no readable clock.
  r(224, 24, 12, 9, 'clay');
  r(225, 24, 7, 9, 'chalk');
  r(228, 26, 2, 4, 'night');
  row(222, 23, 16, 'burnt');
  dot(232, 33, 'paper');
}
function ferry(g, x, y, u) {
  const { r, row, polygon, line, oval, record, dot } = g;
  const box = (a, b, w, h, c) =>
    r(
      x + Math.round(a * u),
      y + Math.round(b * u),
      Math.max(1, Math.round(w * u)),
      Math.max(1, Math.round(h * u)),
      c
    );
  const shape = (points, c) =>
    polygon(
      points.map(([a, b]) => [x + Math.round(a * u), y + Math.round(b * u)]),
      c
    );
  oval(x + Math.round(29 * u), y + 1, Math.floor(31 * u), 2, 'bank');
  shape(
    [
      [0, -12],
      [64, -12],
      [55, 0],
      [7, 0],
    ],
    'ink'
  );
  shape(
    [
      [2, -11],
      [61, -11],
      [55, -6],
      [6, -6],
    ],
    'burnt'
  );
  shape(
    [
      [6, -6],
      [56, -6],
      [54, -2],
      [8, -2],
    ],
    'red'
  );
  box(5, -20, 44, 8, 'chalk');
  box(5, -12, 55, 2, 'gold');
  for (let i = 9; i < 44; i += 8) {
    box(i, -19, 5, 6, 'night');
    box(i, -19, 3, 4, 'lake');
    box(i, -19, 2, 1, 'aqua');
  }
  box(4, -21, 47, 1, 'ink');
  shape(
    [
      [1, -21],
      [7, -27],
      [46, -27],
      [52, -21],
    ],
    'pine'
  );
  box(7, -27, 39, 2, 'pear');
  box(7, -25, 32, 2, 'leaf');
  box(27, -33, 7, 6, 'night');
  box(28, -33, 3, 6, 'warm');
  box(26, -34, 9, 2, 'deep');
  for (let j = 0; j < 4; j++) {
    const a = Math.round(x + u * (27 - j * 6)),
      b = Math.round(y + u * (-37 - j * 2));
    oval(a, b, Math.max(1, Math.floor(u * (2 + j))), Math.max(1, Math.floor(2 * u)), 'cloud');
    dot(a, b - 1, 'chalk');
  }
  if (u === 1) {
    for (const a of [11, 38]) {
      oval(x + a, y - 10, 4, 4, 'ink');
      oval(x + a, y - 10, 3, 3, 'chalk');
      oval(x + a, y - 10, 1, 1, 'deep');
    }
    line(x + 55, y - 13, x + 55, y - 29, 'night');
    row(x + 50, y - 27, 6, 'red');
    row(x + 50, y - 26, 6, 'paper');
  }
  for (let i = 0; i < 3; i++)
    row(x - 2 - i * 3, y + 1 + i * 2, Math.floor(22 * u) + i * 2, i === 1 ? 'blue' : 'spray');
  record(
    'Green roof of the ferry',
    x,
    y - Math.round(35 * u),
    Math.round(64 * u),
    Math.round(36 * u)
  );
}
function time(g, pos) {
  const { r, oval, row, line, dot, record } = g;
  morning(g);
  for (let i = 0; i < 5; i++) {
    const x = i * 18;
    r(x, 64, 7, 20, 'night');
    r(x, 65, 3, 17, 'burnt');
    r(x, 69, 1, 12, 'peach');
    row(x - 2, 83, 10, 'blue');
    row(x + 4, 85, 5, 'pool');
  }
  r(0, 59, 84, 9, 'ink');
  r(0, 60, 83, 6, 'burnt');
  r(0, 60, 83, 2, 'sand');
  for (let x = 0; x < 84; x += 7) {
    row(x, 64, 4, 'earth');
    dot(x, 60, 'ink');
  }
  if (pos === 0) ferry(g, 79, 63, 1);
  if (pos === 1) ferry(g, 97, 62, 1);
  if (pos === 2) ferry(g, 204, 52, 0.53);
  if (pos < 2) r(120, 78, 2, 3, 'pool');
  const a = 41,
    b = 32;
  r(36, 32, 10, 28, 'night');
  r(37, 36, 4, 22, 'earth');
  for (const [n, c] of [
    [26, 'night'],
    [24, 'warm'],
    [23, 'gold'],
    [22, 'deep'],
    [20, 'sand'],
    [19, 'paper'],
  ])
    oval(a, b, n, n, c);
  const hand = (theta, len, w, c) =>
    line(a, b, Math.round(a + len * Math.sin(theta)), Math.round(b - len * Math.cos(theta)), c, w);
  for (let j = 0; j < 12; j++) {
    const k = (j * Math.PI) / 6;
    const x = Math.round(a + 17 * Math.sin(k)),
      y = Math.round(b - 17 * Math.cos(k));
    if (j % 3 === 0) r(x - 1, y - 1, 3, 3, 'deep');
    else dot(x, y, 'burnt');
  }
  hand(([5.5, 6, 6.25][pos] * Math.PI) / 6, 10, 3, 'deep');
  hand([Math.PI, 0, Math.PI / 2][pos], 15, 2, 'red');
  oval(a, b, 2, 2, 'earth');
  dot(a, b, 'gold');
  record('Clock over the ticket window', 15, 6, 53, 53);
}
function baskets(g, pos) {
  const { r, oval, row, line, dot, record, strata } = g;
  morning(g);
  r(0, 47, 240, 41, 'night');
  r(0, 48, 240, 36, 'burnt');
  strata(0, 50, 239, 34, 'clay', 'earth', 101);
  for (let i = 49; i < 83; i += 10) {
    row(0, i, 240, 'deep');
    row(0, i + 1, 240, 'peach');
  }
  for (const x of [68, 169]) {
    oval(x, 76, 45, 6, 'deep');
    oval(x, 67, 34, 10, 'earth');
    for (let j = 0; j < 31; j++) {
      const w = 39 - Math.floor(j / 5);
      row(x - w, 39 + j, w * 2 + 1, 'night');
      row(x - w + 1, 39 + j, w * 2 - 2, j % 5 === 0 ? 'earth' : 'peach');
      for (let k = -30; k <= 29; k += 9)
        row(x + k + (Math.floor(j / 5) % 2) * 4, 39 + j, 3, j % 5 ? 'burnt' : 'sand');
    }
    for (let i = 0; i < 2; i++) {
      const off = i ? 0 : -2;
      // Wide bent cane with a steel-blue shadow.
      for (let j = -28; j < 29; j++) {
        const top = 36 - Math.floor(20 * Math.sqrt(1 - (j / 28) ** 2));
        r(x + j, top + off, 2, 6, i ? 'burnt' : 'night');
        if (i) row(x + j, top, 1, 'sand');
      }
    }
    if (pos >= 1) {
      if (x === 169) {
        oval(x, 23, 7, 6, 'night');
        oval(x, 22, 5, 5, 'gold');
        for (let k = -3; k <= 3; k += 3) line(x + k - 2, 24, x + k + 1, 19, 'burnt');
        line(x - 2, 26, x - 5, 31, 'ink', 2);
        line(x, 25, x + 2, 31, 'clay', 2);
        record('Knot beneath the handle', x - 7, 17, 15, 16);
      } else row(x - 8, 21, 16, 'earth');
    } else {
      r(x - 17, 17, 34, 11, 'pine');
      row(x - 17, 17, 33, 'spray');
      row(x - 17, 26, 34, 'blue');
      for (let k = -12; k <= 13; k += 6) dot(x + k, 22, 'chalk');
    }
    oval(x, 39, 41, 9, 'deep');
    oval(x, 38, 40, 8, 'bank');
    oval(x, 37, 39, 7, 'pool');
    r(x - 39, 37, 78, 8, 'lake');
    row(x - 38, 43, 76, 'aqua');
    r(x - 15, 35, 31, 21, 'bank');
    r(x - 14, 35, 28, 19, 'pool');
    row(x - 13, 53, 26, 'spray');
    r(x - 3, 39, 6, 11, 'paper');
    r(x - 4, 42, 8, 2, 'chalk');
    row(x - 6, 49, 12, 'spray');
    g.polygon(
      [
        [x - 6, 39],
        [x, 35],
        [x + 6, 39],
      ],
      'white'
    );
    dot(x, 40, 'bank');
    record('Lighthouse stitched on the cover', x - 16, 33, 32, 23);
  }
  const a = [120, 68, 169][pos];
  g.polygon(
    [
      [a - 6, 86],
      [a, 80],
      [a + 6, 86],
    ],
    'ink'
  );
  g.polygon(
    [
      [a - 4, 86],
      [a, 82],
      [a + 4, 86],
    ],
    'chalk'
  );
}
export function paintSixBells(plot, part, pos, take) {
  const g = chisels(studio(plot, 'coast', take));
  if (part) baskets(g, pos);
  else time(g, pos);
}
