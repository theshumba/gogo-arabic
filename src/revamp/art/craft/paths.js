import { paint as p } from './pixel.js';

// Feet, runoff and the odd patch of old paving. All these layers go below
// existing doors, scenery, player, targets and tapestries.
export function wornPath(w, points, size = 10, snow = false) {
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1],
      [bx, by] = points[i];
    const left = Math.min(ax, bx) - size * 2,
      top = Math.min(ay, by) - size * 2;
    const dx = bx - ax,
      dy = by - ay;
    const length = Math.round(Math.hypot(dx, dy));
    w.layer(
      'Tread of a familiar path',
      left,
      top,
      Math.abs(dx) + 4 * size,
      Math.abs(dy) + 4 * size,
      -100120,
      ({ r, oval, rand }) => {
        const bg = snow ? p.frost : p.oak;
        for (let j = 0; j < length; j += 6) {
          const x = ax - left + Math.round((j * dx) / length);
          const y = ay - top + Math.round((j * dy) / length);
          const blend = Math.min(
            1,
            (i === 1 ? j + 3 : 21) / 21,
            (i === points.length - 1 ? length - j : 21) / 21
          );
          oval(x + rand(4) - 1, y + rand(4) - 1, size + 3, size, p.walnut, 0.08 * blend);
          oval(x, y - 1, size - 1, size - 1, bg, 0.14 * blend);
          const sx = x + rand(size * 2) - size,
            sy = y + rand(size) - Math.floor(size / 2);
          r(sx, sy, rand(4) + 1, 1, p.walnut, 0.34);
          r(sx - 1, sy - 1, 3, 1, p.ivory, 0.65);
        }
      }
    );
  }
}

export function terrace(w, x, y, width, height, t = w.primary, edge = true) {
  w.layer('Patched paving', x, y, width, height, -100060, ({ r, d, rand }) => {
    for (let dy = 1; dy < height; dy += 9) {
      const off = dy % 2 === 0 ? 7 : 1;
      r(0, dy, width, 9, p.walnut, 0.26);
      for (let k = off; k < width; k += 14) {
        r(k, dy, 13, 8, rand(3) ? p.straw : p.ivory, 0.53);
        r(k, dy, 13, 1, p.ivory, 0.67);
        r(k + 1, dy + 2, rand(4), 1, p.ivory, 0.43);
        if (rand(4) === 1) r(k + rand(7), dy + 5, 2, 1, p.walnut, 0.24);
      }
    }
    if (!edge) return;
    for (const yy of [0, height - 4]) {
      r(0, yy, width, 4, t[0]);
      r(1, yy + 1, width - 2, 2, t[2]);
      for (let j = 3; j < width; j += 4) d(j, yy + 2, p.ivory);
    }
    for (const xx of [0, width - 4]) {
      r(xx, 0, 4, height, t[0]);
      r(xx + 1, 1, 2, height - 2, t[2]);
      for (let j = 3; j < height; j += 4) d(xx + 2, j, p.ivory);
    }
  });
}

export function mosaic(w, x, y, size, t = w.primary, u = w.accent, sides = 8) {
  const rx = size + 5,
    ry = size - 4;
  w.layer(
    'Tiles cut by hand',
    x - rx,
    y - ry,
    2 * rx + 1,
    2 * ry + 1,
    -60200,
    ({ oval, gem, d, r, rand }) => {
      for (const [n, c] of [t[0], p.straw, t[2], u[1], u[2]].entries())
        oval(rx, ry, rx - 2 * n, ry - 2 * n, c);
      const radius = Math.max(3, Math.floor(size * 0.18));
      for (let i = 0; i < sides; i++) {
        const a = (2 * Math.PI * i) / sides;
        const dx = rx + Math.round((rx - 9) * Math.cos(a) * 0.73),
          dy = ry + Math.round((ry - 9) * Math.sin(a) * 0.73);
        gem(dx, dy, radius + 1, t[0]);
        gem(dx, dy, radius, t[3]);
        gem(dx, dy, radius - 2, p.gilt);
        if (radius > 5) {
          gem(dx, dy, radius - 4, t[1]);
          gem(dx, dy, radius - 6, u[3]);
          d(dx, dy, p.ivory);
        }
        for (let j = -1; j <= 1; j++) {
          const angle = a + ((j * Math.PI) / sides) * 0.6;
          d(
            rx + Math.round((rx - 5) * Math.cos(angle)),
            ry + Math.round((ry - 5) * Math.sin(angle)),
            p.ivory
          );
        }
      }
      gem(rx, ry, radius * 2, t[1]);
      gem(rx, ry, radius * 2 - 2, p.gilt);
      gem(rx, ry, radius, t[2]);
      for (let j = -ry + 1; j < ry; j += 5) {
        const len = Math.floor(Math.sqrt(1 - (j / ry) ** 2) * rx);
        r(rx - len, ry + j, 2 * len, 1, p.walnut, 0.23);
        for (let k = -len + 3; k < len; k += 8) r(rx + k, ry + j - 2, 1, 4, p.walnut, 0.14);
      }
      for (let i = 0; i < rx * 2; i++)
        r(rand(rx * 2), rand(ry * 2), rand(3) + 1, 1, p.walnut, 0.19);
    }
  );
}

export function field(w, x, y, width, height, dry = false) {
  w.layer(
    dry ? 'Stargrass and stubble' : 'Clover underfoot',
    x,
    y,
    width,
    height,
    -100080,
    ({ r, d, rand }) => {
      const color = dry ? p.cedar : p.grass,
        light = dry ? p.gilt : p.lemon;
      for (let i = 0; i < (width * height) / 150; i++) {
        const xx = 1 + rand(width - 12),
          yy = 5 + rand(height - 7);
        const span = rand(8) + 3;
        r(xx, yy, span, 2, color, 0.29);
        for (let j = 0; j < span; j += 2) {
          const h = rand(4) + 1;
          r(xx + j, yy - h, 1, h, color, 0.76);
          d(xx + j, yy - h, light, 0.86);
          if (h === 4 && rand(3) === 1)
            r(xx + j - 1, yy - h - 1, 2, 2, rand(2) ? p.ivory : p.straw);
        }
      }
    }
  );
}
