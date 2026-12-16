import { paint as p, threads } from './pixel.js';
import { braid } from './details.js';
import { post } from './canvaswork.js';

const warm = [p.walnut, p.cedar, p.oak, p.straw, p.ivory];
const ivory = [p.walnut, p.oak, p.straw, p.ivory, p.frost];

function lattice({ r, d }, x, y, width, height, t) {
  const centre = Math.floor(width / 2);
  for (let i = 0; i < width; i++) {
    const arch = Math.floor(Math.abs(i - centre) ** 1.5 * 0.42);
    r(x + i, y + arch, 1, height - arch, t[0]);
    if (i && i < width - 1) r(x + i, y + arch + 1, 1, height - arch - 2, t[1]);
    for (let j = arch + 2; j < height - 1; j += 3) {
      if (i % 2 === 1) d(x + i, y + j, p.straw);
    }
  }
  r(x - 1, y + height, width + 2, 2, p.walnut);
  r(x, y + height, width, 1, p.straw);
}

// Light passes through this wooden grille. Each upper room sits on one
// roof beam and leaves the shade over a doorway separate from the roof.
export function screen(w, o, style = 0, t = w.primary, offset = 0) {
  const width = o.frame[2];
  const height = style === 1 ? 40 : 31;
  const span = width >= 96 ? 70 : width >= 80 ? 52 : 45;
  const stone = w.world === 'palace' ? ivory : warm;
  const x = o.x + Math.floor((width - span) / 2) + offset;
  // Shop exports reserve twenty transparent pixels above their top beam.
  // The narrow tower houses and residences carry their roof in that space.
  const house = /house$/.test(o.name) && !/weigh house|school house/.test(o.name);
  const openRoof = o.frame[3] === 80 && !house && !(w.world === 'palace' && width === 80);
  const y = o.y + (openRoof ? 21 : 5) - height;
  if (y < 0) return;
  w.layer(
    'Carved upper room of ' + o.name,
    x,
    y,
    span,
    height + 5,
    -1375,
    (b) => {
      const { r, d, rand } = b;
      r(4, 6, span - 8, height - 5, stone[0]);
      r(5, 7, span - 10, height - 6, stone[3]);
      r(6, 11, 3, height - 10, stone[4]);
      r(span - 12, 11, 7, height - 10, stone[2]);
      for (let xx = 3; xx < span - 7; xx += 9) {
        r(xx, 2, 6, 6, stone[0]);
        r(xx + 1, 2, 4, 4, stone[2]);
        r(xx + 1, 2, 3, 1, stone[4]);
      }
      braid(b, 1, 6, span - 2, t, w.accent);
      for (let j = 11; j < span - 16; j += 12) lattice(b, j, 14, 9, height - 16, t);
      if (style === 1) {
        r(1, height - 6, span - 2, 7, p.walnut);
        r(2, height - 5, span - 4, 5, p.cedar);
        for (let i = 3; i < span - 3; i += 4) r(i, height - 5, 2, 5, p.walnut);
        r(1, height - 6, span - 2, 1, p.gilt);
      } else if (style === 2) {
        for (let n = 0; n < 35; n++) {
          const xx = 4 + rand(span - 6),
            yy = rand(6) + 1;
          r(xx - 2, yy, 5, 4, p.grass);
          r(xx - 1, yy, 3, 2, p.leaf);
          if (rand(3) === 0) d(xx, yy, p.straw);
        }
      }
      r(3, height, span - 6, 2, p.timber);
    },
    o
  );
}

export function cupola(b, cx, base, radius, t, stone = ivory) {
  const { r, d, gem } = b;
  const peak = base - radius - 4;
  r(cx - 1, peak - 5, 3, 10, t[0]);
  gem(cx, peak - 4, 3, t[0]);
  gem(cx, peak - 4, 2, p.gilt);
  for (let j = -radius; j <= radius; j++) {
    const v = Math.abs(j) / radius;
    const h = 1 + Math.round(Math.sqrt(1 - v * v) * radius + 5 * (1 - v) ** 5);
    r(cx + j, base - h, 1, h, t[0]);
    if (v < 1) {
      const shade = j < 0 ? (v < 0.65 ? 4 : 3) : v < 0.35 ? 3 : 2;
      r(cx + j, base - h + 1, 1, Math.max(1, h - 1), stone[shade]);
      if (j % 6 === 0) r(cx + j, base - h + 1, 1, h, stone[Math.max(1, shade - 1)], 0.7);
      d(cx + j, base - h + 1, stone[4]);
    }
  }
  r(cx - radius - 2, base, 2 * radius + 5, 4, t[0]);
  r(cx - radius - 1, base, 2 * radius + 3, 2, t[2]);
  for (let x = -radius + 2; x < radius; x += 4) d(cx + x, base + 1, p.gilt);
}

