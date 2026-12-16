import { pitchFloor } from '../grounds/art.js';
import { hasGround } from '../grounds/maps.js';
// All course art is painted in native 16px squares. Static architecture is
// cached per venue and season. The live layer uses the same cells as scoring.
import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { flags, post, flysheet } from '../../art/craft/canvaswork.js';
import { braid } from '../../art/craft/details.js';
import { cupola } from '../../art/craft/stone.js';
import { streams, xy, lanes } from '../court.js';
import { gateMap, eventFor, groundAt, venues, stage } from './rules.js';
import { decoders } from './signals.js';

const gold = [p.walnut, p.timber, p.oak, p.straw, p.ivory],
  blue = threads.azure;

const turf = [
  ['395743', '7ba24b', 'acc864', 'f8ce79', 'c38649', 'ffefa6'],
  ['25495c', '347d76', '6aba8d', 'dfab68', '854844', 'ffe999'],
  ['944c42', 'd98a55', 'f9bc66', 'ffde92', 'af6040', 'fff8ca'],
  ['385280', '80b6d3', 'bef1e4', 'eaf7e9', '739bb7', 'ffffff'],
].map((row) => row.map((t) => '#' + t));
function bleachers(b, c, t, u) {
  const { r, d, l, oval, gem, rand } = b;
  r(0, 0, 400, 30, p.ink);
  for (let x = 0; x < 400; x += 4) {
    r(x, 0, 3, 28, p.walnut);
    for (let y of [8, 17, 26]) {
      r(x, y, 4, 2, p.cedar);
      r(x, y, 4, 1, p.oak);
      r(x, y - rand(5) - 1, 2, 1, p.cedar);
    }
  }
  for (let s of [-1, 1]) {
    const start = s < 0 ? 12 : 224;
    const fabric = s < 0 ? gold : blue;
    for (let j = 0; j < 3; j++) {
      const x = start + j * 54;
      if (c === 0) {
        for (let k = 0; k < 6; k++) {
          oval(x + k * 9, 7 + (k % 2) * 4, 8, 9, t[0]);
          oval(x + k * 9, 6 + (k % 2) * 4, 7, 8, t[2]);
          oval(x + k * 9 - 1, 4 + (k % 2) * 4, 5, 5, t[3]);
          for (let a of [-3, 3]) {
            gem(x + k * 9 + a, 7 + (k % 2) * 4, 2, u[2]);
            d(x + k * 9 + a - 1, 6 + (k % 2) * 4, p.ivory);
          }
        }
        post(b, x + 6, 4, 26, fabric);
        flags(b, x + 7, 8, 52, 5, fabric, u);
      } else if (c === 1) {
        const k = j % 2 === 0 ? t : u;
        for (let dx of [2, 48]) post(b, x + dx, 1, 28, k);
        flysheet(b, x, 0, 51, 10, 21, k, fabric, 1);
      } else if (c === 2) {
        for (let k = 0; k < 3; k++) {
          const a = x + 18 * k;
          r(a - 2, 0, 19, 28, p.straw);
          oval(a + 7, 14, 8, 9, p.timber);
          r(a - 1, 14, 17, 13, p.timber);
          oval(a + 7, 15, 6, 8, t[0]);
          r(a + 1, 14, 13, 13, t[0]);
          r(a, 5, 1, 22, p.ivory);
          r(a + 15, 5, 1, 22, p.cedar);
          r(a + 6, 6, 2, 9, t[2]);
          gem(a + 7, 15, 3, fabric[3]);
          d(a + 6, 14, p.ivory);
        }
        braid(b, x - 3, 0, 54, t, u);
      } else {
        for (let k = 0; k < 3; k++) {
          const a = x + k * 17,
            v = rand(9);
          for (let h = 0; h < 3; h++)
            for (let i = 0; i < 8; i++) {
              const w = Math.floor(i * (0.62 + h * 0.18));
              r(
                a - w,
                v - 3 + h * 6 + i,
                w * 2 + 1,
                1,
                i < 4 ? p.frost : i < 5 ? p.mist : threads.pine[1]
              );
            }
        }
        l(x, 13, x + 53, 13, p.ink);
        flags(b, x, 12, 53, 2, fabric, t);
      }
    }
  }
  // The clock housing, central turnstile and low south rail.
  for (let dx of [-20, 20]) post(b, 200 + dx, 1, 29, t);
  r(183, 1, 35, 26, u[1]);
  r(186, 1, 29, 26, t[0]);
  oval(200, 12, 12, 12, p.ink);
  oval(200, 12, 11, 11, p.oak);
  oval(200, 12, 9, 9, p.ivory);
  for (let j = 0; j < 12; j++)
    d(200 + 8 * Math.sin((j * Math.PI) / 6), 12 + 8 * Math.cos((j * Math.PI) / 6), p.ink);
  for (let y of [26, 225]) {
    r(0, y, 400, 5, p.ink);
    r(0, y + 1, 400, 2, p.cedar);
    r(0, y + 1, 400, 1, p.straw);
    for (let x = 1; x < 400; x += 16) {
      r(x, y - 1, 4, 8, p.walnut);
      r(x + 1, y - 1, 2, 6, p.oak);
      d(x + 1, y - 1, p.ivory);
    }
  }
  for (let x = 0; x < 400; x += 40) {
    const k = x < 200 ? gold : blue;
    braid(b, x, 231, 40, k, u);
    r(x, 238, 40, 2, p.ink);
    for (let j = -6; j <= 6; j++) {
      r(x + 20 + j, 224, 1, 11 - Math.abs(j), p.ink);
      if (j !== 6) r(x + 20 + j, 224, 1, 9 - Math.abs(j), k[3]);
    }
    gem(x + 20, 227, 2, k[1]);
  }
}
function track(b, g) {
  const { config, season } = g,
    c = groundAt(config);
  const { r, d, oval, gem, l, rand } = b;
  const [t, u] = venues[c].slice(2).map((v) => threads[v]);
  const [dark, lawn, grass, sand, clay, cream] = turf[c];
  r(0, 0, 400, 240, lawn);
  for (let x = 16; x < 384; x += 16)
    for (let y = 32; y < 224; y += 16) {
      r(x, y, 16, 16, grass, (x + y) % 32 ? 0.13 : 0.04);
      if (c === 2 || c === 3) {
        for (let j = 0; j < 2; j++) {
          r(x, y + 8 * j, 16, 1, dark, 0.14);
          r(x + 3 + j * 8, y + j * 8, 1, 8, dark, 0.15);
          r(x + 4 + j * 8, y + j * 8 + 1, 4, 1, cream, 0.3);
        }
      }
      for (let j = 0; j < 5; j++) {
        const a = x + rand(15),
          v = y + rand(15);
        r(a, v, rand(3) + 1, 1, rand(2) ? grass : dark, 0.53);
        if (c === 0 || c === 1) d(a + 1, v - 1, grass);
      }
    }
  for (let x of [39, 104, 200, 296, 360]) {
    r(x - 8, 38, 17, 164, clay, 0.65);
    for (let y = 38; y < 202; y += 4) {
      const yy = y + 1;
      r(x - 7, yy, 15, 3, c === 1 ? p.oak : sand, 0.64);
      r(x - 6, yy, 13, 1, c === 1 ? p.straw : cream, 0.57);
    }
  }
  for (let j = 0; j < 3; j++) {
    const y = 56 + j * 64;
    for (let row = -16; row <= 16; row++) {
      const k = Math.abs(row);
      r(
        12,
        y + row,
        376,
        1,
        k === 16 ? dark : k > 12 ? clay : k === 12 ? cream : sand,
        k === 16 ? 0.7 : 1
      );
      for (let m = 0; m < 48; m++)
        r(18 + rand(365), y + row, 2 + rand(3), 1, m % 2 ? cream : clay, 0.21);
    }
    for (let s of [-1, 1]) {
      const a = s < 0 ? gold : blue;
      for (let k = 0; k < 5; k++) {
        const x = 200 + s * (68 + k * 21);
        for (let dy of [-11, 11]) {
          r(x - 6, y + dy, 13, 2, a[2]);
          r(x - 4, y + dy, 9, 1, a[4]);
          d(x + 6, y + dy, p.ink);
        }
        if (k === 0 || k === 4) continue;
        for (let h = 0; h < 2; h++) {
          const xx = x - 3 * h * s;
          l(xx, y - 4, xx - 4 * s, y, a[2], 0.67);
          l(xx - 4 * s, y, xx, y + 4, a[2], 0.67);
        }
      }
    }
    for (let s of [-1, 1]) {
      const x = 200 + s * 25;
      oval(x, y, 20, 20, clay);
      oval(x, y - 1, 19, 19, cream);
      oval(x, y, 18, 18, sand);
      for (let a = 0; a < 10; a++) {
        const angle = (a * Math.PI) / 5;
        gem(x + Math.sin(angle) * 15, y + Math.cos(angle) * 15, 1, t[2]);
      }
    }
  }
  for (let [a, k] of streams) {
    const x = a * 16,
      y = k * 16;
    r(x, y, 48, 16, p.ink);
    r(x + 1, y + 1, 46, 14, p.deep);
    r(x + 2, y + 3, 44, 11, c === 3 ? p.mist : threads.lagoon[2]);
    for (let n = 0; n < 8; n++)
      r(x + 2 + rand(39), y + 4 + rand(9), 2 + rand(4), 1, c === 3 ? p.frost : p.sky);
    for (let j = 0; j < 6; j++) {
      r(x + j * 8, y, 7, 2, cream);
      r(x + j * 8, y + 14, 7, 2, clay);
    }
  }
  bleachers(b, c, t, u);
  for (let s of [-1, 1]) {
    const x = s < 0 ? 0 : 384,
      team = s < 0 ? gold : blue;
    r(x, 25, 16, 201, t[0]);
    r(x + 1, 25, 14, 201, t[1]);
    for (let y = 32; y <= 208; y += 16) {
      r(x + 2, y, 12, 15, t[2]);
      r(x + 3, y, 9, 1, t[4]);
      r(x + 3, y + 1, 1, 11, t[3]);
      gem(x + 8, y + 7, 5, t[1]);
      gem(x + 8, y + 7, 3, team[3]);
      d(x + 8, y + 7, p.ivory);
    }
    const door = s < 0 ? 16 : 368;
    for (let y = 80; y <= 144; y += 16) {
      r(door, y, 16, 16, team[0]);
      r(door + 1, y + 1, 14, 14, team[2]);
      gem(door + 8, y + 8, 5, team[3]);
      gem(door + 8, y + 8, 3, team[1]);
      gem(door + 8, y + 8, 1, team[4]);
    }
    if (c === 2) for (let top of [41, 199]) cupola(b, x + 8, top, 7, t, team);
  }
  const seasonTint = [null, p.straw, p.cedar, p.deep][season];
  if (seasonTint) r(0, 0, 400, 240, seasonTint, 0.06);
}
const cache = new Map();
function floor(g) {
  const c = groundAt(g.config),
    key = c * 4 + g.season;
  if (!cache.has(key)) {
    const w = workbench({ id: 'pitch-' + key }, 'oasis');
    w.layer('Pitch', 0, 0, 400, 240, 0, (b) => track(b, g));
    cache.set(key, w.extras[0].canvas);
  }
  return cache.get(key);
}
const point = (cell) => xy(cell).map((v) => v * 16 + 8);
function stamps() {
  if (cache.has('stamps')) return cache.get('stamps');
  const w = workbench({ id: 'relay-posts' }, 'oasis');
  w.layer(
    'Crossing',
    0,
    0,
    24,
    24,
    0,
    (b, k) => {
      const { r, d, l, gem, oval } = b;
      if (k === 0 || k === 1) {
        const c = k === 0 ? p.blush : p.straw;
        for (let x of [4, 19]) post(b, x, 7, 13, gold);
        r(3, 10, 18, 7, p.ink);
        r(4, 11, 16, 5, c);
        for (let x = 5; x < 18; x += 6) l(x, 15, x + 3, 11, p.ivory);
        r(9, 2, 7, 7, p.ink);
        r(10, 3, 5, 5, c);
        d(11, 4, p.ivory);
      } else if (k === 2) {
        gem(12, 13, 10, p.deep);
        gem(12, 13, 8, p.mist);
        gem(12, 13, 6, threads.lagoon[2]);
        r(7, 12, 11, 3, p.frost);
        r(11, 8, 3, 11, p.frost);
      } else if (k === 3) {
        r(3, 7, 18, 13, p.walnut);
        r(4, 8, 16, 11, p.ivory);
        l(4, 8, 12, 13, p.cedar);
        l(12, 13, 19, 8, p.cedar);
        gem(12, 13, 2, p.red);
      } else if (k === 4) {
        oval(12, 16, 8, 5, p.ink);
        oval(12, 14, 7, 4, p.oak);
        oval(12, 13, 5, 3, p.gilt);
        gem(12, 12, 2, p.ivory);
      } else {
        oval(12, 13, 8, 8, p.ink);
        oval(12, 13, 7, 7, p.gilt);
        oval(12, 13, 5, 5, p.ivory);
        r(12, 9, 1, 5, p.ink);
        r(12, 13, 4, 1, p.ink);
        r(10, 2, 5, 3, p.walnut);
      }
    },
    null,
    6
  );
  cache.set('stamps', w.extras[0].canvas);
  return cache.get('stamps');
}
export function paintStadium(ctx, g, frame = 0, selected = 0) {
  ctx.drawImage(hasGround(g.config) ? pitchFloor(g.config.course, g.season) : floor(g), 0, 0);
  const marker = (cell, k) => {
    const [x, y] = point(cell);
    ctx.drawImage(stamps(), k * 24, 0, 24, 24, x - 12, y - 14, 24, 24);
  };
  const theta = (2 * Math.PI * (g.tick % 30)) / 30;
  ctx.fillStyle = p.walnut;
  for (let i = 0; i < 8; i++)
    ctx.fillRect(200 + Math.round(i * Math.sin(theta)), 12 - Math.round(i * Math.cos(theta)), 1, 1);
  for (const gate of gateMap(g)) {
    if (!g.people.some((p) => p.pos === gate.cell)) marker(gate.cell, gate.remain <= 2 ? 1 : 0);
  }
  const actor = g.people[selected] || g.people[0];
  if (actor.decoded !== stage(g)) for (const cell of decoders) marker(cell, 2);
  const event = eventFor(g);
  if (!event || g.meet.winner != null) return;
  const index = event.k === 1 ? g.meet.relay[actor.team] : actor.pickup;
  const stops = event.stops[index] || [lanes[event.destination]?.cell];
  for (const cell of stops) {
    if (!Number.isInteger(cell)) continue;
    const [x, y] = point(cell);
    if ([0, 1, 2, 5].includes(event.k) && index < event.stops.length)
      marker(cell, event.k === 0 ? 3 : event.k === 2 ? 5 : 4);
    for (let s of [-1, 1]) {
      ctx.fillStyle = p.walnut;
      const v = x + s * (10 + (frame % 10 < 5 ? 1 : 0));
      ctx.fillRect(v - 1, y - 5, 3, 11);
      ctx.fillStyle = p.ivory;
      ctx.fillRect(v, y - 4, 1, 9);
    }
  }
}
