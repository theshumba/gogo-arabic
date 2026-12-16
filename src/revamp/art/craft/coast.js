import { paint as p, threads } from './pixel.js';
import { pennant, flags, post, flysheet, linen } from './canvaswork.js';
import { shallows, wake, striation } from './landscape.js';
import { smallShip, braid } from './details.js';

// Depth follows the existing hull in the loading and unloading scenes.
function underSail(w, o) {
  const t = w.primary,
    u = w.accent;
  wake(w, o.x, o.y + 54, 116, 30);
  w.layer(
    'Lateen sail, patched at the foot',
    o.x + 3,
    o.y - 1,
    104,
    74,
    o.depth + 0.75,
    ({ r, d, l, rand }) => {
      for (let i = 0; i < 70; i++) {
        const yy = 9 + Math.round(0.55 * i);
        const x = 86 - i;
        if (i < 32) {
          const low = 51 - Math.round(i * 0.72);
          if (low > yy) r(x, yy, 1, low - yy, i % 9 === 0 ? p.gilt : i < 9 ? p.straw : p.ivory);
          if (i % 9 === 1) d(x, yy + 2, p.frost);
          if (low - yy >= 3) d(x, low - 2, p.cedar);
        } else {
          const end = 45 - Math.round((i - 32) * 0.05);
          if (end > yy) r(x, yy, 1, end - yy, i % 9 === 1 ? p.oak : p.ivory);
        }
      }
      l(86, 8, 17, 46, p.ink);
      l(86, 9, 17, 47, p.gilt);
      for (let i = 0; i < 88; i++) {
        const y = 60 + Math.round(2 * Math.sin(i * 0.04));
        r(i + 10, y, 1, 5, u[0]);
        d(i + 10, y, u[3]);
        d(i + 10, y + 4, p.gilt);
        if (i % 8 === 2) d(i + 10, y + 2, p.ivory);
        if (rand(7) === 0) d(i + 10, y + 3, t[2]);
      }
    },
    o
  );
  if (o.y > 10) pennant(w, o.x + 56, o.y - 9, threads.brick, o, o.depth + 1);
}

function rigging(w, o) {
  w.layer(
    'Spare line on the crane',
    o.x,
    o.y,
    48,
    75,
    o.depth + 0.5,
    (b) => {
      const { oval, r, d, l } = b;
      l(6, 62, 9, 8, p.oak);
      l(9, 8, 42, 9, p.oak);
      l(6, 32, 28, 9, p.cedar);
      for (const [x, y] of [
        [8, 9],
        [41, 9],
        [8, 47],
      ]) {
        oval(x, y, 5, 5, p.walnut);
        oval(x, y, 4, 4, p.oak);
        oval(x, y, 3, 3, p.timber);
        oval(x, y, 1, 1, p.ink);
        d(x - 2, y - 2, p.gilt);
      }
      for (let j = 0; j < 4; j++) r(3, 56 + j * 3, 10, 1, p.straw);
    },
    o
  );
}

export function rope(w, x, y, to, dy) {
  const left = Math.min(x, to),
    length = Math.abs(x - to),
    top = Math.min(y, dy);
  w.layer(
    'Hemp running to the quay',
    left,
    top,
    length + 2,
    Math.abs(dy - y) + 13,
    -42500,
    ({ r }) => {
      for (let i = 0; i <= length; i++) {
        const f = x < to ? i / length : 1 - i / length;
        const yy = Math.round(y - top + (dy - y) * f + 24 * f * (1 - f));
        r(i, yy + 3, 2, 1, p.deep, 0.45);
        r(i, yy, 1, 2, p.walnut);
        r(i, yy, 1, 1, p.gilt);
      }
    }
  );
}

function planking(w, o) {
  const [, , width, height] = o.frame;
  w.layer(
    'Tar and worn loading bays',
    o.x,
    o.y,
    width,
    height,
    -97600,
    ({ r, d, rand }) => {
      for (const x of [3, width - 10]) {
        r(x, 1, 6, height - 2, p.timber, 0.77);
        r(x, 2, 1, height - 4, p.gilt, 0.79);
        r(x + 6, 1, 1, height - 2, p.ink, 0.68);
        for (let y = 5; y < height; y += 12) {
          r(x + 1, y, 4, 3, p.walnut);
          r(x + 1, y, 3, 1, p.straw);
          d(x + 2, y + 1, p.ink);
        }
      }
      for (let y = 16; y < height - 15; y += 32) {
        const off = rand(7);
        for (let i = 0; i < 9; i++) {
          const a = 12 + rand(width - 32);
          r(a, y + i + off, 3 + rand(11), 1, rand(3) ? p.gilt : p.ink, 0.28);
        }
        if (width >= 80) for (let j = 0; j < 5; j++) r(16 + j * 6, y + 5, 4, 2, p.ivory, 0.52);
      }
    },
    o
  );
}

