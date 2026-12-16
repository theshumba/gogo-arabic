// Six resting places. A shelter beside the crossing, a muddy wash after the storm,
// a coffee tent, the rug still on its loom, a sandstone echo and an empty hearth.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, textile, fronds, thread, letter, rolls } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen, hemp } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, twilight, sunlight, stool } = sitting;
const { ink, shade, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { plum, brick, lagoon, indigo, pine, mulberry } = threads;
const dawn = {
  ...sunlight,
  sand: ['#74373b', '#ac503c', '#d67546', '#efa95f', '#ffe095'],
  stone: ['#572633', '#86353b', '#b2523f', '#e48747', '#ffbf68'],
};
const evening = {
  ...twilight,
  sand: ['#392034', '#613049', '#874151', '#ac5853', '#e18357'],
  stone: ['#261937', '#432341', '#692951', '#a64654', '#e57360'],
};

function dunes(b, k, morning, t) {
  const { r, d, rand, l, oval } = b,
    v = t.sand;
  sky(b, [1, 0, 0, 1, 4, 5][k], morning, t);
  for (let x = 0; x < 352; x++) {
    const edge = Math.round(69 + 4 * Math.sin(0.066 * x + k) + 7 * Math.sin(0.019 * x + k));
    r(x, edge, 1, 144 - edge, v[2]);
    r(x, edge, 1, 2, v[3]);
    if (x % 6) d(x, edge, v[4]);
    const slope = Math.round(88 + 7 * Math.sin(0.029 * x + k));
    r(x, slope, 1, 144 - slope, v[3]);
    d(x, slope, v[4]);
  }
  for (let i = 0; i < 220; i++) {
    const x = rand(352),
      y = 68 + rand(75),
      c = i % 3 === 0 ? v[4] : v[0];
    r(x, y, 2 + rand(8), 1, c, 0.4);
    if (i % 3 === 0) d(x - 2, y, c, 0.6);
  }
  // Windward pebbles cluster at the east side of the tent ropes.
  for (const x of [7, 19, 27, 317, 328, 341]) {
    const y = 90 + rand(25);
    oval(x, y, 5, 1, v[0], 0.65);
    l(x - 4, y, x - 1, y - 3, v[4]);
    r(x - 1, y - 3, 6, 3, v[1]);
    r(x + 1, y - 3, 3, 1, v[2]);
  }
}
function small(b, x, y, t) {
  const { r, l, d } = b;
  for (let i = -20; i <= 19; i++) {
    const h = Math.round(13 - (8 * Math.abs(i)) / 20);
    r(x + i, y - h, 1, h, t[Math.abs(i) < 4 ? 0 : 1]);
    r(x + i, y - h, 1, 4, t[(i + 20) % 7 < 2 ? 3 : 2]);
    d(x + i, y - h, i > 0 ? t[1] : t[4]);
  }
  l(x, y - 13, x - 25, y, walnut);
  l(x, y - 13, x + 25, y, walnut);
  r(x - 1, y - 16, 2, 3, t[0]);
  r(x, y - 16, 6, 2, t[3]);
}
function chest(b, x, y, t) {
  const { r, d, gem } = b;
  r(x, y, 28, 19, ink);
  r(x + 1, y + 1, 26, 16, cedar);
  for (let i = 0; i < 4; i++) {
    r(x + 1, y + 4 + i * 4, 26, 1, walnut);
    r(x + 1, y + 1 + i * 4, 26, 1, oak);
  }
  for (const dx of [3, 21]) {
    r(x + dx, y + 1, 4, 16, t[0]);
    r(x + dx + 1, y + 1, 2, 16, t[2]);
    d(x + dx + 1, y + 3, gilt);
    d(x + dx + 1, y + 15, gilt);
  }
  gem(x + 14, y + 8, 4, ink);
  gem(x + 14, y + 8, 3, gilt);
  gem(x + 14, y + 8, 1, cedar);
}
function tent(b, x, y, t, u = hemp) {
  const { r, l, oval, d } = b;
  oval(x + 56, y + 70, 64, 6, shade, 0.48);
  r(x + 10, y + 27, 89, 41, ink);
  r(x + 32, y + 29, 41, 39, shade);
  for (const i of [9, 72]) {
    r(x + i, y + 28, 23, 40, t[0]);
    r(x + i + 2, y + 29, 17, 37, t[1]);
    for (const j of [2, 6, 15]) r(x + i + j, y + 29, 2, 37, t[j === 6 ? 3 : 2]);
    braid(b, x + i, y + 54, 24, u, t);
  }
  for (const i of [9, 98]) {
    const end = i === 9 ? -6 : 114;
    l(x + i, y + 31, x + end, y + 68, ink);
    l(x + i + 1, y + 31, x + end + 1, y + 68, gilt);
    r(x + end - 2, y + 64, 4, 8, walnut);
    r(x + end - 1, y + 64, 2, 3, oak);
    post(b, x + i, y + 28, 43, u);
  }
  flysheet(b, x, y, 106, 29, 51, t, u, 1);
  braid(b, x + 1, y + 33, 104, t, brick);
  textile(b, x + 27, y + 62, 49, 19, u, brick);
  light(b, x + 66, y + 48, brick);
  r(x + 66, y + 40, 1, 3, walnut);
  for (let i = 0; i < 7; i++) d(x + 31 + i * 6, y + 78, gilt);
}
function outriders(b, t) {
  const { r, l } = b;
  small(b, 134, 67, indigo);
  small(b, 258, 62, mulberry);
  tent(b, 16, 9, brick);
  const x = 280;
  for (const y of [62, 83]) {
    r(x - 28, y, 116, 6, ink);
    r(x - 27, y + 1, 116, 3, cedar);
    r(x - 27, y + 1, 115, 1, oak);
  }
  for (const i of [253, 296, 337]) post(b, i, 50, 53, ochre);
  textile(b, 262, 59, 30, 40, lagoon, brick);
  textile(b, 302, 59, 28, 22, plum, linen);
  for (let j = 0; j < 7; j++) r(305 + j * 4, 80, 2, 5, straw);
  post(b, 244, 8, 86, linen);
  for (let i = 0; i < 46; i++) {
    const h = Math.floor(18 - i * 0.27),
      y = 13 + Math.round(3 * Math.sin(i * 0.15));
    r(244 + i, y, 1, h, brick[i % 10 === 0 ? 4 : 2]);
    r(244 + i, y, 1, 2, straw);
    r(244 + i, y + h - 2, 1, 2, brick[0]);
    if (i % 9 === 4) r(244 + i, y + 4, 1, 3, ivory);
  }
  l(244, 31, 277, 51, hemp[2]);
  l(244, 30, 277, 50, hemp[4]);
  chest(b, 27, 104, lagoon);
  roll(b, 24, 100, brick, 34);
  roll(b, 24, 92, indigo, 34);
  fronds(b, 311, 121, t.palm);
}
function flood(b, t, morning) {
  const { r, l, oval, rand, d } = b,
    v = t.pool;
  const cloud = morning ? [indigo[3], p.mist, ivory] : [indigo[0], indigo[1], plum[2]];
  for (const [x, y, w] of [
    [44, 9, 94],
    [315, 18, 74],
    [86, 21, 42],
    [244, 7, 30],
  ]) {
    for (let j = 0; j < 9; j++)
      oval(x + rand(w * 2) - w, y + rand(7), 15 + rand(12), 4 + rand(6), cloud[j % 2], 0.99);
    r(x - w, y + 10, w * 2, 2, cloud[0]);
    r(x - w + 12, y + 12, w * 2 - 19, 1, cloud[2]);
  }
  if (!morning)
    for (let i = 0; i < 70; i++) {
      const x = rand(352),
        y = 9 + rand(65);
      l(x, y, x - 2, y + 4, p.mist, 0.52);
    }
  small(b, 80, 55, brick);
  for (let i = 0; i < 45; i++) {
    const y = i + 62,
      cx = 189 + Math.floor(Math.sin(0.09 * i + 0.4) * 31) - 4 * i,
      w = 27 + i * 4;
    r(cx - w, y, 2 * w, 1, v[1]);
    r(cx - w + 3, y, 2 * w - 6, 1, v[i % 4 === 0 ? 2 : 1]);
    d(cx + w - 2, y, v[4]);
    r(cx + w, y, 4, 1, t.sand[0]);
    for (let k = 0; k < 8; k++)
      r(cx + rand(2 * w) - w, y, 2 + rand(9), 1, v[k % 4 === 0 ? 3 : 0], 0.67);
  }
  for (const x of [26, 51, 84]) {
    const y = 72 + Math.floor(x * 0.33);
    oval(x, y, 18, 3, v[0]);
    oval(x - 2, y - 4, 15, 5, t.stone[1]);
    oval(x - 4, y - 6, 12, 3, t.stone[3]);
    r(x - 11, y - 8, 8, 1, t.stone[4]);
    for (const off of [6, 9]) r(x - 9, y + off, 15, 1, v[3], 0.75);
  }
  for (const x of [13, 21, 35, 56, 69]) {
    post(b, x, 31 + (x % 10), 36 + Math.round(x * 0.18), hemp);
    l(x - 8, 44, x + 10, 52, cedar);
    l(x - 8, 45, x + 10, 53, oak);
  }
  for (const [x, y, w] of [
    [52, 124, 44],
    [233, 84, 28],
    [304, 115, 38],
  ]) {
    oval(x, y, w, 5, t.sand[1]);
    oval(x, y - 1, w - 2, 4, v[2]);
    for (let i = 0; i < 6; i++) r(x + rand(w * 2 - 10) - w + 6, y - 2 + rand(4), 7, 1, v[4], 0.74);
  }
  tent(b, 250, 15, indigo, pine);
  l(119, 24, 260, 24, ink);
  post(b, 119, 11, 88, ochre);
  // Garments hung up to dry on the high bank.
  for (const [x, cloth, len] of [
    [129, brick, 36],
    [162, linen, 20],
    [225, lagoon, 30],
  ]) {
    r(x, 22, 23, len, cloth[0]);
    r(x + 1, 23, 20, len - 2, cloth[2]);
    r(x + 4, 23, 2, len - 2, cloth[3]);
    r(x + 17, 23, 3, len - 2, cloth[1]);
    braid(b, x, 16 + len, 22, cloth, linen);
    for (const dx of [3, 17]) r(x + dx, 21, 3, 5, oak);
  }
}
function pot(b, x, y, t) {
  const { r, oval, l, gem } = b;
  oval(x, y, 9, 2, shade, 0.63);
  oval(x + 6, y - 9, 4, 5, t[0]);
  oval(x + 6, y - 9, 2, 3, walnut);
  oval(x, y - 6, 7, 6, t[0]);
  oval(x, y - 6, 6, 5, t[2]);
  oval(x - 2, y - 7, 2, 3, t[3]);
  r(x - 4, y - 15, 9, 9, t[0]);
  r(x - 3, y - 14, 7, 8, t[2]);
  r(x - 3, y - 14, 2, 7, t[3]);
  for (let i = 0; i < 4; i++)
    l(x - 4, y - 4 - i, x - 12, y - 15 - i, t[i === 3 ? 4 : i === 0 ? 0 : 2]);
  r(x - 5, y - 16, 11, 3, t[0]);
  r(x - 4, y - 15, 8, 1, t[4]);
  gem(x, y - 18, 2, t[3]);
}
function cup(b, x, y) {
  b.r(x - 3, y - 5, 7, 5, ink);
  b.r(x - 2, y - 4, 5, 3, ivory);
  b.r(x - 1, y - 4, 3, 1, timber);
}
function host(b) {
  const { r, l, d } = b;
  for (let x = 0; x < 352; x++) {
    const u = Math.abs(x - 176),
      height = 15 + Math.round(u * 0.11);
    r(x, 0, 1, height, ink);
    r(x, 0, 1, height - 4, brick[x % 23 < 18 ? 1 : 0]);
    if (u > 49) {
      const t = (u + 1) % 18;
      r(x, height - 1, 1, 80 - height, mulberry[t === 0 ? 3 : t < 5 ? 0 : t < 12 ? 1 : 2]);
      d(x, 79, straw);
    }
  }
  for (const x of [0, 222]) {
    braid(b, x, 62, 130, mulberry, ochre);
    braid(b, x, 71, 130, indigo, linen);
  }
  r(0, 78, 352, 66, walnut);
  for (let i = 0; i < 4; i++) textile(b, 4 + i * 87, 79, 84, 69, i % 2 ? brick : plum, hemp);
  for (const x of [114, 236]) {
    post(b, x, 3, 93, hemp);
    r(x - 7, 5, 14, 43, brick[0]);
    for (let i = 0; i < 4; i++) {
      r(x - 6 + 3 * i, 7, 2, 38, brick[(i % 2) + 1]);
      r(x - 4 + i * 2, 44, 2, 10, straw);
    }
    braid(b, x - 10, 39, 20, lagoon, brick);
  }
  for (let x = 0; x < 350; x += 7) {
    const y = 11 + Math.floor(Math.abs(176 - x) * 0.11);
    r(x, y, 7, 6, brick[0]);
    r(x, y + 1, 7, 4, brick[2]);
    d(x + 3, y + 2, gilt);
    r(x, y + 7, 2, 5, straw);
  }
  for (const x of [37, 168, 304]) {
    const y = x === 168 ? 34 : 49;
    l(x, 4, x, y, ink);
    light(b, x, y, brick);
  }
  for (const x of [23, 278]) {
    r(x, 92, 57, 11, ink);
    r(x + 1, 93, 55, 6, oak);
    r(x + 1, 100, 55, 2, cedar);
    r(x, 103, 5, 8, walnut);
    r(x + 52, 103, 5, 8, walnut);
  }
  pot(b, 43, 96, ochre);
  cup(b, 60, 97);
  cup(b, 70, 97);
  pot(b, 310, 96, linen);
  pot(b, 289, 96, ochre);
  cup(b, 324, 97);
  for (let i = 0; i < 3; i++) roll(b, 7, 123 + i * 7, [plum, pine, brick][i], 59);
}
function loom(b) {
  const { r, l, gem, d } = b;
  r(0, 0, 126, 87, pine[0]);
  r(0, 0, 121, 82, indigo[1]);
  for (let i = 0; i < 4; i++) r(7 + i * 28, 0, 4, 81, indigo[0]);
  for (const x of [12, 110, 239, 330]) post(b, x, 7, 101, ochre);
  for (const [x, w, h] of [
    [10, 102, 67],
    [238, 94, 50],
  ]) {
    r(x, 13, w, 8, ink);
    r(x + 1, 14, w - 2, 5, cedar);
    r(x + 1, 14, w - 2, 2, straw);
    for (let i = 9; i < w - 5; i += 3) {
      l(x + i, 15, x + i, 97, i % 9 === 0 ? brick[2] : ivory);
      if (i % 9 === 0) r(x + i, 97, 2, 3, straw);
    }
    const top = 96 - h,
      u = x === 10 ? lagoon : mulberry,
      v = x === 10 ? brick : linen;
    textile(b, x + 7, top, w - 14, h, u, v);
    for (let i = 0; i < 3; i++) {
      const cx = x + 25 + 23 * i;
      for (let j = 0; j < 3; j++) gem(cx, top + 14 + 15 * j, 6, u[1]);
      for (let j = 0; j < 3; j++) gem(cx, top + 14 + 15 * j, 4, v[3]);
      for (let j = 0; j < 3; j++) gem(cx, top + 14 + 15 * j, 2, u[0]);
    }
    for (let i = 0; i < w - 16; i += 4)
      r(x + 7 + i, top - 3 - (i % 3) * 2, 3, 6 + (i % 3) * 2, u[i % 8 === 0 ? 2 : 3]);
    braid(b, x + 6, 88, w - 12, v, u);
    r(x - 1, 97, w + 3, 6, ink);
    r(x, 98, w + 1, 4, cedar);
    r(x, 98, w + 1, 1, oak);
  }
  l(110, 13, 239, 13, walnut);
  for (let i = 0; i < 7; i++) {
    const x = 121 + i * 18,
      u = [indigo, mulberry, linen, lagoon, brick, plum, pine][i],
      len = 14 + ((i * 7) % 24);
    r(x - 4, 13, 10, len, u[0]);
    r(x - 3, 14, 8, len - 2, u[2]);
    r(x - 1, 14, 2, len - 2, u[3]);
    r(x - 4, 19, 10, 3, walnut);
    r(x - 3, 20, 8, 1, straw);
    d(x, 15, u[4]);
  }
  for (let i = 0; i < 4; i++) roll(b, 21, 108 + i * 7, [brick, plum, lagoon, linen][i], 54);
  chest(b, 267, 114, indigo);
  for (let i = 0; i < 3; i++) thread(b, 267 + i * 10, 109, [pine, plum, brick][i]);
}
function valley(b, t) {
  const { r, l, rand, d, oval } = b,
    s = t.stone;
  for (let z = 1; z <= 3; z++) {
    for (const side of [0, 1]) {
      const end = [0, 109, 81, 52][z] + side * 20;
      for (let i = 0; i < end; i++) {
        const x = side ? 351 - i : i;
        const y = Math.floor(
          15 +
            12 * z +
            7 * Math.sin(i * 0.11) +
            12 * Math.sin(i * 0.034) +
            8 * Math.floor(i / 28) -
            6 * z * z
        );
        const h = 53 + z * 14 - y + Math.floor(Math.sin(0.16 * i + z) * 5);
        const band = Math.floor(
          (Math.sin(0.04 * i + 0.83 * z) + Math.sin(0.31 * i + 0.28 * side)) * 0.85
        );
        r(x, y, 1, h, s[4 - z]);
        if (band === 1) r(x, y, 1, h, s[3 - z], 0.5);
        if (band === -1) r(x, y, 1, h, s[5 - z], 0.36);
        for (let j = 4; j < h; j += 10 + z)
          r(x, y + j + Math.floor(3 * Math.sin(0.056 * i)), 1, 2, s[3 - z], 0.76);
        if (i % 13 < 3) r(x, y, 1, h - 3, s[3 - z], 0.32);
        if (i % 11 === 1 || i % 11 === 2) r(x, y + 2, 1, Math.floor(h * 0.17), s[4], 0.45);
        r(x, y + h - 3, 1, 3, s[0]);
        if (i > end - 4) r(x, y, 1, h, s[0], 0.77);
        r(x, y, 1, 3, s[4]);
        if (rand(7) === 0) d(x, y + rand(h), s[4]);
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const x = Math.round(135 + 40 * Math.sin(i * 0.29)),
      y = 67 + i * 2;
    r(x - i, y, 5 + i * 2, 2, s[0]);
    r(x - i, y, 5 + i * 2, 1, s[4]);
  }
  for (let i = 0; i < 4; i++) {
    const x = 75 + (i % 2) * 3,
      y = 90 - i * 8;
    oval(x, y + 3, 21 - i * 4, 5, s[0]);
    oval(x, y, 20 - i * 4, 5, s[2]);
    oval(x - 3, y - 3, 16 - i * 4, 3, s[4]);
  }
  post(b, 201, 23, 53, hemp);
  for (const [y, x, u] of [
    [30, 184, brick],
    [40, 196, lagoon],
  ]) {
    r(x, y, 30, 8, ink);
    r(x + 1, y + 1, 28, 6, u[2]);
    r(x + 2, y + 1, 24, 1, u[4]);
    l(x + 4, y + 5, x + 12, y + 5, ivory);
  }
  chest(b, 263, 96, brick);
  rolls(b, 271, 97, brick);
  light(b, 288, 93, indigo);
  for (let i = 0; i < 36; i++) {
    const x = i % 2 ? rand(51) : 352 - rand(57),
      y = 95 + rand(19),
      a = 3 + rand(8);
    oval(x, y + 2, a, 2, s[0]);
    oval(x, y, a - 1, 3, s[2]);
    r(x - a + 3, y - 2, a - 1, 1, s[4]);
  }
  fronds(b, 34, 104, t.palm);
  fronds(b, 242, 95, t.palm);
}
function hearth(b, t, morning) {
  const { r, oval, l, d, rand } = b;
  if (!morning) {
    for (let j = 0; j < 120; j++) {
      const x = rand(350),
        y = rand(40);
      d(x, y, ivory, 0.6);
    }
    small(b, 58, 67, plum);
    small(b, 124, 66, pine);
    small(b, 287, 70, indigo);
  } else {
    for (let i = 0; i < 6; i++) {
      r(15 + i * 52, 75, 21, 1, t.sand[0]);
      r(38 + i * 52, 77, 3, 2, t.sand[0]);
    }
  }
  for (let i = 0; i < 17; i++) {
    const x = 176 + Math.round(56 * Math.cos(i * 0.37)),
      y = 74 + Math.round(8 * Math.sin(i * 0.37));
    oval(x, y, 7, 3, t.stone[0]);
    oval(x - 1, y - 1, 6, 3, t.stone[2]);
    oval(x - 2, y - 2, 4, 1, t.stone[4]);
  }
  oval(176, 72, 49, 8, ink);
  oval(176, 71, 43, 6, morning ? walnut : brick[2]);
  for (const dir of [-1, 1])
    for (let j = 0; j < 6; j++)
      l(155, 69 + j + dir * 4, 196, 68 + j - dir * 5, j < 2 ? timber : shade);
  if (!morning) {
    glow(b, 176, 64, 33);
    for (let k = 0; k < 13; k++) {
      const x = 158 + k * 3,
        h = 8 + rand(13) + (k > 4 && k < 9 ? 11 : 0);
      for (let j = 0; j < h; j++) {
        const w = Math.floor(5 - (j / h) * 4),
          dx = Math.round(3 * Math.sin((k + j) * 0.29));
        r(x - w + dx, 67 - j, w * 2, 1, j < h * 0.29 ? ivory : j < h * 0.66 ? gilt : brick[3]);
      }
    }
    for (let i = 0; i < 13; i++) r(164 + rand(26), 27 + rand(27), 1, 2, gilt);
  } else {
    for (let i = 0; i < 41; i++)
      r(150 + rand(48), 68 + rand(7), 3, 1, i % 2 ? cedar : p.mist, 0.49);
  }
  for (const x of [32, 276]) {
    chest(b, x, 102, x === 32 ? lagoon : brick);
    roll(b, x - 2, 98, brick, 35);
    if (!morning) light(b, x + 16, 92, plum);
  }
}
const frames = [outriders, flood, host, loom, valley, hearth];
const places = [0, 0, 1, 2, 2, 2, 0, 4, 4, 5, 0, 3, 1, 5, 2, 4, 4, 5, 3, 0, 1, 2, 3, 5];
const tellers = [
  138, 144, 139, 137, 142, 156, 145, 162, 161, 158, 147, 152, 158, 159, 142, 163, 163, 171, 150,
  139, 166, 147, 168, 165,
];
const listeners = [
  null,
  145,
  151,
  142,
  170,
  157,
  144,
  169,
  159,
  156,
  146,
  150,
  156,
  null,
  137,
  162,
  161,
  5,
  153,
  138,
  null,
  142,
  167,
  171,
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
    v = [brick, indigo, mulberry, pine, plum, lagoon][k],
    u = k === 1 || k === 3 ? mulberry : indigo;
  const w = workbench({ id: 'camp-evening' + n }, 'camp');
  w.layer('Camp after the watch', 0, 0, 352, 144, 0, (b) => {
    dunes(b, k, morning, t);
    frames[k](b, t, morning);
    textile(b, 103, 90, 145, 48, v, u);
    for (const x of [129, 195]) {
      roll(b, x, 112, u, 27);
      roll(b, x + 1, 106, v === brick ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if ([1, 14, 21].includes(n)) letter(b, 168, 98, v);
    else if (k === 3) thread(b, 172, 100, lagoon);
    else if (k === 2 || k === 5) {
      cup(b, 165, 107);
      cup(b, 184, 107);
      pot(b, 176, 104, ochre);
    } else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
