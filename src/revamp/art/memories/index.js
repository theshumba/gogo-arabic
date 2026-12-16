import palace4 from './palace4.js';
import palace3 from './palace3.js';
import palace2 from './palace2.js';
import palace1 from './palace1.js';
import coast4 from './coast4.js';
import coast3 from './coast3.js';
import coast2 from './coast2.js';
import coast1 from './coast1.js';
import mountain4 from './mountain4.js';
import mountain3 from './mountain3.js';
import mountain2 from './mountain2.js';
import mountain1 from './mountain1.js';
import camp4 from './camp4.js';
import camp3 from './camp3.js';
import camp2 from './camp2.js';
import camp1 from './camp1.js';
import farm4 from './farm4.js';
import farm3 from './farm3.js';
import farm2 from './farm2.js';
import farm1 from './farm1.js';
import market4 from './market4.js';
import market3 from './market3.js';
import market2 from './market2.js';
import { workbench } from '../craft/pixel.js';
import { books, unlocked } from '../../reading/bindings.js';
import { loadLog } from '../../reading/storage.js';
import { shopMarks } from './market.js';

export const alterations = {
  ...shopMarks,
  ...market2,
  ...market3,
  ...market4,
  ...farm1,
  ...farm2,
  ...farm3,
  ...farm4,
  ...camp1,
  ...camp2,
  ...camp3,
  ...camp4,
  ...mountain1,
  ...mountain2,
  ...mountain3,
  ...mountain4,
  ...coast1,
  ...coast2,
  ...coast3,
  ...coast4,
  ...palace1,
  ...palace2,
  ...palace3,
  ...palace4,
};
// Preview an entire new group from the same drawing routine without making
// any change to what a player sees on entry.
export function makePainter(alterations) {
  const sites = new Map();
  for (const book of books) {
    if (!Object.hasOwn(alterations, book.id)) continue;
    if (!sites.has(book.place)) sites.set(book.place, []);
    sites.get(book.place).push(book);
  }

  // Both outcomes occupy stable texture slots on every visit. Nothing here
  // contributes a walking square, an extra interaction or a new save field.
  const art = new Map();
  function dressedWithMemories(place) {
    const stories = sites.get(place.id);
    if (!stories) return place;
    if (!art.has(place.id)) {
      const w = workbench(place, stories[0].world);
      for (const b of stories)
        for (const [i, [name, anchor, x, y, width, height, draw, adjust = 2, light]] of alterations[
          b.id
        ].entries()) {
          // Repeated props such as camels may need one particular location.
          const o = place.objects.find((a) =>
            typeof anchor === 'string'
              ? a.name === anchor
              : a.name === anchor.name && a.x === anchor.x && a.y === anchor.y
          );
          if (!o) throw Error('The site for ' + b.id + ' has moved');
          w.layer(name, o.x + x, o.y + y, width, height, o.depth + adjust, draw, o);
          w.extras.at(-1).caseId = b.id;
          w.extras.at(-1).chosen = i;
          if (light) w.extras.at(-1).lightAt = light;
        }
      art.set(place.id, w.extras);
    }
    return { ...place, objects: place.objects.concat(art.get(place.id).map((o) => ({ ...o }))) };
  }
  return { sites, dressedWithMemories };
}
const { sites, dressedWithMemories } = makePainter(alterations);
export { dressedWithMemories };

export function updateMemories(place, facts, activeIn, storage) {
  const items = sites.get(place?.id);
  if (!items) return;
  const { files } = loadLog(storage);
  for (const b of items) {
    const chosen = unlocked(b, facts) ? files[b.id]?.chosen : null;
    for (const o of place.objects)
      if (o.caseId === b.id) o.image?.setVisible(o.chosen === chosen && activeIn(o, facts));
  }
}
