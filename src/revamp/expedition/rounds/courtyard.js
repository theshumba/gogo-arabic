import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { post, flags, flysheet, linen } from '../../art/craft/canvaswork.js';
import { braid, fronds, letter, rolls } from '../../art/craft/details.js';
import { box, brass } from '../inside/materials.js';
import { colourPairs } from '../inside/rooms.js';
import { courtTrim } from './landmarks.js';
import { person } from '../ports/buildings.js';
import { neighbourhoods } from '../ports/people.js';
import { weatherAt } from '../routes.js';

function shutters(b, x, y, t, u) {
  const { r, d } = b;
  box(b, x - 5, y - 19, 11, 15, t);
  r(x - 3, y - 17, 7, 10, t[0]);
  for (let i = -2; i <= 2; i += 3) {
    r(x + i, y - 15, 2, 7, p.straw);
    d(x + i, y - 16, p.ivory);
  }
  r(x - 5, y - 13, 11, 1, t[1]);
  for (let a of [-8, 6])
    for (let j = 0; j < 3; j++) {
      r(x + a, y - 18 + 4 * j, 3, 4, u[2]);
      r(x + a, y - 18 + 4 * j, 3, 1, u[3]);
      d(x + a, y - 17 + 4 * j, u[4]);
    }
}
function tiled(b, x, y, w, t, u, shape, icy) {
  const { r, d, rand } = b;
  const h = shape === 0 ? 11 : shape === 1 ? 16 : 8;
  for (let k = 0; k < h; k++) {
    const lip = Math.round(((shape === 0 ? 7 : shape === 1 ? 10 : 3) * (h - k)) / h);
    const start = x + lip,
      end = x + w - lip;
    r(start - 2, y - h + k, end - start + 4, 1, t[0]);
    r(start - 1, y - h + k, end - start + 2, 1, k % 4 === 0 ? t[1] : k % 4 === 1 ? t[3] : t[2]);
    for (let j = start + 1; j < end - 1; j += 5) {
      d(j, y - h + k, t[1]);
      d(j + 1, y - h + k, t[3]);
      if (!rand(11)) d(j + 2, y - h + k, t[4]);
    }
  }
  r(x + 5, y - h - 2, w - 10, 3, t[0]);
  r(x + 6, y - h - 2, w - 12, 1, icy ? p.ivory : t[4]);
  if (icy) for (let j = 2; j < w - 4; j += 6) r(x + j, y - 2 - rand(3), 4, 4, p.frost);
  braid(b, x - 2, y - 1, w + 4, u, t);
}
function loft(b, w, t, u, c, kind) {
  const { r, d, l, gem, oval } = b,
    x = 12,
    y = 74;
  box(b, x, y - 29, w, 29, linen);
  const mid = x + w / 2;
  for (let k = 0; k < w - 5; k += 6) r(x + 2 + k, y - 29, 3, 27, k % 5 ? p.oak : p.straw, 0.39);
  for (let a of [x, x + w - 3]) r(a, y - 28, 3, 28, t[1]);
  if (w >= 46) {
    shutters(b, mid - 14, y, t, u);
    shutters(b, mid + 14, y, t, u);
  }
  const route = kind === 0;
  if (!route) {
    const flue = mid + Math.min(12, w / 2 - 5);
    box(b, flue - 4, 19, 9, 20, brass);
    box(b, flue - 6, 17, 13, 5, u);
  }
  tiled(b, x - 2, 40, w + 4, t, u, (c + kind) % 3, c === 3);
  if (route) {
    r(mid - 1, 10, 3, 26, p.walnut);
    r(mid, 11, 1, 19, p.gilt);
    gem(mid, 10, 3, u[0]);
    gem(mid, 10, 2, p.gilt);
    for (let j = 0; j < 14; j++) {
      const y0 = 13 + Math.round(1.5 * Math.sin(j / 4)),
        height = 8 - (j > 8 ? j - 8 : 0);
      r(mid + 1 + j, y0, 1, height, t[0]);
      r(mid + 1 + j, y0 + 1, 1, height - 2, j % 6 ? t[3] : u[3]);
      d(mid + j + 1, y0 + 1, p.straw);
    }
    box(b, mid - 8, 48, 17, 26, brass);
    r(mid - 6, 51, 13, 23, p.walnut);
    box(b, mid - 5, 52, 11, 13, linen);
    r(mid - 3, 54, 7, 6, p.sky);
    for (let i = 0; i < 4; i++) l(mid - 3, 55 + i * 2, mid + 2 - i, 55 + i * 2, p.walnut);
    d(mid + 4, 68, p.straw);
  } else {
    oval(mid, 62, 10, 10, p.walnut);
    oval(mid, 62, 8, 8, p.cedar);
    oval(mid, 63, 7, 6, t[0]);
    r(mid - 7, 63, 15, 7, t[0]);
    for (let i = 0; i < 3; i++) {
      const px = mid - 5 + i * 5;
      oval(px, 66, 3, 2, p.oak);
      oval(px, 65, 2, 1, p.gilt);
      d(px, 64, p.ivory);
    }
    box(b, mid - 10, 68, 21, 6, u);
    if (w >= 30) {
      oval(x + 3, 69, 5, 5, u[1]);
      oval(x + 3, 69, 4, 4, u[2]);
      r(x - 1, 63, 8, 3, u[3]);
      fronds(b, x + 3, 62, threads.olive);
    }
  }
}
function market(b, w, t, u, c) {
  const { r, d, oval } = b,
    x = 12;
  box(b, x + 2, 38, w - 4, 34, t);
  for (let i = x + 4; i < x + w - 4; i += 4) r(i, 39, 2, 25, t[1]);
  for (let j of [x + 1, x + w - 2]) post(b, j, 41, 33, u);
  flysheet(b, x - 4, 21, w + 8, 15, w / 2 + 4, t, u, c % 3);
  box(b, x - 2, 61, w + 4, 13, brass);
  braid(b, x - 1, 63, w + 2, u, t);
  if (w > 36) rolls(b, x + w - 13, 59, t);
  if (w > 28) letter(b, x + 4, 56, u);
  for (let j = 0; j < 3; j++) {
    const px = x + w / 2 - 3 + 3 * j;
    oval(px, 59 - (j % 2) * 3, 3, 3, j % 2 ? p.blush : p.lemon);
    d(px, 57 - (j % 2) * 3, p.ivory);
  }
}
function garden(b, w, t, u, c) {
  const { r, l, d, oval, gem } = b,
    x = 12;
  box(b, x - 1, 60, w + 2, 14, brass);
  r(x, 61, w, 5, p.walnut);
  for (let i = 3; i < w - 3; i += 6) {
    r(x + i, 53, 1, 11, threads.olive[1]);
    r(x + i - 2, 57, 5, 3, p.leaf);
    gem(x + i, 53, 3, u[3]);
    d(x + i - 1, 52, p.ivory);
    d(x + i, 53, p.lemon);
  }
  for (let a of [x, x + w - 3]) post(b, a + 1, 34, 39, t);
  if ([0, 4, 6, 9].includes(c)) {
    flags(b, x + 1, 32, w - 3, 5, u, t);
  } else if ([2, 3, 8, 1].includes(c)) {
    for (let i = 0; i < w + 10; i++) {
      const y = 29 + Math.round(Math.sin((i / (w + 10)) * Math.PI) * 4),
        band = i % 10 < 5 ? u : t;
      r(x - 5 + i, y, 1, 11, band[1]);
      r(x - 5 + i, y + 1, 1, 8, band[3]);
      d(x - 5 + i, y + 1, band[4]);
    }
  } else {
    const mid = x + w / 2;
    box(b, x - 1, 30, w + 2, 7, u);
    l(mid - 5, 37, mid - 5, 42, p.walnut);
    l(mid + 5, 37, mid + 5, 42, p.walnut);
    r(mid - 8, 41, 16, 5, t[0]);
    r(mid - 7, 42, 14, 3, p.straw);
    r(mid - 5, 43, 10, 1, p.mist);
  }
  for (let a of [x, x + w - 3]) oval(a, 70, 3, 4, t[1]);
}

