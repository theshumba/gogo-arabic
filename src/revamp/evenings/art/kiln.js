// Three hands share a workshop. Each kiln firing fills another shelf.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls } from '../../art/craft/details.js';
import { post, flysheet, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, table, book, sill, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, pottery, windowBox } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, pine, plum, lagoon, olive, indigo, azure } = threads;

function cup({ oval, r, d }, x, y, v) {
  oval(x, y, 5, 2, ink, 0.32);
  oval(x + 4, y - 4, 3, 3, v[0]);
  oval(x + 4, y - 4, 2, 1, v[4]);
  r(x - 4, y - 6, 8, 6, v[0]);
  r(x - 3, y - 6, 6, 5, v[2]);
  r(x - 3, y - 3, 6, 1, v[4]);
  d(x - 2, y - 5, ivory);
  oval(x, y - 6, 4, 1, ink);
  r(x - 2, y - 7, 5, 1, v[4]);
}
function rack(b, x, y, w, v, rows, j, full = false) {
  const { r } = b;
  r(x, y, w, rows * 22 + 4, ink);
  r(x + 1, y + 1, w - 2, rows * 22, timber);
  for (let i = 0; i < rows; i++) {
    const h = y + 21 + i * 22;
    r(x + 3, h - 18, w - 6, 17, walnut);
    r(x + 1, h - 1, w - 2, 2, oak);
    for (let k = 0; k < Math.floor((w - 4) / 13); k++) {
      if (full || k <= j || i === 0) cup(b, x + 8 + k * 13, h - 3, [v, ochre, linen][(k + i) % 3]);
    }
  }
}
function wheel(b, x, y, v, k) {
  const { r, oval } = b;
  oval(x + 4, y, 35, 7, ink, 0.32);
  oval(x, y - 6, 26, 9, ink);
  oval(x, y - 8, 24, 8, oak);
  oval(x, y - 9, 21, 6, cedar);
  r(x - 5, y - 24, 10, 17, walnut);
  r(x - 2, y - 25, 3, 17, straw);
  oval(x, y - 26, 30, 9, ink);
  oval(x, y - 28, 28, 8, timber);
  oval(x, y - 28, 26, 7, oak);
  oval(x, y - 28, 19, 5, cedar);
  oval(x, y - 28, 17, 4, straw);
  if (k >= 3) pottery(b, x, y - 28, v);
  else {
    for (let i = 0; i < k + 1; i++) {
      oval(x, y - 30 - i * 4, 10 - i, 5, v[0]);
      oval(x - 1, y - 31 - i * 4, 8 - i, 4, v[2]);
      r(x - 6, y - 32 - i * 4, 9, 1, v[4]);
    }
  }
}
function studio(b, t, j, day) {
  const { r, oval } = b;
  wall(b, -3, -7, 358, 104, t, lagoon);
  for (let x of [6, 266]) rack(b, x, 14, 80, lagoon, 3, j);
  for (let x of [113, 238]) windowBox(b, x, 40, t, lagoon);
  oval(176, 40, 33, 33, ink);
  oval(176, 40, 31, 31, lagoon[2]);
  oval(176, 40, 28, 28, ivory);
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    b.gem(176 + Math.round(23 * Math.cos(a)), 40 + Math.round(23 * Math.sin(a)), 4, lagoon[1]);
  }
  oval(176, 40, 16, 16, lagoon[1]);
  oval(176, 40, 13, 13, lagoon[3]);
  for (let i = -3; i <= 3; i++) r(176 + i * 3, 36 + Math.abs(i), 1, 8 - 2 * Math.abs(i), ivory);
  wheel(b, 177, 94, ochre, Math.min(3, j + (day ? 1 : 0)));
  wheel(b, 49, 119, brick, 1);
  wheel(b, 303, 119, azure, 3);
}
function oven(b, t, j, day) {
  const { oval, r, gem } = b;
  for (let x of [10, 271]) {
    wall(b, x, 25, 71, 72, t, brick);
    sill(b, x + 17, 35, 37, 30, brick);
    table(b, x - 3, 97, 76, 25, brick);
    for (let i = 0; i < 3; i++) pottery(b, x + 10 + 24 * i, 99, ochre);
  }
  r(145, 1, 61, 39, ink);
  r(148, 1, 55, 36, t.brick[2]);
  braid(b, 142, 2, 66, brick, ochre);
  for (let [i, c] of [ink, t.brick[2], t.brick[3]].entries()) {
    oval(176, 77, 84 - i * 3, 60 - i * 3, c);
    r(92 + i * 3, 74, 169 - 6 * i, 20, c);
  }
  for (let i = 0; i < 7; i++) {
    const n = i * 2 + 3;
    for (let k = 0; k < n; k++) {
      const x = 176 + 10 * (k - Math.floor(n / 2)),
        y = 24 + 8 * i;
      r(x - 4, y, 9, 6, t.brick[2], 0.7);
      r(x - 3, y, 7, 1, t.brick[4]);
    }
  }
  arch(b, 176, 69, 35, 25, t.brick, brick);
  if (j === 3 && day) {
    pottery(b, 163, 89, lagoon);
    pottery(b, 191, 89, lagoon);
  } else
    for (let i = -3; i <= 3; i++) {
      const x = 176 + i * 6,
        y = 82 + (i % 2) * 4;
      gem(x, y, 7 + j, brick[2]);
      gem(x, y + 1, 5 + j, brick[3]);
      gem(x, y + 3, 4 + j, gilt);
    }
}
function orders(b, t, j) {
  const { r, l } = b;
  wall(b, -2, -7, 356, 103, t, plum);
  for (let x of [5, 274]) rack(b, x, 15, 73, plum, 3, j);
  for (let x of [91, 259]) post(b, x, -5, 100, plum);
  for (let k = 0; k < 2; k++) {
    const y = 15 + k * 34;
    r(94, y, 162, 4, walnut);
    r(94, y, 162, 1, straw);
    for (let i = 0; i < 6; i++) {
      const x = 106 + 24 * i;
      l(x, y, x, y + 8, ink);
      if (i >= 5 - j && k === 0) continue;
      const v = [plum, lagoon, brick][(i + k) % 3];
      r(x - 6, y + 8, 15, 19, ink);
      r(x - 5, y + 9, 13, 17, ivory);
      r(x - 2, y + 8, 5, 3, v[1]);
      cup(b, x, y + 22, v);
    }
  }
  for (let x of [9, 263]) {
    table(b, x, 94, 79, 30, plum);
    book(b, x + 41, 98, plum, j);
    rolls(b, x + 9, 98, brick);
    letter(b, x + 60, 95, brick);
  }
}

