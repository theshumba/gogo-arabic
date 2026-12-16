import { paint as p, threads } from './pixel.js';
import { textile, smallShip, braid } from './details.js';
import { flags, post, flysheet, tent, pennant, ochre, linen } from './canvaswork.js';
import { dune, striation } from './landscape.js';

import { summit } from './highlands.js';
import { camp } from './camps.js';
import { coast, rope } from './coast.js';

import { farm } from './farmland.js';
import { market } from './market.js';
import { library } from './library.js';
import { palace } from './palace.js';

function gallery(w, o, t, u) {
  const span = o.frame[2];
  // The west palm grows immediately behind the wall. Both canopies go
  // behind the walker, with the western one ending before the trunk.
  const bay = o.x < 300 ? 41 : span;
  w.layer(
    'Canvas arcade',
    o.x - 3,
    o.y - 50,
    bay + 6,
    60,
    -1110,
    (b) => {
      flysheet(b, 0, 10, bay + 6, 24, Math.floor(bay / 2) + 3, t, u, 1);
      for (const x of bay < 50 ? [8, bay - 3] : [8, bay / 2 + 3, bay - 3]) post(b, x, 38, 20, t);
      b.r(5, 40, bay - 4, 2, p.walnut);
      b.r(6, 40, bay - 6, 1, p.straw);
    },
    o
  );
  w.layer(
    'Arcade shadow',
    o.x + 3,
    o.y + 10,
    span + 25,
    21,
    -54000,
    ({ r }) => {
      for (let j = 0; j < 16; j++) r(j, j, span, 1, p.shade, j < 13 ? 0.24 : 0.14);
    },
    o
  );
  w.layer(
    'Salt worn wall',
    o.x,
    o.y,
    span,
    20,
    o.depth + 0.7,
    (b) => {
      const { r, d, rand } = b;
      r(0, 2, span, 3, t[0]);
      r(0, 2, span, 1, linen[3]);
      r(0, 15, span, 4, p.timber, 0.59);
      for (let i = 0; i < span; i += 7) {
        r(i, 6, 1, 4, p.timber, 0.43);
        r(i + 3, 11, 1, 6, p.timber, 0.43);
        r(i + 1, 15, rand(4), 1, p.straw);
        d(i, 13, p.walnut, 0.42);
      }
      for (const x of [1, span / 2 - 4, span - 9]) {
        r(x, 0, 8, 19, t[0]);
        r(x + 1, 1, 6, 17, p.cedar);
        r(x + 1, 1, 4, 17, p.straw);
        r(x, 0, 8, 3, t[1]);
        r(x + 1, 0, 6, 1, t[3]);
      }
    },
    o
  );
}

function harbour(w) {
  const { layer, primary: t, accent: u } = w;
  for (const o of w.place.objects) {
    if (o.kind === 'wall') gallery(w, o, u, t);
  }
  // Stepped stone shore on the warehouse side of the road.
  layer('Sea wall paving', 349, 102, 52, 246, -88000, ({ r, d, rand }) => {
    for (let j = 0; j < 30; j++) {
      const x = 4 + rand(3);
      r(x, j * 8, 52 - x, 8, p.timber, 0.26);
      for (let k = x + (j % 2) * 7; k < 52; k += 15) {
        r(k, j * 8, 14, 7, p.ivory, 0.32);
        r(k, j * 8, 12, 1, p.ivory, 0.38);
        d(k + 3, j * 8 + 2, p.timber, 0.33);
      }
    }
    r(45, 0, 7, 246, u[0], 0.66);
    r(46, 0, 5, 246, u[2], 0.82);
    for (let y = 4; y < 246; y += 7) r(47, y, 3, 2, p.ivory, 0.8);
  });
  for (const [from, to, dy] of [
    [135, 529, 156],
    [214, 535, 263],
    [296, 568, 343],
    [344, 583, 352],
  ])
    rope(w, 504, from, to, dy);
  layer('Flagstones set into the slip', 286, 94, 68, 64, -63500, (b) => {
    const { r, d, gem } = b;
    for (let y = 1; y < 61; y += 10)
      for (let x = 2; x < 66; x += 11) {
        r(x, y, 10, 9, p.ivory, 0.55);
        r(x, y + 8, 10, 1, p.walnut, 0.32);
      }
    for (const [c, i] of [
      [t[1], 28],
      [p.gilt, 26],
      [u[1], 24],
      [u[2], 21],
    ])
      gem(34, 30, i, c);
    smallShip(b, 34, 35, t);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 20; j++) d(24 + j, 38 + 2 * i + Math.round(Math.sin(j * 0.65)), p.mist);
    for (let j = 0; j < 18; j++) r(4, 2 + j * 4, 60, 1, p.walnut, 0.14);
  });
  for (const [x, y, ww, hh] of [
    [5, 73, 116, 35],
    [157, 36, 57, 34],
    [270, 326, 48, 29],
    [353, 386, 83, 37],
  ])
    striation(w, x, y, ww, hh);
}

