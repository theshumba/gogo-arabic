import { paint as p, threads } from './pixel.js';
import { flags, post, flysheet, linen } from './canvaswork.js';
import { field, wornPath, terrace, mosaic } from './paths.js';
import { braid } from './details.js';

function waterwheel(w, o) {
  // Keep the working sluice and the stepping boards uncovered. The wheel
  // turns east of the join, its axle supported by the gate.
  w.layer(
    'Channel supports',
    o.x + 10,
    o.y - 38,
    65,
    49,
    -52800,
    (b) => {
      post(b, 6, 15, 31, threads.olive);
      b.r(0, 25, 62, 5, p.walnut);
      b.r(0, 26, 62, 2, p.cedar);
    },
    o
  );
  w.layer(
    'Water wheel',
    o.x + 17,
    o.y - 41,
    52,
    54,
    -2000,
    ({ r, oval, d, l }, i) => {
      for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6 + (i * Math.PI) / 30,
          dx = Math.cos(a),
          dy = Math.sin(a);
        const x = 26 + Math.round(dx * 22),
          y = 26 + Math.round(dy * 22);
        l(26, 26, x, y, p.ink);
        l(25, 26, x - 1, y, p.oak);
        l(26, 25, x, y - 1, p.walnut);
        const x2 = 26 + Math.round(22 * Math.cos(a + Math.PI / 6)),
          y2 = 26 + Math.round(22 * Math.sin(a + Math.PI / 6));
        for (let z = 0; z < 4; z++) l(x, y + z, x2, y2 + z, [p.ink, p.straw, p.cedar, p.walnut][z]);
        r(x - 3, y - 2, 7, 5, p.walnut);
        r(x - 2, y - 2, 5, 3, p.cedar);
        d(x - 2, y - 2, p.straw);
        if (y > 43) r(x - 2, 51, 4, 1, p.mist);
      }
      oval(26, 26, 6, 6, p.ink);
      oval(26, 26, 5, 5, p.oak);
      oval(26, 26, 3, 3, p.walnut);
      d(25, 25, p.ivory);
    },
    o,
    5,
    5
  );
}

function vine(w, o) {
  const span = o.frame[2];
  w.layer(
    'Ripe grape canopy',
    o.x - 2,
    o.y - 15,
    span + 4,
    34,
    o.depth + 0.3,
    (b) => {
      const { oval, r, d, rand } = b;
      for (let n = 0; n < 23; n++) {
        const x = 6 + rand(span - 8),
          y = 5 + rand(8);
        oval(x, y + 4, 6, 5, threads.pine[1]);
        oval(x, y + 2, 6, 4, p.grass);
        oval(x - 1, y, 4, 3, p.leaf);
        r(x - 2, y - 2, 3, 2, p.lemon);
      }
      for (let i = 8; i < span; i += 11) {
        for (let j = 0; j < 3; j++)
          for (let k = j; k < 5 - j; k += 2) {
            r(i + k - 1, 16 + j * 2, 3, 3, threads.plum[1]);
            r(i + k - 1, 16 + j * 2, 2, 2, threads.plum[2]);
            d(i + k, 16 + j * 2, threads.plum[4]);
          }
      }
    },
    o
  );
}

function barn(w, o) {
  const t = threads.brick;
  w.layer(
    'Vent on the hay loft',
    o.x + 34,
    o.y - 20,
    27,
    41,
    -1800,
    (b) => {
      const { r, d } = b;
      r(5, 15, 18, 23, p.walnut);
      r(7, 16, 14, 21, p.oak);
      for (let i = 18; i <= 29; i += 3) r(8, i, 12, 2, p.walnut);
      for (let j = 0; j <= 12; j++) {
        r(13 - j, 3 + j, 2 * j + 1, 1, t[0]);
        if (j > 2) r(15 - j, 3 + j, 2 * j - 3, 1, t[2]);
        d(13 - j, j + 2, p.straw);
      }
    },
    o
  );
  w.layer(
    'Timber collar and hay',
    o.x,
    o.y,
    96,
    80,
    o.depth + 0.41,
    (b) => {
      const { r, d, l, rand } = b;
      for (const x of [10, 78]) {
        r(x, 34, 6, 43, p.walnut);
        r(x + 1, 34, 3, 43, p.cedar);
        r(x + 1, 34, 1, 40, p.straw);
        l(x + 2, 53, x < 30 ? 27 : 67, 38, p.straw);
      }
      braid(b, 9, 30, 78, w.primary, t);
      for (let i = 0; i < 21; i++) {
        const h = rand(4) + 3;
        r(38 + i, 25, 1, h, p.oak);
        d(38 + i, 25, p.gilt);
      }
    },
    o
  );
}

