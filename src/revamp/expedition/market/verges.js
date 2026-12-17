import { paint as p, threads } from '../../art/craft/pixel.js';
import { letter, fronds, rolls } from '../../art/craft/details.js';
import { flags } from '../../art/craft/canvaswork.js';
import { panel, bar, barrel, fruit, lamp, wheel, timber, steel } from './tools.js';
const sea = threads.lagoon;
const red = threads.brick,
  olive = threads.olive,
  blue = threads.azure;
const crops = [olive, sea, red, blue];

function bed(b, x, y, s) {
  const { r, d, l, oval } = b;
  const shade = crops[s];
  r(x - 7, y - 7, 14, 8, p.ink);
  r(x - 6, y - 6, 12, 6, p.timber);
  for (let i = -4; i <= 4; i += 3) {
    const yy = y - 10 - Math.floor(3 * Math.cos(i));
    l(x + i, yy, x + i, y - 4, p.grass);
    oval(x + i - 2, yy + 2, 3, 1, olive[3]);
    oval(x + i, yy, 2, 2, shade[3]);
    d(x + i, yy, p.ivory);
  }
  r(x - 6, y - 3, 12, 2, p.oak);
  r(x - 6, y - 3, 8, 1, p.straw);
}
function pottery(b, x, y, t) {
  const { r, d, oval } = b;
  oval(x, y - 5, 6, 6, p.ink);
  oval(x, y - 6, 5, 5, t[2]);
  oval(x - 2, y - 8, 2, 2, t[3]);
  d(x - 3, y - 9, p.ivory);
  r(x - 4, y - 12, 9, 4, p.ink);
  r(x - 4, y - 11, 9, 1, t[4]);
  r(x - 5, y - 5, 11, 2, t[3]);
  r(x - 5, y - 5, 11, 1, t[4]);
}
function wheat(b, x, y) {
  const { r, d, l } = b;
  for (let j = -5; j <= 5; j++) {
    l(x + j, y, x + j, y - 11 - Math.abs(j % 3), p.timber);
    l(x + j - 1, y - 2, x + j, y - 14 - Math.abs(j % 3), j % 2 ? p.straw : p.oak);
    d(x + j - 1, y - 15, p.ivory);
  }
  r(x - 6, y - 6, 12, 2, p.walnut);
  r(x - 6, y - 6, 12, 1, p.red);
}
function ice(b, x, y, t) {
  const { gem, l, d } = b;
  for (let i of [-1, 1]) {
    const xx = x + 3 * i;
    gem(xx, y - 6 + i * 2, 6, t[0]);
    gem(xx, y - 7 + i * 2, 4, t[2]);
    gem(xx - 1, y - 8 + i * 2, 3, t[3]);
    d(xx - 1, y - 9, p.frost);
    l(xx - 1, y - 4, xx, y - 8, t[4]);
  }
}
function place(b, c, x, y, s, index, tick) {
  const { r, d, oval, gem } = b;
  if (c === 0) {
    if (index % 2) fruit(b, x, y - 1, [olive, red, red, blue][s]);
    else bed(b, x, y, s);
  }
  if (c === 1) {
    r(x - 7, y - 2, 14, 3, p.walnut);
    fronds(b, x, y - 1, sea);
  }
  if (c === 2) {
    if (index % 2) pottery(b, x, y - 1, sea);
    else fruit(b, x, y - 1, red);
  }
  if (c === 3) ice(b, x, y - 1, blue);
  if (c === 4) {
    oval(x, y - 4, 7, 4, p.ink);
    oval(x, y - 5, 6, 3, p.cedar);
    r(x - 7, y - 7, 14, 1, p.straw);
    r(x, y - 14, 1, 9, p.walnut);
    for (let i = 0; i < 6; i++) r(x + 1, y - 14 + i, i + 1, 1, index % 2 ? p.ivory : p.blush);
  }
  if (c === 5) pottery(b, x, y - 1, [red, olive, blue, threads.plum][(index + s) % 4]);
  if (c === 6) wheat(b, x, y);
  if (c === 7) {
    if (index % 2) ice(b, x, y - 1, threads.plum);
    else lamp(b, x, y - 7, true, tick);
  }
  if (c === 8) {
    if (index % 2) rolls(b, x - 4, y - 1, sea);
    else bed(b, x, y, s);
  }
  if (c === 9) {
    r(x - 7, y - 5, 14, 5, p.walnut);
    for (let i = 0; i < 3; i++) letter(b, x - 6 + i, y - 5 - i * 2, i % 2 ? red : blue);
  }
  if (c === 10) {
    if (index % 2) wheel(b, x, y - 7, 6, steel, 0.3, 6);
    else barrel(b, x, y - 1);
  }
  if (c === 11) {
    panel(b, x - 7, y - 14, 14, 15, steel);
    r(x - 5, y - 12, 10, 10, sea[2]);
    r(x - 4, y - 6, 8, 3, sea[1]);
    gem(x, y - 7, 3, olive[3]);
    d(x, y - 8, p.ivory);
  }
}
export function garden(b, m, box, tick, tag) {
  const { r } = b,
    { world, season } = m,
    c = world.c;
  const x = box.x * 16,
    y = box.y * 16,
    w = box.w * 16,
    h = box.h * 16;
  const after = m.done & (1 << season);
  const tier = box.h === 1 ? 0 : 1;
  const t = crops[season],
    stone = c === 3 ? blue : c >= 9 ? steel : timber;
  const damp = [1, 4, 7, 8, 11].includes(c);
  const sign = [
    'Fruit racks',
    'Irrigated palms',
    'Glazed water pots',
    'Ice cuts',
    'Model boats',
    'Glazes',
    'Wheat sheaves',
    'Lamp beds',
    'Sails',
    'Open post',
    'Loading bay',
    'Seed cabinet',
  ][c];
  tag(sign, x, y, w, h);
  if (tier) {
    panel(b, x + 1, y, w - 2, h - 1, stone);
    r(x + 3, y + 2, w - 6, h - 6, damp ? sea[1] : t[1]);
    r(x + 4, y + 4, w - 8, h - 12, damp ? sea[2] : t[2]);
    for (let u = x + 4; u < x + w - 4; u += 4)
      for (let v = y + 5; v < y + h - 12; v += 4) r(u, v, 3, 1, damp ? sea[3] : t[3], 0.45);
    if (damp)
      for (let j = 0; j < box.w; j++)
        r(x + 5 + 16 * j, y + 9 + ((j + tick) % 13), 6, 1, p.mist, 0.66);
    bar(b, x + 2, y + h - 6, w - 4, stone);
    if (h > 36) {
      for (let xx of [x + 4, x + w - 4]) {
        r(xx - 1, y + 2, 3, 13, p.walnut);
        r(xx, y + 2, 1, 13, p.straw);
      }
      if (w >= 32) flags(b, x + 4, y + 2, w - 8, 3, t, red);
    }
  } else {
    r(x + 1, y + 7, w - 2, 8, p.ink);
    r(x + 2, y + 8, w - 4, 5, stone[2]);
    r(x + 2, y + 8, w - 4, 1, stone[4]);
  }
  for (let i = 0; i < box.w; i++) {
    const xx = x + 8 + 16 * i;
    const kind = (i + box.k + m.local + season) % 4;
    if (tier && i % 2 === 0) bed(b, xx, y + h - 17, season);
    if (after && kind === 0) lamp(b, xx, y + h - 12, true, tick);
    else place(b, c, xx, tier ? y + h - 7 : y + h - 4, season, i + box.k, tick);
  }
}
