import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid } from '../../art/craft/details.js';
import { book, table, sill } from './folio.js';
import { cup, tea } from './wadi.js';
import { session, masonry, column, pointed, seat, potTree, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, azure, olive } = threads;

function stateChair(b, x, y, h, v, u, a) {
  const { r, oval, d, gem, l } = b;
  oval(x + 2, y + 1, 24, 5, shade, 0.4);
  for (let dx of [-15, 12]) {
    r(x + dx, y - h, 4, h, ink);
    r(x + dx + 1, y - h, 2, h - 1, oak);
    r(x + dx - 1, y - 4, 6, 3, walnut);
    r(x + dx, y - 3, 4, 1, gilt);
    gem(x + dx + 1, y - h, 4, walnut);
    gem(x + dx + 1, y - h, 2, gilt);
  }
  r(x - 12, y - h + 1, 24, h - 16, walnut);
  r(x - 11, y - h + 2, 22, h - 18, v[2]);
  for (let i = 0; i <= a; i++)
    for (let side of [-1, 1]) {
      const dx = side * (i * 2 + 5);
      l(x + dx, y - h + 4, x + dx, y - 19, u[3]);
      d(x + dx, y - h + 4, gilt);
    }
  gem(x, y - h + 11, 7, v[1]);
  gem(x, y - h + 11, 5, gilt);
  gem(x, y - h + 11, 3, u[2]);
  d(x, y - h + 11, ivory);
  r(x - 17, y - 17, 35, 8, ink);
  r(x - 16, y - 16, 33, 6, cedar);
  braid(b, x - 15, y - 16, 31, v, u);
  r(x - 13, y - 19, 27, 4, u[1]);
  r(x - 12, y - 20, 25, 3, u[3]);
  r(x - 10, y - 20, 17, 1, u[4]);
}
function dais(b, t, j) {
  masonry(b, t, 0, 0, 352, 66, t.marble);
  for (let x of [27, 94, 260, 327]) {
    pointed(b, x, 64, 25, 53, indigo);
    hanging(b, x, 12, 38, brick);
  }
  for (let x of [61, 132, 220, 293]) column(b, t, x, 73, 64, plum);
  ceiling(b, t, plum);
  for (let i = 0; i < 3; i++) {
    let x = 110 + i * 7,
      y = 81 - 6 * i,
      w = 132 - i * 14;
    b.r(x, y, w, 7, ink);
    b.r(x + 1, y, w - 2, 6, t.marble[2]);
    b.r(x + 1, y, w - 2, 2, t.marble[4]);
    b.r(154, y, 44, 6, plum[1]);
    b.r(156, y, 40, 6, plum[2]);
  }
  stateChair(b, 176 + [-3, 4, -6, 0][j], 70, 47, plum, indigo, j);
}
function walk(b, t, j) {
  masonry(b, t, 0, 45, 352, 25);
  for (let x of [32, 93, 259, 320]) potTree(b, t, x, 72, 41, lagoon, true);
  for (let x of [0, 224]) {
    table(b, x, 69, 128, 17, olive);
    for (let i = 0; i < 34; i++) {
      let a = x + 4 + b.rand(120),
        y = 66 - b.rand(5);
      b.oval(a, y, 5, 4, t.tree[1 + b.rand(3)]);
      b.d(a - 2, y - 4, t.tree[4]);
      if (i % 4 === 0) b.gem(a, y - 3, 2, i % 3 ? brick[3] : ivory);
    }
  }
  for (let i = 0; i < 4; i++) {
    let x = 132 + 25 * i,
      y = 84 - (i % 2) * 3;
    b.r(x, y, 19, 1, walnut);
    b.r(x + 1, y - 1, 17, 1, ivory);
  }
  stateChair(b, 137 + 25 * j, 80, 46, plum, indigo, 3);
}
function copies(b, t, j) {
  masonry(b, t, 0, 0, 352, 70);
  for (let x of [39, 313]) {
    sill(b, x - 26, 19, 52, 40, lagoon);
    table(b, x - 31, 64, 63, 18, brick);
    tea(b, x - 6, 68, brick);
  }
  ceiling(b, t, indigo);
  for (let [i, v] of [indigo, brick, plum, azure].entries()) {
    let x = 102 + 49 * i;
    if (i <= j) stateChair(b, x, 81, 48, v, i % 2 ? olive : brick, i);
    else {
      b.r(x - 16, 33, 33, 45, t.marble[1], 0.38);
      b.l(x - 16, 33, x + 16, 77, straw);
      b.l(x + 16, 33, x - 16, 77, straw);
    }
  }
}
function ledger(b, t, j) {
  masonry(b, t, 0, 0, 352, 68, t.marble);
  ceiling(b, t, brick);
  for (let x of [20, 332, 110, 242]) column(b, t, x, 74, 62, brick);
  for (let x of [66, 286]) {
    table(b, x - 30, 67, 60, 18, plum);
    book(b, x, 69, brick, j);
    hanging(b, x, 10, 37, plum);
  }
  const { r, d, gem } = b;
  r(126, 16, 100, 54, ink);
  r(127, 17, 98, 52, straw);
  r(129, 19, 94, 48, ivory);
  r(175, 21, 2, 43, oak);
  for (let i = 0; i <= j; i++)
    for (let x of [136, 184]) {
      const y = 25 + i * 10;
      gem(x, y, 3, x < 176 ? indigo[2] : brick[2]);
      r(x + 6, y - 1, 14 + b.rand(9), 1, timber);
      r(x + 7, y + 2, 8 + b.rand(13), 1, oak);
      d(x + 32, y, brick[1]);
    }
  seat(b, 176, 88, plum);
}
function arriving(b, t, j) {
  for (let x of [0, 222]) {
    masonry(b, t, x, 19, 130, 51);
    sill(b, x + 32, 30, 66, 30, indigo);
  }
  for (let x of [130, 222]) column(b, t, x, 73, 71, lagoon);
  for (let i = 0; i < 5; i++) {
    const x = 118 + i * 25;
    b.r(x, 0, 17, 9, ink);
    b.r(x + 1, 0, 14, 8, lagoon[1]);
    b.gem(x + 8, 9, 4, gilt);
  }
  const x = 55 + 69 * j;
  b.oval(x + 21, 90, 51, 4, shade, 0.37);
  for (let i of [-18, 18]) {
    b.oval(x + i, 80, 10, 10, walnut);
    b.oval(x + i, 80, 8, 8, oak);
    for (let k of [-5, 0, 5]) b.l(x + i + k, 75, x + i - k, 85, timber);
    b.gem(x + i, 80, 3, walnut);
    b.d(x + i, 80, gilt);
  }
  b.r(x - 28, 66, 81, 5, ink);
  b.r(x - 26, 67, 78, 2, oak);
  stateChair(b, x, 67, 45, plum, indigo, 3);
}
function rest(b, t, j) {
  masonry(b, t, 0, 0, 352, 68, t.marble);
  for (let x of [62, 290]) {
    sill(b, x - 39, 22, 78, 34, brick);
    potTree(b, t, x, 85, 33, plum);
  }
  for (let x of [12, 114, 238, 340]) column(b, t, x, 73, 66, brick);
  ceiling(b, t, lagoon);
  for (let x of [141, 211]) hanging(b, x, 10, 32, plum);
  table(b, 122, 65, 108, 17, indigo);
  for (let i = 0; i <= j; i++) cup(b, 142 + i * 22, 68, i % 2 ? brick : indigo);
  if (j < 3) stateChair(b, 176, 63, 43, plum, indigo, 3);
  else {
    seat(b, 154, 88, indigo);
    seat(b, 198, 88, brick);
    stateChair(b, 266, 90, 43, plum, indigo, 3);
  }
}

export const { composition, scene } = session(
  'courtesy',
  ['Hilal', 294],
  [
    ['An invitation to sit', dais, 'inlay', [152, 18, 48, 57]],
    ['Across the gravel', walk, 'sand', [118, 28, 116, 59]],
    ['Three more like it', copies, 'stone', [80, 24, 191, 62]],
    ['Courtesy in two columns', ledger, 'wood', [126, 16, 100, 54]],
    ['The borrowed handcart', arriving, 'sand', [24, 17, 299, 78]],
    ['Tea at the low table', rest, 'stone', [122, 51, 165, 42]],
  ],
  [plum, olive, azure, brick, lagoon, indigo],
  false
);
