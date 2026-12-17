// An empty place at the table is the thread through all six settings.
// At every meal a guest leaves another object behind on the sideboard.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, letter, rolls, thread, textile, fronds } from '../../art/craft/details.js';
import { post, flysheet, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, table, sill, arch, lantern } from './folio.js';
import { sitting } from './twilight.js';
const { wall, pottery, basket, windowBox, roll } = sitting;
const { ink, walnut, timber, cedar, oak, gilt, ivory } = p;
const { brick, pine, plum, lagoon, olive, indigo } = threads;
function chair(b, x, y, v) {
  const { r, d } = b;
  r(x - 14, y - 36, 29, 27, ink);
  r(x - 13, y - 35, 27, 23, timber);
  for (let i = -2; i <= 2; i++) {
    r(x + 5 * i - 1, y - 32, 4, 17, oak);
    d(x + 5 * i, y - 30, ivory);
  }
  for (let a of [x - 16, x + 12]) {
    r(a, y - 41, 5, 41, ink);
    r(a + 1, y - 40, 3, 39, cedar);
    b.gem(a + 2, y - 40, 4, ink);
    b.gem(a + 2, y - 41, 3, gilt);
  }
  braid(b, x - 15, y - 37, 31, v, linen);
  roll(b, x - 16, y - 19, v, 34);
}
function meal(b, j, v, day, bring = false) {
  const { oval, d } = b;
  chair(b, 175, 74, v);
  table(b, 106, 69, 137, 22, v);
  for (let i = 0; i < 5; i++) {
    const a = 119 + 28 * i;
    if (i === 2 && !bring) continue;
    oval(a, 73, 10, 4, ink);
    oval(a, 72, 9, 3, ivory);
    oval(a, 71, 7, 2, v[1]);
    if ((i + j) % 3 !== 0 || day)
      for (let k = -1; k <= 1; k++) {
        oval(a + 4 * k, 70, 2, 2, oak);
        d(a + 4 * k, 69, ivory);
      }
  }
}
function bag(b, x, y, v) {
  const { r, oval } = b;
  oval(x + 3, y, 17, 4, ink, 0.33);
  oval(x, y - 21, 9, 6, ink);
  oval(x, y - 20, 7, 5, v[2]);
  r(x - 15, y - 19, 31, 19, ink);
  r(x - 14, y - 18, 29, 16, v[1]);
  r(x - 14, y - 18, 28, 6, v[2]);
  for (let a of [-8, 7]) {
    r(x + a, y - 19, 3, 19, walnut);
    r(x + a, y - 18, 1, 17, gilt);
  }
  b.gem(x, y - 11, 3, ink);
  b.gem(x, y - 11, 2, gilt);
}
function signs(b, x, y) {
  const { r, l } = b;
  post(b, x, y, 75, ochre);
  for (let i = 0; i < 3; i++) {
    const sign = i % 2 ? -1 : 1,
      c = y + 7 + 16 * i;
    for (let k = -6; k <= 6; k++)
      r(
        x - 23 + (sign > 0 ? 0 : Math.abs(k) - 7),
        c + k,
        54 - Math.abs(k),
        1,
        Math.abs(k) === 6 ? walnut : oak
      );
    l(x - 9, c, x + 8, c, ink);
    l(x - 9, c + 1, x + 8, c + 1, ink);
    for (let q of [-1, 1]) l(x + 9 * sign, c, x + 4 * sign, c + q * 3, ink);
  }
}
function cross(b, t, j, day) {
  const { r } = b;
  for (let x of [8, 269]) {
    wall(b, x, 24, 75, 69, t, brick);
    windowBox(b, x + 38, 48, t, brick);
  }
  for (let x of [103, 247]) post(b, x, 23, 70, brick);
  flysheet(b, 88, 6, 174, 23, 88, brick, linen);
  signs(b, 50, 41);
  lantern(b, 248, 52, lagoon, 31);
  meal(b, j, brick, day);
  for (let i = 0; i < 3; i++) {
    const x = 262 + i * 30;
    r(x, 71, 27, 14, walnut);
    r(x, 71, 27, 3, oak);
  }
  for (let x of [22, 56, 281, 315]) bag(b, x, 123, x > 100 ? lagoon : olive);
}
function hall(b, t, j, day) {
  wall(b, -2, -6, 356, 103, t, plum);
  for (let i = 0; i < 5; i++) {
    const x = 33 + i * 71;
    arch(b, x, 32, 31, 58, t.wall, plum);
    if (i === 2) continue;
    if (j === (i > 2 ? i - 1 : i)) lantern(b, x, 39, brick, 17);
    else textile(b, x - 19, 20, 38, 64, indigo, plum);
  }
  meal(b, j, plum, day);
  for (let x of [7, 264]) {
    table(b, x, 94, 79, 26, plum);
    roll(b, x + 5, 95, plum, 41);
    roll(b, x + 7, 88, lagoon, 41);
    letter(b, x + 55, 95, brick);
  }
}
function soup(b, t, j, day) {
  const { r, oval, gem } = b;
  wall(b, -2, -7, 356, 105, t, brick);
  for (let x of [10, 260]) {
    arch(b, x + 39, 44, 39, 46, t.wall, brick);
    for (let i = 0; i < 6; i++) gem(x + 13 + i * 10, 82, 6 + (i % 2), brick[3]);
    oval(x + 39, 72, 28, 9, ink);
    r(x + 11, 55, 56, 19, ink);
    r(x + 13, 56, 52, 18, cedar);
    oval(x + 39, 70, 26, 8, cedar);
    oval(x + 39, 54, 28, 7, walnut);
    oval(x + 39, 54, 25, 6, oak);
    for (let i = 0; i < 3; i++)
      for (let k = 0; k < 17; k++)
        r(x + 25 + i * 14 + Math.sin(i + j + k / 2) * 2, 45 - k, 2, 1, ivory, 0.48);
  }
  for (let x of [111, 240]) sill(b, x - 14, 20, 27, 38, olive);
  meal(b, j, olive, day);
  for (let x of [9, 262]) {
    table(b, x, 96, 81, 28, olive);
    basket(b, x + 22, 99, false);
    basket(b, x + 57, 99, true);
  }
}
function registry(b, t, j, day) {
  const { r, d } = b;
  wall(b, -3, -4, 358, 102, t, lagoon);
  for (let x of [10, 261]) {
    r(x, 11, 81, 69, ink);
    r(x + 2, 12, 77, 66, oak);
    r(x + 3, 14, 75, 63, walnut);
    for (let k = 0; k < 4; k++) {
      const c = 22 + k * 15;
      r(x + 2, c, 76, 3, cedar);
      for (let i = 0; i < 4; i++) {
        const a = x + 8 + 18 * i;
        r(a + 2, c - 5, 5, 7, timber);
        d(a + 4, c - 2, gilt);
        if (k > j || x < 200) letter(b, a, c - 1, [lagoon, brick][i % 2]);
      }
    }
    table(b, x, 95, 80, 28, lagoon);
    for (let i = 0; i <= j; i++) rolls(b, x + 7 + i * 17, 99, brick);
  }
  for (let x of [114, 238]) windowBox(b, x, 38, t, lagoon);
  meal(b, j, lagoon, day);
}
function road(b, t, j, day) {
  const { r, d, oval } = b;
  for (let x = 0; x < 352; x++) {
    let y = 64 + Math.round(7 * Math.cos(x / 23) + 9 * Math.sin(x / 43));
    r(x, y, 1, 92 - y, t.wall[2]);
    r(x, y, 1, 7, t.wall[3]);
    d(x, y, t.wall[4]);
  }
  for (let x of [46, 304]) post(b, x, 7, 88, indigo);
  flysheet(b, 32, 0, 284, 25, 113, indigo, linen, 1);
  for (let x of [59, 292]) lantern(b, x, 49, indigo, 24);
  meal(b, j, indigo, day);
  for (let x of [9, 267]) {
    oval(x + 32, 105, 43, 8, ink, 0.22);
    bag(b, x + 22, 102, brick);
    bag(b, x + 48, 107, pine);
    roll(b, x + 6, 115, indigo, 62);
    roll(b, x + 7, 108, lagoon, 54);
  }
}
function home(b, t, j, day) {
  const { r } = b;
  wall(b, -2, -6, 356, 101, t, pine);
  for (let x of [6, 266]) {
    sill(b, x + 12, 23, 51, 36, pine);
    table(b, x, 89, 79, 32, pine);
    if (x === 6) {
      letter(b, x + 12, 91, brick);
      thread(b, x + 32, 86, indigo);
      rolls(b, x + 55, 92, pine);
    } else {
      basket(b, x + 21, 92, true);
      letter(b, x + 56, 90, pine);
    }
    r(x + 12, 105, 54, 3, ink);
    r(x + 13, 105, 52, 1, oak);
  }
  arch(b, 176, 53, 48, 35, t.wall, pine);
  for (let x of [114, 237]) {
    post(b, x, 1, 91, pine);
    lantern(b, x, 46, brick, 10);
  }
  meal(b, j, pine, day, j === 3 && day);
  for (let x of [94, 258]) {
    pottery(b, x, 108, pine);
    fronds(b, x, 91, olive);
  }
}
export const { composition, scene } = folio(
  'inn',
  ['Usama', 63],
  [
    ['The crossroads', cross, 'sand', [25, 42, 53, 76]],
    ['A room above the arches', hall, 'inlay', [0, 1, 350, 90]],
    ['A late supper', soup, 'stone', [9, 8, 332, 82]],
    ['The letter rack', registry, 'wood', [8, 9, 335, 75]],
    ['Supper on the road', road, 'sand', [31, 1, 285, 92]],
    ['The last place at the table', home, 'inlay', [105, 33, 137, 59]],
  ],
  { mats: [brick, plum, olive, lagoon, indigo, pine], trim: linen, sealed: true }
);
