import { pieces } from './pieces.js';
import { mix } from '../../../study/text.js';
import { SLATE } from '../../serialLog.js';
import { slate } from './index.js';

export const pages = [
  [
    'سَلْمَى',
    'Salma',
    'لَكَ الْآنَ سِتَّةُ أَسْئِلَةٍ. لَوْ رَأَيْتُهَا ذَاتَ صَبَاحٍ لَمَا حَمَلْتُ الْقَصْعَةَ وَحْدِي. لَسَأَلْتُ: مَنْ يُسَاعِدُنِي؟',
    'You have six questions now. If I’d seen them that morning I wouldn’t have carried the basin on my own. I’d have asked, Who’ll help me?',
  ],
  [
    'صَاحِبُ الطَّائِرَةِ',
    'The kite owner',
    'أَرْسَلْتُ سُؤَالَكَ إِلَى صَاحِبِ النَّافِذَةِ عَلَى ذَيْلِ طَائِرَتِي. أَجَابَنِي بِأَنْ رَبَطَ مِنْدِيلًا أَبْيَضَ بِالْمِصْرَاعِ. هُوَ الْآنَ يَرَانِي.',
    'I sent your question to the man at the window on my kite’s tail. He tied a white cloth to the shutter in reply. He can see me now.',
  ],
  [
    'ابْنُ الْخَبَّازِ',
    'The baker’s son',
    'وَضَعْتُ أَسْئِلَتَكَ تَحْتَ الصِّينِيَّةِ. قَرَأَهَا أَبِي وَقَالَ: سَنَزِنُ الْأَرْغِفَةَ بَعْدَ الْخَبْزِ أَيْضًا. فَقَدْ يَخْرُجُ مِنْهَا مَاءٌ فِي الْفُرْنِ.',
    'I put your questions under the tray. My father read them. We’ll weigh the loaves after baking as well, he said. They can lose water in the oven.',
  ],
  [
    'طَارِقٌ',
    'Tariq',
    'تَعَلَّمْتُ عِنْدَ مِظَلَّتِي أَنْ أَتْرُكَ سَطْرًا بَعْدَ كُلِّ سُؤَالٍ. أَحْيَانًا يَكْفِي السَّطْرُ لِلْجَوَابِ. وَأَحْيَانًا يَكْتُبُ فِيهِ أَحَدُ التَّلَامِيذِ سُؤَالًا أَحْسَنَ.',
    'At my stall I learned to leave a line after every question. Sometimes the answer fits the line. Sometimes a pupil writes a better question there.',
  ],
].map(([who, name, ar, en]) => ({ who, name, ar, en }));
// A short line on every visit, three correct pieces to file one question.
// Shuffle only within a finished block. Visitors from later nights never appear.
const order = [
  3, 1, 6, 2, 4, 5, 9, 12, 7, 11, 10, 8, 16, 14, 18, 13, 15, 17, 20, 22, 19, 21, 23, 24,
];
export const limit = (file) => Math.floor(file.marks.length / 6) * 18;
export function nextLine(file) {
  const written = file.written ?? 0;
  if (written >= limit(file)) return null;
  const slot = Math.floor(written / 3),
    unit = written % 3,
    batch = Math.floor(slot / 6);
  const book = slate[order[slot] - 1],
    { strips } = book.visitor;
  const earlier = strips.slice(0, unit);
  const choices = [strips[unit], ...pieces[book.number - 1][unit]];
  return {
    unit,
    slot,
    batch,
    book,
    earlier,
    answer: strips[unit].ar,
    choices: mix(choices, book.id + ':write' + unit),
  };
}
export function writePiece(log, value) {
  const file = log.series?.[SLATE],
    next = file && nextLine(file);
  if (!next || next.answer !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [SLATE]: { ...file, written: (file.written ?? 0) + 1 } },
  };
}
