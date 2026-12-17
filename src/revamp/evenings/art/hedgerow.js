// The same bank and orchard recur in six family accounts. Leave the
// foreground to the two actual cast seats on folio's common 16px grid.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { sitting } from './twilight.js';
const { ink, oak, walnut, cedar, timber, straw, gilt, ivory } = p;
const { brick, olive, pine, azure } = threads;
const moss = ['#142133', '#23423a', '#41673f', '#86a245', '#d6d563'];
const dusk = ['#181938', '#343451', '#595075', '#835063', '#d58261'];
export function land(b, t, k, j = 0) {
  const { r, d, rand } = b;
  const day = t === sitting.sunlight,
    hills = day ? pine : dusk,
    v = day ? olive : moss;
  for (let x = 0; x < 352; x++) {
    for (let n = 0; n < 4; n++) {
      const y =
        44 + 6 * n + Math.sin(x * 0.031 + n * 2 + k) * 7 + Math.cos(x * 0.077 + 2 * k + n) * 3;
      r(x, y, 1, 88 - y, hills[3 - n]);
      if (n === 1 && !rand(7)) r(x, y - rand(5), 1, 7, hills[2]);
    }
    r(x, 65 + Math.sin(x * 0.04 + j) * 2, 1, 23, v[1]);
    d(x, 65 + rand(4), v[2]);
  }
  for (let y = 70; y < 89; y++) {
    const w = 8 + Math.floor((y - 70) / 4);
    r(0, y, 352, 1, v[2]);
    for (let x = 175 - 22 * w; x < 352; x += w) {
      r(x, y, Math.round(w / 2), 1, v[3]);
      if (rand(4) === 0) d(x + 2, y - 1, v[4]);
      if (rand(3) === 1) r(x + 5, y, 2, 1, v[1]);
    }
  }
}
export function blossom(b, x, y, v = brick) {
  b.r(x - 2, y - 1, 5, 3, v[1]);
  b.r(x - 1, y - 2, 3, 5, v[3]);
  b.r(x - 2, y - 1, 5, 2, v[3]);
  b.d(x, y, gilt);
}
export function tree(b, x, y, v = olive, fruit = null) {
  const { oval, r, d, l, rand } = b;
  oval(x + 5, y, 20, 4, ink, 0.49);
  for (let i = -6; i <= 6; i++) {
    const c = i === -6 || i === 6 ? ink : i < -2 ? oak : i < 1 ? timber : walnut;
    l(x + i, y - 3, x + 4 + i, y - 42, c);
    l(x + 2 + i, y - 23, x + i - 17, y - 44, c);
    l(x - 7 + i * 2, y, x + 1 + i, y - 17, c);
  }
  for (const [dx, rise, w, h] of [
    [17, 51, 20, 18],
    [-17, 47, 23, 16],
    [2, 68, 21, 16],
    [1, 48, 22, 14],
  ]) {
    const a = x + dx,
      z = y - rise;
    oval(a, z, w, h, v[0]);
    oval(a - 1, z - 3, w - 2, h - 2, v[1]);
    for (let i = 0; i < 23; i++) {
      const xx = a - w + rand(w * 2),
        yy = z + rand(14) - 16;
      oval(xx, yy, 4 + rand(3), 4, v[2]);
      r(xx - 3, yy - 3, 6, 2, v[3]);
      d(xx - 2, yy - 4, v[4]);
      if (fruit && !rand(4)) blossom(b, xx + 1, yy + 6, fruit);
    }
  }
}
export function verge(b, x, y, w, v = olive, flower = null) {
  const { d, r, l, rand } = b;
  for (let i = 0; i < w; i += 2) {
    const z = y + rand(3),
      h = 4 + rand(8);
    r(x + i, z - h, 3, h, v[1]);
    l(x + i, z - 2, x + i - 3, z - h, v[2]);
    r(x + i, z - h, 2, 2, v[3]);
    d(x + i - 1, z - h - 1, v[4]);
    if (flower && !rand(5)) blossom(b, x + i, z - h - 2, flower);
  }
}
export function post(b, x, y, h, v = brick) {
  const { r, d } = b;
  r(x + 2, y - 2, 9, 4, ink, 0.41);
  r(x - 4, y - h, 9, h, ink);
  r(x - 3, y - h + 1, 7, h - 3, walnut);
  r(x - 3, y - h + 1, 4, h - 3, cedar);
  r(x - 2, y - h, 2, h - 6, oak);
  r(x - 5, y - h, 11, 6, v[0]);
  r(x - 5, y - h + 1, 10, 3, v[2]);
  r(x - 4, y - h, 9, 1, v[4]);
  d(x - 2, y - h + 3, ivory);
}
export function rails(b, x, y, w, v = brick, count = Math.round(w / 32), h = 26) {
  const { r, d } = b;
  for (const a of [y - h + 6, y - h + 16]) {
    r(x, a, w, 6, ink);
    r(x + 1, a + 1, w - 2, 4, cedar);
    r(x + 1, a + 1, w - 2, 1, straw);
  }
  for (let i = 0; i <= count; i++) {
    const u = x + Math.round((i * w) / count);
    post(b, u, y, h, v);
    for (let a of [y - h + 8, y - h + 18]) d(u, a, gilt);
  }
}
export function river(b, t, y = 65, h = 25) {
  const { r, d, rand } = b;
  const u = t.pool;
  r(0, y, 352, h, u[0]);
  r(0, y + 3, 352, h - 4, u[1]);
  for (let j = 0; j < 135; j++) {
    const x = rand(349),
      z = y + 2 + rand(h - 4);
    r(x, z, rand(12) + 2, 1, u[2]);
    if (j % 3 === 0) r(x, z, rand(4) + 1, 1, u[3]);
    if (x > 136 && x < 202) {
      r(x, z, 5, 1, gilt, 0.62);
      d(x, z - 1, ivory);
    }
  }
}
export function wheel(b, x, y, radius, phase = 0, v = brick) {
  const { oval, d, l } = b;
  for (const [i, c] of [ink, cedar, oak, walnut].entries()) {
    const r = radius - i;
    for (let k = 0; k < r * 8; k++)
      d(x + r * Math.sin((k * 0.8) / r), y + r * Math.cos((k * 0.8) / r), c);
  }
  for (let i = 0; i < 12; i++) {
    const a = ((i * 2 + phase) * Math.PI) / 12;
    for (let j = -1; j < 2; j++)
      l(
        x + j,
        y,
        x + (radius - 4) * Math.sin(a) + j,
        y + (radius - 4) * Math.cos(a),
        j === 0 ? straw : timber
      );
  }
  oval(x, y, 5, 5, ink);
  oval(x, y, 4, 4, v[2]);
  oval(x, y, 2, 2, gilt);
}
export function pile(b, x, y, w, n = 2) {
  const { r, l, d, rand } = b;
  r(x + 1, y - 2, w + 3, 4, ink, 0.48);
  for (let j = 0; j < n; j++) {
    const a = x + j * 3,
      z = y - 14 * (j + 1),
      s = w - 6 * j;
    r(a, z, s, 15, ink);
    r(a + 1, z + 1, s - 2, 13, timber);
    r(a + 2, z + 1, s - 4, 9, oak);
    for (let i = 0; i < s - 4; i += 2) {
      const h = rand(11);
      l(a + i + 2, z + 1, a + i, z + 4 + h, j % 2 === 0 ? gilt : straw);
      d(a + i + 2, z + 1, ivory);
    }
    for (let i of [6, s - 9]) {
      r(a + i, z, 3, 14, walnut);
      r(a + i + 1, z + 1, 1, 11, cedar);
    }
  }
}
export function box(b, x, y, w, v = brick) {
  const { r, d } = b;
  r(x + 3, y - 2, w, 4, ink, 0.39);
  r(x, y - 19, w, 19, ink);
  r(x + 1, y - 18, w - 2, 16, walnut);
  r(x + 2, y - 17, w - 4, 4, v[2]);
  r(x + 2, y - 12, w - 4, 4, v[1]);
  r(x + 2, y - 7, w - 4, 4, v[2]);
  for (let a of [x + 3, x + w - 7]) {
    r(a, y - 18, 4, 16, cedar);
    r(a, y - 18, 1, 15, oak);
    d(a + 1, y - 15, ivory);
    d(a + 1, y - 5, gilt);
  }
  r(x + 1, y - 19, w - 2, 1, straw);
}
export function waterline(b, x, y, h, j, t = azure) {
  const { r } = b;
  post(b, x, y, h, t);
  for (let k = 0; k < h - 10; k += 4) r(x - 3, y - 4 - k, k % 12 ? 4 : 7, 2, ivory);
  r(x - 5, y - 8 - j * 8, 11, 3, t[3]);
  r(x - 4, y - 8 - j * 8, 9, 1, t[4]);
}
