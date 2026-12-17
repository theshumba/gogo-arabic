import { RESERVED, reservedLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { chair } from './chair.js';
import { lens } from './lens.js';
import { rail } from './rail.js';
import { hall } from './hall.js';
import { joiner } from './joiner.js';
import { table } from './table.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['الْخَيْطُ', 'Thread'],
    ['الدَّفْتَرُ', 'Inventory'],
    ['الدُّرْجُ', 'Drawer'],
    ['الطَّبَاشِيرُ', 'Chalk'],
  ],
  [
    ['كَلَامُهُ', 'His speech'],
    ['لِمَنْ', 'For whom'],
    ['يُسْمَعْ', 'Be heard'],
    ['لَمْ', 'Did not'],
  ],
  [
    ['قُمْتُ', 'I stood up'],
    ['سَكَتُّ', 'I fell silent'],
    ['حَضَرْتُ', 'I attended'],
    ['رَأَيْتُ', 'I saw'],
  ],
  [
    ['إِلَى الْيَمِينِ', 'To the right'],
    ['خَلْفَ هِنْدٍ', 'Behind Hind'],
    ['فِي الْوَسَطِ', 'In the middle'],
    ['فِي الْمَمَرِّ', 'In the corridor'],
  ],
  [
    ['الطَّبَاشِيرُ', 'Chalk'],
    ['الْوَرَقُ', 'Paper'],
    ['الْخَشَبُ', 'Wood'],
    ['النُّحَاسُ', 'Brass'],
  ],
  [
    ['هِنْدٌ', 'Hind'],
    ['مَنْصُورٌ', 'Mansour'],
    ['أَمِينُ الْخِزَانَةِ', 'Storekeeper'],
    ['النَّجَّارُ', 'Joiner'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: RESERVED,
  teller: 'Rashida',
  parts: [chair, lens, rail, hall, joiner, table],
  summaries,
  watch,
  answers,
  field: 'findings',
  limit: reservedLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: reserved, next: nextFinding, record: enterFinding } = volume;
