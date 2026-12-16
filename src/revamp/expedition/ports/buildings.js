import { replaceCrown, verge } from './verges.js';
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { post as upright, flags, flysheet } from '../../art/craft/canvaswork.js';
import { braid, letter, rolls, fronds } from '../../art/craft/details.js';
import { cupola } from '../../art/craft/stone.js';
import { frameRect } from '../../shell/looks.js';

const post = (b, x, base, h, t) => upright(b, x, base - h, h, t);
const pairs = [
  ['brick', 'olive'],
  ['pine', 'mulberry'],
  ['lagoon', 'brick'],
  ['mulberry', 'azure'],
  ['azure', 'brick'],
  ['brick', 'indigo'],
  ['olive', 'mulberry'],
  ['plum', 'lagoon'],
  ['lagoon', 'plum'],
  ['indigo', 'mulberry'],
  ['azure', 'olive'],
  ['pine', 'indigo'],
];
export const colours = (c) => pairs[c].map((k) => threads[k]);
const wood = [p.ink, p.walnut, p.cedar, p.oak, p.straw];
const stone = [p.ink, p.timber, p.oak, p.straw, p.ivory];
const snow = [p.deep, p.deep, p.sky, p.mist, p.frost];

function panels(b, x, y, w, h, t, glass = false) {
  const { r, d } = b;
  r(x, y, w, h, p.ink);
  r(x + 1, y + 1, w - 2, h - 3, t[1]);
  for (let j = 1; j < h - 3; j += 6)
    for (let i = 1; i < w - 2; i += 6) {
      const l = Math.min(w - i - 1, 5);
      r(x + i, y + j, l, Math.min(5, h - j - 2), t[2 + (i < w * 0.72 ? 1 : 0)]);
      r(x + i, y + j, l, 1, t[4], 0.64);
      if (glass && i + 3 < w - 1) {
        d(x + i + 1, y + j + 2, t[4]);
        d(x + i + 2, y + j + 1, t[4]);
      }
    }
  r(x + 1, y + h - 2, w - 2, 1, t[3]);
}
function windowLight(b, x, y, t, h = 12) {
  const { r } = b;
  r(x - 5, y - h, 11, h, p.ink);
  r(x - 4, y - h + 1, 9, h - 3, t[1]);
  for (let i of [-3, 1]) {
    r(x + i, y - h + 2, 3, h - 5, p.oak);
    r(x + i, y - h + 3, 2, h - 6, p.gilt);
    r(x + i, y - h + 4, 1, 2, p.ivory);
  }
  r(x - 4, y - Math.ceil(h / 2), 9, 1, t[1]);
  r(x - 6, y - 1, 13, 2, t[0]);
  r(x - 5, y - 1, 11, 1, t[3]);
}
function rafters(b, x, y, w, h, t, u, ice = false) {
  const { r, l } = b;
  for (let i = -w; i <= w; i++) {
    const slope = Math.round((h * Math.abs(i)) / w),
      top = y - h + slope;
    r(x + i, top, 1, y - top + 3, p.ink);
    if (Math.abs(i) >= w - 1) continue;
    const tint = ice ? snow : t;
    r(x + i, top + 2, 1, y - top, tint[i < 0 ? 3 : 2]);
    if (i % 4 === 0) r(x + i, top + 2, 1, y - top, tint[1], 0.46);
    r(x + i, top + 1, 1, 2, tint[4]);
    r(x + i, top + 3, 1, 2, tint[1]);
  }
  braid(b, x - w, y, 2 * w + 1, t, u);
  for (let i of [-1, 1]) {
    l(x, y - h + 1, x + w * i, y + 1, p.ink);
    l(x, y - h + 2, x + w * i, y + 2, ice ? p.frost : p.gilt);
    if (ice) for (let j = 1; j < 8; j += 2) r(x + (w - j) * i, y + 6, 1, 8 - j, p.frost);
  }
}
function wheel(b, x, y, radius, i, sails = false) {
  const { r, l, gem, oval } = b;
  if (!sails) {
    oval(x, y, radius + 2, radius + 2, p.ink);
    oval(x, y, radius + 1, radius + 1, p.cedar);
    oval(x, y, radius - 1, radius - 1, p.straw);
    oval(x, y, radius - 2, radius - 2, p.walnut);
  }
  const spokes = sails ? 4 : 8;
  for (let n = 0; n < spokes; n++) {
    const theta = ((n + i / 8) * 2 * Math.PI) / spokes + 0.26;
    const a = Math.cos(theta),
      s = Math.sin(theta);
    for (let j = -1; j <= (sails ? 5 : 1); j++) {
      const near = sails && j > 0 ? 5 : 0;
      const shade =
        j === -1
          ? p.ink
          : j === 0
            ? p.oak
            : !sails
              ? p.straw
              : j === 5
                ? p.walnut
                : j % 2
                  ? p.ivory
                  : p.gilt;
      l(
        x + a * near - j * s,
        y + s * near + j * a,
        x + a * radius - j * s,
        y + s * radius + j * a,
        shade
      );
    }
    if (!sails) r(x + radius * a - 1, y + radius * s - 1, 3, 3, p.oak);
  }
  gem(x, y, 4, p.ink);
  gem(x, y, 3, p.cedar);
  gem(x - 1, y - 1, 1, p.gilt);
}
function orchard(b, x, y, t, fruit = true) {
  const { r, oval, d } = b;
  r(x - 2, y - 12, 5, 13, p.walnut);
  r(x - 1, y - 12, 2, 13, p.oak);
  for (let [dx, dy, a] of [
    [-4, -12, 6],
    [4, -13, 6],
    [0, -18, 7],
  ]) {
    oval(x + dx, y + dy, a + 1, a, t[0]);
    oval(x + dx, y + dy, a, a - 1, t[1]);
    oval(x + dx - 1, y + dy - 1, a - 1, a - 2, t[2]);
    oval(x + dx - 2, y + dy - 3, 3, 2, t[3]);
    r(x + dx - 2, y + dy - 4, 2, 1, t[4]);
    if (fruit)
      for (let j of [-3, 2]) {
        r(x + dx + j, y + dy, 3, 3, p.red);
        r(x + dx + j, y + dy, 2, 2, p.blush);
        d(x + dx + j, y + dy, p.ivory);
      }
  }
}
function arch(b, x, y, t, u) {
  const { r, oval, d } = b;
  for (const [w, c] of [
    [21, p.ink],
    [20, t[2]],
    [17, t[3]],
    [15, t[1]],
    [14, p.ink],
    [11, u[1]],
    [10, p.shade],
  ]) {
    oval(x, y - 20, w, w, c);
    r(x - w, y - 20, w * 2 + 1, 19, c);
  }
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.34;
    r(x + 18 * Math.sin(a) - 1, y - 21 - 18 * Math.cos(a), 3, 3, p.gilt);
    d(x + 18 * Math.sin(a), y - 22 - 18 * Math.cos(a), p.ivory);
  }
  for (let i of [-1, 1])
    for (let j = 0; j < 3; j++) panels(b, x + 17 * i - 4, y - 21 + 7 * j, 9, 7, stone);
}
function planks(b, x, y, w, h, t) {
  const { r, d } = b;
  r(x, y, w, h, t[0]);
  r(x + 1, y + 1, w - 2, h - 2, t[2]);
  for (let j = 1; j < h - 2; j += 4) {
    r(x + 1, y + j, w - 2, 1, t[1]);
    r(x + 1, y + j + 1, w - 2, 1, t[3]);
    d(x + 2, y + j + 2, t[0]);
    d(x + w - 3, y + j + 2, t[0]);
  }
}
function canopy(b, x, y, t, u, style) {
  post(b, x - 18, y, 28, t);
  post(b, x + 18, y, 28, t);
  flysheet(b, x - 23, y - 43, 47, 11, 23, t, u, style);
}
function triangularSail(b, x, y, h, reach, t) {
  const { r, l } = b;
  l(x, y, x + reach, y - 4, p.ink);
  for (let i = 0; i < h; i++) {
    const width = Math.round((i * Math.abs(reach)) / h);
    const a = x + Math.min(Math.sign(reach) * width, 0);
    const yy = y - h + i;
    r(a, yy, width + 1, 1, p.ink);
    r(a + 1, yy, Math.max(0, width - 1), 1, i % 10 < 2 ? t[3] : i % 10 === 2 ? t[2] : p.ivory);
  }
}
function landmark(b, c, x, y, t, u, i, k) {
  const { r, d, l, oval, gem } = b;
  switch (c) {
    case 0: // fruit press, paddles turn against a flume
      panels(b, x - 20, y - 35, 41, 35, wood);
      rafters(b, x, y - 36, 23, 17, t, u);
      windowLight(b, x - 9, y - 13, t);
      r(x - 22, y - 9, 44, 8, p.deep);
      r(x - 22, y - 8, 43, 2, p.sky);
      r(x - 21 + i * 2, y - 7, 7, 1, p.frost);
      wheel(b, x + 7, y - 19, 14, i);
      break;
    case 1: {
      // suspended reed baskets lift wet cuttings
      for (let dx of [-18, 18]) {
        post(b, x + dx, y, 46, t);
        fronds(b, x + dx, y - 40, u);
      }
      planks(b, x - 21, y - 42, 43, 8, wood);
      const rise = [0, 1, 3, 6, 8, 7, 5, 2][i];
      for (let j = 0; j < 2; j++) {
        const xx = x - 9 + j * 18,
          yy = y - 6 - (j ? 8 - rise : rise);
        r(xx, y - 45, 1, yy - y + 40, p.gilt);
        gem(xx, y - 43, 3, p.walnut);
        gem(xx, y - 43, 2, p.gilt);
        fronds(b, xx, yy - 5, t);
        planks(b, xx - 7, yy - 7, 15, 8, wood);
      }
      flysheet(b, x - 23, y - 54, 47, 9, 20, t, u, 1);
      break;
    }
    case 2:
      panels(b, x - 21, y - 32, 43, 32, stone);
      cupola(b, x, y - 33, 18, t, t);
      for (const j of [-13, 13]) windowLight(b, x + j, y - 11, t, 15);
      r(x - 3, y - 22, 7, 15, t[1]);
      r(x - 2, y - 22, 3, 13, t[3]);
      oval(x, y - 6, 18, 5, p.walnut);
      oval(x, y - 8, 17, 5, p.ivory);
      oval(x, y - 8, 14, 4, p.deep);
      oval(x, y - 8, 13, 3, p.sky);
      r(x - 1, y - 20, 2, 13, p.frost);
      r(x - 6 + i, y - 7, 6, 1, p.ivory);
      break;
    case 3:
      panels(b, x + 8, y - 49, 9, 28, wood);
      panels(b, x - 19, y - 27, 39, 27, t);
      rafters(b, x, y - 27, 23, 31, u, t, true);
      windowLight(b, x, y - 31, t, 10);
      for (const j of [-12, 12]) windowLight(b, x + j, y - 4, t, 15);
      planks(b, x - 5, y - 19, 11, 19, wood);
      d(x + 2, y - 10, p.gilt);
      break;
    case 4:
      r(x - 1, y - 57, 3, 52, p.ink);
      r(x, y - 57, 1, 54, p.oak);
      l(x - 20, y - 12, x, y - 53, p.walnut);
      l(x + 19, y - 12, x, y - 55, p.walnut);
      triangularSail(b, x - 2, y - 17, 35, -19, t);
      triangularSail(b, x + 2, y - 17, 28, 20, u);
      for (let j = 0; j < 11; j++) {
        r(
          x - 23 + j,
          y - 15 + j,
          47 - 2 * j,
          1,
          j === 0 ? p.ink : j === 1 ? p.gilt : j % 3 === 0 ? p.walnut : t[2]
        );
      }
      for (const j of [-12, 12]) post(b, x + j, y, 10, wood);
      break;
    case 5:
      for (let dx of [-10, 10]) {
        const top = y - (dx < 0 ? 54 : 42);
        panels(b, x + dx - 5, top, 11, y - top - 12, wood);
        braid(b, x + dx - 7, top, 15, u, t);
        oval(x + dx, y - 19, 12, 16, p.ink);
        oval(x + dx, y - 19, 11, 15, t[2]);
        panels(b, x + dx - 11, y - 20, 23, 20, wood);
        oval(x + dx, y - 11, 7, 7, p.ink);
        r(x + dx - 7, y - 11, 15, 10, p.ink);
        for (let j = -4; j <= 4; j += 2) {
          const h = 3 + ((j + 8 + i) % 5);
          r(x + dx + j, y - 3 - h, 2, h, p.blush);
          r(x + dx + j, y - 2 - h, 1, h - 1, p.gilt);
        }
      }
      break;
    case 6:
      for (let j = 0; j < 40; j++) {
        const w = 10 + Math.floor(j / 5);
        r(x - w, y - 40 + j, w * 2 + 1, 1, p.walnut);
        r(x - w + 1, y - 40 + j, w * 2 - 1, 1, j % 6 ? p.straw : p.oak);
        r(x + 5, y - 40 + j, w - 5, 1, p.cedar, 0.6);
      }
      rafters(b, x, y - 40, 15, 14, t, u);
      planks(b, x - 6, y - 17, 13, 17, wood);
      wheel(b, x, y - 34, 20, i, true);
      break;
    case 7:
      panels(b, x - 22, y - 39, 45, 39, t);
      arch(b, x, y, t, u);
      for (let j = 0; j < 3; j++) {
        r(x - 8, y - 4 - j * 4, 17, 2, p.cedar);
        r(x - 8, y - 4 - j * 4, 17, 1, p.gilt);
      }
      for (let j of [-6, 6]) l(x + j, y - 2, x + j / 2, y - 14, p.ivory);
      windowLight(b, x, y - 18, u, 10);
      break;
    case 8:
      for (let dx of [-17, 17]) post(b, x + dx, y, 28, u);
      planks(b, x - 21, y - 25, 43, 6, wood);
      for (let s of [-1, 1]) {
        l(x, y - 51, x + 17 * s, y - 22, p.walnut);
        for (let j = 0; j < 23; j++) {
          const yy = y - 51 + Math.round(j * 0.53) + (i > 3 ? 1 : 0);
          const h = 6 + Math.round(10 * Math.sin((j * Math.PI) / 23));
          r(x + s * j, yy, 1, h, p.ink);
          r(x + s * j, yy + 1, 1, h - 2, j % 6 === 0 ? p.gilt : (s < 0 ? t : u)[j % 6 < 2 ? 3 : 2]);
        }
      }
      r(x - 1, y - 57, 3, 41, p.walnut);
      r(x, y - 57, 1, 41, p.gilt);
      gem(x, y - 53, 3, p.ivory);
      break;
    case 9:
      panels(b, x - 13, y - 51, 27, 51, t);
      rafters(b, x, y - 51, 16, 11, u, t);
      oval(x, y - 37, 12, 12, p.ink);
      oval(x, y - 37, 11, 11, p.oak);
      oval(x, y - 37, 9, 9, p.ivory);
      for (let j = 0; j < 12; j++) {
        const angle = (j * Math.PI) / 6;
        d(x + 8 * Math.cos(angle), y - 37 + 8 * Math.sin(angle), p.walnut);
      }
      l(x, y - 37, x - 5, y - 42, p.ink);
      l(x, y - 37, x + 4, y - 39, p.ink);
      gem(x, y - 37, 1, u[2]);
      for (let dx of [-13, 13]) windowLight(b, x + dx, y - 3, t, 17);
      braid(b, x - 21, y - 24, 43, u, t);
      break;
    case 10: {
      for (let dx of [-19, 18]) post(b, x + dx, y, 48, t);
      planks(b, x - 23, y - 51, 47, 9, wood);
      for (let j = 0; j < 4; j++) l(x - 22 + j * 11, y - 50, x - 12 + j * 11, y - 44, p.ink);
      const craneX = x - 6 + Math.abs(4 - i) * 3;
      for (let dx of [-6, 6]) r(craneX + dx, y - 44, 1, 28, p.ink);
      panels(b, craneX - 10, y - 24, 21, 16, t);
      for (let dx of [-1, 1]) l(craneX - 8, y - 16 - dx * 5, craneX + 8, y - 16 + dx * 5, p.gilt);
      break;
    }
    case 11:
      oval(x, y - 29, 22, 22, p.ink);
      oval(x, y - 29, 21, 21, u[3]);
      oval(x, y - 29, 19, 19, p.deep);
      oval(x, y - 29, 16, 16, t[3]);
      for (let j = -12; j <= 12; j += 6) {
        l(x + j, y - 13, x + j / 2, y - 44, p.mist);
        d(x + j, y - 26, p.frost);
      }
      orchard(b, x, y - 11, threads.olive);
      planks(b, x - 21, y - 11, 43, 11, u);
      for (let j = 0; j < 5; j++) r(x - 17 + j * 8, y - 7, 4, 2, i % 5 === j ? p.gilt : p.sky);
      break;
  }
  if (k) {
    for (let side of [-1, 1]) {
      const xx = x + side * 20;
      r(xx, y - 30, 1, 18, p.walnut);
      gem(xx, y - 29, 2, p.gilt);
      r(xx - (side > 0 ? 5 : 0), y - 27, 6, 10, k[1]);
      r(xx - (side > 0 ? 4 : -1), y - 26, 4, 8, k[3]);
      d(xx, y - 19, p.ivory);
    }
  }
}
export function person(ctx, art, row, x, y, dir = 'down', step = 0) {
  if (!art.cast) {
    ctx.fillStyle = p.ink;
    ctx.fillRect(x - 5, y - 20, 10, 20);
    ctx.fillStyle = p.ivory;
    ctx.fillRect(x - 6, y - 22, 12, 7);
    return;
  }
  const f = frameRect(row, dir, step);
  ctx.drawImage(art.cast, f.x, f.y, 16, 24, x - 8, y - 24, 16, 24);
}

