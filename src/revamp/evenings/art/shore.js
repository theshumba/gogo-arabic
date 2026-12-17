import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls, fronds } from '../../art/craft/details.js';
import { post, ochre, linen, flysheet } from '../../art/craft/canvaswork.js';
import { book, closed, table, lantern, stands, arch } from './folio.js';
import { caseBox } from './wadi.js';
import { dhow, coil, crate, cliff, beam, inside, wind } from './harbour.js';
import { voyage, colours, coast, pier, lines, skiff } from './shoal.js';
const { ink, walnut, oak, straw, gilt, ivory } = p;
const { brick, plum, lagoon, indigo, pine, azure, olive } = threads;

// Nisrin can date a letter from what stood on the opposite shore.
// All four lines of post arrive together at the blue door.
function sort(b, x, y, v, slot) {
  b.r(x, y, 83, 46, ink);
  b.r(x + 2, y + 2, 79, 42, walnut);
  for (let i = 0; i < 8; i++) {
    const a = x + 4 + (i % 4) * 19,
      z = y + 5 + Math.floor(i / 4) * 19;
    b.r(a, z, 17, 15, v[2]);
    b.r(a + 1, z + 1, 15, 12, v[0]);
    if (i !== slot) letter(b, a + 4, z + 4, colours[i % 6]);
    b.r(a + 6, z + 14, 5, 2, gilt);
  }
  beam(b, x - 1, y + 43, 85, v);
}
function office(b, t, j) {
  inside(b, t);
  for (let [x, v, k] of [
    [20, indigo, 0],
    [249, brick, 4],
  ]) {
    sort(b, x, 13, v, j + k);
    table(b, x - 7, 76, 96, 20, v);
    for (let i = 0; i < 4; i++) letter(b, x + 6 + i * 16, 72 + (i % 2) * 3, v);
  }
  skiff(b, 137 + 7 * j, 63, 63, indigo, 1);
  for (let x of [20, 268]) caseBox(b, x, 127, plum, 59);
}
function lanternPost(b, x, y, v) {
  post(b, x, y - 56, 60, v);
  beam(b, x - 17, y - 51, 34, v);
  for (let a of [x - 12, x + 12]) lantern(b, a, y - 33, v, y - 47);
}
function tidePost(b, t, j, day) {
  coast(b, t, 103, 45, 180, 16, day);
  for (let x of [23, 258]) {
    pier(b, x, 72, 77, pine);
    lanternPost(b, x + 40, 73, brick);
  }
  skiff(b, 65 + 42 * j, 81, 83, lagoon, 3);
  for (let x of [17, 271]) {
    crate(b, x, 77, 35, brick);
    caseBox(b, x + 22, 116, pine, 39);
    letter(b, x + 35, 94, lagoon);
  }
}
function drying(b, t, j) {
  dhow(b, 35, 71, 68, t, lagoon);
  dhow(b, 215, 69, 47, t, brick);
  for (let x of [39, 310]) post(b, x, 12, 89, azure);
  for (let k = 0; k <= 1; k++)
    for (let i = 0; i < 270; i++) {
      const a = 40 + i,
        y = 15 + 27 * k + Math.round(10 * Math.sin((i * Math.PI) / 270));
      b.r(a, y, 1, 2, ink);
      b.d(a, y + 1, straw);
      const n = Math.round(i / 29);
      if (i % 29 === 9 && n < 9 && (i < 110 || k === 0 || n <= j + 4)) {
        b.r(a, y, 16, 17, ink);
        b.r(a + 1, y + 1, 14, 15, ivory);
        letter(b, a + 3, y + 5, azure);
        b.r(a + 5, y - 2, 3, 6, colours[n % 6][2]);
      }
    }
  table(b, 4, 86, 91, 18, pine);
  book(b, 50, 86, plum, j);
  caseBox(b, 281, 111, azure, 57);
  rolls(b, 301, 92, azure);
}
function scaffold(b, t, j) {
  coast(b, t, 0, 43, 129, 28, true);
  cliff(b, 157, 71, 201, 13, t);
  for (let x of [194, 237, 280, 323]) {
    post(b, x, 25, 58, lagoon);
    post(b, x + 12, 26, 57, pine);
    for (let k = 0; k < 2; k++) b.l(x, 30 + k, x + 12, 69 + k, oak);
  }
  for (let n = 0; n <= j; n++) beam(b, 192, 68 - 13 * n, 145, indigo);
  for (let x of [202, 305]) wind(b, x, 25, 26, brick);
  if (j === 3) flysheet(b, 179, 7, 163, 23, 42, azure, linen, 1);
  skiff(b, 92, 84, 65, indigo, 1);
  coil(b, 21, 108, 15);
  crate(b, 40, 80, 32, azure);
}
function order(b, t, j) {
  inside(b, t);
  beam(b, 15, 27, 90, azure);
  beam(b, 246, 27, 90, brick);
  for (let [x, v] of [
    [24, azure],
    [256, brick],
  ]) {
    for (let a = 0; a < 4; a++) rolls(b, x + 20 * a, 27, v);
    stands(b, x, 55, 9, v);
  }
  table(b, 43, 77, 265, 18, plum);
  for (let i = 0; i < 4; i++) {
    const x = 72 + i * 67;
    b.r(x - 16, 70, 32, 8, ink);
    b.r(x - 14, 71, 28, 5, colours[i][3]);
    if (i <= j) book(b, x, 72, colours[i], i);
    else closed(b, x - 14, 66, 26, colours[i]);
  }
  for (let x of [12, 271]) caseBox(b, x, 121, azure, 65);
}
function doors(b, t, j, day) {
  coast(b, t, 98, 38, 170, 27, day);
  for (let [x, v] of [
    [8, azure],
    [250, brick],
  ]) {
    b.r(x, 25, 94, 72, t.sand[2]);
    for (let a = 25; a < 92; a += 7) b.r(x, a, 94, 1, t.sand[1], 0.48);
    arch(b, x + 46, 55, 29, 41, linen, v);
    for (let dx = 0; dx < 37; dx++) {
      if (x === 8 && Math.abs(dx - 18) < 6 * j) continue;
      const top = 55 - Math.round(Math.sqrt(362 - (dx - 18) ** 2));
      b.r(x + 28 + dx, top, 1, 96 - top, v[dx % 8 ? 2 : 1]);
      b.d(x + 28 + dx, top, v[4]);
    }
    beam(b, x - 5, 17, 104, v);
    braid(b, x - 2, 23, 98, v, ochre);
    letter(b, x + 64, 62, v);
    lantern(b, x + 11, 43, v, 23);
  }
  lines(b, 87, 15, 174, 18, j, azure);
  skiff(b, 127, 84, 85, azure, 2);
  fronds(b, 100, 93, olive);
  fronds(b, 251, 91, olive);
}
export const { composition, scene } = voyage(
  'shore',
  ['Nisrin', 247],
  [
    ['Two gaps in the pigeonholes', office, 'wood', [15, 11, 90, 56]],
    ['Twin lights at the landing', tidePost, 'stone', [18, 15, 312, 80]],
    ['A washing line of letters', drying, 'wood', [37, 9, 279, 72]],
    ['The roof goes on last', scaffold, 'sand', [174, 6, 168, 78]],
    ['Four years in order', order, 'wood', [42, 47, 267, 48]],
    ['Post at the blue door', doors, 'stone', [6, 10, 100, 87]],
  ],
  true
);