function mill(w, o) {
  // The exported mill already turns. Keep the sails and the axle free.
  w.layer(
    'Slates on the mill',
    o.x + 3,
    o.y - 5,
    58,
    34,
    o.depth + 0.3,
    (b) => {
      const { r, d } = b;
      for (let j = 0; j < 18; j++) {
        const width = Math.round(1.5 * j);
        r(29 - width, 8 + j, 2 * width + 1, 1, p.walnut);
        if (j >= 2) r(31 - width, 8 + j, 2 * width - 3, 1, j % 4 === 3 ? p.timber : p.cedar);
        d(29 - width, j + 8, p.straw);
      }
      r(2, 25, 54, 2, p.walnut);
      r(2, 25, 54, 1, p.straw);
    },
    o
  );
  w.layer(
    'Mill braces',
    o.x + 5,
    o.y + 28,
    51,
    50,
    o.depth + 0.5,
    (b) => {
      for (const x of [6, 44]) post(b, x, 4, 46, w.primary);
      b.r(7, 0, 35, 1, p.timber);
    },
    o
  );
}

function shade(w, x, y, width, t = w.primary) {
  w.layer('Leaf shaded counter', x, y, width, 61, -1290, (b) => {
    for (let i of [-10, 10]) post(b, Math.floor(width / 2) + i, 30, 31, t);
    flysheet(b, 0, 10, width, 20, width / 2, t, linen, 1);
  });
}

function square(w) {
  terrace(w, 229, 222, 171, 43);
  wornPath(w, [
    [40, 242],
    [115, 237],
    [227, 241],
  ]);
  wornPath(w, [
    [402, 242],
    [469, 254],
    [507, 254],
  ]);
  for (const [x, width] of [
    [36, 189],
    [397, 206],
  ])
    field(w, x, 38, width, 103, true);
  w.layer('Harvest bell tower', 244, 213, 39, 65, -1005, (b) => {
    const { r, d } = b;
    for (let x of [11, 26]) post(b, x, 25, 39, w.primary);
    r(8, 30, 21, 3, p.walnut);
    for (let j = 0; j < 17; j++) {
      r(19 - j, j + 7, 2 * j + 1, 1, p.walnut);
      if (j > 2) r(21 - j, j + 7, 2 * j - 3, 1, j % 4 ? w.primary[2] : w.primary[1]);
      d(19 - j, j + 7, p.straw);
    }
    r(0, 24, 39, 3, p.walnut);
    r(1, 24, 36, 1, p.straw);
    r(18, 27, 2, 13, p.walnut);
    for (let j = 0; j < 8; j++)
      r(16 - Math.floor(j / 3), 37 + j, 6 + Math.floor(j / 3) * 2, 1, j < 6 ? p.oak : p.gilt);
  });
}

function canal(w) {
  field(w, 44, 170, 225, 36);
  field(w, 402, 170, 161, 33);
  field(w, 52, 247, 141, 107);
  field(w, 373, 247, 174, 113);
  wornPath(w, [
    [157, 130],
    [203, 160],
    [278, 187],
  ]);
  wornPath(w, [
    [405, 136],
    [398, 158],
    [371, 182],
  ]);
  wornPath(
    w,
    [
      [153, 270],
      [238, 237],
      [308, 238],
      [320, 335],
    ],
    14
  );
  for (const x of [110, 484]) {
    w.layer('Reeds', x, 190, 42, 20, -69000, ({ r, l, d, rand }) => {
      for (let i = 0; i < 12; i++) {
        const x = 6 + rand(29),
          y = 3 + rand(9),
          dx = rand(7) - 3;
        l(x, 17, x + dx, y, p.grass);
        r(x + dx, y - 1, 2, 5, p.cedar);
        d(x + dx, y - 1, p.gilt);
      }
    });
  }
}