// A standing desk shares the landmark with the district, even at the
// narrow 3-square field station. The painted valance records its address.
export function fieldStation(ctx, art, world, x, y) {
  const { id, c, name } = world;
  const w = workbench({ id: 'outdoor-' + name }, 'coast');
  const [t, accent] = colours(c);
  const group = Math.floor((id % 25) / 5);
  const u = [accent, threads.lagoon, threads.brick, threads.plum, wood][group];
  w.layer(name, 0, 0, 48, 72, 0, (b) => {
    landmark(b, c, 24, 70, t, u, 2);
    const { r } = b;
    r(0, 58, 48, 2, p.ink);
    r(0, 58, 48, 1, p.straw);
    for (let n = 0; n < 5; n++) {
      const k = n === group ? u : t;
      r(2 + n * 9, 59, 8, 6, k[1]);
      r(3 + n * 9, 59, 6, 5, k[3]);
      r(4 + n * 9, 60, 4, 2, k[4]);
    }
  });
  ctx.drawImage(w.extras[0].canvas, x - 24, y - 70);
  person(ctx, art, 46 + c, x - 5, y - 3);
  w.layer('Parcel bench', 0, 0, 44, 17, 1, (b) => {
    planks(b, 1, 8, 42, 9, wood);
    braid(b, 2, 10, 40, u, t);
    letter(b, 7, 3, t);
    for (let i = 0; i <= id % 5; i++) {
      b.r(22 + i * 4, 6 - (i % 2) * 2, 3, 4, t[1]);
      b.r(22 + i * 4, 5 - (i % 2) * 2, 2, 4, i % 2 ? u[3] : p.straw);
    }
  });
  ctx.drawImage(w.extras[1].canvas, x - 22, y - 17);
}

