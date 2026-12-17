// Nahla’s guest is known by different names. Follow his belongings,
// the people he helped and the host who remembers him.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, textile, letter, rolls, thread } from '../../art/craft/details.js';
import { post, flysheet, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { folio, table, lantern, book, arch, spine } from './folio.js';
import { dunes, camp, palm, caseBox, tea, cup, awning, lining, fabrics } from './wadi.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, indigo, lagoon, mulberry, pine } = threads;
function guest(b, t, j, day) {
  dunes(b, t, day, 1);
  camp(b, 123, 75, plum);
  camp(b, 225, 72, indigo);
  lining(b, -3, 99, mulberry);
  lining(b, 252, 103, mulberry);
  for (let x of [92, 259]) post(b, x, 0, 96, lagoon);
  for (let i = 0; i < 352; i++) {
    const drop = 6 + Math.floor((26 * (Math.sin(((i - 88) * Math.PI) / 177) + 1)) / 2);
    b.r(i, 0, 1, drop, ink);
    b.r(i, 0, 1, drop - 3, mulberry[i % 21 < 8 ? 2 : 1]);
    b.r(i, drop - 4, 1, 2, gilt);
    if (i % 7 < 2) b.r(i, drop, 1, 4, ochre[3]);
  }
  for (const x of [34, 317]) lantern(b, x, 42, ochre);
  table(b, 15, 101, 65, 22, lagoon);
  tea(b, 37, 104, mulberry);
  table(b, 271, 101, 64, 22, lagoon);
  for (let k = 0; k <= j; k++) cup(b, 282 + k * 12, 105, linen);
  textile(b, 122, 75, 111, 18, mulberry, ochre);
  sitting.roll(b, 153, 71, lagoon, 44);
  sitting.roll(b, 156, 65, plum, 38);
}
function press(b, t, j, day) {
  const { r, d, oval } = b;
  dunes(b, t, day, 0, 8, 317);
  palm(b, t, 52, 96, 56, 1);
  palm(b, t, 298, 94, 67, -1);
  for (const x of [120, 232]) post(b, x, 20, 71, brick);
  flysheet(b, 100, 2, 152, 21, 78, indigo, ochre, 2);
  braid(b, 102, 26, 147, indigo, ochre);
  table(b, 124, 67, 103, 19, indigo);
  for (let i = 0; i < 3; i++) {
    const x = 145 + i * 30;
    oval(x, 46, 9, 9, ink);
    oval(x - 1, 46, 7, 8, brick[2]);
    r(x - 6, 41, 3, 9, brick[3]);
    r(x - 2, 39, 2, 13, brick[1]);
    r(x - 8, 46, 16, 2, straw);
    d(x - 6, 45, ivory);
    r(x - 9, 38, 18, 3, walnut);
    r(x - 8, 38, 16, 1, gilt);
    r(x - 1, 31, 2, 7, walnut);
    r(x - 2, 53, 5, 6, ink);
    r(x - 2, 53, 3, 6, gilt);
    if (i === j % 3) r(x, 59, 1, j === 3 ? 4 : 2, gilt);
    cup(b, x, 70, linen);
  }
  for (let i = 0; i < 2; i++) {
    const x = 67 + i * 201;
    oval(x, 111, 19, 5, shade, 0.45);
    r(x - 14, 83, 28, 28, ink);
    r(x - 13, 84, 26, 25, oak);
    for (let y of [88, 98, 105]) r(x - 13, y, 26, 2, walnut);
    oval(x, 83, 14, 5, ink);
    oval(x, 83, 12, 4, timber);
    for (let k = 0; k < 15; k++)
      r(x - 9 + b.rand(18), 81 + b.rand(5), 2, 1, k % 2 ? walnut : straw);
  }
}
function slips(b, t, j, day) {
  const { r, l, d, gem } = b;
  dunes(b, t, day, 2);
  awning(b, -5, 26, 104, 63, plum, ochre, 2);
  awning(b, 253, 29, 103, 62, pine, linen);
  for (let x of [90, 262]) post(b, x, 21, 71, plum);
  for (let i = 0; i < 172; i++) {
    const y = 24 + Math.round(10 * Math.sin((i * Math.PI) / 172));
    r(90 + i, y, 1, 2, ink);
    d(90 + i, y, gilt);
  }
  for (let i = 0; i < 8; i++) {
    const x = 106 + i * 20,
      y = 24 + Math.round(10 * Math.sin(((x - 90) * Math.PI) / 172));
    const v = fabrics[(i + j) % 6];
    r(x - 2, y - 2, 4, 7, oak);
    r(x - 5, y + 4, 11, 19, ink);
    r(x - 4, y + 5, 9, 17, ivory);
    for (let m = 0; m < 3; m++) r(x - 3, y + 7 + m * 2, 5 + (m % 2), 1, timber);
    gem(x, y + 17, 3, v[2]);
    gem(x, y + 17, 1, gilt);
    l(x + 4, y + 22, x + 7, y + 23, oak);
  }
  table(b, 10, 110, 74, 19, plum);
  for (let k = 0; k <= j; k++) thread(b, 22 + k * 16, 104, fabrics[k]);
  caseBox(b, 148, 90, plum, 56);
  table(b, 268, 98, 63, 19, pine);
  rolls(b, 284, 101, brick);
  letter(b, 307, 96, pine);
}
function keys(b, t, j) {
  const { r, oval } = b;
  sitting.wall(b, 0, 0, 352, 95, t, brick);
  arch(b, 176, 58, 56, 33, t.wall, indigo);
  for (let x of [38, 314]) {
    arch(b, x, 47, 23, 43, t.brick, brick);
    lantern(b, x, 54, brick, 31);
  }
  for (let i = 0; i < 6; i++) {
    const x = 140 + i * 14;
    r(x - 4, 41, 9, 27, walnut);
    r(x - 4, 41, 7, 26, timber);
    r(x - 4, 41, 2, 26, cedar);
    r(x - 1, 45, 2, 8, ink);
    oval(x, 54, 4, 4, ink);
    oval(x, 54, 3, 3, gilt);
    oval(x, 54, 2, 2, walnut);
    r(x - 1, 57, 3, 8, ink);
    r(x - 1, 57, 2, 8, straw);
    r(x + 1, 62, 3, 2, gilt);
    if (i < j + 2) r(x - 3, 46, 7, 2, lagoon[3]);
  }
  b.gem(176, 25, 10, lagoon[2]);
  b.gem(176, 25, 8, gilt);
  b.gem(176, 25, 6, indigo[0]);
  b.gem(176, 25, 3, brick[3]);
  for (let x of [75, 272]) {
    r(x, 13, 6, 78, walnut);
    r(x + 1, 14, 2, 76, oak);
    braid(b, x - 2, 40, 10, brick, ochre);
  }
  r(131, 40, 90, 5, ink);
  r(132, 40, 88, 2, oak);
  table(b, 123, 70, 106, 19, indigo);
  letter(b, 136 + j * 21, 68, lagoon);
  for (let x of [50, 271]) {
    caseBox(b, x - 5, 119, mulberry, 41);
    sitting.roll(b, x - 2, 99, brick, 34);
  }
}
function basin(b, t, j, day) {
  const { r, oval, l, rand } = b;
  dunes(b, t, day, 4, 35, 305);
  post(b, 86, 35, 58, pine);
  post(b, 266, 35, 58, pine);
  r(80, 32, 193, 7, ink);
  r(80, 33, 192, 3, oak);
  r(82, 33, 189, 1, straw);
  for (let k = 0; k < 4; k++) {
    const x = 110 + k * 44,
      v = k === j ? lagoon : ochre;
    r(x, 33, 1, 14, walnut);
    sitting.pottery(b, x, 57, v);
    if (k === j) for (let z = 0; z < 5; z++) l(x - 1, 56 + z * 2, x, 57 + z * 2, lagoon[4]);
  }
  r(90, 68, 172, 17, ink);
  r(91, 69, 170, 15, t.brick[2]);
  oval(176, 84, 86, 7, t.brick[2]);
  for (let i = 0; i < 11; i++) {
    const x = 95 + i * 16;
    r(x, 69, 2, 15, t.brick[1]);
    b.gem(x + 7, 83, 3, lagoon[2]);
    b.gem(x + 7, 83, 1, ivory);
  }
  oval(176, 68, 86, 9, ink);
  oval(176, 68, 84, 8, t.wall[4]);
  oval(176, 68, 79, 6, t.pool[0]);
  oval(176, 69, 78, 5, t.pool[2]);
  for (let n = 0; n < 28; n++) r(109 + rand(130), 66 + rand(6), 4 + rand(7), 1, t.pool[4]);
  for (let x of [22, 272]) {
    table(b, x, 97, 57, 18, lagoon);
    tea(b, x + 18, 100, pine);
    cup(b, x + 37, 100);
    cup(b, x + 46, 100);
  }
}
function record(b, t, j) {
  const { r, d } = b;
  lining(b, 0, 352, indigo, ochre);
  r(68, 0, 216, 92, ink);
  for (let i = 0; i < 10; i++) {
    const x = 73 + i * 21;
    r(x, 8, 18, 61, walnut);
    r(x, 10, 17, 57, brick[0]);
    for (let y of [13, 31, 49]) {
      r(x, y, 17, 1, oak);
      rolls(b, x + 4, y + 15, fabrics[(i + j) % 6]);
      d(x + 2, y + 4, ivory);
    }
  }
  for (let x of [70, 282]) post(b, x, 0, 93, brick);
  braid(b, 68, 3, 217, lagoon, brick);
  for (let x of [35, 317]) lantern(b, x, 51, ochre);
  table(b, 96, 68, 160, 20, lagoon);
  book(b, 177, 70, brick, j);
  for (let n = 0; n < 3; n++) {
    spine(b, 112 + n * 8, 70, 7, 16 + n * 3, indigo);
    letter(b, 210 + n * 13, 67, plum);
  }
  for (let x of [20, 275]) {
    caseBox(b, x, 116, lagoon, 57);
    sitting.roll(b, x + 5, 98, brick, 47);
  }
}
export const { composition, scene } = folio(
  'names',
  ['Nahla', 142],
  [
    ['The empty place', guest, 'wood', [104, 56, 143, 35]],
    ['Three ways to pour', press, 'sand', [100, 2, 152, 82]],
    ['Names on the line', slips, 'sand', [89, 21, 175, 45]],
    ['The key stall', keys, 'stone', [119, 2, 115, 91]],
    ['Four jugs and a basin', basin, 'sand', [80, 32, 193, 59]],
    ['The last page in the guest book', record, 'wood', [68, 3, 217, 87]],
  ],
  { hills: true, trim: ochre, mats: [indigo, brick, pine, plum, lagoon, mulberry], sealed: true }
);
