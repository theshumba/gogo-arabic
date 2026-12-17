// A broken delivery date: a divided warehouse, a loom waiting on two
// spools and a row of empty crates tell the trader's story at a glance.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls, thread, textile, fronds } from '../../art/craft/details.js';
import { post, flysheet, flags, ochre } from '../../art/craft/canvaswork.js';
import { folio, table, book, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, light, pottery, windowBox, roll } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, pine, plum, lagoon, olive, indigo, azure } = threads;
function ribbon({ gem, l }, x, y, v, off = 0) {
  l(x, y - 2, x + off, y + 8, ink);
  l(x + 1, y - 2, x + off + 1, y + 8, v[2]);
  gem(x + off, y + 11, 4, v[0]);
  gem(x + off, y + 11, 3, v[2]);
  gem(x + off, y + 11, 1, straw);
}
function sealRoom(b, t, j) {
  const { r, oval, l } = b;
  wall(b, -5, -7, 362, 101, t, indigo);
  for (let x of [29, 82, 269, 321]) windowBox(b, x, 32, t, indigo);
  for (let x of [111, 242]) {
    post(b, x, 2, 95, ochre);
    light(b, x, 38, plum);
  }
  r(121, 8, 111, 78, ink);
  r(123, 9, 107, 76, walnut);
  for (let k = 0; k < 9; k++) r(124 + 12 * k, 9, 9, 75, cedar, 0.48);
  for (let q = 0; q < 2; q++) {
    const x = 131 + 50 * q;
    r(x, 17, 41, 49, timber);
    r(x, 15, 40, 48, ivory);
    braid(b, x, 15, 40, indigo, ochre);
    for (let i = 0; i < 5; i++) r(x + 4 + (i % 2) * 5, 27 + i * 5, 31 - (i % 2) * 5, 1, indigo[2]);
    if (!q || j === 3) {
      r(x + 18, 56, 15, 2, brick[1]);
      ribbon(b, x + 26, 58, brick, 4);
    }
  }
  for (let x of [5, 260]) {
    table(b, x, 91, 86, 30, indigo);
    rolls(b, x + 10, 94, plum);
    book(b, x + 45, 95, brick, j);
    oval(x + 68, 93, 6, 3, ink);
    oval(x + 68, 92, 4, 2, indigo[2]);
    l(x + 68, 91, x + 73, 78, walnut);
  }
}
function crate(b, x, y, v, empty) {
  const { r, l, d } = b;
  r(x, y, 38, 26, ink);
  r(x + 1, y + 1, 36, 6, oak);
  r(x + 3, y + 2, 32, 3, ink);
  if (!empty)
    for (let i = 0; i < 4; i++) {
      r(x + 4 + 8 * i, y - 4, 6, 9, v[2]);
      r(x + 4 + 8 * i, y - 4, 6, 2, v[4]);
      d(x + 5 + i * 8, y - 2, ivory);
    }
  for (let i = 0; i < 3; i++) {
    r(x + 2, y + 7 + 6 * i, 34, 5, cedar);
    r(x + 2, y + 7 + 6 * i, 34, 1, oak);
  }
  for (let j = -1; j <= 2; j++) l(x + 3, y + 22 + j, x + 33, y + 9 + j, j === -1 ? straw : timber);
  for (let a of [3, 33]) {
    d(x + a, y + 9, gilt);
    d(x + a, y + 22, gilt);
  }
}
function empty(b, t, j) {
  const { r } = b;
  for (let x of [40, 314]) {
    post(b, x, 7, 89, indigo);
    lantern(b, x + (x < 100 ? 18 : -18), 55, brick, 25);
  }
  flysheet(b, 28, 8, 300, 24, 145, indigo, lagoon, 2);
  r(48, 72, 260, 19, walnut);
  r(48, 72, 260, 4, oak);
  for (let i = 0; i < 6; i++) crate(b, 56 + 41 * i, 49, lagoon, i <= j + 1);
  for (let x of [11, 262]) {
    for (let q = 0; q < 2; q++) crate(b, x + 41 * q, 101, plum, true);
    if (j < 3) letter(b, x + 11, 99, brick);
  }
}
function hinge(b, x, v) {
  const { r, d } = b;
  post(b, x, 8, 89, v);
  r(x - 6, 10, 13, 8, ink);
  r(x - 5, 11, 11, 5, oak);
  d(x, 12, ivory);
  r(x - 5, 71, 10, 5, ink);
  r(x - 4, 72, 8, 2, gilt);
}
function loom(b, t, j, day) {
  const { r, l } = b;
  wall(b, -2, -7, 356, 105, t, plum);
  for (let x of [8, 257]) {
    for (let i = 0; i < 3; i++) {
      const v = [brick, indigo, lagoon][i];
      r(x + i * 28, 14, 24, 70, walnut);
      for (let k = 0; k < 6; k++) roll(b, x + i * 28, 24 + 10 * k, v, 24);
    }
  }
  for (let x of [104, 247]) hinge(b, x, plum);
  r(109, 13, 136, 74, walnut);
  for (let i = 0; i < 32; i++) r(114 + i * 4, 14, 1, 68, i % 3 ? ivory : oak);
  const h = 4 + j * 9 + (day ? 5 : 0);
  if (h >= 13) textile(b, 114, 79 - h, 124, h, plum, olive);
  for (let y of [16, 76]) {
    r(101, y - 4, 149, 9, ink);
    r(103, y - 4, 145, 6, cedar);
    r(103, y - 4, 145, 2, straw);
  }
  l(115, 70 - h, 231, 62 - h, brick[2]);
  roll(b, 127 + j * 14, 66 - h, plum, 37);
  for (let x of [6, 265]) {
    table(b, x, 95, 80, 29, plum);
    for (let k = 0; k < 5 - j; k++) thread(b, x + 7 + k * 14, 90, [olive, brick, indigo][k % 3]);
  }
}
function rack(b, x, y, n, v, j) {
  const { r } = b;
  r(x, y, n * 43 + 2, 76, ink);
  r(x + 1, y + 1, n * 43, 74, walnut);
  for (let i = 0; i < n; i++) {
    const a = x + 2 + i * 43;
    r(a, y + 1, 3, 72, oak);
    r(a + 3, y + 1, 2, 72, cedar);
    for (let k = 0; k < 3; k++) {
      const c = y + 25 + 24 * k;
      r(a, c - 4, 41, 4, timber);
      r(a, c - 4, 40, 1, gilt);
      if (j >= i + k - 1) {
        roll(b, a + 6, c - 6, v, 34);
        roll(b, a + 10, c - 13, ochre, 26);
      }
    }
  }
}
function store(b, t, j, day) {
  const { r } = b;
  wall(b, -5, -9, 362, 107, t, azure);
  for (let x of [120, 225]) hinge(b, x, azure);
  r(128, 8, 90, 83, ink);
  for (let i = 0; i < 7; i++) r(129 + i * 13, 10, 11, 78, walnut);
  for (let i = 0; i < 4; i++) {
    const x = 132 + (i % 2) * 42,
      y = 37 + Math.floor(i / 2) * 27;
    crate(b, x, y, azure, 3 - i > j);
  }
  rack(b, 14, 14, 2, lagoon, j);
  rack(b, 248, 14, 2, plum, j);
  for (let x of [25, 276]) {
    crate(b, x, 101, brick, j < 2);
    if (day) letter(b, x + 17, 104, lagoon);
  }
  for (let x of [110, 237]) lantern(b, x, 44, azure);
}

