import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, rolls } from '../../art/craft/details.js';
import { book, table, stands, sill } from './folio.js';
import { caseBox, cup } from './wadi.js';
import { session, masonry, column, pointed, seat, ceiling, hanging } from './palaceKit.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, mulberry, pine, azure } = threads;

// A rush chair with a square peg and a drawer in one arm. Later the
// mortise in the table explains the notch that looks like a missing badge.
function rush(b, x, y, open = 0) {
  const { r, d, l, oval } = b;
  oval(x + 3, y + 1, 19, 4, shade, 0.4);
  for (let a of [x - 13, x + 10]) {
    r(a, y - 42, 4, 43, ink);
    r(a + 1, y - 41, 2, 41, oak);
    d(a + 1, y - 37, ivory);
  }
  r(x - 11, y - 38, 23, 20, walnut);
  r(x - 10, y - 36, 21, 16, straw);
  for (let j = -22; j <= 22; j += 4) {
    const left = Math.max(-10, j - 15),
      right = Math.min(10, j);
    if (left <= right) {
      l(x + left, y - 36 + j - left, x + right, y - 36 + j - right, cedar);
      l(x - left, y - 36 + j - left, x - right, y - 36 + j - right, oak);
    }
  }
  r(x - 10, y - 40, 21, 4, ink);
  r(x - 10, y - 40, 21, 2, cedar);
  r(x - 4, y - 40, 9, 4, ink);
  d(x + 2, y - 38, gilt);
  r(x - 15, y - 20, 31, 11, ink);
  r(x - 14, y - 19, 29, 8, lagoon[2]);
  r(x - 12, y - 18, 25, 3, lagoon[3]);
  braid(b, x - 14, y - 16, 28, lagoon, indigo);
  r(x + 11, y - 23, 5 + open * 3, 7, ink);
  r(x + 11, y - 22, 4 + open * 3, 4, cedar);
  if (open) r(x + 14, y - 22, open * 3 - 1, 2, ivory);
  d(x + 14 + open * 3, y - 20, gilt);
}
function reading(b, t, j) {
  masonry(b, t, 0, 0, 352, 71);
  ceiling(b, t, indigo);
  for (let x of [11, 229]) {
    for (let i = 0; i < 3; i++) stands(b, x, 32 + 17 * i, 15, i % 2 ? pine : plum);
    table(b, x, 73, 112, 15, indigo);
  }
  hanging(b, 176, 10, 27, lagoon);
  rush(b, 176, 86, j);
}
function lens(b, t, j) {
  const { r, oval, l } = b;
  masonry(b, t, 0, 0, 352, 69, t.marble);
  ceiling(b, t, lagoon);
  for (let x of [49, 303]) sill(b, x - 35, 23, 70, 32, plum);
  table(b, 76, 65, 200, 20, lagoon);
  r(109, 15, 137, 46, ink);
  r(111, 17, 133, 42, ivory);
  for (let i = 0; i < 4; i++) {
    const x = 117 + 31 * i;
    r(x, 24, 21, 29, oak);
    r(x + 1, 25, 19, 27, straw);
    r(x + i * 4 + 1, 24, 6, 6, ink);
    r(x + 7, 39, 8, 2, cedar);
    r(x + 4, 46, 9, 1, timber);
  }
  const x = 126 + j * 31;
  l(x + 10, 49, x + 28, 69, walnut);
  l(x + 11, 49, x + 29, 69, walnut);
  l(x + 12, 49, x + 30, 69, oak);
  oval(x, 39, 17, 17, ink);
  oval(x, 39, 16, 16, gilt);
  oval(x, 39, 14, 14, walnut);
  oval(x, 39, 13, 13, lagoon[4]);
  r(x - 8, 34, 17, 14, oak);
  r(x - 4 + j, 34, 8, 9, ink);
  r(x - 7, 45, 13, 1, timber);
  l(x - 11, 37, x - 2, 28, ivory);
  rolls(b, 97, 70, plum);
  rolls(b, 240, 70, lagoon);
}
function rail(b, t, j) {
  masonry(b, t, 0, 0, 352, 69, t.marble);
  for (let x of [50, 134, 218, 302]) pointed(b, x, 69, 33, 65, lagoon, indigo[1]);
  for (let i = 0; i < 4; i++) {
    const x = 50 + i * 84;
    if (i <= j) {
      b.r(x - 19, 25, 38, 35, walnut);
      b.r(x - 18, 26, 36, 33, ivory);
      b.r(x - 16, 28, 32, 29, straw);
      for (let z = 0; z <= i; z++) {
        b.r(x - 9 + z * 6, 34, 4, 17, cedar);
        b.r(x - 9 + z * 6, 34, 2, 16, plum[1]);
        b.d(x - 9 + z * 6, 35, gilt);
      }
    } else hanging(b, x, 11, 36, plum);
  }
  for (let x = 8; x < 352; x += 84) column(b, t, x, 77, 76, lagoon);
  for (let x = 15; x < 352; x += 20) {
    b.r(x, 68, 5, 19, ink);
    b.r(x + 1, 69, 2, 17, cedar);
    b.gem(x + 2, 68, 4, walnut);
    b.gem(x + 2, 68, 2, gilt);
  }
  braid(b, 0, 72, 352, plum, brick);
}
function jury(b, t, j) {
  masonry(b, t, 0, 0, 352, 62);
  ceiling(b, t, mulberry);
  for (let i = 0; i < 7; i++) {
    const x = 23 + i * 51;
    if (i !== 3) {
      sill(b, x - 18, 20, 36, 28, indigo);
      seat(b, x, 68, plum);
    } else hanging(b, x, 10, 28, lagoon);
  }
  for (let x of [0, 204]) table(b, x, 63, 148, 18, plum);
  rush(b, 176, 84, j);
}
function join(b, t, j) {
  const { r, d } = b;
  masonry(b, t, 0, 0, 352, 70);
  ceiling(b, t, pine);
  for (let x of [41, 311]) {
    sill(b, x - 26, 22, 52, 33, azure);
    caseBox(b, x - 22, 81, lagoon, 44);
  }
  table(b, 78, 66, 195, 18, pine);
  for (let i = 0; i < 4; i++) {
    let x = 95 + 45 * i;
    r(x, 21, 32, 41, ink);
    r(x + 1, 22, 30, 39, ivory);
    if (i <= j) {
      r(x + 5, 27, 21, 8, timber);
      r(x + 12, 35, 8, 5, timber);
      r(x + 6, 28, 19, 1, oak);
      r(x + 5, 47, 21, 8, cedar);
      r(x + 12, 47, 8, 6, ivory);
      d(x + 7, 50, gilt);
    }
    rolls(b, x + 3, 70, i % 2 ? lagoon : indigo);
  }
}
function fit(b, t, j) {
  masonry(b, t, 0, 0, 352, 71);
  ceiling(b, t, lagoon);
  for (let x of [28, 324, 115, 237]) column(b, t, x, 77, 66, lagoon);
  for (let x of [71, 281]) {
    for (let i = 0; i < 2; i++) stands(b, x - 31, 36 + 17 * i, 8, plum);
    table(b, x - 32, 68, 64, 18, indigo);
    book(b, x, 70, indigo, j);
  }
  table(b, 130, 37, 92, 17, lagoon);
  hanging(b, 176, 10, 23, plum);
  rush(b, 176, 90 - j * 2);
  if (j === 3) {
    b.r(172, 37, 9, 9, cedar);
    b.r(173, 37, 6, 8, oak);
    b.d(175, 41, gilt);
    cup(b, 207, 43, lagoon);
  }
}

export const { composition, scene } = session(
  'reserved',
  ['Rashida', 297],
  [
    ['A chair among the books', reading, 'wood', [158, 43, 45, 44]],
    ['In the lens', lens, 'wood', [104, 14, 143, 58]],
    ['Behind the rail', rail, 'stone', [29, 23, 294, 42]],
    ['Room for a seventh', jury, 'inlay', [160, 40, 42, 46]],
    ['The joiner’s drawings', join, 'wood', [95, 21, 167, 41]],
    ['Close to the table', fit, 'inlay', [130, 37, 92, 54]],
  ],
  [indigo, lagoon, plum, mulberry, pine, azure],
  true
);
