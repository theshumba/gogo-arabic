// Murad takes a route from a desert gate to open water. The first four
// nights in each stretch grow a guest list or uncover more of the coast.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, rolls, smallShip } from '../../art/craft/details.js';
import { post, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, table, lantern } from './folio.js';
import { wheel, pile } from './hedgerow.js';
import { dunes, camp, cliff, palm, peg, caseBox, ripples, track, rush, awning } from './wadi.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, indigo, lagoon, olive, azure } = threads;
function entrance(b, t, j, day) {
  const { r, d } = b;
  dunes(b, t, day, 0, 13, 307);
  camp(b, 139, 68, plum);
  camp(b, 206, 70, indigo);
  track(b, 154, 72, 224, 95, 8);
  for (const [x, v] of [
    [58, brick],
    [254, lagoon],
  ]) {
    b.oval(x + 23, 87, 34, 5, shade, 0.55);
    r(x, 18, 40, 70, ink);
    r(x + 1, 19, 37, 67, t.brick[2]);
    r(x + 1, 19, 23, 67, t.wall[2]);
    r(x + 1, 19, 2, 67, t.wall[4]);
    for (let i = 0; i < 6; i++) {
      r(x + 1, 27 + 10 * i, 37, 1, t.brick[1]);
      r(x + 6 + (i % 2) * 14, 19 + 10 * i, 1, 8, t.brick[1]);
      d(x + 4, 23 + 10 * i, straw);
    }
    r(x - 2, 16, 44, 8, ink);
    r(x - 1, 17, 42, 4, v[2]);
    r(x, 17, 39, 1, v[4]);
    for (let i = 0; i < 4; i++) {
      r(x + 1 + i * 10, 10, 7, 7, ink);
      r(x + 2 + i * 10, 11, 5, 6, t.wall[3]);
    }
    r(x + 9, 28, 21, 24, ink);
    r(x + 10, 29, 19, 22, v[1]);
    b.gem(x + 19, 40, 8, v[3]);
    b.gem(x + 19, 40, 6, v[2]);
    b.gem(x + 19, 40, 2, gilt);
    braid(b, x, 65, 40, v, ochre);
  }
  flags(b, 95, 20, 161, 13, lagoon, brick);
  for (let i = 0; i <= j; i++) {
    const x = 18 + i * 18;
    sitting.roll(b, x, 119, brick, 16);
    sitting.roll(b, x + 1, 113, lagoon, 14);
  }
  caseBox(b, 275, 121, lagoon, 48);
  rolls(b, 290, 104, brick);
}
function ferry(b, t, j, day) {
  const { r, l, d } = b;
  dunes(b, t, day, 1, 51, 295);
  camp(b, 47, 64, brick);
  camp(b, 101, 61, olive);
  ripples(b, t, 64, 29, j);
  for (let x of [34, 306]) palm(b, t, x, 98, 69, x < 176 ? 1 : -1);
  for (let x of [98, 253]) post(b, x, 30, 68, lagoon);
  const x = 134 + j * 25;
  l(98, 40, 253, 37, ink);
  l(98, 41, 253, 38, gilt);
  l(x, 41, x, 74, walnut);
  l(x, 42, x + 15, 73, gilt);
  for (let i = 0; i < 9; i++)
    r(
      x - 34 + i,
      72 + i,
      69 - 2 * i,
      1,
      i === 0 || i === 8 ? ink : i === 1 ? gilt : i === 4 ? cedar : timber
    );
  for (let a of [-16, 1, 14]) {
    r(x + a, 65, 14, 8, ink);
    r(x + a + 1, 66, 12, 6, oak);
    r(x + a + 6, 65, 2, 7, walnut);
  }
  for (let i = 0; i < 4; i++) d(x - 22 + i * 15, 77, straw);
  for (let k = 0; k < 4; k++) {
    r(62, 88 + k * 5, 35, 6, walnut);
    r(63, 88 + k * 5, 33, 3, oak);
  }
  peg(b, 59, 113, azure);
  peg(b, 97, 113, azure);
  rush(b, t, 264, 102);
  rush(b, t, 293, 102);
}
function salt(b, t, j, day) {
  const { r, l, rand } = b;
  dunes(b, t, day, 2);
  cliff(b, t, -3, 78, 54, 38, 9);
  cliff(b, t, 297, 72, 60, 48, -11);
  for (let i = 0; i < 3; i++) {
    const y = 62 + i * 11;
    r(0, y, 352, 12, ink);
    r(0, y + 1, 352, 10, ivory);
    r(0, y + 2, 352, 8, i === 1 ? t.pool[3] : t.pool[2]);
    for (let k = 0; k < 25; k++) r(rand(352), y + 2 + rand(8), rand(10) + 3, 1, ivory, 0.52);
  }
  for (const x of [43, 95, 144, 206, 260, 315]) {
    const u = x + Math.round((x - 176) * 0.18);
    for (let i = 0; i < 4; i++) l(x + i, 62, u + i, 95, i === 0 ? ink : i === 1 ? ivory : straw);
  }
  for (let i = 0; i < 4; i++) {
    const x = 61 + i * 77;
    b.oval(x + 2, 88, 22, 4, shade, 0.42);
    if (i > j) continue;
    for (let n = 0; n < 16; n++) {
      const a = 21 - Math.floor(n * 1.1);
      r(x - a, 88 - n, a * 2, 1, linen[4]);
      r(x + 4, 88 - n, a - 3, 1, linen[2]);
      if (n > 3 && n % 3 === 0) r(x + rand(8) - 6, 89 - n, 3, 1, oak, 0.55);
    }
  }
  post(b, 191, 25, 51, brick);
  flags(b, 191, 31, 76, 10, ochre, brick);
  post(b, 267, 31, 46, brick);
  caseBox(b, 18, 126, brick, 56);
  sitting.basket(b, 298, 120, true);
  sitting.basket(b, 316, 127, false);
}
function staircase(b, t, j, day) {
  const { r, d } = b;
  dunes(b, t, day, 3);
  for (const [x, y, w, h, a] of [
    [-6, 81, 122, 76, 18],
    [113, 82, 38, 44, 8],
    [217, 78, 83, 57, -13],
    [289, 92, 72, 73, -4],
  ])
    cliff(b, t, x, y, w, h, a);
  for (let i = 0; i < 9; i++) {
    const x = 152 - i * 4,
      y = 42 + i * 6,
      w = 58 + 6 * i;
    r(x, y, w, 7, ink);
    r(x + 1, y, w - 2, 5, t.brick[1]);
    r(x, y, w, 2, t.wall[3]);
    r(x + 2, y, w - 6, 1, t.wall[4]);
    for (let a = x + 9 + (i % 2) * 7; a < x + w - 3; a += 17) d(a, y + 3, oak);
  }
  for (let i = 0; i < 4; i++) {
    const x = i % 2 ? 233 + i * 4 : 124 - i * 4,
      y = 61 + i * 9;
    post(b, x, y - 25, 25, ochre);
    if (!day && i <= j) sitting.light(b, x, y - 25, brick);
    else b.gem(x, y - 25, 5, i <= j ? lagoon[3] : walnut);
  }
  awning(b, 13, 36, 89, 71, brick);
  post(b, 310, 59, 56);
  lantern(b, 310, 53, plum, 49);
  pile(b, 265, 118, 32, 2);
}
function dock(b, x, y, w) {
  const { r, rand } = b;
  r(x, y, w, 8, ink);
  for (let i = 0; i < w - 3; i += 9) {
    r(x + i, y, 8, 6, cedar);
    r(x + i, y, 8, 2, straw);
    r(x + i + 2, y + 2 + rand(2), 5, 1, walnut);
  }
  for (let i = x + 3; i < x + w - 4; i += 38) peg(b, i, y + 11, lagoon, 16);
}
function drydock(b, t, j, day) {
  const { r, l } = b;
  dunes(b, t, day, 4);
  ripples(b, t, 55, 31, j);
  smallShip(b, 35 + j * 6, 57, azure);
  dock(b, 0, 81, 352);
  for (const x of [90, 258]) {
    post(b, x, 17, 76, ochre);
    wheel(b, x, 24, 11, j, brick);
    r(x - 3, 25, 1, 49, ink);
    r(x + 4, 25, 1, 49, ink);
  }
  r(90, 9, 169, 6, ink);
  r(91, 10, 166, 2, oak);
  for (let i = 0; i < 18; i++)
    r(102 + i, 60 + i, 148 - 2 * i, 1, i % 4 === 0 ? ink : i % 4 === 1 ? oak : timber);
  for (let i = 0; i < 9; i++) {
    const x = 121 + i * 14;
    for (let k = 0; k < 4; k++) l(x + k, 74, x + (i - 4) * 3 + k, 47, k === 1 ? straw : walnut);
  }
  l(91, 24, 111, 61, gilt);
  l(258, 24, 242, 61, gilt);
  for (let i = 0; i <= j; i++) {
    r(106, 58 - i * 4, 139, 4, ink);
    r(106, 58 - i * 4, 139, 2, i % 2 ? oak : cedar);
  }
  pile(b, 13, 120, 72, 4);
  pile(b, 263, 112, 68, 2);
}
function sea(b, t, j, day) {
  const { r, l, oval } = b;
  ripples(b, t, 45, 44, j);
  dock(b, 230, 80, 120);
  smallShip(b, 68 - j * 4, 51, brick);
  smallShip(b, 281 + j * 5, 58, azure);
  const x = 124 + j * 12;
  if (!day) sitting.glow(b, x, 42, 23);
  r(x, 8, 4, 65, ink);
  r(x + 1, 9, 1, 63, oak);
  for (let i = 0; i < 44; i++) {
    const w = Math.floor(6 + i * 0.98);
    r(x + 5, 13 + i, w, 1, ink);
    r(x + 5, 13 + i, w - 2, 1, i < 32 ? ivory : straw);
    if (i % 14 === 4) r(x + 6, 13 + i, w - 4, 1, azure[2]);
    r(
      x - 7 - Math.floor(i * 0.77),
      15 + i,
      Math.floor(i * 0.77) + 4,
      1,
      i < 33 ? brick[3] : brick[2]
    );
  }
  for (let i = 0; i < 12; i++)
    r(
      x - 54 + i,
      63 + i,
      115 - 2 * i,
      1,
      i === 0 ? gilt : i === 3 ? lagoon[2] : i % 4 === 0 ? ink : walnut
    );
  l(x, 7, x - 54, 63, walnut);
  l(x + 3, 10, x + 59, 63, walnut);
  oval(x + 1, 75, 45, 2, shade, 0.5);
  table(b, 11, 96, 68, 20, lagoon);
  rolls(b, 39, 99, brick);
  caseBox(b, 271, 120, azure, 52);
  lantern(b, 312, 53, lagoon, 21);
  post(b, 327, 20, 76, lagoon);
  r(310, 19, 20, 4, ink);
  r(310, 20, 19, 1, gilt);
}
export const { composition, scene } = folio(
  'crossing',
  ['Murad', 169],
  [
    ['The gate of two colours', entrance, 'sand', [58, 9, 236, 78]],
    ['The rope ferry', ferry, 'sand', [97, 36, 159, 50]],
    ['Four salt beds', salt, 'sand', [15, 62, 315, 34]],
    ['The steps in the pass', staircase, 'sand', [114, 38, 125, 55]],
    ['An unfinished hull', drydock, 'wood', [78, 9, 193, 81]],
    ['The first full sail', sea, 'wood', [103, 8, 157, 68]],
  ],
  { hills: true, mats: [brick, indigo, azure, plum, olive, lagoon], trim: ochre }
);
