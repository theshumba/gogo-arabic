import { surface, save, marker, finish } from '../../character/native.mjs';
import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { worlds } from '../../../../src/revamp/expedition/routes.js';
import { street, screen, cell } from '../../../../src/revamp/expedition/market/plans.js';
import { paintYard, foregroundMotion } from '../../../../src/revamp/expedition/market/setting.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
for (let i = 0; i < 17; i++) {
  const w = worlds[i < 12 ? i * 25 + ((i * 7) % 25) : i === 16 ? 100 : 0],
    s = i % 4;
  const f = surface(...screen),
    rec = [];
  const tags = (label, x, y, w, h) => rec.push(marker(label, 'Market', x, y, w, h));
  const b = street(w, s, [0, 1, 3, 15][s]);
  paintYard(f.ctx, { cast }, b, i * 3, { supplied: [2, 3] }, tags);
  foregroundMotion(
    f.ctx,
    { cast },
    b,
    cell(13, 11),
    5,
    { weather: i > 11 ? 'Clear' : w.weather[(i + 2) % 4], tick: i * 3, dir: 'down' },
    tags
  );
  save('street-' + i, f, 3, 'Market · ' + w.name, rec);
}
finish();
