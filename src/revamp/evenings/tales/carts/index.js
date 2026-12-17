import { mix } from '../../../study/text.js';
import { CARTS } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { cartsInOrder, plates } from './road.js';
import { gate } from './gate.js';
import { bridge } from './bridge.js';
import { mill } from './mill.js';
import { yard } from './yard.js';
import { inn } from './inn.js';
import { hall } from './hall.js';
import { summaries } from './summaries.js';
import { visits } from './visits.js';
import { titles } from './titles.js';
import { places } from './places.js';

const messages = orderedRows(places);
const volumes = orderedRows(titles).map(([ar, en, ask, request, hint]) => ({
  ar,
  en,
  letter: { ar: ask, en: request },
  hint,
}));
const visitors = orderedRows(visits);
function pickThree(pool, correct, night) {
  const wrong = mix(
    pool.filter((c) => c !== correct),
    night + ':other'
  ).slice(0, 2);
  return mix([correct, ...wrong], night + ':choices');
}
export const carts = tellNights({
  id: CARTS,
  teller: 'Dima',
  world: 'CARTS',
  parts: [gate, bridge, mill, yard, inn, hall],
  summaries,
  prepare({ i, night, reply }) {
    const [offset, ar, en] = messages[i],
      start = cartsInOrder[i],
      destination = start + Number(offset);
    const clue = { ar, en },
      volume = volumes[i];
    const from = plates[start - 1],
      to = plates[destination - 1];
    const title = {
      ar: 'أَيُّ كِتَابٍ جَاءَ فِي هَذِهِ الْعَرَبَةِ؟',
      en: 'Which book came on this cart?',
      task: 'Read the catalogue · Cart ' + start,
      page: 0,
      hint: volume.hint,
      answer: volume.ar,
      choices: pickThree(volumes.slice(i - (i % 4), i - (i % 4) + 4), volume, night + ':shelf'),
      traceLabel: 'The catalogue card',
      evidence: [
        { citation: from.en, line: from },
        { citation: 'Reader’s request', line: volume.letter },
      ],
    };
    const slip = {
      ar: 'أَيَّةُ عَرَبَةٍ تَلَقَّتِ الرِّسَالَةَ؟',
      en: 'Which cart received the message?',
      page: 1,
      task: 'Malik’s delivery · Cart ' + destination,
      hint: 'Use the brass number plates in Dima’s register to read the arrival number.',
      answer: to.ar,
      choices: pickThree(
        plates.filter((p) => Math.abs(p.number - destination) <= 3),
        to,
        night + ':plate'
      ),
      traceLabel: 'The message route',
      evidence: [
        { citation: 'Start · ' + from.en, line: from },
        { citation: 'Message', line: clue },
        { citation: 'Finish · ' + to.en, line: to },
      ],
    };
    return {
      start,
      destination,
      volume,
      clue,
      tasks: [title, slip, reply(visitors[i], 8, 'Answer the traveller')],
    };
  },
});
