import { DEPUTY, deputyLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { ribbon } from './ribbon.js';
import { packet } from './packet.js';
import { seal } from './seal.js';
import { bridge } from './bridge.js';
import { counting } from './counting.js';
import { desks } from './desks.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['نَعَمْ', 'Yes'],
    ['لَا', 'No'],
    ['لَاحِقًا', 'Later'],
    ['سُؤَالٌ', 'A question'],
  ],
  [
    ['مُوَافَقَةٌ', 'Accepting'],
    ['رَفْضٌ', 'Refusing'],
    ['تَأْجِيلٌ', 'Postponing'],
    ['اِسْتِفْسَارٌ', 'Enquiring'],
  ],
  [
    ['أَذِنَ لَهُ.', 'Gave permission.'],
    ['اِمْتَنَعَ عَنِ الْإِذْنِ.', 'Declined permission.'],
    ['أَرْجَأَ الْحَدِيثَ.', 'Put off talking.'],
    ['سَأَلَ عَنْ شَيْءٍ.', 'Asked about something.'],
  ],
  [
    ['قَالَ إِنَّ ذَلِكَ جَائِزٌ.', 'He said it was allowed.'],
    ['قَالَ إِنَّهُ لَا يَسْمَحُ بِهِ.', 'He said he wouldn’t allow it.'],
    ['طَلَبَ تَأْخِيرَ الْحُكْمِ.', 'He asked to delay judgement.'],
    ['سَأَلَ إِنْ كَانَ اللِّقَاءُ مُمْكِنًا.', 'He asked whether a meeting was possible.'],
  ],
  [
    ['قَبُولٌ بِشَرْطٍ', 'Acceptance with a condition'],
    ['نَفْيُ الْمُوَافَقَةِ', 'Denial of approval'],
    ['اِنْتِظَارٌ قَبْلَ الْفَصْلِ', 'Delay before judgement'],
    ['طَلَبُ مَعْلُومَةٍ', 'Request for information'],
  ],
  [
    ['صَدَرَ الْإِذْنُ.', 'Permission has been granted.'],
    ['رُفِضَ الْمَكَانُ.', 'The site has been rejected.'],
    ['تَأَخَّرَ التَّسْجِيلُ.', 'Recording has been put off.'],
    ['يَنْتَظِرُ رَأْيَهُمْ.', 'He awaits their opinion.'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: DEPUTY,
  teller: 'Wafiq',
  parts: [ribbon, packet, seal, bridge, counting, desks],
  summaries,
  watch,
  answers,
  field: 'rulings',
  limit: deputyLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: deputy, next: nextRuling, record: noteRuling } = volume;
