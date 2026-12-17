import { surface, save, marker, finish } from '../../character/native.mjs';
import { worlds } from '../../../../src/revamp/expedition/routes.js';
import { brush, paint } from '../../../../src/revamp/art/craft/pixel.js';
import { offset } from '../../../../src/revamp/expedition/market/tools.js';
import { street } from '../../../../src/revamp/expedition/market/plans.js';
import { pavilion } from '../../../../src/revamp/expedition/market/landmarks.js';
import { hall } from '../../../../src/revamp/expedition/quarters/houses.js';
const all = surface(116 * 4, 100 * 3),
  old = surface(116 * 4, 100 * 3);
let tags = [],
  oldTags = [];
for (let c = 0; c < 12; c++) {
  const b = street(worlds[c * 25], c % 4, 7);
  const x = 116 * (c % 4) + 2,
    y = 100 * Math.floor(c / 4) + 2;
  for (let v of [all, old]) {
    const helper = offset(brush(v.ctx, c + 2), x, y);
    helper.r(-2, -2, 116, 100, paint.shade);
    if (v === all) {
      pavilion(helper, b, c * 4);
      tags.push(marker(b.stations[1].name, 'Seasonal room', x, y, 112, 96));
    } else {
      hall(helper, worlds[c * 25], 0, false);
      oldTags.push(marker(b.world.name, 'Quarter', x, y, 112, 96));
    }
  }
}
save('twelve', all, 3, 'The year market', tags);
save('twelve-old', old, 3, 'The village halls', oldTags);
finish();
