import { paint as p, threads } from './pixel.js';
import { flags, post, flysheet, pennant, linen, ochre } from './canvaswork.js';
import { field, wornPath, terrace, mosaic } from './paths.js';
import { braid, textile } from './details.js';
import { screen, lanterns, floralBorder, approach } from './stone.js';
import { striation } from './landscape.js';

// Hip roofs for the covered market. The tall back and short painted return
// sit on the original counter's two solid end squares.
export function counter(w, o, t, u) {
  const span = o.frame[2];
  w.layer(
    'Linen shelter over ' + o.name,
    o.x - 3,
    o.y - 33,
    span + 6,
    47,
    -1410,
    (b) => {
      const { r, d } = b;
      for (let x of [7, span - 2]) post(b, x, 28, 18, t);
      for (let j = 0; j < 21; j++) {
        const start = 10 - Math.floor(j / 2);
        const n = span + 6 - 2 * start;
        r(start, 5 + j, n, 1, t[0]);
        for (let k = 1; k < n - 1; k++) {
          const fold = Math.floor((k * 10) / n);
          const c = fold % 2 === 1 ? u : t;
          r(start + k, 5 + j, 1, 1, c[j === 0 ? 4 : j < 12 ? 3 : 2]);
          if ((k * 10) % n < 10) d(start + k, 5 + j, c[1]);
        }
      }
      braid(b, 0, 26, span + 6, t, u);
      for (let j = 3; j < span + 4; j += 6) {
        r(j, 32, 2, 4, t[1]);
        d(j, 35, p.straw);
      }
    },
    o
  );
  const oldStall = o.kind === 'stall';
  w.layer(
    'Weights and bindings on ' + o.name,
    o.x,
    o.y,
    span,
    o.frame[3],
    o.depth + 0.64,
    (b) => {
      const { r, d } = b;
      for (const x of [3, span - 4]) {
        if (oldStall) post(b, x, 1, 43, t);
        else {
          r(x - 1, 0, 3, o.frame[3] - 1, p.walnut);
          r(x, 1, 1, o.frame[3] - 3, p.oak);
          d(x, 2, p.ivory);
        }
      }
      if (oldStall) {
        r(7, 39, span - 14, 3, t[0]);
        r(7, 40, span - 14, 1, t[3]);
        for (let j = 8; j < span - 7; j += 5) d(j, 40, p.gilt);
      }
    },
    o
  );
}

function yard(w) {
  terrace(w, 266, 179, 92, 92, w.primary);
  w.layer('Trade canopy', 274, 162, 76, 64, -1000, (b) => {
    post(b, 38, 20, 44, w.primary);
    flysheet(b, 0, 10, 76, 23, 38, w.primary, w.accent, 2);
  });
  for (const x of [62, 432]) {
    w.layer('Saddle blankets drying', x, 230, 65, 46, -1600, (b) => {
      const { r } = b;
      for (const k of [7, 58]) post(b, k, 1, 38, w.primary);
      r(5, 4, 56, 3, p.walnut);
      textile(b, 10, 5, 23, 24, w.primary, w.accent);
      textile(b, 35, 6, 20, 32, w.accent, w.primary);
    });
  }
  wornPath(
    w,
    [
      [85, 305],
      [175, 310],
      [292, 271],
    ],
    12
  );
  wornPath(
    w,
    [
      [335, 268],
      [408, 287],
      [535, 305],
    ],
    11
  );
  field(w, 50, 347, 217, 33, true);
}

function produce(w) {
  lanterns(w, 182, 180, 66, 10, w.primary, w.accent);
  lanterns(w, 390, 180, 66, 10, w.accent, threads.plum);
  for (let x of [142, 396]) floralBorder(w, x, 278, 105, threads.olive, threads.brick);
  w.layer('Greengrocer roof baskets', 67, 76, 72, 27, -1290, ({ r, oval, d, rand }) => {
    for (let x = 11; x < 70; x += 22) {
      const t = x < 20 ? threads.brick : x < 47 ? threads.olive : ochre;
      oval(x, 18, 10, 7, p.walnut);
      oval(x, 18, 9, 6, p.cedar);
      for (let j = 0; j < 14; j++) {
        const xx = x + rand(14) - 7,
          yy = 8 + rand(8);
        oval(xx, yy, 3, 3, t[1]);
        oval(xx, yy - 1, 2, 2, t[3]);
        d(xx - 1, yy - 2, t[4]);
      }
      r(x - 9, 17, 19, 1, p.straw);
      r(x - 7, 20, 15, 1, p.oak);
    }
  });
}

function makers(w) {
  w.layer('Textiles on display', 390, 164, 116, 64, -1300, (b) => {
    for (const x of [49, 66]) post(b, x, 9, 51, w.primary);
    b.r(17, 8, 83, 4, p.walnut);
    b.r(17, 8, 83, 1, p.straw);
    textile(b, 21, 11, 21, 34, w.primary, w.accent);
    textile(b, 46, 11, 23, 39, threads.plum, threads.lagoon);
    textile(b, 73, 11, 22, 29, w.accent, w.primary);
  });
  w.layer('Polished tools under the shade', 147, 161, 57, 60, -1110, (b) => {
    for (const x of [20, 37]) post(b, x, 24, 36, w.primary);
    flysheet(b, 0, 10, 56, 19, 25, threads.brick, linen, 1);
  });
  for (let x of [111, 378]) striation(w, x, 320, 133, 31);
}

