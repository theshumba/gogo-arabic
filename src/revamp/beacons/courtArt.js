import { hasGround } from './grounds/maps.js';
import { paintStadium } from './circuit/stadium.js';
import { secondSeat, bonusValue } from './circuit/rules.js';

import { lanes, camps, bases, palms, xy, plots, cols, rows, square, streams } from './court.js';

const files = 'people palm flower flower2 evening-lantern-post date-basket spring-lily'.split(' ');
let pending;
export function loadArt() {
  if (!pending)
    pending = Promise.all(
      files.map(async (name) => {
        const img = new Image();
        img.src = import.meta.env.BASE_URL + 'assets/opening/' + name + '.png';
        await img.decode();
        return [name, img];
      })
    )
      .then((entries) => Object.fromEntries(entries))
      .catch((error) => {
        pending = null;
        throw error;
      });
  return pending;
}
const colours = {
  ink: '#342637',
  edge: '#432c30',
  plank: '#99604a',
  stone: '#926455',
  clay: '#c07c55',
  panel: '#f2c67d',
  sand: '#e6ac68',
  path: '#f5c779',
  dust: '#ffc981',
  light: '#ffecb1',
  darkGrass: '#467342',
  shadow: '#4e35284c',
  midGrass: '#669a50',
  grass: '#90b447',
  blade: '#bbd769',
  shade: '#54404455',
  darkWater: '#165f74',
  blue: '#0e9eab',
  foam: '#a5f5cb',
  glow: '#ffdf8f',
  sail: '#fff4cf',
  sun: '#ffbf22',
  tide: '#4bd4fc',
  red: '#f27c68',
  leaf: '#99e554',
  iris: '#db86fd',
  pale: '#fffadc',
  terrace: '#705345',
  bunting: '#c6533b',
  area: '#fff8c330',
  rose: '#c74b48',
  dusk: '#602e3329',
  evening: '#3528524c',
  haze: '#c58a392b',
  showers: '#53779016',
  frost: '#e0f1ff42',
  flake: '#f9feffce',
};
export const silks = ['sun', 'tide', 'red', 'leaf', 'iris', 'pale'];
const tint = (id) => silks[id] ?? 'sail';
const point = (p) => xy(p).map((n) => n * square);
function brushes(g, art) {
  const box = (x, y, w, h, c) => {
    g.fillStyle = colours[c];
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sprite = (key, x, y, u = 0, v = 0, w = art[key].width, h = art[key].height) =>
    g.drawImage(art[key], u, v, w, h, Math.round(x), Math.round(y), w, h);
  const edge = (x, y, w, h, c, bg = 'ink') => {
    box(x, y, w, h, bg);
    box(x + 1, y + 1, w - 2, h - 2, c);
  };
  const disc = (x, y, r, h, c) => {
    for (let i = -h; i <= h; i++) {
      const d = Math.round(r * Math.sqrt(1 - (i / h) ** 2));
      box(x - d, y + i, d * 2 + 1, 1, c);
    }
  };
  return { box, sprite, edge, disc };
}
const boards = new Map();
function field(art, season) {
  if (boards.has(season)) return boards.get(season);
  const board = document.createElement('canvas');
  board.width = cols * square;
  board.height = rows * square;
  const g = board.getContext('2d');
  g.imageSmoothingEnabled = false;
  const { box, edge, disc, sprite } = brushes(g, art);
  let seed = 8321 + season;
  const rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * seed) / 4294967296);
  };
  const grass = ['grass', 'blade', 'midGrass', 'midGrass'][season];
  box(0, 0, 400, 240, grass);
  for (let i = 0; i < 1900; i++) {
    const x = rand(400),
      y = rand(240);
    box(x, y, 1 + rand(3), 1, i % 2 ? 'midGrass' : 'blade');
    if (i % 12 === 0) {
      box(x, y - 1, 1, 3, 'darkGrass');
      box(x + 2, y - 2, 1, 3, 'midGrass');
      box(x + 2, y - 2, 1, 1, 'light');
    }
  }
  // Raked sand for the three lanes. The camp routes are narrower.
  for (const x of [39, 104, 200, 296, 360]) {
    for (let y = 48; y < 193; y++) {
      const d = 10 + rand(4);
      box(x - d, y, 2 * d, 1, 'clay');
      box(x - d + 2, y, d * 2 - 4, 1, 'sand');
      box(x - 6 + rand(13), y, 1 + rand(2), 1, 'path');
    }
  }
  for (const lane of lanes) {
    const [, y] = point(lane.cell);
    for (let x = 8; x < 392; x++) {
      const offset = rand(3),
        h = 36 + rand(4);
      box(x, y - 12 + offset, 1, h, 'clay');
      box(x, y - 10 + offset, 1, h - 4, 'sand');
      box(x, y - 7 + rand(3), 1, 29, 'path');
      box(x, y - 6 + rand(25), 1, 1, x % 3 ? 'dust' : 'light');
    }
    for (let i = 0; i < 14; i++) {
      const x = 21 + i * 26;
      box(x, y + 8, 9, 1, 'sand');
      box(x + 1, y + 9, 6, 1, 'light');
    }
    for (const x of [71, 299])
      for (const v of [y - 9, y + 21]) {
        box(x, v, 32, 3, 'clay');
        box(x, v, 32, 2, 'light');
        for (let d = 0; d < 4; d++) box(x + 8 * d, v, 2, 2, 'sand');
      }
    disc(200, y + 8, 42, 20, 'clay');
    disc(200, y + 8, 40, 19, 'panel');
    disc(200, y + 8, 37, 17, 'path');
  }
  for (const [a, b] of streams) {
    const x = a * 16,
      y = b * 16;
    edge(x, y, 48, 16, 'blue', 'stone');
    box(x + 2, y + 1, 44, 3, 'darkWater');
    box(x + 3, y + 14, 42, 1, 'foam');
    sprite('spring-lily', x + 4, y + 1);
    for (let i = 0; i < 3; i++) {
      box(x + i * 16, y - 1, 15, 2, 'panel');
      box(x + i * 16, y + 15, 15, 1, 'clay');
    }
  }
  for (const [x, y] of palms) {
    disc(x * 16 + 8, y * 16 + 13, 10, 3, 'midGrass');
    if (y === 14) sprite('flower', x * 16 + 13, y * 16 - 3);
  }
  // A low timber stand and pennants at the edge of the pitch.
  for (let x = 0; x < 400; x += 16) {
    box(x, 0, 16, 29, 'terrace');
    box(x, 13, 15, 7, 'clay');
    box(x, 13, 15, 1, 'panel');
    box(x, 22, 15, 6, 'stone');
    box(x, 22, 15, 1, 'sand');
    const c = x < 185 ? 'sun' : x > 205 ? 'tide' : 'sail';
    for (let j = 0; j < 7; j++) box(x + 2 + j, 2, 12 - 2 * j, 11 - j, c);
    if (x % 48 === 0) {
      edge(x, 7, 5, 24, 'plank');
      box(x + 1, 7, 3, 2, 'light');
    }
    if (x % 64 === 16) sprite('evening-lantern-post', x, -3);
    if (x % 64 === 0) sprite('flower2', x, 13);
    edge(x, 225, 18, 6, 'plank');
    box(x, 226, 16, 1, 'panel');
    if (x % 32 === 0) {
      edge(x, 222, 6, 15, 'stone');
      box(x + 1, 223, 4, 2, 'panel');
    } else sprite('flower', x, 224);
  }
  for (const x of [0, 384]) {
    for (let y = 24; y < 224; y += 16) {
      edge(x + 3, y, 10, 17, 'stone');
      box(x + 4, y + 2, 8, 2, 'sand');
      box(x + 4, y + 5, 2, 9, 'clay');
      if (y % 48 === 24) sprite('flower2', x, y - 1);
    }
  }
  for (let team = 0; team < 2; team++) {
    const [x, y] = point(bases[team]);
    for (let j = -2; j <= 2; j++) {
      edge(x, y + 16 * j, 16, 16, 'stone');
      box(x + 1, y + 16 * j + 1, 14, 2, 'light');
      box(x + 3, y + 16 * j + 4, 10, 8, tint(team));
      box(x + 6, y + 16 * j + 5, 4, 6, 'sail');
    }
  }
  boards.set(season, board);
  return board;
}

