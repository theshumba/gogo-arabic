// The six real stations share a horizon and a single native 16px grid.
// Only the near water and the rod are redrawn as the line moves.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
import { draw as clothed } from '../../character/tailor.js';
import { wildSprites, spriteSize } from '../trailArt.js';

export const frame = [288, 152];
const location = ['oasis', 'market', 'coast', 'oasis', 'mountain', 'library'];
const dyes = [
  // top of sky, middle, horizon, clouds, distant shore, channel light to deep
  [
    '#6f9cb5',
    '#dfaaa0',
    '#ffe6a2',
    '#ffcd92',
    '#587573',
    '#71c7ac',
    '#2a9b99',
    '#196d80',
    '#174469',
    '#1f3759',
  ],
  [
    '#65468a',
    '#d06467',
    '#ffb254',
    '#ffdb79',
    '#733f61',
    '#cf8368',
    '#96627a',
    '#613c66',
    '#3d345d',
    '#292648',
  ],
  [
    '#3f92c2',
    '#78cfda',
    '#fcd7ab',
    '#fff1c0',
    '#577b91',
    '#56d8cb',
    '#279fae',
    '#14768c',
    '#18596e',
    '#203f5b',
  ],
  [
    '#4189b5',
    '#88c9d6',
    '#d3e8cc',
    '#edf7d1',
    '#50758a',
    '#4baab3',
    '#2587a3',
    '#236185',
    '#224c72',
    '#1b385b',
  ],
  [
    '#875d84',
    '#e18776',
    '#ffcc89',
    '#ffe2a8',
    '#634e6a',
    '#78a9b1',
    '#55839c',
    '#496583',
    '#363f68',
    '#2d2b55',
  ],
  [
    '#181940',
    '#503a75',
    '#a35f84',
    '#dc867f',
    '#41315c',
    '#7678a1',
    '#415f89',
    '#324773',
    '#292e58',
    '#201e41',
  ],
];
function brush(ctx, view, take) {
  const at = view.site,
    g = chisels(
      studio(
        (x, y, w, h, ink) => {
          if (!ink) throw Error('Missing ink on the pier');
          ctx.fillStyle = ink;
          ctx.fillRect(x, y, w, h);
        },
        location[at],
        take,
        frame
      )
    );
  const [sky, mid, low, cloud, far, glow, shallows, last, below, deepest] = dyes[at];
  const rain = view.weather === 'matar';
  Object.assign(g.p, { sky, mid, low, cloud, far, glow, shallows, last, below, deepest });
  if (rain)
    Object.assign(
      g.p,
      at === 5
        ? { mid: '#413766', low: '#6c6684', cloud: '#716996' }
        : {
            sky: '#526081',
            mid: '#817e97',
            low: '#b9bdc3',
            cloud: '#91869f',
            glow: '#669aa7',
            shallows: '#427b90',
          }
    );
  return g;
}
const coastY = (tide) => ({ Low: 61, Rising: 57, High: 52, Falling: 56 })[tide] ?? 57;
const daylight = [79, 186, 197, 88, 133, 219];

