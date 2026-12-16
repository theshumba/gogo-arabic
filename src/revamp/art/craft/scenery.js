import { paint as p, threads } from './pixel.js';
import { braid } from './details.js';
import { medallion } from './surfaces.js';

// Each of these patches sits under the map. Flowers and impressions do not
// change terrain, and only dry, open squares receive a footfall.
const feet = {
  'watch-ground': [
    [
      [6, 6],
      [14, 7],
      [23, 6],
      [31, 5],
    ],
    [
      [6, 6],
      [7, 14],
      [11, 20],
    ],
  ],
  'camp-arrival': [
    [
      [20, 5],
      [23, 7],
      [27, 8],
    ],
    [
      [20, 10],
      [14, 11],
      [9, 10],
      [6, 11],
    ],
  ],
  'herd-gate': [
    [
      [3, 6],
      [9, 7],
      [14, 6],
      [19, 6],
    ],
    [
      [20, 8],
      [23, 7],
      [26, 8],
    ],
  ],
  'story-circle': [
    [
      [19, 14],
      [14, 15],
      [10, 14],
    ],
    [
      [20, 12],
      [25, 11],
      [30, 9],
    ],
  ],
  'departure-circle': [
    [
      [18, 8],
      [13, 7],
      [8, 7],
    ],
    [
      [20, 15],
      [25, 17],
      [31, 19],
    ],
  ],
  'caravan-road': [
    [
      [25, 4],
      [26, 9],
      [24, 12],
    ],
    [
      [25, 19],
      [21, 20],
      [19, 22],
    ],
  ],
  'farm-square': [
    [
      [10, 23],
      [14, 25],
      [19, 25],
    ],
  ],
  'keepers-yard': [
    [
      [19, 16],
      [23, 14],
      [28, 13],
    ],
  ],
  'sorting-yard': [
    [
      [7, 8],
      [6, 13],
      [11, 16],
    ],
    [
      [25, 12],
      [31, 13],
      [32, 17],
    ],
  ],
  'mountain-arrival': [
    [
      [19, 13],
      [14, 14],
      [8, 13],
    ],
  ],
  'healer-court': [
    [
      [19, 13],
      [16, 12],
      [11, 10],
    ],
    [
      [20, 17],
      [23, 18],
      [28, 18],
    ],
  ],
  'hearth-lane': [
    [
      [11, 7],
      [12, 10],
      [14, 11],
    ],
  ],
  'weather-station': [
    [
      [19, 12],
      [24, 12],
      [29, 11],
    ],
    [
      [18, 14],
      [13, 16],
      [8, 13],
    ],
  ],
  'shelter-yard': [
    [
      [19, 12],
      [15, 13],
      [11, 12],
    ],
  ],
  'pass-gate': [
    [
      [21, 10],
      [26, 11],
      [31, 14],
    ],
  ],
  'travel-lane': [
    [
      [20, 14],
      [26, 14],
      [32, 14],
      [33, 19],
      [34, 22],
    ],
  ],
  boatyard: [
    [
      [19, 15],
      [23, 16],
      [25, 15],
    ],
  ],
  'binders-yard': [
    [
      [14, 13],
      [15, 16],
      [21, 17],
    ],
  ],
};
function wear(w) {
  const paths = feet[w.place.id];
  if (!paths) return;
  const { world, place, layer } = w,
    mountain = world === 'mountain';
  const off = new Set([...place.solid, ...place.water].map(([x, y]) => x + ',' + y));
  for (const path of paths)
    for (let n = 1; n < path.length; n++) {
      const [a, b] = path[n - 1],
        [c, d] = path[n];
      const x = Math.min(a, c),
        y = Math.min(b, d),
        count = Math.max(Math.abs(a - c), Math.abs(b - d));
      layer(
        'Worn path',
        x * 16,
        y * 16,
        (Math.abs(a - c) + 1) * 16,
        (Math.abs(b - d) + 1) * 16,
        -65700,
        (bp) => {
          const { oval, r, rand } = bp;
          for (let j = n === 1 ? 0 : 1; j <= count; j++) {
            const xx = Math.round(a + ((c - a) * j) / count),
              yy = Math.round(b + ((d - b) * j) / count);
            if (off.has(xx + ',' + yy)) continue;
            const px = (xx - x) * 16 + 7,
              py = (yy - y) * 16 + 7;
            oval(px + 1, py, 7, 6, mountain ? p.ivory : p.timber, 0.06);
            for (let i = 0; i < 2; i++) {
              const cx = px + rand(10) - 5,
                cy = py + rand(11) - 5;
              r(cx, cy, 2, 2, p.walnut, 0.38);
              r(cx + 1, cy + 2, 2, 1, p.ivory, 0.43);
            }
          }
        }
      );
    }
}
function scuff(w, x, y, rx, ry, tone, name = 'Sandy rise') {
  if (
    w.place.water.some(
      ([a, b]) => Math.abs(x - a * 16 - 8) < rx + 8 && Math.abs(y - b * 16 - 8) < ry + 8
    )
  )
    return;
  w.layer(name, x - rx, y - ry, rx * 2, ry * 2, -68700, (b) => {
    const { d, l, r, rand, oval } = b;
    oval(rx, ry, rx - 5, ry - 3, tone, 0.13);
    for (let i = 1; i < rx * 2 - 6; i++) {
      const k = Math.sin((i * Math.PI) / (rx * 2)),
        yy = ry - Math.round(k * ry * 0.58);
      const h = rand(4);
      d(i, yy, p.straw, 0.44);
      r(i, yy + h + 1, 1, 1 + Math.floor(k * 2), tone, 0.18);
      if (i % 3 === 0) d(i + 1, yy + 6, p.timber, 0.3);
    }
    for (let n = 0; n < 9; n++) {
      const xx = 7 + rand(2 * rx - 14),
        yy = ry + rand(ry - 2);
      l(xx, yy, xx + 2, yy, p.walnut, 0.24);
      d(xx, yy - 1, p.ivory, 0.56);
    }
  });
}
function flourishes(w) {
  const { place, layer, world } = w;
  const camp = world === 'camp' || place.id === 'caravan-road';
  if (camp) {
    for (const [x, y] of [
      [69, 24],
      [394, 181],
      [551, 377],
      [174, 273],
    ]) {
      scuff(w, x, y, 48, 12, p.ivory);
    }
    // Sand moves in short eddies across the open road.
    layer(
      'A drift of sand',
      Math.floor(place.width / 2) * 16 - 42,
      164,
      84,
      16,
      -56000,
      ({ d, r, rand }, i) => {
        for (let j = 0; j < 17; j++) {
          const x = (rand(80) + i * 3) % 80,
            y = rand(6) + 4 + Math.round(Math.sin((x - i) * 0.14) * 2);
          r(x, y, 1 + rand(3), 1, p.gilt, 0.65);
          d(x, y - 1, p.ivory, 0.48);
        }
      },
      null,
      8,
      4
    );
  }
  if (world === 'mountain') {
    const snowy = place.objects.filter((o) => o.name.includes('pine') && o.y <= 170);
    if (snowy.length) {
      const tree = snowy.at(-1),
        x = Math.max(0, Math.min(w.width - 64, tree.x - 16)),
        y = Math.max(0, tree.y - 4);
      layer(
        'A dusting of snow',
        x,
        y,
        64,
        52,
        tree.depth + 0.4,
        ({ rand, d }, i) => {
          for (let k = 0; k < 24; k++) {
            const x = rand(57) + Math.round(3 * Math.sin(i * 0.62)) + 3,
              y = (rand(52) + i * 2) % 52;
            d(x, y, p.frost, 0.8 * Math.sin((y * Math.PI) / 52));
          }
        },
        tree,
        8,
        4
      );
    }
  }
  for (const o of place.objects) {
    if (o.name === 'well' || o.name === 'the camp well') {
      layer(
        'Sand darkened by the well',
        o.x - 8,
        o.y + 30,
        56,
        24,
        -65800,
        ({ rand, oval, d }) => {
          for (let i = 0; i < 18; i++) {
            const x = 6 + rand(44),
              y = 4 + rand(14);
            oval(x, y, 3 + rand(4), 2 + rand(2), p.walnut, 0.12);
            d(x + 1, y, p.sky, 0.56);
          }
        },
        o
      );
    }
    if (
      o.name === 'the source' ||
      (o.kind === 'water' && o.name === 'stream' && o.frame[2] > 128)
    ) {
      layer(
        'Bright water at the stones',
        o.x + 8,
        o.y + 3,
        60,
        9,
        o.depth + 0.3,
        ({ rand, r }, i) => {
          for (let j = 0; j < 8; j++)
            r((rand(49) + i * 2) % 52, rand(9), rand(4) + 1, 1, p.ivory, 0.63);
        },
        o,
        5,
        4
      );
    }
  }
}
function source(w) {
  const { layer } = w;
  // The two existing banks leave the centre strip entirely open to water.
  for (const x of [64, 352])
    for (const y of [199, 224]) {
      layer('Water mint on the bank', x, y, 223, 9, -65800, ({ d, r, rand }) => {
        for (let i = 0; i < 222; i++) {
          const yy = y === 199 ? 7 : 0;
          r(i, yy, 1, 2, p.walnut, 0.58);
          d(i, yy + 1, p.straw, 0.68);
          if (i % 27 > 17) {
            const n = rand(4) + 2,
              k = rand(3) + 3;
            r(i, n, 1, k, p.grass);
            r(i, n - 1, 1, 3, p.leaf);
            if (i % 3 === 0) d(i, n - 1, p.ivory);
          }
        }
      });
    }
  layer(
    'Bubbling spring',
    555,
    210,
    20,
    11,
    -51000,
    ({ r, d, rand }, i) => {
      for (let j = 0; j < 7; j++) {
        const x = 3 + rand(13),
          y = 9 - ((i + j) % 6);
        d(x, y, p.ivory);
        r(x - 1, y + 1, 3, 1, p.mist, 0.71);
      }
    },
    null,
    6,
    5
  );
}
function crops(w) {
  const { place, layer } = w;
  const rows =
    place.id === 'harvest-green'
      ? [
          [32, 32, 224, 144, false],
          [384, 32, 224, 112, false],
        ]
      : [
          [32, 48, 192, 80, true],
          [400, 48, 192, 80, false],
        ];
  for (const [x, y, width, height, green] of rows) {
    // Use narrow strips of seed heads to preserve the original field texture.
    for (let j = 0; j < height - 6; j += 26) {
      layer(
        green ? 'Tender shoots' : 'Wheat by the verge',
        x + 4,
        y + j,
        width - 8,
        10,
        -65500,
        ({ d, r, l, rand }) => {
          for (let i = 1; i < width - 14; i += 3 + rand(4)) {
            const yy = rand(3) + 1;
            l(i, yy, i + 1, 8, green ? p.grass : p.timber, 0.52);
            r(i - 1, yy + 1, 3, 3, green ? p.leaf : p.oak, 0.88);
            r(i, yy, 1, 4, green ? p.lemon : p.straw);
            if (rand(3) === 1) d(i - 1, yy, p.ivory);
          }
        }
      );
    }
  }
}
function lettering(w) {
  const { layer, place, primary: t } = w;
  for (const o of place.objects.filter((o) => o.name === 'practice board')) {
    layer(
      'Chalk tray',
      o.x + 1,
      o.y + 14,
      16,
      5,
      o.depth + 0.15,
      ({ r }) => {
        r(0, 1, 16, 3, p.walnut);
        r(1, 1, 14, 1, p.straw);
        r(2, 0, 5, 1, p.ivory);
        r(10, 0, 3, 2, t[2]);
      },
      o
    );
  }
}
function frames(w) {
  for (const o of w.place.objects) {
    if (o.name === 'sewing frame' || o.name === 'weaving frame') {
      // The finished carpet is already present in the story export.
      if (o.when && !o.when.startsWith('!')) continue;
      w.layer(
        'Shuttle and first rows',
        o.x + 6,
        o.y + 24,
        52,
        10,
        o.depth + 0.2,
        (b) => {
          braid(b, 0, 3, 52, w.accent, w.primary);
          b.r(19, 0, 12, 3, p.walnut);
          b.r(20, 0, 10, 1, p.oak);
          b.r(24, 0, 4, 1, p.ivory);
        },
        o
      );
    }
  }
}
function foldedShade(w) {
  const shades = w.place.objects.filter((o) => o.kind === 'shade');
  const panels = [
    threads.brick,
    threads.plum,
    threads.lagoon,
    threads.azure,
    threads.pine,
    threads.olive,
  ];
  for (const [n, o] of shades.entries()) {
    w.layer(
      'Tassels on ' + o.name,
      o.x + 3,
      o.y + 4,
      o.frame[2] - 6,
      15,
      o.depth + 0.23,
      ({ r, d }, i) => {
        const width = o.frame[2] - 6,
          t = panels[n % panels.length];
        for (let x = 0; x < width; x++) {
          const y = Math.round(Math.sin((x * Math.PI) / width) * 3) + 3;
          r(x, y, 1, 3, t[1]);
          d(x, y, t[3]);
          if (x % 7 === 2) {
            const k = Math.round(Math.sin(n + x + i));
            r(x, y + 2, 1, 3, p.walnut);
            r(x + k, y + 5, 2, 2, p.straw);
          }
        }
      },
      o,
      4,
      3
    );
  }
}
function lamps(w) {
  const poles = w.place.objects.filter((o) => o.kind === 'light');
  for (let i = 1; i < poles.length; i++) {
    const a = poles[i - 1],
      b = poles[i];
    if (a.y !== b.y || b.x < a.x || b.x - a.x > 112) continue;
    const width = b.x - a.x;
    w.layer(
      'Strings of linen between lamps',
      a.x + 7,
      a.y + 3,
      width,
      18,
      -1200,
      ({ r, d }, j) => {
        for (let k = 0; k < width; k++) {
          const y = Math.round(Math.sin((k * Math.PI) / width) * 8);
          d(k, y, p.timber);
          if (k % 16 === 8) {
            const tone = k % 32 === 8 ? threads.lagoon : threads.brick;
            for (let dx = -2; dx <= 2; dx++)
              r(k + dx, y + 1, 1, 6 - Math.abs(dx) + Math.round(Math.sin(k + j)), tone[2]);
            d(k, y + 2, p.gilt);
          }
        }
      },
      a,
      4,
      3
    );
  }
}
function clinic(w) {
  const door = w.place.doors.find((o) => o.to === 'clinic');
  if (!door) return;
  w.layer(
    'White limestone steps',
    door.x * 16 - 10,
    door.y * 16 + 16,
    36,
    16,
    -54000,
    ({ r, d }) => {
      for (let i = 0; i < 3; i++) {
        const x = 4 - 2 * i;
        r(x, 5 * i, 36 - 2 * x, 5, p.timber);
        r(x + 1, 5 * i, 34 - 2 * x, 4, p.ivory);
        r(x + 1, 5 * i + 3, 34 - 2 * x, 1, p.straw);
        d(x + 4, 5 * i + 1, p.frost);
      }
    }
  );
}
function grandHall(w) {
  const { place, layer, width, primary: t, accent: u } = w;
  const o = place.objects.find((o) => o.kind === 'building' && o.frame[2] >= 176);
  if (!o) return;
  const centre = o.x + o.frame[2] / 2,
    base = o.y + o.frame[3];
  const palace = place.id === 'audience-court';
  const length = palace ? 182 : place.id === 'archive-gate' ? 98 : 60;
  const tone = palace ? threads.plum : t;
  layer('Processional path', centre - 23, base, 46, length, -63200, ({ r, d, gem }) => {
    for (let j = 0; j < length; j++) {
      const fade = Math.min(1, (length - j) / 22);
      r(1, j, 44, 1, tone[1], 0.78 * fade);
      for (const x of [3, 40]) {
        r(x, j, 3, 1, u[3], 0.8 * fade);
        d(x + 1, j, p.gilt, fade);
      }
    }
    r(0, 0, 46, 4, p.walnut, 0.64);
    for (let j = 12; j < length - 16; j += 27) {
      gem(23, j, 10, t[1]);
      gem(23, j, 8, p.straw);
      gem(23, j, 7, u[2]);
      gem(23, j, 3, t[4]);
      for (let x of [10, 36]) gem(x, j, 2, p.ivory);
    }
    r(2, 0, 42, 1, p.straw);
  });
  if (!palace) return;
  for (const x of [34, width - 40]) {
    layer('Outer paving of the audience court', x, 181, 6, 246, -64500, ({ r, gem }) => {
      r(0, 0, 6, 246, u[1]);
      r(2, 0, 1, 246, u[3]);
      for (let y = 5; y < 243; y += 10) gem(3, y, 2, p.gilt);
    });
  }
}
export function scenery(w) {
  wear(w);
  flourishes(w);
  foldedShade(w);
  frames(w);
  switch (w.place.id) {
    case 'script-court':
      lettering(w);
      break;
    case 'evening-square':
      lamps(w);
      break;
    case 'canal-junction':
      source(w);
      break;
    case 'healer-court':
      clinic(w);
      break;
    case 'farm-square':
    case 'harvest-green':
      crops(w);
      break;
    case 'library-court':
    case 'archive-gate':
    case 'audience-court':
      grandHall(w);
      break;
    case 'travel-lane':
      w.layer('Tiled wind rose at the junction', 287, 191, 66, 66, -61800, (b) =>
        medallion(b, 33, 33, 29, threads.azure, threads.brick)
      );
      break;
  }
}
