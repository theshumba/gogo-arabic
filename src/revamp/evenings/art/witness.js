import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter } from '../../art/craft/details.js';
import { post } from '../../art/craft/canvaswork.js';
import { book, table, stands, sill } from './folio.js';
import { sitting } from './twilight.js';
import { caseBox } from './wadi.js';
import { wheel } from './hedgerow.js';
import { coil, crate, cliff, beam, inside } from './harbour.js';
import { voyage, colours, coast, pier, skiff, lightHouse } from './shoal.js';
const { ink, shade, walnut, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, pine, azure } = threads;

// Luay reconstructs a moving light with an amber lamp. A six-part
// witness rail fills up, but only four marks belong to each hearing.
function lamp(b, x, y, lit) {
  const { r, l, oval } = b;
  oval(x + 2, y + 1, 12, 3, shade, 0.4);
  r(x - 10, y - 4, 20, 4, ink);
  r(x - 9, y - 4, 18, 3, oak);
  r(x - 7, y - 21, 14, 17, ink);
  r(x - 5, y - 19, 10, 13, lit ? gilt : indigo[1]);
  r(x - 4, y - 18, 4, 11, lit ? ivory : indigo[3]);
  r(x + 2, y - 19, 1, 13, walnut);
  r(x - 10, y - 23, 20, 4, ink);
  r(x - 9, y - 22, 18, 2, cedar);
  for (let i = 0; i < 5; i++) {
    r(x - i - 2, y - 28 + i, 4 + 2 * i, 1, ink);
    r(x - i - 1, y - 28 + i, 1 + i, 1, gilt);
  }
  l(x - 7, y - 20, x, y - 33, straw);
  l(x, y - 33, x + 7, y - 20, straw);
  if (lit) sitting.glow(b, x, y - 14, 24);
}
function docket(b, t, j) {
  inside(b, t);
  sill(b, 17, 15, 86, 38, indigo);
  sill(b, 247, 15, 86, 38, lagoon);
  for (let x of [16, 245]) {
    table(b, x, 72, 92, 20, brick);
    stands(b, x + 7, 70, 10, azure);
  }
  table(b, 132, 70, 88, 19, pine);
  lamp(b, 176, 71, false);
  for (let i = 0; i <= j; i++) letter(b, 135 + i * 19, 72, azure);
  caseBox(b, 27, 119, pine, 58);
  caseBox(b, 267, 119, pine, 58);
}
function twoLights(b, t, j) {
  cliff(b, 7, 55, 84, 18, t);
  cliff(b, 237, 44, 111, 29, t);
  lightHouse(b, 52, 60, 31, t, brick, j < 2);
  lightHouse(b, 296, 51, 23, t, lagoon, j >= 2);
  skiff(b, 87 + 35 * j, 73, 67, indigo, 1);
  pier(b, 0, 81, 112, azure);
  pier(b, 245, 81, 107, azure);
  for (let x of [60, 286]) lamp(b, x, 81, x === 60 ? j > 1 : j < 2);
}
function lineOfSight(b, t, j, day) {
  coast(b, t, 62, 37, 215, 29, day);
  for (let x of [51, 279]) post(b, x, 44, 51, indigo);
  beam(b, 47, 42, 239, lagoon);
  lamp(b, 62 + 69 * j, 42, true);
  for (let i = 0; i < 4; i++) {
    const x = 49 + 67 * i;
    for (let k = 0; k < 2; k++) crate(b, x + k * 29, 65, 29, colours[i]);
    if (i !== j) crate(b, x + 14, 36, 29, colours[i + 1]);
  }
  coil(b, 71, 113, 19);
  coil(b, 275, 111, 18);
}
function rails(b, t, j) {
  pier(b, 13, 70, 322, pine);
  for (let x of [18, 323]) post(b, x, 8, 88, plum);
  beam(b, 13, 8, 318, indigo);
  for (let x = 31; x < 319; x += 10) b.r(x, 14, 2, x % 20 === 1 ? 7 : 4, gilt);
  const xx = 91 + 51 * j;
  b.r(xx - 1, 9, 3, 32, walnut);
  b.r(xx, 11, 1, 30, straw);
  wheel(b, xx, 20, 8, j, plum);
  lamp(b, xx, 72, true);
  for (let x of [44, 297]) {
    wheel(b, x, 57, 19, j, pine);
    crate(b, x - 13, 79, 27, brick);
  }
}
function reflection(b, t, j) {
  cliff(b, 101, 40, 173, 17, t);
  lightHouse(b, 158, 48, 17, t, brick);
  for (let x of [81, 245]) {
    b.r(x - 10, 50, 20, 8, walnut);
    b.r(x - 9, 51, 17, 3, oak);
    lamp(b, x, 51, j < 2 ? x === 81 : x === 245);
    for (let i = 0; i < 23; i++) {
      const z = x + Math.round(Math.sin(2 * i + j) * 6);
      b.r(z - 3, 59 + i, 3 + b.rand(9), 1, (j < 2 ? x === 81 : x === 245) ? gilt : t.sea[1], 0.67);
    }
  }
  skiff(b, 70 + 45 * j, 87, 58, lagoon);
  for (let x of [8, 295]) {
    pier(b, x, 70, 53, indigo);
    coil(b, x + 25, 74, 20);
  }
}
function verdict(b, t, j) {
  inside(b, t);
  for (let x of [8, 242]) {
    beam(b, x, 30, 101, brick);
    beam(b, x, 55, 101, pine);
  }
  for (let i = 0; i < 24; i++) {
    const x = (i < 12 ? 14 : 248) + (i % 6) * 15,
      y = 21 + Math.floor((i % 12) / 6) * 25;
    if (i < 21 + j) letter(b, x, y, colours[i % 6]);
  }
  table(b, 50, 77, 250, 18, brick);
  for (let x of [69, 121, 227, 282]) book(b, x, 76, indigo, j);
  lamp(b, 176, 75, true);
  for (let x of [24, 250]) caseBox(b, x, 127, pine, 65);
}
export const { composition, scene } = voyage(
  'witness',
  ['Luay', 233],
  [
    ['One lamp on the record', docket, 'stone', [131, 30, 93, 63]],
    ['The lights change places', twoLights, 'wood', [22, 5, 302, 78]],
    ['Which gap was open?', lineOfSight, 'wood', [46, 7, 246, 84]],
    ['An experiment at the yard', rails, 'wood', [12, 7, 320, 72]],
    ['Two reflections', reflection, 'sand', [63, 20, 208, 67]],
    ['Twenty-four statements', verdict, 'stone', [6, 12, 339, 69]],
  ],
  true
);
