// The distant view changes with the expedition chart. All of these are
// scenery in the game, including the orbital garden and the winter gallery.
import { studio } from '../../art/folio/paper.js';
import { chisels } from '../../art/folio/tools.js';
export const size = [320, 168];
const inks = [
  'farm',
  'oasis',
  'market',
  'mountain',
  'coast',
  'camp',
  'farm',
  'library',
  'mountain',
  'library',
  'palace',
  'camp',
];
export function tools(ctx, c, take) {
  return chisels(
    studio(
      (x, y, w, h, ink) => {
        ctx.fillStyle = ink;
        ctx.fillRect(x, y, w, h);
      },
      inks[c],
      take,
      size
    )
  );
}
function cloudline(g, c, season, seed) {
  const { r, rnd, oval, dot, row, polygon } = g;
  const night = [5, 7, 9, 10, 11].includes(c);
  const light = night ? 'chalk' : 'paper';
  r(0, 0, 320, 168, 'sky');
  r(0, 30, 320, 112, 'mid');
  r(0, 63, 320, 98, 'low');
  r(0, 89, 320, 70, 'haze');
  if (night)
    for (let j = 0; j < 80; j++) {
      const x = rnd(318),
        y = rnd(54);
      dot(x, y, j % 3 ? 'cloud' : 'paper');
      if (j % 12 === 0) {
        row(x - 1, y, 3, 'chalk');
        r(x, y - 1, 1, 3, 'chalk');
        dot(x, y, 'white');
      }
    }
  const sx = [76, 158, 226, 81, 158, 86, 158, 196, 79, 159, 232, 155][c] + (seed % 9) - 4,
    sy = c === 11 ? 40 : 18;
  const rad = c === 11 ? 28 : night ? 11 : 12;
  oval(sx, sy, rad + 3, rad + 3, night ? 'mid' : 'cloud');
  oval(sx, sy, rad, rad, light);
  if (night && c !== 11) oval(sx - 4, sy - 4, rad - 1, rad - 1, 'sky');
  if (c === 11) {
    oval(sx, sy, rad - 2, rad - 2, 'warm');
    oval(sx - 3, sy - 2, rad - 3, rad - 3, 'clay');
    for (let v = -24; v < 26; v += 4) {
      const o = Math.floor(Math.sqrt(28 ** 2 - v ** 2));
      row(sx - o - 2, sy + v, o * 2, v % 12 === 0 ? 'peach' : 'sand');
    }
    for (let k = 0; k < 4; k++)
      for (let x = -63; x < 64; x++) {
        const t = Math.round(6 * Math.sqrt(1 - (x / 64) ** 2));
        dot(x + sx, sy + t + k - x / 5, k === 0 ? 'paper' : k === 3 ? 'warm' : 'gold');
        if (Math.abs(x) > 31) dot(x + sx, sy - t + k - x / 5, 'sand');
      }
  }
  for (let j = 0; j < (c === 11 ? 2 : 18); j++) {
    const x = 2 + rnd(310),
      y = 5 + rnd(63),
      w = 10 + rnd(31);
    row(x, y, w, 'cloud');
    row(x + 3, y - 2, w / 2, 'cloud');
    row(x + 7, y - 1, w * 0.6, 'cloud');
    row(x + 11, y - 3, w * 0.32, 'cloud');
    row(x - 8, y, 5, 'cloud');
    if (!night) row(x + 7, y + 1, w * 0.77, 'paper');
  }
  for (let j = 0; j < 3; j++) {
    const top = 44 + j * 21,
      step = 38 - j * 5;
    for (let i = -step; i < 320; i += step) {
      const x = i + rnd(step),
        y = top + rnd(21);
      const a = ['far', 'rock', 'steep'][j];
      polygon(
        [
          [x - 48, y + 55],
          [x - 10, y + 6],
          [x, y],
          [x + 4, y + 5],
          [x + 7, y + 4],
          [x + 44, y + 48],
          [x + 44, 164],
          [x - 48, 164],
        ],
        a
      );
      if (c === 3 || c === 8 || season === 3)
        polygon(
          [
            [x - 22, y + 21],
            [x - 10, y + 6],
            [x, y],
            [x + 4, y + 5],
            [x + 7, y + 4],
            [x + 19, y + 19],
            [x + 7, y + 13],
            [x + 6, y + 19],
            [x - 4, y + 9],
            [x - 10, y + 14],
            [x - 8, y + 11],
          ],
          j === 0 ? 'frost' : j === 1 ? 'spray' : 'smoke'
        );
    }
  }
}
function bay(g, c) {
  const { r, dot, rnd, row, polygon, line, oval } = g;
  r(0, 107, 320, 61, 'lake');
  r(0, 107, 320, 2, 'aqua');
  for (let j = 0; j < 145; j++) {
    const x = rnd(320),
      y = 110 + rnd(57);
    row(x, y, 1 + rnd(15), j % 14 === 0 ? 'spray' : j % 4 === 0 ? 'blue' : 'pool');
  }
  for (let i = 0; i < 4; i++) {
    const x = 54 + i * 60 + rnd(16),
      y = 117 + rnd(27);
    if (c === 3) {
      oval(x, y, 17, 4, 'blue');
      oval(x, y - 2, 17, 3, 'spray');
      row(x - 9, y - 4, 10, 'white');
      continue;
    }
    if (c === 1) {
      oval(x, y, 20, 6, 'pine');
      oval(x, y - 3, 17, 5, 'leaf');
      row(x - 10, y - 6, 13, 'pear');
      g.palm(x - 1, y - 4, 26 + rnd(16), 4, 12);
      continue;
    }
    if (c === 10) {
      crane(g, x, y, 33 + rnd(18));
      continue;
    }
    polygon(
      [
        [x - 15, y - 4],
        [x + 17, y - 4],
        [x + 8, y + 2],
        [x - 9, y + 2],
      ],
      'night'
    );
    row(x - 12, y - 3, 26, 'warm');
    line(x, y - 4, x, y - 26, 'deep');
    polygon(
      [
        [x - 1, y - 25],
        [x - 1, y - 6],
        [x - 11, y - 7],
      ],
      i % 2 ? 'paper' : 'sand'
    );
    polygon(
      [
        [x + 1, y - 22],
        [x + 1, y - 5],
        [x + 11, y - 7],
      ],
      i % 2 ? 'chalk' : 'burnt'
    );
    row(x - 10, y + 4, 17, 'bank');
    dot(x + 14, y, 'spray');
  }
}
function crane(g, x, y, h) {
  const { r, line, row, dot } = g;
  r(x - 8, y - 3, 21, 8, 'night');
  r(x - 4, y - h, 6, h, 'deep');
  r(x - 3, y - h, 1, h, 'flame');
  row(x - 11, y - h - 6, 32, 'gold');
  line(x - 11, y - h - 5, x + 21, y - h - 5, 'deep', 3);
  line(x - 6, y - h - 5, x, y - h - 14, 'deep');
  line(x, y - h - 14, x + 21, y - h - 6, 'deep');
  line(x - 7, y - h - 3, x - 3, y - h + 7, 'night');
  line(x - 3, y - h + 9, x + 13, y - h - 4, 'warm', 2);
  line(x + 17, y - h - 4, x + 17, y - 12, 'deep');
  r(x + 11, y - 12, 12, 8, 'bank');
  row(x + 11, y - 12, 12, 'aqua');
  for (let i = 1; i <= 10; i += 3) r(x + 11 + i, y - 10, 1, 6, 'lake');
  dot(x, y - h - 14, 'pink');
}
function houses(g, c) {
  const { r, dot, rnd, row, oval } = g;
  for (let x = 25; x <= 290; ) {
    const w = 10 + rnd(26),
      y = (c === 9 ? 45 : 84) + rnd(44);
    const blue = c === 9 || c === 11;
    r(x, y, w, 160 - y, blue ? 'bank' : 'earth');
    r(x, y, w - 4, 160 - y, blue ? 'steep' : 'clay');
    r(x + 1, y + 2, 1, 152 - y, blue ? 'plum' : 'peach');
    row(x - 1, y, w + 2, blue ? 'blue' : 'sand');
    row(x, y + 2, w, 'deep');
    if (c === 2 && w > 24) {
      oval(x + 12, y - 1, 9, 9, 'peach');
      oval(x + 10, y - 2, 7, 8, 'sand');
      row(x + 2, y - 1, 21, 'warm');
    }
    if (blue) {
      r(x + 3, y - 5, 4, 5, 'deep');
      r(x + 4, y - 12, 1, 8, 'deep');
      dot(x + 4, y - 12, 'pink');
    }
    for (let i = y + 6; i < 152; i += 8)
      for (let j = x + 3; j < x + w - 6; j += 5) {
        r(j, i, 3, 4, 'night');
        r(
          j,
          i + 1,
          2,
          2,
          rnd(4) ? (blue ? ['aqua', 'peach', 'gold', 'blue'][rnd(4)] : 'burnt') : 'gold'
        );
      }
    x += w - 2;
  }
}
function orchards(g, c, season) {
  const { r, oval, row, rnd, dot, polygon } = g;
  r(0, 107, 320, 61, c === 6 ? 'earth' : 'forest');
  const layers =
    season === 2
      ? ['warm', 'clay', 'gold']
      : season === 3
        ? ['cedar', 'smoke', 'frost']
        : ['cedar', 'leaf', 'pear'];
  for (let i = 0; i < 4; i++) {
    const y = 106 + i * 17;
    const tiles = c === 6 ? 48 : 20;
    for (let x = -6; x < 320; x += tiles) {
      if (c === 6) {
        polygon(
          [
            [x + 10, y],
            [x + 53, y],
            [x + 37, y + 15],
            [x - 6, y + 15],
          ],
          i % 2 ? 'pear' : 'saffron'
        );
        for (let u = 0; u < 45; u += 6) {
          g.line(x + 10 + u, y, x + u - 5, y + 15, i % 2 ? 'leaf' : 'gold', 2);
        }
        if (i > 0) row(x - 4, y + 15, 48, 'pool');
      } else {
        const h = 13 + rnd(17),
          top = y - h;
        r(x + 1, top, 4, h + 7, 'deep');
        r(x + 2, top, 2, h + 5, 'clay');
        for (let k = 0; k <= 2; k++) {
          oval(x, top + 3 - k * 3, 13 - k * 2, 13 - k * 3, layers[k]);
          oval(x - 7, top + 4 - k * 3, 8 - k, 8 - k * 2, layers[k]);
        }
        for (let j = 0; j < 6; j++) {
          const u = x - 10 + rnd(19),
            v = top - 7 + rnd(13);
          r(u, v, 2, 2, season === 0 ? 'pink' : 'red');
          dot(u, v, season === 0 ? 'paper' : 'flame');
        }
      }
    }
  }
  if (c === 6) {
    for (const x of [68, 233]) {
      polygon(
        [
          [x - 7, 119],
          [x - 4, 91],
          [x + 5, 91],
          [x + 8, 119],
        ],
        'sand'
      );
      r(x - 2, 112, 4, 7, 'deep');
      polygon(
        [
          [x - 8, 91],
          [x, 82],
          [x + 8, 91],
        ],
        'red'
      );
      for (const f of [-1, 1])
        for (const h of [-1, 1]) g.line(x, 95, x + f * 11, 95 + h * 11, 'deep', 2);
      oval(x + 1, 96, 2, 2, 'gold');
    }
  }
}
function caverns(g, c) {
  const { r, row, line, polygon, oval, rnd } = g;
  const ember = c === 5;
  const tones = ember ? ['berry', 'red', 'flame', 'gold'] : ['bank', 'pool', 'blue', 'spray'];
  r(0, 122, 320, 46, tones[0]);
  for (let i = 0; i < 95; i++) row(rnd(320), 126 + rnd(44), 3 + rnd(22), tones[rnd(4)]);
  for (let i = 0; i < 16; i++) {
    const x = 20 + i * 17 + rnd(14),
      y = 120 + rnd(30);
    const h = 18 + rnd(55),
      dx = rnd(18) - 10;
    polygon(
      [
        [x - 17, y],
        [x + dx, y - h],
        [x + 10, y - h + 13],
        [x + 15, y],
      ],
      'night'
    );
    polygon(
      [
        [x - 17, y],
        [x + dx, y - h],
        [x + 4, y - h + 25],
        [x - 9, y],
      ],
      tones[0]
    );
    line(x + dx, y - h, x - 15, y, tones[1], 2);
    if (ember) {
      row(x + dx - 2, y - h, 9, 'flame');
      line(x + dx, y - h + 1, x + 5, y - h + 23, 'gold');
      row(x - 8, y + 2, 18, 'gold');
    } else {
      polygon(
        [
          [x, y],
          [x - 7, y - 13],
          [x - 2, y - 22],
          [x + 4, y - 10],
          [x + 3, y],
        ],
        tones[2]
      );
      line(x - 2, y - 21, x - 5, y - 11, tones[3]);
      oval(x, y, 6, 2, tones[1]);
    }
  }
  if (!ember) {
    r(0, 0, 320, 10, 'night');
    for (let x = 0; x < 320; x += 7) {
      const h = 7 + rnd(25);
      polygon(
        [
          [x, 4],
          [x + 15, 4],
          [x + 4, h],
        ],
        'night'
      );
      line(x + 4, h, x + 10, 10, 'rock');
      if (x % 3 === 0) r(x + 4, h, 1, 3, 'aqua');
    }
  }
}
function peaks(g) {
  const { r, row, oval, rnd, polygon } = g;
  for (let j = 0; j < 28; j++) {
    const x = rnd(320),
      y = 96 + rnd(64),
      w = 9 + rnd(29);
    oval(x, y, w, 5, 'cloud');
    oval(x - 4, y - 5, w / 2, 8, 'paper');
    row(x - w, y, 2 * w, 'frost');
  }
  for (const x of [75, 191, 266]) {
    const y = 60 + rnd(46);
    polygon(
      [
        [x - 24, y],
        [x + 25, y],
        [x + 13, y + 7],
        [x + 10, y + 15],
        [x - 3, y + 26],
        [x - 12, y + 16],
        [x - 13, y + 8],
      ],
      'steep'
    );
    polygon(
      [
        [x - 21, y],
        [x, y],
        [x - 4, y + 22],
        [x - 13, y + 9],
      ],
      'rock'
    );
    r(x - 18, y - 4, 37, 4, 'leaf');
    r(x - 15, y - 6, 33, 3, 'pear');
    r(x - 7, y - 24, 14, 20, 'sand');
    r(x + 3, y - 21, 4, 17, 'clay');
    r(x - 3, y - 15, 4, 10, 'deep');
    r(x - 10, y - 24, 20, 3, 'warm');
    oval(x, y - 25, 8, 5, 'pool');
    row(x - 6, y - 28, 8, 'aqua');
  }
}
export function valley(ctx, c, season, seed, take) {
  const g = tools(ctx, c, take);
  cloudline(g, c, season, seed);
  if (c === 7) {
    const { r, polygon, row, oval, rnd, line } = g;
    r(0, 0, 320, 168, 'bank');
    for (let i = 0; i < 4; i++) {
      const x = 35 + i * 74;
      oval(x, 110, 51, 89, 'lake');
      oval(x, 111, 46, 72, 'pool');
      oval(x, 130, 38, 63, 'blue');
      for (let j = 0; j < 9; j++) row(x - 34 + rnd(61), 70 + rnd(34), 4 + rnd(7), 'aqua');
    }
    for (let i = 0; i < 7; i++) {
      const x = 12 + i * 47,
        y = 28 + rnd(36);
      polygon(
        [
          [x - 37, 0],
          [x + 37, 0],
          [x + 21, 14],
          [x + 12, 29],
          [x + 6, y],
          [x + 6, 96],
          [x + 22, 141],
          [x - 21, 140],
          [x - 10, 78],
          [x - 13, 35],
        ],
        'steep'
      );
      line(x - 15, 22, x - 5, 49, 'rock', 3);
      line(x - 5, 51, x - 6, 113, 'rock', 3);
      r(x - 4, 49, 2, 65, 'bank');
      r(x + 2, 34, 1, 41, 'lake');
    }
  }
  if (c === 0 || c === 6) orchards(g, c, season);
  if ([1, 3, 4, 10].includes(c)) bay(g, c);
  if (c === 5 || c === 7) caverns(g, c);
  if ([2, 9, 11].includes(c)) houses(g, c);
  if (c === 8) peaks(g);
  if (c === 2) {
    const { r, oval } = g;
    r(0, 135, 320, 33, 'clay');
    for (const x of [40, 84, 178, 235, 312]) {
      oval(x, 150, 65, 17, 'peach');
      oval(x - 8, 147, 52, 14, 'sand');
    }
    g.palm(80, 151, 48, -6, 18);
    g.palm(225, 154, 51, 8, 18);
  }
  if (c === 3)
    for (const x of [51, 86, 230, 258]) {
      g.r(x, 114, 3, 20, 'night');
      for (let i = 0; i < 3; i++) {
        const k = 10 - i * 2,
          y = 131 - i * 9;
        g.polygon(
          [
            [x - k, y],
            [x + 1, y - 26],
            [x + k + 2, y],
          ],
          'pine'
        );
        g.line(x - k + 3, y - 6, x, y - 25, 'frost', 2);
      }
    }
  return g;
}
