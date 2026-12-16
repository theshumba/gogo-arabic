// The travelling ledger. Each hanging strip stands for one passenger.
// Six routes share the same cushions but each keeps a different horizon.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import {
  textile,
  braid,
  letter,
  rolls,
  fronds,
  smallShip,
  thread,
} from '../../art/craft/details.js';
import { flysheet, post, ochre, linen, hemp } from '../../art/craft/canvaswork.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, windowBox, wall, stool, basket, pottery, sunlight, twilight } =
  sitting;
const { ink, shade, walnut, timber, cedar, oak, straw, ivory, gilt } = p;
const { azure, lagoon, pine, indigo, brick, plum, mulberry, olive } = threads;
const blues = [azure, plum, brick, pine, indigo, mulberry];
const sun = {
  ...sunlight,
  earth: ['#6d3038', '#ac5044', '#dc794b', '#efaa60', '#ffdc9c'],
  rock: ['#3e253d', '#62334a', '#914556', '#cd6b55', '#ff995f'],
  peak: ['#3e446a', '#595e80', '#767b98', '#b3c4cf', '#ffebd5'],
};
const dusk = {
  ...twilight,
  earth: ['#341931', '#56263e', '#893556', '#b15154', '#f8995f'],
  rock: ['#201838', '#3e2242', '#5c2a55', '#864064', '#c87375'],
  peak: ['#252753', '#3f3e69', '#675685', '#9c93b4', '#d1e4ed'],
};
const groups = [lagoon, mulberry, olive, plum, azure, brick];
function caravanLine(b, count) {
  const { r, d, gem } = b;
  const top = (i) => 1 + Math.round(7 * Math.sin((i * Math.PI) / 331));
  for (let i = 0; i < 332; i++) {
    r(10 + i, top(i), 1, 2, ink);
    if (i % 5) d(10 + i, top(i), gilt);
  }
  for (let i = 0; i < 24; i++) {
    const x = 20 + 13 * i + Math.floor(i / 4) * 2,
      y = top(x - 10);
    if (i >= count) {
      r(x, y, 2, 3, walnut);
      d(x, y, gilt);
      continue;
    }
    const dye = groups[Math.floor(i / 4)];
    r(x - 4, y, 9, 11, dye[0]);
    r(x - 3, y + 1, 7, 9, dye[2]);
    r(x - 3, y + 1, 4, 8, dye[3]);
    r(x - 2, y, 5, 2, straw);
    r(x - 3, y + 8, 7, 1, dye[4]);
    for (const a of [-3, 0, 3]) r(x + a, y + 10, 1, 2, dye[3]);
    gem(x, y + 5, 2, dye[1]);
    d(x, y + 5, dye[4]);
  }
  for (const x of [10, 341]) post(b, x, 0, 89, ochre);
}
function ground(b, y, t) {
  const { r, d, rand } = b,
    v = t.earth;
  r(0, y, 352, 144 - y, v[2]);
  for (let x = 0; x < 352; x++) {
    const edge = Math.round(y + 9 + 3 * Math.sin(x * 0.07) + 2 * Math.sin(x * 0.14));
    r(x, edge, 1, 144 - edge, v[3]);
    if (!(x % 3)) d(x, edge, v[4]);
  }
  for (let i = 0; i < 210; i++) {
    const x = rand(352),
      a = y + rand(145 - y);
    r(x, a, 2 + rand(6), 1, v[i % 3 ? 2 : 4], 0.5);
    if (i % 6 === 0) d(x - 2, a, v[1]);
  }
}
function ridge(b, x, y, w, t) {
  const { r, d, rand } = b;
  for (let i = -w; i <= w; i++) {
    const a = Math.round(y + Math.abs(i / w) * 39 + Math.cos(0.23 * i) * 3 + rand(3));
    if (a >= 79) continue;
    const v = i < 0 ? 2 : 1;
    r(i + x, a, 1, 80 - a, t.peak[v]);
    r(i + x, a, 1, Math.max(0, y + 11 - a + rand(5)), t.peak[v + 2]);
    for (let j = a + 6 + rand(4); j < 79; j += 6 + rand(6)) d(i + x, j, t.peak[0]);
  }
}
function hollow(b, k, morning, t) {
  sky(b, [1, 2, 3, 4, 5, 0][k], morning, t);
  const { r, d } = b;
  for (let j = 0; j < 3; j++)
    for (let x = 0; x < 352; x++) {
      const y = Math.round(
        45 + 7 * j + 4 * Math.sin(x * 0.055 + 0.5 * j + k) + 6 * Math.sin(x * 0.022 + k - j)
      );
      r(x, y, 1, 80 - y, t.dunes[j]);
      if (x % 5) d(x, y, t.earth[4], 0.45);
    }
}
function trunk(b, x, y, dye, h = 21) {
  const { r, gem, oval } = b;
  oval(x + 17, y, 22, 3, shade, 0.42);
  r(x, y - h, 35, h, ink);
  r(x + 1, y - h + 1, 33, h - 3, timber);
  for (let j = 2; j < h - 2; j += 4) {
    r(x + 2, y - h + j, 31, 3, cedar);
    r(x + 2, y - h + j, 30, 1, oak);
  }
  r(x - 1, y - h + 4, 37, 3, walnut);
  for (const a of [x + 4, x + 26]) {
    r(a, y - h, 5, h - 1, dye[0]);
    r(a + 1, y - h + 1, 3, h - 3, dye[2]);
    r(a + 1, y - h + 2, 2, 2, dye[4]);
  }
  gem(x + 17, y - h + 8, 4, dye[0]);
  gem(x + 17, y - h + 8, 3, gilt);
  r(x + 17, y - h + 7, 1, 3, walnut);
}
function wheel(b, x, y, n) {
  const { l, oval } = b;
  oval(x, y, n, n, ink);
  oval(x, y, n - 1, n - 1, oak);
  oval(x, y, n - 3, n - 3, walnut);
  oval(x, y, n - 4, n - 4, shade);
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    l(x, y, x + (n - 3) * Math.cos(a), y + (n - 3) * Math.sin(a), cedar);
  }
  oval(x, y, 4, 4, ink);
  oval(x, y, 3, 3, straw);
  oval(x, y, 1, 1, walnut);
}

