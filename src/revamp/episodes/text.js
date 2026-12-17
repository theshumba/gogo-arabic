// Handwritten scripts for captions, reading slips, questions and replies.
// Only lines beginning with + commit an answer. ! is a safe wrong turn.
// ^3:1 replaces the previous caption and its choices when the second
// answer to turn three (zero-based) was kept. Reloads and rereadings
// therefore need no separate switch or saved version of the dialogue.
// The speaker's answer to a wrong turn never counts as required reading.
import { site } from './locations.js';
export function district(id, source) {
  const story = { ...site[id], turns: [], words: [] };
  let t;
  for (const row of source.trim().split(/\n/u)) {
    const trimmed = row.trim();
    if (!trimmed) continue;
    const token = trimmed[0],
      fields = trimmed
        .slice(1)
        .split('|')
        .map((s) => s.trim());
    if (!fields.every(Boolean)) throw Error(id + ' empty field ' + row);
    const [a, b, c] = fields;
    if (token === '~') story.words.push(fields);
    else if (token === '^') {
      const main = story.turns.at(-1),
        [from, which] = a.split(':');
      if (
        !/^\d+:\d$/u.test(a) ||
        !(Number(from) < story.turns.length - 1) ||
        !story.turns[Number(from)]?.answers[Number(which)]?.ok ||
        !main ||
        !fields[3]
      )
        throw Error(id + ' missing branch ' + row);
      t = {
        kind: main.kind,
        speaker: b,
        text: [c, fields[3]],
        answers: [],
        from: Number(from),
        which,
      };
      (main.variations ??= []).push(t);
    } else if (token === '@' || token === '#') {
      t = { kind: token === '@' ? 'talk' : 'paper', speaker: a, text: [b, c], answers: [] };
      story.turns.push(t);
    } else if (token === '+' || token === '!') {
      if (!t || t.kind !== 'talk') throw Error(id + ' orphan reply');
      t.answers.push({ ok: token === '+', text: [a, b], effect: c });
    } else if (token === '=') {
      t = { kind: 'line', speaker: a, text: [b, c], answers: [] };
      story.turns.push(t);
    } else if (token === '>') story.coda = [a, b];
    else throw Error(id + ' unknown stage ' + row);
  }
  return story;
}
export function turnFor(story, n, route) {
  const base = story.turns[n];
  return base?.variations?.find((v) => route[v.from] === v.which) ?? base;
}
