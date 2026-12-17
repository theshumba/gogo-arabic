// From the school, right leads to jasmine. Returning, right leads to roses.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function rose(g, x, y, bright = 'gold') {
  const { r, row, dot, line } = g;
  line(x, y + 4, x, y, 'cedar');
  row(x - 3, y + 3, 3, 'leaf');
  row(x + 1, y + 2, 3, 'leaf');
  r(x - 2, y - 1, 5, 3, bright === 'paper' ? 'leaf' : 'warm');
  r(x - 1, y - 2, 3, 4, bright);
  row(x - 2, y - 1, 5, bright);
  dot(x, y, 'saffron');
  dot(x - 1, y - 1, 'white');
}
function gate(g, x, y) {
  const { r, row, record } = g;
  r(x - 11, y, 23, 13, 'deep');
  for (let j = -10; j < 10; j += 3) {
    r(x + j, y + 1, 2, 11, 'pool');
    row(x + j, y + 1, 2, 'spray');
  }
  for (let i of [3, 9]) {
    r(x - 10, y + i, 21, 2, 'bank');
    row(x - 10, y + i, 20, 'blue');
  }
  for (let dx of [-12, 10]) {
    r(x + dx, y - 2, 3, 16, 'burnt');
    r(x + dx, y - 1, 1, 14, 'sand');
    row(x + dx - 1, y - 3, 5, 'paper');
  }
  r(x - 1, y + 5, 3, 3, 'saffron');
  row(x - 1, y + 5, 3, 'chalk');
  record('Blue gate', x - 13, y - 3, 27, 17);
}
function lane(g, pos) {
  const { r, row, oval, line, polygon, dot, rnd, record, plant, arch } = g;
  r(0, 0, 240, 88, 'leaf');
  g.strata(0, 0, 240, 88, 'pear', 'lime', 380);
  // The flat street and cut stone at the two edges of the mill stream.
  r(0, 37, 240, 19, 'sand');
  row(0, 37, 240, 'clay');
  row(0, 38, 240, 'chalk');
  row(0, 56, 240, 'burnt');
  r(42, 15, 19, 23, 'sand');
  r(178, 55, 20, 21, 'sand');
  g.strata(0, 38, 240, 17, 'peach', 'paper', 110);
  for (let x of [92, 141]) {
    r(x, 0, 8, 88, 'burnt');
    r(x + 2, 0, 4, 88, 'clay');
    r(x + 2, 0, 1, 88, 'chalk');
    for (let j = 0; j < 88; j += 9) row(x, j, 8, 'earth');
  }
  r(99, 0, 42, 88, 'bank');
  r(101, 0, 38, 88, 'lake');
  r(104, 0, 31, 88, 'pool');
  for (let j = 0; j < 130; j++)
    row(103 + rnd(28), rnd(88), 1 + rnd(8), ['blue', 'pool', 'aqua', 'lake'][rnd(4)]);
  for (let [x, y] of [
    [125, 14],
    [112, 78],
    [135, 68],
    [107, 6],
  ]) {
    oval(x, y + 1, 5, 2, 'lake');
    oval(x, y, 4, 2, 'cedar');
    row(x - 3, y - 1, 6, 'pear');
    dot(x + 1, y - 1, 'lime');
  }
  // White arch and two low rails.
  r(97, 36, 46, 26, 'bank');
  r(89, 34, 63, 24, 'paper');
  for (let i = 0; i < 8; i++) {
    const x = 89 + i * 8;
    r(x, 36, 7, 19, 'chalk');
    r(x + 1, 37, 5, 16, 'paper');
    r(x + 1, 52, 6, 2, 'sand');
    row(x, 43, 5, 'chalk');
  }
  for (let y of [32, 54]) {
    r(88, y, 65, 6, 'burnt');
    r(88, y, 65, 4, 'sand');
    r(88, y, 65, 2, 'paper');
    for (let x = 88; x <= 152; x += 8) {
      r(x, y + 2, 1, 3, 'clay');
      if ((x - 88) % 32 === 0) {
        r(x - 2, y - 3, 5, 9, 'earth');
        r(x - 1, y - 3, 3, 7, 'sand');
        r(x - 2, y - 4, 5, 2, 'white');
        dot(x, y - 2, 'paper');
      }
    }
  }
  record('The white bridge', 85, 28, 70, 32);
  for (let x of [0, 62, 178])
    for (let j = 0; j < 2; j++) {
      const cx = x + 13,
        cy = (x === 178 ? 82 : 7) + j * 10;
      if (cy > 87) continue;
      r(x, cy - 4, 28, 9, 'earth');
      row(x, cy - 3, 28, 'clay');
      row(x, cy + 4, 28, 'cedar');
      for (let n = 0; n < 4; n++) rose(g, cx - 11 + 7 * n, cy - 1, x === 178 ? 'paper' : 'gold');
    }
  for (let k = 0; k < 2; k++) {
    let x = 2 + 200 * k,
      y = k ? 59 : 4;
    for (let i = 0; i < 4; i++) {
      r(x + 7 * i, y, 5, 23, 'earth');
      row(x + 7 * i, y + 1, 5, 'sand');
      for (let j = 0; j < 3; j++) rose(g, x + 2 + 7 * i, y + 3 + 7 * j, k ? 'paper' : 'gold');
    }
    record(k ? 'White jasmine' : 'Yellow roses', x, y, 28, 23);
  }
  gate(g, 53, 21);
  gate(g, 185, 58);
  r(151, 68, 25, 4, 'earth');
  r(151, 68, 25, 2, 'peach');
  for (let j = 0; j < 4; j++) plant(152 + 6 * j, 85, 9, 'pine', 'leaf', true);
  r(154, 55, 4, 16, 'earth');
  r(154, 54, 2, 16, 'clay');
  for (let i = 0; i < 8; i++) {
    const a = 151 + rnd(16),
      b = 52 + rnd(10);
    oval(a, b, 7, 5, 'forest');
    oval(a - 1, b - 2, 6, 5, 'cedar');
    oval(a - 2, b - 4, 5, 3, 'leaf');
    dot(a, b + 1, 'berry');
    dot(a - 3, b - 5, 'lime');
  }
  record('Mulberry tree', 144, 43, 30, 28);
  // School identified by the open book, bakery by the mouth of the oven.
  r(0, 58, 56, 30, 'burnt');
  r(0, 58, 54, 29, 'peach');
  r(0, 58, 54, 2, 'chalk');
  row(0, 62, 54, 'earth');
  arch(40, 65, 9, 23, 'sand');
  arch(40, 67, 7, 22, 'bank');
  for (let x of [3, 15]) {
    r(x, 66, 12, 15, 'deep');
    r(x + 1, 65, 10, 14, 'paper');
    r(x + 3, 67, 7, 1, 'peach');
    for (let y = 70; y < 78; y += 3) row(x + 2, y, 7, 'earth');
  }
  line(8, 83, 25, 83, 'burnt', 2);
  line(8, 83, 25, 83, 'gold');
  record('Open book at school', 1, 64, 27, 22);
  r(178, 0, 62, 34, 'earth');
  r(180, 0, 60, 33, 'peach');
  g.strata(181, 0, 57, 30, 'sand', 'clay', 28);
  arch(201, 4, 16, 28, 'burnt');
  arch(201, 7, 13, 25, 'deep');
  arch(201, 11, 10, 20, 'night');
  for (let i = 0; i < 8; i++) {
    let x = 193 + 2 * i,
      t = 14 + rnd(10);
    polygon(
      [
        [x - 1, 29],
        [x + 1, t],
        [x + 4, 29],
      ],
      'flame'
    );
    r(x, 25, 3, 4, 'gold');
  }
  r(183, 29, 35, 5, 'clay');
  row(183, 29, 35, 'paper');
  for (let j = 0; j < 3; j++) {
    let y = 7 + j * 10;
    oval(229, y, 8, 4, 'earth');
    oval(228, y - 1, 8, 4, 'sand');
    for (let x = 223; x <= 231; x += 4) line(x, y, x + 3, y - 3, 'chalk');
  }
  record('The bakery and three loaves', 178, 0, 61, 35);
  // A continuous route is legible both ways. Wide footprints at each turn.
  const left = pos === 0,
    u = left ? 52 : 185;
  const route = left
    ? [
        [214, 45],
        [52, 45],
        [52, 31],
      ]
    : pos === 1
      ? [
          [40, 45],
          [185, 45],
          [185, 58],
        ]
      : [
          [40, 45],
          [201, 45],
          [201, 34],
        ];
  for (let i = 1; i < route.length; i++) {
    const [x, y] = route[i - 1],
      [a, b] = route[i];
    const d = Math.abs(x - a) + Math.abs(y - b);
    for (let v = 0; v < d; v += 5) {
      const cx = x + ((a - x) * v) / d,
        cy = y + ((b - y) * v) / d;
      r(cx - 1, cy - 1, 3, 3, 'deep');
      r(cx - 1, cy - 1, 2, 2, 'berry');
      dot(cx - 1, cy - 1, 'pink');
    }
  }
  for (let x of [108, 124]) {
    const dx = left ? -1 : 1;
    for (let side of [-1, 1]) {
      line(x - 3 * dx, 45 + side * 4, x + dx, 45, 'night', 2);
      line(x - 3 * dx, 45 + side * 4, x + dx, 45, 'warm');
    }
  }
  const x = pos === 2 ? 213 : u + 9,
    y = pos === 1 ? 57 : 40;
  oval(x + 1, y, 8, 2, 'burnt');
  oval(x + 4, y - 8, 4, 4, 'deep');
  oval(x + 4, y - 8, 2, 2, 'sand');
  oval(x, y - 6, 6, 7, 'night');
  oval(x, y - 6, 5, 6, 'saffron');
  oval(x - 2, y - 8, 2, 4, 'gold');
  r(x - 3, y - 15, 7, 5, 'clay');
  row(x - 4, y - 15, 9, 'night');
  row(x - 4, y - 14, 9, 'paper');
  row(x - 4, y - 6, 9, 'aqua');
  row(x - 4, y - 5, 9, 'bank');
  record('Adil’s last jug', x - 7, y - 15, 16, 18);
}
function windows(g, pos) {
  const { r, row, line, dot, oval, arch, record } = g;
  r(0, 0, 240, 88, 'sand');
  g.strata(0, 0, 240, 80, 'peach', 'chalk', 236);
  for (let j = 0; j < 3; j++) {
    let x = 44 + 76 * j;
    arch(x, 1, 34, 51, 'burnt');
    arch(x - 1, 2, 32, 50, 'paper');
    arch(x, 4, 30, 46, 'peach');
    arch(x, 6, 28, 45, 'deep');
    arch(x, 8, 26, 42, 'bank');
    arch(x, 11, 23, 39, 'pool');
    for (let dx of [-18, -9, 0, 9, 18]) {
      let h = 15 + Math.round(Math.abs(dx) / 2);
      r(x + dx, h, 2, 27, 'lake');
      row(x + dx, h, 2, 'blue');
    }
    if (j !== 1) {
      r(x - 25, 30, 52, 3, 'bank');
      row(x - 25, 30, 52, 'blue');
      line(x - 15, 13, x - 21, 25, 'aqua', 2);
      line(x - 10, 15, x - 15, 24, 'blue', 2);
    } else {
      r(x - 15, 13, 31, 37, 'night');
      for (let dx of [-14, 2]) {
        r(x + dx, 14, 13, 35, 'earth');
        r(x + dx, 15, 12, 33, 'clay');
        r(x + dx + 1, 16, 10, 32, 'peach');
        r(x + dx + 3, 17, 5, 28, 'burnt');
        for (let y of [18, 33]) {
          r(x + dx, y, 13, 2, 'deep');
          dot(x + dx + 2, y, 'gold');
          dot(x + dx + 11, y, 'sand');
        }
      }
      for (let dx of [-4, 4]) oval(x + dx, 26, 1, 2, 'gold');
      record('Outward opening shutters', 105, 13, 31, 37);
    }
    r(x - 35, 53, 70, 4, 'clay');
    r(x - 36, 49, 72, 6, 'earth');
    r(x - 36, 49, 72, 3, 'chalk');
    row(x - 36, 49, 72, 'white');
    for (let i = 0; i < 4; i++) {
      const u = x - 24 + i * 16;
      const empty = j === 1 && pos !== 0 && (pos === 1 ? i === 1 || i === 2 : i === 0 || i === 3);
      if (empty) {
        row(u - 6, 48, 13, 'sand');
        row(u - 5, 47, 10, 'paper');
        continue;
      }
      pot(g, u, 49);
    }
    r(x - 33, 44, 67, 2, 'burnt');
    row(x - 33, 44, 67, 'chalk');
    for (let dx of [-33, -16, 0, 16, 33]) {
      r(x + dx, 42, 2, 8, 'earth');
      r(x + dx, 42, 1, 7, 'peach');
      row(x + dx, 42, 2, 'gold');
    }
    record('Stone shelf and wooden guard', x - 36, 41, 72, 15);
  }
  r(0, 57, 240, 2, 'sand');
  r(0, 59, 240, 29, 'clay');
  r(0, 61, 240, 3, 'peach');
  row(0, 59, 240, 'earth');
  g.strata(0, 68, 240, 19, 'burnt', 'peach', 61);
  r(0, 80, 240, 8, 'earth');
  row(0, 80, 240, 'sand');
  for (let x = 0; x < 240; x += 14) {
    row(x, 82, 13, 'clay');
    dot(x + 2, 84, 'peach');
  }
  // The spare pair goes back to the carrier. A cherrywood rule sits beside it.
  oval(121, 81, 31, 3, 'burnt');
  r(93, 73, 55, 8, 'deep');
  r(95, 74, 51, 6, 'clay');
  row(98, 75, 45, 'earth');
  row(97, 80, 49, 'peach');
  if (pos !== 0) {
    pot(g, 109, 78);
    pot(g, 131, 78);
  }
  for (let i = 0; i < 3; i++) {
    r(92, 76 + i * 2, 57, 2, 'earth');
    row(92, 76 + i * 2, 57, i === 0 ? 'gold' : 'sand');
    for (let dx = i % 2; dx < 56; dx += 5) dot(92 + dx, 76 + i * 2, 'burnt');
  }
  record('Hiba’s basket', 92, 58, 57, 25);
  g.textile(26, 61, 43, 19, 'bank', 'blue', 'spray');
  r(166, 74, 68, 7, 'deep');
  r(166, 74, 67, 5, 'sand');
  row(166, 74, 67, 'paper');
  for (let i = 0; i < 16; i++) r(168 + i * 4, 74, 1, i % 4 === 0 ? 4 : 2, 'burnt');
  g.tether(166, 75, 220, 66, 3, 'night', (x, y) => {
    if ((x - 166) % 16 === 0) oval(x, y, 1, 1, 'berry');
  });
  record('Wooden rule and thread', 166, 63, 68, 17);
}
function pot(g, x, y) {
  const { r, row, oval, record } = g;
  oval(x + 1, y - 1, 7, 1, 'deep');
  r(x - 4, y - 7, 9, 7, 'earth');
  r(x - 3, y - 6, 6, 6, 'peach');
  r(x - 3, y - 6, 2, 5, 'sand');
  r(x - 6, y - 10, 13, 4, 'deep');
  r(x - 5, y - 9, 11, 3, 'burnt');
  row(x - 5, y - 9, 11, 'peach');
  rose(g, x - 3, y - 14);
  rose(g, x + 2, y - 14);
  rose(g, x, y - 17);
  record('Yellow roses in a clay pot', x - 6, y - 19, 14, 20);
}
export function paintRoses(plot, part, pos, take) {
  const g = chisels(studio(plot, 'farm', take));
  if (part) windows(g, pos);
  else lane(g, pos);
}
