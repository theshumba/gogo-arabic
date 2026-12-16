import { cuts } from './cuts.js';
import { meals } from './meals.js';
import { news } from './news.js';
import { strangers } from './strangers.js';
import { guide } from './guide.js';
import { goats } from './goats.js';
export const works = [...meals, ...strangers, ...news, ...guide, ...goats];
for (const w of works)
  for (const [i, p] of w.pages.entries()) {
    const cut = cuts[w.id + '/' + (i + 1)];
    if (cut) p.cut = cut;
  }
export const catalogue = new Map(works.map((w) => [w.id, w]));