function skybox(g, v) {
  const { r, oval, row, polygon, rnd, dot } = g;
  const site = v.site,
    x = daylight[site],
    night = site === 5;
  r(0, 0, 288, 16, 'sky');
  r(0, 16, 288, 12, 'mid');
  r(0, 28, 288, 40, 'low');
  for (let i = 0; i < 145; i++) {
    const y = i % 2 ? 15 : 27;
    row(rnd(288), y - rnd(4), rnd(11) + 1, i % 2 ? 'mid' : 'low');
  }
  if (night) {
    for (let i = 0; i < 78; i++) {
      const a = rnd(288),
        y = rnd(26);
      dot(a, y, i % 4 ? 'sand' : 'white');
      if (i % 10 === 0) {
        row(a - 1, y, 3, 'gold');
        r(a, y - 1, 1, 3, 'white');
      }
    }
  }
  if (v.weather !== 'matar') {
    const y = night ? 14 : site === 1 ? 31 : site === 0 ? 28 : 16;
    const rad = night ? 9 : site === 1 ? 19 : site === 0 ? 15 : 11;
    oval(x, y, rad, rad, 'cloud');
    oval(x, y, rad - 2, rad - 2, 'paper');
    if (night) oval(x + 4, y - 3, rad - 2, rad - 2, 'sky');
  }
  for (let i = 0; i < (v.weather === 'matar' ? 22 : v.weather === 'sahab' ? 16 : 6); i++) {
    const a = rnd(288),
      y = 6 + rnd(24);
    if (Math.abs(a - x) < 25 && v.weather !== 'matar') continue;
    for (let k = 0; k < 4; k++) oval(a + 7 * k, y, 7 + rnd(8), 2 + rnd(4), 'cloud');
    row(a - 18, y + 1, 65, 'cloud');
    row(a - 10, y + 3, 40, 'low');
    row(a + 6, y + 5, 33, 'cloud');
  }
  const hill = site === 4 ? 26 : site === 3 ? 3 : 11;
  const p = [
    [0, 59],
    [0, 40],
  ];
  for (let a = 0; a < 303; a += 18)
    p.push([a, 43 - rnd(hill) - Math.round(7 * Math.cos((site + a) / 26))]);
  polygon([...p, [288, 62]], 'far');
  for (let i = 2; i < p.length - 1; i++) {
    const [a, y] = p[i];
    if (p[i + 1][1] < y) continue;
    polygon([[a, y], [a + 6, y + 8], [a + 5, y + 5], p[i + 1]], site === 4 ? 'chalk' : 'rock');
  }
  for (let i = 0; i < 23; i++) {
    const a = rnd(288),
      y = 39 + rnd(7);
    r(a, y, 4 + rnd(7), 13, 'far');
    row(a, y - 1, 5, 'cloud');
    if (night) row(a + 2, y + 3, 2, 'gold');
  }
}
function building(g, x, base, w, h, roof, night = false) {
  const { r, row, oval, record, dot } = g,
    y = base - h;
  const light = night ? 'peach' : 'sand';
  r(x, y, w, h, 'steep');
  r(x + 1, y, w - 6, h, night ? 'earth' : 'clay');
  r(x + 1, y + 2, w - 8, h - 2, night ? 'burnt' : 'peach');
  r(x - 2, y - 3, w + 4, 4, 'earth');
  row(x - 2, y - 3, w + 4, 'chalk');
  row(x - 1, y - 2, w + 1, light);
  for (let i = x; i < x + w - 4; i += 5) {
    r(i, y - 5, 3, 3, 'burnt');
    row(i, y - 5, 3, light);
  }
  if (roof) {
    const a = x + Math.floor(w / 2),
      rad = Math.floor(w / 2) - 3;
    oval(a, y - 6, rad, rad, 'bank');
    oval(a - 1, y - 7, rad - 1, rad - 1, night ? 'lake' : 'pool');
    oval(a - 3, y - 8, Math.max(1, rad - 4), Math.max(1, rad - 4), night ? 'pool' : 'blue');
    r(a, y - rad - 10, 1, 6, 'earth');
    r(a - 1, y - rad - 11, 3, 3, 'gold');
    dot(a - 1, y - rad - 11, 'paper');
    r(x, y - 5, w, 4, 'earth');
    row(x, y - 5, w, 'gold');
    row(x, y - 3, w, 'sand');
  }
  for (let a = x + 5; a < x + w - 5; a += 8) {
    const z = y + 6;
    oval(a, z, 2, 2, 'deep');
    r(a - 2, z, 5, h - 5, 'deep');
    r(a - 1, z - 1, 3, h - 6, night ? 'gold' : 'bank');
    row(a - 2, z + 2, 5, 'burnt');
    r(a, z, 1, h - 5, 'earth');
    dot(a - 1, z, 'white');
  }
  row(x, base - 2, w, 'earth');
  record(roof ? 'Reading room with a blue roof' : 'Far bank', x, y, w, h);
}
function sail(g, x, y, s = 1) {
  const { r, polygon, row, line, record } = g;
  line(x - 22 * s, y - 7, x + 18 * s, y - 4, 'deep', 2);
  polygon(
    [
      [x - 22 * s, y - 8],
      [x + 19 * s, y - 5],
      [x + 12 * s, y + 1],
      [x - 13 * s, y + 1],
    ],
    'earth'
  );
  line(x - 20 * s, y - 7, x + 18 * s, y - 5, 'sand');
  row(x - 13 * s, y - 1, 28 * s, 'ink');
  r(x - 2, y - 34 * s, 2, 30 * s, 'deep');
  line(x - 1, y - 32 * s, x + 18 * s, y - 7, 'earth');
  polygon(
    [
      [x - 3, y - 31 * s],
      [x - 18 * s, y - 10 * s],
      [x - 3, y - 9 * s],
    ],
    'chalk'
  );
  polygon(
    [
      [x, y - 28 * s],
      [x + 14 * s, y - 9 * s],
      [x, y - 8 * s],
    ],
    'paper'
  );
  line(x - 6, y - 23 * s, x - 6, y - 11 * s, 'peach');
  r(x, y - 34 * s, 7, 3, 'red');
  row(x + 2, y - 34 * s, 7, 'pink');
  row(x - 14 * s, y + 1, 33 * s, 'spray');
  for (let j = 0; j < 5; j++) row(x - 10 + j, y + 3 + j * 2, 21 - 2 * j, j % 2 ? 'last' : 'below');
  record('Sail at the edge of the bay', x - 23 * s, y - 35 * s, 46 * s, 36 * s);
}
function stone(g, x, y, w, h) {
  const { r, row, rnd } = g;
  r(x, y, w, h, 'deep');
  for (let a = 0; a < h; a += 5) {
    for (let u = 0; u < w - 2; ) {
      const j = Math.min(w - u - 1, 5 + rnd(12));
      r(x + u, y + a, j, 4, a <= 5 ? 'earth' : 'steep');
      row(x + u, y + a, j, a === 0 ? 'sand' : 'clay');
      if (rnd(3) > 0) row(x + u + 1, y + a + 1, j - 2, 'burnt');
      u += j + 1;
    }
  }
}
function falls(g, x, y, w, h) {
  const { r, row, rnd, oval, record } = g;
  r(x - 4, y, w + 8, h + 3, 'bank');
  r(x, y, w, h, 'pool');
  for (let a = 0; a < w; a += 3) {
    const z = h - rnd(9);
    r(x + a, y, 3, z, 'blue');
    r(x + a, y, 1, z - 3, 'spray');
    if (a % 2) r(x + a + 1, y + 5, 1, h - 8, 'aqua');
  }
  row(x - 3, y, w + 6, 'white');
  for (let j = 0; j < 10; j++) {
    const u = x - 4 + rnd(w + 8);
    oval(u, y + h - rnd(4), 6, rnd(3) + 1, 'spray');
    row(u - 4, y + h + 2 + rnd(3), 8, 'aqua');
  }
  record('Cascade', x, y, w, h);
}
function waterfront(g, v, b) {
  const { r, row, oval, record, rnd, line, plant, palm, lamp, tether, awning, dot } = g;
  const n = v.site,
    night = n === 5;
  r(0, 47, 288, 20, 'rock');
  if (n === 0) {
    for (const x of [0, 7, 21, 27, 39, 125, 145, 159, 266, 271, 278]) {
      const y = 36 + rnd(8);
      oval(x, y + 5, 14, 9, 'forest');
      oval(x - 3, y + 2, 10, 8, 'cedar');
      oval(x - 5, y, 8, 5, 'leaf');
      row(x - 6, y - 3, 6, 'pear');
    }
    stone(g, 0, 48, 170, 19);
    stone(g, 168, 44, 120, 21);
    building(g, 171, 45, 28, 21, true);
    building(g, 202, 45, 26, 18, false);
    for (let i = 0; i < 17; i++) plant(rnd(150), 48, 6, 'forest', 'pear', true);
    palm(252, 45, 30, 7, 17, 'earth');
  } else if (n === 1 || night) {
    for (let x = 0; x < 290; x += 27) building(g, x, 52, 27, 10 + rnd(8), false, night);
    for (const x of night ? [32, 89, 252] : [21, 83, 247])
      building(g, x, 49, 33, 21, x !== 252, night);
    stone(g, 0, 48, 288, 17);
    for (let i = 0; i < 9; i++) {
      const x = 12 + i * 34;
      r(x, 42, 2, 10, 'deep');
      tether(x, 42, x + 34, 42, 3, 'deep');
      dot(x, 41, 'gold');
      dot(x + 1, 40, 'white');
    }
    if (n === 1) awning(34, 38, 8, 7, 5, 'lake', 'red', 'chalk');
  } else if (n === 2) {
    stone(g, 0, 45, 86, 20);
    stone(g, 229, 44, 59, 20);
    building(g, 27, 45, 22, 14, false);
    building(g, 50, 45, 26, 18, true);
    r(84, 47, 148, 17, 'peach');
    r(86, 50, 143, 16, 'sand');
    row(89, 48, 141, 'chalk');
    for (const x of [10, 26, 95, 113, 230, 248, 270])
      palm(x, 49, 17 + rnd(14), x % 3 ? 6 : -7, 14, 'earth');
  } else if (n === 3) {
    const x = 210;
    r(0, 46, 288, 20, 'glow');
    for (let i = 0; i < 43; i++) row(rnd(282), 46 + rnd(10), 9, 'spray');
    stone(g, 157, 46, 131, 16);
    for (let j = 0; j < 29; j++) {
      const w = Math.floor(5 + j / 8);
      row(x - w, 17 + j, 2 * w + 1, 'earth');
      row(x - w + 1, 17 + j, w + 1, Math.floor(j / 6) % 2 ? 'red' : 'chalk');
    }
    r(x - 9, 15, 19, 3, 'deep');
    r(x - 5, 7, 11, 8, 'ink');
    r(x - 3, 8, 7, 6, 'gold');
    r(x - 1, 9, 2, 5, 'paper');
    for (let i = 0; i < 5; i++) row(x - i - 3, 3 + i, 7 + i * 2, 'burnt');
    row(x - 7, 6, 15, 'peach');
    r(x - 1, 1, 2, 3, 'gold');
    building(g, 227, 46, 39, 15, false);
    record('Outer light', 199, 1, 21, 45);
  } else {
    stone(g, 0, 31, 87, 32);
    stone(g, 87, 42, 95, 25);
    stone(g, 182, 28, 106, 37);
    for (let i = 0; i < 7; i++) stone(g, 80 - i * 3, 29 + 5 * i, 19 + 5 * i, 5);
    for (const x of [16, 23, 53, 59, 66, 191, 200, 241, 266, 279])
      plant(x, x < 100 ? 31 : 28, 10, 'pine', 'leaf', true);
    for (const x of [110, 164]) {
      r(x, 18, 3, 24, 'earth');
      lamp(x + 6, 18, 2);
      row(x - 1, 17, 11, 'gold');
    }
    tether(111, 20, 166, 20, 11, 'deep');
  }
  const levels = ['glow', 'shallows', 'last', 'below', 'deepest'];
  for (let j = b; j < 152; j++) {
    const frac = (j - b) / (152 - b);
    const k = frac < 0.11 ? 0 : frac < 0.32 ? 1 : frac < 0.54 ? 2 : frac < 0.8 ? 3 : 4;
    row(0, j, 288, levels[k]);
    for (let i = 0; i < 8; i++) {
      const x = rnd(288);
      row(x, j, rnd(13) + 1, levels[Math.max(0, Math.min(4, k + (rnd(3) ? 1 : -1)))]);
    }
    if (v.weather !== 'matar' && frac < 0.88 && rnd(3)) {
      const w = 2 + rnd(8 + Math.floor(9 * frac));
      row(daylight[n] - w + rnd(14) - 7, j, w * 2, night ? 'glow' : n === 1 ? 'peach' : 'glow');
      if (j % 2)
        row(
          daylight[n] - w + 2 + rnd(w),
          j,
          rnd(w) + 1,
          night ? 'cloud' : n === 1 ? 'gold' : 'chalk'
        );
    }
  }
  for (let j = 0; j < 128; j++) row(rnd(288), b + rnd(6), rnd(6) + 1, j % 2 ? 'spray' : 'blue');
  const reflections =
    n === 5 ? [39, 104, 222, 264] : n === 1 ? [32, 103, 264] : n === 3 ? [210] : [];
  for (const u of reflections) {
    for (let j = 0; j < 16; j++) {
      row(u - 7 + rnd(10), b + 1 + j * 2, 1 + rnd(10), j % 3 ? 'peach' : 'gold');
      if (!(j % 3)) dot(u + 3, b + j * 2, 'paper');
    }
  }
  if (n === 0) {
    falls(g, 235, 44, 13, b - 40);
    const x = 180,
      y = 46;
    oval(x, y, 14, 14, 'deep');
    oval(x, y, 12, 12, 'bank');
    for (let a = 0; a < 12; a++) {
      const v = (a * Math.PI) / 6;
      const u = x + Math.cos(v) * 13,
        h = y + Math.sin(v) * 13;
      line(x, y, u, h, 'burnt', 2);
      dot(u, h, 'sand');
    }
    oval(x, y, 3, 3, 'clay');
    oval(x, y, 2, 2, 'sand');
    for (let i = 0; i < 7; i++) row(x - 13 + rnd(20), 60 + rnd(4), 7, 'spray');
    record('Mill wheel', 166, 32, 29, 29);
  } else if (n === 1) {
    sail(g, 149, b + 5);
  } else if (n === 2) {
    sail(g, 167, b + 3, 0.8);
  } else if (n === 3) {
    sail(g, 49, b + 6);
    sail(g, 117, b + 2, 0.65);
    for (const [x, y, c] of [
      [21, 71, 'gold'],
      [251, 88, 'blue'],
      [276, 62, 'gold'],
    ]) {
      oval(x, y + 1, 9, 2, 'glow');
      oval(x, y, 5, 5, 'deep');
      r(x - 2, y - 9, 5, 8, 'night');
      r(x - 1, y - 8, 3, 8, c);
      oval(x - 1, y - 2, 4, 3, c);
      row(x - 3, y - 4, 4, 'white');
      row(x - 6, y + 2, 13, 'spray');
      record('Buoy', x - 5, y - 9, 11, 13);
    }
  } else if (n === 4) {
    for (const [x, w] of [
      [33, 14],
      [212, 20],
      [245, 9],
    ])
      falls(g, x, x > 110 ? 28 : 31, w, b - (x > 110 ? 25 : 28));
  } else if (night) {
    // A sheltered ferry. The reflection follows it at each tide.
    oval(77, b + 6, 41, 3, 'below');
    for (let i = 0; i < 7; i++) row(36 + i, b - 1 + i, 82 - i * 2, i === 1 ? 'clay' : 'deep');
    r(47, b - 14, 58, 13, 'plum');
    r(54, b - 16, 41, 15, 'ink');
    for (let j = 0; j < 5; j++) {
      r(56 + 8 * j, b - 14, 6, 10, 'peach');
      r(57 + 8 * j, b - 13, 2, 8, 'gold');
    }
    row(44, b - 18, 66, 'ink');
    r(46, b - 17, 62, 3, 'cedar');
    row(46, b - 18, 62, 'aqua');
    lamp(43, b - 17, 2);
    lamp(109, b - 17, 2);
    row(34, b + 5, 84, 'blue');
    record('Night ferry', 35, b - 18, 85, 25);
  }
}
function timber(g, x, y, h) {
  const { r, row, oval } = g;
  r(x - 3, y - h, 7, h + 2, 'night');
  r(x - 2, y - h, 5, h, 'earth');
  r(x - 2, y - h, 1, h - 2, 'clay');
  row(x - 3, y - 3, 7, 'sand');
  row(x - 3, y - 5, 7, 'peach');
  oval(x, y - h, 3, 2, 'deep');
  oval(x, y - h, 2, 1, 'peach');
}
function bank(g, v, b) {
  const { r, row, plant, palm, oval, rnd, polygon, tether, lamp, record } = g;
  const n = v.site;
  for (const side of [-1, 1]) {
    const x = side === -1 ? 0 : 287;
    for (let i = 0; i < 16; i++) {
      const a = x - side * rnd(62),
        y = 127 + rnd(29);
      if (n === 2) {
        oval(a, y, 15, 7, 'burnt');
        oval(a, y - 3, 13, 6, 'sand');
        row(a - 4, y - 6, 7, 'chalk');
      } else {
        oval(a, y, 15, 7, 'ink');
        oval(a - 2, y - 2, 14, 7, n === 4 ? 'steep' : 'forest');
        row(a - 9, y - 7, 15, n === 4 ? 'rock' : 'cedar');
      }
    }
    for (let j = 0; j < (n === 0 ? 26 : n === 3 ? 3 : 10); j++) {
      const a = x - side * rnd(65),
        y = 130 + rnd(24);
      plant(a, y, 6 + rnd(12), 'cedar', n === 5 ? 'blue' : 'pear', j % 3 === 0);
    }
  }
  if (n === 2) {
    palm(14, 140, 73, 14, 26, 'earth', 'forest', 'pine', 'leaf');
    palm(265, 147, 59, -9, 28, 'earth', 'forest', 'cedar', 'leaf');
  } else if (n === 4) {
    for (let i = 0; i < 6; i++) {
      stone(g, 0, 103 + i * 9, 25 + i * 8, 10);
      stone(g, 265 - i * 7, 96 + i * 10, 35 + i * 7, 10);
    }
  }
  if (n === 1 || n === 5) {
    for (const x of [20, 267]) {
      r(x - 2, 56, 5, 96, 'night');
      r(x - 1, 56, 2, 96, 'earth');
      row(x - 8, 55, 18, 'gold');
      const u = x < 144 ? x + 12 : x - 12;
      r(Math.min(u, x) - 2, 62, 16, 3, 'burnt');
      lamp(u, 63, 5);
      timber(g, x, 142, 29);
      tether(x, 117, x < 100 ? 72 : 216, 134, 12, 'burnt');
      tether(x, 116, x < 100 ? 72 : 216, 133, 12, 'peach');
      record('Pier light', Math.min(u, x) - 4, 55, 22, 88);
    }
  }
  // Deep water laps against the pilings at high tide.
  const high = b < 55;
  for (const x of [77, 120, 169, 211]) {
    oval(x, high ? 131 : 138, 15, 3, 'ink');
    for (let k = 0; k < 4; k++) row(x - 11 + rnd(12), 132 + k * 3, 4 + rnd(8), 'pool');
  }
  polygon(
    [
      [111, 116],
      [175, 116],
      [184, 152],
      [102, 152],
    ],
    'night'
  );
  for (let j = 0; j < 6; j++) {
    const y = 118 + j * 6,
      u = 110 - j,
      w = 68 + 2 * j;
    r(u, y, w, 5, 'earth');
    r(u + 1, y, w - 4, 3, n === 5 ? 'burnt' : 'clay');
    row(u, y, w - 1, n === 5 ? 'peach' : 'sand');
    for (let i = 0; i < 6; i++) row(u + 4 + rnd(w - 14), y + 1 + rnd(3), rnd(5) + 1, 'burnt');
    for (const x of [u + 4, u + w - 6]) {
      r(x, y + 2, 2, 2, 'deep');
      row(x, y + 2, 1, 'sand');
    }
  }
  for (const x of [111, 176]) timber(g, x, 126, 15);
  for (const x of [107, 181]) timber(g, x, 150, 17);
  for (const x of [74, 213]) timber(g, x, 158, 27);
  for (const x of [114, 118, 122, 126]) {
    r(x, 140, 3, 9, 'burnt');
    row(x, 141, 4, 'peach');
  }
  oval(122, 140, 8, 4, 'earth');
  oval(122, 139, 8, 4, 'gold');
  oval(122, 138, 6, 3, 'deep');
  for (let i = 0; i < 8; i++)
    row(118 + rnd(7), 137 + rnd(3), 2, ['chalk', 'pear', 'gold', 'sand'][v.bait ?? 0]);
  if (n === 0 || n === 4) {
    for (let i = 0; i < 4 + (v.reeds || 0); i++) {
      const x = [12, 258, 36, 242, 60, 219, 81, 194][i],
        y = 112 + ((i * 17) % 18);
      oval(x, y, 8, 2, 'last');
      row(x - 4, y, 10, 'glow');
      plant(x, y, 10 + rnd(11), 'forest', 'pear');
      if (i >= 4) record('Restored reeds', x - 6, y - 18, 12, 20);
    }
  }
  record('Wooden landing', 104, 116, 79, 36);
  record('Bait basket', 113, 135, 18, 14);
}
export function shore(ctx, art, v, take) {
  const g = brush(ctx, v, take),
    b = coastY(v.tide);
  skybox(g, v);
  waterfront(g, v, b);
  bank(g, v, b);
  const { oval, record } = g;
  const friend = v.friend ?? 'duck';
  const pet = wildSprites[friend],
    width = spriteSize(friend);
  if (art?.[pet]) {
    oval(162, 135, 11, 2, 'deep');
    ctx.drawImage(art[pet], 0, 0, width, 32, 162 - width / 2, 105, width, 32);
    record('Companion', 162 - width / 2, 105, width, 32);
  }
  oval(141, 131, 8, 2, 'deep');
  if (v.fit) clothed(ctx, v.fit, 133, 107, 'up', 0, 'idle', 0);
  else if (art?.people) ctx.drawImage(art.people, 192, (v.row || 0) * 24, 16, 24, 133, 107, 16, 24);
  record('Angler', 133, 107, 16, 24);
}

