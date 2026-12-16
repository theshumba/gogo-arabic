// This week's fair, seen from the water. Use the same landmark painter,
// native cast, work tables and pigments as Town. The town module keeps
// its drawing helpers private, so the chart supplies that painter's API.
import { landmark } from '../town/landmarks.js';
import { neighbours } from '../town/town.js';
import { calendar } from '../town/festival.js';
import { districts } from '../town/district.js';
import { mix } from '../expedition/routes.js';
export const canalArt = { 5: 'palm', 6: 'people', 8: 'date-basket', 9: 'pot', 10: 'flower' };
export const chart = [432, 240];
export const quays = [
  [12, 57],
  [116, 57],
  [220, 57],
  [324, 57],
  [64, 177],
  [168, 177],
  [272, 177],
];
export function quayAt(x, y) {
  return quays.findIndex(([u, v]) => x >= u - 4 && x < u + 100 && y >= v - 43 && y <= v + 40);
}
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
const banks = [
  ['pine', 'turquoise', 'foam', 'rose', 'pink', 'green'],
  ['blue', 'turquoise', 'sky', 'clay', 'orange', 'yellow'],
  ['navy', 'blue', 'turquoise', 'brick', 'gold', 'peel'],
  ['night', 'navy', 'blue', 'plum', 'sky', 'turquoise'],
];
const digits = [
  '010110010010111',
  '110001010100111',
  '110001010001110',
  '101101111001001',
  '111100110001110',
  '011100111101111',
  '111001010010010',
];
function water(b, week, f) {
  const { box, line, disc, edge } = b;
  const season = week % 4;
  const [deep, current, shine, , petal, reed] = banks[season];
  box(0, 0, 432, 240, deep);
  for (let i = 0; i < 320; i++) {
    const k = mix(week + i * 7),
      x = k % 432,
      y = 3 + ((k >>> 7) % 234),
      w = 5 + ((k >>> 15) % 15);
    const off = (f + Math.floor(i / 4)) % (w + 4);
    box(x, y, w, 2, current);
    if (i % 4 === 1) line(x + 3 + off, y - 1, Math.ceil(w / 3), shine);
    if (i % 17 === 0) box(x - 3, y - 1, 2, 2, 'paper');
  }
  for (let j = 0; j < 22; j++) {
    const h = mix(j * 277 + week);
    const x = j < 4 ? 14 + j * 132 : (j % 2 ? 0 : 392) + (h % 40);
    const y = j < 4 ? 116 + (h % 14) : 149 + ((h >>> 15) % 74);
    for (let k = 0; k < 4; k++) {
      const u = x + k * 6,
        v = y - (k % 2) * 4;
      disc(u, v + 2, 5, 2, deep);
      disc(u, v, 5, 3, 'pine');
      disc(u, v - 1, 4, 2, reed);
      box(u, v - 2, 2, 2, deep);
      if (k === 1 && j % 3 === 0) {
        box(u - 3, v - 4, 7, 3, petal);
        box(u - 1, v - 6, 3, 4, 'paper');
      }
    }
  }
  for (const y of [0, 231]) {
    edge(-2, y, 436, 10, 'umber');
    for (let i = 0; i < 27; i++) {
      const x = 16 * i;
      box(x, y + 1, 15, 6, 'stone');
      line(x, y + 1, 15, 'pale');
      box(x + 1, y + 2, 14, 2, 'sandDeep');
      if (i % 4 === 0) {
        edge(x + 4, y, 8, 9, 'wood');
        box(x + 5, y + 1, 6, 4, 'gold');
        line(x + 6, y + 1, 3, 'linen');
      }
    }
  }
}
function pipes(b, days, f) {
  const { edge, box, line, disc } = b;
  const main = !!days[6];
  function joint(x, y, lit) {
    disc(x, y, 7, 7, 'ink');
    disc(x, y, 6, 6, 'wood');
    disc(x, y, 5, 5, 'pale');
    disc(x, y, 4, 4, lit ? 'turquoise' : 'umber');
    disc(x, y, 2, 2, lit ? 'foam' : 'clay');
    box(x - 2, y - 2, 2, 1, 'paper');
  }
  edge(14, 112, 404, 12, 'umber');
  box(16, 114, 400, 8, 'woodLight');
  line(16, 114, 400, 'pale');
  box(16, 116, 400, 4, main ? 'turquoise' : 'navy');
  for (let i = 0; i < 21; i++) {
    const x = 15 + i * 19;
    if (main) line(x + (f % 13), 116, 6, 'foam');
    edge(x, 111, 6, 14, 'wood');
    box(x + 1, 112, 4, 10, 'gold');
    line(x + 1, 112, 4, 'paper');
  }
  joint(16, 118, main);
  joint(416, 118, main);
  quays.forEach(([u], i) => {
    const x = u + 48,
      y = i < 4 ? 88 : 118,
      h = i < 4 ? 30 : 49,
      lit = !!days[i];
    edge(x - 5, y, 11, h, 'woodLight');
    box(x - 4, y, 2, h, 'paper');
    box(x - 2, y, 5, h, lit ? 'turquoise' : 'navy');
    if (lit) for (let k = 0; k < 4; k++) box(x - 2, y + ((k * 11 + f) % h), 4, 2, 'foam');
    joint(x, 118, lit);
  });
}
function landing(b, u, v, flags) {
  const { box, line, edge, person, ribbon } = b;
  const { day, season, selected, done, f } = flags;
  const event = calendar[season * 7 + day];
  const tint = districts[event.lane].tone;
  const [deep, , shine, cloth, petal] = banks[season];
  const border = selected ? 'yellow' : done ? 'foam' : 'pale';
  // Stone quay, plank cap and a narrow working strip in front of the stall.
  for (let i = 0; i < 3; i++) {
    const shift = (f % 3) + (i % 2) * 3;
    const depth = v + 32 + i * 3;
    line(u + 4 + shift, depth, 33, deep);
    line(u + 60 - shift, depth, 34, deep);
  }
  edge(u, v - 18, 96, 49, 'umber');
  for (let row = 0; row < 6; row++)
    for (let col = 0; col < 6; col++) {
      const x = u + col * 16 + 1,
        y = v - 17 + 8 * row;
      const colour = season === 3 ? (row < 5 ? 'sky' : 'stone') : row < 5 ? 'tile' : 'sandDeep';
      box(x, y, 15, 7, colour);
      line(x + 1, y, 13, row < 5 ? 'paper' : 'pale');
      if ((col + row) % 3 === 0) box(x + 3, y + 3, 3, 2, row < 5 ? 'pale' : 'oak');
    }
  for (const x of [u, u + 90]) {
    edge(x, v - 24, 6, 57, 'wood');
    box(x + 1, v - 23, 2, 54, 'woodLight');
    for (const y of [v - 24, v - 1, v + 24]) {
      edge(x - 1, y, 8, 7, 'wood');
      line(x, y + 1, 6, 'gold');
    }
  }
  for (const y of [v - 20, v + 16]) {
    edge(u + 1, y, 94, 6, 'wood');
    line(u + 2, y + 1, 92, border);
  }
  for (const dx of [18, 42, 66]) {
    edge(u + dx, v + 22, 14, 9, 'umber');
    line(u + dx + 1, v + 23, 12, 'woodLight');
    box(u + dx + 3, v + 25, 8, 6, done ? 'turquoise' : 'navy');
    if (done) {
      for (let i = 0; i < 3; i++) {
        const x = u + dx + 3 + 3 * i;
        box(x, v + 26, 2, 9, i % 2 ? 'sky' : 'foam');
        line(x + (f % 3) - 2, v + 35 + (i % 2), 5, shine);
      }
    }
  }
  const right = day % 2 === 0;
  const x = right ? u + 6 : u + 26;
  const px = right ? u + 71 : u + 8;
  ribbon(u + 2, v - 32, 92, cloth);
  edge(px + 6, v - 34, 4, 29, 'wood');
  edge(px + 1, v - 36, 17, 14, done ? 'pine' : cloth);
  for (let j = 0; j < 15; j++)
    if (digits[day][j] === '1')
      box(px + 6 + (j % 3) * 2, v - 34 + Math.floor(j / 3) * 2, 2, 2, 'linen');
  landmark(b, x, v, event.mark, tint, event.period, season, f);
  person(px, v, neighbours[event.host].row, 'down', 0);
  if (selected) {
    const y = v - 46 + (f % 6 > 2 ? 1 : 0);
    for (let j = 0; j < 7; j++) line(px + 1 + j, y + j, 14 - j * 2, 'outline');
    for (let j = 0; j < 5; j++) line(px + 3 + j, y + j + 1, 10 - j * 2, 'yellow');
  } else if (done) {
    const x = right ? u + 84 : u + 13;
    line(x - 5, v + 17, 8, 'green');
    for (let j = 0; j < 3; j++) {
      box(x - 6 + j, v + 16 + j, 2, 2, 'yellow');
      box(x - 3 + j, v + 18 - j, 2, 2, 'yellow');
    }
  }
  if (season === 3 || event.period === 2) {
    for (const x of [u, u + 90]) {
      edge(x - 2, v - 23, 9, 12, 'umber');
      box(x, v - 21, 5, 7, 'gold');
      box(x + 1, v - 20, 2, 5, 'linen');
    }
  }
  if (selected)
    for (const x of [u + 10, u + 82]) {
      box(x, v + 17, 4, 3, petal);
      box(x, v + 17, 2, 1, 'paper');
    }
}
export function drawChart(ctx, art, week, days, index, frame = 0) {
  const b = pencils(ctx, art);
  ctx.imageSmoothingEnabled = false;
  water(b, week, frame);
  pipes(b, days, frame);
  quays.forEach(([x, y], i) =>
    landing(b, x, y, { day: i, season: week % 4, selected: index === i, done: !!days[i], f: frame })
  );
}
export function landmarksFor(week) {
  return quays.flatMap(([x, y], i) => {
    const event = calendar[(week % 4) * 7 + i];
    return [
      { name: event.title, kind: 'landing', x: x / 16, y: (y - 28) / 16, w: 6, h: 4 },
      {
        name: neighbours[event.host].name,
        kind: 'person',
        x: (x + (i % 2 === 0 ? 71 : 8)) / 16,
        y: y / 16,
        w: 1,
        h: 1.5,
      },
    ];
  });
}
