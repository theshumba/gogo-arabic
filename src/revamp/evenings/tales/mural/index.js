import { MURAL, muralLimit } from '../../serialLog.js';
import { royalReading } from '../royalReading.js';
import { line } from '../shortSerial.js';
import { chalk } from './chalk.js';
import { queue } from './queue.js';
import { plates } from './plates.js';
import { counter } from './counter.js';
import { garden } from './garden.js';
import { opening } from './opening.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { watch } from './watch.js';
export const readings = [
  [
    ['إِذْنٌ بِالدُّخُولِ', 'Permission to enter'],
    ['عَوْنٌ فِي الْحَمْلِ', 'Help carrying something'],
    ['تَبْلِيغُ خَبَرٍ', 'Pass on news'],
    ['إِرْشَادٌ إِلَى الطَّرِيقِ', 'Directions'],
  ],
  [
    ['تَفَضَّلِي بِالدُّخُولِ.', 'Do come in.'],
    ['سَأَرْفَعُهُ عَنْكِ.', 'I’ll lift it for you.'],
    ['سَأُبَلِّغُهَا.', 'I’ll tell her.'],
    ['سَأَدُلُّكِ عَلَى الْمَكَانِ.', 'I’ll show you the way there.'],
  ],
  [
    ['هَلْ يَجُوزُ لِي أَنْ أَدْخُلَ؟', 'May I go in?'],
    ['هَلْ تُخَفِّفِينَ عَنِّي هَذَا الْحِمْلَ؟', 'Will you lighten this load for me?'],
    ['هَلْ تَنْقُلِينَ جَوَابِي إِلَيْهَا؟', 'Will you take my answer to her?'],
    ['مِنْ أَيْنَ أَصِلُ إِلَيْهِمْ؟', 'Which way do I reach them?'],
  ],
  [
    ['بَابُ الْإِذْنِ', 'Permissions'],
    ['بَابُ الْمُسَاعَدَةِ فِي الْحَمْلِ', 'Carrying assistance'],
    ['بَابُ الرَّسَائِلِ', 'Correspondence'],
    ['بَابُ الطُّرُقِ', 'Routes'],
  ],
  [
    ['الْمَطْلُوبُ إِذْنٌ بِالْمُرُورِ.', 'They need permission to pass.'],
    ['الْمَطْلُوبُ يَدٌ أُخْرَى لِلرَّفْعِ.', 'They need another hand to lift something.'],
    ['الْمَطْلُوبُ رَسُولٌ.', 'They need a messenger.'],
    ['الْمَطْلُوبُ دَلِيلٌ.', 'They need a guide.'],
  ],
  [
    ['آذَنُ لَهُ بِالْمُرُورِ.', 'I’ll allow him through.'],
    ['أَحْمِلُ مَعَهَا.', 'I’ll help her carry it.'],
    ['أَنْقُلُ الْخَبَرَ إِلَيْهِ.', 'I’ll pass the news on to him.'],
    ['أَدُلُّهُ عَلَى الطَّرِيقِ.', 'I’ll show him the way.'],
  ],
].map((chapter) => chapter.map(line));
export const volume = royalReading({
  id: MURAL,
  teller: 'Badia',
  parts: [chalk, queue, plates, counter, garden, opening],
  summaries,
  watch,
  answers,
  field: 'requests',
  limit: muralLimit,
  categories: (number) => readings[Math.floor((number - 1) / 4)],
});
export const { nights: mural, next: nextVisitor, record: enterVisitor } = volume;
