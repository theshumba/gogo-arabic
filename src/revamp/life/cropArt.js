import { inks } from './pixels.js';
import { foodGroup } from './nursery.js';
const { ink, edge, cream, gold, leaf, pine, green, lime, violet, rust, red, linen, sand, plum } =
  inks;
// Native 16px frames. The row order is the one in the licensed crop atlas.
const atlasRows = [
  [/^wheat$|rye|barley|oat$|spelt|millet|emmer|einkorn|triticale/i, 0],
  [/tomato$|tomatillo/i, 1],
  [/carrot$|parsnip/i, 2],
  [/aubergine/i, 3],
  [/corn$|maize/i, 4],
  [/pumpkin$|squash|marrow/i, 5],
  [/radish|turnip$|daikon/i, 6],
  [/cabbage|lettuce|kale/i, 7],
  [/cucumber|courgette/i, 8],
  [/jalape|poblano|shishito|padrón/i, 9],
  [/^red pepper/i, 10],
  [/orange pepper|yellow pepper|banana pepper/i, 11],
  [/sweet pepper|green pepper/i, 12],
  [/watermelon/i, 13],
  [/sunflower seed/i, 14],
  [/garlic|shallot/i, 15],
  [/potato|yam/i, 16],
  [/strawberry/i, 17],
  [/^beetroot$|^golden beet|^chioggia beet/i, 18],
  [/leek|spring onion/i, 20],
  [/onion/i, 19],
  [/grape$/i, 21],
];
export function rowFor(seed) {
  const base = foodGroup(seed.name);
  const name =
    ['Sweet pepper', 'Onion', 'Beetroot'].includes(base) && !seed.cultivar ? seed.name : base;
  return atlasRows.find(([re]) => re.test(name))?.[1];
}
export function extraCrop(t, seed, x, y, stage) {
  const { r, line, oval, sprig, dot, gem } = t;
  const family = seed.family,
    name = seed.name;
  const level = stage - 2;
  if (!level) {
    sprig(x, y, 3);
    return;
  }
  const ripe = stage === 5;
  if (family === 'Pulses') {
    r(x - 4, y - 11, 1, 11, edge);
    r(x + 4, y - 11, 1, 11, edge);
    r(x - 4, y - 10, 9, 1, sand);
    for (const side of [-1, 1]) {
      const u = x + side * 3;
      line(u, y, u, y - 4 - level * 2, pine);
      oval(u + side, y - 3 - level, 2, 1, leaf);
      oval(u + side, y - 3 - level * 2, 2, 1, green);
      if (ripe) {
        r(u - side, y - 8, 2, 5, lime);
        dot(u - 2 * side, y - 4, gold);
      }
    }
  } else if (family === 'Fruit') {
    const tone = /blue|black|currant|blackberry/i.test(name)
      ? violet
      : /raspberry|berry/i.test(name)
        ? red
        : gold;
    for (let k = -1; k <= 1; k++) {
      const v = y - 2 - level - (k ? 0 : 2),
        u = x + 4 * k;
      line(x, y, u, v, edge);
      oval(u, v, 3, 2, pine);
      oval(u, v - 1, 2, 2, green);
      if (ripe) {
        gem(u + 1, v + 1, tone);
        dot(u, v, cream);
      }
    }
  } else if (family === 'Roots') {
    if (ripe) {
      oval(x, y - 2, 4, 2, edge);
      oval(x, y - 3, 3, 2, linen);
      dot(x - 1, y - 4, cream);
    }
    sprig(x, y - 3, level + 3);
  } else if (family === 'Grain') {
    for (let k = -2; k <= 2; k++) {
      const u = x + k * 2,
        v = y - level * 3 - (k % 2);
      line(x + k, y, u, v, pine);
      if (ripe) for (let i = 0; i < 4; i++) dot(u + (i % 2), v + i, gold);
    }
  } else if (family === 'Nuts and seeds') {
    line(x, y - 1, x, y - 6 - level * 2, edge);
    for (let k = -1; k <= 1; k++) {
      const u = x + 4 * k,
        v = y - 4 - level - (k ? 0 : 3);
      oval(u, v, 3, 3, leaf);
      oval(u, v - 1, 2, 2, lime);
      if (ripe) {
        oval(u, v + 2, 1, 2, rust);
        dot(u, v + 1, cream);
      }
    }
  } else {
    for (const a of [-1, 1]) {
      sprig(x + a * 2, y - 1, level + 2);
      if (ripe && family === 'Herbs') gem(x + a * 2, y - 9, a < 0 ? cream : plum);
    }
    if (ripe && family === 'Leaves') {
      oval(x, y - 3, 4, 3, pine);
      oval(x, y - 4, 3, 3, green);
      line(x, y - 2, x, y - 6, lime);
    }
    dot(x, y, ink);
  }
}
