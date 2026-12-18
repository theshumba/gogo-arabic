// The pictures already on Sanaa's board do double duty at the hatch.
// The tray is the whole order. The six spoons are one bowl of filling.
export const stations = [
  {
    name: 'Trays',
    part: 1,
    question: 'Set out five trays. How many plates on each?',
    items: [
      {
        label: 'Six',
        ar: 'عَلَى كُلِّ صِينِيَّةٍ سِتَّةُ أَطْبَاقٍ.',
        en: 'Six plates on each tray.',
      },
      {
        label: 'Ten',
        ar: 'عَلَى كُلِّ صِينِيَّةٍ عَشَرَةُ أَطْبَاقٍ.',
        en: 'Ten plates on each tray.',
      },
      {
        label: 'Eight',
        ar: 'عَلَى كُلِّ صِينِيَّةٍ ثَمَانِيَةُ أَطْبَاقٍ.',
        en: 'Eight plates on each tray.',
      },
    ],
  },
  {
    name: 'Filling',
    part: 2,
    question: 'Use six spoons in each bowl. Choose beans first, then dressing.',
    items: [
      {
        label: '4 and 2',
        ar: 'لِلْفُولِ أَرْبَعُ مَلَاعِقَ وَلِلصَّلْصَةِ مِلْعَقَتَانِ.',
        en: 'Four spoons of beans and two of dressing.',
      },
      {
        label: '2 and 4',
        ar: 'لِلْفُولِ مِلْعَقَتَانِ وَلِلصَّلْصَةِ أَرْبَعُ مَلَاعِقَ.',
        en: 'Two spoons of beans and four of dressing.',
      },
      {
        label: '3 and 3',
        ar: 'لِلْفُولِ ثَلَاثُ مَلَاعِقَ وَلِلصَّلْصَةِ مِثْلُهَا.',
        en: 'Three spoons of each.',
      },
    ],
  },
  {
    name: 'Fold',
    part: 0,
    question: 'What shape should the bread have when it leaves the kitchen?',
    items: [
      { label: 'Two ends', ar: 'اُتْرُكْ طَرَفَيْنِ مَفْتُوحَيْنِ.', en: 'Leave two ends open.' },
      {
        label: 'Window',
        ar: 'دَعْ فِي الْوَسَطِ شُبَّاكًا صَغِيرًا.',
        en: 'Leave a little window in the centre.',
      },
      {
        label: 'Closed',
        ar: 'اِجْمَعِ الْأَطْرَافَ الْأَرْبَعَةَ حَتَّى لَا يَظْهَرَ الْفُولُ.',
        en: 'Bring the four points together to hide the beans.',
      },
    ],
  },
];

