import { frameRect } from '../shell/looks.js';
import { neighbours } from '../town/town.js';
import { mix } from '../expedition/routes.js';
import {
  stations,
  currentRoom,
  xy,
  cols,
  grid,
  rows,
  core,
  governors,
  stationIndex,
} from './works.js';
import { surge } from './operation.js';
import { staff, onDuty } from './shifts.js';

export const palette = {
  ink: '#1e1932',
  deep: '#2f2239',
  shadow: '#24172e88',
  brick: '#68404b',
  rim: '#955859',
  edge: '#d38962',
  light: '#ffe5ac',
  flame: '#fff7cf',
  amber: '#ffbd4d',
  red: '#ea503c',
  danger: '#852948',
  dust: '#e99c61',
  slate: '#384363',
  stone: '#57647a',
  flint: '#7e8a95',
  fog: '#b1b8b1',
  water: '#074167',
  canal: '#137b91',
  tide: '#2daaa5',
  blue: '#70e3da',
  foam: '#d5ffdd',
  jade: '#166155',
  green: '#9ada7e',
  rope: '#7e4938',
  bronze: '#b77646',
  copper: '#d99a54',
  brass: '#ffcf79',
  moss: '#315959',
  reef: '#447474',
  coral: '#69a296',
  shale: '#685274',
  plum: '#4b3d60',
  lilac: '#907997',
  iron: '#162239',
  night: '#30335b',
  dusk: '#554379',
  aqua: '#74f6f0',
  signal: '#f0a3d4',
  sky: '#88c8ef',
  skyLow: '#d0eeed',
  mist: '#e5f8f4',
  sand: '#d4a466',
  wave: '#397ca4',
  grass: '#729c43',
  blade: '#9cc959',
  leaf: '#4d793e',
};
export const teams = ['amber', 'blue', 'green', 'signal'];
const floors = [
  ['brick', 'rim', 'edge'],
  ['slate', 'stone', 'flint'],
  ['moss', 'reef', 'coral'],
  ['plum', 'shale', 'lilac'],
];
export const at = (cell) => xy(cell).map((p) => p * grid);
export function tools(canvas, cast) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  function box(x, y, w, h, c) {
    g.fillStyle = palette[c];
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function edge(x, y, w, h, c, line = 'ink') {
    box(x, y, w, h, line);
    box(x + 1, y + 1, w - 2, h - 2, c);
  }
  function disc(x, y, r, c, h = r) {
    for (let i = -h; i <= h; i++) {
      const d = Math.round(r * Math.sqrt(1 - (i / h) ** 2));
      box(x - d, y + i, 2 * d + 1, 1, c);
    }
  }
  function line(x1, y1, x2, y2, c, w = 1) {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
    for (let i = 0; i <= n; i++) box(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, w, w, c);
  }
  function glow(x, y, r, c, intensity = 0.34) {
    const light = g.createRadialGradient(x, y, 0, x, y, r);
    light.addColorStop(0, palette[c]);
    light.addColorStop(1, 'transparent');
    g.globalAlpha = intensity;
    g.fillStyle = light;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.globalAlpha = 1;
  }
  function person(x, y, row, dir, step = 0) {
    disc(x + 8, y + 14, 7, 'shadow', 2);
    const f = frameRect(row, dir, step);
    if (cast?.naturalWidth)
      g.drawImage(cast, f.x, f.y, 16, 24, Math.round(x), Math.round(y - 8), 16, 24);
  }
  return { g, box, edge, disc, line, glow, person };
}

