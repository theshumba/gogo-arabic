import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls } from '../../art/craft/details.js';
import { book, table, stands, sill } from './folio.js';
import { caseBox } from './wadi.js';
import { session, masonry, column, pointed, seat, potTree, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, azure } = threads;

// Real doors have a dark step and two hinges. Badia's painted door
// ends one pixel above the paving and its chalk transoms aren't quite straight.
function panel(b, x, y, v, j, real = false) {
  const { r, gem, oval, d, l } = b;
  if (real) {
    oval(x + 4, y, 28, 4, shade, 0.3);
    r(x - 23, y - 2, 47, 5, ink);
    r(x - 21, y - 2, 43, 3, straw);
  }
  pointed(b, x, y - 1, 21, 56, v, real ? ink : v[2]);
  const left = x - 14,
    right = x + 14;
  for (let i = 0; i < 7; i++) {
    const a = left + i * 4,
      hh = 39 - Math.abs(i - 3) * 3;
    r(a, y - 1 - hh, 3, hh, v[2]);
    r(a, y - 1 - hh, 1, hh, v[3]);
    if (real) d(a, y - 26, gilt);
  }
  for (let h of [9, 28]) {
    r(left, y - h, 28, 3, v[1]);
    r(left, y - h, 27, 1, v[3]);
    d(left + 3, y - h + 1, ivory);
  }
  if (real)
    for (let h of [9, 29]) {
      r(left - 4, y - h, 10, 4, walnut);
      d(left + 2, y - h + 1, gilt);
    }
  for (let i = 0; i <= j; i++) gem(x - 9 + i * 6, y - 6, 1, gilt);
  oval(right - 5, y - 18, 3, 3, ink);
  oval(right - 5, y - 18, 2, 2, gilt);
  d(right - 6, y - 19, ivory);
  if (!real) {
    l(right - 11, y - 26, right - 1, y - 39, ivory, 0.58);
    l(left + 1, y - 22, left + 5, y - 33, ivory, 0.36);
    r(x - 13, y - 3, 29, 2, v[1]);
    d(right - 3, y - 2, ivory);
    d(left + 6, y - 4, v[4]);
  }
}
function first(b, t, j) {
  masonry(b, t, 0, 0, 352, 73);
  ceiling(b, t, indigo, 0);
  for (let x of [13, 111, 241, 339]) column(b, t, x, 78, 65, lagoon);
  panel(b, 176, 74, azure, j);
  for (let x of [61, 289]) {
    sill(b, x - 25, 24, 50, 33, indigo);
    potTree(b, t, x, 93, 36, brick);
  }
  table(b, 92, 77, 44, 16, pine);
  for (let i = 0; i < 4; i++) {
    let x = 98 + i * 9,
      v = [azure, pine, plum, brick][i];
    b.r(x, 74, 7, 6, ink);
    b.r(x + 1, 74, 5, 3, v[3]);
    b.r(x + 1, 77, 5, 2, v[1]);
  }
}

function queue(b, t, j) {
  const { r, d, oval } = b;
  masonry(b, t, 0, 24, 352, 48, t.marble);
  masonry(b, t, 126, 1, 101, 74);
  for (let x = 2; x < 350; x += 16)
    if (x < 126 || x > 221) {
      r(x, 17, 11, 9, t.marble[1]);
      r(x, 16, 9, 7, t.marble[3]);
      r(x, 16, 9, 2, t.marble[4]);
    }
  panel(b, 176, 73, azure, 3);
  for (let x of [76, 276]) panel(b, x, 71, brick, 1, true);
  for (let i = 0; i < 5; i++) {
    const x = 61 + 45 * i,
      y = 80 + 3 * i;
    oval(x + 3, y, 7, 2, shade, 0.36);
    r(x - 1, y - 18, 3, 18, ink);
    r(x, y - 17, 1, 17, oak);
    b.gem(x, y - 18, 3, walnut);
    b.gem(x, y - 18, 2, gilt);
    if (i < 4)
      for (let k = 0; k < 45; k++) {
        const h = y - 13 + Math.round(7 * Math.sin((k / 45) * Math.PI) + k / 15);
        r(x + k, h, 1, 3, brick[1]);
        d(x + k, h, brick[3]);
      }
  }
  for (let i = 0; i <= j; i++) {
    let x = 294 - i * 23;
    oval(x, 99, 10, 3, shade, 0.4);
    caseBox(b, x - 9, 96, [pine, plum, brick, azure][i], 19);
  }
}
function drafts(b, t, j) {
  masonry(b, t, 0, 0, 352, 74, t.marble);
  ceiling(b, t, pine);
  for (let x of [35, 316]) {
    sill(b, x - 19, 24, 38, 29, plum);
    hanging(b, x, 10, 49, brick);
  }
  for (let i = 0; i < 4; i++) {
    const x = 89 + 57 * i,
      v = [brick, plum, pine, azure][i];
    b.r(x - 24, 14, 50, 55, shade, 0.4);
    b.r(x - 26, 12, 50, 55, i === j ? ivory : gilt);
    b.r(x - 24, 14, 46, 51, i === j ? azure[1] : oak);
    b.r(x - 23, 15, 44, 49, ivory);
    pointed(b, x, 61, 15, 41, v, v[2]);
    for (let z = -9; z <= 9; z += 5) {
      b.r(x + z, 36, 2, 23, v[1]);
      b.d(x + z, 53, gilt);
    }
    b.gem(x + 6, 47, 2, gilt);
  }
  table(b, 55, 73, 236, 16, indigo);
  for (let x of [74, 115, 169, 236, 272]) rolls(b, x, 79, pine);
}

