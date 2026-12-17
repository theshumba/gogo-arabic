import { inks, tools, swatch } from './pixels.js';
import { colours } from './mealPixels.js';
import { checked, spoonAt } from './windowCook.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  violet,
  night,
  charcoal,
  grey,
  stone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  light,
  plum,
  shade,
  blush,
  deepShade,
  linen,
} = inks;
export const kitchenSize = [240, 112];

function view(t, step, frame) {
  const { r, oval, line, dot, tile, box, aureole } = t;
  r(0, 0, 240, 112, ink);
  r(0, 0, 240, 48, rust);
  for (let y = 0; y < 43; y += 8) {
    r(0, y, 240, 1, oak);
    for (let x = 3 + (y % 16 === 0 ? 7 : 0); x < 240; x += 15) {
      r(x, y, 1, 8, edge);
      if (x + 4 < 240) r(x + 1, y + 1, 3, 1, sand);
    }
  }
  // Sunset advances only as dishes change hands.
  const late = step > 3;
  r(78, 0, 84, 39, night);
  r(81, 0, 78, 36, late ? charcoal : sea);
  r(81, 7, 78, 29, late ? violet : air);
  r(81, 14, 78, 22, late ? plum : cream);
  r(81, 20, 78, 16, late ? rust : sand);
  const sx = 102 + step * 6,
    sy = 9 + step * 2;
  aureole(sx, sy, 9);
  oval(sx, sy, 5, 5, late ? gold : glint);
  oval(sx - 1, sy - 1, 3, 3, glint);
  if (late)
    for (const [x, y] of [
      [86, 6],
      [106, 9],
      [116, 3],
      [143, 11],
      [153, 5],
    ])
      dot(x, y, glint);
  for (let i = 0; i < 7; i++) {
    const x = 81 + i * 11,
      y = 25 - ((i * 5) % 9);
    r(x, y, 11, 14, late ? night : violet);
    r(x, y, 8, 11, late ? charcoal : plum);
    r(x - 1, y - 1, 12, 2, late ? grey : ochre);
    r(x + 1, y, 5, 1, late ? stone : gold);
    if (i === 2 || i === 6) oval(x + 4, y - 2, 5, 4, late ? jade : sea);
    for (let k = 0; k < 2; k++) r(x + 1 + k * 4, y + 3, 2, 4, late && i % 2 ? cream : dark);
  }
  for (const x of [94, 143]) {
    line(x, 34, x - 3, 17, ink);
    line(x - 1, 33, x - 4, 17, oak);
    for (const d of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const u = x - 3 + d * (4 + i * 2);
        line(x - 3, 17, u, 13 + i * 2, pine);
        line(u, 13 + i * 2, u + d * 3, 16 + i * 3, pine);
        line(x - 3, 16, u, 12 + i * 2, late ? jade : leaf);
      }
  }
  for (const x of [78, 158]) {
    box(x, 0, 5, 36, oak);
    r(x, 2, 1, 29, gold);
  }
  box(75, 32, 90, 6, ochre);
  r(77, 33, 86, 1, cream);
  for (const x of [82, 146]) {
    r(x, 0, 12, 2, dark);
    r(x + (x === 82 ? 0 : 7), 2, 5, 3, dark);
  }
  for (const x of [0, 163]) {
    tile(x, 32, 77, 8, 0, jade, water);
    r(x, 40, 77, 1, gold);
  }
  // The pantry shelf, drying herbs and hanging pans share the back wall.
  box(15, 26, 59, 6, oak);
  for (let i = 0; i < 4; i++) {
    const x = 23 + 14 * i,
      h = 12 + (i % 2) * 3;
    box(x - 6, 26 - h, 12, h, [jade, plum, ochre, sea][i]);
    r(x - 3, 26 - h - 3, 6, 3, edge);
    r(x - 4, 26 - h - 4, 8, 2, cream);
    r(x - 5, 23 - h, 10, 2, gold);
    r(x - 3, 27 - h, 2, h - 5, light);
    r(x - 5, 21, 10, 2, cream);
    dot(x, 21, ink);
  }
  r(167, 5, 67, 3, ink);
  r(168, 5, 65, 1, cream);
  for (let i = 0; i < 3; i++) {
    const x = 176 + 18 * i;
    r(x - 1, 4, 3, 16, ink);
    r(x, 4, 1, 14, gold);
    oval(x, 21, 8, 9, dark);
    oval(x, 21, 7, 8, ochre);
    oval(x - 1, 20, 6, 7, sand);
    oval(x, 21, 5, 6, edge);
    oval(x - 1, 20, 4, 5, i === 1 ? jade : rust);
    r(x - 3, 15, 4, 1, cream);
  }
  for (let i = 0; i < 3; i++) {
    const x = 224 + i * 4;
    line(x, 6, x - 1, 20, edge);
    for (let y = 14; y < 25; y += 4) {
      oval(x - 2, y + (i % 2), 3, 3, i === 1 ? pine : leaf);
      dot(x - 3, y - 2, lime);
    }
  }
  r(0, 41, 240, 71, ink);
  r(0, 42, 240, 64, oak);
  for (let i = 0; i < 5; i++) {
    const y = 42 + i * 13;
    r(0, y, 240, 1, edge);
    r(0, y + 1, 240, 1, ochre);
    for (let x = i + 1; x < 229; x += 21) r(x, y + 5 + (x % 5), 8, 1, shade);
  }
  r(0, 106, 240, 2, sand);
  r(0, 108, 240, 3, edge);
  oval(16, 88, 14, 4, deepShade);
  box(7, 81, 17, 7, ochre);
  box(9, 59, 13, 23, edge);
  r(11, 62, 9, 17, gold);
  r(13, 62, 4, 15, light);
  for (const x of [11, 18]) r(x, 60, 2, 20, rust);
  box(6, 55, 19, 6, ochre);
  box(10, 52, 11, 4, edge);
  oval(15, 50, 3, 3, gold);
  aureole(15, 69, 14 + (frame % 3), cream);
  oval(222, 86, 13, 4, deepShade);
  box(215, 66, 15, 19, jade);
  r(216, 76, 13, 2, air);
  r(216, 79, 13, 1, sand);
  box(212, 64, 21, 6, sea);
  for (let j = 0; j < 3; j++) t.sprig(217 + j * 5, 64, 9 + (j % 2) * 4);
}
const evenly = (i, n, w = 167) => 120 + Math.round(((i - (n - 1) / 2) * w) / n);
// These centres define both the art and the targets. Shelves wrap, the four
// stops around the bowl run clockwise, the edge marks are between pieces.
export function stations(task) {
  const { kind, choices } = task;
  return choices.map((_, i) => {
    switch (kind) {
      case 'gather': {
        const n = choices.length;
        const columns = n > 5 ? Math.ceil(n / 2) : n;
        const first = i < columns;
        const x = evenly(i % columns, first ? columns : n - columns, 160);
        return [x, n > 5 ? (first ? 54 : 87) : 70, 15, n > 5 ? 14 : 23];
      }
      case 'place':
        return [56 + (i % 3) * 64, i < 3 ? 57 : 89, 28, 15];
      case 'stir':
        return [
          [120, 47],
          [171, 72],
          [120, 96],
          [69, 72],
        ][i].concat([27, 12]);
      case 'layer':
        return [evenly(i, choices.length, 160), 85, 25, 13];
      case 'turn':
        return [evenly(i, 4), 73, 20, 20];
      case 'slice':
        return [
          120 + Math.round(((i + 1 - task.total / 2) * 160) / task.total),
          72,
          Math.floor(76 / task.total),
          24,
        ];
      case 'pour':
        return [
          [56, 76],
          [183, 73],
          [120, 71],
        ][i].concat([24, 26]);
      default:
        return [evenly(i, 3), 74, 24, 26];
    }
  });
}

