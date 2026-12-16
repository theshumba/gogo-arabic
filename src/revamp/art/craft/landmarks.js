import { paint as p } from './pixel.js';
import { braid } from './details.js';

function ring({ l, d, oval }, x, y, rx, ry, t) {
  for (let i = 0; i < 48; i++) {
    const angle = (i * Math.PI) / 24;
    const u = Math.cos(angle),
      v = Math.sin(angle);
    const k = i % 6 ? 3 : 7;
    l(
      x + Math.round(rx * u),
      y + Math.round(ry * v),
      x + Math.round((rx + k) * u),
      y + Math.round((ry + k) * v),
      i % 2 ? t[2] : t[1]
    );
    d(x + Math.round((rx + 1) * u), y + Math.round((ry + 1) * v), p.ivory);
  }
  oval(x, y, 5, 4, t[0]);
  oval(x, y, 4, 3, p.oak);
}
function skyline(w) {
  const { layer, width, primary: t } = w;
  // The only rooftop in the district. Keep the original moon, sun and clouds.
  layer('The city below the instrument terrace', 0, 19, width, 37, -81200, (b) => {
    const { r, oval, d, rand } = b;
    for (let row = 0; row < 2; row++) {
      let x = -3;
      while (x < width) {
        const hw = 7 + rand(17);
        const y = 6 + rand(11) + 8 * row;
        const center = x + Math.floor(hw / 2);
        if (rand(4) === 2 && hw > 12) {
          oval(center, y + 1, 6, 6, row ? t[3] : p.mist);
          r(center, y - 6, 1, 4, p.straw);
        }
        r(x, y, hw, 25 - y + 4, row ? p.cedar : p.oak);
        r(x, y, hw, 1, row ? p.gilt : p.ivory);
        r(x + 1, y + 1, hw - 4, 29 - y, row ? p.oak : p.gilt);
        for (let j = 3; j < hw - 2; j += 5) {
          r(x + j, y + 3, 2, 3, row ? p.walnut : p.cedar);
          d(x + j, y + 2, p.ivory);
        }
        x += hw;
      }
    }
    for (let x of [14, 193]) {
      r(x, 3, 6, 22, p.walnut);
      r(x + 1, 4, 4, 22, p.straw);
      r(x, 16, 6, 2, t[3]);
      oval(x + 3, 3, 3, 3, t[2]);
      r(x - 1, 6, 9, 2, p.ivory);
    }
    r(0, 24, width, 7, p.walnut);
    r(0, 24, width, 2, p.gilt);
    r(0, 27, width, 2, p.cedar);
    braid(b, 0, 30, width, t, w.accent);
  });
  layer('Brass bearing scale', 76, 68, 96, 74, -81200, (b) => {
    const { r, l, d, oval } = b;
    oval(48, 37, 45, 33, p.walnut, 0.35);
    oval(48, 35, 44, 32, p.gilt, 0.8);
    oval(48, 35, 42, 30, t[1], 0.8);
    oval(48, 35, 37, 26, p.oak, 0.4);
    for (let k = 0; k < 8; k++) {
      const x = Math.round(25 * Math.cos((k * Math.PI) / 4)),
        y = Math.round(17 * Math.sin((k * Math.PI) / 4));
      l(48, 35, 48 + x, 35 + y, p.gilt);
      r(47 + x, 34 + y, 3, 3, p.ivory);
      d(48 + x, 35 + y, p.walnut);
    }
    ring(b, 48, 35, 33, 24, t);
  });
  layer(
    'Evening glint on the vane',
    206,
    76,
    21,
    16,
    114,
    ({ d, r }, i) => {
      r(4, 2, 11, 1, p.oak);
      r(7, 3, 5, 2, p.straw);
      d(9 + i, 2, p.ivory);
    },
    w.place.objects.find((o) => o.name === 'vane'),
    6,
    3
  );
}
function portal(w, o) {
  const { layer, primary: t, accent: u } = w;
  const snow = w.world === 'mountain';
  layer(
    'Carved gateway at ' + w.place.label,
    o.x,
    o.y,
    48,
    64,
    o.depth + 0.3,
    (b) => {
      const { r, d, gem, l } = b;
      r(0, 7, 48, 2, p.walnut);
      r(0, 7, 48, 1, snow ? p.frost : p.oak);
      for (const side of [0, 1]) {
        const x = side ? 38 : 1;
        r(x, 11, 9, 52, t[0]);
        r(x + 1, 12, 7, 50, t[1]);
        r(x + 2, 12, 2, 47, t[3]);
        r(x, 13, 9, 4, p.oak);
        r(x, 14, 9, 1, p.gilt);
        r(x, 56, 9, 4, p.timber);
        r(x, 56, 9, 1, p.straw);
        for (let j = 0; j < 3; j++) {
          gem(x + 4, 25 + j * 10, 3, t[1]);
          d(x + 4, 25 + j * 10, p.gilt);
        }
        if (snow) r(x + 1, 11, 7, 2, p.frost);
        const dir = side ? 1 : -1;
        l(24, 12, 24 + dir * 13, 22, t[0]);
        l(24, 13, 24 + dir * 13, 23, t[3]);
      }
      gem(24, 11, 6, t[0]);
      gem(24, 11, 4, p.gilt);
      gem(24, 11, 3, u[2]);
      d(24, 11, p.ivory);
    },
    o
  );
  if (snow) {
    layer(
      'Windblown snow across the arch',
      o.x + 1,
      o.y - 2,
      47,
      16,
      o.depth + 0.45,
      ({ r, rand }) => {
        for (let i = 0; i < 46; i++) {
          const h = rand(3);
          r(i, 5 - h, 1, 2 + h, p.frost);
          if (i % 7 === 2) r(i, 5, 1, 4, p.mist);
        }
      },
      o
    );
  }
}
function granite(w, o) {
  w.layer(
    'Chipped bronze ties',
    o.x,
    o.y,
    o.frame[2],
    o.frame[3],
    o.depth + 0.2,
    ({ r, d }) => {
      for (let j = 0; j < 2; j++) {
        const y = 14 + j * 9;
        r(3, y, 14, 4, p.walnut);
        r(3, y, 12, 2, p.oak);
        d(4, y, p.ivory);
        d(11, y, p.ivory);
      }
    },
    o
  );
}
function library(w, o) {
  const { layer, world, primary: t, accent: u } = w;
  const width = o.frame[2],
    palace = world === 'palace';
  const center = o.x + width / 2;
  const crown = palace ? 71 : 61;
  layer(
    palace ? 'Gilded crown of the palace' : 'The reading chamber',
    center - crown / 2 + 0.5,
    o.y - 5,
    crown,
    37,
    o.depth + 0.4,
    (b) => {
      const { d, r, l, gem } = b;
      const mid = Math.floor(crown / 2);
      for (let i = -mid; i <= mid; i++) {
        const a = Math.abs(i) / mid;
        const y = palace ? 2 + Math.round(a ** 1.5 * 24) : 8 + Math.round(17 * a);
        r(mid + i, y, 1, 29 - y, t[0]);
        if (a < 0.99) r(mid + i, y + 1, 1, 27 - y, p.gilt);
        if (a < 0.9) r(mid + i, y + 4, 1, 24 - y, u[2]);
        if (a < 0.75 && i % 6 === 0) r(mid + i, y + 4, 1, 23 - y, t[1]);
      }
      r(0, 26, crown, 3, u[1]);
      r(0, 26, crown, 1, p.ivory);
      if (palace) {
        gem(mid, 17, 9, t[0]);
        gem(mid, 17, 7, p.straw);
        gem(mid, 17, 5, t[2]);
        gem(mid, 17, 2, p.ivory);
        r(mid, 0, 1, 9, p.straw);
        d(mid, 0, p.ivory);
      } else {
        r(mid - 8, 16, 17, 9, t[0]);
        r(mid - 7, 15, 7, 8, p.ivory);
        r(mid + 1, 15, 7, 8, p.ivory);
        l(mid - 7, 15, mid - 1, 16, p.oak);
        l(mid + 1, 16, mid + 7, 15, p.oak);
        r(mid + 6, 17, 1, 8, p.red);
        r(mid - 5, 18, 4, 1, p.timber);
        r(mid + 1, 18, 4, 1, p.timber);
      }
    },
    o
  );
  for (const x of [o.x + 25, o.x + width - 40]) {
    layer(
      'Corner finial',
      x,
      o.y + 3,
      16,
      24,
      o.depth + 0.4,
      ({ r, oval }) => {
        r(2, 9, 12, 14, t[1]);
        r(3, 12, 4, 11, t[3]);
        r(1, 9, 14, 3, p.gilt);
        oval(8, 8, 5, 5, t[0]);
        oval(8, 8, 4, 4, t[2]);
        r(6, 5, 2, 4, t[4]);
        r(7, 1, 2, 3, p.straw);
      },
      o
    );
  }
}
// The mill already has working sails. The wind takes its flour along the
// threshold below them, never over the player or the working parts.
function grain(w, o) {
  const { layer } = w;
  if (o.name === 'the mill') {
    layer(
      'Framed edge of the stone mill',
      o.x,
      o.y + 32,
      64,
      48,
      o.depth + 0.3,
      ({ r, d }) => {
        for (let x of [12, 50]) {
          r(x, 0, 2, 47, p.timber);
          r(x, 1, 1, 44, p.oak);
        }
        r(12, 20, 22, 4, p.walnut);
        r(12, 20, 22, 1, p.straw);
        for (let i = 0; i < 5; i++) d(14 + i * 4, 22, p.ivory);
      },
      o
    );
    layer(
      'Flour at the threshold',
      o.x + 10,
      o.y + 73,
      60,
      22,
      -60000,
      ({ rand, r, d, oval }, i) => {
        oval(15, 10, 14, 4, p.frost, 0.22);
        for (let n = 0; n < 36; n++) {
          const x = (rand(50) + i) % 50,
            y = 7 + rand(8);
          d(x, y, p.ivory, 0.8 - x / 100);
          if (n % 4 === 0) r(x, y, 3, 1, p.gilt, 0.5);
        }
      },
      o,
      5,
      4
    );
  } else {
    layer(
      'Cross-braced timber',
      o.x,
      o.y,
      96,
      80,
      o.depth + 0.4,
      (b) => {
        const { r, l, d } = b;
        for (const side of [-1, 1]) {
          const x = 48 + side * 34;
          l(48, 12, 48 + side * 42, 33, p.ink);
          l(48, 13, 48 + side * 41, 34, p.straw);
          r(x, 35, 3, 42, p.walnut);
          r(x, 35, 1, 40, p.oak);
          const k = side < 0 ? 26 : 38;
          l(k, 55, k + 10, 78, p.oak);
          l(k + 10, 55, k, 78, p.oak);
          for (let i = 0; i < 3; i++) d(x + 1, 39 + i * 17, p.gilt);
        }
        r(16, 37, 65, 3, p.walnut);
        r(16, 37, 65, 1, p.straw);
        r(22, 51, 32, 4, p.walnut);
        r(22, 51, 32, 1, p.oak);
        for (let i = 0; i < 4; i++) r(41 + i * 4, 41, 1, 9, p.timber);
      },
      o
    );
  }
}
function deck(w, o) {
  const width = o.frame[2],
    height = o.frame[3];
  const { layer } = w;
  const x = o.x + width - 16;
  for (const dx of [o.x + 1, x]) {
    layer(
      'Weathered planks at the quay',
      dx,
      o.y,
      15,
      height,
      o.depth + 0.5,
      ({ r, d, rand }) => {
        for (let i = 0; i < height - 6; i += 7) {
          r(1, i, 12, 2, i % 3 ? p.straw : p.walnut, 0.15);
          d(4, i + 2, p.walnut);
          r(rand(6), i + rand(4), 5, 1, p.ivory, 0.28);
        }
        for (let i = 1; i < height - 3; i += 17) {
          r(4, i, 3, 3, p.walnut);
          d(5, i, p.straw);
          d(5, i + 1, p.deep);
        }
      },
      o
    );
  }
}
function sea(w, o) {
  const { layer, primary: t } = w;
  if (o.kind === 'deck') return deck(w, o);
  if (o.name === 'lighthouse') {
    layer(
      'Lookout lamp',
      o.x + 3,
      o.y + 2,
      26,
      28,
      o.depth + 0.3,
      ({ r, d }, i) => {
        r(1, 14, 24, 3, p.ink);
        r(4, 15, 18, 2, p.cedar);
        r(6, 17, 14, 9, p.ink);
        r(7, 17, 12, 7, p.oak);
        r(7, 17, 12, 3, p.gilt);
        for (let n = 0; n < 3; n++) r(8 + 4 * n, 17, 1, 7, p.timber);
        r(7 + i * 2, 17, 2, 7, p.ivory);
        d(9 + i * 2, 20, p.straw);
      },
      o,
      5,
      4
    );
  }
  if (o.kind === 'ship') {
    layer(
      'Sea chest trim and reef points',
      o.x + 8,
      o.y + 16,
      96,
      58,
      o.depth + 0.3,
      ({ r, l, d }, i) => {
        for (let j = 0; j < 5; j++) {
          const x = 23 + j * 14;
          r(x, 53, 3, 2, p.straw);
          d(x, 53, p.ivory);
        }
        r(12, 49, 76, 2, t[1]);
        r(12, 49, 76, 1, t[3]);
        l(48, 13, 78, 36 + i, p.cedar);
        for (let j = 0; j < 5; j++) {
          const y = 16 + j * 4 + i;
          r(50 + j * 5, y, 3, 4, j % 2 ? p.red : t[2]);
          d(51 + j * 5, y, p.gilt);
        }
      },
      o,
      2,
      2
    );
  }
  if (o.name === 'mooring post') {
    layer(
      'Coiled mooring line',
      o.x - 12,
      o.y + 3,
      21,
      10,
      o.depth + 0.2,
      ({ oval, r }) => {
        oval(6, 5, 6, 4, p.walnut);
        oval(6, 4, 5, 3, p.straw);
        oval(6, 4, 3, 2, p.timber);
        oval(6, 4, 2, 1, p.gilt);
        r(11, 2, 9, 1, p.straw);
        r(12, 4, 8, 1, p.cedar);
      },
      o
    );
  }
}
export function landmark(w, o) {
  const { place } = w;
  if (o.kind === 'gate' && o.frame[2] === 48) portal(w, o);
  if (o.kind === 'building' && o.frame[2] >= 176) library(w, o);
  if (o.name === 'standing stone') granite(w, o);
  if (['the stable', 'the barn', 'the mill'].includes(o.name)) grain(w, o);
  if (w.world === 'coast') sea(w, o);
  if (place.id === 'observatory-roof' && o.name === 'telescope') skyline(w);
}
