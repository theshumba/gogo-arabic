// Twenty views at the Palace. The lapis and brass stars run from the
// entrances to the joints of the desks, changing colour as the sun goes down.
import { worktop } from './desk.js';
function star(g, x, y, w, c = 'pool', edge = 'gold') {
  const { r, oval, dot } = g;
  for (let j = -w; j <= w; j++) {
    const h = Math.max(Math.round(w * 0.61), w - Math.abs(j));
    if (Math.abs(j) > w * 0.62) r(x - w + Math.abs(j), y + j, (w - Math.abs(j)) * 2 + 1, 1, c);
    else r(x - h, y + j, h * 2 + 1, 1, c);
  }
  oval(x, y, Math.max(1, w - 2), Math.max(1, w - 2), edge);
  dot(x, y, c);
}
function pointed(g, x, y, w, h, c) {
  for (let j = 0; j < w + 2; j++) {
    const v = Math.round(w * (Math.sin((Math.PI * j) / (2 * w)) * 0.6 + (0.4 * j) / w));
    g.row(x - v, y + j, v * 2 + 1, c);
  }
  g.r(x - w, y + w, w * 2 + 1, h - w, c);
}
function evening(g, style, sun) {
  const { r, line, oval, row, arch, dot, rnd } = g;
  const calm = style === 'sun',
    night = style === 'night';
  const bands = night
    ? ['ink', 'sky', 'steep', 'mid', 'cloud']
    : calm
      ? ['pool', 'blue', 'aqua', 'spray', 'chalk']
      : ['sky', 'mid', 'cloud', 'haze', 'chalk'];
  r(0, 0, 192, 64, 'ink');
  for (let j = 0; j < bands.length; j++) {
    r(0, j * 6, 192, 6, bands[j]);
    if (j) for (let t = 0; t < 40; t++) row(rnd(192), j * 6 - rnd(3), 2 + rnd(11), bands[j]);
  }
  if (night) for (let j = 0; j < 34; j++) dot(rnd(192), rnd(16), j % 4 ? 'sand' : 'white');
  const y = night ? 9 : 15;
  oval(sun, y, 7, 7, night ? 'cloud' : 'gold');
  oval(sun, y, 6, 6, 'paper');
  if (night) oval(sun + 3, y - 1, 5, 5, 'sky');
  for (let j = 0; j < 24; j++) {
    const x = rnd(199),
      y = 15 + rnd(10);
    r(x, y, 9, 18, night ? 'sky' : 'far');
    if (j % 2 === 1) arch(x + 4, y - 3, 3, 6, night ? 'sky' : 'far');
    if (j % 3 === 0) row(x + 3, y + 2, 2, 'gold');
  }
  const dome = (x, y, n) => {
    const stone = night ? 'steep' : 'peach',
      dark = night ? 'sky' : 'lake';
    line(x, y - 6, x, y + 2, 'earth');
    dot(x, y - 6, 'gold');
    oval(x, y - 3, 1, 1, 'chalk');
    pointed(g, x, y, n, n + 4, dark);
    for (let j = 3; j < n; j += 4) line(x - j, y + j, x - Math.round(j * 1.3), y + n + 3, 'pool');
    line(x - 2, y + 2, x - n + 1, y + n, night ? 'blue' : 'aqua');
    r(x - n, y + n + 3, 2 * n + 1, 21, stone);
    row(x - n - 1, y + n + 2, 2 * n + 3, night ? 'gold' : 'chalk');
    row(x - n - 1, y + n + 4, 2 * n + 3, night ? 'night' : 'earth');
    for (let k = x - n + 3; k < x + n - 1; k += 5) {
      arch(k, y + n + 6, 1, 7, night ? 'ink' : 'deep');
      if (night) r(k, y + n + 8, 1, 4, 'flame');
    }
  };
  const ctr = sun < 90 ? 136 : 46;
  dome(ctr - 21, 15, 6);
  dome(ctr + 21, 15, 6);
  dome(ctr, 7, 13);
  for (const u of [ctr - 33, ctr + 33]) {
    r(u - 2, 11, 6, 24, night ? 'sky' : 'chalk');
    r(u - 1, 11, 2, 24, night ? 'mid' : 'sand');
    row(u - 3, 12, 8, 'deep');
    r(u, 13, 1, 4, 'ink');
    pointed(g, u, 6, 3, 5, 'lake');
    dot(u, 4, 'gold');
  }
  r(0, 31, 192, 11, night ? 'sky' : 'sand');
  r(0, 31, 192, 2, night ? 'mid' : 'paper');
  for (let j = 0; j < 192; j += 8) row(j, 34, 6, night ? 'steep' : 'peach');
}
function pillar(g, x, h, dim) {
  const { r, row } = g,
    side = dim ? 'earth' : 'clay',
    core = dim ? 'steep' : 'sand',
    lit = dim ? 'peach' : 'chalk';
  r(x - 6, 0, 13, h, 'deep');
  r(x - 5, 1, 10, h - 2, side);
  r(x - 5, 2, 7, h - 3, core);
  r(x - 4, 2, 2, h - 4, lit);
  for (const y of [4, h - 11]) {
    r(x - 8, y, 17, 6, 'deep');
    r(x - 7, y + 1, 15, 4, 'pool');
    r(x - 6, y + 1, 4, 3, 'blue');
    row(x - 7, y + 1, 13, 'chalk');
    row(x - 7, y + 4, 11, 'gold');
  }
  r(x - 8, h - 5, 17, 5, 'deep');
  r(x - 7, h - 5, 15, 4, core);
  row(x - 7, h - 4, 13, lit);
}
function petals(g, x, y, w, n, night) {
  const { oval, rnd, dot } = g;
  for (let j = 0; j < n; j++) {
    const a = x + rnd(w),
      b = y + rnd(5);
    oval(a, b, 2 + rnd(4), 2 + rnd(3), night ? 'forest' : 'pine');
    oval(a - 1, b - 2, 2 + rnd(3), 2, night ? 'cedar' : 'leaf');
    if (j % 2) continue;
    const q = a - 1,
      z = b - 3;
    oval(q, z, 2, 1, 'berry');
    dot(q, z - 1, 'pink');
    dot(q + 1, z - 1, 'red');
    dot(q - 1, z, 'chalk');
  }
}
function floor(g, y, dim) {
  const { r, line, row } = g;
  r(0, y, 192, 64 - y, dim ? 'plum' : 'sand');
  for (const [v, n] of [
    [0, 3],
    [4, 4],
    [10, 6],
    [18, 9],
    [29, 13],
  ]) {
    row(0, y + v, 192, dim ? 'night' : 'peach');
    row(0, y + v + 1, 192, dim ? 'rock' : 'chalk');
    for (let j = -12; j < 13; j++) {
      const x = 96 + j * (16 + v * 0.36);
      line(x, y + v, x + j * (n * 0.31), y + v + n, dim ? 'steep' : 'peach');
    }
  }
}
function desk(g, style) {
  const { r, row, rnd, dot } = g;
  const dim = style === 'night';
  r(0, 34, 192, 30, 'night');
  r(0, 35, 192, 23, dim ? 'earth' : 'burnt');
  for (let j = 0; j < 5; j++) {
    row(0, 35 + j * 5, 192, dim ? 'burnt' : 'clay');
    for (let i = 0; i < 11; i++)
      row(rnd(192), 36 + j * 5 + rnd(3), 1 + rnd(21), rnd(3) ? 'earth' : 'peach');
  }
  row(0, 35, 192, 'sand');
  r(0, 58, 192, 6, 'ink');
  r(0, 59, 192, 4, 'lake');
  row(0, 59, 192, 'gold');
  for (let j = 3; j < 192; j += 8) {
    row(j, 61, 3, 'blue');
    dot(j + 1, 60, 'spray');
    dot(j + 1, 62, 'aqua');
  }
}
function court(g, style, kind, slot) {
  const { r, row, line, polygon, lamp, rnd, palm, record } = g;
  for (let i = 0; i < 13 * slot; i++) rnd(3);
  const dim = style === 'night',
    suns = [32, 84, 153, 107, 166, 67, 14];
  evening(g, style, suns[slot % suns.length]);
  floor(g, 37, dim);
  if (kind === 'garden' || kind === 'water') {
    for (const [x, u] of [
      [15, -3],
      [178, 4],
    ])
      palm(x, 38, 22, u, 15);
    for (const [x, w] of [
      [0, 41],
      [144, 48],
    ]) {
      r(x, 31, w, 8, dim ? 'earth' : 'clay');
      row(x, 33, w, 'gold');
      row(x, 36, w, 'warm');
      petals(g, x, 28, w, 23, dim);
    }
    if (kind === 'water') {
      polygon(
        [
          [85, 37],
          [110, 37],
          [157, 64],
          [29, 64],
        ],
        'deep'
      );
      polygon(
        [
          [85, 37],
          [110, 37],
          [152, 64],
          [33, 64],
        ],
        'pool'
      );
      for (let i = 0; i < 65; i++) {
        const y = 38 + rnd(26);
        row(
          93 + rnd(14) + (rnd(2) ? 1 : -1) * rnd((y - 37) * 2),
          y,
          rnd(8),
          i % 4 ? 'blue' : 'spray'
        );
      }
    }
  } else if (kind === 'hall' || kind === 'gate') {
    for (const x of [11, 46, 146, 181]) {
      const y = 12 + (x === 11 || x === 181 ? -5 : 0);
      r(x - 19, y - 5, 38, 43 - y, dim ? 'earth' : 'peach');
      pointed(g, x, y - 4, 13, 42 - y, 'night');
      pointed(g, x, y - 2, 12, 40 - y, 'chalk');
      pointed(g, x, y, 11, 38 - y, dim ? 'sky' : 'steep');
      line(x, y + 9, x, 36, 'deep', 2);
      for (let j = 0; j < 3; j++) row(x - 9, y + 11 + j * 4, 19, 'earth');
      star(g, x, y + 11, 3, 'lake', 'sand');
      r(x - 11, 37, 23, 2, 'deep');
    }
    r(0, 0, 61, 6, 'plum');
    r(129, 0, 63, 6, 'plum');
    for (const x of [28, 63, 129, 164]) pillar(g, x, 42, dim);
    if (kind === 'gate') {
      for (let j = -34; j <= 34; j++) {
        const y = Math.round(4 + (Math.abs(j) * Math.abs(j)) / 30);
        r(96 + j, 0, 1, y, 'deep');
        r(96 + j, y, 1, 2, 'gold');
        r(96 + j, y + 2, 1, 2, 'lake');
      }
    }
    if (dim || slot % 2 === 0) {
      lamp(56, 0, 7);
      lamp(136, 0, 7);
    }
    if ([0, 8, 13, 18].includes(slot)) {
      for (const x of [0, 155]) {
        r(x, 35, 37, 8, 'earth');
        r(x, 35, 37, 3, 'sand');
        row(x, 40, 37, 'clay');
        petals(g, x, 31, 37, 24, dim);
      }
    }
  } else {
    for (const x of [11, 57, 136, 181]) pillar(g, x, 36, dim);
    r(0, 0, 192, 3, 'night');
    row(0, 2, 192, 'gold');
    if (dim) for (const x of [32, 156]) lamp(x, 0, 8);
    else {
      petals(g, 0, 30, 55, 21, false);
      petals(g, 138, 30, 54, 18, false);
    }
  }
  if (['desk', 'letter', 'garden'].includes(kind)) {
    record('Inlaid reading table', 0, 35, 192, 29);
    desk(g, style);
  }
}

