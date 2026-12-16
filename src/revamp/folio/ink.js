// Original margin stories. These are written drafts for reading, never
// borrowed speech. Only a page the player has earned may be unfolded.
import { endings, writtenAccount } from '../road/palace.js';
import { carriers } from '../road/coast.js';
import { MANUSCRIPT_PAGES } from '../story/manuscript.js';

const oasis = (f) => [
  ['فَتَحَتْ فَاطِمَةُ بَابَ الْمَخْبَزِ.', 'Fatima opened the bakery door.'],
  ['كَانَتِ السَّلَّةُ فَارِغَةً.', 'The basket was empty.'],
  ...(f.cup
    ? [
        ['طَلَبْتُ مَاءً، فَأَعْطَتْنِي كُوبًا.', 'I asked for water and she gave me a cup.'],
        [
          'تَرَكْتُ الْمَاءَ لِأُمِّي وَطَلَبْتُ خُبْزًا.',
          'I kept the water for Mum and asked for bread.',
        ],
      ]
    : [['طَلَبْتُ خُبْزًا لِأُمِّي.', 'I asked for bread for Mum.']]),
  f.loafShared
    ? ['قَاسَمْتُ حَسَنًا الرَّغِيفَ.', 'I shared the loaf with Hassan.']
    : f.loafLayla
      ? ['تَبِعْتُ لَيْلَى وَمَعِي الرَّغِيفُ.', 'I followed Layla with the loaf.']
      : ['عُدْتُ إِلَى الْبَيْتِ وَمَعِي رَغِيفٌ دَافِئٌ.', 'I went home carrying a warm loaf.'],
  ...(f.guidedSami
    ? [
        [
          'وَبَعْدَ ذٰلِكَ عَرَفَ سَامِي الطَّرِيقَ بِمُسَاعَدَتِي.',
          'Later, Sami found the way with my help.',
        ],
      ]
    : []),
];
const library = (f) => [
  ['بَقِيَ كِتَابٌ وَاحِدٌ عَلَى الْمَكْتَبِ.', 'A single book was left on the desk.'],
  ['بَيْنَ الصَّفْحَتَيْنِ شَرِيطٌ أَحْمَرُ.', 'A red ribbon lay between the pages.'],
  ...(f.camelProved
    ? [
        [
          'فِي السِّجِلِّ ثَلَاثَةُ أَحْرُفٍ بِلَا حَرَكَاتٍ.',
          'In the register there were three letters without vowel marks.',
        ],
        ['جَمَلٌ أَمْ جُمَلٌ؟', 'A camel or sentences?'],
        ['عَلَى الْغِلَافِ صُورَةُ جَمَلٍ.', 'A picture of a camel was on the cover.'],
        ...(f.camelFiled
          ? [
              [
                'وَجَدْتُهُ فِي بَيْتِي، فَصَحَّحَتْ هُدَى السِّجِلَّ.',
                'I found it at home, so Huda corrected the register.',
              ],
            ]
          : []),
      ]
    : [
        [
          'رَفَعْتُ الشَّرِيطَ، فَوَجَدْتُ تَحْتَهُ كَلِمَةً.',
          'I lifted the ribbon. There was a word beneath it.',
        ],
        [
          'وَضَعْتُهُ بَعْدَ الْكَلِمَةِ لِيَقْرَأَهَا غَيْرِي.',
          'I put it after the word so the next reader could see it.',
        ],
      ]),
];
const market = () => [
  [
    'وَضَعَ الْبَائِعُ التَّمْرَ فِي كِفَّةِ الْمِيزَانِ.',
    'The seller put dates in one pan of the scales.',
  ],
  [
    'مَالَتِ الْكِفَّةُ، فَرَدَّ تَمْرَةً إِلَى الصُّنْدُوقِ.',
    'The pan dipped, so he put one date back in the box.',
  ],
  ['ثُمَّ نَظَرَ إِلَى الصَّبِيِّ وَابْتَسَمَ.', 'Then he looked at the boy and smiled.'],
  [
    'أَعْطَاهُ التَّمْرَةَ بَعْدَ الْوَزْنِ.',
    'After weighing the dates he gave the boy that one too.',
  ],
];
const farmland = () => [
  [
    'مِنَ النَّاعُورَةِ يَجْرِي الْمَاءُ فِي قَنَاةٍ وَاحِدَةٍ.',
    'Water runs from the waterwheel in a single channel.',
  ],
  ['ثُمَّ تَنْقَسِمُ الْقَنَاةُ عِنْدَ الْحَقْلِ.', 'The channel then divides by the field.'],
  [
    'سَقَيْنَا حَقْلَنَا وَأَغْلَقْنَا بَابَ الْمَاءِ.',
    'We watered our field and closed the sluice.',
  ],
  [
    'وَمِنْ خَلْفِ الْجِدَارِ سَمِعْنَا الْمَاءَ فِي حَقْلِ جَارِنَا.',
    'Behind the wall we could hear water in our neighbour’s field.',
  ],
];
const camp = () => [
  ['خَمَدَتِ النَّارُ إِلَّا جَمْرَةً وَاحِدَةً.', 'The fire went out except for one ember.'],
  ['غَطَّاهَا صَاحِبُ الْخَيْمَةِ بِالرَّمَادِ.', 'Our host covered it with ash.'],
  ['وَعِنْدَ الْفَجْرِ أَزَاحَ الرَّمَادَ عَنْهَا.', 'At dawn he brushed the ash off it.'],
  [
    'وَقَبْلَ أَنْ نَطْوِيَ الْبِسَاطَ غَلَى الْمَاءُ.',
    'Before we had rolled up the rug, the water had boiled.',
  ],
];
const mountain = () => [
  ['عَلَى الْحَبْلِ قِطْعَةٌ مِنْ قُمَاشٍ أَحْمَرَ.', 'A strip of red cloth was tied to the rope.'],
  [
    'اِخْتَفَى الطَّرِيقُ تَحْتَ الثَّلْجِ، وَبَقِيَ اللَّوْنُ.',
    'The path disappeared under the snow. The colour remained.',
  ],
  [
    'سِرْنَا مِنْ عُقْدَةٍ إِلَى عُقْدَةٍ حَتَّى رَأَيْنَا الضَّوْءَ.',
    'We went from knot to knot until we saw a light.',
  ],
  ['وَعِنْدَ الْبَابِ رَبَطْنَا قِطْعَةً أُخْرَى.', 'At the door we tied on another strip.'],
];
function coast(f) {
  const explanations = [
    'Mazhar carried the jar and fed the starter each morning.',
    'The jar went from house to house. The starter grew at each one.',
    'Munawar arrived soaked, but the flour was dry.',
    'A small cup came with the salt. There was a label on the sack.',
  ];
  const index = carriers.findIndex((c) => f['jarVia' + c.who]);
  if (f.jarStory && index >= 0)
    return [
      [carriers[index].memory, explanations[index]],
      [
        'فِي مَطْبَخِ لُبَابَةَ نِصْفُ قِطْعَةٍ مِنَ الْقُمَاشِ.',
        'Half a piece of cloth was in Lubaba’s kitchen.',
      ],
      [
        'غَطَّتِ الْكُوبَ وَثَنَتْ طَرَفَ الْقُمَاشِ مَرَّتَيْنِ.',
        'She covered the cup, folding the corner twice.',
      ],
      ['هَكَذَا تَفْعَلُ أُمِّي كُلَّ صَبَاحٍ.', 'That is what Mum does every morning.'],
    ];
  return [
    ['وَصَلَ مَرْكَبَانِ إِلَى الْمِينَاءِ.', 'Two boats came into the harbour.'],
    [
      'كَانَ أَحَدُهُمَا قَرِيبًا وَالْآخَرُ بَعِيدًا.',
      'One was close and the other was far away.',
    ],
    [
      'عَلَى الرَّصِيفِ طَرْدٌ مَرْبُوطٌ بِشَرِيطٍ أَحْمَرَ.',
      'A parcel tied with a red ribbon lay on the quay.',
    ],
    [
      'كَانَ صَاحِبُهُ عَلَى ظَهْرِ الْمَرْكَبِ الصَّغِيرِ.',
      'Its owner was aboard the little boat.',
    ],
  ];
}
const palace = (f) =>
  f.farisRecited
    ? [...writtenAccount(f), ['هَكَذَا بَدَأَتِ الرِّحْلَةُ.', 'That is how the journey began.']]
    : [
        [
          'غَابَتِ الشَّمْسُ وَبَقِيَ ضَوْؤُهَا عَلَى الْمَاءِ.',
          'The sun had set. Its light still lay on the water.',
        ],
        [
          'وَضَعْتُ الصَّفَحَةَ الثَّامِنَةَ بَعْدَ السَّابِعَةِ.',
          'I put the eighth page after the seventh.',
        ],
        ['رَجَعْتُ إِلَى السَّطْرِ الْأَوَّلِ.', 'I went back to the first line.'],
        ['كَانَ فِيهِ بَابُ بَيْتِنَا.', 'There was the door of our house.'],
      ];
const chapters = { oasis, library, market, farmland, camp, mountain, coast, palace };
export function unfold(id, facts = {}) {
  const page = MANUSCRIPT_PAGES.find((p) => p.id === id);
  if (!page || !facts[page.fact]) return null;
  const title = id === 'palace' && facts.farisRecited ? endings.find(([key]) => facts[key]) : null;
  return { lines: chapters[id](facts), title: title?.slice(1) || null };
}
