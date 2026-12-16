import { neighbours } from './town.js';
import { columns, rows, xy, available, isHome } from './lane.js';
import { landmark, plaque } from './landmarks.js';
import { water } from './district.js';
import { worksite, occasion, stage } from './society.js';
import { draw as tailor } from '../character/tailor.js';

export const sprites =
  'ground-eveningsquare house-blue house-arch house-tall stall-orange palm people evening-lantern-post date-basket pot flower'.split(
    ' '
  );
const paint = {
  outline: '#372031',
  ink: '#21182a',
  umber: '#663741',
  shadow: '#864b43',
  warm: '#ab6546',
  pale: '#e9c38a',
  wood: '#935334',
  woodLight: '#d58b54',
  oak: '#b37040',
  paper: '#f9dda6',
  linen: '#fff4ce',
  gold: '#f4b449',
  yellow: '#ffea72',
  brick: '#ae4a3e',
  apple: '#d74b3e',
  orange: '#ff9640',
  peel: '#feb549',
  brown: '#7e503c',
  pine: '#285d51',
  leaf: '#41804b',
  green: '#7bb24e',
  lime: '#a3d05f',
  navy: '#243753',
  blue: '#307594',
  turquoise: '#389997',
  foam: '#80d9c8',
  sky: '#93d1dc',
  clay: '#d27f5b',
  aqua: '#7fcdbf',
  light: '#ffdc75',
  plum: '#723e5b',
  rose: '#d65773',
  pink: '#efa688',
  dusk: '#452c68',
  stone: '#8b7577',
  night: '#201e47',
  sand: '#dfa365',
  sandDeep: '#c48a55',
  tile: '#f1bd87',
  dust: '#f7d79a',
};
const fabric = ['brick', 'blue', 'pine', 'plum', 'turquoise', 'clay', 'navy', 'rose'];
const seasonColour = ['rose', 'turquoise', 'orange', 'sky'];
export const camera = (pos, w = 30, h = 17) => {
  const [x, y] = xy(pos);
  return {
    w,
    h,
    x: Math.min(columns - w, Math.max(0, Math.round(x - w / 2))),
    y: Math.min(rows - h, Math.max(0, Math.round(y - h * 0.69))),
  };
};
export const local = (p, c) => {
  const [x, y] = xy(p);
  return [(x - c.x) * 16, (y - c.y) * 16];
};
const dirs = ['down', 'left', 'right', 'up'];
function pencils(g, art) {
  function box(x, y, w, h, c) {
    g.fillStyle = paint[c];
    g.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function edge(x, y, w, h, c, b = 'outline') {
    box(x, y, w, h, b);
    box(x + 1, y + 1, w - 2, h - 2, c);
  }
  function line(x, y, w, c) {
    box(x, y, w, 1, c);
  }
  function disc(x, y, rx, ry, c) {
    for (let j = -ry; j <= ry; j++) {
      const a = Math.round(rx * Math.sqrt(1 - (j / ry) ** 2));
      line(x - a, y + j, a * 2 + 1, c);
    }
  }
  function shade(x, y, w) {
    g.globalAlpha = 0.32;
    disc(x, y, w, 3, 'shadow');
    g.globalAlpha = 1;
  }
  function sprite(index, x, y) {
    const img = art[index];
    g.drawImage(img, x, y);
  }
  function person(x, y, row, dir, frame = 0) {
    shade(x + 8, y + 13, 8);
    g.drawImage(
      art[6],
      16 * (dirs.indexOf(dir) * 4 + frame),
      row * 24,
      16,
      24,
      Math.round(x),
      Math.round(y - 8),
      16,
      24
    );
  }
  function ribbon(x, y, w, tone) {
    for (let i = 0; i < w; i++) {
      const dy = y + Math.round(5 * Math.sin((i / w) * Math.PI));
      box(x + i, dy, 1, 1, 'umber');
      if (i % 12 < 9)
        box(x + i, dy + 1, 1, 9 - 2 * Math.abs((i % 12) - 4), i % 24 < 9 ? tone : 'yellow');
    }
  }
  function books(x, y, span) {
    for (let i = 0; i < span; i++) {
      const h = 6 + ((i * 3) % 4);
      edge(x + 4 * i, y - h, 5, h, fabric[i % fabric.length]);
      line(x + 1 + 4 * i, y - 4, 3, 'paper');
    }
  }
  function tray(x, y, kind) {
    edge(x, y, 18, 7, 'woodLight');
    for (let j = 0; j < 4; j++) {
      disc(x + 3 + j * 4, y - 1 - (j % 2), 3, 2, 'umber');
      disc(x + 3 + j * 4, y - 2 - (j % 2), 2, 2, kind);
      box(x + 3 + j * 4, y - 3 - (j % 2), 1, 1, 'paper');
    }
  }
  function smallPlant(x, y, h) {
    edge(x - 6, y - 9, 13, 9, 'clay');
    box(x - 7, y - 10, 15, 3, 'woodLight');
    box(x - 1, y - h - 6, 2, h, 'pine');
    for (const n of [-1, 1]) {
      disc(x + n * 4, y - h - 4, 4, 2, 'leaf');
      disc(x + n * 7, y - h - 6, 3, 2, 'green');
      disc(x + n * 3, y - h - 9, 4, 3, 'pine');
      disc(x + n * 4, y - h - 11, 3, 2, 'lime');
    }
  }
  function arch(x, y, w, tint) {
    for (const xx of [x, x + w - 5]) {
      edge(xx, y, 5, 31, 'woodLight');
      edge(xx - 1, y + 24, 7, 6, 'wood');
    }
    edge(x - 2, y - 4, w + 4, 8, tint);
    box(x, y - 3, w, 2, 'paper');
    for (let i = 4; i < w; i += 8) box(x + i, y, 3, 2, 'gold');
  }
  return { box, edge, line, disc, shade, sprite, person, ribbon, books, tray, smallPlant, arch };
}
function landing(b, x, y, s, map) {
  const { box, edge, shade, line, disc, arch, tray, sprite, books, smallPlant, ribbon } = b;
  const work = worksite(s, map.lane);
  const { tier, preferred } = work;
  const tone = fabric[map.lane % fabric.length];
  shade(x + 40, y + 12, 39);
  edge(x + 1, y - 12, 78, 26, 'paper');
  edge(x + 3, y - 10, 74, 21, tone);
  edge(x + 6, y - 7, 68, 15, 'oak');
  if (tier === 0) {
    edge(x + 15, y - 24, 50, 27, 'wood');
    edge(x + 18, y - 21, 44, 19, 'paper');
    for (let i = 0; i < 3; i++) line(x + 23, y - 17 + i * 4, 12 + ((i * 7) % 11), 'wood');
    box(x + 47, y - 18, 9, 11, tone);
    box(x + 49, y - 15, 5, 5, 'gold');
    for (const xx of [x + 17, x + 59]) box(xx, y + 3, 4, 7, 'umber');
    return;
  }
  const r = x + 24,
    t = y - 6;
  if (tier >= 2) arch(x + 4, y - 29, 72, tone);
  edge(x + 16, t, 48, 12, 'wood');
  box(x + 18, t + 1, 44, 4, 'woodLight');
  for (let i = 0; i < 5; i++) box(x + 18 + i * 9, t + 6, 1, 5, 'umber');
  switch (map.lane) {
    case 0:
    case 19:
      edge(r, t - 12, 32, 13, 'woodLight');
      for (let i = 0; i < 3; i++) line(r + 1, t - 11 + i * 4, 30, 'wood');
      if (preferred) edge(r + 5, t - 6, 20, 6, 'sky');
      else smallPlant(r - 6, t + 1, 7);
      break;
    case 1:
    case 8:
    case 21:
      edge(r, t - 22, 32, 24, 'wood');
      edge(r + 2, t - 20, 28, 18, 'paper');
      for (let j = 0; j < 4; j++) {
        line(r + 6, t - 17 + j * 4, 15, 'brown');
        box(r + 24, t - 17 + j * 4, 3, 2, tone);
      }
      sprite(7, x + 7, y - 32);
      break;
    case 2:
    case 11:
    case 18:
    case 23:
      tray(r - 6, t - 6, map.lane === 18 ? 'orange' : 'gold');
      tray(r + 14, t - 6, map.lane === 11 ? 'plum' : 'pale');
      edge(r + 28, t - 13, 13, 15, 'linen');
      line(r + 32, t - 7, 5, 'umber');
      break;
    case 3:
    case 13:
    case 24:
      edge(r - 4, t - 22, 40, 23, 'blue');
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 7; i++)
          box(r + 5 * i - 1, t - 20 + 5 * j, 4, 4, (i + j) % 2 ? tone : 'linen');
      break;
    case 4:
    case 9:
      edge(r - 3, t - 17, 24, 18, 'clay');
      disc(r + 9, t - 17, 11, 6, 'clay');
      disc(r + 9, t - 8, 7, 6, 'outline');
      box(r + 3, t - 8, 13, 7, 'ink');
      box(r + 6, t - 6, 7, 4, 'orange');
      box(r + 8, t - 7, 3, 4, 'yellow');
      tray(r + 20, t - 6, 'gold');
      break;
    case 5:
    case 10:
      edge(r, t - 13, 29, 14, 'woodLight');
      box(r + 5, t - 12, 3, 12, 'umber');
      box(r + 19, t - 12, 3, 12, 'umber');
      edge(r - 1, t - 13, 31, 6, 'oak');
      box(r + 12, t - 9, 4, 4, 'gold');
      sprite(8, r + 26, t - 15);
      break;
    case 6:
    case 20:
      edge(r - 1, t - 22, 34, 24, 'wood');
      for (const k of [0, 1]) books(r + 1, t - k * 10, 7);
      break;
    case 7:
      edge(r - 2, t - 8, 36, 10, 'stone');
      edge(r - 1, t - 9, 34, 6, 'turquoise');
      line(r + 5, t - 7, 11, 'sky');
      edge(r + 14, t - 21, 5, 14, 'woodLight');
      box(r + 10, t - 19, 7, 3, 'woodLight');
      box(r + 10, t - 16, 1, 8, 'sky');
      break;
    case 12:
    case 14:
    case 22:
      for (let i = 0; i < 3; i++) {
        smallPlant(r + i * 15, t, 6 + i * 2);
        sprite(10, r - 7 + i * 15, t - 29);
      }
      break;
    default:
      sprite(9, r - 5, t - 16);
      sprite(8, r + 8, t - 16);
      for (let j = 0; j < 2; j++) {
        edge(r + 27 + j * 6, t - 8, 6, 9, 'linen');
        box(r + 28 + j * 6, t - 7, 4, 2, tone);
      }
  }
  if (tier >= 3) {
    smallPlant(x + 6, y + 8, 6);
    smallPlant(x + 72, y + 8, 8);
  }
  if (tier === 4) ribbon(x + 6, y - 31, 68, 'gold');
}
function gilt(b, x, y) {
  b.box(x - 3, y - 4, 6, 9, 'gold');
  b.box(x - 2, y - 3, 2, 7, 'linen');
  b.line(x - 3, y, 6, 'oak');
}
function prop(b, o, x, y, s, map, frame, position) {
  const { box, line, edge, disc, shade, sprite, person, ribbon, tray, books } = b;
  const season = seasonColour[Math.floor(s.day / 7) % 4];
  const accent =
    o.type === 'shop' && o.id % 2 === 0
      ? map.district.tone
      : fabric[(o.id + map.lane) % fabric.length];
  switch (o.type) {
    case 'house': {
      const type = o.variant;
      const dx = type === 1 ? -7 : type === 2 ? 0 : 0;
      shade(x + 46, y + 12, 37);
      sprite(1 + type, x + dx, y + 21 - [80, 112, 128][type]);
      const left = x + (type === 1 ? 27 : 13);
      const trim = (o.id + map.lane + type) % 4;
      const tone = trim === 0 ? map.district.tone : accent;
      const n = neighbours[o.id],
        home = isHome(s, o.id);
      // The door has a number, a lintel in the resident's cloth, and a lit
      // transom when their courtyard is open to visitors.
      edge(left - 1, y - 21, 25, 5, tone);
      box(left + 1, y - 20, 20, 1, 'paper');
      box(left + 1, y + 13, 20, 3, tone);
      line(left + 2, y + 14, 18, 'gold');
      plaque(b, left - 14, y - 23, 1 + (o.id % 20), tone);
      if (home) {
        edge(left + 7, y - 19, 9, 5, 'gold');
        box(left + 9, y - 18, 5, 3, 'linen');
      }
      const ox = left + 28;
      if (trim === 1 || trim === 3) {
        edge(ox - 2, y - 23, 26, 6, tone);
        for (let i = 0; i < 5; i++) {
          box(ox - 1 + 5 * i, y - 18, 4, i % 2 ? 5 : 7, i % 2 ? 'paper' : tone);
        }
      }
      if (trim >= 2) b.smallPlant(left - 7, y + 12, 8);
      if (s.period === 2) {
        edge(left + 24, y - 12, 5, 9, 'gold');
        box(left + 25, y - 11, 3, 5, home ? 'linen' : 'peel');
        if (home) {
          gilt(b, ox + 9, y - 5);
        }
      }
      // Each craft leaves something to recognise on the doorstep.
      if (n.job === 'Baker') tray(ox, y + 5, 'peel');
      else if (n.job === 'Bookbinder') {
        edge(ox, y + 9, 23, 4, 'wood');
        books(ox + 1, y + 9, 5);
      } else if (n.job === 'Potter' || n.job === 'Tea seller') {
        sprite(9, ox - 2, y - 3);
        sprite(n.job === 'Potter' ? 9 : 8, ox + 7, y - 1);
      } else if (n.job === 'Weaver' || n.job === 'Dyer') {
        edge(ox + 1, y - 6, 18, 19, tone);
        for (const off of [0, 4, 12]) line(ox + 3, y - 4 + off, 14, off ? 'gold' : 'pink');
        box(ox + 4, y + 1, 11, 4, fabric[(n.id + 3) % 8]);
      } else if (n.job === 'Courier') {
        edge(ox + 2, y - 2, 14, 15, 'wood');
        edge(ox, y - 7, 18, 13, tone);
        line(ox + 3, y - 4, 12, 'ink');
        box(ox + 6, y - 2, 5, 4, 'linen');
      } else if (n.job === 'Carpenter')
        for (let i = 0; i < 3; i++) edge(ox + i, y + i * 4, 21 - i * 2, 5, 'woodLight');
      else {
        edge(ox - 1, y + 5, 19, 9, 'clay');
        sprite(n.job === 'Beekeeper' ? 8 : 10, ox, y - 6);
      }
      if (occasion(s, o.id)) ribbon(left - 3, y - 31, 31, season);
      if (Number.isInteger(s.friends[n.id]?.teaching)) {
        edge(left + 14, y - 33, 10, 11, 'wood');
        box(left + 15, y - 32, 8, 9, 'gold');
        box(left + 17, y - 30, 4, 4, tone);
        box(left + 15, y - 23, 2, 4, 'brick');
        box(left + 21, y - 23, 2, 4, 'brick');
      }
      break;
    }
    case 'mark':
      landmark(b, x, y, o.variant, map.district.tone, s.period, Math.floor(s.day / 7) % 4, frame);
      break;
    case 'shop':
      shade(x + 24, y + 14, 24);
      sprite(4, x, y - 32);
      if (available(s, o.id)) {
        if (o.id === 0) tray(x + 4, y - 4, 'gold');
        if (o.id === 1) {
          sprite(9, x + 10, y - 15);
          sprite(9, x + 22, y - 14);
        }
        if (o.id === 2) books(x + 11, y, 6);
        if (o.id === 3) {
          sprite(10, x + 12, y - 14);
          sprite(8, x + 22, y - 12);
        }
      } else {
        edge(x + 5, y - 6, 38, 17, 'wood');
        for (let i = 0; i < 6; i++) box(x + 7 + i * 6, y - 5, 2, 15, 'woodLight');
        edge(x + 19, y - 1, 9, 7, 'gold');
      }
      if (o.id === 1 || o.id === 2) {
        for (let i = 0; i < 7; i++) box(x + 3 + i * 6, y - 29, 6, 11, i % 2 ? 'linen' : accent);
        edge(x + 5, y - 32, 38, 5, accent);
        line(x + 7, y - 31, 34, 'paper');
      }
      edge(x + 4, y - 20, 40, 5, accent);
      for (let i = 0; i < 5; i++) {
        box(x + 5 + i * 8, y - 16, 4, 8, accent);
        line(x + 5 + i * 8, y - 16, 3, 'paper');
      }
      break;
    case 'shelf':
      shade(x + 22, y + 14, 20);
      edge(x + 3, y + 2, 41, 13, 'wood');
      edge(x + 1, y, 45, 6, 'woodLight');
      if (o.variant === 0) tray(x + 6, y - 5, 'gold');
      else if (o.variant === 1) sprite(8, x + 12, y - 14);
      else if (o.variant === 2) books(x + 7, y + 1, 6);
      else for (let i = 0; i < 3; i++) sprite(10, x + 16 * i, y - 12);
      break;
    case 'lamp':
      sprite(7, x, y - 16);
      if (s.period !== 1) {
        box(x + 6, y - 9, 5, 5, 'yellow');
        disc(x + 8, y - 7, 1, 1, 'linen');
      }
      break;
    case 'palm':
      shade(x + 24, y + 12, 16);
      sprite(5, x, y - 48);
      break;
    case 'planter':
      shade(x + 8 * o.w, y + 14, 7 * o.w);
      edge(x + 1, y + 4, o.w * 16 - 2, 11, 'woodLight');
      line(x + 3, y + 6, o.w * 16 - 6, 'paper');
      for (let i = 0; i < o.w; i++) sprite([10, 9, 8][o.variant], x + i * 15, y - 5 + (i % 2));
      break;
    case 'bench':
      shade(x + 22, y + 12, 21);
      edge(x + 2, y - 2, 43, 10, 'oak');
      edge(x, y + 4, 47, 6, 'woodLight');
      edge(x + 5, y + 9, 6, 6, 'wood');
      edge(x + 35, y + 9, 6, 6, 'wood');
      break;
    case 'project':
      landing(b, x, y, s, map);
      break;
    case 'person': {
      const n = neighbours[o.id];
      const greeting = stage(s, o.id) === 'reply';
      const [px, py] = xy(position);
      const dir =
        Math.abs(px - o.x) + Math.abs(py - o.y) === 1
          ? px < o.x
            ? 'left'
            : px > o.x
              ? 'right'
              : py < o.y
                ? 'up'
                : 'down'
          : o.x % 4 === 0
            ? 'left'
            : o.x % 5 === 0
              ? 'right'
              : 'down';
      const pause = (frame + n.id * 7) % 43;
      const close = Math.abs(px - o.x) + Math.abs(py - o.y) <= 1;
      const glance = !close && pause > 32 ? (o.x % 2 ? 'right' : 'left') : dir;
      person(x, y, n.row, glance, !close && pause > 27 && pause < 31 ? [1, 2, 3][pause - 28] : 0);
      if (occasion(s, n.id) || greeting) {
        const extra = (frame + o.id) % 16 < 8 ? 0 : 1;
        edge(x + 3, y - 20 + extra, 10, 10, greeting ? 'paper' : 'rose');
        box(x + 7, y - 18 + extra, 2, 4, 'outline');
        box(x + 7, y - 13 + extra, 2, 1, 'outline');
      }
      break;
    }
  }
}
export function drawLane(g, art, state) {
  const {
    s,
    map,
    camera: c,
    position,
    frame = 0,
    selected,
    animation = 1,
    previous = position,
    dir = 'down',
    route = [],
    fit,
    row = 0,
  } = state;
  const b = pencils(g, art),
    { box, line, person, disc, shade } = b;
  g.imageSmoothingEnabled = false;
  const season = Math.floor(s.day / 7) % 4;
  const area = map.district;
  const roads = Array.from({ length: 4 }, (_, i) => map.groups[Number(area.order[i])].counter);
  for (let y = c.y; y < c.y + c.h; y++)
    for (let x = c.x; x < c.x + c.w; x++) {
      const a = (x - c.x) * 16,
        d = (y - c.y) * 16;
      const counter = roads[Number(y >= 20) * 2 + Number(x > 39)];
      const u = x - counter.x - 1,
        v = y - counter.y;
      const main = (x >= 36 && x < 42) || [9, 17, 18, 29, 37, 38].includes(y);
      const radius = Math.abs(u);
      let side;
      switch (area.paving) {
        case 'fan':
          side = radius <= Math.max(5, 9 + v) && v <= 4;
          break;
        case 'cross':
          side = radius < 4 || (v >= 0 && v <= 2);
          break;
        case 'grove':
          side = radius <= 7 && v > -3 && v <= 4;
          break;
        case 'pool':
          side = radius + Math.abs(2 * v - 1) <= 13;
          break;
        default:
          side = radius < 12 && v >= -3 && v <= 4;
      }
      const stone = main || side || x === 0 || y === 0 || x === columns - 1 || y === rows - 1;
      g.drawImage(
        art[0],
        (stone ? 18 + (x % 8) : 10 + ((x + map.lane) % 4)) * 16,
        (stone ? 16 + (y % 6) : 2 + ((y * 3 + x) % 5)) * 16,
        16,
        16,
        a,
        d,
        16,
        16
      );
      if (main && (x === 36 || x === 41)) box(a + 6, d, 2, 16, 'tile');
      if (y % 20 === 18) line(a, d + 7, 16, 'tile');
      if (!stone && (4 * x + y + map.lane) % 5 === 2) {
        line(a + 6, d + 7, 4, 'sandDeep');
        line(a + 8, d + 8, 4, 'tile');
        if (area.paving === 'grove' || area.paving === 'pool') {
          box(a + 2, d + 6, 2, 4, 'green');
          box(a + 4, d + 4, 2, 5, 'leaf');
          box(a + 6, d + 6, 1, 3, 'green');
        }
      }
      if (side && v === -2 && u % 2 === 0) {
        box(a + 3, d + 3, 10, 10, 'tile');
        box(a + 5, d + 5, 6, 6, 'pale');
        box(a + 7, d + 7, 2, 2, area.tone);
      }
      const stream = water(x, y, area);
      if (stream === 'bridge') {
        box(a, d, 16, 16, 'wood');
        for (let i = 0; i < 4; i++) {
          box(a + i * 4, d, 3, 16, 'woodLight');
          box(a + i * 4, d + 2, 1, 1, 'wood');
        }
      }
      if (stream === 'channel') {
        box(a, d, 16, 16, 'blue');
        box(a + (x === 39 ? 5 : 0), d, 11, 16, 'turquoise');
        box(a + (x === 39 ? 0 : 12), d, 4, 16, 'wood');
        box(a + (x === 39 ? 0 : 13), d + 1, 3, 14, 'woodLight');
        line(a + (x === 39 ? 6 : 1), d + 5 + ((x + y + frame) % 6), 6, 'foam');
      }
      if (season !== 1 && (x * 19 + y * 11 + map.lane) % 17 === 0) {
        line(a + 4, d + 11, 3, seasonColour[season]);
        box(a + 8, d + 9, 1, 1, 'paper');
      }
      if (x === 0 || y === 0 || x === columns - 1 || y === rows - 1) {
        box(a, d, 16, 16, 'wood');
        box(a + 1, d + 1, 14, 12, 'woodLight');
        line(a + 1, d + 2, 14, 'pale');
      }
    }
  for (const { counter: h, lamps, plan } of map.groups) {
    const x = (h.x + 1 - c.x) * 16 + 8,
      y = (h.y - c.y) * 16;
    if (y < -75 || y > c.h * 16 + 80 || x < -175 || x > c.w * 16 + 175) continue;
    const tone = h.id % 2 ? fabric[(map.lane + h.id) % 8] : area.tone;
    const span = (lamps[1] - lamps[0]) * 16,
      start = x + 16 * lamps[0];
    if (plan === 2 || plan === 5) {
      for (let i = 0; i < span; i += 6) {
        const dy = Math.round(8 * Math.sin((i / span) * Math.PI));
        box(start + i, y - 39 + dy, 7, 1, 'wood');
        if (i % 24 === 0) {
          b.edge(start + i - 2, y - 37 + dy, 6, 8, tone);
          box(start + i, y - 35 + dy, 2, 4, s.period === 2 ? 'yellow' : 'paper');
        }
      }
    } else if (area.paving === 'fan') {
      b.ribbon(start, y - 38, span / 2, tone);
      b.ribbon(start + span / 2, y - 38, span / 2, tone);
    } else b.ribbon(start, y - 38, span, h.id % 2 ? tone : seasonColour[season]);
    b.edge(x - 22, y + 17, 44, 24, tone, 'paper');
    b.edge(x - 18, y + 20, 36, 18, 'pale', tone);
    for (let i = 0; i < 4; i++) {
      box(x - 14 + i * 8, y + 20, 3, 2, tone);
      box(x - 14 + i * 8, y + 35, 3, 2, tone);
    }
    if (plan === 3 || plan === 1) {
      for (const d of [-1, 1]) {
        const left = x + d * 77;
        b.edge(left - 31, y + 19, 62, 36, tone, 'pale');
        b.edge(left - 27, y + 22, 54, 30, 'pale', tone);
        for (let i = -22; i < 22; i += 9) {
          line(left + i, y + 25, 5, tone);
          line(left + i, y + 48, 5, tone);
        }
      }
    }
    if (area.paving === 'pool' || area.paving === 'fan') {
      for (let i = -8; i <= 8; i++) {
        const t = x + i * 16;
        b.edge(t - 6, y + 69, 13, 9, 'paper', 'pale');
        box(t - 2, y + 71, 5, 5, i % 2 ? tone : seasonColour[season]);
        box(t, y + 73, 1, 1, 'paper');
      }
    } else {
      line(x - 94, y + 73, 186, 'pale');
      line(x - 94, y + 74, 186, 'paper');
      for (let i = 0; i < 8; i++) box(x - 90 + i * 25, y + 72, 4, 4, tone);
    }
  }
  for (const p of route) {
    const [x, y] = local(p, c);
    disc(x + 8, y + 8, 2, 2, 'wood');
    disc(x + 8, y + 8, 1, 1, 'yellow');
  }
  const [dx, dy] = local(position, c),
    [fx, fy] = local(previous, c);
  const px = Math.round(fx + (dx - fx) * animation),
    py = Math.round(fy + (dy - fy) * animation);
  const step = animation < 1 ? [1, 2, 3, 0][Math.floor(animation * 4)] : 0;
  const hero = () => {
    if (fit) {
      shade(px + 8, py + 13, 8);
      tailor(g, fit, px, py - 8, dir, step, step ? 'walk' : 'idle', Math.floor(frame / 6) % 4);
    } else person(px, py, row, dir, step);
  };
  let walking = true;
  for (const o of map.objects) {
    if (o.x + o.w < c.x || o.x >= c.x + c.w || o.y < c.y - 1 || o.y - o.h >= c.y + c.h) continue;
    const x = (o.x - c.x) * 16,
      y = (o.y - c.y) * 16;
    if (walking && y > py) {
      hero();
      walking = false;
    }
    prop(b, o, x, y, s, map, frame, position);
  }
  if (walking) hero();
  if (s.period === 2) {
    for (const o of map.objects) {
      if (o.type !== 'lamp' && !(o.type === 'house' && isHome(s, o.id))) continue;
      const [x, y] = local(o.pos, c);
      for (const radius of [21, 14, 8]) {
        g.globalAlpha = 0.075;
        disc(x + 9, y - 8, radius, radius, 'gold');
      }
    }
    g.globalAlpha = 1;
  }
  if (s.period !== 1) {
    g.globalAlpha = s.period === 2 ? 0.26 : 0.075;
    box(0, 0, c.w * 16, c.h * 16, s.period === 2 ? 'dusk' : 'gold');
    g.globalAlpha = 1;
  }
  for (let k = 0; k < 5; k++) line(px + 3 + k, py - 15 + k, 10 - 2 * k, 'outline');
  for (let k = 0; k < 3; k++) line(px + 5 + k, py - 14 + k, 6 - 2 * k, 'linen');
  if (selected) {
    const [x, y] = local(selected.pos, c);
    const tx = Math.max(6, Math.min(c.w * 16 - 14, x + 8)),
      ty = Math.max(8, Math.min(c.h * 16 - 14, y - 27));
    if (tx !== x + 8 || ty !== y - 27) {
      disc(tx, ty, 5, 5, 'outline');
      disc(tx, ty, 3, 3, 'yellow');
    } else {
      for (let i = 0; i < 7; i++) line(tx - 6 + i, ty + i, 13 - 2 * i, 'outline');
      for (let i = 0; i < 5; i++) line(tx - 4 + i, ty + 1 + i, 9 - 2 * i, 'yellow');
    }
  }
}

