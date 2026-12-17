// Both readers turn a paper compass around the SAME point. Every
// exercise uses the noun from that night's story, never a real bearing.
import { RIVER, riverLimit } from '../../serialLog.js';
import { orderedRows, tellNights, line } from '../shortSerial.js';
import { bend } from './bend.js';
import { island } from './island.js';
import { gate } from './gate.js';
import { chart } from './chart.js';
import { bowls } from './bowls.js';
import { steps } from './steps.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { markers } from './markers.js';
const names = orderedRows(markers).map(line);
const conclusions = orderedRows(answers);
// Clockwise from north. Keep the direction pad order stable through play.
const winds = [
  ['الشَّمَالُ', 'North', 'الشَّمَالِ'],
  ['الشَّرْقُ', 'East', 'الشَّرْقِ'],
  ['الْجَنُوبُ', 'South', 'الْجَنُوبِ'],
  ['الْغَرْبُ', 'West', 'الْغَرْبِ'],
].map(([ar, en, to]) => ({ ar, en, to }));
const sides = [
  ['أَمَامِي', 'in front of me'],
  ['عَنْ يَمِينِي', 'on my right'],
  ['خَلْفِي', 'behind me'],
  ['عَنْ يَسَارِي', 'on my left'],
].map(line);
const moves = [
  ['أُوَاصِلُ السَّيْرَ فِي الِاتِّجَاهِ نَفْسِهِ.', 'I keep going in the same direction.'],
  ['أَنْعَطِفُ يَمِينًا.', 'I turn right.'],
  ['أَسْتَدِيرُ وَأَعُودُ.', 'I turn around and go back.'],
  ['أَنْعَطِفُ يَسَارًا.', 'I turn left.'],
].map(line);
// Forward, east, south, west and relative turns rotate independently.
const first = '300230233011320112231210';
const side = '223101213100300213212033';
const swing = '213111123212123232333312';
const turns = [
  '103',
  '231',
  '132',
  '313',
  '123',
  '201',
  '301',
  '113',
  '230',
  '320',
  '321',
  '120',
  '133',
  '211',
  '312',
  '310',
  '213',
  '121',
  '031',
  '112',
  '232',
  '323',
  '102',
  '331',
];
const sing = (s) => s.slice(0, 1).toUpperCase() + s.slice(1);
const face = (i) => ({
  ar: 'أَنْظُرُ نَحْوَ ' + winds[i].to + '.',
  en: 'I face ' + winds[i].en.toLowerCase() + '.',
});
function compass(i) {
  const obj = names[i],
    start = Number(first[i]),
    end = (start + Number(swing[i])) % 4;
  const point = (start + Number(side[i])) % 4;
  const note = face(start),
    change = face(end);
  const position = sides[Number(side[i])],
    changed = sides[(point - end + 4) % 4];
  const prompt = {
    ar: note.ar + ' ' + obj.ar + ' ' + position.ar + '.',
    en: note.en + ' ' + sing(obj.en) + ' is ' + position.en + '.',
  };
  const reply = {
    ar: change.ar + ' أَيْنَ ' + obj.ar + '؟',
    en: change.en + ' Where is ' + obj.en + '?',
  };
  const receipt = {
    ar: change.ar + ' ' + obj.ar + ' ' + changed.ar + '.',
    en: change.en + ' ' + sing(obj.en) + ' is ' + changed.en + '.',
  };
  const hint =
    'Start at ' +
    winds[start].en +
    '. ' +
    [
      'Stay there.',
      'Move one place clockwise.',
      'Move two places.',
      'Move one place anticlockwise.',
    ][Number(side[i])];
  const explain =
    'The marker stays at ' +
    winds[point].en +
    '. Face ' +
    winds[end].en +
    ' and locate it from there.';
  return {
    start,
    end,
    point,
    obj,
    prompt,
    receipt,
    front: { prompt, choices: winds, answer: winds[point], hint },
    back: { prompt: reply, choices: sides, answer: changed, hint: explain },
  };
}
export const river = tellNights({
  id: RIVER,
  teller: 'Shafi',
  world: 'RIVER',
  parts: [bend, island, gate, chart, bowls, steps],
  summaries,
  prepare({ i, number, pages, reply }) {
    const teller = i % 2 ? 'Hanan' : 'Shafi',
      listener = i % 2 ? 'Shafi' : 'Hanan';
    const pair = compass(i);
    const front = {
      task: 'On the first map',
      ar: 'إِلَى أَيِّ جِهَةٍ أَنْظُرُ أَوَّلًا؟',
      en: 'Which way am I facing first?',
      choices: winds,
      answer: winds[pair.start].ar,
      hint: 'Read the first sentence before finding the object.',
      source: { night: number, line: pair.prompt },
      page: 1,
    };
    const back = {
      task: 'On the second map',
      ar: 'أَيْنَ الْعَلَامَةُ بِالنِّسْبَةِ إِلَيَّ الْآنَ؟',
      en: 'Where is the marker in relation to me now?',
      choices: sides,
      answer: pair.back.answer.ar,
      hint: pair.back.hint,
      source: { night: number, line: pair.receipt },
      page: 1,
    };
    const conclusion = {
      ...reply(conclusions[i], 8, 'What did you notice?'),
      traceLabel: 'Read the first two pages again',
      evidence: pages.slice(0, 2).map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return { teller, listener, ...pair, tasks: [front, back, conclusion] };
  },
});
// Four desk routes per drawing, each with three separately saved turns.
export function routeAt(i) {
  const book = river[i],
    start = book.point;
  let facing = start;
  const legs = Array.from(turns[i], (code, k) => {
    const from = facing;
    const delta = Number(code);
    facing = (from + delta) % 4;
    return {
      k,
      from,
      facing,
      prompt: moves[delta],
      answer: winds[facing],
      choices: winds,
      hint:
        'From ' +
        winds[from].en +
        ', ' +
        [
          'keep the same heading.',
          'move one place clockwise.',
          'take the opposite heading.',
          'move one place anticlockwise.',
        ][delta],
    };
  });
  return { book, start: winds[start], legs };
}
export function nextLeg(file) {
  const cursor = file.traced ?? 0;
  if (cursor >= riverLimit(file)) return null;
  const route = routeAt(Math.floor(cursor / 3)),
    leg = route.legs[cursor % 3];
  return { ...leg, cursor, route, book: route.book, heading: face(leg.from) };
}
export function walkRoute(log, cursor, name) {
  const file = log.series?.[RIVER],
    job = file && nextLeg(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== name) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [RIVER]: { ...file, traced: cursor + 1 } },
  };
}
