import { mix } from '../../../study/text.js';
import { INN, innLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { cross } from './cross.js';
import { hall } from './hall.js';
import { soup } from './soup.js';
import { registry } from './registry.js';
import { road } from './road.js';
import { home } from './home.js';
import { summaries } from './summaries.js';
import { orders } from './orders.js';
import { inference } from './inference.js';
const placements = orderedRows(orders);
const conclusions = orderedRows(inference);
const seats = [1, 2, 4, 5];
const numbers = {
  1: { ar: 'الْأَوَّلَ', en: 'First' },
  2: { ar: 'الثَّانِيَ', en: 'Second' },
  4: { ar: 'الرَّابِعَ', en: 'Fourth' },
  5: { ar: 'الْخَامِسَ', en: 'Fifth' },
};
// Players see fixed numbers from the near side. The guest addressing them
// from across the table sees the same row in reverse. The item changes place.
function across(i, item, english) {
  const start = [5, 2, 4, 1, 2, 1, 5, 4, 4, 5, 1, 2, 1, 4, 2, 5, 4, 2, 5, 1, 2, 4, 1, 5][i];
  const task = Math.floor(i / 4) % 3;
  const end =
    task === 0 ? 6 - start : task === 1 ? [0, 2, 1, 0, 5, 4][start] : [0, 4, 5, 0, 1, 2][start];
  const near = start === 2 || start === 4,
    side = start > 3 ? 'يَسَارِي' : 'يَمِينِي',
    farSide = start > 3 ? 'left' : 'right';
  const direction = end > start ? 'يَسَارِي' : 'يَمِينِي',
    move = end > start ? 'left' : 'right';
  const step = Math.abs(start - end);
  const span = {
    1: 'مَكَانًا وَاحِدًا',
    2: 'مَكَانَيْنِ',
    3: 'ثَلَاثَةَ أَمَاكِنَ',
    4: 'أَرْبَعَةَ أَمَاكِنَ',
  }[step];
  const relative = near ? 'بِجَانِبِ الْوَسَطِ' : 'عِنْدَ الطَّرَفِ';
  const first = {
    ar: 'ضَعِ ' + item + ' ' + relative + ' مِنْ جِهَةِ ' + side + '.',
    en:
      'Put ' +
      english +
      ' ' +
      (near ? 'beside the middle' : 'at the end') +
      ' on my ' +
      farSide +
      '.',
  };
  const change = {
    ar: 'اُنْقُلِ ' + item + ' ' + span + ' إِلَى ' + direction + '.',
    en:
      'Move ' + english + ' ' + step + ' place' + (step === 1 ? '' : 's') + ' to my ' + move + '.',
  };
  return {
    first,
    change,
    start,
    end,
    tips: [
      'Their ' +
        farSide +
        ' is your ' +
        (start > 3 ? 'right' : 'left') +
        '. Pick the ' +
        (near ? 'inner' : 'outer') +
        ' place.',
      'From ' +
        start +
        ' count ' +
        step +
        ' step' +
        (step === 1 ? '' : 's') +
        ' towards the ' +
        (end > start ? 'larger' : 'smaller') +
        ' numbers. Count the middle too.',
    ],
  };
}
export const inn = tellNights({
  id: INN,
  teller: 'Usama',
  world: 'INN',
  parts: [cross, hall, soup, registry, road, home],
  summaries,
  prepare({ i, night, number, reply, pages }) {
    const [guest, ar, genitive, en, place, line, meaning, hint] = placements[i];
    const item = { ar, en },
      request = { ar: line, en: meaning },
      source = { night: number, line: request };
    const target = +place;
    const items = [
      item,
      ...[7, 13].map((j) => {
        const row = placements[(i + j) % 24];
        return { ar: row[1], en: row[3] };
      }),
    ];
    const object = {
      task: 'Set the table',
      ar: 'مَاذَا تَضَعُ عَلَى الْمَائِدَةِ فِي هَذَا التَّمْرِينِ؟',
      en: 'What are you putting on the table in this exercise?',
      choices: mix(items, night + ':objects'),
      answer: ar,
      hint: 'Look for the thing Usama asks you to put down.',
      page: 1,
      source,
    };
    const seat = {
      task: 'Point out the place',
      ar: 'أَيَّ مَكَانٍ اِخْتَرْتَ لِ' + genitive.slice(1) + '؟',
      en: 'Which place did you choose for ' + en + '?',
      choices: mix(
        seats.map((n) => numbers[n]),
        night + ':ordinals'
      ),
      answer: numbers[target].ar,
      hint,
      page: 1,
      source,
    };
    const conclusion = {
      ...reply(conclusions[i], 8, 'Explain the evening'),
      traceLabel: 'Read the first two pages again',
      evidence: pages.slice(0, 2).map((line, j) => ({ citation: 'Page ' + (j + 1), line })),
    };
    return {
      guest,
      item,
      request,
      target,
      hint,
      across: across(i, ar, en),
      tasks: [object, seat, conclusion],
    };
  },
});
export function nextPlace(file) {
  const cursor = file.served ?? 0,
    index = Math.floor(cursor / 2);
  if (index >= innLimit(file)) return null;
  const start = index - (index % 4);
  const book = mix(inn.slice(start, start + 4), 'places' + start)[index % 4];
  const { first, change, start: initial, end, tips } = book.across;
  const moved = cursor % 2 === 1;
  return {
    cursor,
    book,
    moved,
    request: moved ? change : first,
    answer: moved ? end : initial,
    prior: moved ? initial : null,
    hint: tips[+moved],
  };
}
export function serveGuest(log, cursor, place) {
  const file = log.series?.[INN],
    step = file && nextPlace(file);
  if (!step || step.cursor !== cursor || place !== step.answer) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [INN]: { ...file, served: cursor + 1 } },
  };
}
