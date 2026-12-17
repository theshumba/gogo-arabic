// Eight painted windows on a folio. Follow the right page first.
// The text belongs in the reader and on the full-size sheet below.
import { inks, tools, swatch } from '../life/pixels.js';
const {
  ink,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  night,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  plum,
  shade,
  blush,
  deepShade,
  ray,
  linen,
} = inks;
const blue = swatch(12),
  indigo = swatch(13),
  haze = swatch(19);
const windows = [
  'Palm by the waterfall',
  'Ink on the high shelf',
  'Two ends of one stall',
  'Wheel and water channel',
  'Strip of the tent wall',
  'Road through the snow',
  'Arch in the cliff',
  'A tree over a cold oven',
];
export const bookSlots = windows.map((name, i) => [
  [233, 169, 233, 169, 94, 30, 94, 30][i],
  [34, 34, 109, 109][i % 4],
  name,
]);
export function atPage(x, y) {
  return bookSlots.findIndex(([a, b]) => x >= a - 4 && x < a + 60 && y >= b - 4 && y < b + 71);
}
function desk(t, hand) {
  const { r, box, oval, dot, line, gem, tile, place } = t;
  r(0, 0, 320, 224, edge);
  for (let k = 0; k < 9; k++) {
    const y = k * 26;
    r(0, y, 320, Math.min(24, 224 - y), k % 3 === 1 ? oak : ochre);
    r(0, y, 320, 1, sand);
    for (let i = 0; i < 15; i++)
      if (y + 3 + (i % 7) * 3 < 224)
        r(
          (i * 27 + 9 * k) % 302,
          y + 3 + (i % 7) * 3,
          2 + (i % 5) * 4,
          1,
          i % 4 === 1 ? ray : shade
        );
    for (const x of [5, 313]) {
      oval(x, y + 11, 2, 2, edge);
      dot(x - 1, y + 10, sand);
    }
  }
  r(0, 0, 320, 224, shade);
  tile(7, 0, 54, 224, 5, plum, red);
  for (const a of [7, 54]) {
    r(a, 0, 7, 224, ink);
    tile(a + 1, 0, 5, 224, 2, red, sand);
  }
  r(0, 0, 320, 7, deepShade);
  t.place('Strip of woven cloth', 'runner', 7, 0, 54, 224);
  for (const x of [19, 160]) {
    r(x + 6, 21, 141, 198, deepShade);
    box(x - 5, 14, 150, 198, ink);
    box(x - 4, 12, 148, 196, plum);
    tile(x, 13, 140, 194, 7, red, plum);
    box(x + 1, 17, 138, 187, oak);
    r(x + 3, 194, 135, 9, ink);
    for (let i = 0; i < 4; i++) r(x + 4, 195 + i * 2, 133 - i, 1, i % 2 ? sand : linen);
  }
  for (let i = 0; i < 4; i++) {
    box(151, 25 + i * 53, 18, 9, oak);
    r(152, 25 + i * 53, 16, 2, gold);
  }
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < 139; i++) {
      const x = side ? 161 + i : 158 - i;
      const off = i < 4 ? 7 - i : i < 12 ? 3 - Math.floor((i - 4) / 3) : i > 130 ? 1 : 0;
      r(x, 15 + off, 1, 181, edge);
      r(x, 14 + off, 1, 181, i < 3 ? oak : i < 7 ? sand : i < 10 ? linen : cream);
      if (i > 14 && i < 112) r(x, 15 + off, 1, 2, glint);
    }
    const start = side ? 165 : 24;
    for (let j = 0; j < 300; j++) {
      const x = (j * 49 + Math.floor(j / 7)) % 125,
        y = (j * 19 + Math.floor(j / 3)) % 170;
      dot(start + x, 20 + y, j % 5 ? linen : sand);
    }
    tile(start + 5, 21, 120, 7, 4, hand === 1 ? plum : indigo, hand === 1 ? blush : water);
    for (let j = 0; j < 8; j++) gem(start + 11 + j * 15, 24, j % 2 === 0 ? cream : gold);
    for (const xx of [start + 1, start + 126]) {
      r(xx, 30, 1, 148, ochre);
      r(xx + 1, 34, 1, 140, linen);
      for (let y = 34; y < 175; y += 12) gem(xx, y, jade);
    }
    r(start + 7, 181, 118, 2, ochre);
    r(start + 7, 184, 118, 1, linen);
    for (let j = 0; j < 4; j++) gem(start + 9 + j * 38, 183, hand === 1 ? plum : indigo);
  }
  place('Two leaves in a linen binding', 'folio', 14, 12, 290, 197);
  r(157, 16, 4, 193, edge);
  r(158, 17, 2, 194, red);
  for (let i = 0; i < 8; i++) line(157, 30 + i * 23, 161, 27 + i * 23, gold);
  for (let j = 0; j < 16; j++) {
    const x = 158 + Math.round(Math.sin(j / 4) * 2);
    r(x - 1, 206 + j, 6, 1, edge);
    r(x, 206 + j, 4, 1, j % 4 === 1 ? gold : red);
  }
  place('Sewn spine and ribbon', 'binding', 156, 16, 7, 206);
  for (const [x, y] of [
    [16, 14],
    [299, 197],
  ]) {
    oval(x + 2, y + 3, 13, 10, deepShade);
    oval(x, y, 13, 11, night);
    oval(x, y - 1, 12, 10, ochre);
    oval(x, y - 2, 11, 9, gold);
    oval(x, y - 2, 9, 7, x === 16 ? jade : plum);
    if (x === 16) {
      oval(x + 1, y - 3, 6, 5, cream);
      oval(x + 3, y - 4, 5, 4, jade);
    } else {
      line(x, y - 7, x, y + 4, gold);
      for (let i = 0; i < 3; i++)
        for (const k of [-1, 1]) line(x, y + 2 - i * 3, x + k * 3, y - 1 - i * 3, gold);
    }
    gem(x - 7, y - 8, glint);
  }
  place('Silver crescent weight', 'mark', 3, 1, 27, 25);
  place('Brass wheat seal', 'mark', 286, 184, 27, 26);
  // Two sharpened reeds in a narrow well at the edge of the table.
  const x = 307;
  for (const [i, top] of [
    [0, 48],
    [1, 62],
  ]) {
    const p = i ? 316 : 302;
    for (let j = 0; j < 4; j++) line(p + j, top, x + j, 119, [edge, cream, sand, ochre][j]);
    line(p, top + 6, p + 3, top + 5, red);
  }
  box(297, 112, 21, 19, ink);
  box(299, 117, 17, 12, hand === 1 ? plum : jade);
  oval(x, 113, 10, 5, night);
  oval(x, 112, 9, 4, gold);
  oval(x, 112, 7, 3, ink);
  r(x - 6, 111, 4, 1, sea);
  gem(x - 4, 120, glint);
  place('Two reeds in the ink', 'ink', 297, 48, 23, 85);
}
function miniature(t, x, y, i, hand, chosen) {
  const { r, line, oval, box, dot, tile, gem } = t;
  // Native local coordinates are 56 by 66. The roof in the margin covers the upper corners.
  const R = (a, b, w, h, c) => r(x + a, y + b, w, h, c);
  const L = (a, b, u, v, c) => line(x + a, y + b, x + u, y + v, c);
  const D = (a, b, c) => dot(x + a, y + b, c);
  const O = (a, b, u, v, c) => oval(x + a, y + b, u, v, c);
  const B = (a, b, w, h, c) => box(x + a, y + b, w, h, c);
  const G = (a, b, c) => gem(x + a, y + b, c);
  const T = (a, b, w, h, p, c, trim) => tile(x + a, y + b, w, h, p, c, trim);
  const sky = (a, b, c) => {
    R(0, 0, 56, 65, a);
    R(0, 22, 56, 43, b);
    R(0, 31, 56, 34, c);
    R(12, 24, 15, 1, c);
    R(3, 27, 9, 2, c);
    R(34, 32, 16, 1, b);
  };
  function hill(a, b, h, spread, c, p) {
    for (let j = 0; j < h; j++) {
      const d = Math.round((j * spread) / h);
      R(a - d, b + j, d * 2 + 1, 1, c);
      R(a - d, b + j, d, 1, p);
    }
  }
  const roof = (a, b, w, h, c) => {
    B(a, b, w, h, c);
    B(a - 1, b - 1, w + 2, 4, ochre);
    R(a + 2, b + 5, 2, 4, edge);
    R(a + w - 4, b + 5, 2, 4, edge);
  };
  const star = (a, b) => {
    G(a, b, glint);
    D(a, b + 2, gold);
  };
  switch (i) {
    case 0: {
      sky(sea, water, air);
      O(19, 17, 7, 7, cream);
      O(19, 16, 6, 6, gold);
      R(14, 19, 11, 1, cream);
      hill(33, 21, 17, 21, sand, ochre);
      hill(11, 27, 9, 10, ochre, rust);
      R(0, 36, 56, 30, sand);
      R(0, 49, 56, 16, jade);
      R(0, 51, 56, 9, sea);
      R(0, 53, 56, 6, water);
      for (let j = 0; j < 9; j++) {
        const a = j * 2;
        R(a, 31 + (j % 4), 3, 19, edge);
        R(a, 32 + (j % 4), 2, 16, j % 3 ? ochre : rust);
        R(a, 30 + (j % 4), 2, 2, cream);
      }
      R(9, 33, 5, 19, sea);
      R(9, 33, 3, 19, air);
      R(9, 35, 1, 17, glint);
      R(6, 51, 13, 2, air);
      for (let j = 0; j < 4; j++) R(14 + j * 6, 54 + (j % 2) * 2, 6, 1, cream);
      roof(24, 36, 11, 12, cream);
      for (let j = 0; j < 27; j++) {
        const u = 39 - Math.round(Math.sin(j / 10) * 4);
        R(u, 25 + j, 5, 1, ink);
        R(u, 25 + j, 3, 1, j % 3 === 0 ? oak : sand);
      }
      for (const [p, q] of [
        [51, 26],
        [50, 18],
        [45, 14],
        [37, 10],
        [29, 17],
        [21, 23],
        [26, 32],
        [46, 33],
      ]) {
        for (let j = 0; j < 5; j++) {
          L(40, 24 + j, p, q + j - 2, j === 4 ? pine : j === 0 ? lime : leaf);
        }
        L(p, q - 1, p + 1, q + 5, pine);
      }
      G(41, 28, gold);
      G(37, 29, gold);
      R(0, 60, 56, 6, pine);
      R(34, 53, 22, 10, green);
      R(44, 49, 12, 7, lime);
      for (let j = 0; j < 6; j++) {
        L(35 + j * 3, 62, 33 + j * 3, 57 - (j % 3), leaf);
        D(35 + j * 3, 60, cream);
      }
      break;
    }
    case 1: {
      sky(indigo, blue, sea);
      O(29, 18, 7, 7, cream);
      O(32, 16, 6, 6, indigo);
      star(17, 17);
      star(37, 23);
      star(34, 10);
      for (let j = 0; j < 5; j++) roof(5 + j * 9, 28 + (j % 3) * 3, 9, 15, limestone);
      R(0, 40, 56, 26, oak);
      for (const a of [0, 42]) {
        R(a, 12, 14, 40, edge);
        for (let k = 0; k < 3; k++) {
          for (let j = 0; j < 3; j++) {
            B(a + j * 4, 13 + k * 12 + j, 5, 10 - j, [sea, red, sand, plum][(k + j + a) % 4]);
            R(a + j * 4 + 1, 20 + k * 12, 3, 1, gold);
          }
          B(a, 23 + 12 * k, 14, 3, ochre);
        }
      }
      for (let j = 0; j < 12; j++) {
        R(12 + j, 46 + Math.floor(j / 6), 1, 15, cream);
        R(25 + j, 47 - Math.floor(j / 6), 1, 15, linen);
      }
      for (let j = 0; j < 4; j++) {
        R(14, 48 + j * 3, 8 - j, 1, oak);
        R(27 + j, 48 + j * 3, 8 - j, 1, edge);
      }
      R(24, 47, 1, 16, rust);
      B(39, 51, 12, 10, indigo);
      O(44, 51, 5, 2, night);
      L(44, 50, 38, 35, cream);
      L(43, 50, 37, 35, sand);
      G(41, 54, water);
      break;
    }
    case 2: {
      sky(air, gold, sand);
      L(8, 15, 47, 13, edge);
      for (let j = 0; j < 5; j++) {
        const a = 12 + j * 7,
          b = 15 - Math.floor(j / 3);
        for (let k = 0; k < 4; k++)
          R(a + Math.floor(k / 2), b + k, 5 - k, 1, [red, jade, gold, plum, rust][j]);
      }
      roof(3, 18, 22, 25, limestone);
      roof(30, 20, 24, 23, cream);
      B(11, 25, 34, 27, edge);
      R(5, 20, 3, 42, oak);
      R(47, 20, 3, 42, oak);
      for (let j = 0; j < 9; j++) {
        const c = j % 2 ? glint : red;
        B(1 + 6 * j, 22, 6, 10, c);
        O(4 + 6 * j, 32, 3, 3, j % 2 ? linen : rust);
      }
      for (let j = 0; j < 4; j++) {
        O(10 + 4 * j, 47 - (j % 2) * 4, 5, 4, oak);
        O(10 + 4 * j, 46 - (j % 2) * 4, 4, 3, gold);
        L(9 + 4 * j, 45 - (j % 2) * 4, 11 + 4 * j, 43 - (j % 2) * 4, cream);
      }
      R(30, 43, 14, 6, linen);
      R(31, 42, 14, 4, glint);
      L(34, 48, 40, 36, sand);
      L(35, 48, 41, 36, gold);
      B(2, 49, 52, 15, rust);
      T(4, 50, 48, 11, 6, red, cream);
      R(25, 50, 6, 12, plum);
      R(26, 50, 2, 12, glint);
      break;
    }
    case 3: {
      sky(sea, water, lime);
      O(38, 18, 6, 6, cream);
      hill(15, 17, 14, 13, edge, rust);
      roof(4, 31, 23, 19, linen);
      R(13, 38, 6, 12, oak);
      R(7, 29, 15, 2, ochre);
      R(13, 25, 3, 4, edge);
      R(0, 49, 56, 17, jade);
      R(0, 52, 56, 12, sea);
      R(0, 53, 56, 7, water);
      for (let j = 0; j < 8; j++) L(34, 34, 32 + j * 3, 18 + (j % 4) * 2, leaf);
      O(35, 41, 17, 17, ink);
      O(35, 41, 16, 16, ochre);
      O(35, 41, 13, 13, edge);
      O(35, 41, 12, 12, jade);
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5,
          u = 35 + Math.round(15 * Math.cos(a)),
          v = 41 + Math.round(15 * Math.sin(a));
        L(35, 41, u, v, ink);
        L(35, 40, u, v - 1, sand);
        G(u, v, gold);
      }
      O(35, 41, 4, 4, edge);
      O(35, 41, 2, 2, gold);
      for (let j = 0; j < 3; j++) {
        R(22 + j * 8, 56 + j, 10, 1, air);
        R(2 + j * 5, 59 + (j % 2), 7, 1, cream);
      }
      break;
    }
    case 4: {
      sky(indigo, haze, blush);
      O(20, 20, 7, 7, gold);
      star(34, 14);
      star(25, 10);
      for (let j = 0; j < 4; j++) R(2 + j * 5, 19 + j * 3, 7 + j * 4, 1, sand);
      hill(42, 26, 12, 12, rust, ochre);
      R(0, 37, 56, 29, sand);
      R(0, 49, 56, 17, ochre);
      hill(25, 24, 16, 19, edge, red);
      B(6, 38, 39, 16, plum);
      for (const a of [7, 33]) {
        T(a, 39, 11, 13, 7, ink, rust);
        R(a + 5, 39, 1, 14, cream);
      }
      R(19, 39, 13, 16, night);
      L(19, 39, 14, 54, gold);
      L(31, 39, 35, 54, sand);
      R(17, 54, 18, 1, ink);
      L(24, 23, 1, 55, cream);
      L(25, 23, 51, 55, linen);
      R(27, 24, 1, 29, oak);
      O(42, 56, 8, 3, edge);
      R(40, 49, 5, 9, rust);
      O(42, 53, 3, 4, gold);
      R(43, 46, 2, 9, glint);
      O(41, 54, 1, 1, glint);
      D(38, 45, gold);
      D(42, 42, glint);
      D(45, 44, rust);
      for (const a of [6, 11, 16]) R(a, 57, 3, 2, linen);
      break;
    }
    case 5: {
      sky(blue, sea, water);
      O(39, 16, 4, 4, cream);
      R(32, 19, 15, 1, air);
      for (const [u, v, h, l] of [
        [20, 13, 30, 20],
        [41, 24, 21, 14],
        [7, 27, 19, 9],
      ]) {
        hill(u, v, h, l, indigo, air);
        hill(u, v, Math.floor(h * 0.38), Math.floor(l * 0.43), water, glint);
        L(u, v, u - 4, v + h, cream);
      }
      R(0, 44, 56, 22, air);
      R(0, 47, 56, 19, water);
      R(7, 34, 17, 18, indigo);
      R(11, 38, 8, 12, ink);
      R(14, 43, 3, 6, gold);
      R(4, 33, 22, 5, haze);
      R(4, 32, 22, 3, cream);
      L(13, 51, 38, 55, glint);
      L(18, 51, 39, 55, glint);
      L(38, 56, 14, 64, glint);
      L(38, 55, 14, 63, glint);
      B(41, 35, 3, 24, oak);
      B(31, 38, 20, 6, ochre);
      R(32, 38, 18, 1, cream);
      R(35, 41, 10, 1, ink);
      for (let j = 0; j < 30; j++) D((j * 11 + Math.floor(j / 4)) % 54, 8 + ((j * 17) % 50), glint);
      break;
    }
    case 6: {
      sky(water, cream, gold);
      O(39, 20, 7, 7, glint);
      R(0, 32, 56, 34, sea);
      R(0, 40, 56, 17, water);
      R(0, 45, 56, 9, air);
      R(42, 23, 1, 17, edge);
      for (let j = 0; j < 11; j++) {
        R(42 - j, 25 + j, j, 1, cream);
        R(43, 25 + j, Math.floor(j / 1.5), 1, rust);
      }
      R(33, 36, 20, 2, ink);
      R(35, 38, 17, 2, oak);
      for (let j = 0; j < 3; j++) R(37 + j, 40 + j * 3, 12 - j, 1, cream);
      // The passage through the rock.
      for (let j = 0; j < 34; j++) {
        const floor =
          j > 7 && j < 26 ? Math.round(47 - 14 * Math.sqrt(1 - (j - 16.5) ** 2 / 85)) : 50;
        const h = 18 + Math.floor(Math.abs(14 - j) / 3) + Math.floor(Math.sin(j / 2) * 2);
        R(j, h, 1, floor - h, ink);
        R(j, h, 1, floor - h - 3, j < 12 ? ochre : edge);
        R(j, h, 1, 2, sand);
      }
      L(5, 46, 5, 36, gold);
      L(3, 40, 5, 42, gold);
      L(7, 39, 5, 41, gold);
      L(4, 37, 5, 38, gold);
      O(29, 40, 3, 3, gold);
      O(30, 39, 2, 2, edge);
      R(0, 56, 56, 10, sand);
      R(0, 56, 56, 2, cream);
      O(21, 59, 5, 3, ochre);
      O(20, 58, 4, 2, glint);
      break;
    }
    case 7: {
      sky(sea, water, cream);
      O(28, 30, 15, 16, gold);
      R(13, 31, 31, 10, sand);
      B(12, 29, 33, 18, linen);
      R(13, 28, 31, 2, red);
      O(28, 12, 3, 3, gold);
      O(29, 11, 2, 2, sea);
      L(25, 17, 20, 27, cream);
      L(29, 17, 32, 27, sand);
      R(12, 28, 32, 1, rust);
      for (let j = 0; j < 4; j++) {
        const a = 3 + j * 14;
        R(a, 31, 9, 20, edge);
        O(a + 4, 32, 4, 5, edge);
        R(a + 2, 33, 5, 16, indigo);
        O(a + 4, 32, 2, 3, blue);
        R(a + 9, 33, 3, 13, cream);
        R(a + 8, 31, 5, 2, sand);
      }
      R(0, 44, 56, 22, green);
      for (const j of [0, 2, 1]) L(14 + j, 52, 17 + j, 25, j === 0 ? edge : oak);
      for (const [a, b] of [
        [10, 34],
        [21, 27],
        [9, 25],
        [16, 21],
        [20, 34],
      ]) {
        O(a, b, 8, 7, pine);
        O(a, b - 2, 7, 5, leaf);
        O(a - 1, b - 3, 5, 4, green);
        G(a + 3, b - 2, gold);
        G(a - 2, b + 1, cream);
      }
      R(0, 53, 56, 13, ochre);
      R(22, 55, 29, 5, sand);
      B(5, 54, 13, 8, edge);
      R(6, 56, 11, 1, cream);
      R(6, 59, 11, 1, sand);
      O(11, 54, 5, 1, water);
      B(24, 46, 27, 13, limestone);
      O(37, 47, 12, 11, edge);
      O(37, 47, 11, 10, rust);
      O(37, 51, 7, 7, linen);
      O(37, 52, 6, 6, ink);
      R(31, 53, 13, 5, night);
      B(21, 57, 33, 4, sand);
      L(37, 45, 37, 38, cream);
      L(35, 40, 37, 42, gold);
      L(39, 41, 37, 43, cream);
      L(39, 39, 37, 41, gold);
      break;
    }
  }
  const tone = hand === 1 ? plum : indigo;
  for (let a = 0; a < 56; a++) {
    const d = Math.abs(a - 27.5);
    const cut = Math.round(Math.pow(d / 27.5, 2) * 13 + Math.pow(d / 27.5, 8) * 11 + 1);
    R(a, 0, 1, cut, cream);
    R(a, cut, 1, 1, tone);
    R(a, cut + 1, 1, 1, gold);
    R(a, cut + 2, 1, 1, ink);
  }
  for (const a of [0, 53]) {
    R(a, 24, 3, 41, tone);
    R(a + 1, 24, 1, 41, gold);
    R(a - 1, 23, 5, 2, edge);
    R(a - 1, 22, 5, 2, gold);
  }
  R(-1, 63, 58, 3, tone);
  R(0, 64, 56, 1, ochre);
  for (const a of [6, 49]) {
    G(a, 7, tone);
    G(a, 8, hand === 1 ? rust : water);
    D(a, 4, tone);
    D(a - 3, 7, ochre);
    D(a + 3, 7, ochre);
  }
  if (chosen) {
    for (const a of [0, 55])
      for (const b of [1, 65]) {
        const u = a ? -1 : 1,
          dir = b > 30 ? -1 : 1;
        R(a - 2, b + (dir < 0 ? -9 : 0), 5, 10, ink);
        R(a + (u < 0 ? -10 : -2), b - 2, 13, 5, ink);
        R(a - 1, b + (dir < 0 ? -8 : 0), 3, 9, gold);
        R(a + (u < 0 ? -9 : -1), b - 1, 11, 3, gold);
        G(a, b, glint);
      }
  }
}
export function folio(g, { selected = -1, hand = -1 } = {}) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  desk(t, hand);
  for (const [i, [x, y, name]] of bookSlots.entries()) {
    miniature(t, x, y, i, hand, i === selected);
    t.place(name, 'miniature', x, y, 56, 66, i === selected ? 'Choose a line' : '');
  }
  return things;
}