function caravan(w) {
  const { layer } = w,
    t = threads.mulberry,
    u = threads.lagoon;
  for (const o of w.place.objects) {
    if (o.kind === 'stone') {
      const h = o.frame[3];
      layer(
        'Strapped waystone',
        o.x - 3,
        o.y,
        26,
        h,
        o.depth + 0.7,
        (b) => {
          const { r, gem, d } = b;
          r(3, 10, 20, 10, t[0]);
          r(4, 11, 18, 7, t[2]);
          for (let i = 0; i < 3; i++) b.l(4, 10 + 2 * i, 22, 13 + 2 * i, p.straw);
          r(6, 18, 14, h - 22, t[0]);
          r(7, 18, 11, h - 24, u[2]);
          for (let i = 20; i < h - 6; i += 4) d(8, i, p.ivory);
          gem(13, 26, 5, t[1]);
          gem(13, 26, 4, p.gilt);
          gem(13, 26, 2, t[2]);
          for (let i = 7; i < 18; i += 3) r(i, h - 6, 1, 4, p.gilt);
        },
        o
      );
    }
    if (o.kind === 'shade') {
      const size = o.frame[2];
      layer(
        'Open coffee pavilion',
        o.x - 3,
        o.y - 20,
        size + 6,
        40,
        -1200,
        (b) => flysheet(b, 0, 10, size + 6, 15, size / 2 + 3, u, ochre, 2),
        o
      );
      layer(
        'Tie downs',
        o.x,
        o.y,
        size,
        33,
        o.depth + 0.3,
        (b) => {
          for (const x of [4, size - 5]) post(b, x, 4, 27, t);
        },
        o
      );
    }
  }
  for (const [x, y, span, fall] of [
    [344, 15, 112, 21],
    [328, 73, 144, 26],
  ]) {
    layer('Caravan colours', x, y, span + 1, fall + 17, -1090, (b) =>
      flags(b, 0, 0, span, fall, t, u)
    );
    layer('Streamers on the sand', x + 11, y + 43, span, fall + 9, -58000, ({ r }) => {
      for (let i = 0; i < span; i++) {
        const f = i / span;
        r(i, Math.round(fall * 4 * f * (1 - f)), 1, 2 + (i % 14 < 9 ? 4 : 0), p.walnut, 0.16);
      }
    });
  }
  layer('Runners at the start of the trail', 368, 102, 64, 60, -48000, (b) => {
    textile(b, 6, 6, 51, 32, t, u);
    textile(b, 8, 34, 50, 19, u, t);
  });
  layer('The well canopy', 295, 278, 52, 56, -1010, (b) => {
    for (const x of [12, 40]) post(b, x, 25, 28, u);
    flysheet(b, 0, 10, 52, 17, 26, t, u, 2);
  });
  for (const [x, y, ww, hh] of [
    [124, 28, 168, 64],
    [553, 25, 165, 44],
    [611, 76, 138, 41],
    [2, 93, 103, 52],
    [114, 234, 108, 38],
    [578, 189, 162, 36],
    [199, 420, 174, 52],
    [352, 408, 107, 43],
  ]) {
    dune(w, x, y, ww, hh);
    striation(w, x + 10, Math.floor(y + hh * 0.75), ww - 20, 24);
  }
}

