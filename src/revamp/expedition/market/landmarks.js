import { paint as p, threads } from '../../art/craft/pixel.js';
import { post, flags } from '../../art/craft/canvaswork.js';
import { colours } from '../ports/buildings.js';
import {
  panel,
  bar,
  lamp,
  roof,
  shutters,
  wheel,
  barrel,
  fruit,
  arch,
  timber,
  hammered,
  lime,
  steel,
  canvas,
} from './tools.js';

const cool = threads.lagoon,
  red = threads.brick,
  night = threads.indigo,
  fern = threads.olive;
function press(b, t, s, f) {
  const { r, d, l, oval } = b;
  panel(b, 6, 51, 100, 43, timber);
  panel(b, 26, 23, 60, 50, lime);
  roof(b, 56, 5, 74, 23, red, s === 3);
  roof(b, 19, 29, 36, 20, t, s === 3);
  roof(b, 93, 29, 36, 20, t, s === 3);
  for (let i of [19, 93]) {
    shutters(b, i, 70, lime, true);
    bar(b, i - 12, 72, 25, t);
    for (let k of [-7, 0, 7]) {
      oval(i + k, 76, 4, 3, fern[1]);
      oval(i + k, 75, 3, 2, fern[2]);
      d(i + k, 74, fern[4]);
    }
    fruit(b, i, 92, s === 0 ? fern : red);
  }
  bar(b, 30, 54, 52, timber);
  // A spindle twists just above the bed of the press.
  for (let i of [39, 71]) post(b, i, 30, 27, timber);
  for (let k = 0; k < 13; k++) r(53 + ((k + f) % 3), 28 + k, 5, 1, k % 2 ? p.cedar : p.walnut);
  bar(b, 45, 40 + ((f >> 2) % 3), 23, hammered);
  for (let i = 0; i < 4; i++) {
    oval(46 + i * 6, 47, 3, 3, red[2]);
    d(45 + i * 6, 46, red[4]);
  }
  for (let k = 0; k < 3; k++) r(43, 48 + 2 * k, 26, 2, k === 1 ? timber[1] : timber[3]);
  for (let i of [32, 80]) {
    l(i, 66, i, 84, p.gilt);
    barrel(b, i, 91);
  }
}
function falls(b, t, s, f) {
  const { r, d, oval } = b;
  panel(b, 12, 32, 89, 61, timber);
  for (let xx of [6, 29, 72, 94]) post(b, xx, 33, 60, lime);
  panel(b, 20, 20, 69, 33, cool);
  roof(b, 53, 7, 82, 23, t, s === 3);
  for (let i of [30, 51, 73]) shutters(b, i, 47, timber, true);
  r(5, 53, 102, 40, p.ink);
  r(7, 54, 98, 36, timber[1]);
  r(9, 56, 93, 12, cool[0]);
  for (let i of [10, 91]) {
    for (let u = 0; u < 10; u++) {
      const y = 56 + ((u + f * 3) % 15);
      r(i + u, 56, 1, 35, cool[2]);
      r(i + u, y, 1, 13, cool[3]);
      d(i + u, y, cool[4]);
    }
  }
  for (const i of [25, 87]) {
    wheel(b, i, 71, 18, timber, ((i === 25 ? f : -f) * Math.PI) / 28);
    for (let k = 0; k < 5; k++) oval(i - 10 + k * 5, 90 - ((k + f) % 3), 4, 2, p.mist, 0.8);
  }
  bar(b, 6, 49, 100, timber);
  bar(b, 9, 89, 94, t);
}
function shade(b, t, s) {
  const { r, d, l, oval } = b;
  for (let i of [4, 80]) {
    panel(b, i, 43, 28, 51, lime);
    roof(b, i + 14, 28, 32, 17, cool, false);
    shutters(b, i + 14, 78, timber, s === 3);
    for (let k = 0; k < 13; k += 5) post(b, i + k * 2 + 3, 48, 44, hammered);
  }
  panel(b, 28, 37, 56, 57, lime);
  panel(b, 36, 18, 40, 32, hammered);
  oval(56, 19, 21, 14, t[0]);
  oval(56, 18, 19, 13, t[2]);
  oval(52, 16, 12, 10, t[3]);
  for (let i = 0; i < 4; i++) l(56 + i * 2, 6, 62 + i * 4, 21, t[4], 0.5);
  bar(b, 32, 22, 48, hammered);
  for (let k of [33, 49]) bar(b, 22, k, 68, t);
  for (let i of [36, 77]) shutters(b, i, 78, t, true);
  // The shadow sweeps a different arc each quarter of the year.
  oval(56, 42, 14, 14, p.ink);
  oval(56, 42, 12, 12, p.straw);
  for (let j = 0; j < 9; j++)
    d(
      56 + Math.round(10 * Math.cos(j * 0.392)),
      42 + Math.round(10 * Math.sin(j * 0.392)),
      p.timber
    );
  l(
    56,
    42,
    56 + Math.round(10 * Math.cos(0.4 + 0.75 * s)),
    42 + Math.round(10 * Math.sin(0.4 + 0.75 * s)),
    t[1]
  );
  r(55, 40, 3, 3, p.walnut);
  d(55, 40, p.frost);
}
function hotSpring(b, t, s, f) {
  const { r, d, oval } = b;
  for (let k of [20, 77]) {
    panel(b, k, 21, 15, 49, steel);
    bar(b, k - 2, 19, 19, steel);
    for (let i = 0; i < 5; i++) {
      const phase = (f + 4 * i) % 17;
      oval(
        k + 7 + Math.round(3 * Math.cos(phase * 0.35)),
        17 - phase,
        2 + Math.floor(phase / 4),
        3,
        p.ivory,
        0.66 - phase * 0.025
      );
    }
  }
  panel(b, 9, 56, 94, 38, steel);
  panel(b, 37, 32, 38, 42, timber);
  roof(b, 56, 12, 55, 27, t, true);
  shutters(b, 56, 57, hammered, true);
  bar(b, 6, 57, 100, canvas);
  for (let i of [22, 89]) {
    roof(b, i, 38, 40, 19, night, true);
    oval(i, 81, 18, 12, night[0]);
    oval(i, 78, 16, 10, p.ivory);
    oval(i, 79, 13, 6, cool[2]);
    for (let j = 0; j < 4; j++) r(i - 11 + ((j * 4 + f) % 12), 75 + j * 2, 9, 1, p.mist);
    for (let j = 0; j < 5; j++) d(i - 7 + j * 3, 71 + ((j + f) % 4), p.frost);
  }
}
function lampHouse(b, t, s, f) {
  const { r, d, l, oval } = b;
  for (let i of [3, 78]) {
    panel(b, i, 54, 31, 39, lime);
    roof(b, i + 15, 36, 32, 20, red, false);
    shutters(b, i + 15, 80, timber, true);
    bar(b, i + 1, 87, 29, steel);
  }
  for (let k = 0; k < 55; k++) {
    const wide = 14 + Math.floor(k / 6);
    r(56 - wide, k + 38, wide * 2 + 1, 1, p.ink);
    const u = Math.floor(k / 11) % 2 ? red : canvas;
    r(57 - wide, k + 38, 2 * wide - 1, 1, u[2]);
    r(58 - wide, k + 38, wide, 1, u[3]);
    d(57 - wide, k + 38, u[4]);
  }
  bar(b, 27, 37, 58, steel);
  panel(b, 41, 15, 31, 22, hammered);
  roof(b, 56, 5, 40, 12, t, false);
  for (let xx of [44, 51, 58, 65]) r(xx, 19, 5, 16, p.gilt);
  oval(56, 26, 20, 19, p.gilt, 0.3);
  oval(56, 26, 15, 13, p.gilt, 0.48);
  oval(56, 26, 7, 7, p.frost);
  for (let j = 0; j < 12; j++) {
    const k = Math.round(Math.sin(f * 0.17) * (j + 2));
    r(56 + k * 2, 20 + j, 5 + Math.abs(k), 1, p.frost, 0.35);
  }
  for (let xx of [23, 90]) {
    l(xx, 33, xx, 48, p.walnut);
    r(xx, 34, 7, 4, p.red);
    r(xx, 34, 6, 1, p.straw);
  }
}
function firing(b, t, s, f) {
  const { r, oval } = b;
  panel(b, 9, 56, 94, 37, red);
  bar(b, 7, 55, 98, hammered);
  for (let k of [12, 80]) {
    panel(b, k, 19, 20, 50, red);
    bar(b, k - 1, 34, 22, t);
    bar(b, k - 2, 16, 24, lime);
    for (let j = 0; j < 5; j++) oval(k + 10 + j - (f % 3), 13 - j * 2, 3 + j, 2 + j, p.straw, 0.16);
  }
  for (let i of [22, 90]) {
    oval(i, 78, 15, 14, p.ink);
    oval(i, 78, 13, 12, red[1]);
    oval(i, 78, 10, 9, red[2]);
    for (let j = 0; j < 6; j++)
      oval(i + j * 3 - 7, 83, 2, 3 + ((f + 3 * j) % 7), j % 2 ? red[3] : red[4]);
    r(i - 12, 84, 25, 3, p.walnut);
    r(i - 12, 86, 25, 1, p.oak);
  }
  oval(56, 52, 29, 26, p.walnut);
  oval(56, 51, 27, 24, p.cedar);
  oval(56, 49, 25, 21, p.oak);
  for (let i = 0; i < 5; i++) {
    const u = i % 2 ? t : cool;
    r(35, 40 + 4 * i, 43, 3, u[1]);
    for (let k = 0; k < 10; k++) r(36 + k * 4, 40 + 4 * i, 3, 3, u[(k + i) % 2 ? 3 : 4]);
  }
}
function flour(b, t, s, f) {
  const { r, d, l } = b;
  for (let xx of [4, 80]) {
    panel(b, xx, 59, 28, 35, lime);
    roof(b, xx + 14, 44, 34, 20, red, s === 3);
    for (let i = 0; i < 3; i++) {
      for (let k = -4; k <= 4; k += 2) {
        const x = xx + 6 + i * 8;
        l(x, 89, x + k, 71 + Math.abs(k), p.timber);
        l(x + 1, 89, x + k + 1, 70 + Math.abs(k), p.straw);
        d(x + k, 69 + Math.abs(k), p.ivory);
      }
      r(xx + 2 + i * 8, 81, 9, 2, t[1]);
    }
  }
  panel(b, 30, 34, 52, 60, lime);
  roof(b, 56, 12, 62, 25, t, s === 3);
  bar(b, 28, 53, 56, timber);
  for (let k = 0; k < 4; k++) {
    const u = ((k * 12 + f) * Math.PI) / 24,
      dx = Math.cos(u),
      dy = Math.sin(u);
    for (let i = -5; i < 4; i++) {
      const inner = i === 0 ? 0 : 13,
        clr = i === 0 || i === -5 || i === 3 ? timber[0] : i < 0 ? canvas[3] : t[3];
      l(
        Math.round(56 + dx * inner - dy * i),
        Math.round(41 + dy * inner + dx * i),
        Math.round(56 + dx * 34 - dy * i),
        Math.round(41 + dy * 34 + dx * i),
        clr
      );
    }
    for (let j of [13, 20, 27, 34])
      l(
        Math.round(56 + dx * j + dy * 4),
        Math.round(41 + dy * j - dx * 4),
        Math.round(56 + dx * j - dy * 3),
        Math.round(41 + dy * j + dx * 3),
        timber[0]
      );
  }
  wheel(b, 56, 41, 7, hammered, 0.15 * f, 4);
}
function cavern(b, t, s, f) {
  const { d, l, gem } = b;
  panel(b, 13, 35, 86, 59, night);
  panel(b, 24, 12, 64, 44, steel);
  roof(b, 56, 6, 78, 12, t, false);
  for (let i of [13, 90]) {
    post(b, i, 21, 71, timber);
    wheel(b, i, 29, 10, hammered, f * 0.2);
  }
  for (let i = 0; i < 5; i++) {
    const x = 24 + i * 16,
      y = 34 + Math.round(10 * Math.sin(f * 0.2 + i * 1.8));
    l(x, 18, x, y - 6, p.shade);
    lamp(b, x, y, true, f);
  }
  bar(b, 7, 56, 98, hammered);
  for (let i of [21, 90])
    for (let j = 0; j < 4; j++) {
      const x = i - 12 + j * 7,
        y = 78 + Math.abs(j - 2) * 4,
        u = [t, cool, night, t][j];
      gem(x, y, 10, u[0]);
      gem(x, y - 1, 8, u[2]);
      gem(x - 1, y - 3, 5, u[3]);
      l(x, y - 6, x - 2, y + 6, u[4]);
      if ((f + j) % 6 === 0) d(x, y - 8, p.frost);
    }
}
function wind(b, t, s, f) {
  const { r, d, l } = b;
  for (let xx of [11, 88]) {
    panel(b, xx, 43, 13, 49, timber);
    post(b, xx + 6, 23, 62, hammered);
    shutters(b, xx + 6, 76, t, true);
  }
  panel(b, 30, 57, 52, 37, lime);
  for (const x of [34, 78]) {
    post(b, x, 19, 42, timber);
    l(x, 21, 56, 47, p.ink);
  }
  post(b, 56, 4, 58, timber);
  for (let k = -45; k <= 45; k++) {
    const y = 15 + Math.floor(Math.abs(k) * 0.39) + Math.round(Math.cos(f * 0.24 + k * 0.11) * 2);
    const len = 18 - Math.floor(Math.abs(k) / 4);
    r(56 + k, y - 1, 1, len + 2, p.ink);
    r(56 + k, y, 1, len, Math.floor(k / 8) % 2 ? t[3] : canvas[3]);
    d(56 + k, y, canvas[4]);
    d(56 + k, y + len - 1, t[1]);
  }
  for (const x of [11, 23, 90, 101]) l(x, 40, 56, 57, timber[1]);
  bar(b, 6, 53, 100, t);
  flags(b, 9, 56, 94, 7, t, red);
  for (const x of [19, 93]) wheel(b, x, 83, 9, timber, f * 0.16);
}
function printing(b, t, s, f) {
  const { r, d } = b;
  panel(b, 6, 30, 100, 64, night);
  panel(b, 19, 11, 74, 46, t);
  for (let i = 0; i < 7; i++) {
    r(20 + 10 * i, 13, 8, 13, p.ink);
    r(21 + 10 * i, 14, 6, 11, p.oak);
    r(22 + 10 * i, 14, 4, 10, i % 2 ? p.gilt : p.ivory);
  }
  bar(b, 16, 8, 80, steel);
  bar(b, 7, 27, 98, hammered);
  bar(b, 2, 54, 108, steel);
  for (let x of [12, 80])
    for (let j = 0; j < 5; j++) {
      const y = 62 + j * 6;
      panel(b, x, y, 20, 5, timber);
      r(x + 6, y + 1, 6, 2, p.gilt);
      d(x + 14, y + 2, t[4]);
    }
  for (let x of [7, 88]) wheel(b, x + 8, 42, 11, hammered, f * 0.2);
  r(33, 32, 45, 22, p.ink);
  r(36, 34, 39, 17, p.cedar);
  const h = f % 12;
  r(44, 33, 24, 13 + h, p.ivory);
  for (let i = 0; i < 4; i++)
    r(48, 35 + i * 3 + Math.floor(h / 2), i === 3 ? 10 : 16, 1, i === 0 ? p.red : p.walnut);
  bar(b, 41, 50, 30, timber);
}
function rail(b, t, s, f) {
  const { r, d, l } = b;
  for (let i of [9, 91]) {
    panel(b, i, 24, 12, 68, steel);
    for (let k = 0; k < 5; k++) {
      l(i + 2, 27 + k * 12, i + 9, 38 + k * 12, steel[4]);
      l(i + 9, 27 + k * 12, i + 2, 38 + k * 12, steel[3]);
    }
    post(b, i + 6, 9, 22, hammered);
  }
  panel(b, 28, 64, 56, 30, timber);
  shutters(b, 37, 85, t, true);
  shutters(b, 75, 85, t, true);
  bar(b, 26, 62, 60, steel);
  panel(b, 3, 21, 106, 15, t);
  const x = 56 + Math.round(Math.sin((f * Math.PI) / 24) * 18);
  wheel(b, x, 29, 9, hammered, 0.15 * f);
  for (let i of [-9, 9]) r(x + i, 32, 1, 15, p.ink);
  panel(b, x - 12, 46, 25, 15, lime);
  l(x - 10, 47, x + 10, 59, p.walnut);
  l(x + 10, 47, x - 10, 59, p.walnut);
  r(x - 3, 49, 7, 5, p.straw);
  d(x, 51, p.walnut);
  for (let xx of [12, 100]) lamp(b, xx, 13, true, f);
}
function dome(b, t) {
  const { r, d, oval, l } = b;
  panel(b, 15, 55, 82, 38, steel);
  oval(56, 46, 45, 37, night[0]);
  oval(56, 46, 43, 35, cool[1]);
  oval(56, 46, 40, 33, cool[2]);
  oval(46, 40, 25, 24, cool[3], 0.55);
  oval(36, 30, 9, 5, cool[4], 0.75);
  for (let i = 0; i < 5; i++) {
    const x = 29 + 13 * i,
      y = 51 - Math.floor(5 * Math.sin(i * 0.8));
    r(x, y - 11, 2, 13, fern[1]);
    for (let k of [-1, 1]) {
      oval(x + k * 4, y - 7, 5, 3, fern[1]);
      oval(x + k * 4, y - 8, 4, 2, fern[3]);
      d(x + k * 4, y - 9, fern[4]);
    }
    oval(x, y - 13, 3, 3, red[2]);
    d(x + 1, y - 14, p.gilt);
  }
  for (let i = -2; i < 3; i++)
    for (let k = 0; k < 48; k++) {
      const x = 56 + Math.round(19 * i * Math.sin(k * 0.033));
      r(x, 10 + k, 2, 1, steel[0]);
      d(x, 10 + k, steel[3]);
    }
  for (let xx of [27, 85]) shutters(b, xx, 82, t, true);
  bar(b, 8, 54, 96, steel);
  l(23, 34, 31, 25, p.ivory);
  r(55, 4, 2, 7, p.gilt);
  d(55, 3, p.ivory);
}
export const landmarks = [
  press,
  falls,
  shade,
  hotSpring,
  lampHouse,
  firing,
  flour,
  cavern,
  wind,
  printing,
  rail,
  dome,
];
export function pavilion(b, board, tick) {
  const { world, season, done } = board,
    [t, u] = colours(world.c);
  const { r, d, oval, gem } = b;
  oval(56, 93, 55, 3, p.ink, 0.3);
  landmarks[world.c](b, t, season, tick);
  const material = [7, 9, 10, 11].includes(world.c) ? steel : timber;
  arch(b, 56, 95, 19, 27, material);
  for (const x of [40, 72]) lamp(b, x, 70, true, tick);
  for (let i = 0; i < 4; i++) {
    const x = 44 + i * 8,
      y = 61;
    gem(x, y, 4, p.ink);
    gem(x, y, 3, done & (1 << i) ? p.gilt : u[1]);
    gem(x, y, 1, done & (1 << i) ? p.ivory : u[3]);
    if (i === season) d(x, y - 3, p.ivory);
  }
  if (done === 15) {
    r(46, 92, 21, 2, p.gilt);
    r(47, 92, 18, 1, p.frost);
  }
}