function crate(b, x, y, t, u) {
  const { r, l } = b;
  planks(b, x, y, 14, 13, t);
  l(x + 2, y + 1, x + 11, y + 11, p.straw);
  l(x + 2, y + 11, x + 11, y + 1, p.straw);
  r(x + 5, y + 3, 5, 5, u[1]);
  r(x + 6, y + 4, 3, 3, u[3]);
}
export function grandHall(b, c, i, choice, count) {
  const [t, u] = colours(c),
    x = 40,
    y = 78;
  const dark = [3, 7, 9, 10, 11].includes(c),
    wall = dark ? u : wood;
  const { r, l, d, gem } = b;
  for (let s of [-1, 1]) {
    const a = x + s * 29;
    if ([0, 2, 6, 11].includes(c)) orchard(b, a, y - 4, threads.olive, c === 0);
    if ([4, 8, 10, 1].includes(c)) {
      post(b, a, y, 53, t);
      l(a, y - 51, x, y - 31, p.walnut);
      l(a, y - 50, x, y - 30, p.straw);
      const fold = 1 + (i >> 2);
      r(a - 5, y - 47, 11, 16 + fold, u[0]);
      r(a - 4, y - 46, 9, 14 + fold, u[2]);
      r(a - 4, y - 46, 9, 2, p.gilt);
      gem(a, y - 38, 3, u[4]);
      gem(a, y - 38, 1, t[1]);
    }
    if ([3, 5, 7, 9].includes(c)) {
      const h = c === 9 ? 53 : c === 7 ? 38 : c === 3 ? 27 : 20;
      panels(b, a - 9, y - h, 19, h, wall);
      if (c === 9) cupola(b, a, y - h, 9, t, u);
      else rafters(b, a, y - h, 10, 11, t, u, c === 3);
      windowLight(b, a, y - 6, t);
    }
    if (c === 2) post(b, a, y, 39, u);
    if (c === 6 || c === 0 || c === 10) crate(b, a - 7, y - 13, wood, u);
    if (c === 5 || c === 7) post(b, a, y, 23, t);
  }
  landmark(b, c, x, y, t, u, i, choice ? (choice === 1 ? t : u) : null);
  if (choice) {
    const k = choice === 1 ? t : u;
    if (choice === 1) {
      for (let j of [-1, 1]) {
        const a = x + j * 27;
        r(a - 2, y - 29, 5, 23, k[0]);
        r(a - 1, y - 28, 3, 21, k[2]);
        r(a - 1, y - 28, 1, 21, k[4]);
        gem(a, y - 31, 6, k[0]);
        gem(a, y - 31, 5, k[2]);
        gem(a, y - 31, 3, p.straw);
        gem(a, y - 31, 1, p.frost);
      }
    } else
      for (let j of [-1, 1]) {
        const a = x + j * 29;
        fronds(b, a, y - 12, threads.olive);
        planks(b, a - 8, y - 12, 17, 11, wood);
        braid(b, a - 8, y - 10, 17, k, t);
      }
  }
  // The yard hangs the last five batches of receipts under the lintel.
  if (count >= 5) {
    flags(b, 6, 14, 68, 10, u, t);
    for (let j = 1; j <= Math.floor(count / 5); j++) {
      r(7 + j * 11, 21, 4, 8, p.ink);
      r(8 + j * 11, 21, 2, 7, p.gilt);
      d(8 + j * 11, 28, p.ivory);
    }
  }
}
export function booth(b, c, station, front) {
  const [t, u] = colours(c),
    x = 24,
    y = 64;
  const { r, d } = b;
  if (front) {
    if (station === 2) {
      for (let i of [0, 1]) {
        const a = 3 + i * 29;
        planks(b, a, 54, 14, 10, wood);
        fronds(b, a + 7, 57, t);
        for (let j = -1; j <= 1; j++) r(a + 6 + 3 * j, 51 + j * 2, 3, 3, j ? u[3] : p.straw);
      }
    } else {
      planks(b, 3, 54, 42, 10, wood);
      braid(b, 4, 57, 40, t, u);
      if (station === 3) {
        letter(b, 10, 48, u);
        letter(b, 15, 48, t);
        rolls(b, 33, 51, u);
      } else {
        if (c === 0 || c === 6 || c === 11)
          for (let j = 0; j < 6; j++) {
            r(9 + j * 5, 51 - (j % 2), 4, 4, j % 2 ? p.blush : p.leaf);
            d(10 + j * 5, 51 - (j % 2), p.ivory);
          }
        else if (c === 1 || c === 4 || c === 8) rolls(b, 12, 51, t);
        else crate(b, 28, 42, wood, u);
      }
    }
    return;
  }
  if (station === 3) {
    const wall = [2, 4, 9].includes(c) ? stone : [7, 11].includes(c) ? t : wood;
    panels(b, 3, 30, 42, 34, wall);
    for (let a of [12, 36]) windowLight(b, a, 51, u);
    if ([2, 7, 9].includes(c)) cupola(b, x, 30, 17, t, u);
    else if (c === 1 || c === 4 || c === 8) flysheet(b, 1, 14, 46, 13, 18, u, t, 2);
    else if (c === 10 || c === 11) panels(b, 1, 18, 46, 17, t, true);
    else rafters(b, x, 30, 23, c === 3 ? 22 : 13, u, t, c === 3);
  }
  if (station === 2) {
    if ([3, 8, 9, 10, 11].includes(c)) {
      panels(b, 3, 26, 42, 35, threads.lagoon, true);
      rafters(b, x, 25, 23, 13, u, t, c === 3);
    } else {
      orchard(b, 11, 53, threads.olive, c === 0);
      orchard(b, 36, 55, threads.pine, c === 6);
      for (let dx of [-19, 19]) post(b, x + dx, y, 38, wood);
      flags(b, 5, 26, 38, 5, t, u);
    }
    planks(b, 2, 49, 44, 14, wood);
  }
  if (station === 1) {
    if ([3, 7, 10].includes(c)) {
      panels(b, 3, 29, 42, 35, wood);
      rafters(b, x, 29, 23, 15, t, u, c === 3);
      windowLight(b, x, 46, u);
    } else canopy(b, x, y, t, u, c % 3);
    if (c % 2) crate(b, 28, 45, wood, u);
    else crate(b, 4, 42, wood, u);
  }
}
export function border(b, c, i) {
  const { r, l, gem } = b;
  if (c === 0 || c === 1 || c === 6) {
    if (c === 6 && i % 3 !== 0) {
      for (let n = 0; n < 9; n++) {
        const y = 28 + b.rand(12);
        l(9 + n * 2, 47, 10 + n * 2, y, p.grass);
        r(9 + n * 2, y, 3, 7, p.oak);
        r(9 + n * 2, y, 2, 5, p.gilt);
      }
    } else {
      orchard(b, 16, 46, c === 1 ? threads.pine : threads.olive, c === 0);
      if (c === 1) fronds(b, 15, 41, threads.olive);
    }
  } else if (c === 3) {
    r(14, 32, 4, 15, p.walnut);
    for (let j = 2; j >= 0; j--)
      for (let n = 0; n < 11; n++) {
        const w = Math.round(n * (0.52 + j * 0.16));
        const y = 16 + j * 8 + n;
        r(16 - w, y, 2 * w + 1, 1, n > 8 ? threads.pine[1] : n > 5 ? threads.pine[2] : p.frost);
      }
  } else if ([8, 9, 10, 11].includes(c)) {
    const t = colours(c)[0],
      h = 17 + (i % 5) * 3;
    panels(b, 7, 47 - h, 18, h, t, c === 11);
    if (c === 8 || c === 9) cupola(b, 16, 47 - h, 8, t);
    if (c === 10 || c === 11) r(10, 46 - h, 10, 2, p.straw);
    if (i % 2 === 0) windowLight(b, 16, 44, t, 11);
  } else if (c === 4 && i % 2 === 0) {
    post(b, 16, 47, 24, wood);
    r(10, 25, 12, 5, p.ink);
    r(11, 26, 10, 3, p.straw);
    for (let n = 0; n < 3; n++) r(12, 33 + n * 3, 9, 2, p.straw);
  } else if (c === 4) {
    crate(b, 9, 34, wood, threads.azure);
  } else if (c === 2) {
    r(14, 24, 4, 23, p.walnut);
    r(14, 24, 2, 22, p.oak);
    for (let j = 0; j < 5; j++) r(14, 25 + j * 4, 3, 1, p.cedar);
    for (let j of [-1, 1])
      for (let k = 0; k < 3; k++) {
        for (let n = 0; n <= 13; n++) {
          const yy = 23 + k * 3 - Math.round(Math.sin(n / 4) * 7) + Math.round((n * n) / 35);
          r(15 + j * n, yy, 2, 4, p.grass);
          r(15 + j * n, yy, 2, 2, p.leaf);
          if (n % 2 === 0) r(15 + j * n, yy, 2, 1, p.lemon);
        }
      }
  } else {
    const t = c === 7 ? threads.plum : wood;
    for (let a = 0; a < 2; a++) {
      const xx = 13 + a * 7;
      const h = 12 + b.rand(17);
      for (let n = 0; n < h; n++) {
        const w = 1 + Math.floor((6 * n) / h);
        r(xx - w, 46 - h + n, 2 * w, 1, t[0]);
        r(xx - w + 1, 46 - h + n, w - 1, 1, t[3]);
        r(xx, 46 - h + n, w - 1, 1, t[1]);
      }
      gem(xx, 47 - h, 1, t[4]);
    }
  }
}

