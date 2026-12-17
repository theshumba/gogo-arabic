import { workshop, yard, frame } from './yard.js';
import { weights, mass } from './archive.js';
export { frame };
export const tiltFor = (target, mask) => Math.atan((target - mass(mask)) / 3.7) * 0.155;
function support(g) {
  const { r, oval, line, row, record, dot } = g;
  oval(163, 134, 47, 11, 'ink');
  oval(160, 131, 40, 11, 'deep');
  for (const [y, w, h, c] of [
    [130, 37, 8, 'burnt'],
    [128, 37, 8, 'gold'],
    [127, 35, 7, 'peach'],
    [127, 33, 6, 'earth'],
    [126, 29, 5, 'deep'],
    [125, 25, 4, 'clay'],
    [124, 22, 5, 'gold'],
    [123, 22, 4, 'warm'],
  ])
    oval(160, y, w, h, c);
  for (let n = -19; n <= 19; n += 4)
    dot(160 + n, 128 + Math.round(2 - Math.abs(n) * 0.12), 'paper');
  for (const side of [-1, 1]) {
    const x = 160 + side * 6;
    const points = [
      [x, 99],
      [x + 9 * side, 109],
      [x + 12 * side, 108],
      [x + 14 * side, 104],
      [x + 12 * side, 100],
      [x + 10 * side, 101],
    ];
    for (let j = 0; j < points.length - 1; j++) {
      const [[a, b], [u, v]] = points.slice(j);
      line(a - 1, b - 1, u - 1, v - 1, 'night', 4);
      line(a, b, u, v, 'saffron', 2);
      line(a, b, u, v, 'chalk');
    }
  }
  r(152, 48, 17, 77, 'ink');
  r(154, 48, 13, 76, 'red');
  r(154, 48, 6, 76, 'saffron');
  r(155, 48, 2, 76, 'chalk');
  r(158, 48, 6, 76, 'clay');
  r(164, 52, 2, 72, 'peach');
  for (const [y, w] of [
    [62, 12],
    [67, 10],
    [95, 9],
    [111, 10],
    [116, 12],
    [120, 16],
  ]) {
    r(160 - w, y, w * 2 + 1, 5, 'night');
    r(161 - w, y + 1, w * 2 - 1, 3, 'saffron');
    row(161 - w, y + 1, w * 2 - 3, 'gold');
    row(162 - w, y + 1, w - 1, 'paper');
  }
  oval(160, 82, 10, 10, 'night');
  oval(160, 82, 8, 8, 'gold');
  oval(160, 82, 7, 7, 'earth');
  oval(160, 82, 6, 6, 'bank');
  for (let k = -4; k <= 4; k++) row(156 + Math.abs(k), 82 + k, 9 - 2 * Math.abs(k), 'aqua');
  oval(160, 82, 2, 2, 'lake');
  dot(159, 81, 'white');
  record('Brass foot with turquoise', 121, 49, 79, 93);
  // Fixed divisions behind a moving pointer.
  for (let a = 0; a <= 44; a++) {
    const u = (a - 22) / 30,
      x = 160 + Math.round(32 * Math.sin(u)),
      y = 54 - Math.round(32 * Math.cos(u));
    line(
      x - 1,
      y,
      160 + Math.round(23 * Math.sin(u)),
      54 - Math.round(23 * Math.cos(u)),
      'night',
      3
    );
    if (a > 0 && a < 44)
      line(
        x,
        y + 2,
        160 + Math.round(25 * Math.sin(u)),
        54 - Math.round(25 * Math.cos(u)),
        'sand',
        2
      );
  }
  for (let i = -4; i <= 4; i++) {
    const x = 160 + Math.round(Math.sin(i * 0.16) * 29),
      y = 54 - Math.round(Math.cos(i * 0.16) * 29);
    line(
      x,
      y,
      160 + Math.round(Math.sin(i * 0.16) * 26),
      54 - Math.round(Math.cos(i * 0.16) * 26),
      'earth'
    );
  }
  r(159, 21, 3, 11, 'pine');
  row(158, 21, 5, 'cedar');
  dot(160, 22, 'spray');
}
function weight(g, x, y, i) {
  const { r, row, oval, dot } = g,
    h = 11 + Math.floor(i * 1.5);
  r(x - 4, y - h, 9, h, 'night');
  r(x - 3, y - h + 1, 7, h - 2, 'burnt');
  r(x - 3, y - h + 1, 5, h - 3, 'saffron');
  r(x - 3, y - h + 1, 2, h - 3, 'gold');
  oval(x, y - h - 1, 3, 3, 'deep');
  oval(x, y - h - 1, 2, 2, 'gold');
  dot(x - 1, y - h - 2, 'paper');
  row(x - 3, y - h + 1, 7, 'paper');
  row(x - 3, y - 3, 7, 'gold');
  row(x - 2, y - 2, 5, 'clay');
  for (let j = 0; j < weights[i]; j++)
    dot(x - 1 + (j % 2) * 2, y - 5 - Math.floor(j / 2) * 2, 'earth');
}
function packet(g, x, y, job, tied) {
  const { r, row, line, dot, cloth, record } = g;
  const c = job % 4;
  const tones = [
    ['red', 'warm', 'peach'],
    ['bank', 'pool', 'aqua'],
    ['plum', 'berry', 'pink'],
    ['forest', 'pine', 'pear'],
  ][c];
  r(x - 15, y - 18, 31, 18, 'ink');
  r(x - 14, y - 16, 29, 15, tones[0]);
  r(x - 14, y - 16, 21, 14, tones[1]);
  row(x - 14, y - 17, 29, tones[2]);
  r(x - 13, y - 16, 2, 15, tones[2]);
  row(x - 12, y - 3, 16, tones[0]);
  r(x + 7, y - 16, 2, 15, tones[2]);
  for (let i = -10; i < 5; i += 3) dot(x + i, y - 6, tones[2]);
  if (tied) {
    r(x - 5, y - 18, 4, 17, 'deep');
    r(x - 4, y - 18, 2, 17, 'gold');
    r(x - 4, y - 18, 1, 15, 'paper');
    r(x - 14, y - 12, 29, 3, 'earth');
    row(x - 14, y - 12, 27, 'paper');
    row(x - 13, y - 11, 28, 'gold');
    for (const side of [-1, 1]) {
      const a = x - 4 + side * 6;
      line(x - 4, y - 19, a, y - 23, 'night', 3);
      line(x - 4, y - 19, a, y - 23, 'gold', 2);
      line(a, y - 23, a, y - 19, 'chalk', 2);
      row(Math.min(x - 4, a), y - 19, 6, 'gold');
    }
    r(x - 6, y - 21, 5, 4, 'saffron');
    row(x - 5, y - 21, 3, 'paper');
  } else {
    line(x - 15, y - 18, x - 20, y - 23, 'ink', 3);
    line(x - 15, y - 18, x - 20, y - 23, 'sand', 2);
    line(x + 13, y - 18, x + 18, y - 23, 'ink', 3);
    line(x + 13, y - 18, x + 18, y - 23, 'sand', 2);
    row(x - 12, y - 19, 24, 'clay');
    row(x - 10, y - 20, 17, 'sand');
  }
  r(x + 3, y - 14, 7, 9, 'deep');
  r(x + 3, y - 14, 6, 8, 'paper');
  r(x + 4, y - 12, 4, 4, cloth[1]);
  dot(x + 5, y - 11, 'white');
  record('Parcel', x - 15, y - 22, 31, 22);
}
function pan(g, x, y, left, q) {
  const { r, oval, line, row, dot, record } = g;
  const low = y + 53;
  for (let side of [-1, 1]) {
    const u = x + side * 26;
    line(x - 1, y, u - 1, low, 'ink', 3);
    line(x, y, u, low, 'sand');
    for (let j = 4; j < 52; j += 5) {
      const a = x + Math.round((j * side * 26) / 53);
      r(a - 1, y + j, 4, 2, 'deep');
      row(a - 1, y + j, 3, 'saffron');
      dot(a - 1, y + j, 'paper');
    }
  }
  oval(x, y, 5, 5, 'night');
  oval(x, y, 4, 4, 'saffron');
  oval(x, y, 3, 3, 'paper');
  oval(x, y, 2, 2, 'deep');
  oval(x, low, 28, 5, 'night');
  oval(x, low, 26, 4, 'gold');
  oval(x, low, 23, 3, 'earth');
  if (left) packet(g, x, low, q.job, q.tied);
  else {
    const selected = weights.map((_, i) => i).filter((i) => q.mask & (1 << i));
    selected.forEach((i, j) => {
      const k = x + Math.floor((j - (selected.length - 1) * 0.5) * 9),
        v = low + Number(j % 2 === 1);
      weight(g, k, v, i);
      record('Brass weight ' + weights[i], k - 4, v - 19, 9, 20);
    });
  }
  for (let i = 0; i <= 9; i++) {
    const w = Math.round(29 - 0.207 * i * i);
    row(x - w, low + i, w * 2 + 1, 'night');
    if (i < 9) {
      row(x - w + 2, low + i, w * 2 - 3, i > 6 ? 'earth' : i % 3 === 0 ? 'clay' : 'saffron');
      row(x - w + 3, low + i, w, i % 3 ? 'gold' : 'peach');
      dot(x - w + 6, low + i, 'paper');
    }
  }
  r(x - 29, low - 1, 59, 4, 'night');
  row(x - 28, low, 57, 'gold');
  row(x - 26, low, 23, 'paper');
  row(x - 28, low + 1, 56, 'burnt');
  row(x - 9, low + 6, 19, 'warm');
  row(x - 4, low + 7, 9, 'gold');
  record(left ? 'Goods pan' : 'Weights pan', x - 29, y, 59, 63);
}
export function paint(ctx, q, radian = tiltFor(q.target, q.mask), base, take) {
  if (base) ctx.drawImage(base, 0, 0);
  else yard(ctx, q, take);
  const g = workshop(ctx, q, take),
    { r, oval, line, row, dot, record } = g;
  const dx = Math.round(Math.cos(radian) * 86),
    dy = Math.round(Math.sin(radian) * 86);
  for (const a of [-1, 1]) {
    const x = 160 + a * dx;
    const spread = 24 - a * Math.round(dy * 0.22);
    oval(x, 136, spread + 1, 4, 'deep');
    oval(x, 134, spread - 3, 3, 'earth');
  }
  support(g);
  for (const a of [-1, 1]) {
    const x = 160 + a * dx,
      y = 54 - a * dy;
    for (let j = 0; j < 8; j++)
      line(
        160,
        50 + j,
        x,
        y - 4 + j,
        ['night', 'paper', 'gold', 'peach', 'saffron', 'earth', 'deep', 'night'][j]
      );
    for (let i = 16; i < 80; i += 13) {
      const u = 160 + a * i,
        v = 54 - Math.round((a * dy * i) / dx);
      r(u - 2, v - 5, 5, 9, 'night');
      r(u - 1, v - 4, 3, 7, 'earth');
      row(u - 1, v - 4, 3, 'gold');
      dot(u, v - 1, 'chalk');
    }
    pan(g, x, y, a < 0, q);
  }
  const u = 160 - Math.round(Math.sin(radian * 2.8) * 29),
    v = 54 - Math.round(Math.cos(radian * 2.8) * 29);
  line(158, 51, u - 2, v, 'night', 5);
  line(159, 51, u - 1, v, 'red', 3);
  line(159, 49, u - 1, v + 1, 'pink');
  for (const [w, c] of [
    [11, 'ink'],
    [9, 'peach'],
    [8, 'gold'],
    [7, 'deep'],
    [5, 'red'],
    [3, 'warm'],
    [1, 'paper'],
  ])
    oval(160, 54, w, w, c);
  row(156, 50, 3, 'pink');
  dot(155, 51, 'white');
  record('Balance pointer', 137, 21, 47, 45);
}
