// A static, native-scale layer shared by the lineup map and the actual run.
// Live gates, decoded stops, season timer, lamps and runners paint above it.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { post, flysheet, flags, ochre, linen } from '../../art/craft/canvaswork.js';
import { braid } from '../../art/craft/details.js';
import { tile, xy, siteAt } from '../court.js';
import { ground } from './maps.js';

const colours = [
  // shade, lawn, glint, tread, worn edge, chalk
  ['36533c', '75a450', 'b9ca54', 'efbd72', 'af7149', 'fff1ab'],
  ['5c503a', 'a2b653', 'dfd66e', 'f7c173', 'ad5c3e', 'ffe7ae'],
  ['365346', '719e6d', 'acd56b', 'd8986a', '994c43', 'ffe3ad'],
  ['254158', '318c89', '6cb893', 'e2ae68', '945344', 'fff1b4'],
  ['304666', '508778', '89ba88', 'e7bc8c', '855154', 'ffecb8'],
  ['265177', '4696a7', '85c9aa', 'cf8650', '753d3f', 'ffe88e'],
  ['793739', 'c96c4d', 'f6a853', 'f7c473', 'aa583e', 'ffe8a7'],
  ['5b4759', 'ce896d', 'ffcc86', 'ffe69b', 'ad6449', 'fffad6'],
  ['304569', '578ea2', 'acc6c5', 'd6e9d4', '7b939f', 'ffffff'],
  ['38446a', '749dcb', 'a9d8d0', 'e8f8ef', '7194b8', 'ffffff'],
].map((row) => row.map((key) => '#' + key));
const fabrics = [
  'olive',
  'brick',
  'plum',
  'lagoon',
  'pine',
  'azure',
  'mulberry',
  'indigo',
  'pine',
  'indigo',
];
const trim = [
  'brick',
  'olive',
  'indigo',
  'mulberry',
  'azure',
  'brick',
  'olive',
  'lagoon',
  'brick',
  'plum',
];
const cache = new Map();
function tree(b, x, y, u, fruit = true) {
  const { oval, r, d, gem, rand } = b;
  r(x - 2, y, 5, 16, p.walnut);
  r(x - 1, y, 2, 14, p.cedar);
  for (const [a, v, h] of [
    [0, 0, 12],
    [-10, 4, 7],
    [10, 6, 8],
    [-2, 7, 10],
  ]) {
    oval(x + a, y + v, h, h, u[0]);
    oval(x + a, y + v - 1, h - 1, h - 1, u[1]);
    oval(x + a, y + v - 3, h - 1, h - 3, u[2]);
    for (let i = 0; i < 7; i++) r(x + a + rand(h) - h / 2, y + v - rand(h - 2), 2, 1, u[3]);
    if (fruit) {
      gem(x + a, y + v, 3, p.timber);
      gem(x + a, y + v - 1, 2, fruit === 2 ? p.oak : p.blush);
      d(x + a - 1, y + v - 2, p.ivory);
      r(x + a, y + v - 4, 2, 1, u[4]);
    }
  }
}
function pine({ r, d }, x, y, h) {
  r(x - 1, y - 6, 3, 7, p.walnut);
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < h; i++) {
      const a = Math.round(i * (0.4 + k * 0.12)),
        v = y - 2 * h + Math.floor((k * h) / 2) + i - 1;
      r(x - a, v, a * 2 + 1, 1, threads.pine[0]);
      r(
        x - a + 1,
        v,
        a * 2 - 1,
        1,
        i < h * 0.55 ? p.frost : i < h * 0.7 ? p.mist : threads.pine[2]
      );
      if (i > h * 0.65) d(x - a + 1, v, threads.pine[3]);
    }
}
function sail({ l, r, d }, x, y, w, h, t) {
  r(x - 1, y, 3, h + 1, p.walnut);
  r(x, y + 1, 1, h, p.straw);
  l(x - w, y + h - 3, x, y, p.ink);
  for (let i = 1; i < w; i++) {
    const a = y + Math.round((h * i) / w),
      b = y + h - Math.round((w - i) / 4);
    if (b <= a) continue;
    r(x + i, a, 1, b - a + 1, t[0]);
    r(x + i, a + 1, 1, b - a - 1, i % 7 < 2 ? t[3] : t[4]);
    d(x + i, b, t[1]);
  }
  for (let i = 0; i < 3; i++)
    r(x - w + i * 2, y + h + i, 2 * w - 4 * i, 1, i === 1 ? p.oak : p.walnut);
}
function wheels({ l, oval, r, d }, x, y, u) {
  oval(x, y, 14, 14, p.walnut);
  oval(x, y, 12, 12, p.oak);
  oval(x, y, 10, 10, u[1]);
  for (let i = 0; i < 12; i++) {
    const a = Math.cos((Math.PI * i) / 6),
      v = Math.sin((Math.PI * i) / 6);
    l(x, y, x + 12 * a, y + 12 * v, p.straw);
    r(x + 13 * a - 2, y + 13 * v - 1, 5, 3, p.walnut);
    r(x + 13 * a - 2, y + 13 * v - 1, 4, 1, p.oak);
  }
  oval(x, y, 4, 4, p.ink);
  oval(x, y, 3, 3, p.cedar);
  d(x - 1, y - 1, p.ivory);
}
function arcade(b, x, y, height, t, u) {
  const { r, oval, gem } = b;
  r(x - 12, y, 24, height, p.oak);
  r(x - 11, y, 21, height, p.straw);
  oval(x, y + 11, 10, 10, t[1]);
  r(x - 10, y + 10, 21, height - 10, t[1]);
  oval(x, y + 13, 8, 9, t[0]);
  r(x - 8, y + 13, 17, height - 13, t[0]);
  r(x - 11, y + 4, 1, height - 4, p.ivory);
  r(x + 10, y + 8, 2, height - 8, p.cedar);
  for (let j = 0; j < 3; j++) r(x - 12, y + height - j * 2, 24, 1, j === 1 ? p.ivory : p.cedar);
  r(x, y + 1, 1, 12, p.oak);
  gem(x, y + 12, 4, u[2]);
  gem(x, y + 12, 2, p.ivory);
}
function skyline(b, m, t, u) {
  const { r, d, oval, gem, l, rand } = b;
  const n = m.garden;
  const line = (y) => [p.straw, p.oak, p.cedar, p.timber][y % 4];
  r(0, 0, 400, 32, t[0]);
  r(0, 208, 400, 32, u[0]);
  for (const k of [0, 208])
    for (let j = 0; j < 130; j++) r(rand(400), k + rand(32), 2 + rand(8), 1, t[j % 5], 0.4);
  // North and south each have a working frontage. Clock remains centred.
  for (const y of [0, 208])
    for (let i = 0; i < 2; i++) {
      const x = i ? 222 : 0,
        team = i ? threads.azure : ochre;
      if (n === 0) {
        for (let a = 0; a < 7; a++) tree(b, x + 9 + a * 26, y + rand(5) + 7, t);
        if (y)
          for (let j = 0; j < 5; j++) {
            const a = x + 12 + j * 33;
            r(a, y + 17, 24, 13, p.walnut);
            for (let k = 0; k < 3; k++) r(a + 1, y + 18 + k * 4, 22, 2, p.oak);
            for (let k = 0; k < 7; k++)
              gem(a + 2 + k * 3, y + 17 - rand(4), 2, k % 2 ? p.blush : p.gilt);
          }
        else flags(b, x, 8, 175, 5, team, u);
      } else if (n === 1) {
        for (let j = 0; j < 6; j++) {
          const a = x + 13 + j * 30;
          arcade(b, a, y, 28, t, u);
          if (j % 2 === 0) tree(b, a, y + 9, u, 2);
        }
        braid(b, x, y + (y ? 23 : 0), 176, t, u);
      } else if (n === 2) {
        for (let j = 0; j < 8; j++) {
          const a = x + j * 23;
          post(b, a, y, 29, u);
          r(a, y + 5, 23, 3, p.oak);
          for (let k = 0; k < 10; k++) {
            const v = a + rand(23),
              h = y + rand(6);
            oval(v, h, 4, 4, threads.olive[1]);
            oval(v - 1, h - 1, 3, 3, threads.olive[3]);
          }
          for (let k = 0; k < 2; k++)
            for (let q = 0; q < 4; q++) {
              const v = a + 7 + k * 8 + (q % 2) * 2,
                h = y + 9 + q * 3;
              oval(v, h, 3, 3, t[0]);
              oval(v, h, 2, 2, t[2]);
              d(v - 1, h - 1, t[4]);
            }
        }
      } else if (n === 3 || n === 4) {
        for (let j = 0; j < 4; j++) {
          const a = x + 4 + 44 * j;
          if ((j + i + (y ? 1 : 0)) % 2 === 0 && n === 3) wheels(b, a + 18, y + 13, t);
          else if (n === 4 && j % 2 === 0) {
            for (let h = 0; h < 19; h++) {
              const v = a + rand(39),
                k = y + rand(12);
              l(v, y + 28, v + 4, k, threads.pine[3]);
              r(v + 3, k, 3, 6, p.cedar);
              r(v + 3, k, 1, 5, p.straw);
            }
          } else {
            post(b, a, y + 3, 25, t);
            post(b, a + 36, y + 3, 25, t);
            flysheet(b, a - 3, y - 1, 43, 12, 21, j % 2 ? t : team, u, n - 3);
          }
        }
      } else if (n === 5) {
        for (let j = 0; j < 33; j++)
          r(x + rand(165), y + 18 + rand(12), 3 + rand(10), 1, threads.lagoon[3], 0.75);
        for (let j = 0; j < 4; j++)
          sail(b, x + 19 + 45 * j, y + 1 + rand(3), 18, 22, j % 2 ? linen : team);
      } else if (n === 6) {
        for (let j = 0; j < 3; j++) {
          const a = x + 60 * j;
          post(b, a + 4, y + 3, 26, t);
          post(b, a + 54, y + 3, 26, t);
          flysheet(b, a, y, 59, 16, 29, j === 1 ? u : t, ochre, 2);
          r(a, y + 24, 60, 3, p.walnut);
          r(a, y + 24, 60, 1, p.gilt);
        }
      } else if (n === 7) {
        for (let j = 0; j < 7; j++) arcade(b, x + 10 + 25 * j, y, 28, j % 2 ? t : u, team);
        braid(b, x, y + (y ? 22 : 0), 176, t, u);
      } else if (n === 8) {
        for (let j = 0; j < 17; j++) pine(b, x + 11 * j, y + 26, rand(5) + 10);
        if (!y) flags(b, x, 6, 172, 5, u, team);
      } else {
        for (let j = 0; j < 8; j++) {
          const a = x + j * 22,
            h = y + rand(7);
          for (let k = 0; k < 22; k++) {
            const v = h + Math.abs(k - 10);
            r(a + k, v, 1, y + 32 - v, t[k < 11 ? 1 : 2]);
            r(a + k, v, 1, 3, p.frost);
            r(a + k, v + 3, 1, 2, p.mist);
          }
          for (let k = 0; k < 3; k++) r(a + 5 + k * 5, h + 13, 3, 6, k % 2 ? p.oak : p.ivory);
        }
      }
    }
  // The two ends are set back behind low rails. Team entrances pick up
  // the same fabrics as the coloured tabs beneath the runners.
  for (const y of [27, 208]) {
    r(0, y, 400, 5, p.ink);
    r(0, y + 1, 400, 2, p.cedar);
    r(0, y + 1, 400, 1, p.straw);
    for (let x = 0; x < 400; x += 16) {
      r(x + 2, y - 1, 4, 7, p.walnut);
      r(x + 2, y, 3, 2, p.oak);
    }
  }
  for (let a = 0; a < 2; a++) {
    const x = a ? 384 : 0,
      team = a ? threads.azure : ochre;
    r(x, 30, 16, 180, p.ink);
    for (let j = 0; j < 11; j++) {
      const y = 32 + 16 * j;
      r(x + 1, y, 14, 15, team[1]);
      r(x + 2, y, 12, 12, team[2]);
      r(x + 2, y, 12, 1, team[4]);
      if (j >= 3 && j <= 7) {
        gem(x + 7, y + 7, 6, team[0]);
        gem(x + 7, y + 7, 4, team[3]);
        gem(x + 7, y + 7, 2, p.ivory);
      } else if (n < 3) {
        oval(x + 8, y + 7, 6, 6, threads.olive[2]);
        oval(x + 6, y + 5, 3, 4, threads.olive[3]);
        gem(x + 9, y + 7, 2, p.blush);
      } else for (let k = 0; k < 3; k++) r(x + 3, y + 4 + k * 3, 10, 1, line(k));
    }
  }
  for (let h of [0, 211]) {
    for (let dx of [-20, 20]) post(b, 200 + dx, h, 28, t);
    r(183, h, 35, 28, u[1]);
    r(186, h, 29, 28, t[0]);
    if (h) {
      for (let j = 0; j < 3; j++) {
        const y = h + 6 + j * 7;
        r(187, y, 27, 4, p.oak);
        r(187, y, 27, 1, p.straw);
        r(187, y + 4, 27, 1, p.timber);
      }
    } else {
      oval(200, 12, 12, 12, p.ink);
      oval(200, 12, 11, 11, p.oak);
      oval(200, 12, 9, 9, p.ivory);
      for (let j = 0; j < 12; j++)
        d(200 + 8 * Math.sin((Math.PI * j) / 6), 12 + 8 * Math.cos((Math.PI * j) / 6), p.walnut);
    }
  }
}
function pad(b, x, y, fast) {
  const { r, l, d } = b;
  if (fast) {
    r(x + 1, y + 2, 14, 13, p.walnut);
    r(x + 1, y + 1, 14, 12, p.gilt);
    r(x + 2, y + 2, 12, 10, threads.lagoon[1]);
    const s = x < 200 ? 1 : -1;
    for (let offset of [-3, 2])
      for (let j = -3; j <= 3; j++) {
        const a = x + 7 + s * (offset + 2 - Math.abs(j));
        r(a, y + 7 + j, 2, 1, Math.abs(j) < 2 ? p.ivory : p.gilt);
      }
  } else {
    for (let j = 0; j < 3; j++) {
      const v = y + 4 + j * 4;
      l(x + 1, v - 1, x + 5, v + 1, p.walnut);
      l(x + 5, v + 1, x + 10, v - 1, p.walnut);
      l(x + 10, v - 1, x + 14, v + 1, p.walnut);
      for (let i of [3, 4, 10, 11]) d(x + i, v + 1, p.straw);
    }
  }
}
function barrier(b, m, cell, t, u) {
  const { r, d, gem, oval, rand } = b;
  const [x, y] = xy(cell).map((v) => v * 16);
  const n = m.garden,
    has = (d) => m.blocked.has(cell + d);
  const a = x + (has(-1) ? 0 : 1),
    w = 16 - (a - x) - (has(1) ? 0 : 1);
  const h = y + (has(-25) ? 0 : 1),
    v = 16 - (h - y) - (has(25) ? 0 : 1);
  r(x, y, 16, 16, p.ink);
  if (n <= 2 || n === 8) {
    const g = n === 8 ? threads.pine : threads.olive;
    r(a, h, w, v, g[0]);
    r(a, h, w, v - 3, g[1]);
    for (let j = 0; j < 8; j++) {
      const xx = x + 4 + rand(8),
        yy = y + 1 + rand(9);
      oval(xx, yy, 4, 3, g[1]);
      oval(xx - 1, yy - 1, 3, 3, g[2]);
      r(xx - 2, yy - 3, 3, 1, n === 8 ? p.mist : g[3]);
    }
    if (n !== 8) {
      gem(x + 6, y + 7, 2, n === 2 ? t[2] : n === 0 ? p.blush : p.oak);
      d(x + 5, y + 6, p.ivory);
    } else r(a, h, w, 2, p.frost);
  } else if (n === 6 || n === 7) {
    r(a, h, w, v, t[1]);
    r(a, h, w, v - 3, p.cedar);
    r(a, h - 1, w, v - 5, n === 6 ? t[2] : u[2]);
    r(a, h - 1, w, 1, p.straw);
    for (let j = 0; j < 3; j++) r(a + 2 + j * 4, h, 1, v - 7, n === 6 ? p.oak : p.mist, 0.6);
    if (!has(25)) for (let j = 0; j < 4; j++) d(x + 2 + j * 4, y + 13, p.ivory);
  } else {
    r(a, h, w, v, p.deep);
    r(a, h + 2, w, v - 2, n === 9 ? threads.indigo[1] : threads.lagoon[1]);
    for (let i = 0; i < 4; i++)
      r(x + rand(10) + 1, y + 4 + rand(9), 2 + rand(3), 1, i % 2 ? p.sky : p.mist);
    if (!has(-25)) r(x, y, 16, 2, n === 9 ? p.mist : p.oak);
    if (!has(25)) r(x, y + 14, 16, 1, p.ivory);
    if (!has(-1)) r(x, y + 1, 1, 14, p.ink);
    if (!has(1)) r(x + 15, y + 1, 1, 14, p.ink);
    if (n === 4) {
      oval(x + 6, y + 8, 4, 2, threads.olive[1]);
      oval(x + 6, y + 7, 4, 2, threads.olive[3]);
      gem(x + 7, y + 6, 2, p.ivory);
    }
  }
}
function draw(b, m, season) {
  const { r, d, oval, gem, rand } = b;
  const [shadow, grass, glint, tread, edge, chalk] = colours[m.garden];
  const t = threads[fabrics[m.garden]],
    u = threads[trim[m.garden]];
  r(0, 0, 400, 240, grass);
  for (let x = 1; x <= 23; x++)
    for (let y = 2; y <= 12; y++) {
      const a = x * 16,
        h = y * 16,
        cell = tile(x, y);
      r(a, h, 16, 16, glint, (x + y) % 2 ? 0.16 : 0.05);
      if (m.garden === 5 || m.garden === 7 || m.garden === 9)
        for (let i = 0; i < 2; i++) {
          r(a, h + 8 * i, 16, 1, shadow, 0.3);
          r(a + 2 + i * 8, h + i * 8, 1, 8, shadow, 0.3);
          r(a + 3 + i * 8, h + 1 + i * 8, 4, 1, glint, 0.42);
        }
      for (let k = 0; k < 7; k++)
        r(a + rand(14), h + rand(15), 1 + rand(3), 1, k % 2 ? glint : shadow, 0.42);
      // Opening paths and detours stay legible through every cut.
      if (m.blocked.has(cell)) continue;
      if (y === 3 || y === 7 || y === 11 || x === 6 || x === 18 || siteAt(cell) >= 0) {
        const horizontal = y === 3 || y === 7 || y === 11;
        for (let k = 0; k < 16; k++) {
          const xx = horizontal ? a + k : a,
            yy = horizontal ? h : h + k;
          const strip = (o, s, c, alpha = 1) =>
            horizontal ? r(xx, yy + o, 1, s, c, alpha) : r(xx + o, yy, s, 1, c, alpha);
          const d = m.garden < 3 ? rand(3) : 1;
          strip(d - 2, 20 - d, edge, 0.75);
          strip(d - 1, 18 - d, tread);
          strip(rand(15), 2, rand(2) ? chalk : edge, 0.32);
          if (m.garden === 5 && k % 4 === 0) {
            strip(0, 16, edge);
            strip(1, 14, chalk, 0.32);
          }
        }
        if (horizontal && x !== 6 && x !== 18) {
          r(a + 2, h + 1, 9, 1, chalk, 0.8);
          r(a + 2, h + 14, 9, 1, chalk, 0.8);
        }
      }
    }
  for (const y of [56, 120, 184]) {
    for (let side of [-1, 1]) {
      const cx = 200 + side * 24;
      r(cx - 16, y - 24, 32, 48, tread);
      for (let j = 0; j < 2; j++) {
        const k = y + (j ? 1 : -1) * 17;
        r(cx - 13, k, 26, 1, edge, 0.6);
        gem(cx, k, 2, t[2]);
        d(cx, k, chalk);
      }
      for (let i = 0; i < 4; i++) oval(cx, y, 15 - i, 14 - i, [edge, chalk, edge, tread][i]);
      for (const s of [-1, 1]) gem(cx + s * 8, y, 2, u[2]);
      gem(cx, y, 6, edge);
      gem(cx, y, 5, chalk);
      gem(cx, y, 3, tread);
    }
  }
  for (const cell of m.blocked) barrier(b, m, cell, t, u);
  for (const set of [m.fast, m.slow])
    for (const cell of set) {
      const [x, y] = xy(cell);
      pad(b, x * 16, y * 16, set === m.fast);
    }
  skyline(b, m, t, u);
  const tint = [null, p.straw, p.cedar, p.deep][season];
  if (tint) r(0, 0, 400, 240, tint, 0.06);
}
export function pitchFloor(id, season = 0) {
  const key = id * 4 + season;
  if (!cache.has(key)) {
    if (cache.size >= 8) cache.delete(cache.keys().next().value);
    const w = workbench({ id: 'pitch-' + key }, 'oasis');
    w.layer('Ground', 0, 0, 400, 240, 0, (b) => draw(b, ground(id), season));
    cache.set(key, w.extras[0].canvas);
  }
  return cache.get(key);
}
