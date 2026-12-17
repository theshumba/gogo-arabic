import { inks, swatch } from '../life/pixels.js';
import { mat } from './arcades.js';
const {
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  linen,
  limestone,
  stone,
  red,
  plum,
  rust,
  jade,
  pine,
  leaf,
  shade,
} = inks;
export function cart(t, x, y, withBread) {
  const { oval, box, line, r, place, shadow, dot, put } = t;
  shadow(x - 28, y - 1, 56, 5);
  box(x - 23, y - 21, 47, 16, edge);
  for (const dx of [-18, 18]) {
    oval(x + dx, y - 4, 6, 6, dark);
    oval(x + dx, y - 4, 5, 5, ochre);
    for (let i = 0; i < 3; i++) {
      const u = Math.floor(Math.sin(i * 1.05) * 4),
        v = Math.floor(Math.cos(i * 1.05) * 4);
      line(x + dx + u, y - 4 + v, x + dx - u, y - 4 - v, edge);
    }
    r(x + dx - 1, y - 5, 3, 3, cream);
  }
  box(x - 26, y - 23, 53, 12, oak);
  r(x - 24, y - 22, 49, 9, edge);
  if (withBread) {
    for (let i = -2; i <= 2; i++) {
      put('Loaf', x + i * 10, y - 15);
      r(x + i * 10 - 1, y - 19, 2, 1, rust);
    }
  } else
    for (let i = -3; i <= 3; i++) {
      const u = x + i * 7;
      const h = Math.abs(i - 1) % 4;
      for (let j = 0; j < 6; j++) {
        line(u, y - 14, u - 4 + j, y - 25 - h, leaf);
        r(u - 4 + j, y - 29 - h, 1, 6, j % 2 ? gold : sand);
        dot(u - 4 + j, y - 29 - h, cream);
      }
    }
  box(x - 27, y - 15, 55, 4, sand);
  r(x - 26, y - 12, 53, 1, edge);
  place('Market handcart', 'cart', x - 27, y - 32, 55, 35);
}
function barrel(t, x, y) {
  const { r, oval, place, shadow } = t;
  shadow(x - 9, y - 1, 21, 5);
  oval(x, y - 3, 9, 3, edge);
  r(x - 9, y - 17, 19, 15, dark);
  for (let j = -8; j < 9; j++) r(x + j, y - 18, 1, 16, j % 4 ? oak : ochre);
  for (let j = 0; j < 2; j++) r(x - 10, y - 13 + j * 7, 21, 3, edge);
  oval(x, y - 17, 10, 4, dark);
  oval(x, y - 17, 9, 3, sand);
  for (let j = -5; j < 7; j += 3) r(x + j, y - 19, 1, 5, oak);
  r(x - 11, y - 16, 23, 1, edge);
  place('Cargo barrel', 'cargo', x - 11, y - 21, 23, 23);
}
export function feast(t, x, y, colour) {
  const { r, oval, shadow, place, put } = t;
  shadow(x - 25, y - 2, 50, 5);
  for (const dx of [-16, 13]) r(x + dx, y - 15, 5, 15, dark);
  oval(x, y - 12, 25, 10, edge);
  oval(x, y - 15, 26, 10, oak);
  oval(x, y - 17, 25, 10, sand);
  oval(x, y - 17, 24, 9, colour);
  oval(x, y - 17, 20, 7, cream);
  put('Teacup', x - 12, y - 14, colour);
  put('Teacup', x + 12, y - 14, colour);
  put('Teapot', x, y - 19, colour);
  put('Date plate', x, y - 12);
  place('Shared tea table', 'meeting', x - 26, y - 30, 53, 33);
}
export function bread(t, x, y) {
  const { r, box, oval, shadow, place, line, frame } = t;
  shadow(x - 28, y - 2, 57, 6);
  box(x - 29, y - 25, 58, 26, edge);
  box(x - 28, y - 12, 56, 12, ochre);
  for (let i = -25; i < 24; i += 5) r(x + i, y - 12, 2, 12, oak);
  box(x - 14, y - 12, 28, 11, jade);
  for (let i = -1; i <= 1; i++) t.gem(x + i * 8, y - 7, gold);
  box(x - 32, y - 25, 64, 15, oak);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 5; i++) {
      const u = x - 24 + 12 * i,
        v = y - 23 + j * 6;
      oval(u, v, 6, 4, edge);
      oval(u, v, 5, 3, gold);
      r(u - 3, v + 2, 7, 1, ochre);
      for (let a = -2; a <= 2; a += 2) line(u + a, v - 2, u + a - 1, v, cream);
    }
  r(x - 30, y - 11, 60, 1, sand);
  for (let k = -1; k <= 1; k++)
    for (let n = 0; n < 3; n++) {
      const f = (frame * 2 + n * 3 + k * 5 + 12) % 12;
      r(x - 6 + 8 * k + Math.round(Math.sin(f * 0.8)), y - 27 - f, 1, 2, cream);
    }
  place('Ten hot loaves', 'bakery', x - 32, y - 38, 64, 40);
}
function lineOfBells(t, x, y) {
  const { r, line, oval, dot } = t;
  r(x, y - 9, 2, 16, ink);
  for (let i = 0; i < 4; i++) {
    line(x + 1 + i * 9, y - 7 + (i % 2) * 2, x + 10 + i * 9, y - 6 + (i % 2) * 2, edge);
    oval(x + 6 + i * 9, y - 3 + (i % 2) * 2, 2, 3, gold);
    dot(x + 5 + i * 9, y - 4 + (i % 2) * 2, glint);
  }
  r(x + 37, y - 9, 2, 16, ink);
}
export function path(t, k) {
  const { r, box, put, shadow, line, place, oval, gem, tile } = t;
  if (k === 0) {
    mat(t, 46, 112, 228, 37, red, ochre, 2);
    lineOfBells(t, 22, 161);
    for (const x of [31, 288]) {
      oval(x, 120, 10, 3, shade);
      oval(x, 116, 7, 8, oak);
      r(x - 6, 110, 13, 3, sand);
      r(x - 6, 115, 13, 1, cream);
      put('Leaf pot', x, 111);
    }
  } else if (k === 1) {
    for (let j = 0; j < 3; j++)
      mat(t, 29 + 96 * j, 108, 70, 45, [jade, plum, red][j], swatch(14 - j), j + 1);
    for (const x of [17, 292]) {
      for (let j = 0; j < 4; j++) {
        const c = [plum, red, jade, swatch(10)][j],
          y = 112 + j * 9;
        r(x, y, 10, 9, ink);
        r(x + 1, y + 1, 8, 7, c);
        r(x + 1, y + 5, 8, 1, gold);
        t.gem(x + 4, y + 3, cream);
      }
    }
  } else if (k === 2) {
    mat(t, 48, 115, 224, 31, swatch(13), swatch(11), 4);
    for (const x of [17, 280]) {
      shadow(x, 142, 26, 5);
      box(x, 136, 23, 6, edge);
      for (let i = 0; i < 4; i++) {
        const u = x + i * 5 + 4,
          j = (t.frame + i * 7) % 6;
        oval(u, 131, 4, 6 + j, rust);
        oval(u, 133, 2, 5 + j, gold);
      }
      box(x, 133, 24, 5, stone);
      r(x + 1, 134, 22, 1, cream);
    }
  } else if (k === 3) {
    r(17, 117, 286, 28, ochre);
    r(17, 118, 286, 26, sand);
    for (let i = 0; i < 27; i++) {
      const x = 20 + i * 10;
      r(x, 119, 8, 25, linen);
      r(x + 1, 120, 7, 24, limestone);
      r(x + 2, 121, 1, 21, sand);
    }
    for (const x of [29, 285]) {
      for (let k = -5; k <= 5; k++) line(x, 132, x + 2 * k, 110 + (Math.abs(k) % 3), jade);
      for (let k = -4; k < 5; k++) r(x + k * 2, 106 + Math.abs(k), 2, 6, k % 2 ? gold : cream);
      r(x - 3, 126, 6, 4, ochre);
    }
  } else if (k === 4) {
    for (const x of [29, 287]) {
      barrel(t, x, 127);
      barrel(t, x + 3, 143);
    }
    for (const y of [119, 141]) {
      r(45, y, 224, 3, edge);
      r(45, y + 1, 224, 1, cream);
      for (let x = 48; x < 270; x += 5) line(x, y, x - 1, y + 2, ochre);
    }
    for (const x of [24, 295]) {
      oval(x, 87, 11, 5, edge);
      oval(x, 86, 10, 4, gold);
      oval(x, 86, 8, 3, oak);
      oval(x, 86, 6, 2, gold);
      oval(x, 86, 4, 1, dark);
    }
  } else {
    tile(21, 109, 278, 43, 0, swatch(13), swatch(12));
    tile(114, 106, 92, 96, 3, plum, red);
    r(114, 106, 2, 98, gold);
    r(204, 106, 2, 98, gold);
    for (const x of [29, 284]) {
      box(x, 108, 8, 41, edge);
      for (let j = 0; j < 5; j++) put('Book', x + 4, 116 + 7 * j, j % 2 ? jade : red);
    }
  }
  const hue = [red, pine, swatch(12), leaf, swatch(10), swatch(13)][k];
  for (let n = 0; n < 6; n++) {
    const x = k === 1 ? 46 + 96 * Math.floor(n / 2) + 35 * (n % 2) : 63 + 39 * n;
    for (let i = 0; i < 4; i++) {
      const w = 8 - 2 * i,
        c = [k === 4 ? edge : gold, cream, hue, t.kit > n ? gold : shade][i];
      for (let j = -w; j <= w; j++) {
        const span = w - Math.abs(j);
        r(x - span, 130 + j, span * 2 + 1, 1, c);
      }
    }
    if (t.kit > n) gem(x, 130, glint);
  }
  place('Six journey marks', 'progress', 38, 119, 245, 22);
}
