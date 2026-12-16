// Two tides at the harbour. The station and the light keep their relative
// positions no matter which side of the quay we are looking from.
import { worktop } from './desk.js';
function sunlit(g, i, mood) {
  const { r, row, oval, rnd, line, dot, polygon, record } = g;
  const day = mood !== 'night',
    pink = mood === 'eve',
    grey = mood === 'storm',
    sx = [43, 154, 69, 127, 171, 17, 102][i % 7],
    sy = pink ? 16 : 9;
  // A seed per picture, stable across pages and choice changes.
  for (let j = 0; j < i * 13; j++) rnd(10);
  const bands = (height, runs) => {
    let top = 0;
    for (const [portion, tone] of runs) {
      const next = Math.round(height * portion);
      r(0, top, 192, next - top, tone);
      if (top) for (let k = 0; k < 18; k++) row(rnd(192), top - rnd(3) - 1, 2 + rnd(7), tone);
      top = next;
    }
  };
  bands(
    23,
    !day
      ? [
          [0.31, 'ink'],
          [0.61, 'steep'],
          [0.85, 'bank'],
          [1, 'lake'],
        ]
      : grey
        ? [
            [0.26, 'steep'],
            [0.54, 'lake'],
            [0.78, 'smoke'],
            [1, 'spray'],
          ]
        : pink
          ? [
              [0.27, 'rock'],
              [0.56, 'far'],
              [0.79, 'haze'],
              [1, 'chalk'],
            ]
          : [
              [0.43, 'sky'],
              [0.7, 'mid'],
              [0.87, 'spray'],
              [1, 'low'],
            ]
  );
  if (!grey) {
    oval(sx, sy, 8, 8, day ? 'chalk' : 'lake');
    oval(sx, sy, 6, 6, day ? 'paper' : 'spray');
    oval(sx - 1, sy, 4, 5, day ? 'white' : 'frost');
    if (!day) {
      for (let j = 0; j < 36; j++) dot(rnd(192), rnd(16), rnd(3) ? 'aqua' : 'frost');
      oval(sx + 2, sy - 2, 5, 5, 'steep');
    }
    record(day ? 'Sun at the harbour' : 'Moon over the channel', sx - 7, sy - 7, 15, 15);
  }
  for (let j = 0; j < (grey ? 9 : 4); j++) {
    const x = rnd(186),
      y = 4 + rnd(10),
      w = 8 + rnd(11),
      tone = !day ? 'bank' : grey ? 'mid' : pink ? 'haze' : 'cloud';
    if (!grey && Math.abs(sx - x) < 15) continue;
    oval(x, y, w, 2, tone);
    oval(x + 2, y - 2, 5, 3, tone);
    row(x - w - 4, y + 2, w + 14, day ? 'chalk' : 'lake');
    row(x + w - 3, y + 4, 7, tone);
  }
  for (let k = 0; k < 2; k++) {
    const x = k ? 145 : 0,
      left = (i % 3) * 4;
    polygon(
      [
        [x - 9, 23],
        [x + 8, 13],
        [x + 15, 13],
        [x + 21 + left, 17],
        [x + 29 + left, 16],
        [x + 55, 23],
      ],
      day ? (grey ? 'steep' : 'far') : 'bank'
    );
    line(x + 4, 17, x + 10, 13, day ? 'sand' : 'lake');
  }
  g.water(22, 64, day ? (grey ? 'lake' : 'pool') : 'bank', day && !grey ? sx : 0, 8);
  for (let j = 0; j < 135; j++) {
    const y = 22 + rnd(40);
    row(
      rnd(190),
      y,
      2 + rnd(2 + Math.floor((y - 22) / 3)),
      day
        ? ['lake', 'blue', 'aqua', 'pool', 'paper'][rnd(5)]
        : ['steep', 'lake', 'pool', 'bank'][rnd(4)]
    );
  }
  if (!day)
    for (let j = 0; j < 30; j++)
      row(sx - 9 + rnd(18), 23 + rnd(28), 2 + rnd(8), rnd(2) ? 'blue' : 'spray');
  if (grey)
    for (let j = 0; j < 30; j++) {
      const x = rnd(190),
        y = rnd(26);
      line(x, y, x - 1, y + 2, 'spray');
    }
}
function rock(g, x, y, w, top = 'smoke') {
  const { polygon, row, line } = g;
  polygon(
    [
      [x - w - 3, y],
      [x - w, y - 3],
      [x - w + 4, y - 4],
      [x - 4, y - 10],
      [x + 1, y - 11],
      [x + 6, y - 6],
      [x + w - 3, y - 7],
      [x + w, y - 1],
      [x + w + 5, y + 2],
      [x - w, y + 2],
    ],
    'ink'
  );
  polygon(
    [
      [x - w, y],
      [x - w + 4, y - 3],
      [x - 3, y - 10],
      [x + 1, y - 10],
      [x + 6, y - 5],
      [x + w - 3, y - 6],
      [x + w, y + 1],
    ],
    'steep'
  );
  line(x - w + 3, y - 3, x - 3, y - 10, top);
  row(x - 2, y - 10, 4, top);
  line(x - 5, y - 7, x - 7, y - 3, 'rock');
  line(x + 2, y - 8, x + 1, y - 4, 'bank');
  row(x - w - 3, y + 1, w + 1, 'spray');
  row(x + w - 4, y + 2, 10, 'aqua');
  row(x + 5, y + 4, 5, 'blue');
}
function tower(g, x, y, on = false) {
  const { polygon, line, row, r, oval, dot, record } = g;
  record('The outer light', x - 9, y - 25, 19, 26);
  if (on) {
    polygon(
      [
        [x, y - 20],
        [x > 96 ? x - 60 : x + 60, y - 25],
        [x > 96 ? x - 60 : x + 60, y - 18],
      ],
      'lake'
    );
    line(x, y - 20, x > 96 ? x - 53 : x + 53, y - 21, 'aqua');
  }
  polygon(
    [
      [x - 4, y - 16],
      [x + 3, y - 16],
      [x + 6, y + 1],
      [x - 7, y + 1],
    ],
    'ink'
  );
  polygon(
    [
      [x - 3, y - 15],
      [x + 2, y - 15],
      [x + 5, y],
      [x - 5, y],
    ],
    'sand'
  );
  r(x - 3, y - 15, 3, 15, 'paper');
  r(x + 2, y - 13, 2, 12, 'clay');
  r(x - 4, y - 10, 8, 4, 'red');
  r(x - 4, y - 10, 4, 4, 'pink');
  r(x - 1, y - 4, 3, 4, 'deep');
  r(x - 6, y - 17, 13, 3, 'ink');
  row(x - 6, y - 17, 13, 'peach');
  r(x - 4, y - 22, 9, 5, 'night');
  r(x - 3, y - 21, 7, 4, on ? 'gold' : 'pool');
  r(x - 2, y - 21, 3, 4, on ? 'white' : 'aqua');
  polygon(
    [
      [x - 6, y - 21],
      [x, y - 26],
      [x + 6, y - 21],
    ],
    'deep'
  );
  line(x - 4, y - 23, x, y - 25, 'flame');
  if (on) {
    oval(x, y - 19, 2, 2, 'paper');
    dot(x, y - 20, 'white');
  }
}
function port(g, i, night) {
  const { r, row, rnd, oval, dot, record } = g;
  const x = i % 2 ? 140 : 0;
  record('Stores along the quay', x, 6, 52, 21);
  for (let a = x; a < x + 49; a += 9) {
    const h = 4 + rnd(10);
    if (rnd(2)) oval(a + 4, 24 - h, 5, 4, night ? 'bank' : 'burnt');
    r(a, 23 - h, 10, h + 1, night ? 'steep' : 'clay');
    r(a, 23 - h, 7, h + 1, night ? 'rock' : 'sand');
    row(a - 1, 22 - h, 11, night ? 'peach' : 'paper');
    for (let j = 0; j < 2; j++) {
      r(a + 1 + j * 3, 24 - h, 2, 3, 'bank');
      dot(a + 2 + j * 3, 24 - h, night ? 'gold' : 'lake');
    }
    r(a + 2, 21, 3, 3, 'deep');
  }
  r(x, 23, 56, 3, 'deep');
  row(x, 23, 56, 'peach');
  for (let k = 0; k < 10; k++) {
    r(x + 2 + 5 * k, 23, 2, 5, 'bank');
    row(x + rnd(50), 27 + rnd(3), 3 + rnd(3), night ? 'gold' : 'sand');
  }
}
function dhow(g, x, y, w, color = 'red', lit = 'chalk', sail = true) {
  const { r, polygon, row, line, dot, tether, record } = g;
  record('A local sailboat', x - w - 2, y - w - 6, w * 2 + 4, w + 11);
  if (sail) {
    const t = y - w - 4;
    r(x - 1, t, 2, y - t, 'deep');
    r(x - 1, t, 1, y - t, 'peach');
    tether(x - w + 2, y - 3, x - 1, t + 1, 2, 'burnt');
    polygon(
      [
        [x + 1, t],
        [x + w - 3, y - 4],
        [x + 1, y - 6],
      ],
      lit
    );
    polygon(
      [
        [x - 3, t + 3],
        [x - 4, y - 6],
        [x - w + 4, y - 5],
      ],
      'sand'
    );
    polygon(
      [
        [x + 1, t + 5],
        [x + 4, t + 6],
        [x + w - 4, y - 4],
        [x + 2, y - 6],
      ],
      'sand'
    );
    line(x - 1, t - 1, x + w - 2, y - 4, 'deep');
    line(x + 2, t + 3, x + w - 5, y - 6, 'paper');
    line(x + 1, y - 6, x + w - 4, y - 4, 'clay');
    r(x - 2, t - 2, 7, 2, color);
    dot(x + 4, t - 1, 'gold');
  }
  polygon(
    [
      [x - w, y - 5],
      [x + w, y - 5],
      [x + w - 5, y + 2],
      [x - w + 5, y + 2],
    ],
    'ink'
  );
  row(x - w + 1, y - 5, 2 * w - 1, 'gold');
  row(x - w + 3, y - 3, 2 * w - 5, color);
  row(x - w + 5, y - 2, w, 'peach');
  r(x - w + 5, y, 2 * w - 9, 1, 'deep');
  row(x - w, y + 2, w + 3, 'spray');
  row(x + 3, y + 2, w, 'aqua');
  row(x - 6, y + 4, 9, 'lake');
  dot(x + w - 6, y - 1, 'paper');
}
function bench(g, i, tone = 'burnt') {
  const { r, row, record, strata, dot } = g;
  record('Cedar counter on the quay', 0, 38, 192, 26);
  r(0, 38, 192, 26, 'deep');
  for (let j = 0; j < 3; j++) {
    const y = 39 + 8 * j;
    r(0, y, 192, 7, tone);
    row(0, y, 192, 'peach');
    strata(0, y + 2, 192, 4, 'clay', 'earth', 28);
    for (let x = (i * 17 + 43 * j) % 93; x < 192; x += 92) {
      r(x, y, 2, 7, 'deep');
      dot(x - 3, y + 3, 'ink');
      dot(x - 3, y + 2, 'sand');
    }
  }
  row(0, 38, 192, 'chalk');
  if (i % 3)
    g.textile(
      17,
      41,
      155,
      18,
      i % 2 ? 'bank' : 'berry',
      i % 2 ? 'lake' : 'red',
      i % 2 ? 'aqua' : 'sand'
    );
}
function view(g, i, mood, kind) {
  const { r, row, line, dot } = g;
  sunlit(g, i, mood);
  const near = i % 2 ? 25 : 166;
  if (kind !== 'isles' && kind !== 'light') port(g, i, mood === 'night');
  if (kind !== 'light') {
    rock(g, near, 31, 18, mood === 'night' ? 'pool' : 'sand');
    if (kind !== 'isles' || i === 16) tower(g, near, 27, mood === 'night' || mood === 'storm');
  }
  if (kind !== 'light' && i !== 1) dhow(g, i % 2 ? 114 : 75, 26, 10, 'berry', 'paper');
  if (kind === 'ocean' || kind === 'isles') {
    for (let j = 0; j < 7; j++) {
      const x = j * 30 + ((i * 13) % 13),
        y = 45 + (j % 3) * 7;
      row(x, y, 12, 'blue');
      row(x + 1, y, 7, 'aqua');
      dot(x + 8, y, 'paper');
    }
  }
  if (kind === 'room') {
    for (const [x, w] of [
      [0, 9],
      [180, 12],
    ]) {
      r(x, 0, w, 41, 'deep');
      r(x + 2, 0, 4, 37, 'burnt');
      r(x + 1, 0, 1, 37, 'sand');
    }
    g.rope(4, -3, 186, -2, 11);
    for (const x of [32, 63, 94, 125, 156]) {
      const y = Math.round(4 + 5 * Math.sin((x / 192) * Math.PI));
      line(x, y, x + 3, y + 4, 'red', 2);
      r(x + 3, y + 2, 2, 3, 'chalk');
    }
  }
  if (['desk', 'room', 'light'].includes(kind)) bench(g, i);
}
function crate(g, x, y, w = 48, h = 27) {
  const { r, row, board, line, dot, record, oval } = g;
  record('Staved crate', x, y - h, w, h);
  oval(x + w / 2, y, w / 2, 3, 'night');
  board(x, y - h, w, h, 'burnt');
  for (let z = x + 3; z < x + w - 5; z += 7) {
    r(z, y - h + 2, 6, h - 4, 'clay');
    r(z, y - h + 2, 1, h - 5, 'peach');
    dot(z + 2, y - h + 4, 'earth');
  }
  for (const j of [2, 5, w - 8, w - 5]) r(x + j, y - h, 3, h, 'deep');
  line(x + 6, y - 4, x + w - 7, y - h + 2, 'night', 3);
  line(x + 7, y - 5, x + w - 7, y - h + 2, 'sand', 2);
  for (const j of [y - 3, y - h + 2]) {
    row(x, j, w, 'earth');
    row(x + 1, j - 1, w - 2, 'peach');
    dot(x + 4, j, 'paper');
    dot(x + w - 4, j, 'paper');
  }
}
function coil(g, x, y, w = 18) {
  const { oval, tether, dot, record } = g;
  record('Coil of hemp', x - w, y - 10, 2 * w + 2, 18);
  for (let j = 0; j < 3; j++) {
    const b = y - j * 3;
    oval(x, b, w, 6, 'night');
    oval(x, b - 1, w - 1, 5, 'peach');
    oval(x, b - 1, w - 4, 3, 'earth');
    oval(x, b - 2, w - 5, 2, 'deep');
    tether(x - w + 1, b - 1, x + w - 1, b - 1, 4, 'chalk', (z, t) => {
      if (z % 4 === 0) dot(z, t, 'burnt');
    });
  }
}
function ticket(g, x, y, c = 'berry') {
  g.paper(x, y, 29, 17);
  g.r(x, y, 4, 16, c);
  g.r(x + 4, y, 1, 14, 'gold');
  g.medallion(x + 22, y + 11, 4, c);
}
function seabird(g, x, y, w = 1) {
  const { line } = g;
  for (const k of [-1, 1]) {
    line(x, y, x + 3 * w * k, y - 3 * w, 'ink', w);
    line(x + 3 * w * k, y - 3 * w, x + 6 * w * k, y - 2 * w, 'night', w);
  }
}
function post(g, x, y, h = 29) {
  const { r, oval, row } = g;
  oval(x, y, 10, 3, 'night');
  r(x - 6, y - h, 13, h, 'ink');
  r(x - 5, y - h, 9, h - 1, 'burnt');
  r(x - 4, y - h, 3, h - 3, 'peach');
  oval(x, y - h, 6, 2, 'night');
  oval(x, y - h, 5, 1, 'sand');
  for (let z = y - h + 5; z < y - h + 13; z += 3) {
    row(x - 6, z, 13, 'deep');
    row(x - 6, z - 1, 12, 'sand');
  }
}
function pairOfOars(g, x, y, n) {
  const { line, r, polygon, record } = g;
  for (let j = 0; j < 2; j++) {
    const a = x + 19 * j,
      b = y + 5 * j,
      t = b - 38 + j * 7,
      u = a + n - j * 18;
    record('Painted oar', a - 4, t - 6, u - a + 20, b - t + 10);
    line(a, b, u, t, 'night', 5);
    line(a + 1, b + 1, u + 1, t + 1, 'peach', 3);
    line(a + 2, b + 1, u + 2, t + 1, 'chalk');
    polygon(
      [
        [u - 8, t + 4],
        [u + 5, t - 8],
        [u + 18, t - 9],
        [u + 22, t - 1],
        [u + 4, t + 7],
        [u - 5, t + 8],
      ],
      'deep'
    );
    polygon(
      [
        [u - 4, t + 3],
        [u + 6, t - 6],
        [u + 16, t - 7],
        [u + 19, t - 1],
        [u + 3, t + 5],
        [u - 4, t + 6],
      ],
      j ? 'pool' : 'burnt'
    );
    line(u - 2, t + 4, u + 15, t - 4, 'sand', 2);
    r(a - 2, b - 1, 9, 5, 'earth');
    r(a, b, 5, 2, 'sand');
  }
}
function gull(g, x, y) {
  const { line, polygon, oval, r, row, record } = g;
  record('Gull on the corner of the crate', x - 34, y - 24, 52, 28);
  for (const k of [-7, 2]) {
    r(x + k, y - 6, 2, 8, 'warm');
    row(x + k, y + 2, 6, 'gold');
  }
  polygon(
    [
      [x - 34, y - 14],
      [x - 3, y - 15],
      [x + 7, y - 19],
      [x + 6, y - 6],
      [x - 5, y - 2],
      [x - 14, y - 4],
    ],
    'ink'
  );
  oval(x - 5, y - 11, 12, 7, 'night');
  oval(x - 5, y - 11, 11, 6, 'paper');
  polygon(
    [
      [x - 31, y - 14],
      [x - 9, y - 12],
      [x - 18, y - 8],
    ],
    'night'
  );
  line(x - 28, y - 13, x - 19, y - 11, 'frost');
  polygon(
    [
      [x - 24, y - 12],
      [x - 5, y - 16],
      [x + 1, y - 11],
      [x - 11, y - 7],
    ],
    'smoke'
  );
  line(x - 22, y - 12, x - 7, y - 15, 'white');
  oval(x + 3, y - 18, 6, 6, 'night');
  oval(x + 3, y - 17, 5, 6, 'paper');
  r(x + 1, y - 15, 6, 7, 'paper');
  polygon(
    [
      [x + 8, y - 19],
      [x + 18, y - 16],
      [x + 8, y - 15],
    ],
    'gold'
  );
  row(x + 8, y - 16, 9, 'saffron');
}
function circle(g, x, y, w, c) {
  const { oval, r, dot } = g;
  oval(x, y, w, 6, 'ink');
  oval(x, y - 1, w - 1, 5, 'earth');
  oval(x, y - 1, w - 3, 4, c);
  r(x - 6, y - 5, 14, 2, 'chalk');
  dot(x - 9, y - 3, 'white');
}
function bream(g, x, y) {
  const { oval, polygon, r, row, line, record } = g;
  record('One sea bream', x - 37, y - 12, 67, 26);
  polygon(
    [
      [x - 18, y - 5],
      [x - 36, y - 10],
      [x - 32, y],
      [x - 37, y + 10],
      [x - 16, y + 5],
    ],
    'bank'
  );
  polygon(
    [
      [x - 17, y - 4],
      [x - 33, y - 8],
      [x - 29, y],
      [x - 33, y + 7],
      [x - 18, y + 4],
    ],
    'pool'
  );
  polygon(
    [
      [x - 18, y - 7],
      [x - 10, y - 15],
      [x + 9, y - 6],
    ],
    'lake'
  );
  oval(x, y, 26, 10, 'ink');
  oval(x, y, 25, 9, 'pool');
  oval(x, y + 1, 23, 7, 'aqua');
  oval(x, y + 5, 17, 3, 'spray');
  for (let j = -17; j < 7; j += 4) line(x + j, y - 5, x + j + 4, y + 1, 'blue');
  row(x - 5, y + 2, 8, 'paper');
  r(x + 8, y - 5, 2, 10, 'blue');
  r(x + 11, y - 5, 1, 9, 'spray');
}
function hat(g, x, y) {
  const { oval, row, line, r, record } = g;
  record('A straw hat with a blue band', x - 37, y - 20, 74, 28);
  oval(x, y + 1, 36, 8, 'bank');
  oval(x, y - 1, 36, 8, 'warm');
  oval(x, y - 2, 35, 7, 'gold');
  oval(x, y - 3, 29, 6, 'sand');
  oval(x, y - 11, 18, 9, 'earth');
  r(x - 19, y - 11, 38, 10, 'earth');
  oval(x - 1, y - 11, 17, 8, 'gold');
  r(x - 18, y - 10, 35, 9, 'sand');
  r(x + 9, y - 16, 6, 14, 'peach');
  row(x - 13, y - 16, 22, 'chalk');
  for (let j = 0; j < 4; j++)
    for (let a = 0; a < 6; a++) row(x - 14 + a * 4 + (j % 2), y - 13 + 2 * j, 2, 'peach');
  r(x - 19, y - 6, 38, 6, 'bank');
  r(x - 18, y - 5, 27, 4, 'pool');
  row(x - 18, y - 5, 21, 'aqua');
  line(x - 14, y - 1, x - 25, y + 3, 'bank', 3);
  r(x - 12, y - 6, 5, 5, 'gold');
  r(x - 11, y - 5, 3, 3, 'earth');
}
function barrel(g, x, y, w, h, c) {
  const { record, r, oval, row } = g;
  const z = y - h;
  record('Barrel with a returned deposit', x - w, z - 4, 2 * w, h + 8);
  oval(x, y, w - 1, 4, 'ink');
  r(x - w + 1, z, w * 2 - 2, h, 'ink');
  for (let i = 0; i < w * 2 - 4; i++) {
    const spread = Math.round(Math.sin((i / (2 * w - 3)) * Math.PI) * 3);
    r(
      x - w + 2 + i,
      z,
      1,
      h + spread - 1,
      i % 6 === 0 ? 'earth' : i > 1.1 * w ? 'burnt' : i % 6 === 1 ? 'sand' : 'clay'
    );
  }
  for (const t of [z + 4, y - 6]) {
    r(x - w, t, 2 * w, 5, 'ink');
    r(x - w + 1, t, 2 * w - 2, 3, c);
    row(x - w + 1, t, 2 * w - 7, 'aqua');
    r(x - 7, t + 1, 2, 2, 'gold');
  }
  oval(x, z, w - 1, 4, 'night');
  oval(x, z - 1, w - 2, 3, 'sand');
  oval(x, z - 1, w - 5, 2, 'deep');
}
function paw(g, x, y) {
  const { oval } = g;
  oval(x, y, 4, 3, 'deep');
  for (const k of [-5, -2, 2, 5]) oval(x + k, y + (Math.abs(k) > 2 ? -3 : -6), 1, 2, 'earth');
}
function ribbon(g, x, y, c, light) {
  const { polygon, r, line } = g;
  r(x - 2, y - 18, 3, 18, 'deep');
  r(x - 2, y - 18, 1, 17, 'peach');
  polygon(
    [
      [x, y - 17],
      [x + 13, y - 17],
      [x + 8, y - 13],
      [x + 13, y - 10],
      [x, y - 10],
    ],
    c
  );
  line(x, y - 16, x + 9, y - 16, light);
}
const waterline = (g, x, y) => {
  for (let i = 0; i < 7; i++) {
    const xx = x + g.rnd(55),
      yy = y + g.rnd(5);
    g.row(xx, yy, 5 + g.rnd(5), 'blue');
    g.row(xx + 2, yy, 3, 'spray');
  }
};
export const plates = {
  borrowedNet: [
    'day',
    'desk',
    'A red repair in the neighbour’s net',
    (g) => {
      const { rope, line, r, row, dot, tether } = g;
      post(g, 43, 54, 38);
      post(g, 146, 53, 38);
      for (let k = 0; k < 12; k++) {
        const x = 42 + 9 * k;
        for (let j = 0; j < 4; j++) {
          const at = (y) => {
            const a = (y - 42) / 108;
            return 18 + Math.round(4 * a * (1 - a) * 8) + j * 6;
          };
          const c = k >= 5 && k <= 7 && j >= 1 ? 'red' : 'chalk';
          line(x, at(x), x + 4, at(x + 4) + 3, 'night', 2);
          line(x + 4, at(x + 4) + 3, x + 9, at(x + 9), 'night', 2);
          line(x, at(x), x + 4, at(x + 4) + 3, c);
          line(x + 4, at(x + 4) + 3, x + 9, at(x + 9), c);
          if (j < 3) line(x + 4, at(x + 4) + 3, x + 4, at(x + 4) + 9, c);
        }
      }
      rope(43, 15, 146, 15, 9);
      for (let j = 0; j < 7; j++) {
        const a = (j + 1) / 8,
          x = Math.round(43 + 103 * a),
          y = 14 + Math.round(36 * a * (1 - a));
        r(x - 2, y - 1, 6, 5, 'night');
        r(x - 1, y, 4, 3, 'flame');
        row(x - 1, y, 3, 'paper');
        dot(x + 2, y + 2, 'chalk');
      }
      coil(g, 25, 54, 14);
      line(111, 47, 155, 51, 'night', 4);
      line(111, 46, 155, 50, 'pink', 2);
      tether(138, 49, 164, 40, 5, 'red');
    },
  ],
  boatNames: [
    'eve',
    'ocean',
    'Two name boards on one boat',
    (g) => {
      const { r, row } = g;
      dhow(g, 94, 48, 36, 'berry', 'paper');
      for (const x of [26, 56, 134, 166]) {
        r(x, 48, 6, 16, 'ink');
        r(x + 1, 49, 3, 15, 'clay');
        r(x + 1, 58, 1, 6, 'peach');
      }
      g.board(15, 39, 55, 17, 'lake', 'aqua');
      g.board(124, 39, 56, 17, 'berry', 'flame');
      for (const x of [20, 129]) {
        r(x, 44, 6, 7, 'gold');
        row(x + 11, 45, x === 20 ? 29 : 22, 'paper');
        row(x + 16, 49, x === 20 ? 15 : 25, 'sand');
      }
      waterline(g, 75, 51);
    },
  ],
  crateSalt: [
    'storm',
    'room',
    'A crate between a door and a wet quay',
    (g) => {
      crate(g, 60, 55, 72, 34);
      g.paper(105, 27, 20, 15);
      g.medallion(112, 39, 4);
      for (let j = 0; j < 3; j++) {
        const x = 76 + j * 10;
        g.line(x, 19, x - 3, 13, 'paper');
        g.line(x - 3, 13, x + 1, 9, 'paper');
      }
      barrel(g, 40, 52, 13, 23, 'lake');
      g.roll(144, 47, 36, 'pool', 'bank', 'aqua');
    },
  ],
  tideTable: [
    'day',
    'ocean',
    'A tide post and the wrong day on the table',
    (g) => {
      const { r, row } = g;
      post(g, 126, 53, 47);
      r(121, 7, 11, 43, 'paper');
      for (let j = 0; j < 9; j++) r(121, 9 + 5 * j, j % 2 ? 5 : 9, 2, j % 2 ? 'bank' : 'red');
      for (let y = 37; y < 55; y++)
        row(112, y, 24 + g.rnd(11), ['blue', 'pool', 'lake', 'aqua'][g.rnd(4)]);
      row(113, 37, 25, 'spray');
      waterline(g, 102, 48);
      post(g, 30, 61, 32);
      post(g, 65, 61, 32);
      g.board(12, 27, 68, 31);
      g.paper(15, 29, 61, 27);
      for (let i = 0; i < 6; i++) r(22 + i * 10, 31, 1, 21, 'burnt');
      r(42, 29, 9, 25, 'red');
      row(43, 43, 6, 'paper');
      r(53, 34, 7, 9, 'pool');
      g.reed(62, 55, 22);
    },
  ],
  shortOar: [
    'day',
    'ocean',
    'A pair of oars of unequal length',
    (g) => {
      dhow(g, 104, 47, 31, 'lake', 'chalk', false);
      g.r(0, 48, 192, 16, 'earth');
      g.row(0, 48, 192, 'chalk');
      g.row(0, 54, 192, 'deep');
      g.row(0, 61, 192, 'deep');
      for (let x = 3; x < 192; x += 14) g.r(x, 50, 2, 1, 'peach');
      post(g, 140, 49, 31);
      g.oval(87, 56, 71, 3, 'deep');
      pairOfOars(g, 26, 51, 97);
      coil(g, 162, 50, 15);
    },
  ],
  gull: [
    'day',
    'desk',
    'One gull, a crate and a missing piece of bread',
    (g) => {
      crate(g, 90, 56, 53, 23);
      gull(g, 123, 30);
      circle(g, 52, 49, 26, 'chalk');
      for (const [x, y] of [
        [50, 47],
        [54, 48],
        [65, 45],
        [75, 44],
        [79, 40],
        [86, 38],
      ]) {
        g.oval(x, y, 2, 1, 'warm');
        g.dot(x, y - 1, 'gold');
      }
      ticket(g, 148, 40);
    },
  ],
  sailPatch: [
    'eve',
    'room',
    'A wedge of sea blue in a russet sail',
    (g) => {
      const { polygon, line, rope, row, dot } = g;
      polygon(
        [
          [30, 56],
          [67, 9],
          [145, 35],
          [158, 58],
        ],
        'deep'
      );
      polygon(
        [
          [30, 54],
          [67, 10],
          [144, 35],
          [155, 56],
        ],
        'clay'
      );
      polygon(
        [
          [39, 50],
          [68, 12],
          [116, 28],
          [98, 53],
        ],
        'peach'
      );
      for (let j = 0; j < 4; j++) line(67 + j * 12, 13 + 4 * j, 44 + j * 27, 53, 'sand');
      const patch = [
        [91, 28],
        [130, 38],
        [111, 52],
        [78, 44],
      ];
      polygon(patch, 'bank');
      polygon(
        [
          [92, 30],
          [127, 38],
          [110, 50],
          [81, 43],
        ],
        'pool'
      );
      for (let i = 0; i < 4; i++) {
        const [x, y] = patch[i],
          [a, b] = patch[(i + 1) % 4];
        for (let j = 0; j < 6; j++) {
          const px = x + ((a - x) * j) / 6,
            py = y + ((b - y) * j) / 6;
          row(px, py, 2, 'paper');
          dot(px + 1, py + 1, 'aqua');
        }
      }
      rope(16, 47, 49, 40, 8);
      coil(g, 165, 51, 14);
    },
  ],
  earlyBoat: [
    'night',
    'room',
    'An early ticket beside last night’s supper dish',
    (g) => {
      g.lamp(43, 0, 6);
      circle(g, 103, 46, 38, 'pool');
      circle(g, 103, 45, 29, 'paper');
      g.oval(118, 42, 3, 2, 'warm');
      g.oval(119, 41, 2, 1, 'gold');
      ticket(g, 18, 35);
      ticket(g, 47, 40, 'lake');
      g.r(145, 38, 7, 14, 'clay');
      g.oval(149, 37, 5, 2, 'paper');
      g.oval(149, 37, 4, 1, 'deep');
    },
  ],
  soldFish: [
    'day',
    'desk',
    'A sea bream and two waiting pans',
    (g) => {
      const { line } = g;
      for (const [x, k] of [
        [40, -1],
        [152, 1],
      ]) {
        line(x, 43, x + k * 26, 33, 'ink', 5);
        line(x, 42, x + k * 26, 32, 'peach', 2);
        circle(g, x, 47, 21, 'steep');
      }
      g.board(64, 35, 64, 21);
      bream(g, 99, 42);
    },
  ],
  hardKnot: [
    'storm',
    'desk',
    'Nadia’s knot on a cargo box',
    (g) => {
      crate(g, 52, 53, 88, 36);
      const { r, rope, oval, row } = g;
      for (const x of [82, 100]) {
        r(x, 16, 6, 38, 'deep');
        r(x + 1, 16, 3, 37, 'sand');
        r(x + 1, 17, 1, 36, 'paper');
      }
      rope(50, 29, 142, 29, 3);
      rope(50, 34, 142, 34, 3);
      for (const x of [87, 101]) {
        oval(x, 34, 13, 9, 'night');
        oval(x, 33, 12, 8, 'peach');
        oval(x, 33, 8, 4, 'deep');
        oval(x, 32, 7, 4, 'warm');
        row(x - 7, 26, 13, 'chalk');
      }
      g.line(86, 27, 102, 41, 'night', 5);
      g.line(86, 26, 102, 40, 'sand', 4);
      g.line(86, 26, 102, 40, 'chalk');
      coil(g, 151, 51);
    },
  ],
  wrongRock: [
    'night',
    'light',
    'A lamp beside the wrong rock',
    (g) => {
      const { r, row, oval, record } = g;
      rock(g, 103, 30, 24, 'pool');
      tower(g, 102, 27, true);
      rock(g, 44, 37, 23);
      rock(g, 154, 38, 25);
      oval(156, 33, 3, 2, 'bank');
      row(154, 34, 4, 'aqua');
      record('The little light and a rock with a hole', 41, 11, 120, 28);
      g.lamp(42, 7, 5);
      r(39, 24, 7, 4, 'night');
      row(37, 26, 11, 'sand');
      g.paper(44, 42, 101, 15);
      g.oval(66, 50, 6, 4, 'rock');
      g.oval(121, 50, 7, 4, 'rock');
      g.oval(121, 50, 2, 2, 'paper');
      g.reed(103, 57, 25);
    },
  ],
  wetMail: [
    'storm',
    'room',
    'Salt water has taken half the addresses',
    (g) => {
      const { oval, row, rnd } = g;
      for (let i = 0; i < 13; i++)
        oval(39 + rnd(119), 48 + rnd(9), rnd(10) + 1, rnd(3) + 1, i % 3 ? 'lake' : 'aqua');
      for (const [x, y, c] of [
        [33, 31, 'red'],
        [73, 39, 'lake'],
        [106, 24, 'berry'],
      ]) {
        g.paper(x, y, 43, 22);
        g.medallion(x + 35, y + 14, 5, c);
        for (let i = 0; i < 8; i++) {
          const px = x + 5 + rnd(18),
            py = y + 4 + rnd(12);
          row(px, py, 3 + rnd(7), 'aqua');
          row(px + 2, py, 3, 'smoke');
        }
      }
      g.tether(53, 31, 123, 24, -9, 'bank', (x, y) => {
        if (x % 17 === 0) g.r(x, y - 1, 3, 5, 'sand');
      });
      g.reed(148, 49, 20);
    },
  ],
  cargoCat: [
    'day',
    'room',
    'A small paw print on Amira’s manifest',
    (g) => {
      const { r, oval, dot } = g;
      crate(g, 119, 55, 50, 27);
      g.paper(29, 17, 85, 39);
      for (let j = 0; j < 4; j++) r(33 + j * 18, 20, 1, 32, 'burnt');
      g.medallion(40, 45, 7, 'red');
      paw(g, 68, 44);
      paw(g, 89, 35);
      // The cat is curled away from us. One ear above the crate.
      oval(139, 24, 20, 9, 'night');
      oval(139, 23, 18, 8, 'peach');
      oval(149, 23, 9, 6, 'sand');
      g.polygon(
        [
          [121, 22],
          [122, 11],
          [131, 18],
          [137, 11],
          [138, 24],
        ],
        'earth'
      );
      oval(129, 22, 8, 6, 'clay');
      for (let j = 0; j < 3; j++) g.line(140 + 4 * j, 17, 142 + 4 * j, 21, 'burnt', 2);
      g.tether(147, 24, 164, 39, 6, 'deep', (x, y) => {
        r(x, y - 4, 2, 5, x % 6 < 3 ? 'burnt' : 'peach');
      });
      dot(132, 19, 'peach');
      g.reed(95, 57, 16);
    },
  ],
  returnedBarrel: [
    'day',
    'desk',
    'Two casks and one deposit token',
    (g) => {
      barrel(g, 65, 51, 23, 34, 'lake');
      barrel(g, 126, 51, 23, 34, 'bank');
      g.r(51, 31, 10, 9, 'gold');
      g.r(53, 32, 6, 6, 'red');
      g.line(112, 31, 120, 39, 'gold', 2);
      g.line(112, 39, 120, 31, 'gold', 2);
      g.paper(80, 42, 26, 16);
      g.medallion(100, 49, 9, 'saffron');
      g.medallion(90, 52, 7, 'red');
    },
  ],
  bentPlank: [
    'eve',
    'desk',
    'A long board and the gap under the straightedge',
    (g) => {
      const { r, tether, line } = g;
      post(g, 30, 56, 22);
      post(g, 162, 56, 22);
      for (let j = 0; j < 8; j++)
        tether(
          20,
          26 + j,
          173,
          26 + j,
          14,
          j === 0 ? 'deep' : j === 1 ? 'chalk' : j < 4 ? 'peach' : j === 7 ? 'night' : 'burnt'
        );
      for (const x of [25, 157]) {
        r(x, 21, 9, 13, 'deep');
        r(x + 1, 22, 7, 11, 'clay');
        r(x + 2, 22, 1, 10, 'peach');
      }
      g.board(16, 18, 161, 7, 'bank', 'blue');
      for (let i = 0; i < 32; i++) r(18 + i * 5, 19, 1, i % 4 ? 2 : 4, 'aqua');
      line(97, 26, 97, 38, 'paper');
      g.row(94, 27, 7, 'paper');
      g.row(94, 37, 7, 'paper');
      g.reed(67, 57, 27);
    },
  ],
  hatAgain: [
    'eve',
    'ocean',
    'The water carries a hat with a familiar band',
    (g) => {
      for (const k of [29, 44, 57]) waterline(g, k, k);
      hat(g, 100, 46);
      seabird(g, 59, 9);
      seabird(g, 149, 14);
      g.tether(81, 47, 146, 56, 6, 'bank', (x, y) => g.r(x, y, 1, 2, x % 3 ? 'pool' : 'bank'));
      waterline(g, 57, 56);
      waterline(g, 103, 51);
    },
  ],
  shutIsland: [
    'day',
    'isles',
    'A folded sail and seals on the landing rock',
    (g) => {
      const { oval, r, polygon, record, line } = g;
      rock(g, 114, 52, 41);
      rock(g, 155, 56, 22);
      record('Two resting seals', 75, 26, 63, 23);
      for (const [x, y, light, dark] of [
        [100, 40, 'smoke', 'steep'],
        [137, 45, 'pool', 'bank'],
      ]) {
        polygon(
          [
            [x - 22, y - 6],
            [x + 8, y - 5],
            [x + 7, y + 5],
            [x - 24, y - 1],
          ],
          'ink'
        );
        oval(x, y, 15, 6, 'ink');
        oval(x + 1, y - 1, 14, 5, dark);
        oval(x + 4, y - 3, 10, 3, light);
        r(x - 20, y - 4, 13, 3, dark);
        oval(x + 12, y - 5, 6, 6, 'ink');
        oval(x + 13, y - 5, 6, 5, dark);
        oval(x + 13, y - 7, 5, 3, light);
        line(x, y + 1, x + 6, y + 7, 'ink', 2);
      }
      r(0, 46, 68, 18, 'deep');
      r(0, 47, 67, 16, 'burnt');
      g.row(0, 47, 68, 'sand');
      g.row(0, 55, 67, 'earth');
      post(g, 46, 53, 33);
      ribbon(g, 48, 31, 'berry', 'gold');
      g.roll(11, 51, 35, 'red', 'deep', 'peach');
      g.roll(11, 46, 28, 'clay', 'burnt', 'chalk');
    },
  ],
  quaySeat: [
    'eve',
    'ocean',
    'Two parcels on the same seat',
    (g) => {
      const { r, row, line } = g;
      r(0, 46, 192, 18, 'earth');
      for (let x = 0; x < 192; x += 18) {
        r(x, 47, 16, 17, 'burnt');
        line(x, 47, x - 3, 62, 'clay');
        r(x + 4, 49, 2, 2, 'deep');
      }
      row(0, 46, 192, 'sand');
      for (const x of [44, 136]) {
        g.board(x, 21, 6, 36);
        g.board(x + 7, 39, 5, 20);
      }
      g.board(38, 20, 111, 9);
      g.board(38, 31, 111, 7);
      g.board(35, 39, 118, 10, 'clay');
      g.parcel(43, 29, 32, 15, 'lake');
      g.parcel(114, 30, 28, 14, 'red', 'sand');
      g.r(90, 39, 9, 6, 'bank');
      g.row(91, 39, 7, 'chalk');
      g.r(100, 39, 9, 6, 'earth');
      g.row(101, 39, 7, 'sand');
    },
  ],
  shyPilot: [
    'day',
    'desk',
    'A wind pennant that will not lift',
    (g) => {
      const { polygon, line, oval } = g;
      post(g, 80, 55, 48);
      polygon(
        [
          [81, 9],
          [96, 10],
          [97, 20],
          [91, 34],
          [89, 42],
          [81, 32],
        ],
        'deep'
      );
      polygon(
        [
          [82, 10],
          [94, 11],
          [95, 20],
          [90, 32],
          [89, 39],
          [83, 30],
        ],
        'red'
      );
      line(85, 14, 85, 29, 'flame', 2);
      line(91, 13, 89, 31, 'berry', 2);
      g.rope(39, 33, 77, 16, 10);
      coil(g, 56, 49, 19);
      oval(132, 51, 18, 3, 'night');
      g.medallion(130, 39, 13, 'lake');
      line(123, 33, 137, 45, 'chalk', 2);
      seabird(g, 119, 13);
    },
  ],
  extraName: [
    'night',
    'room',
    'Fourteen names and thirteen marks by the gangway',
    (g) => {
      const { r, row, oval } = g;
      g.paper(29, 19, 92, 38);
      g.lamp(157, 0, 10);
      for (let i = 0; i < 14; i++) {
        const x = 34 + (i % 7) * 12,
          y = 23 + 13 * Math.floor(i / 7);
        r(x, y, 9, 11, 'sand');
        r(x + 1, y + 1, 7, 8, 'paper');
        if (i < 13) {
          oval(x + 4, y + 4, 3, 3, 'lake');
          row(x + 2, y + 3, 3, 'aqua');
        } else {
          r(x, y, 9, 11, 'berry');
          r(x + 2, y + 2, 5, 7, 'paper');
        }
      }
      g.reed(110, 56, 32);
      g.medallion(136, 47, 8);
      g.jar(164, 54, 10, 23, 'pool', 'lake', 'aqua');
    },
  ],
};
export function drawCoast(plot, id, take, turn = 0, chosen = null) {
  const [mood, kind, label, draw] = plates[id];
  const g = worktop(plot, take, 'coast');
  view(g, Object.keys(plates).indexOf(id), mood, kind);
  g.record(label, 10, 6, 172, 52);
  draw(g);
  for (let i = 0; i < Math.min(turn, 8); i++) {
    g.r(64 + i * 8, 60, 6, 3, 'night');
    g.r(65 + i * 8, 60, 4, 2, 'aqua');
  }
  if (chosen != null) {
    g.record('The harbour stamp', 165, 36, 20, 20);
    g.medallion(175, 46, 9, chosen ? 'red' : 'lake');
  }
}
