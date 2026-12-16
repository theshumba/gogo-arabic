import { paint as p, threads as t } from '../../art/craft/pixel.js';
import { frameRect } from '../../shell/looks.js';
import { athletes } from '../athletes.js';
import { course, districts, xy } from './coast.js';
import { banner, coastChart, panel } from './harbour.js';
import { drawRail } from './railArt.js';
import { backdrop } from './surfaces.js';

const shades = [banner[0], banner[3]],
  cache = new Map();
function picture(name, w, h, draw) {
  if (!cache.has(name)) cache.set(name, panel(name, w, h, draw));
  return cache.get(name);
}
function begin(el) {
  const ctx = el.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const rect = (x, y, w, h, c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const stamp = (canvas, x, y) =>
    ctx.drawImage(
      canvas,
      Math.round(x) - Math.floor(canvas.width / 2),
      Math.round(y) - Math.floor(canvas.height / 2)
    );
  return { ctx, rect, stamp };
}
function corners(rect, x, y, w, h, c) {
  for (const i of [-1, 1])
    for (const j of [-1, 1]) {
      const u = x + i * w,
        v = y + j * h;
      rect(u - (i > 0 ? 5 : 1), v - 1, 7, 3, p.shade);
      rect(u - 1, v - (j > 0 ? 5 : 1), 3, 7, p.shade);
      rect(u - (i > 0 ? 4 : 0), v, 5, 1, c);
      rect(u, v - (j > 0 ? 4 : 0), 1, 5, c);
    }
}
function flag(club, level) {
  return picture('flag:' + club + '-' + level, 20, 24, ({ r, gem, d }) => {
    const t = club < 0 ? [p.shade, p.walnut, p.cedar, p.ivory, p.walnut] : banner[club];
    r(2, 2, 3, 21, p.ink);
    r(3, 3, 1, 19, p.straw);
    gem(3, 2, 2, p.ink);
    d(3, 2, p.ivory);
    for (let i = 0; i < 14; i++) {
      const y = 3 + Math.floor(i / 6);
      r(5 + i, y, 1, 11, t[0]);
      r(5 + i, y + 1, 1, 9, t[3]);
      d(5 + i, y + 9, t[2]);
    }
    if (club === 0) gem(11, 9, 3, p.walnut);
    if (club === 1) for (let i = 0; i < 4; i++) r(12 - i, 7 + i, 1 + 2 * i, 1, p.ivory);
    if (club === 2) {
      r(8, 8, 7, 4, p.ivory);
      r(9, 9, 5, 2, t[2]);
    }
    if (club === 3) {
      r(10, 6, 2, 6, p.ivory);
      r(14, 7, 2, 6, p.ivory);
    }
    if (level) {
      r(0, 18, 17, 6, p.ink);
      for (let i = 0; i < 3; i++) r(2 + i * 5, 19, 3, 4, i < level ? p.gilt : p.timber);
    }
  });
}
export function chart(el, state, selected) {
  const { ctx, rect, stamp } = begin(el);
  ctx.drawImage(coastChart(), 0, 0);
  for (const d of districts) {
    const area = state.areas[d.id],
      x = d.x * 16 + 8,
      y = d.y * 16 + 8;
    stamp(flag(area.owner, area.level), x + 19, y - 12);
    if (d.id === selected) corners(rect, x + 4, y - 7, 26, 20, p.ivory);
    if (state.news === d.id) stamp(notice(), x - 20, y - 13);
    if (area.peace > 0) {
      rect(x - 16, y + 1, 7, 5, p.ink);
      rect(x - 15, y + 2, 5, 3, p.ivory);
    }
  }
}

function cutter({ r, d, l, gem, oval }, T, dir) {
  const sign = dir === 2 ? -1 : 1;
  const slant = dir === 1 ? 1 : dir === 3 ? -1 : 0;
  const x = 15,
    y = 23;
  oval(x, y + 2, 11, 3, t.azure[0], 0.55);
  for (let k = 0; k < 3; k++)
    r(x - 7 + k * 2 - sign * 4, y + 4 + k, 14 - 4 * k, 1, k === 0 ? p.mist : p.sky, 0.83);
  for (let i = -12; i <= 12; i++) {
    const a = x + i * sign,
      v = y - 4 + Math.floor((i * slant) / 5) - Math.floor(Math.abs(i) ** 2 / 55);
    const h = 7 - Math.floor(Math.abs(i) / 3);
    r(a, v, 1, h, p.ink);
    r(a, v + 1, 1, h - 2, T[2]);
    d(a, v + 1, p.straw);
  }
  r(x - 3, y - 21, 2, 18, p.ink);
  r(x - 3, y - 21, 1, 16, p.oak);
  for (let i = 0; i < 14; i++) {
    const w = 1 + Math.floor(i * 0.76),
      a = x - 1 + Math.round(Math.sin(i * 0.2) * 1.7);
    r(a - 1, y - 19 + i, w + 2, 1, p.ink);
    r(a, y - 19 + i, w, 1, i === 10 || i === 5 ? T[2] : i > 10 ? T[3] : p.ivory);
    d(a + w, y - 19 + i, p.oak);
  }
  for (let i = 0; i < 8; i++) r(x - 3 - i, y - 14 + i, Math.max(1, i), 1, i < 5 ? T[3] : p.ivory);
  gem(x - 2, y - 20, 1, p.gilt);
  r(x - 1, y - 21, 5, 3, T[2]);
  d(x + 1, y - 20, T[4]);
  l(x - 11, y - 6, x - 4, y - 5, p.gilt);
}
function glider({ r, d, l, oval }, T, dir) {
  const x = 17,
    y = 15,
    bank = dir === 2 ? -1 : dir === 0 ? 1 : 0;
  oval(x + 1, y + 8, 13, 2, p.deep, 0.28);
  for (let i = -16; i <= 16; i++) {
    const h = 12 - Math.floor(Math.abs(i) * 0.54),
      u = x + i,
      v = y - 10 + Math.floor(Math.abs(i) * 0.44) + Math.round((i * bank) / 4);
    r(u, v, 1, h, p.ink);
    r(u, v + 1, 1, h - 2, Math.abs(i) % 7 < 3 ? T[2] : p.ivory);
    d(u, v + 1, Math.abs(i) % 7 < 3 ? T[4] : p.frost);
    d(u, v + h - 2, T[1]);
  }
  for (let a of [-1, 1]) l(x + a * 10, y - 1 + a * bank * 2, x, y + 5, p.walnut);
  r(x - 2, y - 7, 5, 14, p.shade);
  r(x - 1, y - 6, 3, 12, T[2]);
  r(x - 1, y - 5, 3, 3, p.mist);
  r(x, y - 5, 1, 11, T[4]);
  r(x - 6, y + 5, 13, 3, p.ink);
  r(x - 5, y + 5, 11, 2, T[3]);
  r(x - 1, y + 4, 3, 4, T[1]);
  d(x, y + 4, p.ivory);
  if (dir === 1) {
    r(x - 4, y - 8, 9, 3, T[0]);
    r(x - 3, y - 7, 7, 1, T[4]);
  }
}
function actor(el, art, region, a, selected, tween, step, bob) {
  const { stamp, ctx, rect } = el,
    T = shades[a.side];
  // Draw both segments of a fast turn, so a corner can never cut through a wall.
  let start = a.from ?? a.pos,
    end = a.pos,
    t = tween;
  if (a.via != null) {
    if (tween < 0.5) {
      end = a.via;
      t = tween * 2;
    } else {
      start = a.via;
      t = tween * 2 - 1;
    }
  }
  const [x, y] = xy(end),
    [u, v] = xy(start);
  const bump = a.bump == null ? 0 : Math.round(3 * Math.sin(tween * Math.PI));
  const cx = 8 + Math.round(16 * (u + (x - u) * t)) + bump * ([1, 0, -1, 0][a.bump] || 0);
  const cy = 8 + Math.round(16 * (v + (y - v) * t)) + bump * ([0, 1, 0, -1][a.bump] || 0);
  const dir = a.dir ?? (a.side === 0 ? 0 : 2);
  if (region === 0) {
    stamp(
      picture('runner' + a.side, 22, 10, ({ oval }) => {
        oval(11, 5, 10, 4, p.shade);
        oval(11, 5, 9, 3, T[3]);
        oval(11, 5, 7, 2, T[1]);
      }),
      cx,
      cy + 5
    );
    const f = frameRect(
      athletes[a.id].row,
      ['right', 'down', 'left', 'up'][dir],
      a.pos === a.from ? 0 : step
    );
    ctx.drawImage(art.people, f.x, f.y, 16, 24, cx - 8, cy - 17, 16, 24);
  } else {
    const boat = region === 1;
    const img = picture('craft' + region + a.side + dir, boat ? 31 : 35, 30, (b) =>
      (boat ? cutter : glider)(b, T, dir)
    );
    stamp(img, cx, cy - (boat ? 5 : 2) + bob);
  }
  if (a.cargo >= 0)
    stamp(
      picture('crate', 10, 10, ({ r, l }) => {
        r(0, 0, 10, 10, p.ink);
        r(1, 1, 8, 8, p.cedar);
        l(1, 1, 8, 8, p.straw);
        l(8, 1, 1, 8, p.gilt);
        r(1, 1, 8, 1, p.ivory);
      }),
      cx - 8,
      cy + 5
    );
  if (selected) {
    corners(rect, cx, cy - 4, region === 2 ? 17 : 13, 14, p.frost);
    stamp(pointer(), cx, cy - 24 + bob);
  } else {
    rect(cx - 4, cy + 7, 9, 4, p.ink);
    rect(cx - 3, cy + 8, 7, 2, T[3]);
    if (a.side === 1) rect(cx, cy + 8, 1, 2, T[0]);
  }
  if (a.surge > 0) for (let i = 0; i < 3; i++) rect(cx - 3 + i * 3, cy + 10 - i, 2, 2, p.ivory);
}
function pointer() {
  return picture('me', 13, 9, ({ r }) => {
    for (let i = 0; i < 6; i++) r(i, i, 13 - 2 * i, 3, p.shade);
    for (let i = 0; i < 5; i++) r(i + 2, i + 1, 9 - 2 * i, 1, p.gilt);
  });
}
function notice() {
  return picture('call', 11, 16, ({ r, oval }) => {
    oval(5, 7, 5, 7, p.shade);
    oval(5, 7, 4, 6, p.gilt);
    r(4, 3, 3, 6, p.red);
    r(4, 10, 3, 2, p.red);
  });
}
function marker(index, side) {
  return picture('mark' + index + side, 25, 30, ({ r, d, oval, gem }) => {
    const T = side >= 0 ? shades[side] : t.pine;
    oval(12, 23, 12, 6, p.shade);
    oval(12, 23, 11, 5, T[3]);
    oval(12, 23, 10, 4, T[1]);
    oval(12, 23, 8, 3, T[2]);
    r(10, 13, 5, 12, T[0]);
    r(11, 13, 2, 11, p.oak);
    gem(12, 11, 10, T[0]);
    gem(12, 11, 9, T[2]);
    gem(12, 11, 8, p.gilt);
    r(5, 5, 15, 14, p.shade);
    r(6, 6, 13, 12, p.ivory);
    r(6, 16, 13, 2, T[3]);
    for (let i = 0; i <= index; i++) {
      r(11 + 4 * i - index * 2, 8, 2, 6, p.shade);
      d(11 + 4 * i - index * 2, 7, p.oak);
    }
  });
}
function flow(direction) {
  return picture('arrow' + direction, 16, 16, ({ r }) => {
    const v = direction === 2 || direction === 3 ? -1 : 1;
    for (const z of [1, 0])
      for (let i = 0; i < 4; i++)
        for (let a of [-1, 1]) {
          const k = 8 + (1 - i) * v,
            j = 8 + i * a;
          r(direction % 2 ? j : k, (direction % 2 ? k : j) + z, 2, 2, z ? p.ink : p.ivory);
        }
  });
}
export function drawCourse(canvas, art, g, frac = 1, frame = 0, preview = [], withLink = true) {
  const b = course(g.district),
    el = begin(canvas),
    { ctx, stamp, rect } = el;
  ctx.drawImage(backdrop(b), 0, 0);
  function at(n, img, dy = 0) {
    const [x, y] = xy(n);
    stamp(img, x * 16 + 8, y * 16 + 8 + dy);
  }
  for (const n of b.fast) at(n, flow(g.wind));
  if (withLink) drawRail(ctx, g, frac);
  for (const n of preview) {
    const [x, y] = xy(n);
    rect(x * 16 + 5, y * 16 + 5, 6, 6, p.shade);
    rect(x * 16 + 6, y * 16 + 6, 4, 4, p.gilt);
  }
  if (g.target != null) {
    const [x, y] = xy(g.target);
    corners(rect, x * 16 + 8, y * 16 + 8, 13, 12, p.gilt);
  }
  for (let i = 0; i < 3; i++) {
    const pos = b.marks[i];
    at(pos, marker(i, g.claim[i]), -6);
    if ((!g.mode || g.mode === 'relay') && g.call === i) at(pos, notice(), -23);
    if (g.mode === 'race' && g.points[0] === i) at(pos, notice(), -23);
  }
  const order = g.crew
    .map((a, i) => [a, i])
    .sort(([a, i], [b, j]) => (i === g.pilot ? 1 : j === g.pilot ? -1 : a.pos - b.pos));
  for (const [a, i] of order)
    if (i !== g.rideSlot || frac === 1)
      actor(
        el,
        art,
        b.d.region,
        a,
        i === g.pilot,
        frac,
        frame % 4,
        frame && (frame + i) % 8 > 4 ? 1 : 0
      );
}
