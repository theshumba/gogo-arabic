// Camp ridges and rest stops. At native scale a post is one palm wide.
// Keep the open floor in front for the two listeners.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, textile, fronds } from '../../art/craft/details.js';
import { flysheet, post, ochre, linen } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
import { lantern } from './folio.js';
const { ink, shade, walnut, timber, cedar, oak, straw, gilt, ivory } = p;
const { brick, plum, indigo, lagoon, olive, azure } = threads;
export const fabrics = [brick, plum, indigo, olive, lagoon, azure];
export function sand(b, t, k, day) {
  const { r, d, rand } = b,
    v = t.wall;
  for (let x = 0; x < 352; x++) {
    const y = 62 + Math.round(8 * Math.sin((x + k * 35) / 47) - 3 * Math.cos(x / 23));
    r(x, y, 1, 89 - y, t.dunes[1]);
    d(x, y, v[4], 0.8);
    const foot = 78 + Math.round(7 * Math.cos(x / 38 + k));
    r(x, foot, 1, 89 - foot, v[3]);
    r(x, foot, 1, 2, v[4], 0.85);
    if (x % 4 < 3) d(x, foot + 2, v[2]);
  }
  for (let j = 0; j < 90; j++) {
    const x = rand(350),
      y = 73 + rand(28);
    r(x, y, 1 + rand(9), 1, rand(2) ? v[0] : v[4], 0.25);
  }
  if (!day) r(0, 67, 352, 77, plum[0], 0.23);
}
export function dunes(b, t, day, k, x1 = -1, x2 = 0) {
  sand(b, t, k, day);
  if (x1 < 0) return;
  for (const [i, x] of [x1, x2].entries()) {
    const y = 93 + i * 4;
    b.oval(x + 7, y + 1, 22, 3, shade, 0.46);
    for (let m = 0; m < 4; m++) fronds(b, x - 16 + m * 9, y - (m % 2) * 4, t.palm);
  }
}
export function camp(b, x, y, v) {
  const { r, l, d, oval } = b;
  oval(x + 2, y + 1, 22, 2, shade, 0.5);
  for (let i = -18; i <= 18; i++) {
    const a = Math.abs(i),
      e = y - 15 + Math.floor(a * 0.42);
    r(x + i, e, 1, y - e, a <= 3 ? ink : v[i < 0 ? 2 : 1]);
    r(x + i, e, 1, 4, a % 6 < 2 ? v[4] : v[2]);
    d(x + i, e, i < 0 ? gilt : v[1]);
  }
  l(x - 19, y - 8, x - 23, y, walnut);
  l(x + 19, y - 8, x + 23, y, walnut);
  r(x, y - 19, 1, 5, ink);
  r(x + 1, y - 19, 6, 2, v[3]);
  r(x - 2, y - 6, 3, 5, oak, 0.6);
}
export function cliff(b, t, x, y, w, h, slope = 0) {
  const { r, d, rand, oval } = b;
  const v = t.brick,
    u = t.wall;
  oval(x + w / 2 + 5, y + 2, w / 2 + 3, 5, ink, 0.39);
  const levels = [0, 0.21, 0.36, 0.41, 0.68, 0.86, 1];
  for (let i = 0; i < w; i++) {
    const lip =
      Math.round(2 * Math.sin((x + i) / 9) + 3 * Math.sin(i / 12) + (slope * i) / w) +
      Math.max(0, 5 - i, i - w + 6);
    const top = y - h + lip;
    const facet = (i + 5) % 31,
      light = facet < 8 ? 1 : facet > 24 ? -1 : 0;
    for (let j = 1; j < levels.length; j++) {
      const p = top + Math.round((y - top) * levels[j - 1]);
      const len = top + Math.round((y - top) * levels[j]) - p;
      r(x + i, p, 1, len, v[Math.max(0, Math.min(4, light + [0, 2, 1, 3, 2, 1, 2][j]))]);
      d(x + i, p, v[0], 0.67);
      if (i % 4) d(x + i, p + 1, u[4], j === 1 ? 0.9 : 0.38);
    }
    if (facet < 2) r(x + i, top + 3, 1, y - top - 3, v[0], 0.47);
    if (i % 3) d(x + i, top, u[4]);
  }
  for (let j = 0; j < w / 3; j++) {
    const a = x + rand(w),
      k = y - 1 - rand(Math.floor(h / 2));
    r(a, k, rand(5) + 1, 1, t.dunes[2], 0.37);
  }
}
export function rock(b, t, x, y, w, h) {
  const { r, oval, d } = b,
    u = t.brick;
  oval(x + 3, y, w + 1, 2, shade, 0.6);
  for (let i = 0; i < h; i++) {
    const e = Math.round(Math.max(0, 2 - i) + ((i * i) / h) * 0.66);
    const a = x - w + e,
      len = (w - e) * 2;
    r(a, y - i, len, 1, u[0]);
    if (!i) continue;
    r(a + 1, y - i, len - 2, 1, u[2]);
    r(a + 1, y - i, Math.floor(len * 0.51), 1, u[3]);
    if (i === h - 1) r(a + 1, y - i, len - 2, 1, u[4]);
    if (i % 4 === 1) d(a + 2, y - i, u[4]);
  }
}
export function palm(b, t, x, y, h, lean = 1) {
  const { r, l, oval, d } = b;
  const at = (j) => x + Math.round(lean * 9 * (j / h) ** 2);
  oval(x + 7, y, 18, 3, shade, 0.4);
  for (let j = 0; j < h; j++) {
    const a = at(j);
    r(a - 4, y - j, 8, 1, ink);
    r(a - 3, y - j, 5, 1, j % 5 === 4 ? walnut : timber);
    r(a - 3, y - j, 2, 1, j % 5 === 4 ? cedar : oak);
  }
  for (const s of [-1, 1])
    for (let k = 0; k <= 3; k++) {
      const w = 14 + k * 8;
      for (let a = 0; a < w; a++) {
        const u = a / w,
          xx = at(h) + s * a,
          yy = y - h + Math.round((10 - k * 5) * u * u + 8 * u - 7 - 11 * Math.sin(u * Math.PI));
        const length = 2 + Math.floor((1 - u) * 3);
        l(xx, yy, xx + s, yy + length + (a % 3 === 0 ? 3 : 1), t.palm[0]);
        r(xx, yy - 1, 1, length, t.palm[k === 1 ? 3 : (k % 3) + 1]);
        if (a % 4) d(xx, yy - 2, t.palm[4]);
      }
    }
  for (const k of [-6, 6]) {
    oval(at(h) + k, y - h + 4, 4, 6, ink);
    oval(at(h) + k, y - h + 3, 3, 5, cedar);
    r(at(h) + k - 2, y - h + 1, 2, 3, gilt);
  }
}
export function flier(b, x, y, w, h, v, u = ochre, mode = 1) {
  const { oval, r, l } = b;
  oval(x + Math.floor(w / 2), y + h, Math.floor(w / 2), 4, shade, 0.4);
  for (let dx of [8, w - 9]) {
    post(b, x + dx, y + 15, h - 13, v);
    const tip = x + dx + (dx === 8 ? -18 : 18);
    l(x + dx, y + 18, tip, y + h, ink);
    l(x + dx + 1, y + 18, tip + 1, y + h, straw);
    r(tip - 1, y + h - 4, 4, 6, walnut);
    r(tip - 1, y + h - 4, 2, 2, oak);
  }
  flysheet(b, x, y, w, 20, Math.floor(w / 2), v, u, mode);
  braid(b, x + 3, y + 24, w - 6, u, v);
}
export function awning(b, x, y, w, h, v, u = ochre, mode = 1) {
  const { r } = b;
  r(x + 8, y + 19, w - 16, h - 19, ink);
  r(x + 13, y + 25, w - 26, h - 25, v[0]);
  for (let a of [x + 10, x + w - 32]) {
    r(a, y + 24, 22, h - 24, v[1]);
    for (let i = 0; i < 3; i++) {
      r(a + i * 7, y + 24, 4, h - 24, v[2]);
      r(a + i * 7, y + 24, 1, h - 24, v[3]);
    }
    braid(b, a, y + h - 14, 22, v, u);
  }
  flier(b, x, y, w, h, v, u, mode);
  textile(b, x + 29, y + h - 6, w - 58, 16, u, v);
  lantern(b, x + Math.round(w / 2), y + 45, u, y + 28);
}
export function lining(b, x, w, v, u = ochre, h = 94) {
  const { r, d } = b;
  r(x, 0, w, h, ink);
  for (let i = 1; i < w - 4; i += 8) {
    r(x + i, 0, 7, h - 1, v[1]);
    r(x + i, 0, 4, h - 1, v[2]);
    r(x + i, 0, 1, h - 2, v[3]);
    for (let j = 4; j < h - 8; j += 10) d(x + i + 5, j, straw, 0.5);
  }
  for (const y of [4, h - 18]) braid(b, x + 2, y, w - 4, u, v);
  r(x + 2, h - 7, w - 4, 3, v[3]);
}
export function peg(b, x, y, v, h = 20) {
  const { r, d } = b;
  r(x - 2, y - h, 6, h, ink);
  r(x - 1, y - h + 1, 4, h - 2, walnut);
  r(x - 1, y - h + 1, 1, h - 1, oak);
  r(x - 3, y - h + 4, 8, 4, v[1]);
  r(x - 3, y - h + 4, 7, 2, v[3]);
  d(x - 3, y - h + 4, gilt);
}
export function caseBox(b, x, y, v, w = 34) {
  const { r, d, gem, oval } = b;
  oval(x + Math.round(w / 2) + 4, y, Math.round(w / 2) + 2, 3, shade, 0.42);
  r(x, y - 19, w, 19, ink);
  r(x + 1, y - 18, w - 2, 16, timber);
  r(x + 1, y - 18, w - 2, 4, oak);
  r(x + 1, y - 13, w - 2, 1, walnut);
  r(x + 2, y - 18, w - 4, 1, straw);
  for (const z of [x + 4, x + w - 9]) {
    r(z, y - 18, 5, 16, v[0]);
    r(z + 1, y - 18, 3, 16, v[2]);
    d(z + 1, y - 16, gilt);
    d(z + 1, y - 5, gilt);
  }
  gem(x + Math.floor(w / 2), y - 12, 4, ink);
  gem(x + Math.floor(w / 2), y - 12, 3, gilt);
  r(x + Math.floor(w / 2), y - 13, 1, 3, walnut);
}
export function tea(b, x, y, v) {
  const { oval, l, r, d } = b;
  oval(x + 2, y, 10, 2, ink, 0.6);
  oval(x + 7, y - 8, 5, 5, ink);
  oval(x + 7, y - 8, 4, 4, oak);
  oval(x + 7, y - 8, 3, 3, v[1]);
  oval(x, y - 7, 7, 8, ink);
  oval(x - 1, y - 7, 5, 7, oak);
  r(x - 4, y - 17, 8, 7, ink);
  r(x - 3, y - 17, 6, 7, gilt);
  oval(x, y - 16, 5, 2, ink);
  oval(x, y - 17, 4, 1, gilt);
  r(x - 1, y - 20, 3, 3, oak);
  for (let i = 0; i < 4; i++) l(x - 4, y - 8 + i, x - 13, y - 17 + i, ink);
  l(x - 4, y - 7, x - 13, y - 16, straw);
  r(x - 6, y - 8, 12, 3, v[1]);
  r(x - 6, y - 8, 12, 1, v[3]);
  d(x - 3, y - 11, ivory);
  d(x - 3, y - 5, ivory);
}
export function cup(b, x, y, v = linen) {
  b.r(x - 3, y - 5, 7, 6, ink);
  b.r(x - 2, y - 4, 5, 4, v[3]);
  b.r(x - 2, y - 4, 1, 4, v[4]);
  b.r(x - 3, y - 5, 6, 1, straw);
}
export function track(b, x, y, endX, endY, j = 0) {
  const { r } = b;
  for (let n = 0; n < 11; n++) {
    const u = n / 11,
      xx = Math.round(x + (endX - x) * u + Math.sin(u * Math.PI) * j),
      yy = Math.round(y + (endY - y) * u);
    r(xx - 2, yy - 1, 4, 2, ink, 0.43);
    r(xx + 2, yy + 1, 4, 1, ink, 0.54);
    r(xx - 2, yy, 3, 1, ivory, 0.46);
  }
}
export function rush(b, t, x, y, n = 3) {
  for (let i = 0; i < n; i++) fronds(b, x + i * 9, y - 3 * (i % 2), t.palm);
}
export function ripples(b, t, y, h, phase = 0, x = 0, w = 352) {
  const { r, rand, d } = b;
  for (let j = 0; j < h; j++) {
    const v = t.pool[j < h / 4 ? 0 : j < h / 2 ? 1 : 2];
    r(x, y + j, w, 1, v);
  }
  r(x, y, w, 1, t.pool[4]);
  for (let i = 0; i < Math.floor((w * h) / 39); i++) {
    const a = x + rand(w),
      z = y + rand(h);
    r(a, z, Math.min(rand(12) + 2, x + w - a), 1, t.pool[rand(2) ? 1 : 3]);
    if (i % 2) d(a, z, t.pool[4]);
  }
  for (let i = 0; i < 18; i++) {
    const a = 150 + Math.sin(i * 17 + phase) * 6 + rand(14);
    r(a, y + rand(h), rand(15) + 4, 1, i % 2 ? gilt : ivory, 0.49);
  }
}
export function hearth(b, x, y, n, day) {
  const { oval, r, l, d, rand } = b;
  for (let i = 0; i < 16; i++) {
    const xx = x + Math.round(27 * Math.cos((i * Math.PI) / 8)),
      yy = y + Math.round(6 * Math.sin((i * Math.PI) / 8));
    oval(xx, yy, 6, 3, ink);
    oval(xx - 1, yy - 1, 5, 2, timber);
    r(xx - 2, yy - 3, 4, 1, oak);
  }
  oval(x, y, 25, 5, ink);
  oval(x, y - 2, 20, 4, brick[1]);
  for (let i = 0; i < 4; i++) {
    l(x - 17, y - 3 + i, x + 15, y + 1 + i, i === 1 ? cedar : walnut);
    l(x - 17, y + 3 - i, x + 15, y - 1 - i, i === 1 ? cedar : ink);
  }
  if (!day) sitting.glow(b, x, y - 11, 32);
  for (let i = 0; i < 11; i++) {
    const a = x - 12 + 2 * i,
      h = rand(9) + (day ? 6 : 14) + (i > 2 && i < 7 ? n * 3 : 0);
    for (let j = 0; j < h; j++) {
      const u = j / h,
        dx = Math.round(Math.sin(u * 7 + n) * 2);
      r(
        a + dx,
        y - j - 2,
        Math.max(1, Math.ceil(5 - u * 4)),
        1,
        u < 0.3 ? ivory : u < 0.74 ? gilt : brick[3]
      );
    }
  }
  if (!day) for (let i = 0; i < 9; i++) d(x - 7 + rand(20), y - 23 - rand(12), gilt);
}
