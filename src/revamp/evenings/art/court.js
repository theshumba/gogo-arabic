// The petition court, eleven paces of paper, a moonlit gallery, the citrus garden,
// the two circles and the manuscript hall. One tile is still the traveller’s width.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { braid, textile, rolls, letter, fronds } from '../../art/craft/details.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, twilight, sunlight, stool, pottery, houses } = sitting;
const { ink, shade, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { plum, brick, lagoon, indigo, pine, mulberry, azure, olive } = threads;
const evening = {
  ...twilight,
  sky: ['#191744', '#2e2365', '#4f327c', '#894384', '#b6607f', '#e8846e', '#ffb57f'],
  stone: ['#291b3a', '#5f314b', '#95526a', '#ce7966', '#ffbb7d'],
  marble: ['#251942', '#4c3163', '#775387', '#b87e8b', '#f5bf9e'],
  leaves: ['#142138', '#193644', '#164955', '#25816b', '#72a962'],
};
const dawn = {
  ...sunlight,
  sky: ['#2b799f', '#369ebe', '#62c1cf', '#8ed9cd', '#b6e4cb', '#ffecb7', '#fffab1'],
  stone: ['#47233f', '#914742', '#bf7350', '#f2b86c', '#fff8b6'],
  marble: ['#412a52', '#78526c', '#af8271', '#f7c789', '#fff7c8'],
  leaves: olive,
};
function terrace(b, t, y, v) {
  const { r, d, rand } = b,
    m = t.marble;
  r(0, y, 352, 144 - y, m[1]);
  for (let i = 0; i < 9; i++)
    for (let j = -1; j < 13; j++) {
      const xx = j * 30 + (i % 2) * 15,
        yy = i * 10 + y;
      r(xx, yy, 29, 9, rand(4) ? m[3] : m[2]);
      r(xx, yy, 29, 1, m[4]);
      for (let z = 0; z < 9; z++) d(xx + rand(28), yy + rand(8), m[1 + rand(4)], 0.4);
    }
  for (let x = 0; x < 352; x += 14) {
    r(x, 133, 14, 6, v[1]);
    r(x, 133, 14, 1, v[3]);
    b.gem(x + 6, 136, 2, v[3]);
    d(x + 6, 136, gilt);
  }
  r(0, y, 352, 9, m[0], 0.45);
}
function limestone(b, t, x, y, w, h) {
  const { r, rand, d } = b,
    m = t.stone;
  r(x, y, w, h, m[1]);
  for (let j = 0; j < h - 1; j += 10)
    for (let i = j % 20 ? 6 : 0; i < w - 1; i += 19) {
      const ww = Math.min(18, w - 1 - i),
        hh = Math.min(9, h - 1 - j);
      r(x + i, y + j, ww, hh, rand(4) ? m[2] : m[3]);
      r(x + i, y + j, ww, 1, m[4], 0.5);
      for (let k = 0; k < 4; k++) d(x + i + rand(ww), y + j + rand(hh), m[2 + rand(2)]);
    }
  r(x, y, w, 3, m[1], 0.6);
  r(x, y + h - 6, w, 4, m[3]);
}
function shaft(b, t, x, y, h, v) {
  const { r, gem } = b,
    m = t.marble;
  b.oval(x, y, 16, 4, m[0], 0.5);
  r(x - 7, y - h, 15, h, m[0]);
  r(x - 6, y - h, 13, h - 2, m[2]);
  r(x - 4, y - h, 7, h - 2, m[3]);
  r(x - 4, y - h, 2, h - 4, m[4]);
  for (const yy of [y - h, y - 11]) {
    r(x - 10, yy, 21, 9, m[0]);
    r(x - 9, yy + 1, 19, 7, v[2]);
    r(x - 9, yy + 1, 19, 1, v[4]);
    gem(x, yy + 4, 3, v[0]);
    gem(x, yy + 4, 1, gilt);
    r(x - 12, yy - 3, 25, 3, m[3]);
    r(x - 12, yy - 3, 25, 1, m[4]);
  }
  r(x - 12, y - 3, 25, 4, m[1]);
  r(x - 12, y - 3, 25, 1, m[4]);
}
function pointed(b, x, y, w, bot, v, open = false) {
  const { r, d, gem } = b;
  for (let dx = -w; dx <= w; dx++) {
    const i = Math.abs(dx) / w,
      dy = Math.floor(w * 0.89 * (1 - Math.sqrt(1 - i ** 1.35)));
    if (!open) r(x + dx, y + dy, 1, bot - y - dy, v[0]);
    r(x + dx, y + dy - 4, 1, 11, v[0]);
    r(x + dx, y + dy - 2, 1, 7, dx % 9 ? v[2] : v[1]);
    r(x + dx, y + dy - 2, 1, 1, v[4]);
    r(x + dx, y + dy + 3, 1, 1, gilt);
    d(x + dx, y + dy + 4, v[3]);
  }
  gem(x, y - 2, 5, v[0]);
  gem(x, y - 2, 3, gilt);
  gem(x, y - 2, 1, v[2]);
}
function lattice(b, x, y, w, h, v, t, day) {
  const { d, r } = b;
  pointed(b, x, y, w, y + h, v);
  for (let i = -w + 3; i <= w - 3; i++) {
    const dy = Math.floor(0.89 * w * (1 - Math.sqrt(1 - (Math.abs(i) / w) ** 1.35)));
    for (let j = dy + 7; j < h - 4; j++) {
      const c = (j + i) % 6 === 0 || (j - i) % 6 === 0;
      d(
        x + i,
        y + j,
        c
          ? i % 3 === 0
            ? v[3]
            : v[1]
          : day
            ? t.sky[Math.floor((j * 6) / h)]
            : i % 9 && j % 5
              ? straw
              : oak
      );
    }
  }
  r(x - w - 2, y + h - 3, 2 * w + 5, 4, ink);
  r(x - w - 2, y + h - 3, 2 * w + 5, 2, t.marble[4]);
}
function hanging(b, x, y, v) {
  b.l(x, 0, x, y - 4, walnut);
  for (let i = 0; i < y - 6; i += 4) b.d(x, i, gilt);
  light(b, x, y, v);
}
function stack(b, x, y, w, v) {
  const { r, rand } = b;
  for (let i = 0; i < 4; i++) {
    const a = x + rand(4),
      yy = y - i * 4;
    r(a, yy, w, 5, v[i % 3]);
    r(a + 1, yy + 1, w - 4, 2, i % 2 ? straw : ivory);
    r(a + w - 5, yy, 1, 4, v[4]);
  }
}
function gate(b, t, day) {
  const { r, d, oval, gem, l } = b,
    m = t.marble;
  houses(b, 1, day, t);
  terrace(b, t, 78, azure);
  for (const [a, w] of [
    [0, 91],
    [272, 80],
  ]) {
    limestone(b, t, a, 31, w, 57);
    for (let x = a; x < a + w - 6; x += 14) {
      r(x, 23, 9, 11, m[1]);
      r(x, 23, 7, 10, m[3]);
      r(x, 23, 7, 2, m[4]);
    }
    braid(b, a, 34, w, plum, lagoon);
    for (let x = a + 15; x < a + w - 9; x += 25) lattice(b, x, 50, 9, 29, indigo, t, day);
  }
  for (const x of [112, 247]) {
    limestone(b, t, x - 26, 8, 53, 80);
    r(x - 29, 3, 59, 8, m[1]);
    braid(b, x - 29, 3, 59, azure, plum);
    lattice(b, x - 10, 18, 8, 28, plum, t, day);
    lattice(b, x + 10, 18, 8, 28, plum, t, day);
    braid(b, x - 24, 47, 49, plum, lagoon);
    r(x - 21, 56, 43, 31, walnut);
    r(x - 19, 57, 39, 28, oak);
    for (let i = 0; i < 3; i++) letter(b, x - 17 + 12 * i, 60 + 4 * (i % 2), brick);
    letter(b, x - 7, 73, lagoon);
  }
  // The hollow stone fountain. Dry reeds rustle in the upper bowl.
  r(130, 0, 98, 5, ink);
  r(132, 0, 94, 3, oak);
  for (const x of [141, 217]) shaft(b, t, x, 89, 62, azure);
  pointed(b, 179, 9, 38, 79, azure, true);
  hanging(b, 179, 28, plum);
  for (const x of [15, 332]) shaft(b, t, x, 121, 111, plum);
  oval(61, 120, 39, 13, m[0], 0.65);
  for (const [y, w] of [
    [116, 35],
    [89, 20],
    [70, 11],
  ]) {
    oval(59, y, w, 8, m[0]);
    oval(59, y - 3, w - 1, 8, m[3]);
    oval(59, y - 5, w - 1, 7, m[4]);
    oval(59, y - 5, w - 4, 5, azure[1]);
    oval(59, y - 5, w - 6, 3, m[2]);
    for (let i = -w + 6; i < w - 3; i += 8) {
      gem(59 + i, y + 1, 2, azure[2]);
      d(59 + i, y + 1, gilt);
    }
    if (w > 12) {
      r(54, y - 28, 11, 23, m[1]);
      r(55, y - 28, 7, 22, m[3]);
      r(55, y - 28, 2, 21, m[4]);
    }
  }
  for (let i = -3; i <= 3; i++) {
    l(59 + i, 65, 59 + i * 3, 53 + (i % 3), walnut);
    l(60 + i, 65, 60 + i * 3, 53 + (i % 3), gilt);
  }
  stool(b, 281, 110);
  rolls(b, 271, 95, brick);
  letter(b, 282, 95, azure);
  pottery(b, 312, 120, mulberry);
}
function desk(b, x, y, w, v) {
  const { r, gem, oval } = b;
  oval(x + w / 2, y, w * 0.59, 5, shade, 0.5);
  for (const a of [x + 2, x + w - 8]) {
    r(a, y - 13, 6, 14, ink);
    r(a + 1, y - 13, 3, 12, cedar);
  }
  r(x, y - 23, w, 15, walnut);
  r(x + 2, y - 22, w - 4, 10, oak);
  r(x + 2, y - 21, w - 4, 1, straw);
  for (let i = 5; i < w - 5; i += 10) gem(x + i, y - 10, 2, v[2]);
}
function writing(b, t, day) {
  const { r, rand, d } = b;
  limestone(b, t, 0, 0, 352, 81);
  terrace(b, t, 81, brick);
  braid(b, 0, 3, 352, brick, plum);
  for (const x of [34, 72, 110]) lattice(b, x, 19, 15, 50, mulberry, t, day);
  for (const x of [144, 266, 338]) shaft(b, t, x, 88, 87, brick);
  for (const x of [206, 300]) {
    r(x - 26, 19, 52, 57, ink);
    r(x - 24, 21, 48, 52, walnut);
    for (let a = x - 21; a < x + 22; a += 16)
      for (let y = 23; y < 73; y += 10) {
        r(a, y, 12, 9, timber);
        r(a, y, 12, 2, oak);
        r(a + 4, y + 3, 4, 1, gilt);
      }
  }
  hanging(b, 166, 35, brick);
  hanging(b, 320, 24, lagoon);
  desk(b, 8, 94, 114, brick);
  for (const x of [20, 49, 62, 90]) {
    rolls(b, x, 74, indigo);
    letter(b, x + 3, 76, brick);
  }
  desk(b, 245, 108, 79, indigo);
  stack(b, 298, 87, 19, azure);
  rolls(b, 277, 90, mulberry);
  // The clerk could not fit a whole refusal on his desk.
  for (const [x, y, w, h, c] of [
    [259, 87, 51, 10, ivory],
    [300, 95, 10, 25, straw],
    [271, 118, 39, 12, ivory],
    [271, 128, 10, 16, straw],
    [49, 136, 232, 7, ivory],
  ]) {
    r(x - 1, y - 1, w + 2, h + 2, walnut);
    r(x, y, w, h, c);
    for (let i = 0; i < (w * h) / 12; i++) {
      const u = x + 2 + rand(w - 6),
        q = y + 1 + rand(Math.floor(h / 3)) * 3;
      r(u, q, rand(3) + 1, 1, cedar);
      d(u, q + 1, oak);
    }
  }
  for (const x of [47, 258]) {
    const y = x === 47 ? 133 : 85;
    r(x, y, 4, 14, walnut);
    r(x + 1, y + 1, 2, 12, straw);
  }
  pottery(b, 81, 107, pine);
  stack(b, 21, 121, 29, plum);
  light(b, 50, 110, indigo);
}
function gallery(b, t, day) {
  const { r, gem, l, d } = b;
  houses(b, 4, day, t);
  terrace(b, t, 78, lagoon);
  limestone(b, t, 0, 0, 109, 80);
  limestone(b, t, 242, 0, 110, 80);
  pointed(b, 175, 6, 63, 88, plum, true);
  for (const x of [111, 239]) shaft(b, t, x, 89, 58, plum);
  for (const x of [30, 79, 271, 321]) {
    const v = [30, 321].includes(x) ? pine : mulberry;
    r(x - 19, 4, 39, 68, ink);
    r(x - 18, 5, 37, 66, oak);
    r(x - 16, 7, 33, 62, walnut);
    r(x - 14, 9, 29, 58, v[0]);
    r(x - 14, 9, 29, 2, v[2]);
    r(x - 12, 12, 25, 49, plum[1]);
    // Robes and the family’s woven device, each hung on a carved rail.
    r(x - 12, 25, 25, 2, gilt);
    for (let i = 0; i < 30; i++) {
      const w = 6 + Math.floor(i * 0.16);
      r(x - w, 23 + i, 2 * w + 1, 1, v[3]);
      r(x - w + 1, 23 + i, 2 * w - 1, 1, v[2]);
      d(x + 1, 23 + i, gilt);
      if (i < 11) {
        const dx = 7 + Math.floor(i * 0.46);
        for (const a of [-1, 1]) r(x + dx * a - 2, 24 + i, 5, 1, v[i === 10 ? 4 : 3]);
      }
    }
    l(x - 5, 23, x + 1, 32, gilt);
    l(x + 5, 23, x + 1, 32, gilt);
    r(x - 10, 51, 21, 1, gilt);
    gem(x, 17, 4, v[0]);
    gem(x, 17, 3, gilt);
    gem(x, 17, 1, v[2]);
    r(x - 8, 56, 17, 6, straw);
    r(x - 6, 58, 9, 1, timber);
    r(x - 4, 60, 10, 1, cedar);
  }
  for (let x = 0; x < 352; x += 10) l(x, 144, x + 62, 80, plum[0], 0.18);
  // The screen runs on two tracks. The moon marks a different fold each hour.
  for (const base of [day ? 9 : 22, day ? 323 : 285]) {
    r(base, 2, 5, 94, walnut);
    r(base + 1, 2, 1, 92, oak);
    for (let j = 3; j < 96; j += 4) l(base, j, base + 24, j - 17, cedar, 0.8);
    for (let j = 3; j < 96; j += 4) l(base, j - 17, base + 24, j, walnut, 0.8);
    r(base + 23, 2, 4, 94, walnut);
    r(base + 24, 2, 1, 92, oak);
    r(base - 3, 92, 34, 5, ink);
    r(base - 2, 93, 33, 2, cedar);
  }
  braid(b, 0, 1, 352, plum, azure);
  for (const x of [129, 223]) hanging(b, x, x === 129 ? 22 : 34, plum);
  for (const x of [34, 318]) {
    pottery(b, x, 122, azure);
    fronds(b, x, 104, t.leaves);
  }
  for (const x of [74, 278]) {
    roll(b, x - 13, 104, plum, 28);
    letter(b, x - 5, 100, azure);
  }
}
function lemon(b, t, x, y, h) {
  const { r, l, d, oval, rand } = b,
    v = t.leaves;
  oval(x, y, 34, 6, shade, 0.48);
  r(x - 4, y - h, 9, h, ink);
  r(x - 3, y - h, 6, h - 2, walnut);
  r(x - 2, y - h, 2, h - 4, oak);
  for (const a of [-1, 1]) {
    l(x, y - 21, x + 24 * a, y - h + 5, walnut);
    l(x, y - 22, x + 24 * a, y - h + 4, cedar);
    l(x, y - 8, x + 12 * a, y, timber);
  }
  for (let j = 0; j < 88; j++) {
    const xx = x - 34 + rand(69),
      yy = y - h + Math.floor((xx - x) ** 2 / 80) - 16 + rand(32);
    oval(xx, yy, 10, 8, v[0]);
    oval(xx, yy - 2, 9, 7, v[1]);
    oval(xx - 2, yy - 4, 7, 4, v[2]);
    for (let i = 0; i < 12; i++)
      r(xx - 8 + rand(15), yy - 10 + rand(7), 2 + rand(2), 1, v[3 + rand(2)]);
  }
  for (let i = 0; i < 20; i++) {
    const xx = x - 33 + rand(67),
      yy = y - h + Math.floor((xx - x) ** 2 / 80) - 9 + rand(29);
    oval(xx, yy, 3, 4, v[0]);
    oval(xx, yy - 1, 2, 3, oak);
    oval(xx, yy - 2, 2, 2, gilt);
    d(xx - 1, yy - 3, ivory);
  }
}
function garden(b, t, day) {
  const { r, d, oval, rand } = b,
    m = t.marble;
  houses(b, 0, day, t);
  terrace(b, t, 71, pine);
  r(0, 64, 352, 12, m[2]);
  r(0, 64, 352, 3, m[4]);
  r(0, 67, 352, 2, m[0]);
  for (let i = 0; i < 164; i++) {
    const x = rand(352),
      y = 61 + rand(12);
    oval(x, y, 6, 5, t.leaves[1]);
    oval(x, y - 2, 5, 3, t.leaves[2 + rand(2)]);
    d(x, y - 4, rand(3) ? mulberry[3] : ivory);
  }
  r(0, 78, 352, 10, m[0]);
  r(0, 80, 352, 6, lagoon[2]);
  for (let x = 0; x < 350; x += 5) r(x, 80 + rand(5), 2 + rand(6), 1, lagoon[3 + rand(2)]);
  for (const x of [95, 258]) {
    r(x - 5, 13, 11, 77, m[0]);
    r(x - 4, 13, 7, 76, m[2]);
    r(x - 4, 15, 2, 74, m[4]);
    braid(b, x - 9, 21, 19, pine, olive);
  }
  for (let k = 0; k < 4; k++) r(71 - k * 3, 7 + k * 3, 215 + k * 6, 3, m[k + 1]);
  for (let x = 74; x < 284; x += 12) r(x, 3, 8, 8, walnut);
  for (let i = 0; i < 97; i++) {
    const x = 75 + rand(205),
      y = rand(12);
    oval(x, y, 7, 6, t.leaves[i % 4]);
    if (i % 3 === 0) r(x, y + 4, 2, 3, gilt);
  }
  lemon(b, t, 40, 102, 66);
  lemon(b, t, 309, 99, 67);
  desk(b, 21, 122, 65, pine);
  roll(b, 24, 94, pine, 57);
  pottery(b, 266, 119, brick);
  for (let i = 0; i < 10; i++) {
    const x = 292 + rand(32),
      y = 117 + rand(9);
    oval(x, y, 3, 4, walnut);
    oval(x, y - 1, 2, 3, gilt);
    d(x, y - 2, ivory);
  }
}
function council(b, t, day) {
  const { r, oval, d, gem } = b,
    m = t.marble;
  houses(b, 5, day, t);
  terrace(b, t, 68, mulberry);
  for (const x of [15, 94, 256, 335]) {
    shaft(b, t, x, 85, 66, lagoon);
    r(x - 13, 8, 27, 16, m[2]);
  }
  for (const x of [55, 296]) {
    pointed(b, x, 17, 38, 81, mulberry);
    r(x - 36, 48, 73, 33, mulberry[1]);
    for (let i = -28; i <= 28; i += 8) {
      r(x + i, 46, 5, 32, mulberry[2]);
      r(x + i, 47, 1, 30, mulberry[3]);
    }
    braid(b, x - 36, 72, 73, brick, indigo);
    hanging(b, x, 36, mulberry);
  }
  for (let i = 0; i < 352; i++) {
    const h = 7 + Math.floor(9 * (1 + Math.sin(i * 0.04 + 1)));
    r(i, 0, 1, h, lagoon[1 + (i % 18 < 9 ? 1 : 0)]);
    r(i, h, 1, 3, lagoon[0]);
    d(i, h, gilt);
    if (i % 11 === 0) {
      r(i, h, 1, 6, straw);
      gem(i, h + 6, 1, oak);
    }
  }
  for (const [x, v] of [
    [53, plum],
    [296, lagoon],
  ]) {
    oval(x, 106, 51, 23, shade, 0.5);
    for (let i = 0; i < 5; i++) oval(x, 105, 50 - 2 * i, 22 - i, [v[0], v[3], gilt, v[1], v[2]][i]);
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7;
      roll(
        b,
        Math.round(x - 10 + 33 * Math.cos(a)),
        Math.round(98 + 14 * Math.sin(a)),
        i % 2 ? mulberry : indigo,
        19
      );
    }
    r(x - 8, 101, 17, 6, straw);
    r(x - 7, 100, 14, 5, ivory);
    d(x, 103, brick[2]);
  }
  // One unused chair sits outside both circles.
  r(202, 51, 21, 36, m[0]);
  r(204, 53, 17, 29, oak);
  r(205, 54, 15, 18, brick[1]);
  gem(212, 63, 6, brick[2]);
  gem(212, 63, 3, gilt);
  roll(b, 200, 73, brick, 26);
  r(206, 83, 13, 5, m[3]);
}
function hall(b, t, day) {
  const { r, gem, rand, d } = b,
    m = t.marble;
  limestone(b, t, 0, 0, 352, 81);
  terrace(b, t, 81, plum);
  for (const [x, w] of [
    [55, 25],
    [265, 67],
  ]) {
    r(x, 0, w, 80, ink);
    for (let j = 0; j < 5; j++) {
      const yy = 14 + j * 15;
      r(x - 2, yy, w + 4, 4, walnut);
      r(x - 2, yy, w + 4, 1, oak);
      for (let i = x + 3; i < x + w - 3; i += 5) {
        const h = 8 + rand(5),
          v = [brick, plum, azure, pine][rand(4)];
        r(i, yy - h, 4, h, v[1]);
        r(i, yy - h, 2, h - 1, v[2]);
        r(i, yy - h + 3, 3, 1, gilt);
        d(i + 3, yy - 3, v[3]);
      }
    }
  }
  for (const x of [99, 249]) shaft(b, t, x, 85, 92, azure);
  lattice(b, 174, 6, 37, 70, indigo, t, day);
  for (const x of [120, 228]) hanging(b, x, x === 120 ? 23 : 39, plum);
  // The frame holds seven leaves of a journey. A cup shelters an ink mark.
  r(120, 47, 107, 32, walnut);
  r(122, 49, 103, 28, oak);
  r(124, 51, 99, 24, indigo[0]);
  for (let j = 0; j < 7; j++) {
    const x = 126 + j * 14;
    r(x, 53, 12, 19, straw);
    r(x + 1, 53, 10, 18, ivory);
    for (let y = 56; y < 69; y += 3) r(x + 2, y, 4 + rand(5), 1, cedar);
    d(x + 7, 68, brick[2]);
  }
  for (let i = 0; i < 7; i++) {
    const x = 5 + i * 11,
      y = 58 + i * 10;
    r(0, y, x + 12, 10, m[0]);
    r(0, y + 1, x + 11, 7, m[2]);
    r(0, y + 1, x + 9, 3, m[4]);
    gem(x + 3, y + 5, 2, azure[2]);
  }
  light(b, 19, 65, indigo);
  desk(b, 269, 113, 66, plum);
  stack(b, 305, 93, 22, plum);
  letter(b, 273, 94, azure);
  rolls(b, 289, 92, pine);
  pottery(b, 253, 121, indigo);
}
const frames = [gate, writing, gallery, garden, council, hall];
const places = [0, 1, 3, 2, 0, 4, 3, 1, 0, 0, 1, 4, 1, 4, 5, 1, 0, 2, 4, 5, 0, 1, 2, 3];
const tellers = [
  259, 267, 281, 275, 262, 284, 283, 266, 258, 257, 265, 287, 268, 290, 292, 268, 278, 272, 286,
  292, 263, 270, 275, 280,
];
const listeners = [
  263,
  264,
  261,
  271,
  257,
  287,
  null,
  269,
  258,
  295,
  266,
  267,
  265,
  291,
  260,
  273,
  279,
  272,
  285,
  274,
  259,
  270,
  258,
  null,
];
export function composition(book, morning, row = 0) {
  const i = book - 1,
    who = (morning ? listeners : tellers)[i];
  const seats = [{ role: 'Traveller', x: 143, y: 119, row, dir: 'right' }];
  if (who != null)
    seats.push({ role: morning ? 'Listener' : 'Teller', x: 208, y: 119, row: who, dir: 'left' });
  return { book, morning, k: places[i], seats };
}
export function scene(info) {
  const { k, morning, book: n } = info;
  const t = morning ? dawn : evening,
    v = [azure, mulberry, pine, olive, brick, plum][k],
    u = k === 1 || k === 3 ? pine : indigo;
  const w = workbench({ id: 'palace-evening' + n }, 'palace');
  w.layer('Behind the Palace gate', 0, 0, 352, 144, 0, (b) => {
    sky(b, [1, 3, 5, 0, 2, 4][k], morning, t);
    frames[k](b, t, morning);
    textile(b, 103, 90, 145, 48, v, u);
    for (const x of [129, 195]) {
      roll(b, x, 112, u, 27);
      roll(b, x + 1, 106, v === brick ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if ([2, 7, 8, 13, 16, 21, 22, 24].includes(n)) {
      letter(b, 173, 99, v);
      rolls(b, 162, 104, indigo);
    } else if (n === 20) {
      b.oval(176, 106, 8, 3, ink);
      b.r(171, 98, 11, 8, azure[2]);
      b.r(171, 99, 11, 1, gilt);
      b.oval(176, 98, 5, 2, ivory);
      b.oval(176, 98, 4, 1, timber);
      b.l(175, 98, 178, 105, ink);
    } else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
