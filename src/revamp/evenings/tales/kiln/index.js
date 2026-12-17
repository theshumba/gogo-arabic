import { mix } from '../../../study/text.js';
import { KILN, kilnLimit } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { stool } from './stool.js';
import { oven } from './oven.js';
import { rail } from './rail.js';
import { straw } from './straw.js';
import { plates } from './plates.js';
import { hands } from './hands.js';
import { summaries } from './summaries.js';
import { verbs } from './verbs.js';
const records = orderedRows(verbs);
const sisters = {
  S: { ar: 'سَلْمَى', en: 'Salma', to: 'لِسَلْمَى' },
  R: { ar: 'رَشَا', en: 'Rasha', to: 'لِرَشَا' },
  H: { ar: 'هَنَاءُ', en: 'Hanaa', to: 'لِهَنَاءَ' },
};
const pronouns = [
  { ar: 'أَنَا', en: 'I' },
  { ar: 'أَنْتِ', en: 'You' },
  { ar: 'هِيَ', en: 'She' },
];
const listeners = [
  {
    ar: 'مَسْعُودٌ',
    en: 'Masud',
    called: 'يَا مَسْعُودُ',
    pronoun: 'أَنْتَ',
    suffix: 'تَ',
    reason: 'The short a after the final t points to one man.',
  },
  {
    ar: 'سَلْمَى',
    en: 'Salma',
    called: 'يَا سَلْمَى',
    pronoun: 'أَنْتِ',
    suffix: 'تِ',
    reason: 'The short i after the final t points to one woman.',
  },
  {
    ar: 'رَشَا وَهَنَاءُ',
    en: 'Rasha and Hanaa',
    called: 'يَا رَشَا وَيَا هَنَاءُ',
    pronoun: 'أَنْتُمَا',
    suffix: 'تُمَا',
    reason: 'The ending tumā addresses a pair.',
  },
  {
    ar: 'الْأَخَوَاتُ الثَّلَاثُ',
    en: 'All three sisters',
    called: 'أَيَّتُهَا الْأَخَوَاتُ الثَّلَاثُ',
    pronoun: 'أَنْتُنَّ',
    suffix: 'تُنَّ',
    reason: 'The ending tunna addresses a group of women.',
  },
];
// An independent record from the training table. Use the first-person
// stem so even hollow and doubled verbs keep their correct short stem.
function callSheet(first, object, translation, i) {
  const calls = listeners.map((person) => {
    const verb = first.replace(/تُ$/u, person.suffix);
    const words = verb + ' ' + object + '.';
    return {
      person,
      voice: { ar: words, en: 'You ' + translation + '.' },
      whole: {
        ar: person.called + '، ' + person.pronoun + ' ' + words,
        en: person.en + ', you ' + translation + '.',
      },
    };
  });
  const initial = [1, 0, 3, 2, 3, 2, 0, 1, 2, 1, 3, 0][i % 12],
    to = (initial + 1 + Math.floor((i % 12) / 4)) % 4;
  return { calls, original: calls[initial], replacement: calls[to] };
}
export const kiln = tellNights({
  id: KILN,
  teller: 'Salma',
  world: 'KILN',
  parts: [stool, oven, rail, straw, plates, hands],
  summaries,
  prepare({ i, number, night }) {
    const [order, key, first, second, third, object, translation] = records[i];
    const circle = Array.from(order, (c) => sisters[c]),
      actor = sisters[key];
    const [speaker, listener] = circle;
    const verbs = [first, second, third];
    const say = (form, explicit) => ({
      ar: (explicit ? pronouns[form].ar + ' ' : '') + verbs[form] + ' ' + object + '.',
      en: pronouns[form].en + ' ' + translation + '.',
    });
    const form = circle.indexOf(actor),
      stated = say(form, false);
    const original = {
      ar: 'قَالَتْ ' + speaker.ar + ' ' + listener.to + ': «' + stated.ar + '»',
      en: speaker.en + ' said to ' + listener.en + ', “' + stated.en + '”',
    };
    const source = { night: number, line: original };
    const names = mix(Object.values(sisters), night + ':names');
    const alternatives = [0, 1, 2].map((k) => say(k, true));
    const explain = [
      'The speaker says I.',
      'You means the sister she addresses.',
      'She is the third sister, outside the conversation.',
    ];
    function turn(shift, who) {
      const from = circle[shift],
        to = circle[(shift + 1) % 3],
        index = (circle.indexOf(who) + 3 - shift) % 3;
      const prompt = {
        ar:
          'مَاذَا تَقُولُ ' +
          from.ar +
          ' ' +
          to.to +
          ' إِذَا كَانَتْ ' +
          who.ar +
          ' هِيَ الَّتِي ' +
          third +
          ' ' +
          object +
          '؟',
        en:
          'What would ' + from.en + ' say to ' + to.en + ' if ' + who.en + ' ' + translation + '?',
      };
      return {
        from,
        to,
        prompt,
        who,
        result: alternatives[index],
        example: say(index, false),
        hint: explain[index],
      };
    }
    const pass = turn(1, actor),
      rewrite = turn(2, circle[(form + 1 + (i % 2)) % 3]);
    const quote = {
      ar: 'مَنْ قَالَتْ «' + stated.ar + '»؟',
      en: 'Who said “' + stated.en + '”?',
      choices: names,
      answer: speaker.ar,
      hint: 'Look at the name before the word meaning to.',
      page: 1,
      task: 'Who is speaking?',
      source,
    };
    const match = {
      ar: 'مَا الضَّمِيرُ الْمُنَاسِبُ لِلْفِعْلِ «' + verbs[form] + '»؟',
      en: 'Which pronoun belongs with this verb?',
      choices: mix(pronouns, night + ':pronouns'),
      answer: pronouns[form].ar,
      hint: explain[form],
      page: 1,
      task: 'Match the verb to its pronoun',
      source,
    };
    const transfer = {
      ...rewrite.prompt,
      choices: mix(alternatives, night + ':switch'),
      answer: rewrite.result.ar,
      hint: rewrite.hint,
      page: 1,
      task: 'A new speaker and a new job',
      source: {
        night: number,
        line: {
          ar: rewrite.who.ar + ' ' + third + ' ' + object + '.',
          en: rewrite.who.en + ' ' + translation + '.',
        },
      },
    };
    return {
      original,
      actor,
      names,
      pass,
      forms: mix(alternatives, night + ':pass'),
      reason: explain[form],
      sheet: callSheet(first, object, translation, i),
      tasks: [quote, match, transfer],
    };
  },
});

export function nextCall(file) {
  const cursor = file.called ?? 0,
    index = Math.floor(cursor / 2);
  if (index >= kilnLimit(file)) return null;
  const start = index - (index % 4);
  const book = mix(kiln.slice(start, start + 4), 'workshop' + start)[index % 4],
    swap = cursor % 2 === 1;
  const { calls, original, replacement } = book.sheet;
  const answer = swap ? replacement.voice : original.person;
  const choices = mix(
    calls.map((x) => (swap ? x.voice : x.person)),
    'signer' + cursor
  );
  return {
    book,
    cursor,
    swap,
    original,
    replacement,
    answer,
    choices,
    explanation: (swap ? replacement : original).person.reason,
  };
}
export function callOut(log, cursor, answer) {
  const file = log.series?.[KILN],
    job = file && nextCall(file);
  if (!job || job.cursor !== cursor || answer !== job.answer.ar) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [KILN]: { ...file, called: cursor + 1 } },
  };
}
