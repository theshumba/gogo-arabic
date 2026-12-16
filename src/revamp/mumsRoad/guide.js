import { canonical } from '../study/text.js';
import { assists } from '../thread/glossary.js';
import { trail } from './trail.js';
const cache = new WeakMap();
const stem = (s) => s.replace(/[\u064b-\u0650]$/u, '');
// Prefer an exact word. Only remove a possible case ending or article
// if the internal vowels still match. Never guess from letters alone.
export function guide(story, raw) {
  const word = canonical(raw);
  let list = cache.get(story);
  if (!list) {
    const exact = new Map(),
      bare = new Map();
    story.words.forEach(([ar, say, en]) => {
      const k = canonical(ar),
        term = { ar, say, en };
      exact.set(k, term);
      if (/[\u064b-\u064d]$/u.test(k)) bare.set(stem(k), bare.has(stem(k)) ? null : term);
    });
    for (const [, ar, say, en] of trail[story.id] ?? []) {
      const k = canonical(ar);
      if (!exact.has(k)) exact.set(k, { ar, say, en });
    }
    list = { exact, bare };
    cache.set(story, list);
  }
  const found = list.exact.get(word) || list.bare.get(stem(word).replace(/^الْ?/u, ''));
  if (found) return found;
  const [card] = assists(word);
  return card ? { ar: card.ar, say: card.tr, en: card.en } : null;
}
