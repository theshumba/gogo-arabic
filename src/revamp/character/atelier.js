import { tools, inks } from '../life/pixels.js';
import { grid, palette, dyes } from './tailor.js';

// These are both the render anchors and the review tool's placement data.
export const studioW = 80,
  studioH = 64;
export const fittings = [
  ['Arch', 'lit plaster', 20, 3, 40, 44],
  ['Left fabric shelf', 'fabric', 0, 17, 17, 30],
  ['Right fabric shelf', 'fabric', 63, 17, 17, 30],
  ['Left hanging lamp', 'light', 13, 4, 7, 14],
  ['Right hanging lamp', 'light', 60, 4, 7, 14],
  ['Left planter', 'flowers', 17, 37, 9, 12],
  ['Right planter', 'flowers', 54, 37, 9, 12],
  ['Changing mat', 'rug', 16, 46, 48, 15],
  ['Walker', 'player', 32, 28, 16, 24],
];
export function model(g, w, x, y, dir = 'down', step = 0, pose = 'idle', phase = 0) {
  const rows = grid(w, dir, step, pose, phase);
  const colours = palette(w);
  for (let j = 0; j < 24; j++)
    for (let i = 0; i < 16; i++) {
      const c = rows[j][i];
      if (c === '.') continue;
      g.fillStyle = colours[c];
      g.fillRect(x + i, y + j, 1, 1);
    }
}
export function atelier(g, w, dir = 'down', pose = 'idle', phase = 0) {
  const { r, box, oval, dot, line, aureole, gem, shadow } = tools(g);
  const {
    ink,
    gold,
    cream,
    glint,
    edge,
    oak,
    sand,
    ochre,
    jade,
    sea,
    air,
    water,
    linen,
    pine,
    lime,
    green,
    shade,
    deepShade,
    leaf,
    red,
    rust,
    plum,
    blush,
    light,
  } = inks;
  r(0, 0, studioW, studioH, linen);
  for (let i = 0; i < 6; i++) {
    const y = 2 + 7 * i;
    r(0, y, 80, 1, sand);
    for (let j = i % 2 ? 7 : 0; j < 80; j += 15) r(j, y + 1, 1, 6, sand);
  }
  r(0, 33, 80, 11, edge);
  for (let i = 0; i < 80; i += 5) r(i, 34, 4, 9, oak);
  r(0, 32, 80, 1, gold);
  for (let j = 44; j < 64; j += 5) {
    r(0, j, 80, 5, ochre);
    r(0, j, 80, 4, sand);
    r(0, j, 80, 1, linen);
    for (let i = (j % 3) * 3; i < 80; i += 21) {
      r(i, j, 1, 4, ochre);
      r(i + 3, j + 2, 4, 1, ochre);
    }
  }
  r(0, 44, 80, 1, oak);
  r(0, 45, 80, 2, shade);
  r(0, 0, 80, 6, oak);
  r(0, 1, 80, 3, edge);
  r(0, 5, 80, 1, gold);
  for (let i = 0; i < 80; i += 4) dot(i + 1, 2, sand);
  for (const [name, kind, x, y, width, height] of fittings) {
    if (kind === 'lit plaster') {
      for (let i = 0; i < height; i++) {
        const k = Math.max(0, 17 - i * 1.4);
        const left = Math.round(k * 0.8);
        r(x + left, y + i, width - 2 * left, 1, ink);
        if (i > 0) r(x + left + 1, y + i, width - 2 * left - 2, 1, ochre);
        if (i > 2) r(x + left + 3, y + i, width - 2 * left - 6, 1, jade);
        if (i > 3) r(x + left + 4, y + i, width - 2 * left - 8, 1, sea);
        if (i > 5) r(x + left + 6, y + i, width - 2 * left - 12, 1, gold);
        if (i > 6) r(x + left + 7, y + i, width - 2 * left - 14, 1, red);
        if (i > 7) r(x + left + 8, y + i, width - 2 * left - 16, 1, i < 17 ? rust : cream);
      }
      for (const side of [x + 2, x + width - 6]) {
        box(side, y + 15, 4, height - 15, sea, jade);
        box(side - 2, y + 12, 8, 5, gold, edge);
        box(side - 2, y + height - 4, 8, 4, gold, edge);
        for (let j = 18; j < 35; j += 4) r(side + 1, y + j, 1, 2, air);
      }
      for (const side of [x + 9, x + width - 12]) {
        r(side, y + 14, 3, 29, plum);
        r(side + 1, y + 14, 1, 29, blush);
      }
      gem(39, 6, gold);
      gem(40, 6, gold);
      for (let dx = 0; dx <= 12; dx += 3) {
        dot(40 - dx, 8 + dx, water);
        dot(39 + dx, 8 + dx, water);
      }
      for (let i = 0; i < 6; i++) dot(35 + i * 2, 18, gold);
    } else if (kind === 'fabric') {
      shadow(x, y + height - 1, width);
      box(x, y, width, height, oak);
      for (let i = 0; i < 3; i++) {
        const sy = y + 3 + 8 * i;
        box(x + 1, sy - 1, width - 2, 9, edge);
        for (let j = 0; j < 3; j++) {
          const pal = dyes[[6, 14, 4, 10, 15, 0, 12, 5, 13][(i * 3 + j + (x ? 4 : 0)) % 9]];
          const xx = x + 3 + 4 * j;
          r(xx, sy, 3, 7, pal[1]);
          r(xx, sy, 3, 1, pal[3]);
          r(xx + 2, sy + 1, 1, 6, pal[2]);
          r(xx, sy + 4, 3, 1, cream);
        }
        r(x + 1, sy + 7, width - 2, 1, ochre);
      }
    } else if (kind === 'light') {
      r(x + 3, y, 1, 5, edge);
      dot(x + 3, y + 2, gold);
      box(x + 1, y + 4, 5, 8, gold, edge);
      r(x, y + 5, 7, 1, ink);
      r(x + 2, y + 6, 3, 4, light);
      dot(x + 3, y + 7, glint);
      r(x + 1, y + 10, 5, 1, oak);
      r(x + 3, y + 12, 1, 2, ink);
      dot(x + 3, y + 12, gold);
      aureole(x + 3, y + 7, 7, light);
    } else if (kind === 'flowers') {
      shadow(x, y + height - 1, width);
      box(x + 1, y + 6, 7, 6, rust);
      r(x, y + 7, 9, 1, edge);
      r(x + 2, y + 8, 5, 1, gold);
      for (const d of [-2, 0, 2]) {
        line(x + 4, y + 5, x + 4 + d, y + 2, pine);
        oval(x + 4 + d, y + 3 + d / 2, 2, 2, leaf);
        gem(x + 4 + d, y + 2 + d / 2, d ? green : lime);
      }
    } else if (kind === 'rug') {
      shadow(x, y + height - 2, width);
      for (let a = 1; a < height; a += 2) r(x - 2, y + a, width + 4, 1, linen);
      box(x, y, width, height, red, plum);
      r(x + 2, y + 2, width - 4, height - 4, rust);
      r(x + 3, y + 3, width - 6, height - 6, plum);
      for (let j = 0; j < 4; j++) {
        const u = x + 7 + 11 * j;
        for (let i = 0; i < 4; i++) {
          const dx = 3 - i;
          for (const sy of [-1, 1]) {
            dot(u - dx, y + 7 + i * sy, gold);
            dot(u + dx, y + 7 + i * sy, gold);
          }
        }
        gem(u, y + 7, blush);
      }
      oval(x + 24, y + 5, 10, 3, shade);
      oval(x + 24, y + 5, 7, 2, deepShade);
    } else if (kind === 'player') {
      const facing =
        pose === 'idle' && w.idle === 3 && phase === 2
          ? { left: 'down', right: 'down', down: 'left', up: 'right' }[dir]
          : dir;
      model(g, w, x, y, facing, phase, pose, phase);
    } else throw new Error(name + ' is missing in the studio');
  }
}