function orchard(w) {
  for (let x of [44, 380]) field(w, x, 49, 196, 193);
  for (let x of [144, 400]) shade(w, x, 268, 64, x > 300 ? threads.mulberry : threads.olive);
  wornPath(w, [
    [201, 199],
    [218, 237],
    [186, 276],
  ]);
  wornPath(w, [
    [478, 187],
    [481, 218],
    [438, 261],
  ]);
  shade(w, 534, 268, 53);
  w.layer('Sorting table paving', 218, 302, 193, 47, -64100, (b) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 24 + 11;
      b.gem(x, 23, 11, w.primary[1]);
      b.gem(x, 23, 9, p.straw);
      b.gem(x, 23, 7, i % 2 ? w.accent[2] : w.primary[2]);
      b.gem(x, 23, 3, p.gilt);
    }
  });
}

function ranch(w) {
  field(w, 22, 38, 224, 201);
  field(w, 29, 300, 228, 98);
  wornPath(
    w,
    [
      [156, 266],
      [152, 212],
      [181, 138],
    ],
    14
  );
  wornPath(
    w,
    [
      [357, 232],
      [417, 232],
      [478, 190],
      [443, 138],
    ],
    12
  );
  field(w, 392, 300, 121, 93, true);
  shade(w, 402, 177, 61);
  w.layer('Hurdle gate', 131, 204, 77, 67, -1270, (b) => {
    for (let x of [12, 57]) post(b, x, 1, 60, w.primary);
    flags(b, 12, 2, 45, 10, w.primary, w.accent);
  });
}

function workshops(w) {
  terrace(w, 91, 148, 145, 42);
  wornPath(
    w,
    [
      [111, 131],
      [129, 172],
      [187, 194],
    ],
    11
  );
  field(w, 128, 34, 116, 82, true);
  mosaic(w, 281, 251, 39);
  shade(w, 339, 219, 57, threads.brick);
  w.layer('Braces above the timber', 425, 188, 79, 63, -1050, (b) => {
    for (let x of [26, 53]) post(b, x, 13, 46, w.primary);
    for (let y of [10, 28, 36]) {
      b.r(4, y, 69, 5, p.walnut);
      b.r(5, y + 1, 67, 2, p.oak);
      b.r(5, y, 46, 1, p.straw);
    }
  });
}

function harvest(w) {
  wornPath(
    w,
    [
      [39, 204],
      [172, 198],
      [229, 218],
    ],
    15
  );
  wornPath(
    w,
    [
      [340, 252],
      [452, 266],
      [521, 278],
    ],
    15
  );
  field(w, 34, 33, 217, 139, true);
  field(w, 388, 33, 212, 106, true);
  w.layer('Harvest colours over the plan boards', 247, 160, 145, 65, -1498, (b) => {
    for (let x of [12, 124]) post(b, x, 4, 59, w.primary);
    flags(b, 12, 7, 112, 19, w.primary, w.accent);
  });
  terrace(w, 364, 343, 165, 64);
  w.layer('Seed mosaic', 399, 350, 94, 48, -72900, (b) => {
    for (let x of [16, 45, 74]) {
      b.oval(x, 23, 15, 20, w.primary[1]);
      for (let j = 0; j < 4; j++)
        for (let side of [-1, 1]) {
          b.oval(x + side * 4, 14 + 6 * j, 3, 4, p.oak);
          b.d(x + side * 4 - 1, 12 + 6 * j, p.ivory);
        }
      b.r(x, 9, 1, 30, p.gilt);
    }
  });
}
const places = {
  'farm-square': square,
  'canal-junction': canal,
  'sorting-yard': orchard,
  'keepers-yard': ranch,
  'workshop-court': workshops,
  'harvest-green': harvest,
};
export function farm(w) {
  for (const o of w.place.objects) {
    if (o.kind === 'gate') waterwheel(w, o);
    if (o.kind === 'vines') vine(w, o);
    if (o.name === 'the barn' || o.name === 'the stable') barn(w, o);
    if (o.name === 'the mill') mill(w, o);
  }
  places[w.place.id]?.(w);
}