function cradle(b, x, y, v, j) {
  const { r, l, d, rand } = b;
  r(x, y, 81, 36, ink);
  r(x + 1, y + 1, 79, 32, timber);
  for (let k = 0; k < 23; k++) {
    const a = x + 6 + rand(64),
      c = y + 4 + rand(12);
    l(a, c, a + rand(10), c + rand(6), k % 2 ? straw : oak);
  }
  for (let k = 0; k < j; k++) cup(b, x + 13 + k * 17, y + 12, v);
  for (let k = 0; k < 3; k++) {
    r(x + 2, y + 16 + 6 * k, 77, 5, cedar);
    r(x + 3, y + 16 + 6 * k, 76, 1, oak);
  }
  for (let a of [x + 6, x + 65]) {
    r(a, y + 6, 8, 29, walnut);
    r(a + 1, y + 7, 6, 26, v[1]);
    d(a + 3, y + 10, ivory);
    d(a + 3, y + 28, gilt);
  }
}
function packing(b, t, j) {
  for (let x of [22, 178, 330]) post(b, x, 13, 84, pine);
  flysheet(b, 3, 0, 345, 31, 176, pine, ochre, 1);
  for (let k = 0; k < 3; k++) cradle(b, 39 + 95 * k, 55, pine, k === 1 ? j + 1 : 4);
  for (let x of [8, 262]) cradle(b, x, 93, brick, 4 - j);
}
function wash(b, t, j) {
  const { r, oval, rand, d } = b;
  wall(b, -3, -10, 358, 108, t, azure);
  for (let x of [11, 259]) {
    rack(b, x, 11, 82, azure, 2, j);
    r(x + 1, 71, 79, 30, ink);
    r(x + 2, 73, 77, 25, azure[2]);
    braid(b, x + 2, 80, 78, azure, linen);
    oval(x + 41, 71, 39, 8, ink);
    oval(x + 41, 70, 37, 6, ivory);
    oval(x + 41, 69, 33, 5, t.pool[3]);
    for (let k = 0; k < 11; k++) r(x + 18 + rand(41), 67 + rand(5), 4, 1, ivory);
    table(b, x, 103, 80, 22, azure);
    for (let i = 0; i < 5; i++) cup(b, x + 10 + i * 14, 105, azure);
  }
  for (let y of [21, 59])
    for (let x of [118, 176, 234]) {
      oval(x, y, 20, 20, ink);
      oval(x, y - 1, 19, 19, azure[3]);
      oval(x, y - 1, 15, 15, ivory);
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4,
          c = x + 10 * Math.cos(a),
          h = y - 1 + 10 * Math.sin(a);
        b.gem(c, h, 3, azure[2]);
        d(c, h, gilt);
      }
      b.gem(x, y - 1, 5, azure[1]);
      b.gem(x, y - 1, 2, azure[3]);
    }
}
function three(b, t, j, day) {
  wall(b, -2, -2, 356, 96, t, olive);
  for (let x of [7, 267]) rack(b, x, 12, 78, lagoon, 3, j, true);
  for (let x of [102, 152, 202]) {
    const v = x === 102 ? brick : x === 152 ? olive : lagoon;
    arch(b, x + 24, 36, 23, 47, t.wall, v);
    lantern(b, x + 24, 36, v, 17);
    table(b, x + 1, 65, 46, 23, v);
    if (x === 102) pottery(b, x + 24, 68, ochre);
    else if (x === 152) {
      cup(b, x + 15, 67, olive);
      cup(b, x + 31, 67, brick);
    } else book(b, x + 23, 70, lagoon, j);
  }
  wheel(b, 47, 125, lagoon, 3);
  table(b, 265, 95, 81, 30, lagoon);
  for (let i = 0; i <= j; i++)
    cup(b, 276 + i * 18, 98, [brick, olive, lagoon, day ? indigo : plum][i]);
}
export const { composition, scene } = folio(
  'kiln',
  ['Salma', 73],
  [
    ['The turn of the wheel', studio, 'wood', [140, 5, 73, 90]],
    ['The blue firing', oven, 'stone', [88, 2, 177, 91]],
    ['The sisters’ order rail', orders, 'wood', [87, 12, 176, 75]],
    ['A cradle of straw', packing, 'sand', [10, 0, 330, 90]],
    ['The blue plates', wash, 'inlay', [98, 1, 158, 87]],
    ['Three hands at one table', three, 'wood', [97, 6, 163, 82]],
  ],
  { mats: [lagoon, brick, plum, pine, azure, olive], trim: ochre }
);
