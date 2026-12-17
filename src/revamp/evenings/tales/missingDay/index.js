import { mix } from '../../../study/text.js';
import { DAY } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { steps } from './steps.js';
import { terrace } from './terrace.js';
import { bakery } from './bakery.js';
import { canal } from './canal.js';
import { tiles } from './tiles.js';
import { record } from './record.js';
import { summaries } from './summaries.js';
import { replies } from './replies.js';
import { slips } from './slips.js';

export const dates = [
  { ar: 'الْيَوْمُ الثَّالِثُ عَشَرَ', en: 'The thirteenth' },
  { ar: 'الْيَوْمُ الرَّابِعُ عَشَرَ', en: 'The fourteenth' },
  { ar: 'الْيَوْمُ الْخَامِسُ عَشَرَ', en: 'The fifteenth' },
];
export const relative = [
  { ar: 'أَوَّلَ أَمْسِ', en: 'The day before yesterday' },
  { ar: 'أَمْسِ', en: 'Yesterday' },
  { ar: 'الْيَوْمَ', en: 'Today' },
  { ar: 'غَدًا', en: 'Tomorrow' },
  { ar: 'بَعْدَ غَدٍ', en: 'The day after tomorrow' },
];
const examples = orderedRows(slips);
const answers = orderedRows(replies);
export const missingDay = tellNights({
  id: DAY,
  teller: 'Farah',
  world: 'DAY',
  parts: [steps, terrace, bakery, canal, tiles, record],
  summaries,
  prepare({ i, night, reply }) {
    const [when, shift, who, ar, en, key, meaning, other, gloss] = examples[i];
    const spoken = +when,
      target = spoken + +shift,
      quote = { ar, en },
      word = { ar: key, en: meaning };
    // The second reader sees the very same event from a new page of the calendar.
    const from = 13 + ((spoken - 13 + 1 + ((i + Math.floor(i / 4)) % 2)) % 3);
    const offset = target - from;
    const right = relative[2 + offset];
    const at = dates[spoken - 13],
      next = dates[from - 13];
    const name = who + ' · ' + at.en;
    const clue = {
      ar: 'أَيُّ عِبَارَةٍ تَدُلُّ عَلَى الْوَقْتِ؟',
      en: 'Which part gives the time?',
      task: 'Farah’s example · ' + name,
      page: 0,
      hint: 'Look for the word telling you when, then read the rest of that phrase.',
      answer: key,
      choices: mix([word, { ar: other, en: gloss }], night + ':clue'),
      traceLabel: 'Read the example',
      evidence: [{ citation: name, line: quote }],
    };
    const choices = relative.slice(15 - from, 18 - from);
    const pivot = {
      ar: 'مَتَى يَكُونُ ذَلِكَ إِذَا كَانَ الْيَوْمُ هُوَ ' + next.ar + '؟',
      en: 'When is the same event if today is ' + next.en.toLowerCase() + '?',
      page: 1,
      task: 'Change the date · Imagine it’s now day ' + from,
      hint: 'Keep the event on day ' + target + '. How far is that from day ' + from + '?',
      answer: right.ar,
      choices: mix(choices, night + ':change'),
      traceLabel: 'Two dates',
      evidence: [
        { citation: name, line: quote },
        { citation: 'The event · Day ' + target, line: dates[target - 13] },
        { citation: 'The new today · Day ' + from, line: next },
      ],
    };
    return {
      spoken,
      target,
      who,
      quote,
      word,
      from,
      tasks: [clue, pivot, reply(answers[i], 8, 'Give a careful answer')],
    };
  },
});
