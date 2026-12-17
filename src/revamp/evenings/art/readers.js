// The cord through the visitors’ volume picks up one new strand in each
// part of town. On the final morning the press opens on a finished cover.
import { paint as p, threads } from '../../art/craft/pixel.js';
import {
  textile,
  braid,
  letter,
  rolls,
  thread,
  fronds,
  smallShip,
} from '../../art/craft/details.js';
import { flysheet, post, ochre } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, book, table, lantern, stands, closed, shades } from './folio.js';
const { wall, stool, pottery, windowBox, roll } = sitting;
const { ink, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { indigo, lagoon, brick, olive, azure, plum } = threads;
function coil(b, x, y, n, t) {
  const { oval, d } = b;
  oval(x, y + 3, n + 1, Math.ceil(n / 2), ink, 0.45);
  for (let i = n; i > 3; i -= 2) {
    oval(x, y, i, Math.ceil(i / 2), i % 4 === 0 ? walnut : t[3]);
  }
  oval(x, y, 3, 2, ink);
  d(x - 4, y + 1, ivory);
}
function hank({ r, oval, d }, x, y, h, t) {
  for (let i = 0; i < 4; i++) {
    oval(x, y, 10 - i * 2, Math.floor(h / 2) - i * 2, [ink, t[3], t[2], t[4]][i]);
  }
  oval(x, y, 3, Math.floor(h / 2) - 7, walnut);
  r(x - 3, y - Math.floor(h / 2), 7, 4, oak);
  r(x - 2, y - Math.floor(h / 2), 5, 2, gilt);
  r(x - 11, y - 2, 23, 5, ink);
  r(x - 10, y - 1, 21, 3, t[2]);
  r(x - 10, y - 1, 15, 1, t[4]);
  d(x - 8, y + 1, ivory);
}
function bookshop(b, t, j, day) {
  wall(b, -3, -6, 360, 103, t, brick);
  for (let x of [12, 249]) {
    for (let i = 0; i < 3; i++) stands(b, x, 43 + 20 * i, 12, brick);
  }
  post(b, 108, 22, 75, brick);
  post(b, 237, 22, 75, brick);
  flysheet(b, 1, -7, 350, 28, 154, plum, brick, 2);
  braid(b, 112, 35, 119, olive, plum);
  for (let i = 0; i < 3; i++) hank(b, 127 + i * 42, 56, 37, shades[i + j]);
  table(b, 8, 85, 89, 36, plum);
  table(b, 263, 85, 81, 36, indigo);
  for (let i = 0; i < 4; i++) closed(b, 14, 81 - i * 7, 31, shades[(i + 2) % 6]);
  book(b, 72, 87, azure, j);
  rolls(b, 273, 86, indigo);
  coil(b, 316, 83, 16, ochre);
  if (day) letter(b, 293, 84, indigo);
}
function carpenter(b, t, j, day) {
  const { r, d, l } = b;
  wall(b, -4, 5, 116, 85, t, olive);
  windowBox(b, 43, 32, t, brick);
  for (let x of [134, 267, 331]) post(b, x, 12, 85, olive);
  for (let k = 0; k < 4; k++) {
    r(118, 12 + k * 3, 232, 3, [ink, oak, cedar, timber][k]);
    l(135, 41 + k, 155, 22 + k, [ink, oak, cedar, timber][k]);
    l(312, 22 + k, 332, 42 + k, [ink, oak, cedar, timber][k]);
  }
  for (let x of [212, 248, 303]) lantern(b, x, 42, olive, 21);
  for (let i = 0; i < 3; i++) {
    const x = 245 + i * 32;
    r(x, 84, 25, 26, ink);
    r(x + 2, 86, 21, 20, timber);
    for (let y of [87, 99]) r(x + 2, y, 21, 2, oak);
    l(x + 3, 102, x + 19, 89, cedar);
  }
  table(b, 6, 78, 95, 36, brick);
  for (let i = 0; i < 4; i++) {
    const x = 13 + j * 5,
      w = 70 - 5 * i,
      y = 75 - 6 * i;
    r(x, y, w, 6, walnut);
    r(x + 1, y, w - 2, 4, oak);
    d(x + 2, y + 2, gilt);
    for (let a = 7; a < w; a += 7) r(x + a, y, 1, 3, ink);
  }
  for (let x of [18, 53, 88]) coil(b, x, 123, 14, ochre);
  if (day) book(b, 292, 87, olive, j);
}
function quay(b, t, j) {
  const { r, l, d, oval, rand } = b;
  r(0, 49, 352, 45, t.pool[1]);
  r(0, 57, 352, 34, t.pool[2]);
  for (let i = 0; i < 112; i++) r(rand(340), 49 + rand(41), rand(13) + 3, 1, t.pool[rand(5)]);
  for (let x of [15, 176, 287 + j * 5, 325])
    smallShip(b, x, 61, [azure, brick, lagoon, plum][x % 4]);
  for (let y = 0; y < 18; y++) {
    const x = 25 + y * 2;
    r(x, 60 + y, 121 - 4 * y, 1, y < 2 ? gilt : y < 8 ? timber : walnut);
    d(x + 3, 60 + y, straw);
  }
  post(b, 86, 2, 60, azure);
  l(86, 7, 35, 60, ink);
  l(86, 9, 134, 60, ink);
  for (let i = 0; i < 40; i++) {
    const h = 40 - i,
      x = 81 - i,
      y = 13 + i;
    r(x, y, 1, h, ink);
    r(x, y + 2, 1, h - 2, (i + j * 5) % 13 < 2 ? azure[3] : ivory);
  }
  l(42, 53, 81, 53, oak);
  l(49, 49, 84, 48, azure[2]);
  for (let x of [30, 82, 252, 330]) {
    post(b, x, 71, 36, azure);
    for (let i = 0; i < 3; i++) oval(x, 84 + i * 4, 6, 2, i === 1 ? walnut : gilt);
  }
  for (let i = 0; i < 3; i++) {
    l(82, 87 + i, 252, 88 + i, [ink, oak, gilt][i]);
    l(30, 78 + i, 72, 64 + i, [ink, straw, oak][i]);
  }
  coil(b, 56, 123, 20, ochre);
  coil(b, 293, 115, 24, ochre);
}
function ropewalk(b, t, j) {
  const { r, d } = b;
  wall(b, -5, -4, 93, 97, t, indigo);
  wall(b, 262, -4, 103, 97, t, plum);
  for (let x of [20, 58, 289, 327]) hank(b, x, 46, 50, shades[(x + j) % 6]);
  for (let x of [101, 246]) post(b, x, 7, 88, indigo);
  for (let x = 104; x < 244; x++)
    for (let k = 0; k < 3; k++) {
      const y = 41 + Math.round(Math.sin((x + j * 8) / 11 + k * 2.1) * 8);
      r(x, y, 1, 5, ink);
      r(x, y + 1, 1, 3, [azure, brick, ochre][k][2]);
      d(x, y + 1, [azure, brick, ochre][k][4]);
    }
  for (let x of [7, 260]) {
    table(b, x, 85, 84, 34, plum);
    for (let i = 0; i < 6; i++) thread(b, x + i * 12 + 8, 80, shades[i]);
    roll(b, x + 13, 126, olive, 56);
    roll(b, x + 12, 120, plum, 53);
  }
}
function courtyard(b, t, j) {
  const { oval, d } = b;
  wall(b, -3, 23, 111, 69, t, lagoon);
  wall(b, 239, 13, 121, 82, t, plum);
  for (let x of [27, 80, 271, 327]) windowBox(b, x, 46, t, lagoon);
  oval(172, 84, 66, 10, ink);
  oval(172, 82, 65, 9, gilt);
  oval(172, 81, 60, 8, t.pool[2]);
  for (let i = 0; i < 6; i++) {
    const x = 120 + 18 * i,
      y = 78 + ((i + j) % 4);
    oval(x, y, 6, 3, olive[1]);
    oval(x, y - 1, 5, 2, olive[3]);
    b.gem(x, y - 2, 3, plum[3]);
    d(x, y - 3, ivory);
  }
  for (let x of [13, 258]) {
    textile(b, x, 96, 79, 43, brick, plum);
    stool(b, x + 40, 118);
    pottery(b, x + 44, 107, lagoon);
    coil(b, x + 19, 119, 10, ochre);
    roll(b, x + 54, 119, plum, 22);
  }
  pottery(b, 225, 92, olive);
  fronds(b, 225, 73, t.palm);
}
function binding(b, t, j, day) {
  const { r, l } = b;
  wall(b, -4, -8, 364, 102, t, indigo);
  for (let x of [6, 89, 172]) for (let i = 0; i < 4; i++) stands(b, x, 18 + i * 20, 10, indigo);
  const x = 243;
  r(x, 1, 108, 94, walnut);
  r(x + 6, 4, 96, 86, ink);
  for (let a of [x + 8, x + 97]) post(b, a, 12, 94, plum);
  for (let y of [16, 75]) {
    r(x + 3, y, 103, 12, timber);
    r(x + 5, y, 99, 2, oak);
    r(x + 7, y, 95, 1, gilt);
  }
  const h = day ? 26 : 42;
  r(x + 47, 6, 15, h, cedar);
  for (let y = 7; y < h + 5; y += 4) {
    l(x + 47, y, x + 61, y + 2, walnut);
    l(x + 47, y + 1, x + 61, y + 3, straw);
  }
  r(x + 32, 5, 45, 5, oak);
  r(x + 32, 5, 45, 1, gilt);
  r(x + 14, h + 7, 80, 12, timber);
  r(x + 15, h + 7, 78, 2, gilt);
  for (let i = 0; i < 2; i++) closed(b, x + 23, 67 - i * 7, 61, shades[2 + j]);
  table(b, 9, 93, 87, 36, indigo);
  for (let k = 0; k < 3; k++) closed(b, 18, 89 - k * 7, 35, shades[k]);
  thread(b, 69, 90, brick);
  thread(b, 78, 89, indigo);
  table(b, 267, 102, 69, 28, plum);
  book(b, 299, 103, plum, j);
  for (let x of [84, 167]) lantern(b, x, 24, indigo);
}
export const { composition, scene } = folio(
  'Basim',
  ['Basim', 26],
  [
    ['At the bookseller’s', bookshop, 'inlay', [4, 1, 343, 95]],
    ['A carpenter’s rule', carpenter, 'wood', [6, 54, 107, 67]],
    ['The lower landing', quay, 'wood', [19, 1, 130, 77]],
    ['The rope walk', ropewalk, 'sand', [81, 6, 181, 89]],
    ['The pool at the tea house', courtyard, 'paving', [103, 68, 139, 26]],
    ['The binding press', binding, 'stone', [243, 1, 107, 91]],
  ],
  { mats: [plum, olive, azure, indigo, brick, lagoon], trim: ochre }
);
