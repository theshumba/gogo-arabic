import { surface, save, finish, marker, border } from './native.mjs';
import { directions, draw, outfit } from '../../../src/revamp/character/tailor.js';
import { cards } from '../../../src/revamp/character/thread/patterns.js';
import { makers } from '../../../src/revamp/character/thread/makers.js';
import { suit } from '../../../src/revamp/character/thread/loom.js';
for (let row = 0; row < 3; row++) {
  const frame = surface(8 * 26, 8 * 31),
    marks = [];
  border(frame);
  for (let i = 0; i < 8; i++) {
    const id = i + 8 * row,
      fit = {
        ...outfit(i),
        ...suit(id),
        wrap: 1 + (id % 6),
        mantle: 1 + Math.floor(id / 4),
        carry: makers[id].carry,
        gesture: 20,
        idle: 11,
      };
    const dressed = { ...fit, support: id % 12, pack: id % 6, tools: [1, 3, 5, 7, 9, 1, 2] };
    for (let k = 0; k < 8; k++) {
      const dir = directions[k % 4],
        x = k * 26,
        y = i * 31;
      frame.ctx.fillStyle = '#dec4a0';
      frame.ctx.fillRect(x, y, 25, 30);
      draw(frame.ctx, k < 4 ? fit : dressed, x + 5, y + 3, dir, k < 4 ? 1 : 3, 'walk', 1);
      marks.push(marker(cards[id].name, 'player', x + 5, y + 3, 16, 24, dir));
    }
  }
  save('gear-' + row, frame, 4, [0, 0], marks);
}
finish();
