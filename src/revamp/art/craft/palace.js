import { paint as p, threads } from './pixel.js';
import { post, linen, flysheet, pennant } from './canvaswork.js';
import { braid, letter, textile } from './details.js';
import { field, mosaic } from './paths.js';
import { approach, floralBorder, cupola, screen, lanterns } from './stone.js';

function fountainCourt(w, o) {
  const width = o.frame[2];
  const cx = o.x + width / 2,
    cy = o.y + o.frame[3] - 13;
  // Tile ribbons branch off from the existing fountain. The blue is a
  // repeat of the basin rim, broken by grout so it reads as dry paving.
  mosaic(w, cx, cy, 44, w.accent, threads.lagoon);
  w.layer(
    'Glazed stars around the basin',
    cx - 61,
    cy - 27,
    123,
    53,
    -58500,
    (b) => {
      for (let x of [12, 110]) {
        b.gem(x, 26, 12, w.primary[0]);
        b.gem(x, 26, 11, p.gilt);
        b.gem(x, 26, 9, w.primary[2]);
        b.gem(x, 26, 7, w.accent[1]);
        b.gem(x, 26, 4, p.ivory);
        b.d(x, 26, p.cedar);
      }
    },
    o
  );
}

function audience(w) {
  const t = w.primary,
    u = w.accent;
  for (const o of w.place.objects) {
    if (o.kind === 'tower') {
      w.layer(
        'Roof and carved balcony',
        o.x - 7,
        o.y - 31,
        46,
        83,
        o.depth + 0.9,
        (b) => {
          const { r, d } = b;
          r(10, 27, 26, 53, p.walnut);
          r(11, 27, 24, 53, p.ivory);
          r(30, 27, 5, 53, p.oak);
          for (let i = 0; i < 3; i++) {
            const x = 15 + i * 6;
            r(x, 41, 4, 17, t[0]);
            r(x, 40, 3, 13, t[1]);
            d(x + 1, 43, p.gilt);
          }
          cupola(b, 23, 34, 19, t);
          r(5, 60, 36, 14, p.walnut);
          for (let i = 0; i < 8; i++) r(7 + i * 4, 61, 2, 13, p.straw);
          braid(b, 3, 68, 40, t, u);
        },
        o
      );
    }
    if (o.kind === 'flag') pennant(w, o.x + 3, o.y - 10, t, o);
  }
  floralBorder(w, 145, 341, 101, u, t);
  floralBorder(w, 365, 341, 101, u, t);
  w.layer('Roof of the audience hall', 269, 0, 86, 67, -1330, (b) => {
    b.r(8, 47, 70, 20, p.walnut);
    b.r(9, 49, 68, 18, p.ivory);
    cupola(b, 43, 49, 36, u);
    braid(b, 7, 53, 72, u, t);
  });
}

function gallery(w) {
  let i = 0;
  for (const o of w.place.objects) {
    if (o.kind !== 'shade') continue;
    const t = [
      threads.plum,
      threads.azure,
      threads.lagoon,
      threads.indigo,
      threads.mulberry,
      threads.olive,
    ][i++];
    w.layer(
      'Manuscript canopy',
      o.x - 2,
      o.y - 28,
      52,
      40,
      -1050,
      (b) => flysheet(b, 0, 10, 52, 17, 26, t, linen, 1),
      o
    );
    w.layer(
      'Painted weights',
      o.x,
      o.y,
      48,
      32,
      o.depth + 0.5,
      (b) => {
        for (const x of [4, 43]) post(b, x, 0, 31, t);
      },
      o
    );
    w.layer('Gallery tilework', o.x, o.y + 40, 48, 49, -57000, (b) => {
      textile(b, 4, 3, 39, 40, t, w.primary);
      letter(b, 18, 19, t);
    });
  }
  for (let x of [100, 403]) {
    lanterns(w, x, 145, 133, 13, w.primary, w.accent);
    for (const dx of [0, 133])
      w.layer('Canopy tie', x + dx, 143, 2, 38, -1070, (b) => b.r(0, 0, 2, 38, p.walnut));
  }
}

