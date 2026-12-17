import { paint as p, threads, brush } from '../../art/craft/pixel.js';
import { post, flags } from '../../art/craft/canvaswork.js';
import { colours } from '../ports/buildings.js';
import { bar, barrel, fruit, lamp, panel, offset, timber, hammered, lime, steel } from './tools.js';
import { screen, center } from './plans.js';
import { memories } from '../quarters/memories.js';
import { neighbourhoods } from '../ports/people.js';
import { person } from '../ports/buildings.js';
import { thread, rolls, letter } from '../../art/craft/details.js';
import { studio } from '../quarters/houses.js';
import { picture } from '../quarters/pictures.js';
import { garden } from './verges.js';
import { pavilion } from './landmarks.js';

const leaves = [
  ['#24223a', '#274836', '#488146', '#90bc4d', '#e6d662'],
  ['#191d31', '#184442', '#23655a', '#52ae77', '#c3dc60'],
  ['#3b203a', '#732f3a', '#ab452e', '#e98335', '#ffe16a'],
  ['#2a2746', '#27415d', '#45778b', '#75a7a8', '#fcf5dc'],
];
const skies = [
  ['#385c8a', '#75bfcc', '#fff0b6', '#ffcd77', '#db8d60', '#654558'],
  ['#313875', '#57769f', '#94dca2', '#fcdb81', '#f18452', '#984557'],
  ['#533363', '#aa4e67', '#fa9160', '#ffd36b', '#ffe29a', '#ab6558'],
  ['#262449', '#333969', '#566ba1', '#79b9ba', '#edebb7', '#8f9cc2'],
];
const roads = [
  ['#592f39', '#88403a', '#b6633f', '#dd8d4f', '#edab6c', '#ffdc91'],
  ['#582d3e', '#8e4e3b', '#b55e42', '#d58759', '#dea366', '#f6cc7d'],
  ['#492c41', '#74344b', '#aa5140', '#cc7645', '#df8f51', '#ffc565'],
  ['#392945', '#574261', '#805365', '#a97971', '#bf9181', '#ffce95'],
];
const duskRoad = [
  ['#232341', '#33365a', '#58416d', '#776084', '#917399', '#cd9bb6'],
  ['#232342', '#38315b', '#4b4567', '#576476', '#7a8f8c', '#aec1a2'],
  ['#2b1e35', '#3c2440', '#562947', '#7b454e', '#af645b', '#e59b73'],
  ['#182142', '#282f57', '#374372', '#485489', '#657ab0', '#b9cded'],
];
const sea = threads.lagoon,
  metal = threads.indigo;
