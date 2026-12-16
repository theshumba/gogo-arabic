// A climate has a family resemblance, while individual habitats use
// different silhouettes. All of these spots were already solid in country().
import { paint as p, threads } from '../../art/craft/pixel.js';
import { families } from '../regions.js';

const profiles = [
  'orchard:olive spruce:pine bamboo:olive old:brick',
  'bamboo:pine fern:lagoon roots:olive cap:mulberry',
  'salt:azure dune:brick quartz:lagoon dune:mulberry palm:olive dune:plum',
  'quartz:azure quartz:indigo shelf:azure spruce:azure vent:pine',
  'fan:mulberry fern:pine shelf:indigo vent:azure palm:pine arcade:lagoon salt:lagoon',
  'vent:brick dune:plum quartz:indigo vent:olive',
  'grain:olive roots:olive dune:olive grain:brick fern:lagoon roots:pine meadow:mulberry',
  'quartz:plum cap:lagoon cart:brick vent:mulberry shelf:azure',
  'arcade:lagoon mast:azure quartz:pine dune:indigo old:azure',
  'arcade:indigo cart:plum glass:indigo shade:mulberry mast:lagoon',
  'mast:brick glass:lagoon cart:olive arcade:azure old:indigo',
  'mast:plum glass:brick shelf:lagoon quartz:pine cart:mulberry arcade:indigo dune:plum',
];
export const profilesByType = Object.fromEntries(
  families.flatMap((family, c) =>
    family.map((kind, n) => [kind.type, profiles[c].split(' ')[n].split(':')])
  )
);
export function replaceCrown(world, obj) {
  return obj.type === 'crown' && (world.id + 7 * obj.x + obj.y) % 4 < 2;
}
export function verge(b, world, j, border) {
  const { r, oval, l, d, gem, rand } = b;
  const [kind, hue] = profilesByType[world.type];
  const t = threads[hue],
    a = 15,
    y = 46;
  const h = 22 + 3 * j;
  oval(17, 44, 11, 3, p.shade, 0.36);
  if (kind === 'spruce' || kind === 'orchard' || kind === 'grain' || kind === 'palm') {
    border(b, { spruce: 3, orchard: 0, grain: 6, palm: 2 }[kind], j);
    return;
  }
  if (['quartz', 'salt', 'dune', 'shelf'].includes(kind)) {
    for (let side of [-1, 1]) {
      const x = a + side * 5,
        height = (kind === 'salt' ? 10 : kind === 'shelf' ? 14 : h) - side * 4;
      for (let row = 0; row < height; row++) {
        const w = Math.min(8, Math.round(1 + (8 * row) / height) + (kind === 'quartz' ? 0 : 4));
        const yy = y - height + row;
        r(x - w, yy, w * 2, 1, t[0]);
        r(x - w + 1, yy, w - 1, 1, kind === 'salt' ? p.mist : t[3]);
        r(x, yy, w - 1, 1, t[1]);
        if (kind === 'dune' && row % 5 === 2) r(x - w + 1, yy, w * 2 - 2, 1, p.oak, 0.6);
        if (kind === 'quartz' && row > 1) r(x - w + 1, yy, 1, 1, t[4]);
        if (kind === 'shelf' && row < 3) r(x - w, yy, w * 2, 1, p.mist);
      }
      if (kind === 'salt' || kind === 'quartz') gem(x, y - height, 1, p.ivory);
    }
  } else if (kind === 'roots' || kind === 'old') {
    for (let k of [-1, 1]) {
      l(a, y - h + 4, a + 10 * k, y - h - 5, p.walnut);
      l(a + 1, y - h + 5, a + 10 * k + 1, y - h - 4, p.cedar);
      l(a, y - 11, a + k * 11, y, p.walnut);
      l(a, y - 11, a + k * 11, y - 1, p.oak);
      if (kind === 'roots') {
        oval(a + k * 6, y - h - 3, 9, 7, t[0]);
        oval(a + k * 6, y - h - 4, 8, 6, t[2]);
        oval(a + k * 6 - 1, y - h - 5, 6, 4, t[3]);
      }
    }
    r(a - 2, y - h, 6, h, p.walnut);
    r(a - 1, y - h, 2, h, p.cedar);
    r(a - 2, y - h, 5, 2, p.oak);
  } else if (kind === 'bamboo' || kind === 'fern' || kind === 'fan' || kind === 'meadow') {
    for (let k = -2; k <= 2; k++) {
      const x = a + 5 * k,
        top = y - (kind === 'meadow' ? 8 + rand(8) : h - 4 * Math.abs(k) + rand(4));
      if (kind === 'bamboo') {
        r(x, top, 3, y - top, t[1]);
        r(x, top, 1, y - top, p.leaf);
        for (let z = y - 6; z > top; z -= 7) {
          r(x - 1, z, 4, 1, p.lemon);
          l(x, z, x - 4, z - 3, t[3]);
        }
      } else {
        l(a, y, x, top, t[0]);
        l(a + 1, y, x + 1, top, t[2]);
        for (let v = top; v < top + 8; v += 4) {
          const xx = x - (k > 0 ? 1 : -1);
          l(xx, v, xx + 3, v - 3, t[3]);
          l(xx, v + 1, xx - 3, v - 2, t[2]);
        }
        if (kind === 'meadow') {
          gem(x, top, 3, t[3]);
          d(x, top, p.ivory);
        }
        if (kind === 'fan') r(x - 1, top - 2, 3, 3, p.blush);
      }
    }
  } else if (kind === 'vent' || kind === 'cap') {
    for (let k of [-1, 1, 0]) {
      const x = a + k * 8,
        top = y - h + 9 * Math.abs(k);
      r(x - 3, top, 7, y - top, t[0]);
      r(x - 2, top, 4, y - top, kind === 'cap' ? p.straw : t[1]);
      if (kind === 'cap') {
        oval(x, top - 1, 7, 5, p.ink);
        oval(x, top - 2, 6, 4, t[2]);
        oval(x - 2, top - 4, 3, 2, t[3]);
        d(x + 1, top - 2, p.ivory);
      } else {
        oval(x, top, 4, 2, t[2]);
        r(x - 2, top - 1, 4, 1, p.gilt);
        r(x - 2, top - 6, 3, 2, p.ivory, 0.45);
        d(x + 1, top - 9, p.frost);
      }
    }
  } else if (kind === 'cart' || kind === 'shade') {
    for (let dx of [-8, 8]) {
      r(a + dx, y - 24, 2, 23, p.walnut);
      oval(a + dx, y - 3, 3, 3, p.ink);
      gem(a + dx, y - 3, 1, p.straw);
    }
    r(4, y - 13, 24, 9, t[0]);
    r(5, y - 12, 22, 6, p.cedar);
    l(5, y - 12, 26, y - 7, p.straw);
    if (kind === 'shade') {
      for (let n = 0; n < 7; n++) r(2 + n * 4, y - 26, 4, 10, n % 2 ? p.gilt : t[3]);
      r(2, y - 27, 28, 2, p.ink);
      r(2, y - 18, 28, 2, t[0]);
    } else
      for (let n = 0; n < 3; n++) {
        r(6 + n * 7, y - 19, 6, 8, t[1]);
        r(7 + n * 7, y - 18, 4, 6, t[3]);
      }
  } else if (kind === 'mast') {
    r(10, y - 3, 12, 3, p.ink);
    r(14, y - h, 4, h, t[0]);
    r(15, y - h, 1, h, t[3]);
    for (let n = 0; n < 4; n++) {
      r(10 + n, y - h + n * 5, 12 - 2 * n, 3, t[2]);
      r(10 + n, y - h + n * 5, 9 - n * 2, 1, p.mist);
    }
    gem(16, y - h - 3, 2, p.gilt);
  } else {
    r(6, y - h, 20, h, t[0]);
    r(7, y - h + 1, 18, h - 3, t[1]);
    if (kind === 'arcade') oval(16, y - h + 2, 9, 6, t[2]);
    for (let col = 0; col < 3; col++)
      for (let row = y - h + 3; row < y - 4; row += 6) {
        const x = 8 + 6 * col;
        r(x, row, 4, 4, t[2]);
        r(x, row, 3, 2, rand(4) === 0 ? p.gilt : t[3]);
        d(x, row, t[4]);
      }
  }
}
