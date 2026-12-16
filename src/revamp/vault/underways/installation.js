import { beam, mirrors, tops } from './plant.js';
import { flags } from './ink.js';
function dial(k, x, y, r, n, index, color, teeth = false) {
  const { oval, b, ray, num } = k;
  const point = (i, w) => [
    x + Math.round(w * Math.sin((2 * Math.PI * i) / n)),
    y - Math.round(w * Math.cos((2 * Math.PI * i) / n)),
  ];
  if (teeth)
    for (let i = 0; i < n; i += 0.5) {
      const [u, v] = point(i, r + 1);
      b(u - 4, v - 4, 9, 9, 'ink');
      b(u - 3, v - 3, 7, 7, color);
    }
  for (const [offset, c] of [
    [0, 'ink'],
    [1, color],
    [3, 'ivory'],
    [4, 'bark'],
    [6, 'ink'],
    [7, teeth ? 'grain' : 'cream'],
  ])
    oval(x, y, r - offset, r - offset, c);
  for (let i = 0; i < n; i++) {
    const [u, v] = point(i, r - 9);
    if (teeth) ray(u, v, x, y, 'umber', 3);
    else {
      oval(u, v, 2, 2, 'grain');
      if (i % 3 === 0) oval(u, v, 1, 1, 'ink');
    }
  }
  const [u, v] = point(index, r - 6);
  ray(x - 1, y - 1, u - 1, v - 1, 'ink', 4);
  ray(x, y, u, v, teeth ? 'ice' : 'red', 2);

  oval(x, y, 6, 6, 'ink');
  oval(x, y, 5, 5, 'deep');
  num(x - (index >= 10 ? 3 : 1), y - 2, index, 'white');
}
function vessel(k, x, baseline, w, h, count, cap, c, i) {
  const { b, oval, box, rail, rivet, frame } = k;
  const top = baseline - h,
    level = Math.round((h * count) / cap);
  box(x - w, top, w * 2 + 1, h, 'umber');
  b(x - w + 3, top, w * 2 - 5, h, 'inlet');
  if (level > 0) {
    b(x - w + 3, baseline - level, w * 2 - 5, level, c);
    b(x - w + 4, baseline - level, w * 2 - 7, 1, 'white');
    for (let j = 0; j < 5; j++) {
      const dy = (j * 3 + frame) % level;
      b(x - w + 5 + ((j * 13 + i * 17) % (2 * w - 12)), baseline - 1 - dy, 1, 1, 'ivory');
    }
  }
  b(x - w + 3, top, 2, h, 'ironLight');
  b(x - w + 7, top, 1, h, 'silver');
  for (let j = 1; j < cap; j++) b(x + w - 8, baseline - Math.round((h * j) / cap), 5, 1, 'white');
  for (const g of [baseline - 2, top - 3]) rail(x - w - 2, g, w * 2 + 5, 6);
  oval(x, top - 3, w + 2, 4, 'ink');
  oval(x, top - 4, w + 1, 3, 'amber');
  oval(x, top - 4, w - 2, 2, 'bark');
  if (count === cap) oval(x, top - 4, w - 4, 2, c);
  rivet(x - 2, baseline - 1);
}
function tray(k, p, a) {
  const { b, box, oval, ray, rail, frame } = k;
  const at = (q) => [144 + 18 * (q % 9), 16 + 14 * Math.floor(q / 9)];
  box(132, 6, 169, 77, 'inlet');
  box(135, 8, 163, 73, p.shape === 3 ? 'water' : p.shape === 6 ? 'night' : 'umber');
  for (let i = 0; i < 45; i++) {
    const [x, y] = at(i);
    if (p.shape === 3) {
      b(x - 6 + ((i + frame) % 6), y + (i % 5), 5, 1, 'wave');
      if (p.blocks.includes(i)) {
        oval(x, y + 2, 7, 3, 'pool');
        oval(x, y, 7, 4, 'iron');
        oval(x - 1, y - 2, 5, 4, 'ironMid');
        oval(x - 2, y - 4, 3, 1, 'ironLight');
      }
    } else if (p.shape === 7) {
      b(x - 9, y + 5, 18, 1, 'bark');
      b(x - 8, y - 6, 1, 14, 'grain');
      if (p.blocks.includes(i)) {
        rail(x - 8, y - 7, 16, 14, 'grain');
        ray(x - 6, y - 6, x + 5, y + 4, 'bark', 2);
        ray(x - 5, y + 4, x + 5, y - 6, 'straw', 2);
      }
    } else {
      b(x - 8, y - 6, 16, 12, 'inlet');
      b(x, y, 1, 1, 'ironMid');
    }
  }
  if (p.shape === 6) {
    const result = beam(a),
      target = beam(p.goal),
      [u, v] = at(target.end);
    const dx = [0, 1, 0, -1][target.d],
      dy = [-1, 0, 1, 0][target.d];
    box(u + dx * 11 - 5, v + dy * 9 - 4, 11, 9, 'gold');
    k.glow(u + dx * 11, v + dy * 9, 10, 'gold');
    const line = [[126, 16], ...result.path.map(at)];
    const [x, y] = line.at(-1);
    line.push([x + [0, 1, 0, -1][result.d] * 10, y + [-1, 0, 1, 0][result.d] * 8]);
    for (let i = 1; i < line.length; i++) {
      ray(...line[i - 1], ...line[i], 'amber', 3);
      ray(...line[i - 1], ...line[i], 'white');
    }
    mirrors.forEach((q, i) => {
      const [x, y] = at(q);
      oval(x, y, 7, 7, 'ink');
      oval(x, y, 6, 6, 'ironMid');
      if (a[i]) {
        const d = a[i] === 1 ? 4 : -4;
        ray(x - 4, y + d, x + 4, y - d, 'sky', 2);
        ray(x - 4, y + d, x + 4, y - d, 'white');
      } else b(x - 6, y, 13, 2, 'gold');
    });
    k.lamp(122, 10);
  } else {
    const [u, v] = at(p.goal[0]);
    box(u - 7, v - 6, 15, 13, 'jade', 'lemon');
    for (let i = 0; i < 4; i++) b(u - 6 + i * 3, v - 5, 2, 11, 'lemon');
    const [x, y] = at(a[0]);
    if (p.shape === 3) {
      oval(x, y + 4, 8, 3, 'ice');
      oval(x, y + 3, 8, 3, 'ink');
      b(x - 6, y + 2, 13, 3, 'grain');
      b(x, y - 7, 1, 9, 'ink');
      for (let j = 0; j < 7; j++) b(x + 1, y - 6 + j, j + 1, 1, 'white');
      b(x - 5, y - 7, 6, 2, 'red');
    } else {
      const [cx, cy] = at(a[1] ? a[0] : p.pick);
      box(cx - 6, cy - 5, 13, 11, 'red');
      b(cx - 2, cy - 4, 4, 9, 'gold');
      b(cx - 5, cy - 1, 11, 2, 'ivory');
      rail(x - 8, 4, 17, 6);
      b(x - 2, 10, 4, y - 14, 'ink');
      b(x - 1, 10, 1, y - 14, 'cream');
      ray(x, y - 5, x - 3, y, 'gold', 2);
      ray(x, y - 5, x + 3, y, 'gold', 2);
      if (!a[1]) oval(x, y, 2, 2, 'gold');
    }
  }
}
// The face of the plant IS the current position, including an empty sling,
// a lifted coil and every segment of a reflected shaft of sunlight.
export function install(k, p, a) {
  const { box, b, oval, rail, num, ray, frame, shade, trim, banner } = k;
  if ([3, 6, 7].includes(p.shape)) {
    tray(k, p, a);
    return;
  }
  if (p.shape === 0) {
    rail(137, 8, 154, 7);
    for (let i = 0; i < 3; i++) {
      const x = 164 + i * 52;
      rail(x - 4, 9, 9, 71);
      vessel(k, x, 76, 18, 56 - 10 * i, a[i], p.caps[i], 'pool', i);
    }
  } else if (p.shape === 1) {
    for (let i = 0; i < 5; i++) {
      const x = 140 + i * 32,
        base = 78,
        n = a[i],
        y = base - 18 - 9 * n;
      for (let j = 0; j < 3; j++) {
        box(x + j * 9, 12, 9, 69, 'oak');
        b(x + 2 + j * 9, 14, 2, 63, 'straw');
      }
      box(x - 1, y, 28, base - y, 'bark');
      for (let j = 0; j < 3; j++) {
        box(x + j * 9, y + 2, 8, base - y - 4, 'grain', 'umber');
        b(x + j * 9 + 1, y + 3, 1, base - y - 7, 'oak');
      }
      rail(x - 3, y, 32, 5);
      rail(x - 3, base - 4, 32, 6);
      oval(x + 12, y + 11, 7, 7, 'ink');
      oval(x + 12, y + 11, 6, 6, 'iron');
      for (let j = 0; j < n; j++)
        b(
          x + 11 + (j === 0 ? 0 : j % 2 ? 3 : -3),
          y + 10 + (j === 0 ? 0 : j > 2 ? 3 : -3),
          2,
          2,
          'gold'
        );
      for (let j = 0; j < 7; j++) b(x + j * 4, y - 3 - ((j + frame) % 4), 1, 2, 'ice');
    }
  } else if (p.shape === 2) {
    for (let i = 0; i < 3; i++)
      dial(
        k,
        156 + i * 60,
        i === 1 ? 36 : 46,
        i === 1 ? 31 : 25,
        p.teeth,
        a[i],
        i === 1 ? 'amber' : 'ironLight',
        true
      );
    rail(175, 76, 82, 5);
    box(a[3] ? 193 : 177, 72, 13, 7, 'red');
    box(a[4] ? 240 : 224, 72, 13, 7, 'pool');
  } else if (p.shape === 4) {
    dial(k, 216, 44, 38, 12, a[0], 'gold');
    for (let i = 0; i < 3; i++) {
      const y = 14 + i * 21;
      if (i < p.arrivals.length) {
        box(143, y, 28, 17, i < a[1] ? 'jade' : shade, 'gold');
        num(150, y + 4, p.arrivals[i] || 12, 'white', 2);
      }
      rail(265 + i * 8, 14, 6, 36 + i * 12);
      oval(267 + i * 8, 47 + i * 12, 4, 5, 'ink');
      oval(267 + i * 8, 46 + i * 12, 3, 4, 'gold');
    }
  } else if (p.shape === 5) {
    rail(129, 9, 174, 7);
    rail(129, 74, 174, 7);
    for (let i = 0; i < 4; i++) {
      const x = 153 + i * 42;
      rail(x - 3, 23, 6, 52);
      oval(x, 23, 5, 5, 'ink');
      oval(x, 22, 4, 4, 'straw');
      let count = 0;
      for (let j = a.length - 2; j >= 0; j--)
        if (a[j + 1] === i) {
          const y = a[0] === i && j === tops(a)[i] ? 19 : 65 - 10 * count++,
            w = 7 + j * 4;
          box(x - w, y, 2 * w + 1, 10, flags[j]);
          b(x - w + 2, y + 2, 2 * w - 3, 2, 'ivory');
          for (let u = x - w + 2; u < x + w - 2; u += 4) ray(u, y + 6, u + 2, y + 8, 'bark');
        }
    }
  } else if (p.shape === 8) {
    for (let i = 0; i < 2; i++) {
      const x = i ? 279 : 153;
      vessel(k, x, 68, 14, 43, a[i], p.capacity, i ? 'blue' : 'red', i);
      rail(x - 3, 72, 7, 8);
    }
    const tint = a[0] === a[1] ? (a[0] ? 'iris' : 'pool') : a[0] > a[1] ? 'rose' : 'indigo';
    for (let j = 0; j < 7; j++) {
      const x = 181 + j * 10;
      b(x, 15, 10, 46 + (j % 2) * 4, j % 2 ? tint : 'lilac');
      b(x, 17, 1, 47, 'blush');
      b(x, 53 + (j % 2) * 4, 10, 3, banner);
      b(x + 4, 42, 2, 4, 'white');
    }
    rail(173, 10, 85, 6);
    oval(216, 71, 41, 11, 'ink');
    oval(216, 70, 39, 10, 'straw');
    oval(216, 70, 36, 8, tint);
    b(198 + (frame % 13), 66, 20, 1, 'white');
  } else {
    for (let j = 0; j < 2; j++) rail(139, 40 + 36 * j, 154, 6, 'ironMid');
    for (let i = 0; i < 6; i++) {
      const x = 149 + (i % 3) * 48,
        y = i > 2 ? 48 : 12;
      if (!a[i]) {
        b(x, y + 23, 39, 2, 'gold');
        continue;
      }
      box(x, y, 37, 25, 'oak');
      box(x + 3, y + 3, 31, 19, 'grain', 'bark');
      ray(x + 4, y + 3, x + 29, y + 20, 'straw', 2);
      ray(x + 30, y + 3, x + 6, y + 20, 'straw', 2);
      for (const u of [x + 7, x + 29]) {
        oval(u, y + 25, 4, 4, 'ink');
        oval(u, y + 25, 2, 2, 'ironLight');
      }
      box(x + 11, y + 5, 15, 15, a[i] === 5 ? trim : shade);
      num(x + 16, y + 8, a[i], 'white', 2);
    }
  }
}
