// Vegetable habits from the seed's actual food group. Plants always fit a
// 16px cell in the field, the cookbook ingredient rail or the seed drawer.
import { foodGroup } from './nursery.js';
import { inks } from './pixels.js';
import { fruitSkin, defaultRind } from './groveArt.js';
import { rowFor, extraCrop } from './cropArt.js';

const {
  ink,
  pine,
  leaf,
  lime,
  green,
  cream,
  edge,
  sand,
  red,
  blush,
  gold,
  ochre,
  linen,
  plum,
  violet,
  glint,
} = inks;
const hues = {
  Beetroot: plum,
  Onion: sand,
  Shallot: blush,
  Radish: glint,
  Carrot: '#f28329',
  Turnip: linen,
  Parsnip: cream,
  Tomato: red,
  'Sweet pepper': green,
  Aubergine: violet,
  Courgette: leaf,
  Cucumber: green,
  Corn: gold,
  Broccoli: leaf,
  Cauliflower: cream,
  Kohlrabi: lime,
  Cabbage: green,
  Leek: leaf,
  Chard: leaf,
  Strawberry: red,
  Raspberry: blush,
  Blueberry: violet,
};
function shadeOf(name, kind) {
  const tone = fruitSkin(name);
  return tone === defaultRind ? hues[kind] || tone : tone;
}
export function seedHead(t, g, asset, seed, x, y, stage) {
  const { r, line, dot, oval, gem } = t;
  const { name, family } = seed;
  const kind = foodGroup(name),
    grown = stage === 5,
    lift = stage - 2;
  const variant = kind !== name;
  const tone = shadeOf(name, kind);
  const native = rowFor(seed);
  const atlas = () => g.drawImage(asset, stage * 16, native * 32, 16, 16, x - 8, y - 15, 16, 16);
  if (stage === 2) {
    if (asset && native != null) atlas();
    else extraCrop(t, seed, x, y, stage);
    return;
  }
  if (['Broccoli', 'Cauliflower', 'Kohlrabi'].includes(kind)) {
    for (const dir of [-1, 1]) {
      oval(x + dir * 3, y - 4, 3, 4, pine);
      oval(x + dir * 3, y - 5, 2, 3, leaf);
      line(x, y - 2, x + dir * 4, y - 7, green);
    }
    if (stage >= 4) {
      const head = kind === 'Kohlrabi';
      for (const [u, v] of head
        ? [[x, y - 5]]
        : [
            [x - 3, y - 9],
            [x + 3, y - 9],
            [x, y - 11],
          ]) {
        const c = grown ? tone : green;
        oval(u, v, lift, lift, ink);
        oval(u, v - 1, lift - 1, lift - 1, c);
        dot(u - 1, v - 2, kind === 'Broccoli' ? lime : glint);
      }
      if (head) {
        line(x, y - 9, x - 2, y - 13, leaf);
        line(x, y - 9, x + 3, y - 14, green);
      }
    }
    return;
  }
  if (
    (kind === 'Chard' ||
      kind === 'Cabbage' ||
      kind === 'Kale' ||
      kind === 'Lettuce' ||
      kind === 'Spinach') &&
    (variant || native == null)
  ) {
    const c = grown && /red|purple/i.test(name) ? plum : leaf;
    const bar = /rainbow|red/i.test(name) ? blush : lime;
    for (const d of [0, -1, 1]) {
      const u = x + d * 3,
        v = y - 4 - lift + (d === 0 ? -1 : 1);
      const h = kind === 'Cabbage' ? lift : lift + 2;
      oval(u, v, lift, h, pine);
      oval(u, v - 1, lift - 1, h - 1, c);
      line(x, y - 1, u, v - h + 1, bar);
      dot(u - 1, v - h + 2, green);
    }
    return;
  }
  if (variant && ['Tomato', 'Sweet pepper', 'Aubergine', 'Cucumber', 'Courgette'].includes(kind)) {
    const tall = kind === 'Tomato' || kind === 'Cucumber';
    const long =
      /plum|marzano|roma|grape|japanese/i.test(name) || ['Courgette', 'Cucumber'].includes(kind);
    if (tall) {
      r(x - 1, y - 14, 2, 14, edge);
      r(x - 1, y - 14, 1, 12, sand);
    }
    for (const k of [-1, 1]) {
      const h = 5 + lift * 2 + k;
      line(x, y, x + 3 * k, y - h, leaf);
      oval(x + 2 * k, y - h, 3, 2, pine);
      oval(x + 3 * k, y - h - 1, 2, 1, green);
      oval(x + 3 * k, y - 5, 3, 2, leaf);
      r(x + 2 * k, y - 6, 2, 1, lime);
      if (stage === 4) gem(x + 3 * k, y - h + 2, cream);
      if (!grown) continue;
      const u = x + 3 * k,
        v = y - h + 5;
      if (/cherry|grape/i.test(name)) {
        for (let j = 0; j < 3; j++) {
          const a = u + (j === 0 ? 2 : -1),
            b = v + 2 - j * 2;
          gem(a, b, edge);
          r(a - 1, b - 1, 2, 2, tone);
          dot(a - 1, b - 1, blush);
        }
      } else {
        const w = long ? 2 : 3,
          h = long || kind === 'Aubergine' ? 4 : 3;
        oval(u, v, w, h, ink);
        oval(u, v - 1, w - 1, h - 1, tone);
        dot(u - 1, v - 2, cream);
        r(u - 1, v - h, 3, 1, lime);
        if (kind === 'Sweet pepper') r(u, v - 1, 1, 3, leaf);
      }
    }
    return;
  }
  if (
    variant &&
    ['Carrot', 'Beetroot', 'Turnip', 'Parsnip', 'Radish', 'Onion', 'Leek'].includes(kind)
  ) {
    const pointed = ['Carrot', 'Leek', 'Parsnip'].includes(kind);
    for (const k of [-1, 1]) {
      const u = x + k * 3,
        v = y - 5;
      for (const a of [-1, 0, 1]) {
        const tx = u + a * 3,
          ty = v - 3 - lift * 2 + Math.abs(a);
        line(u, v, tx, ty, pine);
        line(u + k, v, tx + k, ty, green);
        dot(tx, ty, lime);
      }
      if (!grown) continue;
      if (pointed) {
        r(u - 2, v, 5, 2, edge);
        r(u - 1, v + 2, 3, 2, edge);
        dot(u, v + 4, edge);
        r(u - 2, v, 4, 2, tone);
        r(u - 1, v + 2, 2, 2, tone);
      } else {
        oval(u, v + 1, 3, 3, edge);
        oval(u, v, 2, 2, tone);
        r(u - 1, v + 2, 3, 1, linen);
      }
      dot(u - 1, v - 1, glint);
    }
    return;
  }
  if (family === 'Grain' && (native == null || variant)) {
    const shade = /black|brown|red/i.test(name) ? tone : gold;
    const head = /oat|rice|millet/i.test(name);
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 2,
        v = y - 3 - lift * 3 + Math.abs(j);
      line(x + j, y, u, v, grown ? edge : pine);
      line(x + j + 1, y, u + 1, v + 2, grown ? ochre : leaf);
      if (stage < 4) continue;
      const d = j < 0 ? -1 : 1;
      for (let k = 0; k < 4; k++) {
        const a = u + (head ? d * Math.floor(k / 2) : d * (k % 2)),
          b = v + k;
        r(a, b, 2, 2, grown ? shade : green);
        dot(a, b, grown ? glint : lime);
      }
    }
    return;
  }
  if (family === 'Herbs' && /mint|basil|sage|thyme|rosemary|oregano/i.test(kind)) {
    const c = /purple|red|dark/i.test(name) ? violet : green;
    const slender = /thyme|rosemary/i.test(kind);
    for (let j = -1; j <= 1; j++) {
      const u = x + j * 4;
      for (let k = 0; k <= lift; k++) {
        const v = y - 2 - k * 3 + Math.abs(j);
        r(u, v, 1, 3, pine);
        const dx = u + (k % 2 ? 1 : -1);
        oval(dx, v, slender ? 1 : 2, 1, leaf);
        r(dx - 1, v - 1, slender ? 2 : 3, 1, c);
        dot(dx, v - 1, lime);
      }
      if (grown && !j) gem(u, y - 13, /sage|rosemary/i.test(kind) ? violet : cream);
    }
    return;
  }
  if (asset && native != null) atlas();
  else extraCrop(t, seed, x, y, stage);
}