// The public reception room is shown by invitation. Its shelf and work
// table change with the host's trade, and a finished errand adds a pennant.
export function drawParlour(g, art, s, id, { row = 0, fit } = {}) {
  g.imageSmoothingEnabled = false;
  const n = neighbours[id];
  const tone = fabric[(n.id + n.lane) % fabric.length];
  const { box, line, edge, sprite, person, books, smallPlant, tray, ribbon } = pencils(g, art);
  box(0, 0, 256, 144, 'outline');
  for (let j = 0; j < 11; j++)
    for (let i = 0; i < 8; i++) {
      const x = i * 32,
        y = 54 + j * 8;
      box(x, y, 32, 8, 'wood');
      box(x + 1, y + 1, 31, 6, (i + j) % 3 ? 'oak' : 'woodLight');
      line(x + 3, y + 2, 14, 'woodLight');
    }
  box(0, 3, 256, 50, 'pale');
  box(0, 3, 256, 8, 'wood');
  box(0, 4, 256, 2, 'woodLight');
  for (let i = 0; i < 16; i++) {
    box(i * 16 + 2, 8, 2, 3, 'gold');
    edge(i * 16, 44, 17, 13, 'oak');
    box(i * 16 + 2, 46, 12, 1, 'woodLight');
  }
  for (const x of [8, 196]) {
    edge(x, 13, 51, 49, 'wood');
    for (let j = 0; j < 3; j++) {
      const y = 17 + j * 14;
      edge(x + 3, y, 45, 13, 'umber');
      if ((j + id) % 2 === 0) books(x + 7, y + 12, 9);
      else for (let k = 0; k < 3; k++) edge(x + 8 + k * 12, y + 4, 11, 8, fabric[(k + id + j) % 8]);
    }
  }
  edge(95, 15, 66, 34, 'wood');
  box(99, 17, 58, 29, s.period === 2 ? 'night' : 'sky');
  for (let k = 0; k < 3; k++) box(111 + k * 16, 15, 2, 32, 'wood');
  box(98, 30, 59, 2, 'wood');
  for (const x of [88, 155]) {
    edge(x, 13, 14, 36, tone);
    box(x + 3, 15, 3, 30, 'paper');
    box(x + 1, 32, 12, 3, 'gold');
  }
  if (stage(s, id) === 'done') ribbon(96, 14, 61, tone);
  if (Number.isInteger(s.friends[id]?.teaching)) {
    edge(65, 15, 18, 21, 'wood');
    edge(66, 16, 16, 19, 'gold');
    box(69, 19, 10, 10, tone);
    box(72, 22, 4, 4, 'paper');
    for (const u of [67, 77]) {
      box(u, 35, 4, 9, 'brick');
      box(u, 36, 4, 1, 'gold');
    }
  }
  edge(58, 73, 140, 58, 'linen');
  edge(61, 76, 134, 52, tone);
  edge(66, 81, 124, 42, 'woodLight');
  edge(68, 83, 120, 38, tone);
  for (let j = 0; j < 11; j++) {
    box(71 + j * 11, 85, 2, 2, 'linen');
    box(71 + j * 11, 116, 2, 2, 'linen');
  }
  smallPlant(36, 87, 8);
  smallPlant(221, 87, 8);
  for (let i = 0; i < 3; i++) {
    edge(13 + i * 21, 98, 21, 16, 'wood');
    edge(14 + i * 21, 96, 19, 13, i % 2 ? 'paper' : tone);
  }
  edge(191, 101, 44, 20, 'wood');
  edge(188, 97, 50, 14, 'woodLight');
  switch (n.job) {
    case 'Baker':
      tray(196, 98, 'peel');
      break;
    case 'Beekeeper':
      sprite(9, 197, 88);
      sprite(9, 210, 88);
      break;
    case 'Weaver':
    case 'Dyer':
      for (let i = 0; i < 4; i++) edge(196 + i * 7, 91 + (i % 2), 8, 13, fabric[(id + i) % 8]);
      break;
    case 'Bookbinder':
      books(198, 102, 7);
      break;
    case 'Gardener':
      sprite(10, 201, 87);
      sprite(10, 215, 88);
      break;
    case 'Carpenter':
      for (let i = 0; i < 3; i++) edge(194 + i, 92 + i * 4, 36, 5, 'oak');
      break;
    case 'Courier':
      edge(200, 92, 22, 12, 'paper');
      box(208, 93, 3, 10, 'brick');
      break;
    default:
      sprite(9, 194, 89);
      sprite(8, 212, 88);
  }
  person(96, 77, n.row, 'right');
  if (fit) tailor(g, fit, 142, 70, 'left');
  else person(142, 78, row, 'left');
  edge(110, 97, 36, 16, 'wood');
  edge(108, 93, 40, 12, 'woodLight');
  tray(119, 91, 'gold');
  edge(112, 94, 6, 6, 'linen');
  edge(138, 94, 6, 6, 'linen');
  if (occasion(s, id)) ribbon(53, 9, 148, 'rose');
}
