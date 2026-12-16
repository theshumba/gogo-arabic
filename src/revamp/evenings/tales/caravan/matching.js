import { mix } from '../../../study/text.js';
import { CARAVAN } from '../../serialLog.js';
import { caravan } from './index.js';

// Each finished set of six return slips opens a different sorting task.
// This order is part of the save format. Two matches per passenger.
const order = [
  3, 0, 2, 5, 1, 4, 9, 6, 11, 7, 10, 8, 16, 14, 17, 15, 12, 13, 19, 22, 21, 18, 23, 20,
];
const table = [
  ['trade', 'cargo', 'name'],
  ['reason', 'name', 'cargo'],
  ['cargo', 'name', 'reason'],
  ['cargo', 'reason', 'trade'],
];
export const headings = {
  trade: 'Trade',
  name: 'Traveller',
  reason: 'Reason for leaving',
  cargo: 'Left behind',
};
export const letters = [
  {
    speaker: 'Sumayya',
    ar: 'عَلَّقَ بَاسِمٌ لَوْحَ النَّخْلَةِ عِنْدَ بَابِ عُمَرَ. وَصَلَتْ رِسَالَتُهُ الْيَوْمَ قَبْلَ أَنْ يَصِلَ هُوَ مِنَ الْبُسْتَانِ.',
    en: 'Basim hung the palm sign by Omar’s door. His letter got there today before he got back from the orchard.',
  },
  {
    speaker: 'Adnan',
    ar: 'صَارَ لِلْقَارِبِ دَفْتَرَانِ. أَدْخَلَتْ نَجْوَى اسْمِي فِيهِمَا مَرَّتَيْنِ، مَرَّةً رَاكِبًا وَمَرَّةً مَلَّاحًا.',
    en: 'The boat has two books now. Najwa entered my name twice, once as a passenger and once as a sailor.',
  },
  {
    speaker: 'Lubna',
    ar: 'وَضَعْنَا الْمَقَاعِدَ تَحْتَ السَّقْفِ الْجَدِيدِ. فِي كُلِّ حَلْقَةٍ عَصًا إِلَّا وَاحِدَةً، فَقَدْ عَلَّقَ فِيهَا صَبِيٌّ قُبَّعَتَهُ.',
    en: 'We put the benches under the new roof. Every loop holds a stick except one. A boy hung his hat in it.',
  },
  {
    speaker: 'Rashid',
    ar: 'سَأَلَنِي تِلْمِيذٌ مَتَى تَخْرُجُ الْقَافِلَةُ التَّالِيَةُ. قُلْتُ: حِينَ تَجِدُ مَنْ يُرْشِدُهَا. فَوَضَعَ عَلَى الْحَبْلِ رُقْعَتَيْنِ، وَاحِدَةً لَهُ وَوَاحِدَةً لَكَ.',
    en: 'A pupil asked when the next caravan would leave. “When it finds a guide.” He put two patches on the cord. One for him and one for you.',
  },
];
export const available = (file) => Math.floor(file.marks.length / 6) * 12;
export function nextMatch(file) {
  const at = file.packed ?? 0;
  if (at >= available(file)) return null;
  const slot = Math.floor(at / 2),
    batch = Math.floor(at / 12),
    book = caravan[order[slot]];
  const fields = table[batch],
    half = at % 2,
    field = fields[half + 1];
  const face = fields.slice(0, half + 1);
  const target = book.passenger[field];
  const choices = mix(
    order.slice(slot, 6 * batch + 6).map((i) => caravan[i].passenger[field]),
    'pack-' + at
  );
  return { batch, half, slot, book, face, field, target, choices };
}
export function match(log, value) {
  const file = log.series?.[CARAVAN],
    next = file && nextMatch(file);
  if (!next || next.target.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [CARAVAN]: { ...file, packed: (file.packed ?? 0) + 1 } },
  };
}
