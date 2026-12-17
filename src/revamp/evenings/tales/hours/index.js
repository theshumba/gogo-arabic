import { mix } from '../../../study/text.js';
import { HOURS } from '../../serialLog.js';
import { times, durations } from './clock.js';
import { mill } from './mill.js';
import { bakery } from './bakery.js';
import { school } from './school.js';
import { bridge } from './bridge.js';
import { shop } from './shop.js';
import { square } from './square.js';
import { summaries } from './summaries.js';
import { chimes } from './chimes.js';
import { voices } from './voices.js';
const line = ([ar, en]) => ({ ar, en });
function table(source) {
  return source
    .trim()
    .split('\n')
    .map((row, i) => {
      const [n, ...data] = row.split('|');
      if (+n !== i + 1) throw Error('Missing line in village hours');
      return data;
    });
}
const appointments = table(chimes).map(([goal, at, ar, en, hint]) => ({
  target: +goal,
  start: +at,
  ar,
  en,
  hint,
}));
const replies = table(voices);
function choose(correct, all, id) {
  const others = mix(
    all.filter((a) => a.ar !== correct.ar),
    id + ':alternatives'
  ).slice(0, 2);
  return mix([correct, ...others], id + ':cards');
}
function night(text, i) {
  const [header, ...rows] = text.split('\n').map((s) => s.split('|'));
  const number = i + 1,
    id = HOURS + ':' + number,
    appointment = appointments[i];
  if (+header[0] !== number || rows.length !== 11 || !replies[i] || !appointment)
    throw Error('Missing material in night ' + number);
  const pages = rows.slice(0, 3).map(line);
  const positions = mix([1, 1, 1, 1, 0, 0, 0, 0], id);
  const story = [...rows.slice(3, 9), replies[i]].map(
    ([ar, en, answer, right, no, wrong, hint], j) => {
      const choices = [
        { ar: answer, en: right },
        { ar: no, en: wrong },
      ];
      if (positions[j]) choices.reverse();
      return { ar, en, answer, hint, choices, page: Math.floor(j / 2), task: 'What happened?' };
    }
  );
  const when = times[i];
  const readClock = {
    ar: 'كَمِ السَّاعَةُ فِي بِدَايَةِ هَذَا الْجُزْءِ؟',
    en: 'What was the time when this part began?',
    page: 0,
    task: 'Read the clock · ' + when.digits,
    answer: when.ar,
    choices: choose(when, times, id + ':start'),
    hint: 'Read the time at the start of this part. The big clock has advanced five minutes.',
    traceLabel: 'Start of this part',
    evidence: [{ citation: when.digits, line: when }],
  };
  // Revisit a real interval between two events. Never look forward to an unread part.
  const delta = [1, 2, 3, 2, 4, 6, 5, 3, 7, 9, 4, 12, 11, 8, 10, 5, 3, 2, 9, 6, 12, 4, 7, 1][i],
    start = times[number - delta],
    stop = times[number];
  const length = durations[delta - 1];
  const elapsed = {
    ar: 'كَمْ مِنَ الْوَقْتِ مَضَى؟',
    en: 'How much time passed?',
    page: 1,
    task: 'From ' + start.digits + ' to ' + stop.digits,
    answer: length.ar,
    choices: choose(length, durations, id + ':duration'),
    hint: 'Every tick on the paper clock is five minutes. Count the ticks between these two times.',
    traceLabel: 'Two readings',
    evidence: [
      { citation: 'From ' + start.digits, line: start },
      { citation: 'Until ' + stop.digits, line: stop },
    ],
  };
  // Direct replies cite the passage with the relevant clue. The reminder
  // about Najwa’s ovens looks back to the first visit to the bakery.
  const page = [3, 2, 2, 2, 3, 2, 2, 2, 3, 3, 3, 3, 1, 2, 3, 2, 2, 3, 3, 2, 3, 2, 1, 2][i] - 1;
  const visitor = { ...story[6], task: 'Answer the speaker', page };

  const questions = [
    ...story.slice(0, 2),
    readClock,
    ...story.slice(2, 4),
    elapsed,
    ...story.slice(4, 6),
    visitor,
  ];
  const keepsakes = rows.slice(9).map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
  return {
    id,
    number,
    title: header[1],
    world: 'HOURS',
    teller: 'Khadija',
    listener: 'Khadija',
    pages,
    appointment,
    questions,
    keepsakes,
  };
}
export const hours = [mill, bakery, school, bridge, shop, square]
  .flatMap((s) => s.trim().split('\n\n'))
  .map(night);
hours[21].questions[8].source = { night: 5, line: hours[4].pages[1] };
for (const section of summaries.trim().split('\n\n')) {
  const [n, ...text] = section.split('\n');
  hours[Number(n) - 1].recap = text.map((row) => {
    const [refs, ar, en] = row.split('|');
    const evidence = refs.split(' ').map((ref) => {
      const [number, page] = ref.split('.').map(Number),
        b = hours[number - 1];
      return {
        citation: 'Night ' + number + ' · ' + b.title + ' · Page ' + page,
        line: b.pages[page - 1],
      };
    });
    return { ar, en, evidence };
  });
}