function saucer(t, x, y, w, a, b) {
  const { oval, r } = t;
  oval(x + 2, y + 7, w, 5, deepShade);
  oval(x, y + 4, w, 7, ink);
  oval(x, y + 3, w - 1, 6, a);
  r(x - w + 2, y, 2 * w - 3, 5, a);
  oval(x, y, w, 7, ink);
  oval(x, y - 1, w - 1, 6, b);
  oval(x, y - 1, w - 3, 5, glint);
  oval(x, y - 2, w - 5, 4, linen);
  r(x - w + 3, y - 5, 5, 1, cream);
  r(x - 6, y + 7, 13, 1, b);
}

function serve(t, x, y, food, pass, depth = 0) {
  const { oval, r, dot } = t;
  const [a, b, c] = colours(food);
  for (let j = 0; j < 6; j++) {
    const u = x + (j % 3) * 6 - 7,
      v = y + Math.floor(j / 3) * 4 - depth * 4;
    oval(u, v, 4, 3, a);
    oval(u - 1, v - 1, 3, 2, b);
    dot(u - 2, v - 2, c);
  }
  if (pass) for (let i = 0; i < 3; i++) r(x - 4 + i * 4, y - 4, 3, 2, i === 1 ? lime : leaf);
}

function jars(t, task, v, points) {
  const { r, oval, box } = t;
  for (const [i, [x, y]] of points.entries()) {
    const [a, b, c] = colours(task.choices[i]);
    const some = v[i],
      full = some && some === task.goal[i];
    oval(x + 1, y + 12, 14, 3, deepShade);
    if (full) {
      saucer(t, x, y + 3, 13, jade, water);
      serve(t, x, y - 2, task.choices[i], true);
      if (some === 2) serve(t, x, y - 2, task.choices[i], true, 1);
    } else {
      box(x - 10, y - 6, 21, 18, stone);
      r(x - 8, y - 3, 17, 12, a);
      r(x - 8, y - 3, 12, 10, b);
      r(x - 7, y - 3, 2, 10, c);
      box(x - 8, y - 11, 17, 7, oak);
      r(x - 8, y - 7, 17, 2, gold);
      r(x - 10, y - 12, 21, 3, edge);
      r(x - 9, y - 12, 19, 1, cream);
      const numerals = [
        [7, 5, 5, 5, 7],
        [2, 6, 2, 2, 7],
        [7, 1, 7, 4, 7],
        [7, 1, 7, 1, 7],
        [5, 5, 7, 1, 1],
        [7, 4, 7, 1, 7],
        [7, 4, 7, 5, 7],
        [7, 1, 2, 2, 2],
        [7, 5, 7, 5, 7],
        [7, 5, 7, 1, 7],
      ];
      const number = String(i + 1);
      r(x - 6, y - 2, 13, 9, edge);
      r(x - 5, y - 1, 11, 7, glint);
      for (let j = 0; j < number.length; j++) {
        const start = x - 1 - (number.length - 1) * 2 + j * 4;
        for (const [k, row] of numerals[Number(number[j])].entries()) {
          for (let h = 0; h < 3; h++) if (row & (4 >> h)) r(start + h, y + k, 1, 1, ink);
        }
      }
      if (some) r(x - 3, y + 8, 6, 3, gold);
    }
  }
}
function divide(t, task, v, points, food) {
  const { box, r, oval, dot } = t;
  const [a, b, c] = colours(food);
  box(33, 47, 175, 52, edge);
  box(36, 49, 169, 46, ochre);
  for (let j = 0; j < 5; j++) r(37, 52 + j * 10, 166, 1, sand);
  oval(120, 78, 80, 11, deepShade);
  oval(120, 69, 80, 14, a);
  const pos = (i) => 40 + Math.round((i * 160) / task.total);
  for (let i = 0; i < task.total; i++) {
    const x = pos(i),
      w = pos(i + 1) - x;
    oval(x + Math.floor(w / 2), 71, Math.floor(w / 2), 14, a);
    r(x + 1, 60, w - 1, 20, b);
    r(x + 2, 61, w - 4, 3, c);
    r(x + 1, 77, w - 2, 3, shade);
    for (let j = 0; j < 6; j++) dot(x + 4 + ((i + j * 3) % (w - 8)), 65 + j * 2, j % 2 ? c : a);
    r(x + Math.floor(w / 2) - 2, 88, 5, 4, ink);
    r(x + Math.floor(w / 2) - 1, 88, 3, 3, cream);
  }
  for (const [i, [x]] of points.entries()) {
    if (checked(task, v, i)) {
      r(x - 2, 54, 5, 33, ink);
      r(x - 1, 54, 3, 33, gold);
      box(x - 4, 50, 9, 9, jade);
      r(x - 2, 52, 5, 1, water);
    } else {
      r(x, 58, 1, 25, shade);
      r(x - 2, 51, 5, 4, edge);
      r(x, 53, 1, 4, ink);
    }
  }
}
function mixing(t, task, v, points, food) {
  const { r, oval, line, gem } = t;
  const [a, b, c] = colours(food);
  oval(121, 85, 54, 17, deepShade);
  oval(120, 77, 51, 23, ink);
  oval(120, 75, 50, 22, jade);
  oval(120, 75, 43, 18, sea);
  oval(120, 71, 55, 24, ink);
  oval(120, 71, 53, 22, air);
  oval(120, 71, 49, 20, glint);
  oval(120, 72, 45, 18, a);
  oval(120, 72, 42, 16, b);
  oval(120, 71, 36, 14, c);
  oval(120, 71, 26, 10, b);
  oval(120, 71, 19, 7, c);
  oval(120, 71, 14, 5, a);
  oval(120, 71, 10, 3, b);
  for (let k = 0; k < 12; k++) {
    const theta = 0.54 * k + v * task.way * 0.8;
    const x = Math.round(120 + Math.cos(theta) * (22 + k)),
      y = Math.round(71 + Math.sin(theta) * (7 + k / 2));
    oval(x, y, 3, 2, k % 3 ? b : pine);
    gem(x - 1, y - 1, k % 3 ? glint : lime);
  }
  const from = spoonAt(task, v);
  for (const [i, [x, y]] of points.entries()) {
    oval(x, y, 7, 6, ink);
    oval(x, y - 1, 6, 5, i === from ? gold : jade);
    if (i === task.origin) gem(x, y - 1, light);
    if (i === from) {
      const u = Math.round((x + 120) / 2),
        w = Math.round((y + 71) / 2);
      for (let j = -2; j <= 2; j++)
        line(
          x + (i % 2 ? 0 : j),
          y + (i % 2 ? j : 0),
          u + (i % 2 ? 0 : j),
          w + (i % 2 ? j : 0),
          j === -1 ? gold : j === 1 ? ochre : edge
        );
      oval(u, w, 8, 6, edge);
      oval(u - 1, w - 1, 7, 5, sand);
      oval(u, w, 4, 3, oak);
      r(u - 4, w - 4, 4, 1, glint);
    }
  }
}
function flip(t, task, v, points, food) {
  const { box, oval, r, gem, line } = t;
  const [a, b] = colours(food);
  box(34, 47, 172, 51, ink);
  box(36, 48, 168, 47, grey);
  r(38, 51, 164, 40, charcoal);
  for (let i = 0; i < 12; i++) r(38, 53 + i * 3, 164, 1, night);
  for (const [i, [x, y]] of points.entries()) {
    const on = checked(task, v, i);
    oval(x, y + 3, 19, 16, ink);
    oval(x, y + 2, 18, 15, on ? ochre : a);
    oval(x, y, 18, 15, on ? gold : b);
    oval(x - 1, y - 2, 16, 12, on ? sand : cream);
    oval(x, y - 1, 15, 11, on ? gold : b);
    if (on) {
      oval(x, y - 1, 7, 7, ink);
      oval(x, y - 1, 5, 5, glint);
      gem(x, y - 1, light);
    } else for (const d of [-4, 1, 6]) line(x + d - 2, y - 6, x + d + 2, y + 4, a);
    r(x - 8, y - 12, 9, 1, cream);
  }
}
function trays(t, task, v, points, food, frame) {
  const { r, box, oval, gem, line, tile } = t;
  const cold = task.kind === 'cool';
  const [a, b, c] = colours(food);
  box(33, 50, 175, 51, cold ? jade : edge);
  box(36, 52, 169, 43, cold ? sea : rust);
  tile(37, 90, 167, 8, 0, cold ? jade : red, cold ? water : gold);
  for (const [i, [x]] of points.entries()) {
    box(x - 25, 55, 51, 33, cold ? jade : ochre);
    r(x - 23, 58, 47, 27, cold ? charcoal : night);
    for (let n = 0; n < 3; n++) {
      const u = x - 14 + n * 14;
      r(u - 5, 83, 11, 2, cold ? grey : rust);
      if (n >= v[i]) continue;
      if (cold) {
        box(u - 6, 69, 13, 14, air);
        r(u - 4, 71, 8, 2, glint);
        r(u, 76, 4, 5, sea);
        line(u - 5, 79, u + 4, 71, glint);
        gem(u - 4, 71, water);
      } else {
        const d = (i + frame + n * 2) % 4;
        oval(u, 78, 6, 5, red);
        oval(u, 73, 5, 7, rust);
        r(u - 2, 63 + d, 4, 13, blush);
        r(u - 3, 68 + d, 6, 9, gold);
        r(u - 1, 73, 3, 8, glint);
        oval(u, 81, 5, 3, oak);
        r(u - 4, 79, 8, 1, sand);
      }
    }
    oval(x, 53, 23, 7, ink);
    oval(x, 52, 21, 6, cold ? water : gold);
    oval(x, 51, 19, 5, a);
    for (let k = 0; k < 3; k++) {
      oval(x + 10 * k - 10, 51, 6, 3, b);
      gem(x + 10 * k - 11, 50, c);
    }
    if (v[i] === task.goal[i]) {
      r(x - 8, 93, 17, 3, ink);
      r(x - 6, 94, 13, 1, glint);
    }
  }
}

