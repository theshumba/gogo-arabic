import { canonical, mix } from '../study/text.js';
export const words = (text) => text.split(/\s+/u);
export const plainWords = (text) => canonical(text).split(' ');
export function comparison(text, model) {
  const list = plainWords(text);
  const goal = plainWords(model);
  for (let i = 0; i < goal.length; i++) {
    const letters = Array.from(list[i] || '');
    // Every supplied mark stays attached to its own letter. Allow a partial
    // set of marks without accepting a different pronoun supplied explicitly.
    const clusters = (str) => str.match(/\p{Letter}\p{Mark}*/gu) || [];
    const a = clusters(list[i] || ''),
      b = clusters(goal[i]);
    if (
      !letters.length ||
      a.join('') !== list[i] ||
      a.length !== b.length ||
      !a.every((w, j) => {
        const marks = Array.from(w.slice(1));
        return (
          w[0] === b[j][0] &&
          marks.length === new Set(marks).size &&
          marks.every((m) => b[j].includes(m))
        );
      })
    )
      return i;
  }
  return list.length === goal.length ? -1 : goal.length;
}
export function tiles(model) {
  const list = plainWords(model);
  const mixed = mix(
    list.map((word, i) => ({ word, i })),
    model
  );
  if (mixed.every((row, k) => row.word === list[k])) mixed.push(mixed.shift());
  return mixed;
}
export function script(story, which) {
  return story.body[2 * which + 1][5];
}
export function reply(story, at, choice) {
  return choice === 2 ? null : story.body[at][3 + choice] || null;
}
export function route(story) {
  return mix(
    story.board.map((question, k) => k),
    story.id + '-show'
  );
}
