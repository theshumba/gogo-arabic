import { paint as p, threads } from '../../art/craft/pixel.js';
import { rolls } from '../../art/craft/details.js';
import { book, table, sill } from './folio.js';
import { session, masonry, column, pointed, potTree, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, azure, olive } = threads;

// The garden as seen from the path. For the ending, the gardeners
// stitch together their measurements on paper. No view from a tower.
function bed(b, t, x, y, w, v, flowers = 7) {
  const { r, rand, d, oval, gem } = b;
  r(x - 1, y - 4, w + 6, 14, shade, 0.3);
  r(x, y - 8, w, 15, t.marble[0]);
  r(x + 1, y - 6, w - 2, 11, t.marble[2]);
  r(x + 1, y - 4, w - 2, 3, t.marble[4]);
  for (let i = 4; i < w - 9; i += 9) {
    r(x + i, y, 7, 4, v[1]);
    gem(x + i + 3, y + 1, 1, v[3]);
  }
  for (let k = 0; k < Math.floor(w * 0.76); k++) {
    let xx = x + 3 + rand(w - 6),
      yy = y - 9 - rand(6);
    oval(xx, yy + 2, 4, 3, t.tree[0]);
    oval(xx - 1, yy, 4, 3, t.tree[1 + rand(3)]);
    r(xx - 1, yy - 3, 3, 1, t.tree[4]);
  }
  for (let i = 0; i < flowers; i++) {
    let xx = x + 4 + Math.floor(((w - 10) * i) / flowers) + rand(3),
      yy = y - 13 - rand(7);
    r(xx, yy, 1, 5, t.tree[3]);
    gem(xx, yy, 2, i % 3 === 0 ? gilt : v[3]);
    d(xx, yy - 1, ivory);
  }
}
function trickle(b, t, x, y, w, h) {
  const { r, d, rand } = b;
  r(x - 3, y, w + 6, h, t.marble[1]);
  r(x - 2, y, w + 4, h, t.marble[4]);
  r(x, y, w, h, t.pool[1]);
  r(x + 2, y + 1, w - 4, h - 3, t.pool[2]);
  for (let i = 0; i < Math.floor((w * h) / 12); i++) {
    let u = x + rand(w - 6),
      a = y + rand(h);
    r(u, a, 2 + rand(4), 1, t.pool[1 + rand(3)]);
    d(u + 2, a, t.pool[3 + rand(2)], 0.64);
  }
}
function pickets(b, t, x, y, n) {
  const { r, l } = b;
  for (let h of [0, -10]) {
    r(x, y + h, 10 * n, 3, walnut);
    r(x, y + h, 10 * n, 1, oak);
  }
  for (let i = 0; i <= n; i++) {
    const u = x + 10 * i;
    r(u - 1, y - 13, 4, 19, timber);
    r(u, y - 14, 2, 18, straw);
    if (i < n) {
      l(u + 2, y, u + 8, y - 9, cedar);
      l(u + 2, y - 9, u + 8, y, cedar);
    }
  }
}
function lane(b, t, j) {
  const { r, oval, l } = b;
  masonry(b, t, 0, 30, 352, 40, t.marble);
  for (let i = 0; i < 5; i++) {
    let x = 29 + i * 73;
    potTree(b, t, x, 76, 40 + (i % 2) * 8, brick, true);
  }
  trickle(b, t, 0, 68, 352, 11);
  for (let x of [0, 201]) pickets(b, t, x, 64, 15);
  for (let i = 0; i < 6; i++) {
    let w = 50 + 2 * i;
    r(176 - w / 2, 62 + i * 4, w, 4, walnut);
    r(177 - w / 2, 62 + i * 4, w - 2, 3, oak);
  }
  for (let x of [20, 220]) bed(b, t, x, 94, 112, brick, 14);
  for (let x of [151, 201]) column(b, t, x, 79, 62, pine);
  r(135, 12, 83, 12, walnut);
  r(137, 13, 79, 5, cedar);
  for (let i = 0; i < 11; i++) {
    let u = 140 + i * 7;
    r(u, 10, 4, 10, walnut);
    r(u + 1, 10, 2, 7, straw);
    oval(u, 21 + (i % 2), 6, 4, t.tree[1]);
    oval(u - 1, 19, 5, 3, t.tree[3]);
    if (i <= j * 3) b.gem(u, 22, 2, gilt);
  }
  l(146, 48, 206, 48, walnut);
  l(146, 51, 206, 51, oak);
}
function seeds(b, t, j) {
  const { r, d, rand } = b;
  masonry(b, t, 0, 0, 352, 77);
  for (let x of [24, 280]) sill(b, x, 18, 48, 36, azure);
  ceiling(b, t, pine);
  for (let i = 0; i < 4; i++) {
    const x = 89 + 45 * i,
      v = [brick, olive, plum, lagoon][i];
    r(x, 16, 40, 48, v[0]);
    r(x + 2, 18, 36, 44, i <= j ? v[3] : t.marble[3]);
    r(x + 4, 20, 32, 40, ivory);
    // Four different arrangements of pressed seed, each mounted in a frame.
    for (let k = 0; k < 3; k++) {
      const xx = x + 8 + k * 11;
      b.l(x + 20, 55, xx, 29 + 4 * (k % 2), pine[1]);
      for (let s = 0; s < i + 2; s++) b.oval(xx + rand(5) - 2, 35 - 2 * s, 2, 3, v[2 + (s % 2)]);
      d(xx, 30, v[4]);
    }
    r(x + 9, 51, 12 + rand(6), 2, timber);
  }
  table(b, 18, 75, 72, 16, brick);
  table(b, 262, 75, 72, 16, plum);
  for (let x of [24, 47, 70, 268, 291, 314]) {
    b.oval(x + 5, 77, 10, 4, pine[0]);
    b.oval(x + 5, 76, 9, 3, pine[2]);
    for (let i = 0; i < 24; i++) d(x + rand(14) - 2, 74 + rand(4), rand(2) ? gilt : oak);
  }
  for (let x of [101, 179]) bed(b, t, x, 84, 71, mulberry, 5);
}
function cords(b, t, j) {
  const { r, d, l, gem } = b;
  masonry(b, t, 0, 0, 352, 71, t.marble);
  ceiling(b, t, lagoon, 1);
  for (let x of [16, 269]) {
    sill(b, x, 22, 66, 44, indigo);
    potTree(b, t, x + 32, 87, 32, brick);
  }
  r(93, 14, 166, 64, ink);
  r(95, 16, 162, 60, oak);
  r(99, 19, 154, 55, indigo[0]);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) d(112 + 16 * i, 25 + k * 14, azure[3]);
  for (let [i, pts] of [
    [
      [112, 25],
      [240, 25],
      [240, 67],
    ],
    [
      [112, 25],
      [112, 67],
      [240, 67],
    ],
    [
      [144, 39],
      [208, 39],
      [208, 53],
    ],
    [
      [144, 39],
      [144, 53],
      [208, 53],
    ],
  ].entries()) {
    if (i <= j) {
      for (let k = 1; k < 3; k++) l(...pts[k - 1], ...pts[k], i % 2 ? ivory : brick[3]);
      for (let a of pts) gem(...a, 2, gilt);
    }
  }
  table(b, 104, 78, 144, 14, lagoon);
  for (let i = 0; i < 4; i++) {
    const x = 126 + i * 32,
      v = i % 2 ? brick : pine;
    r(x - 7, 69, 14, 11, walnut);
    r(x - 5, 69, 10, 10, v[2]);
    for (let k = 0; k < 3; k++) l(x - 4, 69 + 3 * k, x + 4, 72 + 3 * k, v[4]);
  }
}
function missing(b, t, j) {
  const { r, d, l } = b;
  masonry(b, t, 0, 19, 352, 50, t.plaster);
  for (let i = 0; i < 5; i++) {
    let x = 34 + i * 71;
    pointed(b, x, 67, 26, 53, lagoon);
    hanging(b, x, 20, 32, brick);
  }
  trickle(b, t, 116, 72, 120, 15);
  for (let x of [29, 320]) potTree(b, t, x, 80, 35, indigo, true);
  for (let x of [4, 230]) bed(b, t, x, 90, 117, brick, 11);
  for (let i = 0; i < 3; i++) {
    let x = 139 + 36 * i;
    b.oval(x, 79, 13, 4, t.pool[0]);
    b.oval(x, 77, 12, 3, olive[2]);
    d(x + 7, 77, olive[3]);
    if (i < j) b.gem(x, 75, 3, ivory);
  }
  for (let x of [75, 274]) {
    r(x, 24, 4, 48, cedar);
    d(x, 24, gilt);
    l(x, 22, 174, 67, straw);
  }
}
function strips(b, t, j) {
  const { r, l, d } = b;
  masonry(b, t, 0, 0, 352, 74, t.marble);
  ceiling(b, t, pine);
  for (let x of [12, 267]) {
    sill(b, x, 27, 73, 39, plum);
    hanging(b, x + 36, 12, 30, mulberry);
    table(b, x, 69, 74, 19, plum);
    book(b, x + 26, 73, pine, j);
    rolls(b, x + 51, 75, brick);
  }
  for (let i = 0; i < 4; i++) {
    let x = 95 + i * 42,
      y = i <= j ? 17 : 22 + 5 * (i % 2);
    r(x + 3, y + 4, 39, 52, shade, 0.5);
    r(x, y, 39, 52, walnut);
    r(x + 2, y, 35, 52, ivory);
    for (let k = 0; k < 5; k++) {
      r(x + 5, y + 7 + k * 9, 28, 1, straw);
      r(x + 5 + k * 7, y + 2, 1, 47, straw);
    }
    for (let a = 0; a < 3; a++) {
      const xx = x + 8 + 10 * a;
      l(xx, y + 13 + ((i + a) % 4) * 3, xx, y + 32, olive[1]);
      if (a === i % 3) d(xx, y + 35, brick[1]);
    }
    r(x + 16, y - 2, 6, 6, brick[1]);
    d(x + 17, y, ivory);
  }
  bed(b, t, 108, 90, 136, pine, 18);
}
function map(b, t, j) {
  const { r, d, oval, l } = b;
  masonry(b, t, 0, 32, 352, 37, t.marble);
  for (let x of [40, 311]) {
    potTree(b, t, x, 83, 50, azure, true);
    bed(b, t, x - 31, 91, 62, mulberry, 10);
  }
  // Their scale drawing. Read right to left: two dot beds below,
  // the short raised bed above the first ba and two curls above the last.
  r(78, 7, 196, 77, walnut);
  r(80, 8, 192, 74, oak);
  r(82, 10, 188, 69, ivory);
  for (let x = 86; x < 269; x += 8) r(x, 11, 1, 67, straw, 0.6);
  for (let y = 13; y < 78; y += 8) r(83, y, 186, 1, straw, 0.6);
  const paths = [
    [
      [248, 40],
      [248, 50],
      [243, 55],
      [191, 55],
      [187, 51],
      [187, 23],
    ],
    [
      [166, 41],
      [166, 50],
      [159, 55],
      [119, 55],
      [105, 51],
      [101, 45],
      [102, 39],
    ],
    [
      [235, 32],
      [249, 25],
    ],
    [
      [127, 31],
      [135, 28],
      [137, 24],
      [135, 21],
      [132, 21],
      [130, 24],
      [132, 28],
      [142, 28],
      [145, 24],
      [143, 21],
      [140, 21],
    ],
  ];
  for (let [i, path] of paths.entries()) {
    const v = i > 1 ? mulberry : pine;
    if (i > j) continue;
    for (let n = 1; n < path.length; n++) {
      const [ax, ay] = path[n - 1],
        [cx, cy] = path[n],
        size = Math.max(Math.abs(cx - ax), Math.abs(cy - ay));
      for (let k = 0; k <= size; k++) {
        const x = ax + ((cx - ax) * k) / size,
          y = ay + ((cy - ay) * k) / size;
        r(x - 1, y - 1, i > 1 ? 3 : 6, i > 1 ? 3 : 5, v[1]);
        l(x, y, x + (i > 1 ? 0 : 2), y, v[3]);
      }
    }
  }
  for (let x of [244, 134])
    if (x > 140 || j > 0) {
      b.gem(x, 68, 5, pine[1]);
      b.gem(x, 68, 3, pine[3]);
      d(x, 67, ivory);
    }
  for (let x of [91, 261]) for (let y of [16, 70]) oval(x, y, 2, 2, brick[2]);
  r(70, 5, 212, 5, walnut);
  r(70, 6, 212, 2, straw);
  for (let x of [73, 279]) r(x - 3, 5, 5, 82, timber);
}

export const { composition, scene } = session(
  'arbour',
  ['Naima', 278],
  [
    ['A little bridge of lemons', lane, 'sand', [120, 9, 102, 86]],
    ['Four painted seed labels', seeds, 'wood', [89, 16, 175, 46]],
    ['Measuring lines in two colours', cords, 'stone', [93, 14, 166, 64]],
    ['An interruption in the water', missing, 'sand', [75, 21, 201, 68]],
    ['The survey in strips', strips, 'wood', [94, 14, 169, 65]],
    ['Above the garden at last', map, 'sand', [70, 5, 212, 82]],
  ],
  [pine, olive, indigo, azure, plum, pine],
  false
);
