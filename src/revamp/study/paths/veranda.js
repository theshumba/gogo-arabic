// The window looks onto the same woodcut as the manuscript. In front of
// the sill is a travelling picture theatre, with one footlight per stop.
import { drawFolio } from '../../art/folio/views.js';
import { brush, hash, paint as p, palettes, threads } from '../../art/craft/pixel.js';
export const bounds = [240, 116];
const thread = (id, night) => threads[palettes[id][night ? 1 : 0]];
function lantern(b, x, y, tick, t) {
  const { r, d, l, gem, oval } = b;
  for (let k = 0; k < y - 7; k += 3) {
    r(x, k, 2, 3, p.ink);
    d(x, k, p.oak);
  }
  oval(x, y, 13, 16, p.straw, 0.08);
  oval(x, y, 9, 11, p.oak, 0.16);
  gem(x, y - 6, 3, p.ink);
  gem(x, y - 6, 2, p.oak);
  r(x - 5, y - 5, 11, 2, p.ink);
  r(x - 4, y - 4, 9, 1, p.straw);
  r(x - 4, y - 3, 9, 9, p.ink);
  r(x - 3, y - 3, 7, 8, p.cedar);
  r(x - 2, y - 3, 5, 7, p.straw);
  if (tick % 8 === 1 || tick % 9 === 4) r(x - 1, y, 3, 3, p.frost);
  else {
    r(x - 1, y - 1, 3, 4, p.ivory);
    r(x, y - 2, 1, 5, p.frost);
  }
  for (const a of [-2, 2]) r(x + a, y - 3, 1, 8, p.timber, 0.7);
  r(x - 5, y + 5, 11, 2, p.ink);
  r(x - 4, y + 5, 9, 1, p.oak);
  gem(x, y + 8, 2, p.ink);
  gem(x, y + 8, 1, t[3]);
  l(x, y + 10, x, y + 14, p.straw);
  r(x - 1, y + 14, 3, 2, p.cedar);
}
function surround(b, t, u, frame) {
  const { r, d, l, gem } = b;
  r(0, 0, 240, 3, p.ink);
  for (let x = 0; x < 240; x += 8) {
    r(x + 1, 0, 7, 2, t[2]);
    l(x + 1, 1, x + 3, 0, t[4]);
    l(x + 5, 1, x + 6, 0, t[3]);
    if (x % 16 === 0) {
      r(x, 3, 3, 2, p.walnut);
      d(x + 1, 3, p.oak);
    }
  }
  for (let s = 0; s < 2; s++) {
    const point = (x) => (s ? 239 - x : x);
    const bar = (x, y, w, h, c, a) => r(s ? 240 - x - w : x, y, w, h, c, a);
    for (let i = 0; i < 20; i++) {
      const h = 7 + Math.floor(19 * Math.pow(1 - i / 20, 2));
      bar(i + 10, 0, 1, h, p.ink);
      bar(i + 10, h - 3, 1, 2, p.oak);
      bar(i + 10, 1, 1, h - 6, p.walnut);
    }
    bar(0, 0, 13, 94, p.ink);
    bar(1, 0, 10, 83, p.walnut);
    bar(4, 0, 6, 82, p.timber);
    bar(9, 0, 2, 83, p.oak);
    bar(11, 0, 1, 83, p.straw);
    for (let y = 9; y < 68; y += 12) {
      gem(point(5), y, 4, t[0]);
      gem(point(5), y, 3, t[2]);
      gem(point(5), y, 1, t[4]);
      d(point(5), y + 6, p.oak);
    }
    for (const y of [0, 19, 70, 80]) {
      bar(0, y, 15, 5, p.ink);
      bar(0, y + 1, 14, 3, y === 19 ? t[1] : p.cedar);
      bar(0, y + 1, 14, 1, p.straw);
      for (let k = 1; k < 13; k += 4) bar(k, y + 2, 2, 1, p.ink);
    }
    lantern(b, point(21), s ? 24 : 17, frame + s, u);
  }
}
function floor(b, t, u, mode) {
  const { r, d, rand } = b;
  r(0, 80, 240, 36, p.ink);
  r(0, 81, 240, 2, p.cedar);
  r(0, 81, 240, 1, p.ivory);
  for (let y = 84; y < 116; y += 5) {
    r(0, y, 240, 4, p.timber);
    r(0, y, 240, 1, p.cedar);
    for (let k = 0; k < 16; k++)
      r(rand(240), y + 1 + rand(3), 1 + rand(7), 1, k % 2 === 0 ? p.straw : p.walnut, 0.38);
    for (let x = (y % 4) * 11; x < 240; x += 42) {
      r(x, y, 1, 4, p.walnut);
      d(x + 2, y + 2, p.ink);
    }
  }
  if (mode === 'rail') return;
  r(8, 86, 224, 30, p.ink);
  r(9, 87, 222, 27, t[1]);
  r(10, 88, 220, 25, t[2]);
  for (let x = 11; x < 228; x += 6)
    for (let y of [88, 110]) {
      r(x, y, 5, 3, t[0]);
      r(x + 1, y + 1, 3, 1, t[4]);
      d(x + 2, y, p.ivory);
    }
  for (const x of [48, 120, 192]) {
    r(x - 27, 88, 55, 25, p.ink);
    r(x - 26, 89, 53, 22, p.timber);
    r(x - 25, 89, 51, 21, p.oak);
    r(x - 24, 90, 49, 19, p.straw);
    r(x - 22, 91, 45, 17, p.ivory);
    r(x - 20, 92, 41, 15, p.gilt);
    r(x - 7, 109, 15, 3, p.ink);
    r(x - 6, 109, 13, 2, u[2]);
    r(x - 3, 109, 7, 1, p.ivory);
  }
}
export function station(i) {
  return 24 + 32 * i;
}
function line(b, t, u, at, done, available, frame) {
  const { r, d, gem, oval } = b;
  r(0, 94, 240, 22, p.ink);
  r(0, 95, 240, 19, p.walnut);
  r(0, 95, 240, 1, p.straw);
  for (let x = 0; x < 240; x += 4) {
    r(x, 96, 3, 18, t[0]);
    r(x, 97, 3, 16, t[1]);
    r(x, 98, 3, 14, t[2]);
    d(x + 1, 111, t[4]);
    d(x + 1, 98, t[3]);
  }
  r(9, 103, 222, 4, t[0]);
  r(10, 104, 220, 1, p.straw);
  for (let i = 0; i < 7; i++) {
    const x = station(i),
      y = 104,
      ready = done.includes(i),
      active = i === at,
      open = Array.isArray(available) ? available.includes(i) : available > i;
    if (ready) {
      oval(x, y, 11, 9, p.straw, 0.11);
      oval(x, y, 8, 8, p.gilt, 0.2);
    }
    gem(x, y, 9, p.ink);
    gem(x, y, 8, ready ? p.straw : open ? p.cedar : t[0]);
    gem(x, y, 6, ready ? u[1] : t[0]);
    gem(x, y, 5, ready ? u[2] : t[1]);
    if (ready) {
      gem(x, y, 4, p.gilt);
      gem(x, y, 2, p.ivory);
      d(x + 1, y - 1, p.frost);
    } else if (open) {
      gem(x, y, 2, p.straw);
      d(x, y, p.frost);
    } else {
      r(x - 2, y - 1, 5, 4, t[0]);
      r(x - 1, y - 3, 3, 2, t[3]);
      r(x - 1, y - 1, 3, 3, t[3]);
      d(x, y, t[0]);
    }
    if (active) {
      for (let s of [-1, 1]) {
        const j = x + s * (11 + Number(frame % 6 > 2));
        gem(j, y, 2, p.ink);
        gem(j, y, 1, p.ivory);
      }
      r(x - 6, 113, 13, 2, p.straw);
      r(x - 4, 113, 9, 1, p.frost);
    }
  }
}
export function theatre(
  ctx,
  {
    id,
    at = 0,
    done = [],
    available = 7,
    night = false,
    frame = 0,
    cast,
    row = 0,
    from = at,
    walk = 1,
    counter,
  }
) {
  const b = brush(ctx, hash(id)),
    t = thread(id, night),
    u = thread(id, !night);
  drawFolio((x, y, w, h, c) => b.r(x, y, w, h, c), id);
  // The balcony is in shadow. Its hand-cut rail sits in front of all eight views.
  if (night) {
    b.r(0, 3, 240, 78, p.shade, 0.23);
    b.r(0, 62, 240, 17, u[0], 0.12);
  }
  surround(b, t, u, frame);
  floor(b, t, u, counter ? 'counter' : 'rail');
  const moving = walk < 1 && from !== at,
    dir = moving ? (at > from ? 2 : 1) : 0,
    step = moving ? Math.floor(8 * Math.abs(at - from) * walk) % 4 : 0,
    x = counter ? 84 : Math.round(station(from) + (station(at) - station(from)) * walk);
  b.oval(x, 90, 8, 2, p.ink, 0.52);
  if (cast) {
    ctx.globalAlpha = 1;
    ctx.drawImage(cast, 16 * (dir * 4 + step), row * 24, 16, 24, x - 8, 67, 16, 24);
  }
  if (!counter) line(b, t, u, at, done, available, frame);
  else counter(b, frame);
  ctx.globalAlpha = 1;
}
