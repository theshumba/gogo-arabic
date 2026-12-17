import { canonical, hash } from '../study/text.js';

// Use literal, disjoint extracts. Keep the exact answer, plus as many of
// the writer's other marked words as can fit without touching that answer.
// The quotations may span more than one word but never join separate bits.
const needsMore = new Set(
  canonical(
    'إِلَى فِي مِنْ عَلَى عَنْ مَعَ ثُمَّ أَوْ حَتَّى قَدْ لَنْ لَا لَمْ لَكِنْ بَلْ حَيْثُ بَيْنَ بَعْدَ قَبْلَ فَوْقَ تَحْتَ أَنْ إِنَّ إِذَا هُوَ هِيَ الَّذِي الَّتِي هٰذَا هٰذِهِ عِنْدَ كَانَ كَانَتْ كُلُّ مَا دُونَ حِينَ كَمَا كَيْ إِذْ بِأَنَّ حَوْلَ أَمَامَ وَرَاءَ أَثْنَاءَ إِنِّي إِنَّنَا إِنَّهُ إِنَّهَا أَنَّنِي لَيْسَ لَيْسَتْ خَلْفَ غَيْرَ لَمَّا ذٰلِكَ تِلْكَ بَعْضُ مَتَى كَيْفَ يَوْمُ وَقْتُ اسْمُ يَمِينُ يَسَارُ جَانِبُ وَسَطُ طَرَفُ آخِرُ أَوَّلُ مَوْضِعُ رَأْسُ دَاخِلَ خَارِجَ',
    false
  ).split(' ')
);
const lengthOf = (s) => s.replaceAll(' ', '').length;
const joiner = /^(?:وَ|فَ)/u;
const article = /^ال/u;
const openEnded = (s) => needsMore.has(s) || (/^[وف]/u.test(s) && needsMore.has(s.slice(1)));

function candidates(ar, [answer, left, right], fixed) {
  if (fixed) {
    const rank = [left, right].filter((s) => ar.indexOf(s) < ar.indexOf(answer)).length;
    return [{ rank, score: 0, labels: [answer, left, right] }];
  }
  const spans = [...ar.matchAll(/[\p{L}\p{M}]+/gu)];
  const width = answer.split(' ').length;
  const slates = new Array(3);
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
    if (ar.indexOf(text) !== a) continue;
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
      !article.test(words[i + width - 1]) &&
      article.test(words[i + width] || '') &&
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
  const marked = [left, right].every((s) => s.split(' ').length === width);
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
      const same = marked && p.text === left && q.text === right;
      const score = same ? 38 : p.score + q.score + anchors * 5 - Math.abs(rank - preferred) * 4;
      if (!slates[rank] || score > slates[rank].score)
        slates[rank] = { rank, score, labels: [answer, p.text, q.text] };
    }
  }
  const results = slates.filter(Boolean);
  if (results.length) return results;
  const rank = [left, right].filter((x) => ar.indexOf(x) < start).length;
  return [{ rank, score: 0, labels: [answer, left, right] }];
}
// Pick a set for each sitting, preserving as many of the original pairs
// as possible. Choosing the earliest quotation should be no easier than
// choosing the middle one or the latest one. Fifteen pages give at most
// 136 ways to divide a sitting between those three positions.
export function readingChoices(pages) {
  let paths = [{ tally: [0, 0, 0], score: 0, rows: [] }];
  for (const page of pages) {
    const next = new Map();
    const options = candidates(page.ar, page.labels, page.fixed);
    for (const path of paths) {
      for (const { rank, labels, score } of options) {
        const tally = path.tally.slice();
        tally[rank]++;
        const key = tally.join();
        const value = path.score + score;
        if (!next.has(key) || value > next.get(key).score)
          next.set(key, { tally, score: value, rows: [...path.rows, labels] });
      }
    }
    paths = [...next.values()];
  }
  const target = pages.length / 3;
  const merit = (p) =>
    p.score -
    p.tally.reduce(
      (cost, n) => cost + Math.max(0, Math.abs(n - target) - 1) * 100 + Math.abs(n - target) * 5,
      0
    );
  return paths.reduce((best, row) => (merit(row) > merit(best) ? row : best)).rows;
}
export function excerpts(ar, labels) {
  return readingChoices([{ ar, labels }])[0];
}
