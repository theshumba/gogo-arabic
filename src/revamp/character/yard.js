import { draw, ink, dyes } from './tailor.js';
import { stops, desk, xy, commission, cols, rows } from './round.js';

export const at = (p) => xy(p).map((v) => v * 16);
const colors = {
  ink,
  wood: dyes[12][1],
  edge: dyes[12][2],
  wicker: dyes[13][1],
  cream: dyes[3][1],
  light: dyes[3][3],
  cloth: dyes[0][1],
  fold: dyes[0][2],
  blue: dyes[10][1],
  sky: dyes[15][1],
  green: dyes[5][1],
  leaf: dyes[5][2],
  floor: '#bf8055',
  sun: '#dc9e6a',
  shade: '#a05d45',
  red: dyes[14][1],
  orange: dyes[1][1],
  gold: dyes[4][1],
  window: dyes[11][1],
  corner: dyes[11][2],
  bright: dyes[4][3],
};
function pencils(g) {
  function box(x, y, w, h, tone) {
    g.fillStyle = colors[tone];
    g.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function edge(x, y, w, h, tone) {
    box(x, y, w, h, 'ink');
    box(x + 1, y + 1, w - 2, h - 2, tone);
  }
  function line(x, y, w, tone) {
    box(x, y, w, 1, tone);
  }
  return { box, edge, line };
}
function icon(g, id, x, y) {
  const { box, line, edge } = pencils(g);
  switch (id) {
    case 'kitab':
      edge(x + 1, y + 2, 14, 10, 'cream');
      line(x + 3, y + 1, 4, 'wood');
      line(x + 9, y + 1, 4, 'wood');
      box(x + 7, y + 3, 1, 8, 'wood');
      for (const i of [3, 9]) {
        line(x + i, y + 4, 3, 'wood');
        line(x + i, y + 6, 4, 'wicker');
        line(x + i, y + 8, 3, 'wood');
      }
      break;
    case 'qumash':
      for (let i = 0; i < 3; i++) {
        edge(x + 1 + (i % 2), y + 8 - i * 3, 13, 5, ['red', 'gold', 'cloth'][i]);
        line(x + 3, y + 9 - i * 3, 8, 'light');
      }
      box(x + 9, y + 1, 2, 11, 'cream');
      break;
    case 'haqiba':
      edge(x + 4, y, 8, 8, 'sun');
      edge(x + 1, y + 4, 14, 10, 'cloth');
      edge(x + 3, y + 6, 10, 6, 'fold');
      box(x + 7, y + 6, 3, 3, 'gold');
      break;
    case 'tard':
      edge(x + 1, y + 2, 14, 11, 'wicker');
      box(x + 2, y + 3, 12, 3, 'floor');
      box(x + 7, y + 3, 2, 9, 'bright');
      line(x + 2, y + 7, 12, 'bright');
      break;
    case 'qutn':
      edge(x + 2, y + 4, 12, 7, 'cream');
      edge(x + 5, y + 1, 7, 10, 'light');
      box(x + 2, y + 5, 12, 4, 'light');
      line(x + 4, y + 10, 8, 'cream');
      box(x + 5, y + 11, 3, 2, 'leaf');
      box(x + 8, y + 10, 3, 2, 'green');
      break;
    case 'ibra':
      edge(x + 1, y + 6, 13, 7, 'red');
      line(x + 2, y + 7, 11, 'orange');
      for (let i = 0; i < 8; i++) {
        box(x + 6 + i, y + 8 - i, 2, 1, 'ink');
        box(x + 6 + i, y + 7 - i, 1, 1, 'light');
      }
      box(x + 11, y + 1, 2, 2, 'blue');
      break;
  }
}
export function drawYard(g, r, frame = 0, t = 1) {
  const config = commission(r.id),
    { box, edge, line } = pencils(g);
  const width = cols * 16,
    height = rows * 16;
  box(0, 0, width, height, 'edge');
  for (let y = 3; y <= 7; y++)
    for (let x = 1; x <= 13; x++) {
      const a = x * 16,
        b = y * 16;
      box(a, b, 16, 16, 'shade');
      box(a, b, 15, 15, 'floor');
      line(a, b, 15, 'sun');
      line(a + 3, b + 11 - ((x * y) % 7), 3, 'shade');
      line(a + 7, b + 9 - ((x * y) % 5), 2, 'sun');
    }
  for (let i = 0; i < 15; i++) {
    const x = i * 16;
    edge(x, 0, 16, 32, 'wood');
    box(x + 2, 3, 12, 25, i % 2 ? 'floor' : 'shade');
    line(x + 2, 5, 11, 'sun');
    edge(x, 142, 16, 18, 'wood');
    line(x + 2, 144, 12, 'floor');
  }
  for (const x of [0, 224])
    for (let i = 0; i < 5; i++) {
      edge(x, i * 16 + 48, 16, 16, 'wood');
      box(x + 2, i * 16 + 49, 3, 13, 'wicker');
      box(x + 11, i * 16 + 50, 2, 13, 'edge');
    }
  for (const x of [2, 72, 150, 227]) {
    edge(x, 4, 11, 18, 'window');
    box(x + 2, 7, 7, 11, 'bright');
    box(x + 5, 6, 1, 14, 'shade');
    line(x, 12, 11, 'shade');
  }
  for (const y of [34, 130]) {
    edge(0, y, 240, 18, 'wood');
    box(1, y + 1, 238, 12, 'wicker');
    line(1, y + 1, 238, 'sun');
    line(1, y + 12, 238, 'edge');
    for (let i = 0; i < 15; i++) line(i * 16, y + 8, 2, 'floor');
  }
  for (const [i, p] of stops.entries()) {
    const [x, y] = at(p);
    const table = i < 3 ? 28 : 125;
    edge(x - 8, table, 32, 17, 'floor');
    line(x - 7, table + 1, 30, 'sun');
    icon(g, config.stations[i], x, table);
    if (i < 3) {
      const a = x - 17;
      for (let j = 0; j < 8; j++) {
        edge(a + j * 6, 1, 7, j % 2 ? 16 : 18, j % 2 ? 'cream' : ['red', 'cloth', 'blue'][i]);
        line(a + 1 + j * 6, 13, 5, 'gold');
      }
    }
    line(x + 2, y + (i < 3 ? 4 : 11), 12, 'gold');
    line(x + 6, y + (i < 3 ? 5 : 10), 4, 'cream');
  }
  for (const p of config.rough) {
    const [x, y] = at(p);
    for (let i = 0; i < 3; i++) {
      edge(x + 1 + i * 4, y + 4 + (i % 2) * 4, 5, 4, 'wood');
      line(x + 2 + i * 4, y + 5 + (i % 2) * 4, 3, 'wicker');
    }
  }
  const [cx, cy] = at(desk);
  edge(cx - 5, cy - 1, 26, 18, 'cloth');
  edge(cx - 3, cy + 1, 22, 14, 'fold');
  box(cx + 6, cy + 5, 5, 5, 'bright');
  for (let i = 0; i < 8; i++) {
    box(cx - 4 + i * 3, cy - 3, 1, 3, 'cream');
    box(cx - 4 + i * 3, cy + 16, 1, 3, 'cream');
  }
  for (let i = 0; i < r.sent; i++) icon(g, 'tard', 152 + 18 * i, 141);
  const [fx, fy] = at(r.prev),
    [tx, ty] = at(r.pos);
  const x = Math.round(fx + (tx - fx) * t),
    y = Math.round(fy + (ty - fy) * t);
  box(x + 2, y + 13, 12, 3, 'shade');
  draw(
    g,
    r.fit,
    x,
    y - 8,
    r.dir,
    t < 1 ? (r.steps % 2 ? 1 : 3) : 0,
    r.done ? 'emote' : t < 1 ? 'walk' : 'idle',
    frame % 4
  );
  if (!r.done) for (let i = 0; i < 3; i++) line(x + 5 + i, y - 13 + i, 6 - 2 * i, 'bright');
}
