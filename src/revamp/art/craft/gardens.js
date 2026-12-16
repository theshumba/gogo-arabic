import { paint as p, threads, hash } from './pixel.js';

function blossoms({ r, d, oval, rand }, x, y, w, h, t, berries) {
  oval(x + 1, y + 2, w, h, p.shade, 0.2);
  oval(x, y, w, h, t[0]);
  oval(x, y - 1, w - 1, h - 1, t[1]);
  oval(x - 1, y - 2, w - 2, h - 2, t[2]);
  for (let i = 0; i < Math.floor((w * h) / 3); i++) {
    const dx = rand(2 * w - 6) - w + 3,
      dy = rand(h) - h;
    if (Math.abs(dx) > 0.74 * w && dy < -0.55 * h) continue;
    r(x + dx - 1, y + dy, 3, 2, t[3]);
    d(x + dx - 1, y + dy, t[4]);
    if (berries && i % 5 === 0) {
      r(x + dx, y + dy + 2, 2, 2, p.red);
      d(x + dx, y + dy + 2, p.blush);
    }
  }
}
function orchard(w, o) {
  const tone = o.name === 'pomegranate tree' ? threads.pine : threads.olive;
  w.layer(
    'Fruiting boughs',
    o.x - 2,
    o.y,
    36,
    31,
    o.depth + 0.25,
    (b) => {
      blossoms(b, 17, 16, 16, 11, tone, true);
      blossoms(b, 11, 12, 9, 7, tone, true);
      blossoms(b, 22, 11, 9, 6, tone, true);
      for (let j = 0; j < 6; j++) {
        const x = j * 4 + 6,
          y = 15 + b.rand(8);
        b.oval(x, y, 2, 2, p.walnut);
        b.r(x - 1, y - 1, 3, 3, p.red);
        b.d(x - 1, y - 1, p.ivory);
      }
    },
    o
  );
}
function fir(w, o) {
  const frosted = o.y < 120 || o.name.includes('snow');
  w.layer(
    'Pine boughs',
    o.x - 3,
    o.y - 2,
    38,
    46,
    o.depth + 0.25,
    (b) => {
      const { r, d, rand } = b;
      const t = threads.pine;
      for (let n = 0; n < 4; n++) {
        const extent = 15 - n * 3,
          y = 36 - n * 9;
        for (let j = -extent; j <= extent; j++) {
          const top = y - 14 + Math.round((10 * Math.abs(j)) / extent);
          const h = 6 + Math.max(0, 8 - Math.abs(j)) + rand(3);
          r(19 + j, top, 1, h, t[0]);
          r(19 + j, top + 1, 1, h - 4, j < 2 ? t[2] : t[1]);
          const cap = (frosted ? 3 : 1) + rand(3);
          r(19 + j, top + 1, 1, cap, frosted ? p.mist : t[3]);
          d(19 + j, top, j < 2 ? (frosted ? p.frost : t[4]) : t[1]);
        }
      }
    },
    o
  );
}
function palm(w, o) {
  // The original bent trunk and its ground contact stay in the export.
  const h = o.frame[3],
    height = h > 48 ? 34 : 28;
  const x = Math.min(w.width - 42, Math.max(0, o.x - 5));
  const tones = w.world === 'coast' || w.world === 'palace' ? threads.pine : threads.olive;
  w.layer(
    'A fan of date leaves',
    x,
    o.y - 3,
    42,
    height,
    o.depth + 0.18,
    (b) => {
      const { d, r, l, rand } = b;
      const cx = 18 + rand(4),
        cy = 13 + rand(3);
      for (const side of [1, -1])
        for (let row = 0; row < 4; row++) {
          const span = [14, 19, 17, 9][row];
          const tip = [11, 7, 2, -6][row];
          const lift = [5, 9, 11, 7][row];
          const shade = row < 2 ? 1 : 2;
          let xx = cx,
            yy = cy;
          for (let j = 0; j < span; j++) {
            const frac = j / span;
            const dx = cx + side * j;
            const dy = cy + Math.round(tip * frac - lift * Math.sin(Math.PI * frac));
            const len = Math.max(1, Math.round(4 * Math.sin(Math.PI * frac)) + rand(3));
            l(xx, yy, dx, dy, tones[0]);
            r(dx, dy + 1, 1, len, tones[shade]);
            if (j % 3 !== 1) r(dx, dy + 1, 1, Math.ceil(len * 0.6), tones[shade + 1]);
            d(dx, dy - 1, side < 0 && row > 1 ? tones[4] : tones[shade + 1]);
            xx = dx;
            yy = dy;
          }
        }
      if (h > 48)
        for (let j = 0; j < 6; j++) {
          const dx = cx - 2 + rand(5),
            dy = cy + rand(5);
          r(dx, dy, 2, 3, p.timber);
          d(dx, dy, p.straw);
        }
    },
    o
  );
}
function flowers(w, o) {
  const hedge = o.name === 'hedge' || o.name === 'garden bed';
  const flowers = o.name === 'herb bed' || o.name === 'seedling bed';
  if (!hedge && !flowers) return;
  const t = w.world === 'palace' ? threads.mulberry : threads.olive;
  w.layer(
    'Border of ' + o.name,
    o.x,
    o.y - 2,
    o.frame[2],
    hedge ? 18 : 34,
    o.depth + 0.1,
    ({ d, r, rand }) => {
      if (hedge) {
        for (let n = 1; n < o.frame[2] - 2; n++) {
          const y = rand(3) + 4;
          r(n, y, 1, 6, p.grass);
          r(n, y, 1, 3, p.leaf);
          if (n % 3 === 0) d(n, y, p.lemon);
          if (n % 5 === 0) {
            r(n, y + 1, 2, 2, t[2]);
            d(n, y + 1, p.ivory);
          }
        }
      } else {
        // Keep the original sprouts visible and the dry beds bare.
        for (let x of [2, 59])
          for (let k = 0; k < 3; k++) {
            const y = 7 + k * 8;
            r(x, y, 3, 3, p.timber);
            r(x, y, 3, 1, p.straw);
          }
        if (o.name === 'herb bed')
          for (let j = 0; j < 3; j++)
            for (let i = 0; i < 6; i++) {
              const x = 8 + i * 9,
                y = 7 + 8 * j;
              r(x, y, 4, 4, p.grass);
              r(x - 1, y - 1, 3, 3, p.leaf);
              d(x + 2, y - 2, p.lemon);
            }
      }
    },
    o
  );
}
function treeShadow(w, o, seed) {
  const [, , width, height] = o.frame;
  const cx = o.x + width / 2,
    cy = o.y + height;
  const x = Math.max(0, Math.min(w.width - 48, cx - 14));
  // Only lay down dapple and fallen petals on dry ground.
  if (
    cy + 12 > w.height ||
    w.place.water.some(([a, b]) => Math.abs(a * 16 + 8 - cx) < 43 && Math.abs(b * 16 + 8 - cy) < 20)
  )
    return;
  w.layer(
    'Shade under ' + o.name,
    x,
    cy - 8,
    48,
    20,
    -62000,
    ({ r, d, oval, rand }) => {
      oval(cx - x, 7, 8, 2, p.shade, 0.24);
      for (let i = 0; i < 42; i++) {
        const xx = rand(31) + 8,
          y = rand(10) + 3 + Math.floor(xx / 10);
        r(xx, y, 2 + rand(5), 1 + rand(3), p.shade, 0.07);
        if (i % 7 === 0) d(xx, y - 1, w.world === 'mountain' ? p.mist : p.straw, 0.75);
      }
      if (seed % 2)
        for (let j = 0; j < 4; j++) {
          const xx = rand(28) + 9,
            y = rand(8) + 8;
          r(xx, y, 2, 1, p.grass, 0.75);
          d(xx + 1, y + 1, p.leaf, 0.85);
        }
    },
    o
  );
}
export function garden(w, o) {
  const key = hash(o.name + o.x + ',' + o.y);
  if (o.kind === 'garden' || o.name === 'hedge') flowers(w, o);
  if (o.kind !== 'tree') return;
  if (o.frame[2] === 32 && o.frame[3] === 44) orchard(w, o);
  if (o.name.includes('pine')) fir(w, o);
  if (o.name === 'date palm') palm(w, o);
  if (o.name === 'reading tree' || o.name === 'acacia') {
    w.layer(
      o.name + ' in bloom',
      o.x,
      o.y - 3,
      64,
      34,
      o.depth + 0.15,
      (b) => {
        const tone = w.world === 'camp' ? threads.olive : threads.pine;
        blossoms(b, 31, 18, 22, 10, tone, true);
        blossoms(b, 15, 19, 13, 8, tone, false);
        blossoms(b, 50, 16, 13, 8, tone, true);
      },
      o
    );
  }
  if (key % 3 || o.name !== 'date palm') treeShadow(w, o, key);
}
