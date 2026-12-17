import { surface, save, finish, marker } from '../../character/native.mjs';
import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { animate, size } from '../../../../src/revamp/expedition/baskets/wireArt.js';
import { outfit } from '../../../../src/revamp/character/tailor.js';
import { familyFit } from '../../../../src/revamp/character/finishes.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
const [w, h] = size;
const plate = surface(w * 3, h * 4);
for (let c = 0; c < 12; c++) {
  const drawing = surface(w, h),
    things = [];
  const take = ({ label, x, y, width, height }) =>
    things.push(marker(label, 'basket line', x, y, width, height));
  const grid = Array.from({ length: 6 }, (_, j) =>
    [0, 1, 2].map((i) => ({
      mark: j % 2 === 1 ? String(i) : ['wind', 'spring', null][(i + j + c) % 3],
    }))
  );
  const k = [2, 4, 3, 1, 0, 5][c % 6],
    steps = [1, 0, 0, 1, 1, 2].slice(0, k);
  animate(
    drawing.ctx,
    null,
    {
      grid,
      c,
      focus: steps.at(-1) ?? 1,
      season: c % 4,
      seed: c * 97,
      steps,
      forecast: c === 3 ? 'Blizzard' : 'Clear',
      wind: 0,
    },
    cast,
    { fit: familyFit(outfit(c % 6), c * 2) },
    1,
    take
  );
  save(String(c + 1).padStart(2, '0'), drawing, 4, [0, 0], things);
  plate.ctx.drawImage(drawing.png, (c % 3) * w, Math.floor(c / 3) * h);
}
save('all', plate, 2, [0, 0], []);
finish();