function chair(g, x, y, h = 15, tone = 'red') {
  const { r, row, oval, board } = g;
  oval(x + 2, y, 15, 2, 'night');
  for (const k of [-10, 7]) {
    r(x + k, y - h - 19, 4, h + 19, 'night');
    r(x + k + 1, y - h - 19, 2, h + 18, 'burnt');
    r(x + k + 1, y - h - 10, 1, 10, 'sand');
    oval(x + k + 1, y - h - 19, 2, 2, 'earth');
    row(x + k, y - h - 20, 3, 'gold');
    row(x + k, y - 3, 4, 'peach');
  }
  board(x - 9, y - h - 19, 18, 15, 'clay');
  pointed(g, x, y - h - 24, 7, 18, 'deep');
  pointed(g, x, y - h - 22, 6, 16, tone);
  star(g, x, y - h - 13, 4, 'gold', 'deep');
  board(x - 12, y - h - 6, 24, 7, 'peach');
  r(x - 10, y - h - 5, 20, 3, tone);
  row(x - 9, y - h - 5, 15, 'pink');
}
function signet(g, x, y, up) {
  const { r, row, oval, line, dot } = g;
  oval(x, y, 14, 13, 'earth');
  oval(x, y - 1, 13, 12, 'red');
  oval(x, y - 2, 11, 10, 'berry');
  oval(x, y - 2, 10, 9, 'burnt');
  const h = up ? 1 : -1,
    v = y - 1;
  for (let i = -5; i < 6; i++)
    r(x + i, v + (-6 + Math.abs(i)) * h, 1, 7 - Math.abs(i), h < 0 ? 'red' : 'peach');
  line(x - 7, v + h, x + 7, v + h, 'chalk');
  line(x, v - 7 * h, x, v - 1 * h, 'gold');
  line(x + 1, v - 6 * h, x + 5, v - h, 'paper');
  row(x - 4, v + 2 * h, 9, 'gold');
  row(x - 3, v + 3 * h, 7, 'peach');
  dot(x - 5, y - 10, 'pink');
}
function letter(g, x, y, w, h, color) {
  const { r, line, medallion } = g;
  g.board(x, y, w, h, 'sand');
  r(x + 1, y + 1, w - 2, h - 2, 'paper');
  const k = Math.round(w / 2),
    v = y + Math.round(h * 0.58);
  line(x, y, x + k, v, 'peach');
  line(x + k, v, x + w - 1, y, 'peach');
  line(x, y + h, x + k, v - 1, 'sand');
  line(x + k, v - 1, x + w - 1, y + h, 'sand');
  medallion(x + k, v, 4, color);
}
function waterJet(g, x, y) {
  const { r, row, oval, line, dot, rnd } = g;
  oval(x, y + 2, 29, 6, 'bank');
  oval(x, y, 28, 5, 'chalk');
  oval(x, y, 25, 4, 'pool');
  oval(x - 2, y, 20, 3, 'aqua');
  r(x - 4, y - 14, 9, 15, 'lake');
  r(x - 3, y - 12, 3, 11, 'chalk');
  r(x, y - 11, 2, 9, 'blue');
  for (let i = 0; i < 5; i++)
    row(x - 10 - i, y - 12 - i, 21 + 2 * i, i === 4 ? 'chalk' : i === 1 ? 'gold' : 'lake');
  oval(x, y - 17, 15, 3, 'paper');
  oval(x, y - 17, 13, 2, 'blue');
  for (const s of [-1, 1])
    for (let j = 0; j < 16; j++) {
      const a = x + s * j,
        b = y - 30 + Math.round((j - 6) ** 2 / 5);
      if (j < 12) dot(a, b, 'paper');
      if (j > 2 && j < 10) dot(a, b + 1, 'spray');
      if (j > 11) line(a, b, a + 1, b + 2, 'aqua');
    }
  r(x - 1, y - 24, 3, 9, 'aqua');
  r(x - 1, y - 24, 1, 8, 'white');
  for (let j = 0; j < 26; j++) dot(x + rnd(45) - 22, y - rnd(18), j % 2 ? 'white' : 'blue');
}
function book(g, x, y, w, h) {
  const { r, row, board, rnd } = g;
  board(x, y, w * 2 + 6, h, 'earth');
  for (const v of [x + 2, x + w + 3]) {
    r(v, y + 1, w, h - 4, 'sand');
    r(v + 1, y, w - 2, h - 5, 'paper');
    for (let i = 3; i < h - 6; i += 3)
      row(v + 3 + rnd(2), y + i, w - 6 - rnd(5), i % 4 ? 'burnt' : 'berry');
  }
  r(x + w + 1, y + 2, 2, h + 1, 'lake');
  r(x + w + 1, y + h, 1, 3, 'pool');
}
function bell(g, x, y, size = 11) {
  const { oval, r, line, row } = g,
    s = size;
  line(x, y - 13, x, y, 'earth', 2);
  line(x, y - 13, x, y, 'sand');
  oval(x, y + s + 5, 3, 3, 'deep');
  oval(x, y + s + 4, 2, 2, 'gold');
  oval(x, y, s - 4, 5, 'deep');
  for (let j = 0; j < s + 3; j++) {
    const w = s - 5 + Math.round((j * j) / (s * 4));
    row(x - w - 1, y + j, 2 * w + 3, 'deep');
    row(x - w, y + j, 2 * w + 1, 'peach');
    row(x + 1, y + j, w, 'clay');
  }
  r(x - 3, y + 1, 2, s - 4, 'chalk');
  r(x - s - 1, y + s, 2 * s + 3, 4, 'deep');
  r(x - s, y + s, 2 * s + 1, 3, 'saffron');
  row(x - s, y + s, 2 * s - 1, 'gold');
  row(x - s + 3, y - 1, s + 1, 'gold');
}
function carpet(g, x, y, w, h) {
  const { r, line, polygon, row } = g;
  polygon(
    [
      [x - w, y],
      [x + w, y],
      [x + w + 16, y + h],
      [x - w - 16, y + h],
    ],
    'deep'
  );
  polygon(
    [
      [x - w + 2, y + 1],
      [x + w - 2, y + 1],
      [x + w + 14, y + h - 1],
      [x - w - 14, y + h - 1],
    ],
    'berry'
  );
  for (const k of [3, 5, 8]) {
    const c = k === 5 ? 'pool' : 'gold';
    for (const s of [-1, 1]) line(x + (w - k) * s, y + 1, x + (w + 13 - k) * s, y + h - 2, c);
    row(x - w - 12, y + h - k, 2 * w + 25, c);
  }
  for (let i = -1; i <= 1; i++) star(g, x + i * 16, y + 8, 6, 'pool', 'aqua');
  for (let i = x - w - 14; i < x + w + 14; i += 3) r(i, y + h, 1, 3, 'sand');
}
function polygonBridge(g) {
  const { polygon, line, row } = g;
  polygon(
    [
      [43, 47],
      [139, 47],
      [161, 63],
      [27, 63],
    ],
    'deep'
  );
  polygon(
    [
      [44, 47],
      [137, 47],
      [157, 61],
      [30, 61],
    ],
    'clay'
  );
  for (let j = 0; j < 4; j++) {
    row(44 - j * 3, 48 + j * 4, 94 + j * 7, 'peach');
    row(44 - j * 3, 50 + j * 4, 94 + j * 7, 'burnt');
  }
  for (let j = 0; j < 8; j++) line(50 + j * 12, 47, 40 + j * 15, 61, 'earth');
}
export const plates = {
  tallSeat: [
    'sun',
    'hall',
    'A visitor’s high chair with a smaller seat on each side',
    (g) => {
      const { r, oval } = g;
      carpet(g, 94, 35, 37, 23);
      for (const u of [40, 146]) {
        oval(u, 53, 10, 2, 'plum');
        g.board(u - 8, 42, 16, 7, 'pool', 'aqua');
        for (const v of [-6, 4]) r(u + v, 49, 3, 5, 'deep');
      }
      chair(g, 94, 54, 26, 'lake');
      g.board(106, 50, 20, 7, 'sand');
      star(g, 116, 52, 3);
    },
  ],
  doubleSheet: [
    'night',
    'letter',
    'Two different ends of the same letter',
    (g) => {
      const { r, row, oval } = g;
      g.paper(20, 21, 56, 29);
      r(23, 43, 50, 5, 'paper');
      row(28, 43, 20, 'red');
      letter(g, 117, 26, 52, 27, 'lake');
      g.paper(65, 31, 66, 22);
      row(75, 35, 42, 'lake');
      g.medallion(66, 45, 8);
      g.medallion(116, 21, 7, 'lake');
      oval(150, 55, 18, 1, 'earth');
      g.reed(137, 54, 33);
    },
  ],
  splash: [
    'sun',
    'garden',
    'A blue drop spreads over the letter from the fountain',
    (g) => {
      const { dot, line, rnd, oval } = g;
      waterJet(g, 57, 51);
      g.paper(101, 31, 60, 24);
      g.reed(142, 54, 34, 'pool');
      oval(113, 40, 9, 5, 'aqua');
      oval(113, 40, 5, 4, 'pool');
      oval(114, 39, 4, 3, 'blue');
      dot(113, 38, 'white');
      for (let j = 0; j < 36; j++) {
        let x = 58 + j * 1.56,
          y = 24 - j * 0.71 + j * j * 0.029;
        dot(x, y, 'white');
        if (j % 3 !== 0) dot(x, y + 1, 'spray');
        if (j % 2 === 0) line(x, y + rnd(8), x + 1, y + rnd(5), 'aqua');
      }
    },
  ],
  queue: [
    'eve',
    'gate',
    'Two old queue markers at the same door',
    (g) => {
      const { oval, r, row } = g;
      for (const s of [1, -1]) {
        const x = 96 + 46 * s,
          t = s === 1 ? 'red' : 'pool';
        oval(x, 55, 10, 2, 'earth');
        r(x - 3, 19, 7, 37, 'deep');
        r(x - 2, 20, 5, 34, 'clay');
        r(x - 2, 21, 2, 32, 'sand');
        g.board(x - 11, 12, 22, 20, t, 'gold');
        r(x - 1, 16, 3, 12, 'paper');
        row(x - 4, 27, 9, 'gold');
        row(x - 3, 18, 4, 'paper');
        g.rope(Math.min(96 + 82 * s, x), 37, Math.max(96 + 82 * s, x), 37, 5);
        g.r(96 + 82 * s - 2, 36, 5, 21, 'deep');
        oval(96 + 82 * s, 35, 3, 3, 'gold');
      }
      for (const i of [0, 1, 2]) star(g, 96, 40 + i * 9, 2 + i, 'pool', 'gold');
    },
  ],
  wrongPortrait: [
    'night',
    'hall',
    'An old painting viewed from behind, with two names below',
    (g) => {
      const { r, line, polygon, row, oval } = g;
      g.board(61, 0, 69, 59, 'gold');
      g.board(64, 1, 62, 52, 'night', 'peach');
      r(67, 3, 56, 45, 'lake');
      pointed(g, 95, 4, 24, 41, 'bank');
      for (const x of [71, 120]) for (const y of [8, 25, 39]) star(g, x, y, 2, 'pool', 'blue');
      r(67, 40, 56, 8, 'bank');
      polygon(
        [
          [70, 47],
          [73, 35],
          [86, 29],
          [101, 29],
          [114, 35],
          [120, 48],
        ],
        'night'
      );
      polygon(
        [
          [73, 47],
          [76, 36],
          [86, 32],
          [104, 32],
          [112, 36],
          [116, 48],
        ],
        'earth'
      );
      for (const u of [-1, 1]) {
        line(95 + u * 9, 33, 95 + u * 12, 47, 'sand');
        line(95 + u * 11, 33, 95 + u * 14, 47, 'burnt');
      }
      oval(95, 21, 13, 14, 'ink');
      r(85, 23, 20, 11, 'deep');
      oval(95, 17, 13, 10, 'sand');
      oval(95, 15, 12, 8, 'paper');
      line(86, 20, 103, 12, 'sand', 2);
      line(87, 20, 104, 12, 'white');
      row(83, 21, 24, 'clay');
      polygon(
        [
          [85, 22],
          [92, 23],
          [89, 43],
          [83, 40],
        ],
        'sand'
      );
      line(86, 23, 85, 39, 'chalk');
      g.board(73, 49, 44, 9, 'sand');
      row(78, 53, 20, 'burnt');
      row(102, 53, 10, 'burnt');
      for (const x of [65, 126]) for (const y of [5, 49]) star(g, x, y, 3);
    },
  ],
  dayOff: [
    'sun',
    'water',
    'The gardener’s folded apron beside a running channel',
    (g) => {
      const { r, oval, row, line, polygon } = g;
      waterJet(g, 136, 52);
      oval(44, 55, 24, 3, 'deep');
      for (const x of [25, 57]) r(x, 44, 5, 10, 'earth');
      g.board(19, 35, 48, 11, 'peach');
      g.textile(31, 30, 23, 19, 'lake', 'blue', 'gold');
      line(38, 34, 43, 36, 'sand');
      polygon(
        [
          [66, 36],
          [69, 22],
          [82, 22],
          [86, 36],
        ],
        'deep'
      );
      r(69, 23, 13, 13, 'clay');
      row(68, 24, 14, 'chalk');
      g.plant(75, 22, 7, 'pine', 'pear', true);
    },
  ],
  upsideDown: [
    'eve',
    'desk',
    'The stamp maker has put a ship the wrong way up',
    (g) => {
      const { oval, r, row } = g;
      letter(g, 12, 29, 52, 26, 'berry');
      letter(g, 30, 21, 54, 26, 'berry');
      g.paper(75, 14, 62, 40);
      signet(g, 105, 33, false);
      oval(156, 52, 15, 2, 'deep');
      r(144, 44, 23, 9, 'night');
      r(145, 45, 21, 5, 'red');
      r(151, 27, 9, 18, 'deep');
      r(153, 30, 3, 12, 'clay');
      oval(155, 24, 10, 11, 'night');
      oval(155, 23, 9, 10, 'burnt');
      oval(152, 20, 5, 6, 'peach');
      row(149, 19, 6, 'chalk');
      row(146, 46, 18, 'gold');
    },
  ],
  smallHand: [
    'eve',
    'desk',
    'A child asks for an extra hour of evening',
    (g) => {
      const { r, row, line, dot } = g;
      g.paper(81, 12, 64, 41);
      r(86, 15, 54, 17, 'paper');
      g.oval(98, 22, 6, 6, 'gold');
      row(89, 28, 18, 'peach');
      for (const x of [113, 121, 131]) {
        line(x, 19, x, 28, 'lake');
        line(x - 2, 20, x + 2, 27, 'lake');
        dot(x + 2, 19, 'lake');
      }
      g.reed(111, 53, 42, 'pool');
      g.medallion(87, 46, 6, 'pool');
      g.board(38, 10, 26, 8);
      g.board(38, 46, 26, 7);
      for (const x of [40, 60]) {
        r(x, 17, 3, 29, 'earth');
        r(x, 18, 1, 26, 'sand');
      }
      g.polygon(
        [
          [44, 17],
          [58, 17],
          [52, 32],
          [58, 45],
          [44, 45],
          [50, 32],
        ],
        'aqua'
      );
      g.polygon(
        [
          [45, 45],
          [51, 39],
          [57, 45],
        ],
        'gold'
      );
      r(51, 31, 1, 11, 'gold');
      row(47, 23, 9, 'chalk');
    },
  ],
  visitorNods: [
    'night',
    'hall',
    'Two cards, one for a question and one for an answer',
    (g) => {
      const { r, oval, row, dot } = g;
      carpet(g, 94, 39, 39, 20);
      for (const x of [35, 150]) chair(g, x, 52, 13, 'red');
      g.board(62, 34, 65, 8);
      r(70, 40, 4, 12, 'deep');
      r(117, 40, 4, 12, 'deep');
      for (const [x, c] of [
        [79, 'pool'],
        [108, 'red'],
      ]) {
        g.board(x - 11, 14, 22, 23, c);
        if (c === 'pool') {
          oval(x, 22, 6, 5, 'chalk');
          oval(x, 22, 4, 3, c);
          r(x - 7, 22, 8, 6, c);
          r(x, 25, 3, 4, 'chalk');
          r(x, 30, 3, 3, 'gold');
        } else {
          row(x - 7, 19, 14, 'chalk');
          row(x - 5, 23, 12, 'chalk');
          row(x - 7, 27, 11, 'chalk');
          dot(x + 4, 30, 'gold');
        }
      }
    },
  ],
  twoSignals: [
    'sun',
    'gate',
    'One brass bell between the dining hall and the visitors’ door',
    (g) => {
      const { oval, row } = g;
      g.board(72, 2, 48, 7);
      bell(g, 96, 17, 16);
      oval(54, 55, 21, 4, 'earth');
      oval(54, 50, 17, 8, 'lake');
      oval(54, 47, 18, 5, 'paper');
      oval(54, 47, 15, 3, 'peach');
      row(46, 45, 14, 'gold');
      g.board(127, 47, 43, 8, 'red');
      letter(g, 132, 28, 32, 21, 'pool');
    },
  ],
  button: [
    'sun',
    'letter',
    'A single missing gold button and the end of a thread',
    (g) => {
      const { r, oval, line, dot } = g;
      g.textile(18, 19, 97, 34, 'bank', 'aqua', 'gold');
      r(23, 24, 87, 23, 'lake');
      line(97, 28, 103, 45, 'pool', 2);
      for (const x of [37, 60, 83]) {
        oval(x, 34, 8, 8, 'ink');
        if (x === 83) {
          oval(x, 34, 6, 6, 'pool');
          for (let n = 0; n < 8; n++)
            dot(x + Math.cos(n * 0.8) * 5, 34 + Math.sin(n * 0.8) * 5, 'chalk');
          continue;
        }
        g.medallion(x, 34, 7, 'peach');
        star(g, x, 34, 4, 'gold', 'clay');
      }
      g.tether(83, 34, 142, 44, 17, 'paper');
      oval(140, 43, 16, 13, 'earth');
      oval(140, 41, 15, 12, 'peach');
      oval(140, 41, 14, 11, 'gold');
      oval(140, 41, 11, 9, 'clay');
      oval(140, 40, 10, 9, 'sand');
      for (const x of [-3, 3]) for (const y of [-2, 2]) oval(140 + x, 40 + y, 1, 1, 'earth');
      line(128, 33, 135, 30, 'white');
      line(138, 32, 143, 32, 'chalk');
    },
  ],
  footsteps: [
    'night',
    'gate',
    'A carpet bars the only way through',
    (g) => {
      const { line, r, oval } = g;
      carpet(g, 96, 33, 28, 26);
      for (const [x, y] of [
        [38, 56],
        [143, 51],
        [49, 52],
        [156, 54],
      ]) {
        r(x, y - 4, 5, 7, 'deep');
        oval(x + 2, y - 4, 2, 3, 'night');
        line(x, y - 3, x + 3, y - 4, 'sand');
      }
      for (const x of [68, 124]) {
        r(x - 1, 22, 3, 18, 'night');
        oval(x, 21, 3, 3, 'gold');
        r(x - 4, 39, 9, 2, 'deep');
      }
      g.rope(68, 24, 124, 24, 7);
    },
  ],
  longSpeech: [
    'eve',
    'desk',
    'The long speech spread out beside a much shorter copy',
    (g) => {
      const { r, row, oval, rnd, line } = g;
      for (let j = 0; j < 4; j++) g.paper(36 + j * 11, 18 + j * 4, 74, 23, 'sand');
      g.paper(62, 10, 47, 44);
      r(65, 12, 41, 37, 'paper');
      for (let i = 0; i < 12; i++)
        row(67 + rnd(3), 14 + i * 3, 30 + rnd(7), i % 3 ? 'burnt' : 'clay');
      g.roll(61, 6, 49, 'chalk', 'peach', 'paper');
      g.roll(61, 47, 49, 'chalk', 'peach', 'paper');
      g.paper(116, 34, 31, 18);
      r(118, 36, 27, 13, 'paper');
      row(120, 39, 23, 'lake');
      row(124, 44, 17, 'lake');
      oval(157, 49, 12, 4, 'deep');
      g.jar(157, 51, 8, 17, 'lake', 'pool', 'aqua');
      line(159, 39, 179, 13, 'chalk');
    },
  ],
  audienceBird: [
    'sun',
    'hall',
    'A little bird ready to make its own address',
    (g) => {
      const { r, row, line, oval, polygon } = g;
      g.board(55, 44, 71, 14, 'burnt');
      r(64, 48, 51, 10, 'earth');
      row(62, 47, 57, 'peach');
      g.roll(71, 40, 42, 'paper', 'sand', 'white');
      for (const a of [89, 97]) {
        line(a, 35, a - 1, 41, 'earth');
        row(a - 2, 41, 6, 'earth');
      }
      polygon(
        [
          [89, 27],
          [59, 36],
          [56, 40],
          [81, 36],
        ],
        'ink'
      );
      polygon(
        [
          [87, 28],
          [65, 36],
          [61, 37],
          [81, 34],
        ],
        'lake'
      );
      oval(91, 29, 15, 11, 'ink');
      oval(92, 29, 13, 10, 'pool');
      oval(96, 31, 8, 8, 'chalk');
      oval(102, 21, 10, 9, 'night');
      oval(102, 20, 9, 8, 'pool');
      row(97, 15, 9, 'blue');
      line(97, 18, 103, 16, 'blue');
      polygon(
        [
          [110, 19],
          [119, 17],
          [111, 23],
        ],
        'gold'
      );
      polygon(
        [
          [110, 24],
          [117, 26],
          [111, 22],
        ],
        'peach'
      );
      polygon(
        [
          [97, 24],
          [87, 23],
          [69, 34],
          [89, 35],
        ],
        'bank'
      );
      line(75, 33, 90, 25, 'blue');
      line(80, 34, 94, 28, 'aqua');
      for (let i = 0; i < 3; i++) line(122, 18 + i * 4, 127, 16 + i * 6, 'gold');
    },
  ],
  ladderBack: [
    'sun',
    'water',
    'The ladder from the first village reaches the garden wall',
    (g) => {
      const { r, row, line, oval } = g;
      g.board(119, 17, 64, 28, 'peach', 'chalk');
      petals(g, 122, 12, 56, 24, false);
      for (let j = 0; j < 3; j++) row(121, 24 + j * 7, 61, 'sand');
      polygonBridge(g);
      oval(99, 56, 21, 2, 'earth');
      for (let j = 1; j < 7; j++) {
        line(123 - j * 6, 9 + j * 7, 151 - j * 6, 9 + j * 7, 'night', 4);
        line(123 - j * 6, 9 + j * 7, 151 - j * 6, 9 + j * 7, 'peach', 2);
      }
      for (const u of [122, 150]) {
        line(u, 7, u - 45, 55, 'deep', 5);
        line(u + 1, 7, u - 44, 55, 'sand', 2);
        line(u + 2, 7, u - 43, 54, 'peach');
      }
      g.board(30, 29, 40, 25, 'sand');
      r(46, 38, 4, 13, 'earth');
      line(48, 36, 36, 40, 'pine', 2);
      line(48, 36, 60, 40, 'pine', 2);
      line(48, 36, 40, 33, 'cedar', 2);
      line(48, 36, 56, 33, 'cedar', 2);
      g.rope(69, 35, 100, 27, 3);
    },
  ],
  closedGift: [
    'night',
    'desk',
    'One small beetle beside a parcel that ticks',
    (g) => {
      const { r, oval, line, row, dot } = g;
      g.parcel(38, 15, 77, 39, 'red', 'sand');
      for (const k of [52, 69, 94, 107]) star(g, k, 24, 4, 'earth', 'gold');
      for (const j of [-1, 1]) {
        oval(82 + j * 8, 15, 10, 6, 'berry');
        oval(82 + j * 8, 15, 6, 3, 'chalk');
      }
      r(79, 12, 7, 7, 'red');
      row(80, 12, 5, 'pink');
      const x = 137;
      oval(x, 53, 10, 2, 'deep');
      for (const n of [-1, 1]) {
        for (let i = 0; i < 3; i++) line(x + n * 3, 44 + i * 3, x + n * 10, 40 + i * 6, 'ink');
        line(x + n, 42, x + n * 4, 36, 'night');
      }
      oval(x, 42, 4, 4, 'ink');
      oval(x, 47, 7, 7, 'night');
      oval(x, 47, 6, 6, 'lake');
      oval(x - 1, 46, 5, 5, 'pool');
      r(x, 42, 1, 12, 'night');
      dot(x - 3, 44, 'spray');
      for (let i = 0; i < 3; i++) line(117, 18 + i * 5, 123, 15 + i * 7, 'chalk');
    },
  ],
  hundredSeats: [
    'eve',
    'hall',
    'Ninety-six little seats with four places still marked in chalk',
    (g) => {
      const { r, row } = g;
      g.board(26, 7, 140, 50, 'burnt');
      r(30, 10, 132, 44, 'earth');
      row(28, 52, 134, 'sand');
      for (let j = 0; j < 100; j++) {
        const x = 35 + (j % 20) * 6 + (j % 20 > 9 ? 6 : 0),
          y = 11 + Math.floor(j / 20) * 8;
        r(x, y, 5, 7, 'ink');
        r(x + 1, y + 1, 3, 4, j >= 96 ? 'earth' : j % 20 < 10 ? 'pool' : 'red');
        row(x + 1, y + 1, 3, j >= 96 ? 'chalk' : 'gold');
        if (j >= 96) {
          row(x, y + 5, 5, 'chalk');
          r(x, y, 1, 5, 'chalk');
          r(x + 4, y, 1, 5, 'chalk');
        } else row(x, y + 4, 5, j % 20 < 10 ? 'aqua' : 'peach');
      }
      for (const x of [28, 162]) for (const y of [10, 52]) star(g, x, y, 2, 'lake', 'gold');
    },
  ],
  silentClerks: [
    'eve',
    'desk',
    'Two ink pots and a folded note meet halfway',
    (g) => {
      book(g, 53, 26, 41, 24);
      letter(g, 78, 28, 35, 21, 'red');
      for (const [x, c, d] of [
        [28, 'bank', -18],
        [162, 'earth', 22],
      ]) {
        g.jar(x, 49, 11, 20, c, c === 'bank' ? 'pool' : 'red', 'chalk', 'night');
        g.reed(x - 1, 31, d);
        g.roll(x - 11, 50, 31, 'sand', 'peach', 'white');
      }
    },
  ],
  rule: [
    'night',
    'gate',
    'The rule on its old chain and a shadow in the wall',
    (g) => {
      const { r, row, line, oval, dot } = g;
      for (const u of [66, 125]) {
        line(u, 0, u, 19, 'deep', 2);
        for (let j = 0; j < 5; j++) {
          oval(u, j * 4, 2, 3, 'earth');
          r(u - 1, j * 4, 1, 3, 'gold');
        }
      }
      g.board(49, 13, 94, 39, 'clay');
      r(52, 15, 88, 35, 'deep');
      r(55, 18, 82, 29, 'burnt');
      row(57, 19, 77, 'sand');
      for (let j = 0; j < 4; j++) {
        row(72 + 2 * j, 26 + j * 4, 46 - 2 * j, 'gold');
        dot(120, 26 + j * 4, 'chalk');
      }
      for (const x of [61, 130]) star(g, x, 32, 5, 'lake', 'gold');
      for (const x of [54, 138]) for (const y of [17, 48]) oval(x, y, 1, 1, 'gold');
    },
  ],
  lateInvite: [
    'eve',
    'garden',
    'A late invitation and a cake shared under the last light',
    (g) => {
      const { r, oval, line, row, dot } = g;
      g.lamp(30, 0, 8);
      g.lamp(156, 0, 10);
      letter(g, 26, 34, 54, 20, 'lake');
      g.paper(40, 20, 33, 27);
      g.medallion(67, 44, 5);
      oval(118, 52, 35, 5, 'earth');
      oval(117, 50, 37, 5, 'lake');
      oval(117, 49, 36, 4, 'paper');
      r(89, 34, 56, 15, 'earth');
      oval(117, 47, 28, 5, 'earth');
      r(90, 34, 54, 12, 'clay');
      r(91, 39, 52, 3, 'chalk');
      oval(117, 34, 28, 6, 'burnt');
      oval(117, 33, 27, 6, 'gold');
      oval(117, 32, 25, 5, 'peach');
      for (const [x, y] of [
        [96, 32],
        [103, 30],
        [113, 34],
        [120, 30],
        [130, 33],
        [137, 31],
        [108, 31],
        [123, 34],
      ]) {
        oval(x, y, 3, 2, 'red');
        dot(x, y - 1, 'pink');
        line(x, y - 2, x + 2, y - 4, 'leaf');
      }
      for (let j = 0; j < 8; j++) row(93 + j * 6, 45, 3, 'sand');
    },
  ],
};
export function drawPalace(plot, id, take, turn = 0, chosen = null) {
  const [style, kind, label, draw] = plates[id];
  const g = worktop(plot, take, 'palace');
  court(g, style, kind, Object.keys(plates).indexOf(id));
  g.record(label, 9, 6, 174, 51);
  draw(g);
  for (let i = 0; i < Math.min(turn, 8); i++) {
    g.r(64 + i * 8, 60, 6, 3, 'night');
    g.r(65 + i * 8, 60, 4, 2, 'gold');
  }
  if (chosen != null) {
    g.record('Palace seal', 163, 36, 23, 22);
    star(g, 175, 47, 10, 'night', 'gold');
    star(g, 175, 47, 7, chosen ? 'lake' : 'berry', 'paper');
  }
}
