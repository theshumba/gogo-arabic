import { longLimits, isHearing, turns } from './progress.js';
import { mix } from '../study/text.js';
import { readingChoices } from './excerpts.js';

// A part has three sources. In each source the square brackets enclose
// the extract that answers a question. Curly brackets are other things
// the speaker actually said. Nothing false is put in a speaker's mouth.
export function bindMatter(id, text) {
  const court = isHearing(id),
    width = court ? 9 : 8;
  const parts = [];
  const requireRow = (flag, i) => {
    if (!flag) throw Error(id + ' · check source line ' + (i + 1));
  };
  let part, src;
  const lines = text.trim().split(/\r?\n/);
  for (const [i, raw] of lines.entries()) {
    const line = raw.trim();
    if (!line) continue;
    const [a, b, c, ...extra] = line
      .slice(1)
      .split('|')
      .map((s) => s.trim());
    requireRow(a && b && !extra.length, i);
    switch (line[0]) {
      case '@':
        part = { name: a, lead: b, sources: [], ways: [] };
        parts.push(part);
        src = null;
        break;
      case '>':
        requireRow(c, i);
        src = { name: a, nod: b, echo: c, pages: [], ink: [] };
        part.sources.push(src);
        break;
      case '-': {
        const fixed = a.startsWith('!');
        const answer = b.match(/\[([^\]]+)\]/gu) || [],
          alternatives = b.match(/\{([^}]+)\}/gu) || [];
        const labels = [...answer, ...alternatives].map((s) => s.slice(1, -1));
        requireRow(
          c && answer.length === 1 && alternatives.length === 2 && new Set(labels).size === 3,
          i
        );
        if (fixed)
          requireRow(a.length > 1 && new Set(labels.map((s) => s.split(' ').length)).size === 1, i);
        const ar = b.replace(/[[\]{}]/gu, '');
        src.pages.push({
          kind: 'page',
          prompt: fixed ? a.slice(1) : a,
          fixed,
          ar,
          en: c,
          answer: 0,
          labels,
        });
        break;
      }
      case '+':
        requireRow(c, i);
        src.ink.push({
          kind: 'ink',
          prompt: a,
          ar: b,
          extras: [c],
          n: src.ink.length + 1,
          length: width - 5,
        });
        break;
      case '*':
        requireRow(c, i);
        part.ways.push({ ar: a, en: b, after: c });
        break;
      default:
        requireRow(false, i);
    }
  }
  requireRow(parts.length * turns(id) === longLimits[id], 0);
  for (const p of parts) {
    requireRow(p.sources.length === 3 && p.ways.length === 2, 0);
    for (const s of p.sources) requireRow(s.pages.length === 5 && s.ink.length === width - 5, 0);
    const pages = p.sources.flatMap((s) => s.pages);
    const sets = readingChoices(pages);
    const seed = id + '.' + parts.indexOf(p);
    // Independent of where each answer appears in the paragraph. Each
    // learner sees the same order again after leaving the desk or reloading.
    const places = mix(
      mix([4, 5, 6], seed).flatMap((n, k) => Array(n).fill(k)),
      seed + '.places'
    );
    pages.forEach((page, i) => {
      const labels = sets[i];
      const options = mix(labels.slice(1), seed + '.options.' + i);
      options.splice(places[i], 0, labels[0]);
      page.labels = labels;
      page.options = options;
    });
  }
  return { id, court, parts, width, goal: longLimits[id] };
}
export function currentTurn(book, at, choices = '') {
  const { id, parts, width } = book;
  const span = turns(id),
    n = Math.floor(at / span),
    k = at % span;
  const part = parts[n];
  if (!part) return null;
  const start = at - k;
  const carry = n > 0 ? parts[n - 1].ways[Number(choices[n - 1])] : null;
  const slot = Math.floor(k / width);
  if (slot === 3) return { start, part, n, slot, carry, t: { kind: 'choose' } };
  const src = part.sources[slot];
  const i = k % width;
  const t = i < 5 ? src.pages[i] : src.ink[i - 5];
  const options = i < 5 ? t.options : [];
  return { start, part, n, slot, carry, src, t, i, options };
}
