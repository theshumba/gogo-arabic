import { surface, save, finish, marker, border } from './native.mjs';
import { outfit, draw, directions } from '../../../src/revamp/character/tailor.js';
import { studio, anchors, loomW, loomH } from '../../../src/revamp/character/thread/workshop.js';
import { cards } from '../../../src/revamp/character/thread/patterns.js';
import { atelier, fittings } from '../../../src/revamp/character/atelier.js';
const pair = surface(24 * 8 + 4, 8 * 31);
border(pair);
const marks = [];
for (let n = 0; n < 8; n++) {
  const id = [19, 23, 7, 14, 8, 22, 20, 2][n];
  for (let i = 0; i < 8; i++) {
    const x = 24 * i + (i > 3 ? 4 : 0),
      y = 31 * n;
    const base = { ...outfit(n), support: [0, 7, 11, 0, 0, 6, 3, 0][n] };
    const w = {
      ...base,
      wrap: 1 + (n % 6),
      mantle: 1 + (n % 6),
      spool: n,
      signature: id + 1,
      carry: [0, 2, 0, 1, 0, 4, 0, 5][n],
    };
    pair.ctx.fillStyle = '#dec4a0';
    pair.ctx.fillRect(x, y, 24, 30);
    draw(pair.ctx, i > 3 ? w : base, x + 4, y + 3, directions[i % 4], 1, 'walk', 0);
    marks.push(
      marker(i > 3 ? cards[id].name : 'Original', 'player', x + 4, y + 3, 16, 24, directions[i % 4])
    );
  }
}
save('walking-stitches', pair, 4, [0, 0], marks);
const gestures = surface(24 * 7, 64),
  labels = [];
border(gestures);
for (let i = 0; i < 7; i++) {
  const w = { ...outfit(i), spool: i, signature: 9, wrap: 1 + (i % 6), mantle: 2, gesture: 14 + i };
  for (let n = 0; n < 2; n++) {
    gestures.ctx.fillStyle = '#dec4a0';
    gestures.ctx.fillRect(i * 24, n * 33, 23, 31);
    draw(gestures.ctx, n ? w : outfit(i), i * 24 + 4, n * 33 + 4, 'down', 0, 'emote', 2);
    labels.push(marker(n ? 'Work gesture' : 'Wave', 'player', i * 24 + 4, n * 33 + 4, 16, 24));
  }
}
save('greetings', gestures, 4, [0, 0], labels);
for (const id of [7, 14, 21]) {
  const before = surface(80, 64),
    after = surface(loomW, loomH);
  const kit = {
    ...outfit(0),
    signature: id + 1,
    spool: id === 7 ? 5 : id === 14 ? 3 : 1,
    wrap: 1,
    mantle: 1,
  };
  const sample = cards[id].rows;
  atelier(before.ctx, outfit(0));
  studio(
    after.ctx,
    kit,
    kit,
    sample.map((row, i) => (i === 1 ? row.slice(1) + row[0] : row)),
    1,
    2,
    draw
  );
  const pair = surface(loomW + 83, loomH);
  border(pair);
  pair.ctx.drawImage(before.png, 0, 32);
  pair.ctx.drawImage(after.png, 83, 0);
  save(
    'workshop-' + id,
    pair,
    4,
    [0, 0],
    [
      ...fittings.map(([l, k, x, y, w, h]) => marker(l, k, x, y + 32, w, h)),
      ...anchors.map(([l, k, x, y, w, h]) => marker(l, k, x + 83, y, w, h)),
    ]
  );
}
finish();