function threshold(b, t, u, index) {
  const { r, d, gem, l } = b;
  r(1, 1, 16, 14, p.ink, 0.38);
  r(1, 0, 16, 13, t[1]);
  r(2, 1, 14, 11, t[2]);
  r(3, 2, 12, 9, u[1]);
  if (index === 0) {
    l(9, 3, 9, 10, p.straw);
    r(10, 3, 4, 3, p.ivory);
  } else if (index === 1) {
    r(8, 4, 1, 7, p.straw);
    r(5, 4, 3, 2, p.lemon);
    r(9, 6, 4, 2, p.lemon);
  } else if (index === 2) {
    r(5, 5, 8, 5, p.straw);
    r(4, 4, 10, 2, p.ivory);
    d(8, 7, p.timber);
  } else {
    gem(9, 6, 4, p.gilt);
    d(9, 4, p.oak);
    d(8, 6, p.oak);
  }
}
function wear(b, index) {
  const { r, d, oval, rand } = b;
  oval(8, 8, 8, 7, p.oak, 0.19);
  for (let i = 0; i < 12; i++) {
    const x = rand(14),
      y = rand(14);
    r(x, y, 2, 1, p.walnut, 0.28);
    d(x, y + 1, p.straw, 0.44);
  }
  if (index === 1 || index === 2)
    for (let j of [4, 10]) {
      r(j, 4, 3, 8, p.timber, 0.25);
      r(j, 5, 1, 7, p.straw, 0.48);
    }
}