function exchange(w) {
  for (const x of [173, 394]) {
    w.layer('Carpets at the counter', x, 249, 65, 59, -59600, (b) =>
      textile(b, 3, 3, 58, 46, w.primary, w.accent)
    );
  }
  mosaic(w, 320, 272, 50, threads.lagoon, threads.azure);
}

function evening(w) {
  const row = w.place.objects.filter((o) => o.kind === 'light').sort((a, b) => a.x - b.x);
  for (let k = 1; k < row.length; k++) {
    const a = row[k - 1],
      b = row[k],
      span = b.x - a.x;
    if (span > 35 && Math.abs(a.y - b.y) < 5) {
      lanterns(
        w,
        a.x + 6,
        a.y - 23,
        span,
        Math.min(18, Math.round(span * 0.23)),
        threads.plum,
        ochre
      );
    }
  }
  for (const o of row)
    w.layer(
      'Evening mast',
      o.x + 1,
      o.y - 27,
      12,
      40,
      -908,
      (b) => post(b, 6, 1, 39, threads.plum),
      o
    );
  for (let x of [129, 391]) {
    w.layer('Coffee rugs', x, 247, 114, 61, -63000, (b) => {
      textile(b, 5, 3, 101, 52, threads.plum, threads.brick);
      textile(b, 21, 11, 68, 36, threads.brick, threads.lagoon);
    });
  }
  w.layer('Coffee canopy', 266, 289, 76, 55, -1050, (b) =>
    flysheet(b, 0, 10, 76, 27, 38, threads.plum, ochre, 1)
  );
}

function council(w) {
  w.layer('Council seating', 161, 224, 234, 70, -61000, (b) => {
    for (let i = 0; i < 5; i++)
      textile(b, i * 46 + 5, 2, 40, 60, i % 2 ? w.primary : w.accent, ochre);
  });
  const board = w.place.objects.find((o) => o.kind === 'board');
  if (board) counter(w, board, threads.indigo, linen);
  wornPath(w, [
    [410, 283],
    [439, 321],
    [500, 330],
  ]);
  w.layer('Cart standard', 445, 229, 12, 47, -1040, (b) => post(b, 6, 0, 44, w.primary));
  pennant(w, 451, 229, w.primary, null);
}

function souk(w) {
  const t = threads.brick,
    u = threads.lagoon;
  flagsAlong(w, 370, 229, 208, 23, t, u);
  terrace(w, 250, 235, 71, 92, u);
  terrace(w, 637, 228, 71, 60, t);
  w.layer('Camel pen awning', 350, 546, 68, 46, -1490, (b) =>
    flysheet(b, 0, 9, 68, 23, 34, threads.olive, t, 1)
  );
  for (let x of [233, 626]) striation(w, x, 386, 128, 36);
  for (let x of [259, 532]) field(w, x, 502, 121, 74, true);
}

function flagsAlong(w, x, y, width, drop, t, u) {
  w.layer('Street colours', x, y, width + 1, drop + 20, -1150, (b) =>
    flags(b, 0, 0, width, drop, t, u)
  );
}

function scholars(w) {
  wornPath(
    w,
    [
      [39, 234],
      [94, 229],
      [201, 244],
      [240, 253],
    ],
    12
  );
  wornPath(
    w,
    [
      [509, 258],
      [576, 243],
      [627, 218],
    ],
    12
  );
  for (let x of [65, 432]) {
    field(w, x, 406, 183, 114);
    wornPath(
      w,
      [
        [x + 37, 390],
        [x + 45, 456],
        [x + 82, 512],
      ],
      8
    );
  }
  for (const o of w.place.objects)
    if (o.kind === 'stand') {
      w.layer(
        'Reading shade',
        o.x - 16,
        o.y - 40,
        46,
        49,
        -1790,
        (b) => {
          post(b, 23, 15, 34, threads.lagoon);
          flysheet(b, 0, 10, 46, 15, 23, threads.lagoon, linen, 1);
        },
        o
      );
    }
  floralBorder(w, 244, 322, 265, threads.lagoon, threads.indigo);
}

const scenes = {
  souk,
  scholars,
  'market-arrival': yard,
  'provision-square': produce,
  'makers-court': makers,
  'exchange-plaza': exchange,
  'evening-square': evening,
  'council-court': council,
};
export function market(w) {
  if (w.world === 'market') approach(w);
  let index = 0;
  for (const o of w.place.objects) {
    if (o.kind === 'stall' || (o.kind === 'table' && w.place.id === 'exchange-plaza')) {
      counter(w, o, [threads.brick, threads.olive, threads.plum, threads.lagoon][index % 4], linen);
      index++;
    }
    if (
      o.kind === 'building' &&
      o.name !== 'house' &&
      !/mosque|minaret|grocery|kitchen|bakery|spice shop|house of/.test(o.name)
    ) {
      const left = o.x < w.width / 2;
      const t =
        w.world === 'market'
          ? [threads.brick, threads.olive, threads.lagoon][Math.floor(o.x / 64) % 3]
          : threads.lagoon;
      screen(w, o, o.frame[3] === 112 ? 1 : left ? 2 : 0, t);
    }
  }
  scenes[w.place.id]?.(w);
}
