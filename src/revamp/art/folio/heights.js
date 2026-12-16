export function camp(g) {
  const {
    record,
    sky,
    ridge,
    tether,
    r,
    row,
    oval,
    line,
    dot,
    polygon,
    strata,
    lamp,
    textile,
    plant,
    rnd,
  } = g;
  sky(50, 140);
  oval(166, 14, 6, 6, 'chalk');
  oval(168, 12, 5, 5, 'sky');
  ridge(
    58,
    [
      [0, 39],
      [42, 21],
      [50, 36],
      [71, 42],
      [96, 30],
      [127, 42],
      [168, 35],
      [199, 42],
      [240, 30],
    ],
    'far',
    'haze'
  );
  ridge(
    63,
    [
      [0, 30],
      [48, 33],
      [80, 46],
      [115, 38],
      [142, 49],
      [182, 40],
      [198, 45],
      [226, 32],
      [240, 42],
    ],
    'rock'
  );
  r(0, 53, 240, 38, 'earth');
  strata(0, 54, 239, 34, 'deep', 'clay', 138);
  for (const [x, y, n] of [
    [171, 44, 14],
    [201, 41, 21],
    [228, 46, 11],
  ]) {
    polygon(
      [
        [x - n, 52],
        [x, y],
        [x + n, 52],
      ],
      'steep'
    );
    polygon(
      [
        [x - n + 2, 52],
        [x, y],
        [x - 3, 52],
      ],
      'burnt'
    );
    line(x - 1, y, x + 4, 52, 'clay');
    line(x, y - 3, x, y, 'deep');
    r(x - 4, 49, 3, 3, 'gold');
    row(x - 5, 52, 6, 'saffron');
  }
  record('The council tent', 0, 3, 140, 65);
  // Handwoven stripes follow the droop of the fabric.
  for (let j = 0; j < 146; j++) {
    const a = j < 48 ? (48 - j) / 48 : (j - 48) / 98;
    const edge = 4 + 22 * a + 13 * a * (1 - a);
    const b = Math.round(edge),
      h = 30 - Math.round(23 * a),
      end = b + h;
    if (j < 124) {
      r(j, end - 1, 1, 67 - end, 'night');
      if (j < 37 || j > 91)
        r(j, end - 1, 1, 64 - end, j % 16 < 2 ? 'burnt' : j % 16 < 5 ? 'earth' : 'deep');
    }
    r(j, b, 1, h, 'ink');
    r(j, b + 2, 1, Math.max(2, h * 0.22), 'deep');
    if (h > 11) r(j, b + 4, 1, 2, 'burnt');
    r(j, end - 6, 1, 5, 'earth');
    r(j, end - 5, 1, 1, 'clay');
    dot(j, end - 3, 'sand');
    dot(j, end, 'plum');
    if (j % 5 === 0) r(j, end, 1, 2, 'clay');
    dot(j, b, 'peach');
  }
  r(45, 1, 6, 5, 'night');
  row(46, 1, 5, 'sand');
  for (const x of [14, 99, 129]) {
    r(x, 29, 4, 40, 'ink');
    r(x + 2, 30, 1, 36, 'peach');
    r(x - 1, 62, 6, 6, 'deep');
    row(x, 62, 5, 'clay');
  }
  r(39, 35, 48, 28, 'deep');
  r(42, 36, 40, 24, 'earth');
  r(49, 37, 28, 20, 'burnt');
  r(55, 40, 18, 15, 'clay');
  lamp(63, 34, 5);
  textile(4, 41, 29, 19, 'berry', 'clay', 'chalk');
  textile(96, 43, 26, 14, 'red', 'sand', 'saffron');
  tether(140, 28, 174, 62, 3, 'chalk');
  line(174, 60, 173, 66, 'night', 2);
  dot(174, 60, 'gold');
  tether(136, 29, 210, 18, 10, 'deep', (x, y) => {
    if (x % 20 === 9 && x < 206) lamp(x, y, 2);
  });
  r(209, 17, 3, 48, 'deep');
  r(209, 18, 1, 46, 'clay');
  row(208, 18, 4, 'sand');
  polygon(
    [
      [35, 63],
      [84, 63],
      [115, 88],
      [4, 88],
    ],
    'berry'
  );
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i += 3)
      line(60 + s * (23 - i), 63, 60 + s * (52 - i), 88, i ? 'clay' : 'sand', i === 3 ? 2 : 1);
  for (let i = 0; i < 4; i++) {
    const z = 67 + i * 6;
    for (let j = 0; j < 3; j++) {
      const x = 61 + j * 14 - 14;
      for (let a = -2; a <= 2; a++)
        row(x - 4 + Math.abs(a) * 2, z + a, 9 - 4 * Math.abs(a), i % 2 ? 'peach' : 'red');
      dot(x, z, 'chalk');
    }
  }
  record('Cloth, cushions and handwoven mats', 4, 49, 106, 38);
  for (const [x, y] of [
    [23, 60],
    [10, 66],
    [80, 61],
    [92, 66],
  ]) {
    oval(x, y, 11, 5, 'night');
    oval(x - 1, y - 1, 9, 4, 'red');
    row(x - 8, y - 3, 15, 'sand');
    for (let j = -6; j <= 6; j += 4) r(x + j, y - 2, 2, 3, 'clay');
  }
  record('Copper pot and embers', 120, 46, 49, 37);
  oval(145, 76, 29, 5, 'deep');
  oval(144, 74, 21, 5, 'clay');
  oval(144, 73, 16, 4, 'flame');
  for (let j = 0; j < 15; j++) row(129 + rnd(29), 71 + rnd(5), 2, 'gold');
  for (const x of [134, 151]) line(x - 8, 77, x + 6, 70, 'ink', 3);
  for (let j = 0; j < 6; j++) {
    const x = 132 + rnd(20);
    polygon(
      [
        [x, 73],
        [x + rnd(5), 60 + rnd(9)],
        [x + 5, 74],
      ],
      j % 2 ? 'gold' : 'paper'
    );
  }
  line(124, 75, 145, 45, 'night', 2);
  line(145, 45, 162, 76, 'night', 2);
  line(144, 48, 144, 54, 'chalk');
  line(136, 59, 144, 53, 'earth');
  line(144, 53, 152, 59, 'sand');
  oval(144, 62, 9, 5, 'night');
  r(134, 58, 21, 3, 'ink');
  row(134, 58, 21, 'peach');
  row(138, 66, 12, 'gold');
  r(150, 60, 2, 4, 'warm');
  r(135, 61, 1, 3, 'clay');
  for (let i = 0; i < 15; i++) dot(154 + rnd(9), 53 + rnd(18), i % 3 ? 'saffron' : 'sand');
  for (let j = 0; j < 14; j++) plant(174 + rnd(68), 79 + rnd(14), 7, 'night', 'burnt');
  textile(197, 71, 52, 19, 'bank', 'plum', 'sand');
}

