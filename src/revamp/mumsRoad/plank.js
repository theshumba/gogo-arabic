import { inks, tools, swatch } from '../life/pixels.js';

const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  linen,
  gold,
  rust,
  plum,
  blush,
  glint,
  shade,
  deepShade,
  ray,
  sea,
  water,
  night,
  air,
  stone,
  limestone,
  grey,
} = inks;

// Hand-shaped models for two words from the shelter wall. These are centre
// lines for following a shape, not a calligraphy lesson or stroke order test.
const hopes = [
  [
    'a',
    'Alif',
    4,
    [
      [235, 75],
      [236, 91],
      [237, 113],
      [237, 131],
      [236, 138],
    ],
  ],
  [
    'a',
    'Hamza',
    2,
    [
      [243, 53],
      [240, 51],
      [234, 51],
      [229, 54],
      [227, 58],
      [228, 62],
      [233, 64],
      [242, 62],
      [249, 59],
      [239, 63],
      [227, 67],
      [224, 69],
    ],
  ],
  [
    'a',
    'Short vowel',
    2,
    [
      [246, 38],
      [235, 41],
      [224, 44],
    ],
  ],
];
const work = [
  [
    'ayn',
    'ʿAyn',
    4,
    [
      [245, 100],
      [237, 98],
      [230, 99],
      [224, 102],
      [218, 107],
      [216, 113],
      [217, 118],
      [223, 122],
      [232, 124],
      [242, 122],
      [251, 118],
      [257, 114],
      [244, 120],
      [228, 128],
      [213, 134],
      [204, 137],
      [196, 137],
    ],
  ],
  [
    'ayn',
    'Short vowel',
    2,
    [
      [245, 78],
      [235, 81],
      [224, 84],
    ],
  ],
];
const shared = [
  [
    'm',
    'Mīm',
    4,
    [
      [178, 135],
      [189, 141],
      [196, 141],
      [201, 138],
      [202, 133],
      [200, 125],
      [195, 120],
      [191, 119],
      [187, 120],
      [183, 123],
      [179, 130],
      [174, 135],
      [164, 137],
      [145, 137],
    ],
  ],
  [
    'm',
    'Short vowel',
    2,
    [
      [202, 97],
      [190, 101],
      [176, 105],
    ],
  ],
  [
    'l',
    'Lām',
    4,
    [
      [142, 71],
      [143, 87],
      [144, 106],
      [144, 128],
      [142, 142],
      [139, 149],
      [134, 154],
      [126, 158],
      [117, 160],
      [103, 160],
      [94, 157],
      [88, 152],
      [85, 147],
      [85, 139],
      [88, 129],
      [92, 122],
    ],
  ],
  [
    'l',
    'Word ending',
    2,
    [
      [156, 48],
      [150, 52],
      [144, 52],
      [141, 49],
      [142, 44],
      [146, 41],
      [152, 41],
      [155, 44],
      [156, 49],
      [153, 54],
      [147, 58],
      [138, 61],
      [129, 61],
      [124, 60],
      [131, 61],
      [138, 60],
      [134, 56],
      [131, 52],
      [130, 46],
    ],
  ],
];
function samples([letter, name, radius, path]) {
  const points = [path[0]];
  for (let i = 1; i < path.length; i++) {
    const [a, b] = path[i - 1],
      [x, y] = path[i];
    const n = Math.ceil(Math.hypot(x - a, y - b) / 5);
    for (let j = 1; j <= n; j++)
      points.push([Math.round(a + ((x - a) * j) / n), Math.round(b + ((y - b) * j) / n)]);
  }
  return { letter, name, radius, points };
}
export const words = [[...hopes, ...shared].map(samples), [...work, ...shared].map(samples)];
export const traceMarks = (word) => words[word].map(({ points }) => points.map(() => false));
export const traceReady = (marks) => marks.every((line) => line.every(Boolean));
export function markPart(marks, row) {
  return marks.map((line, i) => (row === i ? line.map(() => true) : line));
}
export function touchPlank(word, marks, x, y) {
  const active = marks.findIndex((line) => line.some((p) => !p));
  if (active < 0) return marks;
  const next = marks.slice();
  const points = words[word][active].points;
  let changed = false;
  next[active] = points.map(([a, b], j) => {
    if (marks[active][j]) return true;
    if (Math.hypot(x - a, y - b) > 17) return false;
    changed = true;
    return true;
  });
  if (!changed) return marks;
  // A tiny missed bit should not punish a trembling finger.
  if (next[active].filter((p) => !p).length <= Math.floor(points.length / 9))
    next[active] = points.map(() => true);
  return next;
}

