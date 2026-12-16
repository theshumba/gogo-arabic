import { mix, canonical } from '../study/text.js';

// Pick a different run of three printed pages on each visit. Preserve the order
// of the story even for a narrator remembering events out of sequence.
export function loosePages(t, chapter, run = 0) {
  const h = t.chapters[chapter];
  const n = Math.min(3, h.lines.length);
  const seed = t.id + '-' + chapter + '-loose';
  const starts = mix(
    Array.from({ length: h.lines.length - n + 1 }, (_, i) => i),
    seed
  );
  const start = starts[run % starts.length];
  const deck = mix(
    Array.from({ length: n }, (_, i) => start + i),
    seed + '-' + run
  );
  if (n > 1 && deck.every((v, i) => v === start + i)) deck.push(deck.shift());
  return {
    deck,
    order: Array.from({ length: n }, (_, i) => start + i),
    first: h.lines[start - 1] ?? null,
    last: h.lines[start + n] ?? null,
    runs: starts.length,
    tail: start + n,
    start,
  };
}

// The two surrounding pages provide context. Card headings grow to distinguish
// similar starts rather than hinting at the answer with a page number.
export function excerpt(line, edge = 'start', size = 9) {
  if (line.words.length <= size + 1) return line.ar;
  if (edge === 'end') return '… ' + line.words.slice(-size).join(' ');
  return line.words.slice(0, size).join(' ') + ' …';
}
export function cardLabel(lines, order, page) {
  const target = lines[page];
  for (let n = 9; n < target.words.length; n++) {
    const cue = excerpt(target, 'start', n);
    if (
      order.every(
        (i) =>
          i === page || canonical(excerpt(lines[i], 'start', n), false) !== canonical(cue, false)
      )
    )
      return cue;
  }
  return target.ar;
}
