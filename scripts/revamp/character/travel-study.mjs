// Compare the same view with the old base sprite and the chosen workwear.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { readFileSync } from 'node:fs';
import { drawRoom, size } from '../../../src/revamp/inquiry/scene.js';
import { surface, save, finish, marker } from './native.mjs';
import { familyFit } from '../../../src/revamp/character/finishes.js';
import { drawPerson } from '../../../src/revamp/character/traveller.js';
import { outfit, aids } from '../../../src/revamp/character/tailor.js';
const cast = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
const settings = [
  ['court', 12, 0, 0],
  ['grove', 0, 3, aids.indexOf('Wheelchair')],
  ['school', 8, 2, 3],
];
for (const [kind, family, base, support] of settings) {
  const fit = { ...familyFit(outfit(base), family), support };
  for (const dressed of [false, true]) {
    const frame = surface(...size),
      { ctx } = frame,
      marks = [];
    const actor = (a, dir, x, y) => {
      drawPerson(ctx, cast, a, x, y, dir);
    };
    const plot = (x, y, w, h, c) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
    };
    const mark = ({ label, x, y, width, height }) =>
      marks.push(marker(label, kind, x, y, width, height));
    drawRoom(plot, kind, 3, actor, mark, dressed ? { fit } : [0, 106, 212, 140, 214, 213][base]);
    save(kind + (dressed ? '-now' : '-before'), frame, 4, [0, 0], marks);
  }
}
finish();