function machine(t, r, frame) {
  const { box, edge, disc, line, glow } = t;
  const [xx, yy] = at(core),
    x = xx + 8,
    y = yy + 6;
  const type = governors[r.config.machine].shape;
  const spinning = r.stun ? 0 : r.done === 'Restored' ? frame : Math.floor(frame / 3);
  const shade = r.done === 'Restored' ? 'green' : r.stun ? 'blue' : 'amber';
  const size = r.hall === 2 ? 21 : 16;
  const hub = (a, b, z, turn = 0, teeth = 8) => {
    disc(a, b, z + 1, 'ink');
    disc(a, b, z, 'bronze');
    disc(a, b, z - 2, 'iron');
    for (let j = 0; j < teeth; j++) {
      const angle = (turn + j / teeth) * Math.PI * 2;
      const dx = Math.cos(angle),
        dy = Math.sin(angle);
      line(a, b, a + dx * (z - 1), b + dy * (z - 1), 'copper', 2);
      box(a + dx * z - 1, b + dy * z - 1, 3, 3, 'brass');
    }
    disc(a, b, Math.max(3, (z / 3) | 0), 'ink');
    disc(a, b, Math.max(2, (z / 3 - 1) | 0), shade);
    box(a, b, 1, 1, 'ink');
  };
  disc(x, y + 13, 24, 'shadow', 10);
  edge(x - 24, y + 10, 49, 14, 'bronze');
  edge(x - 22, y + 12, 45, 11, 'brick');
  for (const dx of [-21, 15]) {
    edge(x + dx, y - 14, 7, 30, 'copper');
    box(x + dx + 1, y - 11, 2, 24, 'brass');
    for (const h of [-14, 8]) edge(x + dx - 1, y + h, 9, 5, 'rim');
  }
  if (r.hall === 0) {
    edge(x - 18, y - 13, 37, 29, 'bronze');
    for (let i = 0; i < 4; i++) {
      edge(x - 14 + i * 7, y - 10, 7, 22, 'water');
      box(x - 13 + i * 7, y + 7 - r.step * 6, 5, 4 + r.step * 6, 'blue');
    }
    hub(x, y, 9, spinning / 30);
  } else if (r.hall === 1) {
    edge(x - 17, y - 20, 35, 36, 'stone');
    edge(x - 15, y - 17, 31, 24, 'ink');
    for (let i = 0; i < 5; i++) {
      const z = 4 + ((i * 7 + spinning) % 13);
      box(x - 13 + i * 6, y + 4 - z, 3, z, i === r.progress ? 'light' : 'blue');
    }
    for (const dx of [-10, 0, 10]) {
      disc(x + dx, y + 11, 4, 'ink');
      disc(x + dx, y + 11, 2, dx / 10 < r.progress - 1 ? 'green' : 'amber');
    }
  } else {
    switch (type) {
      case 0:
        hub(x, y, size, spinning / 36, 12);
        break;
      case 1:
        for (const dx of [-11, 0, 11]) {
          const height = 19 + Math.round(7 * Math.sin(spinning / 4 + dx));
          edge(x + dx - 4, y + 12 - height, 9, height, 'bronze');
          box(x + dx - 2, y + 13 - height, 3, height - 3, 'brass');
          edge(x + dx - 5, y + 10 - height, 11, 5, shade);
        }
        hub(x, y + 6, 10, spinning / 28);
        break;
      case 2:
        edge(x - 9, y - 22, 19, 40, 'iron');
        for (let j = 0; j < 5; j++) {
          const ly = y - 21 + ((j * 7 + spinning) % 35);
          line(x - 11, ly, x + 9, ly + 4, 'bronze', 3);
          line(x - 11, ly, x + 10, ly + 4, 'brass');
        }
        break;
      case 3:
        hub(x, y, 13, spinning / 40);
        for (let n = 0; n < 6; n++) {
          const angle = spinning / 12 + (n * Math.PI) / 3;
          line(
            x + Math.cos(angle) * 6,
            y + Math.sin(angle) * 6,
            x + Math.cos(angle) * 20,
            y + Math.sin(angle) * 20,
            'light',
            4
          );
        }
        disc(x, y, 4, 'red');
        break;
      case 4:
        disc(x, y, 20, 'ink');
        disc(x, y, 18, 'amber');
        disc(x, y, 16, 'deep');
        for (let n = 0; n < 12; n++)
          box(
            x + 14 * Math.cos((n * Math.PI) / 6),
            y + 14 * Math.sin((n * Math.PI) / 6),
            2,
            2,
            'light'
          );
        line(x, y, x + 7, y + 5, 'amber', 2);
        line(x, y, x + Math.cos(spinning / 6) * 13, y + Math.sin(spinning / 6) * 13, 'light', 2);
        disc(x, y, 3, shade);
        break;
      case 5:
        edge(x - 20, y - 18, 40, 36, 'iron');
        edge(x - 12, y - 18, 24, 15, 'bronze');
        edge(x - 16, y - 10 + (spinning % 10), 32, 8, 'brass');
        edge(x - 17, y + 10, 34, 5, 'stone');
        break;
      case 6:
        edge(x - 19, y - 20, 39, 38, 'iron');
        disc(x, y, 12, shade);
        for (let n = 0; n < 5; n++) edge(x - 18 + n * 8, y - 18, 4, 33, 'copper');
        for (const y0 of [-14, 10]) edge(x - 18, y + y0, 38, 5, 'bronze');
        break;
      case 7:
        edge(x - 14, y - 13, 28, 20, 'copper');
        for (let n = 0; n < 6; n++) line(x - 13 + n * 4, y - 12, x - 11 + n * 4, y + 3, 'light', 1);
        hub(x - 12, y, 10, -spinning / 33);
        hub(x + 12, y, 10, spinning / 33);
        break;
      case 8:
        edge(x - 19, y - 18, 38, 33, 'water');
        for (const dx of [-15, 2]) {
          const rise = (spinning + (dx < 0 ? 0 : 8)) % 16;
          edge(x + dx, y - 15, 14, 24 - rise, 'bronze');
          box(x + dx + 1, y + 7 - rise, 12, 2, 'brass');
          box(x + dx, y + 9, 14, 4, 'blue');
        }
        break;
      default:
        hub(x - 11, y - 6, 11, spinning / 25);
        hub(x + 11, y + 5, 12, -spinning / 25);
        hub(x + 9, y - 13, 7, spinning / 20);
        break;
    }
  }
  for (let i = 0; i < 3; i++)
    edge(x - 13 + 10 * i, y + 16, 7, 5, i < r.step || r.done === 'Restored' ? 'green' : 'iron');
  glow(x, y, 43, shade, 0.23);
  if (r.shape === 'finish' || r.shape === 'press' || r.stun > 0)
    for (let i = 0; i < 13; i++) {
      const a = (i * Math.PI * 2) / 13;
      const d = 20 + ((i * 3 + frame) % 13);
      box(x + d * Math.cos(a), y + d * Math.sin(a), 2, 2, shade);
    }
}
export function renderWorks(canvas, cast, r, player, frame = 0, t = 1) {
  const toolsHere = tools(canvas, cast);
  const { box, edge, disc, glow, person } = toolsHere;
  const map = currentRoom(r),
    danger = surge(r),
    [base, paver, glint] = floors[map.theme];
  const width = cols * grid,
    height = rows * grid;
  const wave = (x, y, n) => {
    box(x, y, 16, 16, 'water');
    for (let j = 0; j < 4; j++)
      box(x + ((frame + 5 * j + n) % 11), y + j * 4, 3 + (j % 2), 1, j === 2 ? 'blue' : 'canal');
  };
  const lamp = (x, y) => {
    edge(x - 5, y, 11, 5, 'bronze');
    disc(x, y - 3, 4, 'red');
    box(x - 2, y - 8, 5, 8, 'amber');
    box(x, y - 10, 2, 7, 'flame');
    glow(x, y - 4, 30, 'amber', 0.38);
  };
  box(0, 0, width, height, 'ink');
  for (let j = 0; j < 5; j++)
    for (let i = -1; i < 26; i++) {
      const x = 18 * i + (j % 2) * 9,
        y = j * 6;
      box(x, y, 17, 5, j % 2 ? 'deep' : 'brick');
      box(x, y, 16, 1, 'rim');
    }
  for (let y = 2; y < 17; y++) for (let x = 0; x < 27; x++) wave(x * 16, y * 16, (x + y) % 5);
  for (const x of [112, 208, 304]) {
    disc(x + 8, 24, 20, 'ink');
    disc(x + 8, 24, 17, 'bronze');
    disc(x + 8, 24, 14, 'deep');
    edge(x - 6, 22, 29, 13, 'iron');
    box(x - 4, 29, 25, 4, 'blue');
    for (let j = 0; j < 4; j++) box(x - 2 + j * 6, 20, 3, 12, 'bronze');
  }
  for (const y of [27, 240]) {
    edge(59, y, 314, 5, 'bronze');
    box(60, y + 1, 312, 1, 'brass');
  }
  for (const x of [59, 368]) {
    edge(x, 29, 5, 213, 'bronze');
    box(x + 2, 30, 1, 211, 'brass');
  }
  box(12 * 16, 7 * 16, 48, 48, 'iron');
  for (const p of map.open) {
    const [x, y] = at(p);
    const variation = mix(p + map.seed);
    box(x, y, 16, 16, base);
    box(x + 1, y + 1, 15, 15, paver);
    box(x + 1, y + 1, 15, 1, glint);
    box(x + 2 + (variation % 9), y + 5 + ((variation >>> 7) % 8), 3, 1, base);
    if (p % cols === 13 || Math.floor(p / cols) === 8) {
      const flow = r.done === 'Restored' ? 'blue' : 'copper';
      if (p % cols === 13) {
        box(x + 2, y, 2, 16, flow);
        box(x + 12, y, 2, 16, flow);
      } else {
        box(x, y + 2, 16, 2, flow);
        box(x, y + 12, 16, 2, flow);
      }
    }
  }
  for (const p of map.channels) {
    const [x, y] = at(p);
    box(x, y, 16, 2, 'iron');
    box(x, y + 2, 16, 1, 'slate');
    box(x + 2 + (frame % 4), y + 8, 7, 1, 'tide');
    box(x + 8 - (frame % 4), y + 9, 3, 1, 'blue');
    box(x, y + 14, 16, 2, 'canal');
  }
  for (const p of map.blocks) {
    const [x, y] = at(p);
    edge(x, y + 1, 16, 15, 'brick');
    box(x + 2, y + 3, 3, 10, 'edge');
    box(x + 9, y + 3, 5, 11, 'deep');
    edge(x, y - 2, 16, 8, 'rim');
    box(x + 2, y, 12, 1, 'edge');
    box(x + 6, y + 2, 4, 2, 'brass');
    box(x + 3, y + 14, 10, 1, 'ink');
  }
  if (danger.show && !danger.blocked && !r.done) {
    for (const p of danger.footprint) {
      const [x, y] = at(p);
      const tone = danger.remaining === 1 ? 'red' : 'amber';
      box(x + 1, y + 1, 14, 14, danger.remaining === 1 ? 'danger' : 'water');
      for (let n = 0; n < 3; n++)
        for (let xx = 0; xx < 12; xx++)
          box(x + 2 + xx, y + 3 + n * 4 + Math.round(Math.sin((xx + frame) * 0.6)), 1, 1, tone);
    }
  }
  for (const x of [64, 161, 264, 360]) lamp(x, 22);
  for (const x of [56, 372]) for (const y of [70, 198]) lamp(x, y);
  for (const [i, st] of stations.entries()) {
    const [x, y] = at(st.pos);
    const sign = stationIndex(r) === i && !r.done;
    const [centreX, centreY] = at(core);
    for (let n = 2; n < Math.max(Math.abs(x - centreX), Math.abs(y - centreY)) - 6; n += 9) {
      const shift = n + (frame % 9);
      const color = sign ? 'light' : 'rim';
      if (centreX === x) box(x + 3, y + 8 + Math.sign(centreY - y) * shift, 1, 3, color);
      else box(x + 8 + Math.sign(centreX - x) * shift, y + 3, 3, 1, color);
    }
  }
  for (const [i, l] of stations.entries()) {
    const [x, y] = at(r.hall === 2 ? l.deck : l.pos);
    const current = i === stationIndex(r) && !r.done;
    const c = current ? 'amber' : r.done === 'Restored' ? 'green' : 'blue';
    edge(x, y, 16, 16, c);
    edge(x + 2, y + 2, 12, 12, 'iron', c);
    disc(x + 8, y + 8, 4, c);
    box(x + 7, y + 7, 3, 3, 'ink');
    if (current) {
      glow(x + 8, y + 8, 23, 'amber');
      for (let k = 0; k < 5; k++)
        box(x + 3 + k, y - 8 + k + (frame % 10 < 5 ? 0 : 1), 10 - k * 2, 1, 'light');
    }
  }
  for (const x of [16, 384]) {
    edge(x - 2, 38, 38, 204, 'brick');
    for (let j = 0; j < 24; j++) {
      box(x - 1, 40 + j * 8, 36, 7, 'bronze');
      box(x, 40 + j * 8, 34, 1, 'copper');
    }
    for (let j = 0; j < 5; j++) edge(x - 2, 39 + j * 48, 38, 4, 'stone');
  }
  const crew = staff(r.config);
  for (const bot of crew) {
    const [x, y] = at(bot.pos),
      left = x < 100,
      active = onDuty(bot, r.turn),
      dx = left ? 1 : -1;
    const offset = active ? dx * 2 : 0;
    person(x + offset, y, neighbours[bot.person].row, left ? 'right' : 'left', active ? 1 : 0);
    edge(x + offset + 2, y + 14, 12, 3, teams[bot.job]);
    box(x + offset + (left ? 3 : 10), y, 3, 4, teams[bot.job]);
    if (active) {
      box(x + 6, y - 9, 3, 2, 'light');
      box(x + (left ? 13 : 0), y + 4, 4, 3, teams[bot.job]);
    }
  }
  for (const x of [32, 400]) for (const y of [25, 251]) lamp(x, y);
  machine(toolsHere, r, frame);
  const [toX, toY] = at(r.pos),
    [fromX, fromY] = at(r.prev);
  const x = Math.round(fromX + (toX - fromX) * t),
    y = Math.round(fromY + (toY - fromY) * t);
  if (r.guard || r.dodge || r.shape === 'splash') {
    disc(x + 8, y + 4, 13, r.shape === 'splash' ? 'red' : 'aqua');
    disc(x + 8, y + 4, 11, 'iron');
    glow(x + 8, y + 4, 24, 'blue');
  }
  person(x, y, player, r.dir, t < 1 && r.prev !== r.pos ? [1, 2, 3, 0][Math.floor(t * 4)] : 0);
  for (let j = 0; j < 5; j++) box(x + 3 + j, y - 16 + j, 10 - 2 * j, 1, 'ink');
  for (let j = 0; j < 3; j++) box(x + 5 + j, y - 15 + j, 6 - 2 * j, 1, 'flame');
  if (r.hall === 2 && r.done === 'Restored') {
    for (let n = 0; n < 35; n++)
      box(68 + ((n * 53) % 292), 202 + ((n * 17 + frame) % 60), 2, 2, 'foam');
  }
}
