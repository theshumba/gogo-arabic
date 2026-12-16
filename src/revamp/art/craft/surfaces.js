import { paint as p, threads } from './pixel.js';
import { textile } from './details.js';

function boards({ r, d, rand }, width, height) {
  for (let y = 45; y < height; y += 8) {
    r(0, y, width, 8, p.walnut);
    for (let x = -rand(34); x < width; x += 38) {
      r(x, y, 37, 7, p.timber);
      r(x, y, 37, 6, p.cedar);
      r(x, y, 37, 6, p.oak, rand(4) * 0.07);
      r(x, y, 37, 1, p.straw, 0.5);
      r(x + 36, y, 1, 7, p.walnut, 0.4);
      for (let i = 0; i < 3; i++)
        r(x + 3 + rand(22), y + 1 + rand(5), 4 + rand(6), 1, i === 0 ? p.straw : p.timber, 0.22);
      d(x + 2, y + 2, p.walnut, 0.65);
      d(x + 34, y + 4, p.walnut, 0.65);
    }
  }
  r(0, 45, width, 4, p.shade, 0.27);
  r(0, 46, width, 8, p.shade, 0.12);
}
export function medallion({ r, d, gem }, x, y, R, t, u) {
  for (let j = -R; j <= R; j++) {
    const half = Math.min(R, Math.round(R * 1.4) - Math.abs(j));
    r(x - half, y + j, half * 2 + 1, 1, t[1], 0.78);
  }
  for (let i = 0; i < 8; i++) {
    const xx = Math.round(x + R * 0.75 * Math.cos((i * Math.PI) / 4));
    const yy = Math.round(y + R * 0.75 * Math.sin((i * Math.PI) / 4));
    gem(xx, yy, 4, t[0]);
    gem(xx, yy, 3, p.gilt);
    gem(xx, yy, 2, i % 2 ? u[2] : t[2]);
    d(xx, yy, p.ivory);
  }
  for (const [j, col] of [t[2], p.gilt, u[1], u[3], p.ivory].entries())
    gem(x, y, R - 7 - 3 * j, col);
}
function mat({ r, d, rand }, x, y, w, h, t) {
  r(x + 1, y + 2, w, h, p.shade, 0.24);
  r(x, y, w, h, p.timber);
  r(x + 1, y + 1, w - 2, h - 2, p.oak);
  for (let j = 2; j < h - 2; j += 2) {
    for (let i = 1; i < w - 2; i += 4) {
      r(x + i + (j % 4 ? 1 : 0), y + j, 2, 1, p.straw, 0.56);
      if (rand(5) === 0) d(x + i, y + j + 1, p.timber, 0.42);
    }
  }
  for (const dx of [2, w - 6]) {
    r(x + dx, y + 1, 4, h - 2, t[1]);
    r(x + dx + 1, y + 1, 2, h - 2, t[3]);
    for (let j = 2; j < h - 2; j += 4) r(x + dx, y + j, 4, 2, t[2]);
  }
}
function tiles({ r, d, rand }, width, height, t, leafy) {
  for (let y = 47; y < height; y += 12) {
    for (let x = 0; x < width; x += 12) {
      r(x, y, 12, 12, p.timber, 0.54);
      r(x, y, 11, 11, p.gilt, 0.8);
      r(x, y, 11, 11, p.ivory, rand(3) * 0.1 + 0.12);
      r(x, y, 11, 1, p.frost, 0.62);
      r(x, y + 10, 11, 1, p.oak, 0.54);
      if (leafy) {
        r(x + 9, y + 9, 5, 5, t[2]);
        d(x + 11, y + 11, p.ivory);
        if (rand(3)) d(x + rand(8), y + rand(8), p.walnut, 0.28);
      }
    }
  }
  r(0, 47, width, 4, p.shade, 0.2);
}
function marble(b, w, t, u) {
  const { width, height } = w,
    { r, gem, d } = b;
  tiles(b, width, height - 16, t, false);
  for (const x of [12, width - 26]) {
    r(x, 47, 14, height - 64, t[0]);
    r(x + 2, 47, 10, height - 64, t[1]);
    for (let y = 51; y <= height - 19; y += 10) {
      gem(x + 7, y, 4, u[2]);
      gem(x + 7, y, 2, p.gilt);
      d(x + 7, y, p.ivory);
    }
  }
}
function hall(b, w) {
  const { r, gem } = b;
  for (const sign of [-1, 1]) {
    const x = w.width / 2 + sign * 44;
    for (let j = 41; j < w.height - 28; j += 12) {
      r(x - 3, j, 7, 12, p.walnut);
      r(x - 2, j, 5, 12, w.primary[2]);
      gem(x, j + 4, 2, p.straw);
      r(x - 2, j + 8, 5, 1, w.accent[3]);
    }
  }
}
function stone(b, w) {
  const { r, rand } = b;
  for (let x = 0; x < w.width; x += 16) {
    r(x + 1, 29, 14, 1, p.ink, 0.34);
    r(x + 1, 30, 14, 1, p.oak, 0.32);
    for (let n = 0; n < 3; n++) r(x + rand(14), 33 + rand(9), 1 + rand(2), 1, p.shade, 0.28);
  }
}
export function floors(w, treatment, role, lighting) {
  const { layer, width, height, world, primary: t, accent: u, place } = w;
  const end = height - 16;
  const door = place.doors.find((o) => o.y === place.height - 1);
  const cx = door ? door.x * 16 + 8 : Math.floor(width / 2);
  const surfaces = place.objects.filter((o) => o.frame[2] === 45 && o.frame[3] === 29);
  const coast = treatment === 'boards';
  const palace = world === 'palace';
  const dark = ['fort-cellar', 'instrument-workshop'].includes(place.id);
  // The great hall has a long central carpet. Its two bindings fit in a
  // single narrow strip and keep us from caching a full empty backdrop.
  if (treatment === 'hall') {
    layer('Gilded carpet bindings', width / 2 - 50, 0, 100, height, -83000, (b) =>
      hall(b, { ...w, width: 100 })
    );
    return;
  }
  layer('Floor in ' + place.label, 0, 0, width, height, -83000, (b) => {
    const { r, d, gem, rand } = b;
    const garden = role === 'garden' || treatment === 'garden';
    if (coast) boards(b, width, end);
    if (palace) marble(b, w, t, u);
    if (garden) tiles(b, width, end, threads.olive, true);
    if (dark) stone(b, w);
    if (treatment === 'inlay' || treatment === 'kiln') {
      const kiln = treatment === 'kiln';
      for (const y of [48, end - 7]) {
        r(0, y, width, 6, p.walnut);
        r(0, y + 1, width, 4, kiln ? p.cedar : t[1]);
        for (let x = 2; x < width; x += 8) {
          gem(x, y + 2, 2, kiln ? p.oak : u[2]);
          d(x, y + 2, kiln ? p.gilt : t[4]);
        }
      }
    }
    if (treatment === 'runner') {
      const x = world === 'library' ? cx - 4 : cx;
      textile(b, x - 18, 48, 37, end - 50, t, u);
      for (const y of [57, end - 11]) {
        gem(x, y, 7, t[1]);
        gem(x, y, 5, p.straw);
        gem(x, y, 4, u[2]);
      }
    }
    if (treatment === 'circle') medallion(b, width / 2, 79, 29, t, u);
    if (treatment === 'compass') {
      const x = role === 'sky' ? 48 : width / 2;
      const y = role === 'sky' ? 86 : 79;
      for (let i = 0; i < 96; i++) {
        const a = (i * Math.PI) / 48;
        const dx = x + Math.round(21 * Math.cos(a)),
          dy = y + Math.round(21 * Math.sin(a));
        r(dx, dy, 1 + (i % 4 === 0), 2, p.straw, 0.65);
      }
      for (let i = 0; i < 12; i++)
        for (const side of [-1, 1]) {
          r(x + side * i, y - 2, 1, 4 - i / 4, p.oak, 0.5);
          r(x - 2, y + side * i, 4 - i / 4, 1, p.straw, 0.5);
        }
    }
    if (treatment === 'rug' || treatment === 'rush') {
      const mats = surfaces.length
        ? surfaces
        : place.objects.filter((o) => o.kind === 'counter' || o.name === 'scale');
      for (const o of mats) {
        const mw = Math.min(width - 8, o.frame[2] + (treatment === 'rug' ? 20 : 14)),
          h = 41;
        const x = Math.max(4, Math.min(width - mw - 4, Math.floor(o.x + (o.frame[2] - mw) / 2)));
        const y = Math.max(48, Math.min(o.y - 8, end - h - 2));
        if (treatment === 'rug') textile(b, x, y, mw, h, t, u);
        else mat(b, x, y, mw, h, t);
      }
    }
    if (garden)
      for (let i = 0; i < 14; i++) {
        const x = 24 + rand(26),
          y = 55 + rand(20);
        r(x, y, 2, 1, i % 3 ? p.leaf : p.blush, 0.8);
        d(x + 1, y + 1, p.grass, 0.45);
      }
    for (const light of lighting) {
      const count = light.w < 22 ? 1 : 3;
      for (let j = 0; j < Math.min(55, end - 48); j++) {
        const dx = Math.round((j + 3) * light.slant);
        const intensity = 0.23 * (1 - j / 55);
        const start = light.x + dx;
        r(start, 48 + j, light.w, 1, p.ivory, intensity);
        if (j % 13 > 1)
          for (let k = 0; k < count; k++)
            r(
              start + 1 + Math.floor((k * light.w) / count),
              48 + j,
              Math.floor(light.w / count) - 2,
              1,
              p.frost,
              intensity * 0.82
            );
      }
    }
    // Each item already casts its own contact shadow. Add direction, lightly.
    for (const o of surfaces) {
      const x = o.x + 4,
        y = o.y + 25;
      if (y >= end) continue;
      for (let i = 0; i < 6; i++) r(x + i, y + i, 38, 1, p.shade, 0.12 - i * 0.012);
    }
    if (!place.id.endsWith('-tent')) {
      for (let i = 0; i < 6; i++) {
        r(i, 40, 1, end - 40, p.shade, 0.16 - i * 0.022);
        r(width - 1 - i, 40, 1, end - 40, p.shade, 0.2 - i * 0.03);
      }
      if (palace || coast) {
        const a = palace ? u : t;
        for (const [x, n] of [
          [0, cx - 12],
          [cx + 12, width - cx - 12],
        ]) {
          r(x, end, n, 13, a[0]);
          r(x, end + 2, n, 10, a[1]);
          r(x, end + 2, n, 1, a[3]);
          r(x, end + 10, n, 1, a[2]);
          for (let j = 6; j < n - 2; j += 10)
            if (palace) {
              gem(x + j, end + 6, 3, a[2]);
              gem(x + j, end + 6, 1, p.gilt);
            } else r(x + j, end + 4, 1, 3, a[3], 0.6);
        }
      }
    }
  });
}
