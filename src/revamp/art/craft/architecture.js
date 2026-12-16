import { paint as p, threads } from './pixel.js';
import { braid, smallShip } from './details.js';

// Find a real gap in the upper wall. The low sill never intersects a
// blackboard, shelf, window, kettle or existing lantern.
function span({ place, width }, bottom = 38) {
  const gaps = [];
  let left = 6;
  const spans = place.objects
    .filter((o) => o.y < bottom && o.y + o.frame[3] > 9)
    .sort((a, b) => a.x - b.x);
  for (const o of spans.concat({ x: width - 6, frame: [0, 0, 0] })) {
    if (o.x - left > 18) gaps.push({ x: left, w: o.x - left - 2 });
    left = Math.max(o.x + o.frame[2] + 2, left);
  }
  return gaps.sort((a, b) => b.w - a.w)[0];
}
function lintel(b, w, design) {
  const { r, d, rand, gem } = b,
    { world, width, primary: t, accent: u } = w;
  if (world === 'coast') {
    r(0, 1, width, 6, p.ink);
    r(0, 2, width, 3, p.timber);
    for (let i = 0; i < width; i += 22) {
      r(i, 2, 10, 1, p.oak);
      r(i, 4, 7, 5, p.walnut);
      r(i + 1, 4, 2, 4, p.cedar);
      d(i + 4, 6, p.gilt);
    }
    for (let i = 10; i < width; i += 12) {
      r(i, 39, 12, 6, t[1]);
      r(i, 39, 12, 1, t[3]);
      r(i, 44, 12, 1, p.walnut);
      b.l(i, 42, i + 3, 41, t[3]);
      b.l(i + 4, 41, i + 6, 42, t[3]);
      b.l(i + 7, 42, i + 9, 43, t[3]);
    }
  } else if (world === 'palace') {
    if (design !== 'garden') {
      r(0, 0, width, 45, p.gilt);
      r(0, 1, width, 34, p.ivory, 0.64);
      for (let j = 0; j < 20; j++) d(rand(width), 10 + rand(24), p.oak, 0.42);
    }
    braid(b, 0, 1, width, u, t);
    r(0, 34, width, 1, p.oak);
    r(0, 36, width, 1, p.timber);
    r(0, 42, width, 3, u[1]);
    r(0, 43, width, 1, u[3]);
    for (const x of [1, width - 13]) {
      r(x, 7, 12, 38, p.timber);
      r(x + 2, 8, 8, 36, p.straw);
      r(x + 3, 8, 4, 36, p.ivory);
      r(x + 1, 11, 10, 3, p.oak);
      r(x + 1, 12, 9, 1, p.gilt);
      gem(x + 6, 20, 3, u[2]);
      d(x + 6, 20, p.ivory);
    }
  } else if (world === 'mountain') {
    r(0, 0, width, 47, p.walnut);
    r(0, 0, width, 2, p.ink);
    for (let x = 1; x < width; x += 7) {
      r(x, 2, 6, 39, p.timber);
      r(x, 2, 1, 39, p.cedar);
      r(x + 3, rand(20) + 4, 1, 12, p.cedar, 0.5);
    }
    for (let y of [2, 36]) {
      r(0, y, width, 5, p.walnut);
      r(0, y, width, 1, p.cedar);
    }
    braid(b, 0, 38, width, t, u);
  } else if (design !== 'stone' && design !== 'stars') {
    if (world === 'library' || design === 'arch' || design === 'twin') braid(b, 0, 2, width, t, u);
    else {
      r(0, 1, width, 5, p.walnut);
      r(0, 1, width, 1, p.oak);
      for (let i = 4; i < width; i += 18) r(i, 3, 6, 2, p.cedar);
    }
    r(0, 9, width, 3, p.shade, 0.12);
    for (let x of [1, width - 6]) {
      r(x, 0, 5, 48, p.walnut);
      r(x + 1, 1, 2, 46, p.cedar);
      r(x + 1, 12, 2, 2, p.straw);
    }
  }
}
function shore(b, width, t, frame = 0) {
  const { r, d, oval, rand } = b;
  r(3, 3, width - 6, 22, p.sky);
  r(3, 10, width - 6, 6, p.mist);
  oval(Math.floor(width * 0.3), 10, 3, 3, p.ivory);
  r(4, 16, width - 8, 3, t[2]);
  r(4, 19, width - 8, 6, p.sky);
  for (let x = 4; x < width - 8; x += 4) {
    const h = rand(4) + 2;
    r(x, 17 - h, 4, h, p.oak);
    r(x, 17 - h, 4, 1, p.ivory);
    d(x + 1, 18 - h, p.cedar);
  }
  for (let n = 0; n < Math.floor(width / 3); n++) {
    const dx = rand(width - 12);
    r(4 + dx + (frame % 3), 18 + rand(7), 1 + rand(2), 1, n % 2 ? p.ivory : t[2]);
  }
  smallShip(b, Math.round(width * 0.68), 20, threads.brick);
}
function bay(w, x, width) {
  const { layer, primary: t } = w;
  layer(
    'Sail leaving the quay',
    x,
    7,
    width,
    31,
    -81000,
    (b, i) => {
      const { r, d } = b;
      r(0, 1, width, 30, p.shade, 0.25);
      r(1, 1, width - 2, 27, p.ink);
      r(2, 2, width - 4, 25, p.oak);
      shore(b, width, t, i);
      for (const dx of [3, width - 5, Math.floor(width * 0.4)]) {
        r(dx, 3, 2, 22, p.walnut);
        r(dx, 3, 1, 22, p.cedar);
        d(dx, 23, p.gilt);
      }
      const h = width > 56 ? 6 : 4;
      r(0, 26, width, 4, p.walnut);
      r(0, 26, width, 1, p.straw);
      for (let j = 0; j < width - 4; j++) {
        const y = Math.round(1.5 * Math.sin(j * 0.09)) + h;
        r(j + 2, 2, 1, y, p.ink);
        r(j + 2, 2, 1, y - 1, j % 9 > 3 ? t[3] : p.ivory);
      }
    },
    null,
    3,
    2
  );
}
function snow(w, x, width) {
  w.layer(
    'Snow line',
    x,
    7,
    width,
    31,
    -81500,
    (b, i) => {
      const { r, d, rand } = b;
      r(0, 1, width, 29, p.ink);
      r(1, 2, width - 2, 25, p.cedar);
      r(3, 3, width - 6, 23, p.sky);
      for (let j = 3; j < width - 4; j++) {
        const h = 13 + Math.round(4 * Math.cos(j * 0.3) + 1.7 * Math.sin(j * 0.6));
        r(j, h, 1, 26 - h, p.deep);
        r(j, h, 1, 3, p.frost);
      }
      for (let j = 0; j < 36; j++) d(rand(width - 7) + 4, ((rand(22) + i) % 22) + 3, p.frost);
      for (let j = 7; j < width - 3; j += 12) r(j, 3, 2, 23, p.walnut);
      r(2, 12, width - 4, 2, p.walnut);
      r(0, 27, width, 2, p.oak);
      r(3, 27, width - 6, 1, p.ivory);
    },
    null,
    6,
    4
  );
}
function garden(w, x, width) {
  const { layer } = w;
  layer('Orange trees through the colonnade', x, 7, width, 37, -82000, (b) => {
    const { r, d, oval, rand } = b;
    r(0, 0, width, 31, p.timber);
    r(2, 1, width - 4, 28, p.sky);
    r(2, 8, width - 4, 20, p.mist);
    r(2, 16, width - 4, 13, p.gilt);
    for (let n = 0; n < Math.floor(width * 0.9); n++) {
      const k = 5 + rand(width - 10),
        y = 13 + rand(13);
      oval(k, y, 4, 3, p.grass);
      oval(k - 1, y - 1, 3, 2, p.leaf);
      d(k - 2, y - 2, p.lemon);
      if (n % 3 === 0) {
        oval(k + 1, y + 1, 1, 1, p.cedar);
        r(k + 1, y, 1, 2, p.straw);
      }
    }
    for (const k of [0, Math.round(width * 0.62), width - 6]) {
      r(k, 0, 6, 31, p.cedar);
      r(k + 1, 1, 4, 28, p.gilt);
      r(k + 2, 2, 2, 27, p.ivory);
      r(k - 1, 3, 8, 3, p.oak);
      r(k - 1, 3, 8, 1, p.ivory);
    }
    r(0, 30, width, 4, p.walnut);
    r(0, 30, width, 2, p.straw);
    for (let i = 4; i < width - 4; i += 4) {
      const y = rand(5);
      oval(i, y, 4, 3, p.grass);
      r(i - 2, y - 1, 3, 1, p.leaf);
    }
  });
  layer(
    'Trailing stems',
    x + 3,
    10,
    13,
    24,
    -81000,
    ({ r, d, l }, i) => {
      let last = 4;
      for (let n = 0; n < 6; n++) {
        const x = 6 + Math.round(Math.cos(0.4 * i + 0.6 * n) * (n / 3));
        l(last, n * 4 - 4, x, n * 4, p.grass);
        last = x;
        r(x - 3, n * 4, 3, 3, p.grass);
        r(x + 1, n * 4 + 1, 3, 2, p.leaf);
        d(x - 3, n * 4, p.lemon);
      }
    },
    null,
    5,
    2
  );
}
function roundel(w, x, sky) {
  const { layer, primary: t } = w;
  layer(
    sky ? 'Brass dial' : 'Round cabin light',
    x,
    7,
    36,
    36,
    -81400,
    (b, i) => {
      const { oval, r, d, l } = b;
      const cx = 18;
      for (const [j, c] of [p.ink, p.cedar, p.gilt, p.timber, p.walnut, p.ink].entries())
        oval(cx, cx, 17 - j, 17 - j, c);
      for (let a = 0; a < 8; a++)
        d(
          18 + Math.round(14 * Math.cos((a * Math.PI) / 4)),
          18 + Math.round(14 * Math.sin((a * Math.PI) / 4)),
          p.ivory
        );
      if (sky) {
        oval(18, 18, 11, 11, t[1]);
        for (let a = 0; a < 12; a++)
          d(
            18 + Math.round(9 * Math.cos((a * Math.PI) / 6)),
            18 + Math.round(9 * Math.sin((a * Math.PI) / 6)),
            p.ivory
          );
        l(18, 18, 22, 12, p.gilt);
        l(18, 18, 13, 17, p.ivory);
        oval(18, 18, 2, 2, p.oak);
      } else {
        oval(18, 18, 11, 11, p.sky);
        r(8, 15, 21, 4, p.mist);
        r(8, 19, 21, 4, t[2]);
        r(9 + i, 20, 3, 1, p.ivory);
        r(23 - i, 22, 3, 1, p.ivory);
        smallShip(b, 18, 20, threads.brick);
      }
    },
    null,
    sky ? 1 : 4,
    2
  );
}
function arcade(w, x, width, evening = false, twin = false) {
  const { layer, primary: t, world } = w;
  layer(
    evening ? 'The last light above the town' : 'Rooflines beyond the arches',
    x,
    8,
    width,
    32,
    -81000,
    (b) => {
      const { r, d, oval, rand } = b;
      const n = width > 66 && !twin ? 3 : 2;
      const step = Math.floor((width - 3) / n);
      r(0, 29, width, 3, p.shade, 0.22);
      for (let i = 0; i < n; i++) {
        const at = 2 + i * step,
          half = Math.floor(step / 2);
        for (let j = 0; j < step; j++) {
          const top = 1 + Math.round((Math.abs(j - half) / half) ** 2 * 9);
          r(at + j, top, 1, 28 - top, p.walnut);
          if (j < 2 || j >= step - 2) continue;
          r(at + j, top + 1, 1, 26 - top, p.gilt);
          if (j < 4 || j >= step - 4) continue;
          r(at + j, top + 3, 1, 23 - top, evening ? t[1] : p.sky);
          r(at + j, 14, 1, 12, evening ? p.blush : p.mist);
        }
        if (i === 0) oval(at + half, 10, 3, 3, p.ivory);
        const base = evening ? t[0] : p.oak;
        for (let j = 4; j < step - 7; j += 4) {
          const h = 5 + rand(6);
          r(at + j, 26 - h, 4, h, base);
          r(at + j, 26 - h, 4, 1, p.gilt);
          d(at + j + 2, 28 - h, p.walnut);
        }
        if (i === n - 1 && world === 'library') {
          oval(at + half, 21, 5, 5, t[2]);
          r(at + half - 5, 21, 11, 5, p.ivory);
          r(at + half, 14, 1, 3, p.straw);
        }
      }
      r(0, 26, width, 4, p.walnut);
      r(1, 26, width - 2, 2, p.straw);
      for (let i = 0; i <= n; i++) r(i * step, 24, 5, 2, p.gilt);
    }
  );
}
function tools(b, width, theme, t, u) {
  const { r, d, l } = b;
  r(2, 2, width - 4, 4, p.walnut);
  r(3, 2, width - 6, 1, p.oak);
  for (let x = 9; x < width - 7; x += 12) {
    r(x, 4, 2, 4, p.ink);
    d(x, 4, p.gilt);
    if (theme === 'skeins') {
      const z = [t, u, threads.lagoon, threads.olive][Math.floor(x / 12) % 4];
      b.oval(x + 1, 13, 5, 7, z[1]);
      b.oval(x + 1, 12, 4, 6, z[2]);
      b.oval(x + 1, 12, 1, 4, z[0]);
      r(x - 4, 14, 10, 2, p.gilt);
      d(x - 1, 7, z[4]);
    } else if (theme === 'herbs') {
      const z = x % 24 === 9 ? threads.olive : threads.pine;
      for (let k = -1; k <= 1; k++) {
        l(x, 6, x + k * 4, 19, z[1]);
        r(x + k * 3 - 1, 12 + Math.abs(k), 3, 4, z[2]);
        d(x + k * 3 - 1, 12, z[4]);
        d(x + k * 3, 16, k ? p.straw : p.blush);
      }
      r(x - 1, 8, 4, 1, p.oak);
    } else if (x % 24 === 9) {
      r(x - 1, 7, 3, 13, p.ink);
      r(x, 8, 1, 11, p.oak);
      r(x - 3, 15, 7, 7, p.shade);
      r(x - 2, 16, 5, 4, p.straw);
      r(x - 2, 20, 3, 1, p.ivory);
    } else {
      r(x - 1, 7, 4, 15, p.oak);
      r(x, 7, 1, 15, p.gilt);
      for (let i = 0; i < 5; i++) r(x + 1, 8 + i * 3, 2, 1, p.walnut);
    }
  }
}
function inset(w, x, width, design) {
  const { layer, primary: t, accent: u } = w;
  layer(design === 'sigil' ? 'Painted crest' : 'Recessed screen', x, 9, width, 33, -81500, (b) => {
    const { r, d, gem } = b;
    r(0, 2, width, 31, p.shade, 0.21);
    r(0, 0, width, 30, p.walnut);
    r(1, 1, width - 2, 27, p.cedar);
    r(2, 2, width - 4, 25, p.ink);
    if (design === 'sigil') {
      const mid = Math.floor(width / 2);
      r(4, 4, width - 8, 21, t[1]);
      gem(mid, 14, 11, p.straw);
      gem(mid, 14, 9, t[2]);
      gem(mid, 14, 6, u[3]);
      gem(mid, 14, 3, p.gilt);
      for (let j = 9; j < mid - 10; j += 8) for (const i of [j, width - j]) gem(i, 14, 3, u[2]);
    } else {
      for (let i = 4; i < width - 7; i += 6) {
        r(i, 4, 5, 21, design === 'wicket' ? p.straw : p.mist);
        for (let j = 6; j < 25; j += 5) {
          r(i, j, 5, 1, p.oak);
          d(i + 1, j - 1, p.ivory);
        }
      }
      r(3, 15, width - 6, 2, p.walnut);
      if (design === 'awning') {
        for (let i = 2; i < width - 3; i += 5) r(i, 1, 5, 10, i % 10 === 2 ? t[2] : p.ivory);
      }
    }
    r(0, 27, width, 1, p.straw);
  });
}
function special(w, design) {
  const { place, width, layer, primary: t, accent: u } = w;
  if (design === 'stars') {
    layer(
      'The night sky behind the instrument',
      18,
      7,
      width - 36,
      34,
      -81000,
      ({ r, d, l, rand }) => {
        r(0, 0, width - 36, 34, p.walnut);
        r(1, 1, width - 38, 32, p.oak);
        r(2, 2, width - 40, 30, p.shade);
        for (let i = 0; i < 48; i++) d(4 + rand(width - 44), 5 + rand(23), p.mist, 0.8);
        for (let i = 0; i < 7; i++) {
          const x = 10 + i * 14,
            y = 16 + Math.round(Math.sin(i) * 8);
          l(x, y, x + 14, 16 + Math.round(Math.sin(i + 1) * 8), t[3]);
          r(x - 1, y - 1, 3, 3, p.gilt);
        }
      }
    );
  }
  if (design === 'pipes')
    for (const [n, o] of place.objects.filter((o) => o.name === 'wheel').entries()) {
      layer(
        'Brass water level',
        o.x + 2,
        6,
        16,
        29,
        -81000,
        ({ r, d }, i) => {
          r(0, 0, 16, 29, p.walnut);
          r(1, 1, 14, 27, p.oak);
          r(3, 2, 10, 25, p.deep);
          const y = 7 + 9 * n + [0, 1, 2, 2, 1, 0][i];
          r(3, y, 10, 27 - y, p.sky);
          r(3, y, 10, 1, p.ivory);
          for (let j = 0; j < 6; j++) {
            d(1, j * 4 + 4, p.ink);
            r(10, j * 4 + 4, 3, 1, p.ivory);
          }
        },
        o,
        6,
        2
      );
    }
  if (design === 'gallery' && place.id === 'manuscript-room')
    layer('Matching rolls', 42, 10, 72, 22, -81000, (b) => {
      b.r(0, 0, 72, 22, t[0]);
      for (let i = 0; i < 5; i++) {
        b.r(i * 13 + 5, 4, 11, 15, p.gilt);
        b.r(i * 13 + 6, 4, 7, 12, p.ivory);
        b.r(i * 13 + 6, 7, 7, 1, u[2]);
        b.d(i * 13 + 8, 13, p.red);
      }
    });
  if (design === 'gallery' && place.id === 'collation-room')
    layer('Paired bindings', 46, 10, 68, 28, -81200, (b) => {
      for (let i = 0; i < 2; i++) {
        b.r(2 + i * 34, 0, 29, 28, p.walnut);
        b.r(4 + i * 34, 2, 25, 24, p.gilt);
        b.gem(16 + i * 34, 14, 10, i ? u[1] : t[1]);
        b.gem(16 + i * 34, 14, 6, p.oak);
        b.gem(16 + i * 34, 14, 4, i ? t[2] : u[2]);
      }
    });
}
export function wall(w, design, vista) {
  const { width, world, layer, primary: t, accent: u } = w;
  layer('Roof beams and wall trim', 0, 0, width, 48, -82500, (b) => lintel(b, w, design));
  const lighting = [];
  special(w, design);
  if (['board', 'beam', 'stone', 'gallery', 'pipes', 'stars'].includes(design)) return lighting;
  const gap = span(w);
  if (!gap) return lighting;
  const room = Math.min(gap.w, design === 'bay' || design === 'garden' ? 84 : 72),
    start = gap.x;
  const x = start + Math.floor((gap.w - room) * 0.38);
  if (['rack', 'herbs', 'skeins'].includes(design))
    layer('Work hanging from the beam', x, 10, room, 24, -80200, (b) =>
      tools(b, room, design, t, u)
    );
  else if (design === 'garden') {
    garden(w, x, room);
    lighting.push(
      { x: x + 3, w: Math.floor(room * 0.55), slant: 0.43 },
      { x: x + Math.round(room * 0.7), w: 12, slant: 0.4 }
    );
  } else if (design === 'bay' && room > 33) {
    bay(w, x, room);
    lighting.push({ x: x + 6, w: Math.floor(room * 0.77), slant: 0.2 });
  } else if (design === 'snow') {
    snow(w, x, room);
    lighting.push({ x: x + 5, w: room - 10, slant: 0.32 });
  } else if (design === 'porthole' || design === 'clock') {
    if (room >= 36) {
      roundel(w, x + Math.floor((room - 36) * 0.6), design === 'clock');
      if (design === 'porthole') lighting.push({ x: x + 10, w: 19, slant: 0.3 });
    }
  } else if (['arcade', 'evening', 'twin'].includes(design) && room > 38) {
    arcade(w, x, room, design === 'evening', design === 'twin');
    if (design !== 'evening')
      for (let i = 0; i < 2; i++)
        lighting.push({
          x: x + 4 + Math.floor((i * room) / 2),
          w: Math.floor(room * 0.33),
          slant: 0.33,
        });
  } else if (design === 'arch' && room >= 45) {
    const left = x + Math.floor((room - 45) * 0.35);
    layer('Open shutters', left, 2, 45, 37, -82000, (b) => vista(b, world, t, u));
    lighting.push({ x: left + 14, w: 18, slant: 0.27 });
  } else if (design === 'lantern') {
    const xx = x + Math.floor(room / 2) - 7;
    layer(
      'Amber wall bracket',
      xx,
      7,
      15,
      31,
      -81750,
      ({ r, d }, i) => {
        r(6, 0, 2, 15, p.ink);
        r(1, 10, 13, 14, p.walnut);
        r(2, 11, 11, 12, p.cedar);
        r(3, 12, 9, 10, i % 3 ? p.gilt : p.straw);
        r(6, 11, 2, 12, p.walnut);
        r(4, 23, 7, 3, p.timber);
        d(6, 26, p.gilt);
      },
      null,
      4,
      4
    );
  } else {
    inset(w, x, room, design);
    if (design !== 'sigil') lighting.push({ x: x + 7, w: room - 13, slant: 0.24 });
  }
  return lighting;
}