function delivery(b, t, j) {
  const { r, l, oval, d } = b;
  wall(b, -5, 17, 362, 79, t, brick);
  for (let x of [36, 314]) windowBox(b, x, 48, t, pine);
  for (let x of [94, 257]) hinge(b, x, pine);
  r(86, 6, 180, 11, ink);
  r(88, 8, 176, 8, cedar);
  r(89, 9, 172, 2, straw);
  const px = 124 + j * 34;
  oval(px, 19, 10, 11, ink);
  oval(px, 18, 9, 10, oak);
  oval(px, 18, 6, 7, walnut);
  oval(px, 17, 3, 4, straw);
  r(px - 1, 22, 3, 17, walnut);
  r(px - 1, 22, 1, 17, gilt);
  for (let s of [-1, 1]) {
    l(px, 35, px + s * 16, 53, ink);
    l(px + 1, 35, px + 1 + s * 16, 53, gilt);
  }
  crate(b, px - 18, 53, lagoon, false);
  for (let x of [7, 265]) {
    table(b, x, 94, 80, 31, pine);
    for (let k = 0; k < 4; k++) {
      if (k <= j) letter(b, x + 8 + 16 * k, 95, pine);
      else rolls(b, x + 8 + 16 * k, 98, brick);
      d(x + 6 + 16 * k, 108, ivory);
    }
  }
}
function reopened(b, t, j, day) {
  wall(b, -3, 26, 358, 67, t, lagoon);
  for (let x of [27, 81, 271, 325]) {
    arch(b, x, 53, 23, 36, t.wall, lagoon);
    post(b, x, 31, 60, lagoon);
  }
  arch(b, 176, 54, 48, 36, t.wall, lagoon);
  for (let i = 0; i < 4; i++) {
    const x = 143 + i * 17;
    if (i < j + (day ? 1 : 0)) lantern(b, x, 55, brick, 16);
  }
  flags(b, 1, 9, 350, 13, brick, lagoon);
  for (let x of [6, 261]) {
    table(b, x, 88, 83, 33, lagoon);
    book(b, x + 37, 91, brick, j);
    letter(b, x + 4, 90, plum);
    rolls(b, x + 67, 90, plum);
    fronds(b, x + 10, 113, pine);
    pottery(b, x + 10, 130, lagoon);
  }
}
export const { composition, scene } = folio(
  'pledge',
  ['Tahir', 99],
  [
    ['Two copies, one seal', sealRoom, 'inlay', [117, 5, 117, 82]],
    ['An order that never came', empty, 'sand', [33, 9, 279, 85]],
    ['Two spools short', loom, 'wood', [101, 8, 151, 84]],
    ['The shared warehouse', store, 'stone', [120, 7, 115, 87]],
    ['The lifting beam', delivery, 'sand', [85, 4, 181, 93]],
    ['Lights at the council', reopened, 'inlay', [123, 4, 106, 90]],
  ],
  { mats: [indigo, lagoon, plum, azure, pine, brick], sealed: true }
);
