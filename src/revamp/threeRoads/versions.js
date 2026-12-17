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