function measure(t, task, v, points, food) {
  const { r, oval, box, line, dot } = t;
  const [a, b, c] = colours(food);
  for (const [i, [x]] of points.slice(0, 2).entries()) {
    const d = i ? 1 : -1,
      w = i ? 19 : 14;
    oval(x, 85, w + 2, 7, deepShade);
    for (let k = -2; k <= 2; k++) line(x, 72 + k, x + d * 20, 51 + k, k === 0 ? cream : edge);
    oval(x, 77, w, 12, ink);
    oval(x, 76, w - 1, 11, ochre);
    oval(x, 73, w - 1, 10, cream);
    oval(x, 73, w - 3, 8, a);
    oval(x - 1, 71, w - 4, 7, b);
    r(x - 8, 68, 8, 2, c);
    for (let j = 0; j < task.cup + i; j++) {
      const u = x - 5 * (task.cup + i - 1) + j * 10;
      oval(u, 94, 4, 3, ink);
      oval(u, 93, 3, 2, gold);
    }
  }
  oval(120, 97, 27, 5, deepShade);
  oval(139, 70, 12, 18, ink);
  oval(139, 70, 11, 16, water);
  oval(138, 70, 7, 12, edge);
  box(99, 49, 41, 48, jade);
  r(101, 51, 37, 43, air);
  r(104, 52, 31, 40, glint);
  r(104, 92 - v * 4, 31, v * 4, b);
  r(104, 92 - v * 4, 31, 1, c);
  r(110, 52, 3, 40, light);
  for (let i = 0; i <= 9; i++) {
    const y = 92 - i * 4;
    r(126, y, 11, 1, ink);
    if (i === task.goal) {
      r(132, y - 2, 10, 5, red);
      r(131, y - 1, 9, 3, blush);
      dot(131, y, glint);
      r(96, y - 1, 11, 3, red);
      r(99, y, 9, 1, gold);
    }
  }
  box(96, 45, 46, 7, sea);
}
function give(t, v, points, food) {
  const { oval, r, line } = t;
  for (const [i, [x, y]] of points.entries()) {
    saucer(t, x, y + 5, 24, plum, cream);
    for (let k = 0; k < v[i]; k++) {
      const [a, b, c] = colours(food[k % food.length]);
      const xx = x + (k % 2 ? 8 : -8),
        yy = y + 1 - Math.floor(k / 2) * 12;
      oval(xx, yy, 8, 7, ink);
      oval(xx, yy, 7, 6, a);
      oval(xx - 1, yy - 1, 6, 5, b);
      r(xx - 4, yy - 4, 5, 2, c);
    }
    const u = x + 19;
    r(x - 14, 95, 31, 2, gold);
    line(u - 6, 92, u - 1, 96, cream);
    line(u - 6, 99, u - 1, 95, cream);
  }
}