function weavers(w) {
  const { layer } = w,
    t = threads.mulberry,
    u = threads.lagoon;
  // The arched rug is on the pavement, to the left of the working loom.
  layer('Trial piece, turning the corner', 267, 168, 106, 138, -45000, (b) => {
    const { r, d, gem } = b;
    textile(b, 6, 5, 94, 126, u, t);
    for (let y = 0; y < 112; y++) {
      const ww = Math.min(38, Math.round(6 * Math.sqrt(y)));
      r(53 - ww, 12 + y, ww * 2 + 1, 1, t[1]);
      r(56 - ww, 12 + y, Math.max(0, ww * 2 - 5), 1, t[2]);
      if (y % 3 === 0) r(56 - ww, 12 + y, Math.max(0, ww * 2 - 5), 1, p.gilt, 0.19);
    }
    for (const [x, y, radius] of [
      [53, 69, 30],
      [53, 30, 10],
      [53, 108, 10],
      [26, 42, 8],
      [80, 42, 8],
      [26, 96, 8],
      [80, 96, 8],
    ]) {
      const colors = [p.gilt, t[1], u[3], u[1], p.ivory, t[2], p.gilt];
      colors.forEach((c, i) => gem(x, y, Math.round(radius * (1 - i * 0.145)), c));
    }
    for (let x = 16; x < 94; x += 6) {
      d(x, 124, p.ivory);
      d(x, 9, p.ivory);
    }
    for (let j = 0; j < 10; j++) r(10, 7 + j * 12, 86, 1, p.walnut, 0.29);
  });
  for (const o of w.place.objects) {
    if (o.kind === 'dye' || o.kind === 'laundry') {
      const y = o.y - 35,
        x = o.x;
      const colours =
        o.x > 400
          ? [threads.plum, u, ochre]
          : o.x === 144
            ? [t, threads.brick, ochre]
            : [threads.indigo, u, threads.olive];
      layer(
        'Hanks on the high rail',
        x,
        y,
        48,
        44,
        -1140,
        (b) => {
          const { r, d, gem } = b;
          for (const j of [3, 44]) post(b, j, 0, 43, u);
          r(1, 3, 46, 4, p.ink);
          r(2, 4, 44, 1, p.oak);
          for (let n = 0; n < 3; n++) {
            const c = colours[n],
              xx = 7 + 12 * n,
              yy = 5;
            for (let i = 0; i < 10; i++) {
              const h = 20 + Math.round(3 * Math.sin(i * 0.52)) + n * 3;
              r(xx + i, yy, 1, h, c[1]);
              if (i % 5) r(xx + i, yy, 1, h - 2, c[i % 5 === 1 ? 3 : 2]);
              d(xx + i, yy + h - 4, p.gilt);
              if (i % 3) r(xx + i, yy + h, 1, 3, c[2]);
            }
            gem(xx + 5, yy + 8, 3, c[1]);
            gem(xx + 5, yy + 8, 2, c[3]);
            d(xx + 5, yy + 8, p.ivory);
          }
        },
        o
      );
    }
  }
  layer('Shade above the loom', 380, 141, 72, 48, -1300, (b) =>
    flysheet(b, 0, 10, 72, 26, 36, u, threads.plum, 2)
  );
  layer('Pattern samples', 175, 230, 87, 61, -59000, (b) => {
    textile(b, 11, 5, 57, 31, threads.plum, u);
    textile(b, 31, 28, 50, 24, threads.indigo, ochre);
  });
  layer('Sun bleached warp', 385, 243, 69, 61, -59000, (b) => {
    textile(b, 4, 2, 59, 53, linen, t);
    braid(b, 8, 9, 51, t, u);
    braid(b, 8, 40, 51, t, u);
  });
  for (const [x, y, ww, hh] of [
    [4, 121, 114, 21],
    [160, 74, 111, 43],
    [393, 66, 81, 32],
    [498, 116, 129, 43],
    [170, 340, 94, 33],
    [366, 325, 99, 32],
  ])
    striation(w, x, y, ww, hh);
}

