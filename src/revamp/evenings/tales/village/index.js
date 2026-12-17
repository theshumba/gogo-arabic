import { mix } from '../../../study/text.js';
import { VILLAGE } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { spring } from './spring.js';
import { spice } from './spice.js';
import { grove } from './grove.js';
import { loom } from './loom.js';
import { house } from './house.js';
import { school } from './school.js';
import { summaries } from './summaries.js';
import { replies } from './replies.js';
import { pairs } from './pairs.js';

const words = orderedRows(pairs),
  answers = orderedRows(replies);
export const village = tellNights({
  id: VILLAGE,
  teller: 'Tasnim',
  world: 'VILLAGE',
  parts: [spring, spice, grove, loom, house, school],
  summaries,
  prepare({ i, night, reply }) {
    const [ar, en, a, aGloss, aLine, aMeaning, b, bGloss, bLine, bMeaning, hint] = words[i];
    const word = { ar, en };
    const senses = [
      { ar: a, en: aGloss, example: { ar: aLine, en: aMeaning } },
      { ar: b, en: bGloss, example: { ar: bLine, en: bMeaning } },
    ];
    const [from, to] = mix(senses, night + ':reading');
    const sample = {
      ...from.example,
      page: 0,
      task: 'What does ' + en + ' mean here?',
      hint,
      answer: from.ar,
      choices: mix(senses, night + ':usage'),
    };
    const ask = {
      ar: to.ar,
      en: to.en,
      page: 1,
      task: 'Which sentence uses ' + en + ' in this sense?',
      hint,
      answer: to.example.ar,
      choices: mix(
        senses.map((s) => s.example),
        night + ':sentence'
      ),
    };
    return { word, senses, tasks: [sample, ask, reply(answers[i], 8, 'Settle the quarrel')] };
  },
});
