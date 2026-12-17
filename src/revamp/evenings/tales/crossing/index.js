import { CROSSING, crossingLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { pocket } from './pocket.js';
import { ferry } from './ferry.js';
import { salt } from './salt.js';
import { steps } from './steps.js';
import { hull } from './hull.js';
import { sail } from './sail.js';
import { words } from './words.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { book } from './book.js';
const prompts = orderedRows(words),
  inferences = orderedRows(answers);
export const guests = orderedRows(book).map((r, i) => ({
  name: line(r),
  object: line(r.slice(2)),
  clue: line(r.slice(4)),
  woman: [1, 3, 6, 8, 10, 11, 13, 15, 17, 19, 21, 23, 24].includes(i + 1),
}));
export const crossing = tellNights({
  id: CROSSING,
  teller: 'Murad',
  world: 'CROSSING',
  parts: [pocket, ferry, salt, steps, hull, sail],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const guest = guests[i],
      row = prompts[i];
    // Two actions in the masculine and feminine singular. A learner must
    // choose both the verb and the form of address to advance.
    const [answer, other, foil, opposite] = [0, 2, 4, 6].map((j) => line(row.slice(j)));
    const man = guest.woman ? other : answer,
      woman = guest.woman ? answer : other;
    const hint = guest.woman
      ? 'Use the form for one woman. Look for the long ī at the end of the verb.'
      : 'Use the form for one man. Leave off the final long ī.';
    const connect = {
      answer,
      choices: mix([answer, other, foil, opposite], night + ':guest'),
      hint,
    };
    const first = {
      page: 1,
      task: 'Change the listener',
      ar:
        '«' +
        answer.ar +
        '» ' +
        (guest.woman
          ? 'كَيْفَ تَطْلُبُ ذَلِكَ مِنْ رَجُلٍ؟'
          : 'كَيْفَ تَطْلُبُ ذَلِكَ مِنِ اِمْرَأَةٍ؟'),
      en:
        (guest.woman
          ? 'How would you ask a man to do the same?'
          : 'How would you ask a woman to do the same?') +
        ' “' +
        answer.en +
        '”',
      source: { night: number, line: answer },
      choices: mix([other, answer, opposite], night + ':switch'),
      answer: other.ar,
      hint: 'The same request as “' + answer.en + '” but switch the form of address.',
    };
    const second = {
      page: 1,
      task: 'Name the guest',
      ar: 'مَنِ الضَّيْفُ فِي هَذِهِ اللَّيْلَةِ؟',
      en: 'Who was the guest that night?',
      source: { night: number, line: guest.clue },
      choices: mix(
        [
          guest.name,
          i ? guests[i - 1].name : { ar: 'أُمُّ مُرَادٍ', en: 'Murad’s mother' },
          { ar: 'أَخُو مُرَادٍ', en: 'Murad’s brother' },
        ],
        night + ':name'
      ),
      answer: guest.name.ar,
      hint: guest.object.en + '.',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
      traceLabel: 'Read the visit',
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'Read the clues'),
      traceLabel: 'Read the visit again',
      evidence: second.evidence,
    };
    return { guest, man, woman, connect, tasks: [first, second, conclusion] };
  },
});
// At each stop, recover two names and follow a question one night
// forwards or backwards. No evidence from later nights is shown.
export function nextGuest(file) {
  const cursor = file.guests ?? 0;
  if (cursor >= crossingLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const group = crossing.slice(start, start + 4);
  const book = mix(group, CROSSING + ':set:' + start)[cursor % 4];
  const first = (start / 4) % 3;
  const offset = book === group[first] ? 1 : book === group[first + 1] ? -1 : 0;
  const target = crossing[book.number - 1 + offset];
  return {
    cursor,
    book,
    offset,
    answer: target.guest.name,
    choices: mix(
      group.map((b) => b.guest.name),
      CROSSING + ':order:' + cursor
    ),
    hint:
      'This was night ' +
      book.number +
      '. ' +
      (offset === 0 ? 'Look for its guest.' : 'Read night ' + target.number + ' as well.'),
    evidence: offset ? [book, target].sort((a, b) => a.number - b.number) : [book],
  };
}
export function placeGuest(log, cursor, value) {
  const file = log.series?.[CROSSING],
    job = file && nextGuest(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [CROSSING]: { ...file, guests: cursor + 1 } },
  };
}
