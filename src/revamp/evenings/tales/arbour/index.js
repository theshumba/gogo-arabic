import { ARBOUR, arbourLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { wind } from './wind.js';
import { seeds } from './seeds.js';
import { cords } from './cords.js';
import { water } from './water.js';
import { strips } from './strips.js';
import { plan } from './plan.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['الشَّمَالُ', 'North'],
    ['الشَّرْقُ', 'East'],
    ['الْجَنُوبُ', 'South'],
    ['الْغَرْبُ', 'West'],
  ],
  [
    ['فَوْقَ', 'Above'],
    ['بَيْنَ', 'Between'],
    ['تَحْتَ', 'Under'],
    ['وَرَاءَ', 'Behind'],
  ],
  [
    ['اِثْنَانِ', 'Two'],
    ['ثَلَاثَةٌ', 'Three'],
    ['أَرْبَعَةٌ', 'Four'],
    ['خَمْسَةٌ', 'Five'],
  ],
  [
    ['الْعَيْنُ', 'Spring'],
    ['الْمَفْرِقُ', 'Fork'],
    ['حَوْضُ الرَّيْحَانِ', 'Basil bed'],
    ['الْمَصْرِفُ', 'Outlet'],
  ],
  [
    ['الْأَخْضَرُ', 'Green'],
    ['الْبَنَفْسَجِيُّ', 'Violet'],
    ['الْأَزْرَقُ', 'Blue'],
    ['الْأَحْمَرُ', 'Red'],
  ],
  [
    ['الْأَلِفُ', 'Alif'],
    ['الْبَاءُ', 'Bā’'],
    ['الْفَتْحَةُ', 'Fatḥa'],
    ['تَنْوِينُ الضَّمِّ', 'Double ḍamma'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: ARBOUR,
  teller: 'Naima',
  parts: [wind, seeds, cords, water, strips, plan],
  summaries,
  watch,
  answers,
  field: 'plots',
  limit: arbourLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: arbour, next: nextPlot, record: plantPlot } = volume;
