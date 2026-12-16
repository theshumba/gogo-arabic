// The pocket book is private to the yard. It never promotes a word in
// the main course or counts a guided answer as independent reading.
import { placeWords } from './shifts.js';
const groups = Object.values(placeWords),
  cards = [...new Set(groups.flat())];
const set = (t, word, entry) => ({
  ...t,
  keepers: { ...t.keepers, slips: { ...t.keepers?.slips, [word]: entry } },
});
export function collect(t, word, { correct, assisted }) {
  if (!cards.includes(word)) return t;
  const old = t.keepers?.slips?.[word] ?? {
    met: t.day,
    last: -1,
    visits: 0,
    mistakes: 0,
    level: 0,
    due: t.day + 1,
  };
  const day = t.day;
  const harder = assisted || !correct;
  const independent = correct && !assisted && old.last !== day;
  const level = harder ? 0 : independent ? Math.min(3, old.level + 1) : old.level;
  return set(t, word, {
    ...old,
    visits: old.visits + Number(old.last !== day),
    mistakes: old.mistakes + Number(!correct),
    last: day,
    due: harder ? day : old.last === day ? old.due : day + [1, 1, 3, 7][level],
    level,
  });
}
export function notebook(t) {
  const rows = Object.entries(t.keepers?.slips ?? {})
    .filter(([key]) => cards.includes(key))
    .sort(
      ([a, v], [b, w]) =>
        v.due - w.due || w.mistakes - v.mistakes || cards.indexOf(a) - cards.indexOf(b)
    );
  const due = rows.filter(([, r]) => r.due <= t.day && r.reviewed !== t.day);
  const word = due[0]?.[0];
  const english = word && (due[0][1].visits + t.day) % 2 === 1;
  if (!word) return { rows, due };
  const bank = groups.find((g) => g.includes(word)).filter((k) => k !== word);
  const seed = t.day + cards.indexOf(word);
  const options = [bank[seed % bank.length], bank[(seed + 1) % bank.length]];
  options.splice((seed * 5 + due.length) % 3, 0, word);
  return { rows, due, word, english, options };
}
export function review(t, key, show = false) {
  const { word, options } = notebook(t);
  if (!word || !options.includes(key) || t.keepers?.active) return t;
  const old = t.keepers.slips[word];
  if (word !== key)
    return set(t, word, { ...old, mistakes: old.mistakes + 1, level: 0, retry: t.day });
  const aided = show || old.retry === t.day;
  const level = aided ? 0 : Math.min(3, old.level + 1);
  const due = t.day + [1, 1, 3, 7][level];
  return set(t, word, { ...old, level, due, reviewed: t.day });
}
