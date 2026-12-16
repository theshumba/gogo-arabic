// Hardware and textiles for the hand-sized changes that remain in a place.
import { paint as p, threads } from '../craft/pixel.js';
const {
  azure: blue,
  brick: red,
  olive: leaf,
  mulberry: rose,
  lagoon: teal,
  plum: violet,
} = threads;
export { p, blue, red, leaf, rose, teal, violet };
export function peg({ r, d }, x, y, n, trim = p.straw) {
  r(x + 1, y, 4, n, p.ink);
  r(x + 2, y + 1, 2, n - 2, p.cedar);
  r(x + 2, y + 2, 1, n - 4, p.oak);
  r(x, y + 1, 6, 3, p.walnut);
  r(x + 1, y, 4, 2, trim);
  d(x + 2, y, p.ivory);
}
export function plank({ r, d }, x, y, w, h, fill = p.cedar, edge = p.gilt) {
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, p.timber);
  r(x + 1, y + 1, w - 2, 1, edge);
  if (h > 4 && w > 4) r(x + 2, y + 2, w - 4, h - 4, fill);
  d(x + 1, y + 1, p.ivory);
  d(x + w - 2, y + 1, p.oak);
}
export function cord({ l }, x, y, u, v, c = p.straw) {
  l(x, y + 1, u, v + 1, p.walnut);
  l(x, y, u, v, c);
}
export function hoop({ r, d, oval }, x, y, w, h, t = blue, inside = p.walnut) {
  oval(x, y, w, h, t[0]);
  oval(x, y - 1, w - 1, h - 1, t[2]);
  oval(x, y - 1, w - 2, h - 2, inside);
  r(x - 1, y - h, 3, 1, t[3]);
  d(x - w + 1, y - 1, t[4]);
}
export function note({ r, d }, x, y, w, h, body = p.ivory, seal = p.red) {
  r(x + 1, y + 1, w, h, p.walnut);
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 2, p.straw);
  r(x + 1, y + 1, w - 3, h - 3, body);
  for (let j = y + 3; j < y + h - 3; j += 3) r(x + 2, j, Math.max(2, w - 6 - (j % 3)), 1, p.timber);
  r(x + w - 5, y + h - 5, 3, 3, seal);
  d(x + w - 4, y + h - 5, p.gilt);
}
export function mat({ r, d }, x, y, w, h, t = rose) {
  r(x, y, w, h, t[0]);
  r(x + 1, y + 1, w - 2, h - 2, t[2]);
  for (const row of [y + 1, y + h - 3]) {
    r(x + 1, row, w - 2, 2, t[1]);
    r(x + 1, row, w - 3, 1, t[3]);
  }
  for (let i = 3; i < w - 2; i += 5) {
    const v = y + Math.floor(h / 2);
    r(x + i, v - 1, 1, 3, t[4]);
    r(x + i - 1, v, 3, 1, t[3]);
    d(x + i, v, t[4]);
    r(x + i - 2, y + h, 1, 2, t[3]);
  }
}
export function shade(g, x, y, w, h, t = blue) {
  const { r, oval } = g;
  oval(x + Math.floor(w / 2), y + h - 2, Math.floor(w / 2), 2, t[0], 0.45);
  for (const i of [x + 1, x + w - 7]) peg(g, i, y, h - 1, t[3]);
  plank(g, x, y, w, 6, t[1]);
  for (let a = 1; a <= w - 5; a += 4) {
    const light = a % 8 === 1;
    r(x + a, y + 1, 4, 8, p.ink);
    r(x + a, y + 1, 4, 6, light ? p.ivory : t[2]);
    r(x + a + 1, y + 6, 2, 2, light ? p.straw : t[3]);
    r(x + a, y + 1, 3, 1, light ? p.gilt : t[4]);
  }
}
