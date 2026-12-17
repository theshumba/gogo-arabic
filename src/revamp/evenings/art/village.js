// Tasnim's dictionary contains a village. The square is also her first
// lesson. A spring, a balance, date ladders and a loom give each word a place.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, fronds, letter, rolls, thread, textile } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, arch, sill, table, book, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { indigo, lagoon, brick, plum, olive, azure, pine } = threads;
const { wall, light, windowBox, pottery, basket, roll } = sitting;
function spring(b, t, j, day) {
  const { r, d, oval, rand } = b;
  for (let x of [5, 266]) {
    wall(b, x, 10, 80, 84, t, azure);
    windowBox(b, x + 39, 37, t, azure);
  }
  for (let x of [13, 318]) {
    pottery(b, x, 101, pine);
    fronds(b, x, 82, t.palm);
  }
  oval(168, 82, 86, 11, ink);
  oval(168, 80, 84, 10, gilt);
  oval(168, 80, 78, 8, t.pool[1]);
  oval(168, 79, 73, 6, t.pool[2]);
  for (let i = 0; i < 47; i++) r(105 + rand(113), 77 + rand(6), rand(6) + 2, 1, t.pool[rand(5)]);
  r(159, 18, 18, 64, ink);
  r(160, 19, 16, 61, lagoon[1]);
  for (let x of [161, 165, 169]) r(x, 21, 3, 58, lagoon[3]);
  for (let i = 0; i < 3; i++) {
    const wide = 14 + i * 14,
      y = 24 + i * 21;
    for (let k = 0; k < 7; k++) {
      oval(
        168,
        y + 6 - k,
        wide - 2 * (6 - k),
        4,
        [ink, azure[1], azure[3], gilt, lagoon[2], lagoon[3], ivory][k]
      );
    }
    oval(168, y, wide - 4, 3, t.pool[1]);
    for (let x of [169 - wide, 167 + wide]) {
      const rain = i === 2 ? 13 : 20;
      for (let k = 0; k < rain; k++) {
        const a = x + (x < 168 ? -1 : 1) * Math.round(Math.sqrt(k) * 2);
        r(a, y + k, 3, 1, t.pool[2]);
        d(a, y + k, k % 3 === 1 ? ivory : t.pool[3]);
      }
    }
  }
  b.gem(168, 12, 7, ink);
  b.gem(168, 11, 6, gilt);
  b.gem(168, 11, 4, azure[2]);
  b.gem(168, 11, 2, p.mist);
  for (let i = 0; i < 4; i++) {
    const x = i < 2 ? 39 + i * 30 : 273 + (i - 2) * 31,
      y = 117 + 9 * (i % 2);
    pottery(b, x, y, i === j ? azure : ochre);
    if (i === j || day) r(x - 4, y - 19, 9, 1, t.pool[3]);
  }
}
function scale(b, t, j, day) {
  const { r, d, oval, l } = b;
  wall(b, -3, 1, 100, 93, t, olive);
  sill(b, 16, 19, 57, 36, lagoon);
  wall(b, 211, 8, 144, 88, t, azure);
  post(b, 110, 21, 72);
  post(b, 340, 22, 74);
  flysheet(b, 92, 1, 252, 24, 122, brick, azure, 2);
  table(b, 4, 86, 91, 30, olive);
  for (let i = 0; i < 5; i++) {
    const x = 16 + i * 16;
    oval(x, 85, 9, 6, walnut);
    oval(x, 82, 9, 5, [brick, ochre, olive, plum, azure][i][2]);
    for (let u = 0; u < 6; u++)
      d(x + u - 3, 79 + (u % 2), [brick, ochre, olive, plum, azure][i][4]);
  }
  table(b, 237, 87, 104, 36, brick);
  post(b, 283, 24, 69, azure);
  const dy = day ? 0 : [4, -4, 6, -6][j];
  for (let i = 0; i < 3; i++) l(238, 36 + dy + i, 328, 36 - dy + i, [ink, gilt, walnut][i]);
  for (let s of [-1, 1]) {
    const x = 283 + s * 40,
      y = 37 - s * dy;
    for (let d of [-13, 0, 13]) l(x, y, x + d, y + 31, walnut);
    oval(x, y + 31, 15, 5, ink);
    oval(x, y + 30, 14, 4, gilt);
    if (s > 0) for (let k = 0; k <= j; k++) r(x - 10 + 5 * k, y + 24, 4, 7, indigo[k + 1]);
    else {
      oval(x, y + 28, 10, 4, cedar);
      oval(x - 1, y + 27, 8, 3, straw);
    }
  }
  b.gem(283, 37, 6, walnut);
  b.gem(283, 37, 5, gilt);
  b.gem(283, 37, 2, azure[1]);
  basket(b, 52, 131, true);
  lantern(b, 118, 49, plum, 25);
}
function dateTree(b, t, x, y, h, n) {
  const { r, d, l, oval } = b;
  oval(x + 1, y, 17, 4, ink, 0.35);
  r(x - 5, y - h, 11, h, ink);
  for (let i = 0; i < h; i += 5) {
    r(x - 4, y - i - 5, 8, 5, walnut);
    r(x - 3, y - i - 4, 5, 4, cedar);
    l(x - 4, y - i - 2, x + 1, y - i, oak);
    d(x + 2, y - i - 2, straw);
  }
  y -= h;
  for (let j = 0; j < 8; j++) {
    const s = j % 2 ? 1 : -1,
      width = 24 + j * 2,
      drop = 12 - j * 4;
    for (let k = 0; k < width; k++) {
      const v = k / width;
      const a = x + s * k,
        h = y + Math.round(v * drop - 48 * v * (1 - v));
      r(a, h, 1, 5, t.palm[0]);
      r(a, h, 1, k % 3 === 0 ? 8 : 4, t.palm[2]);
      d(a, h, k % 2 ? t.palm[3] : t.palm[4]);
    }
  }
  for (let k = 0; k < n; k++) {
    const a = x - 13 + (k % 2) * 25 + Math.floor(k / 2) * 5;
    l(x, y - 1, a, y + 6, oak);
    oval(a, y + 10 + Math.floor(k / 2) * 7, 4, 6, walnut);
    for (let i = 0; i < 4; i++)
      r(a - 3 + (i % 2) * 3, y + 5 + Math.floor(k / 2) * 7 + i * 2, 3, 3, i % 2 ? oak : brick[3]);
  }
}
function grove(b, t, j) {
  const { l, r, d, rand } = b;
  for (let x = 0; x < 352; x++) r(x, 69 + Math.round(3 * Math.sin(x / 40)), 1, 23, t.palm[1]);
  for (let i = 0; i < 240; i++) {
    const x = rand(352),
      y = 71 + rand(20);
    r(x, y, 4, 2, t.palm[rand(4)]);
    d(x + 1, y - 1, t.palm[4]);
  }
  for (const [x, y, h] of [
    [27, 92, 56],
    [225, 88, 46],
    [113, 90, 48],
    [303, 108, 71],
    [63, 112, 69],
  ])
    dateTree(b, t, x, y, h, 4 - j);
  for (let k = 0; k < 11; k++) l(58 + k * 3, 51 + k * 6, 73 + k * 3, 51 + k * 6, straw);
  for (let i of [0, 15]) {
    l(56 + i, 47, 89 + i, 113, ink);
    l(57 + i, 47, 90 + i, 113, oak);
  }
  for (let x of [18, 48, 275, 325]) basket(b, x, 121 + (x % 9), true);
}
function loom(b, t, j, day) {
  const { r, l, d } = b;
  wall(b, -9, -15, 371, 108, t, plum);
  windowBox(b, 179, 28, t, plum);
  for (let x of [26, 114, 233, 321]) post(b, x, 6, 95, brick);
  const v = [plum, azure, brick, lagoon][j];
  for (let x of [26, 233]) {
    for (let y of [9, 68, 84]) {
      r(x - 7, y, 103, 6, walnut);
      r(x - 7, y, 103, 3, straw);
    }
    for (let i = 0; i < 39; i++) {
      r(x + 6 + i * 2, 15, 1, 68, i % 3 ? straw : v[3]);
      d(x + 6 + i * 2, 16, ivory);
    }
  }
  textile(b, 32, 18, 76, 61, v, brick);
  const y = 54 - j * 6 - (day ? 7 : 0);
  textile(b, 239, y, 76, 82 - y, v, plum);
  for (let k = 0; k < 3; k++) l(279, y - 4 + k, 303, y - 6 + k, [ink, gilt, cedar][k]);
  lantern(b, 134, 47, indigo);
  lantern(b, 209, 47, azure);
  table(b, 14, 103, 80, 23, plum);
  table(b, 257, 103, 81, 23, azure);
  for (let i = 0; i < 6; i++) {
    thread(b, 20 + i * 12, 99, [plum, brick, azure, lagoon, olive, ochre][i]);
    roll(b, 264, 107 - i * 4, [plum, brick, azure, lagoon, olive, ochre][i], 66);
  }
}
function house(b, t, j, day) {
  const { r, d, oval } = b;
  wall(b, -2, 25, 370, 65, t, brick);
  wall(b, 99, -9, 154, 104, t, brick);
  arch(b, 176, 41, 48, 52, t.wall, brick);
  for (let i = 0; i < 7; i++) {
    const x = 148 + i * 9,
      h = Math.round(Math.sqrt(32 ** 2 - (x - 176) ** 2) * 0.65);
    r(x, 33 - h, 5, h, timber);
    r(x + 1, 33 - h, 1, h, gilt);
    d(x + 3, 30, straw);
  }
  braid(b, 136, 30, 81, brick, ochre);
  for (let i = 0; i < 2; i++) {
    const x = 136 + i * 41,
      open = i === j % 2 && day;
    r(x, 35, open ? 8 : 39, 58, walnut);
    for (let k = 0; k < (open ? 1 : 6); k++) {
      r(x + 1 + k * 6, 37, 5, 54, timber);
      r(x + 1 + k * 6, 37, 1, 54, oak);
    }
    if (open) continue;
    for (let y of [42, 72, 85]) {
      r(x, y, 39, 4, ink);
      for (let a = x + 2; a < x + 39; a += 6) d(a, y + 1, gilt);
    }
    oval(x + 12 + (1 - i) * 15, 60, 5, 5, ink);
    oval(x + 12 + (1 - i) * 15, 59, 4, 4, gilt);
    oval(x + 12 + (1 - i) * 15, 59, 2, 2, walnut);
  }
  for (let x of [34, 307]) windowBox(b, x, 50, t, brick);
  for (let x of [111, 240]) light(b, x, 49, indigo);
  for (let x of [14, 78, 289, 321]) {
    pottery(b, x, 111 + (x % 9), azure);
    fronds(b, x, 92 + (x % 9), t.palm);
  }
  for (let x of [27, 283]) textile(b, x, 115, 46, 20, brick, azure);
}
function school(b, t, j, day) {
  const { r, d, l } = b;
  wall(b, -4, -20, 370, 112, t, indigo);
  for (let x of [28, 77, 275, 324]) windowBox(b, x, 19, t, indigo);
  r(110, 2, 132, 84, ink);
  r(112, 4, 128, 80, oak);
  r(114, 6, 124, 76, pine[0]);
  braid(b, 114, 6, 124, indigo, pine);
  // Four picture slips pinned to a writing board. No rasterised Arabic.
  for (let i = 0; i < 4; i++) {
    const x = 120 + 29 * i,
      y = 20,
      w = i === j ? ivory : gilt;
    r(x + 2, y + 2, 24, 36, ink);
    r(x, y, 24, 36, w);
    d(x + 12, y, brick[2]);
    for (let k = 0; k < 3; k++) r(x + 4, y + 20 + k * 4, 14 + (k % 2) * 3, 1, cedar);
    b.gem(x + 12, y + 11, 7, [brick, olive, plum, azure][i][2]);
    b.gem(x + 12, y + 11, 3, straw);
    if (i < j || (day && i === j)) {
      l(x + 7, 66, x + 11, 70, gilt);
      l(x + 11, 70, x + 18, 62, gilt);
    }
  }
  for (let x of [10, 254]) {
    table(b, x, 83, 88, 35, indigo);
    letter(b, x + 8, 81, brick);
    book(b, x + 43, 82, olive, j);
    rolls(b, x + 70, 84, azure);
  }
}
export const { composition, scene } = folio(
  'Tasnim',
  ['Tasnim', 43],
  [
    ['At the village spring', spring, 'stone', [80, 4, 176, 84]],
    ['The saffron scales', scale, 'sand', [238, 21, 109, 89]],
    ['Ladders under the palms', grove, 'sand', [2, 3, 126, 124]],
    ['Opposite looms', loom, 'wood', [15, 9, 319, 81]],
    ['The double door', house, 'stone', [93, 0, 164, 94]],
    ['The village blackboard', school, 'inlay', [110, 2, 132, 84]],
  ],
  { mats: [azure, olive, lagoon, plum, brick, indigo], trim: linen }
);
