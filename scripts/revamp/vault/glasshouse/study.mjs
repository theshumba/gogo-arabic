import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { surface, save, finish, marker } from '../../character/native.mjs';
import { gardens } from '../../../../src/revamp/vault/glasshouse/calls.js';
import { start, step, configuration } from '../../../../src/revamp/vault/glasshouse/round.js';
import { paint, view } from '../../../../src/revamp/vault/glasshouse/window.js';
import { advice } from '../../../../src/revamp/vault/glasshouse/guide.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
for (const g of gardens) {
  const f = surface(...view),
    things = [];
  let s = start(configuration(g.id));
  const mark = ({ label, x, y, width, height }) =>
    things.push(marker(label, g.name, x, y, width, height));
  paint(f.ctx, s, cast, 0, 7, 1, null, mark);
  save('glass-' + g.id, f, 4, g.name, things);
  for (let k = 0; k < 60 && !s.done; k++) {
    const a = advice(s).cmd;
    s = step(s, a);
    if (s.flash?.cells?.length && ['press', 'tap'].includes(a)) {
      const next = surface(...view);
      paint(next.ctx, s, cast, 0, 28, 0.58, null);
      save('open-' + g.id, next, 3, g.name, things);
      break;
    }
  }
}
finish();
