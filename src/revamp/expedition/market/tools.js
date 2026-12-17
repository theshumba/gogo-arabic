// The market is painted in the 16 by 24 people grid. Keep the same brush
// in browser play, on the town wall, and in native proof images.
import { paint as p, threads } from '../../art/craft/pixel.js';
export const timber = [p.ink, p.walnut, p.timber, p.cedar, p.straw];
export const hammered = [p.shade, p.walnut, p.cedar, p.gilt, p.frost];
export const lime = [p.walnut, p.cedar, p.oak, p.straw, p.ivory];
export const steel = [p.ink, p.deep, threads.indigo[2], threads.indigo[3], p.mist];
export const canvas = [p.walnut, p.timber, p.oak, p.ivory, p.frost];
export function offset(b, x, y) {
  return {
    r: (u, v, ...a) => b.r(u + x, v + y, ...a),
    d: (u, v, ...a) => b.d(u + x, v + y, ...a),
    l: (u, v, i, j, ...a) => b.l(u + x, v + y, i + x, j + y, ...a),
    oval: (u, v, ...a) => b.oval(u + x, v + y, ...a),
    gem: (u, v, ...a) => b.gem(u + x, v + y, ...a),
    rand: b.rand,
  };
}
export function panel({ r, d }, x, y, w, h, t = timber, tp = 6) {
  r(x, y, w, h, t[0]);
  r(x + 1, y + 1, w - 2, h - 2, t[1]);
  for (let j = 1; j < h - 1; j += tp)
    for (let i = 1; i < w - 1; i += tp) {
      const dx = Math.min(w - i - 1, tp - 1),
        dy = Math.min(h - j - 1, tp - 1);
      r(x + i, y + j, dx, dy, t[i < w * 0.7 ? 2 : 1]);
      r(x + i, y + j, dx, 1, t[i < w * 0.7 ? 3 : 2]);
      d(x + i, y + j, t[4]);
    }
}
export function bar({ r }, x, y, w, t = timber) {
  r(x - 1, y, w + 2, 5, t[0]);
  r(x, y + 1, w, 3, t[1]);
  r(x + 1, y + 1, w - 2, 2, t[3]);
  r(x, y + 1, w - 3, 1, t[4]);
}
export function lamp(b, x, y, glow = true, theta = 0) {
  const { r, d, oval } = b;
  r(x - 1, y - 9, 3, 4, p.ink);
  d(x, y - 8, p.straw);
  if (glow) {
    oval(x, y, 14, 14, p.oak, 0.11);
    oval(x, y, 9, 10, p.straw, 0.19);
    oval(x, y, 6, 7, p.gilt, 0.26);
  }
  r(x - 4, y - 4, 9, 10, p.ink);
  r(x - 3, y - 5, 7, 12, p.walnut);
  r(x - 3, y - 3, 7, 7, glow ? p.oak : p.cedar);
  r(x - 2, y - 3, 5, 6, glow ? p.gilt : p.oak);
  r(x - 1, y - 2, 3, theta % 6 === 0 ? 4 : 5, glow ? p.frost : p.straw);
  r(x - 5, y - 5, 11, 2, p.walnut);
  r(x - 3, y - 5, 7, 1, p.straw);
  r(x - 3, y + 4, 7, 1, p.oak);
  d(x, y + 6, p.gilt);
}
export function roof(b, x, y, w, h, t, snow = false) {
  const { r, d, l } = b;
  for (let j = 0; j < h; j++) {
    const dx = Math.floor(((w * 0.5 - 4) * j) / h);
    r(x - dx - 4, y + j, 2 * dx + 9, 2, t[0]);
    r(x - dx - 2, y + j, 2 * dx + 5, 1, t[1]);
    r(x - dx - 1, y + j, dx + 3, 1, t[j % 5 === 0 ? 2 : 3]);
    if (j % 4 === 1) r(x + 1, y + j, dx + 2, 1, t[2]);
    if (snow && j % 6 === 1) r(x - dx - 1, y + j, 2 * dx + 3, 2, p.frost, 0.86);
    if (j % 4 === 0) d(x + dx, y + j, t[4]);
  }
  bar(b, x - (w >> 1), y + h - 1, w, t);
  l(x - w / 2 + 2, y + h - 2, x - 2, y, t[4]);
  r(x - 2, y - 4, 5, 6, t[0]);
  r(x - 1, y - 3, 3, 4, p.straw);
  d(x, y - 3, p.ivory);
}
export function shutters(b, x, y, t, glow) {
  const { r, d } = b;
  r(x - 7, y - 16, 15, 17, t[0]);
  r(x - 6, y - 15, 13, 15, t[1]);
  r(x - 5, y - 14, 11, 13, t[0]);
  for (let i = -4; i < 5; i += 5) {
    r(x + i, y - 13, 4, 11, glow ? p.oak : t[2]);
    r(x + i, y - 13, 3, 8, glow ? p.gilt : t[3]);
    d(x + i + 1, y - 12, glow ? p.frost : t[4]);
  }
  r(x - 7, y - 9, 15, 2, t[0]);
  r(x - 6, y - 9, 13, 1, t[2]);
  bar(b, x - 8, y - 2, 17, t);
}
export function wheel(b, x, y, radius, t, angle = 0, number = 8) {
  const { r, d, l, oval } = b;
  oval(x, y, radius + 1, radius + 1, t[0]);
  oval(x, y, radius, radius, t[2]);
  oval(x, y, radius - 2, radius - 2, t[0]);
  for (let i = 0; i < number; i++) {
    const a = angle + (i * 2 * Math.PI) / number;
    const xx = x + Math.round(Math.cos(a) * (radius - 1)),
      yy = y + Math.round(Math.sin(a) * (radius - 1));
    l(x, y, xx, yy, t[3]);
    l(x + 1, y, xx + 1, yy, t[2]);
    r(xx - 1, yy - 1, 3, 3, t[1]);
    r(xx - 1, yy - 1, 3, 1, t[4]);
    d(xx, yy, t[3]);
  }
  oval(x, y, 4, 4, t[0]);
  oval(x, y, 3, 3, t[3]);
  oval(x, y, 1, 1, t[1]);
  d(x - 1, y - 2, t[4]);
}
export function barrel(b, x, y, t = timber) {
  const { r, d, oval } = b;
  oval(x, y - 1, 8, 2, p.ink, 0.38);
  r(x - 6, y - 13, 13, 14, p.ink);
  r(x - 5, y - 12, 11, 12, t[1]);
  r(x - 5, y - 11, 7, 10, t[2]);
  for (const k of [-4, 0, 3]) r(x + k, y - 10, 1, 10, t[3]);
  for (const k of [-9, -3]) {
    r(x - 7, y + k, 15, 2, t[0]);
    r(x - 5, y + k, 10, 1, t[3]);
    d(x - 4, y + k, t[4]);
  }
  oval(x, y - 13, 6, 2, t[0]);
  oval(x, y - 13, 5, 1, t[3]);
  r(x - 2, y - 13, 6, 1, t[1]);
}
export function fruit(b, x, y, t = threads.brick) {
  const { r, d, oval } = b;
  for (let i = 0; i < 3; i++) {
    const xx = x + 5 * i - 5,
      yy = y - 4 - Number(i === 1) * 4;
    oval(xx, yy, 3, 3, t[0]);
    oval(xx, yy - 1, 2, 2, t[2]);
    d(xx - 1, yy - 2, t[4]);
    r(xx, yy - 5, 2, 2, p.grass);
    d(xx + 1, yy - 5, p.leaf);
  }
  r(x - 9, y - 4, 19, 5, p.ink);
  r(x - 8, y - 3, 17, 3, p.cedar);
  r(x - 7, y - 3, 14, 1, p.gilt);
}
export function arch(b, x, y, w, h, t = timber) {
  const { r, oval, d } = b,
    half = Math.floor(w / 2);
  oval(x, y - h + half, half, half, t[0]);
  r(x - half, y - h + half, w, h - half, t[0]);
  oval(x, y - h + half + 1, half - 2, half - 2, t[3]);
  r(x - half + 2, y - h + half, w - 4, h - half, t[2]);
  r(x, y - h + 2, 1, h - 2, t[0]);
  r(x - 1, y - h + 3, 1, h - 3, t[4]);
  for (const k of [x - half + 3, x + half - 4]) {
    for (const j of [y - 12, y - 6]) {
      r(k, j, 3, 1, t[0]);
      d(k + 1, j, t[4]);
    }
  }
  r(x - 3, y - 9, 2, 2, p.gilt);
  r(x + 2, y - 9, 2, 2, p.gilt);
  r(x - half - 3, y - 1, w + 6, 2, t[0]);
  r(x - half - 1, y - 1, w + 2, 1, p.straw);
}
