import { canonical, mix } from '../study/text.js';

// Permit omitted short vowels, never a contradictory written mark. Hamza is
// part of the letter and is kept. NFC unifies the two orders of shadda.
const letters = (text) =>
  Array.from(
    canonical(text)
      .normalize('NFC')
      .matchAll(/([^\u064b-\u0652\u0670])([\u064b-\u0652\u0670]*)/gu),
    (m) => [m[1], m[2]]
  );
export function match(answer, expected) {
  const a = canonical(answer),
    b = canonical(expected);
  if (!a) return 'empty';
  if (a === b) return 'exact';
  if (canonical(answer, false) !== canonical(expected, false)) return 'words';
  const model = letters(b),
    written = letters(a);
  if (written.length !== model.length) return 'marks';
  for (let i = 0; i < model.length; i++) {
    const [ch, marks] = written[i];
    if (
      ch !== model[i][0] ||
      new Set(marks).size !== marks.length ||
      Array.from(marks).some((m) => !model[i][1].includes(m))
    )
      return 'marks';
  }
  return 'letters';
}
export function resultFor(l, answer) {
  const models = [l.report.ar, ...(l.forms || [])];
  const entries = models.map((text) => match(answer, text));
  const result = ['exact', 'letters', 'empty', 'marks', 'words'].find((r) => entries.includes(r));
  if (l.distinction && result === 'letters') {
    const { word, at = -1 } = l.distinction;
    const pos = canonical(models[entries.indexOf(result)]).split(' ').indexOf(canonical(word));
    const expected = letters(word).at(at)?.[1];
    const actual = letters(canonical(answer).split(' ')[pos] || '').at(at)?.[1];
    if (!expected || !actual || ![...expected].every((mark) => actual.includes(mark)))
      return 'distinction';
  }
  return result;
}
export const accepts = (result) => ['exact', 'letters'].includes(result);
export function trayFor(l) {
  const target = canonical(l.report.ar).split(' ');
  const used = new Set(target.map((t) => canonical(t, false)));
  const rest = l.distinction
    ? l.replies.slice(1).map((r) =>
        canonical(r.ar)
          .split(' ')
          .find((w) => canonical(w, false) === canonical(l.distinction.word, false))
      )
    : [];
  for (const candidate of l.replies.slice(1).concat(l.lines)) {
    if (rest.length >= 2) break;
    const words = canonical(candidate.ar).split(' ');
    for (const word of words) {
      const key = canonical(word, false);
      if (used.has(key) || key.length < 3) continue;
      rest.push(word);
      used.add(key);
      break;
    }
    if (rest.length > 1) break;
  }
  const tray = mix(target.concat(rest), l.ask + l.report.ar);
  if (tray.slice(0, target.length).join(' ') === target.join(' ')) tray.unshift(tray.pop());
  return tray;
}
export function orderForLetter(l) {
  const order = mix([1, 2], l.title + '|' + l.replies[0].ar);
  order.splice(l.position, 0, 0);
  return order;
}
