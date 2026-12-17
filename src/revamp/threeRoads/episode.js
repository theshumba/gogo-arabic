// Three short document leaves, four conversations, then one sentence by hand.
// Dialogue is captioned. Count only the shared script, never both choices.
import { episodes } from './sites.js';
export function episode(id, intro, terms, source) {
  const site = episodes.find((s) => s.id === id);
  const words = terms
    .trim()
    .split('\n')
    .map((line) => line.split('|'));
  const parts = source.map((raw) => {
    const lines = raw.trim().split('\n');
    const [name, object] = lines[0].split('|');
    const document = lines.slice(1, 4).map((r) => r.split('|'));
    const talk = [4, 7, 10, 13].map((at) => {
      const [who, ar, en] = lines[at].split('|');
      const options = lines.slice(at + 1, at + 3).map((s) => {
        const [text, say, effect] = s.slice(1).split('|');
        return { good: s.startsWith('+'), text, say, effect };
      });
      return { who, ar, en, options };
    });
    const line = lines[16].slice(1).split('|');
    return { name, object, document, talk, line };
  });
  return { ...site, intro, words, parts };
}
