// Native workshop notices. All paper, ribbon and sample marks share the
// 16 px tiles and draw inside the room, never on top of a walking person.
import { inks, tools } from '../life/pixels.js';
import { roomPlan, px, route } from './shops.js';
const {
  ink,
  dark,
  edge,
  oak,
  ochre,
  sand,
  cream,
  glint,
  gold,
  rust,
  red,
  blush,
  night,
  violet,
  plum,
  jade,
  sea,
  air,
  water,
  pine,
  leaf,
  lime,
  green,
  shade,
  linen,
} = inks;
export const noteSize = [160, 38];
const colour = {
  loaf: rust,
  jar: jade,
  cloth: plum,
  leaf: leaf,
  net: sea,
  bench: ochre,
  book: red,
  road: pine,
  cart: edge,
  wax: violet,
  letter: jade,
};
function paper(t, x, y, sealed = false, stamp = red) {
  const { r, dot, line } = t;
  r(x - 6, y - 4, 13, 9, ink);
  r(x - 5, y - 3, 11, 7, cream);
  r(x - 5, y - 3, 11, 2, glint);
  if (sealed) {
    line(x - 5, y - 3, x, y, ochre);
    line(x + 5, y - 3, x, y, ochre);
    r(x - 1, y, 3, 3, stamp);
    dot(x - 1, y, gold);
  } else {
    for (let j = -2; j <= 2; j += 2) r(x - 4, y + j, j === 2 ? 4 : 8, 1, oak);
    r(x + 2, y + 1, 3, 2, stamp);
  }
}
function sample(t, kind, x, y, option) {
  const { r, line, dot, box, oval, gem } = t;
  const c = colour[kind] || jade;
  if (kind === 'loaf') {
    for (const u of option ? [x - 5, x + 5] : [x]) {
      const w = option ? 4 : 8;
      oval(u, y + 1, w, 4, edge);
      oval(u, y, w - 1, 4, ochre);
      oval(u - 1, y - 1, w - 2, 3, sand);
      for (let j = option ? 0 : -3; j <= 3; j += 3) line(u + j - 1, y - 2, u + j, y, cream);
    }
  } else if (kind === 'jar') {
    const h = option ? 3 : 5;
    oval(x + 4, y - 1, 4, 4, ink);
    oval(x + 4, y - 1, 3, 3, ochre);
    oval(x + 4, y - 1, 2, 2, linen);
    oval(x, y, 5, h, ink);
    oval(x, y, 4, h - 1, c);
    r(x - 4, y - h - 2, 8, 4, dark);
    r(x - 4, y - h - 1, 8, 2, sea);
    r(x - 4, y, 8, 2, water);
    dot(x - 2, y - 1, glint);
    r(x - 3, y + h - 1, 6, 2, edge);
    r(x - 6, y - h - 2, 3, 1, cream);
  } else if (kind === 'cloth') {
    box(x - 9, y - 6, 19, 12, c);
    for (let j = -6; j <= 6; j += 3) {
      r(x + j, y + 6, 1, 2, cream);
      if (option) r(x + j, y - 5, 1, 9, gold);
    }
    for (let j = -4; j <= 4; j += 4) gem(x + j, y - 1, option ? cream : blush);
    r(x - 7, y + 3, 15, 1, cream);
  } else if (kind === 'leaf') {
    box(x - 4, y + 1, 9, 5, oak);
    r(x - 5, y, 11, 2, rust);
    for (let j = -2; j <= 2; j += 2) {
      const a = x + j * 2,
        b = y + (j ? -4 : -8);
      line(x, y + 1, a, b, pine);
      oval(a, b, 3, 2, leaf);
      oval(a - 1, b - 1, 2, 1, green);
      dot(a, b, option ? gold : lime);
    }
  } else if (kind === 'net') {
    r(x - 7, y - 6, 15, 11, jade);
    for (let j = -5; j <= 3; j += 4) {
      line(x - 7, y + j, x - 2, y + j + 3, water);
      line(x - 1, y + j, x + 5, y + j + 3, water);
      r(x - 7, y + j, 15, 1, sea);
    }
    for (let j = -6; j <= 6; j += 4) {
      r(x + j, y - 6, 1, 11, air);
      r(x + j - 1, y - 7, 3, 2, option ? gold : cream);
    }
    box(x - 8, y + 4, 17, 3, ochre);
  } else if (kind === 'bench') {
    for (let j of [-6, 5]) box(x + j, y, 3, 7, oak);
    if (option) box(x - 7, y - 6, 15, 6, sand);
    box(x - 9, y - 1, 19, 4, ochre);
    r(x - 5, y + 4, 11, 1, dark);
  } else if (kind === 'book') {
    box(x - 8, y - 6, 17, 13, edge);
    r(x - 7, y - 5, 15, 10, cream);
    r(x - 1, y - 5, 2, 10, linen);
    for (let j = -4; j <= 2; j += 3) {
      r(x - 6, y + j, 4, 1, ochre);
      r(x + 2, y + j, j + 4, 1, ochre);
    }
    r(x - 1, y, 1, 8, option ? jade : red);
  } else if (kind === 'road') {
    box(x - 10, y - 6, 21, 12, cream);
    for (const u of [-4, 3]) r(x + u, y - 5, 1, 10, linen);
    for (let i = 0; i < 6; i++) r(x - 7 + i * 2, y + 2 - Math.floor(i / 2) * 2, 2, 1, edge);
    t.gem(x + 5, y - 1, option ? rust : jade);
  } else if (kind === 'cart') {
    box(x - 8, y - 4, 16, 7, oak);
    r(x - 7, y - 2, 14, 1, gold);
    r(x + 7, y - 1, 5, 1, edge);
    for (const u of [-5, 5]) {
      oval(x + u, y + 4, 3, 3, dark);
      oval(x + u, y + 4, 2, 2, ochre);
      dot(x + u, y + 4, cream);
    }
  } else if (kind === 'wax') {
    oval(x, y + 1, 7, 6, edge);
    oval(x, y, 6, 5, c);
    gem(x, y, gold);
  } else paper(t, x, y, option, c);
}
function tab(key, kind, px, py, w, h) {
  return {
    name: key,
    kind,
    x: px / 16,
    y: py / 16,
    w: w / 16,
    h: h / 16,
    note: 'Customer request',
  };
}
export function paintSlip(g, view, x = 0, y = 0) {
  const { kind, branch, stage } = view,
    c = colour[kind] || jade;
  const t = tools(g),
    { box, r, line, oval, gem, dot } = t;
  const things = [];
  box(x, y, 160, 38, edge);
  for (let j = 0; j < 4; j++) {
    r(x + 2, y + 2 + j * 8, 156, 7, j % 2 ? oak : ochre);
    r(x + 7 + j * 31, y + 3 + j * 8, 41, 1, shade);
  }
  box(x + 27, y + 1, 106, 34, c);
  r(x + 30, y + 3, 100, 29, cream);
  r(x + 32, y + 5, 96, 25, linen);
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 8; k++) r(x + 23 + 110 * j, y + 3 + k * 4, 4, 2, gold);
  for (let j = 0; j < 3; j++) {
    const u = x + 42 + j * 38,
      v = y + 17,
      active = stage === j,
      done = stage > j;
    if (j > 0) {
      for (let i = 0; i < 3; i++) r(u - 23 + i * 3, v, 2, 1, oak);
      line(u - 17, v - 2, u - 15, v, edge);
      line(u - 17, v + 2, u - 15, v, edge);
    }
    oval(u + 1, v + 2, 13, 11, shade);
    oval(u, v, 13, 11, active ? dark : ochre);
    oval(u, v, 12, 10, active ? gold : cream);
    oval(u, v - 1, 11, 9, active ? glint : linen);
    if (j === 1) sample(t, kind, u, v, branch === 1);
    else if (j === 0) paper(t, u, v, false, c);
    else paper(t, u, v, true, red);
    if (active || done) gem(u, v + 12, active ? gold : jade);
    else r(u - 1, v + 11, 3, 3, oak);
    if (done) {
      line(u + 6, v + 7, u + 8, v + 9, pine);
      line(u + 8, v + 9, u + 12, v + 4, pine);
    }
    things.push(tab(['Brief', kind, 'Reply'][j], 'paper', u - 13, v - 11, 27, 25));
  }
  for (const u of [x + 6, x + 137]) {
    box(u, y + 5, 17, 25, oak);
    for (let j = 0; j < 3; j++) {
      r(u + 2, y + 9 + j * 6, 13, 4, dark);
      r(u + 3, y + 9 + j * 6, 11, 2, j === 1 ? gold : c);
      dot(u + 8, y + 10 + j * 6, cream);
    }
  }
  // Reed pen, brass nib and ink cup sit in the desk's two recesses.
  line(x + 5, y + 27, x + 19, y + 7, ink);
  line(x + 6, y + 27, x + 20, y + 7, cream);
  line(x + 6, y + 27, x + 8, y + 24, gold);
  box(x + 141, y + 13, 9, 9, night);
  r(x + 143, y + 12, 5, 2, dark);
  r(x + 142, y + 15, 7, 3, violet);
  dot(x + 143, y + 15, air);
  things.push(
    tab('Reed pen', 'tool', x + 5, y + 5, 17, 24),
    tab('Ink', 'tool', x + 139, y + 10, 14, 15)
  );
  return things;
}
export function paintRoute(g, run, f = 0) {
  const plan = roomPlan(run.id, run.spec),
    station = plan.stations[run.goal],
    view = run.request;
  if (!station || !view || run.position === station.target) return;
  const t = tools(g),
    { box, r } = t,
    c = colour[view.kind] || jade;
  const path = [
    run.position,
    ...(run.walk?.length ? run.walk : route(plan, run.position, station.target) || []),
  ];
  const trail = (w, shade) => {
    for (let i = 1; i < path.length; i++) {
      const [x, y] = px(path[i - 1]),
        [u, v] = px(path[i]);
      const l = Math.min(x, u) + 8 - Math.floor(w / 2),
        top = Math.min(y, v) + 8 - Math.floor(w / 2);
      r(l, top, Math.abs(x - u) + w, Math.abs(y - v) + w, shade);
    }
  };
  trail(7, ink);
  trail(5, c);
  trail(1, cream);
  for (let i = 1; i < path.length; i++) {
    const [x, y] = px(path[i]),
      last = i === path.length - 1;
    if (last) {
      box(x, y + 1, 16, 14, gold);
      box(x + 2, y + 3, 12, 10, c);
      t.gem(x + 8, y + 8, cream);
    } else {
      const blip = (Math.floor(f / 2) - i) % path.length === 0;
      box(x + 5, y + 5, 7, 7, blip ? glint : gold);
      r(x + 7, y + 7, 3, 3, blip ? gold : c);
    }
  }
}
// The worker can stand directly behind a bench. Move the speech icon
// sideways rather than covering the worker or cutting it off at the frame.
export function requestMarker(run, f = 0) {
  const plan = roomPlan(run.id, run.spec),
    station = plan.stations[run.goal];
  if (!station || !run.request) return null;
  const mid = station.x * 16 + 8,
    y = station.y * 16 - 26 + (f % 7 > 3 ? 1 : 0);
  const meeting = station.target === run.position;
  const top = y - (meeting ? 0 : 4);
  const neighbours = [run.position, run.prev, ...plan.crew.map((n) => n.point)]
    .filter((p) => p != null)
    .map(px);
  for (const vertical of [0, -16, 12, 28])
    for (const horizontal of [0, -20, 20, -38, 38, -55, 55]) {
      const u = mid + horizontal,
        v = top + vertical;
      if (u < 15 || u > 305 || v < 12 || v > 207) continue;
      if (
        !neighbours.some(
          ([x, y]) => x + 16 > u - 14 && x < u + 15 && y + 16 > v - 11 && y - 9 < v + 14
        )
      )
        return { x: u, y: v, mid, base: top };
    }
  return { x: mid, y: top, mid, base: top };
}
export function paintRequest(g, run, f = 0) {
  const plan = roomPlan(run.id, run.spec),
    station = plan.stations[run.goal],
    view = run.request;
  if (!station || !view) return [];
  const { stage, branch, kind } = view;
  const t = tools(g),
    { box, r, gem, line } = t,
    things = [];
  const c = colour[kind] || jade;
  if (run.position !== station.target) {
    const [x, y] = px(station.target);
    things.push(tab('Waiting mat', 'walk', x, y, 16, 16));
  }
  // A compact sealed note is anchored over the station. It covers only
  // the original arrow and leaves the counter and actors visible.
  const { x, y: y0, mid } = requestMarker(run, f);
  const skew = Math.sign(mid - x);
  box(x - 13, y0 - 10, 27, 19, cream);
  r(x - 10, y0 - 7, 21, 13, glint);
  for (let i = 0; i < 5; i++) {
    r(x - 5 + i + skew * i, y0 + 9 + i, 11 - i * 2, 1, ink);
    r(x - 4 + i + skew * i, y0 + 8 + i, 9 - i * 2, 1, cream);
  }
  if (stage === 1) sample(t, kind, x, y0, branch === 1);
  else paper(t, x, y0, stage >= 2, c);
  if (stage === 3) {
    line(x + 4, y0 + 2, x + 7, y0 + 5, pine);
    line(x + 7, y0 + 5, x + 11, y0 - 1, pine);
  } else gem(x - 9, y0 - 5, gold);
  things.push(tab('Call at ' + station.name, 'sign', x - 13, y0 - 10, 27, 24));
  return things;
}
