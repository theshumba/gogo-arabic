import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { surface, save, finish, marker } from '../../character/native.mjs';
import { viewport, paintWharf } from '../../../../src/revamp/beacons/pennant/wharf.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
for (let i = 0; i <= 10; i++) {
  const f = surface(...viewport),
    things = [];
  const stop = Math.min(i, 7),
    cloth = Array.from({ length: i }, (_, n) => n);
  paintWharf(
    f.ctx,
    cast,
    {
      stop,
      won: cloth.filter((v) => v % 3 === 0),
      cloth,
      gold: 0,
      blue: [7, 54, 8, 63, 36, 9, 183, 171][stop],
      phase: i % 3,
      places: i === 9 ? [] : i === 10 ? [0, 1, 2, 3, 4, 5] : null,
      queue:
        i % 3 === 0
          ? [
              [1, 2],
              [11, 22],
            ]
          : i % 3 === 1
            ? [[], []]
            : [
                [1, 2, 3, 4],
                [11, 22, 33, 44],
              ],
    },
    i * 4,
    (label, x, y, w, h) => things.push(marker(label, 'Club quay', x, y, w, h))
  );
  save('quay-' + i, f, 4, 'The borrowed sash', things);
}
finish();
