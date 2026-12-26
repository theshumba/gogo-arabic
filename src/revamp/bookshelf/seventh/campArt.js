// Widad's manuscript. Seven little openings, read from the right.
import { inks } from '../../life/pixels.js';
import { paintPair } from './roadsArt.js';
const {
  night,
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  plum,
  shade,
  blush,
  deepShade,
  linen,
  air,
  light,
  stone,
  limestone,
  ray,
  grey,
} = inks;

function boards({ r, dot }, x = 0, y = 0) {
  r(x, y, 48, 40, oak);
  for (let j = y; j < 40; j += 9) {
    r(x, j, 48, 1, edge);
    r(x, j + 1, 48, 1, ochre);
    for (let a = 1; a < 7; a++)
      r(((5 * a + 9 * j) % 58) - 7, j + 2 + a, ((j + a) % 7) + 3, 1, a % 2 ? shade : ochre);
    for (const a of [2, 45]) dot(a, j + 3, edge);
  }
}
function bowl({ r, oval, dot }, x, y, c, large = false) {
  const w = large ? 8 : 4;
  oval(x, y + 1, w + 1, 2, deepShade);
  r(x - w + 1, y - 3, 2 * w - 1, 4, ink);
  r(x - w + 2, y - 3, 2 * w - 3, 3, cream);
  r(x - w + 2, y - 2, 2 * w - 3, 1, jade);
  oval(x, y - 4, w, large ? 3 : 2, ink);
  oval(x, y - 4, w - 1, large ? 2 : 1, c);
  r(x - w + 1, y - 4, w - 1, 1, light);
  if (large) {
    r(x - 2, y - 9, 5, 4, pine);
    r(x - 1, y - 8, 3, 2, lime);
    dot(x - 1, y - 8, glint);
  }
}
function order(m) {
  boards(m);
  const { r } = m;
  for (const [y, h] of [
    [0, 19],
    [20, 20],
  ]) {
    r(1, y, 46, h, ink);
    r(2, y + 1, 44, h - 2, ochre);
    r(3, y + 2, 42, h - 4, edge);
    r(15, y + h - 1, 17, 1, gold);
  }
  for (const [k, [x, y]] of [
    [6, 8],
    [15, 8],
    [24, 8],
    [6, 15],
    [15, 15],
    [24, 15],
    [11, 29],
    [22, 29],
    [33, 29],
    [8, 36],
    [18, 36],
    [28, 36],
    [38, 36],
  ].entries())
    bowl(m, x, y, [rust, water, gold, plum][k % 4]);
  bowl(m, 37, 14, green, true);
}
function pot(m, step) {
  const { r, l, dot, oval } = m;
  r(0, 0, 48, 40, ink);
  for (let x = 0; x < 48; x += 6) {
    r(x, 0, 4, 28, edge);
    r(x, 0, 1, 28, oak);
  }
  boards(m, 0, 28);
  oval(21, 32, 20, 4, deepShade);
  oval(20, 24, 18, 10, night);
  for (const x of [3, 37]) {
    oval(x, 19, 5, 4, ink);
    oval(x, 19, 4, 3, ochre);
    oval(x, 19, 3, 2, edge);
  }
  oval(20, 24, 16, 9, ochre);
  r(4, 17, 33, 8, rust);
  r(5, 20, 29, 6, ochre);
  oval(20, 16, 18, 6, ink);
  oval(20, 16, 17, 5, gold);
  oval(20, 16, 15, 4, oak);
  oval(20, 17, 14, 3, rust);
  for (let x = 9; x < 33; x += 4) {
    dot(x, 17 + (x % 3), cream);
    r(x + 2, 16 + (x % 2), 2, 1, lime);
  }
  l(5, 22, 33, 22, edge);
  l(6, 23, 32, 23, gold);
  for (let x = 10; x < 32; x += 4) dot(x, 25, edge);
  r(10, 28, 8, 1, gold);
  r(8, 24, 2, 4, cream);
  l(28, 17, 39, 2, ink);
  l(29, 17, 40, 2, sand);
  l(30, 17, 41, 2, oak);
  for (const x of [13, 22])
    for (let j = 0; j < 12; j++) {
      const ax = x + Math.round(2 * Math.sin((step + j) / 2));
      r(ax, 12 - j, 2, 1, ray);
      if (j < 9) dot(ax, 12 - j, linen);
    }
  for (let j = 0; j < 5; j++) {
    const x = 31 + j * 4,
      y = 24 + (j % 3) * 3;
    l(37, 39, x, y, pine);
    l(38, 39, x + 1, y + 1, green);
    oval(x, y, 3, 2, pine);
    oval(x, y - 1, 2, 2, leaf);
    r(x - 2, y - 2, 3, 1, lime);
    dot(x + 1, y, green);
  }
  l(34, 35, 40, 34, cream);
}
function tent(m, step) {
  const { sky, palm, r, dot, l, oval } = m;
  sky(air, light, sand, linen);
  oval(39, 4, 4, 4, glint);
  palm(47, 31, 21, -1);
  oval(19, 33, 20, 3, shade);
  r(3, 15, 31, 17, edge);
  r(4, 17, 29, 13, red);
  r(14, 18, 10, 14, night);
  r(15, 19, 1, 13, oak);
  r(9, 28, 7, 2, rust);
  r(24, 28, 6, 2, rust);
  for (let k = 0; k < 21; k++) {
    const h = 8 + Math.floor(k * 0.46);
    for (const dir of [-1, 1]) {
      r(18 + dir * k, h, 1, 19 - h, ink);
      r(18 + dir * k, h + 1, 1, 17 - h, k % 5 === 0 ? linen : red);
      dot(18 + dir * k, h, blush);
    }
  }
  r(17, 5, 2, 4, oak);
  r(19, 5, 4 + (step % 3), 2, jade);
  dot(19, 5, gold);
  r(1, 18, 34, 1, gold);
  l(34, 17, 42, 33, dark);
  r(41, 31, 2, 4, oak);
  for (let j = 0; j <= 8; j++)
    r(14 - j, 31 + j, 11 + j * 2, 1, j % 4 === 0 ? cream : j % 2 === 0 ? rust : red);
  for (const x of [5, 8, 32, 35]) dot(x, 34 + (x % 4), ochre);
}
function table(m) {
  const { r, dot, oval } = m;
  boards(m);
  oval(27, 25, 20, 10, deepShade);
  r(7, 3, 34, 32, ink);
  r(9, 3, 14, 28, sea);
  r(11, 5, 12, 25, cream);
  r(24, 3, 15, 30, jade);
  r(25, 5, 12, 25, glint);
  r(24, 6, 1, 24, linen);
  for (let i = 0; i < 7; i++) {
    r(12 + (i % 3), 7 + i * 3, 10 - (i % 3), 1, [oak, sea, red][i % 3]);
    r(26, 7 + i * 3, 10 - (i % 4) * 2, 1, stone);
  }
  r(23, 31, 2, 6, gold);
  r(11, 29, 10, 1, linen);
  r(29, 2, 6, 18, linen);
  r(30, 2, 5, 16, cream);
  r(31, 4, 1, 10, rust);
  r(33, 5, 1, 8, ochre);
  oval(8, 29, 6, 3, ink);
  oval(8, 27, 5, 3, jade);
  oval(8, 25, 4, 2, water);
  oval(8, 25, 3, 1, night);
  for (let v = 0; v < 20; v++) {
    const a = 6 + Math.floor(v / 4);
    r(a, 25 - v, 2, 1, ink);
    dot(a, 25 - v, gold);
  }
}
function bolts(m) {
  const { r, dot, l } = m;
  boards(m);
  for (const [i, tone] of [jade, plum, rust, red].entries()) {
    const a = i * 3 - 1,
      b = 1 + 8 * i;
    r(a, b, 38, 14, ink);
    r(a + 1, b + 1, 36, 12, tone);
    for (let d = 0; d < 4; d++) {
      r(a + 3 + d * 9, b + 1, 1, 11, deepShade);
      r(a + 1, b + 3 + d * 2, 3, 1, gold);
    }
    l(a + 1, b + 1, a + 36, b + 1, i === 3 ? blush : linen);
    for (let k = a + 6; k < a + 35; k += 6) {
      r(k - 1, b + 4, 3, 1, sand);
      r(k, b + 3, 1, 3, gold);
      dot(k, b + 4, cream);
    }
  }
  r(31, 25, 1, 13, glint);
  r(32, 26, 1, 12, shade);
  r(9, 35, 35, 1, rust);
}
function purse(m) {
  const { r, l, oval, dot } = m;
  boards(m);
  oval(23, 32, 17, 4, deepShade);
  oval(22, 25, 13, 10, ink);
  r(13, 10, 19, 19, ink);
  oval(22, 24, 12, 9, ochre);
  r(14, 12, 16, 15, gold);
  oval(20, 24, 9, 8, gold);
  for (const x of [12, 17, 22, 27]) {
    l(x, 6, x + 3, 13, edge);
    r(x + 1, 7, 4, 6, ochre);
    r(x + 2, 7, 2, 4, gold);
  }
  r(12, 12, 20, 3, night);
  r(12, 13, 20, 1, grey);
  for (const z of [-1, 1]) {
    l(22, 14, 22 + z * 14, 9, night);
    l(22 + z * 14, 9, 22 + z * 16, 13, night);
    l(22 + z * 16, 13, 22 + z * 15, 22, night);
    r(21 + z * 15, 21, 3, 3, night);
    dot(22 + z * 15, 21, gold);
  }
  for (const x of [15, 21, 27]) {
    r(x - 1, 25, 3, 1, rust);
    r(x, 24, 1, 3, rust);
    dot(x, 25, cream);
  }
  l(11, 22, 15, 19, rust);
  for (const x of [15, 21, 27]) {
    l(x, 19, x + 3, 22, red);
    l(x + 3, 22, x + 6, 19, red);
  }
  r(14, 17, 3, 2, cream);
  r(18, 32, 9, 1, sand);
}

