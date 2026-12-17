import { onStreet } from './rounds/courtyard.js';
export const liveLanes = true;
import { replaceCrown } from './ports/verges.js';
import { fieldStation, fieldHouse, streetscape } from './ports/buildings.js';
export const regionalPaint = true;
// Everything is drawn at 16 native pixels per square. Ground and object
// rows are cached separately so the walker can pass behind the treetops.
import { drawPerson } from '../character/traveller.js';
import { CAST_URL } from '../shell/looks.js';
import { WIDTH, HEIGHT, col } from './country.js';
import { mix, weatherAt } from './routes.js';
const artRoot = import.meta.env.BASE_URL + 'assets/opening/';
const atlas = {
  cast: CAST_URL,
  stall: 'stall-orange',
  wall: 'house-blue',
  palm: 'palm',
  lamp: 'evening-lantern-post',
  lily: 'spring-lily',
  reeds: 'spring-cattail',
  flowers: 'flower',
  pot: 'pot',
  basket: 'date-basket',
};
export async function loadArt() {
  const assets = {};
  await Promise.all(
    Object.entries(atlas).map(async ([name, file]) => {
      const img = new Image();
      img.src = name === 'cast' ? file : artRoot + file + '.png';
      try {
        await img.decode();
        assets[name] = img;
      } catch {
        /* A chart still works offline without an optional sprite. */
      }
    })
  );
  return assets;
}
export const tile = 16,
  screenWidth = 352,
  screenHeight = 208;
const totalWidth = WIDTH * tile,
  totalHeight = HEIGHT * tile;
const ink = '#261934',
  navy = '#251e4c',
  cedar = '#663743',
  oak = '#aa5641',
  sunlight = '#f1a553',
  bone = '#ffebb2',
  shell = '#fff9d9',
  brass = '#ffbd45',
  clay = '#d95b39',
  viridian = '#157e81',
  pool = '#2ab3b4',
  jade = '#24494b',
  rose = '#e45565',
  shadow = '#25193852',
  shade = '#301c431d',
  air = '#fff9b62e',
  mist = '#c5ece886',
  glow = '#ffb54a8c',
  night = '#21143b61',
  cloud = '#21234229';
