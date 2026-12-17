import { brush, paint as p, threads } from '../../art/craft/pixel.js';
import { post, ochre, flags } from '../../art/craft/canvaswork.js';
import { xOf, yOf, neighbour } from './lanes.js';

export const size = [400, 240],
  pitch = 24;
export const spot = (n) => [32 + xOf(n) * pitch, 48 + yOf(n) * pitch];
export const postCloth = [threads.brick, threads.lagoon, threads.plum];
const hills = [
  [
    '#353061',
    '#554481',
    '#97638d',
    '#cc7687',
    '#ffac73',
    '#ffda86',
    '#fff9c4',
    '#aa6886',
    '#784d76',
    '#544470',
    '#332f54',
  ],
  [
    '#2d365e',
    '#4d4c87',
    '#6c7ca1',
    '#88b5c3',
    '#efdbac',
    '#fff4c7',
    '#ffffe3',
    '#728fba',
    '#5c739d',
    '#4d5685',
    '#303467',
  ],
  [
    '#312952',
    '#694777',
    '#b4607a',
    '#ed8469',
    '#ffb676',
    '#ffe796',
    '#fffae2',
    '#b55869',
    '#74395e',
    '#563460',
    '#342d50',
  ],
  [
    '#242347',
    '#45346b',
    '#4d5c85',
    '#61a4b6',
    '#8bc7b8',
    '#b8e7bf',
    '#ffffd7',
    '#648aae',
    '#474f85',
    '#323460',
    '#292346',
  ],
];
const bays = [
  ['#122745', '#16445e', '#116775', '#1c8b8a', '#39af98', '#86deaf', '#cff8c9'],
  ['#183260', '#154b84', '#1c679c', '#228fbd', '#34bdc0', '#90efcb', '#efffbf'],
  ['#22234b', '#263769', '#285076', '#2a7485', '#548e8b', '#9ad1ab', '#ffdd9a'],
  ['#1e2247', '#293465', '#2e4f7a', '#336893', '#4c8db4', '#84c9cf', '#f6eece'],
];
const soils = [
  ['#6a3a3b', '#ac5b40', '#cd7641', '#df8e4d', '#eea659', '#f7bc64', '#ffdc8b'],
  ['#613e43', '#b66e4c', '#c78548', '#d39850', '#dfac5b', '#ecc36d', '#ffe99d'],
  ['#643439', '#954739', '#b85d3a', '#cd7641', '#de8850', '#ec9d58', '#ffca71'],
  ['#55344b', '#865263', '#a46d67', '#b5826b', '#cc9b7d', '#dcb48e', '#ffdfa5'],
];
const trees = [
  ['#1d3433', '#305332', '#4b813d', '#81a943', '#dbda66'],
  ['#183133', '#1e5340', '#367752', '#60a63f', '#b6d650'],
  ['#44263d', '#78313a', '#b25027', '#ec892b', '#ffcb54'],
  ['#252943', '#234652', '#347064', '#6b9c7a', '#f3f1ce'],
];
const stone = ['#302242', '#633758', '#91485a', '#bb6657', '#e59766', '#ffd793'];
const sails = [
  threads.lagoon,
  threads.mulberry,
  threads.indigo,
  threads.olive,
  threads.plum,
  threads.brick,
];
export const trim = (b) => sails[b.col];
const notch = (w, x, y, c) => {
  w.r(x - 1, y, 3, 1, c);
  w.r(x, y - 1, 1, 3, c);
};
function peaks(w, b, tick) {
  const { r, d, l, oval, rand } = w;
  const sky = hills[b.season],
    sunX = 76 + 48 * b.col,
    sunY = 46 + (b.col % 2) * 10;
  // Six distinct lights. The far peaks fade in the high haze.
  r(0, 0, 400, 240, sky[9]);
  for (let i = 0; i < 6; i++) {
    const y = [0, 12, 24, 38, 54, 68][i];
    r(0, y, 400, 150 - y, sky[i]);
    for (let j = 0; j < 26; j++)
      r(rand(400), y + rand(6) - 2, rand(38) + 2, 1, sky[Math.max(0, i - 1)], 0.35);
  }
  for (let j = 0; j < 54; j++) d(rand(400), rand(32), p.ivory, 0.34 + rand(6) / 12);
  for (let k = 0; k < 6; k++) notch(w, rand(400), rand(28), sky[6]);
  for (let j = 0; j < 4; j++)
    oval(sunX, sunY, 48 - 10 * j, 48 - 10 * j, sky[6], j === 3 ? 1 : 0.11);
  for (let k = 0; k < 16; k++)
    r(sunX - 34 + rand(70), sunY - 12 + rand(26), rand(19) + 4, 1, sky[6], 0.55);
  for (let layer = 0; layer < 4; layer++) {
    const base = 112 + layer * 34;
    for (let k = 0; k < 15; k++) {
      const x = k * 32 - 14 + rand(30),
        h = rand(29) + 24,
        shade = sky[7 + layer],
        light = layer ? sky[6 + layer] : sky[4];
      for (let j = 0; j < h; j += 2) {
        const split = Math.round(j * 0.48 + Math.sin(j * 0.23) * 2);
        const left = x - Math.floor(j * 0.85) + rand(3);
        r(left, base - h + j, x + j - left + 1, 3, shade);
        r(left, base - h + j, Math.max(1, split + rand(3)), 2, light, 0.65);
        if (j < h * 0.22) r(left, base - h + j, Math.max(1, j + rand(6)), 2, sky[6], 0.8);
      }
    }
    for (let j = 0; j < 10; j++) r(rand(400), base - rand(14), rand(40) + 14, 1, sky[6], 0.2);
    r(0, base, 400, 240 - base, sky[7 + layer]);
  }
  for (let i = 0; i < 13; i++) {
    const x = ((rand(520) + Math.floor(tick / 3)) % 520) - 74,
      y = 60 + rand(137);
    for (let k = 0; k < 6; k++) r(x + rand(25) - 8, y + rand(10), 14 + rand(22), 2, sky[6], 0.23);
  }
  for (let i = 0; i < 36; i++) {
    const x = i * 13 - 7,
      y = 216 + rand(11);
    oval(x, y, 16, 10, sky[4]);
    oval(x, y + 3, 17, 10, sky[6]);
    oval(x, y + 9, 16, 10, sky[5]);
    oval(x, y + 19, 21, 12, sky[7]);
  }
  for (let i = 0; i < 400; i += 80) {
    flags(w, i, 0, 80, 4, trim(b), threads.brick);
    l(i, 0, i, 10, p.walnut);
  }
}
function water(w, b, tick) {
  const { r, l, d, oval, rand } = w,
    t = bays[b.season];
  r(0, 0, 400, 240, t[1]);
  for (let k = 0; k < 5; k++) {
    const offset = (k + 1) * 15;
    r(0, offset, 400, 240 - 2 * offset, t[[0, 1, 2, 3, 2][k]]);
    for (let j = 0; j < 55; j++) {
      const x = rand(400),
        y = offset + rand(10) - 5;
      r(x, y, rand(27) + 4, 2, t[2], 0.45);
      r(x, 240 - y, rand(34) + 4, 1, t[3], 0.42);
    }
  }
  for (let j = 0; j < 135; j++) {
    const x = rand(400),
      y = 17 + rand(198);
    oval(x, y, 10 + rand(20), 1 + rand(6), t[rand(2) ? 3 : 1], 0.25);
  }
  for (let j = 0; j < 400; j++) {
    const x = rand(400),
      y = rand(240),
      k = (tick + rand(15)) % 24;
    r(x, y, rand(10) + 2, 1, t[2 + rand(3)], 0.6);
    if (k < 7) {
      r(x + 4, y + 1, 3, 1, t[5], 0.6);
      if (k === 3) d(x + 6, y, t[6]);
    }
  }
  const sun = 50 + (5 - b.col) * 59;
  for (let j = 0; j < 150; j++) {
    const x = sun + rand(36) + rand(34) - 35,
      y = rand(214);
    r(x + ((tick + j) % 8), y, rand(9) + 1, 1, t[6], 0.1 + ((tick + j) % 9) / 24);
  }
  for (let i = 0; i < 400; i += 8) {
    const top = 20 + (i % 80 === 0 ? 0 : 2);
    r(i, 0, 8, top + 7, t[0]);
    r(i, top, 8, 22 + rand(13), t[0], 0.22);
    r(i, 218, 8, 24, p.ink);
    r(i + 1, 219, 7, 21, p.timber);
    r(i + 2, 220, 4, 20, p.cedar);
    r(i + 1, 220, 6, 1, p.straw);
    d(i + 3, 223, p.walnut);
  }
  for (let i = 0; i < 400; i += 40) {
    const u = (i / 40 + b.col) % 3,
      wall = [p.oak, p.straw, p.cedar][u],
      tint = [threads.brick, trim(b), threads.indigo][u];
    r(i, 0, 40, 22, p.walnut);
    r(i + 1, 1, 38, 17, wall);
    r(i + 1, 11, 38, 3, p.timber, 0.5);
    for (const x of [i + 5, i + 22]) {
      r(x, 8, 12, 12, p.walnut);
      r(x + 1, 8, 10, 10, p.ink);
      for (const dx of [2, 7]) r(x + dx, 11, 3, 6, (i + dx) % 3 ? p.gilt : p.cedar);
      r(x, 15, 11, 1, p.timber);
    }
    r(i, 0, 40, 10, tint[0]);
    for (let x = 1; x < 39; x += 4) {
      r(i + x, 0, 4, 8, tint[x % 8 === 1 ? 2 : 3]);
      r(i + x, 7, 3, 2, tint[4]);
    }
    r(i, 20, 40, 6, p.ink);
    r(i, 21, 40, 3, p.cedar);
    r(i, 21, 40, 1, p.straw);
    r(i, 26, 40, 1, p.cedar);
    const xx = i + 20;
    r(xx - 2, 21, 5, 10, p.ink);
    r(xx - 1, 21, 3, 9, p.cedar);
    r(xx - 1, 21, 1, 8, p.straw);
    oval(xx, 18, 12, 12, p.oak, 0.13);
    oval(xx, 18, 8, 8, p.oak, 0.25);
    r(xx - 3, 14, 7, 8, p.walnut);
    r(xx - 2, 15, 5, 6, p.oak);
    r(xx - 1, 16, 3, 4, p.frost);
    for (let j = 0; j < 6; j++) r(xx - 2 + rand(4), 33 + rand(14), rand(4) + 1, 1, p.gilt, 0.55);
    post(w, i + 3, 209, 27);
    post(w, i + 37, 209, 27);
  }
  r(0, 224, 400, 4, p.walnut);
  r(0, 225, 400, 1, p.straw);
}
function orchard(w, b, tick) {
  const { r, d, rand, oval } = w,
    t = soils[b.season],
    g = trees[b.season];
  r(0, 0, 400, 240, t[4]);
  for (let j = 0; j < 330; j++) {
    const x = rand(400),
      y = rand(240);
    r(x, y, rand(15) + 1, rand(6) + 2, t[3 + rand(3)], 0.65);
    r(x - 1, y + rand(4), rand(7) + 1, 1, t[6], 0.4);
    if (j % 2) d(x + 4, y + 2, t[1], 0.55);
  }
  for (let y of [0, 206]) {
    r(0, y, 400, 34, g[1]);
    r(0, y + 2, 400, 30, g[2]);
    for (let i = 0; i < 400; i += 8) {
      oval(i, y + rand(10) + 17, 7, 9, g[3]);
      r(i + rand(7), y + 5, 1, 6, g[4]);
      r(i + rand(7), y + 3, 2, 2, p.gilt);
    }
    r(0, y + 9, 400, 10, p.walnut);
    r(0, y + 10, 400, 7, threads.lagoon[1]);
    r(0, y + 12, 400, 5, threads.lagoon[2]);
    for (let j = 0; j < 50; j++)
      r((rand(400) + tick) % 400, y + rand(4) + 12, rand(12) + 1, 1, threads.lagoon[4], 0.75);
    for (let x = 0; x < 400; x += 40) {
      const dy = y ? y + 24 : y + 2;
      r(x, dy, 40, 5, p.walnut);
      r(x, dy + 1, 40, 1, p.straw);
      r(x, dy + 2, 40, 2, p.cedar);
      post(w, x + 5, dy - 5, 15, ochre);
      for (let j = 0; j < 3; j++) {
        let u = x + 11 + j * 9,
          v = (y ? 224 : 27) - rand(4);
        oval(u, v, 5, 3, g[1]);
        oval(u, v - 2, 4, 4, g[2]);
        oval(u + 1, v - 4, 3, 2, g[3]);
        r(u - 2, v - 5, 2, 2, g[4]);
        d(u + 2, v - 3, b.col === 3 ? p.blush : p.ivory);
      }
    }
  }
}
export function background(ctx, b, tick = 0, tag = () => {}) {
  const w = brush(ctx, 5123 + 76 * b.col + 97 * b.stage);
  [peaks, water, orchard][b.stage](w, b, tick);
  tag(['High pass', 'Tidewater', 'Orchard terraces'][b.stage], 0, 0, 400, 240);
  // Studs are quiet, evenly spaced and exactly one move apart.
  for (let n = 0; n < b.mask.length; n++) {
    const [x, y] = spot(n);
    if (b.mask[n] === '.') {
      w.r(x - 1, y, 3, 1, p.ink, 0.45);
      w.r(x, y - 1, 1, 2, p.ivory, 0.75);
    } else if (b.mask[n] === '#') {
      island(w, b, n, x, y);
      tag(['Pine summit', 'Shingle reef', 'Irrigation cut'][b.stage], x - 12, y - 12, 24, 24);
    }
  }
  ctx.globalAlpha = 1;
}
function island(w, b, n, x, y) {
  const { r, d, l, oval, rand } = w,
    g = trees[b.season],
    t = bays[b.season];
  const joins = [0, 1, 2, 3].map((i) => b.mask[neighbour(n, i)] === '#');
  const [right, down, left, up] = joins;
  if (b.stage === 0) {
    const edge = y + (down ? 12 : 1),
      rise = y - (up ? 12 : 8);
    r(x - 12, y - 10, 24, 23, stone[0]);
    r(x - 11, y - 9, 22, 21, stone[1]);
    for (let i = 0; i < 5; i++) {
      const h = 3 + rand(7);
      r(x - 10 + i * 4, y + 1, 3, h, stone[2 + rand(2)]);
      d(x - 9 + i * 4, y + 2, stone[4]);
    }
    r(x - 12, rise - 1, 24, edge - rise + 3, stone[0]);
    r(x - 11, rise, 22, edge - rise + 1, stone[3]);
    r(x - 9, rise, 18, edge - rise + 1, g[1]);
    for (let j = 0; j < 23; j++) {
      const xx = x + rand(17) - 8,
        yy = rise + rand(edge - rise);
      r(xx, yy, 2, 1, g[2]);
      d(xx + 1, yy - 1, g[3]);
    }
    if (!down) {
      r(x - 11, edge, 22, 2, stone[4]);
      r(x - 10, edge, 20, 1, g[4]);
    }
    if (!up && (xOf(n) + b.col) % 3 === 0) {
      hut(w, x, y - 2, trim(b));
      return;
    }
    for (let i = 0; i < 3; i++) {
      const xx = x - 7 + i * 7,
        yy = y - 2 + (i === 1 ? -3 : 3) + rand(2);
      r(xx - 1, yy - 5, 3, 6, stone[0]);
      d(xx, yy, stone[5]);
      for (let j = 0; j < 3; j++) {
        for (let h = 0; h < 6; h++) {
          const wd = Math.floor((h * (3 + j)) / 5),
            row = yy - 16 + j * 4 + h;
          r(xx - wd, row, 2 * wd + 1, 1, g[0]);
          r(xx - wd + 1, row, wd, 1, g[2]);
          if (h === 4 || h === 2) r(xx - wd, row, wd + 1, 1, g[j === 0 ? 4 : 3]);
        }
      }
    }
  } else if (b.stage === 1) {
    oval(x, y + 3, 13, 10, t[0], 0.6);
    if (up || down) {
      r(x - 10, y - (up ? 12 : 2), 21, 4 + 10 * (Number(up) + Number(down)), t[5]);
      r(x - 8, y - (up ? 12 : 2), 17, 4 + 10 * (Number(up) + Number(down)), p.gilt);
    }
    if (left || right)
      r(x - (left ? 12 : 3), y - 8, 6 + 9 * (Number(left) + Number(right)), 17, t[5]);
    oval(x, y, 12, 10, t[6]);
    oval(x, y, 10, 9, p.oak);
    oval(x, y - 2, 10, 8, p.gilt);
    for (let j = 0; j < 6; j++) d(x + rand(14) - 7, y + rand(11) - 7, p.cedar);
    if (!up && (n + b.col) % 5 === 0) {
      tower(w, x, y + 5, trim(b), n % 2);
      return;
    }
    if ((n + b.col) % 3 === 0) {
      palm(w, x, y + 4);
      return;
    }
    for (let j = 0; j < 3; j++) {
      const xx = x - 6 + j * 6,
        yy = y + 4 - rand(6),
        h = 3 + rand(9);
      oval(xx, yy, 5, 3, p.timber);
      for (let k = 0; k < h; k++) {
        const q = Math.ceil(1 + (4 * k) / h);
        r(xx - q, yy - h + k, q * 2 + 1, 1, stone[0]);
        r(xx - q + 1, yy - h + k, q, 1, stone[3]);
        r(xx + 1, yy - h + k, q - 1, 1, stone[1]);
        if (k < h / 3) r(xx - q + 1, yy - h + k, q + 1, 1, stone[5]);
      }
    }
    for (let j = 0; j < 6; j++) {
      const xx = x - 8 + rand(14);
      l(xx, y + 5, xx - 2 + rand(5), y - rand(6), g[1]);
      d(xx, y + 4, g[3]);
    }
    if (!down) r(x - 7, y + 10, 13, 1, p.frost);
  } else {
    const begin = x - 12 + (left ? 0 : 1),
      length = 24 - Number(!left) - Number(!right);
    r(begin, y - 12, length, 24, p.walnut);
    r(begin + 1, y - 11, length - 2, 22, p.cedar);
    const canal = threads.lagoon;
    r(x - 9, y - (up ? 12 : 9), 18, 18 + 3 * (Number(up) + Number(down)), canal[0]);
    r(x - 8, y - (up ? 12 : 8), 16, 16 + 4 * (Number(up) + Number(down)), canal[2]);
    for (let i = 0; i < 8; i++)
      r(x - 7 + rand(9), y - 6 + rand(13), rand(5) + 2, 1, canal[3], 0.65);
    for (let i of [-10, 10])
      for (let j = 0; j < 4; j++) {
        const yy = y - 10 + j * 5;
        l(x + i, yy, x + i + 1, yy + 4, p.oak);
        d(x + i, yy, p.gilt);
      }
    for (let j = 0; j < 6; j++) {
      const xx = x - 6 + rand(5),
        yy = y + rand(18) - 9;
      r(xx, yy - 4, 1, 6, g[1]);
      l(xx - 3, yy - 3, xx, yy, g[3]);
      d(xx, yy - 4, p.straw);
    }
    if (!up) {
      r(x - 11, y - 11, 22, 2, p.oak);
      r(x - 9, y - 11, 18, 1, p.gilt);
      if ((b.col + xOf(n)) % 3 === 0) hut(w, x, y + 1, trim(b));
    }
  }
}
function hut(w, x, y, t) {
  const { r, d, l } = w;
  r(x - 9, y - 12, 19, 14, p.ink);
  r(x - 8, y - 10, 17, 10, p.oak);
  r(x - 6, y - 9, 13, 9, p.straw);
  r(x - 2, y - 6, 5, 7, p.walnut);
  r(x - 1, y - 5, 3, 6, p.ink);
  for (let k of [-6, 5]) {
    r(x + k, y - 7, 3, 4, p.walnut);
    r(x + k + 1, y - 6, 1, 2, p.ivory);
  }
  for (let j = 0; j < 8; j++) {
    const ww = 4 + Math.floor(j * 0.96);
    r(x - ww - 1, y - 16 + j, ww * 2 + 3, 1, t[0]);
    r(x - ww, y - 16 + j, ww * 2 + 1, 1, j % 3 ? t[2] : t[3]);
    r(x - ww, y - 16 + j, 2, 1, t[4]);
  }
  r(x - 11, y - 9, 23, 1, p.walnut);
  d(x + 1, y - 2, p.straw);
  l(x + 4, y - 18, x + 4, y - 15, p.timber);
  r(x + 4, y - 20, 4, 3, p.walnut);
  r(x + 4, y - 20, 4, 1, p.oak);
}
function tower(w, x, y, t, k) {
  const { r, oval, d } = w;
  oval(x, y, 9, 3, p.cedar);
  r(x - 6, y - 12, 13, 13, p.ink);
  r(x - 5, y - 11, 11, 11, p.oak);
  r(x - 4, y - 11, 7, 11, p.ivory);
  r(x - 5, y - 7, 11, 4, t[2]);
  r(x - 4, y - 7, 7, 4, t[3]);
  r(x - 8, y - 13, 17, 3, p.walnut);
  r(x - 7, y - 13, 15, 1, p.straw);
  r(x - 5, y - 20, 11, 7, p.ink);
  r(x - 4, y - 19, 9, 6, p.straw);
  r(x - 2, y - 19, 5, 6, p.ivory);
  for (let j of [-3, 3]) r(x + j, y - 19, 1, 6, p.timber);
  for (let i = 0; i < 4; i++) {
    r(x - i * 2 - 1, y - 23 + i, i * 4 + 3, 1, p.walnut);
    r(x - i * 2, y - 23 + i, i * 4 + 1, 1, t[3]);
  }
  d(x, y - 24, p.gilt);
}
function palm(w, x, y) {
  const { l, r, d, oval } = w,
    g = trees[1];
  oval(x + 1, y, 7, 2, p.cedar);
  for (let j = 0; j < 12; j++) {
    const xx = x + Math.floor(j * 0.26);
    r(xx - 1, y - j, 4, 1, p.walnut);
    r(xx - 1, y - j, 2, 1, j % 3 ? p.cedar : p.oak);
  }
  x += 2;
  y -= 11;
  for (const [dx, dy] of [
    [-10, -3],
    [8, -5],
    [2, -7],
    [-8, 2],
    [9, 1],
    [-4, -7],
  ]) {
    for (let j = 0; j < 9; j++) {
      const xx = x + Math.round((j * dx) / 8),
        yy = y + Math.round((j * dy) / 8) - Math.round(Math.sin((j * Math.PI) / 8) * 3);
      r(xx - 1, yy - 1, 3, 4, g[0]);
      r(xx - 1, yy - 1, 2, 3, g[2]);
      d(xx, yy - 1, g[3]);
    }
  }
  oval(x, y + 1, 2, 2, p.timber);
  r(x - 1, y, 2, 2, p.straw);
}
