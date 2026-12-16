import { paint as p, threads } from '../../art/craft/pixel.js';
import { braid, fronds, letter, rolls, thread } from '../../art/craft/details.js';
import { flags, flysheet, post } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { colours } from '../ports/buildings.js';
import { picture } from './pictures.js';

const wood = [p.ink, p.walnut, p.timber, p.oak, p.straw],
  ochre = [p.ink, p.timber, p.cedar, p.straw, p.ivory],
  ice = [p.ink, p.deep, p.sky, p.mist, p.frost];
const glazes = [threads.lagoon, threads.brick, threads.indigo, threads.olive, threads.mulberry];
const fabric = (c) =>
  [
    wood,
    wood,
    ochre,
    wood,
    ochre,
    ochre,
    wood,
    threads.plum,
    ice,
    threads.indigo,
    threads.lagoon,
    threads.indigo,
  ][c];
const glassy = (c) => [7, 8, 9, 10, 11].includes(c);
function wall({ r, d, rand }, x, y, w, h, t, glass = false) {
  r(x, y, w, h, t[0]);
  r(x + 1, y + 1, w - 2, h - 3, t[2]);
  r(x + 1, y + 1, w - 8, h - 5, t[3]);
  r(x + 2, y + 2, 2, h - 6, t[4], 0.65);
  r(x + 1, y + 1, w - 2, 1, t[4]);
  if (glass) {
    for (let a = 5; a < w - 6; a += 9) {
      r(x + a, y + 2, 1, h - 5, t[0], 0.47);
      r(x + a + 1, y + 3, 1, h - 6, t[4], 0.52);
      for (let j = 4; j < h - 4; j += 8) {
        d(x + a - 3, y + j, t[4]);
        d(x + a - 2, y + j - 1, t[4]);
      }
    }
  } else {
    for (let j = 1; j < h - 5; j += 6) {
      r(x + 1, y + j, w - 2, 1, t[4], 0.4);
      for (let k = j % 4 === 1 ? 3 : 7; k < w - 6; k += 11) {
        r(x + k, y + j + 1, 1, 4, t[1], 0.27);
        r(x + k + 1, y + j + 4, 3 + rand(3), 1, t[2], 0.27);
        d(x + k - 1, y + j + 3, t[4]);
      }
    }
  }
  r(x + 1, y + h - 4, w - 2, 3, t[1]);
  r(x + 1, y + h - 4, w - 2, 1, t[4]);
}
function gable(b, x, y, w, h, t, snow = false) {
  const { r, d } = b;
  const half = w >> 1;
  for (let i = -half; i <= half; i++) {
    const n = Math.round((h * Math.abs(i)) / half),
      top = y - h + n;
    r(x + i, top, 1, y - top + 4, t[0]);
    r(x + i, top + 1, 1, n >= h ? 1 : h - n + 1, i < 0 ? t[3] : t[2]);
    for (let j = top + 2; j < y; j++) {
      if ((y - j) % 5 === 0) d(x + i, j, t[1], 0.7);
      else if (((i + (y - j) / 5) | 0) % 6 === 0) d(x + i, j, t[1], 0.35);
    }
    r(x + i, top + 1, 1, snow ? 5 : 2, snow ? p.frost : t[4]);
    if (snow && i % 4 === 0) r(x + i, top + 5, 1, 3, p.mist);
  }
  r(x - half, y, w, 4, t[0]);
  r(x - half + 1, y + 1, w - 2, 1, snow ? p.mist : p.straw);
  for (let j = x - half + 4; j < x + half - 1; j += 6) r(j, y + 3, 2, 2, t[1]);
}
function lit({ r, d }, x, y, t, h = 14, w = 11) {
  const a = x - (w >> 1);
  r(a, y - h, w, h + 1, t[0]);
  r(a + 1, y - h + 1, w - 2, h - 2, t[1]);
  for (let i = 2; i < w - 2; i += 4) {
    r(a + i, y - h + 2, 3, h - 4, p.oak);
    r(a + i, y - h + 3, 2, h - 7, p.gilt);
    d(a + i, y - h + 4, p.ivory);
  }
  r(a + 1, y - Math.ceil(h * 0.52), w - 2, 1, t[0]);
  r(a - 1, y, w + 2, 2, t[0]);
  r(a, y, w, 1, t[4]);
}
function door(b, x, y, t) {
  const { r, d } = b;
  r(x - 10, y - 23, 21, 23, t[0]);
  r(x - 8, y - 21, 17, 21, p.shade);
  r(x - 6, y - 19, 13, 17, t[1]);
  for (let k = 0; k < 3; k++) {
    r(x - 5 + k * 4, y - 18, 3, 16, t[2]);
    r(x - 5 + k * 4, y - 18, 1, 14, t[3]);
  }
  r(x - 5, y - 15, 11, 1, t[0]);
  r(x - 5, y - 6, 11, 1, t[0]);
  r(x + 3, y - 10, 2, 2, p.gilt);
  d(x + 3, y - 10, p.ivory);
  r(x - 11, y - 23, 23, 3, p.ink);
  r(x - 10, y - 23, 21, 1, p.gilt);
  r(x - 10, y - 2, 21, 2, p.ink);
  r(x - 9, y - 2, 19, 1, p.oak);
}
function windowRow(b, centres, y, t) {
  for (const x of centres) lit(b, x, y, t);
}
function plant(b, x, y, t) {
  b.r(x - 7, y - 2, 15, 3, p.shade, 0.36);
  b.r(x - 6, y - 9, 12, 9, p.walnut);
  b.r(x - 5, y - 8, 10, 6, t[2]);
  b.r(x - 5, y - 7, 8, 2, t[4]);
  fronds(b, x, y - 8, threads.olive);
}
function cap(b, x, y, radius, t, u) {
  cupola(b, x, y, radius, t, u);
  b.r(x - radius, y + 4, radius * 2 + 1, 2, t[0], 0.45);
}
function wheel(b, x, y, radius, t, u, turn) {
  const { oval, l, r } = b;
  oval(x + 1, y + 2, radius, radius, p.shade, 0.4);
  for (let i = 0; i < 4; i++) oval(x, y, radius - i, radius - i, [p.ink, t[2], t[3], t[1]][i]);
  for (let i = 0; i < 12; i++) {
    const a = ((i + turn) * Math.PI) / 6,
      cs = Math.cos(a),
      sn = Math.sin(a);
    const xx = x + cs * (radius - 1),
      yy = y + sn * (radius - 1);
    l(x, y, xx, yy, t[0]);
    l(x + 1, y, xx + 1, yy, t[3]);
    r(xx - 2, yy - 1, 4, 3, u[1]);
    r(xx - 1, yy - 2, 3, 2, u[3]);
  }
  oval(x, y, 4, 4, p.ink);
  oval(x, y, 3, 3, u[3]);
  oval(x, y, 1, 1, p.gilt);
}
function arch(b, x, y, w, h, t) {
  const { r, oval } = b;
  oval(x, y - h + (w >> 1), w >> 1, w >> 1, t[0]);
  r(x - (w >> 1), y - h + (w >> 1), w, h - (w >> 1), t[0]);
  oval(x, y - h + (w >> 1), (w >> 1) - 2, (w >> 1) - 2, t[2]);
  r(x - (w >> 1) + 2, y - h + (w >> 1), w - 4, h - (w >> 1), t[2]);
  for (let a = -3; a <= 3; a += 3) r(x + a, y - h + 6, 1, h - 6, p.gilt);
  r(x - (w >> 1), y - 2, w, 2, t[1]);
}
function wind(b, x, y, t, u) {
  const { r, gem } = b;
  r(x - 1, y, 3, 25, p.ink);
  r(x, y, 1, 18, p.gilt);
  for (let j = 0; j < 17; j++) {
    const yy = y + Math.round(Math.sin(j * 0.34));
    r(x + j + 1, yy, 1, 10 - Math.floor(j / 4), t[0]);
    r(x + j + 1, yy + 1, 1, 8 - Math.floor(j / 4), j % 6 ? t[3] : u[3]);
  }
  gem(x, y - 1, 2, p.straw);
}
// Width 112, height 96. The address sits at the entrance under its glazed
// picture. The upper shop and roof have a different silhouette in each belt.
export function hall(b, world, choice, returned) {
  const { c, id } = world,
    [t, u] = colours(c),
    accent = glazes[Math.floor((id % 25) / 5)],
    f = fabric(c);
  const { r, oval, l, d, gem } = b;
  const variant = id % 5;
  if (c === 0) {
    // Apple store, two storeys and an open drying loft
    wall(b, 12, 33, 88, 60, ochre);
    wall(b, 26, 18, 60, 48, f);
    for (let x of [17, 35, 75, 93]) post(b, x, 43, 49, wood);
    gable(b, 56, 41, 105, 30, t);
    windowRow(b, [22, 35, 77, 90], 72, t);
    for (let x of [27, 84]) {
      gable(b, x, 45, 28, 14, u);
      lit(b, x, 52, t, 12);
      r(x - 13, 80, 26, 11, wood[1]);
      r(x - 12, 81, 23, 7, p.cedar);
      for (let j = -9; j <= 9; j += 5) {
        oval(x + j, 78 + (j % 2), 3, 3, j % 3 ? p.blush : p.leaf);
        d(x + j, 76 + (j % 2), p.gilt);
      }
      r(x - 13, 81, 26, 2, p.straw);
    }
    wind(b, 66, 4, t, u);
  } else if (c === 1) {
    // Rain-catch house, exposed supports and a woven gallery
    for (const x of [11, 24, 43, 69, 88, 101]) post(b, x, 29, 64, wood);
    wall(b, 13, 38, 86, 42, f);
    for (let i = 0; i < 3; i++)
      flysheet(b, 5 + i * 34, 15 + (i % 2 ? 0 : 7), 35, 23, 17, t, glazes[(i + variant) % 5], 1);
    windowRow(b, [19, 32, 80, 93], 65, t);
    for (let j = 7; j < 105; j += 5) r(j, 68, 2, 10, wood[1]);
    braid(b, 5, 73, 102, t, u);
    flags(b, 10, 46, 90, 6, u, accent);
    for (const x of [18, 91]) plant(b, x, 91, t);
  } else if (c === 2) {
    // Cool plaster court, paired wind towers
    wall(b, 14, 43, 84, 50, f);
    for (const x of [8, 80]) {
      wall(b, x, 21, 24, 69, f);
      for (let j = 0; j < 3; j++) r(x + 3 + 6 * j, 26, 4, 16, t[1]);
      r(x - 2, 18, 27, 4, p.walnut);
      r(x - 1, 19, 25, 1, p.straw);
      arch(b, x + 11, 69, 15, 22, t);
      for (let j = 0; j < 3; j++) r(x + j * 8 + 2, 14, 5, 5, p.straw);
      braid(b, x, 76, 24, u, t);
    }
    cap(b, 56, 42, 24, t, t);
    flysheet(b, 28, 45, 56, 13, 26, u, t, 1);
  } else if (c === 3) {
    // Stone flue and steep roof
    wall(b, 79, 14, 13, 43, ice);
    braid(b, 77, 13, 17, t, u);
    wall(b, 9, 46, 94, 48, f);
    gable(b, 56, 58, 106, 53, t, true);
    for (let x of [22, 90]) {
      gable(b, x, 61, 29, 23, u, true);
      lit(b, x, 78, t, 16, 15);
      plant(b, x, 93, t);
      r(x - 8, 83, 16, 3, p.frost);
    }
    for (let x = 6; x < 106; x += 6) r(x, 59, 2, 3 + b.rand(6), ice[3]);
  } else if (c === 4) {
    // Ferry hall between a signal light and a sail loft
    wall(b, 13, 48, 88, 45, f);
    wall(b, 10, 24, 22, 62, ice);
    for (let j = 0; j < 3; j++) r(11, 28 + j * 18, 20, 7, u[2]);
    lit(b, 21, 26, t, 15, 15);
    gable(b, 21, 14, 27, 9, u);
    r(82, 9, 3, 54, p.walnut);
    l(82, 11, 38, 45, p.walnut);
    for (let j = 0; j < 32; j++) {
      const wide = 1 + Math.round(j * 0.67);
      r(81 - wide, 13 + j, wide, 1, j % 8 ? p.ivory : p.straw);
      r(85, 15 + j, Math.max(1, wide - 4), 1, j % 7 ? t[3] : t[2]);
    }
    braid(b, 30, 44, 76, t, u);
    windowRow(b, [36, 78, 93], 73, t);
    for (let x of [24, 80, 94]) post(b, x, 73, 20, wood);
    flags(b, 27, 32, 50, 4, t, u);
  } else if (c === 5) {
    // Firing shed with brick kilns
    wall(b, 8, 49, 96, 44, f);
    for (let x of [23, 87]) {
      wall(b, x - 6, 16, 12, 38, wood);
      braid(b, x - 8, 15, 17, t, u);
      oval(x, 55, 20, 24, p.walnut);
      oval(x - 1, 54, 18, 22, p.cedar);
      for (let j = 0; j < 4; j++) r(x - 10 - j * 2, 37 + j * 6, 20 + j * 4, 1, p.walnut);
      arch(b, x, 78, 17, 23, t);
      r(x - 5, 69, 11, 7, p.oak);
      r(x - 3, 72, 7, 4, p.gilt);
    }
    gable(b, 55, 46, 47, 18, u);
    braid(b, 5, 82, 101, t, u);
  } else if (c === 6) {
    // Mill yard, flour loft and bucket wheel
    wall(b, 12, 36, 90, 56, ochre);
    wall(b, 36, 24, 61, 38, f);
    gable(b, 62, 36, 88, 29, t);
    windowRow(b, [45, 58, 71, 84], 51, t);
    wall(b, 9, 51, 39, 30, wood);
    gable(b, 28, 49, 45, 20, u);
    lit(b, 83, 71, t, 15, 16);
    r(73, 76, 23, 5, wood[1]);
    for (let x of [77, 87, 97]) plant(b, x, 91, t);
    wheel(b, 24, 71, 19, wood, t, 0);
  } else if (c === 7) {
    // The head of the underground lift
    wall(b, 15, 40, 82, 53, f);
    wall(b, 23, 24, 66, 28, u, true);
    for (let x of [8, 84]) {
      wall(b, x, 34, 20, 56, t, true);
      cap(b, x + 10, 34, 12, t, u);
      arch(b, x + 10, 80, 15, 35, t);
    }
    r(23, 22, 65, 3, p.gilt);
    wheel(b, 55, 22, 17, t, u, 0);
    braid(b, 21, 44, 70, t, accent);
    for (const x of [33, 77]) lit(b, x, 73, t, 22, 8);
  } else if (c === 8) {
    // Flight office hanging under a balloon envelope
    wall(b, 18, 54, 76, 37, f, true);
    for (let x of [16, 37, 75, 96]) post(b, x, 45, 46, wood);
    for (let i = -50; i <= 50; i++) {
      const a = Math.round(Math.sqrt(1 - (i / 50) ** 2) * 24),
        cloth = Math.floor((i + 50) / 12) % 2 ? accent : t;
      r(56 + i, 28 - a, 1, a * 2 + 1, cloth[0]);
      r(56 + i, 29 - a, 1, a * 2 - 1, cloth[i < 0 ? 3 : 2]);
      r(56 + i, 29 - a, 1, 3, cloth[4]);
      r(56 + i, 29 + Math.floor(a * 0.45), 1, Math.floor(a * 0.45), cloth[1], 0.5);
    }
    braid(b, 9, 59, 94, t, u);
    windowRow(b, [27, 85], 82, u);
    flags(b, 16, 41, 80, 10, t, u);
  } else if (c === 9) {
    // Late train concourse
    for (let x of [10, 63]) {
      wall(b, x, x === 10 ? 24 : 10, 38, 75, f, true);
      for (let j = 0; j < 3; j++) windowRow(b, [x + 10, x + 26], 37 + j * 16, u);
    }
    wall(b, 6, 52, 100, 41, f, true);
    r(4, 51, 104, 5, t[0]);
    r(4, 52, 104, 2, u[3]);
    for (let x of [16, 78]) {
      r(x - 4, 59, 24, 26, u[0]);
      for (let j = 0; j < 4; j++)
        r(x - 1, 63 + j * 5, 18 - (j % 2) * 5, 2, j === 1 ? p.gilt : u[3]);
    }
    for (let x of [17, 32, 79, 94]) r(x, 84, 4, 9, p.sky);
    cap(b, 56, 43, 20, t, accent);
  } else if (c === 10) {
    // Railway clock, gantry and square sheds
    wall(b, 10, 40, 92, 52, f, true);
    for (const x of [8, 94]) wall(b, x, 12, 10, 80, wood);
    r(6, 15, 100, 7, wood[1]);
    r(6, 16, 100, 1, p.gilt);
    for (let j = 0; j < 8; j++) {
      l(11 + 11 * j, 17, 22 + 11 * j, 22, p.oak);
      d(11 + 11 * j, 16, p.ivory);
    }
    oval(56, 24, 19, 19, p.ink);
    oval(56, 24, 17, 17, u[2]);
    oval(56, 24, 14, 14, p.ivory);
    for (let n = 0; n < 12; n++)
      gem(
        56 + Math.round(11 * Math.cos((n * Math.PI) / 6)),
        24 + Math.round(11 * Math.sin((n * Math.PI) / 6)),
        1,
        p.deep
      );
    l(56, 24, 52, 16, p.ink);
    l(56, 24, 64, 21, p.ink);
    gem(56, 24, 2, p.red);
    braid(b, 7, 49, 98, t, u);
    for (let x of [29, 83]) lit(b, x, 79, t, 18, 15);
  } else {
    // Two ribbed observation pods, one tilted ring
    wall(b, 15, 52, 82, 40, ice, true);
    for (let x of [22, 90]) {
      wall(b, x - 14, 47, 28, 36, t, true);
      cap(b, x, 47, 16, t, ice);
      lit(b, x, 71, u, 18, 19);
    }
    oval(56, 32, 26, 26, p.ink);
    oval(56, 32, 25, 25, t[3]);
    oval(54, 31, 23, 22, t[2]);
    oval(49, 25, 15, 15, t[3]);
    for (let j = -36; j <= 36; j++) {
      const a = Math.round(11 * Math.sqrt(1 - (j / 36) ** 2)),
        y = 32 - Math.round(j * 0.43);
      r(56 + j, y + a, 1, 5, p.ink);
      r(56 + j, y + a + 1, 1, 3, p.gilt);
      if (Math.abs(j) > 25) r(56 + j, y - a, 1, 2, p.oak);
    }
    braid(b, 11, 77, 90, t, u);
  }
  const doorway = variant === 0 ? t : accent;
  r(39, 41, 34, 54, p.shade, 0.35);
  wall(b, 40, 39, 32, 56, f, glassy(c));
  r(38, 38, 36, 4, p.ink);
  r(39, 39, 34, 1, p.gilt);
  picture(b, world, 44, 42, !choice);
  door(b, 56, 95, doorway);
  r(39, 68, 34, 2, p.straw);
  if (returned) {
    flags(b, 3, 36, 38, 6, u, accent);
    flags(b, 71, 36, 37, 6, accent, u);
  }
  if (choice === 1) {
    plant(b, 35, 94, t);
    plant(b, 77, 94, u);
  }
  if (choice === 2) {
    for (const x of [38, 74]) {
      r(x - 2, 68, 5, 11, p.ink);
      r(x - 1, 70, 3, 6, p.gilt);
      d(x, 71, p.frost);
    }
  }
}
export function studio(b, world, thing, open) {
  const { c, id } = world,
    { design: i } = thing;
  const [t, u] = colours(c),
    a = glazes[(i + Math.floor(id / 5)) % 5],
    f = fabric(c);
  const { r, d, oval } = b;
  wall(b, 6, 25, 68, 38, f, glassy(c));
  if (i === 0) {
    wall(b, 18, 15, 44, 22, f);
    gable(b, 40, 21, 62, 18, t, c === 3);
    braid(b, 7, 29, 66, a, t);
    lit(b, 17, 52, t);
    lit(b, 63, 52, t);
  } else if (i === 1) {
    for (const x of [16, 40, 64]) {
      wall(b, x - 10, 18, 20, 23, f, true);
      cap(b, x, 23, 12, t, a);
    }
    for (const x of [16, 64]) arch(b, x, 59, 15, 24, t);
  } else if (i === 2) {
    for (const x of [7, 29, 51, 73]) post(b, x, 21, 42, wood);
    flysheet(b, 2, 4, 76, 24, 32, a, t, 2);
    flags(b, 5, 32, 70, 4, t, u);
    for (const x of [13, 60]) {
      r(x - 4, 53, 16, 9, wood[1]);
      r(x - 5, 52, 18, 2, p.oak);
      rolls(b, x - 2, 51, t);
    }
  } else {
    wall(b, 14, 7, 52, 26, glassy(c) ? t : f, true);
    for (let x of [23, 40, 57]) lit(b, x, 26, u);
    r(8, 5, 64, 5, p.ink);
    r(9, 6, 62, 3, u[2]);
    braid(b, 5, 32, 70, t, a);
    for (const x of [17, 63]) {
      r(x - 9, 51, 18, 11, p.walnut);
      r(x - 10, 51, 20, 3, p.oak);
      letter(b, x - 6, 45, a);
      thread(b, x + 3, 43, t);
    }
  }
  door(b, 40, 63, t);
  // A small shutter in the roof colour identifies the open workshop.
  for (let x of [25, 55]) {
    r(x - 3, 40, 7, 10, wood[0]);
    r(x - 2, 42, 5, 6, open ? p.gilt : t[1]);
    if (open) {
      d(x - 1, 43, p.ivory);
      oval(x, 44, 6, 7, p.gilt, 0.12);
    }
  }
}
export function cottage(b, world, thing) {
  const { c } = world,
    [t, u] = colours(c),
    f = fabric(c),
    { design } = thing;
  if (design === 4) {
    for (let j = 0; j < 3; j++) {
      const y = 9 + j * 13;
      wall(b, 4, y, 39, 10, wood);
      for (let i = 0; i < 5; i++) {
        const x = 9 + 7 * i;
        b.r(x - 2, y + 1, 5, 4, j === 0 ? u[3] : j === 1 ? t[2] : p.gilt);
        b.d(x, y + 2, p.ivory);
        if (j === 0) fronds(b, x, y, threads.pine);
      }
    }
    for (let x of [5, 42]) post(b, x, 4, 42, wood);
    return;
  }
  if (design === 5) {
    for (let x of [5, 42]) post(b, x, 16, 31, wood);
    flysheet(b, 1, 4, 46, 14, 26, u, t, 2);
    wall(b, 9, 35, 31, 12, wood);
    rolls(b, 11, 34, u);
    letter(b, 24, 30, t);
    thread(b, 32, 27, t);
    return;
  }
  if (design === 6) {
    wall(b, 6, 17, 36, 30, t, true);
    gable(b, 24, 21, 44, 14, ice, c === 3);
    for (let x of [13, 24, 35]) {
      fronds(b, x, 42, threads.pine);
      b.r(x - 3, 40, 6, 4, p.cedar);
      b.r(x - 3, 40, 6, 1, p.gilt);
    }
    return;
  }
  wall(b, 4, 19, 40, 28, f, glassy(c));
  lit(b, 15, 39, t, 12);
  b.r(26, 29, 12, 18, t[0]);
  b.r(28, 31, 8, 15, t[2]);
  b.r(29, 32, 2, 13, t[3]);
  b.d(33, 40, p.gilt);
  if (c === 3 || design === 0) gable(b, 24, 23, 46, 19, t, c === 3);
  else if (design === 1) flysheet(b, 1, 7, 46, 12, 23, u, t, 1);
  else if (design === 2) cap(b, 24, 22, 16, t, u);
  else {
    wall(b, 6, 9, 36, 14, f, true);
    braid(b, 4, 22, 40, u, t);
    for (let x = 6; x < 43; x += 8) b.r(x, 5, 5, 5, f[3]);
  }
}
export function counter(b, world, thing, served, staffed) {
  const { r, d, l, gem } = b,
    { c } = world;
  const [t, u] = colours(c),
    texture = served ? glazes[(thing.design + 2) % 5] : t;
  for (let x of [4, 43]) post(b, x, 9, 22, wood);
  r(4, 6, 40, 4, wood[0]);
  r(4, 6, 40, 2, wood[3]);
  wall(b, 5, 21, 38, 11, wood);
  if (thing.design === 0) {
    r(4, 6, 40, 13, wood[1]);
    r(6, 8, 35, 10, wood[2]);
    for (let x of [8, 22, 36]) {
      r(x, 3, 5, 5, t[0]);
      r(x + 1, 3, 3, 3, t[3]);
    }
  } else if (thing.design === 1) {
    for (let x of [8, 12, 16, 29, 33, 37]) {
      r(x, 3, 4, 17, t[0]);
      r(x + 1, 4, 2, 16, t[3]);
      r(x + 1, 7, 2, 2, p.gilt);
    }
    r(4, 8, 40, 3, wood[0]);
    r(4, 8, 40, 1, p.straw);
  } else if (thing.design === 2) {
    r(6, 6, 35, 7, p.grass);
    for (let x = 8; x < 41; x += 3) {
      let span = b.rand(6);
      r(x, 2 + span, 4, 6, p.leaf);
      d(x + 1, 2 + span, p.lemon);
      d(x + 2, 3 + span, p.straw);
    }
  } else {
    r(4, 4, 40, 10, p.ink);
    for (let x = 4; x < 44; x += 4) {
      let h = 8 + ((x >> 2) % 3);
      r(x, 5, 4, h, x % 8 ? u[2] : texture[3]);
      r(x, 5 + h, 4, 1, p.gilt);
    }
  }
  if (c === 3) r(4, 3, 40, 2, p.frost);
  if (c === 10 || c === 11) {
    for (let x of [2, 43]) {
      r(x, 4, 4, 25, t[0]);
      r(x + 1, 8, 2, 8, t[4]);
      r(x + 1, 22, 2, 2, p.gilt);
    }
  }
  if (c === 4 || c === 8) r(3, 3, 42, 2, ice[3]);
  if (thing.design === 0) {
    for (let x of [12, 22, 32]) {
      l(x, 10, x + 3, 20, p.ink);
      l(x + 1, 10, x + 4, 20, p.oak);
      r(x - 2, 11, 6, 3, p.deep);
      r(x - 1, 11, 4, 1, p.ivory);
    }
  } else if (thing.design === 1) {
    rolls(b, 8, 21, u);
    letter(b, 22, 16, t);
    letter(b, 29, 16, u);
  } else if (thing.design === 2) {
    for (let x of [12, 22, 32]) {
      fronds(b, x, 19, threads.olive);
      r(x - 3, 17, 6, 4, p.cedar);
      r(x - 3, 17, 6, 1, p.gilt);
    }
  } else {
    for (let x of [9, 18, 27, 36]) {
      r(x, 9, 6, 10, x === 18 ? u[2] : texture[3]);
      r(x, 9, 1, 10, p.straw);
      d(x + 3, 13, p.gilt);
    }
  }
  if (served) {
    flags(b, 3, 2, 40, 2, u, texture);
    braid(b, 5, 24, 38, texture, u);
  } else if (staffed) {
    gem(23, 6, 5, p.walnut);
    gem(23, 6, 4, p.gilt);
    d(23, 6, p.ivory);
  }
}