function canvas(w, h) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el;
}
function brush(ctx) {
  const r = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const oval = (x, y, a, b, c) => {
    if (!b) {
      r(x - a, y, 2 * a + 1, 1, c);
      return;
    }
    for (let i = -b; i <= b; i++) {
      const l = Math.round(a * Math.sqrt(1 - (i * i) / (b * b)));
      r(x - l, y + i, 2 * l + 1, 1, c);
    }
  };
  const stroke = (x, y, x2, y2, c) => {
    const len = Math.max(1, Math.abs(x2 - x), Math.abs(y2 - y));
    for (let i = 0; i <= len; i++) r(x + ((x2 - x) * i) / len, y + ((y2 - y) * i) / len, 1, 1, c);
  };
  return { r, oval, stroke };
}
function tint(a, b, p) {
  const v = (n, i) => parseInt(n.slice(1 + i * 2, 3 + i * 2), 16);
  return (
    '#' +
    [0, 1, 2]
      .map((i) =>
        Math.round(v(a, i) * (1 - p) + v(b, i) * p)
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  );
}
const seeded = (n) => (limit) => {
  n = mix(n + 197);
  return n % limit;
};
function base(board, ctx, art) {
  const { site, world, road, water, seam, bridge } = board;
  const [river, ground, deep, light] = world.palette,
    [vehicle] = board.vehicle;
  const { r, oval, stroke } = brush(ctx);
  const random = seeded(site.seed);
  const paved = world.c >= 9,
    trail = tint(ground, world.c === 3 ? shell : paved ? navy : brass, 0.35),
    edge = tint(trail, deep, 0.23),
    rim = tint(trail, bone, 0.32);
  r(0, 0, totalWidth, totalHeight, ground);
  for (let i = 0; i < 490; i++) {
    const x = random(totalWidth),
      y = random(totalHeight),
      a = random(19) + 6,
      b = 4 + random(7),
      tone = random(4) === 0 ? air : shade;
    oval(x, y, a, b, tone);
    oval(x + a, y - 3, (a * 0.5) | 0, 3, tone);
  }
  if (paved) {
    for (let y = 0; y < totalHeight; y += 8) {
      r(0, y, totalWidth, 1, shade);
      for (let x = y % 16 ? 0 : 9; x < totalWidth; x += 18) {
        r(x, y, 1, 8, shade);
        r(x + 1, y + 1, 1, 6, air);
      }
    }
  }
  for (let i = 0; i < 3600; i++) {
    const x = random(totalWidth),
      y = random(totalHeight);
    r(x, y, random(4) + 1, 1, random(2) ? shade : air);
    if (!paved && random(8) === 0) {
      stroke(x, y, x - 1, y - 2, deep);
      stroke(x, y, x + 2, y - 3, light);
      if (random(4) === 1) r(x + 2, y - 3, 2, 2, random(3) ? bone : rose);
    }
  }
  // Story roads have a broad middle and ragged little banks of gravel.
  for (const [radius, colour] of [
    [11, edge],
    [10, rim],
    [9, trail],
  ]) {
    for (const n of road) {
      const x = (n % WIDTH) * 16 + 8,
        y = Math.floor(n / WIDTH) * 16 + 8;
      oval(x, y, radius, radius, colour);
      if (road.has(n + 1)) r(x, y - radius, 16, radius * 2 + 1, colour);
      if (road.has(n + WIDTH)) r(x - radius, y, radius * 2 + 1, 16, colour);
    }
  }
  for (const n of road) {
    const x = (n % WIDTH) * 16,
      y = Math.floor(n / WIDTH) * 16;
    for (let k = 0; k < 8; k++)
      r(x + random(16), y + random(16), random(4) + 1, 1, random(2) ? air : shade);
    if (paved || random(4) === 0) {
      for (let u = 0; u < 3; u++) {
        const xx = x + random(11),
          yy = y + random(12);
        r(xx, yy, 6, 4, edge);
        r(xx, yy, 5, 3, rim);
        r(xx, yy + 1, 5, 2, trail);
      }
    }
  }
  // Banks are drawn directly from the cells the pathfinder refuses.
  for (let y = 0; y < HEIGHT; y++) {
    const [a, b] = seam[y];
    for (let k = 0; k < 16; k++) {
      const xx = a * 16 + random(3),
        w = (b - a + 1) * 16 - random(3),
        yy = y * 16 + k;
      r(xx - 4, yy, w + 8, 1, deep);
      r(xx - 3, yy, w + 6, 1, edge);
      r(xx - 1, yy, w + 2, 1, light);
      r(xx + 1, yy, w - 2, 1, river);
      r(xx + 1, yy, 3, 1, shade);
      r(xx + w - 4, yy, 3, 1, air);
      if (random(3)) r(xx + 6 + random(w - 15), yy, random(8) + 2, 1, random(2) ? shade : air);
    }
  }
  for (const n of water) {
    const x = n % WIDTH,
      y = Math.floor(n / WIDTH);
    if (
      [0, 1, 4, 6].includes(world.c) &&
      art.lily &&
      x === seam[y][0] &&
      Math.abs(y - 12) > 2 &&
      y !== bridge &&
      random(5) === 0
    )
      ctx.drawImage(art.lily, x * 16 + 3, y * 16);
  }
  const span = (y, train = false) => {
    const [a, b] = seam[y],
      x = (a - 1) * 16,
      Y = y * 16,
      width = (b - a + 3) * 16;
    r(x + 3, Y + 6, width, 17, shadow);
    r(x, Y - 2, width, 20, ink);
    for (let i = x + 1; i < x + width; i += 6) {
      r(i, Y - 1, 5, 18, oak);
      r(i, Y, 1, 15, sunlight);
      r(i, Y + random(11) + 2, 4, 2, cedar);
    }
    for (let j of train ? [2, 12] : [-3, 16]) {
      r(x, Y + j, width, 3, ink);
      r(x, Y + j, width, 1, train ? shell : sunlight);
    }
    if (!train)
      for (let u = 0; u < width; u += 20) {
        r(x + u, Y - 9, 3, 9, cedar);
        r(x + u, Y - 9, 3, 2, bone);
      }
  };
  span(bridge);
  const y = 12 * 16;
  if (vehicle === 'rail' || vehicle === 'horse') span(12, vehicle === 'rail');
  if (vehicle === 'cable') {
    r(15 * 16, y - 27, 8 * 16, 2, ink);
    r(15 * 16, y - 26, 8 * 16, 1, brass);
  }
  for (const p of [board.west, board.east]) {
    const x = p.x * 16;
    if (['ferry', 'glider', 'cable', 'shuttle'].includes(vehicle)) {
      const a = p === board.west ? x - 2 : x - 16;
      r(a, y - 2, 34, 20, cedar);
      for (let j = 0; j < 17; j += 4) {
        r(a, y + j - 1, 34, 3, oak);
        r(a, y + j - 1, 34, 1, sunlight);
        r(a + 2, y + j, 1, 1, ink);
        r(a + 31, y + j, 1, 1, ink);
      }
      for (const u of [a + 1, a + 28]) {
        r(u, y + 11, 4, 7, ink);
        r(u, y + 10, 4, 2, bone);
      }
    }
  }
  for (const obj of board.art) {
    const big = ['house', 'arch', 'tower', 'vault', 'stall', 'desk', 'pool'].includes(obj.type);
    const x = obj.x * 16 + 8,
      y = obj.y * 16 + 12;
    oval(x + 4, y + 1, big ? 23 : 8, big ? 5 : 3, shadow);
    if (big || obj.type === 'crown') oval(x + 10, y - 2, big ? 20 : 12, 6, shade);
  }
}

function foliage(ctx, world, art, x, y, rand, kind) {
  const [, leaf, deep, sun] = world.palette;
  const { r, oval, stroke } = brush(ctx);
  const jewel = tint(deep, leaf, 0.58),
    stone = tint(deep, bone, 0.35),
    pale = tint(leaf, sun, 0.48);
  if (kind === 'rock' && rand(4) !== 0) {
    if (world.c === 0 || world.c === 1) {
      for (let i = 0; i < 3; i++) {
        const u = x - 5 + i * 5,
          v = y - rand(5);
        r(u, v - 4, 2, 5, bone);
        oval(u, v - 5, 3, 2, ink);
        oval(u, v - 6, 3, 2, world.c ? rose : oak);
        r(u - 2, v - 7, 2, 1, sun);
      }
      return;
    }
    if (world.c === 6) {
      for (let i = 0; i < 6; i++) {
        const u = x + i * 2 - 6,
          v = y - 7 - rand(7);
        r(u, v, 1, y - v, deep);
        r(u, v, 1, 5, brass);
        stroke(u, y - 4, u - 3, y - 7, pale);
      }
      return;
    }
    if (world.c === 4) {
      for (let u of [-4, 0, 4]) {
        const yy = y - rand(6) - 7;
        r(x + u, yy, 2, y - yy, rose);
        r(x + u - 2, yy + 3, 6, 2, rose);
        r(x + u - 2, yy, 1, 3, clay);
        r(x + u + 3, yy - 1, 1, 4, clay);
        r(x + u + 1, yy, 1, 2, shell);
      }
      return;
    }
    if (world.c === 7 || world.c === 11) {
      for (let u of [-5, 0, 4]) {
        const h = 7 + rand(9);
        r(x + u - 1, y - h, 4, h, deep);
        r(x + u, y - h + 1, 2, h - 2, jewel);
        r(x + u, y - h + 2, 1, h - 5, sun);
        r(x + u, y - h, 2, 2, shell);
      }
      return;
    }
    if (world.c === 5) {
      oval(x, y - 3, 8, 4, ink);
      oval(x, y - 5, 7, 3, deep);
      r(x - 4, y - 6, 7, 1, clay);
      r(x - 2, y - 7, 3, 1, brass);
      r(x - 1, y - 8, 1, 2, shell);
      return;
    }
    if ([9, 10].includes(world.c)) {
      r(x - 7, y - 11, 14, 12, ink);
      r(x - 6, y - 10, 12, 9, world.c === 9 ? viridian : oak);
      r(x - 5, y - 9, 10, 2, brass);
      stroke(x - 4, y - 6, x + 4, y - 2, ink);
      return;
    }
  }
  if (kind === 'rock') {
    const h = 4 + rand(5);
    for (let j = 0; j < h; j++) {
      const a = Math.min(7, 3 + j);
      r(x - a, y - h + j, 2 * a + 1, 1, ink);
      r(x - a + 1, y - h + j, 2 * a - 1, 1, j < 2 ? pale : deep);
      if (j > 1) r(x - a + 1, y - h + j, Math.max(1, a - 1), 1, stone);
    }
    r(x - 4, y - h, 5, 1, sun);
    r(x + 6, y - 2, 3, 2, stone);
    return;
  }
  if (kind === 'shrub') {
    if (art.flowers && [0, 1, 6].includes(world.c) && rand(3) === 0) {
      ctx.drawImage(art.flowers, x - 8, y - 15);
      return;
    }
    for (let j = 0; j < 7; j++) {
      const xx = x + rand(14) - 7,
        h = rand(7) + 3;
      stroke(xx, y, xx + (j % 2 ? 2 : -2), y - h, deep);
      r(xx - 1, y - h, 2, 3, j % 3 ? sun : bone);
    }
    return;
  }
  if ((world.c === 2 || world.c === 4 || world.type === 'Mangroves') && art.palm && rand(10) < 5) {
    ctx.drawImage(art.palm, x - 24, y - 61);
    return;
  }
  if ([0, 1, 6].includes(world.c)) {
    r(x - 3, y - 24, 7, 24, ink);
    r(x - 2, y - 23, 4, 22, cedar);
    r(x - 2, y - 17, 2, 15, oak);
    if (world.type === 'Taiga') {
      for (let j = 0; j < 3; j++) {
        for (let h = 0; h < 14; h++) {
          const a = (1 + (h * 3) / 4) | 0,
            top = y - 19 - j * 8 + h;
          r(x - a, top, 2 * a + 1, 1, deep);
          r(x - a + 1, top, a, 1, jewel);
          r(x - a + 1, top, 1, 1, pale);
        }
      }
    } else if (world.type === 'Bamboo groves') {
      for (let k = -1; k <= 1; k++) {
        const xx = x + k * 4,
          top = y - rand(8) - 28;
        r(xx - 1, top, 3, y - top, deep);
        for (let h = top; h < y - 7; h += 7) {
          r(xx - 1, h, 1, 5, pale);
          r(xx, h, 3, 1, jewel);
          stroke(xx, h, xx - 5, h - 2, sun);
        }
      }
    } else {
      for (const [u, v, a, b] of [
        [0, 18, 13, 8],
        [-7, 19, 8, 7],
        [6, 22, 8, 7],
        [-1, 26, 10, 8],
      ]) {
        oval(x + u, y - v, a, b, ink);
        oval(x + u, y - v - 1, a - 1, b - 1, deep);
        oval(x + u - 1, y - v - 3, a - 3, b - 2, jewel);
        for (let j = 0; j < 13; j++) {
          const xx = (x + u + rand(a + 1) - a / 2) | 0,
            yy = y - v - rand(b) - 1;
          r(xx, yy, rand(4) + 2, 2, j % 4 ? leaf : pale);
        }
        if (world.c === 0 || world.c === 6) r(x + u - 3, y - v, 2, 2, rand(2) ? rose : brass);
      }
    }
  } else if (world.c === 8) {
    for (let j = 0; j < 5; j++) {
      const u = x + rand(15) - 7,
        v = y - rand(7) - 3;
      oval(u, v, 5, 4, deep);
      oval(u, v - 1, 5, 3, sun);
      oval(u - 1, v - 3, 3, 2, shell);
    }
  } else if ([9, 10, 11].includes(world.c)) {
    const h = rand(12) + 16;
    r(x - 7, y - h, 14, h, ink);
    r(x - 6, y - h + 1, 10, h - 2, deep);
    for (let k = 5; k < h - 2; k += 5)
      for (let j = -4; j < 4; j += 4) r(x + j, y - h + k, 2, 2, rand(3) ? sun : jewel);
    r(x - 7, y - h, 14, 2, pale);
    r(x - 7, y - h + 2, 14, 1, brass);
    if (rand(3) === 0) {
      r(x + 3, y - h - 7, 1, 7, deep);
      r(x + 2, y - h - 7, 3, 2, rose);
    }
  } else {
    const h = world.c === 2 ? 10 + rand(6) : 14 + rand(17);
    for (let j = 0; j < h; j++) {
      const w = Math.min(8, 1 + Math.floor(j / 2.2));
      r(x - w, y - h + j, 2 * w + 1, 1, deep);
      r(x - w + 1, y - h + j, w, 1, world.c === 7 ? pale : stone);
      if (j < h / 3)
        r(x - w + 1, y - h + j, Math.max(1, w), 1, [3, 8].includes(world.c) ? shell : sun);
    }
    for (let j = 0; j < 4; j++) r(x + rand(5), y - rand(8), 2, 1, jewel);
  }
}
function landmark(ctx, obj, board, art, regional) {
  const { site, world } = board;
  const x = obj.x * 16 + 8,
    y = obj.y * 16 + 14;
  const random = seeded(site.seed + col(obj.x, obj.y));
  const { r, oval, stroke } = brush(ctx);
  const [river] = world.palette;
  const trim = [viridian, oak, rose, jade, navy, clay][world.id % 6];
  const entry = (x, y) => {
    oval(x, y - 12, 6, 6, cedar);
    r(x - 6, y - 12, 13, 12, cedar);
    oval(x, y - 12, 5, 5, ink);
    r(x - 5, y - 12, 11, 12, ink);
    r(x - 4, y - 12, 5, 12, oak);
    r(x - 4, y - 13, 1, 12, sunlight);
    r(x - 1, y - 7, 1, 2, brass);
    r(x - 8, y, 17, 2, cedar);
    r(x - 8, y, 17, 1, bone);
  };
  const column = (cx, h) => {
    r(cx - 4, y - h, 9, h, ink);
    r(cx - 3, y - h, 7, h - 1, sunlight);
    r(cx - 3, y - h, 3, h - 1, bone);
    for (let i = 0; i < h - 3; i += 7) r(cx - 3, y - h + i, 7, 1, oak);
    for (let i of [y - h, y - 4]) {
      r(cx - 5, i, 11, 4, ink);
      r(cx - 4, i + 1, 9, 2, trim);
      r(cx - 4, i + 1, 7, 1, bone);
    }
  };
  const dome = (cx, cy, rx, ry) => {
    for (let j = 0; j <= ry; j++) {
      const w = Math.round(rx * Math.sqrt(1 - (j / ry) ** 2));
      r(cx - w, cy - j, w * 2 + 1, 1, ink);
      if (w > 0) r(cx - w + 1, cy - j, w * 2 - 1, 1, trim);
      if (w >= 3) r(cx - w + 2, cy - j, Math.max(1, (w / 2) | 0), 1, tint(trim, bone, 0.3));
      if (w >= 2) r(cx, cy - j, 1, 1, sunlight);
    }
    r(cx - 1, cy - ry - 4, 3, 5, brass);
    r(cx - 2, cy - ry - 4, 5, 1, bone);
  };
  const awning = (x, y) => {
    for (let h = 0; h < 7; h++) {
      r(x - 14 - h, y + h, 29 + 2 * h, 1, ink);
      for (let u = -3; u < 4; u++) {
        const a = Math.round((27 + h * 2) / 7);
        r(x + u * a - (a >> 1), y + h, a, 1, u % 2 ? trim : bone);
      }
    }
    r(x - 20, y + 7, 41, 2, cedar);
    r(x - 19, y + 7, 38, 1, sunlight);
  };
  const cast = (row, xx, yy) => {
    if (art.cast) ctx.drawImage(art.cast, 0, row * 24, 16, 24, xx - 8, yy - 24, 16, 24);
  };
  switch (obj.type) {
    case 'house': {
      if (regional) return fieldHouse(ctx, art, world, x, y);
      r(x - 23, y - 38, 47, 38, ink);
      r(x - 22, y - 36, 44, 35, sunlight);
      r(x - 20, y - 35, 39, 32, bone);
      if (art.wall) ctx.drawImage(art.wall, 17, 45, 42, 31, x - 21, y - 32, 42, 31);
      for (let i = 0; i < 3; i++) {
        r(x - 23, y - 42 + i * 3, 47, 3, ink);
        r(x - 22, y - 42 + i * 3, 45, 2, i === 1 ? trim : bone);
      }
      for (let j = -18; j <= 18; j += 9) {
        r(x + j - 2, y - 45, 6, 5, ink);
        r(x + j - 1, y - 45, 4, 4, bone);
      }
      dome(x, y - 43, 12, 9);
      entry(x, y);
      awning(x, y - 30);
      if (art.pot) ctx.drawImage(art.pot, x - 23, y - 15);
      cast(25 + world.c, x + 15, y);
      break;
    }
    case 'arch': {
      column(x - 13, 21);
      column(x + 13, 25);
      for (let h = 0; h < 7; h++) {
        const a = x - 17 + h,
          b = y - 20 - h;
        r(a, b, 7, 3, ink);
        r(a, b, 5, 2, bone);
        r(x + 9 - h, b - 4, 8, 2, ink);
        r(x + 9 - h, b - 4, 6, 1, bone);
      }
      for (let j = 0; j < 9; j++) {
        const u = random(16) - 8,
          v = random(6);
        r(x + u, y - v, 4, 2, cedar);
        r(x + u, y - v, 2, 1, sunlight);
      }
      break;
    }
    case 'tower': {
      column(x - 13, 18);
      column(x + 13, 18);
      r(x - 10, y - 46, 21, 45, ink);
      r(x - 9, y - 45, 19, 44, sunlight);
      r(x - 8, y - 43, 14, 41, bone);
      entry(x, y);
      r(x - 12, y - 28, 25, 4, ink);
      r(x - 11, y - 28, 23, 2, trim);
      r(x - 13, y - 46, 27, 4, ink);
      r(x - 12, y - 46, 25, 2, brass);
      for (let j = -1; j < 2; j++) {
        r(x + 6 * j - 2, y - 40, 4, 9, ink);
        r(x + 6 * j - 1, y - 39, 2, 6, brass);
      }
      dome(x, y - 46, 11, 10);
      break;
    }
    case 'vault':
      r(x - 21, y - 25, 43, 25, ink);
      r(x - 20, y - 24, 41, 23, trim);
      column(x - 18, 33);
      column(x + 18, 33);
      for (let i = 0; i < 12; i++) r(x - i - 4, y - 35 + i, 9 + i * 2, 1, i % 3 ? trim : sunlight);
      entry(x, y);
      for (let u of [-10, 10]) {
        r(x + u - 1, y - 14, 3, 9, brass);
        r(x + u, y - 15, 1, 11, bone);
      }
      break;
    case 'pool':
      oval(x, y - 10, 23, 11, ink);
      oval(x, y - 12, 22, 10, bone);
      oval(x, y - 12, 19, 8, river);
      oval(x, y - 13, 17, 6, pool);
      for (let a of [-2, 3]) r(x + a, y - 14 + a, 5, 1, shell);
      if (art.reeds) ctx.drawImage(art.reeds, x - 22, y - 22);
      if (art.lily) ctx.drawImage(art.lily, x + 5, y - 19);
      break;
    case 'stall':
      if (regional) return fieldStation(ctx, art, world, x, y);
      if (art.stall) {
        ctx.drawImage(art.stall, x - 24, y - 48);
        if (world.c !== 0) awning(x, y - 42);
      } else {
        column(x - 16, 29);
        column(x + 16, 29);
        awning(x, y - 32);
      }
      cast(46 + world.c, x - 4, y - 3);
      r(x - 16, y - 7, 33, 8, cedar);
      r(x - 15, y - 6, 30, 5, oak);
      r(x - 16, y - 9, 33, 3, bone);
      for (let j = -12; j < 4; j += 6) r(x + j, y - 11, 4, 2, trim);
      if (art.basket) ctx.drawImage(art.basket, x + 4, y - 23);
      break;
    case 'desk':
      cast(66 + world.c, x + 6, y - 4);
      r(x - 16, y - 8, 4, 8, ink);
      r(x + 10, y - 8, 4, 8, ink);
      r(x - 18, y - 14, 35, 9, ink);
      r(x - 17, y - 13, 33, 7, oak);
      r(x - 16, y - 13, 30, 3, sunlight);
      r(x - 9, y - 14, 11, 6, shell);
      r(x - 8, y - 12, 8, 1, cedar);
      r(x + 5, y - 13, 6, 5, bone);
      if (art.lamp) ctx.drawImage(art.lamp, x - 24, y - 32);
      break;
    case 'haven': {
      r(x - 24, y - 24, 48, 25, ink);
      r(x - 23, y - 23, 46, 21, sunlight);
      r(x - 22, y - 22, 44, 19, cedar);
      for (let h = 0; h < 3; h++) {
        r(x - 21, y - 21 + h * 6, 42, 4, oak);
        for (let j = 0; j < 6; j++) r(x - 18 + j * 7, y - 20 + h * 6, 2, 1, bone);
      }
      for (let u of [-22, 20]) {
        r(x + u, y - 36, 3, 29, ink);
        r(x + u, y - 36, 1, 28, brass);
      }
      r(x - 22, y - 36, 44, 2, ink);
      if ([2, 3, 8].includes(world.c))
        for (let u = 0; u < 7; u++) r(x - 21 + u * 6, y - 35, 5, 8, u % 2 ? trim : bone);
      if ([5, 7, 11].includes(world.c))
        for (let u of [-12, 0, 12]) {
          r(x + u - 1, y - 35, 3, 6, ink);
          r(x + u - 2, y - 30, 5, 4, brass);
        }
      break;
    }
    case 'gauge':
      r(x - 4, y - 24, 9, 24, ink);
      r(x - 3, y - 23, 7, 22, bone);
      r(x, y - 22, 3, 21, pool);
      for (let j = 0; j < 5; j++) r(x - 3, y - 4 * j - 4, 3, 1, cedar);
      r(x - 6, y - 26, 13, 4, ink);
      r(x - 5, y - 25, 11, 2, brass);
      break;
    case 'signal': {
      const sign = obj.tag === 'west' ? 1 : -1;
      r(x - 1, y - 24, 3, 24, ink);
      r(x, y - 24, 1, 23, sunlight);
      r(x - 9, y - 22, 19, 10, cedar);
      r(x - 8, y - 21, 17, 8, trim);
      r(x - 5, y - 17, 11, 1, bone);
      stroke(x + sign * 5, y - 17, x + sign * 2, y - 20, brass);
      stroke(x + sign * 5, y - 17, x + sign * 2, y - 14, brass);
      r(x - 2, y - 27, 5, 5, ink);
      r(x - 1, y - 26, 3, 3, brass);
      if (art.lamp) ctx.drawImage(art.lamp, x - 8 - sign * 10, y - 32);
      break;
    }
    default:
      foliage(ctx, world, art, x, y, random, obj.type);
  }
}

export function prepare(board, art, regional = true) {
  const land = canvas(totalWidth, totalHeight);
  base(board, land.getContext('2d'), art);
  const layers = [];
  for (let y = 0; y < HEIGHT; y++) {
    const line = canvas(totalWidth, 80),
      ctx = line.getContext('2d');
    ctx.translate(0, 64 - y * 16);
    for (const obj of board.art)
      if (obj.y === y && !(regional && replaceCrown(board.world, obj)))
        landmark(ctx, obj, board, art, regional);
    layers.push(line);
  }
  const scene = { board, land, layers, art };
  return regional ? streetscape(scene) : scene;
}

const horse = [
  '     iiiii                      ',
  '    ibbbbii                     ',
  '   ibbbbbbii                    ',
  '  ibbbbbbbbii                   ',
  ' ibbbbbbbbbbi                   ',
  'ibbbbbibbbbbii    ii            ',
  'ibbbbiibbbbbbi iiiii            ',
  ' iiiiiiibbbbbiiiccci iiiiiiiii  ',
  '      ibbbbbbbbcccccibbbbbbbbbii',
  '      ibbbbbbbcccccccbbbbbbbbbbi',
  '      ibbbbbbbcccccacbbbbbbbbibi',
  '      ibbbbbbbbbaaaabbbbbbbbbi i',
  '      ibbbbbbbbbbbbbbbbbbbbbbi i',
  '       ibbbbbbbbbbbbbbbbbbbbi  i',
  '        iibbbiiiiiiiiiiibbbi   i',
  '         ibbi ibbi     ibbbi   i',
  '         ibbi  ibi     ibibi    ',
  '          ibi  ibi     ibibi    ',
  '          ibi  ibi     ibiibi   ',
  '          ibi  iii     ibiibi   ',
  '          iii          iiiiii   ',
];
const camel = [
  '     iiii                       ',
  ' iiiibbbbi                      ',
  'ibbbbbbbbi                      ',
  'iaaaabbbbi                      ',
  ' iiiiiibbbi                     ',
  '      ibbbi        iiii         ',
  '      ibbbi      iiaaaai        ',
  '      ibbbi    iiaaaaaaai       ',
  '      ibbbi  iiaaaaccccaai      ',
  '      ibbbi iiaaacccccccaiii    ',
  '      ibbbiiiaaaacccccccaaaai   ',
  '      ibbbbaaaaaacccccccaaaabi  ',
  '      ibbbbaaaaaacccccccaaaabii ',
  '       ibbbaaaaaaaabababaaaabi i',
  '        ibbbaaaaaaaaaaaaabbbi  i',
  '         ibbbiiiiiiiiiiiibbbi  i',
  '          ibi ibbi      ibibi  i',
  '          ibi  ibi      ibibi   ',
  '          ibi  ibi      ibibi   ',
  '          ibi  ibi     ibi ibi  ',
  '          ibi ibi      ibi ibi  ',
  '         iibi ibi      ibi ibi  ',
  '         iiii iii     iiii iii  ',
];
const horsePalette = { i: ink, b: oak, c: viridian, a: brass };
export function vehicle(ctx, x, y, mode, left, phase, pennant) {
  const { r, oval, stroke } = brush(ctx);
  ctx.save();
  ctx.translate(x, y);
  if (!left) ctx.scale(-1, 1);
  oval(0, 2, 18, 4, shadow);
  switch (mode) {
    case 'camel':
    case 'horse': {
      const animal = mode === 'camel' ? camel : horse;
      for (const [rowIndex, row] of animal.entries()) {
        for (let i = 0; i < row.length; i++) {
          const tone = horsePalette[row[i]];
          const stride = rowIndex >= 16 && phase % 2 ? (i < 13 || i === 25 ? -1 : 1) : 0;
          if (tone) r(i - 16 + stride, rowIndex - (animal.length - 1), 1, 1, tone);
        }
      }
      break;
    }
    case 'ferry':
    case 'ship':
      for (let j = 0; j < 6; j++) {
        r(-23 + j, -7 + j, 46 - 2 * j, 1, ink);
        r(-22 + j, -7 + j, 44 - 2 * j, 1, j % 2 ? oak : cedar);
      }
      r(-22, -9, 42, 3, sunlight);
      r(-19, -9, 37, 1, cedar);
      stroke(-22, -9, -26, -13, ink);
      stroke(19, -9, 24, -12, ink);
      if (mode === 'ship') {
        r(9, -35, 2, 27, cedar);
        const colour =
          pennant === 'color_green' ? viridian : pennant === 'color_blue' ? pool : clay;
        r(9, -38, 9, 4, colour);
        r(12, -38, 2, 4, bone);
        for (let j = 0; j < 22; j++) r(11, -34 + j, 1 + (j >> 1), 1, j % 5 ? bone : colour);
      }
      break;
    case 'cable':
      r(-2, -27, 4, 9, cedar);
      r(-11, -22, 22, 20, ink);
      r(-10, -20, 20, 15, viridian);
      r(-8, -19, 16, 10, navy);
      r(-11, -22, 22, 2, brass);
      break;
    case 'glider':
      for (let j = 0; j < 11; j++) {
        const w = 23 - j;
        r(-w, -19 + j, w * 2 + 1, 1, ink);
        r(-w + 1, -19 + j, w * 2 - 1, 1, j % 4 ? bone : rose);
      }
      stroke(-20, -15, 0, 0, ink);
      stroke(20, -15, 0, 0, ink);
      break;
    default:
      r(-19, -17, 38, 15, ink);
      r(-17, -16, 34, 10, viridian);
      r(-15, -15, 29, 7, navy);
      r(-17, -6, 34, 4, clay);
      r(-19, -20, 38, 4, brass);
      if (mode === 'rail')
        for (let j of [-11, 11]) {
          oval(j, -1, 4, 4, ink);
          oval(j, -1, 2, 2, oak);
        }
      else r(-22, -4, 44, 2, pool);
  }
  ctx.restore();
}
function avatar(ctx, art, view) {
  const x = Math.round(view.x * 16 + 8),
    y = Math.round(view.y * 16 + 14);
  const { r, oval } = brush(ctx);
  let yy = y;
  const mode = view.vehicle || view.mount;
  if (mode) {
    vehicle(ctx, x, y, mode, view.dir === 'left', view.slot || 0, view.pennant);
    yy -=
      mode === 'camel' ? 14 : mode === 'horse' ? 9 : mode === 'ship' || mode === 'ferry' ? 6 : 2;
  } else oval(x + 1, y, 7, 2, shadow);
  if (art.cast) {
    drawPerson(
      ctx,
      art.cast,
      view.row || 0,
      x - 8,
      yy - 24,
      view.dir,
      mode ? 0 : view.slot || 0,
      mode === 'horse' || mode === 'camel'
    );
  } else {
    r(x - 4, yy - 18, 9, 17, ink);
    r(x - 3, yy - 14, 7, 10, clay);
    r(x - 5, yy - 20, 11, 6, bone);
  }
  if (['ferry', 'ship', 'cable', 'rail', 'shuttle'].includes(mode)) {
    r(x - 12, y - 9, 24, 5, cedar);
    r(x - 12, y - 9, 24, 2, brass);
  }
}
export function camera(view) {
  return {
    x: Math.round(
      Math.max(0, Math.min(totalWidth - screenWidth, (view.x + 0.5) * 16 - screenWidth / 2))
    ),
    y: Math.round(
      Math.max(0, Math.min(totalHeight - screenHeight, (view.y + 0.5) * 16 - screenHeight / 2))
    ),
  };
}
export function render(surface, scene, view) {
  const { board, land, layers, art } = scene;
  const { site, world } = board;
  const { weather } = weatherAt(world, site, view.turn);
  const { frame = 0, turn } = view;
  const dark = [7, 9, 11].includes(world.c) || turn % 4 === 3;
  const ctx = surface.getContext('2d'),
    cam = camera(view);
  const { r, oval, stroke } = brush(ctx);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(-cam.x, -cam.y);
  ctx.drawImage(land, 0, 0);
  for (let i = 0; i < 48; i++) {
    const y = (i * 73 + Math.floor(frame / 4)) % totalHeight;
    const x = board.seam[Math.floor(y / 16)][0] * 16 + 5 + ((i * 29) % 46);
    if (Math.abs(y - board.bridge * 16 - 8) > 12 && Math.abs(y - 200) > 13)
      r(x, y, 3 + (i % 5), 1, i % 2 ? air : mist);
  }
  for (const p of view.path || []) {
    oval(p.x * 16 + 8, p.y * 16 + 8, 2, 2, ink);
    oval(p.x * 16 + 8, p.y * 16 + 8, 1, 1, bone);
  }
  if (view.cache) {
    const x = board.cache.x * 16 + 8,
      y = board.cache.y * 16 + 8;
    r(x - 6, y - 6, 12, 9, ink);
    r(x - 5, y - 5, 10, 7, oak);
    r(x - 5, y - 4, 10, 1, sunlight);
    r(x - 1, y - 3, 2, 3, brass);
    if (!view.claimed) r(x - 2, y - 9 - ((frame >> 4) % 2), 5, 2, shell);
  }
  for (let i = 0; i < HEIGHT; i++) {
    if (i * 16 + 16 >= cam.y && i * 16 - 64 <= cam.y + screenHeight)
      ctx.drawImage(layers[i], 0, i * 16 - 64);
    if (view.restored && i === board.haven.y - 1) {
      const x = board.haven.x * 16 + 8,
        y = board.haven.y * 16 - 2;
      for (let u = -18; u <= 18; u += 6) {
        for (let v of [-6, -13, -19]) {
          r(x + u, y + v - 3, 1, 4, jade);
          r(x + u - 1, y + v - 2, 3, 2, viridian);
          r(x + u - 1, y + v - 5, 3, 3, v === -6 ? rose : brass);
          r(x + u, y + v - 5, 1, 1, shell);
        }
      }
    }
    if (scene.built) onStreet(ctx, scene, view, i);
    if (i === Math.round(view.y)) avatar(ctx, art, view);
  }
  if (dark || weather !== 'Clear') {
    r(cam.x, cam.y, screenWidth, screenHeight, dark ? night : cloud);
    if (dark) {
      for (const p of [board.inn, board.west, board.east, ...board.pins.slice(0, 5)]) {
        const x = p.x * 16 + 8,
          y = p.y * 16 - 16;
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 31);
        halo.addColorStop(0, glow);
        halo.addColorStop(1, 'transparent');
        r(x - 31, y - 31, 62, 62, halo);
      }
    }
    if (weather !== 'Clear') {
      for (let i = 0; i < 65; i++) {
        const x = cam.x + ((i * 83 + Math.floor(frame / 2)) % screenWidth),
          y = cam.y + ((i * 43 + frame * (weather === 'Rain' ? 3 : 1)) % screenHeight);
        if (weather === 'Rain' || weather === 'Electrical storm') stroke(x, y, x - 1, y + 4, mist);
        else if (weather === 'Fog') r(x, y, 20, 2, air);
        else if (weather === 'Dust storm' || weather === 'Heat wave') r(x, y, 6, 1, air);
        else if (weather === 'Meteor shower') stroke(x, y, x - 2, y + 3, brass);
        else r(x, y, 2, 2, weather === 'Ash fall' ? shadow : mist);
      }
    }
  }
  // The next stop gets a single unobtrusive marker on its approach square.
  const target = view.target;
  if (target && Math.hypot(target.x - view.x, target.y - view.y) > 0.5) {
    const x = target.x * 16 + 8,
      y = target.y * 16 + 3 - ((frame >> 4) % 2);
    for (let i = 0; i < 6; i++) {
      r(x - 5 + i, y + i, 11 - 2 * i, 1, ink);
      if (i < 4) r(x - 3 + i, y + i + 1, 7 - 2 * i, 1, brass);
    }
  }
  if (view.flags) {
    const h = board.pins[0],
      x = h.x * 16 + 8,
      y = h.y * 16 - 55;
    for (let i = 0; i < 7; i++)
      for (let a = 0; a < 5; a++)
        r(x - 21 + i * 6 + (a >> 1), y + a, 5 - a, 1, i % 2 ? brass : rose);
  }
  ctx.restore();
}
