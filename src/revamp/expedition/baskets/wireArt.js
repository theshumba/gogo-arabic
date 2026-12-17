import { valley, size, tools } from './sky.js';
import { drawPerson } from '../../character/traveller.js';
export { size };
export const post = (column) => 38 + column * 40;
export const rail = (level) => 36 + level * 41;
const fabrics = [
  ['pine', 'leaf', 'lime'],
  ['bank', 'pool', 'aqua'],
  ['berry', 'red', 'gold'],
  ['bank', 'lake', 'spray'],
  ['pine', 'blue', 'paper'],
  ['berry', 'warm', 'gold'],
  ['earth', 'saffron', 'chalk'],
  ['bank', 'pool', 'aqua'],
  ['plum', 'rock', 'frost'],
  ['pine', 'pool', 'gold'],
  ['deep', 'red', 'sand'],
  ['bank', 'lake', 'gold'],
];
function platforms(g, c) {
  const { r, line, row, oval, dot, awning, lamp, record, textile } = g;
  const [shade, light, edge] = fabrics[c];
  for (let i = 1; i <= 5; i++) {
    const x = post(i);
    if (i % 2 === 0) {
      r(x - 3, 28, 7, 147, 'night');
      r(x - 2, 28, 4, 145, 'earth');
      r(x - 1, 28, 1, 145, 'peach');
      r(x - 5, 26, 11, 4, 'night');
      row(x - 4, 26, 8, 'gold');
      r(x, 10, 1, 17, 'night');
      for (let j = 0; j < 14; j++)
        r(
          x + 1 + j,
          10 + Math.round(1.2 * Math.sin(j * 0.4)),
          1,
          8 - (j % 2),
          j === 2 ? 'chalk' : j === 9 ? 'peach' : shade
        );
      for (let y = 38; y < 159; y += 41) {
        r(x - 5, y, 11, 4, 'deep');
        row(x - 5, y, 11, 'sand');
        dot(x + 3, y + 2, 'gold');
      }
    }
  }
  // The operator and both drums stand on the broad sill at the near end.
  r(0, 80, 46, 88, 'night');
  r(0, 84, 43, 84, 'earth');
  r(0, 84, 39, 82, 'clay');
  r(0, 88, 40, 13, 'burnt');
  row(0, 100, 40, 'deep');
  r(0, 6, 8, 89, 'deep');
  r(0, 6, 5, 89, 'clay');
  r(1, 6, 2, 88, 'peach');
  r(35, 6, 8, 86, 'night');
  r(36, 6, 4, 86, 'earth');
  r(37, 6, 1, 86, 'sand');
  r(0, 10, 47, 7, 'deep');
  r(3, 11, 40, 3, 'peach');
  g.tether(2, 21, 36, 21, 6, 'night');
  lamp(10, 25, 8);
  lamp(30, 25, 5);
  awning(4, 7, 8, 6, 8, shade, light, edge);
  oval(17, 91, 10, 2, 'earth');
  r(0, 94, 49, 8, 'night');
  r(0, 94, 48, 3, 'sand');
  row(2, 97, 36, 'peach');
  for (let x = 0; x < 48; x += 12) r(x, 95, 1, 2, 'earth');
  r(4, 103, 28, 3, 'deep');
  textile(5, 105, 25, 29, shade, edge, light);
  line(40, 128, 49, 103, 'deep', 2);
  for (let i = 0; i < 3; i++) {
    r(0, 141 + i * 8, 45, 8, 'earth');
    row(0, 141 + i * 8, 44, 'peach');
    for (let x = i % 2 ? 6 : 1; x < 44; x += 13) r(x, 142 + i * 8, 1, 7, 'burnt');
  }
  record('Dispatch balcony', 0, 88, 48, 14);
  r(271, 15, 49, 153, 'night');
  r(275, 18, 45, 150, shade);
  r(290, 16, 30, 152, 'earth');
  r(294, 16, 26, 152, 'burnt');
  r(274, 19, 2, 143, 'peach');
  r(295, 22, 1, 146, 'sand');
  r(298, 22, 2, 146, 'deep');
  for (let k = 0; k < 3; k++) {
    const y = rail(k);
    r(299, y - 5, 21, 27, 'night');
    oval(310, y - 3, 10, 10, 'deep');
    oval(310, y - 3, 8, 8, shade);
    r(303, y - 4, 14, 21, shade);
    r(305, y - 2, 10, 15, 'night');
    r(306, y, 8, 11, 'warm');
    r(307, y + 2, 6, 7, 'gold');
    r(309, y + 1, 1, 10, 'deep');
    row(306, y + 4, 8, 'deep');
    row(302, y + 12, 16, 'sand');
    r(266, y + 18, 54, 7, 'night');
    r(267, y + 18, 53, 3, 'sand');
    row(268, y + 21, 52, 'burnt');
    r(279, y + 25, 35, 4, 'earth');
    row(280, y + 26, 32, 'peach');
    record(['Upper floor', 'Middle floor', 'Lower floor'][k], 266, y + 18, 54, 7);
  }
  awning(270, 5, 9, 6, 9, shade, light, edge);
  r(269, 149, 51, 19, 'night');
  r(272, 152, 48, 16, 'clay');
  textile(290, 151, 25, 14, shade, edge, light);
}
function wheel(g, x, y, kind, active) {
  const { r, oval, row, line, dot } = g;
  oval(x, y, 5, 5, 'ink');
  oval(x, y, 4, 4, active ? 'gold' : 'peach');
  oval(x, y, 3, 3, 'earth');
  oval(x, y, 2, 2, 'ink');
  dot(x, y, 'paper');
  if (!kind) return;
  r(x - 1, y + 4, 3, 6, 'ink');
  r(x, y + 5, 1, 4, 'gold');
  const color =
    kind === 'spring' ? 'pool' : kind === 'wind' ? 'warm' : kind === 'mail' ? 'leaf' : 'bank';
  r(x - 7, y + 8, 15, 13, 'night');
  r(x - 8, y + 9, 17, 11, 'deep');
  r(x - 6, y + 9, 13, 11, color);
  row(x - 6, y + 9, 13, 'sand');
  dot(x + 6, y + 19, 'chalk');
  if (kind === 'spring') {
    oval(x, y + 16, 3, 2, 'spray');
    line(x, y + 12, x - 2, y + 15, 'spray', 2);
    dot(x + 1, y + 15, 'blue');
  } else if (kind === 'wind') {
    for (let j = 0; j < 3; j++) {
      const k = y + 12 + 2 * j;
      row(x - 4 + j, k, 7, 'paper');
      dot(x + 3 + j, k - 1, 'chalk');
    }
  } else if (kind === 'mail') {
    r(x - 4, y + 12, 9, 6, 'chalk');
    line(x - 4, y + 12, x, y + 15, 'earth');
    line(x + 4, y + 12, x, y + 15, 'earth');
    dot(x, y + 15, 'red');
  } else {
    for (let n = 0; n < 3; n++) if (n <= Number(kind)) r(x - 4 + n * 3, y + 12, 2, 6, 'chalk');
  }
}
function drum(g, x, y, bright) {
  const { oval, line, dot } = g;
  oval(x, y, 8, 8, 'night');
  oval(x, y, 7, 7, 'peach');
  oval(x, y, 6, 6, 'deep');
  for (let i = -1; i <= 1; i++) line(x - 4, y + i * 4, x + 4, y - i * 4, 'clay');
  oval(x, y, 3, 3, 'night');
  oval(x, y, 2, 2, bright ? 'gold' : 'smoke');
  dot(x - 1, y - 1, 'white');
}
function carrier(g, x, y, letters, flap) {
  const { r, line, row, dot, oval, record } = g;
  oval(x, y, 6, 5, 'night');
  oval(x, y, 4, 4, 'gold');
  oval(x, y, 2, 2, 'earth');
  for (const side of [-1, 1]) {
    line(x, y, x + side * 11, y + 11, 'ink', 2);
    line(x, y, x + side * 10, y + 11, 'chalk');
  }
  if (letters > 0) {
    r(x - 6, y + 6, 8, 9, 'deep');
    r(x - 5, y + 7, 6, 6, 'aqua');
    row(x - 4, y + 8, 5, 'paper');
  }
  if (letters > 1) {
    r(x + 1, y + 5, 7, 10, 'ink');
    r(x + 2, y + 6, 5, 8, 'peach');
    r(x + 3, y + 6, 1, 8, 'gold');
  }
  r(x - 12, y + 10, 25, 4, 'ink');
  r(x - 10, y + 12, 21, 10, 'ink');
  row(x - 8, y + 22, 17, 'ink');
  r(x - 11, y + 11, 23, 2, 'gold');
  r(x - 9, y + 13, 19, 8, 'burnt');
  row(x - 8, y + 21, 17, 'earth');
  for (let i = -8; i < 9; i += 3) {
    r(x + i, y + 13, 1, 8, 'sand');
    dot(x + i, y + 15, 'burnt');
    dot(x + i, y + 19, 'burnt');
  }
  r(x - 10, y + 16, 21, 3, 'berry');
  row(x - 8, y + 16, 17, 'warm');
  r(x - 3, y + 14, 7, 7, 'red');
  for (let j = -2; j <= 2; j++) row(x - 2 + Math.abs(j), y + 17 + j, 5 - 2 * Math.abs(j), 'chalk');
  dot(x, y + 17, 'gold');
  record('Carrier', x - 12, y - 6, 25, 29);
  if (flap) {
    r(x + 4, y - 11, 1, 13, 'deep');
    for (let i = 0; i < 9; i++) r(x + 5 + i, y - 11 + (i % 2), 1, 5, 'red');
    r(x + 7, y - 11, 1, 5, 'gold');
  }
}
export function background(ctx, { c, season, seed, grid }, take) {
  const g = valley(ctx, c, season, seed, take),
    { tether, line, dot, r } = g;
  platforms(g, c);
  for (let k = 0; k < 3; k++) {
    const y = rail(k);
    r(post(0) - 1, rail(0), 2, rail(2) - rail(0), 'deep');
    for (let i = 1; i <= 6; i++) {
      const x = post(i);
      tether(x - 40, y, x, y, 2, 'ink');
      tether(x - 40, y + 1, x, y + 1, 2, 'sand');
      if (i % 2 === 0) {
        line(x - 9, y + 6, x - 9, y + 21, 'deep');
        line(x + 9, y + 6, x + 9, y + 21, 'deep');
        r(x - 12, y + 21, 25, 3, 'ink');
        r(x - 11, y + 21, 23, 1, 'peach');
        dot(x - 10, y + 22, 'sand');
      }
      wheel(g, x, y, grid[i - 1][k].mark);
    }
    drum(g, 38, y, k === 1);
  }
}
export function animate(ctx, base, state, cast, who, t = 1, take) {
  const { c, steps, focus, wind, forecast } = state;
  const g = tools(ctx, c, take),
    { tether, dot, r, row, line, record } = g;
  if (base) ctx.drawImage(base, 0, 0);
  else background(ctx, state, take);
  const k = steps.length;
  const seg = [1, ...steps];
  // A lowering basket runs down the drum. Above a cable it is pulled up
  // before travelling. It always hangs from the head wheel under gravity.
  let x = post(k),
    y = rail(seg[k]);
  for (let i = 1; i <= k; i++) {
    const xx = post(i),
      from = rail(seg[i - 1]),
      to = rail(seg[i]);
    line(xx - 40, from, xx - 40, to, 'gold', 2);
    tether(xx - 40, to - 1, xx, to - 1, 2, 'gold');
    tether(xx - 40, to, xx, to, 2, 'paper');
  }
  if (k && t < 1) {
    const lift = seg[k] === seg[k - 1] ? 0 : 0.35;
    const u = lift ? Math.min(1, t / lift) : 1,
      v = Math.max(0, (t - lift) / (1 - lift));
    x = Math.round(post(k - 1) + 40 * v);
    y = Math.round(rail(seg[k - 1]) + 41 * (seg[k] - seg[k - 1]) * u + 8 * v * (1 - v));
  }
  if (k < 6) {
    const a = post(k + 1),
      b = rail(focus);
    for (const [i, j] of [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const u = a + i * 14,
        v = b + 8 + j * 15;
      r(u - (i === 1 ? 5 : 0), v, 6, 2, 'ink');
      r(u, v - (j === 1 ? 5 : 0), 2, 7, 'ink');
      row(u - (i === 1 ? 5 : 0), v, 6, 'gold');
      line(u, v, u, v - j * 5, 'gold');
    }
  }
  if (cast) drawPerson(ctx, cast, who, 9, 68, 'right');
  record('Operator', 9, 68, 16, 24);
  carrier(g, x, y, Number(k >= 2) + Number(k >= 4), state.done);
  if (forecast === 'Rain' || forecast === 'Blizzard' || forecast === 'Ash fall') {
    for (let i = 0; i < 44; i++) {
      const a = (i * 71 + Math.floor(wind / 2)) % 320,
        b = (i * 11 + i * i + wind * 3) % 164;
      if (forecast === 'Rain') line(a, b, a - 1, b + 3, 'spray');
      else dot(a, b, forecast === 'Blizzard' ? 'frost' : 'smoke');
    }
  }
  if (state.done) {
    const j = rail(steps.at(-1));
    r(308, j - 5, 4, 16, 'chalk');
    r(309, j - 3, 2, 11, 'white');
    row(304, j + 4, 12, 'gold');
  }
}
