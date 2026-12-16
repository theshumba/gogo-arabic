import { paintRoute, paintRequest } from './requestArt.js';
import { displayShelf } from './keepsakes.js';
// All stock and benches sit on the same native 16 px grid as the cast.
// The upper wall is three tiles high. Behind the rail, changing light
// follows the period in Town. Each district has its own architecture.
import { inks, tools, ornament, swatch } from '../life/pixels.js';
import { designByShape, pieceName } from '../life/furnishings.js';
import { drawPiece } from '../life/fittings.js';
import { draw as tailor } from '../character/tailor.js';
import { frameRect } from '../shell/looks.js';
import { mix } from '../expedition/routes.js';
import { px, spawn, roomPlan, workshopSize } from './shops.js';
export { workshopSize };
const {
  ink,
  edge,
  dark,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  plum,
  violet,
  night,
  charcoal,
  stone,
  limestone,
  leaf,
  pine,
  green,
  lime,
  jade,
  sea,
  water,
  air,
  shade,
  ray,
  linen,
  blush,
} = inks;
const pigments = [
  {
    dark: edge,
    side: oak,
    wall: sand,
    trim: red,
    cloth: rust,
    tile: linen,
    line: limestone,
    dye: 1,
  },
  { dark: pine, side: leaf, wall: lime, trim: jade, cloth: leaf, tile: sand, line: ochre, dye: 9 },
  { dark: dark, side: edge, wall: ochre, trim: rust, cloth: sea, tile: ochre, line: edge, dye: 4 },
  {
    dark: charcoal,
    side: jade,
    wall: sea,
    trim: jade,
    cloth: plum,
    tile: limestone,
    line: stone,
    dye: 15,
  },
  { dark: charcoal, side: jade, wall: air, trim: jade, cloth: sea, tile: oak, line: edge, dye: 11 },
  {
    dark: plum,
    side: edge,
    wall: blush,
    trim: red,
    cloth: plum,
    tile: linen,
    line: limestone,
    dye: 16,
  },
];
const bannerTones = [red, leaf, swatch(11), violet, rust, plum, jade];
export function study(id, spec = 0) {
  return {
    id,
    spec,
    position: spawn,
    dir: 'up',
    phase: 0,
    today: id % 3,
    goal: 1,
    medals: [0, 0, 0],
    period: id === 16 || id === 21 || id === 37 ? 2 : 0,
    look: 0,
    level: 0,
  };
}
function masonry(t, x, y, w, h, colour, shadeColour, seed) {
  const { r } = t;
  r(x, y, w, h, shadeColour);
  for (let v = 0; v < h; v += 8)
    for (let u = v % 16 ? -12 : 0; u < w; u += 24) {
      const dx = Math.max(0, u),
        ww = Math.min(w, u + 23) - dx;
      r(x + dx, y + v, ww, 7, colour);
      const q = mix(seed + dx + v * 72);
      r(x + dx + 1, y + v, ww - 1, 1, ray);
      if (q % 5 < 2) r(x + dx + 2, y + v + 4, ww > 10 ? 5 : 2, 1, shade);
    }
}
function landscape(t, left, width, p, run, f, dock = false) {
  const { r, oval, dot, line } = t;
  const noon = run.period === 1,
    dusk = run.period === 2;
  const end = left + width,
    accent = dusk ? swatch(14) : noon ? air : water;
  r(left, 5, width, 42, accent);
  const sun = left + Math.floor(width * 0.68);
  if (width > 80 || left === 129) oval(sun, 17, 6, 6, dusk ? glint : cream);
  for (let i = 0; i < width - 30; i += 32) {
    const x = left + 5 + i,
      y = 12 + (mix(i + run.id) % 10);
    r(x, y, 13, 1, dusk ? violet : glint);
    r(x + 3, y - 2, 7, 2, dusk ? violet : glint);
  }
  for (let u = 0; u + 9 < width; u += 9) {
    const seed = mix(u + run.id),
      h = 5 + (seed % 12);
    const tone = dusk ? [charcoal, night, violet] : [sand, limestone, glint];
    const x = left + u;
    r(x, 35 - h, 9, h, tone[seed % 3]);
    if (seed % 4 === 0) oval(x + 4, 36 - h, 4, 4, tone[(seed + 1) % 3]);
    r(x + 2, 37 - h, 2, 3, dusk ? gold : oak);
  }
  r(left, 32, width, 15, dusk ? charcoal : sea);
  for (let u = 0; u < width - 11; u += 14) {
    for (const j of [0, 1, 2]) {
      const x = left + u + ((f + j * 5) % 6),
        y = 34 + ((u + j * 3) % 10);
      r(x, y, j + 3, 1, dusk ? sea : j === 1 ? air : water);
    }
  }
  if (dock) {
    for (const off of [31, 119, 224]) {
      const u = off + Math.floor(Math.sin((f + off) / 10) * 3),
        v = 40 - (f % 9 === 3 ? 1 : 0);
      r(u - 10, v - 1, 23, 2, ink);
      r(u - 7, v + 1, 17, 2, edge);
      r(u - 4, v + 3, 11, 1, water);
      r(u, v - 18, 1, 19, oak);
      for (let j = 2; j < 16; j++)
        r(
          u - Math.floor(j * 0.62),
          v - 18 + j,
          Math.floor(j * 0.62),
          1,
          j % 8 === 0 ? gold : cream
        );
      line(u + 1, v - 15, u + 9, v - 3, cream);
    }
  } else if (run.id >= 7 && run.id < 14) {
    r(left, 37, width, 10, pine);
    for (let x = left + 6; x < end - 7; x += 13) {
      const y = 31 + (mix(x) % 4);
      r(x - 2, y + 3, 4, 13, edge);
      oval(x, y, 7, 7, pine);
      oval(x - 1, y - 1, 6, 6, leaf);
      oval(x + 1, y - 3, 4, 3, green);
      for (let k = 0; k < 3; k++) dot(x - 3 + k * 3, y - (k % 2) * 4, blush);
    }
  }
}
function window(t, x, w, p, run, f) {
  const { box, r, line, dot } = t;
  box(x, 4, w, 40, p.dark);
  landscape(t, x + 3, w - 6, p, run, f);
  for (const u of [x + 2, x + w - 5, x + Math.floor(w / 2) - 1]) {
    r(u, 4, 3, 40, p.dark);
    r(u, 5, 1, 36, ochre);
  }
  r(x + 3, 25, w - 6, 2, p.dark);
  for (let k = 0; k < 7; k++) {
    r(x + 2, 5 + k, 8 - k, 1, p.dark);
    r(x + w - 10 + k, 5 + k, 8 - k, 1, p.dark);
  }
  box(x - 2, 39, w + 4, 5, oak);
  line(x, 40, x + w - 1, 40, cream);
  for (let i = 1; i < w - 5; i += 7) {
    dot(x + i, 42, gold);
  }
}
function lamp(t, x, y, f) {
  const { r, box, aureole, gem } = t;
  r(x - 1, y - 10, 3, 13, ink);
  box(x - 5, y, 11, 16, edge);
  box(x - 6, y + 1, 13, 5, ochre);
  r(x - 3, y + 6, 7, 7, gold);
  r(x - 2, y + 6, 2, 6, cream);
  r(x + 1, y + 6, 1, 7, ochre);
  gem(x, y + 14, gold);
  aureole(x, y + 9, 9 + (f % 4 === 0 ? 1 : 0), gold);
}
function backWall(t, map, run, p, f) {
  const { r, box, dot, tile, line, oval } = t;
  const d = map.shop.job.district;
  masonry(t, 0, 0, 320, 48, p.wall, p.side, run.id);
  if (d === 1 || d === 4) {
    landscape(t, 4, 312, p, run, f, d === 4);
    if (d === 4) {
      r(0, 44, 320, 5, dark);
      for (let x = 6; x < 316; x += 18) {
        box(x, 34, 6, 16, oak);
        r(x + 1, 37, 4, 2, cream);
      }
      r(0, 38, 320, 3, edge);
      r(0, 38, 320, 1, sand);
    } else {
      for (let x = 0; x < 320; x += 8) {
        r(x, 41, 7, 7, leaf);
        r(x, 40 + (x % 3), 6, 5, green);
        dot(x + 2, 40 + (x % 3), gold);
      }
    }
  } else if (d === 3 || d === 5) {
    for (const x of [36, 126, 216]) window(t, x, 68, p, run, f);
    for (const x of [20, 111, 201, 293]) {
      r(x - 6, 7, 12, 40, p.dark);
      r(x - 5, 7, 10, 38, p.side);
      tile(x - 3, 7, 6, 38, run.id % 10, p.trim, gold);
    }
  } else {
    window(t, 110, 100, p, run, f);
    for (const x of [24, 232]) {
      box(x, 7, 64, 39, p.dark);
      for (let i = 0; i < 2; i++) {
        r(x + 3, 11 + i * 16, 58, 14, edge);
        for (let j = 0; j < 5; j++)
          ornament(t, map.shop.decor[(i + j) % 3], x + j * 11 + 9, 23 + i * 15, p.cloth);
        box(x + 1, 23 + i * 15, 62, 4, oak);
      }
    }
  }
  const rail = d === 1 ? pine : edge;
  box(0, 0, 320, 6, p.side, rail);
  for (let i = 0; i < 20; i++) {
    const x = i * 16,
      c = i % 2 ? p.cloth : cream;
    if (d === 4 || d === 0 || d === 1) {
      const height = i % 2 ? 13 : 12;
      r(x, 4, 16, height - 4, c);
      r(x + 1, height, 14, 2, c);
      r(x + 3, height + 2, 10, 1, shade);
      r(x, 4, 2, height - 4, shade);
      r(x + 4, 4, 3, height - 4, ray);
    } else {
      r(x + 3, 2, 10, 2, gold);
      dot(x, 2, cream);
    }
  }
  if (d !== 4) {
    box(0, 43, 320, 7, p.dark);
    tile(1, 44, 318, 4, d, p.trim, gold);
  }
  for (const x of [0, 309]) {
    box(x, 0, 11, 50, p.side);
    box(x - 2, 4, 15, 8, oak);
    for (const j of [5, 9, 39, 43]) r(x + 1, j, 9, 1, gold);
  }
  const lamps = d === 3 || d === 5 ? [20, 111, 201, 296] : [14, 98, 221, 305];
  for (const x of lamps) lamp(t, x, 17, f);
  if (d === 1 || d === 4)
    for (const x of [95, 218]) {
      box(x, 13, 6, 36, p.side);
      r(x + 1, 14, 2, 34, sand);
      for (const i of [20, 26, 37, 40]) line(x - 1, i, x + 6, i, gold);
    }
  if (d === 3) {
    for (let j = 0; j < 4; j++) {
      oval(157 + j, 9 + j * 6, 3, 3, gold);
      dot(157 + j, 9 + j * 6, glint);
    }
  }
}
function rug(t, x, y, w, h, tone, style) {
  const { box, tile, r } = t;
  for (let j = 1; j < h - 1; j += 3) {
    r(x - 3, y + j, w + 6, 1, cream);
  }
  box(x, y, w, h, tone);
  tile(x + 2, y + 2, w - 4, h - 4, style, tone, gold);
  box(x + 5, y + 4, w - 10, h - 8, tone, cream);
  for (let j = 8; j < w - 7; j += 9) {
    r(x + j, y + 6, 3, 2, shade);
    r(x + j, y + h - 8, 3, 2, shade);
  }
}
function deck(t, map, p, run, f) {
  const { r, box, dot, line, tile } = t,
    d = map.shop.job.district;
  if (d === 0 || d === 3 || d === 5) masonry(t, 0, 48, 320, 176, p.tile, p.line, run.id);
  else {
    r(0, 48, 320, 176, p.line);
    for (let y = 48; y < 224; y += 8)
      for (let x = y % 16 ? -23 : 0; x < 320; x += 48) {
        const n = mix(y * 143 + x);
        r(x, y, 47, 7, p.tile);
        r(x, y, 47, 1, ray);
        r(x + 4 + (n % 12), y + 2, 14 + (n % 11), 1, n % 4 ? shade : ray);
        dot(x + 2, y + 3, p.line);
        dot(x + 44, y + 3, p.line);
      }
  }
  if (d === 1) {
    for (let x = 0; x < 320; x += 8)
      for (let y = 48; y < 224; y += 8) {
        if (mix(3 * x + y + run.id) % 7 === 0) {
          r(x, y, 7, 7, shade);
          dot(x + 3, y + 2, ochre);
        }
      }
  }
  for (const x of [0, 304]) {
    box(x, 46, 16, 178, p.dark);
    tile(x + 3, 47, 10, 167, d, p.side, ochre);
    for (let i = 0; i < 4; i++) {
      const y = i * 46 + 48;
      box(x, y, 16, 9, p.trim);
      r(x + 3, y + 4, 10, 2, gold);
      if (i === 1 || i === 3) lamp(t, x + 7, y - 21, f);
    }
  }
  if (d === 3 || d === 5) {
    for (const seam of [72, 136, 199]) {
      r(16, seam, 288, 1, stone);
      for (let i = 18; i < 300; i += 6) {
        dot(i, seam, glint);
        dot(i + 1, seam, cream);
      }
    }
  }
  const bench = map.objects[4];
  for (const station of map.objects) {
    const u = station.x * 16 + 8,
      v = station.y * 16 + 16;
    const bright = [1, 2, 7].includes(station.id);
    const width = [0, 2, 4].includes(station.id) ? 49 : 43;
    const x = u - (width - 1) / 2;
    box(x, v - 10, width, 12, bright ? p.side : ochre);
    r(x + 1, v - 8, width - 2, 3, bright ? swatch((run.id + station.id) % 20) : sand);
    for (let j = 2; j < width - 2; j += 7) {
      r(x + j, v - 3, 3, 1, gold);
      dot(x + j, v - 2, ink);
    }
  }

  rug(t, (bench.x - 2) * 16 + 4, (bench.y - 1) * 16 + 2, 72, 44, p.cloth, run.id % 10);
  for (const n of [0, 3, 5]) {
    const s = map.stations[n];
    if (s !== bench)
      rug(
        t,
        (s.x - 1) * 16 + 1,
        (s.y + 1) * 16,
        46,
        14,
        n === 0 ? p.trim : n === 3 ? bannerTones[run.id % 7] : jade,
        n + run.spec
      );
  }
  for (let x = 0; x < 320; x += 16) {
    const c = x >= 128 && x <= 176;
    if (c) {
      r(x, 208, 16, 16, dark);
      r(x, 211, 16, 5, oak);
      r(x, 212, 16, 1, cream);
      r(x, 218, 16, 6, ochre);
      r(x, 218, 16, 1, sand);
    } else {
      r(x, 208, 16, 16, p.dark);
      box(x, 208, 16, 7, p.side);
      r(x + 1, 210, 14, 1, cream);
      r(x + 3, 218, 10, 2, shade);
      if ((x / 16) % 2 === 0) dot(x + 5, 220, gold);
    }
  }
  for (const x of [123, 191]) {
    box(x, 203, 8, 21, oak);
    r(x + 1, 205, 6, 4, gold);
  }
  if (run.period !== 2 && d !== 4) {
    for (let j = 0; j < 28; j++) {
      r(134 + j, 51 + j, 21, 1, ray);
      r(159 + j, 51 + j, 24, 1, ray);
    }
  }
  for (const n of [0, 1, 2]) {
    const x = 133 + n * 19;
    if (run.medals?.[n]) {
      line(x, 213, x + 13, 213, cream);
      r(x + 4, 210, 6, 9, [red, sea, jade][n]);
      dot(x + 7, 212, gold);
    }
  }
}
function prop(g, t, shop, st, p, run, f) {
  const { r, box, shadow, gem, dot } = t;
  const u = st.x * 16 + 8,
    v = st.y * 16 + 16;
  const design = designByShape[st.piece];
  const accent = (p.dye + st.id * 3 + run.spec * 2) % 20;
  let contents = shop.decor;
  if (st.id === 0) contents = ['Letter', 'Book', 'Ink pot'];
  if (st.id === 6) contents = ['Teacup', 'Teapot', 'Date plate'];
  if (st.id === 5) contents = ['Scroll', shop.decor[run.spec], 'Letter'];
  shadow(u - 23, v - 4, 45);
  g.save();
  g.translate(u - 24, v - 48);
  drawPiece(g, { item: pieceName(design.s, (run.id + st.id) % 10, accent), decor: contents });
  g.restore();
  const completed = run.visits?.includes(st.id);
  const marker = st.id === run.goal;
  if (completed) {
    box(u + 14, v - 6, 8, 7, pine);
    gem(u + 18, v - 3, lime);
  }
  if (st.id === 2 && [0, 2].includes(shop.job.district)) {
    for (let i = 0; i < 3; i++) {
      const j = (f + 6 * i) % 15;
      dot(u + i * 3 - 4 + Math.round(Math.sin(f / 3 + i)), v - 34 - j, cream);
    }
  }
  if (marker) {
    const x = u,
      y = v + 9;
    box(u - 7, v + 2, 15, 13, ink, gold);
    r(x - 3, y - 3, 7, 5, gold);
    r(x - 2, y - 2, 5, 3, cream);
    for (const j of [-1, 1]) {
      r(u + j * 21 - 1, v - 14, 2, 12, gold);
      r(u + j * 18 - 1, v - 3, 7, 2, gold);
    }
  }
}
function smallWorks(t, map, run, p, f) {
  const { box, r, dot, line, oval, shadow } = t;
  map.trinkets.forEach((pos, i) => {
    const [x, y] = px(pos),
      u = x + 8;
    shadow(x, y + 14, 16);
    const kind = (i + run.id + run.spec) % 8;
    const accent = swatch((p.dye + i + run.spec) % 20);
    if (kind === 0 || kind === 4 || kind === 6) {
      box(x + 1, y + 4, 14, 11, oak);
      box(x, y + 2, 16, 5, accent);
      for (let k = -1; k < 2; k++) {
        const h = y - (kind === 0 ? 8 : 3);
        line(u, h + 10, u + k * 6, h, pine);
        oval(u + k * 5, h + 2, 4, 3, pine);
        oval(u + k * 5, h, 4, 3, leaf);
        oval(u + k * 5 - 1, h - 1, 2, 2, green);
        if (kind !== 4) {
          r(u + k * 5 - 1, h + 1, 3, 3, kind === 0 ? blush : cream);
          dot(u + k * 5, h + 2, gold);
        }
      }
      return;
    }
    if (kind === 5) {
      box(x + 3, y + 5, 10, 10, edge);
      r(x + 5, y + 7, 6, 2, gold);
      lamp(t, u, y - 7, f);
      box(u - 3, y - 18, 7, 5, ochre);
      dot(u, y - 19, cream);
      return;
    }
    box(x + 1, y + 3, 14, 12, oak);
    r(x + 3, y + 7, 10, 2, ochre);
    box(x, y + 1, 16, 6, kind === 1 ? p.trim : accent);
    ornament(t, kind === 2 ? 'Teacup' : map.shop.decor[(kind + run.spec) % 3], u, y + 2, p.cloth);
  });
}
function person(g, t, people, x, y, row, dir, step, fit) {
  t.shadow(x + 1, y + 14, 14);
  if (fit) {
    tailor(g, fit, x, y - 8, dir, step);
    return;
  }
  if (!people) return;
  const q = frameRect(row, dir, step);
  g.drawImage(people, q.x, q.y, 16, 24, x, y - 8, 16, 24);
}
export function paintWorkshop(g, people, run, f = 0, tween = 1) {
  g.imageSmoothingEnabled = false;
  const t = tools(g),
    map = roomPlan(run.id, run.spec),
    p = pigments[map.shop.job.district];
  const { r, box, gem, aureole } = t;
  deck(t, map, p, run, f);
  if (run.request) paintRoute(g, run, f);
  backWall(t, map, run, p, f);
  if (run.shelf?.length) displayShelf(g, run.shelf);
  for (const o of map.objects) prop(g, t, map.shop, o, p, run, f);
  smallWorks(t, map, run, p, f);
  for (const p of run.request ? [] : (run.walk ?? [])) {
    const [x, y] = px(p);
    box(x + 5, y + 6, 6, 5, gold);
  }
  for (const npc of map.crew) {
    const [x, y] = px(npc.point);
    person(g, t, people, x, y, npc.actor.row, npc.dir, 0);
    if (npc.k === run.goal) gem(x + 8, y - 14, gold);
  }
  const [x, y] = px(run.position),
    [a, b] = px(run.prev ?? run.position);
  const u = Math.round(a + (x - a) * tween),
    v = Math.round(b + (y - b) * tween);
  const step = tween < 1 && run.prev !== run.position ? [1, 2, 3, 0][Math.floor(tween * 4)] : 0;
  person(g, t, people, u, v, run.look ?? 0, run.dir, step, run.fit);
  for (let j = 0; j < 6; j++) r(u + 2 + j, v - 18 + j, 12 - j * 2, 1, ink);
  for (let j = 0; j < 4; j++) r(u + 4 + j, v - 17 + j, 8 - j * 2, 1, cream);
  if (run.request) return paintRequest(g, run, f);
  if (run.goal != null && map.stations[run.goal]) {
    const target = map.stations[run.goal];
    const gx = target.x * 16,
      gy = target.y * 16 + 1;
    if (target.target !== run.position) {
      const y = gy - 27 + (f % 7 > 3 ? 1 : 0);
      for (let j = 0; j < 7; j++) r(gx + j, y + j, 15 - j * 2, 1, ink);
      for (let j = 0; j < 5; j++) r(gx + 2 + j, y + 1 + j, 11 - j * 2, 1, gold);
      aureole(gx + 7, y + 3, 12, gold);
    }
  }
}
export function inspect(run) {
  const map = roomPlan(run.id, run.spec);
  const nodes = map.objects.map((st) => ({
    kind: 'station',
    name: st.name + ' · ' + st.piece,
    x: st.x - 1,
    y: st.y - 1,
    w: 3,
    h: 2,
  }));
  for (const npc of map.crew)
    nodes.push({
      kind: 'crew',
      name: npc.actor.name,
      x: npc.point % 20,
      y: Math.floor(npc.point / 20),
      w: 1,
      h: 1.5,
    });
  for (const point of map.trinkets)
    nodes.push({
      kind: 'stand',
      name: 'Workshop trim',
      x: point % 20,
      y: Math.floor(point / 20),
      w: 1,
      h: 1,
    });
  nodes.push({
    kind: 'player',
    name: 'Worker',
    x: run.position % 20,
    y: Math.floor(run.position / 20),
    w: 1,
    h: 1.5,
  });
  return nodes;
}
