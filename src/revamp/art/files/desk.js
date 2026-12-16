import { studio } from '../folio/paper.js';
import { chisels } from '../folio/tools.js';

// Each object is seen up close by the window. The world outside is in the
// middle distance. Paper, ink and the object share the same counter edge.
export const bounds = [192, 64];
export function worktop(plot, take, tone, reverse = false) {
  const stroke = (x, y, a, b, color) => {
    const [w, h] = bounds;
    if (x >= w || y >= h) return;
    a = Math.min(w - x, a);
    b = Math.min(h - y, b);
    plot(reverse ? w - x - a : x, y, a, b, color);
  };
  const base = studio(stroke, tone, ({ label, x, y, width, height }) => {
    x = Math.max(0, Math.round(x));
    y = Math.max(0, Math.round(y));
    width = Math.min(192 - x, Math.round(width));
    height = Math.min(64 - y, Math.round(height));
    if (width > 0 && height > 0)
      take?.({ label, x: reverse ? 192 - x - width : x, y, width, height });
  });
  const g = chisels(base);
  const { r, row, oval, tether, line, dot, record, rnd } = g;
  const shadow = (x, y, w) => oval(x + 3, y, w, 2, 'deep');
  const board = (x, y, w, h, c = 'burnt', edge = 'peach') => {
    r(x + 2, y + 2, w, h, 'night');
    r(x, y, w, h, 'deep');
    r(x + 1, y + 1, w - 2, h - 2, c);
    row(x + 1, y + 1, w - 2, edge);
    r(x + 1, y + 1, 1, h - 2, edge);
    row(x + 1, y + h - 2, w - 2, 'earth');
  };
  const paper = (x, y, w, h, c = 'paper', ink = 'clay') => {
    record('Folded paper', x, y, w, h);
    r(x + 1, y + 2, w, h, 'earth');
    r(x, y, w, h, c);
    r(x, y + h - 2, w, 2, 'sand');
    for (let j = 0; j < h - 6; j += 3) {
      row(x + 3 + rnd(3), y + 3 + j, Math.max(3, w - 9 - rnd(6)), ink);
      dot(x + w - 4, y + 3 + j, ink);
    }
    row(x + 3, y + h - 3, 4, 'chalk');
  };
  const jar = (x, y, w, h, main, side, light, top = 'earth') => {
    shadow(x, y, w);
    const z = y - h;
    r(x - w + 3, z + 3, w * 2 - 5, h - 4, 'deep');
    r(x - w, z + 7, w * 2 + 1, h - 11, 'night');
    r(x - w + 2, z + 6, w * 2 - 3, h - 9, side);
    r(x - w + 3, z + 5, w * 2 - 7, h - 7, main);
    r(x - w + 3, z + 5, 3, h - 7, side);
    r(x - 1, z + 4, 3, h - 7, side);
    row(x - w + 2, y - 5, 2 * w - 3, light);
    r(x - w + 4, z + 8, 2, 4, light);
    dot(x - w + 4, z + 13, light);
    r(x - w + 4, z, w * 2 - 7, 5, top);
    row(x - w + 3, z, 2 * w - 5, 'deep');
    row(x - w + 4, z + 1, 2 * w - 7, 'sand');
    r(x - w + 3, z + 4, 2 * w - 5, 2, 'burnt');
    row(x - w + 3, z + 4, 2 * w - 5, 'chalk');
  };
  const medallion = (x, y, w, c = 'red') => {
    oval(x, y, w, w, 'deep');
    oval(x, y - 1, w - 1, w - 1, c);
    row(x - 2, y - w + 1, 4, 'gold');
    if (w > 4) {
      line(x - 2, y, x + 1, y + 2, 'sand');
      line(x - 2, y - 1, x + 1, y - 3, 'sand');
      line(x + 1, y - 3, x + 1, y + 2, 'sand');
    }
  };
  const reed = (x, y, tilt = 13, metal = 'gold') => {
    line(x, y, x + tilt, y - 22, 'deep', 2);
    line(x, y, x + tilt, y - 22, metal);
    line(x + tilt - 2, y - 18, x + tilt + 1, y - 23, 'burnt');
    row(x + tilt - 2, y - 21, 3, 'paper');
  };
  const parcel = (x, y, w, h, cord = 'red', sheet = 'chalk') => {
    record('Tied parcel', x, y, w, h);
    board(x, y, w, h, 'peach', 'sand');
    r(x + 1, y + 1, w - 3, h / 2, sheet);
    const a = x + Math.round(w * 0.56),
      b = y + Math.round(h * 0.5);
    r(x, b, w, 3, cord);
    r(a, y, 3, h, cord);
    row(x + 2, b, w - 3, 'saffron');
    medallion(a + 1, b, 4, cord);
    dot(a, b - 1, 'chalk');
  };
  const roll = (x, y, w, c, shade, edge) => {
    r(x + 1, y, w, 7, 'deep');
    r(x + 3, y + 1, w - 2, 5, c);
    r(x + 3, y + 4, w - 2, 2, shade);
    row(x + 4, y + 1, w - 3, edge);
    r(x + w - 6, y + 1, 2, 5, edge);
    oval(x + 2, y + 3, 4, 4, 'deep');
    oval(x + 2, y + 3, 3, 3, edge);
    oval(x + 2, y + 3, 2, 2, shade);
    dot(x + 1, y + 3, c);
  };
  const rope = (x, y, u, v, d) => {
    for (let i = 2; i >= 0; i--)
      tether(x, y + i, u, v + i, d, ['sand', 'warm', 'deep'][i], (a, b) => {
        if (i === 0 && a % 4 === 0) dot(a, b + 1, 'chalk');
      });
  };
  return { ...g, shadow, board, paper, jar, medallion, reed, parcel, roll, rope };
}

