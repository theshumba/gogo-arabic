// The strip measures three contributions, never reading speed. A petition
// can be heard in any order. Claims must agree with what the speaker observed.
export function listen(topic, chosen) {
  const rows = chosen.map((i) => topic.slips[i]);
  if (rows.length !== 3 || !rows.every(Boolean) || new Set(chosen).size !== 3) return null;
  const uncertain = rows.find((s) => s.role === 0);
  if (uncertain) return { delivered: false, en: uncertain.hint };
  const missing = topic.questions.findIndex((_, i) => !rows.some((s) => s.role === i + 1));
  if (missing >= 0) return { delivered: false, ...topic.questions[missing] };
  const focus = rows.find((s) => s.after);
  return { delivered: true, ...(focus?.after || topic.after) };
}
export function cut(topic, selection, i) {
  if (!Number.isInteger(i) || !topic.slips[i]) return selection;
  if (selection.includes(i)) return selection.filter((n) => n !== i);
  return selection.length < 3 ? [...selection, i] : selection;
}
