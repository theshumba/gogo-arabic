import { mix } from '../../../study/text.js';
import { DOORSTEP } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { rain } from './rain.js';
import { step } from './step.js';
import { grove } from './grove.js';
import { baskets } from './baskets.js';
import { ferry } from './ferry.js';
import { washing } from './washing.js';
import { summaries } from './summaries.js';
import { terms } from './terms.js';
import { visits } from './visits.js';
import { proofs } from './proofs.js';

const termsByNight = orderedRows(terms).map(([ar, en, ask, question, hint]) => ({
  thing: { ar, en },
  ask,
  question,
  hint,
}));
const voices = orderedRows(visits);
const slips = orderedRows(proofs).map(([page, label, ar, en, note]) => ({
  page: +page - 1,
  label: +label,
  ar,
  en,
  note,
}));
export const doorstep = tellNights({
  id: DOORSTEP,
  teller: 'Safiya',
  world: 'DOORSTEP',
  parts: [rain, step, grove, baskets, ferry, washing],
  summaries,
  prepare({ i, night, reply }) {
    const { thing, ask, question, hint } = termsByNight[i];
    // Neighbouring objects share a setting. Names of later objects are safe
    // on their own. Their provenance and relationship to the parcel stay sealed.
    const set = i - (i % 4);
    const others = mix(
      termsByNight
        .slice(set, set + 4)
        .map((r) => r.thing)
        .filter((t) => t !== thing),
      night
    ).slice(0, 2);
    const riddle = {
      ar: ask,
      en: question,
      hint,
      page: 0,
      task: 'What am I?',
      answer: thing.ar,
      choices: mix([...others, thing], night + ':thing'),
    };
    return {
      thing,
      slip: slips[i],
      tasks: [
        riddle,
        reply(voices[i].slice(0, 7), 5, 'Answer the visitor'),
        reply(voices[i].slice(7), 8, 'Finish the exchange'),
      ],
    };
  },
});