function lookout(w, o) {
  if (o.frame[2] !== 32) return;
  const t = w.primary;
  w.layer(
    'Sea light gallery',
    o.x - 3,
    o.y - 12,
    38,
    47,
    o.depth + 0.6,
    (b) => {
      const { r, d, oval } = b;
      r(18, 1, 2, 16, p.walnut);
      oval(19, 2, 2, 2, p.gilt);
      for (let j = 0; j < 12; j++) {
        const span = Math.ceil(j * 1.32);
        r(19 - span, 5 + j, 2 * span + 1, 1, p.ink);
        r(20 - span, 5 + j, Math.max(1, 2 * span - 1), 1, j % 4 === 2 ? t[1] : t[2]);
        r(19 - span, 5 + j, span, 1, j % 4 === 2 ? t[1] : t[3]);
      }
      r(3, 16, 33, 3, p.ink);
      r(4, 16, 30, 1, p.straw);
      r(9, 19, 21, 12, p.walnut);
      r(11, 19, 17, 10, p.gilt);
      for (let x = 11; x < 28; x += 6) r(x, 19, 2, 11, p.cedar);
      r(16, 19, 6, 10, p.ivory);
      for (let x = 3; x < 36; x += 4) r(x, 26, 1, 8, t[0]);
      r(2, 25, 35, 1, t[0]);
      r(1, 33, 37, 3, t[0]);
      r(2, 33, 34, 1, p.oak);
      for (let i = 7; i < 35; i += 4) d(i, 34, p.straw);
    },
    o
  );
}

function windTower(w, o) {
  const high = o.frame[3] === 80 && o.frame[2] === 80,
    t = w.primary;
  const x = o.x + (high ? 16 : 8),
    y = o.y - (o.name === 'a shop' ? 8 : high ? 26 : 18);
  w.layer(
    'Louvres facing the sea',
    x,
    y,
    30,
    40,
    -1030,
    (b) => {
      const { r, d } = b;
      r(4, 2, 22, 37, p.walnut);
      r(5, 3, 20, 35, p.straw);
      r(6, 4, 13, 32, p.ivory);
      r(20, 5, 5, 31, p.oak);
      for (let j = 7; j <= 20; j += 7) {
        r(j, 7, 5, 16, t[0]);
        for (let i = 8; i < 22; i += 4) r(j, i, 5, 1, j > 14 ? p.cedar : p.oak);
        d(j, 22, p.cedar);
      }
      for (let j = 0; j < 3; j++) {
        r(1 + j, 2 * j, 28 - 2 * j, 2, t[0]);
        r(2 + j, 2 * j, 26 - 2 * j, 1, j === 0 ? p.gilt : t[3]);
      }
      braid(b, 3, 24, 24, t, w.accent);
      for (let i = 0; i < 4; i++) r(7 + i * 5, 32, 3, 3, p.cedar);
    },
    o
  );
}

function boatyard(w) {
  const t = threads.lagoon;
  // Rigging is held by the original rope and crane. The canvas is lashed
  // above the slips so the two story states of the hull stay distinct.
  w.layer('Canvas slung above the slips', 370, 91, 125, 102, -1090, (b) => {
    for (let x of [6, 118]) post(b, x, 22, 40, t);
    flysheet(b, 0, 10, 124, 23, 40, linen, t, 1);
    b.l(6, 39, 55, 92, p.timber);
    b.l(118, 39, 55, 92, p.timber);
    b.l(6, 38, 55, 91, p.straw);
    b.l(118, 38, 55, 91, p.straw);
  });
  w.layer('Saw marks and shavings', 374, 176, 108, 52, -67900, ({ r, rand }) => {
    for (let j = 0; j < 180; j++)
      r(rand(105), rand(50), rand(4) + 1, 1, j % 3 ? p.gilt : p.walnut, 0.58);
  });
  w.layer('Sail taking shape', 100, 235, 58, 68, -61500, ({ r, d }) => {
    for (let i = 0; i < 56; i++) {
      r(56 - i, 4 + i, 1, 58 - i, i % 8 ? p.ivory : p.straw, 0.93);
      d(56 - i, 4 + i, p.walnut);
    }
    r(1, 62, 56, 1, p.cedar);
  });
  for (let j = 0; j < 2; j++) striation(w, 94 + j * 269, 347, 90, 35);
}

function travel(w) {
  const t = w.primary,
    u = w.accent;
  // Match the four destinations around the original crossing.
  for (const [x, y, span, drop] of [
    [115, 67, 96, 18],
    [439, 48, 94, 25],
  ]) {
    w.layer('Signal flags', x, y, span + 1, drop + 17, -2800, (b) =>
      flags(b, 0, 0, span, drop, t, u)
    );
  }
  w.layer('Four roads to the water', 244, 146, 152, 152, -77500, (b) => {
    const { gem, r, d } = b;
    for (let j = 0; j < 4; j++) {
      const x = 76 + Math.round(56 * Math.cos((j * Math.PI) / 2)),
        y = 76 + Math.round(56 * Math.sin((j * Math.PI) / 2));
      gem(x, y, 19, t[1]);
      gem(x, y, 17, p.gilt);
      gem(x, y, 15, u[1]);
      smallShip(b, x, y + 5, t);
      for (let i = 0; i < 26; i++) {
        const xx = 76 + (x - 76) * (1 - 0.014 * i),
          yy = 76 + (y - 76) * (1 - 0.014 * i);
        d(xx, yy, p.straw, 0.45);
      }
      for (let k = -12; k < 14; k += 5) r(x - 5, y + k, 11, 1, p.walnut, 0.16);
    }
  });
  for (const [x, y] of [
    [18, 146],
    [483, 154],
    [155, 334],
    [523, 328],
  ])
    striation(w, x, y, 83, 35);
}

