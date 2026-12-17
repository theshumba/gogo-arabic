// One travelling shelf and its numbered brass tag move through six places.
// Native 16 px tiles with 16 by 24 cast sprites. One brush, no resampling.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, letter, textile, fronds, rolls, thread } from '../../art/craft/details.js';
import { flysheet, post, ochre, flags } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { sitting } from './twilight.js';
import { cartsInOrder, landings } from '../tales/carts/road.js';
const { sky, houses, light, stool, pottery, roll, wall, windowBox, twilight, sunlight } = sitting;
const { ink, shade, walnut, cedar, oak, ivory, gilt, straw } = p;
const { indigo, lagoon, brick, plum, azure, olive, pine } = threads;
const covers = [azure, brick, olive, plum, lagoon, indigo];
const tags = [
  ['111', '101', '101', '101', '111'],
  ['010', '110', '010', '010', '111'],
  ['111', '001', '111', '100', '111'],
  ['111', '001', '111', '001', '111'],
  ['101', '101', '111', '001', '001'],
  ['111', '100', '111', '001', '111'],
  ['111', '100', '111', '101', '111'],
  ['111', '001', '010', '010', '010'],
  ['111', '101', '111', '101', '111'],
  ['111', '101', '111', '001', '111'],
];
function plate({ r, d }, x, y, n) {
  r(x, y, 14, 10, ink);
  r(x + 1, y + 1, 12, 8, straw);
  r(x + 2, y + 2, 10, 6, gilt);
  for (const [i, digit] of String(n).padStart(2, '0').split('').entries())
    tags[digit].forEach((line, j) => {
      for (let k = 0; k < 3; k++) if (line[k] === '1') d(x + 3 + i * 5 + k, y + 2 + j, ink);
    });
}
function spoke({ r, l, oval, d }, x, y, n) {
  for (let k = 0; k < 4; k++) oval(x, y, n - k, n - k, [ink, cedar, oak, ink][k]);
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * i) / 4;
    const u = x + Math.round((n - 2) * Math.cos(a)),
      v = y + Math.round((n - 2) * Math.sin(a));
    l(x + 1, y, u + 1, v, walnut);
    l(x, y, u, v, oak);
    d(u, v, straw);
  }
  r(x - 2, y - 2, 5, 5, walnut);
  oval(x, y, 2, 2, gilt);
  d(x, y, p.red);
}
function shelf(b, x, y, w, v, fill = true) {
  const { r, d, rand } = b;
  r(x, y - 14, w, 18, ink);
  if (fill) {
    for (let i = 2; i < w - 5; ) {
      const m = rand(3) + 2,
        h = rand(6) + 7,
        t = covers[rand(6)];
      r(x + i, y - h, m, h, t[1]);
      r(x + i, y - h, m - 1, h, t[2]);
      r(x + i, y - h, 1, h - 1, t[3]);
      d(x + i, y - h + 1, ivory);
      r(x + i, y - 3, m - 1, 1, straw);
      i += m;
    }
  } else {
    r(x + 2, y - 12, w - 4, 12, v[0]);
    r(x + 6, y - 2, w - 14, 1, gilt, 0.4);
  }
  r(x + 1, y, w - 2, 3, cedar);
  r(x + 1, y, w - 2, 1, straw);
  d(x + 2, y + 1, gilt);
  d(x + w - 4, y + 1, gilt);
}
function bookcase(b, x, y, w, h, v, empty = -1) {
  const { r } = b;
  r(x + 3, y - h * 17 - 5, w + 4, 17 * h + 9, shade, 0.4);
  r(x, y - h * 17 - 6, w, h * 17 + 6, walnut);
  for (let i = 0; i < h; i++) shelf(b, x + 2, y - i * 17 - 5, w - 4, v, i !== empty);
  for (let a of [x, x + w - 4]) {
    r(a, y - h * 17 - 3, 4, h * 17 + 4, ink);
    r(a + 1, y - h * 17 - 3, 2, 17 * h + 2, oak);
  }
  braid(b, x - 2, y - h * 17 - 11, w + 4, v, brick);
}
function wagon(b, x, y, n, v, open) {
  const { oval, l, r } = b;
  oval(x + 26, y, 38, 4, shade, 0.43);
  for (let a of [x + 11, x + 46]) spoke(b, a, y - 14, 9);
  for (let j = 0; j < 4; j++) l(x, y - 25 + j, x - 18, y - 8 + j, j === 1 ? gilt : walnut);
  r(x - 20, y - 8, 7, 4, ink);
  r(x - 19, y - 8, 4, 2, oak);
  r(x, y - 46, 57, 32, walnut);
  shelf(b, x + 2, y - 31, 53, v, open);
  if (!open) {
    r(x + 5, y - 43, 47, 13, oak);
    r(x + 6, y - 42, 45, 11, v[1]);
    for (const a of [10, 28, 46]) {
      b.gem(x + a, y - 37, 4, v[3]);
      b.gem(x + a, y - 37, 2, v[0]);
      b.d(x + a, y - 37, gilt);
    }
  }
  r(x - 1, y - 30, 59, 16, ink);
  for (let i = 0; i < 4; i++) {
    r(x, y - 29 + i * 4, 57, 3, v[1]);
    r(x, y - 29 + i * 4, 54, 1, v[3]);
  }
  for (let a of [x + 1, x + 14, x + 40, x + 53]) {
    r(a, y - 30, 3, 18, walnut);
    r(a, y - 29, 1, 16, straw);
  }
  for (let a of [x + 9, x + 47]) spoke(b, a, y - 10, 10);
  plate(b, x + 21, y - 27, n);
  r(x - 2, y - 49, 61, 4, ink);
  r(x - 1, y - 48, 59, 2, oak);
  for (let a of [x + 1, x + 53]) r(a, y - 52, 3, 4, v[2]);
}
function paving(b, t, k) {
  const { r, d, rand } = b;
  r(0, 75, 352, 69, t.wall[1]);
  for (let j = 0; j < 8; j++)
    for (let x = j % 2 ? -12 : 0; x < 352; x += 24) {
      const y = 76 + j * 9;
      r(x, y, 23, 8, t.wall[2]);
      r(x + 1, y, 21, 6, t.wall[3], 0.52);
      r(x + 1, y, 19, 1, t.wall[4], 0.56);
      d(x + 3 + rand(15), y + 3, t.wall[4]);
      if (rand(6) === 3) r(x + 5, y + 5, rand(11) + 1, 1, t.wall[1], 0.73);
    }
  if (k === 1 || k === 4) {
    r(0, 91, 352, 53, ink);
    for (let j = 0; j < 8; j++) {
      let y = 92 + j * 7;
      r(0, y, 352, 6, k === 4 ? walnut : cedar);
      r(0, y, 352, 2, k === 4 ? cedar : oak);
      for (let x = -4 + rand(33); x < 352; x += 38) {
        d(x, y + 3, gilt);
        r(x + 2, y + 3, rand(21) + 3, 1, ink, 0.29);
        r(x - 2, y, 1, 6, ink);
      }
    }
  }
  if (k === 2) {
    for (let i = 0; i < 132; i++) {
      let x = rand(352),
        y = 80 + rand(69);
      r(x, y, rand(8) + 1, 2, t.wall[3], 0.55);
      if (x < 39 || x > 315) r(x + 1, y - 2, rand(10) + 2, 3, t.palm[2], 0.65);
    }
  }
  if (k === 0 || k === 5) for (let y of [87, 130]) braid(b, 0, y, 352, covers[k], pine);
}
function vault(b, x, y, w, h, t, v) {
  const { r, oval, d } = b;
  // A niche with a recessed wooden door and gilded pivot pins.
  const radius = Math.floor(w / 2),
    a = x + radius;
  for (let i = 0; i < 6; i++) {
    const c = [ink, t.wall[2], t.wall[3], gilt, v[0], v[1]][i];
    oval(a, y + radius, radius - i, radius - i, c);
    r(x + i, y + radius, w + 1 - 2 * i, h - radius, c);
  }
  for (let i = 6; i < w - 6; i += 5) {
    const drop = radius - Math.round(Math.sqrt((radius - 5) ** 2 - (radius - i) ** 2));
    r(x + i, y + drop, 2, h - drop, ink, 0.5);
    d(x + i + 1, y + drop + 2, gilt);
  }
  r(a - 1, y + 5, 2, h - 5, ink);
  for (const i of [-1, 1])
    for (const j of [23, 39]) {
      const q = a + i * 5;
      r(q - 2, y + h - j, 5, 4, gilt);
      d(q, y + h - j + 2, ink);
    }
  r(x - 5, y + h - 2, w + 11, 6, walnut);
  r(x - 4, y + h - 2, w + 9, 2, t.wall[4]);
}
function departure(b, t, n, day) {
  const { r } = b;
  wall(b, 0, -2, 240, 91, t, indigo);
  for (let i of [4, 84]) bookcase(b, i, 88, 70, 4, indigo, i === 4 ? (n - 1) % 4 : -1);
  vault(b, 165, 10, 58, 74, t, lagoon);
  for (const x of [159, 229]) {
    r(x, 2, 1, 35, ink);
    light(b, x, 37, plum);
  }
  post(b, 342, 23, 63);
  flags(b, 237, 21, 106, 17, lagoon, brick);
  wagon(b, 272, 112, cartsInOrder[n - 1], azure, day);
  stool(b, 54, 122);
  letter(b, 39, 102, plum);
  rolls(b, 58, 109, azure);
}
function river(b, t, n, day) {
  const { r, rand } = b;
  r(0, 62, 352, 32, t.pool[0]);
  for (let i = 0; i < 230; i++)
    r(rand(352), 63 + rand(29), rand(17) + 2, 1, t.pool[rand(3) + 1], 0.65);
  // The rounded windows under the bridge open onto reflected light.
  for (let a = 86; a < 334; a += 66) {
    for (let i = -33; i < 33; i++) {
      const h = 10 + Math.round(34 * (1 - Math.sqrt(1 - (i / 33) ** 2)));
      r(a + i, 42, 1, h + 3, ink);
      r(a + i, 43, 1, h, t.wall[2]);
      r(a + i, 41 + h, 1, 2, t.wall[4]);
    }
  }
  for (let a = 53; a <= 317; a += 66) {
    r(a - 4, 48, 9, 40, ink);
    r(a - 3, 48, 7, 38, t.wall[2]);
    r(a - 3, 49, 2, 34, t.wall[3]);
    for (let j = 0; j < 3; j++) r(a - 3, 64 + j * 7, 6, 1, t.wall[1]);
    r(a - 6, 83, 13, 5, t.wall[0]);
    r(a - 6, 83, 13, 1, t.wall[4]);
    r(a - 11, 87, 6, 1, t.pool[3]);
  }
  r(51, 37, 264, 12, walnut);
  braid(b, 51, 37, 264, lagoon, plum);
  for (let x of [55, 117, 182, 249, 311]) post(b, x, 15, 25);
  for (let a of [46, 179]) flysheet(b, a, 0, 144, 18, 72, lagoon, brick, 2);
  for (let x of [89, 147, 211, 274]) {
    r(x, 19, 1, 11, ink);
    light(b, x, 30, lagoon);
  }
  r(0, 88, 352, 4, walnut);
  r(0, 88, 352, 1, straw);
  wagon(b, 30, 116, cartsInOrder[n - 1], brick, day);
  pottery(b, 307, 118, indigo);
  fronds(b, 307, 100, t.palm);
  roll(b, 250, 104, brick, 37);
  roll(b, 246, 114, pine, 42);
}
function mill(b, t, n, day) {
  const { r, d, l, oval } = b;
  for (let x = 0; x < 352; x++) {
    const y = 62 + Math.round(8 * Math.sin(x / 32));
    r(x, y, 1, 91 - y, t.palm[1]);
    r(x, y, 1, 12, t.palm[2]);
    d(x, y, t.palm[4]);
  }
  for (let j = 0; j < 30; j++) fronds(b, j * 12, 82 + (j % 3), t.palm);
  for (let y = 19; y < 92; y++) {
    const w = 14 + Math.floor((y - 19) / 7);
    r(264 - w, y, w * 2 + 1, 1, ink);
    r(266 - w, y, w * 2 - 3, 1, t.wall[2]);
    r(267 - w, y, w, 1, t.wall[3]);
    if (y % 9 === 1) r(271, y, 9, 1, t.wall[1]);
  }
  cupola(b, 264, 25, 18, brick, t.wall);
  windowBox(b, 264, 57, t, olive);
  const a = 264,
    h = 39;
  for (let j = 0; j < 4; j++) {
    const a0 = 0.5 * Math.PI * j + 0.48 + (day ? 0.21 : 0);
    const c = Math.cos(a0),
      s = Math.sin(a0);
    for (let q = -3; q < 5; q++) {
      const x = a - q * s,
        y = h + q * c;
      l(
        x + 11 * c,
        y + 11 * s,
        x + 36 * c,
        y + 36 * s,
        [ink, walnut, gilt, ivory, ivory, gilt, cedar, ink][q + 3]
      );
    }
    for (let z of [13, 24, 33])
      l(a + z * c - 4 * s, h + z * s + 4 * c, a + z * c + 3 * s, h + z * s - 3 * c, walnut);
    // Cap both edges of the turning canvas with a dark rim.
    for (const q of [-4, 5])
      l(a - q * s + 9 * c, h + q * c + 9 * s, a - q * s + 36 * c, h + q * c + 36 * s, ink);
    l(a - 4 * s + 36 * c, h + 4 * c + 36 * s, a + 4 * s + 36 * c, h - 4 * c + 36 * s, ink);
    l(a, h, a + 36 * c, h + 36 * s, walnut);
  }
  oval(a, h, 5, 5, ink);
  oval(a, h, 3, 3, oak);
  d(a, h, gilt);
  // Tracks through fine milling dust. Put the sacks by the mill entrance.
  for (const y of [101, 109]) for (let x = 0; x < 260; x += 8) r(x, y, 5, 1, t.wall[4], 0.54);
  for (const [x, y] of [
    [244, 87],
    [234, 90],
    [239, 78],
  ]) {
    oval(x, y - 5, 7, 6, walnut);
    oval(x - 1, y - 6, 6, 5, oak);
    r(x - 4, y - 11, 7, 10, straw);
    r(x - 4, y - 11, 7, 1, walnut);
    r(x - 3, y - 14, 6, 3, gilt);
    r(x - 4, y - 5, 7, 2, brick[2]);
  }
  wagon(b, 37, 108, cartsInOrder[n - 1], olive, day);
  for (let x of [5, 16, 29, 319, 336, 346]) fronds(b, x, 127 + (x % 8), t.palm);
  for (let x of [277, 307]) pottery(b, x, 118, brick);
}
function paper(b, t, n, day) {
  const { r, l, d } = b;
  wall(b, -4, 5, 132, 83, t, plum);
  windowBox(b, 38, 41, t, plum);
  windowBox(b, 87, 41, t, plum);
  r(0, 77, 352, 10, t.wall[1]);
  r(0, 77, 352, 2, gilt);
  for (const a of [11, 227]) {
    post(b, a, 18, 82);
  }
  for (let j = 0; j < 2; j++) {
    const y = 23 + j * 30;
    l(11, y, 227, y, ink);
    for (let x = 21; x < 215; x += 25) {
      const h = ((x + n + j) % 5) + 15;
      r(x + 2, y + 2, 19, h, ink, 0.4);
      r(x, y, 18, h, walnut);
      r(x + 1, y + 1, 16, h - 2, day ? ivory : gilt);
      r(x + 8, y - 2, 3, 5, p.timber);
      d(x + 9, y - 2, straw);
      if (day && x % 2 === 1) r(x + 2, y + 5, 12, 1, straw);
    }
  }
  wagon(b, 267, 107, cartsInOrder[n - 1], plum, day);
  stool(b, 57, 118);
  thread(b, 41, 94, plum);
  rolls(b, 60, 106, brick);
  pottery(b, 323, 134, azure);
  fronds(b, 323, 115, pine);
}
function inn(b, t, n, day) {
  const { r } = b;
  wall(b, 133, 0, 224, 92, t, lagoon);
  vault(b, 273, 12, 54, 74, t, indigo);
  for (let x of [174, 225]) windowBox(b, x, 35, t, lagoon);
  for (let j = 0; j < 6; j++) {
    const x = 273 - 4 * j,
      y = 85 + 7 * j,
      w = 54 + 8 * j;
    r(x, y, w, 8, ink);
    r(x + 1, y + 1, w - 2, 6, t.wall[2]);
    r(x + 1, y + 1, w - 2, 3, t.wall[4]);
  }
  r(132, 0, 220, 8, walnut);
  braid(b, 132, 1, 220, lagoon, plum);
  for (let x of [139, 257, 341]) {
    r(x, 6, 1, 37, ink);
    light(b, x, 43, brick);
  }
  // Resting travellers leave their baggage beside the entrance.
  for (const [x, y] of [
    [148, 82],
    [187, 83],
    [203, 82],
  ]) {
    b.oval(x + 13, y + 2, 16, 3, shade, 0.38);
    r(x, y - 11, 25, 13, ink);
    r(x + 1, y - 10, 23, 11, cedar);
    r(x + 1, y - 9, 22, 2, gilt);
    r(x + 1, y - 5, 23, 2, walnut);
    for (const s of [3, 18]) r(x + s, y - 10, 3, 11, walnut);
  }
  pottery(b, 232, 85, brick);
  post(b, 15, 26, 69);
  post(b, 110, 26, 66);
  flysheet(b, 0, 7, 126, 22, 70, brick, lagoon);
  wagon(b, 38, 111, cartsInOrder[n - 1], lagoon, day);
  pottery(b, 246, 119, brick);
  fronds(b, 246, 101, olive);
}
function reading(b, t, n, day) {
  const { r, d } = b;
  // Rounded gallery with a clerestory, and six shelves visible below.
  r(0, 0, 352, 95, t.wall[1]);
  for (let j = 0; j < 8; j++) {
    const x = 18 + 45 * j;
    windowBox(b, x, 4, t, indigo);
  }
  for (let x = 0; x < 352; x++) {
    const j = Math.round(10 * (1 - ((176 - x) / 176) ** 2));
    r(x, 23 + j, 1, 64, walnut);
    r(x, 23 + j, 1, 3, gilt);
    d(x, 29 + j, straw);
  }
  for (let x = 13; x < 348; x += 21) {
    let j = Math.round(10 * (1 - ((176 - x) / 176) ** 2));
    b.gem(x, 31 + j, 3, cedar);
    b.gem(x, 31 + j, 1, straw);
  }
  for (let j = 0; j < 6; j++) {
    let x = 7 + 56 * j;
    bookcase(b, x, 92, 54, 2, covers[j], day && n === 24 ? -1 : j === n - 21 ? 0 : -1);
  }
  for (let x of [37, 175, 316]) {
    r(x, 0, 1, 27, ink);
    light(b, x, 29, plum);
  }
  wagon(b, 272, 128, cartsInOrder[n - 1], indigo, day);
  stool(b, 50, 121);
  letter(b, 35, 103, brick);
  rolls(b, 57, 108, lagoon);
}
const stages = [departure, river, mill, paper, inn, reading];
const poses = [
  [0, 0, 240, 90],
  [46, 0, 280, 90],
  [220, 2, 85, 90],
  [10, 15, 220, 77],
  [236, 0, 114, 129],
  [0, 1, 352, 94],
];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4),
    [x, y, w, h] = poses[k];
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Dima', x: 208, y: 119, row: 37, dir: 'left' },
    ],
    landmarks: [
      {
        name: landings[k],
        kind: 'setting',
        x: x / 16,
        y: y / 16,
        w: w / 16,
        h: h / 16,
        note: 'Cart ' + cartsInOrder[book - 1],
      },
    ],
  };
}
export function scene({ k, book, morning }) {
  const t = morning ? sunlight : twilight,
    v = covers[k];
  const w = workbench({ id: 'bookcart' + k }, 'library');
  w.layer('Dima', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    if (k !== 2) houses(b, k, morning, t);
    paving(b, t, k);
    stages[k](b, t, book, morning);
    textile(b, 102, 94, 150, 45, v, ochre);
    for (let [x, u] of [
      [129, v],
      [194, plum],
    ]) {
      roll(b, x, 114, u, 28);
      roll(b, x + 1, 108, u, 26);
    }
    stool(b, 176, 120);
    letter(b, 165, 103, v);
    rolls(b, 181, 109, v);
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.08);
  });
  return w.extras[0].canvas;
}