function petitions(b, t, j) {
  masonry(b, t, 0, 0, 352, 68);
  ceiling(b, t, mulberry);
  for (let x of [63, 289]) sill(b, x - 35, 19, 70, 28, azure);
  for (let i = 0; i < 4; i++) {
    const x = 109 + i * 35;
    b.r(x, 21, 28, 40, walnut);
    b.r(x + 1, 22, 26, 38, i <= j ? ivory : oak);
    if (i <= j) {
      for (let k = 0; k < 6; k++) b.r(x + 5, 27 + k * 4, 7 + b.rand(12), 1, timber);
      b.gem(x + 18, 53, 4, brick[1]);
      b.d(x + 18, 52, gilt);
    }
  }
  for (let x of [8, 226]) {
    table(b, x, 66, 117, 22, plum);
    for (let i = 0; i < 3; i++) stands(b, x + i * 36 + 6, 64, 4, [brick, indigo, pine][i]);
  }
  seat(b, 176, 88, brick, true);
}

function orchard(b, t, j) {
  const { r, d, rand, oval } = b;
  masonry(b, t, 0, 36, 352, 34, t.marble);
  masonry(b, t, 121, 4, 110, 69);
  braid(b, 120, 4, 111, lagoon, plum);
  panel(b, 176, 73, pine, 3);
  for (let x of [58, 292]) {
    oval(x + 8, 92, 46, 5, shade, 0.38);
    r(x - 41, 74, 81, 17, t.marble[0]);
    r(x - 40, 76, 79, 10, t.marble[3]);
    braid(b, x - 39, 82, 76, azure, brick);
    for (let i = 0; i < 58; i++) {
      const u = x - 36 + rand(72),
        y = 75 - rand(8);
      oval(u, y, 4, 3, t.tree[rand(3) + 1]);
      d(u - 2, y - 3, t.tree[4]);
      if (!rand(5)) b.gem(u, y - 4, 2, i % 3 ? ivory : brick[3]);
    }
    potTree(b, t, x, 78, 48, indigo, true);
  }
  for (let x of [128, 224]) {
    let u = x > 176 ? 1 : -1;
    for (let i = 0; i < 43; i++) {
      let a = x - u * Math.floor(i / 9),
        yy = 10 + i;
      d(a, yy, t.tree[0]);
      if (i % 3 === 0) {
        oval(a + rand(5) - 2, yy, 2, 2, t.tree[rand(3) + 1]);
        d(a, yy, t.tree[4]);
      }
    }
  }
  for (let i = 0; i <= j; i++) {
    let x = 96 + i * 49;
    oval(x, 79, 7, 3, t.marble[1]);
    oval(x, 78, 6, 2, azure[2]);
    d(x - 3, 77, ivory);
  }
}
function doubleDoor(b, t, j) {
  const { r, oval, d } = b;
  masonry(b, t, 0, 0, 352, 70);
  ceiling(b, t, azure);
  panel(b, 115, 71, azure, 3);
  panel(b, 237, 71, azure, 3, true);
  // The painted door can never open. The new one next to it gradually does.
  let w = [2, 8, 16, 26][j];
  const { rand } = b;
  for (let x = 0; x < w; x++) {
    const y = 28 + Math.round(0.038 * (13 - x) * (13 - x));
    r(224 + x, y, 1, 70 - y, ink);
    r(224 + x, y + 2, 1, 69 - y, t.sky[6]);
    r(224 + x, 48, 1, 16, t.plaster[2]);
    d(224 + x, 48, gilt);
    r(224 + x, 57, 1, 12, t.wall[3]);
    const tr = 42 + Math.round(Math.sin(x * 0.7) * 3) + rand(4);
    r(224 + x, tr, 1, 57 - tr, t.tree[2]);
    r(224 + x, tr, 1, 4, t.tree[3]);
    d(224 + x, tr, t.tree[4]);
    if (x % 4 === 1) d(224 + x, tr + 5, gilt);
    if (x === w - 1) r(224 + x, y + 2, 2, 67 - y, walnut);
  }
  if (j === 3) {
    r(238, 48, 2, 11, walnut);
    oval(239, 60, 5, 1, t.tree[1], 0.45);
    for (let i = 0; i < 5; i++) r(234 - i, 61 + i * 2, 6 + i * 2, 2, i % 2 ? straw : ivory);
  }
  for (let i = 0; i < w; i++) r(225 + i, 70, 1, Math.round(12 + i / 3), ivory, 0.5);
  for (let x of [31, 175, 321]) column(b, t, x, 79, 67, indigo);
  for (let x of [70, 281]) hanging(b, x, 13, 40, brick);
  for (let x of [21, 275]) {
    table(b, x, 85, 56, 17, plum);
    book(b, x + 20, 91, azure, j);
    letter(b, x + 35, 86, brick);
  }
  for (let i = 0; i <= j; i++) {
    oval(169 + i * 5, 64 + (i % 2), 1, 1, pine[3]);
    d(169 + i * 5, 63, gilt);
  }
}

export const { composition, scene } = session(
  'mural',
  ['Badia', 270],
  [
    ['A handle that does not turn', first, 'inlay', [135, 12, 84, 62]],
    ['The queue at the third door', queue, 'stone', [56, 12, 252, 84]],
    ['Four studies in chalk', drafts, 'wood', [62, 12, 221, 55]],
    ['The keeper of requests', petitions, 'wood', [109, 21, 135, 67]],
    ['The green duplicate', orchard, 'sand', [121, 4, 110, 69]],
    ['Twins, one opening', doubleDoor, 'stone', [91, 12, 170, 70]],
  ],
  [azure, brick, indigo, mulberry, pine, azure],
  false
);
