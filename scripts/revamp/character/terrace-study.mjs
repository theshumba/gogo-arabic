import { surface, save, finish, marker, border } from './native.mjs';
import { terrace, terraceSize } from '../../../src/revamp/character/terrace.js';
import { outfit } from '../../../src/revamp/character/tailor.js';
import { familyFit } from '../../../src/revamp/character/finishes.js';
import { atelier, fittings } from '../../../src/revamp/character/atelier.js';
const [w, h] = terraceSize;
const full = surface(w * 4, h * 6),
  records = [];
for (let k = 0; k < 24; k++) {
  const frame = surface(w, h);
  const base = outfit(k % 6);
  const fit = familyFit(base, k);
  const marks = [];
  terrace(frame.ctx, { origin: k, fit }, 'down', 'emote', 1, ({ label, x, y, width, height }) =>
    marks.push(marker(label, 'terrace', x, y, width, height))
  );
  const ox = (k % 4) * w,
    oy = Math.floor(k / 4) * h;
  full.ctx.drawImage(frame.png, ox, oy);
  records.push(...marks.map((m) => ({ ...m, x: m.x + ox / 16, y: m.y + oy / 16 })));
  const pair = surface(w * 2 + 4, h),
    mirror = surface(80, 64);
  border(pair);
  atelier(mirror.ctx, base);
  pair.ctx.drawImage(mirror.png, 24, 12);
  pair.ctx.drawImage(frame.png, w + 4, 0);
  save(
    'balcony-' + k,
    pair,
    4,
    [0, 0],
    [
      ...fittings.map(([l, z, x, y, w, h]) => marker(l, z, x + 24, y + 12, w, h)),
      ...marks.map((m) => ({ ...m, x: m.x + (w + 4) / 16 })),
    ]
  );
}
save('windows', full, 3, [0, 0], records);
finish();
