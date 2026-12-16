import { paint as p } from './pixel.js';

export function braid({ r, d, gem }, x, y, w, thread, accent) {
  r(x, y, w, 7, p.ink);
  r(x, y + 1, w, 5, thread[1]);
  r(x, y + 1, w, 1, thread[3]);
  for (let i = x + 5; i < x + w - 3; i += 10) {
    gem(i, y + 3, 2, thread[2]);
    gem(i, y + 3, 1, i % 3 === 0 ? p.gilt : thread[4]);
    d(i + 5, y + 3, accent[3]);
  }
  r(x, y + 6, w, 1, p.shade, 0.45);
}
export function textile(b, x, y, w, h, t, u) {
  const { r, d, gem, rand } = b;
  r(x + 1, y + 2, w, h, p.shade, 0.27);
  for (let i = 2; i < h - 1; i += 2) {
    r(x - 2, y + i, 2, 1, p.gilt);
    r(x + w, y + i, 2, 1, p.straw);
  }
  for (const [i, c] of [p.walnut, t[3], p.gilt, t[1], t[2]].entries())
    r(x + i, y + i, w - i * 2, h - i * 2, c);
  for (let i = 5; i < w - 3; i += 5) {
    d(x + i, y + 2, p.cedar);
    d(x + i, y + h - 3, p.cedar);
  }
  for (const dh of [8, h - 9])
    for (const dx of [8, w - 9]) {
      gem(x + dx, y + dh, 3, t[1]);
      gem(x + dx, y + dh, 2, u[3]);
      d(x + dx, y + dh, p.gilt);
    }
  const cx = x + Math.floor(w / 2),
    cy = y + Math.floor(h / 2),
    radius = Math.min(13, Math.floor(h / 2) - 4);
  for (const [i, c] of [t[3], t[1], u[3], p.gilt, u[1]].entries()) gem(cx, cy, radius - i, c);
  for (let i = 0; i < (w * h) / 34; i++) d(x + 4 + rand(w - 8), y + 4 + rand(h - 8), p.shade, 0.12);
}
export function letter({ r, d }, x, y, t) {
  r(x + 1, y + 2, 10, 6, p.shade, 0.35);
  r(x, y, 10, 7, p.walnut);
  r(x + 1, y + 1, 8, 5, p.ivory);
  r(x + 4, y + 1, 1, 5, t[2]);
  r(x + 1, y + 3, 8, 1, p.oak);
  r(x + 4, y + 2, 2, 2, p.red);
  d(x + 4, y + 2, p.blush);
}
export function rolls({ oval, r }, x, y, u) {
  for (let i = 0; i < 3; i++) {
    const h = 6 + (i % 2) * 2;
    r(x + i * 3, y - h, 4, h + 1, p.walnut);
    r(x + 1 + i * 3, y - h, 2, h, p.oak);
    r(x + 1 + i * 3, y - h, 1, h, p.ivory);
    r(x + 1 + i * 3, y - h + 3, 2, 1, u[2]);
    oval(x + 1 + i * 3, y - h, 1, 1, p.gilt);
  }
}
export function thread({ r, d }, x, y, t) {
  r(x, y + 1, 6, 7, p.ink);
  r(x + 1, y, 4, 9, p.walnut);
  r(x + 1, y + 2, 4, 5, t[2]);
  r(x + 2, y + 2, 1, 5, t[3]);
  r(x + 1, y + 1, 4, 1, p.straw);
  d(x + 3, y + 5, t[4]);
}
export function fronds({ r, d, l }, x, y, t) {
  for (let i = -2; i <= 2; i++) {
    l(x, y, x + i * 3, y - 9 + Math.abs(i) * 2, t[1]);
    r(x + i * 3 - 1, y - 9 + Math.abs(i) * 2, 3, 3, t[2]);
    d(x + i * 3 - 1, y - 9 + Math.abs(i) * 2, t[4]);
    r(x + i * 3 - 1, y - 8 + Math.abs(i) * 2, 2, 1, t[3]);
  }
}
export function bunches(b, x, y, t) {
  const { r, d } = b;
  r(x - 5, y, 11, 2, p.walnut);
  for (let n = -1; n <= 1; n++) {
    r(x + n * 4 - 1, y - 4, 3, 4, t[2]);
    d(x + n * 4, y - 3, t[4]);
  }
}
export function smallShip({ r, l }, x, y, t) {
  r(x - 6, y, 14, 1, p.gilt);
  r(x - 5, y + 1, 12, 2, p.timber);
  r(x - 3, y + 3, 8, 1, p.walnut);
  r(x, y - 11, 1, 11, p.walnut);
  l(x + 1, y - 9, x + 6, y - 2, p.ivory);
  for (let i = 0; i < 7; i++) r(x + 1, y - i - 2, 6 - i, 1, p.ivory);
  for (let i = 0; i < 6; i++) r(x - 5 + i, y - i - 2, 5 - i, 1, p.straw);
  r(x + 1, y - 11, 3, 2, t[3]);
}