function stones(b, t) {
  const { r, d, oval, l, gem } = b,
    v = t.rock;
  ground(b, 70, t);
  for (const [x, y, h, w] of [
    [28, 81, 54, 14],
    [63, 84, 59, 22],
    [94, 81, 38, 16],
    [126, 75, 27, 15],
  ]) {
    oval(x + w / 2, y, 23, 3, v[0], 0.53);
    for (let j = 0; j < w; j++) {
      const level = Math.round(y - h + 5 * Math.pow(j / w, 3) + 3 * Math.cos((7 * j) / w));
      r(x + j, level, 1, y - level, v[j < 3 ? 3 : j < w - 5 ? 2 : 1]);
      d(x + j, level, v[4]);
      if (j % 4 === 1) r(x + j, level + 1, 1, 5 + (j % 3), v[3], 0.67);
    }
    l(x + 2, y - 9, x + Math.floor(w / 3), y - 15, v[1]);
    l(x + 5, y - 15, x + 7, y - 14, v[3]);
    gem(x + Math.floor(w * 0.43), y - h + 15, 4, v[1]);
    gem(x + Math.floor(w * 0.43), y - h + 15, 2, straw);
  }
  oval(171, 82, 53, 11, v[0]);
  oval(171, 80, 51, 10, v[4]);
  oval(171, 80, 47, 9, v[0]);
  oval(171, 80, 44, 8, v[2]);
  for (let j = -39; j <= 39; j++) {
    const h = 1 + Math.round((1 - Math.abs(j) / 39) * 3);
    r(171 + j, 81 - h, 1, h, j < 0 ? gilt : brick[2]);
    r(171 + j, 81, 1, h, j < 0 ? brick[2] : gilt);
  }
  for (let i = 0; i <= 15; i++) {
    const x = 171 + Math.round(Math.sin((i * Math.PI) / 8) * 48),
      y = 80 + Math.round(Math.cos((i * Math.PI) / 8) * 10);
    gem(x, y, 1, ivory);
  }
  r(169, 66, 5, 15, ink);
  r(170, 66, 2, 14, gilt);
  gem(171, 64, 4, walnut);
  gem(171, 64, 2, straw);
  // An empty cart with a rolled canvas roof, water stop and waiting goods.
  oval(296, 93, 64, 5, shade, 0.49);
  r(251, 56, 89, 28, walnut);
  r(247, 69, 98, 13, ink);
  r(246, 67, 97, 7, cedar);
  post(b, 252, 38, 35, brick);
  post(b, 332, 35, 38, brick);
  trunk(b, 259, 67, lagoon);
  trunk(b, 294, 67, brick, 25);
  flysheet(b, 236, 22, 114, 18, 41, brick, indigo, 1);
  wheel(b, 268, 81, 13);
  wheel(b, 319, 81, 13);
  oval(49, 102, 48, 6, shade, 0.54);
  r(7, 91, 93, 11, walnut);
  r(9, 92, 89, 6, oak);
  for (let i = 13; i < 99; i += 5) r(i, 92, 1, 6, timber);
  oval(53, 91, 47, 4, walnut);
  oval(53, 90, 46, 4, straw);
  oval(53, 90, 43, 3, t.pool[1]);
  r(24, 90, 39, 1, t.pool[3]);
  basket(b, 25, 123, true);
  basket(b, 55, 132, true);
  pottery(b, 79, 114, azure);
  textile(b, 255, 103, 96, 33, plum, brick);
  roll(b, 266, 117, mulberry, 66);
  roll(b, 278, 111, pine, 57);
}
function shelter(b, t) {
  const { r, l, d, oval } = b;
  ground(b, 66, t);
  for (let j = 0; j < 4; j++) {
    const x = 24 + j * 80;
    r(x, 43, 60, 23, walnut);
    flysheet(b, x - 5, 28, 68, 13, 27, lagoon, ochre);
  }
  for (const [x, mirror, dy] of [
    [0, false, 0],
    [259, true, 3],
  ]) {
    const v = mirror ? mulberry : indigo;
    r(x, 6, 92, 85, v[0]);
    for (let i = 0; i < 90; i++) {
      const h = Math.round(93 - 30 * Math.sin(i * 0.032 + dy));
      r(x + i, 13, 1, h - 13, v[i % 17 < 2 ? 1 : i % 17 < 7 ? 2 : 3]);
      if (i % 17 === 2) d(x + i, h - 2, v[4]);
      if (i % 9 === 0) r(x + i, 16, 1, 15, v[0], 0.5);
    }
    braid(b, x + 2, 57, 85, v, ochre);
    braid(b, x + 2, 65, 85, v, ochre);
  }
  for (const x of [90, 258]) {
    post(b, x, 8, 84, lagoon);
    for (let j = 0; j < 3; j++) r(x - 4, 50 + j * 2, 9, 1, straw);
    l(x, 51, x + (x === 90 ? -37 : 37), 87, ink);
    l(x, 52, x + (x === 90 ? -37 : 37), 87, gilt);
  }
  for (let i = 0; i < 352; i++) {
    const h = 14 + Math.round(10 * Math.sin(i * 0.009));
    r(i, 0, 1, h, hemp[1]);
    r(i, 0, 1, h - 2, hemp[i % 14 < 4 ? 2 : 3]);
    if (i % 8 < 3) r(i, h - 3, 1, 7, ochre[2]);
  }
  for (const x of [76, 274]) {
    r(x, 16, 1, 24, walnut);
    light(b, x, 42, ochre);
    glow(b, x, 43, 13);
  }
  // The line catches the wind. Folded letters are held by separate strips.
  l(92, 52, 257, 36, ink);
  l(92, 53, 257, 37, gilt);
  for (let j = 0; j < 7; j++) {
    const x = 102 + 21 * j,
      y = 52 - 2 * j;
    letter(b, x, y, groups[j % 6]);
    r(x + 5, y - 3, 2, 5, timber);
  }
  textile(b, 15, 88, 322, 52, brick, azure);
  trunk(b, 12, 115, pine);
  trunk(b, 47, 115, brick, 24);
  rolls(b, 21, 86, azure);
  basket(b, 65, 133, false);
  for (const x of [270, 325]) {
    r(x, 75, 3, 50, ink);
    r(x + 1, 76, 1, 47, gilt);
  }
  r(269, 75, 60, 4, walnut);
  r(270, 74, 59, 2, oak);
  r(295, 75, 2, 17, walnut);
  oval(297, 121, 32, 5, ink, 0.52);
  for (let j = 0; j < 6; j++) oval(274 + 9 * j, 119, 5, 3, t.rock[2]);
  for (let j = -16; j < 17; j += 3) r(297 + j, 105 + Math.abs(j % 4), 3, 14, brick[3]);
  oval(297, 104, 18, 12, ink);
  oval(297, 103, 16, 10, shade);
  oval(297, 98, 18, 5, cedar);
  oval(297, 97, 18, 4, straw);
  oval(297, 97, 15, 3, brick[3]);
  l(310, 96, 320, 85, oak);
  glow(b, 298, 117, 16);
}
function river(b, t) {
  const { r, d, rand } = b;
  r(0, 55, 352, 49, t.pool[1]);
  for (let j = 0; j < 167; j++) {
    const x = rand(350),
      y = 55 + rand(46),
      w = rand(15) + 1;
    r(x, y, w, 1, t.pool[2 + rand(2)], 0.72);
    if (j % 6 === 0) d(x + 1, y + 1, t.pool[4]);
  }
  for (let j = 0; j < 6; j++) {
    r(0, 92 + j * 10, 352, 10, walnut);
    r(0, 92 + j * 10, 352, 9, t.wall[2]);
    r(0, 92 + j * 10, 352, 1, t.wall[4]);
    for (let x = 10 + (j % 2) * 29; x < 352; x += 64) {
      r(x, 93 + j * 10, 1, 9, walnut);
      d(x + 2, 95 + j * 10, straw);
      d(x - 2, 95 + j * 10, walnut);
      r(x + 8, 93 + j * 10 + rand(6), 25, 1, t.wall[1], 0.62);
    }
  }
}
function landing(b, t) {
  const { r, d, l, oval } = b;
  river(b, t);
  for (let j = 0; j < 5; j++) {
    const x = 4 + j * 65;
    r(x, 46, 39, 9, t.rock[1]);
    r(x - 4, 44, 46, 3, t.rock[0]);
    for (let n = 0; n < 3; n++) r(x + 6 + n * 11, 49, 4, 6, t.rock[4]);
  }
  for (const x of [11, 48, 80, 231, 290, 329]) {
    r(x, 34, 3, 21, walnut);
    fronds(b, x + 1, 36, t.palm);
  }
  smallShip(b, 258, 61, plum);
  smallShip(b, 215, 58, azure);
  // Shallow ferry with a striped roof and the foot plank resting on the dock.
  oval(122, 82, 95, 4, t.pool[0], 0.8);
  for (let i = -92; i <= 92; i++) {
    const y = 66 - Math.round(10 * Math.pow(i / 92, 4));
    const h = 18 - Math.floor(18 * Math.pow(i / 92, 12));
    if (h === 0) continue;
    r(116 + i, y, 1, h, walnut);
    r(116 + i, y + 2, 1, h - 4, cedar);
    d(116 + i, y, gilt);
    if (h > 12) {
      r(116 + i, y + 7, 1, 4, lagoon[1]);
      if (i % 5 === 0) d(116 + i, y + 8, ivory);
    }
  }
  for (const x of [58, 105, 158]) post(b, x, 37, 30, lagoon);
  flysheet(b, 40, 23, 137, 17, 45, brick, linen, 2);
  basket(b, 86, 65, true);
  pottery(b, 131, 66, lagoon);
  pottery(b, 148, 65, plum);
  for (let j = 0; j < 32; j++) {
    const x = 168 + Math.floor(0.92 * j);
    r(x, 68 + j, 29, 1, walnut);
    r(x + 2, 68 + j, 25, 1, j % 4 === 0 ? straw : oak);
  }
  l(64, 68, 21, 90, ink);
  l(64, 69, 21, 91, gilt);
  for (const x of [21, 118, 253, 327]) {
    post(b, x, 77, 26, hemp);
    r(x - 5, 81, 10, 2, ochre[2]);
  }
  for (const x of [267, 296, 326]) {
    fronds(b, x, 82, t.palm);
    pottery(b, x, 99, pine);
  }
  trunk(b, 32, 121, indigo);
  trunk(b, 4, 137, brick);
  basket(b, 73, 130, false);
  light(b, 46, 91, ochre);
  textile(b, 267, 112, 90, 29, azure, pine);
  roll(b, 287, 108, plum, 49);
  roll(b, 272, 123, brick, 56);
}

