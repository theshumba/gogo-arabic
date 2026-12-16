import { paint as p, threads } from '../../art/craft/pixel.js';
import { fronds, braid } from '../../art/craft/details.js';
import { post, flysheet } from '../../art/craft/canvaswork.js';
import { box, brass, lamp } from '../inside/materials.js';
import { gear } from '../inside/machinery.js';

function arch(b, t, u, c) {
  const { r, l, d, gem, oval, rand } = b;
  for (let side of [-1, 1]) {
    const post = 28 + side * 13;
    const v = side === 1 ? 49 : 53;
    box(b, post - 4, v, 9, 76 - v, t);
    for (let k = v + 1; k < 74; k += 6) {
      r(post - 3, k, 7, 1, t[1]);
      r(post - 3, k + 1, 6, 1, t[3]);
      d(post + 1, k + 4, p.straw);
    }
    for (let i = 0; i < 6; i++) {
      const x = post - side * i,
        y = v - 2 - i;
      r(x - 4, y, 9, 3, t[0]);
      r(x - 3, y, 7, 2, t[3]);
      r(x - 3, y, 6, 1, t[4]);
    }
    box(b, post - 6, v, 13, 6, u);
    box(b, post - 6, 70, 13, 6, t);
    if ([0, 1, 4, 6, 9].includes(c)) {
      for (let k = 0; k < 6; k++) {
        const x = post + side * (1 + rand(6)),
          y = v + 3 * k + rand(3);
        oval(x, y, 3, 2, threads.olive[1]);
        gem(x, y - 2, 2, threads.olive[3]);
        d(x - 1, y - 2, p.lemon);
      }
    } else {
      l(post - 3, v + 8, post, v + 12, t[1]);
      l(post, v + 12, post - 1, v + 16, t[1]);
      lamp(b, post + side * 4, v + 9, side === 1);
    }
  }
  for (let k = 0; k < 7; k++) {
    const x = 22 + rand(14),
      y = 71 + rand(6);
    r(x - 2, y, 5, 2, p.walnut);
    r(x - 1, y, 3, 1, t[4]);
  }
  const beam = c % 3 === 0;
  if (beam) {
    l(13, 46, 27, 50, p.walnut);
    l(27, 50, 42, 40, p.walnut);
    for (let i = 0; i < 3; i++) gem(22 + 6 * i, 51 - 2 * i, 2, i % 2 ? t[4] : p.gilt);
  }
}
function observatory(b, t, u, c) {
  const { r, d, l, gem, oval } = b;
  box(b, 19, 28, 19, 24, t);
  box(b, 16, 46, 25, 5, u);
  for (const x of [19, 26, 33]) {
    r(x, 33, 5, 11, t[0]);
    r(x + 1, 34, 2, 8, p.straw);
    r(x + 1, 34, 1, 7, p.ivory);
    d(x + 3, 43, t[4]);
  }
  if ([2, 3, 6, 10].includes(c)) {
    for (let i = 0; i < 12; i++) {
      r(28 - i, 11 + i, 2 * i + 1, 2, t[0]);
      if (i > 1) r(29 - i, 11 + i, 2 * i - 1, 2, [u[1], u[3], u[2]][i % 3]);
    }
  } else {
    for (let k = 0; k < 11; k++) {
      const w = Math.round(Math.sqrt(11 * 11 - k * k));
      r(28 - w, 22 - k, 2 * w + 1, 1, t[0]);
      r(29 - w, 22 - k, 2 * w - 1, 1, u[2]);
      l(28 - Math.round(0.6 * w), 22 - k, 28 - Math.round(0.35 * w), 22 - k, u[3]);
    }
  }
  braid(b, 13, 22, 31, t, u);
  r(27, 6, 3, 8, t[0]);
  gem(28, 6, 3, u[0]);
  gem(28, 6, 2, p.gilt);
  for (let side of [-1, 1]) {
    const x = 28 + side * 15;
    box(b, x - 5, 57, 11, 19, t);
    for (let i = 0; i < 3; i++) r(x - 4, 61 + i * 5, 9, 1, t[1]);
    if (c % 2) lamp(b, x, 54);
    else {
      oval(x, 53, 5, 4, u[0]);
      gem(x, 52, 4, u[2]);
      gem(x, 52, 2, p.gilt);
    }
  }
}
function pool(b, t, u, c) {
  const { r, l, d, oval, gem } = b;
  const natural = [0, 1, 4, 6, 8].includes(c);
  for (let side of [-1, 1]) {
    const x = 28 + side * 20;
    post(b, x, 44, 26, t);
    lamp(b, x - 5 * side, 52, 1);
    l(x, 53, x - 5 * side, 42, p.walnut);
    if (natural) fronds(b, x, 70, threads.olive);
  }
  const covered = [2, 5, 9, 10].includes(c);
  if (covered) {
    flysheet(b, 4, 32, 48, 12, 24, u, t, c % 3);
  } else {
    box(b, 6, 41, 45, 6, t);
    for (let i = 0; i < 7; i++) {
      const a = 10 + i * 6;
      gem(a, 44, 2, i % 2 ? u[3] : p.straw);
      d(a, 44, p.ivory);
      if (natural && i % 2) fronds(b, a, 42, threads.olive);
    }
    r(25, 47, 7, 5, p.walnut);
    for (let i = 0; i < 5; i++) r(26 + i, 50, 1, 13 + (i % 2), i % 2 ? p.mist : p.sky);
    oval(28, 63, 6, 2, p.mist);
    d(25, 61, p.ivory);
  }
  for (let x = 13; x <= 43; x += 6)
    box(b, x - 2, 70 + Math.round(Math.sin(((x - 13) / 30) * Math.PI) * 3), 6, 4, t);
}
function archive(b, t, u, c) {
  const { r, l, d, gem } = b;
  box(b, 7, 42, 43, 18, t);
  for (const x of [10, 46]) {
    box(b, x - 4, 41, 9, 35, u);
    for (let j = 0; j < 5; j++) {
      r(x - 4, 43 + j * 6, 9, 1, u[0]);
      r(x - 3, 44 + j * 6, 7, 1, u[3]);
    }
    box(b, x - 5, 69, 11, 7, t);
    if (c % 3 === 1) lamp(b, x, 51);
    else {
      for (let j = 0; j < 3; j++) gem(x, 47 + j * 8, 3, j === 1 ? p.gilt : t[3]);
    }
  }
  if (c % 2) {
    for (let i = 0; i < 15; i++) {
      const w = 5 + i;
      r(28 - w, 23 + i, w * 2 + 1, 2, t[0]);
      r(29 - w, 23 + i, 2 * w - 1, 2, i % 4 === 0 ? u[1] : u[2]);
      d(29 - w, 23 + i, u[4]);
    }
  } else {
    for (let i = 0; i < 4; i++) box(b, 13 + i * 2, 33 - i * 3, 31 - i * 4, 4, t);
  }
  for (let i = 0; i < 3; i++) l(8, 35 + i, 48, 35 + i, t[2 + i]);
  braid(b, 4, 38, 49, u, t);
  gear(b, 28, 46, 8, u, brass, c / 12);
  r(26, 52, 5, 5, p.walnut);
  r(27, 53, 3, 2, p.gilt);
}
function beds(b, t, u, c) {
  const { r, d } = b;
  for (let x of [6, 50]) post(b, x, 39, 37, t);
  for (let i = 0; i < 3; i++) {
    box(b, 8, 54 + i * 7, 41, 7, brass);
    r(10, 54 + i * 7, 37, 3, p.walnut);
    for (let j = 0; j < 6; j++) d(12 + j * 6, 55 + i * 7, p.straw);
  }
  if (c === 3 || c === 8 || c === 1 || c === 2) flysheet(b, 3, 26, 50, 11, 25, u, t, c % 3);
  else {
    braid(b, 4, 36, 49, t, u);
    for (let i of [14, 28, 42]) lamp(b, i, 47, true);
  }
}
function desk(b, t, u, c) {
  const { r, l } = b;
  for (let x of [9, 47]) post(b, x, 38, 38, t);
  if (c % 2 === 0) flysheet(b, 4, 25, 49, 11, 24, u, t, 1);
  else {
    l(9, 48, 17, 40, p.oak);
    l(47, 48, 39, 40, p.oak);
    braid(b, 6, 35, 45, t, u);
    r(17, 42, 2, 6, p.walnut);
    lamp(b, 18, 48);
  }
}
export function courtTrim(bench, scene, t, u) {
  const {
    board: { world, art },
    layers,
  } = scene;
  const painters = { arch, tower: observatory, pool, vault: archive, haven: beds, desk };
  for (const item of art) {
    const paint = painters[item.type];
    if (!paint) continue;
    const x = item.x * 16 + 8,
      y = item.y * 16 + 14;
    bench.layer('Trim ' + item.type, 0, 0, 56, 80, 0, (b) => paint(b, t, u, world.c));
    layers[item.y].getContext('2d').drawImage(bench.extras.at(-1).canvas, x - 28, y - 76);
  }
}
