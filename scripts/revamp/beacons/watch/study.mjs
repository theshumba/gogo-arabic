import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { surface, save, finish, marker } from '../../character/native.mjs';
import { size } from '../../../../src/revamp/beacons/watch/harbour.js';
import { journey } from '../../../../src/revamp/beacons/watch/crossing.js';
import { chart, launchPoint, path, replay } from '../../../../src/revamp/beacons/watch/pilot.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
for (let col = 0; col < 6; col++)
  for (let stage = 0; stage < 3; stage++) {
    const f = surface(...size),
      things = [];
    const b = chart(col, stage, (stage + col) % 3, (col + stage) % 4);
    const route = path(b, launchPoint(b));
    const g = replay(b, route.slice(0, [0, 4, 7, -6, -2, -1][col]));
    journey(f.ctx, cast, b, g, { tick: col * 4 }, (name, x, y, w, h) =>
      things.push(marker(name, 'Harbour watch', x, y, w, h))
    );
    save('watch-' + col + '-' + stage, f, 3, 'Harbour watch', things);
  }
finish();
