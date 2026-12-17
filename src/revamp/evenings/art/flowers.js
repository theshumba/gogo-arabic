// No talking animals on the page. Follow the changes that the girl can
// see in the flowers. The last envelope in Rafa’s library stays shut.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, arch, table, stands, lantern, book } from './folio.js';
import { sitting } from './twilight.js';
import { land, river, tree, blossom, verge, post, rails } from './hedgerow.js';
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, pine, brick, olive, indigo, plum, mulberry } = threads;
const { wall, windowBox, basket, pottery } = sitting;
const flowers = [plum, mulberry, brick, ochre];
function stems(b, x, y, w, j) {
  const { r, d, l } = b;
  r(x, y - 13, w, 14, ink);
  r(x + 1, y - 12, w - 2, 11, cedar);
  r(x + 1, y - 7, w - 2, 2, walnut);
  for (let i = 0; i < 4; i++) {
    const a = x + 11 + i * Math.floor((w - 14) / 4),
      z = y - 26 - ((j + i * 3) % 4) * 6;
    l(a + 3, y - 12, a, z, olive[0]);
    l(a + 2, y - 12, a - 1, z, olive[2]);
    for (let k = 0; k < 3; k++) {
      const p = k % 2 === 0 ? 1 : -1,
        h = y - 14 - 5 * k;
      l(a + 1, h, a + 5 * p, h - 4, olive[1]);
      l(a + 1, h + 1, a + 6 * p, h - 3, olive[2]);
      d(a + 6 * p, h - 4, olive[4]);
    }
    for (let k = 0; k < (i <= j ? 5 : 1); k++) {
      const p = (2 * Math.PI * k) / 5;
      blossom(b, a + 4 * Math.cos(p), z + 3 * Math.sin(p), flowers[i]);
    }
    if (i <= j) b.gem(a, z, 2, gilt);
  }
  r(x - 2, y - 13, w + 4, 3, walnut);
  r(x - 2, y - 13, w + 4, 1, straw);
}
function leaves(b, t, j) {
  wall(b, -4, -7, 361, 102, t, pine);
  for (let x of [32, 320]) windowBox(b, x, 30, t, pine);
  arch(b, 176, 46, 44, 42, t.wall, lagoon);
  for (let x of [97, 255]) lantern(b, x, 41, brick);
  stems(b, 135, 81, 82, j);
  for (let x of [11, 261]) {
    table(b, x, 95, 81, 26, olive);
    stands(b, x + 7, 96, 5, olive);
    book(b, x + 62, 97, pine, j);
  }
}
function hive(b, x, y, n, v) {
  const { r, d } = b;
  for (let a of [x + 4, x + 32]) {
    r(a, y - 15, 6, 15, ink);
    r(a + 1, y - 15, 3, 13, cedar);
  }
  for (let k = 0; k < n; k++) {
    const z = y - 11 - (k + 1) * 13;
    r(x, z, 42, 14, ink);
    r(x + 1, z + 1, 40, 11, k % 2 ? oak : straw);
    r(x + 2, z + 2, 38, 2, gilt);
    r(x + 2, z + 9, 38, 3, cedar);
    for (let a of [x + 4, x + 37]) d(a, z + 5, walnut);
  }
  const z = y - 12 - n * 13;
  r(x - 4, z - 6, 50, 8, v[0]);
  r(x - 3, z - 5, 48, 5, v[2]);
  r(x - 2, z - 5, 46, 2, v[3]);
  r(x + 9, y - 16, 21, 3, ink);
  r(x + 6, y - 13, 27, 2, ivory);
}
function orchard(b, t, j) {
  land(b, t, 4);
  for (let x of [32, 320]) tree(b, x, 97, pine, plum);
  for (let x of [90, 155, 220]) hive(b, x, 89, x === 155 ? 3 : 2, x === 155 ? brick : olive);
  for (let x of [4, 268]) stems(b, x, 114, 79, j);
}
function shallows(b, t, j) {
  land(b, t, 0);
  river(b, t, 57, 33);
  for (let x of [6, 261]) verge(b, x, 91, 84, pine, plum);
  for (let i = 0; i < 8; i++) {
    const x = 91 + i * 24,
      y = 66 + (i % 2) * 11;
    b.oval(x, y, 11, 4, pine[0]);
    b.oval(x, y - 1, 10, 3, pine[3]);
    if (i % 4 <= j) blossom(b, x - 1, y - 4, plum);
  }
  tree(b, 30, 103, pine);
  tree(b, 316, 99, olive);
}
function meadow(b, t, j) {
  land(b, t, 1);
  rails(b, 5, 84, 341, olive, 11);
  for (let i = 0; i < 3; i++)
    verge(b, 0, 80 + 5 * i, 352, i === 2 ? pine : olive, flowers[(j + i) % 4]);
  for (let x of [99, 253]) {
    post(b, x, 90, 70, plum);
    lantern(b, x + 17, 50, plum, 25);
    b.r(x, 22, 22, 3, walnut);
  }
  for (let x of [24, 291]) basket(b, x, 114, true);
}
function honey(b, t, j) {
  wall(b, -4, -5, 361, 100, t, brick);
  for (let x of [45, 307]) windowBox(b, x, 29, t, brick);
  const { r, l } = b;
  r(88, 10, 176, 68, ink);
  r(90, 12, 172, 64, cedar);
  r(93, 14, 166, 60, walnut);
  for (let i = 0; i < 10; i++) {
    const x = 106 + i * 15;
    for (let k = 0; k < 3; k++) {
      const y = 26 + k * 16 + 8 * (i % 2);
      const v = (i + k) % 4 === j ? ivory : oak;
      for (let m = 0; m < 6; m++) {
        const a = (m * Math.PI) / 3,
          z = a + Math.PI / 3;
        l(x + 10 * Math.cos(a), y + 9 * Math.sin(a), x + 10 * Math.cos(z), y + 9 * Math.sin(z), v);
      }
      if ((i + k) % 4 === j) b.gem(x, y, 3, gilt);
    }
  }
  for (let x of [11, 261]) {
    table(b, x, 102, 81, 21, brick);
    for (let i = 0; i < 4; i++) if (i <= j) pottery(b, x + 10 + i * 19, 102, ochre);
  }
}
function envelope(b, t, j) {
  wall(b, -4, -3, 360, 98, t, plum);
  for (let x of [44, 308]) {
    arch(b, x, 42, 39, 50, t.wall, plum);
    lantern(b, x, 42, plum, 11);
  }
  for (let x of [98, 254]) {
    post(b, x, 95, 94, olive);
  }
  table(b, 116, 61, 120, 23, plum);
  for (let x of [122, 202]) stands(b, x, 62, 3, plum);
  letter(b, 169, 63, brick);
  for (let x of [9, 260]) stems(b, x, 110, 83, 3 - j);
}
export const { composition, scene } = folio(
  'flowers',
  ['Rafa', 134],
  [
    ['Four flowers in a box', leaves, 'wood', [132, 19, 87, 65]],
    ['The quiet row', orchard, 'sand', [86, 30, 180, 61]],
    ['Petals at the water’s edge', shallows, 'wood', [78, 56, 195, 35]],
    ['An afternoon in the meadow', meadow, 'sand', [1, 62, 350, 33]],
    ['A drawing in wax', honey, 'stone', [88, 10, 176, 68]],
    ['The unopened envelope', envelope, 'wood', [116, 42, 120, 43]],
  ],
  { hills: true, mats: [pine, olive, lagoon, plum, brick, indigo], trim: ochre, sealed: true }
);