function wall(t) {
  const { r, line, oval, box, place } = t;
  r(0, 0, 320, 224, dark);
  for (let i = 0; i < 7; i++) {
    const y = i * 32;
    r(0, y, 320, 30, edge);
    r(0, y + 1, 320, 1, ochre);
    r(0, y + 27, 320, 3, shade);
    for (let j = 0; j < 17; j++)
      r((j * 29 + i * 37) % 295, y + 5 + ((7 * j + i) % 22), 6 + j, 1, j % 2 ? oak : shade);
  }
  box(28, 0, 20, 208, oak);
  r(32, 0, 3, 200, edge);
  r(42, 0, 5, 201, shade);
  r(307, 0, 11, 201, oak);
  r(313, 0, 3, 201, edge);
  box(37, 7, 273, 14, oak);
  r(39, 10, 263, 3, ochre);
  r(39, 17, 263, 2, shade);
  box(38, 19, 269, 10, edge);
  place('A joist under the cliff', 'shelter', 0, 0, 320, 207);
  for (const [x, y, w, h, c] of [
    [45, 26, 257, 145, sand],
    [45, 172, 257, 29, ochre],
  ]) {
    r(x + 3, y + 4, w, h, deepShade);
    box(x, y, w, h, c);
    r(x + 2, y + 2, 5, h - 3, ochre);
    r(x + 2, y + 3, w - 4, h - 7, ray);
    r(x + w - 8, y + 1, 7, h - 2, shade);
    r(x + w - 5, y + 2, 4, h - 6, deepShade);
    r(x + 1, y + h - 5, w - 2, 4, shade);
    r(x + 11, y + 2, w - 25, 2, cream);
    for (let j = 0; j < h * 2; j++) {
      const a = x + 3 + ((27 * j) % 201),
        b = y + 4 + ((13 * j) % (h - 8)),
        len = ((7 * j) % 47) + 2;
      r(a, b, len, 1, j % 5 === 0 ? shade : ray);
      if (j % 6 === 0) r(a + len - 1, b - 1, 5, 1, ray);
    }
    for (const a of [x + 10, x + w - 14])
      for (const b of h > 40 ? [y + 10, y + h - 12] : [y + 12]) {
        oval(a, b, 4, 4, edge);
        oval(a, b, 3, 3, night);
        r(a - 2, b - 2, 5, 2, grey);
        r(a - 1, b - 2, 2, 1, glint);
      }
  }
  for (const [x, y] of [
    [77, 78],
    [274, 154],
    [272, 46],
    [93, 182],
  ]) {
    for (let i = 0; i < 3; i++) {
      oval(x, y, 18 - i * 6, 5 - i * 2, i === 2 ? oak : ochre);
      if (i < 2) oval(x - 1, y, 16 - i * 6, 4 - i * 2, sand);
    }
    line(x - 21, y, x - 12, y - 2, ochre);
  }
  for (let i = 0; i < 9; i++) {
    const x = 222 - 11 * i - (i > 3 ? 5 : 0),
      y = 178 + (i % 3);
    line(x + 1, y, x - 2, y + 13, cream);
    line(x, y, x - 3, y + 14, dark);
    line(x - 1, y + 4, x - 4, y + 13, oak);
    place('Evening ' + (i + 1), 'scratch', x - 4, y, 6, 15);
  }
  place('The whole school', 'writing plank', 45, 26, 257, 145);
}
function snow(t) {
  const { r, line, oval, gem, place } = t;
  r(0, 36, 32, 81, night);
  r(0, 39, 29, 75, air);
  for (let i = 0; i < 4; i++) r(0, 39 + 10 * i, 29, 10, [swatch(13), swatch(12), sea, water][i]);
  for (let i = 0; i < 29; i++) {
    const y = 57 + Math.round(Math.abs(i - 9) * 1.5);
    r(i, y, 1, 111 - y, swatch(19));
    r(i, y, 1, 10 + (i % 3), air);
    r(i, y, 1, 3, glint);
    if (i < 9) r(i, y + 8, 1, 8, water);
    const z = 84 + Math.round(5 * Math.sin(i / 7));
    r(i, z, 1, 112 - z, swatch(13));
    r(i, z, 1, 5, glint);
    const p = 106 + Math.round(4 * Math.sin(i / 6));
    r(i, p, 1, 114 - p, water);
    r(i, p, 1, 3, glint);
  }
  for (const [a, b] of [
    [7, 48],
    [21, 66],
    [14, 78],
    [6, 99],
    [18, 95],
    [26, 49],
  ])
    gem(a, b, glint);
  for (let i = 0; i < 11; i++) r(1 + ((i * 11) % 27), 43 + i * 6, 1, 1, cream);
  for (const y of [30, 115]) {
    r(0, y, 38, 10, ink);
    r(0, y + 1, 36, 7, oak);
    r(0, y + 1, 36, 2, sand);
  }
  for (const [x, h] of [
    [1, 8],
    [5, 17],
    [9, 12],
    [17, 6],
    [21, 10],
    [25, 13],
  ]) {
    for (let i = 0; i < h; i++) r(x, 40 + i, i * 2 < h ? 3 : 1, 1, air);
    line(x, 40, x, 40 + h - 2, glint);
  }
  for (let i = 0; i < 5; i++) oval(5 + i * 6, 115, 5, 3 + (i % 2), glint);
  r(1, 115, 34, 2, water);
  place('Snow on the sill under the cliff', 'window', 0, 30, 38, 95);
}
function bench(t) {
  const { r, oval, line, gem, tile, place } = t;
  r(0, 198, 320, 26, ink);
  r(0, 200, 320, 17, oak);
  r(0, 200, 320, 3, ochre);
  for (let i = 0; i < 13; i++) r(i * 23 + (i % 5), 207 + (i % 7), 18, 1, edge);
  r(0, 218, 320, 3, sand);
  r(0, 221, 320, 3, edge);
  tile(0, 201, 89, 23, 1, plum, blush);
  r(0, 207, 89, 2, gold);
  r(0, 215, 89, 2, linen);
  for (let i = 0; i < 4; i++) {
    const x = 5 + 18 * i,
      y = 210;
    r(x - 4, y - 7, 13, 12, dark);
    r(x - 3, y - 6, 11, 10, rust);
    r(x, y - 4, 5, 6, cream);
  }
  place('A scrap of wool under the lamp', 'cloth', 0, 201, 89, 23);
  oval(31, 208, 25, 5, deepShade);
  for (const [rx, ry] of [
    [32, 41],
    [22, 34],
    [16, 26],
  ])
    oval(32, 171, rx, ry, ray);
  oval(32, 201, 14, 8, ink);
  oval(32, 199, 13, 7, ochre);
  oval(32, 196, 12, 6, gold);
  oval(32, 196, 9, 4, oak);
  for (const x of [22, 39]) {
    r(x, 160, 4, 37, ink);
    r(x, 160, 1, 37, cream);
    r(x + 1, 160, 2, 37, ochre);
  }
  r(26, 167, 13, 27, gold);
  r(26, 169, 2, 24, cream);
  for (let k = 0; k < 16; k++)
    oval(32 + (k < 7 ? -1 : 0), 176 + k, Math.min(4, 1 + Math.floor(k / 3)), 1, glint);
  r(19, 194, 27, 4, ink);
  r(20, 194, 25, 2, cream);
  r(30, 198, 5, 5, edge);
  gem(32, 200, gold);
  for (let i = 0; i < 11; i++) {
    r(28 - i, 154 + i, 9 + 2 * i, 1, ink);
    if (i > 1) r(30 - i, 154 + i, 5 + 2 * i, 1, i < 7 ? ochre : oak);
  }
  r(20, 164, 25, 3, dark);
  r(21, 164, 23, 1, sand);
  r(30, 150, 5, 5, ink);
  gem(32, 151, cream);
  place('The lamp on one side', 'light', 18, 148, 29, 61);
  oval(275, 206, 39, 7, deepShade);
  oval(275, 204, 36, 7, ink);
  oval(275, 202, 35, 7, limestone);
  oval(275, 201, 30, 6, edge);
  oval(275, 201, 27, 5, stone);
  for (const [x, y] of [
    [270, 198],
    [297, 200],
    [287, 202],
  ]) {
    oval(x, y, 6, 3, dark);
    oval(x, y, 5, 2, night);
    line(x - 3, y - 1, x + 1, y - 1, grey);
  }
  for (let k = 0; k < 62; k++) {
    const x = 231 + k,
      y = Math.round(183 + (19 * k) / 61);
    r(x, y, 1, 6, ink);
    r(x, y + 1, 1, 4, k < 17 ? night : ochre);
    r(x, y + 1, 1, 1, k < 17 ? grey : sand);
  }
  place('A small dish for the burnt stick', 'charcoal', 231, 183, 80, 28);
}
function lineOfCharcoal(t, part, marks, active) {
  const { oval, gem, line, r, place } = t;
  const { points, name, radius } = part;
  const xs = points.map(([x]) => x),
    ys = points.map(([, y]) => y),
    x0 = Math.min(...xs) - radius,
    y0 = Math.min(...ys) - radius;
  place(
    name,
    'trace',
    x0,
    y0,
    Math.max(...xs) - x0 + radius + 1,
    Math.max(...ys) - y0 + radius + 1,
    marks.every(Boolean) ? 'Complete' : active ? 'Under the stick' : 'Still to come'
  );
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    const [a, b] = points[Math.max(0, i - 1)];
    if (!marks[i]) {
      if (active) {
        oval(x, y, radius + 2, radius + 2, gold);
        oval(x, y, radius, radius, glint);
      } else {
        if (i % 2 === 0) oval(x, y, 2, 2, ochre);
        if (i % 2 === 0) r(x - 1, y, 2, 1, linen);
      }
    } else {
      if (i && marks[i - 1])
        for (let j = -radius; j <= radius; j++) {
          if (Math.abs(x - a) > Math.abs(y - b)) line(a, b + j, x, y + j, night);
          else line(a + j, b, x + j, y, night);
        }
      oval(x, y, radius, radius, night);
      if (i % 3 === 0) r(x - radius, y - 1, 2, 1, grey);
    }
  }
  if (active) {
    const [x, y] = points[marks.indexOf(false)];
    oval(x, y, 7, 7, ink);
    oval(x, y, 6, 6, water);
    oval(x, y, 4, 4, sea);
    gem(x, y, glint);
  }
}
export function plank(g, { word, marks }) {
  const t = tools(g),
    things = [];
  t.place = (name, kind, x, y, w, h, note = '') =>
    things.push({ name, kind, x: x / 16, y: y / 16, w: w / 16, h: h / 16, note });
  wall(t);
  snow(t);
  bench(t);
  const active = marks.findIndex((line) => line.some((p) => !p));
  words[word].forEach((part, i) => lineOfCharcoal(t, part, marks[i], i === active));
  return things;
}
