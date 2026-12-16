// Dyed linen and timber, all measured in map pixels. The roof peak is above
// the floor sprite, so it goes below the player. Only the old eaves and posts
// receive foreground paint.
import { paint as p, threads, hash } from './pixel.js';

export const ochre = [p.walnut, p.cedar, p.oak, p.gilt, p.ivory];
export const linen = [p.timber, p.oak, p.gilt, p.ivory, p.frost];
export const hemp = [p.ink, p.walnut, p.timber, p.cedar, p.straw];

export function post({ r, d }, x, y, height, t = ochre) {
  const foot = y + height;
  r(x - 2, y, 5, height, p.ink);
  r(x - 1, y + 1, 3, height - 2, p.timber);
  r(x - 1, y + 1, 1, height - 3, p.oak);
  for (const yy of [y + 2, y + height - 9]) {
    r(x - 3, yy, 7, 4, t[0]);
    r(x - 2, yy, 5, 2, t[2]);
    r(x - 2, yy, 2, 1, t[4]);
    d(x, yy + 2, t[3]);
  }
  r(x - 4, foot - 5, 9, 5, p.ink);
  r(x - 3, foot - 4, 7, 3, p.cedar);
  r(x - 3, foot - 4, 4, 1, p.straw);
  r(x, foot - 4, 1, 3, p.walnut);
}

export function flags({ r, d, gem }, x, y, width, drop, t, u) {
  const height = (i) => y + Math.round((drop * 4 * i * (width - i)) / (width * width));
  for (let i = 0; i <= width; i++) {
    const top = height(i);
    r(x + i, top, 1, 2, p.walnut);
    if (i % 4) d(x + i, top, p.straw);
  }
  const n = Math.floor(width / 14);
  for (let j = 0; j < n; j++) {
    const k = Math.round(((j + 0.5) * width) / n);
    const thread = [t, linen, u][j % 3];
    const h = j % 2 ? 9 : 13;
    for (let i = -5; i <= 5; i++) {
      const dy = height(k + i) + 1;
      const len = h - Math.abs(i);
      r(x + k + i, dy, 1, len + 1, thread[0]);
      if (Math.abs(i) > 4) continue;
      r(x + k + i, dy, 1, len, thread[i < 0 ? 3 : 2]);
      d(x + k + i, dy + len - 2, thread[4]);
    }
    gem(x + k, height(k) + 4, 1, j % 3 === 1 ? t[2] : p.ivory);
    d(x + k, height(k), p.ivory);
  }
}

export function pennant(w, x, y, t, o, depth = -1000) {
  w.layer(
    'Wind on the ridge',
    x,
    y,
    34,
    20,
    depth,
    ({ r, d }, i) => {
      for (let j = 0; j < 32; j++) {
        const yy = 3 + Math.round(1.4 * Math.sin(j * 0.3 - i * Math.PI * 0.333));
        let height = 15 - Math.floor(j * 0.36);
        if (j >= 24) height -= Math.floor((32 - j) * 0.7);
        r(j, yy, 1, height, t[0]);
        const shade = Math.cos(j * 0.3 - i * Math.PI * 0.333);
        r(
          j,
          yy + 1,
          1,
          height - 2,
          j === 3 || j === 4 ? p.straw : t[shade > 0.45 ? 3 : shade > -0.35 ? 2 : 1]
        );
        d(j, yy + 1, t[4]);
        if (j > 6 && j < 15) d(j, yy + 2 + Math.abs(j - 11), p.gilt);
      }
    },
    o,
    6,
    5
  );
}

// Three pegs and two kinds of tent ridge. Seam lines bend with the roof.
export function flysheet(b, x, y, width, height, peak, t, u, style = 0) {
  const { r, d, l, gem } = b;
  const left = x + peak;
  for (let i = 0; i < width; i++) {
    const k = i - peak;
    const run = Math.abs(k) / (k < 0 ? peak : width - 1 - peak);
    const saddle = style === 1 ? Math.pow(Math.abs(run - 0.55) * 2, 1.1) : 0;
    const hi = y + Math.round((height - 6) * (Math.pow(run, 0.65) - 0.47 * saddle * run));
    const lo = y + height + Math.round(3 * Math.sin(Math.PI * run));
    const panel = Math.floor(run * 8);
    const cloth =
      style === 2
        ? [t, t, u, t, linen, t, u, t][panel % 8]
        : panel === 5
          ? u
          : panel === 1 || panel === 6
            ? linen
            : t;
    r(x + i, hi, 1, lo - hi + 6, p.ink);
    r(x + i, hi + 1, 1, lo - hi + 1, cloth[k < 0 ? 3 : 2]);
    d(x + i, hi + 1, cloth[4]);
    const fold = run * 8 - panel;
    if (fold < 0.28) r(x + i, hi + 2, 1, lo - hi, cloth[1], 0.6);
    if (fold > 0.74) r(x + i, hi + 2, 1, lo - hi, cloth[3]);
    if (fold > 0.85) d(x + i, lo - 2, cloth[4]);
    r(x + i, lo, 1, 5, t[1]);
    d(x + i, lo, p.gilt);
    if (i % 6 === 2) {
      r(x + i, lo + 1, 1, 5, t[3]);
      d(x + i, lo + 6, p.straw);
    }
  }
  for (const side of [-1, 1]) {
    const peg = x + (side < 0 ? 2 : width - 3);
    l(left, y + 1, peg, y + height - 1, p.walnut, 0.5);
    l(left, y, peg, y + height - 2, p.ivory, 0.62);
    if (style === 1) r(peg, y + 5, 2, 12, p.walnut);
    gem(peg, style === 1 ? y + 5 : y + height - 5, 2, p.gilt);
  }
  r(left - 1, y - 6, 3, 8, p.walnut);
  gem(left, y - 6, 3, t[0]);
  gem(left, y - 6, 2, p.straw);
  d(left - 1, y - 7, p.ivory);
}

