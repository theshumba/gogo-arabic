// The same authored answers used for grading, including multi-part exercises.
export function practiceAnswer(item) {
  if (!item) return '';
  if (item.blanks) return item.blanks.map((blank) => blank.answer).join(', ');
  if (item.type === 'classify') return item.items.map((entry) => `${entry.text}: ${entry.category}`).join('; ');
  if (item.pairs) return item.pairs.map((pair) => pair.join(': ')).join('; ');
  if (item.correctAnswers) return item.correctAnswers.join(', ');
  if (typeof item.correct === 'number') return item.options?.[item.correct] || '';
  return String(item.answer ?? item.error ?? '');
}
