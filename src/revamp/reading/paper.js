import { vowels } from './cases/vowels.js';
import { mix } from '../study/text.js';
// Original written adaptations, pending language review. No line here licenses
// a recording. An instruction after the bar always belongs to the whole line.
export const bilingual = (s) => {
  const [ar, en] = s.split('|');
  if (!ar || !en) throw Error('A line is incomplete.');
  return { ar, en };
};
export const note = (name, line) => ({ name, ...bilingual(line) });
export function letter(twist, title, to, lines, ask, replies, report, result, forms = []) {
  return {
    twist,
    title,
    to,
    lines,
    ask,
    replies: replies.map(bilingual),
    report: bilingual(report),
    result,
    forms,
  };
}
export const twists = {
  A: 'Compare two accounts',
  B: 'Read an older paper',
  C: 'Leave word for someone',
  D: 'Help without blame',
  E: 'Check the measure',
  F: 'Trace the source',
  G: 'Give the urgent news first',
  H: 'Explain both sides',
  I: 'Ask why',
  J: 'Pass on a change of plan',
  L: 'Read a letter',
  W: 'Write a reply',
  T: 'Take someone’s place',
};
export function file(
  id,
  world,
  title,
  subject,
  scene,
  brief,
  letters,
  decision,
  options,
  extra = {}
) {
  // Balance the locations across the file without moving them under the
  // player on a second attempt or on Continue.
  const cycle = mix([0, 1, 2], id);
  const positions = mix(
    letters.map((_, i) => cycle[i % 3]),
    id + ' positions'
  );
  const pages = letters.map((l, i) => ({ ...l, position: positions[i] }));
  return { id, world, title, subject, scene, brief, letters: pages, decision, options, ...extra };
}

// A shorter manuscript format for the larger case collection. The author
// provides every account, option, report and result. Keeping the witnesses
// together makes the disputed facts visible during editorial review.
export function investigation(
  {
    id,
    source,
    title,
    world = 'oasis',
    subject,
    scene,
    brief,
    person,
    place,
    object,
    decision,
    options,
    extra,
    need,
  },
  manuscript
) {
  const sheets = manuscript
    .trim()
    .split(/\n\s*\n/u)
    .map((part, i) => {
      const [head, ...rows] = part.split('\n').map((s) => s.trim());
      const [twist, name, to] = head.split('|');
      const end = rows.pop(),
        report = rows.pop(),
        replies = rows.splice(-3),
        ask = rows.pop();
      if (
        !twists[twist] ||
        !name ||
        !to ||
        !end ||
        !ask ||
        !report ||
        rows.length < 2 ||
        replies.length !== 3
      )
        throw Error(source + ' sheet ' + (i + 1));
      const [message, meaning, ...alternates] = report.split('|');
      if (!meaning || alternates.some((form) => !form.trim()))
        throw Error(source + ' report ' + (i + 1));
      const entry = letter(
        twist,
        name,
        to,
        rows.map((row) => {
          const at = row.indexOf('|');
          if (at < 1) throw Error(source + ' source');
          return note(row.slice(0, at), row.slice(at + 1));
        }),
        ask,
        replies,
        message + '|' + meaning,
        end,
        alternates
      );
      const distinction = vowels[source]?.[i];
      return distinction ? { ...entry, distinction } : entry;
    });
  if (sheets.length !== 8) throw Error(source + ' needs its eighth document');
  return file(id, world, title, subject, scene, brief, sheets, decision, options, {
    person,
    place,
    object,
    find: 7,
    source,
    extra,
    need,
  });
}
