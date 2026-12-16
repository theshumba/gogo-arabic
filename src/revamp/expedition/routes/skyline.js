import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { flags, flysheet } from '../../art/craft/canvaswork.js';
import { cupola } from '../../art/craft/stone.js';
import { smallShip } from '../../art/craft/details.js';
import { person, colours } from '../ports/buildings.js';
import { vehicle } from '../fieldPaint.js';
import { tile, stages } from './legs.js';
export const wide = 352,
  high = 168;
const ice = [p.ink, p.deep, p.sky, p.mist, p.frost],
  timber = [p.ink, p.walnut, p.timber, p.oak, p.straw];
const skies = [
  threads.brick,
  threads.pine,
  threads.azure,
  threads.indigo,
  threads.lagoon,
  threads.plum,
  threads.azure,
  threads.plum,
  threads.indigo,
];
function ridge(b, t, world) {
  const { r, rand, d } = b;
  for (let k = 0; k < 3; k++) {
    const offset = rand(50),
      a = 18 + k * 6;
    for (let x = 0; x < wide; x++) {
      const v = x + offset;
      const y =
        21 +
        k * 8 +
        Math.floor(Math.sin(v / a) * 6 + Math.sin(v / (a * 0.31)) * 3 + Math.sin(v / 7) * 2);
      r(x, y, 1, 55 - y, t[3 - k]);
      if (k === 2 && x % 5 < 3) d(x, y, world.palette[3]);
    }
  }
}
function port(b, world, t, top) {
  const { r, d, rand } = b;
  for (let i = 0; i < 23; i++) {
    const x = i * 16,
      y = top - rand(16);
    r(x, y, 17, top - y + 4, t[0]);
    r(x + 1, y + 1, 12, top - y + 2, t[2]);
    r(x + 2, y + 1, 8, top - y + 2, t[3]);
    for (let j = 1; j < 4; j++) r(x + 3 * j, y + 3, 1, 3, t[0]);
    if (i % 4 === 1) cupola(b, x + 7, y, 7, t, world.c === 4 ? ice : timber);
    if (i % 5 === 0) {
      r(x + 7, y - 13, 1, 14, t[0]);
      r(x + 8, y - 13, 6, 3, p.blush);
      d(x + 9, y - 11, p.straw);
    }
  }
}
function clouds({ r, rand }, y, colour, a) {
  for (let j = 0; j < 8; j++) {
    const x = rand(wide),
      h = y + rand(23);
    r(x, h, rand(35) + 14, 3, colour, a);
    r(x + 5, h - 3, 16, 3, colour, a);
    r(x - 7, h + 2, 19, 3, colour, a);
  }
}
function city({ r, rand, d }, t, top) {
  for (let j = 0; j < 30; j++) {
    const x = Math.floor(j * 12),
      h = 8 + rand(24);
    r(x, top - h, 13, h, t[0]);
    r(x + 8, top - h + 1, 4, h - 1, t[1]);
    r(x + 3, top - h - 3, 4, 3, t[1]);
    for (let xx = 2; xx < 11; xx += 4)
      for (let y = 2; y < h - 2; y += 4) {
        if (rand(3)) r(x + xx, top - h + y, 2, 2, rand(3) ? p.straw : t[3]);
        else d(x + xx, top - h + y, p.sky);
      }
  }
}
function atmosphere(b, sheet) {
  const { mode, world, weather } = sheet;
  const { r, d, oval, gem, rand, l } = b,
    t = skies[mode],
    [accent, u] = colours(world.c);
  const night = [3, 6, 7, 8].includes(mode);
  for (let i = 0; i < 4; i++)
    r(0, 12 * i, wide, 18, t[night ? Math.floor(i / 2) : (i / 2 + 2) | 0]);
  oval(65, 21, 15, 15, night ? p.mist : p.straw);
  oval(65, 21, 13, 13, night ? p.ivory : p.gilt);
  if (night) {
    for (let i = 0; i < 54; i++) d(rand(wide), rand(44), p.ivory);
    if (mode === 7) {
      oval(65, 22, 10, 10, u[2]);
      for (let i = -23; i <= 23; i++)
        r(65 + i, 22 + Math.round(Math.sin(i / 11) * 4 - i * 0.61), 1, 2, p.gilt);
    }
  } else clouds(b, 4, p.ivory, 0.52);
  if (mode === 3 || mode === 6) city(b, t, 39);
  else if (mode === 7) {
    for (let j = 0; j < 5; j++) gem(181 + j * 28, 22 - rand(9), 2, t[3]);
  } else {
    ridge(b, [t[0], t[1], t[2], t[3]], world);
    if (mode === 2 || mode === 8) port(b, world, t, 39);
  }
  if (mode === 4 || mode === 5) {
    r(0, 44, wide, 124, t[2]);
    clouds(b, 87, p.ivory, 0.18);
    clouds(b, 129, p.mist, 0.3);
    for (let x = 0; x < wide; x++) {
      const y = 157 + Math.floor(4 * Math.sin(x / 9) + 3 * Math.sin(x / 20));
      r(x, y, 1, high - y, t[1]);
      if (x % 4 === 0) d(x, y, t[4]);
    }
    if (mode === 4)
      for (let i = 0; i < 35; i++) {
        const x = rand(wide),
          y = 50 + rand(95);
        l(x, y, x + 5, y - 3, p.mist, 0.36);
      }
  } else if (mode === 2 || mode === 8) {
    r(0, 43, wide, 125, t[2]);
    for (let i = 0; i < 385; i++) {
      const x = rand(wide),
        y = 45 + rand(117);
      r(x, y, 3 + rand(8), 1, i % 2 ? t[1] : t[4], 0.39);
      d(x - 1, y + 1, p.mist, 0.25);
    }
    for (let x = 0; x < wide; x += 7) r(x, 44, 6, 1, p.mist, 0.46);
    for (let x of [20, 95, 189, 260, 313]) smallShip(b, x, 43, u);
  } else if (mode === 3) {
    r(0, 39, wide, 129, t[1]);
    for (let k = 0; k < 7; k++) {
      const y = tile(k, 0).y;
      for (let x = 2; x < wide; x += 6) r(x, y - 2, 2, 7, p.timber);
      for (let a of [0, 3]) r(0, y + a, wide, 1, t[3]);
    }
    for (let x = 15; x < wide; x += 49) {
      r(x, 148, 7, 20, t[0]);
      r(x, 148, 2, 20, t[3]);
      r(x - 2, 148, 11, 4, p.oak);
      l(x + 6, 161, x + 21, 149, t[0]);
    }
  } else if (mode === 6) {
    r(0, 39, wide, 129, t[0]);
    for (let j = 0; j <= 8; j++) {
      const x = tile(0, j).x;
      for (const dx of [-11, 11]) r(x + dx, 39, 1, 119, t[2]);
      r(x - 13, 155, 27, 10, t[1]);
      r(x - 12, 155, 26, 2, p.straw);
      for (let a = -9; a < 10; a += 6) r(x + a, 159, 3, 2, t[4]);
    }
  } else if (mode === 7) {
    r(0, 37, wide, 131, p.shade);
    for (let i = 0; i < 145; i++) d(rand(wide), 46 + rand(116), i % 3 ? t[3] : t[4]);
    for (let x = 32; x <= 320; x += 72) {
      oval(x, 97, 20, 61, t[2]);
      oval(x, 97, 17, 58, p.shade);
      for (let j = 0; j < 9; j++) d(x - 16 + rand(32), 51 + rand(95), t[4]);
    }
  } else {
    r(0, 43, wide, 125, world.palette[1]);
    for (let k = 0; k < 7; k++) {
      const y = tile(k, 0).y;
      for (let x = 0; x < wide; x++) {
        const bend = Math.round(Math.sin(x / 19 + k) * 2);
        r(x, y - 4 + bend, 1, 9, mode === 0 ? p.oak : p.straw, 0.75);
        if (x % 3 === 0) d(x, y + 3 + bend, p.walnut, 0.45);
      }
    }
    for (let j = 0; j < 13; j++) {
      const x = j * 30;
      if (mode === 0 && j % 3 === 0) flysheet(b, x - 5, 146, 40, 12, 17, accent, u, j % 2);
      else {
        r(x + 2, 154, 4, 15, p.walnut);
        oval(x + 5, 153, 10, 7, t[0]);
        oval(x + 4, 152, 9, 5, t[2]);
        oval(x + 2, 150, 6, 4, t[3]);
      }
    }
  }
  if (weather !== 'Clear') {
    r(0, 0, wide, high, weather === 'Fog' ? p.mist : t[1], 0.19);
    for (let n = 0; n < 42; n++)
      r(
        rand(wide),
        rand(high),
        weather === 'Rain' ? 1 : 2,
        weather === 'Rain' ? 4 : 1,
        p.mist,
        0.41
      );
  }
  if (mode === 0 || mode === 1) flags(b, 273, 5, 64, 5, t, accent);
}
export function scenery(sheet) {
  const w = workbench({ id: sheet.world.name }, 'oasis');
  w.layer('Departure ' + sheet.mode, 0, 0, wide, high, 0, (b) => atmosphere(b, sheet));
  return w.extras[0].canvas;
}
function craft(ctx, mode, x, y, art, row, phase, flag) {
  const r = (a, z, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(x + a, y + z, w, h);
  };
  const kind = ['camel', 'horse', 'ferry', 'rail', 'glider', null, 'cable', 'shuttle', 'ship'][
    mode
  ];
  if (mode === 5) {
    for (let j = -27; j <= 27; j++) {
      const radius = 1 + Math.round(13 * Math.sqrt(1 - (j / 27) ** 2));
      r(j, -28 - radius, 1, radius * 2, p.ink);
      r(
        j,
        -27 - radius,
        1,
        Math.max(0, radius * 2 - 2),
        j % 11 < 0
          ? Math.abs(j % 11) < 3
            ? p.straw
            : p.blush
          : Math.abs(j % 11) < 2
            ? p.straw
            : p.red
      );
      r(j, -27 - radius, 1, 1, p.ivory);
    }
    for (let dx of [-9, 9]) r(dx, -16, 1, 14, p.walnut);
  } else {
    vehicle(ctx, x, y, kind, true, phase, flag);
  }
  if (mode <= 2 || mode === 4 || mode === 8) {
    person(
      ctx,
      art,
      row,
      x + (mode === 8 ? -5 : 0),
      y - (mode === 0 ? 14 : mode === 1 ? 9 : mode === 4 ? 0 : mode === 8 ? 7 : 5),
      'left'
    );
  }
  if (mode === 5 || mode === 3 || mode === 7 || mode === 6) {
    const n = mode === 3 || mode === 7 ? 3 : 1;
    for (let a = 0; a < n; a++) {
      const xx = (a - ((n - 1) >> 1)) * 10;
      r(xx - 4, -14, 8, 7, p.deep);
      r(xx - 3, -13, 6, 4, p.oak);
      r(xx - 2, -13, 4, 3, p.gilt);
    }
    if (mode === 5) {
      r(-12, -8, 24, 9, p.ink);
      r(-11, -7, 22, 7, p.cedar);
      r(-11, -7, 22, 1, p.gilt);
    }
  }
}
export function paintTravel(canvas, sky, sheet, state, art = {}, row = 0, fraction = 1, pennant) {
  const g = canvas.getContext('2d');
  g.imageSmoothingEnabled = false;
  g.drawImage(sky, 0, 0);
  const r = (x, y, w, h, c, a = 1) => {
    g.fillStyle = c;
    g.globalAlpha = a;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  r(0, 41, wide, 115, p.shade, 0.18);
  for (let j = 0; j <= stages; j++) {
    for (let v = 0; v < 7; v++) {
      const { x, y } = tile(v, j);
      if (sheet.targets[j] !== null && j > 0) {
        if (v === sheet.targets[j]) {
          for (let k = -8; k <= 8; k++) {
            const a = 8 - Math.abs(k);
            r(x - a, y + k, a * 2 + 1, 1, p.ink);
            if (a) r(x - a + 1, y + k, a * 2 - 1, 1, j <= state.i ? p.leaf : p.gilt);
          }
          r(x - 2, y - 2, 5, 5, p.ink);
          r(x - 1, y - 1, 3, 3, p.ivory);
        } else r(x - 1, y - 1, 3, 3, p.shade, 0.66);
      } else r(x - 1, y - 1, 3, 3, p.ivory, 0.54);
    }
  }
  const path = (a, b, c, w) => {
    for (let x = 0; x <= 36; x += 3) {
      const z = a.y + ((b.y - a.y) * x) / 36;
      r(a.x - x - w, z - w, w * 2 + 1, w * 2 + 1, p.ink, 0.66);
      r(a.x - x, z, 2, 2, c);
    }
  };
  for (let j = 1; j <= state.i; j++)
    path(tile(state.track[j - 1], j - 1), tile(state.track[j], j), p.leaf, 1);
  const now = tile(state.y, state.i);
  if (!state.done)
    for (const o of state.options.filter((o) => o.safe)) {
      const next = tile(o.y, state.i + 1);
      path(now, next, o.ok ? p.ivory : p.blush, 1);
      if (o.ok) {
        r(next.x - 3, next.y - 3, 7, 7, p.ink);
        r(next.x - 2, next.y - 2, 5, 5, p.ivory);
      }
    }
  const last = state.i ? tile(state.track[state.i - 1], state.i - 1) : now;
  const x = Math.round(last.x + (now.x - last.x) * fraction),
    y = Math.round(last.y + (now.y - last.y) * fraction);
  g.globalAlpha = 1;
  craft(g, sheet.mode, x, y, art, row, Math.round(fraction * 3), pennant);
}