export const targetX = (value) => Math.round(25 + value * 2.38);
export const depth = (bed) => [69, 80, 91, 101][bed];
export function ripple(ctx, art, v, t = 0, active = null, take) {
  const g = brush(ctx, v, take);
  const { r, row, line, dot, oval, record } = g;
  const b = coastY(v.tide),
    wet = v.weather === 'matar',
    wind = v.weather === 'rih';
  for (let i = 0; i < 65; i++) {
    const x = 6 + ((i * 17 + Math.floor(t / (wind ? 55 : 175))) % 276);
    const y = b + 8 + ((i * 19) % (113 - b));
    const k = Math.round(Math.sin(t / 400 + i) * 1.7);
    row(x, y, 3 + k, i % 5 ? 'glow' : 'aqua');
  }
  if (wet || wind) {
    for (let i = 0; i < (wet ? 72 : 23); i++) {
      const x = (i * 79 + Math.floor(t / (wet ? 15 : 7))) % 288,
        y = (i * 41 + Math.floor(t / (wet ? 7 : 65))) % 141;
      if (wet) line(x, y, x - 1, y + 3, 'spray');
      else if (y > 65 && y < 109) row(x, y, 8, 'spray');
    }
  }
  const target = active?.fish ?? v.centre,
    drop = active?.float ?? v.centre;
  const fishX = targetX(target),
    floatX = targetX(drop);
  const lane = depth(v.bed),
    y = active?.y ?? lane;
  const y2 = active?.fishY ?? y + 7;
  const angle = t / 460;
  if (art?.['spring-fish']) {
    const fish = art['spring-fish'];
    for (const [x, z] of [
      [82, 87],
      [223, 78],
      [194, 108],
    ]) {
      if (Math.abs(fishX - x) < 30) continue;
      ctx.drawImage(
        fish,
        0,
        0,
        16,
        16,
        x - 8 + Math.round(Math.sin(t / 1390 + z) * 12),
        z - 8 + Math.round(Math.cos(angle / 2 + x) * 2),
        16,
        16
      );
    }
    ctx.drawImage(fish, 0, 0, 16, 16, fishX - 8, Math.round(y2 - 8), 16, 16);
  }
  if (active?.aim) {
    const w = Math.max(9, Math.round(v.tolerance * 2.38));
    for (let i = 0; i < 48; i++) {
      if (i % 3 === 0) continue;
      const a = (Math.PI * i) / 24,
        u = fishX + Math.cos(a) * w,
        z = y + Math.sin(a) * 8;
      row(u, z + 1, 3, 'bank');
      row(u, z, 3, 'gold');
    }
    const x = targetX(active.aimAt);
    for (let s = -1; s <= 1; s += 2) {
      line(x, y + 10, x + s * 3, y + 13, 'paper');
    }
    row(x - 2, y + 14, 5, 'night');
  }
  const tilt = Math.min(1, Math.max(-1, (floatX - 140) / 53)),
    bend = active?.bend ?? 0;
  const grip = tilt >= 0 ? 147 : 135;
  const endX = grip + Math.round(tilt * 25),
    endY = Math.round(85 + bend * 10);
  let a = grip,
    z = 122;
  for (let i = 1; i <= 12; i++) {
    const q = i / 12,
      x = grip + (endX - grip) * q,
      y = 122 + (endY - 122) * q - Math.round(bend * 8 * Math.sin(q * Math.PI));
    line(a, z, x, y, 'ink', 2);
    line(a, z, x, y, i % 4 === 0 ? 'chalk' : ['sand', 'peach', 'clay', 'lime'][v.pole ?? 0]);
    a = x;
    z = y;
  }
  for (let i = 1; i <= 25; i++) {
    const f = i / 25,
      x = endX + (floatX - endX) * f,
      u = endY + (y - endY) * f + Math.sin(f * Math.PI) * (active?.sag ?? 5);
    line(a, z, x, u, 'paper');
    a = x;
    z = u;
  }
  const bob = Math.round(Math.sin(angle)),
    vY = Math.round(y + bob);
  if (!active?.flight) {
    row(floatX - 5, vY + 1, 11, 'spray');
    row(floatX - 3, vY + 2, 6, 'bank');
    if (active?.surface) {
      for (const k of [-1, 1]) {
        dot(floatX + 7 * k, vY - 3, 'white');
        line(floatX + 4 * k, vY - 3, floatX + 7 * k, vY - 7, 'aqua');
      }
    }
  }
  oval(floatX, vY - 2, 2, 3, 'night');
  r(floatX - 1, vY - 5, 3, 5, 'red');
  row(floatX - 1, vY - 2, 3, 'white');
  dot(floatX, vY - 5, 'gold');
  record('Float', floatX - 2, vY - 5, 5, 7);
  record('Fish', fishX - 8, y2 - 8, 16, 16);
}
