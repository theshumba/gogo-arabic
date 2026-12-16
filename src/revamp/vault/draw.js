import { mix } from '../expedition/routes.js';
import { frameRect } from '../shell/looks.js';
import { warning, pos } from './engine.js';
const ink = '#19152a',
  purple = '#4b354b',
  stone = '#975d54',
  light = '#d19567',
  gold = '#ffbd50',
  flame = '#fff1aa',
  deep = '#15374c',
  aqua = '#2fa79d',
  foam = '#aaf3e0',
  danger = '#e15343',
  slate = '#32546a',
  shadow = '#251a32';
const floors = [
  ['#87644e', '#9c7b5c', '#b9976f'],
  ['#455069', '#51637e', '#647c91'],
  ['#467072', '#528481', '#79a292'],
];
export function paint(canvas, cast, s, row) {
  const r = s.run,
    g = canvas.getContext('2d'),
    [edge, tile, shine] = floors[r.stage];
  g.imageSmoothingEnabled = false;
  const box = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const dot = (x, y, c) => box(x, y, 1, 1, c);
  const circle = (x, y, a, c) => {
    for (let i = -a; i <= a; i++) {
      const w = Math.round(Math.sqrt(a * a - i * i));
      box(x - w, y + i, w * 2 + 1, 1, c);
    }
  };
  const torch = (x, y) => {
    box(x - 2, y, 5, 10, ink);
    box(x - 1, y, 2, 8, stone);
    box(x - 4, y, 9, 3, shadow);
    box(x - 3, y, 7, 1, gold);
    circle(x, y - 3, 3, danger);
    box(x - 2, y - 6, 4, 5, gold);
    box(x - 1, y - 8, 2, 6, flame);
    dot(x + 2, y - 9, gold);
    const glow = g.createRadialGradient(x, y - 4, 0, x, y - 4, 33);
    glow.addColorStop(0, 'rgba(255,174,62,.55)');
    glow.addColorStop(1, 'rgba(255,142,40,0)');
    box(x - 33, y - 37, 66, 66, glow);
  };
  const col = (x, y) => {
    box(x - 2, y + 10, 23, 7, shadow);
    box(x, y - 8, 18, 23, ink);
    box(x + 2, y - 8, 14, 20, stone);
    box(x + 3, y - 6, 3, 17, light);
    box(x + 9, y - 6, 6, 18, purple);
    box(x, y + 6, 18, 3, ink);
    box(x + 1, y + 6, 16, 1, light);
    box(x - 1, y - 9, 20, 7, ink);
    box(x, y - 8, 18, 4, light);
    box(x + 1, y - 7, 16, 3, stone);
    box(x + 3, y - 7, 12, 1, gold);
    box(x + 7, y - 1, 4, 5, ink);
    box(x + 8, y, 2, 3, aqua);
  };
  box(0, 0, 360, 246, ink);
  for (let j = 0; j < 6; j++)
    for (let i = -1; i <= 20; i++) {
      const x = 18 * i + (j % 2) * 9,
        y = 7 * j;
      box(x, y, 17, 6, j % 2 ? purple : shadow);
      box(x, y, 16, 1, stone);
    }
  box(0, 39, 360, 207, deep);
  for (let n = 0; n < 400; n++) {
    const x = mix(n) % 360,
      y = 42 + (mix(n + 13) % 203);
    box(x, y, 2 + (n % 6), 1, n % 4 ? slate : aqua);
  }
  box(31, 39, 298, 204, ink);
  box(34, 40, 292, 201, stone);
  box(36, 41, 288, 199, edge);
  const warn = warning(s);
  for (let y = 0; y < 9; y++)
    for (let x = 0; x < 13; x++) {
      const px = 37 + 22 * x,
        py = 42 + 22 * y,
        seed = mix(pos(x, y) + r.seed);
      box(px, py, 21, 21, tile);
      box(px, py, 21, 1, shine);
      box(px, py, 1, 20, shine);
      box(px + 3 + (seed % 12), py + 4 + (seed % 10), 3, 1, edge);
      box(px + 5, py + 6 + (seed % 12), 1, 1, shine);
      if (x === 6) {
        box(px + 1, py, 1, 21, edge);
        box(px + 19, py, 1, 21, edge);
      }
      if (warn.cells.includes(pos(x, y)) && !r.stun && warn.left <= 4) {
        const c = warn.left <= 2 ? danger : gold;
        box(px + 1, py + 1, 19, 19, deep);
        box(px + 2, py + 2, 17, 17, slate);
        for (let n = 0; n < 3; n++)
          for (let t = 0; t < 15; t++)
            dot(px + t + 3, py + 5 + n * 5 + Math.round(Math.sin(t * 0.7 + r.turn)), c);
        box(px + 2, py + 18, 17, 1, c);
      }
    }
  for (let i = 0; i < 3; i++) {
    const x = 48 + 22 * (2 + i * 4);
    circle(x, 21, 19, shadow);
    circle(x, 21, 17, light);
    circle(x, 21, 16, ink);
    box(x - 16, 19, 33, 21, ink);
    for (const k of [-1, 1]) {
      box(x + k * 15 - 2, 20, 5, 22, stone);
      box(x + k * 15 - 1, 21, 1, 21, light);
    }
    box(x - 10, 40, 21, 2, gold);
    box(x - 10, 43, 21, 1, flame);
    box(x - 2, 47, 5, 2, flame);
    box(x, 45, 1, 4, flame);
    torch(x - 28, 26);
    torch(x + 28, 26);
  }
  for (const x of [5, 336])
    for (const y of [52, 96, 140, 184, 228]) {
      col(x, y);
      torch(x + 9, y - 3);
    }
  if (r.stage === 2) {
    const x = 180,
      y = 75;
    circle(x, y, 19, shadow);
    circle(x, y, 17, stone);
    circle(x, y, 14, ink);
    for (let i = 0; i < 12; i++) {
      const a = ((i + r.turn / 12) * Math.PI) / 6;
      for (let j = 3; j <= 17; j++)
        box(x + Math.cos(a) * j - 1, y + Math.sin(a) * j - 1, 3, 3, j > 14 ? gold : light);
    }
    circle(x, y, 7, shadow);
    circle(x, y, 5, r.unlocked ? foam : danger);
    circle(x, y, 2, ink);
    if (r.flash === 'hit' || r.flash === 'finish')
      for (let i = 0; i < 14; i++) box(x + (mix(i) % 48) - 24, y - (mix(i + 3) % 19), 2, 2, flame);
  }
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 13; x++) if (r.stones.includes(pos(x, y))) col(39 + x * 22, 44 + y * 22);
    if (r.y === y) {
      const x = 48 + 22 * r.x,
        py = 52 + y * 22;
      if (r.guard || r.dodge || r.flash === 'splash') {
        circle(x, py - 3, 12, r.flash === 'splash' ? danger : foam);
        circle(x, py - 3, 10, deep);
      }
      box(x - 7, py + 6, 14, 3, shadow);
      const f = frameRect(row, r.dir, r.turn % 4);
      if (cast.naturalWidth) g.drawImage(cast, f.x, f.y, 16, 24, x - 8, py - 15, 16, 24);
      else box(x - 3, py - 6, 7, 10, gold);
      box(x - 2, py - 20, 5, 2, flame);
      dot(x, py - 18, flame);
    }
  }
}