export function lanterns(w, x, y, span, drop, t = w.primary, u = w.accent, depth = -830) {
  w.layer('Lanterns between the posts', x, y, span + 1, drop + 21, depth, (b) => {
    const { r, d, gem } = b;
    const k = Math.floor(span / 22);
    const height = (i) => Math.round((4 * drop * i * (span - i)) / (span * span));
    for (let i = 0; i <= span; i++) {
      const yy = height(i);
      r(i, yy, 1, 2, p.walnut);
      d(i, yy, p.gilt);
    }
    for (let j = 0; j < k; j++) {
      const xx = Math.round((span * (j + 0.5)) / k),
        yy = height(xx);
      const c = j % 2 ? t : u;
      r(xx, yy, 1, 5, p.walnut);
      gem(xx, yy + 9, 6, c[0]);
      gem(xx, yy + 9, 5, c[2]);
      r(xx - 2, yy + 5, 5, 8, p.oak);
      r(xx - 1, yy + 5, 3, 7, p.gilt);
      r(xx - 1, yy + 6, 1, 5, p.ivory);
      r(xx - 3, yy + 5, 7, 1, c[0]);
      r(xx - 3, yy + 13, 7, 1, c[0]);
      r(xx, yy + 14, 1, 3, p.cedar);
    }
  });
}

export function archway(w, x, y, width, t = w.primary, u = w.accent, depth = -972) {
  w.layer('Paired posts and a pointed arch', x, y, width, 61, depth, (b) => {
    const { r, d } = b;
    for (const xx of [6, width - 7]) post(b, xx, 5, 56, t);
    for (let j = 5; j < width - 5; j++) {
      const f = Math.abs((j - width / 2) / (width / 2));
      const rise = Math.round(11 * Math.sqrt(f));
      const h = 9 + Math.round(18 * f ** 5);
      r(j, 1 + rise, 1, h, t[0]);
      r(j, 2 + rise, 1, h - 3, t[2]);
      r(j, 2 + rise, 1, 1, p.gilt);
      d(j, h + rise - 2, u[3]);
      if (j % 6 === 2) d(j, 5 + rise, p.ivory);
    }
  });
}

export function floralBorder(w, x, y, width, t = w.primary, u = w.accent) {
  w.layer('Glazed border', x, y, width, 23, -57000, (b) => {
    const { r, d, gem } = b;
    r(0, 0, width, 23, t[1]);
    r(0, 1, width, 21, p.gilt);
    r(0, 3, width, 17, t[2]);
    for (let j = 10; j < width - 5; j += 21) {
      gem(j, 11, 8, t[0]);
      gem(j, 11, 7, p.straw);
      gem(j, 11, 6, u[2]);
      for (let k = -1; k <= 1; k++) {
        gem(j + k * 3, 11, 2, t[1]);
        gem(j, 11 + k * 3, 2, t[1]);
      }
      d(j, 11, p.ivory);
      d(j + 10, 11, p.ivory);
    }
    for (let k = 1; k < width; k += 8) r(k, 1, 1, 21, p.shade, 0.17);
  });
}

export function approach(w) {
  const t = { market: threads.brick, library: threads.indigo, palace: threads.plum }[w.world];
  for (const o of w.place.objects) {
    if (o.kind !== 'wall' || o.frame[2] < 128 || o.frame[3] !== 20) continue;
    const span = o.frame[2],
      isPalace = w.world === 'palace';
    const side = o.x < w.width / 2 ? span - 24 : 23;
    w.layer(
      'Tiles of the perimeter',
      o.x,
      o.y,
      span,
      20,
      o.depth + 0.51,
      (b) => {
        const { r, d, rand } = b;
        if (isPalace) r(0, 1, span, 15, p.ivory, 0.56);
        r(0, 11, span, 5, t[1]);
        r(0, 12, span, 2, t[2]);
        for (let i = 0; i < span; i += 6) {
          d(i, 13, p.gilt);
          d(i + rand(4), rand(7) + 4, p.cedar, 0.69);
        }
      },
      o
    );
    if (o.y > 41 && isPalace) {
      w.layer(
        'Arch at the palace threshold',
        o.x + side - 18,
        o.y - 45,
        37,
        63,
        o.depth + 0.8,
        (b) => {
          const { r } = b;
          r(7, 19, 24, 43, p.walnut);
          r(8, 19, 22, 41, p.ivory);
          r(24, 19, 6, 41, p.oak);
          lattice(b, 14, 29, 10, 18, t);
          cupola(b, 18, 26, 14, t);
          braid(b, 6, 50, 25, t, w.accent);
        },
        o
      );
    }
  }
}
