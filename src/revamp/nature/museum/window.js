// Six of the keeper's windows. A runner of light follows the water. All
// positions use native pixels, including the moving reflections and flags.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
export const cabinetSize = [240, 144];
export const lamps = ['Daylight', 'Sunset', 'Moonlight'];
export const hallInks = ['coast', 'palace', 'library'];
export function workshop(ctx, light, take, size = cabinetSize) {
  const plot = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  return chisels(studio(plot, hallInks[light] || hallInks[0], take, size));
}
function village(g, night) {
  const { r, row, rnd, oval } = g;
  for (let i = 0; i < 13; i++) {
    const x = 59 + i * 10,
      y = 35 + rnd(8);
    if (i % 3 === 1) {
      oval(x + 5, y, 4, 5, 'rock');
      oval(x + 4, y - 2, 3, 3, 'far');
      r(x + 5, y - 7, 1, 5, 'rock');
    }
    r(x, y, 12, 46 - y, 'rock');
    r(x + 1, y, 7, 45 - y, 'far');
    row(x, y, 11, 'cloud');
    for (let dx of [2, 5, 8]) r(x + dx, y + 2, 1, 2, night && rnd(4) ? 'gold' : 'steep');
  }
}
function foam(g, frame, n) {
  const { row, dot } = g;
  for (let i = 0; i < 19; i++) {
    const x = 53 + ((i * 83 + Math.floor(frame / 4)) % 129),
      y = 46 + ((i * 7) % n);
    if (i % 4 !== 0)
      row(x, y, 1 + ((i + Math.floor(frame / 3)) % 6), i % 4 === 3 ? 'spray' : 'blue');
    else {
      const z = Math.floor((frame + i * 6) / 4) % 4;
      row(x - z, y, z * 2 + 1, 'aqua');
      dot(x, y, 'white');
      if (z > 1) {
        dot(x, y - 1, 'aqua');
        dot(x, y + 1, 'aqua');
      }
    }
  }
}
function view(g, site, light, frame) {
  const { sky, oval, ridge, water, line, row, r, rnd, dot, plant, polygon, record } = g;
  sky(49, light === 2 ? 86 : 0);
  const sun = light === 2 ? 105 : light === 1 ? 122 : 132,
    y = light === 2 ? 19 : light === 1 ? 33 : 22;
  oval(sun, y, 9, 9, light === 2 ? 'frost' : light ? 'gold' : 'cloud');
  oval(sun, y, 7, 7, 'white');
  if (light === 2) oval(sun + 3, y - 2, 7, 7, 'mid');
  ridge(
    48,
    [
      [0, 38],
      [55, 29],
      [68, 23],
      [89, 30],
      [100, 34],
      [117, 41],
      [146, 29],
      [152, 32],
      [177, 21],
      [239, 40],
    ],
    'far',
    'cloud'
  );
  ridge(
    48,
    [
      [0, 41],
      [62, 32],
      [85, 35],
      [99, 42],
      [131, 40],
      [154, 33],
      [180, 29],
      [239, 43],
    ],
    'rock',
    'far'
  );
  if ([1, 3, 5].includes(site)) village(g, light);
  water(44, 70, light === 2 ? 'bank' : 'lake');
  for (let i = 0; i < 16; i++) {
    const dx = rnd(11) - 6;
    row(sun + dx, 44 + i, 2 + rnd(8), light === 2 ? 'blue' : i % 3 === 1 ? 'sand' : 'chalk');
  }
  foam(g, frame, 18);
  if (site === 0) {
    for (let x of [73, 163]) {
      oval(x, 48, 22, 3, 'bank');
      oval(x, 46, 22, 3, 'forest');
      for (let j = 0; j < 7; j++) plant(x - 15 + j * 5, 46, 9, 'cedar', 'leaf', true);
    }
    for (let j = 0; j < 10; j++) {
      const x = 75 + rnd(90),
        b = 51 + rnd(12);
      oval(x, b + 1, 6, 2, 'bank');
      oval(x, b, 5, 2, 'leaf');
      row(x - 3, b - 1, 6, 'pear');
      row(x, b, 5, 'lake');
      if (j % 2) {
        oval(x - 1, b - 1, 2, 1, 'pink');
        dot(x - 1, b - 2, 'paper');
      }
    }
    for (let x of [65, 73, 162, 174, 178]) {
      const h = 26 + rnd(18);
      line(x, 63, x + 2, h, 'pine', 2);
      r(x + 1, h - 4, 3, 9, 'earth');
      r(x + 1, h - 4, 1, 8, 'peach');
      line(x, 62, x + 8, h + 4, 'leaf', 2);
    }
    record('Reed beds and water lilies', 61, 22, 121, 43);
  } else if (site === 1) {
    for (let i = 0; i < 6; i++) {
      let x = 85 + i * 15;
      r(x, 46, 4, 16, 'deep');
      r(x, 45, 2, 12, 'burnt');
      row(x - 1, 45, 6, 'peach');
      row(x, 60, 6, 'blue');
    }
    r(81, 47, 88, 6, 'deep');
    r(81, 47, 88, 3, 'warm');
    row(81, 47, 88, 'gold');
    for (let i = 0; i < 3; i++) {
      const x = 97 + 22 * i;
      r(x, 35, 17, 12, 'deep');
      r(x + 1, 36, 15, 11, i % 2 ? 'burnt' : 'lake');
      r(x + 5, 37, 7, 10, 'night');
      r(x + 6, 38, 5, 9, i % 2 ? 'flame' : 'blue');
      dot(x + 9, 41, 'paper');
      polygon(
        [
          [x - 2, 35],
          [x + 8, 24],
          [x + 19, 35],
        ],
        'night'
      );
      polygon(
        [
          [x - 1, 34],
          [x + 8, 25],
          [x + 17, 34],
        ],
        i % 2 ? 'gold' : 'peach'
      );
      line(x + 8, 25, x + 16, 34, 'clay', 2);
      line(x - 1, 34, x + 8, 25, 'chalk');
    }
    g.tether(73, 21, 177, 24, 8, 'night', (x, b) => {
      if (x % 8 === 0) {
        r(x, b + 1, 2, 4, x % 16 ? 'red' : 'gold');
        dot(x, b + 1, 'white');
      }
    });
    record('Painted pier', 74, 21, 102, 41);
  } else if (site === 2) {
    polygon(
      [
        [51, 46],
        [77, 46],
        [91, 51],
        [121, 55],
        [174, 48],
        [187, 52],
        [187, 69],
        [52, 69],
      ],
      'aqua'
    );
    polygon(
      [
        [53, 48],
        [77, 49],
        [91, 53],
        [121, 57],
        [180, 50],
        [190, 55],
        [190, 69],
        [52, 69],
      ],
      'chalk'
    );
    polygon(
      [
        [53, 48],
        [76, 50],
        [97, 56],
        [118, 59],
        [178, 52],
        [185, 54],
        [185, 69],
        [52, 69],
      ],
      'sand'
    );
    g.strata(71, 60, 104, 6, 'peach', 'paper', 55);
    for (let [x, h, lean] of [
      [79, 37, 5],
      [163, 29, -7],
    ])
      g.palm(x, 59, h, lean, 16, 'earth');
    for (let x of [88, 149]) plant(x, 62, 9, 'cedar', 'leaf', true);
    record('Palms in the shallows', 62, 10, 120, 54);
  } else if (site === 3) {
    for (let i = 0; i < 4; i++) {
      const x = 78 + 28 * i,
        b = 49 + i * 4 + [0, 1, 2, 1][(i + Math.floor(frame / 5)) % 4];
      oval(x, b + 1, 9, 1, 'blue');
      oval(x, b, 6, 3, 'night');
      oval(x, b - 1, 5, 3, i % 2 ? 'red' : 'gold');
      row(x - 4, b - 3, 7, 'paper');
      r(x - 1, b - 17, 2, 16, 'deep');
      r(x - 2, b - 18, 4, 3, 'earth');
      r(x - 1, b - 19, 2, 3, (Math.floor(frame / 5) + i) % 4 ? 'chalk' : 'white');
      polygon(
        [
          [x, b - 14],
          [x + 10, b - 11],
          [x, b - 8],
        ],
        i % 2 ? 'peach' : 'gold'
      );
      row(x, b - 12, 5, 'white');
    }
    record('Four outer buoys', 69, 29, 104, 36);
  } else if (site === 4) {
    for (let i = 0; i < 7; i++) {
      const b = 41 + i * 4,
        x = 81 + 4 * i;
      r(x, b, 26, 5, 'deep');
      r(x + 1, b, 24, 4, 'earth');
      r(x, b, 26, 2, 'peach');
      row(x, b, 25, 'chalk');
      if (i === 3 || i === 6) plant(x - 4, b + 3, 7, 'leaf', 'pear', true);
    }
    for (let j = 0; j < 8; j++) {
      let x = 135 + 6 * j,
        v = 40 + rnd(21);
      oval(x, v, 9, 5, 'steep');
      oval(x - 1, v - 1, 8, 4, 'rock');
      row(x - 6, v - 4, 8, 'far');
      row(x - 4, v + 4, 9, 'aqua');
    }
    g.tether(72, 29, 109, 53, 5, 'deep');
    for (let x of [76, 92, 108]) {
      let b = 42 + (x - 76) * 0.7;
      r(x - 1, b - 13, 3, 16, 'burnt');
      r(x - 1, b - 14, 1, 15, 'sand');
      row(x - 2, b - 14, 5, 'gold');
    }
    record('Steps cut in stone', 71, 26, 71, 41);
  } else {
    const float = [0, 0, 1, 1, 2, 2, 1, 1][Math.floor(frame / 4) % 8];
    const b = 55 + float;
    oval(120, b + 6, 46, 2, 'bank');
    row(93, b + 7, 65, 'blue');
    polygon(
      [
        [79, b - 9],
        [157, b - 9],
        [149, b + 4],
        [92, b + 4],
      ],
      'night'
    );
    polygon(
      [
        [83, b - 8],
        [154, b - 8],
        [146, b + 1],
        [92, b + 1],
      ],
      'burnt'
    );
    row(82, b - 7, 71, 'gold');
    row(88, b - 4, 62, 'peach');
    r(119, b - 38, 2, 33, 'deep');
    r(119, b - 38, 1, 29, 'gold');
    polygon(
      [
        [117, b - 34],
        [117, b - 12],
        [89, b - 12],
      ],
      'clay'
    );
    polygon(
      [
        [116, b - 34],
        [114, b - 14],
        [90, b - 14],
      ],
      'paper'
    );
    polygon(
      [
        [123, b - 31],
        [123, b - 13],
        [147, b - 13],
      ],
      'peach'
    );
    polygon(
      [
        [124, b - 29],
        [124, b - 14],
        [142, b - 14],
      ],
      'chalk'
    );
    for (let x = 96; x < 144; x += 7) dot(x, b - 3, 'chalk');
    line(120, b - 38, 90, b - 9, 'earth');
    line(120, b - 38, 151, b - 9, 'earth');
    record('The last ferry', 78, b - 38, 80, 46);
  }
}
function archway(g, light) {
  const { r, row, oval, dot, record, lamp } = g;
  for (let j = 0; j < 68; j++) {
    const half = j < 6 ? 0 : j < 38 ? Math.round(69 * Math.sqrt(1 - ((j - 38) / 32) ** 2)) : 69;
    const left = 120 - half,
      right = 120 + half;
    r(0, j, left, 1, 'deep');
    r(right, j, left, 1, 'deep');
    for (let i = 0; i < 2; i++) {
      const x = i ? right : left;
      const ext = (k, t) => row(i ? x : x - k, j, k, t);
      ext(12, 'night');
      ext(10, 'burnt');
      ext(8, 'peach');
      ext(7, 'clay');
      ext(5, 'deep');
      ext(4, 'earth');
      ext(2, 'gold');
      ext(1, 'paper');
      if (j % 4 === 2 && j > 6) {
        dot(i ? x + 6 : x - 7, j, 'paper');
        dot(i ? x + 6 : x - 7, j + 1, 'gold');
      }
    }
  }
  r(0, 0, 240, 4, 'night');
  row(0, 3, 240, 'peach');
  for (let i = 0; i < 2; i++) {
    const x = i ? 204 : 3;
    r(x, 6, 33, 61, 'earth');
    r(x + 2, 7, 29, 58, 'night');
    r(x + 4, 8, 25, 57, light === 2 ? 'deep' : 'plum');
    for (let j = 0; j < 3; j++) {
      const y = 29 + j * 14;
      for (let k = 0; k < 6; k++) {
        const u = x + 6 + k * 4,
          h = 6 + g.rnd(5);
        r(u, y - h, 3, h, ['lake', 'warm', 'burnt', 'cedar', 'plum', 'clay'][(k + j) % 6]);
        row(u, y - h + 2, 3, k % 2 ? 'sand' : 'aqua');
        dot(u + 1, y - 2, 'gold');
      }
      r(x + 2, y, 29, 3, 'earth');
      row(x + 2, y, 29, 'peach');
      row(x + 1, y + 3, 31, 'night');
    }
    for (let n of [0, 30]) {
      r(x + n, 7, 3, 60, 'burnt');
      r(x + n, 7, 1, 60, 'peach');
      row(x + n - 1, 12, 5, 'chalk');
      row(x + n - 1, 13, 5, 'warm');
    }
    oval(x + 16, 13, 4, 4, 'earth');
    oval(x + 16, 13, 3, 3, 'gold');
    oval(x + 16, 13, 2, 2, 'bank');
    dot(x + 16, 13, 'white');
    record('Keeper’s books', x, 6, 33, 61);
    lamp(i ? 182 : 57, 4, 11);
  }
  for (let x of [62, 173]) {
    const start = x < 100 ? 50 : 178;
    for (let k = 0; k < 4; k++) r(start + 3 * k, 59, 1, 7, 'earth');
    r(start, 57, 13, 2, 'burnt');
    row(start, 57, 13, 'chalk');
    r(x, 55, 5, 12, 'clay');
    r(x + 1, 55, 1, 12, 'gold');
    row(x - 1, 54, 7, 'earth');
  }
  row(0, 66, 240, 'ink');
  r(0, 67, 240, 4, 'earth');
  row(1, 67, 238, 'gold');
  row(1, 68, 238, 'peach');
}
export function hallView(g, site, light, frame = 0) {
  view(g, site, light, frame);
  archway(g, light);
}
