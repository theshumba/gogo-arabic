import { chart, mix, weatherAt, worlds, surveyed } from './routes.js';
import { terrain, lodge } from './walk.js';
// Ink, parchment, brass, roof and foam in the traveller's hand-drawn charts.
const ink = '#241732',
  paper = '#ffe7ac',
  brass = '#ffb550',
  roof = '#b74741',
  foam = '#fff4cc',
  shade = '#140e3738',
  glint = '#ffffd946';
export function paint(canvas, site, state, walk) {
  const ctx = canvas.getContext('2d'),
    world = worlds[site.world],
    [water, grass, deep, sun] = world.palette;
  let seed = site.seed;
  const rand = (n) => {
    seed = mix(seed + 137);
    return seed % n;
  };
  const r = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const oval = (x, y, a, b, c) => {
    for (let k = -b; k <= b; k++) {
      let l = Math.round(a * Math.sqrt(1 - (k * k) / (b * b)));
      r(x - l, y + k, 2 * l + 1, 1, c);
    }
  };
  const pins = chart(site),
    done = surveyed(state, site),
    rest = lodge;
  r(0, 0, 320, 192, water);
  for (let k = 0; k < 500; k++)
    r(rand(320), rand(192), rand(7) + 1, 1, rand(3) === 0 ? shade : glint);
  // An island with a sheltered bay and a wandering shore.
  let top = 8,
    low = 176;
  for (let x = 8; x < 312; x++) {
    top = Math.min(20, Math.max(4, top + rand(5) - 2));
    low = Math.min(187, Math.max(166, low + rand(5) - 2));
    const edge = Math.max(0, 22 - Math.min(x - 8, 311 - x)) * 3;
    r(x, top + edge - 3, 1, low - top - 2 * edge + 9, glint);
    r(x, top + edge - 1, 1, low - top - 2 * edge + 5, deep);
    r(x, top + edge, 1, low - top - 2 * edge, sun);
    r(x, top + edge + 3, 1, low - top - 2 * edge - 6, grass);
  }
  for (let i = 0; i < 1600; i++)
    r(rand(264) + 28, rand(139) + 25, rand(4) + 1, 1, rand(2) ? shade : glint);
  const points = [...pins, rest],
    roads = [];
  for (const p of pins) {
    const x = 8 + p.x * 16,
      y = 8 + p.y * 16;
    const xs = x <= 168 ? 1 : -1,
      ys = y <= 104 ? 1 : -1;
    for (let i = x; i !== 168; i += xs) roads.push([i, y]);
    for (let j = y; j !== 104; j += ys) roads.push([168, j]);
  }
  for (const [w, col] of [
    [10, shade],
    [8, paper],
    [6, brass],
  ])
    for (const [x, y] of roads) r(x - w / 2, y - w / 2, w, w, col);
  for (const [x, y] of roads) if (rand(6) === 0) r(x + rand(4) - 2, y + rand(4) - 2, 1, 1, paper);
  for (const cell of terrain(site).blocks) {
    const x = 8 + (cell % 20) * 16 + rand(5) - 2,
      y = 11 + Math.floor(cell / 20) * 16 + rand(3) - 1;
    oval(x + 3, y, 7, 2, shade);
    const c = world.c;
    if (c < 2 || c === 6) {
      r(x - 1, y - 8, 3, 9, ink);
      oval(x, y - 9, 6, 6, deep);
      oval(x - 1, y - 11, 5, 4, grass);
      oval(x - 3, y - 13, 2, 1, sun);
      r(x + 3, y - 9, 1, 2, brass);
    } else if (c === 9 || c === 10) {
      const h = 8 + rand(16);
      r(x - 5, y - h, 10, h, ink);
      r(x - 4, y - h, 6, h - 1, deep);
      r(x - 5, y - h, 10, 2, brass);
      for (let j = 3; j < h - 2; j += 4) r(x - 3, y - h + j, 3, 1, paper);
    } else if (c === 4 || c === 8) {
      oval(x, y - 4, 8, 5, deep);
      oval(x - 1, y - 6, 7, 3, sun);
      oval(x + 4, y - 8, 3, 2, foam);
    } else {
      const h = 5 + rand(10);
      for (let j = 0; j < h; j++) {
        let v = Math.floor(j / 2);
        r(x - v, y - h + j, 2 * v + 1, 1, deep);
        r(x - v, y - h + j, v, 1, j < 3 ? foam : sun);
      }
    }
  }
  for (const p of points) {
    const x = 8 + p.x * 16,
      y = 8 + p.y * 16;
    oval(x + 2, y + 4, 14, 4, shade);
    if (p.i === 3) {
      oval(x, y, 13, 7, deep);
      oval(x, y - 1, 11, 5, water);
      r(x - 4, y - 2, 5, 1, foam);
    } else if (p.i === 1) {
      for (let a of [-8, 3]) {
        r(x + a, y - 10, 5, 15, ink);
        r(x + a, y - 10, 3, 14, paper);
      }
      r(x - 10, y - 12, 20, 4, deep);
      r(x - 9, y - 12, 18, 2, paper);
    } else {
      const h = p.i === 2 ? 18 : 10;
      r(x - 8, y - h, 16, h + 5, ink);
      r(x - 7, y - h, 14, h + 4, paper);
      r(x - 2, y - 4, 5, 9, deep);
      for (let j = 0; j < 8; j++) {
        r(x - j - 2, y - h - 7 + j, 2 * j + 5, 2, ink);
        r(x - j - 1, y - h - 7 + j, 2 * j + 3, 1, p.i === 4 ? deep : roof);
      }
      r(x - 5, y - h + 3, 2, 2, brass);
      r(x + 4, y - h + 3, 2, 2, brass);
    }
    if (p.i !== undefined && done & (1 << p.i)) {
      r(x + 8, y - 15, 1, 16, ink);
      r(x + 9, y - 15, 7, 5, brass);
      r(x + 10, y - 14, 3, 1, foam);
    }
  }
  if (walk) {
    for (const tile of walk.path) {
      const x = tile.x * 16 + 8,
        y = tile.y * 16 + 8;
      oval(x, y, 2, 2, ink);
      oval(x, y, 1, 1, foam);
    }
  }
  const current = walk || points[state.position < 0 ? 5 : state.position];
  const xx = current.x * 16,
    yy = current.y * 16;
  if (walk) {
    oval(xx + 8, yy + 13, 7, 3, ink);
    oval(xx + 8, yy + 13, 6, 2, foam);
    r(xx + 7, yy - 2, 3, 2, foam);
    r(xx + 6, yy - 4, 5, 2, ink);
    r(xx + 5, yy - 5, 7, 1, foam);
  }
  r(xx + 4, yy + 15, 9, 2, shade);
  r(xx + 6, yy + 6, 6, 9, ink);
  r(xx + 7, yy + 9, 4, 5, roof);
  r(xx + 5, yy + 4, 8, 5, ink);
  r(xx + 6, yy + 4, 6, 4, foam);
  if (walk) {
    const stride = (walk.x + walk.y) % 2;
    r(xx + 6, yy + 14 + stride, 2, 2, ink);
    r(xx + 10, yy + 15 - stride, 2, 2, ink);
    r(xx + 4, yy + 10 - stride, 2, 3, brass);
    r(xx + 12, yy + 9 + stride, 2, 3, brass);
  }
  const { weather } = weatherAt(world, site, state.turn);
  if (weather !== 'Clear') {
    r(
      0,
      0,
      320,
      192,
      weather === 'Heat wave' ? '#f1833833' : weather === 'Fog' ? '#e5efec66' : shade
    );
    for (let i = 0; i < 90; i++)
      r(rand(320), rand(192), weather === 'Dust storm' ? 5 : 1, weather === 'Rain' ? 4 : 1, glint);
  }
}
