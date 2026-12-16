import { paint as p, threads, workbench } from '../../art/craft/pixel.js';
import { person, colours, border } from '../ports/buildings.js';
import { verge } from '../ports/verges.js';
import { hall, studio, cottage, counter } from './houses.js';
import { width, height, cell } from './plan.js';
import { mix } from '../routes.js';
import { neighbourhoods } from '../ports/people.js';
import { memories } from './memories.js';

export const size = [352, 208];
const max = (i, n) => Math.min(Math.max(i, 0), n);
export const viewport = ({ x, y }) => ({
  x: max(Math.round(16 * x + 8 - size[0] / 2), 16 * width - size[0]),
  y: max(Math.round(16 * y + 8 - size[1] / 2), 16 * height - size[1]),
});
const shaded = new Set([5, 7, 9, 11]),
  panels = new Set([8, 9, 10, 11]);
const pavement = [
  p.straw,
  p.cedar,
  p.straw,
  p.sky,
  p.straw,
  p.oak,
  p.straw,
  threads.plum[2],
  p.mist,
  threads.indigo[2],
  threads.lagoon[3],
  threads.indigo[2],
];
const water = [
  threads.lagoon,
  threads.pine,
  threads.brick,
  threads.azure,
  threads.azure,
  threads.mulberry,
  threads.lagoon,
  threads.indigo,
  threads.azure,
  threads.indigo,
  threads.lagoon,
  threads.plum,
];
const soil = (b, x, y, n, board) => {
  const { world, road, land, garden, care, mask } = board,
    { c, palette } = world;
  const { r, d, rand, l } = b,
    [base, grass, deep, light] = palette;
  const river = water[c],
    isRoad = road[n],
    raised = land[n],
    open = !!(mask & isRoad);
  const tile = (arr, k) => arr[n + k];
  const left = x > 0 && tile(land, -1),
    right = x < width * 16 - 16 && tile(land, 1);
  if (!raised) {
    r(x, y, 16, 16, c === 8 ? river[3] : shaded.has(c) ? river[0] : base);
    const wave = mix(world.seed + n) % 5;
    if (c === 11 || c === 8) {
      if (wave === 0) {
        r(x + 3, y + 3, 3, 1, light, 0.55);
        r(x + 4, y + 2, 1, 3, light, 0.75);
      }
      if (c === 8 && wave < 2) {
        r(x + 3, y + 7, 13, 3, p.ivory, 0.23);
        r(x, y + 9, 14, 3, p.ivory, 0.25);
      }
    } else {
      for (let j = 0; j < 3; j++) {
        const a = x + rand(11),
          z = y + 2 + rand(12);
        r(a, z, 3 + rand(4), 1, wave === 0 ? light : river[3], wave === 0 ? 0.29 : 0.22);
        r(a - 1, z + 1, 2, 1, river[1], 0.47);
      }
    }
    if (tile(land, -width)) {
      r(x, y, 16, 10, river[0]);
      r(x, y + 1, 16, 7, deep);
      for (let j = 0; j < 3; j++) r(x + rand(11), y + 2, 2 + rand(3), 4, grass, 0.43);
      r(x, y, 16, 1, light);
      r(x, y + 10, 16, 1, light, 0.51);
      r(x + rand(7), y + 12, 5, 1, light, 0.38);
    } else if (tile(land, width)) r(x, y + 14, 16, 2, light, 0.52);
    if (left) {
      r(x, y, 4, 16, river[0], 0.5);
      r(x, y, 1, 16, light, 0.56);
    }
    if (right) r(x + 14, y, 2, 16, light, 0.42);
  } else {
    r(x, y, 16, 16, grass);
    const damp = world.humidity > 70;
    const band = Math.sin((x + 2 * y + world.seed) * 0.041) + Math.sin((x - y + world.id) * 0.086);
    if (band > 0.68) r(x, y, 16, 16, light, 0.086);
    if (band < -0.51) r(x, y, 16, 16, deep, 0.088);
    if (!road[n]) {
      for (let i = 0; i < 5; i++) {
        const a = x + rand(13),
          z = y + rand(15);
        r(a, z, 2 + rand(2), 1, band > 0 ? light : deep, 0.19);
        d(a + 1, z - 1, light, 0.32);
      }
    }
    if (panels.has(c)) {
      r(x, y, 16, 1, deep, 0.46);
      r(x, y + 1, 1, 15, deep, 0.48);
      r(x + 1, y + 1, 12, 1, light, 0.21);
      if (rand(4) === 0) d(x + 3, y + 3, light, 0.43);
    } else {
      for (let j = 0; j < 5; j++)
        r(x + rand(14), y + rand(15), 2 + rand(2), 1, j % 3 ? deep : light, 0.27);
      if (!road[n] && rand(3) === 0) {
        const a = x + rand(11),
          h = y + 5 + rand(10);
        r(a, h, 5, 1, deep, 0.55);
        l(a + 2, h, a, h - 3, light, 0.66);
        r(a + 3, h - 2, 1, 2, light, 0.75);
      }
    }
    if (!tile(land, -width)) r(x, y, 16, 2, light, 0.44);
    if (!left) r(x, y, 1, 16, light, 0.68);
    if (!right) r(x + 14, y, 2, 16, deep, 0.37);
    if (!tile(land, width)) r(x, y + 14, 16, 2, deep, 0.41);
    if (garden[n] && care) {
      for (let j = 0; j < 5; j++) {
        const a = x + 2 + rand(12),
          z = y + 5 + rand(10);
        r(a, z - 4, 1, 5, p.grass);
        r(a - 1, z - 4, 3, 3, damp ? p.blush : p.gilt);
        d(a, z - 5, p.ivory);
      }
    }
  }
  if (!isRoad) return;
  const deck = !raised;
  if (raised && !open) {
    // A wet weather closure lies under water. Recovery roads are deliberately
    // allowed to grow over. The two routes remain legible without colour.
    if (isRoad & 2) {
      r(x, y, 16, 16, river[1], 0.9);
      r(x + 3, y + 5, 9, 2, river[3], 0.55);
      r(x + 1, y + 11, 6, 1, light, 0.53);
      if (!(road[n - width] & 2)) r(x, y, 16, 2, p.walnut);
      if (!(road[n - 1] & 2)) r(x, y, 2, 16, p.walnut);
    } else {
      for (let i = 0; i < 8; i++) {
        const a = x + rand(13),
          h = y + 5 + rand(11);
        r(a, h - 4, 3, 5, deep);
        r(a, h - 5, 2, 3, light);
      }
    }
    for (const shift of [1, -1, width, -width])
      if (road[n + shift] & 1) {
        const xx = x + (shift === 1 ? 13 : shift === -1 ? 0 : 2),
          yy = y + (shift === width ? 13 : shift === -width ? 0 : 2);
        r(xx, yy, Math.abs(shift) === 1 ? 3 : 12, Math.abs(shift) === 1 ? 12 : 3, p.walnut);
        for (let j = 0; j < 12; j += 4)
          r(
            xx + (Math.abs(shift) === width ? j : 0),
            yy + (Math.abs(shift) === 1 ? j : 0),
            2,
            2,
            p.gilt
          );
      }
    return;
  }
  if (deck) {
    if (!open) {
      r(x + 6, y + 6, 4, 5, p.walnut);
      r(x + 6, y + 6, 4, 1, p.oak);
      l(x + 6, y + 4, x + 9, y + 7, p.gilt);
      l(x + 9, y + 4, x + 6, y + 7, p.gilt);
      return;
    }
    const t = panels.has(c) ? threads.lagoon : null;
    const oak = t?.[3] || p.oak;
    r(x, y, 16, 16, p.walnut);
    const across = road[n + 1] && road[n - 1] && (!road[n + width] || !road[n - width]);
    for (let k = 0; k < 16; k += 4) {
      if (across) {
        r(x + k, y, 3, 16, oak);
        r(x + k, y + rand(2), 1, 9, p.straw, 0.65);
        d(x + k + 1, y + 1, p.walnut);
      } else {
        r(x, y + k, 16, 3, oak);
        r(x + rand(2), y + k, 12, 1, p.straw, 0.65);
        d(x + 2, y + k + 1, p.walnut);
      }
    }
    if (!road[n + width] && !land[n + width]) {
      r(x, y + 14, 16, 2, p.ink);
      r(x, y + 13, 16, 1, p.gilt);
    }
    if (!road[n + 1] && !land[n + 1]) {
      r(x + 14, y, 2, 16, p.ink);
      r(x + 14, y, 1, 16, p.gilt);
    }
    return;
  }
  const colour = pavement[c];
  r(x, y, 16, 16, colour, 0.79);
  if (!(isRoad & 1)) {
    for (let k = 0; k < 2; k++) {
      const a = x + 2 + rand(5),
        h = y + 2 + 7 * k + rand(3);
      r(a, h, 7, 4, deep, 0.54);
      r(a, h, 6, 3, light, 0.8);
      d(a + 1, h + 1, p.ivory);
    }
  }
  if (panels.has(c) || [2, 5, 7].includes(c)) {
    for (let j = 0; j <= 8; j += 8) {
      r(x, y + j, 16, 1, p.shade, 0.35);
      r(x + (j ? 7 : 0), y + j, 1, 8, p.shade, 0.24);
      r(x + 1, y + j + 1, 12, 1, p.ivory, 0.33);
    }
  } else {
    for (let j = 0; j < 6; j++)
      r(x + rand(14), y + rand(15), 2 + rand(2), 1, j % 2 ? light : deep, 0.35);
  }
  for (let k = 0; k < 16; k += 4) {
    const h = 1 + rand(3);
    if (!road[n - 1]) r(x, y + k, h, 4, grass, 0.79);
    if (!road[n + 1]) r(x + 16 - h, y + k, h, 4, grass, 0.79);
    if (!road[n - width]) r(x + k, y, 4, h, grass, 0.79);
    if (!road[n + width]) r(x + k, y + 16 - h, 4, h, grass, 0.79);
  }
};
function edge(b, world, design, kind, sub) {
  const { r, d, oval, rand } = b;
  const { c, palette } = world;
  const [, ground, shadow, light] = palette;
  oval(18, 44, 11, 3, p.shade, 0.27);
  if (sub <= 3 || kind === 'border') {
    // Bed edges follow the ground. Sheltered plots use raised metal trays.
    const grass = [0, 1, 4, 6].includes(c),
      tray = panels.has(c);
    if (tray) {
      r(9, 39, 14, 7, p.ink);
      r(10, 40, 12, 5, shadow);
      r(10, 40, 12, 1, light);
    }
    if (grass || (tray && sub === 0)) {
      for (let j = 0; j < 5; j++) {
        const x = 10 + rand(12),
          y = (tray ? 36 : 42) - rand(5);
        oval(x, y, 5, 4, p.shade);
        oval(x, y - 1, 5, 4, p.grass);
        oval(x - 1, y - 3, 4, 2, p.leaf);
        d(x - 2, y - 4, p.lemon);
        if (!sub) r(x, y - 2, 2, 2, j % 2 ? p.blush : p.gilt);
      }
    } else if (!tray) {
      for (let j = 0; j < 4; j++) {
        const x = 10 + rand(11),
          y = 42 - rand(5),
          a = 3 + rand(4);
        oval(x, y, a, 3, p.shade);
        oval(x, y - 1, a, 3, shadow);
        oval(x, y - 2, a - 1, 2, ground);
        r(x - a + 2, y - 4, a - 1, 1, light);
      }
    } else {
      const t = colours(c)[0];
      for (let j = 0; j < 3; j++) {
        const x = 11 + j * 4;
        r(x, 33, 3, 8, t[1]);
        r(x, 33, 2, 7, t[3]);
        d(x, 34, p.gilt);
      }
    }
    return;
  }
  if (sub > 7) border(b, c, design);
  else verge(b, world, design, border);
}
export function streets(
  board,
  art,
  choice = 0,
  returned = false,
  goal = null,
  seen = 0,
  shift = 0
) {
  const { world, things, pins } = board,
    { c } = world,
    [t, u] = colours(c);
  const w = workbench({ id: world.name }, 'oasis');
  w.layer('Banks', 0, 0, width * 16, height * 16, 0, (b) => {
    const { r, oval, d } = b;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) soil(b, x * 16, y * 16, cell(x, y), board);
    for (const piece of things) {
      const { x, y, w, h, kind } = piece;
      if (['resident', 'grove', 'border'].includes(kind)) continue;
      for (let i = 1; i <= 6; i++) r(16 * x + i * 2, 16 * y + i, 16 * w, h * 16, p.shade, 0.054);
    }
    for (const pin of pins) {
      const { x, y, id } = pin;
      r(x * 16 - 8, y * 16, 32, 14, p.shade, 0.31);
      r(x * 16 - 6, y * 16 + 2, 28, 9, t[1]);
      r(x * 16 - 5, y * 16 + 3, 25, 6, u[2]);
      for (let j = -1; j < 5; j++) d(x * 16 + j * 4, y * 16 + 6, p.gilt);
      oval((x + 1) * 16 + 9, y * 16 + 14, 7, 2, p.shade, 0.53);
      if (id >= 4) continue;
      const n = pin.link === 1 ? p.gilt : pin.link === 4 ? p.leaf : p.sky;
      r(x * 16 + 4, y * 16 + 19, 8, 2, p.shade);
      r(x * 16 + 5, y * 16 + 18, 6, 2, n);
    }
  });
  const layer = (name, wid, ht, draw) => {
    w.layer(name, 0, 0, wid, ht, 0, draw);
    return w.extras.pop().canvas;
  };
  const plants = new Map();
  const terrain = things
    .filter((o) => o.kind !== 'resident')
    .map((thing) => {
      const { x, y, w: wide, h, kind, design, id } = thing;
      let pic;
      const plant = kind === 'grove' || kind === 'border';
      if (plant) {
        const key = kind + design + ':' + (mix(world.seed + x * 101 + y) % 11);
        if (!plants.has(key))
          plants.set(
            key,
            layer(key, 32, 48, (b) =>
              edge(b, world, design, kind, mix(world.seed + x * 101 + y) % 11)
            )
          );
        pic = plants.get(key);
      } else
        pic = layer(kind + design, wide * 16, h * 16, (b) => {
          if (kind === 'hall') hall(b, world, choice, returned);
          else if (kind === 'studio') studio(b, world, thing, id === goal);
          else if (kind === 'porch') counter(b, world, thing, seen & (1 << (id - 5)), goal === id);
          else cottage(b, world, thing);
        });
      return {
        x: x * 16 - (plant ? 8 : 0),
        y: (y + h) * 16 - pic.height,
        pic,
        depth: (y + h) * 16,
      };
    })
    .sort((a, b) => a.depth - b.depth);
  const ctx = w.extras[0].canvas.getContext('2d');
  // Roof footprints are solid. Only the crowns and hedges can occlude a
  // walker, so retain those below the walker as separate render commands.
  for (const o of terrain) ctx.drawImage(o.pic, o.x, o.y);
  const folks = things
    .filter((o) => o.kind === 'resident')
    .map((o) => ({
      ...o,
      row:
        o.id === 4
          ? memories[world.id].row
          : o.id === 3
            ? memories[world.c * 25 + ((world.id + 8) % 25)].row
            : neighbourhoods[c].people[(o.id + shift) % 3].row,
    }));
  for (const pin of pins.slice(5)) {
    const guest = memories[c * 25 + ((world.id + pin.id - 4) % 25)];
    folks.push({ x: pin.x, y: pin.y - 1, id: pin.id, row: guest.row, stall: true });
  }
  return {
    board,
    background: w.extras[0].canvas,
    terrain: terrain.filter((o) => o.pic.width === 32),
    folks,
    art,
  };
}
export function paint(canvas, scene, view, frame = 0) {
  const { board, background, art, folks } = scene;
  const { x, y, row = 0, dir = 'up', step = 0, path = [], goal = null, weather = 'Clear' } = view;
  const ctx = canvas.getContext('2d'),
    cam = viewport(view);
  const [w, h] = size,
    heroX = Math.round(x * 16) + 8,
    heroY = Math.round(y * 16) + 15;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(background, cam.x, cam.y, w, h, 0, 0, w, h);
  ctx.save();
  ctx.translate(-cam.x, -cam.y);
  const fill = (x, y, w, h, c, a = 1) => {
    ctx.globalAlpha = a;
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  for (let j = 0; j < path.length; j++) {
    const k = path[j];
    fill(k.x * 16 + 6, k.y * 16 + 6, 4, 4, p.shade);
    fill(k.x * 16 + 7, k.y * 16 + 7, 2, 2, p.gilt);
  }
  if (shaded.has(board.world.c)) fill(cam.x, cam.y, w, h, p.shade, 0.12);
  for (const o of folks) {
    if (Math.abs(o.x - x) > 13 || Math.abs(o.y - y) > 9) continue;
    ctx.globalAlpha = 1;
    const phase = (frame + o.id * 53) % 288;
    if (o.stall) {
      const move =
        phase < 32
          ? phase / 32
          : phase < 112
            ? 1
            : phase < 144
              ? (144 - phase) / 32
              : phase < 224
                ? 0
                : phase < 256
                  ? -(phase - 224) / 32
                  : (phase - 288) / 32;
      const at = move === 0 || move === 1;
      const foot = o.y * 16 + 10;
      const dx = Math.round(move * 8);
      const facing = at ? 'down' : phase < 32 || phase >= 256 ? 'right' : 'left';
      person(ctx, art, o.row, o.x * 16 + 8 + dx, foot, facing, at ? 0 : Math.floor(phase / 8) % 4);
      ctx.drawImage(background, o.x * 16 - 14, foot - 4, 44, 9, o.x * 16 - 14, foot - 4, 44, 9);
    } else {
      const direction =
        o.x === Math.round(x) + 1 && o.y === Math.round(y)
          ? 'left'
          : phase >= 210
            ? 'right'
            : 'down';
      person(ctx, art, o.row, o.x * 16 + 8, o.y * 16 + 15, direction);
    }
  }
  if (view.stamp) {
    const { x, y } = view.stamp;
    const cx = x * 16 + 8,
      cy = y * 16 + 7;
    for (let i = -6; i <= 6; i++) {
      const w = 6 - Math.abs(i);
      fill(cx - w, cy + i, 2 * w + 1, 1, p.ink);
      if (w > 0) fill(cx - w + 1, cy + i, 2 * w - 1, 1, w === 1 ? p.ivory : p.gilt);
    }
    fill(cx - 2, cy - 2, 5, 5, p.deep);
    fill(cx - 1, cy - 1, 3, 3, p.mist);
  }
  fill(heroX - 6, heroY - 3, 14, 4, p.shade, 0.44);
  ctx.globalAlpha = 1;
  person(ctx, art, row, heroX, heroY, dir, step);
  for (const o of scene.terrain) {
    if (o.depth > heroY + 8 && o.depth < heroY + 50 && Math.abs(o.x + 16 - heroX) < 24)
      ctx.drawImage(o.pic, o.x, o.y);
  }
  if (goal !== null && board.pins[goal]) {
    const q = board.pins[goal],
      xx = q.x * 16 + 8,
      yy = q.y * 16 - 32 + (frame % 60 > 30 ? 2 : 0);
    for (let j = 0; j < 5; j++) {
      fill(xx - 5 + j, yy + j, 11 - 2 * j, 1, p.ink);
      if (j < 4) fill(xx - 4 + j, yy + j, 9 - 2 * j, 1, p.gilt);
    }
  }
  ctx.restore();
  if (weather === 'Fog' || weather === 'Heat wave' || weather === 'Spore cloud')
    fill(0, 0, w, h, weather === 'Heat wave' ? p.oak : p.mist, 0.13);
  if (weather !== 'Clear') {
    const rain = weather === 'Rain' || weather === 'Electrical storm',
      fall = weather === 'Ash fall' || weather === 'Blizzard';
    const count = weather === 'Meteor shower' ? 4 : rain ? 54 : 35;
    for (let j = 0; j < count; j++) {
      const a = (((j * 53 + Math.floor(frame * (rain ? -0.72 : fall ? -0.4 : 0.38))) % w) + w) % w;
      const z = (j * 47 + Math.floor(frame * (rain ? 3.2 : fall ? 0.65 : 0.19))) % h;
      fill(
        a,
        z,
        rain ? 1 : 2,
        rain ? 5 : 2,
        fall ? p.frost : rain ? p.mist : p.gilt,
        rain ? 0.42 : 0.61
      );
    }
  }
  ctx.globalAlpha = 1;
  return cam;
}
