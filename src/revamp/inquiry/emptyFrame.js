// A portrait of a place only. The sheet under the table belonged to
// someone else. Keep its shrinking lines abstract even before it is covered.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
function room(g) {
  const { r, row, oval, line, dot, rnd, arch, tether, record } = g;
  g.sky(42);
  oval(129, 18, 11, 11, 'gold');
  oval(129, 18, 9, 9, 'paper');
  for (let x = 62; x <= 184; x += 12) {
    const y = 24 + rnd(9);
    r(x, y, 12, 42 - y, 'rock');
    r(x, y, 9, 42 - y, 'far');
    row(x - 1, y, 13, 'haze');
    r(x + 1, y + 2, 2, 3, 'chalk');
    r(x + 5, y + 2, 1, 3, 'steep');
  }
  for (const [x, v] of [
    [84, 26],
    [163, 23],
  ]) {
    r(x - 5, v, 11, 15, 'rock');
    r(x - 4, v, 7, 15, 'far');
    oval(x, v, 6, 4, 'cedar');
    row(x - 6, v + 1, 13, 'chalk');
    r(x, v - 7, 1, 3, 'gold');
  }
  r(0, 0, 69, 53, 'earth');
  r(173, 0, 67, 53, 'earth');
  r(66, 0, 5, 45, 'deep');
  r(171, 0, 5, 45, 'deep');
  r(70, 0, 2, 44, 'gold');
  r(170, 0, 2, 44, 'gold');
  for (const x of [17, 49, 193, 225]) {
    arch(x, 6, 13, 40, 'deep');
    arch(x, 8, 11, 36, 'plum');
    arch(x, 10, 9, 33, 'night');
    r(x, 14, 1, 24, 'earth');
    row(x - 8, 27, 17, 'burnt');
    r(x - 10, 40, 21, 3, 'burnt');
    row(x - 10, 40, 21, 'peach');
  }
  for (const x of [72, 164]) {
    r(x, 1, 6, 38, 'burnt');
    r(x + 1, 1, 3, 37, 'clay');
    r(x + 5, 0, 1, 39, 'sand');
  }
  tether(66, 3, 177, 4, 8, 'deep');
  for (let i = 0; i < 10; i++) {
    let x = 73 + i * 10.5,
      y = 5 + Math.round(8 * Math.sin((Math.PI * (i + 0.5)) / 10));
    r(x, y, 6, 4, i % 2 ? 'lake' : 'red');
    row(x, y, 6, 'sand');
    r(x + 1, y + 4, 4, 1, 'burnt');
    dot(x + 3, y + 2, 'paper');
  }
  for (const x of [103, 149]) {
    r(x, 0, 3, 39, 'burnt');
    r(x + 2, 0, 1, 39, 'peach');
  }
  r(65, 38, 110, 4, 'deep');
  row(64, 38, 114, 'chalk');
  row(66, 39, 110, 'peach');
  r(69, 42, 104, 12, 'clay');
  r(0, 46, 240, 7, 'deep');
  row(0, 46, 240, 'peach');
  row(0, 48, 240, 'burnt');
  r(0, 53, 240, 35, 'burnt');
  for (let y = 54; y < 88; y += 8) {
    row(0, y, 240, 'earth');
    row(0, y + 1, 240, 'clay');
    for (let x = y % 16; x < 240; x += 24) r(x, y + 1, 1, 7, 'earth');
  }
  g.polygon(
    [
      [80, 53],
      [168, 53],
      [139, 88],
      [-2, 88],
    ],
    'peach'
  );
  for (let y = 54; y < 88; y += 8) row(80 - 2 * (y - 53), y, 88 + (y - 53), 'clay');
  for (const x of [98, 143]) line(x, 53, x - 48, 87, 'burnt', 2);
  g.plant(10, 53, 13, 'pine', 'leaf', true);
  g.plant(226, 55, 16, 'cedar', 'pear', true);
  record('A double shutter', 65, 1, 112, 43);
}
function desk(g) {
  const { r, row, oval, line, dot, record } = g;
  oval(144, 67, 79, 7, 'earth');
  for (const x of [84, 196]) {
    r(x, 40, 10, 30, 'ink');
    r(x + 1, 43, 6, 25, 'earth');
    r(x + 2, 46, 2, 20, 'clay');
    row(x, 61, 10, 'gold');
    r(x - 1, 66, 12, 4, 'night');
    row(x, 66, 9, 'sand');
  }
  r(77, 37, 135, 11, 'ink');
  r(79, 38, 131, 8, 'burnt');
  r(76, 34, 137, 6, 'deep');
  r(76, 35, 136, 3, 'clay');
  row(77, 35, 134, 'sand');
  row(78, 36, 132, 'chalk');
  for (let i = 84; i < 208; i += 24) {
    r(i, 41, 21, 4, 'deep');
    r(i + 1, 41, 18, 3, 'earth');
    dot(i + 10, 42, 'gold');
  }
  r(98, 31, 63, 5, 'earth');
  r(98, 30, 62, 5, 'paper');
  row(101, 32, 59, 'sand');
  for (let i = 0; i < 5; i++) row(96 + i * 4, 29 - i, 51, 'chalk');
  for (let i = 0; i < 4; i++) row(102 + i * 3, 28 - i, 43, 'white');
  r(176, 26, 13, 10, 'night');
  r(178, 28, 9, 6, 'pool');
  row(178, 29, 6, 'aqua');
  row(177, 25, 11, 'sand');
  line(179, 26, 171, 15, 'peach', 2);
  line(184, 28, 191, 11, 'gold', 2);
  record('Work bench', 75, 34, 139, 36);
}
function empty(g, pos) {
  const { r, row, oval, line, dot, record } = g;
  room(g);
  desk(g);
  // A stool stands level because the nearest right leg is shorter.
  oval(54, 76, 35, 5, 'earth');
  r(58, 70, 28, 5, 'earth');
  row(58, 70, 27, 'chalk');
  row(58, 71, 27, 'sand');
  for (const [x, y] of [
    [35, 67],
    [60, 67],
    [29, 76],
    [66, 70],
  ]) {
    r(x, 55, 6, y - 54, 'ink');
    r(x + 1, 56, 3, y - 56, 'earth');
    r(x + 1, 57, 1, y - 58, 'peach');
  }
  r(63, 63, 11, 4, 'red');
  row(63, 63, 10, 'pink');
  line(72, 64, 76, 67, 'red', 2);
  dot(66, 64, 'paper');
  r(23, 50, 54, 9, 'night');
  r(25, 51, 50, 6, 'lake');
  row(25, 51, 50, 'spray');
  row(25, 53, 50, 'pool');
  row(26, 58, 47, 'peach');
  record('Short leg with red thread', 62, 60, 16, 12);
  // Both blades rest on the stack, their points towards the wall.
  row(109, 34, 31, 'burnt');
  for (const [x, y] of [
    [109, 26],
    [110, 32],
  ]) {
    oval(x, y, 5, 3, 'ink');
    oval(x, y, 4, 2, 'gold');
    oval(x, y, 2, 1, 'earth');
  }
  line(113, 26, 139, 32, 'ink', 2);
  line(113, 26, 139, 32, 'frost');
  line(114, 32, 138, 23, 'ink', 2);
  line(114, 32, 138, 23, 'smoke');
  r(120, 28, 3, 3, 'deep');
  dot(121, 29, 'gold');
  record('The scissors', 103, 22, 39, 14);
  r(134, 58, 37, 19, 'night');
  r(133, 56, 37, 19, 'sand');
  r(134, 56, 35, 17, 'paper');
  row(135, 57, 33, 'white');
  for (let i = 0; i < 7; i++) {
    let h = Math.max(1, 6 - i);
    r(163 - i * 4, 65 - h, 2, h, 'bank');
    row(162 - i * 4, 65, 3, 'lake');
  }
  for (let i = 0; i < 5; i++) row(137 + i * 6, 69, 3, 'clay');
  record('A pupil’s practice strip', 133, 56, 37, 19);
  // An opaque exhibition slip. The same mask travels over all three clues.
  const a = [69, 151, 123][pos],
    b = [64, 66, 24][pos];
  r(a - 23, b - 13, 47, 27, 'ink');
  r(a - 22, b - 12, 45, 25, 'lake');
  r(a - 20, b - 10, 41, 21, 'pine');
  row(a - 22, b - 12, 44, 'gold');
  row(a - 22, b + 11, 44, 'sand');
  for (let k = 0; k < 5; k++) {
    let x = a - 16 + k * 8;
    for (let j = -4; j <= 4; j++) {
      const z = 4 - Math.abs(j);
      row(x - z, b + j, z * 2 + 1, k % 2 ? 'pool' : 'cedar');
    }
    dot(x, b, 'chalk');
  }
  record('Removable paper cover', a - 23, b - 13, 47, 27);
}
function shared(g, pos) {
  const { r, row, oval, line, dot, record } = g;
  room(g);
  for (const x of [71, 160]) {
    r(x, 41, 8, 28, 'night');
    r(x + 1, 41, 4, 26, 'clay');
    row(x, 65, 8, 'gold');
  }
  oval(120, 64, 78, 4, 'earth');
  r(57, 25, 126, 25, 'night');
  r(59, 26, 122, 22, 'burnt');
  row(58, 25, 124, 'gold');
  r(61, 28, 119, 19, 'deep');
  for (let i = 0; i < 11; i++) {
    r(66 + i * 11, 28, 3, 18, 'earth');
    r(66 + i * 11, 28, 1, 18, 'peach');
  }
  for (const [x, c, v] of [
    [63, 'pine', 'aqua'],
    [121, 'red', 'pink'],
  ]) {
    r(x, 37, 56, 14, 'ink');
    r(x + 1, 38, 54, 11, c);
    row(x + 1, 38, 53, v);
    for (let m = 0; m < 5; m++) {
      const j = x + 6 + m * 11;
      line(j - 3, 44, j, 41, v);
      line(j, 41, j + 3, 44, v);
      dot(j, 44, 'sand');
    }
  }
  r(53, 49, 134, 10, 'night');
  r(54, 50, 66, 6, 'lake');
  r(120, 50, 66, 6, 'berry');
  row(54, 50, 132, 'chalk');
  for (const x of [54, 179]) {
    r(x, 32, 8, 27, 'deep');
    r(x + 1, 33, 5, 24, 'burnt');
    r(x + 2, 33, 1, 24, 'peach');
    row(x - 1, 32, 10, 'gold');
  }
  record('One chair drawn by two people', 52, 25, 136, 40);
  // One paper tab for each day the makers agreed to give.
  const days = [5, 10, 7][pos],
    first = 120 - days * 10;
  r(0, 68, 240, 20, 'ink');
  row(0, 69, 240, 'earth');
  for (let i = 0; i < days; i++) {
    const x = first + 20 * i;
    r(x, 65, 17, 20, 'night');
    r(x + 1, 66, 15, 17, 'sand');
    r(x + 1, 66, 13, 15, 'paper');
    row(x + 1, 67, 13, 'white');
    r(x + 6, 63, 4, 6, 'clay');
    row(x + 6, 64, 3, 'gold');
    const h = x + 7;
    oval(h, 75, 3, 3, 'pool');
    dot(h, 74, 'paper');
    record('Day ticket', x, 63, 17, 22);
  }
}
export function paintFrame(plot, part, pos, take) {
  const g = chisels(studio(plot, 'palace', take));
  if (part) shared(g, pos);
  else empty(g, pos);
}
