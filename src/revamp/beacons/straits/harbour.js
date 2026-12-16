// Miniatures for the coastal chart and the ridge of each playing field.
import { paint as p, threads as t, workbench } from '../../art/craft/pixel.js';
import { ochre } from '../../art/craft/canvaswork.js';
import { smallShip } from '../../art/craft/details.js';
import { districts } from './coast.js';

export const banner = [ochre, t.pine, t.mulberry, t.indigo];
export const silks = [t.brick, t.pine, t.azure, t.mulberry, t.plum, t.olive];
export const sea = ['#243958', '#185275', '#167a98', '#259ba6', '#6ccdb2', '#dbfbd9'];
export const meadow = ['#254749', '#327261', '#559052', '#86b04e', '#c0cc69', '#ffdf83'];
export const cloud = ['#55598e', '#686dae', '#929ace', '#c2cae1', '#f9e3cb', '#fff8d3'];
export const cliffs = ['#45304b', '#69405a', '#985966', '#cb785f', '#e89f69', '#ffde9a'];
export const coast = ['#824544', '#b36745', '#d9975b', '#e6b86d', '#f2d684', '#ffedb3'];
export function panel(id, w, h, fn) {
  const b = workbench({ id: String(id) }, 'coast');
  b.layer('Lantern Coast', 0, 0, w, h, 0, fn);
  return b.extras[0].canvas;
}

