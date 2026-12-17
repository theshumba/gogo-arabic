import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls, fronds, smallShip } from '../../art/craft/details.js';
import { post, ochre } from '../../art/craft/canvaswork.js';
import { book, table } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox } from './wadi.js';
import { coil, crate, cliff, beam, inside, wind } from './harbour.js';
import { voyage, coast, pier, lines, skiff } from './shoal.js';
const { ink, walnut, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, pine, azure } = threads;

// Salwa leaves a cutaway in the ledge where the reader can follow the
// position of a weighted string without moving the things below it.
function steps(b, x, y, v, level) {
  for (let i = 0; i < 6; i++) {
    const z = x + 8 * i,
      h = y + 6 * i;
    b.r(z, h, 51, 30 - i * 4, v[1]);
    b.r(z, h, 51, 4, v[2]);
    b.r(z, h, 51, 2, v[4]);
    b.d(z + 18, h + 2, ivory);
  }
  b.r(x - 1, y - 17, 5, 67, ink);
  b.r(x, y - 16, 2, 66, oak);
  for (let i = 0; i < 10; i++)
    b.r(x, y - 13 + 6 * i, 4 + (i % 2) * 4, 2, i === level ? brick[3] : gilt);
}
function sandals(b, t, j, day) {
  coast(b, t, -20, 43, 129, 21, day);
  coast(b, t, 237, 29, 122, 43, day);
  skiff(b, 123, 67 + j * 4, 75, azure, 1);
  steps(b, 28, 48, indigo, 4 + j);
  steps(b, 239, 48, pine, 3 + j);
  for (let x of [50, 286]) {
    coil(b, x, 112, 15);
    b.oval(x + 19, 113, 6, 12, walnut);
    b.oval(x + 19, 112, 5, 11, oak);
    b.oval(x + 32, 110, 6, 12, walnut);
    b.oval(x + 32, 109, 5, 11, oak);
    for (let i of [19, 32]) b.r(x + i - 6, i === 19 ? 106 : 103, 12, 4, lagoon[2]);
  }
}
function loop(b, t, j, day, n) {
  const { r, d, oval, rand } = b;
  for (let i = 0; i < 352; i++) {
    const line = 30 + Math.round(2 * Math.sin(i / 19 + j) + Math.cos(i / 7)),
      u = t.sea;
    r(i, line, 1, 91 - line, u[0]);
    for (let k = 1; k <= 3; k++)
      r(i, line, 1, Math.round((96 - line) * (0.84 - k / 6)) + rand(4), u[k]);
    if (i % 12 < 10) r(i, line, 1, 2, u[4]);
  }
  for (let i = 0; i < 300; i++) {
    const x = rand(352),
      y = 32 + rand(55);
    d(x, y, t.sea[4], 0.5);
    r(x, y + 1, 2 + rand(8), 1, t.sea[3], 0.55);
  }
  for (let x of [0, 35, 84, 218, 284, 335]) {
    const y = 69 + Math.round(Math.sin(x * 0.13) * 10);
    cliff(b, x - 37, y, 74, 89 - y, t);
    for (let z of [-12, 0, 12]) fronds(b, x + z, y + 4 + (z === 0 ? 0 : 3), pine);
  }
  const k = n > 16 ? 3 - j : j,
    x = 124 + 25 * k;
  skiff(b, x - 21, 34, 81, brick);
  r(x, 24, 2, 54, gilt);
  r(x + 1, 25, 1, 53, ink);
  for (let y = 35; y < 75; y += 9) r(x - 1, y, 4, 2, ivory);
  oval(x, 77, 4, 4, ink);
  oval(x - 1, 76, 2, 2, straw);
  if (n > 16) {
    for (let z of [22, 68, 296]) {
      r(z, 15, 3, 76, walnut);
      wind(b, z, 14, 24, brick);
    }
    for (let z = 151; z <= 190; z += 9) fronds(b, z, 88, lagoon);
    b.l(22, 20, 68, 27, ivory);
    b.l(68, 27, 296, 19, ivory);
  } else {
    for (let z of [17, 294]) sitting.basket(b, z + 8, 107, plum);
  }
}
function rack(b, t, j) {
  for (let x of [41, 302]) post(b, x, 6, 93, azure);
  beam(b, 24, 6, 297, pine);
  braid(b, 32, 10, 280, pine, ochre);
  for (let i = 0; i < 4; i++) {
    const x = 81 + 62 * i,
      y = i === j ? 72 : 43;
    b.r(x, 14, 1, y - 29, ink);
    b.l(x - 11, y - 10, x, y - 19, gilt);
    b.l(x + 11, y - 10, x, y - 19, gilt);
    sitting.basket(b, x, y);
    if (i === j) letter(b, x - 4, y - 11, brick);
  }
  pier(b, 30, 83, 280, lagoon);
  crate(b, 26, 86, 30, azure);
  caseBox(b, 252, 117, brick, 63);
}
function trace(b, t, j) {
  inside(b, t);
  table(b, 9, 76, 95, 20, lagoon);
  table(b, 248, 76, 95, 20, brick);
  for (let x of [23, 263]) {
    b.r(x, 17, 66, 51, ink);
    b.r(x + 1, 18, 64, 49, straw);
    b.r(x + 3, 19, 60, 46, ivory);
    for (let dx = 0; dx < 55; dx++) {
      const y = 48 + Math.round(6 * Math.sin(dx / 5) + 4 * Math.cos(dx / 3));
      if (x > 23 && dx >= 13 * (j + 1)) continue;
      b.r(x + 5 + dx, y, 1, 62 - y, lagoon[3]);
      b.r(x + 5 + dx, y, 1, 2, indigo[1]);
      b.d(x + 5 + dx, 31, azure[1]);
    }
    smallShip(b, x + 40, 31, brick);
    rolls(b, x + 5, 79, plum);
  }
  skiff(b, 149, 64, 62, brick);
}
function archive(b, t, j) {
  coast(b, t, 0, 42, 163, 18, true);
  coast(b, t, 189, 42, 163, 18, true);
  for (let x of [12, 97, 182, 267]) {
    post(b, x, 28, 61, plum);
    post(b, x + 71, 28, 61, plum);
    beam(b, x - 5, 25, 80, lagoon);
    beam(b, x - 5, 72, 80, lagoon);
    if (x <= 12 + 85 * j) book(b, x + 35, 71, plum, j);
    else sitting.basket(b, x + 34, 72);
  }
  lines(b, 12, 26, 324, -21, j, lagoon);
  for (let x of [40, 291]) coil(b, x, 105, 24);
}
export const { composition, scene } = voyage(
  'diver',
  ['Salwa', 220],
  [
    ['Sandals on the upper step', sandals, 'stone', [27, 31, 93, 92]],
    ['A sounding line', loop, 'sand', [96, 14, 176, 70]],
    ['Three baskets stay up', rack, 'wood', [24, 5, 298, 74]],
    ['What lies on the bottom', trace, 'wood', [21, 14, 310, 67]],
    ['The marked beds', loop, 'sand', [23, 12, 290, 77]],
    ['Four accounts of the reef', archive, 'stone', [7, 19, 330, 64]],
  ]
);
