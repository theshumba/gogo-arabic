import { paint as p } from './pixel.js';
import { textile } from './details.js';
import { dune, striation } from './landscape.js';
import { post, flags, pennant, flysheet } from './canvaswork.js';
import { wornPath, field } from './paths.js';

function arrivals(w) {
  const { layer, primary: t, accent: u } = w;
  layer('Cloth over the well', 115, 114, 119, 72, -1100, (b) => {
    flysheet(b, 0, 9, 118, 32, 91, t, u, 1);
    post(b, 6, 42, 15, t);
    for (const x of [85, 101]) post(b, x, 42, 29, t);
  });
  layer('Blankets out to air', 473, 172, 81, 46, -1020, (b) => {
    for (const x of [15, 63]) post(b, x, 0, 33, t);
    b.r(8, 2, 61, 2, p.walnut);
    textile(b, 12, 4, 22, 28, u, t);
    textile(b, 37, 4, 26, 23, t, u);
  });
  layer('Welcome mats', 174, 211, 89, 60, -63000, (b) => {
    textile(b, 6, 1, 75, 36, t, u);
    textile(b, 17, 34, 53, 22, u, t);
  });
  wornPath(w, [
    [91, 169],
    [156, 218],
    [285, 223],
  ]);
  wornPath(
    w,
    [
      [345, 143],
      [457, 226],
      [538, 242],
    ],
    8
  );
  striation(w, 357, 254, 97, 36);
  dune(w, 501, 373, 138, 55);
}

function herd(w) {
  const { layer, primary: t, accent: u } = w;
  layer('Four standards above the line', 47, 20, 210, 56, -1190, (b) => {
    for (let i = 0; i < 3; i++) flags(b, 9 + 64 * i, 7, 64, 18, i % 2 ? t : u, i % 2 ? u : t);
    for (let i = 0; i < 4; i++) post(b, 9 + 64 * i, 0, 53, i % 2 ? t : u);
  });
  wornPath(
    w,
    [
      [43, 104],
      [255, 102],
    ],
    15
  );
  for (const [x, y, width, height] of [
    [20, 239, 220, 186],
    [405, 292, 211, 146],
  ])
    field(w, x, y, width, height);
  wornPath(
    w,
    [
      [350, 179],
      [516, 168],
      [540, 170],
    ],
    10
  );
  striation(w, 380, 218, 120, 42);
  layer('Shade for the water carriers', 472, 106, 89, 61, -1200, (b) => {
    for (const x of [14, 75]) post(b, x, 26, 33, u);
    flysheet(b, 0, 10, 88, 21, 47, t, u, 1);
  });
}

function story(w) {
  const { layer, primary: t, accent: u } = w;
  // Four benches cradle the fire. A curved line of embroidered mats goes
  // around the original central rug, leaving a gap by the board.
  layer('Stories told on the outer ring', 67, 135, 201, 175, -100120, (b) => {
    const { oval, r, d, gem } = b;
    for (const [i, c] of [t[0], p.gilt, t[1], u[2], u[1], t[1], t[2]].entries())
      oval(100, 87, 98 - i * 3, 83 - i * 3, c);
    for (let k = 0; k < 24; k++) {
      const angle = (2 * Math.PI * k) / 24;
      const x = 100 + Math.round(89 * Math.cos(angle)),
        y = 87 + Math.round(74 * Math.sin(angle));
      gem(x, y, 6, p.gilt);
      gem(x, y, 5, t[1]);
      gem(x, y, 3, k % 2 ? u[3] : t[3]);
      d(x, y, p.ivory);
    }
    for (let y = 26; y < 147; y += 3) r(54, y, 92, 1, p.straw, 0.15);
  });
  layer('Story flags between the seats', 108, 128, 128, 54, -1030, (b) => {
    for (let x of [9, 118]) post(b, x, 0, 52, u);
    flags(b, 9, 3, 109, 17, t, u);
  });
  wornPath(w, [
    [270, 219],
    [353, 221],
    [416, 238],
  ]);
  striation(w, 348, 138, 134, 41);
  striation(w, 354, 363, 126, 39);
}

function packing(w) {
  const { layer, primary: t, accent: u } = w;
  layer('Saddle bags on their blankets', 380, 250, 164, 72, -59000, (b) => {
    for (let i = 0; i < 4; i++)
      textile(b, 5 + i * 40, 3 + (i % 2) * 13, 33, 50, i % 2 ? t : u, i % 2 ? u : t);
  });
  layer('Council mats', 68, 99, 118, 66, -60000, (b) => {
    textile(b, 6, 3, 104, 43, u, t);
    textile(b, 18, 39, 80, 21, t, u);
  });
  wornPath(w, [
    [350, 319],
    [421, 319],
    [510, 310],
  ]);
  wornPath(w, [
    [126, 157],
    [136, 215],
    [179, 287],
  ]);
  dune(w, 177, 59, 83, 44);
  dune(w, 562, 295, 73, 56);
  striation(w, 25, 339, 111, 52);
  layer('Tea by the departing fire', 127, 320, 115, 47, -61000, (b) =>
    textile(b, 6, 3, 104, 37, u, t)
  );
}

const places = {
  'camp-arrival': arrivals,
  'herd-gate': herd,
  'story-circle': story,
  'departure-circle': packing,
};
export function camp(w) {
  places[w.place.id]?.(w);
  for (const o of w.place.objects) {
    if (o.kind === 'building' && o.frame[2] >= 96)
      pennant(w, o.x + o.frame[2] - 11, o.y - 18, w.accent, o);
    if (o.kind === 'fire') {
      w.layer(
        'Ring of darkened stones',
        o.x - 13,
        o.y - 2,
        50,
        33,
        -32000,
        (b) => {
          const { oval } = b;
          oval(25, 19, 20, 11, p.walnut, 0.73);
          for (let i = 0; i < 12; i++) {
            const x = 25 + Math.round(Math.cos((i * Math.PI) / 6) * 20),
              y = 19 + Math.round(Math.sin((i * Math.PI) / 6) * 10);
            oval(x, y, 4, 3, p.walnut);
            oval(x - 1, y - 1, 3, 2, p.cedar);
            oval(x - 1, y - 2, 2, 1, p.straw);
          }
        },
        o
      );
    }
  }
}
