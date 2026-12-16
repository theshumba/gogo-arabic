// Snowfields join the seven terraces. A single foreground pixel is the unit of every image.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, textile, thread, letter } from '../../art/craft/details.js';
import { post, linen, ochre } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, twilight, sunlight, stool, pottery, basket } = sitting;
const { ink, shade, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { plum, brick, lagoon, indigo, pine, mulberry } = threads;
const evening = {
  ...twilight,
  sky: ['#0d1b45', '#292957', '#46356f', '#91527f', '#c56d78', '#ee935a', '#ffd77f'],
  ridge: ['#282649', '#3c3560', '#59457c', '#8f6993', '#c69cb0'],
  snow: ['#353357', '#545981', '#8195be', '#b2c7e7', '#ffe8de'],
  stone: ['#231930', '#422539', '#6b3951', '#955a63', '#cc8180'],
};
const dawn = {
  ...sunlight,
  sky: ['#256eb7', '#4d99cd', '#82c3dc', '#afe2e7', '#c6eef0', '#ffead5', '#fffbe0'],
  ridge: ['#33496e', '#546694', '#7088b2', '#97acca', '#b3cee3'],
  snow: ['#454667', '#637aa2', '#a0bfd9', '#d9e7ef', '#f4faff'],
  stone: ['#372437', '#67404a', '#956052', '#c48368', '#e9ac77'],
};
function ridge(b, x, y, w, h, t, z) {
  const { r, rand, d } = b,
    v = t.ridge,
    s = t.snow;
  for (let i = -w; i <= w; i++) {
    const slope = Math.abs(i / w),
      dy = Math.round(slope * h + 3 * Math.sin(i * 0.3) + 2 * Math.sin(i * 0.7 + 1) + rand(2));
    const xx = x + i,
      top = y + dy;
    if (top >= 80) continue;
    const edge = i < 0 ? 1 : 0;
    const cut = Math.floor(((i + w) % 16) / 8);
    const stripe = Math.floor(Math.sin(i * 0.22 + z) * 2);
    const col = Math.max(0, Math.min(4, z + edge + cut - 1));
    r(xx, top, 1, 81 - top, v[col]);
    const cap = Math.floor(h * 0.57 - dy + 6 * Math.sin(i * 0.39) + 3 * Math.sin(i * 0.7));
    if (cap > 0) {
      r(xx, top, 1, Math.min(80 - top, cap), s[Math.min(4, z + edge + 1)]);
      r(xx, top, 1, 1 + rand(3), s[4]);
    }
    for (let j = 2; j < 75 - top; j += Math.max(4, rand(14))) {
      if (j < cap + 1) d(xx, top + j, s[Math.max(0, z)], 0.49);
      else r(xx, top + j, 1, 2 + rand(3), v[Math.max(0, col - 1)], 0.54);
    }
    if (top + cap < 79 && stripe === 0) d(xx, top + cap + 2, s[3]);
  }
}
function fir(b, x, y, h, t) {
  const { r, d, rand } = b,
    v = t.palm,
    s = t.snow;
  r(x - 2, y - h, 4, h, walnut);
  for (let j = 0; j < h * 0.72; j++) {
    const w = 1 + Math.floor(j * 0.16) + Math.floor((j % 8) / 2),
      yy = y - h + j;
    r(x - w, yy, 2 * w + 1, 1, v[0]);
    r(x - w + 1, yy, w - 1, 1, v[2]);
    if (j % 9 < 2) {
      r(x - w, yy, 2 * w, 1, s[3]);
      r(x - w, yy, w, 1, s[4]);
    } else if (rand(4)) d(x + rand(w), yy, v[2]);
  }
}
function base(b, k, morning, t) {
  const { r, d, rand } = b,
    s = t.snow;
  sky(b, [0, 1, 3, 4, 5, 4][k], morning, t);
  for (const [x, y, w, h, z] of [
    [102, 11, 65, 48, 3],
    [227, 32, 93, 43, 3],
    [281, 6, 87, 56, 2],
    [40, 13, 63, 47, 2],
    [325, 28, 87, 46, 1],
    [-10, 28, 102, 47, 1],
    [125, 47, 74, 30, 1],
  ])
    ridge(b, x + k * 2 - (morning ? 1 : 0), y, w, h, t, z);
  for (let i = 0; i < 22; i++) {
    const x = rand(354);
    fir(b, x, 72 + rand(6), 14 + rand(17), t);
  }
  r(0, 77, 352, 67, s[3]);
  for (let x = 0; x < 352; x++) {
    const y = 77 + Math.round(4 * Math.sin(0.071 * x + k));
    r(x, y, 1, 9, s[2]);
    r(x, y, 1, 2, s[4]);
    if (x % 4) d(x, y + 2, s[3]);
  }
  for (let i = 0; i < 200; i++) r(rand(351), 80 + rand(63), rand(10) + 1, 1, s[i % 2 ? 2 : 4]);
}
function blocks(b, x, y, w, h, t, snow = true) {
  const { r, d, rand } = b,
    v = t.stone,
    s = t.snow;
  r(x, y, w, h, v[0]);
  for (let yy = y + 1; yy < y + h - 2; yy += 7) {
    for (let xx = x + 1; xx < x + w - 2; ) {
      const len = Math.min(x + w - 1 - xx, 9 + rand(12));
      r(xx, yy, len - 1, 6, v[1 + rand(2)]);
      r(xx, yy, len - 2, 1, v[3]);
      d(xx + rand(Math.max(1, len - 2)), yy + 2, v[3]);
      xx += len;
    }
  }
  if (snow) {
    r(x - 1, y - 4, w + 2, 5, s[0]);
    r(x - 1, y - 5, w + 2, 4, s[3]);
    r(x, y - 5, w, 2, s[4]);
    for (let i = 0; i < w; i += 3)
      if (!rand(3)) {
        const h = 3 + rand(9);
        r(x + i, y, 2, h, s[2]);
        r(x + i, y, 1, h - 1, s[4]);
      }
  }
}
function entry(b, x, y, w, t, v) {
  const { r, d, l, oval } = b;
  blocks(b, x, y, w, 46, t);
  r(x + 7, y - 20, 10, 22, ink);
  r(x + 8, y - 19, 8, 18, t.stone[3]);
  r(x + 5, y - 20, 14, 3, t.snow[4]);
  for (let i = 0; i < 3; i++)
    oval(x + 11 + 4 * i, y - 25 - 5 * i, 3 + 2 * i, 2 + i, t.snow[4], 0.45);
  for (let i = -5; i < w + 5; i++) {
    const h = Math.floor(21 - (Math.abs(i - w / 2) * 39) / (w + 10));
    r(x + i, y - h, 1, h + 6, ink);
    r(x + i, y - h, 1, h + 3, v[i % 6 === 0 ? 0 : 2]);
    r(x + i, y - h, 1, h * 0.39 + 3, t.snow[3]);
    d(x + i, y - h, t.snow[4]);
  }
  braid(b, x - 3, y + 1, w + 6, v, brick);
  const cx = x + Math.floor(w / 2);
  r(cx - 11, y + 14, 22, 32, ink);
  r(cx - 9, y + 16, 18, 28, v[1]);
  r(cx - 7, y + 17, 4, 25, v[2]);
  r(cx - 9, y + 30, 17, 3, walnut);
  d(cx + 6, y + 29, gilt);
  for (const dx of [x + 8, x + w - 19]) {
    r(dx, y + 17, 12, 17, ink);
    r(dx + 2, y + 19, 8, 12, straw);
    r(dx + 5, y + 19, 2, 12, walnut);
    r(dx + 1, y + 23, 10, 2, walnut);
    r(dx - 2, y + 33, 16, 3, t.snow[3]);
    r(dx - 2, y + 33, 16, 1, t.snow[4]);
    glow(b, dx + 6, y + 24, 15);
  }
  l(cx - 15, y + 45, cx + 14, y + 45, t.snow[0]);
}
function roof(b, t) {
  const { r, d } = b;
  entry(b, 1, 38, 66, t, brick);
  entry(b, 71, 43, 58, t, indigo);
  entry(b, 268, 30, 70, t, pine);
  for (let i = 0; i < 8; i++) {
    const x = 226 + i * 5,
      y = 85 - i * 3;
    r(x, y, 16, 6, t.stone[1]);
    r(x, y, 14, 2, t.snow[3]);
  }
  blocks(b, 0, 91, 350, 16, t);
  for (const x of [11, 50, 90, 129, 220, 259, 299, 338]) {
    post(b, x, 67, 34, ochre);
    light(b, x, 65, brick);
  }
  blocks(b, 0, 107, 352, 42, t, false);
  for (let i = 0; i < 48; i++) d((i * 7) % 350, 108 + (i % 26), t.snow[2]);
}
function floorboards(b, t) {
  const { r, d, rand } = b;
  r(0, 87, 352, 62, walnut);
  for (let y = 88; y < 144; y += 8)
    for (let x = y % 16 === 0 ? -50 : 0; x < 352; x += 89) {
      r(x, y, 88, 7, cedar);
      r(x, y, 87, 1, oak);
      r(x + 1, y + 1, 85, 5, t.stone[1], 0.24);
      for (let i = 0; i < 4; i++) r(x + 3 + rand(51), y + 1 + rand(6), rand(19), 1, timber, 0.58);
      d(x + 3, y + 3, walnut);
      d(x + 84, y + 3, walnut);
    }
}
function hearth(b, t) {
  const { r, oval, d } = b;
  floorboards(b, t);
  blocks(b, -1, 0, 129, 86, t, false);
  blocks(b, 227, 0, 125, 86, t, false);
  r(0, 0, 352, 13, timber);
  r(0, 10, 352, 3, ink);
  braid(b, 0, 3, 352, brick, linen);
  for (const x of [124, 230]) post(b, x, 2, 91, brick);
  r(134, 12, 80, 4, walnut);
  r(134, 15, 83, 2, cedar);
  for (const y of [36, 60, 82]) r(126, y, 103, 3, walnut);
  for (const x of [151, 178, 206]) r(x, 11, 3, 74, walnut);
  r(125, 80, 104, 6, ink);
  r(128, 80, 98, 2, oak);
  blocks(b, 28, 1, 63, 46, t, false);
  blocks(b, 15, 35, 88, 55, t, false);
  r(27, 48, 63, 40, ink);
  oval(58, 51, 30, 12, ink);
  r(28, 52, 61, 36, shade);
  r(11, 31, 96, 6, walnut);
  r(11, 31, 96, 3, oak);
  for (const x of [41, 57, 73]) {
    oval(x, 78, 11, 6, brick[2]);
    oval(x - 1, 75, 7, 6, brick[3]);
    oval(x - 2, 73, 4, 6, gilt);
    glow(b, x, 72, 26);
  }
  for (let i = 0; i < 5; i++) {
    r(33 + 9 * i, 78 + i, 19, 4, walnut);
    d(34 + i * 10, 79 + i, oak);
  }
  r(51, 41, 2, 19, cedar);
  r(63, 41, 2, 19, cedar);
  oval(57, 63, 18, 11, ink);
  oval(56, 62, 15, 8, lagoon[1]);
  r(40, 52, 35, 3, ink);
  r(44, 52, 27, 1, p.mist);
  for (const x of [45, 55, 67]) {
    r(x, 40, 1, 9, t.snow[4], 0.7);
    r(x + 2, 35, 1, 5, t.snow[3]);
  }
  for (const y of [34, 60]) {
    r(245, y, 94, 5, walnut);
    r(245, y, 94, 2, oak);
    for (const x of [252, 272, 292, 312, 330]) {
      oval(x, y - 6, 7, 5, ink);
      oval(x - 1, y - 6, 6, 4, ivory);
      r(x - 6, y - 13, 12, 4, lagoon[1]);
      r(x - 5, y - 13, 10, 1, straw);
    }
  }
  r(259, 89, 75, 16, walnut);
  r(264, 105, 6, 17, ink);
  r(321, 105, 6, 17, ink);
  r(261, 88, 71, 11, oak);
  r(261, 98, 71, 3, cedar);
  for (const x of [277, 298, 317]) {
    oval(x, 92, 10, 5, ink);
    oval(x, 91, 9, 4, gilt);
    oval(x, 90, 7, 3, brick[2]);
  }
}

function boots(b, x, y, v) {
  const { r, d } = b;
  for (const dx of [x, x + 10]) {
    r(dx, y - 16, 9, 17, ink);
    r(dx + 1, y - 15, 7, 12, v[2]);
    r(dx + 1, y - 14, 4, 10, v[1]);
    r(dx, y - 17, 9, 3, ivory);
    r(dx - 3, y - 5, 12, 6, ink);
    r(dx - 2, y - 4, 10, 3, v[1]);
    for (let i = 0; i < 3; i++) d(dx + 2, y - 7 - i * 2, straw);
  }
}
function lodge(b, t) {
  const { r } = b;
  floorboards(b, t);
  blocks(b, -2, -4, 85, 91, t, false);
  blocks(b, 254, -4, 105, 91, t, false);
  textile(b, 9, 9, 63, 60, plum, brick);
  textile(b, 266, 14, 72, 42, indigo, pine);
  for (const x of [82, 116, 222, 255]) post(b, x, 0, 88, pine);
  for (const y of [56, 72]) r(82, y, 175, 5, walnut);
  for (let x = 84; x < 254; x += 15) r(x, 60, 4, 20, timber);
  for (const x of [74, 125, 214, 248]) {
    r(x + 5, 0, 1, 27, walnut);
    light(b, x + 5, 26, lagoon);
  }
  r(0, 0, 352, 8, ink);
  braid(b, 0, 1, 352, pine, ochre);
  for (const x of [17, 260]) {
    r(x, 83, 73, 18, ink);
    r(x + 4, 88, 6, 24, walnut);
    r(x + 63, 88, 6, 24, walnut);
    r(x, 83, 73, 12, oak);
    r(x + 1, 95, 71, 4, timber);
    braid(b, x, 89, 73, brick, linen);
    roll(b, x + 21, 74, lagoon, 40);
    roll(b, x + 19, 78, mulberry, 43);
  }
  boots(b, 35, 119, brick);
  boots(b, 294, 118, pine);
}
function station(b, t, morning) {
  const { r, oval, d, l, rand } = b;
  blocks(b, -2, 99, 359, 52, t, false);
  blocks(b, 14, 31, 81, 57, t);
  post(b, 14, 22, 67, brick);
  post(b, 94, 22, 67, brick);
  r(25, 37, 61, 43, ink);
  r(26, 39, 59, 38, indigo[0]);
  for (let x = 27; x < 86; x += 9) r(x, 42, 1, 32, t.snow[3], 0.4);
  for (let y = 40; y < 78; y += 7) r(26, y, 59, 1, t.snow[3], 0.4);
  let last = 55;
  for (let x = 27; x < 84; x += 6) {
    const y = 40 + rand(31);
    l(x, last, x + 6, y, straw);
    d(x, y, ivory);
    last = y;
  }
  post(b, 110, 0, 101, pine);
  for (let i = 0; i < 36; i++) {
    const y = 8 + Math.round(Math.sin(i * 0.18 + morning) * 3) + Math.floor(i * 0.11);
    r(111 + i, y, 1, 19 - Math.floor(i * 0.31), i % 11 < 4 ? ivory : brick[2]);
    d(111 + i, y, ochre[3]);
  }
  blocks(b, 242, 69, 102, 27, t);
  for (const x of [250, 280, 310]) {
    r(x - 1, 42, 19, 30, ink);
    r(x, 43, 17, 27, lagoon[1]);
    r(x + 1, 44, 4, 25, t.snow[3]);
    for (let i = 0; i < 4; i++) r(x + 12, 47 + 6 * i, 5, 2, gilt);
    oval(x + 8, 42, 12, 4, ink);
    oval(x + 8, 41, 10, 3, t.snow[3]);
    oval(x + 8, 41, 8, 2, lagoon[2]);
    r(x + 1, 51 + rand(9), 15, 4, lagoon[3]);
  }
  fir(b, 340, 76, 62, t);
  const n = morning ? 12 : 36;
  for (let i = 0; i < n; i++) r(rand(352), rand(80), 2, 2, ivory);
}

function bridge(b, t) {
  const { r, d, rand, l } = b;
  for (let x = 0; x < 352; x++) {
    const z = Math.ceil(Math.abs(x - 176) * 0.26) + rand(5);
    const y = 96 - z + Math.round(3 * Math.sin(0.3 * x));
    r(x, y, 1, 144 - y, t.ridge[0]);
    r(x, y + 1, 1, 4, t.snow[3]);
    d(x, y, t.snow[4]);
    r(x, y + 7, 1, 35, t.ridge[x % 9 < 4 ? 1 : 2], 0.43);
  }
  for (const x of [0, 284]) blocks(b, x, 85, 68, 59, t);
  for (let x = 26; x < 335; x += 12) {
    r(x, 89, 11, 55, ink);
    r(x + 1, 90, 9, 54, cedar);
    r(x + 1, 91, 2, 52, oak);
    r(x + 3, 90 + rand(5), 8, 4, t.snow[3]);
    d(x + 5, 136, walnut);
  }
  for (const y of [87, 139]) {
    let last = 0;
    for (let x = 32; x < 334; x += 48) {
      const yp = y < 100 ? y - 20 : y - 12;
      if (last) {
        for (let i = 0; i < 48; i++) {
          const v = yp + Math.round(Math.sin((Math.PI * i) / 48) * 7);
          r(last + i, v, 1, 4, ink);
          r(last + i, v, 1, 2, straw);
        }
      }
      post(b, x, yp - 9, 37, pine);
      last = x;
    }
  }
  for (const x of [32, 320]) {
    light(b, x, 56, brick);
    r(x - 6, 45, 12, 3, t.snow[4]);
    for (let i = 0; i < 7; i++) {
      const y = 80 - i * 5,
        w = 17 - i * 2,
        xx = x + (x < 100 ? -19 : 19) - w / 2;
      r(xx, y, w, 5, t.stone[1]);
      r(xx, y, w, 2, t.stone[3]);
      r(xx, y, 2, 4, t.snow[2]);
    }
  }
  l(0, 143, 351, 143, ink);
}
function chimes(b, t) {
  const { r, d, l, oval } = b;
  entry(b, 239, 37, 89, t, mulberry);
  floorboards(b, t);
  for (const x of [30, 95]) {
    blocks(b, x - 9, 68, 20, 32, t);
    post(b, x, 16, 74, ochre);
  }
  for (const [x, y] of [
    [28, 19],
    [28, 24],
  ])
    r(x, y, 68, 5, y === 19 ? oak : walnut);
  for (let x = 0; x < 85; x++) {
    const h = 20 - Math.floor(Math.abs(42 - x) * 0.4);
    r(21 + x, 19 - h, 1, h, brick[x % 7 < 3 ? 1 : 2]);
    r(21 + x, 18 - h, 1, 5, t.snow[3]);
    d(21 + x, 18 - h, t.snow[4]);
  }
  l(30, 25, 42, 44, timber);
  l(95, 25, 83, 44, timber);
  r(56, 25, 12, 16, ink);
  r(59, 26, 6, 13, ochre[2]);
  oval(62, 42, 15, 9, ink);
  for (let i = 0; i < 15; i++) {
    const w = 14 + Math.floor(i * i * 0.027);
    r(62 - w, 41 + i, w * 2, 1, ink);
    r(64 - w, 41 + i, w * 2 - 4, 1, cedar);
    r(64 - w, 41 + i, 7, 1, oak);
    r(65 - w, 41 + i, 2, 1, gilt);
  }
  r(39, 55, 46, 5, ink);
  r(40, 55, 44, 3, gilt);
  oval(62, 60, 5, 4, ink);
  oval(62, 59, 4, 3, oak);
  l(65, 62, 77, 85, straw);
  l(64, 62, 76, 85, straw);
  r(73, 85, 8, 6, brick[2]);
  for (const x of [17, 269]) {
    basket(b, x + 18, 122, brick);
    pottery(b, x + 64, 117, lagoon);
  }
}
const frames = [roof, hearth, lodge, station, bridge, chimes];
const places = [0, 1, 2, 0, 3, 5, 4, 0, 2, 5, 1, 4, 5, 1, 0, 4, 2, 1, 4, 2, 3, 5, 1, 0];
const tellers = [
  177, 189, 210, 191, 196, 182, 180, 191, 178, 192, 187, 203, 199, 189, 200, 205, 174, 188, 206,
  179, 195, 210, 186, 208,
];
const listeners = [
  179,
  187,
  200,
  174,
  192,
  176,
  206,
  188,
  175,
  197,
  189,
  179,
  201,
  191,
  185,
  209,
  199,
  186,
  207,
  178,
  null,
  198,
  190,
  null,
];
export function composition(book, morning, row = 0) {
  const i = book - 1,
    who = (morning ? listeners : tellers)[i];
  const seats = [{ role: 'Traveller', x: 143, y: 119, row, dir: 'right' }];
  if (who != null)
    seats.push({ role: morning ? 'Listener' : 'Teller', x: 208, y: 119, row: who, dir: 'left' });
  return { book, morning, k: places[i], seats };
}
export function scene(info) {
  const { k, morning, book: n } = info;
  const t = morning ? dawn : evening,
    v = [brick, lagoon, pine, plum, mulberry, brick][k],
    u = k === 3 || k === 5 ? pine : indigo;
  const w = workbench({ id: 'mountain-evening' + n }, 'mountain');
  w.layer('Seven terraces', 0, 0, 352, 144, 0, (b) => {
    base(b, k, morning, t);
    frames[k](b, t, morning);
    textile(b, 103, 90, 145, 48, v, u);
    for (const x of [129, 195]) {
      roll(b, x, 112, u, 27);
      roll(b, x + 1, 106, v === brick ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if ([5, 21, 24].includes(n)) letter(b, 168, 98, v);
    else if (k === 4) thread(b, 172, 100, lagoon);
    else if (k === 1) pottery(b, 176, 106, brick);
    else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
