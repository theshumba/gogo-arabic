import { inks, tools, ornament, swatch } from '../life/pixels.js';
import { ports, harbour, point, at, ground, sector, span, depth } from './quays.js';
import { stall, colours, bracket, article } from './quayShop.js';
import { model } from './atelier.js';
const {
  ink,
  night,
  oak,
  sand,
  edge,
  cream,
  glint,
  gold,
  ochre,
  linen,
  stone,
  shade,
  water,
  air,
  sea,
  pine,
  jade,
  leaf,
  green,
  lime,
  plum,
  rust,
  red,
  blush,
  light,
} = inks;
const tileInk = {
  nightFilter: '#201f647a',
  eveningFilter: '#81353732',
  overWater: '#2881a8',
  waterDark: '#245a86',
  waterBlue: '#319baf',
  waterLight: '#5ecac7',
  paving: ['#dec89e', '#eed8ac', '#d4c189', '#e7b685', '#dbb17a', '#eac492'],
  joins: ['#c59b79', '#dab786', '#bf966a', '#cc976a', '#bb8a58', '#d6a573'],
  edge: ['#f4dbb1', '#f7eac4', '#ebd6a0', '#f5cfa0', '#f2c78a', '#f8daae'],
  lawn: '#99b457',
  moss: '#779345',
  grass: '#b2cc6e',
  dirt: '#d9bb7a',
  leafShadow: '#4f782e',
  lateGlow: '#ffcc665c',
  poolGlow: '#83e8ed60',
  rest: '#e8ded1',
};
export const lights = ['Morning', 'Late afternoon', 'Lantern light'];
function square(t, a, b, x, y, frame) {
  const { r, dot, gem } = t;
  const region = sector(a, b),
    kind = ground(at(a, b));
  const seed = (a * 93 + b * 59 + a * b * 19) % 317;
  if (kind === 'water') {
    const deep = a > 0 && b > 0 && a < span - 1 && b < depth - 1;
    r(x, y, 16, 16, deep ? tileInk.overWater : tileInk.waterDark);
    for (let i = 0; i < 3; i++) {
      const xx = x + 1 + ((seed + i * 7 + Math.floor(frame / 3)) % 9),
        yy = y + 3 + i * 5;
      r(xx, yy, 3 + (seed % 3), 1, deep ? tileInk.waterBlue : tileInk.overWater);
      if ((seed + frame + i) % 7 < 3) r(xx + 2, yy - 1, 2, 1, deep ? water : sea);
      if ((frame + seed * 31 + i * 9) % 31 <= 1) gem(xx, yy - 1, air);
    }
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const n = a + dx,
        m = b + dy;
      if (n < 0 || n >= span || m < 0 || m >= depth || ground(at(n, m)) === 'water') continue;
      const u = x + (dx > 0 ? 13 : 0),
        v = y + (dy > 0 ? 13 : 0);
      r(u, v, dx ? 3 : 16, dy ? 3 : 16, sea);
      r(u + (dx > 0 ? 1 : 0), v + (dy > 0 ? 1 : 0), dx ? 2 : 16, dy ? 2 : 16, water);
      dot(u + 1 + (dx ? 0 : seed % 13), v + 1 + (dy ? 0 : seed % 13), glint);
    }
    return;
  }
  if (kind === 'board') {
    const horizontal = a % 24 === 0 || a % 24 === 23;
    r(x, y, 16, 16, oak);
    for (let i = 0; i < 4; i++) {
      const u = horizontal ? x + 4 * i : x,
        v = horizontal ? y : y + 4 * i;
      r(u, v, horizontal ? 3 : 16, horizontal ? 16 : 3, i % 2 ? ochre : sand);
      dot(u + 1, v + 1, edge);
      dot(u + (horizontal ? 1 : 14), v + (horizontal ? 14 : 1), edge);
      r(
        u + (horizontal ? 0 : 4),
        v + (horizontal ? 4 : 0),
        horizontal ? 1 : 6,
        horizontal ? 6 : 1,
        i % 2 ? sand : linen
      );
    }
    if (horizontal) {
      if (ground(at(a, b - 1)) === 'water') r(x, y, 16, 2, edge);
      if (ground(at(a, b + 1)) === 'water') r(x, y + 14, 16, 2, edge);
    } else {
      if (ground(at(a - 1, b)) === 'water') r(x, y, 2, 16, edge);
      if (ground(at(a + 1, b)) === 'water') r(x + 14, y, 2, 16, edge);
    }
    return;
  }
  if (kind === 'mosaic' || kind === 'runner') {
    const tint = kind === 'runner' ? plum : region ? sea : swatch(13);
    const secondary = kind === 'runner' ? rust : region ? water : swatch(10);
    r(x, y, 16, 16, tint);
    for (let i = 0; i < 8; i++)
      for (const sign of [-1, 1]) {
        for (const n of [-1, 1]) {
          dot(x + 7 + i * sign, y + 7 + (7 - i) * n, kind === 'runner' ? gold : cream);
          if (i < 5) dot(x + 7 + i * sign, y + 7 + (4 - i) * n, secondary);
        }
      }
    gem(x + 7, y + 7, kind === 'runner' ? blush : secondary);
    if (ground(at(a - 1, b)) !== kind) r(x, y, 1, 16, ochre);
    if (ground(at(a + 1, b)) !== kind) r(x + 15, y, 1, 16, ochre);
    if (ground(at(a, b - 1)) !== kind) r(x, y, 16, 1, gold);
    if (ground(at(a, b + 1)) !== kind) r(x, y + 15, 16, 1, gold);
    return;
  }
  if (kind === 'track' || kind === 'pier') {
    r(x, y, 16, 16, oak);
    for (let i = 0; i < 3; i++) {
      const xx = x + 1 + i * 5;
      r(xx, y, 4, 16, i % 2 ? ochre : sand);
      dot(xx + 1, y + 2, edge);
      dot(xx + 2, y + 12, edge);
      r(xx, y + 5 + (seed % 3), 1, 4, linen);
    }
    if (kind === 'track')
      for (const j of [2, 11]) {
        r(x, y + j, 16, 3, ink);
        r(x, y + j + 1, 16, 1, stone);
      }
    return;
  }
  if (kind === 'garden') {
    const { lawn, moss, grass } = tileInk;
    r(x, y, 16, 16, lawn);
    for (let i = 0; i < 4; i++) {
      const u = x + 2 + ((seed + i * 3) % 12),
        v = y + 2 + ((seed + i * 7) % 12);
      r(u - 1, v + 1, 3, 1, moss);
      dot(u, v, grass);
      dot(u + 1, v - 1, grass);
      if ((seed + i) % 13 === 0) {
        gem(u, v - 1, seed % 2 ? cream : blush);
        dot(u, v - 1, gold);
      }
    }
    return;
  }
  const body = tileInk.paving[region],
    crack = tileInk.joins[region],
    lit = tileInk.edge[region];
  r(x, y, 16, 16, body);
  if (kind === 'rim') {
    const horizontal = [1, 22].includes(b % 24);
    for (let i = 0; i < 4; i++) {
      const u = x + (i % 2) * 8,
        v = y + Math.floor(i / 2) * 8;
      r(u, v, 8, 8, crack);
      r(u, v, 7, 7, lit);
      r(u + 1, v + 1, 6, 6, body);
      if (i === 0 || i === 3) r(u + 2, v + 2, 3, 3, colours[region][2]);
    }
    const h = horizontal ? y + ([1].includes(b % 24) ? 0 : 13) : y;
    const k = horizontal ? x : x + (a % 24 === 1 ? 0 : 13);
    r(k, h, horizontal ? 16 : 3, horizontal ? 3 : 16, stone);
    return;
  }
  for (let i = 0; i < 2; i++) {
    const yy = y + i * 8;
    r(x, yy + 7, 16, 1, crack);
    r(x + (i ? 8 : 0), yy, 1, 7, crack);
    r(x + (i ? 9 : 1), yy, 6, 1, lit);
  }
  if (seed % 3 === 0) r(x + 2 + (seed % 8), y + 4, 3, 1, lit);
  if (kind === 'rough') {
    for (let i = 0; i < 3; i++) {
      const a = x + 1 + i * 4,
        b = y + 2 + (i % 2 ? 5 : 0);
      r(a, b + 1, 6, 4, edge);
      r(a + 1, b, 4, 4, stone);
      r(a + 1, b, 3, 1, cream);
      dot(a + 4, b + 2, ochre);
    }
    r(x + 5, y + 13, 3, 1, ochre);
  }
}
function greenery(t, o, x, y, frame) {
  const { r, box, dot, line, oval, gem, shadow } = t;
  const tint = o.quarter === 3 ? blush : o.quarter === 2 ? rust : gold;
  if (o.kind === 'tree') {
    const large = o.w === 3;
    const cx = x - (large ? 0 : 8);
    oval(cx, y - 4, large ? 20 : 15, 4, shade);
    r(cx - 4, y - 23, 9, 22, edge);
    r(cx - 2, y - 20, 5, 18, oak);
    r(cx - 2, y - 13, 1, 7, sand);
    r(cx + 2, y - 14, 2, 9, ochre);
    for (const side of [-1, 1]) {
      line(cx, y - 17, cx + side * 9, y - 28, edge);
      line(cx, y - 16, cx + side * 9, y - 27, oak);
      line(cx + 2 * side, y - 5, cx + 7 * side, y - 1, edge);
    }
    const sway = (frame + o.id) % 13 === 2 ? 1 : 0;
    for (const [u, v, z] of [
      [0, 28, 12],
      [-11, 25, 10],
      [11, 25, 10],
      [0, 20, 9],
      [-6, 34, 8],
      [6, 34, 8],
      [0, 39, 7],
    ]) {
      const k = large ? z : z - 2;
      const a = cx + Math.round(u * (large ? 1 : 0.62)) + (v > 30 ? sway : 0),
        b = y - v;
      oval(a, b, k, k - 1, pine);
      oval(a, b - 1, k - 1, k - 2, leaf);
      oval(a - 1, b - 3, k - 2, k - 4, green);
      for (let j = -k + 3; j <= k - 3; j += 4) {
        const d = b + Math.round((j * j) / k) - 4;
        r(a + j - 1, d, 3, 1, leaf);
        r(a + j - 1, d - 2, 2, 1, lime);
        dot(a + j + 1, d - 1, lime);
      }
      if ((u + o.id) % 3) {
        gem(a + 1, b + 1, tint);
        dot(a + 1, b, cream);
        dot(a + 1, b + 3, leaf);
      }
    }
    return;
  }
  const w = o.w === 2 ? 28 : 12,
    u = x - Math.floor(w / 2) - (o.w === 2 ? 8 : 0);
  shadow(u, y - 3, w);
  box(u, y - 8, w, 7, o.kind === 'bed' ? ochre : swatch(12));
  r(u + 2, y - 6, w - 4, 1, cream);
  for (let i = 2; i < w - 1; i += 3) {
    const d = y - 9 - ((i + o.id) % 3);
    oval(u + i, d + 1, 2, 2, pine);
    gem(u + i, d - 1, green);
    if (i % 2 === 0) {
      gem(u + i, d - 2, i % 4 ? cream : tint);
      dot(u + i, d - 2, gold);
    }
  }
}
function fixtures(t, o, x, y) {
  const { box, r, oval, gem, shadow, dot, line } = t;
  const w = o.w === 3 ? 40 : 28,
    u = x - (o.w === 3 ? 0 : 8);
  const a = u - w / 2;
  shadow(a, y - 3, w, 3);
  if (o.kind === 'column') {
    box(u - 10, y - 6, 21, 6, stone);
    box(u - 7, y - 36, 15, 31, cream, edge);
    for (let j = 0; j < 4; j++) {
      box(u - 7, y - 13 - j * 6, 15, 5, sea, jade);
      gem(u, y - 11 - j * 6, air);
    }
    box(u - 10, y - 39, 21, 6, gold);
    for (let j = 0; j < 7; j++) r(u - 9 + j, y - 38 - j, 19 - 2 * j, 1, j === 6 ? gold : jade);
  }
  if (o.kind === 'bookcase') {
    box(a, y - 41, w, 40, oak);
    for (let i = 0; i < 4; i++) {
      const v = y - 38 + i * 9;
      box(a + 2, v, w - 4, 9, edge);
      for (let j = 0; j < 7; j++) {
        const c = swatch((j + 7 * i) % 18);
        r(a + 3 + j * 3, v + 1, 2, 7, c);
        dot(a + 3 + j * 3, v + 2, cream);
      }
    }
    box(a - 1, y - 44, w + 2, 5, ochre);
  }
  if (o.kind === 'coach') {
    for (const v of [-12, 12]) {
      oval(u + v, y - 8, 7, 7, ink);
      oval(u + v, y - 8, 6, 6, ochre);
      oval(u + v, y - 8, 4, 4, edge);
      gem(u + v, y - 8, cream);
    }
    box(a, y - 30, w, 21, red);
    box(a + 1, y - 31, w - 2, 14, cream);
    for (let j = 0; j < 3; j++) {
      box(a + 4 + 11 * j, y - 30, 10, 12, night);
      r(a + 5 + 11 * j, y - 29, 5, 10, swatch(11));
      r(a + 7 + 11 * j, y - 28, 1, 7, water);
    }
    r(a + 2, y - 14, w - 4, 2, ochre);
    box(a, y - 34, w, 5, edge);
    gem(u, y - 13, gold);
  }
  if (o.kind === 'cargo') {
    for (let i = 0; i < 2; i++) {
      const xx = a + 2 + i * (w / 2 - 1),
        width = w / 2 - 3;
      for (let j = 0; j < (i === 1 ? 3 : 2); j++) {
        const yy = y - 14 - j * 13;
        box(xx, yy, width, 13, ochre);
        box(xx + 1, yy + 3, width - 2, 8, oak);
        line(xx + 2, yy + 3, xx + width - 3, yy + 10, sand);
        r(xx + width - 4, yy + 3, 2, 3, cream);
      }
    }
    article(t, 'habl', a + w / 4, y - 27, gold);
  }
  if (o.kind === 'rugs') {
    const pal = [plum, swatch(12), jade, red];
    for (const d of [a + 1, a + w - 5]) box(d, y - 42, 5, 42, sand);
    box(a, y - 40, w, 5, oak);
    for (let i = 0; i < 2; i++) {
      const xx = a + 4 + i * (w / 2 - 4);
      t.tile(xx, y - 37, w / 2 - 5, 28, (i + o.id) % 7, pal[(o.id + i) % 4], cream);
      for (let j = 0; j < w / 2 - 5; j += 2) r(xx + j, y - 9, 1, 2, gold);
    }
  }
}
function rest(t, x, y, q) {
  const { r, box, dot, shadow } = t;
  shadow(x - 21, y - 3, 43);
  for (const dx of [-18, 15]) box(x + dx, y - 7, 4, 7, oak);
  box(x - 20, y - 15, 41, 10, oak);
  r(x - 18, y - 13, 37, 1, sand);
  for (let i = -16; i <= 16; i += 4) dot(x + i, y - 11, cream);
  box(x - 22, y - 9, 45, 7, ochre);
  r(x - 20, y - 6, 41, 1, sand);
  t.tile(x - 16, y - 10, 13, 7, q, colours[q][0], colours[q][3]);
  box(x + 9, y - 12, 7, 6, swatch(11));
  r(x + 11, y - 10, 3, 2, glint);
}
function monument(t, o, x, y, frame, after) {
  const { r, box, dot, gem, line, oval, shadow, aureole } = t;
  const q = o.quarter,
    [base, fold, lit, trim] = colours[q];
  const a = x - 35,
    b = y - 73;
  shadow(x - 37, y - 7, 74, 6);
  box(a, y - 16, 71, 13, stone, edge);
  r(a + 1, y - 14, 69, 6, cream);
  for (let i = -27; i <= 27; i += 6) r(x + i, y - 8, 4, 3, base);
  if (q === 0) {
    for (const side of [-1, 1]) {
      const u = x + side * 24;
      box(u - 8, b + 15, 17, 45, oak);
      for (let j = 0; j < 4; j++) {
        const v = b + 18 + j * 10;
        box(u - 6, v, 13, 9, edge);
        for (let d = 0; d < 4; d++) {
          const tint = [gold, plum, swatch(10), rust, green][(j + d) % 5];
          r(u - 5 + d * 3, v + 1, 2, 7, tint);
          dot(u - 5 + d * 3, v + 2, glint);
        }
      }
    }
    for (let i = 0; i < 20; i++) {
      const w = 12 + Math.floor(i * 1.1);
      r(x - w - 1, b + i, 2 * w + 3, 1, ink);
      r(x - w, b + i, 2 * w + 1, 1, base);
      if (i > 5) r(x - w + 5, b + i, w * 2 - 9, 1, i % 5 ? lit : fold);
    }
    box(a + 1, b + 19, 69, 5, gold);
    gem(x, b + 12, cream);
    gem(x, b + 12, gold);
    box(x - 17, b + 24, 35, 36, edge);
    r(x - 13, b + 26, 27, 28, oak);
    t.tile(x - 11, b + 26, 23, 23, 0, red, ochre);
    box(x - 10, b + 31, 21, 14, edge);
    box(x - 8, b + 36, 17, 5, cream);
    r(x - 5, b + 32, 11, 2, ochre);
    r(x - 1, b + 29, 3, 8, ink);
    r(x - 4, b + 29, 9, 2, gold);
    for (const n of [-1, 1]) bracket(t, x + 14 * n, b + 29, after);
    ornament(t, 'Book', x, y - 18, base);
  } else if (q === 1) {
    oval(x, y - 27, 32, 18, fold);
    oval(x, y - 28, 32, 16, base);
    oval(x, y - 30, 31, 15, trim);
    oval(x, y - 31, 29, 13, water);
    oval(x, y - 32, 27, 11, sea);
    for (let i = -20; i <= 20; i += 4) {
      const dy = y - 33 + Math.round(Math.sin((frame + i) / 3) * 2);
      r(x + i, dy, 3, 1, air);
    }
    box(x - 6, y - 62, 13, 33, trim, fold);
    r(x - 3, y - 61, 6, 29, lit);
    for (const [yy, z] of [
      [y - 43, 17],
      [y - 56, 12],
      [y - 67, 7],
    ]) {
      oval(x, yy + 2, z, 5, fold);
      oval(x, yy, z, 4, trim);
      oval(x, yy, z - 2, 3, base);
      for (const n of [-1, 1]) {
        const u = x + n * (z - 2);
        r(u, yy + 1, 2, 13, water);
        r(u + 1, yy + 1, 1, 11, air);
        r(u + 1, yy + 2 + (frame % 7), 1, 3, glint);
        gem(u, yy + 13, air);
      }
    }
    gem(x, y - 74, gold);
    r(x, y - 72, 1, 5, cream);
    aureole(x, y - 38, 17, air);
    ornament(t, 'Water jug', x - 18, y - 19, base);
  } else if (q === 2) {
    for (const dx of [-24, 24]) box(x + dx - 2, b + 8, 5, 52, oak);
    for (let i = 0; i < 24; i++) {
      const w = Math.min(30, Math.max(1, i + 8));
      r(x - w, b + i, 2 * w + 1, 1, i % 6 === 0 ? pine : water);
      r(x - w + 1, b + i, 3, 1, air);
      r(x + w - 2, b + i, 2, 1, pine);
      if (i > 3) dot(x + 3, b + i, cream);
    }
    box(x - 32, b + 23, 65, 6, leaf);
    box(x - 26, b + 29, 53, 31, pine);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 5; i++) {
        const v = b + 42 + 13 * j,
          u = x - 20 + 10 * i;
        r(u - 4, v - 10, 9, 10, sea);
        r(u - 4, v - 10, 1, 9, water);
        r(u - 4, v, 10, 2, ochre);
        ornament(t, i % 2 ? 'Blossom' : 'Leaf pot', u, v, rust);
      }
    for (const side of [-1, 1])
      for (let i = 0; i < 8; i++) {
        const u = x + side * (27 + (i % 2)),
          v = b + 28 + i * 4;
        oval(u, v, 3, 3, leaf);
        gem(u - 2, v - 1, green);
        if (i % 3 === 0) gem(u, v, blush);
      }
  } else if (q === 3) {
    box(x - 31, b + 6, 63, 57, oak);
    box(x - 28, b + 9, 57, 48, edge);
    for (let u = -32; u <= 32; u += 8) {
      box(x + u - 3, b + 4, 7, 7, ochre);
      r(x + u - 1, b + 7, 3, 46, gold);
    }
    for (let i = 0; i < 5; i++) {
      const u = x - 24 + i * 12;
      const tint = [swatch(10), red, plum, red, swatch(10)][i];
      box(u - 5, b + 13, 11, 37, edge);
      t.tile(u - 4, b + 14, 9, 35, i, tint, cream);
    }
    for (const u of [-32, 28]) box(x + u, b, 5, 66, sand);
    box(x - 36, b + 34, 73, 5, oak);
    box(x - 34, b + 52, 69, 6, ochre);
    const shuttle = x + Math.round(Math.cos(frame / 4) * 22);
    box(shuttle - 6, b + 32, 13, 4, trim);
    r(shuttle - 3, b + 33, 7, 2, rust);
  } else if (q === 4) {
    for (let i = 0; i < 3; i++) {
      const yy = y - 27 - i * 13;
      r(x - 30, yy - 2, 61, 1, ink);
      r(x - 30, yy + 2, 61, 1, ink);
    }
    for (const n of [-1, 1]) box(x + 26 * n - 3, b + 14, 7, 47, edge);
    box(x - 28, b + 28, 57, 23, oak);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 7; i++) {
        const u = x - 25 + 7 * i,
          v = b + 31 + 8 * j;
        box(u, v, 8, 8, fold);
        if ((i + j) % 3) r(u + 1, v + 4, 6, 3, cream);
        dot(u + 4, v + 4, rust);
      }
    for (let i = 0; i < 6; i++) box(x - 30 + i * 10, b + 12, 11, 11, i % 2 ? trim : base);
    oval(x, b + 13, 16, 16, ink);
    oval(x, b + 13, 14, 14, base);
    oval(x, b + 13, 13, 13, gold);
    oval(x, b + 13, 10, 10, trim);
    for (let i = 0; i < 12; i++)
      dot(
        x + Math.round(9 * Math.sin((i * Math.PI) / 6)),
        b + 13 - Math.round(9 * Math.cos((i * Math.PI) / 6)),
        edge
      );
    line(x, b + 13, x + 6, b + 11, ink);
    line(x, b + 13, x - 1, b + 5, ink);
    gem(x, b + 13, fold);
    ornament(t, 'Letter', x, y - 16, base);
  } else {
    box(x - 30, b + 6, 6, 54, oak);
    box(x - 33, b + 4, 62, 6, sand);
    box(x - 32, b + 56, 65, 6, ochre);
    line(x - 28, b + 26, x - 8, b + 10, edge);
    line(x - 28, b + 25, x - 8, b + 9, gold);
    const tip = b + 21 + Math.round(Math.sin(frame / 4) * 3);
    r(x + 17, b + 10, 2, tip - b - 10, ink);
    box(x + 13, tip, 10, 5, gold);
    line(x + 17, tip + 4, x + 11, tip + 10, edge);
    line(x + 17, tip + 4, x + 23, tip + 10, edge);
    box(x + 9, tip + 10, 17, 14, ochre);
    r(x + 13, tip + 12, 2, 10, edge);
    r(x + 21, tip + 12, 2, 10, edge);
    for (const xx of [-8, -20])
      for (const j of [0, 1]) {
        const yy = b + 45 + j * 6;
        oval(x + xx, yy, 6, 6, edge);
        oval(x + xx, yy - 2, 6, 5, sand);
        oval(x + xx, yy - 2, 3, 2, oak);
      }
    for (const zz of [0, 1]) bracket(t, x - 25 + 51 * zz, b + 15, after);
  }
  // Every station has one visible, walk-up work surface facing the path.
  box(x - 19, y - 16, 39, 13, base, ink);
  r(x - 18, y - 14, 37, 6, ochre);
  r(x - 17, y - 13, 35, 3, sand);
  for (const u of [-13, 13]) gem(x + u, y - 6, gold);
  ornament(
    t,
    ['Book', 'Water jug', 'Leaf pot', 'Thread', 'Letter', 'Cloth roll'][q],
    x,
    y - 11,
    fold
  );
}
function flag(t, x, y, c) {
  const { r, box } = t;
  r(x, y, 1, 12, ink);
  box(x + 1, y, 8, 6, c);
  r(x + 2, y + 2, 4, 1, glint);
  r(x + 3, y + 3, 2, 1, glint);
}
export function paintHarbour(g, camera, opts = {}) {
  const { x: cx, y: cy, w, h } = camera;
  const { frame = 0, goal, route = [], mode = 0, awards = {} } = opts;
  const after = mode === 2,
    t = tools(g),
    { r, box, gem, shadow, aureole } = t;
  const x0 = cx * 16,
    y0 = cy * 16;
  for (let j = Math.max(0, cy); j < Math.min(depth, cy + h); j++)
    for (let i = Math.max(0, cx); i < Math.min(span, cx + w); i++)
      square(t, i, j, i * 16 - x0, j * 16 - y0, frame);
  const visible = harbour.objects.filter(
    (o) => o.x + Math.ceil(o.w / 2) >= cx && o.left < cx + w && o.y >= cy && o.top < cy + h
  );
  for (const o of visible) {
    const x = o.x * 16 - x0 + 8,
      y = o.y * 16 - y0 + 16;
    if (o.kind === 'stall') {
      stall(g, t, o, x, y, frame, after);
      if (awards[o.id]) flag(t, x + 17, y - 35, gold);
    } else if (o.kind === 'bench') monument(t, o, x, y, frame, after);
    else if (o.kind === 'seat') rest(t, x, y, o.quarter);
    else if (o.kind === 'post') {
      shadow(x - 4, y - 3, 8);
      box(x - 2, y - 30, 5, 29, oak);
      box(x - 4, y - 6, 9, 5, stone);
      box(x - 4, y - 30, 9, 5, ochre);
      bracket(t, x, y - 23, after);
    } else if (['tree', 'tub', 'bed'].includes(o.kind)) greenery(t, o, x, y, frame);
    else fixtures(t, o, x, y);
    if (['stall', 'bench', 'seat'].includes(o.kind)) {
      const tint = colours[o.quarter][0];
      r(x - 7, y, 15, 8, edge);
      r(x - 6, y + 1, 13, 6, tint);
      r(x - 5, y + 3, 11, 1, gold);
      r(x - 2, y + 1, 5, 5, cream);
      if (o.position === goal) {
        r(x - 5, y + 3, 11, 1, glint);
        gem(x, y + 3, gold);
      }
    }
  }
  if (mode) {
    r(0, 0, w * 16, h * 16, after ? tileInk.nightFilter : tileInk.eveningFilter);
    for (const o of visible) {
      const x = o.x * 16 - x0 + 8,
        y = o.y * 16 - y0 + 16;
      if (o.kind === 'post') {
        bracket(t, x, y - 23, true);
        aureole(x, y - 8, 11, light);
      } else if (o.kind === 'stall' || o.kind === 'bench') {
        if (o.kind === 'stall') {
          const side = ports.indexOf(o.id) % 2 ? 1 : -1;
          bracket(t, x + side * 10, y - 41, true);
          r(x - 16, y - 14, 33, 5, tileInk.lateGlow);
        } else aureole(x, y - 10, 8, gold);
        if (o.kind === 'bench' && o.quarter === 1) aureole(x, y - 36, 27, air);
      }
    }
  }
  for (const p of route) {
    const [dx, dy] = point(p);
    const x = dx * 16 - x0 + 8,
      y = dy * 16 - y0 + 8;
    r(x - 1, y - 1, 3, 3, ink);
    r(x, y, 1, 1, gold);
  }
  if (Number.isInteger(goal)) {
    const [a, b] = point(goal),
      x = a * 16 - x0 + 8,
      y = b * 16 - y0 + 7;
    for (const n of [-1, 1]) {
      r(x + n * 6 - 1, y - 2, 3, 5, ink);
      r(x + n * 6, y - 1, 1, 3, gold);
      r(x - 3, y + n * 5, 7, 2, gold);
    }
  }
  if (opts.fit) paintTraveller(g, camera, opts);
}
// Keep the walker separate from the street while the camera follows a step.
export function paintTraveller(g, camera, opts) {
  const {
    pos,
    fit,
    dir = 'down',
    frame = 0,
    elapsed = 1,
    from = pos,
    steps = 0,
    hand = null,
    action = 'idle',
  } = opts;
  const t = tools(g),
    { r, shadow } = t,
    x0 = camera.x * 16,
    y0 = camera.y * 16;
  if (fit && Number.isInteger(pos)) {
    const [a, b] = point(pos),
      [u, v] = point(from);
    const x = Math.round(16 * (u + (a - u) * elapsed)) - x0,
      y = Math.round(16 * (v + (b - v) * elapsed)) - y0;
    const moving = from !== pos && elapsed < 1;
    shadow(x + 1, y + 13, 14, 3);
    model(
      g,
      fit,
      x,
      y - 8,
      dir,
      moving ? (steps % 2 ? 1 : 3) : 0,
      moving ? 'walk' : action,
      frame % 4
    );
    if (hand && dir !== 'up')
      article(t, hand, x + (dir === 'left' ? 3 : dir === 'right' ? 13 : 8), y + 12, swatch(10));
    for (let j = 0; j < 4; j++) {
      r(x + 3 + j, y - 15 + j, 10 - 2 * j, 1, ink);
      r(x + 4 + j, y - 15 + j, 8 - 2 * j, 1, glint);
    }
    r(x + 7, y - 11, 2, 1, ink);
  }
}
