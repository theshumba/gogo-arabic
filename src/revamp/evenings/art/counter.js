// Bashir remembers forty trading days in twenty-four customer visits.
// The shop opens from bare slats to small repeat orders, each with its own hook.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, letter, rolls } from '../../art/craft/details.js';
import { post, flysheet, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, table, sill, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, windowBox } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, pine, plum, lagoon, olive, indigo } = threads;

function produce(b, x, y, v, n = 5) {
  const { oval, d, r, rand } = b;
  oval(x, y + 1, 19, 3, ink, 0.3);
  oval(x, y - 2, 17, 5, ink);
  oval(x, y - 4, 16, 5, oak);
  oval(x, y - 5, 15, 4, walnut);
  for (let i = 0; i < n; i++) {
    const a = x - 10 + (i % 5) * 5 + (i >= 5 ? 2 : 0),
      c = y - 7 - 4 * Math.floor(i / 5) - rand(2);
    oval(a, c, 3, 3, ink);
    oval(a, c - 1, 2, 2, v[2]);
    d(a - 1, c - 2, v[4]);
    r(a - 1, c - 4, 3, 1, p.leaf);
  }
  r(x - 13, y - 3, 26, 2, straw);
  d(x - 3, y - 3, ivory);
}
function bottle({ r, d }, x, y, v) {
  r(x - 3, y - 10, 7, 11, ink);
  r(x - 2, y - 14, 5, 5, ink);
  r(x - 2, y - 9, 5, 9, v[1]);
  r(x - 1, y - 13, 3, 6, v[2]);
  r(x - 2, y - 14, 5, 1, oak);
  r(x - 2, y - 7, 5, 3, v[3]);
  d(x - 1, y - 8, ivory);
  d(x - 1, y - 13, ivory);
}
function shelf(b, x, y, w) {
  const { r } = b;
  r(x, y - 2, w, 7, ink);
  r(x + 1, y - 2, w - 2, 2, straw);
  r(x + 1, y, w - 2, 3, timber);
  for (let a of [x + 5, x + w - 10]) {
    r(a, y + 3, 4, 6, walnut);
    r(a, y + 3, 1, 5, oak);
  }
}
function shutters(b, x, y, v) {
  const { r, d } = b;
  r(x - 2, y - 2, 29, 63, ink);
  r(x, y, 25, 58, v[1]);
  for (let i = 0; i < 5; i++) r(x + 1 + i * 5, y, 3, 56, v[2]);
  for (let i of [4, 47]) {
    r(x, y + i, 25, 6, walnut);
    r(x, y + i, 25, 1, oak);
    for (let k = 0; k < 3; k++) d(x + 4 + k * 8, y + i + 3, gilt);
  }
}
function storefront(b, t, j, day) {
  const { r, d, l } = b;
  const open = j + (day ? 1 : 0);
  wall(b, -3, -9, 358, 107, t, pine);
  for (let x of [34, 316]) windowBox(b, x, 29, t, pine);
  r(91, 11, 170, 77, ink);
  for (let i = 0; i < 16; i++) r(95 + 10 * i, 16, 9, 65, walnut);
  shutters(b, 64, 17, pine);
  shutters(b, 262, 17, pine);
  for (let i = 0; i < 2; i++) shelf(b, 96, 39 + i * 24, 158);
  for (let k = 0; k < open; k++) {
    bottle(b, 107 + 11 * k, 35, olive);
    r(224 - k * 10, 53, 6, 5, straw);
    d(226 - k * 10, 55, ivory);
  }
  if (j < 3) {
    for (let a = 0; a < 2; a++) {
      l(176, 17, 123, 31 + a, ink);
      l(176, 17, 225, 31 + a, ink);
    }
    r(124, 30, 103, 28, ink);
    r(125, 31, 101, 26, cedar);
    for (let k = 0; k < 4; k++) r(126, 32 + 6 * k, 99, 5, oak);
    b.oval(164, 43, 6, 6, ink);
    b.oval(164, 43, 3, 3, oak);
    r(168, 41, 27, 4, ink);
    r(185, 43, 3, 7, ink);
    r(191, 43, 3, 7, ink);
    d(160, 39, gilt);
  }
  table(b, 77, 71, 198, 25, pine);
  if (open > 0) letter(b, 136, 72, brick);
  for (let x of [14, 273]) table(b, x, 97, 65, 24, olive);
  for (let k = 0; k < open; k++) bottle(b, 286 + 12 * k, 99, lagoon);
  if (open > 1) produce(b, 46, 100, brick, open);
  for (let x of [48, 302]) lantern(b, x, 74, olive);
}
function sack(b, x, y, v, j) {
  const { oval, r, d, rand } = b;
  oval(x + 1, y, 16, 4, ink, 0.3);
  r(x - 13, y - 17, 27, 15, ink);
  oval(x, y - 3, 13, 4, ink);
  r(x - 12, y - 17, 24, 15, v[2]);
  oval(x, y - 4, 12, 4, v[2]);
  r(x - 11, y - 15, 2, 11, v[3]);
  oval(x, y - 18, 14, 5, ink);
  oval(x, y - 18, 13, 4, v[4]);
  oval(x, y - 18, 11, 3, walnut);
  for (let i = 0; i < 32; i++) d(x + rand(19) - 9, y - 17 - rand(6), j[i % 2 ? 2 : 4]);
  r(x - 12, y - 11, 24, 5, v[0]);
  r(x - 12, y - 10, 24, 2, v[3]);
  d(x, y - 9, ivory);
}
function mill(b, t, j, day) {
  const { r, oval, l, d } = b;
  wall(b, -3, -8, 358, 108, t, brick);
  for (let i = 0; i < 6; i++) {
    const x = 8 + (i % 3) * 38 + (i > 2 ? 223 : 0);
    r(x, 21, 32, 69, walnut);
    r(x + 2, 22, 27, 65, timber);
    for (let y of [26, 56, 77]) r(x, y, 32, 3, oak);
    r(x + 14, 29, 3, 49, cedar);
  }
  for (let x of [113, 240]) post(b, x, 1, 100, ochre);
  oval(176, 46, 47, 43, ink);
  oval(176, 46, 45, 41, oak);
  oval(176, 46, 39, 35, walnut);
  oval(176, 46, 37, 33, timber);
  for (let k = 0; k < 10; k++) {
    const theta = Math.PI * (k / 5 + j / 20 + (day ? 0.03 : 0));
    const a = 176 + 40 * Math.cos(theta),
      c = 46 + 36 * Math.sin(theta);
    l(a, c, 176, 46, ink);
    l(a, c - 1, 176, 45, straw);
    r(a - 3, c - 3, 7, 7, ink);
    r(a - 2, c - 2, 5, 5, oak);
    d(a - 2, c - 2, ivory);
  }
  oval(176, 46, 12, 11, ink);
  oval(176, 45, 10, 9, cedar);
  oval(176, 45, 6, 6, walnut);
  r(176, 42, 35, 6, ink);
  r(176, 42, 34, 3, straw);
  oval(210, 45, 6, 5, ink);
  oval(209, 44, 4, 4, brick[2]);
  for (let x of [8, 260]) {
    for (let i = 0; i < 3; i++) sack(b, x + 13 + i * 30, 91, ochre, [olive, linen, brick][i]);
    for (let i = 0; i < 2; i++) sack(b, x + 27 + i * 30, 114, linen, [plum, olive][i]);
  }
}
function square(b, t, j) {
  for (let x of [10, 298]) {
    post(b, x, 25, 68, brick);
    post(b, x + 41, 25, 68, brick);
    flysheet(b, x - 13, 9, 68, 25, 33, plum, brick);
    table(b, x - 5, 81, 53, 21, plum);
    produce(b, x + 21, 83, plum);
  }
  for (let x of [81, 272]) post(b, x, 26, 74, olive);
  flysheet(b, 65, 5, 222, 30, 82, olive, linen, 1);
  for (let x of [105, 246]) lantern(b, x, 52, indigo, 32);
  table(b, 95, 72, 162, 23, olive);
  for (let k = 0; k < 4; k++)
    produce(b, 116 + 40 * k, 76, [brick, olive, ochre, plum][k], 6 + (k === j ? 3 : 0));
  for (let x of [6, 257]) {
    textile(b, x, 107, 87, 26, olive, ochre);
    for (let i = 0; i < 2; i++) sack(b, x + 21 + 41 * i, 120, linen, [brick, olive][i]);
  }
}

