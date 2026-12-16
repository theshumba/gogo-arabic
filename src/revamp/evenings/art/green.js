// The green beyond the kitchen at the farm bell. No sound is emitted here.
import { paint as p, threads as c, workbench } from '../../art/craft/pixel.js';
import { braid, textile, fronds, thread, letter } from '../../art/craft/details.js';
import { post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { ink, shade, oak, walnut, timber, cedar, gilt, ivory } = p;
const { pine, lagoon, brick, plum, indigo, mulberry, olive } = c;
const { sky, roll, light, glow, stool, wall, windowBox, twilight, sunlight, pottery, basket } =
  sitting;
const evenings = {
  ...twilight,
  sky: ['#1d193c', '#3a235c', '#73346b', '#bb4b63', '#df754b', '#ffc451', '#ffdb62'],
  wall: ['#372336', '#794038', '#ac6240', '#dd924b', '#ffc663'],
  pasture: ['#141f34', '#1c4542', '#406350', '#728242', '#c5ae4a'],
  hills: ['#af5852', '#954350', '#612d47', '#503547'],
  water: ['#15344c', '#1f5761', '#32817c', '#7bc677', '#f8bd6b'],
};
const mornings = {
  ...sunlight,
  sky: ['#2168a2', '#358ac1', '#4eb9cc', '#6fd5d8', '#a9eac4', '#fbefac', '#ffeb9a'],
  wall: ['#573139', '#9a4a35', '#c9753b', '#ed9947', '#ffce6d'],
  pasture: ['#153e36', '#2f6545', '#5a8d38', '#9abc47', '#e1db66'],
  hills: ['#abe2bf', '#63b7a8', '#408d87', '#3d7272'],
  water: ['#142e51', '#26628d', '#2a97ac', '#8dd8b8', '#fdf1aa'],
};
const mats = [brick, mulberry, indigo, pine, lagoon, olive];
function field(b, t, n) {
  const { r, d, rand } = b,
    v = t.pasture;
  for (let i = 0; i < 352; i++)
    for (let k = 0; k < 4; k++) {
      const y = Math.floor(
        35 +
          k * 6 +
          5 * Math.sin(i * (0.051 - k * 0.007) + k * 6 + n) +
          3 * Math.sin((i - n * 7) * 0.14 + k)
      );
      r(i, y, 1, 71 - y, t.hills[k]);
      if (!rand(6) && k === 2) r(i, y - 3, 1, 4, t.hills[k]);
    }
  r(0, 61, 352, 47, v[2]);
  for (let x = -4; x < 354; x += 3) {
    const y = 55 + rand(10);
    r(x, y, 3, 13, v[1]);
    r(x, y + 1, 2, 3, v[2]);
    d(x, y, v[3]);
  }
  for (let j = 0; j < 13; j++) {
    const x = rand(330),
      y = 56 + rand(4);
    r(x, y, 7, 7, t.wall[2]);
    r(x - 1, y, 9, 2, t.wall[1]);
    r(x + 4, y + 3, 2, 2, v[0]);
  }
  for (let y = 69; y < 105; y++) {
    const w = 8 + (y - 69) * 0.38;
    for (let i = 0; i < 30; i++) {
      const dx = Math.floor(176 + (i - 15) * w + 0.42 * (y - 69));
      r(dx, y, Math.floor(w * 0.7), 1, v[3]);
      r(dx, y, 2, 1, v[4]);
      if (!rand(3)) d(dx + rand(4), y - 1, v[1]);
    }
  }
}
function path(b, t, n) {
  const { r, d, rand } = b,
    v = t.pasture;
  r(0, 97, 352, 47, v[1]);
  for (let x = 0; x < 352; x++) {
    const top = 96 + Math.floor(2 * Math.sin(x * 0.12) + 1.5 * Math.sin(x * 0.27)) + rand(4);
    const bottom = 138 + rand(5) - Math.floor(15 * Math.pow(Math.abs((x - 176) / 176), 3));
    r(x, top, 1, bottom - top, t.wall[2]);
    r(x, top, 1, 3, t.wall[1]);
    r(x, top + 4, 1, bottom - top - 6, t.wall[3], 0.65);
    d(x, bottom, v[2]);
    if (rand(7) === 0) {
      d(x, bottom - 1, v[4]);
      r(x, bottom + 1, 1, 4, v[2]);
    }
    if (!rand(2)) r(x, top + 4 + rand(19), 2 + rand(3), 1, t.wall[4], 0.8);
    if (rand(8) === 1) {
      r(x, bottom - 6, 1, 8, v[2]);
      r(x + 1, bottom - 8, 1, 5, v[3]);
      d(x + 2, bottom - 4, gilt);
    }
  }
  if (n === 4 || n === 5) {
    r(0, 96, 352, 48, t.wall[1]);
    for (let i = 0; i < 15; i++) {
      const x = i * 24;
      r(x, 96, 23, 48, t.wall[2]);
      r(x + 1, 96, 1, 48, t.wall[3]);
      const y = 104 + (i % 3) * 15;
      r(x, y, 23, 1, t.wall[1]);
      d(x + 5, y + 2, gilt);
      d(x + 18, y - 2, walnut);
      for (let j = 0; j < 4; j++) r(x + 4 + rand(16), 97 + rand(37), 1, 10, t.wall[3], 0.44);
    }
    for (let i = 0; i < 12; i++) r(0, 96 + i, 352, 1, shade, (12 - i) * 0.04);
  }
  const a = mats[n];
  if (n === 2 || n === 4) {
    for (let i = 0; i < (n === 4 ? 25 : 20); i++) {
      const x = 106 + i * 7;
      r(x, 99, 6, 33, walnut);
      r(x, 100, 5, 31, cedar);
      r(x, 101, 1, 28, gilt);
      d(x + 2, 103, ink);
      d(x + 2, 128, ink);
    }
  } else if (n === 1 || n === 5) textile(b, 100, 95, 151, 38, a, ochre);
  else
    for (let x of [142, 208]) {
      b.oval(x, 115, 24, 13, ink);
      b.oval(x, 114, 23, 12, oak);
      b.oval(x, 113, 22, 11, linen[2]);
      b.oval(x, 113, 21, 10, a[1]);
      b.oval(x, 113, 19, 8, a[2]);
    }
}
function tree(b, x, y, t, fruit = false) {
  const { r, d, oval, l, rand } = b,
    u = t.pasture;
  oval(x, y, 21, 5, u[0], 0.59);
  for (let i = 0; i < 9; i++) {
    const c = i < 1 || i === 8 ? ink : i < 4 ? cedar : walnut;
    r(x + i - 5, y - 49, 1, 49, c);
    for (let s of [-1, 1]) l(x + i - 5, y - 24, x + i - 5 + s * 17, y - 48, c);
    l(x + i - 5, y - 12, x + i * 2 - 10, y, c);
  }
  for (let [a, z, w] of [
    [-20, -53, 16],
    [15, -51, 19],
    [-4, -65, 23],
    [0, -47, 18],
  ]) {
    oval(x + a, y + z, w + 2, 14, u[0]);
    oval(x + a - 2, y + z - 3, w, 14, u[1]);
    for (let j = 0; j < 28; j++) {
      const x1 = x + a + rand(w * 2) - w,
        y1 = y + z - 12 + rand(13);
      oval(x1, y1, 4 + rand(4), 4, u[2]);
      r(x1 - 2, y1 - 3, 4, 1, u[3]);
      d(x1, y1 - 4, u[4]);
      if (fruit && !rand(4)) {
        oval(x1, y1 + 6, 3, 3, ink);
        oval(x1, y1 + 5, 2, 2, brick[2]);
        d(x1 - 1, y1 + 4, gilt);
      }
    }
  }
}
function hedge(b, x, y, w, t) {
  const { r, d, rand } = b,
    v = t.pasture;
  r(x, y, w, 6, v[1]);
  for (let j = 0; j < w; j += 2) {
    const h = rand(7);
    r(x + j, y - h, 3, h + 1, v[1]);
    r(x + j, y - h, 2, 2, v[3]);
    d(x + j + 2, y - h - 2, v[4]);
  }
}
function fence(b, x, y, w) {
  b.r(x, y, w, 5, walnut);
  b.r(x, y, w, 2, oak);
  for (let i = x; i < x + w; i += 23) post(b, i, y - 5, 21);
}
function orchard(b, t) {
  const { r, l } = b;
  tree(b, 30, 102, t, true);
  tree(b, 99, 92, t, true);
  tree(b, 310, 100, t, true);
  hedge(b, 97, 83, 190, t);
  fence(b, 88, 80, 186);
  for (let i = 0; i < 2; i++) {
    const x = 258 + i * 15;
    l(x, 37, x + 16, 106, ink);
    l(x + 1, 37, x + 17, 106, oak);
  }
  for (let k = 0; k < 7; k++) {
    r(261 + 2 * k, 45 + k * 9, 15, 3, walnut);
    r(261 + 2 * k, 45 + k * 9, 15, 1, gilt);
  }
  basket(b, 43, 124, true);
  basket(b, 70, 114, true);
  basket(b, 314, 123, false);
  fronds(b, 237, 94, olive);
  light(b, 105, 79, lagoon);
}
function bellTower(b, t) {
  const { r, d, oval, l } = b;
  hedge(b, 0, 85, 352, t);
  tree(b, 33, 97, t);
  tree(b, 326, 99, t);
  fence(b, 0, 89, 129);
  fence(b, 217, 89, 135);
  // Beams, metal ribs, clapper and the fine old split in the rim.
  for (let x of [133, 213]) {
    post(b, x, 18, 79);
    post(b, x + 4, 18, 79);
    for (let i = 0; i < 5; i++)
      l(x + i, 52, x + i + (x === 133 ? 26 : -26), 24, i === 1 ? gilt : walnut);
  }
  r(122, 13, 108, 13, ink);
  r(123, 14, 106, 10, cedar);
  r(124, 14, 104, 3, gilt);
  braid(b, 126, 17, 100, pine, linen);
  r(172, 25, 9, 10, walnut);
  oval(176, 46, 18, 16, ink);
  oval(176, 46, 16, 15, gilt);
  oval(178, 48, 15, 16, oak);
  for (let i = 0; i < 23; i++) {
    const w = Math.floor(17 + 7 * (i / 23) ** 3);
    r(176 - w, 46 + i, w * 2, 1, ink);
    r(178 - w, 46 + i, w * 2 - 4, 1, timber);
    r(178 - w, 46 + i, w * 2 - 11, 1, oak);
    r(179 - w, 46 + i, 3, 1, gilt);
  }
  r(159, 49, 34, 2, timber);
  r(159, 50, 34, 1, gilt);
  for (let j = -3; j <= 3; j++) b.gem(176 + j * 4, 55, 1, timber);
  r(154, 63, 44, 3, gilt);
  oval(176, 69, 25, 5, ink);
  oval(176, 68, 23, 3, walnut);
  r(174, 68, 5, 8, cedar);
  oval(176, 77, 4, 4, walnut);
  oval(175, 76, 3, 3, oak);
  l(182, 48, 186, 55, walnut);
  l(186, 55, 183, 60, walnut);
  l(183, 60, 185, 66, walnut);
  d(186, 59, gilt);
  l(175, 79, 145, 91, ivory);
  light(b, 120, 81, brick);
  light(b, 234, 81, brick);
  pottery(b, 60, 117, pine);
  basket(b, 282, 118, false);
}
function canal(b, t) {
  const { r, d, rand } = b,
    v = t.water;
  tree(b, 28, 92, t);
  r(0, 69, 352, 30, v[0]);
  r(0, 72, 352, 24, v[1]);
  for (let i = 0; i < 170; i++) {
    const x = rand(346),
      y = 72 + rand(23);
    r(x, y, rand(14) + 1, 1, v[2 + rand(2)]);
    if (!rand(4)) d(x - 1, y, v[4]);
  }
  for (let x of [70, 236]) {
    r(x - 6, 48, 70, 25, walnut);
    r(x - 7, 49, 72, 3, oak);
    for (let j = 0; j < 7; j++) r(x + j * 9 - 4, 54, 8, 16, cedar);
    for (let j of [-4, 51]) post(b, x + j, 42, 40);
    r(x + 21, 27, 6, 38, ink);
    r(x + 23, 28, 2, 36, gilt);
    b.oval(x + 23, 33, 12, 12, ink);
    b.oval(x + 23, 33, 11, 11, cedar);
    b.oval(x + 23, 33, 9, 9, v[0]);
    for (let j = 0; j < 4; j++) {
      const a = (Math.PI * j) / 4;
      b.l(
        x + 23 + Math.round(10 * Math.sin(a)),
        33 + Math.round(10 * Math.cos(a)),
        x + 23 - Math.round(10 * Math.sin(a)),
        33 - Math.round(10 * Math.cos(a)),
        oak
      );
    }
    b.oval(x + 23, 33, 2, 2, gilt);
  }
  for (let i = 0; i < 14; i++) {
    const x = 116 + i * 9,
      y = 69 - Math.round(11 * Math.sin((i * Math.PI) / 13));
    r(x, y, 9, 10, walnut);
    r(x + 1, y, 7, 2, oak);
    r(x + 2, y + 3, 6, 4, cedar);
  }
  for (let x of [116, 173, 232]) {
    post(b, x, 42, x === 173 ? 22 : 32);
    light(b, x, 42, pine);
  }
  for (let x of [12, 34, 58, 297, 318, 335]) fronds(b, x, 106, pine);
  basket(b, 49, 128, true);
  pottery(b, 303, 117, lagoon);
}
function windmill(b, t) {
  const { r, d, l } = b;
  hedge(b, 0, 86, 352, t);
  tree(b, 302, 98, t);
  for (let j = 0; j < 76; j++) {
    const w = 15 + Math.floor(j / 6);
    r(101 - w, 20 + j, w * 2, 1, walnut);
    r(102 - w, 20 + j, w * 2 - 2, 1, t.wall[1]);
    r(103 - w, 20 + j, w * 2 - 13, 1, t.wall[3]);
    if (j % 7 === 0) r(105 - w, 20 + j, 10, 1, t.wall[4]);
  }
  for (let j = 0; j < 18; j++) {
    r(101 - j, 6 + j, 2 * j, 1, ink);
    r(102 - j, 6 + j, Math.max(1, j * 2 - 5), 1, brick[2]);
  }
  r(94, 74, 13, 21, walnut);
  r(95, 76, 9, 19, cedar);
  d(103, 84, gilt);
  for (let j = 0; j < 4; j++) {
    const a = 0.63 + (j * Math.PI) / 2,
      dx = Math.cos(a),
      dy = Math.sin(a);
    for (let k = -2; k < 11; k++) {
      const start = k < 2 ? 0 : 11;
      l(
        101 + Math.round(dx * start - k * dy),
        43 + Math.round(dy * start + k * dx),
        101 + Math.round(dx * 42 - k * dy),
        43 + Math.round(dy * 42 + k * dx),
        k === -1 || k === 10 ? ink : k < 2 ? oak : k === 3 ? gilt : linen[3]
      );
    }
    for (let q = 14; q < 43; q += 7)
      l(
        101 + Math.round(dx * q),
        43 + Math.round(dy * q),
        101 + Math.round(dx * q - 9 * dy),
        43 + Math.round(dy * q + 9 * dx),
        timber
      );
  }
  b.oval(101, 43, 5, 5, ink);
  b.oval(101, 43, 3, 3, gilt);
  fence(b, 223, 84, 99);
  fence(b, 0, 84, 61);
  for (let x of [30, 54, 279, 301, 323]) {
    const y = x % 3 ? 111 : 119;
    b.oval(x, y - 6, 12, 9, walnut);
    b.oval(x - 1, y - 8, 10, 10, cedar);
    b.oval(x - 3, y - 9, 8, 9, oak);
    b.oval(x - 6, y - 9, 4, 7, gilt);
    for (let j = 0; j < 3; j++) {
      r(x + j * 3 - 2, y - 6 + j, 1, 4, cedar);
      d(x + j * 3 - 4, y - 8, gilt);
    }
    r(x - 4, y - 21, 8, 4, gilt);
    r(x - 5, y - 18, 10, 2, walnut);
    r(x - 8, y - 11, 16, 3, pine[2]);
  }
}

function pantry(b, t) {
  const { r, d, oval, rand } = b;
  wall(b, -4, -8, 360, 104, t, pine);
  for (let x of [6, 224]) {
    r(x, 17, 122, 65, ink);
    r(x + 3, 19, 116, 61, walnut);
    braid(b, x - 2, 10, 126, lagoon, linen);
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 6; i++) {
        const q = x + 4 + i * 19,
          y = 20 + j * 15;
        r(q, y, 18, 14, timber);
        r(q + 1, y, 15, 10, cedar);
        r(q + 3, y + 3, 11, 5, oak);
        r(q + 5, y + 3, 7, 4, ivory);
        d(q + 7 + rand(3), y + 4, olive[0]);
        r(q + 7, y + 9, 4, 2, walnut);
      }
    r(x, 82, 122, 11, walnut);
    r(x, 81, 122, 2, oak);
  }
  r(142, 8, 68, 82, walnut);
  r(145, 11, 60, 78, pine[0]);
  for (let i = 0; i < 6; i++) {
    r(147 + i * 10, 15, 6, 48, pine[2]);
    r(147 + i * 10, 15, 2, 48, pine[3]);
  }
  for (let y of [22, 46, 64]) r(142, y, 67, 5, walnut);
  for (let x of [139, 213]) {
    post(b, x, 10, 86);
    light(b, x, 46, brick);
  }
  stool(b, 176, 92);
  for (let j = 0; j < 3; j++) {
    const x = 165 + j * 11;
    oval(x, 73, 5, 4, walnut);
    oval(x, 72, 4, 3, [lagoon, brick, plum][j][3]);
    r(x - 3, 67, 7, 2, gilt);
    d(x - 2, 72, ivory);
  }
  for (let x of [39, 307]) {
    stool(b, x, 113);
    basket(b, x + 10, 97, x > 200);
    thread(b, x - 10, 94, lagoon);
    letter(b, x - 4, 116, plum);
  }
  fronds(b, 76, 99, pine);
  pottery(b, 76, 113, pine);
  basket(b, 278, 115, true);
}
function oven(b, t) {
  const { r, oval, d, l } = b;
  wall(b, -6, -10, 366, 107, t, mulberry);
  for (let x of [12, 267]) {
    windowBox(b, x + 9, 18, t, indigo);
    braid(b, x - 1, 8, 72, indigo, linen);
    for (let j = 0; j < 3; j++) pottery(b, x + j * 22 + 12, 84, [olive, brick, plum][j]);
  }
  for (let x of [96, 243]) {
    l(x, 0, x, 32, ink);
    light(b, x, 33, pine);
    textile(b, x - 12, 58, 26, 33, brick, linen);
  }
  r(144, 0, 64, 61, t.wall[1]);
  r(149, 0, 45, 61, t.wall[2]);
  for (let j = 0; j < 9; j++) {
    r(144, j * 5, 63, 1, walnut);
    r(150 + (j % 2) * 12, j * 5, 1, 5, walnut);
  }
  oval(176, 67, 60, 48, ink);
  oval(176, 64, 58, 44, walnut);
  oval(170, 62, 51, 41, t.wall[3]);
  oval(176, 72, 38, 34, timber);
  oval(176, 72, 35, 32, p.straw);
  oval(176, 72, 32, 29, ink);
  for (let j = 0; j < 11; j++) {
    const dx = 142 + j * 7;
    r(dx, 29 + Math.round(12 * Math.abs((dx - 176) / 34) ** 2), 3, 5, timber);
  }
  for (let i = 0; i < 7; i++) {
    const a = 153 + i * 7;
    oval(a, 74, 5, 7, brick[2]);
    oval(a, 74, 3, 6, brick[3]);
    r(a, 65 + (i % 3), 1, 15, gilt);
    d(a, 61 + (i % 4), gilt);
  }
  r(0, 82, 352, 14, walnut);
  r(0, 81, 352, 3, oak);
  braid(b, 1, 85, 350, pine, linen);
  glow(b, 174, 70, 30);
  stool(b, 284, 113);
  for (let j = 0; j < 3; j++) {
    const x = 267 + j * 16;
    oval(x, 95, 9, 5, walnut);
    oval(x, 94, 8, 4, gilt);
    r(x - 3, 93, 2, 3, oak);
    r(x + 1, 93, 2, 3, oak);
  }
  // The melon is wider than a normal doorway.
  oval(57, 117, 47, 7, shade, 0.61);
  for (let j = 0; j < 6; j++)
    oval(
      57 - j * 2,
      93 - j,
      43 - j * 5,
      25 - j,
      [olive[0], olive[1], olive[2], olive[3], olive[2], olive[3]][j]
    );
  for (let j = -36; j < 42; j += 10) r(57 + j, 88 + Math.floor(j * j * 0.004), 3, 4, olive[4]);
  l(17, 89, 10, 80, olive[1]);
  l(10, 80, 12, 76, olive[2]);
  basket(b, 327, 118, true);
}
const frames = [orchard, bellTower, canal, windmill, pantry, oven];
const variants = [0, 1, 1, 5, 3, 2, 0, 4, 0, 2, 0, 3, 5, 1, 5, 0, 3, 1, 4, 2, 3, 2, 3, 1];
const tellers = [
  100, 101, 118, 113, 100, 107, 103, 130, 119, 109, 116, 101, 128, 130, 133, 129, 136, 146, 125,
  107, 113, 101, 129, 128,
];
const listeners = [
  136,
  130,
  118,
  103,
  129,
  131,
  null,
  114,
  112,
  104,
  121,
  136,
  113,
  125,
  115,
  101,
  134,
  118,
  124,
  110,
  116,
  128,
  125,
  132,
];
export function composition(book, morning, row = 0) {
  const i = book - 1,
    who = (morning ? listeners : tellers)[i];
  const seats = [{ role: 'Traveller', x: 143, y: 119, row, dir: 'right' }];
  if (who != null)
    seats.push({ role: morning ? 'Listener' : 'Teller', x: 208, y: 119, row: who, dir: 'left' });
  if ((book === 19 || book === 20) && morning)
    seats.push({
      role: 'Second listener',
      x: 240,
      y: 119,
      row: book === 19 ? 126 : 109,
      dir: 'left',
    });
  return { book, morning, k: variants[i], seats };
}
export function scene(info) {
  const { k, morning, book: n, seats } = info;
  const w = workbench({ id: 'farm-evening' + n }, 'farm');
  w.layer('Farm at dusk', 0, 0, 352, 144, 0, (b) => {
    const t = morning ? mornings : evenings,
      v = mats[k];
    sky(b, k === 1 ? 2 : k === 2 ? 3 : k, morning, t);
    field(b, t, k);
    path(b, t, k);
    frames[k](b, t);
    for (const x of seats.length === 3 ? [129, 195, 227] : [129, 195]) {
      roll(b, x, 112, v, 27);
      roll(b, x + 1, 106, k === 3 || k === 4 ? brick : pine, 23);
    }
    stool(b, 176, 121);
    if (n === 7 || n === 22) letter(b, 168, 98, v);
    else if (k === 2 || k === 4) thread(b, 172, 100, lagoon);
    else if (k === 5) {
      b.oval(176, 100, 12, 5, ink);
      b.oval(176, 99, 11, 4, oak);
      b.oval(176, 97, 9, 3, gilt);
    } else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
