import { mix } from '../../../study/text.js';
import { GATE, gateLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { drawer } from './drawer.js';
import { west } from './west.js';
import { water } from './water.js';
import { hill } from './hill.js';
import { roof } from './roof.js';
import { notes } from './notes.js';
import { summaries } from './summaries.js';
import { cases } from './cases.js';
const slips = orderedRows(cases);
const numbers =
  'صِفْرٌ وَاحِدٌ اِثْنَانِ ثَلَاثَةٌ أَرْبَعَةٌ خَمْسَةٌ سِتَّةٌ سَبْعَةٌ ثَمَانِيَةٌ تِسْعَةٌ عَشَرَةٌ'.split(
    ' '
  );
export function reading(n) {
  if (n === -1) return { ar: 'لَا نَدْرِي.', en: 'We don’t know.' };
  const ar =
    numbers[n] ??
    { 13: 'ثَلَاثَةَ عَشَرَ', 15: 'خَمْسَةَ عَشَرَ', 27: 'سَبْعَةٌ وَعِشْرُونَ', 30: 'ثَلَاثُونَ' }[
      n
    ];
  return { ar: 'الْعَدَدُ ' + ar + '.', en: 'The number is ' + n + '.' };
}
const supports = { ar: 'يُؤَيِّدُهُ النَّصُّ.', en: 'The text supports it.' };
const unsupported = { ar: 'لَا يُؤَيِّدُهُ النَّصُّ.', en: 'The text does not support it.' };
export const gate = tellNights({
  id: GATE,
  teller: 'Latif',
  world: 'GATE',
  parts: [drawer, west, water, hill, roof, notes],
  summaries,
  prepare({ i, pages, number, night, reply }) {
    const [ar, en, other, no, task, gloss, count, reason, claim, translation, yes] = slips[i];
    const teller = number % 2 ? 'Latif' : 'Ilyas',
      quote = { ar, en },
      problem = { ar: task, en: gloss },
      target = Number(count);
    const words = reply(
      [
        'أَيُّ عِبَارَةٍ وَرَدَتْ فِي الصَّفْحَةِ الْأُولَى؟',
        'Which expression was on the first page?',
        ar,
        en,
        other,
        no,
        'Check the first page word for word.',
      ],
      2,
      'Copy the original'
    );
    const distractor = target < 0 ? [3, 30] : [target === 3 ? 2 : 3, -1];
    const sum = {
      ...problem,
      task: 'Return to the counting board',
      page: 1,
      choices: mix([target, ...distractor], night + ':total').map(reading),
      answer: reading(target).ar,
      hint: reason,
      source: { line: problem, night: number },
    };
    const judge = {
      ar: claim,
      en: translation,
      task: 'Can you pass on this account?',
      page: 2,
      choices: mix([supports, unsupported], night + ':claim'),
      answer: (yes === '1' ? supports : unsupported).ar,
      hint: 'Read the last page closely. Leave out any detail the story does not support.',
    };
    const gap = { ar: pages[0].ar.replace(ar, '[…]'), en: pages[0].en };
    return {
      quote,
      gap,
      problem,
      target,
      reason,
      teller,
      listener: teller,
      tasks: [words, sum, judge],
    };
  },
});
export function nextGap(file) {
  const cursor = file.restored ?? 0;
  if (cursor >= gateLimit(file)) return null;
  const start = cursor - (cursor % 4);
  const set = gate.slice(start, start + 4);
  const page = mix(set, 'restore' + start)[cursor % 4];
  return { cursor, page, options: mix(set, 'fragments' + cursor) };
}
export function restore(log, cursor, number) {
  const file = log.series?.[GATE],
    work = file && nextGap(file);
  if (!work || work.cursor !== cursor || work.page.number !== number) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [GATE]: { ...file, restored: cursor + 1 } },
  };
}
