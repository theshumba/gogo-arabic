// Pomegranate Lane and the baker's three paper cases.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';

function doorway(g, x, n) {
  const { arch, row, r, oval, dot, record, plant, lamp } = g;
  const bottom = 65 - 5 * n;
  const tint = n === 1 ? ['pool', 'blue', 'aqua', 'bank'] : ['plum', 'berry', 'pink', 'deep'];
  arch(x, 13, 18, bottom - 12, 'earth');
  arch(x - 1, 12, 18, bottom - 12, 'chalk');
  arch(x, 14, 16, bottom - 14, 'burnt');
  arch(x, 16, 15, bottom - 16, 'night');
  for (let i = 0; i <= 10; i++) {
    const ang = (Math.PI * i) / 10,
      a = x - 1 + Math.round(17 * Math.cos(ang)),
      b = 30 - Math.round(17 * Math.sin(ang));
    r(a - 1, b - 1, 3, 3, i % 2 ? 'sand' : 'peach');
    dot(a, b, 'paper');
  }
  arch(x, 19, 12, bottom - 19, tint[3]);
  for (let j = 0; j < 6; j++) {
    let dx = x - 11 + j * 4,
      top = [26, 23, 21, 21, 23, 26][j];
    r(dx, top, 3, bottom - top - 1, tint[0]);
    r(dx, top + 1, 1, bottom - top - 2, tint[1]);
  }
  for (let y of [31, bottom - 4]) {
    row(x - 12, y, 25, 'deep');
    row(x - 12, y - 1, 25, tint[3]);
    for (let dx = -10; dx < 11; dx += 4) dot(x + dx, y - 1, 'gold');
  }
  r(x, 23, 1, bottom - 23, 'night');
  for (let dx of [-4, 4]) {
    oval(x + dx, 40, 2, 3, 'deep');
    oval(x + dx, 39, 2, 2, 'gold');
    oval(x + dx, 39, 1, 1, 'earth');
    dot(x + dx - 1, 38, 'white');
  }
  for (let j = 0; j < n; j++) {
    const w = 16 + j * 4,
      y = bottom + 5 * j;
    r(x - w - 1, y, 2 * w + 3, 6, 'deep');
    r(x - w, y, 2 * w + 1, 4, 'clay');
    row(x - w, y, 2 * w + 1, 'paper');
    row(x - w, y + 1, 2 * w, 'sand');
    row(x - w + 2, y + 2, 2 * w - 3, 'peach');
    for (let i = -12; i < 13; i += 9) dot(x + i, y + 1, 'burnt');
  }
  lamp(x + 23, 13, 8);
  r(x - 25, 14, 3, 24, 'earth');
  r(x - 25, 14, 2, 23, 'burnt');
  row(x - 27, 14, 7, 'deep');
  plant(x - 26, 63, 10, 'cedar', 'pear', true);
  record(
    n === 1 ? 'The teacher’s single step' : 'Two steps to Salim’s daughter',
    x - 21,
    12,
    43,
    54
  );
}
function tailor(g) {
  const { r, row, dot, oval, line, polygon, awning, record } = g;
  r(86, 22, 68, 43, 'deep');
  r(92, 25, 55, 40, 'night');
  for (let x of [86, 149]) {
    r(x, 22, 5, 44, 'earth');
    r(x, 22, 2, 44, 'peach');
    r(x - 1, 61, 7, 5, 'deep');
    row(x - 1, 61, 7, 'sand');
  }
  for (let i = 0; i < 4; i++) {
    let x = 96 + 4 * i,
      y = 40 + (i % 2) * 3;
    r(x, y, 4, 14, 'deep');
    r(x, y, 3, 14, ['pool', 'pink', 'saffron', 'clay'][i]);
    row(x, y + 2, 3, 'paper');
    dot(x, y, 'gold');
  }
  r(90, 52, 24, 13, 'burnt');
  r(88, 51, 28, 3, 'peach');
  row(88, 51, 28, 'paper');
  g.textile(95, 52, 14, 10, 'bank', 'gold', 'aqua');
  line(130, 24, 130, 33, 'chalk');
  line(121, 36, 130, 32, 'sand');
  line(130, 32, 139, 36, 'sand');
  const points = [
    [125, 34],
    [130, 36],
    [134, 34],
    [140, 36],
    [144, 48],
    [139, 50],
    [136, 43],
    [138, 59],
    [121, 59],
    [123, 43],
    [120, 50],
    [115, 48],
    [119, 36],
  ];
  polygon(points, 'forest');
  polygon(
    points.map(([a, b]) => [a + Math.sign(130 - a), b - 1]),
    'cedar'
  );
  line(120, 36, 116, 46, 'pear', 2);
  line(124, 37, 122, 56, 'leaf', 2);
  line(128, 37, 127, 55, 'leaf');
  line(135, 40, 135, 56, 'pine', 2);
  line(126, 35, 130, 38, 'gold');
  line(134, 35, 130, 38, 'gold');
  row(122, 55, 16, 'gold');
  row(122, 57, 16, 'lime');
  for (let y = 40; y < 55; y += 3) dot(130, y, 'lime');
  oval(131, 65, 11, 1, 'deep');
  awning(87, 14, 9, 8, 10, 'berry', 'peach');
  record('Green gown at the tailor’s shop', 115, 31, 30, 29);
}
function lane(g, pos) {
  const { r, row, plant, dot, oval, sky, rnd, record, line, polygon } = g;
  sky(27);
  oval(72, 6, 5, 5, 'paper');
  for (let i = 0; i < 4; i++) {
    const x = [-10, 74, 162, 201][i],
      w = [78, 65, 35, 50][i],
      top = [8, 12, 6, 6][i];
    r(x, top, w, 62, 'sand');
    r(x, top + 3, w, 56, i === 1 ? 'peach' : 'sand');
    g.strata(x, top + 4, w, 50, 'peach', 'chalk', 65);
    polygon(
      [
        [x + 2, top + 3],
        [x + w, top + 3],
        [x + w, top + 9],
        [x + 9, top + 10],
      ],
      'peach'
    );
    r(x, top, w, 3, 'earth');
    row(x, top, w, 'paper');
    row(x, top + 1, w, 'clay');
    for (let j = x + 2; j < x + w; j += 7) {
      r(j, top + 2, 3, 4, 'earth');
      r(j, top + 2, 2, 3, 'burnt');
      dot(j, top + 2, 'gold');
    }
  }
  r(62, 22, 24, 46, 'earth');
  r(153, 18, 13, 50, 'burnt');
  r(180, 7, 50, 6, 'sand');
  for (let j = 0; j < 2; j++) {
    let x = j ? 177 : 50;
    g.tether(x - 38, 10, x + 46, 8, 10, 'deep', (a, b) => {
      if (a % 7 === 1) {
        line(a, b + 1, a, b + 4, 'cedar');
        dot(a + 1, b + 3, 'lime');
      }
    });
  }
  r(0, 62, 240, 26, 'peach');
  for (let j = 0; j < 3; j++)
    for (let i = -10 + (j % 2) * 10; i < 240; i += 21) {
      let y = 64 + j * 9;
      r(i, y, 20, 8, 'sand');
      row(i + 2, y, 15, 'chalk');
      row(i + 1, y + 6, 17, 'sand');
    }
  g.strata(0, 66, 240, 21, 'peach', 'paper', 77);
  doorway(g, 37, 1);
  doorway(g, 201, 2);
  tailor(g);
  for (let x of [4, 72, 161, 237]) {
    let y = 66 + rnd(7);
    oval(x + 1, y, 9, 2, 'earth');
    r(x - 5, y - 8, 10, 8, 'burnt');
    r(x - 4, y - 7, 3, 6, 'peach');
    row(x - 5, y - 4, 10, 'sand');
    r(x - 6, y - 10, 12, 3, 'deep');
    row(x - 5, y - 10, 10, 'chalk');
    plant(x, y - 10, 14, 'pine', 'leaf', true);
  }
  for (let j = 0; j < 28; j++) {
    const x = rnd(50),
      y = rnd(21) - Math.floor(x * 0.25);
    oval(x, y, 6, 4, 'forest');
    oval(x - 1, y - 2, 5, 4, 'cedar');
    row(x - 2, y - 5, 5, 'leaf');
    dot(x - 2, y - 4, 'pear');
    if (j % 3 === 0) {
      oval(x + 1, y + 2, 2, 2, 'berry');
      oval(x, y + 1, 2, 2, 'red');
      dot(x - 1, y, 'paper');
    }
  }
  for (let i = 0; i < 24; i++) plant(156 + rnd(12), 41 + rnd(7), 7, 'cedar', 'leaf', true);
  g.palm(73, 63, 49, -6, 16, 'burnt');
  const x = [37, 120, 201][pos],
    y = 81;
  oval(x + 3, y, 17, 3, 'clay');
  oval(x, y, 14, 2, 'burnt');
  r(x - 13, y - 13, 27, 14, 'deep');
  r(x - 12, y - 9, 25, 9, 'saffron');
  r(x - 12, y - 12, 25, 4, 'paper');
  r(x - 12, y - 8, 2, 8, 'sand');
  row(x - 12, y - 7, 25, 'peach');
  r(x - 13, y - 5, 27, 2, 'pine');
  row(x - 12, y - 5, 25, 'blue');
  r(x - 2, y - 13, 4, 13, 'bank');
  r(x - 1, y - 13, 2, 13, 'aqua');
  for (let j of [-1, 1]) {
    oval(x + j * 3, y - 14, 3, 2, 'forest');
    oval(x + j * 3, y - 14, 2, 1, 'aqua');
    dot(x + j * 3, y - 14, 'peach');
  }
  oval(x, y - 13, 1, 1, 'gold');
  record('Hana’s parcel', x - 13, y - 16, 27, 17);
}
function fold(g, pos) {
  const { r, row, oval, dot, rnd, polygon, record, line, textile } = g;
  // Wax and pen left at the far end, empty cases on a coloured tablecloth.
  r(0, 0, 240, 88, 'deep');
  for (let i = 0; i < 7; i++) {
    r(0, i * 14, 240, 13, 'earth');
    row(0, i * 14, 240, 'clay');
    for (let j = 0; j < 10; j++) row(rnd(240), i * 14 + rnd(13), 28, 'burnt');
  }
  textile(6, 10, 221, 69, 'forest', 'pool', 'gold');
  r(9, 19, 213, 51, 'pine');
  for (let x = 22; x < 226; x += 16)
    for (let y = 19; y < 69; y += 10) {
      dot(x, y, 'blue');
      dot(x - 1, y + 1, 'cedar');
      dot(x + 1, y + 1, 'bank');
    }
  for (let i = 0; i < 3; i++) {
    const x = 44 + 61 * i,
      y = 43;
    oval(x + 3, y + 6, 25, 23, 'bank');
    oval(x, y, 24, 23, 'earth');
    oval(x, y, 23, 22, 'chalk');
    oval(x, y, 20, 19, 'sand');
    oval(x, y, 16, 15, 'paper');
    for (let k = 0; k < 24; k++) {
      const angle = (Math.PI * k) / 12,
        dx = Math.cos(angle),
        dy = Math.sin(angle);
      if (dy < -0.6) continue;
      line(x + 16 * dx, y + 15 * dy, x + 23 * dx, y + 22 * dy, k % 2 ? 'peach' : 'paper');
    }
    for (let k = 0; k < 12; k++) {
      let xx = x - 9 + rnd(18),
        yy = y - 8 + rnd(18);
      r(xx, yy, 2, 2, 'sand');
      dot(xx, yy, 'peach');
    }
    if (i === 1) {
      line(x - 11, 51, x + 7, 37, 'blue');
      line(x - 10, 51, x + 2, 42, 'lake');
    }
    const open = pos === i;
    // Match the testimony. Only the third case has a hidden pair of dots.
    const marks = open && i === 2 ? 3 : 1;
    if (!open) {
      polygon(
        [
          [x - 15, y - 15],
          [x + 17, y - 15],
          [x + 13, y - 7],
          [x - 11, y - 8],
        ],
        'clay'
      );
      polygon(
        [
          [x - 15, y - 16],
          [x + 17, y - 16],
          [x + 13, y - 9],
          [x - 11, y - 10],
        ],
        'chalk'
      );
      row(x - 12, y - 10, 25, 'white');
    }
    for (let j = 0; j < marks; j++) {
      let u = x + (j - (marks - 1) / 2) * 7,
        v = y - (open ? 16 : 13);
      oval(u, v, 2, 2, 'ink');
      dot(u, v, 'bank');
    }
    if (i === 2) {
      oval(x + 11, y - 10, 4, 2, 'saffron');
      oval(x + 10, y - 11, 3, 2, 'gold');
      dot(x + 9, y - 12, 'white');
    }
    record(
      open
        ? 'Open paper, ' + marks + (marks === 1 ? ' dot' : ' dots')
        : 'Folded paper, one dot showing',
      x - 24,
      20,
      49,
      47
    );
  }
  const penX = 44 + 61 * pos + 18;
  line(penX + 2, 39, penX + 23, 76, 'bank', 4);
  line(penX + 2, 37, penX + 23, 74, 'deep', 4);
  line(penX + 2, 37, penX + 23, 74, 'saffron', 3);
  line(penX + 2, 37, penX + 23, 74, 'gold');
  line(penX - 3, 30, penX + 1, 38, 'ink', 3);
  line(penX - 3, 30, penX + 1, 38, 'chalk');
  for (let y = 1; y < 4; y++) line(penX + 2 + y, 40 + y * 2, penX + 5 + y, 39 + y * 2, 'red');
  record('End of the pen', penX - 3, 30, 31, 50);
  for (let n = 0; n < 3; n++) {
    const x = 215 + (n % 2) * 8,
      y = 12 + n * 30;
    oval(x + 2, y + 4, 13, 11, 'night');
    oval(x, y, 13, 11, 'paper');
    oval(x, y, 12, 10, 'clay');
    oval(x - 1, y - 2, 11, 9, 'peach');
    oval(x - 2, y - 3, 9, 7, 'sand');
    oval(x, y - 2, 6, 4, 'saffron');
    for (let i = 0; i < 7; i++) {
      let a = (2 * i * Math.PI) / 7,
        u = x + 7 * Math.cos(a),
        v = y - 2 + 5 * Math.sin(a);
      oval(u, v, 2, 1, 'burnt');
      row(u - 1, v - 1, 3, 'white');
    }
    dot(x, y - 1, 'gold');
    record('Sample cake on the far plate', x - 12, y - 11, 25, 23);
  }
}
export function paintParcel(plot, part, pos, take) {
  const g = chisels(studio(plot, 'market', take));
  if (part) fold(g, pos);
  else lane(g, pos);
}
