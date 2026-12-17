// A constant tide line lets the player read a change of hour across the water.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, textile, thread, letter } from '../../art/craft/details.js';
import { post, linen, ochre, flags } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, twilight, sunlight, stool, pottery, basket } = sitting;
const { ink, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { plum, brick, lagoon, indigo, pine, mulberry, azure } = threads;
const evening = {
  ...twilight,
  sky: ['#171438', '#28245e', '#433378', '#734678', '#bd626c', '#f69966', '#ffc669'],
  dunes: ['#432553', '#393067', '#1d3852'],
  sea: ['#132647', '#174466', '#207792', '#489eaa', '#aecace'],
  sand: ['#332340', '#5e3b5a', '#936065', '#c27e6b', '#efa873'],
};
const dawn = {
  ...sunlight,
  sky: ['#1477af', '#2fa3d2', '#6dc6db', '#a1dcd6', '#bcedd8', '#ffe1ab', '#ffecad'],
  dunes: ['#538296', '#507197', '#26527a'],
  sea: ['#19527a', '#267da6', '#27abb7', '#65c9be', '#e3f8de'],
  sand: ['#6b3841', '#b9654a', '#e59969', '#ffcd87', '#fff0a9'],
};
// The longer tellings at these same fathoms share the horizon and the boats.
export { sea, evening, dawn, wind, dhow, coil, crate, cliff, beam, inside, sailcloth };

function sea(b, k, t, morning) {
  const { r, d, rand } = b,
    a = t.sea;
  const n = [0, 5, 3, 4, 1, 2][k];
  sky(b, n, morning, t);
  const sun = [215, 168, 195, 154, 195, 105][k];
  r(0, 49, 352, 52, a[0]);
  r(0, 49, 352, 1, a[3]);
  for (let i = 0; i < 720; i++) {
    const x = rand(352),
      y = 50 + rand(51),
      w = rand(12) + 1;
    r(x, y, w, 1 + rand(2), a[rand(4)], 0.66);
    d(x, y + 1, a[rand(3)]);
  }
  for (let i = 0; i < 160; i++) {
    const x = sun - 18 + rand(32),
      y = 50 + rand(42);
    r(x, y, 1 + rand(8), 1, rand(4) ? straw : t.sky[5], 0.5);
  }
  for (let i = 0; i < 3; i++)
    for (let x = 0; x < 352; x++) {
      const y = 60 + Math.floor(2 * Math.sin(x * 0.08 + k + i) + Math.sin(0.3 * x + i)) + i * 12;
      if ((x + 9 * i) % 47 < 26) continue;
      r(x, y, 2, 1, a[i + 2], 0.6);
    }
}
function wind(b, x, y, w, v) {
  const { r, d } = b;
  for (let i = 0; i < w; i++) {
    const h = Math.max(1, 10 - Math.floor((7 * i) / w)),
      yy = y + Math.round(2 * Math.sin(i * 0.22) + i * 0.13);
    r(x + i, yy, 1, h, v[i % 11 < 6 ? 2 : 3]);
    d(x + i, yy, v[4]);
  }
}
function dhow(b, x, y, w, t, v) {
  const { r, l, d, rand, oval } = b,
    s = w / 100;
  const length = Math.floor(w * 0.66),
    mx = x + Math.floor(0.46 * w),
    h = Math.floor(0.14 * w);
  oval(mx, y, Math.floor(w * 0.43), Math.max(2, h * 0.36), t.sea[0], 0.72);
  for (let i = 0; i < 20; i++) r(x + rand(w), y + 1 + rand(6), 1 + rand(7), 1, t.sea[4], 0.54);
  for (let i = 0; i < w; i++) {
    const xx = x + i,
      f = i / w,
      rise = Math.floor(20 * s * Math.pow(Math.abs(f - 0.45) * 2, 3));
    const bottom = i < 0.1 * w || i > 0.92 * w ? rise : 0;
    const yy = y - h - rise;
    r(xx, yy, 1, h + rise - bottom, ink);
    r(xx, yy + 1, 1, h - 2, walnut);
    r(xx, yy + 4 * s, 1, 4 * s, v[2]);
    r(xx, yy, 1, 2 * s, gilt);
    if (i % 7 === 0) d(xx, yy + 6, straw);
  }
  const yy = y - h - length;
  r(mx - 1, yy, 3, length, ink);
  r(mx, yy, 1, length, oak);
  l(x + 4, y - h - 5, mx, yy + 3, timber);
  l(mx, yy + 3, x + w - 9, y - h - 9, timber);
  wind(b, mx, yy, Math.floor(23 * s), brick);
  for (let i = 0; i < length - 12; i++) {
    const xx = x + Math.round(0.25 * w) + i;
    const j = i / (length - 12);
    const top = yy + 4 + Math.floor(j * length * 0.58);
    const low = yy + 7 + Math.floor((length - 12) * Math.min(1, j * 3.8)) - Math.floor(6 * j);
    const col = i % 11 < 8 ? 3 : 2;
    r(xx, top, 1, low - top, linen[col]);
    d(xx, top, timber);
    if (j > 0.23) r(xx, low - 5, 1, 3, v[2]);
  }
  l(
    x + Math.round(0.23 * w),
    yy + 2,
    x + Math.round(0.75 * w),
    yy + Math.round(0.5 * length),
    walnut
  );
  if (w > 70) {
    r(x + 9, y - h - 11, 19, 11, walnut);
    r(x + 7, y - h - 14, 24, 4, v[3]);
    r(x + 11, y - h - 8, 5, 5, straw);
    r(x + 19, y - h - 8, 5, 5, straw);
    light(b, x + 19, y - h - 18, lagoon);
  }
}
function deck(b, t) {
  const { r, d, rand } = b;
  r(0, 92, 352, 52, ink);
  for (let x = -2; x < 352; x += 13) {
    r(x, 94, 12, 51, timber);
    r(x, 94, 11, 47, cedar);
    r(x, 94, 1, 46, oak);
    for (let i = 0; i < 7; i++)
      r(x + rand(10), 95 + rand(43), 1, 1 + rand(6), rand(2) ? timber : oak, 0.61);
    for (const y of [96, 137]) {
      d(x + 3, y, ink);
      d(x + 9, y, ink);
    }
  }
  r(0, 142, 352, 2, t.sand[0]);
}
function coil(b, x, y, w) {
  for (let i = 0; i < 4; i++) {
    b.oval(x, y - i * 2, w, 5, walnut);
    b.oval(x, y - 1 - i * 2, w - 1, 4, oak);
    b.oval(x, y - 2 - i * 2, w - 2, 3, gilt);
    b.oval(x, y - 2 - i * 2, w - 4, 2, timber);
  }
  b.oval(x, y - 8, w - 5, 2, ink);
}
function crate(b, x, y, w, v) {
  const { r, l, d } = b;
  r(x, y, w, w, ink);
  r(x + 1, y + 1, w - 2, w - 2, timber);
  for (let j = 0; j < w - 2; j += 5) r(x + 1, y + 1 + j, w - 2, 3, cedar);
  for (const a of [x + 2, x + w - 6]) r(a, y + 1, 4, w - 2, v[1]);
  for (const a of [y + 2, y + w - 6]) r(x + 2, a, w - 4, 3, v[2]);
  for (let i = 0; i < 4; i++) l(x + 4, y + 2 + i, x + w - 5, y + w - 7 + i, i === 0 ? straw : oak);
  for (let i = 3; i < w - 3; i += 4) d(x + i, y + 3, ink);
}
function moor(b, t, morning) {
  const { r, l } = b;
  dhow(b, morning ? 174 : 52, 80, 96, t, lagoon);
  dhow(b, morning ? 75 : 231, 61, 57, t, brick);
  deck(b, t);
  for (const x of [17, 322]) {
    post(b, x, 0, 127, brick);
    for (let i = 0; i < 3; i++) {
      r(x - 4, 83 + 3 * i, 9, 3, walnut);
      r(x - 4, 83 + 3 * i, 8, 2, straw);
    }
    l(x, 22, x + (x === 17 ? 60 : -60), 95, ink);
    l(x, 25, x + (x === 17 ? 60 : -60), 95, oak);
  }
  for (const x of [85, 263]) {
    post(b, x, 67, 37, pine);
    light(b, x, 61, brick);
  }
  flags(b, 17, -1, 305, 9, brick, lagoon);
  crate(b, 30, 95, 31, azure);
  crate(b, 55, 107, 22, brick);
  coil(b, 299, 116, 20);
  coil(b, 282, 127, 13);
}
function cliff(b, x, y, w, h, t) {
  const { r, d, rand } = b,
    v = t.sand;
  for (let i = 0; i < w; i++) {
    const xx = x + i;
    const yy = y + Math.floor(h * Math.pow(Math.abs((2 * i) / w - 1), 1.8)) + rand(3);
    const n = y + h - yy;
    if (n < 1) continue;
    r(xx, yy, 1, n, v[i % 13 < 9 ? 1 : 0]);
    r(xx, yy, 1, Math.max(1, n / 3), v[2]);
    d(xx, yy, v[4]);
    if (i % 5 === 0) r(xx, yy + 4, 1, rand(Math.max(1, n - 4)), v[0], 0.64);
  }
  r(x, y + h, w, 2, t.sea[3]);
}
function beacon(b, t, morning) {
  const { r, l, d, oval, rand } = b;
  cliff(b, 189, 54, 94, 19, t);
  cliff(b, -24, 60, 157, 25, t);
  const x = 54;
  for (let j = 0; j < 45; j++) {
    const w = 10 + Math.floor(j * 0.15),
      v = j % 23 > 11 ? brick : linen;
    r(x - w, 18 + j, 2 * w + 1, 1, v[0]);
    r(x - w + 2, 18 + j, w * 2 - 4, 1, v[2]);
    r(x - w + 2, 18 + j, w, 1, v[3]);
    if (j % 13 < 5) r(x + 2, j + 18, 3, 1, ink);
  }
  r(49, 48, 10, 15, ink);
  r(50, 49, 8, 13, lagoon[2]);
  d(56, 55, straw);
  r(41, 5, 26, 16, walnut);
  r(43, 7, 22, 11, morning ? lagoon[3] : pine[3]);
  r(48, 8, 13, 7, pine[4]);
  for (let x = 42; x < 68; x += 8) r(x, 6, 2, 13, ink);
  r(36, 18, 36, 4, ink);
  r(36, 18, 36, 2, oak);
  for (let i = 0; i < 7; i++) r(37 + 5 * i, 13, 1, 7, walnut);
  r(36, 13, 36, 1, timber);
  oval(54, 5, 15, 5, brick[1]);
  r(38, 5, 32, 3, ink);
  if (!morning) {
    for (let i = 0; i < 110; i++) r(56 + i, 10 - i * 0.1, 1, 5 + i * 0.24, pine[4], 0.24);
    for (let j = 0; j < 22; j++) r(53 + rand(12), 85 + rand(9), 6, 1, p.frost, 0.6);
    glow(b, 53, 13, 35);
  }
  dhow(b, 266, 76, 67, t, pine);
  deck(b, t);
  r(0, 84, 352, 4, timber);
  for (let x = 0; x < 352; x += 23) post(b, x, 74, 23, pine);
  l(0, 78, 351, 78, straw);
  r(0, 79, 352, 2, walnut);
  r(0, 85, 352, 1, oak);
  coil(b, 38, 129, 17);
  for (let x = 270; x < 324; x += 17) pottery(b, x, 119, lagoon);
}

function beam(b, x, y, w, t) {
  b.r(x, y, w, 7, walnut);
  b.r(x, y + 1, w, 2, oak);
  b.r(x, y + 4, w, 2, timber);
  for (let j = x + 2; j < x + w; j += 9) b.d(j, y + 3, t[3]);
}
function inside(b, t) {
  const { r, d } = b;
  for (const x of [0, 228]) {
    r(x, 0, 124, 95, t.wall[1]);
    for (let y = 3; y < 91; y += 9) {
      for (let dx = 0; dx < 123; dx++) {
        r(x + dx, y, 1, 7, t.wall[dx % 21 === 0 ? 1 : 2]);
        if (dx % 12 === 2) d(x + dx, y + 1, t.wall[3]);
      }
    }
  }
  for (const x of [119, 232]) post(b, x, 0, 95, pine);
  beam(b, 0, 0, 352, lagoon);
  braid(b, 0, 7, 352, azure, linen);
  for (const x of [140, 207]) {
    r(x, 10, 1, 13, walnut);
    light(b, x, 27, lagoon);
  }
  r(122, 66, 108, 3, timber);
  for (let x = 125; x < 228; x += 10) r(x, 68, 4, 25, walnut);
  beam(b, 121, 85, 108, pine);
}
function loaf(b, x, y) {
  const { oval, l } = b;
  oval(x, y, 10, 6, ink);
  oval(x, y - 1, 9, 5, oak);
  oval(x - 1, y - 2, 8, 4, gilt);
  for (const i of [-5, 0, 5]) {
    l(x + i + 1, y - 5, x + i - 1, y, cedar);
    l(x + i + 2, y - 5, x + i, y, ivory);
  }
}
function bake(b, t) {
  const { r, d, oval } = b;
  dhow(b, 145, 66, 58, t, plum);
  inside(b, t);
  r(0, 92, 352, 53, t.sand[2]);
  for (let y = 92; y < 144; y += 17)
    for (let x = 0; x < 352; x += 17) {
      r(x, y, 16, 16, t.sand[3]);
      r(x, y, 16, 2, t.sand[4]);
      if ((x + y) % 34 === 7) b.gem(x + 8, y + 8, 4, t.sand[2]);
    }
  for (const y of [34, 54, 74]) {
    beam(b, 246, y, 98, lagoon);
    if (y === 34) {
      for (let x = 257; x < 342; x += 19) pottery(b, x, y, azure);
    } else for (let x = 259; x < 340; x += 24) loaf(b, x, y - 6);
  }
  oval(55, 62, 40, 42, ink);
  oval(55, 62, 38, 40, ivory);
  oval(51, 62, 33, 38, straw);
  r(14, 59, 83, 43, ink);
  r(16, 59, 79, 39, cedar);
  r(16, 63, 79, 7, oak);
  braid(b, 10, 69, 91, lagoon, linen);
  r(12, 78, 86, 6, walnut);
  oval(55, 57, 25, 23, ink);
  r(30, 55, 51, 13, ink);
  for (let x = 38; x < 74; x += 8) {
    oval(x, 58, 6, 7, brick[2]);
    oval(x, 57, 4, 8, brick[3]);
    oval(x - 1, 56, 2, 4, straw);
    d(x, 52, ivory);
  }
  glow(b, 56, 57, 31);
  loaf(b, 48, 65);
  loaf(b, 67, 65);
  basket(b, 43, 125, brick);
  loaf(b, 43, 113);
  for (const x of [255, 316]) post(b, x, 102, 26, ochre);
  r(244, 98, 88, 12, walnut);
  r(245, 95, 86, 10, oak);
  for (const x of [258, 284, 314]) loaf(b, x, 98);
}
function pools(b, t, morning) {
  const { r, d, rand, oval, l } = b,
    v = t.sand;
  const n = morning ? 72 : 89;
  for (let x = 0; x < 352; x++) {
    const y = n + Math.round(4 * Math.sin(x * 0.09) + 4 * Math.sin(x * 0.031) + Math.sin(x * 0.72));
    r(x, y, 1, 144 - y, v[3]);
    r(x, y, 1, 5, v[2]);
    d(x, y, t.sea[4]);
    if (x % 7) r(x, y - 1, 1, 1, t.sea[3]);
  }
  for (let i = 0; i < 270; i++) {
    r(rand(352), n + 9 + rand(59), 1 + rand(5), 1, v[rand(4) + 1]);
  }
  for (const [x, y, a, c] of [
    [30, 112, 28, 11],
    [77, 122, 36, 16],
    [288, 112, 31, 12],
    [327, 127, 35, 13],
  ]) {
    const yy = y + (morning ? 0 : 4),
      w = a - (morning ? 0 : 5);
    oval(x, yy, w, c, v[2]);
    oval(x, yy - 1, w - 2, c - 1, t.sea[1]);
    oval(x, yy, w - 3, c - 3, t.sea[3]);
    for (let q = 0; q < 5; q++) {
      const xx = x + rand(w) - Math.floor(w / 2),
        by = yy + 3 - rand(6);
      oval(xx, by, Math.floor(w * 0.55), 3 + rand(6), t.sea[2]);
      r(xx, by, 5, 1, t.sea[4]);
    }
    for (let j = 0; j < 24; j++)
      r(x + rand(w) - w / 2, yy + rand(10) - 5, rand(w / 3) + 1, 1, t.sea[rand(3) + 2]);
    for (let u = 0; u < 16; u++) {
      const a = x + Math.ceil(w * 0.46) + rand(9),
        z = yy + 4 + rand(4);
      l(a, z, a + rand(6) - 4, z - 4 - rand(8), t.palm[u % 4]);
      d(a, z, straw);
    }
    for (let i = 0; i < 8; i++) {
      const dx = x + rand(w) - w * 0.5,
        dy = yy + c + rand(6) - 1;
      oval(dx, dy, 5, 3, v[1]);
      oval(dx, dy - 1, 4, 2, v[2]);
      r(dx - 2, dy - 2, 4, 1, v[4]);
    }
  }
  // The arch is open at low tide. The top of the pale waterline is visible at dawn.
  const cx = 70;
  for (let i = -68; i < 68; i++) {
    const x = cx + i;
    const y = 12 + Math.floor(0.012 * i * i + Math.sin(i * 0.26) * 3 + rand(3));
    const low = Math.abs(i) < 28 ? Math.floor(65 - Math.sqrt(28 * 28 - i * i)) : 84;
    if (low <= y) continue;
    r(x, y, 1, low - y, v[0]);
    r(x, y, 1, Math.max(1, low - y - 4), v[i % 9 < 5 ? 1 : 2]);
    r(x, y, 1, Math.min(6, low - y), v[3]);
    if (i % 4) d(x, y, v[4]);
    if (low > 75) {
      r(x, 72 + rand(2), 1, 4, linen[3], 0.45);
      r(x, 77 + rand(5), 1, 3 + rand(3), t.palm[rand(4)]);
    }
    if (i % 4 === 0) {
      const dy = rand(low - y);
      r(x, y + dy, 1, 2, v[3]);
    }
  }
  for (let i = 0; i < 12; i++) r(cx - 20 + rand(31), 63 + rand(9), 8, 1, t.sea[4]);
  post(b, 289, 11, 88, brick);
  wind(b, 292, 13, 31, brick);
  for (const x of [276, 301]) l(x, 97, 289, 60, walnut);
  cliff(b, 214, 55, 52, 13, t);
}
function sailcloth(b, x, y, w, h, v) {
  const { r, d, l } = b;
  l(x, y, x + w, y + 6, ink);
  l(x, y + 1, x + w, y + 7, oak);
  for (let i = 0; i < w; i++) {
    const yy = y + Math.floor((i / w) * 7),
      br = Math.floor((h - 8) * Math.sin((i / w) * 1.8) * 0.96);
    if (br < 2) continue;
    r(x + i, yy + 2, 1, br, linen[i % 14 < 12 ? 3 : 2]);
    d(x + i, yy + 1, ink);
    if (br > 7) {
      r(x + i, yy + br - 6, 1, 5, v[i % 8 < 3 ? 2 : 3]);
      d(x + i, yy + br + 1, walnut);
    }
  }
}
function loft(b, t) {
  const { r, d, l } = b;
  deck(b, t);
  for (const x of [4, 113, 237, 346]) post(b, x, -2, 110, azure);
  beam(b, 0, 0, 352, pine);
  flags(b, 112, 4, 125, 4, brick, lagoon);
  sailcloth(b, 3, 7, 110, 77, brick);
  sailcloth(b, 238, 6, 108, 78, pine);
  r(7, 74, 100, 5, walnut);
  r(7, 74, 100, 2, oak);
  for (let x = 12; x < 100; x += 9) {
    l(x, 77, x + 12, 91, p.mist);
    l(x + 13, 77, x, 91, p.mist);
    d(x, 77, gilt);
  }
  for (const x of [254, 315]) post(b, x, 86, 38, ochre);
  beam(b, 243, 92, 81, pine);
  beam(b, 243, 98, 81, pine);
  for (let i = 0; i < 4; i++) thread(b, 251 + i * 17, 83, [plum, brick, azure, pine][i]);
  coil(b, 66, 124, 17);
  for (const x of [37, 90]) {
    r(x - 3, 108, 15, 17, walnut);
    r(x, 98, 9, 26, linen[3]);
    r(x, 102, 9, 4, lagoon[2]);
  }
}
function office(b, t) {
  const { r, l, d } = b;
  dhow(b, 141, 71, 68, t, plum);
  inside(b, t);
  deck(b, t);
  r(11, 13, 93, 78, ink);
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const x = 13 + i * 22,
        y = 15 + j * 19;
      r(x, y, 21, 18, timber);
      r(x + 1, y + 1, 19, 14, cedar);
      r(x + 4, y + 3, 13, 5, ivory);
      r(x + 7, y + 4, 6, 1, oak);
      r(x + 6, y + 6, 8, 1, oak);
      r(x + 7, y + 11, 7, 2, walnut);
      d(x + 9, y + 11, gilt);
    }
  }
  for (const x of [258, 301]) {
    r(x, 14, 34, 65, oak);
    r(x + 1, 15, 32, 63, straw);
    for (let j = 0; j < 10; j++) {
      const y = 20 + j * 5;
      r(x + 6, y, 22 - (j % 4) * 3, 1, cedar);
      d(x + 28, y, brick[2]);
    }
  }
  l(270, 10, 300, 15, walnut);
  thread(b, 281, 13, brick);
  crate(b, 14, 90, 32, pine);
  crate(b, 47, 100, 34, lagoon);
  crate(b, 34, 83, 27, brick);
  crate(b, 267, 90, 38, indigo);
  crate(b, 305, 103, 27, mulberry);
  letter(b, 277, 85, plum);
}
const frames = [moor, beacon, bake, pools, loft, office];
const places = [0, 0, 2, 3, 2, 3, 5, 1, 4, 3, 5, 3, 2, 0, 4, 1, 3, 5, 0, 4, 3, 2, 1, 0];
const tellers = [
  218, 250, 255, 242, 249, 225, 218, 241, 222, 238, 243, 237, 232, 225, 227, 254, 239, 244, 223,
  226, 238, 243, 249, 245,
];
const listeners = [
  221,
  252,
  null,
  234,
  251,
  230,
  28,
  237,
  220,
  219,
  244,
  247,
  235,
  233,
  228,
  241,
  240,
  246,
  255,
  240,
  239,
  255,
  232,
  248,
];
export function composition(book, morning, row = 0, listener) {
  const i = book - 1,
    who =
      morning && book === 9 && listener === 'Shakir'
        ? 256
        : morning && book === 22 && listener !== 'Lubaba'
          ? 243
          : (morning ? listeners : tellers)[i];
  const seats = [{ role: 'Traveller', x: 143, y: 119, row, dir: 'right' }];
  if (who != null)
    seats.push({ role: morning ? 'Listener' : 'Teller', x: 208, y: 119, row: who, dir: 'left' });
  return { book, morning, k: places[i], seats };
}
export function scene(info) {
  const { k, morning, book: n } = info;
  const t = morning ? dawn : evening,
    v = [azure, mulberry, pine, lagoon, brick, plum][k],
    u = k === 1 || k === 3 ? pine : indigo;
  const w = workbench({ id: 'coast-evening' + n }, 'coast');
  w.layer('At the water’s edge', 0, 0, 352, 144, 0, (b) => {
    sea(b, k, t, morning);
    frames[k](b, t, morning);
    textile(b, 103, 90, 145, 48, v, u);
    for (const x of [129, 195]) {
      roll(b, x, 112, u, 27);
      roll(b, x + 1, 106, v === brick ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if ([3, 7, 12, 18].includes(n)) letter(b, 168, 98, v);
    else if (k === 4) thread(b, 172, 100, lagoon);
    else if (k === 2) loaf(b, 176, 104);
    else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
