function dhow(g, x, y, n) {
  const { record, polygon, r, line, row, oval, tether, dot } = g;
  record('Boat with a lateen sail', x - n, y - Math.round(n * 1.6), n * 2, Math.round(n * 1.7));
  const mast = x - 4,
    top = y - Math.round(n * 1.45),
    aft = x - n + 3,
    bow = x + n - 1,
    heel = y - 6;
  oval(x, y + 3, n, 2, 'lake');
  row(x + 2, y + 4, n * 0.62, 'blue');
  line(mast, top, mast, y, 'deep', 2);
  line(mast, top, mast, y, 'clay');
  tether(aft, heel - 1, mast, top, 3, 'earth');
  tether(mast, top, bow, heel - 3, 5, 'clay');
  const tip = x - Math.floor(n * 0.6);
  polygon(
    [
      [tip, top],
      [x + Math.round(n * 0.42), heel - 3],
      [tip - 2, heel - 6],
      [tip - 4, heel - 13],
      [tip - 3, top + 7],
    ],
    'chalk'
  );
  polygon(
    [
      [tip, top],
      [x + Math.round(n * 0.42), heel - 3],
      [tip + 1, heel - 8],
      [tip - 1, heel - 16],
    ],
    'paper'
  );
  line(tip - 2, top - 3, x + Math.round(n * 0.42), heel - 5, 'burnt', 2);
  line(tip - 2, top - 3, x + Math.round(n * 0.42), heel - 5, 'peach');
  if (n > 22) {
    line(tip - 2, heel - 11, x + 6, heel - 8, 'peach');
    line(tip - 2, heel - 10, x + 7, heel - 7, 'red');
    line(tip - 2, heel - 9, x + 7, heel - 6, 'peach');
    polygon(
      [
        [mast + 3, top + 6],
        [bow - 4, heel - 8],
        [x + 16, heel - 5],
        [x + 11, heel - 16],
      ],
      'sand'
    );
    polygon(
      [
        [mast + 3, top + 6],
        [bow - 4, heel - 8],
        [x + 18, heel - 9],
      ],
      'chalk'
    );
    r(x - 5, heel - 6, 9, 7, 'earth');
    r(x - 9, heel - 5, 6, 5, 'clay');
    row(x - 9, heel - 6, 13, 'paper');
    dot(x - 3, heel - 3, 'gold');
    polygon(
      [
        [mast, top],
        [mast + 10, top + 2],
        [mast, top + 5],
      ],
      'red'
    );
    line(mast - 1, top - 2, mast, top + 4, 'earth');
  }
  polygon(
    [
      [aft - 4, heel - 4],
      [x - 7, heel],
      [x + 10, heel],
      [bow + 2, heel - 7],
      [bow - 6, y - 1],
      [bow - 12, y + 2],
      [aft + 10, y + 2],
    ],
    'night'
  );
  line(aft - 4, heel - 4, x - 8, heel, 'peach', 2);
  line(x - 6, heel, x + 8, heel, 'peach', 2);
  line(x + 8, heel, bow + 2, heel - 7, 'peach', 2);
  row(aft + 10, y - 2, n, 'clay');
  row(aft + 9, y - 3, n + 2, 'sand');
  for (let i = 0; i < 4; i++) row(aft + i * 8, y + 1 + (i % 2), 3, 'spray');
}
export function coast(g) {
  const { r, row, oval, tether, sky, water, ridge, rampart, palm, polygon, record, rnd, plant } = g;
  sky(42);
  oval(136, 17, 10, 10, 'cloud');
  oval(136, 17, 7, 7, 'paper');
  row(118, 20, 33, 'cloud');
  row(113, 20, 3, 'chalk');
  row(139, 21, 26, 'chalk');
  ridge(
    45,
    [
      [0, 19],
      [13, 24],
      [33, 18],
      [45, 20],
      [67, 33],
      [94, 41],
      [140, 41],
      [189, 37],
      [214, 22],
      [240, 26],
    ],
    'far',
    'haze'
  );
  rampart(46, 'rock', 'sand', 'steep');
  r(76, 30, 113, 15, 'haze');
  row(72, 38, 16, 'chalk');
  row(111, 35, 9, 'chalk');
  for (let i = 0; i < 15; i++) row(76 + rnd(110), 29 - rnd(2), 1 + rnd(12), 'haze');
  ridge(
    46,
    [
      [58, 30],
      [85, 33],
      [101, 42],
      [135, 44],
      [155, 42],
      [188, 28],
      [198, 37],
    ],
    'far',
    'haze'
  );
  water(43, 88, 'pool', 135, 13);
  for (let i = 0; i < 140; i++) {
    const x = rnd(240),
      y = 45 + rnd(42);
    if (y > 62 && i % 2 === 0) row(x, y, 3 + rnd(14), 'lake');
    if (i % 4 === 0) row(x, y, 1 + rnd(5), 'spray');
  }
  record('Watch light', 174, 10, 38, 41);
  polygon(
    [
      [174, 46],
      [184, 39],
      [198, 36],
      [212, 42],
      [236, 45],
      [231, 48],
      [174, 48],
    ],
    'steep'
  );
  polygon(
    [
      [185, 41],
      [189, 20],
      [198, 20],
      [201, 42],
    ],
    'earth'
  );
  polygon(
    [
      [185, 41],
      [189, 20],
      [195, 20],
      [195, 40],
    ],
    'chalk'
  );
  r(189, 24, 6, 4, 'red');
  r(188, 33, 7, 3, 'red');
  r(190, 38, 3, 4, 'earth');
  r(191, 28, 2, 3, 'steep');
  r(186, 18, 15, 3, 'night');
  row(185, 18, 16, 'clay');
  r(189, 12, 9, 6, 'gold');
  r(190, 13, 4, 5, 'white');
  r(194, 12, 2, 6, 'earth');
  polygon(
    [
      [186, 12],
      [193, 7],
      [201, 12],
    ],
    'red'
  );
  row(187, 12, 13, 'night');
  r(193, 5, 1, 3, 'night');
  row(181, 48, 22, 'spray');
  dhow(g, 157, 55, 17);
  dhow(g, 90, 66, 38);
  for (let j = 0; j < 24; j++) row(56 + rnd(62), 68 + rnd(6), 2 + rnd(5), j % 3 ? 'bank' : 'peach');
  palm(4, 71, 60, 13, 24, 'forest', 'pine', 'cedar', 'leaf');
  r(0, 72, 91, 16, 'earth');
  r(0, 72, 91, 2, 'chalk');
  for (let i = 0; i < 9; i++) {
    const x = i * 11;
    r(x, 74, 10, 7, 'clay');
    r(x, 82, 10, 6, 'deep');
    row(x, 74, 10, 'peach');
    row(x + 3, 76 + rnd(4), 6, 'burnt');
  }
  record('Landing posts and moorings', 169, 42, 71, 46);
  r(167, 78, 74, 12, 'deep');
  r(165, 76, 76, 5, 'clay');
  row(165, 76, 76, 'sand');
  for (const x of [43, 85, 176, 230]) {
    const y = x > 100 ? 56 : 61;
    r(x - 4, y, 10, 32, 'deep');
    r(x - 4, y, 6, 32, 'burnt');
    r(x - 3, y, 1, 32, 'peach');
    oval(x, y, 5, 2, 'peach');
    row(x - 2, y, 6, 'sand');
    r(x - 5, y + 5, 12, 6, 'earth');
    for (let j = 1; j < 6; j += 2) row(x - 5, y + 4 + j, 10, 'sand');
  }
  tether(43, 69, 85, 69, 7, 'deep');
  tether(176, 64, 230, 64, 9, 'night');
  tether(176, 63, 230, 63, 9, 'sand');
  record('Parcel in the shade', 2, 58, 34, 22);
  r(5, 61, 31, 20, 'deep');
  r(6, 60, 29, 19, 'sand');
  r(6, 70, 29, 9, 'peach');
  r(17, 60, 5, 19, 'red');
  r(5, 66, 31, 4, 'berry');
  row(5, 66, 31, 'red');
  r(16, 65, 7, 5, 'gold');
  row(17, 65, 6, 'paper');
  for (let j = 0; j < 9; j++) plant(189 + rnd(43), 88 + rnd(6), 6, 'forest', 'leaf', j % 3 === 0);
}
function pavilion(g, x, y, h, base, light, dark) {
  const { record, r, row, dot, arch, oval } = g;
  record('Water gate', x - 20, y - 19, 40, h + 20);
  r(x - 16, y, 33, h, base);
  r(x + 7, y, 10, h, dark);
  r(x - 18, y - 2, 37, 3, dark);
  oval(x, y - 4, 12, 9, dark);
  oval(x - 3, y - 5, 9, 8, base);
  oval(x - 5, y - 6, 7, 6, light);
  r(x - 14, y - 6, 30, 5, base);
  r(x - 2, y - 15, 5, 3, base);
  r(x, y - 19, 1, 5, dark);
  dot(x, y - 18, 'gold');
  row(x - 18, y - 2, 32, light);
  for (let i = -11; i <= 13; i += 7) {
    arch(x + i, y + 3, 2, h - 3, dark);
    r(x + i - 1, y + 7, 2, h - 9, 'gold');
    dot(x + i, y + 5, 'paper');
  }
}
export function palace(g) {
  const {
    r,
    row,
    oval,
    line,
    dot,
    sky,
    rampart,
    water,
    rnd,
    palm,
    record,
    lamp,
    polygon,
    strata,
    plant,
  } = g;
  sky(51, 25);
  oval(116, 28, 18, 18, 'low');
  oval(116, 28, 14, 14, 'haze');
  oval(116, 28, 12, 12, 'chalk');
  oval(116, 28, 10, 10, 'paper');
  row(126, 24, 25, 'haze');
  row(132, 23, 12, 'haze');
  row(91, 32, 36, 'haze');
  row(108, 33, 12, 'haze');
  rampart(52, 'rock', 'peach', 'steep', 'gold');
  pavilion(g, 154, 34, 18, 'clay', 'gold', 'earth');
  pavilion(g, 76, 38, 15, 'burnt', 'sand', 'deep');
  palm(52, 51, 30, 2, 15, 'night', 'forest', 'pine', 'cedar');
  palm(181, 53, 26, 5, 16, 'night', 'forest', 'pine', 'cedar');
  r(0, 50, 240, 3, 'deep');
  row(0, 50, 240, 'sand');
  water(53, 76, 'bank', 116, 13);
  for (let j = 0; j < 97; j++) {
    const x = 44 + rnd(150);
    if (Math.abs(x - 116) > 20)
      row(x, 54 + rnd(22), 2 + rnd(9), j % 5 === 0 ? 'sand' : j % 3 ? 'bank' : 'steep');
  }
  for (let j = 0; j < 4; j++) {
    row(110 + j * 4, 60 + j, 3, 'paper');
    row(114 + j, 70 + j, 4, 'gold');
  }
  r(0, 75, 240, 13, 'earth');
  row(0, 75, 240, 'sand');
  row(0, 76, 240, 'peach');
  strata(0, 78, 240, 10, 'burnt', 'clay', 76);
  for (let i = 0; i < 17; i++) line(120 + (i - 8) * 11, 76, 120 + (i - 8) * 16, 87, 'deep');
  row(0, 81, 240, 'deep');
  row(0, 82, 240, 'burnt');
  polygon(
    [
      [105, 76],
      [127, 76],
      [138, 88],
      [94, 88],
    ],
    'clay'
  );
  for (let i = 0; i < 30; i++)
    row(101 + rnd(31), 77 + rnd(11), 1 + rnd(6), i % 3 ? 'peach' : 'sand');
  record('Arched screen above the water', 0, 0, 240, 78);
  for (let y = 0; y < 77; y++) {
    const cut = Math.min(
      82,
      Math.floor(Math.sqrt(Math.max(0, 1 - ((Math.min(y, 45) - 45) / 45) ** 2)) * 81)
    );
    const d = cut + (y > 37 && y < 46 ? Math.floor((y - 37) * 0.45) : 0);
    for (const dir of [-1, 1]) {
      const x = 119 + d * dir;
      if (dir < 0) row(0, y, x, 'night');
      else row(x, y, 240 - x, 'night');
      if (y < 48) {
        row(x - (dir < 0 ? 10 : 0), y, 10, 'deep');
        for (const [n, col] of [
          [0, 'chalk'],
          [1, 'peach'],
          [2, 'burnt'],
          [5, 'clay'],
          [7, 'peach'],
          [8, 'burnt'],
          [12, 'plum'],
          [13, 'earth'],
        ])
          dot(x + n * dir, y, col);
      }
    }
  }
  for (const x of [32, 205]) {
    r(x - 11, 35, 23, 45, 'ink');
    r(x - 7, 39, 14, 40, 'deep');
    r(x - 5, 42, 9, 33, 'earth');
    r(x - 3, 42, 3, 33, 'burnt');
    r(x - 11, 36, 22, 3, 'plum');
    row(x - 10, 37, 20, 'gold');
    r(x - 10, 41, 20, 3, 'burnt');
    row(x - 9, 42, 18, 'sand');
    r(x - 10, 72, 21, 7, 'earth');
    row(x - 11, 72, 23, 'sand');
    row(x - 10, 75, 20, 'clay');
    r(x - 12, 78, 25, 4, 'night');
    row(x - 11, 78, 23, 'peach');
    for (let j = 0; j < 6; j++) {
      const z = 47 + j * 4;
      row(x - 3, z, 3, 'clay');
      dot(x - 2, z + 1, 'gold');
      dot(x - 2, z - 1, 'sand');
    }
    const xx = x < 100 ? 12 : 226;
    g.textile(xx - 8, 16, 16, 25, 'berry', 'red', 'gold');
    r(xx - 1, 43, 2, 10, 'saffron');
    r(xx - 3, 49, 6, 10, 'red');
    row(xx - 2, 51, 5, 'sand');
  }
  lamp(57, 13, 15);
  lamp(181, 13, 15);
  for (let j = 0; j < 2; j++) {
    const x = j ? 214 : -16;
    for (let i = 0; i < 8; i++) plant(x + rnd(46), 77 + rnd(14), 7, 'pine', 'pear', true);
  }
}
