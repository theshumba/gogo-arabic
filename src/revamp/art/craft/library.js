import { paint as p, threads } from './pixel.js';
import { linen, flysheet, post, flags } from './canvaswork.js';
import { textile } from './details.js';
import { wornPath, field, terrace, mosaic } from './paths.js';
import { screen, lanterns, approach, archway, floralBorder } from './stone.js';
import { striation } from './landscape.js';

function books(b, x, y, t) {
  const { r, d, l } = b;
  r(x + 2, y + 1, 50, 30, p.walnut);
  for (const side of [-1, 1]) {
    const xx = side === -1 ? x + 3 : x + 27;
    r(xx, y, 22, 28, p.straw);
    r(xx, y + 1, 22, 25, p.ivory);
    l(xx, y + 1, xx + 21, y + 1, p.oak);
    for (let i = 5; i < 22; i += 4) {
      r(xx + 4, y + i, i === 21 ? 7 : 14, 1, t[1]);
      d(xx + 4, y + i + 1, p.straw);
    }
  }
  r(x + 25, y, 2, 30, t[1]);
  r(x + 32, y + 23, 4, 11, p.red);
  r(x + 32, y + 32, 2, 2, p.gilt);
}

function reading(w) {
  const { layer, primary: t, accent: u } = w;
  for (const x of [145, 463]) {
    layer('Pavement of the reading hall', x, 222, 71, 53, -60000, (b) => {
      textile(b, 3, 3, 65, 46, t, u);
      books(b, 8, 10, t);
    });
  }
  for (const [x, y] of [
    [118, 378],
    [490, 366],
  ])
    field(w, x, y, 108, 55);
  layer('Manuscripts under canvas', 375, 167, 51, 49, -1280, (b) => {
    for (let x of [15, 35]) post(b, x, 13, 35, t);
    flysheet(b, 0, 9, 51, 17, 26, t, linen, 1);
  });
  lanterns(w, 219, 51, 57, 11, t, u);
  lanterns(w, 413, 51, 61, 11, t, u);
  wornPath(w, [
    [55, 259],
    [137, 300],
    [280, 306],
  ]);
}

function binders(w) {
  for (const o of w.place.objects) {
    if (o.kind === 'rack') {
      w.layer(
        'Paper pegged to the rack',
        o.x,
        o.y,
        48,
        30,
        o.depth + 0.4,
        ({ r, d, rand }) => {
          for (let i = 6; i < 41; i += 10) {
            const h = rand(4) + 12;
            r(i, 6, 8, h, p.oak);
            r(i, 6, 7, h - 2, p.ivory);
            r(i + 2, 5, 2, 4, p.cedar);
            d(i + 2, 6, p.gilt);
            if (i % 3 === 0) r(i + 1, 10, 5, 1, p.straw);
          }
        },
        o
      );
    }
  }
  for (const x of [75, 459]) {
    w.layer('Cloth over the drying frames', x, 201, 122, 67, -1243, (b) => {
      for (const j of [10, 49, 73, 111]) post(b, j, 30, 37, w.primary);
      flysheet(b, 0, 10, 122, 30, 60, w.primary, linen, 1);
    });
  }
  terrace(w, 280, 354, 130, 66);
  w.layer('Book press insignia', 316, 367, 60, 42, -61000, (b) => books(b, 3, 4, w.primary));
  striation(w, 218, 397, 60, 42);
  striation(w, 426, 380, 80, 41);
}

function script(w) {
  for (const x of [84, 420]) {
    archway(w, x, 218, 74, w.primary);
    field(w, x - 43, 301, 162, 80);
    const colour = x < 100 ? threads.lagoon : threads.indigo;
    w.layer('Writing on the pavement', x - 4, 299, 82, 49, -64100, (b) => {
      textile(b, 3, 2, 75, 43, colour, w.primary);
      books(b, 13, 8, w.primary);
    });
  }
  floralBorder(w, 222, 198, 201);
  striation(w, 270, 301, 80, 55);
}

