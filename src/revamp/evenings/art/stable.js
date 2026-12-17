// An ordinary working donkey. Follow signs of his care each morning.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, textile } from '../../art/craft/details.js';
import { ochre, flysheet } from '../../art/craft/canvaswork.js';
import { folio, arch, table, lantern, book } from './folio.js';
import { sitting } from './twilight.js';
import { land, tree, verge, post, rails, wheel, pile, box } from './hedgerow.js';
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, pine, brick, olive, indigo, plum } = threads;
const { wall, light, windowBox, basket, roll } = sitting;
function manger(b, t, j) {
  const { r, d, rand } = b;
  wall(b, -4, -4, 360, 99, t, olive);
  for (let x of [44, 308]) windowBox(b, x, 34, t, olive);
  arch(b, 176, 45, 44, 47, t.wall, olive);
  for (let x of [109, 243]) lantern(b, x, 58, brick);
  for (let x of [11, 269]) {
    pile(b, x, 96, 72, 2);
    pile(b, x + 15, 111, 44, 1);
  }
  table(b, 125, 67, 102, 17, olive);
  r(124, 61, 104, 15, ink);
  r(125, 62, 102, 12, walnut);
  for (let i = 0; i < 94; i++) {
    const x = 128 + i,
      z = 62 + rand(7) - 3 * j;
    r(x, z, 2, 70 - z, oak);
    d(x, z, ivory);
    d(x, z + 2, gilt);
  }
  r(124, 67, 104, 3, cedar);
  r(124, 67, 104, 1, straw);
}
function saddles(b, t, j) {
  const { r, l } = b;
  land(b, t, 2);
  for (let x of [25, 327]) post(b, x, 94, 87, brick);
  flysheet(b, 5, 5, 342, 20, 174, brick, ochre, 1);
  for (let i = 0; i < 4; i++) {
    const x = 70 + i * 70,
      v = [plum, pine, brick, indigo][i];
    for (let a of [-18, 18]) {
      l(x, 44, x + a, 91, ink);
      l(x + 1, 44, x + a + 1, 91, walnut);
    }
    r(x - 20, 46, 39, 5, cedar);
    textile(b, x - 19, 45, 39, i === j ? 24 : 35, v, ochre);
    roll(b, x - 21, 48, v, 43);
    if (i === j) letter(b, x - 3, 43, brick);
  }
  rails(b, 14, 118, 69, brick, 2);
  rails(b, 269, 118, 69, brick, 2);
}
function cart(b, t, j) {
  const { r, l } = b;
  land(b, t, 3);
  tree(b, 26, 99, pine);
  tree(b, 328, 98, olive, plum);
  l(112, 68, 51, 84, ink);
  l(112, 66, 51, 82, oak);
  l(112, 67, 51, 83, walnut);
  r(99, 54, 158, 16, ink);
  r(100, 55, 156, 9, cedar);
  r(100, 55, 156, 2, straw);
  for (let i = 0; i <= j; i++) box(b, 105 + 37 * i, 55, 34, i % 2 ? pine : brick);
  for (let x of [125, 225]) wheel(b, x, 68, 23, j, brick);
  pile(b, 8, 111, 69);
  verge(b, 264, 100, 91, pine, plum);
}
function invitations(b, t, j) {
  land(b, t, 0);
  for (let x of [41, 311]) tree(b, x, 95, olive);
  for (let x of [74, 278]) {
    post(b, x, 94, 77, plum);
    light(b, x, 35, brick);
  }
  b.r(75, 19, 204, 2, walnut);
  for (let i = 0; i < 4; i++) {
    const x = 95 + 51 * i,
      v = i === j ? brick : plum;
    b.r(x, 20, 11, 29, v[0]);
    b.r(x + 1, 21, 9, 27, v[2]);
    b.gem(x + 5, 40, 3, gilt);
    b.d(x + 5, 40, v[1]);
    basket(b, x + 5, 87, i !== j);
  }
  for (let x of [9, 266]) {
    table(b, x, 104, 75, 21, brick);
    for (let k = 0; k < 3; k++) letter(b, x + 7 + 23 * k, 104, plum);
  }
}
function account(b, t, j) {
  wall(b, -4, -3, 360, 97, t, indigo);
  for (let x of [37, 315]) windowBox(b, x, 24, t, indigo);
  for (let x of [92, 260]) lantern(b, x, 32, brick);
  const { r, d } = b;
  r(117, 13, 118, 64, ink);
  r(118, 14, 116, 61, oak);
  r(122, 17, 108, 56, pine[0]);
  for (let i = 0; i < 4; i++) {
    const y = 21 + i * 13;
    r(126, y, 99, 10, i === j ? pine[2] : pine[1]);
    for (let k = 0; k < i + 2; k++) r(132 + k * 4, y + 1, 2, 7, ivory);
    for (let k = 0; k < 8 - i; k++) {
      r(175 + k * 6, y + 2, 4, 4, straw);
      d(176 + k * 6, y + 3, cedar);
    }
  }
  for (let x of [13, 264]) {
    table(b, x, 95, 75, 23, pine);
    book(b, x + 24, 96, indigo, j);
    letter(b, x + 51, 94, brick);
  }
}
function shade(b, t, j) {
  land(b, t, 4);
  for (let x of [33, 318]) tree(b, x, 99, pine, plum);
  for (let x of [99, 253]) post(b, x, 93, 74, olive);
  flysheet(b, 83, 14, 186, 25, 95, olive, ochre, 2);
  for (let x of [100, 254]) light(b, x, 48, brick);
  rails(b, 85, 92, 182, olive, 4);
  pile(b, 8, 118, 73);
  for (let x of [279, 323]) box(b, x - 19, 106, 37, pine);
  for (let i = 0; i < 4; i++) basket(b, 276 + i * 16, 123, i <= j);
}
export const { composition, scene } = folio(
  'stable',
  ['Dawud', 121],
  [
    ['The best food in the yard', manger, 'wood', [123, 50, 106, 39]],
    ['The saddle nobody used', saddles, 'sand', [47, 37, 257, 54]],
    ['A cart without a passenger', cart, 'sand', [53, 35, 206, 57]],
    ['Four polite invitations', invitations, 'stone', [72, 17, 209, 71]],
    ['The stable accounts', account, 'wood', [117, 13, 118, 64]],
    ['A quiet place in the shade', shade, 'sand', [83, 14, 186, 78]],
  ],
  { hills: true, mats: [olive, brick, pine, plum, indigo, lagoon], trim: ochre, sealed: true }
);
