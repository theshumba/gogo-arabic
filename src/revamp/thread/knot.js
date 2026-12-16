// Phrases are editorial drafts. Separate from the voice registry and the word syllabus.
// The first meaning is a key for the engine. It never fixes the order on the screen.
export function reading(value) {
  const [ar, answer, ...others] = value.split('|');
  return { ar, answer, others };
}
export function encounter([where, scene, line]) {
  const [place, person, alias] = where.split('/');
  const who = alias || person.slice(0, 1).toUpperCase() + person.slice(1);
  return { place, person, who, scene, reading: reading(line) };
}
export function knot(id, title, item, start, a, b, [left, returnBy], end, rule = {}) {
  return {
    id,
    title,
    item,
    start: encounter(start),
    choices: [a, b, rule.extra]
      .filter(Boolean)
      .map(([say, result, ending]) => ({ say, result, ending })),
    left,
    returnBy,
    end: encounter(end),
    ...rule,
  };
}
