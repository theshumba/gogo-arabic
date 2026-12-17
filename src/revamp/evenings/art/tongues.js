import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, rolls } from '../../art/craft/details.js';
import { post } from '../../art/craft/canvaswork.js';
import { book, table, sill } from './folio.js';
import { session, masonry, column, pointed, seat, potTree, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, azure, olive } = threads;

function scroll(b, x, y, w, h, v, n = 0) {
  const { r, gem, rand, d } = b;
  r(x + 3, y + 2, w, h, ink, 0.36);
  r(x, y, w, h, timber);
  r(x + 1, y, w - 2, h, ivory);
  r(x + w - 4, y, 3, h, straw);
  for (let a of [y - 1, y + h - 3]) {
    r(x - 3, a, w + 6, 6, ink);
    r(x - 2, a + 1, w + 4, 4, cedar);
    r(x, a + 1, w, 2, straw);
    for (let u of [x - 2, x + w + 1]) {
      r(u, a, 2, 6, v[1]);
      d(u, a, gilt);
    }
  }
  if (n >= 0) {
    for (let i = 0; i < 3 + n; i++) {
      const width = 9 + rand(w - 18);
      r(x + w - width - 6, y + 9 + i * 4, width, 1, i % 2 ? v[1] : timber);
    }
    gem(x + 8, y + h - 9, 4, v[1]);
    gem(x + 8, y + h - 10, 2, v[3]);
    d(x + 9, y + h - 11, gilt);
  }
}
function twoSides(b, t, j) {
  masonry(b, t, 0, 0, 352, 67);
  for (let x of [29, 323]) sill(b, x - 20, 21, 40, 30, lagoon);
  ceiling(b, t, lagoon);
  for (let [i, v] of [brick, indigo].entries()) {
    const x = 92 + i * 168;
    pointed(b, x, 66, 36, 51, v);
    scroll(b, x - 19, 24, 38, 39, v, i ? Math.floor(j / 2) : j);
    table(b, x - 57, 70, 114, 16, v);
    rolls(b, x - 11, 75, v);
    letter(b, x + 15, 75, v);
  }
  seat(b, 176, 87, lagoon, true);
  hanging(b, 176, 10, 36, lagoon);
}
function canals(b, t, j) {
  const { r, oval, d, l, rand } = b;
  masonry(b, t, 0, 28, 352, 41, t.marble);
  for (let x = 9; x < 350; x += 37) if (x < 117 || x > 232) pointed(b, x, 67, 14, 36, lagoon);
  r(0, 66, 352, 27, lagoon[1]);
  for (let i = 0; i < 160; i++) {
    let x = rand(352),
      y = 66 + rand(27);
    r(x, y, rand(12) + 1, 1, lagoon[rand(3) + 2]);
    if (rand(4) === 0) d(x, y + 1, ivory);
  }
  for (let i = 0; i < 2; i++) {
    const v = i ? brick : indigo,
      x = 41 + i * 270;
    post(b, x, 17, 61, v);
    l(x, 18, 176, 35, walnut);
    l(x, 19, 176, 36, straw);
    for (let k = 0; k < 4; k++) {
      const a = x + (i ? -1 : 1) * (19 + 28 * k),
        y = 19 + 3 * k;
      r(a - 6, y + 2, 13, 16, v[1]);
      r(a - 5, y + 2, 11, 14, v[2]);
      b.gem(a, y + 8, 3, gilt);
      d(a, y + 8, v[0]);
    }
  }
  let x = 92 + j * 50;
  oval(x + 5, 87, 48, 3, lagoon[0], 0.5);
  for (let i = 0; i < 9; i++) {
    r(x - 43 + i, 76 + i, 86 - 2 * i, 1, i === 4 ? gilt : walnut);
  }
  r(x - 42, 75, 86, 2, oak);
  r(x - 1, 36, 3, 41, ink);
  r(x, 37, 1, 38, oak);
  for (let i = 0; i < 34; i++) {
    let a = Math.floor(i * 0.89);
    r(x + 2, 37 + i, a, 1, ivory);
    r(x - a - 1, 37 + i, a, 1, straw);
    if (i > 26) r(x + 2, 37 + i, a, 1, j % 2 ? brick[2] : indigo[2]);
  }
}
function lattice(b, t, j) {
  masonry(b, t, 0, 0, 352, 71, t.marble);
  ceiling(b, t, brick);
  for (let x of [19, 333, 109, 243]) column(b, t, x, 78, 67, indigo);
  for (let [i, v] of [brick, indigo].entries()) {
    const x = 64 + i * 224;
    hanging(b, x, 9, 31, v);
    table(b, x - 34, 70, 68, 17, v);
    book(b, x, 70, v, j);
  }
  for (let i = 0; i < 6; i++) {
    const x = 117 + 20 * i,
      v = i < 3 ? brick : indigo;
    b.r(x, 20, 19, 60, ink);
    b.r(x + 1, 21, 17, 58, v[2]);
    b.r(x + 2, 22, 14, 56, v[1]);
    for (let k = 0; k < 4; k++) {
      b.gem(x + 9, 30 + k * 13, 6, v[3]);
      b.gem(x + 9, 30 + k * 13, 5, v[1]);
      b.d(x + 9, 30 + k * 13, ivory);
    }
    b.r(x + 1, 78, 4, 7, walnut);
    b.r(x + 13, 78, 4, 7, walnut);
  }
  scroll(b, 157, 25, 38, 47, lagoon, j);
}
function release(b, t, j) {
  const { r, l, d, oval, rand } = b;
  masonry(b, t, 0, 41, 352, 28);
  for (let x of [30, 100, 252, 322]) potTree(b, t, x, 72, 43, x < 176 ? brick : indigo);
  for (let x of [66, 286]) post(b, x, 15, 60, lagoon);
  l(66, 17, 176, 28, oak);
  l(176, 28, 286, 17, oak);
  for (let i = 0; i < 5; i++)
    hanging(b, 88 + i * 44, 19 + 4 * (2 - Math.abs(2 - i)), 25, i % 2 ? brick : indigo);
  oval(176, 83, 84, 12, shade, 0.3);
  oval(176, 80, 81, 12, t.marble[0]);
  oval(176, 79, 80, 11, t.marble[3]);
  oval(176, 78, 77, 10, t.marble[4]);
  oval(176, 77, 73, 8, azure[2]);
  for (let i = 0; i < 48; i++) {
    r(123 + rand(106), 71 + rand(12), 1 + rand(9), 1, azure[rand(2) + 3]);
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 26; i++) {
      const x = 176 + i * s,
        y = 54 + j * 4 + Math.round((i * i * (21 - j * 4)) / 625);
      r(x, y, 1, 2, azure[3]);
      d(x, y, ivory);
    }
  }
  r(170, 55 + j * 4, 13, 22 - j * 4, t.marble[1]);
  r(172, 55 + j * 4, 7, 22 - j * 4, t.marble[3]);
  r(174, 55 + j * 4, 2, 22 - j * 4, t.marble[4]);
}
function terms(b, t, j) {
  masonry(b, t, 0, 0, 352, 65);
  ceiling(b, t, plum);
  for (let x of [44, 308]) {
    sill(b, x - 34, 22, 68, 32, azure);
    seat(b, x, 81, plum, true);
  }
  table(b, 89, 67, 174, 18, plum);
  for (let [i, v] of [brick, lagoon, indigo].entries()) {
    const x = 122 + 54 * i;
    scroll(b, x - 21, 17, 42, 44, v, i === 1 && j === 0 ? -1 : j);
    rolls(b, x - 10, 74, v);
  }
}
function record(b, t, j) {
  masonry(b, t, 0, 0, 352, 67, t.marble);
  ceiling(b, t, lagoon);
  for (let x of [14, 103, 249, 338]) column(b, t, x, 77, 66, lagoon);
  for (let x of [58, 294]) {
    pointed(b, x, 66, 31, 52, lagoon);
    hanging(b, x, 19, 34, lagoon);
  }
  for (let [i, v] of [brick, indigo].entries()) scroll(b, 119 + 59 * i, 18, 55, 45, v, j);
  table(b, 63, 70, 226, 16, lagoon);
  for (let [i, v] of [brick, lagoon, indigo].entries()) {
    let x = 106 + i * 70;
    if (i === 1) book(b, x, 74, v, j);
    else letter(b, x - 5, 74, v);
  }
}

export const { composition, scene } = session(
  'tongues',
  ['Jumana', 266],
  [
    ['The space between two letters', twoSides, 'wood', [55, 17, 241, 48]],
    ['Across the lock', canals, 'sand', [0, 35, 352, 61]],
    ['The interpreter’s screen', lattice, 'stone', [117, 20, 119, 64]],
    ['Water going quiet', release, 'sand', [95, 49, 162, 42]],
    ['Three versions', terms, 'wood', [101, 16, 150, 50]],
    ['Read it on both sides', record, 'inlay', [119, 18, 116, 45]],
  ],
  [lagoon, azure, indigo, olive, plum, brick],
  false
);
