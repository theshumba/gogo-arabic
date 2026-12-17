// The same notched wood forms the first fence, the table, the posts
// beside the tree and the place to sit together six decades on.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, textile } from '../../art/craft/details.js';
import { ochre, flysheet, flags } from '../../art/craft/canvaswork.js';
import { folio, table, lantern, book } from './folio.js';
import { sitting } from './twilight.js';
import { land, tree, verge, post, rails, wheel, pile, box } from './hedgerow.js';
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, pine, brick, olive, indigo, plum } = threads;
const { wall, windowBox, basket, roll } = sitting;
function plank(b, x, y, w, count, v) {
  const { r, d } = b;
  r(x, y, w, 15, ink);
  r(x + 1, y + 1, w - 2, 13, walnut);
  r(x + 2, y + 1, w - 4, 10, cedar);
  r(x + 3, y + 1, w - 6, 2, oak);
  for (let k = 0; k < count; k++) {
    r(x + 14 + k * 6, y, 3, 7, ink);
    r(x + 14 + k * 6, y, 2, 6, straw);
    d(x + 14 + k * 6, y + 5, ivory);
  }
  for (let a of [x + 6, x + w - 7]) {
    b.gem(a, y + 6, 4, v[0]);
    b.gem(a, y + 6, 3, v[2]);
    d(a - 1, y + 5, gilt);
  }
}
function survey(b, t, j) {
  land(b, t, 2);
  for (let x of [24, 328]) tree(b, x, 94, pine, brick);
  for (let i = 0; i < 6; i++) {
    const x = 83 + i * 37;
    post(b, x, 88, 38, i < 3 ? brick : pine);
    if (i === 5) break;
    for (let k = -1; k <= 1; k++) b.l(x + 1, 62 + k, x + 36, 61 + k, k === 0 ? ivory : walnut);
  }
  for (const x of [154, 191]) b.r(x, 38, 6, 19, walnut);
  plank(b, 151, 34, 49, j + 1, plum);
  for (let x of [10, 264]) verge(b, x, 109, 77, olive, plum);
}
function plane(b, t, j) {
  wall(b, -3, 0, 359, 96, t, brick);
  for (let x of [39, 313]) windowBox(b, x, 35, t, brick);
  for (let k = 0; k < 3; k++)
    plank(b, 110, 17 + 21 * k, 132, (k + 1) * 2 + j, k % 2 ? pine : brick);
  for (let x of [82, 270]) lantern(b, x, 66, brick);
  for (let x of [8, 263]) {
    table(b, x, 91, 81, 24, brick);
    plank(b, x + 7, 80, 67, j + 1, pine);
  }
}
function wash(b, t, j) {
  land(b, t, 5);
  tree(b, 26, 98, olive);
  tree(b, 328, 101, pine);
  for (let x of [71, 281]) post(b, x, 97, 80, brick);
  b.r(69, 20, 216, 3, walnut);
  b.r(69, 20, 216, 1, straw);
  for (let i = 0; i < 4; i++) {
    const x = 85 + i * 48,
      v = [brick, pine, plum, indigo][i];
    textile(b, x, 22, 37, i === j ? 15 : 45, v, ochre);
    roll(b, x - 2, 24, v, 42);
  }
  rails(b, 7, 96, 338, olive, 10);
  for (let x of [34, 318]) basket(b, x, 124, x === 34);
}
function fruit(b, t, j) {
  land(b, t, 0);
  tree(b, 176, 90, pine, brick);
  rails(b, 5, 92, 130, brick, 4);
  rails(b, 217, 92, 130, pine, 4);
  for (let x of [19, 266]) {
    box(b, x, 114, 68, x === 19 ? brick : pine);
    for (let i = 0; i < 9; i++) {
      const u = x + 7 + i * 7,
        y = 91 - ((i + j) % 3);
      b.oval(u, y, 4, 4, ink);
      b.oval(u, y - 1, 3, 3, brick[2]);
      b.d(u - 1, y - 2, ivory);
    }
  }
  for (let x of [118, 234]) basket(b, x, 91, x === 118 ? j < 2 : j >= 2);
}
function gate(b, t, j) {
  const { r, l } = b;
  land(b, t, 4);
  rails(b, 0, 92, 107, brick, 3);
  rails(b, 245, 92, 107, pine, 3);
  for (let x of [107, 245]) post(b, x, 94, 63, olive);
  const w = 133 - j * 30;
  for (let i = 0; i < 6; i++) l(109, 79 + i, 109 + w, 43 + i, i === 0 ? oak : walnut);
  for (let x of [110, 105 + w]) r(x, 40, 7, 49, walnut);
  for (let y of [43, 72]) plank(b, 108, y, w, 3, brick);
  for (let x of [14, 272]) pile(b, x, 109, 64);
  wheel(b, 48, 103, 18, j, brick);
  wheel(b, 301, 103, 18, j, pine);
}
function seat(b, t, j) {
  land(b, t, 2);
  tree(b, 32, 96, pine, brick);
  tree(b, 321, 96, olive, brick);
  for (let x of [87, 265]) post(b, x, 98, 85, brick);
  flags(b, 88, 30, 176, 8, brick, lagoon);
  flysheet(b, 70, 5, 210, 23, 105, lagoon, brick, 1);
  for (let x of [96, 256]) lantern(b, x, 52, brick, 26);
  for (const x of [121, 226]) b.r(x, 53, 6, 15, walnut);
  table(b, 114, 65, 124, 18, brick);
  plank(b, 116, 47, 120, 6, pine);
  for (let i = 0; i < 4; i++) if (i <= j) letter(b, 126 + i * 25, 64, brick);
  for (let x of [8, 264]) {
    table(b, x, 100, 80, 20, pine);
    book(b, x + 24, 100, olive, j);
    basket(b, x + 60, 104, true);
  }
}
export const { composition, scene } = folio(
  'fence',
  ['Salih', 112],
  [
    ['The first ten years', survey, 'sand', [75, 32, 201, 58]],
    ['A notch in the wood', plane, 'wood', [110, 17, 132, 57]],
    ['Two families on wash day', wash, 'sand', [67, 17, 218, 79]],
    ['Fruit on either side', fruit, 'sand', [132, 4, 88, 88]],
    ['A space for a cart', gate, 'wood', [102, 31, 148, 61]],
    ['A place to sit together', seat, 'stone', [71, 5, 209, 82]],
  ],
  { hills: true, mats: [olive, brick, plum, pine, indigo, lagoon], trim: ochre }
);