function pile(t, task, v, points) {
  const { box, oval, r } = t;
  box(73, 59, 94, 9, edge);
  r(76, 60, 87, 2, gold);
  for (let i = 0; i < v; i++) {
    const [a, b, c] = colours(task.choices[task.order[i]]),
      y = 58 - i * 6;
    oval(120, y - 2, 41, 5, a);
    oval(120, y - 4, 40, 4, b);
    r(89, y - 6, 42, 2, c);
  }
  for (const [i, [x, y]] of points.entries()) {
    saucer(t, x, y, 23, jade, air);
    if (!checked(task, v, i)) serve(t, x, y - 4, task.choices[i], false);
  }
}
function dish(t, recipe, frame) {
  const { oval, r, gem, line, dot } = t;
  const { category, method } = recipe;
  const [a, b, c] = colours(recipe.ingredient);
  const items = Object.keys(recipe.ingredients);
  if (category === 'Drinks' || category === 'Preserves') {
    const hot = ['Coffee', 'Tea'].includes(method);
    saucer(t, 120, 78, 31, jade, water);
    if (hot) {
      oval(135, 71, 12, 10, ink);
      oval(135, 71, 10, 9, gold);
      oval(135, 71, 6, 6, jade);
    }
    t.box(102, 59, 36, 22, hot ? plum : air);
    r(104, 62, 32, 16, b);
    r(106, 64, 3, 12, glint);
    r(131, 63, 2, 14, a);
    r(112, 67, 14, 7, cream);
    gem(119, 70, green);
    oval(120, 59, 18, 5, ink);
    oval(120, 58, 17, 4, gold);
    oval(120, 58, 15, 3, a);
    r(111, 57, 13, 1, c);
    if (category === 'Preserves') {
      t.box(100, 54, 40, 8, red);
      r(101, 57, 38, 1, cream);
    }
    if (!hot && category === 'Drinks') t.sprig(130, 57, 6);
    if (hot)
      for (let k = 0; k < 3; k++) {
        const x = 110 + 10 * k,
          y = 53 - ((frame + k) % 3);
        line(x, y, x + 2, y - 4, light);
        line(x + 2, y - 4, x, y - 7, linen);
      }
    return;
  }
  oval(120, 78, 45, 12, deepShade);
  oval(120, 74, 43, 15, ink);
  oval(120, 73, 42, 14, sea);
  oval(120, 72, 40, 13, glint);
  oval(120, 72, 37, 11, jade);
  oval(120, 72, 35, 10, cream);
  if (
    ['Soup', 'Sweet', 'Rice', 'Dip', 'Mash', 'Pot', 'Porridge', 'Bowl', 'Braise', 'Pasta'].includes(
      method
    )
  ) {
    const rice = method === 'Rice';
    oval(120, 73, 32, 10, a);
    oval(120, 72, 31, 10, rice ? cream : b);
    oval(120, 72, 27, 8, rice ? glint : c);
    for (let i = 0; i < 20; i++) {
      const x = 97 + ((i * 17) % 46),
        y = 68 + (i % 11);
      r(x, y, 3, 1, i % 3 ? a : b);
    }
    if (method === 'Pasta')
      for (let i = -2; i <= 2; i++) {
        oval(120 + 9 * i, 72, 7, 5, sand);
        oval(120 + 9 * i, 72, 6, 4, a);
      }
  } else if (
    ['Pie', 'Bread', 'Cake', 'Flatbread', 'Toast', 'Sandwich', 'Pancake'].includes(method)
  ) {
    const high = ['Pie', 'Cake', 'Pancake'].includes(method);
    for (let k = 0; k < (high ? 3 : 1); k++) {
      const y = 74 - k * 4;
      oval(120, y, 32, 9, edge);
      oval(120, y - 2, 31, 9, k % 2 ? a : ochre);
      oval(120, y - 4, 29, 8, sand);
    }
    if (method === 'Pie' || method === 'Flatbread') {
      const y = high ? 61 : 69;
      oval(120, y, 25, 7, b);
      for (let i = -2; i <= 2; i++) {
        line(115 + 8 * i, y - 5, 124 + 8 * i, y + 5, cream);
        line(124 + 8 * i, y - 5, 115 + 8 * i, y + 5, gold);
      }
    } else
      for (let i = -2; i <= 2; i++)
        line(117 + i * 9, high ? 58 : 65, 123 + i * 9, high ? 65 : 73, cream);
  } else {
    for (let j = 0; j < 5; j++) {
      const x = 96 + 12 * j,
        y = 72 - (j % 2) * 4;
      const [base, tone, tint] = colours(items[j % items.length]);
      oval(x, y, 10, 8, ink);
      oval(x, y - 1, 9, 7, base);
      oval(x, y - 3, 8, 6, tone);
      if (method === 'Frozen') t.oval(x, y - 7, 7, 7, tint);
      else if (['Grill', 'Pan', 'Roast'].includes(method)) {
        for (const d of [-3, 1, 5]) line(x + d - 2, y - 7, x + d + 1, y, edge);
      } else gem(x - 1, y - 6, tint);
    }
  }
  t.sprig(138, 70, 7);
  dot(139, 67, gold);
}
function setting(t, recipe, task, v, points, frame) {
  const { r, box, oval, line, tile } = t;
  const accent = swatch((recipe.name.length + recipe.ingredient.length) % 24);
  box(31, 39, 178, 66, accent);
  r(33, 41, 174, 62, jade);
  tile(34, 42, 8, 60, 5, jade, water);
  tile(198, 42, 8, 60, 5, jade, water);
  for (const [i, [x, base]] of points.entries()) {
    const y = i === 1 ? 49 : i === 4 ? 96 : base;
    const piece = task.order.indexOf(i);
    if (piece < 0 || v <= piece) {
      if (v !== 2) {
        oval(x, y + 1, 12, 5, deepShade);
        oval(x, y, 10, 4, sea);
        oval(x, y, 9, 3, jade);
        r(x - 2, y, 5, 1, cream);
      }
    } else if (piece === 0) {
      box(x - 11, y - 6, 23, 13, accent);
      r(x - 9, y - 4, 19, 9, glint);
      for (const d of [-5, 4]) r(x + d, y - 4, 2, 9, accent);
      line(x - 8, y + 3, x + 7, y - 4, linen);
    } else {
      oval(x, y + 6, 9, 2, shade);
      box(x - 7, y - 5, 15, 12, air);
      r(x - 5, y - 1, 11, 6, sea);
      oval(x, y - 5, 7, 3, ink);
      oval(x, y - 5, 6, 2, water);
      r(x - 4, y - 3, 2, 7, light);
    }
  }
  if (v === 2) dish(t, recipe, frame);
}

