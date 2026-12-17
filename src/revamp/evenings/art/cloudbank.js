// The inhabited shelves of the Mountain. A lit edge under each snow cap,
// split slate on the shaded side and two distinct heights of pine forest.
import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid } from '../../art/craft/details.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { ink, walnut, cedar, oak, straw, ivory, gilt } = p;
const { pine, indigo, mulberry, lagoon } = threads;
const ice = {
  dusk: {
    rock: ['#201d38', '#36325b', '#564277', '#785982', '#b7859e'],
    snow: ['#45416f', '#5b6797', '#8296c2', '#c7cee7', '#ffe6d8'],
    sky: ['#10183c', '#222656', '#403366', '#6c4071', '#b65b73', '#e57c65', '#ffc882'],
  },
  dawn: {
    rock: ['#202745', '#324775', '#536fa2', '#7394bd', '#a6ccdd'],
    snow: ['#475885', '#788fc3', '#a4ceea', '#d1edff', '#fffbea'],
    sky: ['#135e9c', '#257cba', '#529ad7', '#73bfdf', '#97d8e4', '#bbebea', '#f7eabf'],
  },
};
export const frost = (day) => (day ? ice.dawn : ice.dusk);
function spur({ d, r, rand }, x, y, w, m, h) {
  // An offset summit, broad shaded gullies and flurries crossing the face.
  for (let i = -w; i <= w; i++) {
    const u = i / w,
      s = Math.abs(u);
    const y0 = y + Math.round(s * 54 + 3 * Math.sin(i * 0.37) + Math.sin(i * 1.03) + rand(2));
    const nm = Math.min(
      80 - y0,
      Math.max(0, Math.round((1 - s) * 22 + 5 * Math.cos(i * 0.53) + rand(3) - 6))
    );
    const side = i <= 0 ? 1 : 0,
      fold = Math.max(0, Math.round(Math.sin(i * 0.18) + Math.sin(i * 0.47)));
    const stripe = Math.min(4, h + side + fold);
    if (y0 >= 81) continue;
    r(x + i, y0, 1, 81 - y0, m.rock[stripe]);
    if (nm > 0) {
      r(x + i, y0, 1, nm, m.snow[Math.min(4, stripe + 1)]);
      r(x + i, y0, 1, Math.min(nm, 1 + rand(2)), m.snow[4]);
    }
    for (let j = y0 + nm + 2; j < 80; j += 4 + rand(10)) {
      r(x + i, j, 1, 1 + rand(6), m.rock[Math.max(0, stripe - 1)], 0.7);
      if (!rand(5)) d(x + i, j, m.snow[2]);
    }
  }
}
export function spruce(b, x, y, h, day, heavy = true) {
  const { r, oval, d, rand } = b,
    s = frost(day).snow;
  oval(x + Math.floor(h / 13), y, Math.ceil(h * 0.25), Math.ceil(h * 0.09), p.shade, 0.34);
  r(x - 2, y - Math.floor(h * 0.67), 5, Math.ceil(h * 0.67), ink);
  r(x - 1, y - Math.floor(h * 0.6), 2, Math.floor(h * 0.58), cedar);
  let width = 1;
  for (let k = 3; k >= 0; k--) {
    const v = Math.floor(h * 0.15 * k),
      n = Math.ceil(h * (0.28 + 0.05 * k));
    for (let j = n - 1; j >= 0; j--) {
      width = Math.max(1, Math.floor(j * 0.63) + rand(2));
      const yy = y - h + v + j;
      r(x - width, yy, 2 * width + 1, 1, ink);
      r(x - width + 1, yy, 2 * width - 1, 1, pine[1]);
      r(x - width + 1, yy, width, 1, pine[2]);
      if (j < n * 0.47 && heavy) {
        r(x - width, yy, width + 1, 1, s[4]);
        r(x + 1, yy, width, 1, s[2]);
      } else if (j < n * 0.6 && heavy) {
        r(x - width + 1, yy, 1 + rand(width), 1, s[3]);
      } else d(x - rand(width), yy, pine[3]);
    }
  }
}
export function fog(b, y, day, phase = 0, thin = false) {
  const s = frost(day).snow,
    { oval, r, d } = b;
  const haze = thin ? 0.58 : 1;
  for (let k = 0; k < 3; k++)
    for (let i = -2; i < 22; i++) {
      const x = i * 18 + Math.round(9 * Math.cos(i * 1.2 + k + phase));
      const yy =
        y + 5 * k + Math.round(Math.sin((i + k) * 0.67 + phase) * 4 + 2 * Math.sin(i * 1.2 + k));
      const h = 6 + Math.floor(Math.abs(Math.sin(i + phase)) * 6);
      oval(x, yy, 22, h, s[4], haze);
      oval(x + 3, yy + 2, 22, h - 1, s[3], haze);
      oval(x + 5, yy + 5, 20, h - 2, s[2], haze * 0.77);
      r(x - 14, yy + 3, 10, 1, s[4], 0.54);
      d(x, yy - 2, s[4]);
    }
}
export function lookout(b, t, day, index = 0, winter = true) {
  const m = frost(day),
    { rand, r } = b;
  sitting.sky(b, index % 6, day, { ...t, sky: m.sky });
  const profiles = [
    [
      [16, 12, 85],
      [82, 18, 66],
      [149, 34, 65],
      [272, 18, 79],
      [321, 5, 78],
    ],
    [
      [8, 7, 83],
      [70, 25, 60],
      [126, 18, 82],
      [257, 22, 91],
      [330, 10, 72],
    ],
    [
      [-12, 16, 79],
      [45, 28, 80],
      [169, 17, 70],
      [274, 30, 85],
      [334, 2, 70],
    ],
    [
      [18, 26, 80],
      [91, 16, 68],
      [149, 23, 70],
      [243, 33, 69],
      [306, 13, 95],
    ],
    [
      [16, 5, 83],
      [92, 25, 80],
      [199, 32, 68],
      [249, 22, 86],
      [339, 13, 83],
    ],
    [
      [9, 30, 75],
      [103, 10, 92],
      [200, 42, 62],
      [281, 15, 98],
      [343, 21, 69],
    ],
  ];
  for (const [i, [x, y, w]] of profiles[index % 6].entries())
    spur(b, x, y, w, m, i === 0 || i === 4 ? 0 : 1);
  for (let x = -10; x < 365; x += 6 + rand(11)) {
    const n = Math.abs(Math.sin(x * 0.021 + index)),
      y = 75 + Math.floor(n * 3);
    spruce(b, x, y, Math.round(8 + n * 21) + rand(7), day, winter);
  }
  r(0, 77, 352, 12, m.snow[2]);
  for (let x = 0; x < 352; x++) {
    const line = 73 + Math.round(4 * Math.sin(x * 0.05) + 2 * Math.cos(x * 0.13)) + rand(2);
    r(x, line, 1, 89 - line, m.snow[3]);
    r(x, line, 1, 2, m.snow[4]);
    if (!rand(6)) r(x, line + 4, 3 + rand(5), 1, m.snow[2]);
  }
}
export function wall(b, x, y, w, h, day, cap = false) {
  const { r, rand, d } = b,
    v = frost(day);
  r(x, y, w, h, ink);
  for (let j = y + 1; j < y + h - 2; j += 7) {
    const ht = Math.min(6, y + h - j - 1);
    for (let i = x + 1; i < x + w - 1; ) {
      const span = Math.min(x + w - 1 - i, 10 + rand(14)),
        tone = 1 + rand(2);
      r(i, j, span - 1, ht, v.rock[tone]);
      r(i, j, span - 1, 1, v.rock[tone + 1]);
      if (span > 6) d(i + 2, j + 3, v.rock[tone + 1]);
      i += span;
    }
  }
  if (cap) drip(b, x - 1, y - 4, w + 2, day);
}
export function drip(b, x, y, w, day) {
  const { r, rand } = b,
    s = frost(day).snow;
  r(x, y, w, 6, s[0]);
  r(x, y, w, 4, s[3]);
  r(x + 1, y, w - 2, 2, s[4]);
  for (let a = x + 1; a < x + w - 3; a += 4 + rand(7)) {
    const h = 1 + rand(8);
    r(a, y + 2, 2, h + 3, s[2]);
    r(a, y + 2, 1, h + 1, s[4]);
  }
}
export function lit(b, x, y, w, h, v, day) {
  const { r, d } = b;
  r(x - 1, y - 1, w + 2, h + 3, ink);
  r(x, y, w, h, v[2]);
  r(x + 2, y + 2, w - 4, h - 4, walnut);
  r(x + 3, y + 3, w - 6, h - 7, day ? indigo[3] : straw);
  r(x + 3, y + 3, w - 6, 4, day ? indigo[4] : ivory);
  r(x + Math.floor(w / 2) - 1, y + 2, 2, h - 3, walnut);
  r(x + 1, y + Math.floor(h / 2), w - 2, 1, walnut);
  r(x - 2, y + h, w + 4, 3, ink);
  r(x - 1, y + h, w + 2, 2, oak);
  d(x, y + h, gilt);
  if (!day) sitting.glow(b, x + Math.floor(w / 2), y + Math.floor(h / 2), w + 4);
}
export function roof(b, x, y, w, h, v, day, snow = true) {
  const { r, d } = b,
    s = frost(day).snow;
  for (let i = -4; i <= w + 4; i++) {
    const rise = Math.max(1, Math.round((1 - Math.abs(i - w / 2) / (w / 2 + 5)) * h));
    const left = i < w / 2,
      band = (i + 5) % 5 === 0;
    r(x + i, y - rise, 1, rise + 5, ink);
    r(x + i, y - rise + 2, 1, rise, v[band ? 1 : left ? 3 : 2]);
    if (snow) {
      r(x + i, y - rise, 1, 2 + Math.ceil(rise * 0.24), s[left ? 3 : 2]);
      d(x + i, y - rise, s[4]);
    } else d(x + i, y - rise + 1, v[4]);
  }
  r(x - 4, y + 3, w + 9, 3, walnut);
  r(x - 4, y + 3, w + 9, 1, oak);
  braid(b, x, y + 6, w, v, ochre);
}
export function gable(b, x, y, w, v, day) {
  const { r, d, oval } = b,
    top = y - 39;
  oval(x + Math.floor(w / 2) + 4, y, Math.floor(w / 2) + 5, 5, p.shade, 0.43);
  wall(b, x, top, w, 40, day);
  r(x + 6, top - 17, 12, 18, ink);
  r(x + 7, top - 16, 10, 16, cedar);
  r(x + 4, top - 17, 16, 3, ivory);
  for (let j = 0; j < 3; j++) oval(x + 12 + j * 4, top - 20 - 4 * j, 3 + j, 2 + j, p.frost, 0.28);
  roof(b, x, top - 4, w, 18, v, day);
  const mid = x + Math.floor(w / 2);
  r(mid - 10, y - 29, 21, 29, ink);
  r(mid - 8, y - 27, 17, 27, v[1]);
  for (let i = 0; i < 4; i++) r(mid - 7 + i * 4, y - 25, 3, 22, v[2]);
  r(mid - 8, y - 13, 17, 2, walnut);
  d(mid + 6, y - 15, gilt);
  for (let a of [x + 5, x + w - 19]) lit(b, a, y - 25, 14, 17, v, day);
  r(mid - 14, y - 2, 30, 3, ink);
  r(mid - 14, y - 3, 29, 2, p.straw);
}
export function step(b, x, y, w, day) {
  const { r } = b,
    s = frost(day).snow;
  r(x, y, w, 7, ink);
  r(x + 1, y + 1, w - 2, 3, s[3]);
  r(x + 1, y + 1, w - 5, 1, s[4]);
  r(x + 1, y + 4, w - 2, 2, s[1]);
}
export function living(b, day, x = 84, w = 184, v = mulberry) {
  for (let [a, n] of [
    [0, x],
    [x + w, 352 - x - w],
  ]) {
    wall(b, a, 0, n, 89, false);
    b.r(a, 81, n, 8, ink);
    b.r(a, 83, n, 3, cedar);
    braid(b, a, 6, n, v, ochre);
  }
  for (let a of [x - 5, x + w - 2]) {
    b.r(a, 0, 7, 89, ink);
    b.r(a + 1, 0, 5, 89, cedar);
    b.r(a + 1, 0, 2, 89, oak);
    b.r(a + 2, 42, 3, 8, walnut);
  }
  b.r(x, 0, w, 7, ink);
  b.r(x, 1, w, 3, oak);
  b.r(x, 5, w, 3, walnut);
  b.r(x, 84, w, 6, ink);
  b.r(x, 85, w, 2, oak);
  for (let i = 0; i < 5; i++) {
    const xx = x + Math.floor(((i + 1) * w) / 6);
    b.r(xx, 6, 2, 79, walnut);
    b.r(xx, 6, 1, 79, cedar);
  }
  b.r(x, 32, w, 3, walnut);
  b.r(x, 32, w, 1, oak);
  b.r(x, 60, w, 2, walnut);
  b.r(x, 8, w, 75, day ? lagoon[4] : indigo[2], 0.1);
}