function watch(w) {
  const { layer } = w,
    t = threads.lagoon,
    u = threads.brick;
  for (const [x, y, ww, hh] of [
    [0, 15, 179, 72],
    [53, 49, 147, 50],
    [68, 72, 113, 51],
    [425, 17, 214, 62],
    [450, 52, 180, 57],
    [481, 83, 116, 39],
    [5, 146, 163, 55],
    [435, 110, 112, 61],
    [538, 123, 100, 63],
    [465, 368, 158, 55],
    [51, 372, 148, 57],
  ]) {
    dune(w, x, y, ww, hh, true);
    striation(w, x + 6, y + Math.floor(hh * 0.7), ww - 9, 20);
  }
  // A flat stone bearing dial and the same points from the tent chart.
  layer('Bearings of the night watch', 243, 146, 155, 134, -52000, (b) => {
    const { r, d, gem, oval, l, rand } = b;
    for (const [h, c] of [
      [63, p.walnut],
      [61, p.ivory],
      [58, p.oak],
      [56, p.timber],
      [53, p.gilt],
      [50, p.walnut],
      [48, t[2]],
      [43, t[1]],
    ])
      oval(77, 67, h + 9, h, c, 0.86);
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24,
        x = Math.cos(a),
        y = Math.sin(a);
      l(
        77 + Math.round(x * 64),
        67 + Math.round(y * 55),
        77 + Math.round(x * 69),
        67 + Math.round(y * 60),
        p.walnut,
        0.61
      );
      if (i % 3 === 0) gem(77 + Math.round(x * 57), 67 + Math.round(y * 48), 3, p.gilt);
    }
    for (const j of [1, 3, 5, 7, 0, 2, 4, 6]) {
      const angle = ((Math.floor(j / 2) + (j % 2 ? 0.5 : 0)) * Math.PI) / 2;
      const dx = Math.cos(angle),
        dy = Math.sin(angle),
        length = j % 2 === 0 ? 42 : 29;
      for (let i = 0; i < length; i++) {
        const size = Math.ceil((length - i) * 0.23);
        const x = 77 + Math.round(dx * i * 1.24),
          y = 67 + Math.round(dy * i);
        for (let k = -size; k <= size; k++) {
          r(
            x - dy * k,
            y + dx * k,
            2,
            2,
            k === -size || k === size ? p.ink : k < 0 ? p.ivory : j === 6 ? u[2] : p.oak
          );
        }
      }
    }
    for (let j = 0; j < 5; j++)
      gem(77, 67, 11 - 2 * j, [p.walnut, p.straw, u[2], u[1], p.ivory][j]);
    for (let i = 0; i < 250; i++) d(27 + rand(100), 28 + rand(78), rand(2) ? p.ivory : p.ink, 0.18);
    for (let y = 18; y < 120; y += 10) r(45, y, 66, 1, p.walnut, 0.18);
  });
  for (const [x, y, toX, toY] of [
    [111, 92, 266, 174],
    [519, 76, 369, 173],
    [165, 334, 271, 260],
    [448, 312, 368, 261],
  ]) {
    const left = Math.min(x, toX),
      top = Math.min(y, toY);
    w.layer(
      'Sightline',
      left - 4,
      top - 4,
      Math.abs(toX - x) + 8,
      Math.abs(toY - y) + 8,
      -55000,
      ({ gem, d }) => {
        for (let j = 0; j < 15; j++) {
          const i = j / 15,
            xx = Math.round(x + (toX - x) * i) - left + 4,
            yy = Math.round(y + (toY - y) * i) - top + 4;
          gem(xx, yy, j % 4 === 0 ? 3 : 2, p.cedar);
          d(xx, yy, p.ivory);
        }
      }
    );
  }
  layer('Night signal mast', 502, 17, 30, 64, -1400, (b) => {
    post(b, 12, 0, 57, t);
    b.r(0, 16, 26, 2, p.walnut);
    b.l(0, 16, 12, 22, p.timber);
    b.l(26, 16, 12, 22, p.timber);
    for (const x of [4, 22]) {
      b.r(x - 1, 17, 1, 6, p.walnut);
      b.r(x - 4, 23, 7, 12, t[0]);
      b.r(x - 3, 24, 5, 9, p.straw);
      b.r(x - 2, 24, 2, 9, p.ivory);
      b.r(x - 4, 31, 7, 1, p.cedar);
    }
  });
  pennant(w, 516, 18, u);
}
const scenes = {
  'harbour-quay': harbour,
  'watch-ground': watch,
  'weavers-court': weavers,
  'caravan-road': caravan,
};
export function district(w) {
  for (const o of w.place.objects) {
    if (o.kind === 'building' && o.frame[3] === 48 && o.name.includes('tent')) tent(w, o);
  }
  if (w.world === 'coast') coast(w);
  if (w.world === 'camp') camp(w);
  if (w.world === 'mountain') summit(w);
  if (w.world === 'farm') farm(w);
  if (w.world === 'market' || (w.world === 'oasis' && w.place.id !== 'caravan-road')) market(w);
  if (w.world === 'library') library(w);
  if (w.world === 'palace') palace(w);
  scenes[w.place.id]?.(w);
}
