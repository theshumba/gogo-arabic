// A close view of the shop balance, looking out of the lane arcade.
// The brass and wood are a tabletop detail. No scaled room sprites.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
export const frame = [320, 164];
export const uniforms = [
  ['pine', 'cedar', 'aqua'],
  ['berry', 'red', 'peach'],
  ['bank', 'lake', 'blue'],
  ['steep', 'plum', 'pink'],
  ['earth', 'warm', 'gold'],
];
const skies = [
  ['oasis', 'farm', 'market', 'mountain'],
  ['farm', 'oasis', 'market', 'mountain'],
  ['camp', 'library', 'camp', 'library'],
];
export function workshop(ctx, q, take) {
  const plot = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  const g = chisels(studio(plot, skies[q.period][q.season], take, frame));
  let seed = (q.lane + 1) * 7577 + 13;
  g.rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed * n) / 4294967296);
  };
  g.cloth = uniforms[q.lane % 5];
  return g;
}
function beyond(g, q) {
  const { r, row, dot, oval, polygon, rand, palm, arch } = g;
  const night = q.period === 2,
    low = night ? 'rock' : 'low',
    shade = night ? 'steep' : 'haze';
  for (const [y, h, c] of [
    [0, 26, 'sky'],
    [26, 28, 'mid'],
    [54, 20, low],
    [74, 42, shade],
  ]) {
    r(0, y, 320, h, c);
    for (let k = 0; k < 26; k++) row(rand(320), y - rand(4), 4 + rand(22), c);
  }
  const sun = q.period === 0 ? 110 + rand(24) : 212 + rand(33);
  if (night) {
    for (let i = 0; i < 65; i++) dot(rand(320), rand(52), i % 3 ? 'paper' : 'gold');
    oval(sun, 28, 13, 13, 'chalk');
    oval(sun + 5, 24, 12, 12, 'sky');
  } else {
    oval(sun, 31, 19, 19, 'chalk');
    oval(sun, 31, 17, 17, 'paper');
  }
  for (let i = 0; i < 10; i++) {
    const x = rand(320),
      y = 8 + rand(40);
    row(x, y, 16 + rand(32), 'cloud');
    r(x + 3, y - 2, 7 + rand(9), 2, 'cloud');
    row(x + 6, y - 3, 3 + rand(8), 'cloud');
    row(x - 6, y, 4, 'cloud');
  }
  const heights = [
    [0, 48],
    [37, 32],
    [57, 48],
    [83, 37],
    [117, 58],
    [142, 51],
    [175, 64],
    [200, 37],
    [228, 40],
    [262, 34],
    [290, 40],
    [320, 21],
  ];
  polygon([[0, 112], ...heights, [320, 112]], 'far');
  for (let i = 1; i < heights.length; i++) {
    const [u, v] = heights[i - 1],
      [x, y] = heights[i];
    if (y < v)
      polygon(
        [
          [u, v],
          [x, y],
          [x - 6, y + 7],
          [x - 4, y + 6],
          [x - 12, v],
          [x - 15, v - 2],
        ],
        q.season === 3 ? 'frost' : 'cloud'
      );
  }
  const sector = Math.floor(q.lane / 5);
  // A lane keeps the same roofline and end shops all year.
  for (let x = 0; x < 320; ) {
    const w = 12 + rand(18),
      y = 59 + rand(24) - (sector === 2 ? 13 : 0);
    r(x, y, w, 114 - y, shade);
    r(x + w - 6, y, 6, 114 - y, 'rock');
    r(x - 1, y - 2, w + 2, 3, night ? 'rock' : 'peach');
    row(x, y - 2, w, night ? 'far' : 'chalk');
    if (rand(4) === 0) {
      for (let j = 0; j < w; j += 6) r(x + j, y - 5, 3, 4, shade);
    }
    for (let j = 3; j < w - 6; j += 7) {
      arch(x + j, y + 5, 1, 6, night ? 'gold' : 'far');
      row(x + j - 1, y + 11, 4, 'rock');
    }
    x += w + 1;
  }
  if (sector === 1 || sector === 4) {
    r(0, 86, 320, 30, 'lake');
    for (let i = 0; i < 110; i++)
      row(rand(320), 86 + rand(20), 2 + rand(12), i % 2 ? 'pool' : 'blue');
    row(0, 86, 320, 'aqua');
  }
  for (let x = 8; x < 320; x += 13 + rand(36)) {
    const y = 98 + rand(8);
    if (sector === 0 || sector === 3 || rand(3) === 0)
      palm(x, y, 26 + rand(23), rand(13) - 6, 11 + rand(10));
    else {
      r(x, y - 18, 3, 23, 'deep');
      oval(x, y - 21, 9, 14, 'pine');
      oval(x - 2, y - 23, 7, 11, 'cedar');
      for (let n = 0; n < 24; n++)
        row(x - 7 + rand(13), y - 31 + rand(16), 1 + rand(4), n % 6 ? 'leaf' : 'gold');
    }
  }
  for (let x = 0; x < 320; x += 4) {
    const y = 95 + rand(6);
    r(x, y, 5, 104 - y, 'forest');
    row(x, y - 1, 3, sector === 3 ? 'pear' : 'cedar');
    if (rand(4) === 1) dot(x + 2, y + 1, 'gold');
  }
  r(0, 103, 320, 19, 'deep');
  row(0, 103, 320, 'sand');
  r(0, 105, 320, 4, 'earth');
  row(0, 108, 320, 'burnt');
}
function lattice(g, x, sign) {
  const { r, row, line, dot, record } = g;
  r(x, 0, 22, 125, 'ink');
  r(x + 2, 0, 17, 123, 'earth');
  r(x + 3, 0, 9, 123, 'burnt');
  for (let y = 6; y < 120; y += 12) {
    for (let k = -5; k <= 5; k++) row(x + 4 + Math.abs(k), y + k, 12 - Math.abs(k) * 2, 'deep');
    line(x + 4, y, x + 9, y + 5, 'peach');
    line(x + 9, y + 5, x + 15, y, 'clay');
    r(x + 8, y - 1, 3, 3, 'saffron');
    dot(x + 8, y - 1, 'paper');
  }
  for (let y = 10; y < 124; y += 39) {
    r(x - 2, y, 26, 7, 'ink');
    r(x - 1, y + 1, 24, 5, 'burnt');
    row(x, y + 1, 22, 'gold');
    row(x, y + 4, 18, 'peach');
  }
  const a = sign > 0 ? x + 22 : x;
  for (let j = 0; j < 37; j++) {
    const t = Math.round(48 - Math.sqrt(1 - ((36 - j) / 36) ** 2) * 48);
    row(sign > 0 ? a : a - t - 1, j, t + 2, 'ink');
    row(sign > 0 ? a : a - t + 1, j, t, 'earth');
  }
  record('Pierced wooden screen', x, 0, 22, 124);
}
function roof(g, q) {
  const { r, row, line, dot, cloth, textile, tether, record } = g;
  lattice(g, 4, 1);
  lattice(g, 294, -1);
  r(0, 0, 320, 6, 'ink');
  r(0, 1, 320, 3, 'burnt');
  row(0, 3, 320, 'gold');
  if (q.level >= 1) {
    for (let i = 0; i < 20; i++) {
      const x = i * 16;
      r(x, 0, 16, 9, 'ink');
      r(x + 1, 9, 14, 3, 'night');
      r(x + 3, 12, 10, 2, 'ink');
      r(x, 0, 16, 8, i % 2 ? cloth[1] : 'sand');
      r(x + 1, 7, 14, 4, i % 2 ? cloth[0] : 'clay');
      r(x + 4, 10, 8, 3, i % 2 ? cloth[0] : 'clay');
      row(x + 1, 1, 1, 'chalk');
      row(x + 1, 6, 14, i % 2 ? cloth[2] : 'paper');
      dot(x + 7, 11, 'chalk');
    }
    record('Striped awning', 0, 0, 320, 14);
  } else for (const x of [25, 265]) textile(x, -4, 30, 15, cloth[0], cloth[1], cloth[2]);
  for (const side of [0, 1]) {
    const a = side ? 198 : 24,
      b = side ? 296 : 122;
    tether(a, side ? 4 : 18, b, side ? 18 : 4, 8, 'ink', (x, y) => {
      if (x >= a + 5 && x <= b - 5 && (x - a) % 13 === 0) {
        r(x - 2, y + 1, 5, 3, 'earth');
        line(x - 2, y + 1, x, y + 5, cloth[1], 2);
        line(x + 2, y + 1, x, y + 5, cloth[2]);
      }
    });
  }
}
function light(g, x) {
  const { r, row, line, oval, dot, record } = g;
  r(x - 1, 5, 3, 23, 'night');
  line(x, 6, x, 28, 'gold');
  oval(x, 29, 4, 4, 'ink');
  oval(x, 29, 2, 2, 'gold');
  r(x - 7, 36, 15, 18, 'ink');
  r(x - 5, 37, 11, 15, 'warm');
  r(x - 4, 39, 9, 12, 'flame');
  r(x - 3, 40, 5, 10, 'paper');
  row(x - 4, 42, 9, 'gold');
  r(x + 1, 39, 1, 13, 'saffron');
  for (let j = 0; j < 7; j++) {
    row(x - j - 2, 30 + j, j * 2 + 5, 'night');
    row(x - j - 1, 31 + j, j * 2 + 3, 'burnt');
    dot(x - 1, 30 + j, 'gold');
  }
  for (const y of [36, 52]) {
    r(x - 9, y, 19, 3, 'ink');
    row(x - 7, y + 1, 14, 'gold');
  }
  r(x - 4, 55, 9, 3, 'earth');
  r(x - 2, 58, 5, 6, 'night');
  r(x - 1, 58, 2, 4, 'gold');
  record('Copper lamp', x - 9, 6, 19, 58);
}
function jug(g) {
  const { r, oval, line, row, dot, record } = g;
  oval(24, 130, 16, 4, 'ink');
  oval(35, 111, 8, 10, 'night');
  oval(35, 111, 6, 8, 'clay');
  oval(35, 111, 4, 6, 'deep');
  oval(22, 116, 13, 16, 'ink');
  oval(22, 116, 11, 15, 'bank');
  oval(20, 114, 10, 13, 'lake');
  r(15, 97, 14, 12, 'ink');
  r(16, 97, 11, 13, 'pool');
  r(17, 99, 3, 13, 'blue');
  r(13, 95, 18, 5, 'night');
  oval(21, 96, 8, 2, 'blue');
  row(16, 95, 11, 'pine');
  row(14, 97, 7, 'aqua');
  for (let j = -10; j <= 10; j++) {
    const y = 114 + Math.round((100 - j * j) / 43);
    dot(22 + j, y, 'aqua');
    dot(22 + j, y + 6, 'aqua');
    if (j % 4 === 0) line(21 + j, y + 2, 23 + j, y + 4, 'gold');
  }
  r(12, 111, 2, 6, 'spray');
  row(15, 126, 12, 'gold');
  record('Water for the queue', 8, 93, 35, 39);
}
function wood(g) {
  const { r, row, dot, rand, cloth, textile } = g;
  r(0, 113, 320, 52, 'night');
  for (let n = 0; n < 4; n++) {
    const y = 114 + 9 * n;
    r(0, y, 320, 8, n % 2 ? 'burnt' : 'earth');
    row(0, y, 320, 'peach');
    for (let j = 0; j < 40; j++)
      row(rand(320), y + rand(5) + 2, 3 + rand(21), j % 3 ? 'clay' : 'deep');
  }
  for (let x = 2; x < 320; x += 17) {
    dot(x, 151, 'paper');
    row(x + 1, 151, 3, 'sand');
  }
  textile(0, 150, 320, 14, cloth[0], cloth[1], cloth[2]);
  for (const x of [0, 246]) {
    r(x, 133, 74, 12, 'deep');
    row(x, 135, 74, 'sand');
    for (let i = 1; i < 72; i += 8) {
      row(x + i, 140, 6, 'earth');
      dot(x + i + 2, 138, 'gold');
    }
  }
}
export function yard(ctx, q, take) {
  const g = workshop(ctx, q, take),
    { r, oval, plant, record } = g;
  beyond(g, q);
  roof(g, q);
  wood(g);
  for (const x of [21, 299]) {
    oval(x, 118, 20, 5, 'night');
    r(x - 11, 94, 23, 25, 'deep');
    r(x - 10, 95, 19, 23, 'burnt');
    r(x - 14, 94, 28, 5, 'ink');
    r(x - 12, 95, 24, 3, 'peach');
    for (let n = -3; n <= 3; n++) {
      const u = x + n * 4,
        v = 76 + g.rand(12);
      g.line(x - 1 + n * 2, 94, u, v, 'forest', 2);
      g.line(x - 2 + n * 2, 92, u - 1, v, 'leaf');
      plant(u, v, 7, 'cedar', q.period === 2 ? 'leaf' : 'pear', n % 2 === 0);
      plant(x + n * 2, 95, 10, 'forest', q.period === 2 ? 'cedar' : 'pear', n % 2 === 0);
    }
    record('Flower pot', x - 14, 65, 28, 55);
  }
  if (q.level > 1) jug(g);
  if (q.level > 2) for (const x of [21, 299]) light(g, x);
}