function observatory(w) {
  const { primary: t, accent: u } = w;
  mosaic(w, 132, 323, 59, t, u);
  w.layer('Bronze horizon arc', 85, 245, 106, 63, -1845, (b) => {
    const { r, d, l } = b;
    for (let x of [20, 82]) post(b, x, 19, 39, u);
    for (let i = -45; i <= 45; i++) {
      const yy = 47 - Math.round(42 * Math.sqrt(1 - (i / 45) ** 2));
      r(51 + i, yy, 1, 9, p.walnut);
      r(51 + i, yy + 1, 1, 6, p.oak);
      r(51 + i, yy + 1, 1, 1, p.gilt);
      if (i % 4 === 0) r(51 + i, yy + 2, 1, 4, p.walnut);
      if (i % 8 === 0) d(51 + i, yy + 6, p.ivory);
    }
    l(9, 37, 91, 37, p.timber);
  });
  wornPath(w, [
    [190, 325],
    [247, 253],
    [304, 253],
  ]);
  terrace(w, 424, 286, 108, 81, t);
  striation(w, 340, 352, 68, 28);
}

function roof(w) {
  // Inlaid rules avoid the rotating instruments and the horizon.
  const t = w.primary,
    u = w.accent;
  for (const x of [5, 232]) {
    w.layer('Brass edge of the roof', x, 63, 17, 129, -71200, ({ r, d, gem }) => {
      r(1, 0, 15, 129, t[0]);
      r(2, 1, 13, 127, p.straw);
      r(3, 2, 11, 125, t[1]);
      for (let y = 9; y < 124; y += 18) {
        gem(8, y, 5, p.gilt);
        gem(8, y, 4, u[2]);
        d(8, y, p.ivory);
        r(5, y + 9, 7, 1, p.oak);
      }
    });
  }
  w.layer('Brass ruler', 26, 165, 199, 16, -67200, ({ r, d }) => {
    r(0, 0, 199, 15, p.walnut);
    r(1, 1, 197, 12, p.oak);
    r(2, 2, 195, 10, t[1]);
    for (let x = 5; x < 196; x += 3) {
      const h = x % 9 === 5 ? 7 : 4;
      r(x, 2, 1, h, p.straw);
      d(x, 10, p.ivory);
    }
  });
}

function archive(w) {
  archway(w, 174, 203, 38, w.primary);
  for (const side of [-1, 1]) {
    const x = 312 + side * 62;
    w.layer('Conservation inlay', x - 36, 220, 71, 60, -64200, (b) => {
      textile(b, 3, 2, 65, 54, w.primary, w.accent);
      books(b, 8, 14, w.primary);
    });
  }
  for (const x of [163, 399]) {
    const y = 48;
    w.layer('Signs over the archive', x, y, 66, 39, -1580, (b) => {
      flags(b, 0, 0, 65, 12, w.primary, w.accent);
    });
  }
  striation(w, 34, 269, 63, 56);
  striation(w, 522, 264, 93, 49);
  wornPath(w, [
    [168, 326],
    [217, 334],
    [286, 361],
  ]);
}

const scenes = {
  'library-court': reading,
  'binders-yard': binders,
  'script-court': script,
  'observatory-court': observatory,
  'observatory-roof': roof,
  'archive-gate': archive,
};
export function library(w) {
  approach(w);
  for (const o of w.place.objects) {
    if (
      o.kind !== 'building' ||
      o.frame[3] > 90 ||
      o.name === 'house' ||
      o.name.includes('lodging')
    )
      continue;
    const style = /school|conservation|instrument|bookstall/.test(o.name)
      ? 1
      : /tea|courier|paper/.test(o.name)
        ? 2
        : 0;
    screen(w, o, style, style === 2 ? threads.lagoon : threads.indigo);
  }
  scenes[w.place.id]?.(w);
}
