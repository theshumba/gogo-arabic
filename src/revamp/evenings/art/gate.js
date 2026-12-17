// Alternating tellers. The three pebbles and the low hill are the only
// demonstration the keeper needs. The margin stays clear for the reader.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { textile, braid, rolls, letter, fronds } from '../../art/craft/details.js';
import { post, flysheet, ochre, linen } from '../../art/craft/canvaswork.js';
import { folio, book, closed, table, sill, arch, lantern, stands } from './folio.js';
import { sitting } from './twilight.js';
const { light, wall, roll, windowBox, pottery } = sitting;
const { ink, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, brick, azure, olive, indigo, plum } = threads;
function stone({ oval, d }, x, y, t) {
  oval(x, y, 7, 2, ink, 0.38);
  oval(x, y - 3, 6, 4, ink);
  oval(x, y - 4, 5, 3, t[1]);
  oval(x - 1, y - 5, 4, 2, t[3]);
  d(x - 2, y - 6, ivory);
}
function seal(b, x, y, t, small = 1) {
  const { gem, oval } = b;
  const a = small;
  oval(x, y, 6 * a, 6 * a, ink);
  oval(x, y, 6 * a - 1, 6 * a - 1, t[1]);
  oval(x, y - 1, 5 * a - 1, 5 * a - 1, t[2]);
  gem(x, y - 1, 3 * a, t[3]);
  gem(x, y - 1, 2 * a, t[0]);
  gem(x, y - 1, a, straw);
}
function drawer(b, t, j, day) {
  const { r, d } = b;
  wall(b, -2, -8, 359, 103, t, plum);
  for (let x of [23, 322]) windowBox(b, x, 34, t, plum);
  for (let i = 0; i < 7; i++) {
    const x = 48 + 36 * i;
    for (let k = 0; k < 5; k++) {
      const y = 7 + k * 16,
        h = i === j + 1 && k === 4;
      r(x, y, 35, 16, ink);
      r(x + 1, y + 1, 33, 14, walnut);
      if (h) {
        r(x, y + 7, 35, 14, ink);
        r(x + 1, y + 8, 33, 12, cedar);
        r(x + 1, y + 9, 33, 1, gilt);
        d(x + 17, y + 14, straw);
        if (!day) letter(b, x + 13, y + 2, plum);
      } else {
        r(x + 2, y + 2, 31, 10, timber);
        r(x + 2, y + 2, 31, 1, oak);
        r(x + 11, y + 6, 13, 4, ink);
        r(x + 12, y + 6, 11, 3, straw);
        r(x + 13, y + 7, 8, 1, walnut);
      }
    }
  }
  table(b, 8, 90, 87, 30, plum);
  book(b, 54, 94, brick, j);
  table(b, 260, 90, 84, 30, brick);
  rolls(b, 323, 94, plum);
  seal(b, 285, 88, brick, 2);
  lantern(b, 44, 29, olive);
  lantern(b, 303, 29, olive);
}
function gate(b, t, j, day) {
  const { r, d } = b;
  wall(b, -2, 32, 352, 58, t, brick);
  for (let x of [1, 244]) {
    const a = x === 1 ? 1 : 296;
    wall(b, a, 6, 55, 90, t, azure);
    sill(b, a + 15, 23, 25, 34, indigo);
    for (let i = 0; i < 4; i++) r(a + i * 14, 1, 9, 9, t.wall[3]);
  }
  wall(b, 101, -5, 149, 102, t, brick);
  arch(b, 175, 48, 49, 44, t.wall, brick);
  for (let i = 0; i < 2; i++) {
    const x = 136 + i * 62;
    r(x, 33, 20, 58, walnut);
    r(x + 1, 35, 16, 52, timber);
    for (let j = 0; j < 3; j++) {
      r(x + 2 + j * 5, 36, 2, 49, cedar);
      d(x + 2 + j * 5, 43, gilt);
    }
    for (let y of [38, 69]) r(x + 1, y, 17, 4, ink);
  }
  for (let k = 0; k < 6; k++) r(156 + k, 87 - k * 4, 40 - 2 * k, 4, t.wall[k % 2 ? 1 : 2]);
  r(155, 87, 41, 4, day ? gilt : t.wall[3]);
  seal(b, 175, 21, brick, 2);
  light(b, 111, 43, azure);
  light(b, 239, 43, azure);
  table(b, 5, 95, 86, 29, azure);
  table(b, 260, 95, 81, 29, brick);
  for (let i = 0; i < 3; i++) stone(b, 25 + i * 21, 102, ochre);
  if (j % 2) rolls(b, 299, 96, olive);
  else letter(b, 299, 95, brick);
}
function bath(b, t, j) {
  const { r, oval, rand } = b;
  for (let x = 0; x < 352; x++) {
    const h = 30 + Math.round(49 * (1 - Math.exp(-((x - 78) ** 2) / 4900)));
    r(x, h, 1, 89 - h, t.wall[1]);
    r(x, h, 1, 10, t.wall[2]);
    r(x, h, 1, 2, t.wall[4]);
  }
  for (let i = 0; i < 24; i++) {
    const x = 10 + ((i * 47) % 147),
      y = 60 + Math.round(Math.abs(x - 78) * 0.2) + ((i * 13) % 14);
    stone(b, x, y, t.brick);
  }
  for (let x of [191, 336]) post(b, x, 34, 63, azure);
  flysheet(b, 180, 4, 170, 34, 94, azure, olive, 1);
  for (let i = 0; i < 3; i++) {
    const x = 204 + i * 43;
    roll(b, x, 80, brick, 38);
    roll(b, x + 1, 73, ochre, 35);
    braid(b, x, 77, 36, brick, olive);
  }
  for (let x of [4, 256]) {
    r(x, 99, 92, 27, ink);
    for (let i = 0; i < 5; i++) {
      r(x + 2 + i * 18, 107, 16, 18, cedar);
      r(x + 2 + i * 18, 107, 15, 2, oak);
    }
    r(x + 1, 99, 90, 11, gilt);
    r(x + 4, 100, 84, 8, t.pool[2]);
    oval(x + 33, 104, j * 3 + 6, 2, t.pool[3]);
    for (let i = 0; i < 7; i++) r(x + 9 + rand(63), 100 + rand(7), rand(11) + 3, 1, t.pool[4]);
  }
}
function model(b, t, j) {
  const { r, oval, d } = b;
  wall(b, -6, -7, 364, 99, t, lagoon);
  for (let x of [25, 79, 282, 333]) windowBox(b, x, 32, t, lagoon);
  r(100, 10, 158, 77, ink);
  r(102, 12, 154, 73, oak);
  r(104, 14, 150, 68, ivory);
  for (let x = 104; x < 254; x++) {
    const v = (x - 104) / 150,
      y = 39 + Math.round(Math.sin(v * 7 + j * 0.3) * 14);
    r(x, y, 1, 8, lagoon[3]);
    d(x, y, lagoon[1]);
    if (x % 5 === 1) d(x, 62 + Math.round(Math.sin(v * 11) * 6), brick[2]);
  }
  for (let x of [138, 218]) {
    oval(x, 54, 9, 8, walnut);
    oval(x, 53, 9, 7, oak);
    r(x - 4, 53, 9, 8, ink);
    r(x - 3, 53, 5, 8, brick[2]);
  }
  for (let x of [11, 263]) {
    table(b, x, 87, 78, 42, lagoon);
    if (x < 100) for (let k = 0; k < 3; k++) stone(b, x + 14 + 23 * k, 93, azure);
    else {
      oval(x + 38, 89, 32, 5, ink, 0.45);
      oval(x + 38, 86, 29, 12, walnut);
      for (let k = 0; k < 7; k++) {
        oval(x + 36 - k, 83 - k * 2, 26 - k * 3, 7 - Math.floor(k / 2), k % 2 ? oak : straw);
        d(x + 35 - k, 82 - k * 2, ivory);
      }
    }
  }
}
function roof(b, t, j, day) {
  const { r, oval, d, l } = b;
  for (let x = 0; x < 352; x++) {
    const y = 54 + Math.round(10 * Math.sin(x / 41) + 3 * Math.cos(x / 8));
    r(x, y, 1, 77 - y, t.wall[2]);
    r(x, y, 1, 3, t.wall[3]);
  }
  for (let x of [41, 102, 271]) {
    r(x, 37, 14, 33, t.brick[1]);
    r(x + 2, 37, 11, 31, t.brick[3]);
    r(x - 2, 34, 19, 5, t.brick[0]);
    r(x, 34, 15, 2, t.brick[4]);
    r(x + 4, 44, 6, 10, ink);
    r(x, 65, 14, 10, t.wall[2]);
  }
  for (let x of [30, 129, 226, 324]) post(b, x, 72, 33, brick);
  for (let i = 0; i < 3; i++) l(26, 74 + i, 328, 74 + i, [ink, oak, straw][i]);
  // The two posts frame a sightline over the road.
  for (let x of [132, 218]) {
    post(b, x, 16, 75, indigo);
    for (let k = 0; k < 6; k++) r(x - 4, 32 + 5 * k, 9, 2, k === j ? ivory : gilt);
  }
  r(126, 19, 99, 4, walnut);
  r(127, 20, 97, 1, gilt);
  table(b, 14, 98, 83, 28, indigo);
  letter(b, 24, 99, brick);
  book(b, 67, 99, indigo, j);
  for (let i = 0; i < 3; i++) {
    oval(269 + 22 * i, 115, 10, 5, ink, 0.35);
    stone(b, 270 + 22 * i, 114, day ? olive : ochre);
    d(269 + 22 * i, 107, gilt);
  }
}
function last(b, t, j, day) {
  wall(b, -6, -9, 364, 100, t, indigo);
  for (let x of [8, 248]) for (let y of [25, 49, 73]) stands(b, x, y, 13, x > 200 ? plum : brick);
  for (let x of [122, 175, 228]) windowBox(b, x, 36, t, indigo);
  for (let x of [104, 238]) {
    pottery(b, x, 95, lagoon);
    fronds(b, x, 76, t.palm);
  }
  for (let x of [7, 260]) {
    const v = x === 7 ? brick : azure;
    textile(b, x, 103, 84, 32, v, ochre);
    table(b, x + 2, 84, 80, 33, v);
    if (j === 3 && day) {
      book(b, x + 36, 87, v, 3);
      rolls(b, x + 65, 86, v);
    } else {
      closed(b, x + 19, 82, 44, v);
      seal(b, x + 42, 74, v);
    }
  }
  lantern(b, 93, 53, plum);
  lantern(b, 260, 53, azure);
}
export const { composition, scene } = folio(
  'records',
  [
    ['Latif', 53],
    ['Ilyas', 57],
  ],
  [
    ['The gatekeeper’s drawer', drawer, 'wood', [43, 1, 265, 89]],
    ['The west gate', gate, 'sand', [97, 2, 154, 95]],
    ['Beyond the watering place', bath, 'sand', [3, 27, 170, 61]],
    ['A hill on the table', model, 'inlay', [99, 12, 162, 75]],
    ['Lines of sight', roof, 'stone', [126, 12, 99, 80]],
    ['Two accounts, side by side', last, 'inlay', [5, 76, 342, 59]],
  ],
  { mats: [plum, brick, olive, lagoon, indigo, azure], trim: linen }
);
