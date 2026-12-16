import { scene, place, save, finish } from './estateProof.mjs';
import { orderAt, orderId, orderModels, structures } from '../../../src/revamp/life/joinery.js';
import { drawOrder } from '../../../src/revamp/life/joineryArt.js';
import { drawPiece } from '../../../src/revamp/life/fittings.js';
import { findPiece, designByShape, pieceName } from '../../../src/revamp/life/furnishings.js';
import { drawInterior } from '../../../src/revamp/life/interior.js';
import { newRooms } from '../../../src/revamp/life/rooms.js';
import { draw, outfit } from '../../../src/revamp/character/tailor.js';
import { familyFit } from '../../../src/revamp/character/finishes.js';

function cards(name, entries, cols, zoom = 3) {
  const things = [],
    images = entries.map(({ model, f, b, old, turn = 0, open = false }, n) => {
      const spec = old ? designByShape[old] : orderAt(orderId(model, f, b));
      const w = scene(48, 48),
        cell = { turn, open, locker: { Reed: 3 } };
      if (old) drawPiece(w, { item: pieceName(spec.s, 2, 10) });
      else drawOrder(w, spec, (model + f) % 10, (model + f * 3) % 20, cell);
      if (w.clips) throw Error('Clipped ' + spec.shape);
      things.push(
        place(
          spec.shape,
          old ? 'previous' : 'joinery',
          (n % cols) * 52 + 2,
          Math.floor(n / cols) * 52 + 2,
          48,
          48,
          'Turn ' + turn
        )
      );
      return w;
    });
  save(name, images, cols, zoom, things);
}
const old = ['Chair', 'Desk', 'Bookcase', 'Plant stand', 'Floor lantern', 'Lily basin'];
cards(
  'old-and-new',
  old.flatMap((name, s) => [
    { old: name },
    ...Array.from({ length: 6 }, (_, k) => ({
      model: 6 * s + k,
      f: (k * 5 + s) % 12,
      b: (k + 2 * s) % 12,
    })),
  ]),
  7,
  4
);
for (const { id, group } of structures) {
  cards(
    group.toLowerCase(),
    Array.from({ length: 72 }, (_, i) => ({
      model: id * 6 + Math.floor(i / 12),
      f: i % 12,
      b: (i + Math.floor(i / 12)) % 12,
    })),
    12,
    2
  );
}
cards(
  'supports',
  Array.from({ length: 12 }, (_, b) =>
    [false, true].map((open) => ({ model: 16, f: 3, b, open }))
  ).flat(),
  6,
  3
);
cards(
  'directions',
  orderModels
    .filter((_, i) => i % 6 === 3)
    .flatMap((m) => [0, 1, 2, 3].map((turn) => ({ model: m.id, f: m.id % 11, b: m.id % 7, turn }))),
  4,
  3
);
const compositions = [
  [
    [0, 12, 3, 2],
    [1, 18, 11, 6],
    [3, 10, 1, 4],
    [5, 15, 6, 8],
    [9, 1, 7, 0],
    [15, 6, 0, 11],
    [16, 2, 9, 5],
    [23, 24, 1, 11],
  ],
  [
    [0, 20, 0, 3],
    [3, 29, 4, 0],
    [5, 21, 7, 5],
    [6, 5, 1, 4],
    [9, 33, 10, 11],
    [11, 23, 4, 6],
    [13, 3, 8, 0],
    [15, 6, 0, 2],
    [16, 0, 5, 0],
    [22, 19, 6, 6],
    [23, 25, 6, 11],
  ],
  [
    [0, 17, 8, 4],
    [2, 13, 4, 6],
    [3, 26, 2, 5],
    [6, 31, 1, 10],
    [9, 1, 3, 8],
    [11, 22, 9, 11],
    [13, 8, 7, 9],
    [16, 9, 10, 6],
    [20, 19, 11, 4],
    [23, 28, 4, 2],
  ],
];
for (const [index, room] of ['Home', 'Veranda', 'Studio'].entries()) {
  const rooms = { ...newRooms(), day: 1, ribbons: {} },
    things = [];
  const w = 384,
    h = 304;
  const samples = [false, true].map((modern, col) => {
    const g = scene(w, h),
      offset = 2 + col * (w + 4);
    const layout = new Map(
      compositions[index].map(([i, m, f, b]) => [i, orderAt(orderId(m, f, b))])
    );
    const area = structuredClone(rooms);
    const style = room === 'Home' ? area : area.styles[room];
    for (let i = 0; i < 6; i++)
      things.push(
        place(
          'Wall section ' + (i + 1),
          'wall',
          offset + i * 64,
          2,
          64,
          48,
          'Fitting ' + style.hang[i]
        )
      );
    drawInterior(g, area, room, 'Noon', {
      walking: true,
      onPiece(cell, x, y, i) {
        const spec = modern && layout.get(i);
        g.save();
        g.translate(x, y);
        if (spec)
          drawOrder(g, spec, (i + 1) % 10, [9, 10, 12, 14, 0, 1][(i + index) % 6], {
            ...cell,
            open: i === 5,
          });
        else drawPiece(g, cell);
        g.restore();
        things.push(
          place(
            spec?.shape || findPiece(cell.item)?.shape,
            spec ? 'joinery' : 'previous',
            offset + x,
            2 + y,
            48,
            48
          )
        );
      },
    });
    const fit = familyFit(outfit(index), index + 11);
    draw(g, fit, 120, 136, 'down');
    things.push(place('Resident', 'character', offset + 120, 138, 16, 24));
    return g;
  });
  save('room-' + room, samples, 2, 2, things);
  save('room-' + room + '-4x', samples, 2, 4, things);
}
finish();