export function dressLanes(scene) {
  const { board, land, layers } = scene;
  const surface = land.getContext('2d'),
    { c } = board.world;
  const bench = workbench(board.site, 'oasis');
  const [primary, accent] = colourPairs[c].map((k) => threads[k]);
  courtTrim(bench, scene, primary, accent);
  const built = [];
  for (const building of board.buildings) {
    const { a, b, width, y, index, pin, spur } = building;
    const [t, u] = index % 2 ? [primary, accent] : [accent, primary];
    bench.layer('Spur' + index, 0, 0, 16, 16, 0, (b) => wear(b, index));
    const dust = bench.extras.at(-1).canvas;
    for (const p of spur) surface.drawImage(dust, p.x * 16, p.y * 16);
    bench.layer('Welcome' + index, 0, 0, 18, 16, 0, (b) => threshold(b, t, u, index));
    surface.drawImage(bench.extras.at(-1).canvas, pin.x * 16 - 1, pin.y * 16 - 1);
    const w = width === 1 ? 22 : width * 16 - 4;
    const centre = (a + b + 1) * 8,
      top = y * 16 + 14;
    bench.layer('Street' + index, 0, 0, w + 24, 76, 0, (d) => {
      d.oval(13 + w / 2, 72, Math.floor(w / 2) + 4, 3, p.surround, 0.28);
      if (index === 2) market(d, w, t, u, c);
      else if (index === 1) garden(d, w, t, u, c);
      else loft(d, w, t, u, c, index);
    });
    const ctx = layers[y].getContext('2d');
    ctx.drawImage(bench.extras.at(-1).canvas, centre - w / 2 - 12, top - 74);
    built.push({ x: centre, y: top, w, index, row: y });
  }
  return { ...scene, built };
}

// A few stateful details belong in front of each painted row. Daily activity
// moves among existing solid workbenches and never blocks a walking square.
export function onStreet(ctx, scene, view, row) {
  const entry = view.street || scene.street;
  if (!entry || !scene.built) return;
  const { world } = scene.board;
  const { turn, frame = 0 } = view;
  const cast = neighbourhoods[world.c].people;
  const shift = (turn + scene.board.site.v) % 3;
  const weather = entry.weather || weatherAt(world, scene.board.site, turn).weather;
  for (const { x, y, w, index, row: line } of scene.built) {
    if (line !== row) continue;
    if (index === 2 || index === 0) {
      const who = cast[(shift + (index === 0 ? 0 : 1)) % 3];
      const px = x + (index === 2 ? -1 : 1) * Math.max(4, Math.floor(w / 2 - 6));
      person(
        ctx,
        scene.art,
        who.row,
        px,
        y + 1,
        frame % 630 > 584 ? (index === 2 ? 'right' : 'left') : 'down'
      );
    }
    if (index === 1 && entry.condition > 2) {
      for (let i = 0; i < Math.min(7, entry.condition); i++) {
        const px = x - Math.round(w / 2) + 2 + ((i * 7) % (w - 3));
        ctx.fillStyle = p.leaf;
        ctx.fillRect(px, y - 6, 3, 5);
        ctx.fillStyle = i % 2 ? p.blush : p.straw;
        ctx.fillRect(px - 1, y - 9, 4, 4);
      }
    }
    if (index === 3 && weather !== 'Electrical storm') {
      for (let j = 0; j < (entry.fed ? 6 : 3); j++) {
        const h = (j * 4 + Math.floor(frame / 9)) % 15;
        const dx = x + Math.min(12, w / 2 - 5) + Math.round(3 * Math.sin(h / 4));
        ctx.globalAlpha = 0.65 - h * 0.035;
        ctx.fillStyle = p.ivory;
        ctx.fillRect(dx - 1, y - 58 - h, 3, 2);
      }
      ctx.globalAlpha = 1;
    }
  }
}