function fir(g, x, y, n, main, edge) {
  const { polygon, r, line, row } = g;
  r(x - 1, y - n + 1, 3, n, 'steep');
  for (let j = 0; j < 4; j++) {
    const top = y - n + j * Math.floor(n * 0.15),
      width = Math.round(((j + 2) * n) / 22),
      end = top + Math.round(n * 0.36);
    polygon(
      [
        [x, top],
        [x + width, end],
        [x - width, end],
      ],
      main
    );
    line(x, top, x - width, end - 1, edge, 2);
    row(x - width, end - 1, width, edge);
    row(x - width, end - 2, width * 0.68, 'frost');
  }
}
export function mountain(g) {
  const { record, r, row, dot, polygon, line, sky, ridge, arch, lamp, oval, strata, rnd, tether } =
    g;
  sky(49);
  oval(87, 15, 9, 9, 'cloud');
  oval(87, 15, 6, 6, 'paper');
  ridge(
    54,
    [
      [0, 31],
      [32, 22],
      [58, 35],
      [85, 23],
      [122, 34],
      [139, 15],
      [160, 31],
      [190, 27],
      [240, 30],
    ],
    'far',
    'low'
  );
  for (const [x, y, w, h] of [
    [121, 21, 55, 35],
    [39, 4, 60, 53],
    [96, 11, 52, 45],
    [142, 17, 39, 37],
  ]) {
    record('Snow line', x - w, y, 2 * w, h);
    const z = y + h;
    polygon(
      [
        [x - w, z],
        [x - 16, y + 15],
        [x - 12, y + 14],
        [x, y],
        [x + 14, y + 12],
        [x + w, z],
      ],
      'rock'
    );
    polygon(
      [
        [x - w, z],
        [x - 16, y + 15],
        [x - 12, y + 14],
        [x, y],
        [x - 6, y + 15],
        [x - 4, y + 13],
        [x - 19, z],
      ],
      'leaf'
    );
    polygon(
      [
        [x - 21, y + 21],
        [x, y],
        [x + 14, y + 12],
        [x + 25, y + 23],
        [x + 12, y + 15],
        [x + 16, y + 23],
        [x + 2, y + 10],
        [x - 3, y + 15],
        [x - 6, y + 11],
        [x - 8, y + 19],
        [x - 10, y + 16],
      ],
      'frost'
    );
    polygon(
      [
        [x - 21, y + 20],
        [x, y],
        [x - 5, y + 12],
        [x - 7, y + 9],
        [x - 12, y + 18],
      ],
      'cloud'
    );
    line(x, y + 2, x + 28, y + 32, 'pear');
  }
  ridge(
    65,
    [
      [0, 34],
      [22, 41],
      [58, 43],
      [88, 55],
      [111, 46],
      [144, 44],
      [180, 39],
      [213, 29],
      [240, 37],
    ],
    'steep'
  );
  for (let i = 0; i < 29; i++) fir(g, rnd(240), 58 + rnd(10), 11 + rnd(13), 'pine', 'leaf');
  r(0, 61, 240, 28, 'pear');
  strata(1, 61, 239, 26, 'frost', 'leaf', 84);
  polygon(
    [
      [0, 54],
      [46, 63],
      [85, 67],
      [122, 64],
      [178, 57],
      [240, 67],
      [240, 88],
      [0, 88],
    ],
    'frost'
  );
  polygon(
    [
      [166, 56],
      [178, 57],
      [130, 70],
      [152, 77],
      [189, 88],
      [95, 88],
      [105, 78],
      [90, 73],
    ],
    'pear'
  );
  record('Lodge and woodpile', 136, 7, 100, 61);
  r(148, 30, 77, 34, 'plum');
  r(180, 26, 48, 37, 'deep');
  for (let j = 0; j < 7; j++) {
    r(146, 34 + j * 4, 37, 3, 'earth');
    row(146, 34 + j * 4, 37, 'clay');
    r(183, 34 + j * 4, 46, 3, 'burnt');
    row(183, 34 + j * 4, 46, 'earth');
  }
  r(207, 6, 10, 17, 'rock');
  r(207, 6, 4, 17, 'plum');
  r(205, 4, 14, 3, 'steep');
  row(206, 4, 13, 'frost');
  polygon(
    [
      [133, 38],
      [163, 9],
      [211, 9],
      [239, 38],
    ],
    'steep'
  );
  polygon(
    [
      [139, 34],
      [163, 11],
      [187, 34],
    ],
    'earth'
  );
  polygon(
    [
      [162, 10],
      [211, 10],
      [237, 34],
      [186, 34],
    ],
    'leaf'
  );
  polygon(
    [
      [162, 9],
      [210, 9],
      [234, 29],
      [221, 27],
      [215, 32],
      [207, 28],
      [197, 32],
      [180, 29],
    ],
    'frost'
  );
  line(136, 34, 163, 9, 'frost', 4);
  line(163, 8, 190, 34, 'pear', 3);
  line(162, 8, 189, 33, 'frost', 2);
  row(187, 33, 51, 'pear');
  row(190, 34, 48, 'frost');
  for (let x = 190; x < 236; x += 5) r(x, 35, 1, rnd(5), 'frost');
  arch(164, 33, 9, 30, 'night');
  arch(164, 35, 7, 27, 'warm');
  arch(164, 37, 6, 24, 'gold');
  r(164, 42, 6, 19, 'clay');
  r(167, 42, 1, 19, 'earth');
  dot(165, 52, 'chalk');
  r(151, 62, 25, 3, 'burnt');
  row(152, 62, 24, 'sand');
  r(147, 66, 30, 3, 'earth');
  row(147, 66, 30, 'chalk');
  for (const x of [193, 210]) {
    r(x, 39, 12, 15, 'deep');
    r(x + 1, 40, 10, 12, 'flame');
    r(x + 2, 41, 8, 9, 'gold');
    r(x + 5, 40, 1, 12, 'earth');
    row(x, 46, 12, 'earth');
    row(x - 1, 54, 14, 'frost');
  }
  lamp(181, 34, 7);
  for (const [x, y] of [
    [32, 67],
    [130, 63],
    [237, 72],
    [6, 76],
  ])
    fir(g, x, y, x === 6 || x === 237 ? 65 : 37, 'forest', 'pear');
  for (let i = 0; i < 15; i++) {
    const x = 186 + (i % 6) * 6 + (i > 11 ? 2 : 0),
      y = 66 - Math.floor(i / 6) * 5;
    oval(x, y, 3, 3, 'deep');
    oval(x, y, 2, 2, 'peach');
    dot(x, y, 'burnt');
    if (i > 10) row(x - 2, y - 3, 5, 'frost');
  }
  record('Pass ropes', 0, 39, 128, 46);
  for (const [x, y] of [
    [8, 83],
    [55, 77],
    [88, 71],
    [112, 65],
  ]) {
    const h = x < 50 ? 36 : x < 80 ? 29 : 20;
    r(x - 1, y - h, 5, h, 'steep');
    r(x, y - h, 2, h, 'earth');
    r(x - 2, y - h - 2, 8, 4, 'frost');
    r(x - 1, y - h + 5, 6, 4, 'red');
    row(x - 1, y - h + 6, 6, 'sand');
    row(x - 5, y, 12, 'pear');
  }
  for (let j = 0; j < 2; j++) {
    const d = j * 10;
    tether(9, 54 + d, 56, 55 + d, 5, 'plum');
    tether(56, 55 + d, 89, 58 + d, 3, 'plum');
    tether(89, 58 + d, 114, 52 + d, 3, 'plum');
  }
  polygon(
    [
      [56, 49],
      [77, 43],
      [86, 45],
      [82, 49],
      [87, 52],
      [74, 50],
      [56, 52],
    ],
    'red'
  );
  line(58, 49, 76, 44, 'pink');
  for (let i = 0; i < 89; i++) row(rnd(240), rnd(82), 1 + rnd(2), 'frost');
}