const atDusk = (board) => [5, 7, 9, 11].includes(board.world.c);
export const base = (board) => (atDusk(board) ? duskRoad[board.season] : roads[board.season]);
const freeze = (b) => b.world.c === 3 || ([0, 6, 8, 9].includes(b.world.c) && b.season === 3);
function bush(b, x, y, g, radius, s) {
  const { r, d, oval } = b;
  oval(x, y, radius, Math.floor(radius * 0.49), g[0]);
  for (let i = 0; i < 7; i++) {
    const a = 1 + (i % 4),
      dx = Math.round(Math.cos(i) * radius * 0.65),
      dy = Math.round(Math.sin(i) * radius * 0.32);
    oval(x + dx, y + dy - 2, a + 2, a + 1, g[0]);
    oval(x + dx, y + dy - 4, a + 1, a, g[2]);
    oval(x + dx, y + dy - 5, a, Math.max(1, a - 1), g[3]);
    r(x + dx - 2, y + dy - 6, 3, 1, g[4]);
    d(x + dx + 1, y + dy - 3, s === 0 ? p.blush : s === 1 ? p.ivory : g[4]);
  }
}
function cypress(b, x, y, s, n) {
  const { r, d, l, oval, rand } = b,
    g = leaves[s];
  oval(x, y, 16, 4, p.shade, 0.33);
  r(x - 3, y - 18, 7, 18, g[0]);
  r(x - 2, y - 18, 4, 17, p.timber);
  r(x - 2, y - 7, 2, 6, p.oak);
  if (n === 3 || n === 0 || s === 3) {
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 19; k++) {
        const w = Math.floor(k * (0.53 + j * 0.13)),
          v = y - 50 + j * 12 + k;
        r(x - w, v, 2 * w + 1, 3, g[0]);
        r(x - w + 1, v, 2 * w - 1, 1, g[1]);
        r(x - w + 1, v, w + 1, 1, g[2]);
        if (k % 3 !== 0) r(x - w, v, Math.ceil(w / 2) + 1, 1, g[3]);
        if (s === 3 && k > 10 && k < 15) r(x - w, v, 2 * w, 1, g[4]);
      }
    }
  } else {
    for (let k of [-1, 1]) {
      l(x, y - 9, x + k * 8, y - 25, p.ink);
      l(x + 1, y - 9, x + 1 + k * 8, y - 25, p.cedar);
    }
    for (let i = 0; i < 15; i++) {
      const v = i < 9 ? 0 : 1,
        xx = x + rand(v ? 14 : 28) - (v ? 7 : 14),
        yy = y - 17 - rand(12) - v * 12,
        h = 5 + rand(6);
      oval(xx, yy, h + 1, h, g[0]);
      oval(xx, yy - 1, h, h - 1, g[1]);
      oval(xx - 1, yy - 3, h - 1, h - 2, g[2]);
      oval(xx - 2, yy - 5, h - 2, h - 3, g[3]);
      r(xx - 3, yy - h - 2, 4, 2, g[4]);
      d(xx - 3, yy - h - 3, g[4]);
      if (s === 0 || s === 2) {
        r(xx + 4, yy - 5, 3, 3, s === 0 ? p.ivory : p.red);
        d(xx + 5, yy - 6, p.gilt);
      }
    }
  }
}
function skyline(b, m) {
  const { world, season } = m,
    c = world.c,
    dusk = atDusk(m);
  const { r, d, l, rand, oval } = b,
    [t, u] = colours(c),
    sky = skies[dusk ? 3 : season];
  r(0, 0, 432, 272, sky[0]);
  for (let i = 0; i < 5; i++) {
    const y = i * 11 + 4;
    r(0, y, 432, 63 - i * 11, sky[i]);
    for (let j = 0; j < 14; j++) r(rand(432), y - 1 + rand(4), 14 + rand(30), 1, sky[i + 1], 0.45);
  }
  const sx = 118 + ((world.id * 37) % 207);
  oval(sx, 25, 33, 33, p.gilt, 0.15);
  oval(sx, 25, 23, 23, p.gilt, 0.23);
  oval(sx, 25, 16, 16, p.ivory);
  if (dusk || season === 3)
    for (let i = 0; i < 65; i++) {
      const x = rand(432),
        y = rand(28);
      d(x, y, p.ivory);
      if (i % 7 === 0) {
        r(x - 1, y, 3, 1, p.ivory);
        r(x, y - 1, 1, 3, p.ivory);
      }
    }
  if (c === 7) {
    for (let x = 0; x < 432; x += 3) r(x, 0, 3, rand(16) + 3, p.shade);
  }
  if ([9, 10, 11].includes(c)) {
    for (let i = 0; i < 35; i++) {
      const x = i * 14,
        y = rand(35) + 13;
      panel(b, x, y, 13 + rand(8), 75, metal, 5);
      r(x, y - 1, 9, 2, u[3]);
      for (let j = y + 4; j < 70; j += 5)
        if (rand(3) > 0) r(x + 3, j, 6, 1, rand(2) ? p.gilt : p.sky);
    }
  } else {
    for (let i = 0; i < 18; i++) {
      const x = i * 28,
        y = rand(20) + 22;
      for (let j = 0; j < 45; j++) {
        const z = Math.round(j * 1.26);
        r(x - z, y + j, z * 2 + 1, 1, t[1]);
        r(x - z, y + j, z + 1, 1, t[2]);
        if (freeze(m) && j < 10) r(x - z, y + j, z * 2 + 1, 1, p.ivory);
      }
    }
  }
  for (let j = 0; j < 2; j++)
    for (let x = 0; x < 450; x += 13) oval(x, 65 + 14 * j + rand(10), 17, 19, t[j + 1]);
  bar(b, 0, 68, 432, timber);
  panel(b, 0, 71, 432, 26, timber, 10);
  for (let x = 0; x < 432; x += 16) {
    post(b, x, 60, 36, t);
    if (x % 32 === 0) {
      r(x + 5, 76, 8, 12, p.ink);
      r(x + 6, 78, 6, 7, u[2]);
      r(x + 7, 79, 3, 4, u[4]);
    }
  }
  for (let x = 2; x < 448; x += 26)
    if (!m.stations.slice(0, 3).some((a) => Math.abs(x - 16 * a.x - 8) < (a.id === 1 ? 58 : 36)))
      cypress(b, x, 93, freeze(m) ? 3 : season, c);
  if ([2, 4, 6, 8].includes(c)) {
    for (let i = 0; i < 2; i++) {
      const xx = i * 314;
      for (let k = 0; k < 5; k++)
        l(xx + rand(20), 38 + k * 4, xx + rand(80) + 20, 38 + k * 4, sky[4], 0.48);
    }
  }
}
function pavement(b, m) {
  const { r, d, rand, oval } = b,
    a = base(m),
    s = m.season;
  r(0, 96, 432, 176, a[3]);
  for (let j = 0; j < 195; j++) {
    const x = rand(432),
      y = 96 + rand(158),
      w = rand(17) + 3;
    r(x, y, w, rand(7) + 2, a[4], 0.48);
    r(x - 1, y + 2, w + 2, 2, a[4], 0.45);
    d(x - 1, y, a[1], 0.6);
  }
  const rows = [96, 127, 160, 234];
  for (let y of rows)
    for (let x = -4; x < 432; x += 15) {
      r(x, y, 15, 10, a[2]);
      r(x + 1, y, 14, 9, a[3]);
      r(x + 1, y, 13, 8, a[4]);
      r(x + 1, y, 11, 1, a[5]);
      d(x + 2, y + 2, a[5]);
    }
  for (let i = 0; i < 190; i++) {
    const x = rand(425),
      y = 98 + rand(155);
    r(x, y, 3 + rand(4), 1, a[5], 0.68);
    d(x - 1, y - 1, a[1], 0.56);
    if ((s === 0 || s === 2) && i % 3 === 0) {
      r(x, y + 3, 3, 1, s === 0 ? p.ivory : p.red, 0.78);
      d(x + 1, y + 2, p.straw);
    }
  }
  r(0, 96, 432, 3, p.ink, 0.17);
  for (let x of [0, 416]) {
    r(x, 96, 16, 162, leaves[s][0]);
    for (let y = 104; y < 250; y += 13) bush(b, x + 8, y, leaves[freeze(m) ? 3 : s], 8, s);
  }
  if (freeze(m)) {
    for (let j = 0; j < 44; j++) {
      const x = rand(432),
        y = 100 + rand(148);
      oval(x, y, rand(11) + 10, 3, p.ivory, 0.53);
      r(x, y - 2, rand(8) + 4, 1, p.frost);
    }
  }
}
function crossing(b, m, tick, hidden, tag) {
  const { r, d, oval, rand } = b;
  const steelworks = m.world.c >= 9,
    liquid = m.world.c === 5 ? threads.brick : steelworks ? threads.indigo : sea;
  r(0, 138, 432, 23, p.ink);
  r(0, 140, 432, 19, liquid[1]);
  r(0, 144, 432, 14, liquid[2]);
  for (let x = 0; x < 432; x += 8) {
    r(x, 138, 7, 3, p.cedar);
    r(x + 1, 138, 6, 1, p.straw);
    r(x, 159, 7, 3, p.timber);
    r(x + 1, 159, 6, 1, p.oak);
    if (freeze(m)) r(x, 141, 7, 3, p.mist, 0.65);
  }
  for (let j = 0; j < 89; j++)
    r((rand(432) + tick) % 432, 144 + rand(14), 2 + rand(9), 1, liquid[3 + rand(2)], 0.65);
  if (steelworks)
    for (let i = 0; i < 432; i += 20) {
      r(i, 147, 13, 8, steel[1]);
      r(i, 147, 12, 1, steel[3]);
      r(i + 4, 151, 4, 1, p.straw);
    }
  for (let i = 0; i < 3; i++) {
    const x = m.bridge[i] * 16 + 8,
      wide = m.restored || m.wide === m.bridge[i],
      h = wide ? 24 : 10;
    r(x - h - 2, 135, 2 * h + 4, 30, p.ink);
    r(x - h, 136, 2 * h, 28, p.timber);
    for (let k = 136; k < 164; k += 4) {
      r(x - h + 1, k, 2 * h - 2, 3, p.cedar);
      r(x - h + 1, k, 2 * h - 3, 1, p.oak);
      d(x - h + 3, k, p.walnut);
    }
    for (let xx of [x - h - 1, x + h + 1]) {
      r(xx, 140, 1, 18, p.gilt);
      for (let yy of [139, 160]) {
        oval(xx, yy, 3, 3, p.ink);
        oval(xx, yy - 1, 2, 2, p.oak);
        d(xx - 1, yy - 2, p.gilt);
      }
    }
    const wx = x - 8,
      wy = 142;
    r(wx, wy, 16, 17, p.ink);
    r(wx + 1, wy + 1, 14, 14, hidden === i ? threads.olive[2] : liquid[1]);
    r(wx + 2, wy + 1, 12, 1, p.straw);
    for (let k = 0; k <= i; k++) {
      r(x - i * 2 - 1 + k * 4, wy + 5, 2, 6, p.ivory);
    }
    tag(['West plate', 'Middle plate', 'East plate'][i], x - h, 135, h * 2, 29);
  }
}
function lowStall(b, art, m, s, tick, served) {
  const { r, d, oval } = b,
    [t, u] = colours(m.world.c),
    cloth = s.id === 3 ? t : u;
  const clerk = neighbourhoods[m.world.c].people[s.id === 3 ? 0 : 1];
  oval(40, 45, 39, 4, p.ink, 0.4);
  r(4, 12, 72, 32, cloth[0]);
  r(6, 14, 68, 29, cloth[1]);
  for (let x of [7, 71]) post(b, x, 9, 38, timber);
  // The clerk stands behind the counter. All goods are on a table.
  r(12, 16, 54, 3, p.straw);
  r(12, 18, 54, 1, p.cedar);
  player(b, art, clerk.row, 40, 38, 'down', 0);
  panel(b, 10, 31, 60, 15, timber, 7);
  r(14, 34, 52, 9, cloth[1]);
  for (let x = 15; x < 64; x += 5) r(x, 35, 2, 6, cloth[3]);
  bar(b, 9, 30, 62, lime);
  for (let x of [23, 57]) {
    const material = (s.id + m.world.c + (x === 57 ? 1 : 0)) % 6;
    if (material === 0) fruit(b, x, 31);
    else if (material === 1) rolls(b, x - 4, 30, cloth);
    else if (material === 2) letter(b, x - 6, 25, u);
    else if (material === 3) barrel(b, x, 31, hammered);
    else if (material === 4) thread(b, x, 30, u);
    else {
      for (let j = 0; j < 3; j++) {
        oval(x + j * 4 - 4, 27 - (j % 2), 3, 4, p.ink);
        oval(x + j * 4 - 4, 26 - (j % 2), 2, 3, p.oak);
        d(x + j * 4 - 4, 24 - (j % 2), p.gilt);
      }
    }
  }
  for (let x = 3; x < 75; x += 8) {
    const i = (x - 3) / 8,
      col = i % 2 === 0 ? cloth : lime;
    r(x, 0, 8, 11, col[0]);
    r(x + 1, 1, 7, 8, col[2]);
    r(x + 2, 1, 4, 8, col[3]);
    r(x + 1, 8, 7, 2, col[4]);
    r(x, 10, 8, 3, col[0]);
    r(x + 1, 10, 6, 2, col[2]);
    r(x + 2, 10, 4, 1, col[4]);
  }
  bar(b, 3, -3, 72, timber);
  for (let x of [6, 73]) lamp(b, x, 19, served || m.season === 3, tick);
  if (served) bar(b, 25, 43, 30, hammered);
}
function player(b, art, row, x, y, dir = 'down', step = 0) {
  if (!art.cast) return;
  // A local brush stores its offset in the drawing helper too.
  art.ctx.globalAlpha = 1;
  person(art.ctx, art, row, x + (art.ox || 0), y + (art.oy || 0), dir, step);
}
function keeper(b, art, m) {
  const { r, d, oval } = b,
    [t] = colours(m.world.c);
  oval(24, 29, 27, 4, p.ink, 0.36);
  r(1, 14, 46, 18, p.ink);
  r(2, 15, 44, 15, p.timber);
  player(b, art, memories[m.world.id].row, 12, 21);
  r(1, 14, 26, 3, p.oak);
  r(1, 14, 25, 1, p.gilt);
  r(5, 17, 15, 11, t[2]);
  r(5, 18, 14, 1, t[4]);
  d(11, 22, t[4]);
  d(12, 23, t[4]);
  d(11, 24, t[4]);
  picture(b, m.world, 23, 4, false);
}
function foreground(b, m, tick) {
  const { r } = b,
    t = leaves[freeze(m) ? 3 : m.season],
    [u, v] = colours(m.world.c);
  r(0, 256, 432, 16, t[1]);
  for (let x = 0; x < 444; x += 12) bush(b, x, 268, t, 8, m.season);
  for (let x = 0; x < 432; x += 48) {
    bar(b, x, 262, 48, timber);
    post(b, x + 2, 254, 19, timber);
    r(x + 10, 263, 30, 3, timber[2]);
  }
  for (let x of [176, 256]) {
    post(b, x, 244, 28, u);
    lamp(b, x, 241, true, tick);
  }
  panel(b, 186, 255, 60, 17, timber);
  r(193, 255, 46, 17, v[1]);
  r(196, 256, 40, 16, v[2]);
  for (let k = 198; k < 235; k += 6) r(k, 256, 2, 16, v[3]);
}
export function paintYard(ctx, art, m, tick = 0, tokens = {}, tag = () => {}) {
  const b = brush(ctx, 16319 + m.world.seed),
    { r, oval } = b;
  const { world, stations } = m,
    [t, u] = colours(world.c);
  skyline(b, m);
  pavement(b, m);
  crossing(b, m, tick, tokens.secret ?? -1, tag);
  const peak = stations[1];
  for (let i of [0, 2]) {
    const shop = stations[i],
      x1 = (i === 0 ? shop.x : peak.x) * 16 + (i === 0 ? 45 : 59),
      x2 = (i === 2 ? shop.x : peak.x) * 16 - (i === 0 ? 43 : 28);
    if (x2 > x1 + 10) flags(b, x1, 58, x2 - x1, 6, t, u);
  }
  for (let k of [0, 1, 2, 3, 4, 8]) {
    const s = stations[k],
      x = s.left * 16,
      y = s.top * 16,
      ww = s.width * 16,
      hh = s.height * 16;
    const [xx, yy] = center(s.n),
      local = offset(b, x, y);
    tag(s.name, x, y, ww, hh);
    const visited = tokens.supplied?.includes(k);
    if (k === 1) pavilion(local, m, tick);
    else if (k < 3) {
      oval(xx, yy - 11, 40, 5, p.ink, 0.3);
      studio(local, world, { design: (world.c + k + (world.id % 5)) % 4 }, visited || atDusk(m));
      if (freeze(m)) r(x + 10, y + 31, 59, 2, p.frost, 0.78);
    } else if (k === 8) keeper(local, { ...art, ctx, ox: x, oy: y }, m, tick);
    else lowStall(local, { ...art, ctx, ox: x, oy: y }, m, s, tick, visited);
    r(xx - 8, yy - 6, 16, 8, p.ink, 0.4);
    r(xx - 7, yy - 6, 14, 6, visited ? threads.olive[3] : t[2]);
    r(xx - 5, yy - 5, 10, 1, visited ? p.lemon : t[4]);
    tag('Threshold · ' + s.name, xx - 8, yy - 8, 16, 16);
  }
  // Gardens fill only the margins between stalls and the town boundary.
  for (let i of [3, 4]) {
    const s = stations[i],
      x = i === 3 ? s.left + 5 : 1,
      end = i === 3 ? 26 : s.left;
    for (let xx = x; xx < end; xx++) {
      if (xx === x || xx === end - 1) continue;
      const start = xx * 16;
      r(start, 256, 16, 8, p.walnut);
      bush(b, start + 7, 264, leaves[m.season], 8, m.season);
    }
  }
  for (const area of m.verges) garden(b, m, area, tick, tag);
  foreground(b, m, tick);
  ctx.globalAlpha = 1;
}
export function foregroundMotion(ctx, art, m, n, row, options = {}, tag = () => {}) {
  const {
    point = center(n),
    dir = 'up',
    step = 0,
    weather = 'Clear',
    tick = 0,
    locate = -1,
  } = options;
  const b = brush(ctx, 4721 + m.world.seed),
    { r, d, l, oval, gem, rand } = b;
  const [x, y] = point.map(Math.round);
  marketWalk(ctx, art, m, tick, x, y, tag);
  if (locate >= 0) {
    const [xx, yy] = center(m.stations[locate].n);
    const yo =
      yy +
      (locate === 5 || locate === 6 || locate === 7 ? 5 : -7) +
      Math.round(1.5 * Math.cos(tick * 0.3));
    gem(xx, yo, 6, p.ink);
    gem(xx, yo, 5, p.straw);
    gem(xx, yo, 3, p.ivory);
  }
  oval(x, y + 4, 8, 3, p.ink, 0.33);
  player(b, { ...art, ctx }, row, x, y + 5, dir, step);
  tag('Player', x - 8, y - 19, 16, 24);
  if (['Fog', 'Blizzard', 'Ash fall', 'Dust storm'].includes(weather)) {
    r(0, 0, ...screen, weather === 'Dust storm' ? p.oak : p.mist, 0.08);
  }
  const rain = ['Rain', 'Electrical storm'].includes(weather);
  for (let i = 0; i < (rain ? 68 : 30); i++) {
    const xx = (rand(432) + Math.floor(tick * (rain ? 1 : 1.6))) % 432;
    const yy = (rand(272) + Math.floor(tick * (rain ? 7 : 0.7))) % 272;
    if (rain) l(xx, yy, xx + 1, yy + 4, p.ivory, 0.37);
    else if (weather === 'Meteor shower' && yy < 32) l(xx, yy, xx - 6, yy + 4, p.ivory, 0.8);
    else if (freeze(m) || weather === 'Blizzard') r(xx, yy, 2, 2, p.frost, 0.7);
    else if (m.season === 2 || weather === 'Dust storm') r(xx, yy, 3, 1, p.straw, 0.75);
    else if (m.season === 0) d(xx, yy, p.ivory, 0.84);
  }
  ctx.globalAlpha = 1;
}
function marketWalk(ctx, art, m, tick, px, py, tag) {
  const { world, local, season } = m;
  const companions = neighbourhoods[world.c].people;
  const workers = new Set([memories[world.id].row, companions[0].row, companions[1].row]);
  let j = (local + season * 5 + 3) % 25;
  const extra = () => {
    for (let k = 0; k < 25; k++) {
      const row = memories[world.c * 25 + j].row;
      j = (j + 1) % 25;
      if (!workers.has(row)) return row;
    }
    return companions[2].row;
  };
  const shopper = workers.has(companions[2].row) ? extra() : companions[2].row;
  workers.add(shopper);
  const courier = extra(),
    b = brush(ctx, world.seed);
  const walk = (row, v, left, right, y, kind) => {
    const d = right - left,
      pace = (v * 3) % (d * 2 + 36);
    const dx = pace < d ? pace : pace < d + 18 ? d : Math.max(0, 2 * d + 18 - pace);
    const still = pace >= 2 * d + 18 || (pace >= d && pace < d + 18);
    const x = left + dx,
      dir = still ? 'up' : pace < d ? 'right' : 'left';
    if (Math.abs(px - x) < 15 && Math.abs(py - y) < 20) return;
    b.oval(x, y, 8, 3, p.ink, 0.32);
    player(b, { ctx, ...art }, row, x, y + 1, dir, still ? 0 : Math.floor(v / 2) % 4);
    tag(kind, x - 8, y - 23, 16, 24);
  };
  walk(shopper, tick + 10 + local * 2, 29, 171, 124, 'A neighbour at the stalls');
  walk(courier, tick + 48 + season * 5, 260, 401, 131, 'The returning courier');
}