export function drawWindow(g, board, current, frame = 0, guide = null) {
  const t = tools(g);
  const { recipe } = board,
    { value: v, step } = current;
  const task = current.task || board.plan[5],
    points = stations(task);
  const food = recipe.ingredient;
  view(t, step, frame);
  switch (task.kind) {
    case 'gather':
      jars(t, task, v, points);
      break;
    case 'slice':
      divide(t, task, v, points, food);
      break;
    case 'stir':
      mixing(t, task, v, points, food);
      break;
    case 'turn':
      flip(t, task, v, points, food);
      break;
    case 'cool':
    case 'fire':
      trays(t, task, v, points, food, frame);
      break;
    case 'pour':
      measure(t, task, v, points, food);
      break;
    case 'layer':
      pile(t, task, v, points);
      break;
    case 'share':
      give(t, v, points, Object.keys(recipe.ingredients));
      break;
    case 'place':
      setting(t, recipe, task, v, points, frame);
      break;
  }
  if (guide != null && points[guide] && !current.done) {
    const [x, y, , h] = points[guide];
    for (let i = 0; i < 6; i++) {
      t.r(x - 6 + i, y - h - 5 + i + (frame % 2), 13 - i * 2, 3, ink);
      t.r(x - 5 + i, y - h - 5 + i + (frame % 2), 11 - i * 2, 2, gold);
    }
  }
}