function stitches(m, step) {
  const { r, dot, oval, l } = m;
  boards(m);
  r(5, 6, 32, 28, deepShade);
  r(4, 5, 32, 27, ink);
  r(4, 5, 31, 26, red);
  r(6, 7, 28, 22, rust);
  for (let i = 4; i < 35; i += 3) {
    r(i, 4, 1, 3, blush);
    r(i + 1, 29, 1, 3, red);
  }
  for (let y = 8; y < 29; y += 3) {
    r(5, y, 28, 1, shade);
    r(3, y, 2, 1, blush);
  }
  const n = Math.min(step + 1, 6);
  for (let i = 0; i < n; i++) {
    const x = 7 + 4 * i;
    r(x, 13, 3, 2, ink);
    r(x, 13, 3, 1, light);
    dot(x + 2, 12, glint);
  }
  const start = 6 + n * 4;
  l(start, 13, start + 3, 18, cream);
  l(start + 3, 18, 32, 22, cream);
  l(32, 22, 39, 18, cream);
  l(39, 18, 41, 10, cream);
  l(41, 10, 36, 6, cream);
  l(16, 27, 36, 6, night);
  l(15, 27, 35, 6, glint);
  oval(35, 6, 2, 2, limestone);
  dot(35, 6, edge);
  for (let i = 0; i < 3; i++) r(39 + i, 29 - i * 3, 2, 2, stone);
}
function sevenNotes(m, step) {
  const { r, l, dot, oval } = m;
  r(0, 0, 48, 40, plum);
  for (let i = 0; i < 48; i += 6) {
    r(i, 0, 3, 40, deepShade);
    r(i + 1, 0, 1, 29, shade);
  }
  r(0, 25, 48, 15, red);
  for (let j = 28; j <= 39; j += 4) r(0, j, 48, 1, ochre);
  oval(25, 34, 21, 5, deepShade);
  for (const x of [5, 40]) {
    r(x - 1, 4, 4, 30, dark);
    r(x, 4, 2, 29, oak);
    oval(x, 4, 2, 2, ochre);
    dot(x, 3, light);
    r(x, 6, 1, 19, sand);
  }
  r(7, 6, 33, 4, dark);
  r(7, 6, 33, 2, ochre);
  r(7, 6, 33, 1, sand);
  r(3, 22, 41, 8, dark);
  r(4, 22, 39, 4, ochre);
  r(4, 25, 39, 1, sand);
  for (const x of [3, 40]) {
    r(x, 29, 4, 7, dark);
    r(x, 30, 2, 5, oak);
    r(x + 1, 30, 1, 4, ochre);
  }
  l(4, 9, 24, 12, cream);
  l(24, 12, 42, 9, cream);
  for (let a = 0; a < 7; a++) {
    const x = 7 + a * 5,
      b = 10 + Math.floor(2 * Math.sin((a * Math.PI) / 6));
    r(x, b, 4, 8, shade);
    r(x, b, 4, 7, linen);
    r(x, b, 4, 6, step % 7 === a ? gold : glint);
    r(x + 1, b - 1, 1, 2, red);
    r(x + 1, b + 2, 2, 1, jade);
    if (a !== 6) r(x + 1, b + 4, 1, 1, oak);
  }
}
function tie(m, x, y, ragged = false) {
  const { r, l, dot, oval } = m;
  r(x + 2, y + 2, 30, 14, deepShade);
  r(x - 1, y - 1, 32, 15, dark);
  r(x, y, 30, 13, linen);
  r(x, y, 30, 11, glint);
  l(x, y, x + 13, y + 7, sand);
  l(x + 29, y, x + 16, y + 7, sand);
  if (ragged)
    for (let i = 0; i < 13; i++) {
      const d = Math.floor(4 * Math.abs(Math.sin((Math.PI * i) / 6)));
      r(x - 1, y + i, d + 1, 1, oak);
      dot(x + d, y + i, dark);
    }
  r(x + 14, y - 1, 2, 15, night);
  r(x - 1, y + 6, 32, 1, night);
  l(x + 14, y + 6, x + 9, y + 11, ink);
  l(x + 15, y + 6, x + (ragged ? 27 : 20), y + 11, ink);
  oval(x + 15, y + 6, 3, 3, edge);
  oval(x + 15, y + 5, 2, 2, gold);
  dot(x + 15, y + 4, light);
}
function tied(m) {
  boards(m);
  tie(m, 4, 4);
  tie(m, 12, 21, true);
}
function paper(m, step) {
  const { r, l, dot } = m;
  boards(m);
  r(2, 3, 21, 34, jade);
  r(3, 3, 18, 33, linen);
  r(4, 3, 16, 31, glint);
  r(20, 4, 1, 30, ochre);
  for (let j = 0; j < 7; j++) {
    r(6, 6 + 4 * j, 7 - (j % 3), 1, ochre);
    r(16, 6 + 4 * j, 2, 1, ink);
  }
  l(14, 3, 14, 33, sea);
  const d = Math.max(0, 8 - 2 * step);
  for (let j = 0; j < 31; j++) {
    const x = 21 + Math.abs(5 - (j % 10));
    r(21, 3 + j, x - 21, 1, cream);
    dot(x, 3 + j, ochre);
    r(x + 1 + d, 3 + j, 15 - (x - 21), 1, glint);
    if (j === 14) {
      r(21, 17, x - 21, 1, sea);
      r(x + 1 + d, 17, 15 - (x - 21), 1, sea);
    }
  }
  r(35 + d, 3, 1, 31, water);
  r(36 + d, 4, 1, 30, linen);
  r(37 + d, 4, 1, 31, edge);
  l(35 + d, 9, 42 + d, 6, night);
  l(35 + d, 9, 43 + d, 11, night);
  r(36 + d, 7, 3, 4, gold);
}
function cart(m) {
  const { r, sky, dot, l, oval, palm } = m;
  sky(water, air, ochre, sand);
  palm(1, 26, 18);
  r(0, 28, 48, 9, linen);
  r(0, 34, 48, 1, ochre);
  oval(22, 33, 21, 3, deepShade);
  l(32, 24, 47, 17, ink);
  l(32, 23, 47, 16, oak);
  for (const x of [7, 26]) {
    r(x, 13, 5, 13, edge);
    r(x, 13, 2, 13, ochre);
  }
  for (const y of [21, 16]) {
    r(8, y, 22, 5, ink);
    r(9, y, 19, 4, grey);
    oval(18, y, 10, 3, dark);
    oval(18, y, 9, 2, limestone);
    r(9, y + 2, 7, 1, stone);
    dot(23, y + 2, sand);
  }
  r(23, 9, 3, 8, edge);
  r(22, 9, 6, 4, red);
  r(22, 10, 4, 1, blush);
  r(4, 22, 32, 6, ink);
  r(5, 23, 30, 3, oak);
  r(5, 23, 30, 1, sand);
  for (const x of [9, 29]) {
    oval(x, 29, 6, 6, ink);
    oval(x, 29, 5, 5, ochre);
    oval(x, 29, 4, 4, dark);
    for (const d of [-3, 0, 3]) l(x - 3, 29 - d, x + 3, 29 + d, sand);
    r(x, 25, 1, 9, sand);
    r(x - 1, 28, 3, 3, edge);
    dot(x, 29, gold);
  }
}
function wells(m, step) {
  const { sky, palm, oval, r, dot, l } = m;
  sky(violet, blush, plum, ochre);
  oval(15, 8, 5, 5, gold);
  r(10, 9, 15, 1, blush);
  for (const [x, y, w] of [
    [32, 18, 5],
    [13, 30, 9],
  ]) {
    oval(x, y + 5, w + 3, 2, shade);
    r(x - w, y, w * 2 + 1, 6, edge);
    r(x - w + 1, y + 1, w * 2 - 2, 4, linen);
    for (let d = -1; d <= 1; d++) {
      r(x + 3 * d, y + 2, 1, 2, stone);
      dot(x + 3 * d + 1, y + 5, sand);
    }
    oval(x, y, w, 3, ink);
    oval(x, y - 1, w, 3, cream);
    oval(x, y - 1, w - 2, 2, jade);
    r(x - w + 3, y, w, 1, water);
    for (const a of [x - w + 1, x + w - 1]) r(a, y - w - 1, 2, w + 2, dark);
    r(x - w - 1, y - w - 1, w * 2 + 3, 2, dark);
    r(x - w - 1, y - w - 1, w * 2 + 3, 1, sand);
    r(x, y - w, 1, w - 2, gold);
  }
  palm(46, 36, 23, -1);
  for (let j = 0; j <= step * 2 && j < 15; j++) {
    const a = 25 + Math.round(5 * Math.cos(j / 2));
    dot(a, 37 - j, cream);
    if (j % 2 === 0) l(a + 1, 37 - j, a + 2, 37 - j, sand);
  }
}

