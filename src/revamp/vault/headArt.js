// The court, moving water, consoles and ten machines share one 16-pixel
// tile scale. Bodies are always the game's native faceless 16 by 24 cast.
import { neighbours } from '../town/town.js';
import { draw as tailored } from '../character/tailor.js';
import { staff, onDuty } from './shifts.js';
import { at, points, court, workerHome } from './headworks.js';
import { start, core, tile } from './works.js';
export const headSize = [432, 272];
const tones = {
  ink: '#211933',
  iron: '#282240',
  pit: '#3c2941',
  beam: '#66353b',
  wood: '#925045',
  oak: '#bb7350',
  grain: '#f1b367',
  copper: '#ce7743',
  gold: '#f7ab45',
  light: '#ffdd85',
  cream: '#fff4ce',
  lamp: '#ff7f37',
  amber: '#fdc754',
  ember: '#e84f39',
  danger: '#992d49',
  red: '#e53f44',
  plum: '#55365a',
  iris: '#795080',
  violet: '#9b75a7',
  petal: '#e6a5b7',
  rose: '#ff768d',
  midnight: '#1d2446',
  shadow: '#202d50',
  slate: '#3a4863',
  stone: '#556881',
  cloud: '#879eb1',
  mist: '#b0c9cc',
  pine: '#234853',
  moss: '#2c696d',
  jade: '#389278',
  green: '#77c973',
  lime: '#d2e979',
  abyss: '#13355c',
  canal: '#08608a',
  water: '#158bb1',
  blue: '#26b7c9',
  aqua: '#6de0da',
  foam: '#ccfff7',
  sand: '#efd18a',
  clay: '#d58d5c',
  bronze: '#8f5b41',
  dust: '#bf8b6d',
  khaki: '#f5ce93',
  canvas: '#fff0b3',
};
const teams = ['gold', 'aqua', 'lime', 'rose'];
const themes = [
  ['pine', 'moss', 'jade', 'stone', 'cloud', 'mist', 'jade', 'aqua', 'midnight', 'water'],
  ['pit', 'beam', 'wood', 'bronze', 'dust', 'khaki', 'ember', 'amber', 'pit', 'lamp'],
  ['shadow', 'slate', 'stone', 'cloud', 'mist', 'cream', 'blue', 'light', 'blue', 'cream'],
  ['iron', 'plum', 'iris', 'slate', 'stone', 'cloud', 'violet', 'petal', 'midnight', 'iris'],
];
const facings = ['down', 'left', 'right', 'up'];
const posOn = (x, y, step, n, r) => [
  Math.round(x + Math.sin((step * 2 * Math.PI) / n) * r),
  Math.round(y - Math.cos((step * 2 * Math.PI) / n) * r),
];
function tools(canvas, people, frame) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  const box = (x, y, w, h, c) => {
    g.fillStyle = tones[c];
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const bar = (x, y, w, c) => box(x, y, w, 1, c);
  const edge = (x, y, w, h, c, b = 'ink') => {
    box(x, y, w, h, b);
    box(x + 1, y + 1, w - 2, h - 2, c);
  };
  const oval = (x, y, w, h, c) => {
    for (let j = -h; j <= h; j++) {
      const d = Math.floor(Math.sqrt(1 - (j / h) ** 2) * w);
      bar(x - d, y + j, d * 2 + 1, c);
    }
  };
  function line(x, y, u, v, c, w = 1) {
    const n = Math.max(1, Math.abs(x - u), Math.abs(y - v));
    for (let i = 0; i <= n; i++) box(x + ((u - x) * i) / n, y + ((v - y) * i) / n, w, w, c);
  }
  function glow(x, y, r, c) {
    for (let i = 0; i < 4; i++) {
      const a = Math.floor((r * (4 - i)) / 4);
      g.globalAlpha = 0.07 + i / 35;
      oval(x, y, a, a, c);
    }
    g.globalAlpha = 1;
  }
  function lamp(x, y, lit = true) {
    edge(x - 4, y - 1, 9, 14, 'wood');
    edge(x - 6, y - 4, 13, 6, 'copper');
    bar(x - 5, y - 3, 11, 'light');
    box(x - 3, y + 2, 7, 8, lit ? 'gold' : 'beam');
    if (lit) {
      box(x - 2, y + 2, 4, 6, 'cream');
      glow(x, y + 6, 16 + (frame % 3), 'amber');
    }
  }
  function pipe(x, y, w, h) {
    edge(x, y, w, h, 'wood');
    if (w > h) {
      bar(x + 1, y + 1, w - 2, 'light');
      bar(x + 1, y + 2, w - 2, 'copper');
      for (let i = 4; i < w - 2; i += 17) {
        edge(x + i, y - 1, 5, h + 2, 'gold');
        box(x + i + 1, y, 1, h, 'cream');
      }
    } else {
      box(x + 1, y + 1, 1, h - 2, 'light');
      box(x + 2, y + 1, 1, h - 2, 'copper');
      for (let i = 4; i < h - 2; i += 17) {
        edge(x - 1, y + i, w + 2, 5, 'gold');
        bar(x, y + i + 1, w, 'cream');
      }
    }
  }
  function rivet(x, y) {
    box(x, y, 3, 3, 'ink');
    box(x, y, 2, 2, 'gold');
    box(x, y, 1, 1, 'cream');
  }
  function cog(x, y, r, step = 0, c = 'gold', n = 8) {
    for (const [d, t] of [
      [r, 'ink'],
      [r - 1, c],
      [r - 4, 'wood'],
      [r - 5, 'iron'],
    ])
      oval(x, y, d, d, t);
    for (let j = 0; j < n; j++) {
      const [u, v] = posOn(x, y, j + step, n, r - 2);
      line(x - 1, y - 1, u - 1, v - 1, 'copper', 3);
      line(x, y, u, v, 'light');
      edge(u - 2, v - 2, 5, 5, c);
      bar(u - 1, v - 1, 3, 'light');
    }
    oval(x, y, 5, 5, 'ink');
    oval(x, y, 4, 4, 'wood');
    oval(x, y - 1, 3, 3, 'gold');
    rivet(x - 1, y - 1);
  }
  function person(x, y, row, dir, step, fit) {
    g.globalAlpha = 0.45;
    oval(x + 8, y + 13, 8, 3, 'ink');
    g.globalAlpha = 1;
    if (fit) tailored(g, fit, x, y - 8, dir, step, step ? 'walk' : 'idle', (frame >> 1) % 4);
    else if (people)
      g.drawImage(
        people,
        (facings.indexOf(dir) * 4 + step) * 16,
        row * 24,
        16,
        24,
        x,
        y - 8,
        16,
        24
      );
  }
  return { g, box, bar, edge, oval, line, glow, lamp, pipe, rivet, cog, person, frame };
}
function skyline(b, theme, online) {
  const { box, bar, edge, oval, pipe, lamp, rivet, frame } = b;
  const [dark, base, lit, , , , cloth, fringe, sky, distance] = themes[theme];
  box(0, 0, 432, 48, dark);
  for (let j = 0; j < 6; j++)
    for (let x = -9 * (j % 2); x < 432; x += 18) {
      box(x, 8 * j, 17, 7, base);
      bar(x, 8 * j, 17, lit);
      bar(x + 2, 8 * j + 4, (x + 9 + j) % 8, dark);
    }
  for (const x of [40, 136, 216, 296, 392]) {
    const gate = x === 136 || x === 296;
    for (const [r, c] of [
      [22, 'ink'],
      [21, 'wood'],
      [19, 'gold'],
      [17, 'copper'],
      [15, 'ink'],
      [13, sky],
    ]) {
      oval(x, 23, r, r, c);
      box(x - r, 23, 2 * r + 1, 20, c);
    }
    for (let j = 0; j < 9; j++) bar(x - 10, 24 + j * 2, 21, distance);
    if (theme === 3)
      for (let j = 0; j < 12; j++)
        box(x - 9 + ((j * 7) % 17), 16 + ((j * 5 + x) % 15), 1, 1, j % 3 ? 'cream' : 'petal');
    if (theme === 2 || theme === 0) {
      oval(x + 4, 19, 4, 4, theme === 2 ? 'cream' : 'lime');
      for (let j = 0; j < 4; j++) {
        const h = 6 + ((j + x) % 10);
        box(x - 12 + j * 6, 38 - h, 6, h, theme === 0 ? 'jade' : 'sand');
        oval(x - 9 + j * 6, 38 - h, 3, 3, theme === 0 ? 'green' : 'canvas');
      }
    }
    if (gate) {
      edge(x - 13, 25, 27, 13, 'midnight');
      for (let j = 0; j < 4; j++) box(x - 10 + j * 6, 26, 2, 11, 'copper');
      edge(x - 16, 36, 33, 7, 'oak');
      bar(x - 15, 37, 31, 'light');
      box(x - 9, 38, 19, 11, 'canal');
      for (let j = 0; j < 6; j++) {
        box(x - 8 + 3 * j, 38, 2, 12, j % 2 ? 'blue' : 'water');
        box(x - 8 + 3 * j, 38 + ((frame + j * 7) % 8), 2, 4, online ? 'foam' : 'aqua');
      }
    } else {
      box(x - 1, 11, 3, 30, 'iron');
      bar(x - 12, 25, 25, 'iron');
      edge(x - 22, 40, 45, 7, 'wood');
      bar(x - 21, 41, 43, 'light');
    }
  }
  for (const x of [5, 74, 101, 173, 259, 331, 358, 426]) {
    edge(x - 5, 0, 11, 46, base);
    box(x - 4, 1, 3, 42, lit);
    edge(x - 8, 39, 17, 8, 'wood');
    bar(x - 7, 40, 15, 'light');
    rivet(x - 1, 42);
    lamp(x, 17);
  }
  for (const x of [86, 188, 244, 346]) {
    edge(x - 6, 2, 13, 29, cloth);
    box(x - 3, 3, 2, 26, fringe);
    for (let j = 0; j < 6; j++) bar(x - 5 + j, 30 + j, 11 - j * 2, cloth);
    bar(x - 5, 25, 11, fringe);
    rivet(x - 1, 6);
  }
  pipe(0, 0, 432, 5);
}
function surface(b, plan, theme, online) {
  const { box, bar, edge, rivet, frame, oval, lamp, pipe, g } = b;
  const [dark, base, , shade, body, rim] = themes[theme];
  box(0, 46, 432, 226, 'abyss');
  for (let j = 0; j < 14; j++)
    for (let i = 0; i < 27; i++) {
      const y = 48 + 16 * j,
        x = i * 16,
        k = (i * 17 + j * 11 + plan.seed) % 13;
      box(x, y, 16, 16, k % 2 ? 'canal' : 'water');
      for (let n = 0; n < 5; n++)
        bar(
          x + ((k + 3 * n) % 9),
          y + ((n * 5 + k + frame) % 16),
          3 + (k % 5),
          n === 0 ? (online ? 'foam' : 'blue') : n % 2 ? 'canal' : 'blue'
        );
    }
  // Deep water beneath the platforms and a line of light at the walls.
  for (const x of [49, 375])
    for (let k = 0; k < 6; k++) {
      g.globalAlpha = 0.32 - k * 0.05;
      box(x + k, 49, 5, 184, 'abyss');
      g.globalAlpha = 1;
    }
  for (const x of [136, 296]) {
    for (let i = 0; i < 7; i++) {
      oval(x + (i - 3) * 4, 47 + ((i + frame) % 3), 4, 2, i % 2 ? 'foam' : 'aqua');
    }
  }
  for (const p of plan.open) {
    const [x, y] = at(p);
    if (!plan.open.has(p + 27) && !plan.posts.has(p + 27)) {
      box(x, y + 16, 16, 5, 'iron');
      bar(x, y + 16, 16, dark);
      bar(x + 2, y + 17, 12, 'beam');
      bar(x + 2, y + 21, 9, 'blue');
    }
  }
  for (const p of plan.open) {
    const [x, y] = at(p),
      k = (p * 17 + plan.seed) % 71;
    if (plan.bridges.has(p)) {
      box(x, y, 16, 16, 'beam');
      for (let j = 0; j < 4; j++) {
        box(x + 1 + j * 4, y, 3, 15, j % 3 ? 'oak' : 'wood');
        bar(x + 1 + j * 4, y + 1, 3, 'grain');
      }
      for (const v of [y, y + 13]) {
        bar(x, v, 16, 'iron');
        bar(x, v + 1, 16, 'gold');
      }
      continue;
    }
    box(x, y, 16, 16, shade);
    box(x + 1, y + 1, 15, 15, body);
    bar(x + 1, y + 1, 15, rim);
    box(x + 1, y + 2, 1, 12, rim);
    if (k % 4 < 2) {
      bar(x + 3 + (k % 6), y + 6, 3, shade);
      bar(x + 4 + (k % 4), y + 10, 4, shade);
    }
    if (k % 4 === 2) bar(x + 2, y + 14, 13, rim);
    if ([6, 20].includes(p % 27) || [3, 13].includes(Math.floor(p / 27))) {
      box(x + 7, y + 7, 3, 3, k % 2 ? shade : rim);
    }
    if (p % 27 === 13 || Math.floor(p / 27) === 8) {
      const vert = p % 27 === 13;
      for (const d of [1, 13]) {
        box(x + (vert ? d : 0), y + (vert ? 0 : d), vert ? 2 : 16, vert ? 16 : 2, dark);
        box(
          x + (vert ? d : 0),
          y + (vert ? 0 : d),
          vert ? 1 : 16,
          vert ? 16 : 1,
          online ? 'aqua' : 'copper'
        );
      }
    }
  }
  for (const p of plan.posts) {
    const [x, y] = at(p);
    edge(x, y + 1, 16, 15, dark);
    edge(x, y - 3, 16, 13, base);
    bar(x + 1, y - 2, 14, shade);
    if (p % 2) {
      edge(x + 3, y, 10, 7, 'wood');
      rivet(x + 6, y + 2);
    } else {
      bar(x + 2, y + 2, 12, 'ink');
      bar(x + 2, y + 5, 12, 'ink');
    }
  }
  for (const x of [56, 375]) {
    for (let y = 54; y <= 226; y += 9) {
      edge(x, y, 3, 8, 'beam');
      box(x + 1, y + 1, 1, 4, 'gold');
    }
    for (const y of [59, 91, 123, 155, 187, 219]) {
      edge(x - 2, y, 7, 10, 'copper');
      rivet(x, y + 2);
    }
  }
  // The inlet bridge carries the approach to the south gate.
  edge(193, 228, 46, 44, 'beam');
  for (let i = 0; i < 7; i++) {
    box(195, 230 + 6 * i, 42, 5, i % 2 ? 'wood' : 'oak');
    bar(195, 230 + 6 * i, 42, 'grain');
  }
  for (const x of [192, 233]) {
    pipe(x, 227, 6, 47);
    lamp(x + 2, 237);
  }
  for (const x of [69, 357]) {
    for (const y of [61, 108, 164, 211]) {
      edge(x - 6, y - 3, 15, 23, 'iron');
      bar(x - 5, y + 17, 13, 'slate');
      edge(x - 4, y - 3, 11, 18, 'beam');
      rivet(x, y + 10);
      lamp(x + 1, y - 2);
      bar(x - 3, y + 19, 10, 'aqua');
    }
  }
}
function docks(b, config, turn, call) {
  const { box, bar, edge, person, frame, rivet, pipe, cog, oval } = b;
  const duty = config.duty;
  for (const [x, y, w, h, j] of [
    [1, 54, 47, 184, 0],
    [384, 54, 47, 184, 1],
    [61, 247, 134, 25, 2],
    [237, 247, 134, 25, 3],
  ]) {
    edge(x, y, w, h, 'beam');
    for (let i = 2; i < h - 5; i += 7) {
      box(x + 2, y + i, w - 4, 6, i % 3 ? 'oak' : 'wood');
      bar(x + 2, y + i, w - 4, 'grain');
    }
    for (let i = 3; i < w - 3; i += 13) rivet(x + i, y + 3);
    if (j < 2) {
      const c = teams[duty[j]];
      pipe(x + 20, y + 2, 6, h - 4);
      for (let i = 0; i < 5; i++) {
        const v = y + i * 32 + 9;
        edge(x + 17, v, 13, 18, 'iron');
        if (i % 2) {
          cog(x + 23, v + 9, 7, frame * 0.03, c, 5);
        } else {
          box(x + 20, v + 3, 7, 11, 'slate');
          const h = 4 + ((frame + i + j) % 7);
          box(x + 20, v + 14 - h, 7, h, c);
          bar(x + 20, v + 14 - h, 7, 'cream');
          for (let k = 0; k < 3; k++) bar(x + 20, v + 6 + 3 * k, 7, 'iron');
        }
        if (i < 4)
          for (const off of [1, 30]) {
            edge(x + off, v + 20, 16, 6, 'wood');
            bar(x + off + 1, v + 21, 14, 'grain');
            if ((j + i + off) % 2 === 0) {
              edge(x + off + 3, v + 16, 10, 6, 'cream');
              bar(x + off + 4, v + 18, 7, 'beam');
            } else {
              oval(x + off + 5, v + 19, 3, 3, 'iron');
              oval(x + off + 5, v + 18, 2, 2, c);
              rivet(x + off + 10, v + 17);
            }
          }
      }
    } else {
      bar(x + 2, y + 4, w - 4, teams[duty[j]]);
      pipe(x, y - 5, w, 5);
    }
  }
  const crew = staff(config);
  crew.forEach((member, i) => {
    const [x, y] = at(workerHome(i));
    const row = neighbours[member.person].row;
    const active = onDuty(member, turn) || call === member.job;
    const dir =
      y === 256 ? 'up' : x < 48 ? (x === 0 ? 'right' : 'left') : x === 416 ? 'left' : 'right';
    person(x, y - (y === 256 ? 2 : 0), row, dir, active ? 1 + (Math.floor(frame / 2) % 3) : 0);
    if (active) {
      edge(x + 5, y - 13, 6, 5, teams[member.job]);
      box(x + 7, y - 12, 2, 1, 'cream');
    }
  });
}
function governor(b, r) {
  const { box, bar, edge, line, cog, pipe, rivet, oval, glow, frame } = b;
  const { phase, config } = r;
  const type = config.machine % 10;
  const online = r.done === 'Restored';
  const tint = online ? 'lime' : r.stun ? 'aqua' : teams[phase];
  const spin = r.stun ? 0 : frame * (online ? 0.14 : 0.05);
  const [cx, cy] = at(core),
    x = cx + 8,
    y = cy + 5;
  edge(x - 40, y - 37, 80, 80, 'pit');
  edge(x - 37, y - 35, 74, 76, 'beam');
  edge(x - 35, y - 34, 70, 67, 'iron');
  for (let j = 0; j < 6; j++) bar(x - 30, y - 30 + j * 11, 60, j % 2 ? 'shadow' : 'slate');
  for (const off of [-39, 32]) {
    pipe(x + off, y - 37, 7, 76);
    for (const dy of [-34, 22]) {
      edge(x + off - 1, y + dy, 9, 13, 'oak');
      rivet(x + off + 2, y + dy + 4);
    }
  }
  for (const off of [-30, 22]) {
    edge(x + off, y - 32, 9, 64, 'pit');
    box(x + off + 2, y - 30, 4, 60, 'slate');
  }
  function face(u, v, radius, index, n, c) {
    for (const [d, col] of [
      [radius, 'ink'],
      [radius - 1, 'gold'],
      [radius - 3, 'wood'],
      [radius - 5, 'cream'],
    ])
      oval(u, v, d, d, col);
    for (let i = 0; i < n; i++) {
      const [a, b] = posOn(u, v, i, n, radius - 8);
      box(a - 1, b - 1, 2, 2, 'beam');
    }
    const [a, b] = posOn(u, v, index, n, radius - 9);
    line(u - 1, v - 1, a, b, c, 2);
    oval(u, v, 3, 3, 'ink');
    rivet(u - 1, v - 1);
  }
  const dial = r.dial ?? [1, 2, 3, 0];
  if (type === 0) {
    cog(x - 16, y + 12, 14, -spin, 'copper');
    cog(x + 17, y + 12, 14, spin, 'gold');
    face(x, y - 5, 26, dial[0], 11, 'red');
  } else if (type === 1) {
    for (let i = 0; i < 4; i++) {
      const u = x - 28 + i * 14;
      edge(u, y - 25, 13, 48, 'abyss');
      box(u + 1, y - 17, 11, 39, 'water');
      for (let k = 0; k < 6; k++) bar(u + 2, y - 13 + ((k * 7 + frame) % 32), 8, 'aqua');
      const v = y - 15 + (dial[i] || 0) * 13;
      edge(u, v, 13, 20, 'oak');
      rivet(u + 5, v + 4);
      bar(u + 1, v + 15, 11, 'gold');
    }
    pipe(x - 30, y - 29, 60, 7);
  } else if (type === 2) {
    cog(x - 12, y - 10, 18, spin, tint);
    cog(x + 12, y + 10, 17, -spin, 'copper');
    for (const [i, o] of [
      [0, -19],
      [1, 19],
    ])
      face(x + o, y - Math.sign(o) * 19, 11, dial[i], 5, 'red');
  } else if (type === 3) {
    for (let i = 0; i < 6; i++) {
      const [u, v] = posOn(x, y, i + (dial[1] ? -spin : spin), 6, 22);
      line(x, y, u, v, 'copper', 3);
      oval(u, v, 8, 8, 'ink');
      oval(u, v, 7, 7, i % 2 ? 'copper' : 'oak');
      oval(u, v, 5, 5, i === dial[0] ? tint : 'cream');
      rivet(u - 1, v - 1);
    }
    cog(x, y, 13, -spin, 'gold');
  } else if (type === 4) {
    face(x, y, 29, dial[1] * 3, 12, 'red');
    const [a, c] = posOn(x, y, dial[0] + dial[1] / 4, 12, 13);
    line(x - 1, y - 1, a - 1, c - 1, 'pine', 2);
    rivet(x - 1, y - 1);
  } else if (type === 5) {
    for (const v of [-26, -12, 2, 16]) {
      edge(x - 18, y + v, 42, 10, 'oak');
      bar(x - 16, y + v + 1, 37, 'grain');
    }
    for (let j = 0; j < 4; j++) {
      edge(x - 11, y - 25 + 14 * j, 15, 8, teams[dial[j] % 4]);
      rivet(x - 8, y - 23 + 14 * j);
    }
    pipe(x - 27, y - 30, 8, 60);
    cog(x + 16, y - 13, 12, spin);
    cog(x + 16, y + 10, 11, -spin, 'copper');
  } else if (type === 6) {
    pipe(x - 28, y - 7, 56, 7);
    pipe(x - 28, y + 7, 56, 7);
    for (let i = 0; i < 5; i++) {
      const u = x - 22 + 11 * i,
        v = y - 17 + (i % 2) * 18;
      edge(u - 4, v - 3, 9, 23, 'wood');
      box(u - 2, v, 5, 14, dial[i] ? 'gold' : 'midnight');
      if (dial[i]) {
        box(u - 1, v, 2, 12, 'cream');
        glow(u, v + 4, 14, 'gold');
      }
    }
  } else if (type === 7) {
    pipe(x - 29, y - 26, 58, 6);
    pipe(x - 4, y - 22, 8, 50);
    cog(x, y - 14, 14, spin);
    for (let i = 0; i < 2; i++) {
      const u = x + (i === 0 ? -19 : 19),
        v = y + 21 - (dial[i] ?? 0) * 6;
      line(u, y - 24, u, v, 'gold');
      edge(u - 9, v - 4, 19, 11, 'copper');
      bar(u - 7, v - 3, 15, 'light');
      rivet(u - 1, v - 1);
    }
  } else if (type === 8) {
    for (let j = 0; j < 3; j++) {
      const u = x - 28 + j * 19,
        h = (dial[j] ?? 0) * 6;
      edge(u, y - 21, 18, 45, 'water');
      box(u + 2, y - 19, 14, 41, 'abyss');
      if (h) {
        box(u + 2, y + 22 - h, 14, h, 'blue');
        bar(u + 2, y + 22 - h, 14, 'foam');
      }
      for (let k = 0; k < 6; k++) bar(u + 2, y + 20 - k * 6, 4, 'cream');
    }
    pipe(x - 31, y - 28, 62, 7);
    pipe(x - 30, y + 22, 60, 7);
  } else {
    for (let i = 0; i < 4; i++) {
      const u = x - 14 + (i % 2) * 28,
        v = y - 14 + Math.floor(i / 2) * 28;
      edge(u - 13, v - 13, 26, 26, 'slate');
      oval(u, v, 10, 10, 'ink');
      oval(u, v, 8, 8, 'copper');
      const [a, c] = posOn(u, v, dial[i], 4, 9);
      line(u - 1, v - 1, a - 1, c - 1, 'light', 3);
      rivet(u - 1, v - 1);
    }
  }
  edge(x - 30, y + 31, 60, 10, 'wood');
  bar(x - 27, y + 32, 54, 'light');
  for (let j = 0; j < 3; j++) {
    const u = x - 21 + j * 16;
    edge(u, y + 34, 12, 5, online || j < phase ? 'lime' : j === phase ? tint : 'iron');
  }
  if (r.shape === 'finish' || r.shape === 'parry') glow(x, y, 44, 'gold');
}
function marker(b, p, active, c) {
  const { edge, box, bar, frame } = b,
    [x, y] = at(p);
  edge(x, y, 16, 16, active ? c : 'iron');
  edge(x + 2, y + 2, 12, 12, active ? 'ink' : 'slate', active ? 'light' : 'cloud');
  box(x + 6, y + 5, 4, 6, active ? 'gold' : 'mist');
  if (active) {
    const t = (p === points[2].inner ? y + 17 : y - 7) + (frame % 4 === 1 ? 1 : 0);
    for (let j = 0; j < 5; j++) bar(x + 3 + j, t + j, 10 - j * 2, 'ink');
    for (let j = 0; j < 3; j++) bar(x + 5 + j, t + j + 1, 6 - j * 2, c);
  }
}
export function drawHeadworks(canvas, cast, r, player = 0, frame = 0, t = 1) {
  const b = tools(canvas, cast, frame),
    { config, phase = 0, turn = 0, mark, warning } = r;
  const map = court(config, phase),
    online = r.done === 'Restored';
  const theme = r.theme ?? config.course % 4;
  const { box, bar, edge, g, person, glow } = b;
  skyline(b, theme, online || r.rebuilt?.online);
  surface(b, map, theme, online || r.rebuilt?.online);
  docks(b, config, turn, r.call);
  governor(b, r);
  for (const port of points)
    for (const p of [port.inner, port.outer]) marker(b, p, p === mark, 'gold');
  if (r.optional != null && r.optional !== mark) marker(b, r.optional, true, 'aqua');
  if (warning?.show && !warning.blocked && !online) {
    for (const p of warning.cells) {
      const [x, y] = at(p);
      g.globalAlpha = warning.remaining === 1 ? 0.47 : 0.23;
      box(x + 1, y + 1, 14, 14, 'red');
      g.globalAlpha = 1;
      bar(x + 1, y + 1, 14, 'danger');
      bar(x + 1, y + 13, 14, 'danger');
      if (p !== mark && p !== r.optional) {
        for (let i = 0; i < 5; i++) {
          box(x + 5 + i, y + 6 + i, 2, 2, 'danger');
          box(x + 5 + i, y + 10 - i, 2, 2, 'danger');
        }
      }
    }
  }
  for (const p of r.path ?? []) {
    const [u, v] = at(p);
    edge(u + 6, v + 6, 5, 5, 'light');
  }
  const pos = r.pos ?? start;
  const [x, y] = at(pos),
    [a, c] = at(r.prev ?? pos);
  const u = Math.round(a + (x - a) * t),
    v = Math.round(c + (y - c) * t);
  if (r.guard || r.dodge) glow(u + 7, v + 6, 12, 'aqua');
  person(u, v, player, r.dir ?? 'up', t < 1 ? [1, 2, 3, 0][Math.floor(t * 4)] : 0, r.fit);
  for (let j = 0; j < 6; j++) bar(u + 2 + j, v - 17 + j, 12 - j * 2, 'ink');
  for (let j = 0; j < 4; j++) bar(u + 4 + j, v - 16 + j, 8 - j * 2, 'cream');
  if (r.shape === 'splash')
    for (let i = 0; i < 4; i++) box(u + i * 4, v + 13 - (i % 2) * 3, 3, 2, 'aqua');
}
export function sceneThings(r) {
  const nodes = [];
  const add = (name, kind, p, w = 1, h = 1, note = '') => {
    const [x, y] = at(p);
    nodes.push({ name, kind, x: x / 16, y: y / 16, w, h, note });
  };
  add('Machine ' + (r.config.machine + 1), 'governor', tile(11, 6), 5, 5);
  for (const port of points)
    for (const k of ['inner', 'outer']) add(port.name + ' ' + k, 'plate', port[k]);
  add('Player', 'person', r.pos ?? start, 1, 1.5);
  staff(r.config).forEach((m, i) => add(neighbours[m.person].name, 'crew', workerHome(i), 1, 1.5));
  const board = court(r.config, r.phase);
  for (const key of ['bridges', 'posts', 'basin']) for (const p of board[key]) add(key, key, p);
  for (const x of [40, 136, 216, 296, 392])
    add('Arch', 'wall', tile(0, 0) + Math.floor((x - 22) / 16), 3, 3);
  return nodes;
}
