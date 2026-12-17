import { TONGUES, tonguesLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { letters } from './letters.js';
import { bridge } from './bridge.js';
import { screen } from './screen.js';
import { fountain } from './fountain.js';
import { versions } from './versions.js';
import { agreement } from './agreement.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['أَهْلُ الْبَسَاتِينِ', 'Growers'],
    ['أَهْلُ الْقَوَارِبِ', 'Boat crews'],
    ['جُمَانَةُ', 'Jumana'],
    ['كَبِيرُ الْكُتَّابِ', 'Head clerk'],
  ],
  [
    ['عِنْدَ الْفَطُورِ', 'At breakfast'],
    ['بَعْدَ الْفَطُورِ وَقَبْلَ الظُّهْرِ', 'After breakfast, before noon'],
    ['عِنْدَ الظُّهْرِ', 'At noon'],
    ['بَعْدَ الْغَدَاءِ', 'After lunch'],
  ],
  [
    ['شَرْطٌ', 'A condition'],
    ['اِعْتِرَافٌ', 'An admission'],
    ['طَلَبٌ', 'A request'],
    ['تَمَنٍّ', 'A wish'],
  ],
  [
    ['أَمْرٌ', 'Instruction'],
    ['نَهْيٌ', 'Prohibition'],
    ['إِخْبَارٌ عَنِ الْمُسْتَقْبَلِ', 'Future action'],
    ['وَصْفُ الْحَالِ', 'Present observation'],
  ],
  [
    ['نَقْلُ الْمَعْنَى', 'Meaning kept'],
    ['زِيَادَةٌ', 'Addition'],
    ['حَذْفٌ', 'Omission'],
    ['كَلَامُهَا الْخَاصُّ', 'Her own words'],
  ],
  [
    ['ذَوَاتُ النُّقَطِ الْمَمْلُوءَةُ', 'Dotted and full'],
    ['ذَوَاتُ النُّقَطِ الْفَارِغَةُ', 'Dotted and empty'],
    ['سَلَّاتٌ مَمْلُوءَةٌ بِلَا نُقَطٍ', 'Full without dots'],
    ['لَا سَلَّاتٍ', 'No baskets'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: TONGUES,
  teller: 'Jumana',
  parts: [letters, bridge, screen, fountain, versions, agreement],
  summaries,
  watch,
  answers,
  field: 'versions',
  limit: tonguesLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: tongues, next: nextVersion, record: compareVersion } = volume;
