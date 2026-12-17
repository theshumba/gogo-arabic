import { LETTERS, letterLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
export const hours = [
  ['عِنْدَ الْفَجْرِ', 'At dawn'],
  ['فِي الصَّبَاحِ', 'In the morning'],
  ['عِنْدَ الظُّهْرِ', 'At noon'],
  ['بَعْدَ الْعَصْرِ', 'In late afternoon'],
].map(([ar, en]) => ({ ar, en }));
// Days on the roof. Each job can take one of its listed hours.
// Keep the same clock for a child taking the story up after a gap.
const plans = [
  [
    'A quiet return',
    [
      [
        '13',
        'حَمْلُ الْكُرْسِيِّ إِلَى السَّطْحِ',
        'Carry the chair upstairs',
        'إِمَّا فِي الصَّبَاحِ وَإِمَّا بَعْدَ الْعَصْرِ.',
        'Either morning or late afternoon.',
      ],
      [
        '12',
        'قِيَاسُ الْخَطَّيْنِ فِي الْغُبَارِ',
        'Measure the lines in the dust',
        'بَعْدَ الْفَجْرِ وَقَبْلَ الْعَصْرِ.',
        'After dawn and before late afternoon.',
      ],
      [
        '01',
        'عَدُّ النُّجُومِ الْبَاقِيَةِ',
        'Count the remaining stars',
        'عِنْدَ الْفَجْرِ أَوْ فِي الصَّبَاحِ.',
        'At dawn or in the morning.',
      ],
      [
        '1',
        'تَسَلُّمُ الْكُرْسِيِّ مِنَ النَّجَّارِ',
        'Collect the chair from the carpenter',
        'فِي الصَّبَاحِ فَقَطْ.',
        'Only in the morning.',
      ],
    ],
  ],
  [
    'A little water',
    [
      [
        '02',
        'وَزْنُ التَّمْرِ',
        'Weigh the dates',
        'إِمَّا عِنْدَ الْفَجْرِ وَإِمَّا عِنْدَ الظُّهْرِ.',
        'Either at dawn or at noon.',
      ],
      [
        '3',
        'تَسْلِيمُ السَّاعَةِ إِلَى الْجِيرَانِ',
        'Deliver the clock to the neighbours',
        'بَعْدَ الْعَصْرِ وَحْدَهُ.',
        'Late afternoon only.',
      ],
      [
        '012',
        'غَسْلُ الْوِعَاءِ الْكَبِيرِ',
        'Wash the big bowl',
        'فِي أَيِّ وَقْتٍ قَبْلَ الْعَصْرِ.',
        'Any time before late afternoon.',
      ],
      [
        '23',
        'فَحْصُ السَّاعَتَيْنِ',
        'Check both clocks',
        'لَا تَبْدَأْ قَبْلَ الظُّهْرِ.',
        'Start no earlier than noon.',
      ],
    ],
  ],
  [
    'A visit behind the screens',
    [
      [
        '03',
        'رَصْدُ الْقَمَرِ',
        'Observe the moon',
        'فِي أَوَّلِ مَوْعِدٍ أَوْ فِي آخِرِ مَوْعِدٍ.',
        'The very first or very last time.',
      ],
      [
        '013',
        'رَدُّ الْمِنْدِيلِ إِلَى صَاحِبَتِهِ',
        'Return the cloth to its owner',
        'أَيُّ وَقْتٍ إِلَّا الظُّهْرَ.',
        'Any time except noon.',
      ],
      [
        '0',
        'إِعْدَادُ الْعَجِينِ',
        'Prepare the dough',
        'عِنْدَ الْفَجْرِ وَلَا تَتَأَخَّرْ.',
        'At dawn and no later.',
      ],
      [
        '23',
        'لَفُّ الْخَشَبَةِ بِقِطْعَةِ قُمَاشٍ',
        'Wrap the wood in cloth',
        'عِنْدَ الظُّهْرِ أَوْ بَعْدَ الْعَصْرِ.',
        'At noon or in late afternoon.',
      ],
    ],
  ],
  [
    'Reading the wind',
    [
      [
        '2',
        'قِرَاءَةُ جِهَةِ الرِّيحِ',
        'Read the wind direction',
        'فِي مُنْتَصَفِ النَّهَارِ.',
        'At midday.',
      ],
      [
        '12',
        'رَبْطُ الْخَيْطِ فِي الْعَمُودِ',
        'Tie thread to the post',
        'لَا عِنْدَ الْفَجْرِ وَلَا بَعْدَ الْعَصْرِ.',
        'Neither at dawn nor late in the afternoon.',
      ],
      [
        '123',
        'مُرَاجَعَةُ الدَّفْتَرِ',
        'Review the notebook',
        'لَيْسَ فِي الْمَوْعِدِ الْأَوَّلِ.',
        'Any time except the first.',
      ],
      ['01', 'نَشْرُ الْغَسِيلِ', 'Hang up the washing', 'قَبْلَ الظُّهْرِ.', 'Before noon.'],
    ],
  ],
  [
    'A sky for a pocket',
    [
      [
        '02',
        'قِيَاسُ الدَّائِرَةِ',
        'Measure the circle',
        'عِنْدَ الْفَجْرِ أَوْ عِنْدَ الظُّهْرِ.',
        'At dawn or at noon.',
      ],
      [
        '123',
        'تَجْرِبَةُ الْخَرِيطَةِ بِاللَّمْسِ',
        'Try reading the chart by touch',
        'فِي أَيِّ مَوْعِدٍ بَعْدَ الْفَجْرِ.',
        'Any time after dawn.',
      ],
      [
        '2',
        'تَمْرِيرُ الْخَيْطِ فِي الْقُمَاشِ',
        'Thread the cloth',
        'عِنْدَ الظُّهْرِ لَا غَيْرُ.',
        'At noon only.',
      ],
      [
        '012',
        'رَسْمُ النُّقَطِ بِالْحِبْرِ',
        'Mark the dots in ink',
        'قَبْلَ الْعَصْرِ.',
        'Before late afternoon.',
      ],
    ],
  ],
  [
    'Seven stars, two chairs',
    [
      [
        '13',
        'تَرْتِيبُ الْكَرَاسِيِّ',
        'Arrange chairs',
        'فِي الصَّبَاحِ أَوْ بَعْدَ الْعَصْرِ.',
        'Morning or late afternoon.',
      ],
      [
        '013',
        'رَصْدُ آخِرِ نَجْمٍ',
        'Observe the last star',
        'لَا يَكُونُ ذَلِكَ عِنْدَ الظُّهْرِ.',
        'Any time except noon.',
      ],
      [
        '3',
        'دَرْسُ الْخَرِيطَةِ',
        'The map lesson',
        'عِنْدَ آخِرِ مَوْعِدٍ.',
        'At the last appointment.',
      ],
      [
        '12',
        'كِتَابَةُ الدَّعْوَةِ',
        'Write the invitation',
        'بَعْدَ الْفَجْرِ وَقَبْلَ الْعَصْرِ.',
        'After dawn and before late afternoon.',
      ],
    ],
  ],
];
function arrangements(jobs, i = 0) {
  if (!jobs.length) return [[]];
  return jobs.flatMap((job) =>
    job.when.includes(String(i))
      ? arrangements(
          jobs.filter((j) => j !== job),
          i + 1
        ).map((tail) => [job, ...tail])
      : []
  );
}
export const days = plans.map(([title, rows]) => {
  const jobs = rows.map(([when, ar, en, clue, meaning], id) => ({
    id,
    when,
    ar,
    en,
    clue: { ar: clue, en: meaning },
  }));
  const options = arrangements(jobs);
  if (options.length !== 1) throw Error('Ambiguous day ' + title);
  return { title, order: options[0] };
});
export function nextJob(file) {
  const cursor = file.scheduled ?? 0;
  if (cursor >= letterLimit(file)) return null;
  const i = cursor % 4;
  const { title, order } = days[Math.floor(cursor / 4)];
  return { cursor, i, title, order, next: order[i], choices: mix(order.slice(i), 'jobs' + cursor) };
}
export function schedule(log, cursor, id) {
  const file = log.series?.[LETTERS],
    work = file && nextJob(file);
  if (!work || work.cursor !== cursor || work.next.id !== id) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [LETTERS]: { ...file, scheduled: cursor + 1 } },
  };
}
