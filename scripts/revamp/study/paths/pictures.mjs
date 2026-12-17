import { surface, save, marker, finish } from '../../character/native.mjs';
import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { WORLDS } from '../../../../src/revamp/atlas.js';
import { bounds, theatre, station } from '../../../../src/revamp/study/paths/veranda.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
for (const [i, world] of WORLDS.entries()) {
  const f = surface(...bounds),
    id = world.id,
    at = i % 7;
  const done = Array.from({ length: at }, (_, j) => j);
  theatre(f.ctx, {
    id,
    cast,
    at,
    night: i % 2 === 1,
    done,
    available: at + 1,
    row: [0, 106, 212, 140, 213, 214, 0, 106][i],
  });
  const things = Array.from({ length: 7 }, (_, n) =>
    marker(world.districts[n]?.en || world.master.who, 'stop', station(n) - 9, 95, 19, 19)
  );
  things.push(marker('Traveller', 'cast', station(at) - 8, 67, 16, 24));
  save('rail-' + id, f, 4, world.en, things);
}
import { brush, paint } from '../../../../src/revamp/art/craft/pixel.js';
import { loads, item, setOut } from '../../../../src/revamp/study/paths/parcels.js';
const table = surface(240, 240),
  b = brush(table.ctx, 92);
b.r(0, 0, 240, 240, paint.timber);
for (const [i, world] of WORLDS.entries()) {
  const f = surface(...bounds);
  theatre(f.ctx, {
    id: world.id,
    cast,
    at: 3,
    night: false,
    counter: setOut(loads[i].slice(0, 3)),
  });
  save('counter-' + world.id, f, 4, world.en, []);
  for (let j = 0; j < 7; j++) {
    const x = 17 + 34 * j,
      y = 15 + i * 30;
    b.r(x - 16, y - 14, 32, 28, paint.gilt);
    item(b, loads[i][j], x, y);
  }
}
save('all', table, 4, 'All 56 parcel studies', []);
import { setPlaces } from '../../../../src/revamp/study/paths/landings.js';
for (const [n, ids] of [
  ['oasis', ['basket', 'window', 'table']],
  ['coast', ['shelf', 'door', 'box']],
]) {
  const f = surface(...bounds);
  theatre(f.ctx, { id: n, cast, counter: setPlaces(ids) });
  save('put-' + n, f, 4, n, []);
}
finish();
