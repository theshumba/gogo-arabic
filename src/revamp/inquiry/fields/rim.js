// The upper shelves and counter belong to Husna. The feet of the large
// pots sit on rings. The scale of the other six panels changes with the job.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
function bands(g, top, bottom) {
  const { r, row, rnd, dot } = g;
  r(0, top, 240, bottom - top, 'clay');
  for (let y = top; y < bottom; y += 9) {
    row(0, y, 240, 'burnt');
    row(0, y + 1, 240, 'peach');
    for (let x = (y % 2) * 12; x < 240; x += 24) {
      r(x, y + 1, 1, 8, 'burnt');
      r(x + 1, y + 1, 1, 8, 'peach');
      row(x + 2 + rnd(11), y + 4, 2 + rnd(7), 'peach');
      dot(x + rnd(16) + 3, y + 7, 'burnt');
    }
  }
}
function crate(g, x, y, n = 28) {
  const { r, row, dot, oval, rnd } = g;
  for (let i = 0; i < 21; i++) {
    const u = x + 3 + rnd(n - 6),
      v = y - 1 - rnd(4);
    oval(u, v, 2, 2, 'earth');
    dot(u, v - 1, rnd(2) ? 'peach' : 'sand');
  }
  r(x, y, n, 13, 'deep');
  r(x + 1, y + 1, n - 2, 10, 'burnt');
  r(x + 1, y + 1, n - 2, 4, 'clay');
  row(x + 1, y + 1, n - 2, 'sand');
  for (let u of [x + 2, x + n - 5]) {
    r(u, y, 3, 12, 'earth');
    r(u, y, 1, 12, 'peach');
    dot(u + 1, y + 2, 'chalk');
  }
}
function vessel(g, x, y, tall, trim) {
  const { r, oval, row, dot } = g;
  oval(x + 1, y, 10, 2, 'deep');
  let h = tall ? 15 : 10;
  oval(x, y - h, 9, h, 'night');
  oval(x - 1, y - h - 1, 7, h - 1, 'burnt');
  oval(x - 2, y - h - 1, 6, h - 2, 'clay');
  r(x - 4, y - h - 5, 3, 7, 'peach');
  dot(x - 3, y - h - 6, 'sand');
  r(x - 5, y - h * 2, 10, 4, 'earth');
  r(x - 6, y - h * 2 - 1, 12, 3, 'deep');
  row(x - 6, y - h * 2 - 1, 11, 'sand');
  r(x - 8, y - h, 16, 4, trim);
  row(x - 8, y - h, 16, 'spray');
  row(x - 5, y - h + 1, 5, 'aqua');
}
function note(g, x, y, c = 'pine') {
  g.r(x, y, 16, 9, 'earth');
  g.r(x + 1, y - 1, 14, 8, 'chalk');
  g.r(x + 1, y - 1, 13, 6, 'paper');
  g.row(x + 4, y + 1, 8, c);
  g.row(x + 7, y + 3, 5, 'clay');
}
export function jarRoom(g, visit, actor, player) {
  const { r, row, oval, polygon, rnd, dot, record } = g;
  r(0, 0, 240, 88, 'earth');
  bands(g, 2, 44);
  r(0, 43, 240, 45, 'sand');
  r(0, 46, 240, 2, 'peach');
  for (let i = 0; i < 85; i++) row(rnd(240), 49 + rnd(40), 1 + rnd(4), i % 2 ? 'peach' : 'chalk');
  for (let x of [5, 230]) {
    r(x, 0, 5, 48, 'deep');
    r(x, 1, 2, 46, 'burnt');
    r(x - 2, 37, 9, 9, 'earth');
    row(x - 2, 37, 9, 'peach');
  }
  oval(114, 20, 19, 17, 'burnt');
  r(95, 20, 39, 23, 'burnt');
  oval(114, 20, 16, 15, 'chalk');
  r(98, 20, 33, 22, 'chalk');
  oval(114, 21, 14, 14, 'blue');
  r(100, 21, 29, 20, 'aqua');
  r(100, 26, 29, 15, 'pear');
  for (let i = 0; i < 50; i++)
    row(100 + rnd(25), 27 + rnd(13), 1 + rnd(4), i % 2 ? 'leaf' : 'lime');
  for (let x of [105, 113, 121]) {
    r(x, 11, 2, 31, 'earth');
    r(x, 12, 1, 30, 'peach');
  }
  row(102, 16, 25, 'burnt');
  r(98, 30, 33, 3, 'burnt');
  r(94, 39, 41, 5, 'earth');
  row(94, 39, 41, 'peach');
  polygon(
    [
      [102, 44],
      [128, 44],
      [164, 88],
      [109, 88],
    ],
    'chalk'
  );
  r(0, 0, 240, 5, 'night');
  row(0, 4, 240, 'burnt');
  row(0, 3, 240, 'sand');
  for (let x = 14; x < 85; x += 14) {
    r(x, 5, 5, 4, 'earth');
    dot(x + 2, 6, 'sand');
  }
  r(10, 19, 66, 29, 'deep');
  r(12, 17, 61, 5, 'earth');
  r(12, 39, 62, 5, 'earth');
  for (let y of [18, 40]) {
    for (let x = 16; x < 70; x += 12) {
      r(x, y - 9, 8, 10, 'burnt');
      r(x + 1, y - 9, 6, 9, x % 3 ? 'peach' : 'cedar');
      r(x + 1, y - 12, 5, 4, 'deep');
      row(x + 1, y - 12, 5, 'sand');
      row(x, y - 4, 8, x % 5 ? 'chalk' : 'aqua');
    }
    row(10, y, 66, 'sand');
    r(10, y + 1, 66, 2, 'burnt');
  }
  for (let x = 150; x <= 222; x += 18) {
    r(x, 4, 1, 5, 'earth');
    g.plant(x, 14, 11, 'forest', 'pear');
    r(x - 2, 12, 5, 2, 'burnt');
    r(x, 14, 1, 3, 'leaf');
  }
  for (let x of [87, 145]) g.lamp(x, 4, 9);
  // Date boxes, the smaller sealed jar and the one with two handles.
  for (let [x, y] of [
    [11, 42],
    [41, 42],
    [16, 54],
    [46, 54],
    [4, 66],
  ])
    crate(g, x, y);
  vessel(g, 27, 42, false, 'lake');
  vessel(g, 214, 51, true, 'pool');
  vessel(g, 192, 52, false, 'pine');
  oval(121, 48, 8, 2, 'burnt');
  actor(142, 0, 113, 25);
  record('Husna', 113, 25, 16, 24);
  r(78, 47, 96, 25, 'deep');
  r(79, 48, 94, 22, 'clay');
  r(79, 48, 93, 12, 'peach');
  row(79, 48, 92, 'sand');
  row(79, 60, 92, 'earth');
  for (let i = 0; i < 13; i++) {
    const x = 81 + i * 7;
    r(x, 62, 7, 7, i % 2 ? 'pool' : 'paper');
    dot(x + 3, 65, i % 2 ? 'chalk' : 'peach');
  }
  for (let x of [82, 164]) r(x, 71, 6, 3, 'deep');
  for (let x of [141, 157]) {
    oval(x, 43, 6, 7, 'night');
    oval(x, 43, 4, 5, 'peach');
  }
  vessel(g, 149, 54, true, 'pool');
  r(141, 24, 16, 5, 'earth');
  row(142, 24, 15, 'chalk');
  for (let j = 0; j < 3; j++) r(144 + 4 * j, 25, 2, 3, 'gold');
  record('The rim of the old jar', 139, 22, 21, 34);
  note(g, 105, 50);
  if (visit > 0) note(g, 86, 49, 'red');
  if (visit > 1) {
    oval(132, 54, 5, 3, 'earth');
    oval(132, 53, 5, 2, 'sand');
    for (let j = 0; j < 3; j++) dot(130 + j * 2, 53, 'deep');
  }
  if (visit > 2 && visit < 6) {
    r(180, 63, 41, 22, 'earth');
    r(181, 63, 39, 20, 'leaf');
    r(182, 63, 37, 18, 'pine');
    for (let x of [185, 198, 211]) {
      oval(x, 73, 5, 4, 'earth');
      oval(x, 72, 5, 4, 'peach');
      row(x - 4, 72, 9, 'chalk');
      for (let n = 0; n < (x - 185) / 13 + 1; n++) r(x - 3 + n * 2, 70, 1, 4, 'deep');
    }
  }
  if (visit >= 6) {
    r(175, 61, 60, 24, 'earth');
    g.textile(176, 60, 58, 23, 'pine', 'forest', 'pear');
    if (visit === 6) {
      for (const j of [0, 1, 2]) {
        const u = 180 + 17 * j,
          v = 64 + (j === 2 ? 1 : 0);
        r(u + 1, v + 1, 15, 14, 'deep');
        r(u, v, 15, 13, 'burnt');
        r(u + 1, v + 1, 13, 10, 'peach');
        row(u + 1, v, 13, 'sand');
        for (let dx of [2, 6, 10]) {
          if (j === 1) {
            r(u + dx, v + 2, 3, 8, 'earth');
            r(u + dx, v + 2, 2, 7, 'chalk');
            r(u + dx + 1, v + 2, 1, 7, 'sand');
          } else if (j === 0) {
            for (let k = 0; k < 4; k++) {
              r(u + dx + (k % 2), v + 2 + k * 2, 2, 1, 'burnt');
              dot(u + dx + (k % 2) + 1, v + 3 + k * 2, 'sand');
            }
          } else {
            r(u + dx, v + 2, 2, 7, 'earth');
            r(u + dx + 1, v + 3, 1, 6, 'clay');
            row(u + dx, v + 9, 2, 'chalk');
          }
        }
      }
      record('Three clay samples beside the jar', 180, 64, 49, 15);
    } else {
      r(179, 64, 27, 16, 'earth');
      r(180, 63, 25, 15, 'paper');
      row(183, 66, 20, 'burnt');
      row(190, 68, 13, 'clay');
      row(182, 74, 20, 'peach');
      dot(202, 72, 'deep');
      oval(219, 72, 12, 9, 'ink');
      oval(219, 70, 12, 9, 'lake');
      oval(219, 70, 10, 8, 'chalk');
      oval(219, 70, 8, 6, 'paper');
      for (let k = 0; k < 10; k++)
        r(214 + k, 69 + Math.round(Math.abs(4 - k) ** 2 / 6), 1, 2, 'lake');
      for (let k = 0; k < 4; k++) r(215 + k * 2, 67, 1, 3, 'pine');
      record('An empty line and the fourth mark on the dish', 180, 61, 51, 18);
    }
  }
  oval(120, 86, 9, 2, 'earth');
  actor(player, 3, 112, 63);
  record('You', 112, 63, 16, 24);
}
export function paintRimRoom(plot, part, actor, take, player = 0) {
  jarRoom(chisels(studio(plot, 'oasis', take)), part, actor, player);
}
// A full-width section of the rim. Light can fall across it or straight down.
function mark(g, x, y, t, dir = 1, h = 12, step = 8) {
  const { r, row } = g;
  for (let j = 0; j < t; j++) {
    const u = x + (j - (t - 1) / 2) * step;
    r(u - 2, y, 5, h, 'earth');
    if (dir) r(u + (dir === 1 ? 3 : -6), y + 2, 4, h - 1, 'burnt');
    r(u - 1, y, 3, h - 1, 'sand');
    if (dir) r(u - dir, y + 1, 1, h - 2, 'paper');
    row(u - 1, y, 3, 'chalk');
    row(u - 1, y + h - 1, 3, 'clay');
  }
}
function rim(g, part, pos) {
  const { r, row, oval, dot, line, rnd, polygon, record } = g;
  r(0, 0, 240, 88, 'night');
  bands(g, 0, 68);
  r(0, 0, 240, 8, 'earth');
  row(0, 7, 240, 'sand');
  for (let x of [10, 206]) {
    r(x, 8, 22, 58, 'earth');
    r(x + 2, 8, 19, 56, 'deep');
    for (let j = 0; j < 3; j++) {
      r(x + 4, 13 + j * 17, 15, 10, 'bank');
      r(x + 5, 14 + j * 17, 14, 5, 'lake');
      dot(x + 9, 16 + j * 17, 'aqua');
    }
  }
  for (let y = 69; y < 93; y += 8) {
    r(0, y, 240, 7, 'earth');
    row(0, y, 240, 'clay');
  }
  for (let x of [53, 187]) {
    oval(x, 61, 25, 23, 'night');
    oval(x, 60, 23, 21, 'burnt');
    oval(x, 60, 18, 16, 'peach');
    oval(x, 60, 16, 14, 'night');
    row(x - 7, 39, 15, 'sand');
  }
  oval(121, 72, 74, 34, 'earth');
  oval(118, 73, 71, 32, 'clay');
  oval(111, 70, 61, 31, 'peach');
  r(51, 29, 138, 33, 'earth');
  r(54, 31, 128, 28, 'clay');
  r(62, 32, 110, 26, 'peach');
  r(47, 27, 146, 7, 'night');
  r(49, 27, 142, 4, 'sand');
  row(50, 27, 139, 'chalk');
  oval(120, 26, 72, 5, 'peach');
  oval(120, 26, 66, 3, 'earth');
  row(54, 29, 131, 'sand');
  // There is a chip over the group of three. It stays where it is.
  row(155, 29, 9, 'earth');
  row(156, 30, 7, 'earth');
  row(157, 31, 5, 'earth');
  row(158, 32, 3, 'earth');
  for (let j = 0; j < 37; j++)
    row(58 + rnd(120), 37 + rnd(18), 1 + rnd(4), j % 2 ? 'clay' : 'sand');
  for (let [i, x] of [80, 120, 160].entries())
    mark(g, x, 38, i + 1, part ? 1 : [1, 0, -1][pos], 15, 10);
  r(49, 59, 142, 8, 'lake');
  row(48, 59, 144, 'paper');
  row(48, 61, 139, 'aqua');
  row(58, 63, 89, 'blue');
  row(52, 66, 135, 'bank');
  for (let x = 51; x < 190; x += 12) {
    r(x, 68, 3, 2, 'earth');
    row(x + 1, 70, 3, 'sand');
  }
  if (!part) {
    const lx = [20, 120, 218][pos],
      ly = [27, 2, 27][pos];
    oval(lx, ly + 10, 15, 13, 'saffron');
    oval(lx, ly + 10, 11, 10, 'gold');
    oval(lx, ly + 10, 8, 7, 'chalk');
    g.lamp(lx, 0, ly + 2);
    if (pos !== 1) {
      const edge = pos === 0 ? 55 : 180;
      r(edge, 37, 4, 19, 'sand');
      r(edge + 1, 39, 1, 13, 'chalk');
      row(edge, 61, 7, 'paper');
      row(edge, 63, 4, 'aqua');
      for (let j = 0; j < 6; j++) row(edge + (1 - pos) * rnd(7), 72 + rnd(14), 1 + rnd(3), 'sand');
      line(lx + (1 - pos) * 9, ly + 10, lx + (1 - pos) * 13, ly + 10, 'paper');
    }
    record('The lamp', lx - 14, ly, 28, 23);
  } else {
    const x = 80 + pos * 40;
    oval(x, 78, 19, 4, 'burnt');
    r(x - 14, 70, 29, 11, 'berry');
    r(x - 14, 70, 27, 9, 'red');
    polygon(
      [
        [x - 9, 71],
        [x, 55],
        [x + 9, 71],
      ],
      'berry'
    );
    polygon(
      [
        [x - 6, 70],
        [x, 58],
        [x + 6, 70],
      ],
      'pink'
    );
    row(x - 12, 73, 24, 'gold');
    row(x - 6, 75, 12, 'paper');
    for (let j = -1; j <= 1; j++) r(x + j * 6, 79, 2, 5, 'red');
    record('The corner of Maryam’s cloth', x - 13, 55, 26, 30);
  }
  record('One bar, two, three', 66, 37, 109, 18);
}
function profile(g, pos) {
  const { r, row, line, oval, dot, rnd, record } = g;
  r(0, 0, 240, 88, 'deep');
  g.textile(0, 0, 240, 88, 'pine', 'pool', 'aqua');
  r(7, 12, 226, 65, 'night');
  r(8, 11, 223, 63, 'sand');
  r(10, 12, 219, 60, 'chalk');
  r(12, 14, 216, 55, 'paper');
  for (let k = 0; k < 54; k++) row(16 + rnd(200), 16 + rnd(48), 1 + rnd(6), 'chalk');
  // On the left the original edge, then a cord, a toothed block and added clay.
  const sample = (x, kind) => {
    r(x - 39, 45, 78, 18, 'earth');
    r(x - 39, 45, 77, 15, 'burnt');
    r(x - 38, 45, 75, 12, 'clay');
    row(x - 38, 45, 75, 'peach');
    for (let a of [x - 21, x, x + 21]) {
      if (kind === 2) {
        oval(a, 45, 6, 8, 'earth');
        oval(a, 43, 5, 6, 'peach');
        r(a - 5, 42, 11, 8, 'clay');
        row(a - 3, 39, 5, 'sand');
        row(a - 5, 41, 2, 'sand');
      } else if (kind === 1) {
        r(a - 5, 45, 11, 7, 'paper');
        row(a - 5, 52, 11, 'earth');
        r(a - 6, 45, 1, 8, 'earth');
        r(a + 6, 45, 1, 8, 'earth');
      } else {
        for (let i = -2; i <= 2; i++) r(a + i * 2, 44, 1, i % 2 ? 5 : 3, 'earth');
      }
    }
    row(x - 37, 57, 73, 'lake');
    row(x - 37, 58, 73, 'blue');
  };
  sample(64, 2);
  sample(176, pos);
  line(120, 17, 120, 64, 'sand');
  row(110, 43, 20, 'burnt');
  row(111, 47, 18, 'burnt');
  g.lamp(35, 5, 12);
  row(49, 27, 41, 'peach');
  row(49, 29, 20, 'sand');
  row(73, 29, 16, 'sand');
  if (!pos) {
    for (let x = 141; x < 211; x++) {
      let v = Math.round(Math.sin(x / 4) * 2);
      r(x, 26 + v, 1, 5, 'burnt');
      r(x, 27 + v, 1, 2, x % 3 ? 'sand' : 'clay');
    }
  } else if (pos === 1) {
    r(142, 18, 69, 9, 'earth');
    r(142, 18, 67, 5, 'peach');
    row(142, 18, 67, 'sand');
    for (let x of [155, 176, 197]) {
      r(x - 5, 26, 11, 9, 'earth');
      r(x - 4, 24, 8, 10, 'clay');
    }
  } else {
    for (let x of [155, 176, 197]) {
      oval(x, 26, 5, 8, 'burnt');
      oval(x - 1, 25, 4, 7, 'clay');
      r(x - 3, 21, 2, 7, 'peach');
      dot(x - 2, 20, 'sand');
    }
  }
  record('Three changes of height on the old pot', 25, 35, 77, 28);
  record('A trial on spare clay', 136, 36, 79, 27);
}
function storeroom(g, pos) {
  const { r, row, oval, line, rnd, record } = g;
  r(0, 0, 240, 88, 'sand');
  bands(g, 0, 50);
  for (let i = 0; i < 80; i++) row(rnd(240), 52 + rnd(37), 2 + rnd(6), 'peach');
  r(0, 0, 240, 5, 'deep');
  row(0, 3, 240, 'sand');
  r(8, 6, 67, 52, 'earth');
  r(10, 6, 63, 47, 'pool');
  g.palm(20, 52, 27, 5, 13);
  row(10, 52, 63, 'aqua');
  // Cart, lesson shelf with a little slate and a row of sealed jars.
  for (let x of [22, 63]) {
    oval(x, 70, 11, 11, 'deep');
    oval(x, 70, 9, 9, 'peach');
    oval(x, 70, 7, 7, 'earth');
    line(x, 63, x, 77, 'sand');
    line(x - 7, 70, x + 7, 70, 'sand');
    oval(x, 70, 2, 2, 'night');
  }
  r(6, 50, 73, 14, 'deep');
  r(7, 49, 71, 13, 'burnt');
  row(7, 50, 70, 'sand');
  row(7, 56, 70, 'peach');
  crate(g, 9, 36, 18);
  r(84, 8, 69, 60, 'deep');
  r(89, 12, 59, 52, 'earth');
  r(92, 19, 26, 17, 'pine');
  row(95, 23, 16, 'aqua');
  row(101, 26, 11, 'paper');
  row(98, 29, 13, 'aqua');
  for (let y of [49, 65]) {
    r(82, y, 74, 5, 'clay');
    row(82, y, 74, 'sand');
  }
  for (let i = 0; i < 3; i++) note(g, 92 + 19 * i, 55);
  g.lamp(136, 4, 10);
  r(97, 36, 8, 12, 'bank');
  line(99, 41, 94, 28, 'gold');
  line(102, 41, 105, 30, 'chalk');
  r(166, 57, 68, 15, 'burnt');
  row(166, 57, 68, 'chalk');
  for (let x of [176, 221]) {
    vessel(g, x, 56, true, 'red');
    r(x - 5, 23, 10, 4, 'berry');
    row(x - 5, 23, 10, 'pink');
  }
  let x = [48, 123, 198][pos],
    y = [48, 48, 56][pos];
  vessel(g, x, y, true, 'pool');
  r(x - 7, y - 31, 14, 4, 'clay');
  for (let a of [-5, 0, 5]) r(x + a, y - 30, 1, 3, 'white');
  record('The jar that stayed', x - 9, y - 32, 18, 32);
}
function matching(g, pos) {
  const { r, row, oval, dot, rnd, line, record } = g;
  r(0, 0, 240, 88, 'night');
  bands(g, 0, 52);
  for (let x of [10, 80, 150, 225]) {
    r(x, 3, 7, 50, 'earth');
    row(x, 7, 7, 'gold');
  }
  g.textile(0, 0, 240, 11, 'red', 'berry', 'sand');
  r(0, 48, 240, 40, 'deep');
  r(0, 48, 240, 32, 'earth');
  row(0, 48, 240, 'sand');
  row(0, 79, 240, 'burnt');
  for (let i = 0; i < 50; i++) row(rnd(240), 50 + rnd(27), 2 + rnd(8), 'burnt');
  for (let [i, x] of [47, 119, 191].entries()) {
    let t = [2, 3, 1][(i + pos) % 3];
    oval(x, 54, 28, 4, 'deep');
    oval(x, 36, 24, 19, 'night');
    oval(x - 1, 36, 23, 18, 'burnt');
    oval(x - 5, 35, 18, 17, 'clay');
    r(x - 17, 18, 33, 8, 'peach');
    oval(x, 19, 18, 3, 'sand');
    oval(x, 18, 15, 2, 'deep');
    r(x - 21, 29, 42, 8, 'bank');
    r(x - 21, 29, 42, 5, 'pool');
    row(x - 21, 29, 42, 'spray');
    mark(g, x - 1, 27, t, 1, 12, 10);
    oval(x, 69, 27, 9, 'night');
    oval(x, 67, 27, 9, 'sand');
    oval(x, 66, 24, 7, 'paper');
    // Broken pits, smooth dark syrup, whole fruits.
    if (i === 0) {
      for (let a = -2; a < 3; a++)
        for (let j = -1; j <= 1; j++) {
          const k = x + 7 * a + j * 2,
            v = 66 + 4 * j + rnd(2) - 1;
          oval(k, v, 3, 1, 'earth');
          row(k - 2, v, 4, 'peach');
        }
    } else if (i === 1) {
      oval(x, 66, 22, 6, 'berry');
      oval(x - 1, 66, 19, 5, 'red');
      row(x - 9, 64, 9, 'peach');
      row(x + 2, 64, 6, 'peach');
      dot(x - 9, 65, 'chalk');
      line(x + 22, 59, x + 4, 65, 'saffron', 2);
      line(x + 22, 58, x + 4, 64, 'gold');
    } else {
      for (let a = -1; a <= 1; a++)
        for (let j of [-1, 1]) {
          let k = x + 11 * a + j * 2,
            v = 65 + j * 3;
          oval(k, v, 5, 4, 'earth');
          oval(k - 1, v - 1, 4, 3, 'burnt');
          row(k - 3, v - 3, 4, 'sand');
        }
    }
    record('A rim with ' + t + ' raised bars', x - 22, 24, 45, 17);
  }
}
function display(g, pos) {
  const { r, row, oval, line, record } = g;
  r(0, 0, 240, 88, 'deep');
  bands(g, 0, 56);
  r(0, 51, 240, 31, 'peach');
  row(0, 52, 240, 'sand');
  g.textile(32, 56, 179, 25, 'bank', 'lake', 'aqua');
  for (let x of [8, 197]) {
    r(x, 6, 35, 50, 'earth');
    r(x + 2, 7, 31, 45, 'deep');
    for (let y of [28, 49]) {
      note(g, x + 6, y - 13);
      note(g, x + 12, y - 11);
      row(x, y, 34, 'peach');
    }
  }
  for (let x of [53, 183]) g.lamp(x, 0, 16);
  oval(111, 65, 50, 6, 'night');
  oval(110, 45, 36, 21, 'earth');
  oval(107, 43, 31, 19, 'clay');
  r(81, 17, 62, 32, 'burnt');
  r(82, 19, 58, 25, 'peach');
  r(79, 17, 66, 4, 'earth');
  row(79, 17, 64, 'sand');
  r(77, 42, 68, 5, 'pool');
  row(77, 42, 68, 'aqua');
  row(77, 46, 68, 'lake');
  for (let [i, x] of [91, 108, 129].entries()) mark(g, x, 26, i + 1, 1, 10, 7);
  const x = [98, 85, 143][pos],
    y = [22, 48, 57][pos];
  if (pos === 1) {
    line(101, 23, 101, 48, 'gold');
    line(134, 23, 134, 48, 'gold');
  }
  g.r(x, y, 44, 21, 'earth');
  g.r(x + 1, y - 1, 42, 20, 'chalk');
  r(x + 2, y, 39, 16, 'paper');
  row(x + 5, y + 2, 33, 'earth');
  row(x + 6, y + 4, 27, 'clay');
  for (let i = 0; i < 3; i++) {
    row(x + 6, y + 8 + i * 3, 24, 'peach');
    r(x + 32, y + 7 + 3 * i, 4, 2, 'pool');
  }
  record('A new card for Husna', x, y, 44, 21);
}
export function paintRim(plot, part, pos, take) {
  const g = chisels(studio(plot, 'oasis', take));
  if (part < 2) return rim(g, part, pos);
  return [profile, storeroom, matching, display][part - 2](g, pos);
}
