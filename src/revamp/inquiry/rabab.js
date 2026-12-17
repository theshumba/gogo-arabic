// The classroom shelf and the clay at Salma’s wheel.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function flower(g, x, y) {
  const { oval, r, line } = g;
  line(x, y, x - 2, y + 10, 'pine');
  line(x - 1, y + 9, x - 6, y + 5, 'cedar', 2);
  line(x, y + 6, x + 6, y + 3, 'leaf', 2);
  for (let [dx, dy] of [
    [-4, -3],
    [0, -5],
    [4, -3],
    [3, 1],
    [-3, 1],
  ]) {
    oval(x + dx, y + dy, 2, 2, 'sand');
    r(x + dx - 1, y + dy - 2, 3, 3, 'paper');
  }
  oval(x, y - 2, 2, 2, 'saffron');
  r(x - 1, y - 4, 3, 2, 'gold');
}
const clay = ['deep', 'earth', 'burnt', 'clay', 'peach', 'sand', 'chalk'];
const sea = ['night', 'bank', 'lake', 'pool', 'blue', 'aqua', 'spray'];
function pottery(g, x, y, w, h, neck, c, kind, handle = true) {
  const { r, oval, row, dot, line, record } = g;
  const a = y - h,
    mid = y - Math.round(h * 0.39);
  oval(x + 6, y + 1, w + 5, 3, 'earth');
  if (handle) {
    for (let d of [1, -1]) {
      if (d < 0 && kind !== 1) continue;
      let m = x + d * (neck + 6),
        n = a + 16;
      oval(m, n, 11, 12, c[0]);
      oval(m, n - 1, 10, 11, c[3]);
      oval(m, n - 2, 9, 10, c[4]);
      oval(m, n, 8, 9, c[1]);
      oval(m, n, 7, 8, 'deep');
      row(m - 5, n - 11, 8, c[6]);
    }
  }
  for (let k = 0; k < h; k++) {
    const t = k / h;
    const f =
      t < 0.24
        ? neck - 1
        : t < 0.48
          ? neck - 1 + (w - neck + 1) * Math.sin((((t - 0.24) / 0.24) * Math.PI) / 2)
          : w * Math.sqrt(1 - 0.73 * ((t - 0.48) / 0.52) ** 2);
    const s = Math.round(f),
      b = a + k;
    row(x - s, b, s * 2 + 1, c[0]);
    row(x - s + 1, b, s * 2 - 2, c[1]);
    row(x - s + 1, b, Math.floor(1.69 * s), c[2]);
    row(x - s + 2, b, Math.floor(1.45 * s), c[3]);
    row(x - s + 2, b, Math.floor(0.72 * s), c[4]);
    if (t > 0.25 && t < 0.8) {
      row(x - s + 4, b, 2, c[5]);
      if (k % 6 < 4) dot(x - s + 5, b, c[6]);
    }
    if (t > 0.31 && t < 0.42) {
      row(x - s + 1, b, 2 * s - 1, c[1]);
      row(x - s + 1, b, Math.floor(s * 1.69), k % 5 === 0 ? 'saffron' : c[5]);
      for (let j = x - s + 3; j < x + s - 2; j += 5) dot(j + (k % 2), b, c[2]);
    }
  }
  r(x - neck - 2, a - 3, neck * 2 + 5, 8, c[0]);
  r(x - neck - 1, a - 3, neck * 2 + 3, 6, c[3]);
  r(x - neck - 1, a, neck + 5, 3, c[5]);
  oval(x, a - 3, neck + 2, 4, c[0]);
  oval(x, a - 3, neck + 1, 3, c[5]);
  oval(x, a - 3, neck - 2, 2, c[1]);
  oval(x, a - 2, neck - 3, 1, 'night');
  row(x - neck, a - 4, 4, c[6]);
  const f = Math.round(w * 0.58);
  r(x - f, y - 3, 2 * f + 1, 4, c[0]);
  r(x - f + 2, y - 3, 2 * f - 3, 2, c[3]);
  row(x - f + 2, y - 3, f, c[5]);
  if (kind === 1) {
    r(x - 7, a - 7, 6, 3, 'deep');
    r(x - 6, a - 6, 4, 3, 'night');
    r(x - 7, a - 3, 2, 1, 'chalk');
    for (let j = 0; j < 4; j++) row(x - 6, y - 19 + j * 3, 12 - j * 2, 'aqua');
  } else if (kind === 2) {
    flower(g, x - 5, mid);
    const u = x + w - 6;
    for (const [dx, color] of [
      [1, 'earth'],
      [-1, 'sand'],
    ]) {
      line(u + dx, a + 22, u - 3 + dx, mid + 2, color, 2);
      line(u - 3 + dx, mid + 2, u - 7 + dx, y - 4, color, 2);
    }
    row(u - 2, mid - 4, 4, 'aqua');
    row(u - 2, mid - 3, 4, 'blue');
    record('A trace from the larger pot', u - 2, mid - 4, 4, 2);
  } else {
    for (let k = -1; k <= 1; k++) {
      const m = x + k * 10;
      line(m - 4, mid, m, mid - 5, 'gold');
      line(m, mid - 5, m + 4, mid, 'gold');
      line(m + 4, mid, m, mid + 5, 'sand');
      line(m, mid + 5, m - 4, mid, 'sand');
      dot(m, mid, 'paper');
    }
  }
}
function wall(g) {
  const { r, row, rnd, dot } = g;
  r(0, 0, 240, 88, 'night');
  for (let j = 0; j < 9; j++) {
    for (let i = -1; i < 9; i++) {
      const x = i * 32 + (j % 2) * 16,
        y = 10 * j;
      const c = ['berry', 'earth', 'burnt', 'burnt'][rnd(4)];
      r(x, y, 31, 9, c);
      row(x, y, 30, 'clay');
      row(x + 1, y + 1, 9 + rnd(16), 'peach');
      r(x, y + 1, 1, 6, 'clay');
      row(x + 3, y + 6, 1 + rnd(7), 'earth');
      dot(x + 9, y + 3, 'clay');
    }
  }
}
function timber(g, y) {
  const { r, row, rnd } = g;
  r(0, y, 240, 16, 'deep');
  r(0, y + 1, 240, 13, 'earth');
  r(0, y + 2, 240, 7, 'clay');
  row(0, y + 1, 240, 'chalk');
  for (let i = 0; i < 33; i++)
    row(rnd(235), y + 2 + rnd(10), 3 + rnd(17), i % 3 ? 'burnt' : 'peach');
}
function stock(g, pos) {
  const { r, row, line, dot, record } = g;
  wall(g);
  timber(g, 62);
  r(0, 77, 240, 11, 'burnt');
  for (const x of [0, 77, 157, 233]) {
    r(x, 0, 7, 61, 'deep');
    r(x + 1, 0, 3, 59, 'clay');
    row(x + 1, 24, 4, 'sand');
  }
  pottery(g, 39, 65, 23, 51, 15, sea, 1);
  pottery(g, 117, 65, 21, 43, 14, clay, 2);
  pottery(g, 198, 65, 21, 43, 9, clay, 3);
  // A movable school ruler.
  const x = 8 + pos * 80;
  r(x, 72, 63, 12, 'night');
  r(x + 1, 71, 61, 11, 'saffron');
  r(x + 1, 71, 60, 9, 'gold');
  row(x + 1, 71, 60, 'chalk');
  row(x + 1, 80, 60, 'sand');
  for (let i = 0; i < 19; i++)
    line(x + 4 + i * 3, 72, x + 4 + i * 3, 72 + (i % 3 === 0 ? 5 : 2), 'earth');
  dot(x + 2, 77, 'paper');
  record('Hind’s ruler', x, 71, 63, 13);
}
function card(g, x, y) {
  const { r, row, oval, record } = g;
  r(x + 1, y + 1, 35, 22, 'deep');
  r(x, y, 35, 21, 'sand');
  r(x + 1, y + 1, 32, 19, 'paper');
  oval(x + 16, y + 2, 2, 2, 'earth');
  row(x + 15, y + 1, 2, 'sand');
  for (let [k, n] of [
    [6, 21],
    [10, 24],
    [14, 17],
  ]) {
    row(x + 29 - n, y + k, n, 'earth');
    row(x + 29 - n, y + k + 1, n - 4, 'clay');
  }
  r(x + 3, y + 14, 4, 4, 'berry');
  record('The potter’s account', x, y, 35, 21);
}
function shelf(g, pos) {
  const { r, row, line, oval, record } = g;
  wall(g);
  r(23, 0, 166, 76, 'night');
  r(27, 0, 160, 74, 'bank');
  r(30, 0, 154, 72, 'lake');
  for (let x = 33; x < 181; x += 15) {
    r(x, 0, 1, 73, 'bank');
    r(x + 1, 0, 1, 73, 'pool');
  }
  r(0, 72, 240, 16, 'earth');
  r(0, 74, 240, 14, 'clay');
  row(0, 78, 240, 'burnt');
  row(0, 82, 240, 'burnt');
  for (let x of [16, 181]) {
    r(x, 0, 14, 81, 'deep');
    r(x + 1, 0, 10, 78, 'clay');
    r(x + 2, 0, 3, 77, 'peach');
    r(x - 1, 71, 16, 9, 'earth');
    r(x + 1, 72, 12, 5, 'burnt');
    row(x + 1, 72, 12, 'sand');
  }
  timber(g, 40);
  // The broom passes under the bookcase every evening.
  line(194, 68, 241, 8, 'deep', 5);
  line(195, 68, 241, 9, 'sand', 2);
  for (let i = 0; i < 29; i++) {
    line(
      194 + i * 0.18,
      63,
      164 + i * 1.2,
      80 + (i % 5),
      ['earth', 'saffron', 'gold', 'sand'][i % 4]
    );
  }
  line(186, 65, 201, 68, 'berry', 3);
  line(186, 65, 201, 68, 'red');
  record('The broom', 162, 62, 37, 23);
  for (let i = 0; i < 4; i++) {
    const x = 49 + i * 2,
      y = 34 - i * 6;
    r(x, y, 43, 7, 'deep');
    r(x + 3, y + 1, 39, 4, i % 2 ? 'paper' : 'sand');
    r(x, y, 4, 6, i % 2 ? 'berry' : 'pine');
    row(x + 15, y + 3, 21, 'peach');
  }
  if (pos === 0) {
    card(g, 105, 13);
    line(151, 33, 121, 15, 'gold');
  }
  pottery(g, 135, 40, 18, 32, 11, clay, 2);
  if (pos !== 0) {
    const y = pos === 1 ? 47 : 66;
    line(152, 33, 152, y + 2, 'gold');
    line(153, 37, 153, y + 2, 'earth');
    card(g, 136, y);
    oval(152, y + 2, 1, 2, 'saffron');
  }
}
export function paintRabab(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part) shelf(g, pos);
  else stock(g, pos);
}
