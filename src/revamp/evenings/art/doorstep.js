// Safiya's half-rolled mat leads from the western shelter to the guest house.
// A small green tie is visible on the step and again on the low table.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, braid, letter, thread, fronds } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const {
  sky,
  houses,
  roll,
  wall,
  windowBox,
  basket,
  light,
  stool,
  pottery,
  glow,
  sunlight,
  twilight,
} = sitting;
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { lagoon, indigo, azure, plum, mulberry, brick, pine, olive } = threads;
const mats = [mulberry, indigo, olive, lagoon, brick, plum];
const places = [
  ['Safiya’s rain shelter', 12, 2, 136, 95],
  ['The guest house doorstep', 110, 7, 126, 79],
  ['The date palms', 219, 1, 132, 86],
  ['The basket frames', 8, 11, 103, 72],
  ['Last ferry to the west bank', 26, 16, 114, 66],
  ['The laundry line', 113, 11, 220, 66],
];
function earth(b, t, k) {
  const { r, d, rand } = b;
  const v = t.wall,
    y0 = k === 4 ? 87 : 72;
  r(0, y0, 352, 144 - y0, v[2]);
  for (let x = 0; x < 352; x++) {
    const y = y0 + 5 + Math.round(Math.cos(x / 10) * 2 + Math.sin(x / 26) * 3);
    r(x, y, 1, 144 - y, v[3]);
    if (x % 5 === 0) d(x, y, v[4]);
  }
  for (let i = 0; i < 186; i++) {
    const x = rand(352),
      y = y0 + rand(144 - y0);
    r(x, y, 2 + rand(5), 1, i % 2 ? v[1] : v[4], 0.45);
    if (i % 4 === 0) d(x + 1, y - 1, v[2]);
  }
}
function parcel(b, x, y, u = pine) {
  const { r, d, oval } = b;
  oval(x, y, 12, 2, ink, 0.54);
  r(x - 9, y - 8, 19, 8, walnut);
  r(x - 8, y - 9, 17, 8, straw);
  r(x - 8, y - 8, 17, 3, gilt);
  r(x - 8, y - 3, 17, 2, cedar);
  r(x - 1, y - 9, 3, 9, u[1]);
  r(x, y - 9, 1, 9, u[4]);
  r(x - 8, y - 7, 17, 2, u[2]);
  for (const h of [-3, 3]) {
    oval(x + h, y - 9, 2, 2, u[1]);
    oval(x + h, y - 10, 2, 1, u[3]);
    d(x + h, y - 10, u[4]);
  }
  d(x, y - 8, ivory);
}
function rain(b, t, day) {
  const { l, d, r, oval, rand } = b;
  for (let j = 0; j < 98; j++) {
    const x = rand(352),
      y = rand(83);
    l(x, y, x - 2, y + 5, t.pool[4], day ? 0.2 : 0.56);
  }
  for (const [x, y, w] of [
    [83, 98, 9],
    [286, 94, 35],
    [306, 136, 24],
  ]) {
    oval(x, y, w, 6, t.pool[1]);
    oval(x, y, w - 2, 4, t.pool[2]);
    for (let i = 0; i < 13; i++) {
      const z = x - rand(w - 6) + rand(w - 6),
        v = y + rand(6) - 3;
      r(z, v, 3 + rand(6), 1, t.pool[3]);
      d(z + 6, v, t.pool[4]);
    }
  }
}
function shelter(b, t, n, day) {
  rain(b, t, day);
  const { r, l } = b;
  for (const x of [29, 134, 236, 324]) post(b, x, 28, 68, indigo);
  for (const x of [17, 227])
    for (let i = 0; i < 115; i++) {
      const y = 92 - Math.round(13 * Math.sin((Math.PI * i) / 115));
      r(x + i, 25, 1, y - 25, indigo[i % 17 === 1 ? 4 : i % 6 === 0 ? 2 : 1]);
    }
  flysheet(b, 3, 3, 151, 32, 74, azure, indigo, 1);
  flysheet(b, 215, 3, 135, 32, 68, azure, indigo, 1);
  for (const x of [50, 292]) {
    r(x, 42, 1, 12, walnut);
    light(b, x, 57, ochre);
  }
  for (const [x, y] of [
    [78, 88],
    [106, 85],
    [244, 84],
  ])
    pottery(b, x, y, brick);
  textile(b, 5, 111, 72, 23, mulberry, ochre);
  roll(b, 7, 108, mulberry, 68);
  textile(b, 152, 69, 73, 21, indigo, ochre);
  roll(b, 154, 65, indigo, 69);

  for (const x of [273, 307]) basket(b, x, 122, true);
  l(118, 42, 152, 88, walnut);
  l(118, 43, 152, 89, gilt);
  r(150, 86, 5, 6, walnut);
}
function step(b, t, n, day) {
  const { r, oval, d } = b;
  wall(b, -10, -9, 377, 89, t, brick);
  braid(b, 0, 2, 352, azure, linen);
  for (const x of [55, 297]) {
    windowBox(b, x, 32, t, azure);
    r(x - 20, 57, 41, 9, walnut);
    r(x - 19, 58, 39, 5, cedar);
    for (const j of [-13, 0, 13]) fronds(b, x + j, 58, olive);
  }
  for (const x of [6, 277]) {
    r(x, 13, 64, 3, walnut);
    r(x, 13, 64, 1, straw);
    for (let j = 0; j < 6; j++) d(x + 5 + j * 10, 14, gilt);
  }
  for (const x of [101, 245]) {
    post(b, x, 7, 76, indigo);
    light(b, x, 34, ochre);
  }
  for (const [radius, c] of [
    [40, ink],
    [37, straw],
    [33, brick[1]],
    [30, ink],
    [27, timber],
  ]) {
    oval(173, 44, radius, Math.floor(radius * 0.82), c);
    r(173 - radius, 44, 2 * radius + 1, 31, c);
  }
  for (let j = -4; j <= 4; j++) {
    const x = 173 + j * 6,
      h = 14 + Math.round((j * j) / 1.8);
    r(x - 2, h + 10, 4, 49 - h, cedar);
    d(x - 1, h + 12, gilt);
  }
  for (const x of [145, 186])
    for (const y of [38, 60]) {
      r(x, y, 16, 4, ink);
      r(x, y + 1, 13, 2, indigo[1]);
      d(x + 2, y + 1, ivory);
      d(x + 11, y + 1, straw);
    }
  r(172, 25, 2, 50, walnut);
  for (const x of [166, 180]) {
    oval(x, 48, 3, 4, walnut);
    oval(x, 48, 2, 3, gilt);
    oval(x, 48, 1, 2, walnut);
  }
  for (let i = 0; i < 3; i++) {
    const x = 137 - i * 7,
      y = 74 + 5 * i;
    r(x, y, 72 + i * 14, 6, walnut);
    r(x + 1, y, 70 + i * 14, 4, t.wall[2]);
    r(x + 1, y, 70 + i * 14, 2, t.wall[4]);
  }
  if (!day || n % 2 === 0) parcel(b, 150, 83);
  for (let i = 0; i < 6; i++) {
    const x = 230 + i * 12,
      y = 88 + 5 * i + (i % 2 ? 4 : 0);
    oval(x, y, 3, 2, walnut, 0.65);
    r(x + 3, y + 1, 2, 2, walnut, 0.5);
  }
  for (let x = 0; x < 352; x += 17) {
    if (x >= 113 && x <= 224) continue;
    r(x, 74, 16, 5, walnut);
    r(x, 74, 16, 2, t.wall[4]);
  }
  for (const x of [33, 74, 321]) {
    pottery(b, x, 116, lagoon);
    fronds(b, x, 97, pine);
  }
  r(9, 123, 77, 4, walnut);
  r(10, 124, 75, 1, gilt);
}
function palm(b, t, x, y, h) {
  const { r, d, oval, l } = b;
  const a = y - h,
    u = t.palm;
  oval(x + 6, y + 1, 18, 3, shade, 0.42);
  for (let j = 0; j < h; j += 3) {
    const q = x + Math.round(Math.sin(j / 14) * 2);
    r(q - 5, a + j, 11, 4, walnut);
    r(q - 4, a + j, 8, 3, timber);
    r(q - 3, a + j, 2, 2, oak);
    d(q + 2, a + j + 2, straw);
  }
  for (const side of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      const w = 19 + k * 9;
      for (let i = 0; i < w; i++) {
        const q = x + i * side,
          v = a + Math.round((i / w) * (k * 16 - 21) - Math.sin((i / w) * Math.PI) * (10 + k));
        r(q, v, 1, 5, u[0]);
        r(q, v, 1, 3, u[k === 0 ? 2 : 3]);
        if (i % 3 === 0) l(q, v + 1, q + side * 3, v + 4 + k, u[1]);
        if (i % 4 === 0) d(q, v, u[4]);
      }
    }
    l(x, a, x + side * 9, a + 10, straw);
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 3; k++) {
        const q = x + side * (7 + k * 3 + (j % 2)),
          v = a + 7 + j * 3 + (k % 2) * 2;
        oval(q, v, 2, 3, walnut);
        oval(q, v - 1, 1, 2, brick[3]);
        d(q, v - 2, gilt);
      }
  }
}
function grove(b, t) {
  const { r } = b;
  for (const [x, y, h] of [
    [114, 75, 42],
    [216, 76, 45],
    [311, 83, 54],
    [46, 92, 60],
    [258, 98, 52],
  ])
    palm(b, t, x, y, h);
  for (let j = 0; j < 9; j++) {
    const y = 96 - j * 6,
      x = 59 - j * 2;
    r(x, y, 17, 3, walnut);
    r(x, y, 17, 1, straw);
  }
  for (const x of [40, 55]) {
    for (let i = 0; i < 4; i++) b.l(x + i, 46, x + 18 + i, 101, [ink, straw, cedar, walnut][i]);
  }
  for (const x of [115, 198]) {
    r(x, 62, 2, 21, walnut);
    r(x + 1, 62, 1, 21, straw);
  }
  r(115, 65, 84, 2, cedar);
  for (let j = 0; j < 10; j++) r(117 + j * 8, 68, 2, 12, straw);
  for (const [x, y] of [
    [47, 123],
    [78, 119],
    [284, 114],
    [316, 125],
  ])
    basket(b, x, y, true);
}
function basketry(b, t) {
  const { r, l, oval, d } = b;
  wall(b, -8, -5, 368, 87, t, lagoon);
  braid(b, 0, 5, 352, pine, ochre);
  windowBox(b, 175, 32, t, pine);
  for (const x of [26, 78, 126, 231, 283, 334]) {
    const y = 30 + (x % 7) * 3;
    r(x, 11, 1, y - 10, walnut);
    for (const [w, c] of [
      [18, ink],
      [17, oak],
      [15, straw],
      [13, walnut],
      [12, timber],
      [10, gilt],
      [8, pine[1]],
      [6, straw],
      [3, brick[1]],
    ])
      oval(x, y, w, w, c);
    for (let j = -14; j <= 14; j += 3)
      for (let k = -14; k <= 14; k += 3) {
        if (j * j + k * k < 257) {
          d(x + j, y + k, straw);
          d(x + j + 1, y + k, walnut, 0.5);
          d(x + j, y + k + 1, cedar, 0.6);
        }
      }
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6;
      d(x + Math.round(14 * Math.sin(a)), y + Math.round(14 * Math.cos(a)), gilt);
      d(x + Math.round(7 * Math.sin(a)), y + Math.round(7 * Math.cos(a)), ivory);
    }
  }
  for (const x of [12, 227]) {
    r(x, 66, 112, 7, ink);
    r(x + 1, 67, 110, 4, timber);
    r(x + 1, 67, 110, 1, straw);
    for (let i = 0; i < 4; i++) {
      const z = x + 6 + i * 25;
      r(z, 61, 21, 5, walnut);
      r(z, 60, 21, 2, straw);
      r(z + 3, 63, 15, 2, oak);
      r(z + 10, 60, 2, 6, pine[1]);
    }
  }
  for (const x of [19, 275]) {
    textile(b, x - 5, 98, 70, 34, brick, linen);
    for (let j = 0; j < 13; j++) {
      l(x + j * 3, 71, x + 35 - j * 2, 108, walnut);
      l(x + j * 3 + 1, 71, x + 36 - j * 2, 108, straw);
    }
    for (let j = 0; j < 4; j++) r(x + 4, 89 + j * 3, 34, 2, pine[1]);
    basket(b, x + 41, 119, true);
    thread(b, x, 115, lagoon);
  }
}
function ferry(b, t, n, day) {
  const { r, l, d, rand, oval } = b;
  r(0, 50, 352, 43, t.pool[1]);
  r(0, 52, 352, 38, t.pool[2]);
  for (let i = 0; i < 180; i++) r(rand(352), 53 + rand(35), rand(10) + 2, 1, t.pool[rand(5)]);
  for (const x of [222, 302]) {
    post(b, x, 28, 65, lagoon);
    l(x, 43, x + 20, 84, walnut);
    l(x, 42, x + 20, 83, straw);
  }
  r(213, 34, 104, 5, ink);
  r(213, 34, 104, 2, gilt);
  r(256, 38, 1, 19, walnut);
  light(b, 256, 59, ochre);
  for (let i = 0; i < 4; i++) {
    const x = 9 + (n % 4) * 9 + i * 3;
    r(x, 61 + i * 5, 152 - 6 * i, 6, ink);
    r(x + 2, 62 + i * 5, 148 - 6 * i, 3, i % 2 ? timber : cedar);
    r(x + 1, 61 + i * 5, 150 - 6 * i, 1, gilt);
  }
  const x = 9 + (n % 4) * 9;
  for (const z of [x + 19, x + 87]) post(b, z, 30, 31, brick);
  flysheet(b, x + 8, 15, 96, 22, 41, brick, linen);
  for (const z of [115, 138]) basket(b, x + z, 61, true);
  for (let i = 0; i < 11; i++) r(x + 7 + rand(126), 81 + rand(6), 7, 1, t.pool[4]);
  for (let z = 0; z < 355; z += 22) {
    r(z, 90, 21, 8, walnut);
    r(z, 90, 21, 5, oak);
    r(z, 90, 21, 1, straw);
    d(z + 3, 92, ink);
  }
  for (const z of [42, 301]) {
    oval(z, 114, 22, 7, walnut);
    oval(z, 112, 22, 6, straw);
    oval(z, 112, 16, 5, walnut);
    oval(z, 112, 11, 3, straw);
    oval(z, 112, 6, 2, timber);
  }
  if (!day) glow(b, 256, 59, 22);
  for (const x of [14, 327]) {
    post(b, x, 94, 31, ochre);
    r(x - 4, 102, 9, 7, walnut);
    for (let j = 0; j < 3; j++) r(x - 4, 102 + 2 * j, 9, 1, straw);
  }
  for (let i = 0; i <= 313; i++) {
    if (i > 27 && i < 286) continue;
    const v = i > 285 ? 313 - i : i;
    l(i + 14, 107 + Math.round(v * 0.24), i + 14, 109 + Math.round(v * 0.24), walnut);
    d(i + 14, 107 + Math.round(v * 0.24), straw);
  }
}
function linenYard(b, t, n, day) {
  const { r, d, l } = b;
  wall(b, -5, 15, 104, 68, t, lagoon);
  windowBox(b, 41, 44, t, pine);
  for (const x of [104, 223, 333]) post(b, x, 9, 77, pine);
  l(104, 13, 333, 13, walnut);
  const colours = [azure, linen, ochre, mulberry, linen, pine];
  for (let j = 0; j < 6; j++) {
    const x = 113 + 36 * j,
      u = colours[j],
      h = [43, 56, 36, 52, 48, 55][j];
    for (let i = 0; i < 31; i++) {
      const y = 13 + Math.round(Math.sin((Math.PI * i) / 30) * 3);
      r(x + i, y, 1, h + 1, u[0]);
      r(x + i, y, 1, h - 1, u[[2, 3, 2, 1, 2, 3, 3, 2, 2, 3][i % 10]]);
      if (i % 4 === 0) d(x + i, y + h, u[4]);
    }
    braid(b, x, 8 + h, 31, u, lagoon);
    for (const z of [x + 1, x + 27]) {
      r(z, 10, 3, 8, walnut);
      r(z, 11, 1, 6, gilt);
    }
  }
  for (const x of [19, 54, 295, 323]) pottery(b, x, 112, azure);
  for (const x of [143, 196, 243]) {
    b.oval(x, 81, 23, 7, ink);
    b.oval(x, 80, 22, 6, oak);
    b.oval(x, 79, 20, 5, walnut);
    b.oval(x, 80, 17, 3, t.pool[2]);
    r(x - 7, 79, 16, 1, t.pool[4]);
  }
  textile(b, 6, 117, 81, 17, plum, linen);
  roll(b, 9, 112, plum, 75);
  if (n === 24 && day) {
    parcel(b, 265, 112);
    parcel(b, 294, 129);
    letter(b, 270, 125, pine);
  }
}
const stages = [shelter, step, grove, basketry, ferry, linenYard];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4),
    [name, x, y, w, h] = places[k];
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Safiya', x: 208, y: 119, row: 23, dir: 'left' },
    ],
    landmarks: [
      {
        name,
        kind: 'setting',
        x: x / 16,
        y: y / 16,
        w: w / 16,
        h: h / 16,
        note: 'Safiya’s account',
      },
    ],
  };
}
export function scene({ k, book, morning }) {
  const t = morning ? sunlight : twilight,
    u = mats[k];
  const work = workbench({ id: 'parcel' + k }, 'oasis');
  work.layer('Safiya', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    earth(b, t, k);
    stages[k](b, t, book, morning);
    textile(b, 98, 94, 156, 45, u, ochre);
    for (const [x, shade] of [
      [128, u],
      [194, indigo],
    ]) {
      roll(b, x, 113, shade, 29);
      roll(b, x + 1, 107, shade, 27);
    }
    stool(b, 176, 121);
    if (book % 4 === 3) letter(b, 171, 103, pine);
    else parcel(b, 176, 110);
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.07);
  });
  return work.extras[0].canvas;
}
