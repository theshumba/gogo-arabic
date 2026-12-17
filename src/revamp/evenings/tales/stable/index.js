import { STABLE, stableLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { manger } from './manger.js';
import { saddles } from './saddles.js';
import { cart } from './cart.js';
import { invitations } from './invitations.js';
import { account } from './account.js';
import { shade } from './shade.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { chores } from './chores.js';

const jobs = orderedRows(chores).map(([ar, en, a, b, c, d]) => ({
  offer: { ar, en },
  name: { ar: a, en: b },
  job: { ar: c, en: d },
}));
const inferences = orderedRows(answers);
const people = [
  { ar: 'زَيْنَبُ', en: 'Zaynab', address: 'يَا زَيْنَبُ', female: true },
  { ar: 'فَرِيدٌ', en: 'Farid', address: 'يَا فَرِيدُ' },
  { ar: 'أَمَلُ', en: 'Amal', address: 'يَا أَمَلُ', female: true },
  { ar: 'جَمِيلٌ', en: 'Jamil', address: 'يَا جَمِيلُ' },
];
// All 24 different rosters, arranged so each set of four rotates all
// four cousins through the four jobs. No pair of jobs can swap by chance.
const rosters = [
  '0132',
  '3201',
  '2310',
  '1023',
  '1203',
  '0312',
  '3021',
  '2130',
  '3012',
  '2103',
  '0321',
  '1230',
  '3120',
  '2031',
  '0213',
  '1302',
  '1032',
  '2301',
  '0123',
  '3210',
  '0231',
  '1320',
  '2013',
  '3102',
];
export const shiftsAt = (i) => Array.from(rosters[i], (d) => people[Number(d)]);
function favour(person, job) {
  return {
    ar:
      person.address +
      '، هَلْ ' +
      (person.female ? 'تَتَوَلَّيْنَ' : 'تَتَوَلَّى') +
      ' ' +
      job.job.ar +
      ' مِنْ فَضْلِ' +
      (person.female ? 'كِ' : 'كَ') +
      '؟',
    en:
      person.en +
      ', would you take care of ' +
      job.job.en +
      ', please? ' +
      (person.female ? '(To a woman)' : '(To a man)'),
  };
}
export const stable = tellNights({
  id: STABLE,
  teller: 'Dawud',
  world: 'STABLE',
  parts: [manger, saddles, cart, invitations, account, shade],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const group = i - (i % 4);
    const candidates = jobs.slice(group, group + 4);
    const job = jobs[i],
      person = shiftsAt(i)[i % 4];
    const request = favour(person, job),
      correct = job.offer;
    const offers = mix(
      candidates.map((r) => r.offer),
      night + ':offer'
    );
    const forms = [
      request,
      favour({ ...person, female: !person.female }, job),
      favour(person, candidates[(i + 1) % 4]),
    ];
    const directions = {
      ar: person.ar + '، ' + job.name.ar + '.',
      en: person.en + ' · ' + job.name.en,
    };
    const formHint = person.female
      ? 'Keep the job on the card. For one woman choose the longer verb ending in īna, followed by ki.'
      : 'Keep the job on the card. For one man choose the shorter verb ending in ā, followed by ka.';
    const pick = { choices: mix(forms, night + ':request'), answer: request, hint: formHint };
    const offer = {
      choices: offers,
      answer: correct,
      hint: 'Answer in the first person with the job on the card.',
    };
    const first = {
      task: 'Who did you ask?',
      ar: 'إِلَى مَنْ وَجَّهْتَ الطَّلَبَ؟',
      en: 'Who did you address?',
      choices: people,
      answer: person.ar,
      hint: 'Look at the first name after the call.',
      source: { night: number, line: request },
      page: 1,
    };
    const second = {
      task: 'Name the job',
      ar: 'مَا مَوْضُوعُ الْجَوَابِ؟',
      en: 'What is the reply about?',
      choices: candidates.map((r) => r.name),
      answer: job.name.ar,
      hint: 'Match the offer with the subject on the card.',
      source: { night: number, line: correct },
      page: 1,
    };
    const conclusion = {
      ...reply(inferences[i], 8, 'What did you notice?'),
      traceLabel: 'Read the whole incident again',
      evidence: pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return { job, person, directions, request, pick, offer, tasks: [first, second, conclusion] };
  },
});
export function boardAt(i) {
  const staff = shiftsAt(i),
    start = i - (i % 4);
  const order =
    i % 4 === 0
      ? [0, 3, 2, 1]
      : i % 4 === 1
        ? [1, 2, 3, 0]
        : i % 4 === 2
          ? [2, 0, 1, 3]
          : [3, 1, 0, 2];
  return order.map((n) => ({ book: stable[start + n], person: staff[n], job: jobs[start + n] }));
}
export function nextShift(file) {
  const cursor = file.assigned ?? 0;
  if (cursor >= stableLimit(file)) return null;
  const i = Math.floor(cursor / 2),
    turn = cursor % 2;
  const board = boardAt(i),
    next = board[2 + turn],
    other = board[3 - turn];
  const deny = {
    ar:
      other.person.ar +
      (other.person.female ? ' تَقُولُ' : ' يَقُولُ') +
      ': «لَا أَسْتَطِيعُ ' +
      next.job.job.ar +
      ' الْيَوْمَ.»',
    en: other.person.en + ' says, “I can’t take care of ' + next.job.job.en + ' today.”',
  };
  // First the two known duties and an exclusion. Then keep that answer
  // on the sheet and ask for the single remaining person by elimination.
  return {
    cursor,
    i,
    turn,
    board,
    book: next.book,
    filled: board.slice(0, 2 + turn),
    deny: turn ? null : deny,
    question: next.job.name,
    answer: next.person,
    choices: people,
    hint: turn
      ? 'One more cousin has no job yet.'
      : other.person.en + ' cannot do this job. Which other cousin has no assignment?',
  };
}
export function assign(log, cursor, name) {
  const file = log.series?.[STABLE],
    job = file && nextShift(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== name) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [STABLE]: { ...file, assigned: cursor + 1 } },
  };
}
