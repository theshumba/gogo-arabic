// Native 32px cabinet niches. A quiet brass outline on the empty shelf,
// then the actual colours of the local craft when the invitation is won.
import { workbench, paint as p, threads } from '../../art/craft/pixel.js';

const styles = [
  'brick',
  'olive',
  'plum',
  'lagoon',
  'pine',
  'azure',
  'mulberry',
  'indigo',
  'pine',
  'indigo',
];
const cache = new Map();
function make(b, i, won) {
  const { r, d, l, oval, gem } = b;
  const t = threads[styles[i]],
    gold = [p.ink, p.walnut, p.cedar, p.oak, p.gilt, p.ivory];
  const neutral = [p.ink, p.walnut, p.timber, p.cedar, p.oak, p.straw];
  const [edge, dark, mid, light, glow, shine] = won ? gold : neutral;
  const enamel = won ? t : [p.ink, p.walnut, p.timber, p.cedar, p.oak];
  r(0, 0, 32, 40, p.ink);
  r(1, 1, 30, 38, p.cedar);
  r(1, 1, 30, 1, p.straw);
  r(2, 3, 28, 33, p.walnut);
  r(3, 4, 26, 31, p.ink);
  oval(16, 17, 12, 12, enamel[0]);
  r(4, 17, 25, 16, enamel[0]);
  if (won) {
    for (let j = 0; j < 5; j++)
      r(5 + j * 5, 16 - Math.min(j, 4 - j) * 4, 3, 16 + Math.min(j, 4 - j) * 4, enamel[1], 0.55);
    for (let [x, y] of [
      [7, 12],
      [24, 8],
      [26, 21],
      [5, 22],
    ])
      gem(x, y, 1, glow);
  }
  for (let x of [2, 29]) {
    r(x, 4, 1, 31, p.oak);
    d(x, 6, p.ivory);
  }
  r(1, 32, 30, 3, p.timber);
  r(1, 32, 30, 1, p.oak);
  r(7, 28, 18, 5, edge);
  r(8, 29, 16, 3, mid);
  r(10, 29, 12, 1, glow);
  r(12, 27, 8, 2, dark);
  r(11, 34, 10, 4, edge);
  r(12, 35, 8, 2, light);
  r(13, 35, 4, 1, shine);
  if (i === 0 || i === 9) {
    for (let s of [-1, 1]) {
      oval(16 + s * 7, 14, 5, 5, edge);
      oval(16 + s * 7, 14, 4, 4, light);
      oval(16 + s * 7, 14, 2, 3, enamel[0]);
      d(16 + s * 9, 11, shine);
    }
    r(14, 17, 5, 11, dark);
    r(15, 19, 3, 9, light);
    r(15, 20, 1, 6, glow);
    oval(16, 27, 6, 1, mid);
    oval(16, 26, 5, 1, glow);
    for (let k = 0; k < 12; k++) {
      const a = 8 - Math.floor((k * k) / 22);
      r(16 - a, 9 + k, a * 2 + 1, 1, edge);
      r(17 - a, 9 + k, a * 2 - 1, 1, i === 0 ? light : enamel[2]);
      r(17 - a, 9 + k, a, 1, i === 0 ? glow : enamel[3]);
      d(18 - a, 9 + k, shine);
    }
    r(7, 8, 19, 3, mid);
    r(7, 8, 19, 1, shine);
    gem(16, 14, 4, enamel[1]);
    gem(16, 14, 3, i ? enamel[4] : enamel[2]);
    d(15, 13, shine);
  } else if (i === 1 || i === 7) {
    for (let k = 0; k < 20; k++) {
      const a = i === 1 ? Math.min(10, 19 - k + (k < 12 ? 4 : 1)) : Math.min(k, 19 - k);
      r(16 - a, 7 + k, 2 * a + 1, 1, light);
      if (k > 1 && a > 1) r(18 - a, 7 + k, 2 * a - 3, 1, enamel[2]);
    }
    if (i === 1) {
      oval(16, 17, 5, 5, enamel[1]);
      oval(16, 16, 4, 4, glow);
      r(16, 10, 1, 4, dark);
      r(17, 10, 3, 2, enamel[4]);
      d(14, 14, shine);
    } else
      for (let x of [-3, 3])
        for (let y of [-3, 3]) {
          gem(16 + x, 16 + y, 2, enamel[4]);
          d(16 + x, 16 + y, shine);
        }
    r(6, 7, 21, 1, shine);
  } else if (i === 2 || i === 4) {
    for (let x of [8, 24]) r(x, 7, 2, 22, dark);
    r(7, 8, 19, 2, light);
    r(7, 8, 19, 1, shine);
    for (let k = -6; k <= 6; k++) {
      const h = i === 2 ? 16 - Math.abs(k) : 10 + Math.abs(k);
      r(16 + k, 10, 1, h, enamel[2]);
      d(16 + k, 10 + h, glow);
      d(16 + k, 11 + h, light);
      d(16 + k, 10, shine);
      d(16 + k, 11 + Math.abs(k), enamel[4]);
      d(16 + k, 14 + Math.abs(k), glow);
    }
    gem(16, 16, 2, enamel[4]);
  } else if (i === 3 || i === 6) {
    for (const [radius, c] of [
      [11, edge],
      [10, light],
      [9, glow],
      [8, mid],
      [7, enamel[1]],
      [6, enamel[2]],
    ])
      oval(16, 17, radius, radius, c);
    for (let k = 0; k < 8; k++) {
      const x = Math.sin((Math.PI * k) / 4),
        y = Math.cos((Math.PI * k) / 4);
      if (i === 3) l(16, 17, 16 + x * 8, 17 + y * 8, glow);
      gem(16 + x * 7, 17 + y * 7, 1, i === 3 ? light : glow);
    }
    gem(16, 17, 4, mid);
    gem(16, 17, 3, glow);
    d(15, 16, shine);
  } else if (i === 5) {
    r(15, 6, 2, 19, light);
    l(14, 8, 6, 22, glow);
    for (let k = 0; k < 10; k++) r(17 + k, 8 + k, 1, 13 - k, k % 4 ? shine : enamel[3]);
    for (let k = 0; k < 5; k++)
      r(5 + k * 2, 22 + k, 23 - 4 * k, 1, [glow, mid, enamel[3], light, mid][k]);
    r(16, 6, 6, 2, enamel[3]);
  } else {
    for (let x of [11, 21, 16]) {
      const y = x === 16 ? 7 : 12;
      for (let h = 0; h < 3; h++)
        for (let k = 0; k < 6; k++) {
          const a = Math.floor((k * (h + 2)) / 4);
          r(x - a, y + h * 4 + k, 2 * a + 1, 1, k === 0 || k < 2 ? shine : enamel[4 - h]);
        }
    }
    r(15, 21, 2, 6, glow);
    oval(16, 27, 9, 1, light);
    oval(16, 26, 8, 1, shine);
  }
}
export function prize(index, won) {
  const key = index * 2 + Number(won);
  if (!cache.has(key)) {
    const w = workbench({ id: 'away-trophy-' + key }, 'oasis');
    w.layer('Prize', 0, 0, 32, 40, 0, (b) => make(b, index, won));
    cache.set(key, w.extras[0].canvas);
  }
  return cache.get(key);
}
