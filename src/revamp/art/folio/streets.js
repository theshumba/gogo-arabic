function storefront(g, x, y, w, h, door) {
  const { r, row, arch, strata, record } = g;
  record('Bread shop', x, y, w, h);
  r(x, y, w, h, 'peach');
  r(x + w - 14, y, 14, h, 'clay');
  strata(x + 1, y + 2, w - 16, h - 3, 'sand', 'chalk', 56);
  row(x - 2, y - 1, w + 4, 'chalk');
  r(x - 2, y, w + 5, 3, 'earth');
  row(x, y + 3, w, 'clay');
  for (let i = x + 3; i < x + w; i += 9) r(i, y - 4, 5, 4, 'sand');
  arch(door, y + 14, 15, h - 14, 'clay');
  arch(door, y + 16, 13, h - 16, 'paper');
  arch(door, y + 18, 12, h - 18, 'earth');
  arch(door, y + 21, 10, h - 21, 'night');
  r(door + 3, y + 31, 7, h - 31, 'burnt');
  r(door + 6, y + 31, 2, h - 31, 'deep');
  r(door + 4, y + 30, 1, h - 30, 'peach');
}
function bread(g, x, y, tilt) {
  const { oval, line, row } = g;
  oval(x, y, 6, 3, 'earth');
  oval(x, y - 1, 5, 3, 'saffron');
  oval(x - 1, y - 2, 4, 2, 'gold');
  for (let j = -2; j <= 2; j += 2) line(x + j, y - 3, x + j - tilt, y - 1, 'warm');
  row(x - 3, y - 4, 4, 'paper');
}
export function oasis(g) {
  const {
    r,
    line,
    sky,
    arch,
    row,
    strata,
    plant,
    palm,
    oval,
    awning,
    rampart,
    lamp,
    record,
    tether,
  } = g;
  sky(45);
  oval(156, 19, 10, 10, 'cloud');
  oval(156, 19, 8, 8, 'paper');
  row(148, 22, 31, 'cloud');
  row(165, 21, 12, 'chalk');
  rampart(48, 'far', 'sand', 'rock');
  r(0, 46, 240, 42, 'sand');
  strata(0, 46, 240, 41, 'peach', 'paper', 145);
  palm(116, 49, 37, -7, 16, 'rock', 'cedar', 'leaf', 'pear');
  palm(137, 48, 22, 3, 12, 'cedar', 'cedar', 'leaf', 'pear');
  palm(179, 49, 25, -3, 12, 'cedar', 'leaf', 'pear', 'lime');
  for (let j = 0; j < 8; j++) plant(97 + j * 7, 51, 6, 'cedar', 'pear', true);
  r(73, 50, 74, 6, 'clay');
  r(73, 49, 75, 3, 'chalk');
  row(75, 52, 69, 'sand');
  r(91, 56, 42, 1, 'peach');
  g.polygon(
    [
      [240, 51],
      [184, 51],
      [123, 69],
      [163, 69],
      [134, 76],
      [240, 76],
    ],
    'peach'
  );
  r(187, 21, 54, 38, 'clay');
  r(183, 19, 57, 3, 'earth');
  row(183, 19, 56, 'sand');
  arch(202, 29, 9, 30, 'burnt');
  arch(202, 31, 7, 28, 'rock');
  awning(189, 24, 9, 6, 8, 'bank', 'pool', 'sand');
  r(184, 39, 2, 23, 'earth');
  r(182, 58, 6, 5, 'clay');
  for (let j = 0; j < 4; j++) row(183, 60 + j, 4, 'earth');
  storefront(g, -4, 4, 90, 61, 57);
  arch(14, 15, 15, 36, 'burnt');
  arch(14, 17, 13, 34, 'night');
  for (let i = 0; i < 3; i++) {
    r(0, 39 + i * 7, 28, 2, 'earth');
    for (let j = 1; j < 4; j++) bread(g, j * 8 - 4, 36 + i * 7, 1);
  }
  awning(0, 12, 11, 8, 13, 'red', 'clay', 'paper');
  r(7, 31, 3, 38, 'earth');
  r(7, 31, 1, 38, 'peach');
  r(0, 53, 35, 16, 'cedar');
  r(0, 52, 36, 3, 'pine');
  row(0, 52, 36, 'lime');
  g.textile(1, 54, 34, 14, 'red', 'chalk', 'warm');
  r(75, 29, 3, 36, 'earth');
  r(75, 29, 1, 36, 'sand');
  r(73, 63, 7, 3, 'clay');
  lamp(87, 20, 12);
  line(77, 21, 89, 20, 'earth', 2);
  r(34, 64, 39, 4, 'earth');
  row(35, 64, 36, 'paper');
  row(34, 65, 37, 'sand');
  for (const [x, y] of [
    [86, 61],
    [107, 64],
    [129, 68],
    [152, 74],
  ]) {
    oval(x + 4, y, 9, 1, 'clay');
    r(x - 1, y - 8, 3, 9, 'burnt');
    r(x - 1, y - 8, 1, 7, 'paper');
    oval(x, y - 8, 2, 2, 'earth');
    row(x - 1, y - 9, 2, 'chalk');
  }
  tether(86, 54, 107, 57, 3, 'red');
  tether(107, 57, 129, 61, 3, 'red');
  tether(129, 61, 152, 67, 3, 'red');
  record('Queue rope', 84, 52, 70, 22);
  palm(236, 79, 71, -17, 31, 'forest', 'pine', 'cedar', 'leaf');
  for (let i = 0; i < 10; i++) plant(173 + i * 8, 80 + g.rnd(9), 10, 'forest', 'leaf', i % 2 === 0);
  r(0, 80, 92, 9, 'deep');
  r(0, 78, 95, 3, 'burnt');
  row(0, 77, 95, 'sand');
  record('Loaves in a woven basket', 18, 52, 58, 33);
  oval(43, 82, 38, 2, 'night');
  oval(45, 67, 17, 15, 'deep');
  oval(45, 67, 15, 13, 'clay');
  oval(45, 67, 14, 12, 'sand');
  oval(45, 67, 12, 10, 'paper');
  oval(45, 69, 12, 10, 'chalk');
  // The gap between the two handles looks through to the lane.
  oval(45, 69, 11, 9, 'peach');
  row(40, 61, 9, 'sand');
  r(23, 71, 45, 9, 'earth');
  r(26, 79, 39, 4, 'earth');
  r(27, 80, 33, 2, 'clay');
  for (const [x, y] of [
    [36, 69],
    [49, 66],
    [60, 68],
    [30, 71],
    [42, 71],
    [54, 71],
  ])
    bread(g, x, y, x % 3 ? -1 : 1);
  r(21, 71, 50, 4, 'burnt');
  row(21, 71, 50, 'chalk');
  row(22, 73, 48, 'sand');
  for (let j = 24; j < 68; j += 5) {
    r(j, 72, 2, 2, 'clay');
    r(j + 1, 75, 2, 2, 'sand');
    r(j, 78, 3, 1, 'peach');
  }
  g.polygon(
    [
      [21, 69],
      [36, 69],
      [31, 76],
      [32, 83],
      [24, 85],
      [23, 77],
    ],
    'aqua'
  );
  line(25, 73, 25, 82, 'pool', 2);
  line(28, 80, 30, 79, 'spray');
  for (let i = 0; i < 5; i++) plant(i * 4, 88, 6, 'pine', 'pear');
}
export function library(g) {
  const { r, dot, line, row, oval, sky, rampart, arch, record, lamp, plant, rnd } = g;
  sky(48, 83);
  oval(143, 17, 7, 7, 'chalk');
  oval(146, 15, 6, 6, 'sky');
  rampart(51, 'rock', 'far', 'steep', 'chalk');
  r(78, 48, 86, 14, 'steep');
  for (let i = 0; i < 24; i++) plant(87 + rnd(64), 55 + rnd(8), 6, 'pine', 'cedar', i % 6 === 0);
  // The courtyard window has a cusped arch and a pane of pierced stone.
  record('Courtyard window', 71, 0, 102, 64);
  for (let y = 0; y < 63; y++) {
    const d = Math.min(
      36,
      Math.floor(Math.sqrt(Math.max(0, 42 ** 2 - Math.min(0, y - 43) ** 2)) * 0.95)
    );
    for (const dir of [-1, 1]) {
      const x = 118 + d * dir;
      r(dir < 0 ? 0 : x, y, dir < 0 ? x : 240 - x, 1, 'earth');
      row(x + (dir < 0 ? -4 : 0), y, 5, 'deep');
      dot(x - 2 * dir, y, 'night');
      dot(x + dir, y, 'peach');
      dot(x + dir * 5, y, 'plum');
      if (y < 30 && y % 4 === 0) row(x - 3 * dir, y, 3, 'clay');
    }
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 151 : 83;
    r(x, 33, 4, 26, 'plum');
    r(x, 33, 1, 26, 'burnt');
    r(x - 2, 32, 8, 3, 'night');
    row(x - 2, 32, 8, 'peach');
  }
  r(67, 58, 105, 16, 'deep');
  r(64, 57, 109, 3, 'burnt');
  row(65, 57, 102, 'clay');
  for (const [start, w] of [
    [0, 70],
    [166, 76],
  ]) {
    record('Stack of manuscripts', start, 0, w, 68);
    r(start, 0, w, 69, 'night');
    for (let y = 13; y <= 64; y += 17) {
      let x = start + 3;
      while (x < start + w - 7) {
        const height = 7 + rnd(7),
          ww = 3 + rnd(4);
        const color = ['earth', 'bank', 'plum', 'red', 'burnt', 'cedar'][rnd(6)];
        if ((x + y) % 11 === 1) {
          line(x - 2, y - height, x + 2, y - 2, color, 3);
          line(x - 2, y - height, x + 2, y, 'peach');
        } else {
          r(x, y - height, ww, height, color);
          r(x, y - height, 1, height, 'deep');
          row(x + 1, y - height + 1, ww - 1, rnd(3) ? 'peach' : 'sand');
          if (rnd(2)) row(x + 1, y - 2, ww - 2, 'clay');
          if (ww > 4) r(x + 2, y - height + 4, 2, 2, 'sand');
        }
        x += ww + 1;
      }
      r(start, y, w, 4, 'deep');
      row(start, y, w, 'clay');
      row(start, y + 1, w, 'earth');
    }
    for (const x of [start, start + w - 6]) {
      r(x, 0, 6, 68, 'deep');
      r(x, 0, 1, 68, 'clay');
      r(x + 3, 0, 1, 66, 'earth');
      for (let n = 0; n < 5; n++) row(x, n * 17 + 12, 6, 'peach');
    }
  }
  lamp(72, 0, 18);
  lamp(162, 0, 27);
  r(0, 66, 240, 22, 'earth');
  r(0, 64, 240, 3, 'burnt');
  row(0, 64, 240, 'peach');
  g.strata(0, 66, 239, 19, 'deep', 'burnt', 68);
  for (let y = 70; y < 88; y += 9) row(0, y, 240, 'deep');
  oval(118, 75, 63, 6, 'deep');
  for (let j = 0; j < 5; j++) {
    const x = 14 + rnd(8),
      y = 76 - j * 5;
    r(x, y, 38, 5, j % 2 ? 'pine' : 'berry');
    r(x + 3, y + 1, 29, 3, 'clay');
    row(x + 4, y + 1, 27, 'chalk');
    row(x + 6, y + 3, 25, 'peach');
    row(x, y, 37, j % 2 ? 'leaf' : 'red');
    r(x + 34, y, 2, 5, 'gold');
  }
  record('Two leaves and a marker', 78, 56, 74, 27);
  for (const s of [-1, 1]) {
    const corner = 116 + s * 37;
    g.polygon(
      [
        [116, 62],
        [116 + s * 9, 57],
        [116 + s * 31, 59],
        [corner, 80],
        [116 + s * 9, 80],
        [116, 84],
      ],
      'night'
    );
    for (let j = 4; j >= 0; j--) {
      g.polygon(
        [
          [116, 61 + j],
          [116 + s * 9, 56 + j],
          [116 + s * 31, 58 + j],
          [corner, 75 + j],
          [116 + s * 9, 75 + j],
          [116, 79 + j],
        ],
        ['paper', 'sand', 'peach', 'chalk', 'burnt'][j]
      );
    }
    for (let k = 0; k < 5; k++)
      for (let m = 0; m < 3; m++)
        row(
          116 + s * (6 + m * 8) - 3,
          62 + 3 * k + Math.abs(m - 1),
          3 + rnd(5),
          k ? 'peach' : 'red'
        );
  }
  line(116, 60, 116, 79, 'clay');
  line(117, 63, 119, 84, 'red', 2);
  dot(120, 83, 'flame');
  record('Ink and a reed pen', 159, 41, 23, 34);
  oval(174, 76, 15, 2, 'night');
  oval(168, 71, 8, 6, 'bank');
  oval(167, 70, 6, 5, 'lake');
  r(163, 63, 11, 5, 'deep');
  row(163, 64, 11, 'peach');
  row(163, 63, 11, 'night');
  line(168, 64, 181, 44, 'deep', 2);
  line(168, 63, 181, 44, 'gold');
  r(163, 69, 2, 4, 'aqua');
  arch(198, 51, 12, 28, 'night');
  r(195, 43, 7, 13, 'deep');
  r(192, 44, 13, 2, 'plum');
  row(192, 44, 13, 'peach');
  oval(196, 63, 8, 8, 'burnt');
  r(190, 63, 14, 14, 'burnt');
  row(190, 67, 14, 'peach');
  row(190, 69, 14, 'sand');
  r(191, 60, 2, 5, 'sand');
  plant(199, 44, 11, 'cedar', 'pear', true);
}
export function market(g) {
  const { r, row, arch, record, rampart, sky, palm, tether, awning, oval, line, dot, rnd, strata } =
    g;
  sky(41);
  rampart(44, 'far', 'chalk', 'rock');
  r(0, 44, 240, 5, 'peach');
  record('Old gate', 94, 9, 64, 40);
  r(95, 14, 59, 35, 'clay');
  r(95, 12, 52, 37, 'peach');
  r(91, 10, 65, 3, 'burnt');
  row(91, 10, 64, 'chalk');
  for (let x = 96; x < 150; x += 7) r(x, 6, 4, 4, 'sand');
  arch(122, 17, 18, 32, 'sand');
  arch(122, 19, 16, 30, 'earth');
  arch(122, 22, 13, 27, 'rock');
  arch(122, 25, 11, 24, 'far');
  r(113, 39, 18, 10, 'peach');
  r(126, 33, 4, 14, 'clay');
  for (const x of [97, 140]) {
    r(x, 17, 6, 33, 'red');
    r(x + 1, 18, 4, 31, 'sand');
    for (let y = 20; y < 47; y += 6) {
      row(x + 1, y, 4, 'red');
      dot(x + 3, y + 2, 'red');
    }
  }
  r(0, 49, 240, 40, 'sand');
  strata(2, 49, 234, 39, 'peach', 'chalk', 151);
  g.polygon(
    [
      [0, 45],
      [94, 45],
      [22, 88],
      [0, 88],
    ],
    'peach'
  );
  g.polygon(
    [
      [240, 46],
      [148, 46],
      [221, 88],
      [240, 88],
    ],
    'clay'
  );
  palm(86, 49, 30, -5, 16, 'forest', 'cedar', 'leaf', 'pear');
  palm(163, 49, 38, 8, 16, 'forest', 'cedar', 'leaf', 'pear');
  tether(3, -5, 235, -9, 32, 'deep', (x, y) => {
    if (x % 10 === 0) {
      g.polygon(
        [
          [x - 3, y],
          [x + 3, y],
          [x, y + 5],
        ],
        ['bank', 'red', 'gold'][x % 3]
      );
      dot(x - 1, y + 1, 'chalk');
    }
  });
  for (const [x, y, w, col, bri] of [
    [26, 27, 8, 'pine', 'leaf'],
    [155, 27, 9, 'burnt', 'peach'],
    [-3, 17, 10, 'red', 'clay'],
    [186, 17, 10, 'lake', 'pool'],
  ]) {
    const back = y > 20,
      drop = back ? 7 : 13;
    r(x - 4, y + 2, 8 * w, 35, 'deep');
    for (let i = x + 2; i < x + 8 * w - 3; i += 8) {
      const high = 3 + rnd(9);
      r(i, y + 33 - high, 6, high, col);
      row(i, y + 33 - high, 6, bri);
    }
    const z = back ? 50 : 57;
    r(x - 6, z - 3, w * 8 + 2, 11, 'earth');
    r(x - 5, z - 4, w * 8 + 2, 2, 'sand');
    row(x - 5, z - 2, w * 8 + 2, 'burnt');
    r(x - 3, y, 3, z - y + 9, 'earth');
    r(x + w * 8 - 8, y, 3, z - y + 9, 'earth');
    r(x + w * 8 - 8, y, 1, z - y + 9, 'sand');
    r(x - 3, y, 1, z - y + 9, 'peach');
    for (let j = x; j < x + w * 8 - 9; j += 18) {
      const tone = ['pink', 'gold', 'pear', 'flame'][rnd(4)];
      for (let k = 0; k < 8; k++) {
        const v = j + 1 + rnd(11);
        oval(v, z - 6 - rnd(5), 2, 2, tone);
        dot(v - 1, z - 8, 'chalk');
      }
      r(j - 2, z - 7, 17, 4, 'burnt');
      row(j - 2, z - 7, 17, 'sand');
    }
    awning(x, y, w, 8, drop, col, bri);
    if (!back) g.textile(x, z - 1, 48, 16, col, bri, 'paper');
  }
  record('Round fountain', 91, 36, 56, 29);
  oval(125, 63, 30, 3, 'clay');
  oval(120, 58, 28, 6, 'earth');
  oval(120, 56, 28, 6, 'peach');
  oval(120, 54, 28, 6, 'chalk');
  oval(120, 54, 24, 4, 'pool');
  oval(121, 55, 19, 3, 'blue');
  row(126, 56, 8, 'spray');
  row(104, 54, 6, 'aqua');
  r(117, 42, 7, 14, 'bank');
  r(117, 41, 4, 14, 'peach');
  r(117, 40, 2, 13, 'chalk');
  oval(120, 43, 10, 3, 'burnt');
  oval(120, 42, 11, 2, 'chalk');
  row(111, 41, 18, 'aqua');
  for (let i = -1; i <= 1; i += 2) {
    for (let j = 0; j < 9; j++) dot(120 + i * j, 35 + (j - 3) ** 2 * 0.23, 'spray');
    line(120 + i * 10, 43, 120 + i * 12, 53, 'aqua');
    dot(120 + i * 12, 54, 'spray');
  }
  // Wide pans sit forward of the textile counter.
  record('Scales and brass weights', 160, 39, 73, 48);
  r(145, 82, 96, 6, 'deep');
  r(141, 81, 101, 3, 'earth');
  row(141, 80, 101, 'sand');
  r(192, 39, 4, 41, 'night');
  r(192, 39, 2, 41, 'saffron');
  line(189, 78, 198, 78, 'deep', 2);
  r(184, 77, 20, 3, 'earth');
  row(184, 77, 20, 'sand');
  line(166, 46, 222, 41, 'night', 3);
  line(166, 46, 222, 41, 'gold');
  oval(194, 44, 4, 4, 'deep');
  oval(194, 43, 3, 3, 'gold');
  dot(193, 42, 'paper');
  for (const [cx, z] of [
    [168, 46],
    [221, 42],
  ]) {
    for (let a = -12; a <= 12; a += 12) line(cx, z, cx + a, z + 20, 'night');
    oval(cx, z, 2, 2, 'earth');
    dot(cx, z - 1, 'chalk');
    oval(cx, z + 20, 13, 4, 'deep');
    oval(cx, z + 20, 11, 3, 'warm');
    row(cx - 12, z + 21, 24, 'gold');
    row(cx - 8, z + 22, 6, 'chalk');
    oval(cx, z + 19, 12, 1, 'paper');
  }
  for (let i = 0; i < 3; i++) {
    const x = 219 + i * 7;
    r(x, 70 + 2 * i, 6, 10 - 2 * i, 'deep');
    r(x + 1, 71 + i * 2, 3, 8 - i * 2, 'saffron');
    row(x, 70 + 2 * i, 6, 'gold');
    row(x + 1, 69 + 2 * i, 4, 'earth');
  }
  g.textile(-4, 71, 56, 17, 'plum', 'pink', 'sand');
  for (let i = 0; i < 6; i++) g.plant(50 + rnd(20), 85 + rnd(6), 7, 'forest', 'leaf', true);
}
export function farm(g) {
  const { sky, ridge, r, row, strata, oval, line, record, palm, plant, rnd, dot } = g;
  sky(46);
  ridge(
    49,
    [
      [0, 26],
      [39, 15],
      [58, 26],
      [73, 20],
      [95, 27],
      [128, 15],
      [147, 24],
      [165, 19],
      [187, 26],
      [220, 14],
      [240, 24],
    ],
    'far',
    'haze'
  );
  ridge(
    50,
    [
      [0, 26],
      [36, 29],
      [56, 21],
      [70, 30],
      [83, 27],
      [121, 35],
      [152, 29],
      [177, 20],
      [199, 30],
      [234, 17],
      [240, 18],
    ],
    'rock'
  );
  r(73, 29, 51, 19, 'peach');
  r(73, 29, 39, 18, 'chalk');
  r(68, 26, 58, 4, 'clay');
  row(70, 26, 55, 'sand');
  r(92, 19, 21, 17, 'sand');
  r(106, 19, 7, 14, 'peach');
  r(90, 17, 25, 3, 'burnt');
  row(91, 17, 23, 'chalk');
  g.arch(83, 35, 4, 12, 'earth');
  r(98, 23, 4, 6, 'clay');
  r(101, 36, 6, 5, 'burnt');
  r(116, 35, 4, 4, 'earth');
  record('Seed house', 68, 17, 58, 28);
  for (const x of [69, 130, 144])
    palm(x, 44, 24 + (x % 8), -3, 12, 'pine', 'cedar', 'leaf', 'pear');
  r(0, 46, 240, 43, 'cedar');
  for (const [v, n, bg, flower] of [
    [44, 9, 'pear', 'lime'],
    [55, 13, 'leaf', 'gold'],
    [69, 17, 'cedar', 'pink'],
  ]) {
    r(0, v, 240, n, bg);
    for (let i = 0; i < 65; i++) {
      const x = rnd(245) - 3,
        y = v + rnd(n - 2);
      row(x, y, 2 + rnd(6), flower);
      row(x - 2, y + 1, 2, 'lime');
      dot(x - 1, y - 1, flower);
    }
    r(0, v + n - 2, 240, 3, 'burnt');
    row(0, v + n - 2, 240, 'sand');
    for (let j = 0; j < 19; j++) r(rnd(240), v + n - 1, 2, 2, 'clay');
  }
  const course = [
    [0, 82],
    [82, 63],
    [38, 51],
    [77, 45],
    [109, 45],
    [65, 51],
    [116, 63],
    [48, 88],
    [0, 88],
  ];
  record('Irrigation channel', 0, 44, 117, 44);
  for (const [offset, c] of [
    [4, 'earth'],
    [2, 'sand'],
    [0, 'lake'],
    [-1, 'blue'],
  ])
    g.polygon(
      course.map(([x, y]) => [x, y + offset]),
      c
    );
  for (let j = 0; j < 9; j++) row(86 - j * 7, 64 + j * 2, 5 + rnd(12), 'spray');
  line(50, 50, 88, 61, 'aqua');
  row(68, 48, 11, 'spray');
  palm(4, 67, 49, 13, 24);
  r(195, 13, 47, 53, 'burnt');
  r(217, 14, 23, 54, 'peach');
  r(192, 10, 49, 5, 'earth');
  row(192, 10, 48, 'chalk');
  for (let i = 0; i < 6; i++) r(194 + i * 10, 15, 3, 6, 'deep');
  strata(218, 22, 20, 42, 'clay', 'sand', 16);
  g.arch(230, 29, 8, 35, 'clay');
  g.arch(230, 31, 7, 33, 'earth');
  g.arch(230, 33, 6, 31, 'night');
  record('Waterwheel', 146, 9, 66, 67);
  const cx = 180,
    cy = 41;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(cx, cy, cx + 28 * Math.sin(a), cy + 28 * Math.cos(a), 'night', 3);
    line(cx, cy, cx + 28 * Math.sin(a), cy + 28 * Math.cos(a), 'clay', 2);
  }
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60,
      dx = Math.sin(a),
      dy = Math.cos(a);
    r(cx + 28 * dx, cy + 28 * dy, 5, 5, 'deep');
  }
  for (let i = 0; i < 160; i++) {
    const a = (i * Math.PI) / 80,
      dx = Math.sin(a),
      dy = Math.cos(a);
    r(cx + 28 * dx, cy + 28 * dy, 3, 3, 'burnt');
    dot(cx + 28 * dx, cy + 28 * dy, 'sand');
    if (i % 10 === 0) {
      const x = cx + 31 * dx,
        y = cy + 31 * dy;
      line(x - 2 * dy, y + 2 * dx, x + 2 * dy, y - 2 * dx, 'night', 4);
      line(x - 2 * dy, y + 2 * dx, x + 2 * dy, y - 2 * dx, 'clay', 3);
      row(x, y, 3, 'chalk');
    }
  }
  oval(cx, cy, 7, 7, 'deep');
  oval(cx, cy - 1, 6, 6, 'clay');
  oval(cx, cy - 1, 3, 3, 'deep');
  r(cx - 2, cy - 3, 3, 3, 'gold');
  r(114, 71, 126, 7, 'lake');
  r(110, 70, 130, 4, 'blue');
  g.polygon(
    [
      [64, 71],
      [124, 70],
      [127, 77],
      [47, 77],
    ],
    'blue'
  );
  for (let i = 0; i < 31; i++)
    row(70 + rnd(170), 71 + rnd(6), 1 + rnd(10), i % 3 ? 'pool' : 'aqua');
  row(70, 71, 50, 'aqua');
  row(113, 70, 32, 'spray');
  for (let i = 0; i < 24; i++) row(148 + rnd(51), 66 + rnd(7), 2 + rnd(4), 'spray');
  for (let i = 0; i < 24; i++) {
    const x = rnd(240);
    plant(x, 89 + rnd(3), 8, 'forest', 'pear', true);
  }
  for (let i = 0; i < 6; i++) plant(22 + i * 5, 73 + (i % 2), 8, 'pine', 'pear', true);
}