function chancery(w) {
  w.layer('Despatch bags on the stand', 480, 184, 78, 68, -760, (b) => {
    for (let j of [24, 56]) post(b, j, 20, 46, w.primary);
    flysheet(b, 0, 10, 78, 21, 39, w.accent, w.primary, 1);
    for (let j = 0; j < 3; j++) letter(b, 19 + j * 15, 48, w.primary);
    b.r(20, 55, 38, 2, p.walnut);
  });
  for (let x of [105, 399]) floralBorder(w, x, 178, 131);
  w.layer('Seal of the letter desk', 396, 285, 95, 42, -58000, (b) => {
    textile(b, 4, 3, 85, 35, w.accent, w.primary);
    for (let j = 0; j < 3; j++) letter(b, 23 + j * 19, 16, w.primary);
  });
}

function gardens(w) {
  field(w, 42, 52, 180, 140);
  field(w, 406, 80, 144, 121);
  field(w, 110, 276, 130, 129);
  field(w, 358, 278, 170, 117);
  w.layer('Shade through the trellis', 171, 165, 57, 59, -1800, (b) => {
    const { r, d, rand, oval } = b;
    for (let x of [23, 34]) post(b, x, 12, 47, w.primary);
    r(3, 14, 51, 3, p.walnut);
    for (let i = 0; i < 40; i++) {
      const x = 5 + rand(47),
        y = 3 + rand(15);
      oval(x, y + 2, 6, 4, p.grass);
      oval(x, y, 5, 3, p.leaf);
      r(x - 1, y - 1, 3, 1, p.lemon);
      if (!rand(4)) d(x + 2, y, p.ivory);
    }
  });
  w.layer('Keeper canopy', 493, 305, 54, 42, -1040, (b) =>
    flysheet(b, 0, 10, 54, 24, 27, threads.olive, w.primary, 1)
  );
  for (const x of [59, 398]) floralBorder(w, x, 243, 145, threads.olive, w.accent);
}

function consultation(w) {
  w.layer('A place in the shade', 77, 279, 54, 43, -890, (b) =>
    flysheet(b, 0, 10, 54, 19, 27, w.primary, linen, 1)
  );
  w.layer('Council runners', 392, 222, 74, 125, -59000, (b) => {
    textile(b, 3, 5, 64, 113, w.primary, w.accent);
    for (let i = 0; i < 3; i++) {
      b.gem(35, 27 + i * 34, 14, w.accent[1]);
      b.gem(35, 27 + i * 34, 11, p.gilt);
      b.gem(35, 27 + i * 34, 8, w.primary[2]);
      b.gem(35, 27 + i * 34, 4, p.ivory);
    }
  });
  floralBorder(w, 384, 167, 191);
  floralBorder(w, 100, 349, 142);
}

function gate(w) {
  w.layer('Pearl crown of the gate', 285, 10, 70, 55, -1080, (b) => {
    b.r(10, 40, 50, 10, p.timber);
    cupola(b, 35, 42, 11, w.primary);
    braid(b, 7, 43, 56, w.primary, w.accent);
  });
  floralBorder(w, 373, 266, 200, w.primary, w.accent);
  floralBorder(w, 62, 350, 159, w.accent, w.primary);
  mosaic(w, 457, 316, 31);
}
const scenes = {
  'audience-court': audience,
  'chancery-court': chancery,
  'gallery-court': gallery,
  'consultation-court': consultation,
  'palace-gardens': gardens,
  'palace-gate': gate,
};
export function palace(w) {
  approach(w);
  for (const o of w.place.objects) {
    if (o.kind === 'building' && o.frame[3] <= 80 && o.y >= 38 && w.place.id !== 'audience-court') {
      screen(w, o, o.frame[2] >= 96 ? 1 : 0, o.x < 300 ? w.primary : w.accent);
    }
    if (o.kind === 'fountain') fountainCourt(w, o);
  }
  scenes[w.place.id]?.(w);
}