export function watch(b, x, y, T, u = 0) {
  const { r, d, l, gem, oval } = b;
  function wall(cx, w, h, off = 0) {
    const a = cx - Math.floor(w / 2),
      top = y - h - off;
    r(a, top, w, h + 1, p.ink);
    r(a + 1, top + 1, w - 2, h - 1, p.straw);
    r(a + 2, top + 1, w - 7, h - 3, p.ivory);
    r(a + w - 4, top + 1, 3, h - 1, p.cedar);
    r(a + 1, top + 1, w - 2, 2, p.oak);
    r(a + 2, top + 3, w - 6, 1, p.straw);
    r(a + 1, y - off - 2, w - 2, 2, p.timber);
    r(a + 1, y - off - 2, w - 5, 1, p.cedar);
    d(a + 2, y - off - 4, p.oak);
    d(a + w - 3, top + 5, p.straw);
  }
  function roof(cx, w, h, slope = 1) {
    const a = cx - Math.floor(w / 2),
      top = y - h;
    for (let i = 0; i < w; i++) {
      const k = top + Math.floor((slope * Math.abs(i - w / 2)) / 3);
      r(a + i, k, 1, top + 5 - k, T[0]);
      r(a + i, k + 1, 1, top + 3 - k, T[i < w / 2 ? 3 : 2]);
      d(a + i, top + 3, T[1]);
    }
    r(a + 1, top + 2, w - 3, 1, T[2]);
    r(a + 1, top + 2, w / 2, 1, T[3]);
    r(cx - 2, top, 4, 1, T[4]);
    d(cx, top - 1, p.ink);
  }
  function door(cx, top) {
    r(cx - 2, y - top + 1, 5, top - 1, T[1]);
    r(cx - 1, y - top, 3, top, T[0]);
    r(cx - 1, y - top + 2, 2, top - 2, p.walnut);
    d(cx, y - 2, p.straw);
  }
  function window(cx, top) {
    r(cx - 1, y - top, 3, 4, T[1]);
    r(cx, y - top, 1, 3, T[0]);
    d(cx - 1, y - top, p.ink);
    d(cx - 1, y - top + 2, T[3]);
    d(cx + 1, y - top + 2, p.straw);
  }
  function mill(cx, cy) {
    for (const [i, j] of [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ]) {
      l(cx, cy, cx + 9 * i, cy + 8 * j, p.ink);
      for (let k = 3; k < 9; k++) {
        r(cx + k * i - 1, cy + k * j - 1, 3, 3, p.ink);
        r(cx + k * i - 1, cy + k * j - 1, 2, 2, k % 3 ? p.ivory : p.oak);
      }
    }
    gem(cx, cy, 2, p.walnut);
    d(cx, cy, p.gilt);
  }
  function dome(cx, cy, c) {
    oval(cx, cy, 8, 8, p.ink);
    oval(cx, cy, 7, 7, c[1]);
    oval(cx - 1, cy - 1, 6, 6, c[2]);
    oval(cx - 3, cy - 3, 3, 3, c[3]);
    r(cx - 4, cy - 5, 3, 2, c[4]);
    d(cx - 5, cy - 3, p.ivory);
    r(cx - 9, cy, 19, 2, p.ink);
    r(cx - 8, cy, 13, 1, c[3]);
  }
  function tower(cx, h) {
    wall(cx, 11, h);
    roof(cx, 15, h + 3);
    r(cx - 4, y - h + 2, 9, 5, T[0]);
    r(cx - 3, y - h + 3, 7, 3, p.oak);
    r(cx - 2, y - h + 3, 3, 3, p.ivory);
    r(cx + 1, y - h + 3, 1, 3, p.walnut);
    r(cx - 6, y - h + 7, 13, 2, p.ink);
    r(cx - 5, y - h + 7, 10, 1, p.timber);
    door(cx, 6);
  }
  oval(x + 2, y, 15, 3, p.ink, 0.28);
  switch (u) {
    case 0:
      wall(x - 4, 18, 12);
      roof(x - 4, 21, 15);
      door(x - 6, 8);
      window(x - 10, 8);
      oval(x + 6, y - 10, 7, 8, p.ink);
      oval(x + 6, y - 10, 6, 6, meadow[1]);
      oval(x + 5, y - 12, 5, 4, meadow[3]);
      oval(x + 7, y - 14, 3, 3, meadow[4]);
      r(x + 5, y - 8, 3, 9, p.walnut);
      r(x + 5, y - 8, 1, 7, p.oak);
      d(x + 3, y - 12, p.red);
      d(x + 6, y - 10, p.blush);
      break;
    case 1:
      wall(x - 6, 9, 21);
      wall(x + 5, 16, 12);
      roof(x + 5, 18, 15);
      door(x + 3, 8);
      window(x + 9, 8);
      window(x - 6, 16);
      r(x - 11, y - 22, 10, 3, p.walnut);
      r(x - 10, y - 22, 8, 1, p.oak);
      r(x - 10, y - 9, 8, 2, t.brick[2]);
      break;
    case 2:
    case 5:
    case 10:
      wall(x, 23, 12);
      roof(x, 25, 15, 0);
      wall(x + (u === 2 ? 1 : -3), 9, 6, 12);
      roof(x + (u === 2 ? 1 : -3), 13, 21);
      for (let i = -1; i <= 1; i++)
        if (u === 10 || i === 0) door(x + i * 7, 8);
        else window(x + i * 7, 8);
      if (u === 5) {
        r(x - 13, y - 5, 9, 6, p.ink);
        r(x - 12, y - 4, 7, 4, sea[2]);
        r(x - 12, y - 4, 7, 1, sea[4]);
      }
      break;
    case 3:
    case 8:
    case 17:
      for (const i of [-1, 1]) {
        wall(x + 6 * i, 12, 11 + (i < 0 ? 4 : 0));
        roof(x + 6 * i, 14, 14 + (i < 0 ? 4 : 0));
        door(x + 6 * i, 7);
      }
      if (u === 8)
        for (let i = 0; i < 5; i++)
          r(x - 11 + i, y - 2 - i, 11 - 2 * i, 1, i === 0 ? p.oak : p.frost);
      if (u === 17) r(x - 8, y - 17, 6, 1, p.frost);
      break;
    case 4:
    case 7:
    case 11:
      wall(x, 23, 13);
      roof(x, 27, 16, 0);
      door(x - 5, 9);
      for (let i = 0; i < 5; i++) r(x + i * 2, y - 9, 2, 8, i % 2 ? T[3] : T[1]);
      if (u === 7) smallShip(b, x - 4, y - 2, T);
      else window(x + 5, 9);
      break;
    case 6:
    case 9:
    case 12:
    case 16:
      tower(x, 21);
      if (u === 6) {
        r(x - 4, y - 11, 9, 3, t.brick[2]);
        r(x - 4, y - 11, 5, 3, t.brick[3]);
      }
      if (u === 9)
        for (let i of [-10, 10]) {
          wall(x + i, 8, 11);
          roof(x + i, 10, 14);
          window(x + i, 8);
        }
      if (u === 12) for (let i of [-9, 9]) pine(b, x + i, y, 14);
      if (u === 16) {
        l(x - 14, y - 15, x + 13, y - 20, p.ink);
        r(x + 7, y - 18, 7, 7, p.ink);
        r(x + 8, y - 17, 5, 5, T[2]);
        r(x + 8, y - 17, 5, 2, p.mist);
      }
      break;
    case 13:
    case 14:
      dome(x, y - 12, T);
      wall(x, 19, 10);
      door(x, 6);
      window(x - 6, 6);
      window(x + 6, 6);
      if (u === 14) {
        for (let i = 0; i < 5; i++) l(x - i, y - 13, x + 9 - i, y - 21, p.ink);
        for (let i = 0; i < 3; i++)
          l(x - 1 - i, y - 13, x + 8 - i, y - 21, i === 2 ? p.gilt : p.cedar);
      } else {
        gem(x, y - 18, 4, p.walnut);
        gem(x, y - 18, 3, p.gilt);
        gem(x, y - 18, 1, p.frost);
      }
      break;
    case 15:
      wall(x, 13, 15);
      roof(x, 17, 18);
      door(x, 5);
      mill(x, y - 13);
      break;
  }
}
export function pine({ r, d }, x, y, h) {
  r(x - 1, y - 4, 3, 5, p.walnut);
  for (let i = 0; i < h - 3; i++) {
    const w = Math.floor(i * 0.25 + (i % 5) * 0.75);
    r(x - w, y - h + i, 2 * w + 1, 2, t.pine[0]);
    r(x - w + 1, y - h + i, 2 * w, 1, t.pine[1]);
    r(x - w + 1, y - h + i, w, 1, t.pine[i % 5 === 0 ? 3 : 2]);
    if (!(i % 3)) d(x - w + 1, y - h + i, t.pine[4]);
  }
}
export function water(b, x, y, w, h, mid = 2) {
  const { r, rand, d } = b;
  r(x, y, w, h, sea[mid]);
  for (let i = 0; i < (w * h) / 52; i++) {
    const u = x + rand(w),
      v = y + rand(h),
      k = rand(8) + 2;
    r(u, v, Math.min(x + w - u, k), 1, sea[rand(3) + mid - 1], 0.52);
    if (i % 9 === 0) {
      r(u, v, 3, 1, sea[4], 0.7);
      d(u + 1, v - 1, sea[5], 0.7);
    }
  }
}
function mapFloor(b) {
  const { r, oval, d, l, rand } = b;
  r(0, 0, 400, 240, cloud[2]);
  oval(284, 35, 28, 28, cloud[4]);
  oval(284, 35, 25, 25, cloud[5]);
  for (let i = 0; i < 55; i++) oval(rand(400), rand(70), 6 + rand(31), 1 + rand(3), cloud[4], 0.45);
  for (let j = 0; j < 2; j++)
    for (let a = -16; a < 421; a += 24 + rand(20)) {
      const h = 23 + rand(35),
        y = 80 + j * 8;
      for (let i = 0; i < h; i++) {
        const n = Math.floor(i * 0.78) + rand(2),
          v = y - h + i;
        r(a - n, v, 1 + n * 2, 1, cloud[1 - j]);
        r(a - n, v, n, 1, cloud[2 - j]);
        if (i < 7 + rand(6)) r(a - n, v, n + 1, 1, cloud[5]);
        if (i < 5 + rand(3)) r(a, v, n, 1, cloud[3]);
      }
    }
  water(b, 0, 79, 400, 161);
  for (let x = 0; x < 400; x++) {
    const bottom = 154 + Math.round(Math.sin(x * 0.037) * 10 + Math.cos(x * 0.082) * 5 + rand(3));
    const top = 76 + Math.round(3 * Math.sin(x * 0.048) + rand(3));
    r(x, top, 1, bottom - top + rand(6) + 8, sea[3]);
    r(x, top, 1, bottom - top + 3, sea[5]);
    r(x, top, 1, bottom - top + 2, coast[1]);
    r(x, top, 1, bottom - top, coast[3]);
    r(x, top, 1, bottom - top - 4 - rand(4), meadow[2]);
    r(x, top + 2, 1, bottom - top - 12 - rand(4), meadow[3]);
  }
  for (let i = 0; i < 200; i++)
    r(rand(400), 85 + rand(46), 3 + rand(8), 2, meadow[rand(3) + 2], 0.55);
  for (let i = 0; i < 62; i++) pine(b, rand(400), 83 + rand(11), 10 + rand(14));
  for (let i = 0; i < 4; i++) {
    const x = 65 + i * 68;
    for (let y = 87; y < 165; y++) {
      const a = Math.round(x + Math.sin(y * 0.09 + i) * 8 + (y - 88) * (i % 2 ? 0.34 : -0.22));
      r(a - 1, y, 9, 1, coast[4]);
      r(a, y, 7, 1, sea[3]);
      if (y % 8 === 0) r(a + 2, y, 4, 1, sea[5]);
    }
  }
  for (let i = 0; i < 12; i++) {
    const x = rand(400),
      y = 186 + rand(55);
    oval(x, y, 7, 3, sea[3]);
    oval(x, y, 4, 2, sea[4]);
    oval(x, y - 1, 3, 2, cliffs[1]);
    d(x - 1, y - 3, coast[4]);
  }
  for (const d of districts)
    for (const n of d.links) {
      if (n <= d.id) continue;
      const dest = districts[n],
        x = d.x * 16 + 8,
        y = d.y * 16 + 8,
        dx = (dest.x - d.x) * 16,
        dy = (dest.y - d.y) * 16;
      const count = Math.ceil(Math.hypot(dx, dy) / 6),
        a = Math.max(dest.region, d.region);
      if (!a) {
        l(x, y, x + dx, y + dy, p.walnut);
        l(x, y + 1, x + dx, y + dy + 1, p.ivory);
      }
      for (let i = 1; i < count; i++) {
        const u = x + (dx * i) / count,
          v = y + (dy * i) / count;
        r(u - 1, v - 1, 3, 3, a === 1 ? sea[1] : p.walnut, 0.7);
        r(u - 1, v - 1, 2, 2, a === 1 ? sea[5] : p.ivory);
      }
    }
  for (const d of districts) {
    const x = d.x * 16 + 8,
      y = d.y * 16 + 8;
    if (d.region === 1) {
      oval(x, y + 1, 23, 6, sea[4]);
      oval(x, y - 1, 21, 6, sea[5]);
      oval(x, y - 2, 19, 6, p.cedar);
      oval(x, y - 3, 18, 6, p.straw);
    }
    if (d.region === 2) {
      for (let i = 0; i < 12; i++) {
        r(x - 18 + i, y - 5 + i, 37 - 2 * i, 1, cliffs[1]);
        r(x - 17 + i, y - 5 + i, 16 - i, 1, cliffs[2]);
      }
      oval(x, y - 5, 19, 5, cliffs[4]);
      oval(x, y - 6, 18, 5, cliffs[5]);
    }
    watch(b, x, y - 4, silks[d.column], d.id);
  }
  for (const [x, y] of [
    [62, 182],
    [208, 224],
    [312, 188],
  ])
    smallShip(b, x, y, t.brick);
}
let chart;
export function coastChart() {
  return (chart ??= panel('Lantern Coast navigation', 400, 240, mapFloor));
}
