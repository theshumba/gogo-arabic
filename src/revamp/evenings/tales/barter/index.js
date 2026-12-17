import { mix } from '../../../study/text.js';
import { BARTER, barterLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { whispers } from './whispers.js';
import { time } from './time.js';
import { strips } from './strips.js';
import { shade } from './shade.js';
import { truce } from './truce.js';
import { story } from './story.js';
import { summaries } from './summaries.js';
import { cards } from './cards.js';
import { requests } from './requests.js';
import { answers } from './answers.js';

const needs = orderedRows(requests);
const stalls = orderedRows(cards).map(([ar, en, a, b, c, d], i) => ({
  name: { ar, en },
  offer: { ar: a, en: b },
  request: { ar: c, en: d },
  clue: { ar: needs[i][0], en: needs[i][1] },
  reason: needs[i][2],
}));
const inference = orderedRows(answers);
function slip(offer, request) {
  return {
    ar: 'أُقَدِّمُ ' + offer.ar + ' وَأَطْلُبُ ' + request.ar + '.',
    en: 'I offer ' + offer.en + ' and ask for ' + request.en + '.',
  };
}
export const barter = tellNights({
  id: BARTER,
  teller: 'Razan',
  world: 'BARTER',
  parts: [whispers, time, strips, shade, truce, story],
  summaries,
  prepare({ i, number, night, pages, reply }) {
    const stall = stalls[i],
      { offer, request } = stall;
    const card = slip(offer, request),
      answer = slip(request, offer);
    const front = {
      choices: mix([offer, request, stalls[(i + 1) % 24].request], night + ':give'),
      answer: request,
      hint: 'What did your partner ask for? Your offer must meet that request.',
    };
    const back = {
      choices: mix([request, offer, stalls[(i + 7) % 24].offer], night + ':ask'),
      answer: offer,
      hint: 'Ask for what your partner offers on the first side.',
    };
    const given = {
      task: 'Reread the first slip',
      ar: 'مَاذَا يُقَدِّمُ صَاحِبُ الْوَرَقَةِ الْأُولَى؟',
      en: 'What does the first person offer?',
      choices: back.choices,
      answer: offer.ar,
      hint: 'Read the words before “I ask”.',
      source: { night: number, line: card },
      page: 1,
    };
    const received = {
      task: 'Reread your reply',
      ar: 'مَاذَا تُقَدِّمُ أَنْتَ فِي وَرَقَتِكَ؟',
      en: 'What do you offer in your reply?',
      choices: front.choices,
      answer: request.ar,
      hint: front.hint,
      source: { night: number, line: answer },
      page: 1,
    };
    const conclusion = {
      ...reply(inference[i], 8, 'What did you notice?'),
      traceLabel: 'Read the first two pages again',
      evidence: pages.slice(0, 2).map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return { stall, card, answer, front, back, tasks: [given, received, conclusion] };
  },
});
// Each new group of four rewrites the backs of their practice slips.
// A gives to B, B to C and so on. Follow the first three circles forwards,
// then work backwards from a request to the person who can help.
const order = ['0213', '1302', '2031', '3120', '0321', '2130'];
export function circleAt(group) {
  const people = Array.from(order[group], (x) => barter[group * 4 + Number(x)]);
  return people.map((book, i) => ({
    book,
    giver: book.stall,
    recipient: people[(i + 1) % 4].stall,
  }));
}
export function nextExchange(file) {
  const cursor = file.linked ?? 0;
  if (cursor >= barterLimit(file)) return null;
  const group = Math.floor(cursor / 4),
    reverse = group >= 3;
  const links = circleAt(group),
    where = reverse ? 3 - (cursor % 4) : cursor % 4;
  const { book, giver, recipient } = links[where];
  const choices = mix(
    links.map(({ giver, recipient }) =>
      reverse ? { name: giver.name, line: giver.offer } : { name: recipient.name, line: giver.clue }
    ),
    'trade' + group
  );
  return {
    cursor,
    group,
    book,
    reverse,
    choices,
    host: reverse ? recipient.name : giver.name,
    prompt: reverse ? giver.clue : giver.offer,
    answer: reverse ? giver.name : recipient.name,
    reason: giver.reason,
  };
}
export function exchange(log, cursor, name) {
  const file = log.series?.[BARTER],
    job = file && nextExchange(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== name) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [BARTER]: { ...file, linked: cursor + 1 } },
  };
}
