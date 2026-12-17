import { SOUP, soupLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { bowl } from './bowl.js';
import { hatch } from './hatch.js';
import { wheel } from './wheel.js';
import { beds } from './beds.js';
import { supper } from './supper.js';
import { beads } from './beads.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { rows } from './rows.js';
const accounts = orderedRows(rows),
  inference = orderedRows(answers);
export const plates = [
  ['طَبَقٌ وَاحِدٌ', 'One dish'],
  ['طَبَقَانِ', 'Two dishes'],
  ['ثَلَاثَةُ أَطْبَاقٍ', 'Three dishes'],
  ['أَرْبَعَةُ أَطْبَاقٍ', 'Four dishes'],
  ['خَمْسَةُ أَطْبَاقٍ', 'Five dishes'],
  ['سِتَّةُ أَطْبَاقٍ', 'Six dishes'],
  ['سَبْعَةُ أَطْبَاقٍ', 'Seven dishes'],
  ['ثَمَانِيَةُ أَطْبَاقٍ', 'Eight dishes'],
  ['تِسْعَةُ أَطْبَاقٍ', 'Nine dishes'],
  ['عَشَرَةُ أَطْبَاقٍ', 'Ten dishes'],
].map(line);
function quantities(goal, key) {
  const answer = plates[goal - 1];
  const close = plates.slice(Math.max(goal - 4, 0), goal + 3).filter((c) => c !== answer);
  const choices = mix([answer, ...mix(close, key + 'near').slice(0, 3)], key + 'sort');
  return { answer, choices };
}
export const soup = tellNights({
  id: SOUP,
  teller: 'Harun',
  world: 'SOUP',
  parts: [bowl, hatch, wheel, beds, supper, beads],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = accounts[i];
    // A negative entry means some dishes were taken from a larger tray.
    // Positive entries are two separate batches served together.
    const left = +row[0] < 0,
      a = Math.abs(+row[0]),
      b = +row[1],
      total = left ? a - b : a + b;
    const formula = a + (left ? ' − ' : ' + ') + b + ' = ' + total;
    const amounts = [
      { ar: row[2], en: plates[a - 1].en },
      { ar: row[3], en: plates[b - 1].en },
    ];
    const need = left
      ? line(['كَمْ طَبَقًا بَقِيَ؟', 'How many dishes were left?'])
      : line(['كَمْ طَبَقًا فِي الْمَجْمُوعِ؟', 'How many dishes altogether?']);
    const connect = {
      ...quantities(total, night + ':pot'),
      hint: left
        ? 'The second group came out of the first. Take it away.'
        : 'These are two separate groups. Put them together.',
    };
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const first = {
      ...reply(
        [
          'أَيُّ عِبَارَةٍ قَرَأْتَ فِي الْبِدَايَةِ؟',
          'Which phrase appeared at the start?',
          ...row.slice(4, 8),
          'Check the wording of the first page.',
        ],
        2,
        'The opening lines'
      ),
      evidence: [evidence[0]],
    };
    const which = mix([0, 1], night + ':which')[0];
    const amount = quantities(which ? b : a, night + ':amount');
    const second = {
      ar: 'مَا الْعَدَدُ فِي عِبَارَةِ «' + row[which + 2] + '»؟',
      en: 'What number does the ' + (which ? 'second' : 'first') + ' quantity express?',
      page: 1,
      task: 'Read a quantity',
      choices: amount.choices,
      answer: amount.answer.ar,
      hint: 'Read that phrase on its own. The endings may change with the sentence.',
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Follow the account'),
      traceLabel: 'Read the night again',
      evidence,
    };
    return {
      left,
      a,
      b,
      total,
      formula,
      amounts,
      need,
      connect,
      voice: line(row.slice(8)),
      gift: line(row.slice(10)),
      tasks: [first, second, conclusion],
    };
  },
});
export function nextBowl(file) {
  const cursor = file.bowls ?? 0;
  if (cursor >= soupLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = soup.slice(start, start + 4);
  const book = mix(group, SOUP + ':table:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.gift),
    book.id + ':gift'
  );
  return {
    cursor,
    book,
    answer: book.gift,
    words: book.voice,
    choices,
    hint: 'Read the guest’s memory. Look for the object or the small kindness at the heart of that night.',
  };
}
export function serveGuest(log, cursor, value) {
  const file = log.series?.[SOUP],
    job = file && nextBowl(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [SOUP]: { ...file, bowls: cursor + 1 } },
  };
}