function island(w) {
  const t = threads.lagoon,
    u = threads.brick;
  for (const [x, y] of [
    [248, 57],
    [424, 216],
  ])
    pennant(w, x, y, u);
  w.layer('Fishing shade', 78, 157, 52, 44, -1260, (b) =>
    flysheet(b, 0, 8, 52, 22, 24, t, linen, 1)
  );
  w.layer('Canvas stretched for patching', 458, 213, 66, 75, -64000, (b) => {
    const { r, d } = b;
    for (let j = 0; j < 10; j++) {
      r(1 + j * 6, 0, 6, 69, j % 2 ? p.gilt : p.ivory, 0.65);
      r(2 + j * 6, 0, 1, 69, p.cedar, 0.53);
    }
    for (let i = 1; i < 61; i += 3) {
      d(i, 3, t[2]);
      d(i, 65, t[2]);
    }
    for (let j = 0; j < 3; j++) smallShip(b, 14 + j * 16, 28 + j * 10, t);
  });
  for (const [x, y] of [
    [224, 0],
    [224, 228],
  ])
    shallows(w, x, y, 32, y === 0 ? 79 : 220, -1);
  shallows(w, 385, 0, 30, 99);
  shallows(w, 385, 363, 30, 85);
  striation(w, 38, 354, 85, 36);
  striation(w, 443, 292, 113, 37);
}

function crossing(w) {
  const shipping = w.place.id === 'delivery-quay',
    t = w.primary,
    u = w.accent;
  const [x, y] = shipping ? [365, 232] : [131, 166];
  w.layer('Harbour works yard', x - 30, y - 22, 124, 105, -63000, (b) => {
    const { r, gem, rand } = b;
    for (let k = 3; k < 98; k += 10)
      for (let j = (k % 4) * 3; j < 110; j += 15) {
        r(j, k, 14, 9, p.walnut, 0.19);
        r(j, k, 14, 7, p.ivory, 0.42);
        r(j + 2, k + rand(6), rand(8), 1, p.cedar, 0.4);
      }
    if (!shipping) {
      gem(60, 44, 32, t[1]);
      gem(60, 44, 29, p.gilt);
      gem(60, 44, 26, u[1]);
      smallShip(b, 60, 49, t);
    }
  });
  if (shipping) {
    w.layer('Slatted shelter above the cargo', 370, 170, 62, 82, -1540, (b) => {
      for (const x of [22, 38]) post(b, x, 27, 51, w.primary);
      flysheet(b, 0, 10, 60, 26, 24, threads.brick, linen, 1);
      for (let j = 0; j < 3; j++) b.r(18, 49 + j * 7, 24, 2, p.oak);
    });
    rope(w, 505, 100, 553, 103);
    rope(w, 505, 330, 545, 281);
    striation(w, 74, 172, 140, 34);
    striation(w, 187, 354, 91, 44);
  } else {
    rope(w, 505, 118, 534, 166);
    rope(w, 505, 308, 563, 296);
    striation(w, 38, 192, 115, 36);
    striation(w, 136, 375, 105, 29);
  }
}

const places = {
  'travel-lane': travel,
  boatyard: boatyard,
  islets: island,
  'delivery-quay': crossing,
  'departure-quay': crossing,
};
export function coast(w) {
  const id = w.place.id;
  if (id !== 'islets' && id !== 'travel-lane') {
    const deck = w.place.objects.find((o) => o.kind === 'deck');
    if (deck) shallows(w, deck.x + deck.frame[2], deck.y, 32, deck.frame[3]);
  }
  for (const o of w.place.objects) {
    if (o.kind === 'ship') underSail(w, o);
    if (o.kind === 'crane') rigging(w, o);
    if (o.kind === 'deck') planking(w, o);
    if (o.kind === 'light') lookout(w, o);
    if (o.kind === 'boat' && (id === 'islets' ? o.x > 400 : o.x > 512))
      wake(w, o.x - 3, o.y + 11, 54, 20);
    if (o.kind === 'building' && o.frame[3] <= 80 && o.frame[2] <= 80 && o.y > 35) windTower(w, o);
    if (o.kind === 'post' && o.frame[2] === 12) {
      w.layer(
        'Bollard and coil',
        o.x - 1,
        o.y - 4,
        14,
        20,
        o.depth + 0.4,
        (b) => {
          post(b, 7, 0, 18, w.accent);
          for (let i = 0; i < 3; i++) b.l(2, 6 + 2 * i, 11, 8 + 2 * i, p.ivory);
        },
        o
      );
    }
  }
  places[id]?.(w);
}