export function tent(w, o) {
  const n = hash(w.place.id + o.name + o.x),
    width = o.frame[2],
    style = n % 3;
  const t =
    o.name === 'a family tent'
      ? [n % 2 ? threads.mulberry : threads.brick, hemp][n % 2]
      : o.name === 'the dye tent'
        ? threads.plum
        : o.name === 'the loom tent'
          ? threads.lagoon
          : [threads.mulberry, threads.brick, threads.lagoon, threads.indigo][(n >> 3) & 3];
  const u = style === 2 ? threads.plum : hemp;
  const height = style === 1 ? 30 : 24,
    peak = width / 2 + 3 + (style === 2 ? 6 : 0);
  w.layer(
    'Flysheet of ' + o.name,
    o.x - 3,
    o.y + 8 - height - 10,
    width + 6,
    height + 21,
    -1100,
    (b) => {
      if (
        o.name === 'a family tent' ||
        o.name === 'a lookout tent' ||
        o.name === 'a caravan tent' ||
        o.name === 'the dye tent'
      ) {
        // A low double ridge, the deep goat-hair weave catching less sun.
        const { r, d, l } = b;
        const left = 12,
          right = width - 7;
        for (let i = 0; i < width + 6; i++) {
          const j = Math.max(0, Math.min(1, (i - left) / (right - left)));
          const drop = Math.round(4 * j * (1 - j) * 6);
          const runoff = i < left ? left - i : i > right ? i - right : 0;
          const y = height - 10 + drop + Math.round(runoff * 1.45);
          const h = height + 11 - y;
          r(i, y, 1, h + 3, p.ink);
          r(i, y + 1, 1, h, hemp[1]);
          r(i, y + 2, 1, 2, hemp[2]);
          r(i, y + 1, 1, 1, p.gilt);
          if (h > 7) r(i, y + 5, 1, 3, t[2]);
          if (h > 10) r(i, y + 8, 1, 2, hemp[3]);
          if (i % 6 < 2) r(i, y + 2, 1, h, p.shade, 0.28);
          if (i % 5 === 2) d(i, height + 11, p.gilt);
        }
        for (const i of [left, right]) {
          r(i - 1, height - 15, 3, 7, p.walnut);
          d(i, height - 15, p.straw);
          l(i, height - 11, i === left ? 0 : width + 5, height + 7, p.straw);
        }
      } else flysheet(b, 0, 10, width + 6, height, peak, t, u, style);
    },
    o
  );
  w.layer(
    'Canvas ties and painted weights',
    o.x,
    o.y,
    width,
    48,
    o.depth + 0.8,
    (b) => {
      const { r, d, gem, l } = b;
      r(4, 6, width - 8, 9, t[0]);
      r(4, 7, width - 8, 6, t[1]);
      for (let j = 7; j < width - 6; j++) {
        const h = 1 + Math.round(2 * Math.sin((Math.PI * (j - 7)) / (width - 14)));
        r(j, h + 6, 1, 2, t[3]);
        if (j % 6 === 2) r(j, h + 7, 1, 3, p.gilt);
      }
      for (const side of [-1, 1]) {
        const x = side === -1 ? 6 : width - 7;
        post(b, x, 5, 41, t);
        for (let j = 1; j < 13; j++) {
          const off = x - side * j;
          const length = 14 - Math.ceil(j * 0.8);
          r(off, 22, 1, length, t[1]);
          r(off, 22 + length, 1, 42 - 22 - length, t[2]);
          if (j % 3 === 1) r(off, 23, 1, length - 1, t[2]);
          if (j % 4 === 0) r(off, 23 + length, 1, 39 - 22 - length, t[3]);
          d(off, 21 + length, p.gilt);
          d(off, 40, t[4]);
        }
        gem(x - side * 6, 26, 3, t[0]);
        gem(x - side * 6, 26, 2, t[3]);
        d(x - side * 6, 26, p.ivory);
        l(x, 9, x - side * 12, 13, p.straw);
      }
    },
    o
  );
  w.layer(
    'Shade of ' + o.name,
    o.x + 4,
    o.y + 28,
    width + 24,
    34,
    -4200,
    ({ r, rand }) => {
      for (let j = 0; j < 26; j++) {
        r(j, j, width - 7 - rand(2), 1, p.shade, j > 22 ? 0.12 : 0.19);
        if (j % 2 === 0) r(j + width - 11, j, 6, 1, p.timber, 0.28);
      }
    },
    o
  );
}
