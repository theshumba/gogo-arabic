import { COURTESY, courtesyLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { silk } from './silk.js';
import { tree } from './tree.js';
import { chairs } from './chairs.js';
import { ledger } from './ledger.js';
import { cart } from './cart.js';
import { tea } from './tea.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['مَحْمُودٌ', 'Mahmoud'],
    ['بَائِعَةُ الْخَيْطِ', 'Thread seller'],
    ['الصَّدِيقَانِ', 'Both friends'],
    ['هِلَالٌ', 'Hilal'],
  ],
  [
    ['الرَّسُولُ', 'Messenger'],
    ['نَعِيمَةُ', 'Naima'],
    ['الصَّدِيقَانِ', 'Both friends'],
    ['زِيَادٌ', 'Ziyad'],
  ],
  [
    ['مَحْمُودٌ', 'Mahmoud'],
    ['أَمِينَةُ الْمَجْلِسِ', 'Secretary'],
    ['زِيَادٌ', 'Ziyad'],
    ['هِلَالٌ', 'Hilal'],
  ],
  [
    ['فِي الْيَمِينِ', 'Right'],
    ['فِي الْيَسَارِ', 'Left'],
    ['فِي الْعَمُودَيْنِ', 'Both columns'],
    ['خَارِجَ الدَّفْتَرِ', 'Outside the ledger'],
  ],
  [
    ['رَجُلٌ وَاحِدٌ', 'One man'],
    ['اِثْنَانِ', 'Two people'],
    ['جَمَاعَةٌ', 'A group'],
    ['اِمْرَأَةٌ وَاحِدَةٌ', 'One woman'],
  ],
  [
    ['اِسْتِئْذَانٌ', 'Asking permission'],
    ['طَلَبُ خِدْمَةٍ', 'Requesting a favour'],
    ['تَذْكِيرٌ بِالْمَاضِي', 'Recalling the past'],
    ['أَدَاءُ حَقٍّ', 'Paying a due'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: COURTESY,
  teller: 'Hilal',
  parts: [silk, tree, chairs, ledger, cart, tea],
  summaries,
  watch,
  answers,
  field: 'honours',
  limit: courtesyLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: courtesy, next: nextHonour, record: creditHonour } = volume;