export function paint(canvas, art, s, frame = 0, t = 1, selected = 0) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  if (s.meet) paintStadium(g, s, frame, selected);
  else g.drawImage(field(art, s.season), 0, 0);
  const { box, disc, edge, sprite } = brushes(g, art);
  const layers = [];
  const layer = (depth, fn) => layers.push([depth, fn]);
  if (!s.meet) for (const [x, y] of palms) layer(0, () => sprite('palm', x * 16 - 16, y * 16 - 40));
  if (!hasGround(s.config))
    for (const [a, b] of streams)
      for (let i = 0; i < 3; i++)
        box(16 * a + 3 + ((i * 11 + frame) % 38), b * 16 + 5 + i * 3, 4, 1, 'foam');
  for (const [i, label] of camps.entries()) {
    const [x, y] = point(label.cell),
      ready = !s.stock[i];
    disc(x + 8, y + 10, 13, 6, 'stone');
    disc(x + 8, y + 9, 12, 6, 'light');
    disc(x + 8, y + 9, 11, 5, 'plank');
    if (!ready) {
      box(x + 3, y + 8, 10, 2, 'shadow');
      box(
        x + 3,
        y + 8,
        Math.round(
          10 * (1 - s.stock[i] / (s.weather === 'Rain' && label.type === 'spring' ? 30 : 40))
        ),
        2,
        'sail'
      );
      continue;
    }
    if (label.type === 'market') sprite('date-basket', x, y - 2);
    else {
      edge(x + 2, y + 1, 12, 10, 'blue');
      box(x + 3, y + 2, 10, 2, 'foam');
      box(x + 5, y - 3, 6, 4, 'blue');
      box(x + 6, y - 5, 3, 3, 'foam');
    }
    box(x + 7, y - 7 + (frame % 12 < 6 ? 1 : 0), 2, 2, 'sail');
  }
  const actor = s.people[selected];
  if (actor && actor.goal != null) {
    const [a, b] = point(actor.goal);
    const y = b + 9;
    for (let i = 0; i < 4; i++) {
      box(a + 4 - i, y - 3 + i, 2, 2, 'sail');
      box(a + 10 + i, y - 3 + i, 2, 2, 'sail');
    }
  }
  for (const [i, tower] of s.towers.entries()) {
    const side = tower.owner,
      lit = i === s.hot && bonusValue(s) > 1;
    const [x, y] = point(lanes[i].cell);
    for (const p of plots[i]) {
      const [a, b] = point(p);
      box(a, b, 16, 16, 'area');
      for (const [d, x0, y0, w, h] of [
        [1, 15, 0, 1, 16],
        [-1, 0, 0, 1, 16],
        [cols, 0, 15, 16, 1],
        [-cols, 0, 0, 16, 1],
      ]) {
        if (!plots[i].includes(p + d) && ((p + d) % cols !== 12 || Math.abs(d) === cols)) {
          box(a + x0, b + y0, w, h, 'stone');
          box(a + x0, b + y0, Math.min(10, w), Math.min(10, h), tint(side));
        }
      }
    }
    const onBridge = s.people.some((p) => p.pos + cols === lanes[i].cell);
    layer(onBridge ? y - 20 : y + 12, () => {
      disc(x + 8, y + 10, 12, 5, 'shadow');
      edge(x - 2, y + 7, 20, 6, 'plank');
      edge(x, y, 16, 9, 'stone');
      box(x + 2, y + 1, 12, 2, 'panel');
      box(x + 4, y + 4, 8, 4, 'clay');
      edge(x + 4, y - 14, 8, 16, 'panel');
      box(x + 5, y - 11, 6, 10, 'terrace');
      box(x + 6, y - 9, 4, 7, tint(side));
      edge(x + 1, y - 17, 14, 4, 'plank');
      box(x + 2, y - 16, 12, 1, 'light');
      for (let j = 0; j < 5; j++)
        box(x + 2 + j, y - 17 - j, 12 - 2 * j, 1, side == null ? 'plank' : tint(side));
      if (lit) {
        edge(x - 1, y - 28, 18, 6, 'sun');
        box(x + 4, y - 27, 1, 4, 'ink');
        box(x + 5, y - 26, 1, 1, 'ink');
        box(x + 6, y - 27, 1, 4, 'ink');
        box(x + 9, y - 27, 4, 1, 'ink');
        box(x + 11, y - 26, 2, 1, 'ink');
        box(x + (bonusValue(s) === 3 ? 11 : 9), y - 25, 2, 1, 'ink');
        box(x + 9, y - 24, 4, 1, 'ink');
      }
      if (side != null) {
        const wave = Math.floor(frame / 3) % 2;
        for (let n = 0; n < 7; n++)
          box(x + 9 + n, y - 19 + Math.floor(n / 3) * wave, 1, 5 - Math.floor(n / 2), tint(side));
        const justLit = s.feed?.find((e) => e.kind === 'flag' && e.note.includes(lanes[i].name));
        if (justLit && s.tick - justLit.at < 6) {
          const radius = 10 + 3 * (s.tick - justLit.at);
          for (let ray = 0; ray < 12; ray++) {
            const angle = (ray * Math.PI) / 6;
            box(
              x + 8 + Math.cos(angle) * radius,
              y - 4 + Math.sin(angle) * radius,
              2,
              2,
              ray % 2 ? 'sail' : tint(side)
            );
          }
        }
      }
      edge(x - 5, y + 13, 26, 5, 'ink');
      box(x - 4, y + 14, Math.round((24 * tower.progress) / 100), 3, tint(tower.claim));
    });
  }
  // Feet share the same depth ordering as trunks and beacon plinths.
  for (const [i, p] of s.people.entries()) {
    const fast = p.via != null && p.via !== p.pos;
    const [ex, ey] = point(fast && t < 0.5 ? p.via : p.pos),
      [sx, sy] = point(fast && t >= 0.5 ? p.via : (p.prev ?? p.pos));
    const u = fast ? (t < 0.5 ? t * 2 : t * 2 - 1) : t;
    const x = Math.round(sx + (ex - sx) * u),
      y = Math.round(sy + (ey - sy) * u);
    const second = i === secondSeat(s.config);
    const active = i === selected || second || (i === 0 && secondSeat(s.config) >= 0);
    const moving = (ex !== sx || ey !== sy) && t < 1;
    const step = moving ? [1, 2, 3, 0][Math.floor(u * 4)] : 0;
    layer(active ? 300 : y + 15, () => {
      disc(x + 8, y + 14, 7, 2, 'shadow');
      if (active && hasGround(s.config)) {
        for (const side of [-1, 1]) {
          const xx = x + 8 + side * 10;
          box(xx - 1, y + 1, 3, 11, 'ink');
          box(xx, y + 2, 1, 9, 'pale');
          for (const yy of [y + 1, y + 10]) {
            box(xx - 1 - (side > 0 ? 3 : 0), yy, 6, 3, 'ink');
            box(xx - (side > 0 ? 3 : 0), yy + 1, 4, 1, tint(p.team));
          }
        }
      }
      if (p.flash > 0) {
        disc(x + 8, y + 14, 10 + (frame % 3), 3, tint(p.team));
        disc(x + 8, y + 14, 7, 2, 'shadow');
      }
      if (p.sprint > 0) {
        for (let n = 0; n < 3; n++)
          box(x + (p.dir === 1 ? 15 : -6), y + 3 + n * 4, 6 - n, 1, 'sail');
      }
      const dir = moving ? (ex > sx ? 2 : ex < sx ? 1 : ey > sy ? 0 : 3) : (p.dir ?? 0);
      sprite('people', x, y - 8, dir * 64 + step * 16, p.row * 24, 16, 24);
      edge(x + 2, y + 14, 12, 4, tint(p.team));
      if (p.team !== 0) box(x + 7, y + 15, 2, 2, 'ink');
      if (active) {
        const yy = y - 18 + (frame % 12 < 6 ? 0 : 1);
        for (let n = 0; n < 6; n++) box(x + 2 + n, yy + n, 12 - 2 * n, 1, 'ink');
        for (let n = 0; n < 4; n++) box(x + 4 + n, yy + 1 + n, 8 - 2 * n, 1, 'sail');
        box(x + 6, yy + 1, 4, 2, tint(p.team));
        if (second) {
          edge(x + 3, yy - 4, 10, 10, 'ink');
          for (const [x0, y0, w] of [
            [6, -2, 4],
            [9, -1, 1],
            [6, 0, 4],
            [6, 1, 1],
            [6, 2, 4],
          ])
            box(x + x0, yy + y0, w, 1, 'sail');
        }
      }
    });
  }
  for (const [, draw] of layers.sort(([a], [b]) => a - b)) draw();

  if (s.weather) {
    const snow = s.weather === 'Blizzard',
      rain = s.weather === 'Rain';
    box(0, 0, 400, 240, snow ? 'frost' : rain ? 'showers' : 'haze');
    for (let i = 0; i < 64; i++) {
      const x = (i * 37 + ((frame * (snow ? 1 : rain ? -2 : 5)) % 400) + 400) % 400;
      const y = (i * 53 + frame * (snow ? 1 : rain ? 4 : 0)) % 240;
      box(
        x,
        y,
        rain ? 1 : snow ? 2 : 4,
        rain ? 3 : snow ? 2 : 1,
        snow ? 'flake' : rain ? 'foam' : 'light'
      );
    }
  }
  // A low marker stays visible even when an athlete is behind a tower.
  if (actor) {
    const [a, b] = point(actor.pos);
    if (t === 1 && lanes.some((l) => l.cell === actor.pos + cols)) {
      edge(a - 2, b - 4, 20, 3, tint(actor.team));
    }
  }
  if (s.season === 2 || s.season === 3) box(0, 0, 400, 240, s.season === 2 ? 'dusk' : 'evening');
}
