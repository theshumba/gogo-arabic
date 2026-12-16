// Home after the manuscript. The basket, two bindings and the shape of the upstairs
// window carry between the rooms. No new sprites or moving lights.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { textile, rolls, letter, fronds, thread } from '../../art/craft/details.js';
import { sitting } from './twilight.js';
const { sky, roll, light, glow, twilight, sunlight, stool, pottery, houses, parapet, wall } =
  sitting;
const { ink, shade, walnut, timber, cedar, oak, gilt, straw, ivory } = p;
const { plum, brick, lagoon, indigo, pine, mulberry, azure, olive } = threads;
const evening = {
  ...twilight,
  sky: ['#181638', '#27205a', '#463279', '#704180', '#a85574', '#ec7c5b', '#ffb55e'],
  wall: ['#311c34', '#5a2a43', '#8b4248', '#b86652', '#ffae58'],
  floor: ['#281a32', '#492436', '#72313a', '#a65442', '#d88751'],
};
const dawn = {
  ...sunlight,
  sky: ['#388ec0', '#56aed1', '#70cfd3', '#92e0cf', '#bce5be', '#f6df98', '#fff8c9'],
  wall: ['#442331', '#86413c', '#c96b41', '#ed9958', '#ffe596'],
  floor: ['#351932', '#6d3231', '#9e4d38', '#c66b43', '#ea9959'],
};
function room(b, t, v, wood = false) {
  const { r, d, rand } = b,
    f = t.floor;
  wall(b, -3, -3, 359, 82, t, v);
  r(0, 56, 352, 21, walnut);
  for (let x = 0; x < 352; x += 12) {
    r(x, 57, 11, 18, t.wall[2]);
    r(x, 57, 2, 18, walnut);
    r(x + 3, 57, 1, 18, oak);
    r(x + 6, 60, 4, 10, t.wall[1]);
  }
  r(0, 55, 352, 2, straw);
  r(0, 74, 352, 3, ink);
  r(0, 77, 352, 68, f[1]);
  for (let y = 77; y < 145; y += 10) {
    const w = wood ? 53 : 21;
    for (let x = -rand(w); x < 352; x += w) {
      r(x, y, w - 1, 9, rand(4) ? f[3] : f[2]);
      r(x, y, w - 1, 1, f[4], 0.75);
      if (wood) {
        r(x + 1, y + 5, 1, 1, ink);
        r(x + w - 3, y + 4, 1, 1, ink);
        for (let j = 0; j < 6; j++)
          r(x + 2 + rand(w - 15), y + 1 + rand(8), rand(13), 1, f[1 + rand(4)], 0.55);
      } else {
        for (let i = 0; i < 7; i++) d(x + rand(w - 1), y + 1 + rand(8), f[2 + rand(3)]);
      }
    }
  }
  r(0, 77, 352, 9, shade, 0.37);
}
function shutters(b, x, y, w, h, t, v, day, open = true) {
  const { r, d, rand, oval } = b;
  const m = Math.floor(w / 2);
  for (let i = 0; i < w; i++) {
    const silhouette = Math.round(11 * (Math.abs(i - m) / m) ** 2.7);
    r(x + i, y + silhouette, 1, h - silhouette, ink);
    if (i < 2 || i > w - 3) continue;
    r(x + i, y + 3 + silhouette, 1, h - 4 - silhouette, v[3]);
    if (i < 5 || i > w - 6) continue;
    const js = y + silhouette + 5;
    for (let j = js; j < y + h - 3; j++)
      d(x + i, j, t.sky[Math.min(6, Math.floor(((j - y) * 8) / h))]);
    const roof = Math.floor(Math.sin(Math.floor(i / 9)) * 4) + 11;
    r(x + i, y + h - roof, 1, roof - 2, day ? t.wall[2] : indigo[0]);
    d(x + i, y + h - roof, gilt);
    if (i % 8 === 3) r(x + i, y + h - 7, 2, 3, day ? t.wall[1] : gilt);
    if (!day && rand(9) === 3) d(x + i, js + rand(10), ivory);
  }
  if (open) oval(x + m + 9, y + 14, 5, 5, day ? straw : ivory);
  for (const xx of [x + Math.floor(w * 0.33), x + Math.floor(w * 0.68)]) {
    r(xx, y + 3, 3, h - 5, walnut);
    r(xx, y + 3, 1, h - 6, oak);
  }
  r(x + 4, y + 19, w - 7, 2, walnut);
  r(x - 5, y + h - 4, w + 10, 5, walnut);
  r(x - 4, y + h - 4, w + 8, 2, straw);
  for (const a of [x - 15, x + w]) {
    r(a, y + 10, 15, h - 8, ink);
    r(a + 1, y + 11, 13, h - 11, v[2]);
    r(a + 1, y + 11, 2, h - 12, v[3]);
    for (let j = y + 14; j < y + h - 3; j += 4) {
      r(a + 3, j, 10, 3, v[1]);
      r(a + 3, j, 10, 1, v[3]);
    }
  }
}
function basket(b, x, y, full = true) {
  const { r, oval, d } = b;
  oval(x, y, 16, 4, shade, 0.4);
  for (let xx = -9; xx <= 9; xx++) {
    const h = Math.round(Math.sqrt(1 - (xx / 9) ** 2) * 11);
    r(x + xx, y - 13 - h, 1, 3, walnut);
    d(x + xx, y - 13 - h, straw);
  }
  for (let i = -11; i <= 11; i++) {
    const shift = Math.abs(i) > 9 ? 4 : 0;
    r(x + i, y - 11, 1, 11 - shift, walnut);
    r(x + i, y - 10, 1, 8 - shift, i % 4 ? cedar : oak);
  }
  for (let j = y - 10; j < y; j += 3) r(x - 10, j, 21, 1, straw);
  oval(x, y - 11, 12, 3, oak);
  oval(x, y - 11, 10, 2, walnut);
  if (full) {
    for (const [a, yy] of [
      [-6, -9],
      [1, -11],
      [6, -11],
    ]) {
      oval(x + a, y + yy - 3, 4, 5, walnut);
      oval(x + a, y + yy - 4, 3, 4, straw);
      r(x + a - 2, y + yy - 5, 5, 1, cedar);
      d(x + a, y + yy - 6, ivory);
    }
  }
  r(x - 3, y - 13, 7, 4, brick[1]);
  r(x, y - 10, 2, 8, brick[2]);
  r(x - 4, y - 13, 3, 2, gilt);
  d(x + 2, y - 12, gilt);
}
function sill(b, x, y, w) {
  const { r } = b;
  r(x, y, w, 6, ink);
  r(x + 1, y, w - 2, 4, cedar);
  r(x + 1, y, w - 2, 1, straw);
  for (const a of [x + 4, x + w - 10]) {
    r(a, y + 4, 6, 5, walnut);
    r(a + 1, y + 4, 3, 4, timber);
  }
}
function cup(b, x, y, v) {
  const { r, oval, d } = b;
  oval(x, y, 6, 2, shade, 0.42);
  r(x + 2, y - 6, 5, 4, v[2]);
  r(x + 4, y - 5, 2, 2, walnut);
  r(x - 4, y - 7, 9, 7, v[1]);
  r(x - 3, y - 6, 6, 5, v[2]);
  r(x - 2, y - 6, 2, 5, v[3]);
  r(x - 3, y - 2, 7, 1, gilt);
  oval(x, y - 7, 4, 1, ivory);
  r(x - 2, y - 7, 5, 1, walnut);
  d(x - 3, y - 7, gilt);
}
function smallBook(b, x, y, w, v) {
  const { r, d } = b;
  r(x, y, w, 9, ink);
  r(x + 1, y, w - 2, 8, v[2]);
  r(x + 1, y + 5, w - 2, 2, ivory);
  r(x + 2, y + 1, w - 5, 1, v[3]);
  d(x + 3, y + 1, gilt);
}
function bed(b, x, y, v) {
  const { r, oval } = b;
  oval(x + 16, y + 41, 22, 5, shade, 0.5);
  r(x - 2, y - 9, 33, 17, walnut);
  r(x, y - 6, 29, 10, oak);
  for (const a of [x - 2, x + 27]) {
    r(a, y - 12, 4, 58, ink);
    r(a + 1, y - 10, 2, 54, cedar);
    oval(a + 2, y - 12, 3, 3, walnut);
    oval(a + 2, y - 12, 2, 2, straw);
  }
  r(x, y, 29, 43, walnut);
  r(x + 1, y, 27, 40, ivory);
  r(x + 2, y, 3, 38, straw);
  r(x + 4, y + 3, 21, 9, oak);
  r(x + 5, y + 2, 19, 8, straw);
  r(x + 6, y + 2, 17, 6, ivory);
  textile(b, x + 1, y + 13, 27, 25, v, mulberry);
  r(x - 2, y + 36, 33, 6, ink);
  r(x - 1, y + 36, 31, 4, timber);
  r(x - 1, y + 36, 31, 1, oak);
}
function rail(b, x, y, w) {
  const { r, oval } = b;
  for (let a = x; a <= x + w; a += 13) {
    r(a - 2, y - 22, 5, 25, ink);
    r(a - 1, y - 20, 3, 21, timber);
    r(a - 1, y - 20, 1, 21, oak);
    oval(a, y - 23, 3, 3, walnut);
    oval(a, y - 24, 2, 2, straw);
  }
  r(x - 3, y - 20, w + 7, 6, ink);
  r(x - 2, y - 20, w + 5, 4, cedar);
  r(x - 2, y - 20, w + 5, 1, gilt);
}
function upstairs(b, t, day) {
  const { r, d, rand } = b;
  room(b, t, lagoon, true);
  shutters(b, 122, 12, 67, 50, t, lagoon, day);
  // First room seen from the landing. The gap between the rails is below the floor.
  bed(b, 31, 64, lagoon);
  stool(b, 85, 84);
  smallBook(b, 74, 65, 15, brick);
  light(b, 91, 62, plum);
  r(255, 78, 90, 52, shade);
  r(257, 78, 84, 46, ink);
  for (let j = 0; j < 6; j++) {
    const y = 79 + j * 8;
    const left = 260 + j * 5;
    r(left, y, 79 - j * 7, 5, t.floor[Math.max(1, 4 - Math.floor(j * 0.68))]);
    r(left, y, 79 - j * 7, 2, oak, 1 - j * 0.13);
    for (let i = 0; i < 9; i++) d(left + rand(70 - j * 7), y + rand(5), walnut);
  }
  rail(b, 256, 78, 78);
  rail(b, 270, 132, 65);
  light(b, 337, 93, pine);
  for (const [x, dx] of [
    [259, 25],
    [337, -10],
  ]) {
    for (let j = 0; j < 4; j++) r(x + (j * dx) / 3, 73 + 12 * j, 3, 18, walnut);
    for (let j = 0; j < 3; j++) b.l(x, 64 + j, x + dx, 108 + j, j ? cedar : straw);
  }
  for (let j = 0; j < 2; j++) {
    sill(b, 238, 26 + j * 20, 78);
    for (let i = 0; i < 4; i++)
      smallBook(b, 244 + 15 * i, 18 + j * 20, 12, [plum, pine, brick][(i + j) % 3]);
  }
  for (const x of [38, 72]) {
    r(x - 12, 22, 26, 22, ink);
    r(x - 10, 24, 22, 18, straw);
    r(x - 8, 26, 18, 14, azure[1]);
    b.gem(x, 33, 6, azure[3]);
    b.gem(x, 33, 3, gilt);
  }
  pottery(b, 87, 122, brick);
  fronds(b, 87, 105, t.palm);
  if (day) for (let x = 120; x < 184; x++) b.l(x, 78, x - 41, 122, gilt, x % 19 < 16 ? 0.24 : 0.08);
}
function entrance(b, x, y, w, t, v) {
  const { r, oval, d } = b,
    m = t.wall;
  oval(x, y, w, Math.floor(w * 0.76), m[0]);
  r(x - w, y, w * 2 + 1, 47, m[0]);
  oval(x, y, w - 3, Math.floor(w * 0.76) - 3, v[2]);
  r(x - w + 3, y, w * 2 - 5, 44, v[2]);
  oval(x, y, w - 6, Math.floor(w * 0.76) - 7, m[0]);
  for (let i = -w + 6; i <= w - 6; i++) {
    const top = y - Math.round((w - 9) * Math.sqrt(1 - (i / (w - 6)) ** 2) * 0.7);
    r(x + i, top, 1, y + 44 - top, walnut);
    if (i % 5 && i) r(x + i, top, 1, y + 42 - top, i % 7 === 0 ? timber : cedar);
    if (i % 4 === 0) d(x + i, y - 4, gilt);
  }
  for (let j = 0; j < 2; j++) r(x - w + 6, y + j * 35, w * 2 - 11, 3, walnut);
  for (const a of [x - 5, x + 5]) {
    oval(a, y + 19, 3, 3, walnut);
    oval(a, y + 19, 2, 2, gilt);
    d(a, y + 19, walnut);
  }
  r(x - w - 5, y + 44, 2 * w + 11, 5, m[1]);
  r(x - w - 5, y + 44, 2 * w + 11, 2, m[4]);
}
function outside(b, t, day) {
  const { r, d, rand } = b;
  houses(b, 4, day, t);
  r(0, 79, 352, 65, t.floor[3]);
  for (let i = 0; i < 490; i++)
    r(rand(352), 81 + rand(64), 1 + rand(6), 1, t.floor[2 + rand(3)], 0.75);
  wall(b, -12, 4, 139, 85, t, plum);
  wall(b, 217, 0, 146, 90, t, lagoon);
  entrance(b, 77, 42, 25, t, mulberry);
  entrance(b, 264, 42, 29, t, lagoon);
  shutters(b, 306, 21, 25, 46, t, lagoon, day, false);
  for (const x of [40, 118, 221, 350]) {
    r(x - 3, 14, 7, 75, walnut);
    r(x - 2, 14, 3, 74, timber);
    r(x - 1, 17, 1, 69, oak);
  }
  light(b, 107, 48, lagoon);
  light(b, 227, 45, plum);
  // One empty seat at the gate, a rag mat and a blue household jug.
  b.oval(48, 124, 19, 4, shade, 0.5);
  r(35, 86, 25, 38, ink);
  r(36, 88, 23, 27, cedar);
  r(39, 88, 17, 24, lagoon[1]);
  b.gem(47, 98, 6, lagoon[3]);
  roll(b, 33, 108, lagoon, 27);
  r(40, 118, 15, 6, t.floor[2]);
  pottery(b, 82, 119, azure);
  textile(b, 239, 95, 53, 20, brick, pine);
  basket(b, 271, 112, false);
  pottery(b, 326, 111, plum);
  fronds(b, 326, 94, t.palm);
  for (let x = 130; x < 218; x++) {
    const y = 16 + Math.round(15 * Math.sin((Math.PI * (x - 130)) / 88));
    d(x, y, walnut);
    d(x, y + 1, oak);
    if (x % 13 < 9) {
      const v = [brick, lagoon, plum][Math.floor(x / 13) % 3];
      r(x, y + 2, 1, 9, v[2]);
      d(x, y + 11, v[4]);
    }
  }
}
function bakery(b, t, day) {
  const { r, d, rand, oval } = b,
    m = t.wall;
  room(b, t, brick);
  shutters(b, 146, 15, 44, 44, t, brick, day);
  for (let i = 0; i < 66; i++) {
    const wid = 14 + Math.floor(39 * Math.sqrt(1 - (i / 66 - 1) ** 2));
    r(60 - wid, i + 14, wid * 2, 1, m[0]);
    r(62 - wid, i + 14, wid * 2 - 4, 1, m[(i + 5) % 11 < 8 ? 2 : 1]);
    r(64 - wid, i + 14, 5, 1, m[3]);
    if (i % 11 === 0) for (let j = -wid + 12; j < wid - 9; j += 16) d(60 + j, 14 + i, gilt);
  }
  oval(60, 67, 31, 19, walnut);
  oval(60, 67, 26, 16, ink);
  r(34, 65, 53, 16, ink);
  r(26, 80, 69, 7, walnut);
  for (let i = 0; i < 62; i++)
    r(37 + rand(47), 74 + rand(6), 2 + rand(3), 1, rand(2) ? p.blush : straw, 0.8);
  for (const x of [36, 51, 66]) {
    oval(x + 6, 92, 10, 3, shade);
    r(x, 81, 11, 12, cedar);
    r(x, 81, 11, 3, oak);
  }
  // The peel is out and one loaf has caught on the underside.
  b.l(56, 81, 16, 123, ink);
  b.l(57, 81, 17, 123, oak);
  b.l(58, 81, 18, 123, walnut);
  oval(51, 86, 15, 8, oak);
  oval(51, 84, 11, 6, shade);
  oval(51, 82, 10, 5, walnut);
  r(46, 80, 9, 1, timber);
  for (let j = 0; j < 2; j++) {
    const y = 30 + j * 25;
    sill(b, 218, y, 122);
    for (let x = 230; x < 337; x += 19) {
      oval(x, y - 4, 9, 5, walnut);
      oval(x, y - 5, 8, 5, oak);
      oval(x - 1, y - 6, 6, 4, straw);
      r(x - 4, y - 9, 1, 4, cedar);
      r(x + 1, y - 9, 1, 4, cedar);
      d(x - 4, y - 8, ivory);
    }
  }
  for (let x = 258; x < 327; x += 18) {
    const y = 88 + rand(12);
    oval(x, y + 1, 11, 4, shade, 0.4);
    r(x - 8, y - 19, 17, 21, walnut);
    oval(x, y - 16, 8, 8, walnut);
    r(x - 7, y - 19, 14, 18, straw);
    oval(x, y - 17, 7, 6, ivory);
    r(x - 6, y - 15, 13, 2, cedar);
    r(x - 5, y - 20, 7, 1, straw);
    r(x - 5, y - 9, 10, 7, brick[1]);
    r(x - 4, y - 7, 6, 1, gilt);
  }
  stool(b, 303, 124);
  basket(b, 304, 110);
  pottery(b, 258, 116, lagoon);
  light(b, 93, 101, brick);
}
function family(b, t, day) {
  const { r, l, oval } = b;
  room(b, t, plum);
  shutters(b, 51, 12, 41, 48, t, plum, day, true);
  // Long family bench, stitched bolsters and the two cups left out for guests.
  for (const x of [11, 58, 248, 294]) {
    r(x, 74, 45, 27, walnut);
    r(x + 1, 74, 43, 20, timber);
    roll(b, x + 1, 71, brick, 42);
    roll(b, x, 83, plum, 44);
  }
  for (const x of [119, 203]) {
    r(x, 8, 1, 32, walnut);
    light(b, x, 39, plum);
  }
  textile(b, 137, 17, 52, 43, plum, olive);
  b.gem(163, 38, 7, plum[2]);
  b.gem(163, 38, 4, brick[3]);
  b.gem(163, 38, 2, gilt);
  sill(b, 225, 35, 99);
  for (const x of [244, 263, 301]) pottery(b, x, 36, x === 263 ? pine : brick);
  cup(b, 281, 35, plum);
  // The broom stays propped in the corner, not over the visitor’s mat.
  l(341, 44, 326, 106, walnut);
  l(342, 44, 327, 106, cedar);
  l(343, 44, 328, 106, gilt);
  for (let j = -6; j < 7; j++) l(320 + j, 117, 327 + Math.floor(j * 0.4), 99, j % 2 ? oak : straw);
  r(322, 101, 11, 3, brick[1]);
  r(323, 102, 9, 1, brick[3]);
  pottery(b, 299, 117, azure);
  pottery(b, 280, 124, lagoon);
  stool(b, 59, 121);
  cup(b, 50, 106, plum);
  cup(b, 64, 107, pine);
  oval(19, 126, 14, 4, shade, 0.3);
  pottery(b, 19, 124, brick);
  fronds(b, 19, 106, t.palm);
}
function roof(b, t, day) {
  const { r, rand, l, d, oval } = b;
  houses(b, 2, day, t);
  parapet(b, t);
  r(0, 92, 352, 52, t.floor[3]);
  for (let y = 94; y < 144; y += 8)
    for (let x = 0; x < 352; x += 13) {
      r(x, y, 13, 1, t.floor[1]);
      r(x + rand(13), y, 1, 8, t.floor[2]);
      d(x + rand(12), y + 5, t.floor[4]);
    }
  for (const x of [13, 78, 295, 340]) {
    r(x, 22, 3, 89, walnut);
    r(x + 1, 22, 1, 88, oak);
    oval(x + 3, 110, 7, 2, shade, 0.45);
  }
  for (let x = 0; x < 352; x++) {
    const sag = x < 78 || x > 295 ? 5 : 13;
    const y = 19 + Math.floor(sag * Math.sin((Math.PI * (x - 78)) / 217));
    r(x, y, 1, 2, ink);
    if (x < 79 || x >= 295) {
      const v = x < 79 ? lagoon : brick;
      r(x, y - 14, 1, 19, v[x % 8 < 4 ? 1 : 2]);
      r(x, y + 3, 1, 2, gilt);
      if (x % 6 === 0) r(x, y + 4, 1, 4, v[3]);
    }
  }
  for (const x of [77, 294]) {
    r(x + 1, 20, 1, 21, oak);
    light(b, x + 1, 44, indigo);
  }
  // Omar’s plan, held down by two stones. No writing is claimed at this scale.
  stool(b, 49, 120);
  r(30, 97, 37, 13, walnut);
  r(31, 98, 35, 10, ivory);
  r(34, 99, 22, 8, cedar);
  r(35, 100, 20, 6, straw);
  l(40, 101, 40, 105, lagoon[1]);
  l(42, 103, 51, 103, pine[2]);
  r(58, 100, 4, 2, brick[2]);
  for (const x of [32, 64]) oval(x, 99, 3, 2, t.wall[0]);
  for (const x of [277, 302, 327]) {
    roll(b, x - 10, 103, brick, 23);
    roll(b, x - 10, 93, x === 302 ? pine : azure, 23);
  }
  thread(b, 303, 87, brick);
  basket(b, 264, 124, false);
}
function correspondence(b, t, day) {
  const { r, rand, l, gem, oval } = b;
  room(b, t, indigo, true);
  for (const x of [144, 233]) shutters(b, x, 15, 39, 49, t, indigo, day, x === 144);
  // Squared copy board. In the morning the crooked ruled lines are closer together.
  r(16, 14, 89, 57, ink);
  r(18, 17, 85, 51, walnut);
  r(22, 20, 77, 45, straw);
  for (let j = 0; j < 5; j++) {
    const y = 25 + j * 8,
      drift = day ? 1 : Math.floor(j * 0.88);
    l(27, y, 93, y + drift, oak);
    for (let i = 28; i < 91; i += 9) {
      const yy = y - 1 + Math.floor((drift * (i - 28)) / 60);
      r(i, yy, 3 + rand(4), 1, timber);
      if (rand(3)) r(i + 4, yy - 2, 1, 3, timber);
    }
  }
  for (const x of [22, 99]) gem(x, 18, 2, gilt);
  for (const y of [29, 51, 74]) {
    sill(b, 294, y, 49);
    for (const x of [298, 313, 327]) smallBook(b, x, y - 8, 12, y === 51 ? plum : pine);
  }
  // A second draft for the baker, with a thread holding both copies together.
  for (const x of [34, 71, 284]) {
    stool(b, x, 105);
    letter(b, x - 13, 89, indigo);
    letter(b, x + 1, 87, brick);
    rolls(b, x - 3, 90, plum);
  }
  pottery(b, 323, 119, mulberry);
  fronds(b, 323, 100, t.palm);
  r(259, 125, 41, 10, ink);
  r(260, 124, 39, 8, straw);
  r(262, 124, 36, 4, oak);
  for (const x of [262, 292]) {
    r(x, 123, 3, 9, brick[2]);
    oval(x + 1, 123, 3, 2, gilt);
  }
  smallBook(b, 56, 115, 22, azure);
  thread(b, 65, 112, brick);
  r(113, 9, 1, 33, walnut);
  light(b, 113, 43, brick);
}
const frames = [upstairs, outside, bakery, family, roof, correspondence];
const places = [0, 0, 2, 1, 3, 4, 3, 1, 2, 5, 1, 2, 3, 2, 1, 5, 3, 5, 1, 1, 2, 4, 5, 3];
const tellers = [
  null,
  null,
  1,
  1,
  1,
  1,
  28,
  9,
  4,
  1,
  10,
  2,
  20,
  1,
  1,
  1,
  1,
  1,
  10,
  null,
  1,
  7,
  1,
  1,
];
const listeners = [
  1,
  1,
  2,
  6,
  10,
  9,
  1,
  19,
  4,
  8,
  6,
  1,
  null,
  null,
  28,
  1,
  null,
  1,
  10,
  null,
  10,
  null,
  1,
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
    v = [lagoon, mulberry, pine, plum, brick, azure][k],
    u = k === 1 || k === 3 ? pine : indigo;
  const w = workbench({ id: 'home-evening' + n }, 'oasis');
  w.layer('On the way home', 0, 0, 352, 144, 0, (b) => {
    sky(b, k, morning, t);
    frames[k](b, t, morning);
    textile(b, 103, 90, 145, 48, v, u);
    for (const x of [129, 195]) {
      roll(b, x, 112, u, 27);
      roll(b, x + 1, 106, v === brick ? lagoon : brick, 23);
    }
    stool(b, 176, 121);
    if ([7, 13, 14, 16, 17, 18, 22, 23].includes(n)) {
      letter(b, 172, 99, v);
      rolls(b, 163, 104, brick);
    } else if (n === 24) {
      cup(b, 168, 107, plum);
      cup(b, 183, 107, pine);
    } else if (n === 20 || n === 12) basket(b, 176, 107, n === 12 || morning);
    else light(b, 176, 96, pine);
    if (!morning) {
      b.r(0, 0, 352, 144, indigo[0], 0.12);
      glow(b, 175, 107, 23);
    }
  });
  return w.extras[0].canvas;
}