function soup(b, t, j, day) {
  const { r, d, oval } = b;
  wall(b, -4, -8, 361, 104, t, brick);
  for (let x of [24, 316]) sill(b, x, 16, 20, 38, lagoon);
  for (let x of [55, 244]) {
    shelf(b, x, 41, 53);
    shelf(b, x, 65, 53);
    for (let k = 0; k < 3; k++) bottle(b, x + 13 + 13 * k, 38, [brick, olive, lagoon][k]);
    produce(b, x + 26, 62, olive, 6);
  }
  arch(b, 176, 52, 51, 40, t.wall, brick);
  for (let i = 0; i < 8; i++) b.gem(155 + 6 * i, 80, 4 + (i % 3), i % 2 ? brick[3] : gilt);
  oval(176, 70, 29, 11, ink);
  r(147, 53, 59, 17, ink);
  r(149, 53, 55, 16, lagoon[1]);
  oval(176, 68, 27, 10, lagoon[1]);
  r(151, 55, 5, 15, lagoon[2]);
  r(153, 56, 1, 13, lagoon[3]);
  for (let x of [141, 211]) {
    oval(x, 61, 9, 6, ink);
    oval(x, 61, 5, 3, lagoon[3]);
  }
  oval(176, 53, 31, 8, ink);
  oval(176, 52, 30, 7, lagoon[3]);
  oval(176, 52, 27, 5, cedar);
  for (let i = 0; i < 23; i++) d(157 + ((13 * i) % 40), 50 + (i % 5), i % 2 ? olive[3] : gilt);
  for (let x of [163, 176, 190])
    for (let k = 0; k < 17; k++) r(x + 2 * Math.sin(k * 0.45 + j), 45 - k, 2, 1, ivory, 0.42);
  for (let x of [6, 257]) {
    table(b, x, 87, 89, 30, lagoon);
    for (let i = 0; i < 4; i++) {
      const a = x + 14 + 19 * i;
      oval(a, 90, 7, 5, ink);
      oval(a, 89, 6, 5, ivory);
      oval(a, 87, 6, 2, i < j + (day ? 1 : 0) ? cedar : oak);
    }
  }
}
function cart(b, t, j, day) {
  const { r, d, l, oval } = b;
  for (let x of [3, 272]) {
    wall(b, x, 17, 77, 74, t, olive);
    sill(b, x + 21, 35, 36, 28, pine);
    table(b, x + 5, 83, 65, 23, pine);
    rolls(b, x + 14, 85, brick);
    letter(b, x + 43, 84, brick);
  }
  flags(b, 41, 17, 270, 11, olive, brick);
  r(88, 77, 175, 6, ink);
  for (let i = 0; i <= j + (day ? 1 : 0); i++)
    sack(b, 112 + i * 31, 68, linen, [olive, plum, brick, ochre, olive][i]);
  for (let k = 0; k < 3; k++) {
    r(92, 64 + k * 6, 168, 7, walnut);
    r(94, 64 + k * 6, 164, 4, cedar);
    r(94, 64 + k * 6, 164, 1, oak);
  }
  for (let x of [106, 235]) {
    r(x, 41, 7, 43, ink);
    r(x + 1, 42, 5, 40, oak);
    oval(x, 83, 15, 15, ink);
    oval(x, 83, 13, 13, straw);
    oval(x, 83, 10, 10, walnut);
    for (let i = 0; i < 8; i++)
      l(x, 83, x + Math.cos((i * Math.PI) / 4) * 10, 83 + Math.sin((i * Math.PI) / 4) * 10, oak);
    oval(x, 83, 4, 4, ink);
    d(x - 1, 82, ivory);
  }
  flysheet(b, 87, 13, 182, 27, 112, brick, olive, 2);
  for (let x of [25, 305]) for (let i = 0; i < 2; i++) sack(b, x + 28 * i, 123, linen, ochre);
}
function open(b, t, j, day) {
  const { r } = b;
  wall(b, -4, -3, 362, 98, t, pine);
  r(97, 17, 158, 66, ink);
  r(99, 19, 154, 61, walnut);
  for (let y of [44, 66]) shelf(b, 100, y, 152);
  for (let x of [65, 262]) shutters(b, x, 17, pine);
  for (let x of [16, 318]) lantern(b, x + 5, 57, brick);
  for (let i = 0; i < 11; i++) bottle(b, 112 + 13 * i, 41, [olive, brick, lagoon][i % 3]);
  for (let i = 0; i < 4; i++) produce(b, 120 + 38 * i, 63, [brick, ochre, olive, plum][i], 6 + j);
  table(b, 75, 73, 202, 23, pine);
  for (let i = 0; i <= j; i++) letter(b, 137 + 23 * i, 74, brick);
  for (let x of [8, 266]) {
    table(b, x, 98, 77, 25, pine);
    for (let k = 0; k < 2; k++) produce(b, x + 20 + 37 * k, 100, [brick, olive][k], 7);
  }
  if (j === 3 && day) flags(b, 7, 5, 338, 10, olive, brick);
}
export const { composition, scene } = folio(
  'counter',
  ['Bashir', 67],
  [
    ['A key above the shutters', storefront, 'wood', [67, 9, 225, 84]],
    ['The hand mill', mill, 'stone', [111, 3, 132, 86]],
    ['The tomato stall', square, 'sand', [65, 4, 222, 92]],
    ['The kitchen for forty', soup, 'inlay', [124, 2, 105, 89]],
    ['The grocery cart', cart, 'sand', [86, 8, 183, 89]],
    ['The same shop forty days later', open, 'wood', [64, 6, 225, 90]],
  ],
  { mats: [pine, brick, olive, lagoon, indigo, pine], trim: ochre }
);