export const customers = [
  {
    name: 'Ruqayya’s caravan',
    answer: [2, 0, 1],
    ar: 'مَعِي أَرْبَعُونَ مُسَافِرًا. نُحِبُّ مِنَ الْفُولِ ضِعْفَ مَا نَأْخُذُ مِنَ الصَّلْصَةِ. وَلْيَبْقَ شُبَّاكٌ لِلزَّيْتِ.',
    en: 'Forty travellers. Twice as much bean filling as dressing. Keep a window for the oil.',
    after:
      'The boy who counts the plates sits beside the driver. His job on this trip is to count wheels.',
  },
  {
    name: 'At the well',
    answer: [0, 2, 2],
    ar: 'عِنْدَ الْبِئْرِ ثَلَاثُونَ ضَيْفًا. سَاوِ بَيْنَ الْفُولِ وَالصَّلْصَةِ وَأَغْلِقِ الرَّغِيفَ لِئَلَّا يَدْخُلَ الرَّمْلُ.',
    en: 'Thirty guests at the well. Equal beans and dressing. Close the bread to keep out the sand.',
    after: 'Hind sets down a clean cloth in the shade. A tiny hand darts out from under the bench.',
  },
  {
    name: 'Five school tables',
    answer: [1, 1, 0],
    ar: 'عِنْدَ كُلِّ مَائِدَةٍ مِنَ الْمَوَائِدِ الْخَمْسِ عَشَرَةُ تَلَامِيذَ. طَلَبُوا مِلْعَقَتَيْنِ مِنَ الْفُولِ فِي كُلِّ وِعَاءٍ وَأَنْ يَبْقَى طَرَفَانِ مَفْتُوحَيْنِ.',
    en: 'Ten pupils at each of five tables. Two spoons of beans per bowl. They want two ends left open.',
    after: 'On the way to school an argument breaks out about which end to eat first.',
  },
  {
    name: 'The extra places',
    answer: [1, 0, 2],
    ar: 'كَانُوا أَرْبَعِينَ فَجَاءَ عَشَرَةٌ آخَرُونَ. لِلصَّلْصَةِ ثُلُثُ الْمَلَاعِقِ، وَالْخُبْزُ لِطَرِيقٍ طَوِيلٍ. لَا تَدَعْ فِيهِ فَتْحَةً.',
    en: 'There were forty. Ten more have arrived. One third of the spoons are for dressing. A long road ahead. Leave no opening.',
    after:
      'The extra ten are the teachers. One spends lunch working out how many spoonfuls everyone ate.',
  },
  {
    name: 'By the springs',
    answer: [2, 1, 1],
    ar: 'عِنْدَ كُلِّ عَيْنٍ مِنَ الْعُيُونِ الْخَمْسِ أَرْبَعَةُ أَزْوَاجٍ مِنَ الضُّيُوفِ. زِدِ الصَّلْصَةَ عَلَى الْفُولِ بِمِلْعَقَتَيْنِ وَافْتَحْ فِي الرَّغِيفِ عَيْنًا صَغِيرَةً.',
    en: 'Four pairs of guests at each of five springs. Two more spoons of dressing than beans. Make a little opening like a spring.',
    after:
      'An empty cup sits on the edge of the water. Othman asks whether that means a sixth spring.',
  },
  {
    name: 'The last ferry',
    answer: [0, 2, 0],
    ar: 'بَقِيَ مِنَ الْخَمْسِينَ ثَلَاثُونَ عَلَى الرَّصِيفِ. نِصْفُ مَا فِي الْوِعَاءِ فُولٌ، وَفِي كُلِّ رَغِيفٍ طَرَفٌ مَفْتُوحٌ مِنْ كُلِّ جَانِبٍ مِنَ الْجَانِبَيْنِ.',
    en: 'Of fifty people, thirty are still on the quay. Half the bowl is beans. Leave one open end on each side.',
    after:
      'Othman takes the trays down to the ferry. The tea man holds the door with his heel. Your turn to order.',
  },
];
export function serve(order, selection) {
  for (let i = 0; i < stations.length; i++) {
    const p = selection[i];
    if (!Number.isInteger(p) || p < 0 || p >= 3)
      return { at: i, feedback: 'Choose one way to prepare this part.' };
    if (p !== order.answer[i]) {
      const help = [
        'That gives us ' + [30, 50, 40][p] + ' plates. Count the people again. We use five trays.',
        'There are ' +
          [4, 2, 3][p] +
          ' spoons of beans and ' +
          [2, 4, 3][p] +
          ' of dressing. Check which ingredient the guest names first.',
        [
          'The beans can still fall out at either end.',
          'There’s a small square showing the beans.',
          'All the beans are hidden.',
        ][p] + ' Read the last part of the order again.',
      ];
      return { at: i, feedback: help[i] };
    }
  }
  return { at: -1, feedback: order.after };
}
export function slip(selection) {
  if (
    !Array.isArray(selection) ||
    selection.length !== stations.length ||
    stations.some(({ items }, i) => !Number.isInteger(selection[i]) || !items[selection[i]])
  )
    return null;
  return [
    { ar: 'خَمْسُ صَوَانٍ مِنْ مَطْبَخِ سَنَاءَ', en: 'Five trays from Sanaa’s kitchen' },
    ...stations.map((s, i) => s.items[selection[i]]),
  ];
}
