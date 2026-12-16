import { cuts } from './cuts.js';
import { journals } from './journals.js';
import { meals } from './meals.js';
import { news } from './news.js';
import { strangers } from './strangers.js';
import { visits } from './visits.js';
import { answers } from './answers.js';
import { commissions } from './commissions.js';
import { guide } from './guide.js';
import { plays } from './plays.js';
import { goats } from './goats.js';
export const works = [
  ...meals,
  ...journals,
  ...strangers,
  ...visits,
  ...news,
  ...guide,
  ...commissions,
  ...goats,
  ...plays,
];
for (const w of works)
  for (const [i, p] of w.pages.entries()) {
    const cut = cuts[w.id + '/' + (i + 1)];
    if (cut) p.cut = cut;
    if (answers[w.id]) p.answers = answers[w.id];
  }
export const catalogue = new Map(works.map((w) => [w.id, w]));
