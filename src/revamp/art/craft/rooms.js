import { desks } from './work.js';
import { paint as p } from './pixel.js';
import { braid, smallShip } from './details.js';

import { rooms } from './interiors.js';
import { wall } from './architecture.js';
import { floors } from './surfaces.js';
function vista(b, world, t, u) {
  const { r, d, l, oval, rand } = b;
  // Shutter, arch and sill. The hole looks out on this district.
  r(3, 14, 40, 19, p.shade, 0.2);
  for (const [n, c] of [p.ink, p.cedar, p.straw, p.walnut, p.shade, p.sky].entries()) {
    const w = 14 - n;
    for (let i = -w; i <= w; i++) {
      const top = 4 + n + Math.round((Math.abs(i) / w) ** 1.45 * 8);
      r(22 + i, top, 1, 31 - top, c);
    }
  }
  r(13, 16, 19, 14, p.mist);
  r(13, 18, 19, 12, p.ivory);
  oval(19, 14, 3, 3, p.gilt);
  r(24, 14, 6, 1, p.frost);
  if (world === 'coast') {
    r(13, 21, 19, 10, p.sky);
    r(13, 27, 19, 4, t[2]);
    for (let i = 0; i < 14; i++) r(13 + rand(17), 22 + rand(9), 2, 1, p.mist);
    smallShip(b, 21, 24, u);
  } else if (world === 'palace') {
    for (let j = 0; j < 22; j++) {
      const x = 15 + rand(15),
        y = 18 + rand(12);
      oval(x, y, 2, 2, p.grass);
      r(x - 1, y - 2, 3, 2, p.leaf);
      if (j % 3 === 0) d(x, y, p.straw);
    }
  } else {
    for (let i = 0; i < 4; i++) {
      const x = 13 + 4 * i,
        h = 8 + rand(6);
      r(x, 31 - h, 6, h, p.oak);
      r(x + 1, 31 - h, 5, 1, p.ivory);
      r(x + 1, 33 - h, 2, 2, p.timber);
    }
    for (let i = 0; i < 2; i++) {
      oval(17 + i * 10, 24 + i * 2, 4, 4, u[2]);
      r(13 + i * 10, 24 + i * 2, 9, 4, p.ivory);
    }
  }
  for (const dx of [1, 35]) {
    r(dx, 13, 9, 19, p.walnut);
    r(dx + 1, 14, 7, 17, t[1]);
    r(dx + 1, 14, 1, 16, t[3]);
    for (let i = 0; i < 4; i++) {
      r(dx + 2, 15 + i * 4, 5, 2, t[2]);
      r(dx + 2, 15 + i * 4, 5, 1, t[3]);
    }
    d(dx + 7, 16, p.gilt);
  }
  r(9, 30, 27, 3, p.ink);
  r(10, 30, 25, 1, p.straw);
  r(5, 32, 35, 5, p.walnut);
  r(5, 32, 35, 2, p.gilt);
  r(6, 34, 33, 1, p.cedar);
  for (let i = -1; i <= 1; i++) l(22, 10, 22 + i * 7, 15, p.timber);
}
function tent(w, role) {
  const { width, layer, primary: t, accent: u } = w;
  layer('Doubled edge stitch', 0, 1, width, 45, -8000, (b) => {
    const { r, l } = b;
    braid(b, 0, 0, width, t, u);
    for (const x of [7, width - 14]) {
      r(x, 7, 7, 38, p.ink);
      r(x + 1, 7, 5, 38, p.timber);
      r(x + 1, 7, 2, 38, p.cedar);
      for (let j = 0; j < 3; j++) l(x, 10 + j * 2, x + 6, 12 + j * 2, p.gilt);
    }
  });
  const center = Math.floor(width / 2);
  if (role === 'map') {
    layer('The pass to the next well', center - 25, 9, 50, 35, -7920, (b) => {
      const { r, d, oval, l } = b;
      r(0, 0, 50, 34, p.walnut);
      r(1, 1, 48, 32, p.gilt);
      for (let y of [0, 30]) {
        r(1, y, 48, 3, p.cedar);
        r(2, y, 46, 1, p.ivory);
      }
      for (let i = 0; i < 5; i++) {
        const x = 6 + i * 8,
          y = 8 + ((i * 13) % 17);
        if (i % 2) oval(x, y, 4, 2, u[2]);
        else {
          l(x - 3, y + 2, x, y - 3, p.cedar);
          l(x + 3, y + 2, x, y - 3, p.cedar);
        }
        if (i) l(x - 8, y > 13 ? y - 13 : y + 4, x, y, p.red);
        d(x, y, p.ink);
      }
    });
  } else if (role === 'seal' || role === 'coffee') {
    layer('Hanging woven in two colours', center - 30, 9, 60, 33, -7920, (b) => {
      const { r, gem } = b;
      r(0, 1, 60, 3, p.cedar);
      for (let i = 0; i < 3; i++) {
        const x = i * 18 + 4,
          n = i === 1 ? 28 : 19;
        r(x, 2, 16, n, p.ink);
        r(x + 1, 2, 14, n - 2, u[1]);
        gem(x + 8, 11, 6, p.straw);
        gem(x + 8, 11, 4, t[2]);
        gem(x + 8, 11, 1, p.ivory);
        for (let dx = 2; dx <= 14; dx += 3) r(x + dx, n + 1, 1, 3, p.gilt);
      }
    });
  } else if (role === 'tools' || role === 'cloth') {
    layer(
      'Braids and coils',
      26,
      7,
      52,
      26,
      -7920,
      (b, i) => {
        const { r, l } = b;
        r(0, 0, 52, 2, p.walnut);
        for (let n = 0; n < 4; n++) {
          const x = 5 + n * 12,
            dx = (n + i) % 4 < 2 ? 0 : 1;
          const tone = n % 2 === 0 ? u : t;
          r(x - 1, 1, 2, 4, p.straw);
          l(x, 3, x - 4 + dx, 11, tone[1]);
          l(x, 3, x + 4 + dx, 11, tone[2]);
          r(x - 4 + dx, 11, 2, 8, tone[1]);
          r(x + 3 + dx, 11, 2, 8, tone[3]);
          r(x - 3 + dx, 18, 7, 2, tone[2]);
          r(x - 4 + dx, 13, 9, 2, p.gilt);
        }
      },
      null,
      4,
      2
    );
  } else if (role !== 'loom') {
    layer('Beyond the tied flap', center - 28, 9, 56, 39, -7900, (b) => {
      const { r, oval, l, d } = b;
      for (let i = 0; i < 37; i++) {
        const k = Math.round(5 + i * 0.54);
        r(28 - k, i, 2 * k, 1, p.ink);
        r(31 - k, i, 2 * k - 6, 1, i < 16 ? p.sky : i < 23 ? p.ivory : p.straw);
      }
      oval(26, 13, 4, 4, p.gilt);
      for (let i = 0; i < 6; i++) {
        l(11 + i * 4, 29 + (i % 3), 23 + i * 3, 23 + (i % 3), p.cedar);
        d(18 + i * 3, 32, p.oak);
      }
      for (let x of [14, 42]) {
        r(x - 9, 23, 18, 4, p.walnut);
        r(x - 8, 24, 16, 1, p.gilt);
      }
    });
  }
  const o = w.place.objects.find((q) => q.name === 'loom');
  if (!o) return;
  layer(
    'New weft',
    o.x + 5,
    o.y + 12,
    54,
    24,
    o.depth + 1,
    (b) => {
      b.r(0, 8, 54, 15, u[1]);
      braid(b, 0, 12, 54, u, t);
      b.r(0, 21, 54, 1, p.straw);
      b.r(30, 5, 14, 3, p.walnut);
      b.r(31, 5, 12, 2, p.oak);
      b.r(36, 5, 6, 2, u[3]);
      b.l(41, 6, 52, 3, p.ivory);
    },
    o
  );
}
export function room(w) {
  const config = rooms[w.place.id];
  if (!config) return;
  const [design, treatment, role] = config;
  if (design === 'poles') {
    tent(w, role);
  } else {
    const lighting = wall(w, design, vista);
    floors(w, treatment, role, lighting);
  }
  desks(w, role);
}
