import { mix } from '../expedition/routes.js';
import { neighbours } from '../town/town.js';
import { path } from './works.js';
import { tools, at } from './worksArt.js';
import { clubs, wards, course, weather, target, stationed } from './contests.js';

function boat({ box, disc, line }, x, y, tint, frame) {
  const bob = frame % 12 < 6 ? 0 : 1;
  y += bob;
  disc(x, y + 5, 13, 'foam', 3);
  disc(x, y + 5, 11, 'water', 2);
  for (let j = 0; j < 6; j++) {
    box(x - 11 + j, y + j, 23 - j * 2, 1, 'ink');
    if (j < 5) box(x - 10 + j, y + j + 1, 21 - j * 2, 1, j === 0 ? 'copper' : 'brick');
  }
  box(x - 10, y + 1, 21, 1, 'brass');
  box(x - 1, y - 18, 2, 19, 'iron');
  for (let j = 0; j < 13; j++) {
    const d = 1 + Math.round((8 * j) / 12);
    box(x - d, y - 16 + j, d, 1, 'ink');
    box(x - d + 1, y - 16 + j, d - 1, 1, j % 7 < 3 ? 'flame' : tint);
    box(x + 1, y - 15 + j, d, 1, 'ink');
    box(x + 1, y - 15 + j, d - 1, 1, j % 5 === 0 ? 'light' : tint);
  }
  box(x - 8, y - 3, 9, 1, 'ink');
  box(x + 1, y - 2, 9, 1, 'ink');
  line(x + 1, y - 19, x + 7, y - 18, 'ink', 2);
  box(x + 1, y - 19, 6, 2, tint);
}
function wing({ box, line, disc }, x, y, tint, frame) {
  disc(x, y + 9, 10, 'shadow', 2);
  y += frame % 10 < 5 ? 0 : 1;
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 16; i++) {
      const top = y - 11 + Math.floor(i * 0.5),
        w = 13 - Math.floor(i * 0.6);
      box(x + side * i, top, 1, w, 'iron');
      box(x + side * i, top + 1, 1, w - 2, i % 7 < 3 ? 'flame' : tint);
    }
    line(x, y + 5, x + side * 11, y, 'iron');
  }
  box(x - 2, y - 4, 5, 12, 'ink');
  box(x - 1, y - 5, 3, 12, 'brick');
  box(x - 1, y - 5, 3, 7, 'light');
  box(x - 2, y + 4, 5, 3, tint);
}
function terrain(t, map, frame) {
  const { box, disc, edge, line } = t;
  const { kind, seed } = map;
  if (kind === 0) {
    box(0, 0, 432, 272, 'water');
    for (let y = 0; y < 17; y++)
      for (let x = 0; x < 27; x++) {
        const here = mix(seed + x + y * 27);
        box(x * 16, y * 16, 16, 16, here % 8 < 2 ? 'water' : 'canal');
        const dx = x * 16 + (here % 7) + ((frame + here) % 6);
        box(dx, y * 16 + (here % 12), 5, 1, 'tide');
        box(dx + 6, y * 16 + (here % 12) - 1, 2, 1, 'blue');
      }
  } else if (kind === 1) {
    box(0, 0, 432, 272, 'sky');
    for (let i = 0; i < 10; i++) {
      const x = ((mix(seed + i) + Math.floor(frame / 3)) % 524) - 44,
        y = 20 + (mix(i + seed * 2) % 245);
      disc(x, y, 41, 'skyLow', 7);
      disc(x - 13, y - 5, 16, 'skyLow', 11);
      disc(x + 8, y - 3, 19, 'skyLow', 12);
      box(x - 36, y, 66, 1, 'mist');
      box(x + 18, y + 4, 18, 1, 'mist');
    }
  } else {
    box(0, 0, 432, 272, 'grass');
    for (let i = 0; i < 560; i++) {
      const x = mix(seed + i) % 432,
        y = mix(seed + i * 7) % 272;
      box(x, y, 2, 1, 'leaf');
      box(x + 2, y - 1, 1, 1, i % 6 ? 'blade' : 'light');
    }
    for (const x of [56, 168, 200, 216, 264, 376]) box(x - 7, 32, 14, 208, 'sand');
    for (const y of [72, 136, 216]) box(16, y - 7, 400, 14, 'sand');
  }
  for (let k = 0; k < 30; k++) {
    const x = (k % 2) * 416,
      y = Math.floor(k / 2) * 16 + 16;
    edge(x, y, 16, 18, kind === 2 ? 'leaf' : 'bronze');
    box(x + 2, y + 2, 12, 2, kind === 2 ? 'blade' : 'copper');
  }
  for (const y of [0, 240]) {
    const fill = kind === 0 ? 'bronze' : kind === 1 ? 'skyLow' : 'brick';
    box(0, y, 432, 32, kind === 1 ? 'sky' : kind === 0 ? 'water' : 'leaf');
    const rail = y ? 244 : 26;
    for (let i = 0; i < 27; i++) {
      const x = i * 16,
        h = y ? 6 : 2;
      if (kind === 1) {
        const z = 5 + (mix(seed + i + y) % 10);
        disc(x + 8, y + 16, z + 4, fill, z);
        box(x, y + 17, 12, 2, 'mist');
      } else {
        edge(x, y + h, 16, 24, fill);
        box(x + 1, y + h + 1, 14, 2, 'copper');
        box(x + 2, y + h + 3, 1, 16, 'rope');
        if (!kind) {
          box(x + 3, y + h + 4, 12, 1, 'brass');
          box(x + 3, y + h + 16, 12, 1, 'rope');
          if (mix(seed + i) % 4 === 0) {
            disc(x + 7, y + h + 10, 6, 'brick');
            disc(x + 7, y + h + 9, 6, 'light');
            disc(x + 7, y + h + 9, 3, 'bronze');
          }
        } else {
          edge(x + 4, y + h + 6, 8, 10, 'deep');
          box(x + 6, y + h + 8, 4, 3, 'amber');
        }
      }
    }
    if (kind !== 1) line(0, rail, 432, rail, 'light', 2);
    for (let i = 0; i < 8; i++) {
      const x = 12 + i * 58;
      if (kind === 1) {
        if (i < 7) {
          for (let j = 0; j < 58; j++) {
            const curve = Math.round(7 * Math.sin((j * Math.PI) / 58));
            box(x + j, y + 6 + curve, 1, 1, 'rope');
            if (j % 12 < 9)
              box(
                x + j,
                y + 7 + curve,
                1,
                10 - 2 * Math.abs((j % 12) - 4),
                ['amber', 'jade', 'danger'][i % 3]
              );
          }
        }
        continue;
      }
      edge(x - 5, y + 4, 10, 22, 'brick');
      edge(x - 7, y + 4, 14, 9, 'rim');
      box(x - 4, y + 5, 8, 3, 'copper');
      if (kind === 2 && (i + Number(!!y)) % 3 === 0) {
        disc(x + 8, y + 19, 9, 'moss', 5);
        for (let dx = -10; dx <= 10; dx += 5) {
          line(x, y + 12, x + dx, y + 5, 'jade', 4);
          line(x + dx, y + 5, x + dx * 1.4, y + 10, 'leaf', 4);
          line(x, y + 11, x + dx, y + 4, 'blade', 2);
        }
      }
    }
  }
  for (const p of map.stones) {
    const [x, y] = at(p);
    if (!kind) {
      disc(x + 8, y + 13, 8, 'blue', 3);
      disc(x + 8, y + 9, 8, 'iron', 6);
      disc(x + 7, y + 8, 7, 'stone', 5);
      box(x + 4, y + 5, 6, 2, 'fog');
      box(x + 9, y + 10, 3, 2, 'slate');
    } else if (kind === 1) {
      disc(x + 8, y + 9, 8, 'shadow', 6);
      line(x + 4, y + 7, x + 7, y + 14, 'ink');
      line(x + 12, y + 7, x + 9, y + 14, 'ink');
      edge(x + 5, y + 11, 6, 5, 'bronze');
      disc(x + 8, y + 4, 7, 'ink', 8);
      disc(x + 8, y + 4, 6, 'danger', 7);
      disc(x + 8, y + 4, 3, 'edge', 7);
      box(x + 4, y - 1, 4, 2, 'flame');
    } else {
      edge(x, y + 2, 16, 14, 'brick');
      box(x + 2, y + 5, 2, 8, 'rim');
      box(x + 11, y + 5, 4, 9, 'deep');
      edge(x, y - 1, 16, 8, 'bronze');
      box(x + 1, y, 14, 2, 'brass');
      for (let n = 2; n < 16; n += 5) box(x + n, y - 3, 3, 4, 'copper');
    }
  }
}
function flag({ box, line, edge, disc, glow }, p, tint, frame) {
  const [x, y] = at(p);
  glow(x + 8, y + 5, 19, tint, 0.7);
  disc(x + 8, y + 12, 8, 'ink', 3);
  disc(x + 8, y + 11, 7, tint, 2);
  edge(x + 3, y - 11, 3, 23, 'light');
  box(x + 3, y - 11, 3, 3, tint);
  for (let k = 0; k <= 11; k++) {
    const shift = Math.round(Math.sin((k + frame) * 0.63));
    line(x + 6 + k, y - 10 + shift, x + 6 + k, y - 2 + shift, 'ink');
    box(x + 6 + k, y - 9 + shift, 1, 7, tint);
    box(x + 6 + k, y - 7 + shift, 1, 1, 'flame');
  }
}
export function renderRace(canvas, cast, r, row, frame = 0, t = 1) {
  const pen = tools(canvas, cast),
    { box, disc, edge, person } = pen;
  const map = course(r.id),
    wind = weather(r);
  terrain(pen, map, frame);
  for (const p of map.gates) {
    const [x, y] = at(p);
    for (let dx = 0; dx <= 12; dx += 4) {
      edge(x + dx, y + 2, 4, 12, wind.red ? 'red' : 'green');
    }
  }
  for (const p of path(map.open, r.player.pos, target(r)) ?? []) {
    const [x, y] = at(p);
    disc(x + 8, y + 8, 2, 'deep');
    disc(x + 8, y + 8, 1, 'light');
  }
  const us = target(r),
    them = target(r, true);
  if (them !== us) flag(pen, them, 'signal', frame);
  flag(pen, us, 'amber', frame);
  for (const bot of [true, false]) {
    const runner = bot ? r.bot : r.player,
      tint = clubs[bot ? r.rival : r.club].colour;
    const [tx, ty] = at(runner.pos),
      [fx, fy] = at(runner.prev);
    const x =
      Math.round(fx + (tx - fx) * t) + 8 + (r.player.pos === r.bot.pos ? (bot ? 9 : -9) : 0);
    const y = Math.round(fy + (ty - fy) * t) + 8;
    if (map.kind === 0) boat(pen, x, y, tint, frame);
    else if (map.kind === 1) wing(pen, x, y, tint, frame);
    else {
      person(
        x - 8,
        y - 8,
        bot ? neighbours[wards[r.id].rival].row : row,
        runner.dir,
        t < 1 && runner.pos !== runner.prev ? [1, 2, 3, 0][Math.floor(t * 4)] : 0
      );
      box(x - 5, y + 6, 10, 2, tint);
    }
    if (!bot) {
      const height = y - (map.kind === 0 ? 27 : map.kind === 1 ? 20 : 23);
      for (let k = 0; k < 6; k++) box(x - 5 + k, height + k, 11 - k * 2, 1, 'ink');
      for (let k = 0; k < 4; k++)
        box(x - 3 + k, height + k + 1, 7 - k * 2, 1, stationed(r) ? 'green' : 'flame');
    }
  }
}
