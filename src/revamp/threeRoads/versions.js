// These conversations replace individual turns of the final job. Their
// answers have the same index in storage. Their screen positions vary.
import { orders } from './orders.js';
const noRight = {
  who: 'Baker',
  ar: 'قَالَ لِي صَاحِبُ الْجَرَّةِ إِنَّ الْخَمِيرَةَ لِي، وَإِنَّ الْعَلَامَةَ لَكِ وَحْدَكِ. أَخَذْتُهَا لِيَحْسَبَ الْمُشْتَرِي أَنَّكِ خَبَزْتِ الرَّغِيفَ. أَعُدُّهَا هَدِيَّةً أَمْ سَرِقَةً؟',
  en: 'The man with the jar told me the leaven was mine and the mark yours alone. I took it so the buyer would think you baked the loaf. Was the mark a gift or was that theft?',
  task: 'He has changed his account. Name what was taken without permission.',
  choices: [
    [
      'أَخَذْتَ الْخَمِيرَةَ بِغَيْرِ إِذْنٍ.',
      'You took leaven without permission.',
      'He did receive the leaven as a gift.',
    ],
    [
      'سَرَقْتَ الْعَلَامَةَ وَخَدَعْتَ الْمُشْتَرِيَ.',
      'You stole the mark and misled the buyer.',
      'He agrees to correct the label and let buyers return their loaves for the full price.',
    ],
    [
      'سُرِقَ الْخُبْزُ مِنْ سَلَّتِي.',
      'Bread was stolen from my basket.',
      'You counted your bread. Every loaf was present.',
    ],
  ],
  right: 1,
};
const noRightEnd = [
  'رَدَّ الْخَبَّازُ إِلَى الْمُشْتَرِي ثَمَنَ الرَّغِيفِ وَمَحَا الْعَلَامَةَ.',
  'The baker returned the price of the loaf to the buyer and removed the mark. A fresh loaf came to you that evening with the baker’s own name on the wrapping.',
];
const thanks = {
  who: 'Baker',
  ar: 'أَرْسَلَ رِضًا نَسْخَةً أُخْرَى مَعَ الْمِلْعَقَةِ. لِكُلِّ جَائِعٍ رَغِيفٌ بِلَا ثَمَنٍ، وَالدَّائِرَةُ عَلَيْهِ شُكْرٌ لِأَمَلَ. تِلْكَ الْأَرْغِفَةُ الثَّلَاثَةُ عَلَى الْعَرَبَةِ لِلْعَابِرِينَ بِلَا ثَمَنٍ. أَنَأْخُذُ عَلَيْهَا مَالًا؟',
  en: 'Rida sent another copy with the spoon. A free loaf for anyone hungry, with a circle of thanks to Amal. Those three loaves on the cart are for passers-by at no charge. Shall we take money for them?',
  task: 'Remember what you allowed Rida to share. Separate his gift from the loaves for sale.',
  choices: [
    ['خُذُوا نِصْفَ الثَّمَنِ.', 'Take half price.', 'The invitation promised a free loaf.'],
    [
      'لَا، هِيَ هَدِيَّةٌ وَالدَّائِرَةُ شُكْرٌ.',
      'No. They’re a gift and the circle means thanks.',
      'Mahir moves the three loaves out of the sale basket. The sisters tie a little spoon to the handle.',
    ],
    [
      'بِيعُوهَا بِاسْمِي.',
      'Sell them in my name.',
      'That would turn the gift into something else.',
    ],
  ],
  right: 1,
};
const grateful = [
  'عَلَى طَبَقِ الْعَابِرِينَ ثَلَاثَةُ أَرْغِفَةٍ، عَلَى كُلِّ رَغِيفٍ دَائِرَةٌ.',
  'Three free loaves lie on the travellers’ platter. Each bears a circle. Someone has tied Rida’s little spoon beside them.',
];
export const versions = {
  'ROA-TEA-1': Object.fromEntries(
    Array.from({ length: 8 }, (_, i) => {
      const y = Math.floor((i + 1) / 3) - 1,
        l = ((i + 1) % 3) - 1;
      const replace = {},
        ending = [];
      if (y !== -1) {
        const [ar, en, detail, detailEn] = [
          [
            'مُنْذُ قَرَأْنَا السَّطْرَ الْأَوَّلَ بِصَوْتٍ خَافِتٍ وَأَنَا أُرِيدُ أَنْ أَقْرَأَ مَعَ صَاحِبِي وَحْدَهُ. هَلْ آتِي بِهِ؟',
            'Ever since we read that first line quietly I’ve wanted to read alone with my friend. Can I bring him?',
            'دَخَلَ يَحْيَى بِصَاحِبِهِ وَقَرَأَ لَهُ أَوَّلَ سَطْرٍ كَمَا قَرَأْنَاهُ عِنْدَ الْمَاءِ.',
            'Yahya came in with his friend and read him the first line just as we read together by the water.',
          ],
          [
            'وَضَعْتُ اِسْمًا إِلَى جَانِبِ كُلِّ رَسْمٍ. صَاحِبِي وَأَنَا نُرِيدُ أَنْ نَقْرَأَ هٰذِهِ الْأَسْمَاءَ وَحْدَنَا عِنْدَ الْبَابِ.',
            'I’ve put a name beside every drawing. My friend and I want to read them in private by the door.',
            'بَقِيَ يَحْيَى عِنْدَ الْبَابِ وَدَخَلَ صَاحِبُهُ يُرِينَا رَسْمَيْنِ لِلشَّعِيرِ.',
            'Yahya stayed by the door. His friend came in to show us two drawings of barley.',
          ],
        ][y];
        replace[1] = { ...orders['ROA-TEA-1'].rounds[1], who: 'Yahya', ar, en };
        ending.push([detail, detailEn]);
      }
      if (l !== -1) {
        const [ar, en, detail, detailEn] = [
          [
            'سَأَلْتِنِي عَنِ الْبِدَايَةِ فِي الطَّرِيقِ فَأَغْلَقْتُ الْكِتَابَ. أَتَسْمَحِينَ لِي بِأَنْ أَحْكِيَ لَكُمْ مَرَّةً أُخْرَى مِنْ غَيْرِ كِتَابٍ؟',
            'You asked me for the beginning on the road and I shut the book. May I tell another story without a book?',
            'دَخَلَتْ لَيْلَى وَحْدَهَا وَتَرَكَتِ الْكِتَابَ عِنْدَ الْبَابِ. قَالَتْ إِنَّهَا تَحْفَظُ الْبِدَايَةَ هٰذِهِ الْمَرَّةَ.',
            'Layla came in alone, leaving her book outside. This time, she said, she knew the beginning by heart.',
          ],
          [
            'لِينٌ مَعِي. أَتَذْكُرِينَ يَوْمَ قَلَبْنَا الْكُتُبَ الثَّلَاثَةَ؟ أُحِبُّ أَنْ أَحْكِيَ لَهُمْ عَنْ ذٰلِكَ الْيَوْمِ.',
            'Leen’s with me. Remember the day we turned all three books upside down? I’d like to tell them about that.',
            'دَخَلَتْ لَيْلَى وَمَعَهَا لِينٌ. مَا كَادَتْ لَيْلَى تَبْدَأُ حَتَّى قَلَبَتْ لِينٌ كِتَابَهَا وَضَحِكَتْ.',
            'Layla came in with Leen. She’d hardly begun when Leen turned her book upside down and laughed.',
          ],
        ][l];
        replace[2] = { ...orders['ROA-TEA-1'].rounds[2], who: 'Layla of the road', ar, en };
        ending.push([detail, detailEn]);
      }
      return [i, { replace, ending: [0, 1].map((k) => ending.map((v) => v[k]).join(' ')) }];
    })
  ),
  'ROA-TRD-6': {
    0: {
      replace: {
        2: {
          ...orders['ROA-TRD-6'].rounds[2],
          ar: 'سَتَرْتِ عَنِ النَّاسِ خَطَئِي فِي عَدِّ أَرْبَعَةِ دَرَاهِمَ. لَا أَسْتَطِيعُ أَنْ أَسْتُرَ عَنْهُمْ مَا رَأَيْتُ عِنْدَ الْبَابِ. فَمَاذَا أَقُولُ؟',
          en: 'You spared me the embarrassment of a mistake over four coins. I can’t hide what I saw at the door. What do I say?',
        },
      },
      ending: [
        'أَخْرَجَ كَمَالٌ مِنْ كُمِّهِ وَرَقَةً مَطْوِيَّةً. فِيهَا ثَمَنُ فِنْجَانَيْنِ، وَعَلَى ظَهْرِهَا طَلَبٌ جَدِيدٌ مِنَ التَّاجِرَةِ. الْمُعْتَادُ.',
        'Kamal took a paper twist out of his sleeve. Inside, the cost of two coffees. On the back a new order from the merchant. The usual.',
      ],
    },
    1: {
      replace: {
        2: {
          ...orders['ROA-TRD-6'].rounds[2],
          ar: 'طَلَبْتِ أَنْ نَعُدَّ الدَّرَاهِمَ مَرَّةً أُخْرَى أَمَامَ أَهْلِ السُّوقِ. عَدَدْتُهَا هٰذِهِ الْمَرَّةَ مَرَّتَيْنِ بِلَا طَلَبٍ. فَبِمَ أَشْهَدُ؟',
          en: 'You asked for a recount in front of the market. This time I counted twice without being asked. What can I testify to?',
        },
      },
      ending: [
        'قَالَ كَمَالٌ أَرْبَعَ كَلِمَاتٍ. فِي جَيْبِي طَلَبٌ لَكِ. وَمَدَّ إِلَيَّ وَرَقَةَ التَّاجِرَةِ. الْمُعْتَادُ.',
        'Kamal had just four words for you in Arabic. An order for you in my pocket. He handed you the merchant’s slip. The usual.',
      ],
    },
  },
  'ROA-TRD-5': {
    0: {
      replace: {
        3: {
          ...orders['ROA-TRD-5'].rounds[3],
          who: 'Kamal',
          ar: 'أَحْفَظُ لَكِ مَا صَنَعْتِ يَوْمَ وَضَعْتِ الدَّرَاهِمَ الْأَرْبَعَةَ تَحْتَ حِسَابِي. أَتَشْرَبِينَ الْقَهْوَةَ أَوَّلًا أَمْ تُخْبِرِينَنِي مَتَى يَجِبُ أَنْ تَصِلَ الْعَرَبَةُ الْأُولَى؟',
          en: 'I remember how you slipped those four dirhams under my bill. Coffee first, or will you tell me when the first cart must arrive?',
        },
      },
      ending: [
        'وَضَعَ كَمَالٌ فِنْجَانِي إِلَى جَانِبِ لَوْحِهِ. وَتَوَقَّفَتِ الْعَرَبَةُ عِنْدَ الْمُنْعَطَفِ.',
        'Kamal set my cup beside his slate. The cart stopped at the bend.',
      ],
    },
    1: {
      replace: {
        3: {
          ...orders['ROA-TRD-5'].rounds[3],
          who: 'Kamal',
          ar: 'مَتَى تَصِلُ الْعَرَبَةُ الْأُولَى؟',
          en: 'When must the first cart arrive?',
          task: 'Four words from Kamal, as few as the coins. Give him the deadline.',
        },
      },
      ending: [
        'رَسَمَ كَمَالٌ عَلَمًا عَلَى لَوْحِهِ وَسَكَتَ. عِنْدَ الْمُنْعَطَفِ تَوَقَّفَتِ الْعَرَبَةُ.',
        'Kamal drew a flag on the slate and said nothing else. The cart stopped at the bend.',
      ],
    },
  },
  'ROA-TRD-4': {
    0: {
      replace: {
        1: {
          ...orders['ROA-TRD-4'].rounds[1],
          ar: 'سَأَلْتِ عَنِ الْمِقْدَارِ يَوْمَئِذٍ فَجَاءَتْنِي أَرْبَعُ عَرَبَاتٍ حَتَّى مَلَأْتُ الْإِسْطَبْلَ مِلْحًا. وَمَا الَّذِي يَعُودُ إِلَيْنَا الْيَوْمَ؟',
          en: 'When you asked for the measure last time, four carts came and I filled my stable with salt. What comes back to us today?',
        },
      },
      ending: [
        'حَفِظَ نَعِيمٌ نَصِيبَ كُلِّ بَلْدَةٍ فِي مَكَانٍ وَتَرَكَ الْإِسْطَبْلَ لِلْخَيْلِ.',
        'Naim put each town’s share in its own place. This time he left the stable to the horses.',
      ],
    },
    1: {
      replace: {
        1: {
          ...orders['ROA-TRD-4'].rounds[1],
          ar: 'وَضَعْنَا يَوْمَئِذٍ عَلَى كُلِّ عَرَبَةٍ كِيسًا وَاحِدًا وَانْتَظَرْنَا رِسَالَةَ رِيمٍ. مَاذَا تَكْتُبِينَ الْيَوْمَ حَتَّى لَا نَنْتَظِرَ؟',
          en: 'That day we put one sack on each cart and waited for Rim’s correction. What will you write today so we needn’t wait?',
        },
      },
      ending: [
        'لَمْ تَحْتَجْ رِيمٌ إِلَى أَنْ تَبْعَثَ بِوَرَقَةٍ ثَانِيَةٍ. حَمَلَ كُلُّ سَائِقٍ سِتَّةَ أَكْيَاسٍ.',
        'Rim didn’t need to send a second sheet. Each driver brought six sacks home.',
      ],
    },
  },
  'ROA-TRD-3': {
    0: { replace: { 1: noRight }, ending: noRightEnd },
    1: { replace: { 1: thanks }, ending: grateful },
    2: { replace: { 1: noRight }, ending: noRightEnd },
  },
};

export function orderFor(id, witness) {
  const original = orders[id],
    variant = versions[id]?.[witness];
  if (!variant) return original;
  return {
    ...original,
    ...variant,
    rounds: original.rounds.map((turn, i) => variant.replace[i] ?? turn),
  };
}