function fire(m, step) {
  const { r, l, oval, dot, sky } = m;
  sky(night, violet, plum, ink);
  for (const [x, y] of [
    [4, 7],
    [8, 2],
    [17, 6],
    [25, 4],
    [31, 2],
    [43, 7],
    [46, 3],
  ]) {
    dot(x, y, glint);
    if ((x + step) % 4 === 0) {
      r(x - 1, y, 3, 1, ray);
      r(x, y - 1, 1, 3, ray);
    }
  }
  for (const x of [0, 40]) {
    for (let j = 0; j < 8; j++) {
      r(x - j, 12 + j, j * 2 + 1, 1, dark);
      dot(x - j, 11 + j, sand);
    }
    r(x - 7, 18, 15, 6, dark);
    r(x - 6, 19, 12, 4, edge);
    r(x - 2, 17, 5, 7, ochre);
    r(x, 19, 3, 5, gold);
    r(x - 7, 18, 14, 1, rust);
  }
  oval(22, 29, 20, 7, edge);
  oval(22, 29, 16, 6, rust);
  oval(22, 28, 13, 5, dark);
  for (let j = 0; j < 12; j++) {
    const x = 22 + Math.round(12 * Math.cos((j * Math.PI) / 6)),
      y = 28 + Math.round(5 * Math.sin((j * Math.PI) / 6));
    oval(x, y, 3, 2, ink);
    r(x - 1, y - 1, 4, 2, oak);
    r(x - 1, y - 1, 3, 1, sand);
  }
  oval(22, 22, 16, 13, ray);
  oval(22, 21, 11, 11, ray);
  for (const d of [-1, 1]) {
    l(16, 27 - 2 * d, 29, 27 + 2 * d, ink);
    l(16, 28 - 2 * d, 29, 28 + 2 * d, edge);
  }
  for (const [x, h] of [
    [17, 7],
    [26, 11],
    [22, 15],
  ]) {
    for (let k = 0; k < h; k++) {
      const a = x + Math.round(Math.sin((step + k) * 0.62) * (k / h) * 3),
        w = Math.floor((4 * (h - k)) / h);
      r(a - w, 27 - k, 1 + 2 * w, 1, rust);
      if (w) r(a - w + 1, 27 - k, 2 * w - 1, 1, gold);
      if (w > 1) r(a - w + 2, 27 - k, 2 * w - 3, 1, light);
    }
    dot(x + 2, 10 + ((x + step) % 3), gold);
    dot(x, 8 - ((step + x) % 4), blush);
  }
}
function rug(m, step) {
  const { r, l, oval, dot } = m;
  r(0, 0, 48, 40, ink);
  r(3, 0, 42, 40, plum);
  r(5, 1, 38, 38, red);
  r(10, 2, 28, 36, jade);
  for (let y = 0; y < 40; y += 6)
    for (const x of [7, 40]) {
      r(x - 1, y, 3, 1, gold);
      r(x, y - 1, 1, 3, gold);
      dot(x, y, glint);
    }
  r(13, 5, 23, 31, deepShade);
  r(12, 4, 23, 30, sand);
  r(12, 4, 22, 29, cream);
  for (const [x, y] of [
    [14, 6],
    [14, 26],
  ]) {
    for (let i = 0; i < 3; i++)
      r(x + 2 * (i % 2), y + 2 * i, 17 - 3 * (i % 2), 1, i % 2 ? jade : edge);
  }
  for (const [n, c] of [plum, stone, leaf, violet, rust, oak, sea].entries()) {
    const x = 15 + (n % 4) * 5,
      y = (n < 4 ? 15 : 21) + (n % 2);
    oval(x, y + 1, 2, 2, shade);
    oval(x, y, 2, 2, c);
    dot(x - 1, y - 1, glint);
  }
  for (const y of [9, 27]) {
    oval(39, y, 15, 11, ray);
    if ((step + y) % 4 === 0) l(6, y, 8, y, sand);
  }
}
const scenes = {
  Plate: [
    ['Two boxes and the green lid', 'The last bunch of coriander'],
    [order, pot],
  ],
  Pen: [
    ['The blue book and a dinner bill', 'Aisha’s kitchen on the road'],
    [table, tent],
  ],
  Cloth: [
    ['A yellow purse with two black strings', 'One white line in the cloth'],
    [purse, bolts],
  ],
  Thread: [
    ['Seven slips on the chair rail', 'Hanan’s six stitches'],
    [sevenNotes, stitches],
  ],
  Wax: [
    ['The valleys in the ledger', 'Two letters in black string'],
    [paper, tied],
  ],
  Handle: [
    ['Two wells beyond the pass', 'The mill on the cart'],
    [wells, cart],
  ],
  Quiet: [
    ['Seven pebbles between the lines', 'The circle after sunset'],
    [rug, fire],
  ],
};
export const openings = Object.keys(scenes);
export function illustrate(g, opts) {
  const scene = scenes[opts.key];
  if (scene) paintPair(g, opts, scene[0], scene[1]);
}
