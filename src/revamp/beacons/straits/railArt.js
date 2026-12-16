import { paint as p, threads as t } from '../../art/craft/pixel.js';
import { xy } from './coast.js';
import { crossing } from './crossings.js';
import { panel, sea, cliffs, meadow, water, pine } from './harbour.js';

// The rail and its two violet boarding pads sit above the bank, but below
// the crew. Only the small cabin needs repainting during a crossing.
const stock = new Map();
function image(key, w, h, draw) {
  if (!stock.has(key)) stock.set(key, panel(key, w, h, draw));
  return stock.get(key);
}

function bed(b, up, span, region) {
  const { r, d } = b;
  const strip = (u, v, w, h, c) => (up ? r(v, u, h, w, c) : r(u, v, w, h, c));
  const dot = (u, v, c) => (up ? d(v, u, c) : d(u, v, c));
  const width = span + 16;
  if (region === 0) {
    strip(5, 2, width - 10, 14, p.ink);
    strip(6, 3, width - 12, 12, p.walnut);
    for (let i = 9; i < width - 8; i += 5) {
      strip(i, 3, 4, 11, p.cedar);
      strip(i, 3, 1, 10, p.oak);
    }
    for (const j of [4, 11]) {
      strip(6, j, width - 12, 2, p.ink);
      strip(6, j, width - 12, 1, p.ivory);
      for (let i = 9; i < width - 8; i += 5) dot(i, j, p.cedar);
    }
  } else if (region === 1) {
    strip(0, 0, width, 16, sea[0]);
    strip(0, 2, width, 12, sea[3]);
    strip(0, 4, width, 8, sea[2]);
    for (const j of [0, 14]) {
      strip(2, j, width - 4, 1, p.oak);
      for (let i = 5; i < width - 3; i += 6) {
        strip(i, j, 3, 2, p.walnut);
        dot(i, j, p.gilt);
        strip(i, j === 0 ? 3 : 12, 4, 1, sea[5]);
      }
    }
  } else {
    strip(7, 4, width - 14, 2, p.shade);
    strip(7, 11, width - 14, 2, p.shade);
    for (let i = 8; i < width - 6; i += 4) {
      strip(i, 4, 3, 1, p.ivory);
      strip(i, 11, 3, 1, p.straw);
    }
  }
  for (const n of [8, span + 8]) {
    const x = up ? 8 : n,
      y = up ? n : 8,
      T = t.plum;
    b.oval(x, y, 7, 7, p.ink);
    b.oval(x, y, 6, 6, p.ivory);
    b.oval(x, y, 5, 5, T[1]);
    b.gem(x, y, 4, T[3]);
    b.gem(x, y, 2, p.ivory);
    d(x, y, p.gilt);
    if (region === 2) {
      r(x - 7, y - 6, 2, 7, p.ink);
      r(x + 6, y - 6, 2, 7, p.ink);
      r(x - 7, y - 7, 15, 2, p.ink);
      r(x - 7, y - 7, 14, 1, p.gilt);
    }
  }
}
// Dress both sides of this particular cut. Replacing the crops on this
// bank keeps a lock from bisecting a tree or a track from clipping an awning.
function embankment(b, line, region) {
  const { r, d, oval, l, rand } = b,
    w = line.bank.w * 16,
    h = line.bank.h * 16;
  const [sx, sy] = xy(line.pads[0]),
    x = (sx - line.bank.x) * 16 + 8,
    y = (sy - line.bank.y) * 16 + 8;
  const near = (u, v) => (line.up ? Math.abs(u - x) < 15 : Math.abs(v - y) < 15);
  if (region === 0) {
    r(0, 0, w, h, p.walnut);
    r(1, 1, w - 2, h - 3, p.cedar);
    r(2, 2, w - 4, h - 6, p.straw);
    water(b, 4, 4, w - 8, h - 10, 3);
    r(4, 4, w - 8, 2, sea[1]);
    for (let i = 8; i < w - 4; i += 11)
      for (let j = 9; j < h - 7; j += 10) {
        if (near(i, j)) continue;
        oval(i, j, 4, 2, meadow[0]);
        oval(i, j - 1, 3, 2, meadow[3]);
        if (rand(2)) r(i + 1, j - 3, 2, 2, p.ivory);
      }
    for (let i = 1; i < w - 4; i += 9) r(i, h - 4, 2, 3, p.timber);
  } else if (region === 1) {
    r(0, 0, w, h, sea[0]);
    r(1, 1, w - 2, h - 2, p.timber);
    r(2, 2, w - 4, h - 6, p.straw);
    for (let j = 4; j < h - 6; j += 6) {
      r(1, j, w - 2, 3, p.cedar);
      r(1, j + 3, w - 2, 1, p.walnut);
      for (let i = 3; i < w - 6; i += 14) {
        d(i, j, p.ink);
        r(i + 1, j, 4, 1, p.oak);
      }
    }
    for (let i = 6; i < w - 4; i += 10)
      for (let j = 6; j < h - 4; j += 10) {
        if (near(i, j)) continue;
        oval(i, j, 5, 4, p.ink);
        oval(i, j - 1, 4, 3, p.walnut);
        oval(i, j - 2, 3, 2, p.oak);
        r(i - 2, j - 3, 4, 1, p.ivory);
      }
  } else {
    r(0, 0, w, h, cliffs[0]);
    r(1, 1, w - 2, h - 2, cliffs[1]);
    r(1, 1, w - 2, h - 10, cliffs[4]);
    r(2, 2, w - 4, h - 14, meadow[2]);
    r(3, 2, w - 7, h - 17, meadow[3]);
    for (let i = 2; i < w - 2; i += 5) r(i, h - 11, 3, rand(8) + 2, cliffs[2]);
    for (let i = 7; i < w - 3; i += 12)
      for (let j = 14; j < h - 4; j += 16) {
        if (near(i, j)) continue;
        pine(b, i, j, 12 + rand(4));
      }
    if (!line.up)
      for (let i of [4, w - 5]) {
        r(i - 2, y - 15, 5, 26, p.shade);
        r(i - 1, y - 14, 3, 24, p.cedar);
        r(i - 1, y - 14, 1, 23, p.gilt);
        r(i - 4, y - 14, 9, 4, p.shade);
        r(i - 3, y - 13, 7, 2, p.straw);
        l(i, y - 10, i - 4, y + 6, p.walnut);
        l(i, y - 10, i + 4, y + 6, p.walnut);
      }
  }
}
function gondola({ r, d, oval, l }, region) {
  const T = t.plum;
  if (region === 1) {
    oval(13, 13, 12, 4, p.ink);
    oval(13, 12, 11, 3, p.oak);
    oval(13, 12, 9, 2, p.walnut);
    r(1, 11, 25, 1, p.gilt);
    r(4, 13, 19, 2, p.timber);
    r(6, 15, 15, 1, p.cedar);
    r(6, 17, 13, 1, sea[5]);
    r(18, 16, 4, 1, sea[4]);
    for (const x of [6, 19]) {
      r(x, 2, 2, 10, p.ink);
      r(x, 2, 1, 9, p.oak);
    }
    r(4, 1, 19, 4, p.ink);
    for (let i = 0; i < 6; i++) {
      r(5 + i * 3, 1, 3, 3, i % 2 ? p.ivory : T[3]);
      r(5 + i * 3, 4, 3, 1, i % 2 ? p.oak : T[1]);
    }
    r(10, 7, 6, 4, p.ink);
    r(11, 7, 4, 3, p.cedar);
    r(11, 7, 4, 1, p.straw);
    return;
  }
  if (region === 0)
    for (let x of [6, 14]) {
      oval(x, 14, 3, 3, p.ink);
      oval(x, 14, 2, 2, p.walnut);
      d(x, 14, p.straw);
    }
  if (region === 2) {
    r(8, 0, 5, 5, p.ink);
    r(9, 0, 3, 2, p.straw);
    l(5, 6, 8, 2, p.ink);
    l(15, 6, 12, 2, p.ink);
    oval(10, 12, 8, 6, p.shade);
    oval(10, 12, 7, 5, p.cedar);
    r(3, 11, 14, 3, p.straw);
    r(2, 6, 17, 7, p.shade);
    r(3, 7, 15, 4, t.indigo[2]);
    for (let i = 0; i < 3; i++) r(4 + i * 5, 7, 3, 4, p.mist);
    r(3, 5, 15, 2, p.straw);
    r(4, 5, 13, 1, p.ivory);
    r(8, 13, 5, 3, T[1]);
    d(10, 14, p.gilt);
    return;
  }
  const y = region === 2 ? 5 : 2;
  r(3, y + 2, 15, 11, p.shade);
  r(4, y + 3, 13, 9, T[2]);
  r(4, y + 10, 13, 2, T[1]);
  for (let i of [5, 11]) {
    r(i, y + 3, 5, 6, p.ink);
    r(i + 1, y + 4, 3, 4, p.mist);
    r(i + 1, y + 4, 2, 2, p.frost);
    d(i + 3, y + 7, p.sky);
  }
  r(4, y + 10, 13, 1, p.gilt);
  r(2, y, 17, 4, p.ink);
  r(3, y, 15, 3, T[2]);
  r(3, y, 15, 1, T[3]);
  r(5, y + 1, 3, 2, T[4]);
  r(13, y + 1, 3, 2, T[4]);
}
export function drawRail(ctx, g, tween = 1) {
  const line = crossing(g.district),
    region = Math.floor(g.district / 6);
  const [x, y] = xy(line.pads[0]),
    size = line.length * 16;
  const bank = line.bank;
  const floor = image('station' + g.district, bank.w * 16, bank.h * 16, (b) =>
    embankment(b, line, region)
  );
  ctx.drawImage(floor, bank.x * 16, bank.y * 16);
  const bg = image(
    'rail' + region + line.up + size,
    line.up ? 16 : size + 16,
    line.up ? size + 16 : 16,
    (b) => bed(b, line.up, size, region)
  );
  ctx.drawImage(bg, x * 16, y * 16);
  const car = image('cabin' + region, region === 1 ? 27 : 21, 19, (b) => gondola(b, region));
  const from = g.rideFrom ?? 0.5,
    at = g.rideTo ?? 0.5;
  const shift = Math.round((from + (at - from) * tween) * size);
  ctx.drawImage(
    car,
    x * 16 - (region === 1 ? 5 : 2) + (line.up ? 0 : shift),
    y * 16 - 5 + (line.up ? shift : 0)
  );
}