// The 25 addresses in each district use five outpost designs. Roof colours
// and the woven threshold identify the route within that neighbourhood.
export function fieldHouse(ctx, art, world, x, y) {
  const { c, id } = world;
  const w = workbench({ id: world.name }, 'oasis');
  const [t, u] = colours(c);
  const accent = [u, threads.plum, threads.olive, threads.azure, threads.brick][id % 5];
  const quarter = Math.floor((id % 25) / 5);
  w.layer('Post house', 0, 0, 48, 76, 0, (b) => {
    const { r, d } = b;
    if (quarter === 0) {
      panels(b, 3, 42, 42, 34, [7, 9, 10, 11].includes(c) ? t : wood);
      if (c === 2 || c === 11 || c === 7) cupola(b, 24, 41, 20, u, t);
      else rafters(b, 24, 40, 23, 21, t, u, c === 3);
      for (let j of [11, 37]) windowLight(b, j, 64, accent);
    } else if (quarter === 1) {
      for (let j of [4, 32]) {
        panels(b, j, 28, 12, 48, stone);
        cupola(b, j + 6, 26, 8, t, accent);
        windowLight(b, j + 6, 49, t, 15);
      }
      braid(b, 3, 46, 42, u, t);
      flags(b, 9, 26, 30, 5, t, u);
    } else if (quarter === 2) {
      arch(b, 24, 75, accent, t);
      cupola(b, 24, 32, 14, t, accent);
      for (let j of [6, 42]) post(b, j, 75, 29, u);
    } else if (quarter === 3) {
      panels(b, 3, 20, 42, 56, wood);
      panels(b, 5, 22, 38, 21, t, true);
      braid(b, 1, 41, 46, u, t);
      windowLight(b, 11, 63, accent);
    } else {
      for (let j of [4, 44]) post(b, j, 75, 54, t);
      flags(b, 4, 22, 40, 5, u, t);
      panels(b, 9, 48, 30, 28, stone);
      flysheet(b, 1, 32, 46, 12, 22, u, t, 1);
      crate(b, 2, 63, wood, u);
    }
    planks(b, 17, 53, 15, 23, wood);
    r(17, 51, 15, 3, accent[1]);
    r(18, 51, 13, 1, p.gilt);
    d(27, 64, p.gilt);
    for (let j = 0; j < 5; j++) r(17 + j * 3, 71, 2, 3, j === id % 5 ? p.ivory : accent[2]);
  });
  ctx.drawImage(w.extras[0].canvas, x - 24, y - 76);
  person(ctx, art, 25 + c, x + 15, y);
}
export function streetscape(scene) {
  const {
    board: { world, art, inn, pins },
    land,
    layers,
  } = scene;
  const { id, c } = world;
  const w = workbench({ id: 'paths-' + world.name }, 'oasis');
  const [t, u] = colours(c);
  const surface = land.getContext('2d');
  w.layer('Field steps', 0, 0, 74, 20, 0, (b) => {
    const { r, gem, d } = b;
    for (let j = 0; j < 5; j++) {
      const x = j * 14 + 2,
        pattern = id % 5,
        k = pattern === j ? u : t;
      r(x, 1, 14, 16, k[0], 0.67);
      r(x + 1, 2, 13, 14, k[2]);
      r(x + 1, 2, 12, 1, k[4]);
      r(x + 1, 15, 13, 1, k[1]);
      gem(x + 7, 9, 5, k[1]);
      gem(x + 7, 9, 4, j === pattern ? p.gilt : k[3]);
      gem(x + 7, 9, 2, j === pattern ? u[2] : t[2]);
      d(x + 7, 9, p.ivory);
    }
  });
  const mat = w.extras[0].canvas;
  surface.drawImage(mat, inn.x * 16 - 29, inn.y * 16 - 2);
  for (const pin of [pins[0], pins[2], pins[3]])
    surface.drawImage(mat, 16, 0, 42, 18, pin.x * 16 - 13, pin.y * 16 - 2, 42, 18);
  const extras = [];
  for (let j = 0; j < 5; j++) {
    w.layer('Garden edge', 0, 0, 32, 48, 0, (b) => verge(b, world, j, border));
    extras.push(w.extras.at(-1).canvas);
  }
  for (const a of art) {
    if (replaceCrown(world, a)) {
      const g = layers[a.y].getContext('2d');
      g.drawImage(extras[(id + a.x + a.y) % 5], a.x * 16 - 8, 16 * a.y - 32);
    }
  }
  return scene;
}