export function room(g, mood = 'palm', color = 'berry', other = 'clay') {
  const {
    sky,
    rampart,
    water,
    palm,
    arch,
    oval,
    r,
    record,
    row,
    line,
    dot,
    plant,
    rnd,
    strata,
    lamp,
    roll,
    paper,
    reed,
  } = g;
  sky(32, g.id === 'library' || g.id === 'camp' ? 32 : 0);
  if (g.id === 'library' || g.id === 'camp') {
    oval(44, 8, 4, 4, 'paper');
    oval(45, 7, 3, 3, 'sky');
  } else oval(44, 10, 6, 6, 'paper');
  if (mood === 'sea' || mood === 'mill') {
    water(20, 34, 'lake', 42, 3);
    if (mood === 'mill') {
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        line(28, 17, 28 + 12 * Math.cos(a), 17 + 12 * Math.sin(a), 'earth', 2);
      }
      for (let j = 0; j < 80; j++) {
        const a = (j * Math.PI) / 40;
        r(28 + 12 * Math.cos(a), 17 + 12 * Math.sin(a), 2, 2, 'burnt');
      }
      oval(29, 18, 3, 3, 'deep');
      dot(28, 17, 'gold');
    } else {
      line(28, 25, 28, 8, 'burnt');
      g.polygon(
        [
          [29, 9],
          [39, 20],
          [29, 20],
        ],
        'chalk'
      );
      row(21, 22, 19, 'clay');
      row(22, 23, 17, 'earth');
      row(23, 24, 14, 'deep');
      row(28, 26, 9, 'blue');
    }
  } else {
    rampart(35, 'far', 'chalk', 'rock', 'gold');
    if (mood === 'gate') {
      r(17, 13, 26, 21, 'clay');
      r(16, 12, 28, 3, 'burnt');
      for (let i = 0; i < 5; i++) r(18 + i * 5, 9, 3, 3, 'peach');
      arch(30, 16, 7, 17, 'chalk');
      arch(30, 18, 6, 16, 'earth');
      arch(30, 20, 5, 14, 'rock');
    } else if (mood === 'oven') {
      r(12, 12, 38, 23, 'sand');
      arch(32, 16, 12, 19, 'burnt');
      arch(32, 18, 10, 17, 'night');
      oval(32, 31, 8, 4, 'flame');
      oval(31, 30, 3, 4, 'gold');
      r(13, 8, 9, 16, 'clay');
      row(13, 9, 9, 'chalk');
    } else palm(25, 35, 19, -2, 10, 'pine', 'cedar', 'leaf', 'pear');
  }
  r(0, 0, 10, 41, 'deep');
  r(54, 0, 141, 42, 'earth');
  r(58, 0, 79, 38, 'clay');
  r(60, 0, 73, 35, 'peach');
  strata(60, 2, 73, 30, 'clay', 'sand', 23);
  for (let k = 0; k < 4; k++) row(58, 8 * k + 4, 78, 'sand');
  record('Courtyard window', 6, 0, 54, 38);
  for (const x of [7, 52]) {
    r(x, 0, 5, 36, 'night');
    r(x + 2, 0, 1, 36, 'peach');
    r(x - 1, 28, 8, 5, 'deep');
    row(x - 1, 29, 8, 'clay');
  }
  r(0, 32, 60, 8, 'deep');
  row(0, 32, 60, 'chalk');
  r(2, 34, 55, 3, 'burnt');
  r(49, 0, 11, 21, color);
  r(54, 0, 3, 22, other);
  r(48, 20, 12, 2, 'sand');
  g.polygon(
    [
      [49, 22],
      [59, 22],
      [62, 33],
      [48, 33],
    ],
    color
  );
  for (let j = 0; j < 5; j++) plant(9 + rnd(42), 32, 5, 'pine', 'leaf', true);
  r(71, 0, 63, 6, 'burnt');
  row(71, 6, 63, 'sand');
  for (let i = 73; i < 135; i += 8) {
    r(i, 2, 3, 2, color);
    dot(i + 1, 3, 'gold');
  }
  r(138, 0, 54, 37, 'night');
  r(139, 0, 2, 37, 'clay');
  r(172, 0, 2, 37, 'earth');
  record('Papers and thread on shelves', 139, 0, 52, 35);
  const stock = ['pine', 'burnt', 'plum', 'berry', 'bank', 'saffron'];
  for (let i = 0; i < 2; i++) {
    const y = i * 17 + 14;
    for (let x = 144; x < 169; x += 5) {
      const h = 6 + rnd(8);
      r(x, y - h, 4, h, stock[rnd(stock.length)]);
      row(x, y - h + 1, 4, 'peach');
      row(x, y - 2, 4, 'sand');
    }
    roll(179, y - 7, 12, color, 'burnt', 'peach');
    roll(179, y - 14, 17, 'burnt', color, 'chalk');
    r(138, y, 54, 4, 'deep');
    row(140, y, 52, 'peach');
    row(139, y + 1, 53, 'clay');
  }
  lamp(9, 0, 5);
  r(0, 36, 192, 28, 'earth');
  row(0, 35, 192, 'chalk');
  row(0, 36, 192, 'peach');
  for (let j = 0; j < 3; j++) {
    r(0, 39 + j * 8, 192, 6, 'burnt');
    strata(0, 40 + j * 8, 192, 4, 'clay', 'peach', 29);
    row(0, 45 + j * 8, 192, 'deep');
  }
  paper(10, 39, 32, 15);
  reed(33, 57, 15);
  g.medallion(18, 51, 4);
  g.textile(46, 39, 101, 18, color, other, 'sand');
  r(149, 52, 43, 6, 'deep');
  roll(152, 48, 42, 'plum', 'deep', 'peach');
  roll(158, 41, 35, color, other, 'sand');
  if (mood !== 'oven') g.jar(171, 56, 8, 19, 'lake', 'pool', 'aqua');
  else g.plant(175, 46, 8, 'forest', 'leaf');
  record('Writing table', 0, 35, 192, 29);
}
