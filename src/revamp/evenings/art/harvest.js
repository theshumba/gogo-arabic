// Each empty space in Samah’s kitchen corresponds to a place on the
// family list. Seven nails by the fire, seven seed packets at the table.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, textile } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { folio, arch, table, lantern, book } from './folio.js';
import { sitting } from './twilight.js';
import { land, tree, verge, post, rails, pile, box } from './hedgerow.js';
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, pine, brick, olive, indigo, plum } = threads;
const { wall, windowBox, basket, pottery } = sitting;
function pan(b, x, y, v) {
  const { r, oval } = b;
  for (let a of [-12, 12]) {
    oval(x + a, y - 6, 4, 3, ink);
    oval(x + a, y - 6, 2, 1, oak);
  }
  oval(x, y - 6, 11, 8, ink);
  oval(x, y - 6, 10, 7, v[1]);
  oval(x - 3, y - 7, 4, 5, v[2]);
  oval(x, y - 11, 11, 3, ink);
  oval(x, y - 11, 10, 2, v[3]);
  oval(x, y - 11, 8, 1, straw);
  r(x - 8, y - 7, 3, 2, gilt);
}
function rack(b, x, y, n, empty, v) {
  b.r(x, y, 29 * n + 8, 5, ink);
  b.r(x + 1, y + 1, 29 * n + 6, 2, oak);
  for (let i = 0; i < n; i++) {
    const a = x + 17 + i * 29;
    b.r(a, y + 3, 2, 6, walnut);
    b.d(a, y + 4, ivory);
    if (i >= empty) {
      b.r(a, y + 6, 1, 9, ink);
      pan(b, a, y + 26, v);
    }
  }
}
function nails(b, t, j) {
  wall(b, -3, 0, 358, 95, t, brick);
  for (let x of [37, 315]) windowBox(b, x, 36, t, brick);
  rack(b, 71, 16, 7, j, pine);
  for (let x of [117, 235]) lantern(b, x, 64, brick, 21);
  table(b, 142, 67, 68, 18, olive);
  pan(b, 176, 68, brick);
  for (let x of [8, 258]) {
    table(b, x, 92, 86, 23, brick);
    basket(b, x + 19, 96, true);
    pottery(b, x + 67, 96, olive);
  }
}
function wheat(b, t, j) {
  land(b, t, 2);
  tree(b, 28, 95, pine);
  const { r, d, l, rand } = b;
  for (let i = 0; i < 148; i++) {
    const x = 55 + i * 2,
      y = 78 + rand(12),
      h = 8 + rand(24),
      wind = 3 + j * 4;
    l(x, y, x - wind, y - h, walnut);
    l(x + 1, y, x + 1 - wind, y - h, straw);
    for (let k = 0; k < 3; k++) {
      r(x - wind - 2 + k, y - h + 2 * k, 4, 2, oak);
      d(x - wind - 1 + k, y - h + 2 * k, ivory);
    }
  }
  rails(b, 16, 103, 319, olive, 10, 24);
  for (let x of [20, 267]) pile(b, x, 120, 60, 2);
}
function shelves(b, t, j) {
  const { r } = b;
  wall(b, -4, 3, 360, 96, t, pine);
  arch(b, 176, 44, 40, 47, t.wall, pine);
  lantern(b, 176, 44, brick, 12);
  for (let x of [12, 235]) {
    r(x, 14, 105, 69, ink);
    r(x + 2, 15, 101, 66, walnut);
    for (let k = 0; k < 3; k++) {
      const y = 33 + 22 * k;
      r(x - 2, y, 109, 4, cedar);
      r(x - 2, y, 109, 1, straw);
      for (let i = 0; i < 5; i++)
        if (k === 2 || i >= j) pottery(b, x + 12 + 20 * i, y, [brick, plum, pine][k]);
    }
    table(b, x + 5, 103, 87, 20, olive);
    basket(b, x + 27, 106, false);
    pan(b, x + 62, 105, indigo);
  }
}
function ribbon(b, t, j) {
  land(b, t, 3);
  for (let x of [64, 288]) post(b, x, 98, 78, brick);
  const { l } = b;
  for (let i = 0; i < 7; i++) {
    const x = 78 + 30 * i,
      y = 22 + Math.round(8 * Math.sin((Math.PI * i) / 6));
    l(x - 15, y - 2, x + 15, y + 2, gilt);
    const v = [pine, brick, olive, plum, indigo, lagoon, brick][i];
    textile(b, x, y, 16, 22 + ((i + j) % 4) * 5, v, ochre);
  }
  for (let x of [6, 271]) {
    box(b, x, 106, 74, brick);
    box(b, x + 15, 87, 44, olive);
    verge(b, x, 119, 70, pine);
  }
}
function packets(b, t, j) {
  const { r, d } = b;
  wall(b, -4, -4, 360, 99, t, indigo);
  for (let x of [30, 322]) windowBox(b, x, 29, t, pine);
  for (let x of [81, 271]) lantern(b, x, 62, plum);
  r(97, 12, 158, 62, ink);
  r(99, 14, 154, 58, cedar);
  r(101, 17, 150, 53, walnut);
  for (let i = 0; i < 7; i++) {
    const x = 104 + i * 21;
    r(x, 19, 18, 48, ink);
    r(x + 1, 20, 16, 46, pine[1]);
    for (let k = 0; k < 4; k++) {
      r(x + 1, 20 + k * 12, 16, 10, k === j ? oak : timber);
      d(x + 9, 26 + k * 12, ivory);
    }
  }
  for (let x of [8, 258]) {
    table(b, x, 96, 85, 26, indigo);
    book(b, x + 20, 96, pine, j);
    letter(b, x + 43, 96, brick);
    letter(b, x + 66, 97, olive);
  }
}
function home(b, t, j) {
  wall(b, -4, 1, 360, 95, t, plum);
  for (let x of [47, 305]) {
    arch(b, x, 46, 42, 45, t.wall, plum);
    lantern(b, x, 40, brick, 13);
  }
  rack(b, 103, 9, 5, 4 - j, olive);
  table(b, 105, 62, 142, 21, plum);
  for (let i = 0; i < 7; i++) letter(b, 112 + i * 19, 63, i <= j ? brick : pine);
  for (let x of [12, 263]) {
    table(b, x, 95, 76, 23, olive);
    pan(b, x + 37, 96, brick);
    for (let a of [x + 9, x + 64]) pottery(b, a, 98, pine);
  }
}
export const { composition, scene } = folio(
  'harvest',
  ['Samah', 103],
  [
    ['The seven nails', nails, 'stone', [71, 16, 211, 33]],
    ['Wheat in the wind', wheat, 'sand', [53, 35, 296, 57]],
    ['What the shelves held', shelves, 'wood', [12, 14, 328, 69]],
    ['Seven strips of colour', ribbon, 'sand', [63, 17, 229, 56]],
    ['The bottom drawer', packets, 'wood', [97, 12, 158, 62]],
    ['A place for each year', home, 'inlay', [103, 9, 155, 75]],
  ],
  { hills: true, mats: [brick, olive, pine, plum, indigo, plum], trim: ochre, sealed: true }
);
