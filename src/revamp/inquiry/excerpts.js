import { canonical, hash } from '../study/text.js';

// Use literal, disjoint extracts. Keep the exact answer, plus as many of
// the writer's other marked words as can fit without touching that answer.
// The quotations may span more than one word but never join separate bits.
const needsMore = new Set(
  'إلى في من على عن مع ثم أو حتى قد لن لا لم لكن بل حيث بين بعد قبل فوق تحت أن إن إذا هو هي الذي التي هذا هذه عند كان كانت كل ما دون حين كما كي إذ بأن حول أمام وراء أثناء إني إننا إنه إنها أنني ليس ليست خلف غير لما ذلك تلك بعض متى كيف يوم وقت اسم يمين يسار جانب وسط طرف آخر أول موضع رأس داخل خارج'.split(
    ' '
  )
);
const lengthOf = (s) => s.replaceAll(' ', '').length;
const joiner = /^(?:وَ|فَ)/u;
const openEnded = (s) => needsMore.has(s) || (/^[وف]/u.test(s) && needsMore.has(s.slice(1)));

export function excerpts(ar, [answer, left, right]) {
  const spans = [...ar.matchAll(/[\p{L}\p{M}]+/gu)];
  const width = answer.split(' ').length;
  if ([left, right].every((s) => s.split(' ').length === width)) return [answer, left, right];
  const start = ar.indexOf(answer);
  const end = start + answer.length;
  const key = canonical(answer, false);
  const chars = lengthOf(key);
  const words = spans.map((m) => canonical(m[0], false));
  const choices = [];
  for (let i = 0; i + width <= spans.length; i++) {
    const a = spans[i].index;
    const last = spans[i + width - 1];
    const b = last.index + last[0].length;
    if (a < end && b > start) continue;
    const text = ar.slice(a, b);
    const bare = words.slice(i, i + width).join(' ');
    if (bare === key) continue;
    const anchors = (text.includes(left) ? 1 : 0) | (text.includes(right) ? 2 : 0);
    const length = lengthOf(bare);
    let score = -Math.abs(length - chars) + (length > chars ? 1.25 : 0);
    // Prefer intact phrases. In particular, avoid ending an excerpt on
    // the word for "in", "until", "if", etc.
    if (openEnded(words[i + width - 1])) score -= 26;
    if (width > 1 && joiner.test(last[0])) score -= 11;
    if (
      width > 1 &&
      !words[i + width - 1].startsWith('ال') &&
      words[i + width]?.startsWith('ال') &&
      /[ُِ]$/u.test(last[0])
    )
      score -= 6;
    if (width > 1 && joiner.test(spans[i][0])) score += 1;
    if (i > 0 && openEnded(words[i - 1])) score -= 5;
    if (i + width < spans.length && joiner.test(spans[i + width][0])) score += 2;
    if (/[،.؟!؛]/u.test(text)) score -= 24;
    if (a === 0 || /[،.؟!؛]/u.test(ar[a - 2])) score += 1;
    if (b === ar.length || /[،.؟!؛]/u.test(ar[b])) score += 1;
    if (text === left || text === right) score += 6;
    choices.push({ a, b, text, bare, score, anchors });
  }
  // The author often marked words near the end of the paragraph. Avoid
  // turning the first few words into a second clue. Each page keeps its
  // order on reload. Prefer a pair on the same or opposite sides of the
  // answer, with extra weight for earlier context when there is room.
  const turn = hash(ar) % 16;
  const preferred = turn < 4 ? 0 : turn < 8 ? 1 : 2;
  let best = -Infinity,
    pair;
  for (let i = 0; i < choices.length; i++) {
    const p = choices[i];
    for (let j = i + 1; j < choices.length; j++) {
      const q = choices[j];
      if (q.a < p.b || p.bare === q.bare) continue;
      const anchors =
        p.anchors && q.anchors && (p.anchors | q.anchors) === 3
          ? 2
          : p.anchors || q.anchors
            ? 1
            : 0;
      const rank = q.b <= start ? 2 : p.b <= start ? 1 : 0;
      const score = p.score + q.score + anchors * 5 - Math.abs(rank - preferred) * 9;
      if (score > best) {
        pair = [p.text, q.text];
        best = score;
      }
    }
  }
  return [answer, ...(pair || [left, right])];
}
