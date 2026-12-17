// Each vignette covers twenty minutes. A clock in the scene advances
// by five minutes after each night. The text gives the same reading.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, braid, fronds, letter, rolls } from '../../art/craft/details.js';
import { post, flysheet, ochre, linen } from '../../art/craft/canvaswork.js';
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
const { lagoon, indigo, plum, mulberry, brick, pine, olive } = threads;
const rugs = [pine, brick, indigo, lagoon, plum, mulberry];
const clocks = [
  [291, 39],
  [170, 33],
  [49, 38],
  [292, 41],
  [178, 35],
  [93, 31],
];
const locationNames = [
  'The mill',
  'The bread ovens',
  'The courtyard school',
  'The crossing',
  'The repair shop',
  'The square',
];
const radial = (x, y, a, len) => [
  x + Math.round(Math.sin((a * Math.PI) / 6) * len),
  y - Math.round(Math.cos((a * Math.PI) / 6) * len),
];
function dial(b, x, y, n, u) {
  const { oval, l, r, d } = b;
  oval(x, y + 2, 22, 22, ink);
  oval(x, y, 21, 21, u[0]);
  oval(x, y, 20, 20, u[3]);
  oval(x, y, 18, 18, walnut);
  oval(x, y, 17, 17, gilt);
  oval(x, y, 16, 16, ivory);
  for (let j = 0; j < 12; j++) {
    const [a, c] = radial(x, y, j, 14);
    if (j % 3 === 0) r(a - 1, c - 1, 3, 3, u[0]);
    else {
      d(a, c, ink);
      d(...radial(x, y, j, 13), ink);
    }
  }
  const [a, c] = radial(x, y, 6 + n / 12, 8);

  const [m, s] = radial(x, y, n % 12, 12);
  l(x, y, m, s, ink);
  l(x - 1, y, m - 1, s, ink);
  oval(m, s, 1, 1, ink);
  l(x, y, a, c, brick[1]);
  l(x + 1, y, a + 1, c, p.red);
  l(x, y + 1, a, c + 1, p.red);
  oval(a, c, 1, 1, p.red);
  oval(x, y, 2, 2, walnut);
  d(x, y, gilt);
}
function paving({ r, d, rand }, t, k) {
  const v = t.wall,
    w = [16, 22, 18, 32, 27, 14][k],
    y0 = 75;
  r(0, y0, 352, 69, v[2]);
  for (let y = y0; y < 144; y += 9)
    for (let x = (y - y0) % 18 === 0 ? 0 : -Math.floor(w / 2); x < 352; x += w) {
      r(x, y, w, 1, v[1]);
      r(x, y, 1, 9, v[1]);
      r(x + 1, y + 1, w - 1, 7, v[3], rand(4) ? 0.38 : 0.26);
      r(x + 1, y + 1, 2 + rand(w - 2), 1, v[4], 0.55);
      d(x + 1 + rand(w - 1), y + 2 + rand(6), v[3]);
    }
  r(0, y0, 352, 8, shade, 0.24);
}
function canal({ r, d, rand }, t, y, h) {
  const v = t.pool;
  r(0, y, 352, h, v[1]);
  r(0, y + 3, 352, h - 4, v[2]);
  for (let j = 0; j < h * 6; j++) {
    const x = rand(352),
      s = y + rand(h - 4) + 2;
    r(x, s, rand(10) + 3, 1, v[rand(4)], 0.6);
    d(x + 3, s, v[4]);
  }
  r(0, y + h - 2, 352, 2, t.brick[1]);
  r(0, y + h - 3, 352, 1, t.brick[4]);
}
function wheel(b, x, y, n, sz) {
  const { oval, l, r, d } = b;
  for (let i = 0; i < 8; i++) {
    const a = i * 1.5 + n * 0.19,
      [j, k] = radial(x, y, a, sz),
      [z, f] = radial(x, y, a + 1.5, sz);
    for (let w = -2; w < 3; w++) {
      l(x + w, y, j + w, k, [ink, walnut, timber, straw, ink][w + 2]);
      l(x, y + w, j, k + w, [ink, walnut, oak, cedar, ink][w + 2]);
      l(j, k + w, z, f + w, [ink, straw, oak, cedar, ink][w + 2]);
      l(j + w, k, z + w, f, [ink, cedar, oak, straw, ink][w + 2]);
    }
    r(j - 4, k - 3, 9, 8, ink);
    r(j - 3, k - 2, 7, 5, timber);
    r(j - 3, k - 2, 7, 1, gilt);
    d(j, k, ivory);
  }
  oval(x, y, 9, 9, ink);
  oval(x, y, 7, 7, cedar);
  oval(x, y, 5, 5, walnut);
  oval(x - 1, y - 1, 3, 3, gilt);
}
function mill(b, t, n) {
  const { r, l } = b;
  wall(b, -8, 14, 117, 67, t, pine);
  wall(b, 256, 7, 70, 75, t, pine);
  for (let y = 4; y < 15; y += 4) {
    r(250, y, 82, 5, ink);
    r(249, y, 83, 3, pine[2]);
    r(249, y, 83, 1, pine[4]);
  }
  canal(b, t, 57, 30);
  r(249, 57, 82, 6, walnut);
  r(249, 57, 82, 2, straw);
  for (const x of [15, 109, 256, 324]) {
    post(b, x, 42, 44, ochre);
    r(x, 85, 5, 1, t.pool[4]);
  }
  r(0, 42, 127, 5, walnut);
  r(0, 42, 127, 1, straw);
  wheel(b, 64, 42, n >= 3 ? n : 0, 34);
  // Mill axle sits on an oak pier built out into the channel.
  r(59, 40, 11, 47, ink);
  r(61, 42, 7, 42, cedar);
  r(61, 42, 2, 42, straw);
  r(54, 36, 21, 12, ink);
  r(55, 37, 19, 9, oak);
  b.oval(64, 41, 5, 5, walnut);
  b.oval(64, 41, 3, 3, gilt);
  r(55, 75, 19, 4, walnut);
  r(56, 75, 17, 1, straw);
  for (let j = 0; j < 6; j++) r(28 + j * 12, 78 + (j % 2), b.rand(11) + 1, 1, t.pool[4]);
  for (const x of [20, 323]) {
    l(x, 41, x + 16, 85, timber);
    l(x, 42, x + 16, 86, straw);
  }
  for (let x = 0; x < 352; x += 24) {
    r(x, 87, 23, 5, t.wall[1]);
    r(x, 87, 23, 3, t.wall[3]);
    r(x, 87, 23, 1, gilt);
  }
  basket(b, 35, 121, true);
  pottery(b, 67, 128, ochre);
  pottery(b, 303, 112, pine);
  fronds(b, 302, 93, olive);
  rolls(b, 264, 117, brick);
}
function oven(b, t, x, n) {
  const { oval, r, l, d } = b;
  r(x - 11, 4, 23, 42, walnut);
  r(x - 9, 4, 18, 42, t.brick[2]);
  r(x - 8, 4, 5, 42, t.brick[3]);
  for (let y = 5; y < 33; y += 5) r(x - 9, y, 18, 1, t.brick[1]);
  oval(x, 60, 46, 38, t.brick[0]);
  oval(x, 60, 44, 36, t.brick[2]);
  oval(x - 3, 57, 40, 31, t.brick[3]);
  r(x - 46, 58, 93, 32, t.brick[0]);
  r(x - 44, 59, 88, 29, t.brick[2]);
  r(x - 43, 59, 82, 19, t.brick[3]);
  for (let j = -3; j <= 3; j++)
    for (let k = 0; k < 3; k++) d(x + j * 8 + b.rand(5), 39 + b.rand(14), t.brick[4]);
  oval(x, 62, 29, 24, gilt);
  oval(x, 62, 26, 22, t.brick[1]);
  oval(x, 64, 23, 21, ink);
  r(x - 23, 63, 47, 14, ink);
  for (let i = -4; i <= 4; i++) {
    const h = 3 + ((i * i + n) % 5);
    l(x + i * 4, 71, x + i * 4 + 2, 71 - h, p.red);
    r(x + i * 4, 74 - h, 3, h, brick[3]);
    d(x + i * 4, 71, gilt);
  }
  glow(b, x, 69, 24);
  for (let j = 0; j < 2; j++) {
    r(x - 41, 75 + j * 5, 82, 5, walnut);
    r(x - 41, 75 + j * 5, 82, 2, straw);
  }
}
function ovens(b, t, n) {
  const { r, oval } = b;
  wall(b, -3, -6, 360, 92, t, brick);
  oven(b, t, 64, n);
  oven(b, t, 287, n);
  for (const x of [117, 224]) {
    r(x, 0, 1, 35, walnut);
    light(b, x, 39, ochre);
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 248 : 13;
    stool(b, x + 34, 108);
    r(x, 87, 79, 12, ink);
    r(x + 1, 88, 77, 8, cedar);
    r(x + 1, 88, 77, 1, gilt);
    for (let j = 0; j < 4; j++) {
      const a = x + 12 + j * 18;
      oval(a, 90, 8, 4, walnut);
      oval(a, 89, 7, 3, straw);
      r(a - 4, 88, 3, 1, ivory);
      r(a, 89, 3, 1, oak);
    }
    basket(b, x + 32, 129, false);
  }
}
function school(b, t, n) {
  const { r, l, d } = b;
  wall(b, -8, 0, 119, 82, t, indigo);
  wall(b, 206, 0, 153, 83, t, lagoon);
  for (const x of [219, 267, 316]) {
    windowBox(b, x + 15, 29, t, indigo);
    r(x, 56, 32, 6, walnut);
    r(x + 1, 56, 29, 2, oak);
    for (let i = 0; i < 3; i++) fronds(b, x + 5 + i * 10, 56, pine);
  }
  for (const x of [103, 201]) post(b, x, 0, 83, indigo);
  braid(b, 0, 0, 352, indigo, linen);
  for (const x of [72, 169]) {
    r(x, 36, 6, 65, walnut);
    r(x, 36, 2, 65, straw);
    l(x + 2, 69, x + 15, 93, walnut);
  }
  r(69, 34, 110, 45, ink);
  r(70, 35, 108, 42, oak);
  r(72, 37, 104, 38, walnut);
  r(74, 39, 100, 34, pine[0]);
  r(76, 41, 96, 30, pine[1]);
  for (let x = 82; x < 164; x += 16) {
    const y = 51,
      a = (x - 82) / 16;
    b.oval(x + 5, y, 6, 6, ivory);
    b.oval(x + 5, y, 5, 5, pine[1]);
    l(x + 5, y, x + 5, y + 3, gilt);
    l(x + 5, y, ...radial(x + 5, y, a, 4), ivory);
    d(x + 5, y, straw);
  }
  for (let i = 0; i < 1 + (n % 4); i++) r(81 + i * 5, 65, 2, 4, straw);
  for (let x = 245; x < 330; x += 46) {
    stool(b, x, 112);
    letter(b, x - 5, 97, indigo);
  }
  textile(b, 8, 100, 76, 35, pine, ochre);
  rolls(b, 20, 122, lagoon);
  letter(b, 42, 119, plum);
}
function crossing(b, t, n) {
  const { r, l, rand, oval } = b;
  canal(b, t, 50, 47);
  for (let g = 0; g < 5; g++) {
    const x = 8 + g * 21;
    oval(x, 48, 23, 20, t.brick[1]);
    oval(x + 1, 43, 20, 18, t.brick[2]);
    oval(x - 2, 41, 14, 13, t.brick[3]);
    oval(x - 3, 40, 12, 10, t.brick[2]);
    fronds(b, x, 27, olive);
  }
  for (const x of [34, 61, 67, 83]) {
    const w = rand(9) + 5;
    r(x, 39, w, 31, t.pool[2]);
    r(x, 40, w - 1, 29, t.pool[3]);
    for (let j = 0; j < 6; j++) r(x + rand(w), 42 + rand(20), 1, rand(7), t.pool[4]);
    oval(x + w / 2, 70, 10, 3, t.pool[4]);
  }
  for (let j = 0; j < 10; j++) {
    const x = 165 - j * 3,
      y = 46 + j * 5;
    r(x, y, 63 + 6 * j, 6, ink);
    r(x + 1, y, 61 + 6 * j, 4, cedar);
    r(x + 2, y, 60 + 6 * j, 1, straw);
  }
  for (const direction of [-1, 1]) {
    const a = 196 + direction * 32,
      z = 196 + direction * 59;
    for (let i = 0; i < 4; i++) post(b, a + i * 9 * direction, 27 + i * 16, 24, ochre);
    for (let j = 0; j < 4; j++) l(a, 28 + j, z, 76 + j, [ink, oak, straw, walnut][j]);
  }
  post(b, 292, 12, 86, lagoon);
  for (const x of [16, 65, 311]) {
    pottery(b, x, 124, lagoon);
    fronds(b, x, 105, olive);
  }
  if (n < 16) {
    r(143, 59, 106, 7, ink);
    r(143, 60, 105, 5, brick[2]);
    for (let x = 149; x < 240; x += 10) l(x, 60, x + 4, 64, gilt);
  }
}
function workshop(b, t, n) {
  const { r, l, oval, gem } = b;
  wall(b, -9, -7, 369, 93, t, plum);
  windowBox(b, 38, 29, t, plum);
  windowBox(b, 311, 29, t, plum);
  for (const x of [115, 242]) {
    r(x - 21, 6, 42, 74, ink);
    r(x - 19, 8, 38, 68, walnut);
    r(x - 16, 10, 32, 62, timber);
    braid(b, x - 20, 13, 40, plum, ochre);
    for (let j = 0; j < 3; j++) {
      const q = x - 12 + j * 11;
      r(q, 25, 1, 19 + ((j + n) % 3) * 5, gilt);
      gem(q, 43 + ((j + n) % 3) * 5, 3, straw);
    }
    r(x - 15, 65, 31, 3, straw);
    r(x - 15, 68, 31, 2, cedar);
  }
  l(178, 51, 174 + (n % 4) * 3, 70, walnut);
  oval(174 + (n % 4) * 3, 70, 6, 6, walnut);
  oval(174 + (n % 4) * 3, 70, 4, 4, gilt);
  for (const x of [18, 259]) {
    for (const j of [4, 57]) {
      r(x + j, 95, 6, 27, walnut);
      r(x + j + 1, 99, 2, 22, cedar);
    }
    r(x, 87, 68, 13, ink);
    r(x + 1, 88, 66, 9, oak);
    r(x + 2, 88, 64, 2, gilt);
    for (let q = 0; q < 3; q++) {
      const z = x + 12 + q * 21;
      for (let i = 0; i < 8; i++) gem(...radial(z, 90, i * 1.5, 6), 2, walnut);
      oval(z, 90, 6, 6, straw);
      oval(z, 90, 4, 4, walnut);
      oval(z, 90, 2, 2, gilt);
    }
  }
  for (const x of [14, 284]) {
    r(x, 66, 56, 4, walnut);
    r(x, 66, 56, 1, straw);
    for (let i = 0; i < 4; i++) {
      const z = x + 4 + i * 13;
      r(z, 60, 10, 6, ink);
      r(z + 1, 61, 8, 4, [plum, indigo, pine, brick][i][2]);
      r(z + 1, 61, 8, 1, gilt);
      b.d(z + 5, 63, ivory);
    }
  }
  basket(b, 74, 132, true);
  rolls(b, 267, 121, pine);
}
function square(b, t, n) {
  const { r, oval, l, gem } = b;
  wall(b, 63, 2, 61, 83, t, mulberry);
  for (const x of [59, 67, 113, 121]) post(b, x, 0, 87, mulberry);
  braid(b, 52, 1, 81, mulberry, ochre);
  for (const x of [225, 319]) post(b, x, 21, 74, brick);
  flysheet(b, 209, 4, 131, 38, 58, brick, linen);
  for (const x of [16, 208, 322]) {
    pottery(b, x, 90, brick);
    fronds(b, x, 71, pine);
  }
  for (const x of [255, 304]) {
    oval(x, 110, 25, 4, ink, 0.42);
    r(x - 19, 83, 38, 27, ink);
    r(x - 17, 85, 34, 22, timber);
    for (let j = 0; j < 3; j++) {
      r(x - 17, 85 + j * 8, 34, 6, oak);
      r(x - 17, 85 + j * 8, 34, 1, gilt);
    }
    for (let j = 0; j < 4; j++) gem(x - 13 + j * 9, 82, 4, olive[(j % 2) + 2]);
    l(x - 17, 85, x + 16, 105, walnut);
  }
  basket(b, 286, 127, false);
  basket(b, 34, 123, true);
  basket(b, 65, 118, false);
  r(155, 8, 3, 78, walnut);
  r(155, 8, 1, 76, gilt);
  for (let x = 0; x < 36; x++) {
    const h = (n < 24 ? 42 : 10) + Math.round(2 * Math.sin(x / 6));
    r(158 + x, h, 1, 20, brick[1]);
    r(158 + x, h + 1, 1, 16, brick[x % 10 === 0 ? 2 : 3]);
    r(158 + x, h + 3, 1, 2, gilt);
  }
}
const stages = [mill, ovens, school, crossing, workshop, square];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4),
    n = book - 1 + Number(morning),
    [x, y] = clocks[k];
  const time = 6 + Math.floor(n / 12) + ':' + String((n % 12) * 5).padStart(2, '0');
  return {
    book,
    morning,
    k,
    n,
    time,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Khadija', x: 208, y: 119, row: 10, dir: 'left' },
    ],
    landmarks: [
      {
        name: locationNames[k],
        x: (x - 23) / 16,
        y: (y - 23) / 16,
        w: 46 / 16,
        h: 47 / 16,
        kind: 'clock',
        note: 'Local clock · ' + time,
      },
    ],
  };
}
export function scene({ k, n, morning }) {
  const t = morning ? sunlight : twilight,
    u = rugs[k];
  const w = workbench({ id: 'hours' + k }, 'oasis');
  w.layer('Village clocks', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    houses(b, k, morning, t);
    paving(b, t, k);
    stages[k](b, t, n);
    dial(b, ...clocks[k], n, u);
    textile(b, 97, 91, 158, 48, u, ochre);
    for (const [x, v] of [
      [128, u],
      [194, plum],
    ]) {
      roll(b, x, 113, v, 29);
      roll(b, x + 1, 107, v, 27);
    }
    stool(b, 176, 121);
    letter(b, 164, 107, u);
    light(b, 185, 102, ochre);
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.07);
  });
  return w.extras[0].canvas;
}
// Reuse the local clock at native size on the pupil’s paper. A static image
// per tick avoids a frame loop in the storybook and supports reduced motion.
const paperImages = new Map();
export function paper(tick) {
  if (typeof document === 'undefined') return null;
  if (!paperImages.has(tick)) {
    const w = workbench({ id: 'paper-clock' }, 'oasis');
    w.layer('Paper clock', 0, 0, 48, 48, 0, (b) => dial(b, 24, 23, tick, pine));
    paperImages.set(tick, w.extras[0].canvas.toDataURL());
  }
  return paperImages.get(tick);
}
