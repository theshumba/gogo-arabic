import { palaceNotes } from './cases/palaceNotes.js';
import { coastNotes } from './cases/coastNotes.js';
import { mix } from '../study/text.js';
import { bilingual } from './paper.js';
import { index, area, unlocked } from './catalogue.js';

function collect(text) {
  const entries = new Map();
  for (const piece of text.trim().split(/\n\s*\n/)) {
    const [h, a, b, c] = piece.split('\n');
    const [to, from, person, ask] = h.split('|');
    const earlier = index.get(from),
      later = index.get(to);
    if (!ask || !later || !earlier || earlier.world === later.world || entries.has(to))
      throw Error('Missing earlier case for ' + to);
    const choices = [a, b].map((row) => {
      const [ar, en, answer, translation, clue] = row.split('|');
      if (!clue || !ar || !en || !answer || !translation) throw Error('Incomplete reply for ' + to);
      return { line: { ar, en }, reply: { ar: answer, en: translation }, clue };
    });
    const replies = [...choices.map((q) => q.reply), bilingual(c)];
    entries.set(to, { from, person, ask, earlier, choices, replies });
  }
  return entries;
}
export const correspondence = collect([coastNotes, palaceNotes].join('\n\n'));
export function noteFor(to, log, facts) {
  const item = correspondence.get(to);
  if (!item || !unlocked(index.get(to), facts) || !unlocked(item.earlier, facts)) return null;
  const { from, person, ask, earlier, choices, replies } = item;
  const answer = log?.files?.[from]?.chosen;
  if (answer !== 0 && answer !== 1) return null;
  const selected = choices[answer];
  return {
    from,
    person,
    ask,
    replies,
    answer,
    line: selected.line,
    clue: selected.clue,
    order: mix([0, 1, 2], to + '~' + from),
    where: area(earlier).en,
    earlier: earlier.title,
    memory: earlier.options[answer][2],
  };
}
