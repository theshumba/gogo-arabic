// A market that opens when the stalls close. The goods on display are
// never the thing being exchanged. Time, recollection and goodwill shape it.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, rolls, thread, letter } from '../../art/craft/details.js';
import { post, flysheet, flags, ochre } from '../../art/craft/canvaswork.js';
import { folio, table, book, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, windowBox, roll, light } = sitting;
const { ink, walnut, cedar, oak, straw, gilt, ivory } = p;
const { brick, pine, plum, lagoon, olive, indigo, azure } = threads;
function seat(b, x, y, v) {
  const { oval, d } = b;
  oval(x + 2, y, 20, 5, ink, 0.42);
  oval(x, y - 6, 20, 9, ink);
  oval(x, y - 7, 19, 8, v[1]);
  oval(x - 1, y - 9, 17, 6, v[2]);
  for (let i = 0; i < 6; i++) d(x - 13 + 5 * i, y - 5, gilt);
  b.gem(x, y - 10, 4, v[0]);
  b.gem(x, y - 10, 3, v[3]);
  d(x, y - 10, ivory);
}
function notes(b, x, y, n, v, j) {
  const { r, d, l } = b;
  for (let i = 0; i < n; i++) {
    const a = x + i * 21,
      h = y + Math.round(5 * Math.sin((i / n) * Math.PI));
    l(a, h - 8, a, h + 2, gilt);
    r(a - 6, h, 14, 20, ink);
    r(a - 5, h + 1, 12, 17, i === j ? v[4] : ivory);
    r(a - 4, h + 3, 10, 2, v[2]);
    for (let k = 0; k < 3; k++) r(a - 3, h + 7 + 3 * k, 7 - k, 1, v[1]);
    d(a, h + 14, brick[2]);
  }
}
function whispers(b, t, j) {
  const { r } = b;
  wall(b, -5, -6, 362, 102, t, plum);
  for (let x of [34, 91, 260, 317]) windowBox(b, x, 31, t, plum);
  r(119, 9, 114, 6, walnut);
  r(119, 9, 114, 1, straw);
  textile(b, 124, 13, 104, 62, plum, lagoon);
  for (let x of [63, 288]) lantern(b, x, 58, brick);
  for (let x of [123, 174, 224]) seat(b, x, 88, plum);
  for (let x of [30, 75, 274, 320]) seat(b, x, 107, x === 30 ? brick : lagoon);
  letter(b, [30, 75, 274, 320][j] - 5, 94, plum);
}
function time(b, t, j, day) {
  const { oval, r, l, d } = b;
  wall(b, -5, 29, 362, 69, t, azure);
  for (let x of [27, 323]) windowBox(b, x, 51, t, azure);
  for (let x of [80, 272]) post(b, x, 12, 80, azure);
  flags(b, 83, 12, 192, 8, azure, brick);
  for (let [i, v] of [ink, cedar, gilt, azure[1], azure[2]].entries())
    oval(176, 50, 46 - 2 * i, 46 - 2 * i, v);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      x = Math.round(176 + 32 * Math.sin(a)),
      y = Math.round(50 + 32 * Math.cos(a));
    b.gem(x, y, 3, ink);
    b.gem(x, y, 2, ivory);
  }
  const a = ((j * 2 + (day ? 1 : 0)) * Math.PI) / 6;
  for (let i of [0, 1]) {
    l(176 + i, 50, 176 + 19 * Math.sin(a) + i, 50 - 19 * Math.cos(a), gilt);
    r(176 + i, 23, 1, 27, ivory);
  }
  oval(176, 50, 4, 4, ink);
  d(176, 49, ivory);
  for (let x of [7, 257]) {
    table(b, x, 96, 87, 27, azure);
    for (let a of [x + 3, x + 79]) r(a, 64, 3, 34, walnut);
    notes(b, x + 11, 70, 4, azure, j);
    r(x + 3, 62, 79, 3, walnut);
  }
}
function strips(b, t, j) {
  const { r } = b;
  for (let x of [19, 335]) post(b, x, 8, 89, olive);
  flysheet(b, 4, 5, 343, 29, 177, olive, brick, 1);
  for (let k = 0; k < 5; k++) {
    const x = 38 + 60 * k,
      v = [olive, brick, lagoon, plum, indigo][k];
    r(x, 43, 37, 40, ink);
    r(x + 1, 44, 35, 38, v[1]);
    r(x + 2, 46, 33, 34, v[2]);
    for (let i = 0; i < 3; i++) {
      const c = 52 + i * 10;
      r(x + 3, c, 31, 2, walnut);
      r(x + 3, c, 31, 1, straw);
      if (i + j >= k) letter(b, x + 6, c, v);
      if (k % 2 === 0) thread(b, x + 23, c, v);
    }
  }
  for (let x of [7, 263]) {
    table(b, x, 93, 82, 29, olive);
    book(b, x + 23, 96, olive, j);
    rolls(b, x + 53, 96, brick);
    rolls(b, x + 67, 96, indigo);
  }
}
function shade(b, t, j, day) {
  const { r, d } = b;
  for (let x of [20, 113, 238, 332]) {
    post(b, x, 24, 72, brick);
    light(b, x, 54, brick);
  }
  for (let x of [4, 225]) flysheet(b, x, 7, 122, 24, 61, brick, plum, 2);
  const width = 30 + 20 * j + (day ? 10 : 0);
  r(114, 31, 126, 5, ink);
  r(115, 31, 124, 2, oak);
  textile(b, 116, 35, width, 49, lagoon, ochre);
  roll(b, 114, 30, width >= 90 ? plum : lagoon, width);
  for (let x of [29, 261]) {
    table(b, x, 91, 63, 25, brick);
    for (let i = 0; i < 4; i++) thread(b, x + 7 + 14 * i, 86, [plum, brick, lagoon, olive][i]);
  }
  for (let i = 0; i < 21; i++) d(115 + i * 6, 33, gilt);
}
function mend(b, x, y, v, j) {
  const { r, l } = b;
  r(x, y, 88, 52, ink);
  r(x + 1, y + 1, 86, 50, oak);
  r(x + 4, y + 4, 80, 44, walnut);
  for (let k = 0; k < 5; k++) {
    const c = y + 6 + k * 8;
    r(x + 6, c, 31 + (k % 2) * 8, 8, v[2]);
    r(x + 46 + (k % 2) * 8, c, 35 - (k % 2) * 8, 8, v[1]);
    if (j < k) continue;
    for (let u = 0; u < 3; u++)
      l(x + 33 + (k % 2) * 8, c + 1 + u * 2, x + 53 + (k % 2) * 8, c + u * 2, ivory);
  }
}
function truce(b, t, j) {
  const { r } = b;
  wall(b, -3, 1, 357, 95, t, pine);
  for (let x of [11, 254]) {
    mend(b, x, 21, x === 11 ? brick : lagoon, j);
    table(b, x, 91, 85, 24, pine);
    roll(b, x + 8, 90, plum, 43);
    thread(b, x + 62, 86, brick);
  }
  arch(b, 176, 49, 45, 44, t.wall, pine);
  r(157, 21, 39, 3, oak);
  for (let x of [162, 190]) {
    lantern(b, x, 45, x === 162 ? brick : lagoon, 21);
    seat(b, x + (x === 162 ? -12 : 12), 87, x === 162 ? brick : lagoon);
  }
}
function story(b, t, j, day) {
  wall(b, -3, -6, 358, 100, t, indigo);
  for (let x of [41, 176, 310]) arch(b, x, 44, 39, 46, t.wall, indigo);
  for (let x of [91, 258]) {
    post(b, x, 1, 97, indigo);
    post(b, x + (x === 91 ? 28 : -28), 1, 97, indigo);
    textile(b, x === 91 ? 94 : 232, 10, 24, 70, plum, ochre);
  }
  for (let x of [41, 176, 310]) lantern(b, x, 34, brick, 10);
  for (let x of [20, 63, 153, 199, 288, 332]) seat(b, x, 89, x === 153 ? brick : lagoon);
  for (let x of [7, 261]) {
    table(b, x, 101, 85, 25, indigo);
    for (let k = 0; k < 4; k++) {
      if (j === 3 && day) rolls(b, x + 10 + k * 18, 103, indigo);
      else if (k <= j) letter(b, x + 10 + k * 18, 101, plum);
    }
  }
}
export const { composition, scene } = folio(
  'barter',
  ['Razan', 85],
  [
    ['The first offer', whispers, 'wood', [114, 9, 125, 80]],
    ['An hour to spare', time, 'stone', [130, 4, 92, 92]],
    ['A good memory', strips, 'sand', [34, 41, 287, 45]],
    ['Shade for a stranger', shade, 'sand', [110, 25, 135, 70]],
    ['A grudge returned', truce, 'wood', [8, 20, 335, 58]],
    ['The unpriced story', story, 'inlay', [128, 4, 96, 85]],
  ],
  { mats: [plum, azure, olive, brick, pine, indigo], trim: ochre, sealed: true }
);
