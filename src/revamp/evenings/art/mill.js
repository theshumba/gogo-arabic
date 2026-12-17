// A mill kept working through a spring of silence. Read the messages
// left in the flour. A wooden peg on the rim comes back to the same spot.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter } from '../../art/craft/details.js';
import { ochre, flysheet } from '../../art/craft/canvaswork.js';
import { folio, arch, table, lantern, book } from './folio.js';
import { sitting } from './twilight.js';
import { land, river, tree, verge, post, wheel, pile, box } from './hedgerow.js';
const { ink, walnut, cedar, oak, straw, ivory } = p;
const { lagoon, pine, brick, olive, indigo, plum } = threads;
const { wall, light, windowBox, basket } = sitting;
function mill(b, t, j) {
  land(b, t, 2);
  wall(b, -9, 5, 137, 81, t, indigo);
  windowBox(b, 41, 31, t, indigo);
  river(b, t, 68, 21);
  for (let x of [121, 238]) post(b, x, 87, 61, pine);
  b.r(109, 45, 144, 8, ink);
  b.r(110, 46, 142, 5, oak);
  wheel(b, 176, 49, 43, j * 0.6, brick);
  for (let k = 0; k < 12; k++) {
    const a = ((k + j * 0.3) * Math.PI) / 6,
      x = 176 + 42 * Math.cos(a),
      y = 49 + 42 * Math.sin(a);
    b.gem(x, y, 4, ink);
    b.gem(x, y, 3, k ? cedar : brick[2]);
    b.d(x - 1, y - 1, ivory);
  }
  tree(b, 324, 99, pine);
  for (let x of [11, 266]) pile(b, x, 118, 75, 2);
}
function floor(b, t, j) {
  const { r, oval, d, rand } = b;
  wall(b, -5, -5, 364, 97, t, brick);
  for (let x of [28, 324]) windowBox(b, x, 34, t, brick);
  for (let x of [83, 269]) lantern(b, x, 38, brick);
  for (let x of [125, 227]) {
    oval(x, 74, 44, 16, ink);
    r(x - 44, 55, 89, 20, ink);
    r(x - 43, 55, 87, 20, t.brick[1]);
    for (let i = -40; i < 44; i += 4) r(x + i, 60, 2, 18, t.brick[2]);
    oval(x, 55, 44, 16, ink);
    oval(x, 54, 43, 15, t.brick[3]);
    oval(x, 54, 12, 5, walnut);
    for (let k = 0; k < 16; k++) {
      const a = ((k + j / 2) * Math.PI) / 8;
      b.l(
        x + 13 * Math.cos(a),
        54 + 6 * Math.sin(a),
        x + 39 * Math.cos(a),
        54 + 13 * Math.sin(a),
        straw
      );
    }
    r(x - 5, 13, 10, 42, walnut);
    r(x - 4, 13, 5, 42, oak);
  }
  for (let x of [12, 258]) {
    table(b, x, 97, 83, 20, brick);
    oval(x + 40, 101, 33, 6, ivory);
    for (let i = 0; i < 22; i++) d(x + 15 + rand(52), 99 + rand(5), oak);
    for (let i = 0; i <= j; i++) r(x + 24 + i * 11, 98, 3, 5, walnut);
  }
}
function peg(b, t, j) {
  wall(b, -3, 3, 358, 95, t, olive);
  for (let x of [31, 321]) lantern(b, x, 53, brick);
  for (let x of [101, 251]) {
    wheel(b, x, 47, 38, j, pine);
    for (let i = 0; i < 4; i++) {
      const a = ((i + j / 3) * Math.PI) / 2;
      b.gem(x + 31 * Math.cos(a), 47 + 31 * Math.sin(a), 4, i === j ? brick[3] : ivory);
    }
  }
  for (let x of [8, 263]) {
    table(b, x, 103, 80, 23, olive);
    wheel(b, x + 20, 94, 13, j, brick);
    letter(b, x + 54, 104, olive);
  }
}
function hearsay(b, t, j) {
  land(b, t, 2);
  for (let x of [13, 116, 236, 339]) post(b, x, 93, 75, pine);
  for (let x of [2, 224]) {
    flysheet(b, x, 8, 126, 24, 66, plum, pine, 1);
    for (let i = 0; i < 3; i++) {
      const a = x + 30 + 34 * i;
      b.r(a, 34, 1, 39, walnut);
      b.r(a - 9, 55, 19, 21, ink);
      b.r(a - 8, 56, 17, 19, i === j ? straw : ivory);
      for (let k = 0; k < 4; k++) b.r(a - 6, 60 + k * 3, 12 - k, 1, plum[1]);
    }
    box(b, x + 26, 105, 76, pine);
  }
}
function orders(b, t, j) {
  wall(b, -3, -7, 361, 104, t, plum);
  for (let x of [44, 176, 308]) {
    arch(b, x, 46, 42, 43, t.wall, plum);
    lantern(b, x, 43, plum, 13);
    basket(b, x, 87, true);
  }
  for (let x of [96, 256]) {
    post(b, x, 95, 93, brick);
    light(b, x, 52, brick);
  }
  for (let x of [10, 260]) {
    table(b, x, 108, 82, 20, plum);
    book(b, x + 23, 108, brick, j);
    basket(b, x + 62, 111, j === 3);
  }
}
function spring(b, t, j) {
  land(b, t, 4);
  river(b, t, 65, 24);
  tree(b, 35, 94, olive, plum);
  tree(b, 317, 97, pine, brick);
  for (let x of [111, 241]) post(b, x, 85, 68, pine);
  b.r(106, 23, 141, 4, walnut);
  b.r(107, 23, 139, 1, oak);
  for (let x of [121, 231]) lantern(b, x, 52, brick, 24);
  wheel(b, 176, 57, 33, j * 0.4, brick);
  for (let x of [1, 257]) verge(b, x, 100, 93, olive, plum);
}
export const { composition, scene } = folio(
  'mill',
  ['Marwan', 125],
  [
    ['The red paddle', mill, 'wood', [127, 2, 96, 92]],
    ['A word in flour', floor, 'stone', [81, 12, 192, 79]],
    ['The joiner’s pegs', peg, 'wood', [62, 8, 229, 78]],
    ['Six accounts of the same spring', hearsay, 'sand', [1, 7, 349, 82]],
    ['An order for bread', orders, 'stone', [127, 2, 98, 88]],
    ['The wheel comes round', spring, 'sand', [106, 17, 140, 72]],
  ],
  { hills: true, mats: [indigo, brick, olive, pine, plum, lagoon], trim: ochre }
);