function stairs(b, t) {
  const { r, l, d, oval, rand } = b,
    v = t.rock;
  ridge(b, 24, 24, 77, t);
  ridge(b, 283, 9, 106, t);
  ridge(b, 201, 34, 71, t);
  ground(b, 75, t);
  for (let j = 0; j < 11; j++) {
    const x = 352 - 17 * (j + 1),
      y = 25 + 6 * j,
      h = 88 - y;
    r(x, y, 22, h, v[0]);
    r(x + 1, y + 1, 20, h - 2, v[1]);
    for (let i = 1; i < h - 3; i += 6) {
      r(x + 1, y + i, 19, 5, v[2]);
      r(x + 3 + rand(11), y + i, 1, 5, v[1]);
      r(x + 5, y + i + 1, 6, 1, v[3]);
    }
    r(x - 1, y - 1, 21, 3, v[0]);
    r(x - 1, y - 1, 21, 2, t.peak[4]);
    r(x, y + 1, 4, 3, t.peak[3]);
    if (j % 3 === 1) {
      post(b, x + 7, y - 18, 18, pine);
      l(x + 7, y - 16, x + 58, y - 34, walnut);
    }
  }
  // Human-scale rest house, recessed door and mittens on the porch rail.
  wall(b, -1, 27, 105, 53, t, pine);
  windowBox(b, 25, 44, t, indigo);
  r(60, 35, 29, 44, ink);
  r(63, 38, 23, 41, cedar);
  for (let i = 0; i < 4; i++) r(64 + 6 * i, 38, 1, 42, walnut);
  for (const y of [43, 65]) r(60, y, 28, 3, timber);
  for (let x = 0; x <= 117; x++) {
    const y = 7 + Math.round(Math.abs(x - 54) * 0.29);
    r(x, y, 1, 30 - y, walnut);
    r(x, y, 1, 4, t.peak[4]);
    r(x, y + 3, 1, 2, t.peak[3]);
    if (x % 6 === 0) r(x, y + 8, 1, 29 - y - 8, oak);
  }
  for (const x of [9, 104]) post(b, x, 29, 59, pine);
  for (const x of [39, 97]) light(b, x, 43, ochre);
  r(9, 56, 44, 5, walnut);
  r(9, 56, 44, 2, straw);
  for (const x of [20, 35]) {
    r(x, 56, 10, 12, plum[1]);
    r(x + 1, 56, 8, 9, plum[3]);
    r(x, 58, 10, 2, plum[4]);
  }
  for (const y of [78, 83, 88]) {
    r(52, y, 51, 5, v[1]);
    r(52, y, 51, 2, v[4]);
  }
  for (const [x, y, h] of [
    [133, 80, 41],
    [149, 81, 32],
    [272, 87, 29],
    [304, 87, 44],
    [335, 87, 33],
  ]) {
    oval(x + 3, y, 12, 2, v[0], 0.45);
    r(x - 1, y - h, 3, h, walnut);
    r(x - 1, y - h, 1, h, cedar);
    for (let j = 0; j < h - 7; j++) {
      const w = 1 + Math.floor(j * 0.17) + Math.floor((j % 8) * 0.61),
        a = y - h + j;
      r(x - w, a, 2 * w + 1, 1, pine[0]);
      r(x - w, a, w + 1, 1, pine[2]);
      if (j % 8 < 2 || j < 5) {
        r(x - w, a, w + 2, 1, t.peak[4]);
        r(x + 1, a, w, 1, t.peak[3]);
      }
      if (j % 8 >= 4) d(x + rand(w), a, pine[2]);
    }
  }
  for (let i = 0; i < 18; i++) {
    const x = rand(312),
      y = 83 + rand(44);
    r(x, y, 4 + rand(25), 2, t.peak[4], 0.85);
  }
  oval(51, 131, 43, 6, shade, 0.48);
  for (let i = 0; i < 3; i++) {
    const y = 124 - i * 11;
    for (let j = 0; j < 5 - i; j++) {
      const x = 24 + i * 6 + j * 12;
      r(x - 9, y - 5, 9, 12, walnut);
      r(x - 9, y - 4, 10, 5, cedar);
      oval(x, y, 6, 6, ink);
      oval(x, y, 5, 5, oak);
      oval(x - 1, y - 1, 4, 4, straw);
      oval(x, y, 3, 3, cedar);
      oval(x, y, 2, 2, oak);
      d(x, y, walnut);
      d(x - 2, y - 2, gilt);
    }
  }
  trunk(b, 283, 118, brick);
  trunk(b, 312, 131, azure);
  pottery(b, 277, 131, pine);
  light(b, 295, 90, ochre);
}
function mill(b, t) {
  const { r, oval, d, l } = b,
    v = t.wall;
  river(b, t);
  smallShip(b, 148, 61, azure);
  smallShip(b, 184, 57, brick);
  for (let i = 0; i < 4; i++) r(i * 49, 57, 30, 1, t.pool[4]);
  // Tide station. Four open shutters and the reeds of the drying room.
  wall(b, 242, 16, 101, 64, t, mulberry);
  for (const x of [256, 283, 309]) windowBox(b, x, 33, t, lagoon);
  r(230, 14, 126, 7, ink);
  r(229, 13, 127, 5, brick[2]);
  r(228, 12, 128, 2, brick[4]);
  for (let j = 0; j < 8; j++) r(237 + j * 15, 19, 7, 8, walnut);
  braid(b, 245, 50, 95, brick, lagoon);
  r(243, 60, 100, 19, v[1]);
  r(241, 59, 106, 3, v[4]);
  for (const x of [249, 274, 311, 335]) post(b, x, 61, 26, hemp);
  oval(235, 84, 32, 4, t.pool[0]);
  wheel(b, 235, 58, 31);
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5;
    l(237, 58, 236 + 28 * Math.cos(a), 58 + 28 * Math.sin(a), oak);
    l(235, 58, 235 + 28 * Math.cos(a), 58 + 28 * Math.sin(a), cedar);
    l(
      235 + 19 * Math.cos(a),
      58 + 19 * Math.sin(a),
      235 + 19 * Math.cos(a + Math.PI / 5),
      58 + 19 * Math.sin(a + Math.PI / 5),
      straw
    );
  }
  oval(235, 58, 5, 5, walnut);
  oval(235, 58, 4, 4, straw);
  oval(235, 58, 2, 2, ink);
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6,
      x = 235 + Math.round(32 * Math.cos(a)),
      y = 58 + Math.round(32 * Math.sin(a));
    r(x - 5, y - 2, 10, 6, ink);
    r(x - 4, y - 1, 8, 4, timber);
    r(x - 4, y - 2, 8, 1, oak);
  }
  for (let j = 0; j < 25; j++) d(206 + ((j * 11) % 59), 82 + (j % 5), t.pool[4]);
  r(55, 16, 5, 83, walnut);
  r(56, 16, 2, 83, straw);
  for (let j = 0; j < 6; j++) {
    r(50, 53 + 6 * j, 7, 3, azure[0]);
    r(50, 53 + 6 * j, 7, 1, ivory);
  }
  for (let j = 0; j < 40; j++) {
    const y = 19 + Math.floor(4 * Math.sin(0.15 * j));
    r(60 + j, y, 1, 10, plum[0]);
    r(60 + j, y + 1, 1, 8, plum[j < 22 ? 2 : 3]);
    d(60 + j, y + 1, plum[4]);
  }
  for (const x of [2, 106, 180, 314]) {
    post(b, x, 78, 27, azure);
    l(x, 81, x + 79, 84, ink);
    l(x, 82, x + 79, 85, straw);
  }
  for (const x of [22, 51, 80]) pottery(b, x, 119, x === 51 ? azure : lagoon);
  braid(b, 4, 120, 92, azure, ochre);
  for (let j = 0; j < 3; j++) roll(b, 267 + 7 * j, 122 - j * 10, pine, 60 - j * 5);
  trunk(b, 307, 135, plum);
  light(b, 321, 105, ochre);
}
function court(b, t, morning) {
  const { r, d, l, oval, gem } = b,
    v = t.wall;
  ground(b, 70, t);
  for (let j = 0; j < 7; j++) {
    const x = 24 + j * 51;
    r(x - 25, 2, 52, 77, v[1]);
    r(x - 23, 6, 49, 71, v[3]);
    oval(x, 45, 23, 31, v[0]);
    oval(x, 45, 21, 28, v[4]);
    oval(x, 45, 19, 26, lagoon[1]);
    oval(x, 45, 17, 23, shade);
    r(x - 17, 44, 35, 30, shade);
    if (j === 3) {
      r(x - 17, 43, 35, 31, t.sky[4]);
      r(x - 17, 55, 35, 17, t.earth[2]);
      r(x - 17, 63, 35, 11, t.earth[3]);
      for (let q = -15; q <= 16; q += 7) l(x + q, 57, x + q * 2, 72, t.earth[1]);
    } else for (let n = -15; n <= 16; n += 5) r(x + n, 46, 2, 28, lagoon[0]);
    for (const dx of [-25, 21]) {
      r(x + dx, 38, 6, 40, v[0]);
      r(x + dx + 1, 38, 4, 38, v[2]);
      r(x + dx + 1, 39, 1, 35, v[4]);
      r(x + dx - 2, 34, 10, 5, lagoon[1]);
      r(x + dx - 2, 34, 10, 1, gilt);
    }
    gem(x, 17, 4, lagoon[0]);
    gem(x, 17, 3, lagoon[2]);
    d(x, 17, gilt);
    if (j % 2 === 0) {
      r(x, 24, 1, 11, oak);
      light(b, x, 38, ochre);
      if (!morning) glow(b, x, 41, 15);
    }
  }
  braid(b, 0, 1, 352, lagoon, brick);
  for (let i = 0; i < 7; i++) {
    const y = 77 + i * 10;
    r(0, y, 352, 1, v[1]);
    r(0, y + 1, 352, 1, v[4]);
    for (let x = -5 + (i % 2) * 15; x < 352; x += 30) r(x, y, 1, 10, v[1]);
  }
  for (const x of [17, 251]) {
    for (const a of [x, x + 76]) post(b, a, 58, 55, indigo);
    r(x - 4, 57, 85, 4, walnut);
    r(x - 4, 57, 85, 1, gilt);
    r(x - 4, 88, 85, 12, timber);
    r(x - 4, 88, 85, 3, oak);
    braid(b, x - 4, 90, 85, lagoon, azure);
    for (let j = 0; j < 5; j++) r(x + 10 + 14 * j, 60, 1, 5, cedar);
  }
  textile(b, 261, 116, 114, 24, plum, ochre);
  pottery(b, 276, 123, azure);
  pottery(b, 326, 126, brick);
  trunk(b, 34, 135, azure);
  wheel(b, 58, 116, 16);
}
const sites = [stones, shelter, landing, stairs, mill, court];
export function composition(book, morning, row = 0) {
  const k = Math.floor((book - 1) / 4);
  return {
    book,
    morning,
    k,
    seats: [
      { role: 'Traveller', x: 143, y: 119, row, dir: 'right' },
      { role: 'Captain Rashid', x: 208, y: 119, row: 20, dir: 'left' },
    ],
  };
}
export function scene({ book, morning, k }) {
  const t = morning ? sun : dusk,
    u = blues[k],
    v = groups[k];
  const w = workbench({ id: 'caravan' + k }, 'camp');
  w.layer('The caravan that went home', 0, 0, 352, 144, 0, (b) => {
    hollow(b, k, morning, t);
    sites[k](b, t, morning);
    caravanLine(b, 25 - book - Number(morning));
    textile(b, 96, 92, 160, 46, u, ochre);
    roll(b, 128, 113, u, 29);
    roll(b, 194, 113, v, 29);
    roll(b, 129, 107, u, 27);
    roll(b, 195, 107, v, 27);
    stool(b, 176, 121);
    if (book % 4 === 1) rolls(b, 166, 106, v);
    else if (book % 4 === 2) {
      thread(b, 168, 99, u);
      thread(b, 180, 99, v);
    } else if (book % 4 === 3) {
      light(b, 176, 96, ochre);
      glow(b, 176, 98, 13);
    } else {
      letter(b, 164, 101, v);
      letter(b, 179, 101, u);
    }
    if (!morning) b.r(0, 0, 352, 144, indigo[0], 0.12);
  });
  return w.extras[0].canvas;
}
