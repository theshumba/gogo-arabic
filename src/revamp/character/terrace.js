// Your family's stitch hangs on the shutters. The six views follow the
// districts on the harbour map. The walker stays at native cast scale.
import { studio } from '../art/folio/paper.js';
import { chisels } from '../art/folio/tools.js';
import { draw } from './tailor.js';
import { cards } from './thread/patterns.js';
import { region } from './quays.js';
export const terraceSize = [128, 88];
const silk = [
  ['bank', 'blue', 'aqua'],
  ['forest', 'leaf', 'lime'],
  ['berry', 'red', 'peach'],
  ['plum', 'rock', 'pink'],
  ['night', 'lake', 'spray'],
  ['pine', 'pool', 'aqua'],
];
function horizon(g, port, t) {
  const {
    r,
    oval,
    sky,
    row,
    dot,
    polygon,
    ridge,
    rampart,
    water,
    line,
    palm,
    awning,
    tether,
    rnd,
  } = g;
  const night = [0, 3, 4].includes(port);
  const sun = [52, 48, 81, 80, 66, 47][port];
  sky(47, night ? 75 : 0);
  oval(sun, 27, 8, 8, night ? 'chalk' : 'sand');
  oval(sun, 27, 7, 7, 'paper');
  if (port === 4 || port === 0) {
    r(sun - 9, 19, 10, 11, 'mid');
    oval(sun - 3, 24, 8, 8, 'mid');
    dot(sun - 4, 22, 'paper');
  }
  ridge(
    50,
    [
      [0, 24],
      [28, 26],
      [41, 34],
      [57, 39],
      [79, 28],
      [94, 37],
      [108, 24],
      [127, 27],
    ],
    'far',
    'haze'
  );
  if (port === 4) {
    ridge(
      48,
      [
        [0, 27],
        [30, 39],
        [46, 22],
        [60, 37],
        [83, 28],
        [92, 42],
        [109, 35],
        [127, 41],
      ],
      'rock',
      'far'
    );
    polygon(
      [
        [40, 29],
        [46, 22],
        [52, 29],
        [45, 26],
      ],
      'spray'
    );
  }
  rampart(49, 'steep', night ? 'haze' : 'sand', 'rock', 'gold');
  if (port === 5 || port === 1) {
    water(44, 60, 'lake', sun, 4);
    if (port === 5) {
      const x = 79 + Math.floor(t / 2);
      line(x, 35, x, 50, 'night');
      polygon(
        [
          [x + 1, 36],
          [x + 1, 47],
          [x + 10, 47],
        ],
        'paper'
      );
      polygon(
        [
          [x - 2, 39],
          [x - 2, 47],
          [x - 7, 47],
        ],
        'peach'
      );
      polygon(
        [
          [x - 9, 48],
          [x + 11, 48],
          [x + 6, 52],
          [x - 6, 52],
        ],
        'deep'
      );
      row(x - 8, 48, 19, 'gold');
      row(x - 7, 52, 11, 'aqua');
    } else {
      r(30, 39, 68, 6, 'sand');
      for (let x of [39, 54, 69, 84]) {
        r(x, 39, 4, 10, 'burnt');
        r(x, 39, 1, 10, 'chalk');
        r(x - 1, 36, 6, 4, 'peach');
        row(x - 1, 36, 6, 'paper');
      }
      row(30, 41, 68, 'pool');
      row(30, 43, 68, 'earth');
    }
  } else if (port === 2) {
    r(22, 40, 86, 19, 'pear');
    for (let x = 25; x < 110; x += 11) {
      r(x, 39, 3, 11, 'earth');
      oval(x + 2, 38, 7, 6, 'forest');
      oval(x, 36, 7, 6, 'leaf');
      oval(x - 1, 34, 6, 4, 'pear');
      for (let i = 0; i < 4; i++) {
        const u = x - 4 + rnd(9),
          v = 33 + rnd(6);
        r(u, v, 2, 2, 'red');
        dot(u, v, 'chalk');
      }
    }
    row(27, 49, 85, 'lime');
    r(28, 51, 80, 5, 'pine');
  } else if (port === 3) {
    r(30, 46, 71, 12, 'rock');
    for (let x of [32, 58, 80]) {
      r(x, 34, 23, 20, 'plum');
      r(x + 4, 35, 14, 18, 'earth');
      r(x + 6, 38, 10, 15, 'night');
      awning(x + 1, 35, 5, 5, 5, 'burnt', x === 58 ? 'pool' : 'red', 'sand');
      r(x + 9, 43, 3, 6, 'gold');
    }
  } else if (port === 0) {
    r(18, 48, 90, 9, 'steep');
    for (let x of [34, 79]) {
      r(x, 33, 14, 17, 'plum');
      r(x + 3, 35, 8, 10, 'deep');
      r(x + 5, 36, 4, 8, 'gold');
      oval(x + 7, 32, 7, 5, 'blue');
      oval(x + 8, 33, 6, 5, 'lake');
      r(x, 34, 14, 4, 'plum');
      dot(x + 4, 29, 'aqua');
      row(x - 1, 33, 16, 'gold');
      line(x + 7, 24, x + 7, 28, 'gold');
      dot(x + 7, 23, 'paper');
    }
    tether(42, 34, 88, 34, 6, 'ink', (x, y) => {
      if (x % 6 === 0) {
        r(x, y, 2, 3, 'gold');
        dot(x, y + 1, 'paper');
      }
    });
  } else {
    r(19, 46, 91, 14, 'earth');
    tether(30, 35, 94, 32, 7, 'deep', (x, y) => {
      if (x % 9 === 0)
        polygon(
          [
            [x, y],
            [x + 5, y],
            [x + 3, y + 6],
          ],
          x % 2 ? 'gold' : 'blue'
        );
    });
    for (let x of [38, 77]) {
      r(x, 41, 16, 7, 'clay');
      r(x + 2, 39, 12, 6, 'deep');
      row(x, 39, 15, 'gold');
      for (let u of [x + 3, x + 10]) oval(u, 48, 3, 3, 'ink');
    }
  }
  if (port !== 4) palm(port === 2 ? 35 : 96, 54, port === 2 ? 26 : 21, port === 2 ? 4 : -4, 12);
}
function portal(g, port, origin) {
  const { r, line, row, oval, dot, textile, plant, lamp, record } = g;
  const [dark, light, thread] = silk[port];
  // Curved lower edges of a pointed stone arch with an alternating brick course.
  for (let side of [-1, 1]) {
    const start = side < 0 ? 0 : 101;
    for (let j = 0; j < 55; j++) {
      const dx = j < 8 ? 0 : Math.min(37, Math.round(1.48 * (j - 8) + 5 * Math.sqrt(j - 8)));
      const x = side < 0 ? 0 : 64 + dx,
        w = 64 - dx;
      r(x, j, w, 1, 'deep');
      const edge = side < 0 ? w - 1 : x;
      const rim = (offset, n, c) => row(edge + side * offset - (side < 0 ? n - 1 : 0), j, n, c);
      rim(0, 2, 'ink');
      rim(2, 1, 'gold');
      rim(3, 3, j % 6 ? 'peach' : 'sand');
      rim(6, 2, 'berry');
      rim(8, 2, 'burnt');
    }
    const x = side < 0 ? 24 : 103;
    r(x - 4, 31, 9, 30, 'ink');
    r(x - 3, 31, 7, 29, 'burnt');
    r(x - 2, 31, 3, 29, 'sand');
    for (let y of [31, 34, 54, 58]) {
      r(x - 6, y, 13, 3, 'night');
      row(x - 5, y, 11, 'gold');
      row(x - 4, y + 1, 7, 'peach');
    }
    r(start, 7, 27, 47, 'night');
    const u = side < 0 ? 1 : 102;
    textile(u, 14, 25, 33, dark, light, thread);
    // A hand-woven sample uses the same nine knots as the loom.
    r(u + 2, 22, 21, 16, dark);
    r(u + 2, 22, 21, 1, 'gold');
    r(u + 2, 37, 21, 1, 'gold');
    cards[origin].rows.forEach((s, k) =>
      Array.from(s, (c, i) => r(u + 3 + 2 * i, 25 + 2 * k, 2, 2, [dark, thread, 'gold'][+c]))
    );
    record('Family hanging', u, 14, 25, 33);
    const lightX = side < 0 ? 33 : 94;
    lamp(lightX, 4, 12);
    for (const y of [6, 10, 14]) dot(lightX, y, 'sand');
    row(lightX - 1, 29, 3, 'burnt');
    dot(lightX, 30, 'gold');
  }
  r(0, 0, 128, 5, 'ink');
  r(0, 1, 128, 3, 'earth');
  row(0, 1, 128, 'peach');
  for (let x = 4; x < 128; x += 8) dot(x, 3, 'sand');
  for (let i = 0; i < 5; i++) row(63 - i, 4 + i, 2 * i + 2, 'gold');
  r(62, 5, 4, 3, 'aqua');
  row(63, 5, 2, 'paper');
  r(28, 53, 72, 9, 'night');
  r(28, 53, 72, 2, 'clay');
  row(28, 53, 72, 'chalk');
  for (let i = 32; i < 100; i += 7) r(i, 56, 2, 5, light);
  r(0, 61, 128, 27, 'burnt');
  row(0, 61, 128, 'night');
  for (let i = 0; i < 4; i++) {
    const y = 62 + i * 7;
    row(0, y, 128, 'peach');
    for (let x = i % 2 ? 9 : 2; x < 128; x += 16) {
      r(x, y, 1, 7, 'earth');
      row(x + 4, y + 3, 7, 'clay');
    }
  }
  // A folded linen runner over the rail keeps the darker outfits legible.
  r(49, 53, 30, 10, 'earth');
  r(50, 53, 28, 10, 'sand');
  row(50, 53, 28, 'paper');
  for (const x of [51, 53, 74, 76]) {
    r(x, 54, 1, 9, dark);
    r(x, 63, 1, 2, light);
  }
  row(54, 62, 20, 'peach');
  textile(32, 66, 64, 18, dark, light, 'gold');
  oval(64, 71, 13, 3, 'night');
  for (const x of [14, 114]) {
    oval(x, 69, 12, 3, 'deep');
    oval(x, 62, 9, 7, 'earth');
    oval(x - 1, 61, 8, 7, 'clay');
    r(x - 6, 54, 13, 9, 'peach');
    r(x - 8, 53, 17, 4, 'earth');
    row(x - 8, 53, 17, 'gold');
    row(x - 6, 60, 13, 'sand');
    plant(x, 53, 13, 'forest', 'leaf', true);
    plant(x, 51, 4, 'pine', 'lime', true);
    record('Glazed pot', x - 9, 41, 18, 28);
  }
  for (const u of [0, 123]) {
    r(u, 4, 5, 84, 'ink');
    r(u + 1, 4, 2, 83, 'earth');
    line(u + 1, 6, u + 1, 81, 'clay');
  }
  record('Changing rug', 32, 66, 64, 18);
}
export function terrace(ctx, profile, dir = 'down', action = 'idle', t = 0, take) {
  const { origin, fit } = profile;
  const port = region(origin);
  const g = chisels(
    studio(
      (x, y, w, h, c) => {
        ctx.fillStyle = c;
        ctx.fillRect(x, y, w, h);
      },
      ['library', 'oasis', 'farm', 'palace', 'camp', 'coast'][port],
      take,
      terraceSize
    )
  );
  horizon(g, port, t);
  portal(g, port, origin);
  const face =
    action === 'idle' && fit.idle === 3 && t === 2
      ? { left: 'down', right: 'down', down: 'left', up: 'right' }[dir]
      : dir;
  draw(ctx, fit, 56, 47, face, t, action, t);
  g.record('Walker', 56, 47, 16, 24);
}
