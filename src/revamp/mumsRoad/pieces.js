// These little table games open once the four lines are together. They
// re-use the evidence without adding any new marks to the save.
import { fieldChecks } from './fieldChecks.js';
import { hillChecks } from './hillChecks.js';
import { harbourChecks } from './harbourChecks.js';
export const tests = {
  ...harbourChecks,
  ...hillChecks,
  ...fieldChecks,
  'WIT-OAS-1': {
    kind: 'order',
    title: 'Clear a space for the cart',
    brief:
      'Put Mum’s objects on the road in order. Leave the man’s hand out of it. The jug can tell you when, but not why.',
    rows: [
      [
        'غَابَتِ النُّقْطَةُ تَحْتَ حَافَةِ السَّلَّةِ.',
        'The dot vanished below the basket’s rim.',
        'Look for the first moment the jug tips.',
      ],
      [
        'قَامَ الْجَمَلُ مِنْ مَكَانِهِ.',
        'The camel got to his feet.',
        'Who has to move before Mum can sit on the sand?',
      ],
      [
        'جَلَسَتِ الْمَرْأَةُ وَعِنْدَ قَدَمَيْهَا غِطَاءٌ.',
        'The woman sat down with a lid at her feet.',
        'Rashid found her sitting.',
      ],
      [
        'وَصَلَتِ الْعَرَبَةُ إِلَى الشَّجَرَةِ.',
        'The cart reached the tree.',
        'When does Rashid look?',
      ],
      [
        'أَخَذَ السَّائِقُ الْغِطَاءَ مِنْ رَشِيدٍ.',
        'The driver took the lid from Rashid.',
        'Who has the blue wood next?',
      ],
    ],
    end: [
      'هُنَا يَبْدَأُ خَبَرُ رَشِيدٍ، بَعْدَ أَنْ قَامَ الْجَمَلُ عَلَى رِوَايَةِ أُمِّي.',
      'Rashid’s account begins here, after the camel got up in Mum’s telling.',
    ],
  },
  'WIT-OAS-2': {
    kind: 'match',
    title: 'Who gets the first word?',
    brief: 'Change the question. See how often the answer changes too.',
    answers: [
      ['أُمِّي', 'Mum'],
      ['سَكِينَةُ', 'Sakina'],
      ['خَدِيجَةُ', 'Khadija'],
    ],
    rows: [
      [
        'مَنْ كَتَبَتْ إِلَى الْأُخْرَى قَبْلَ أَنْ تَتَكَلَّمَا؟',
        'Who wrote to the other before either spoke?',
        1,
        'One slip. One ink stain.',
      ],
      [
        'مَنْ جَمَعَتْهُمَا فِي جُمْلَةٍ وَاحِدَةٍ؟',
        'Who put the two of them into one sentence?',
        2,
        'Two travellers and one caravan.',
      ],
      [
        'مَنْ سَمِعَتْ كَلِمَةَ بَارِدٍ؟',
        'Who heard the word cold?',
        1,
        'Go back to the threshold.',
      ],
      [
        'مَنْ حَاوَلَتْ أَنْ تَرُدَّ التَّحِيَّةَ فَعَطَسَتْ؟',
        'Who tried to return a greeting and sneezed?',
        0,
        'Whose sleeve was dusty?',
      ],
    ],
    end: ['لِكُلِّ وَاحِدَةٍ أَوَّلٌ تَذْكُرُهُ.', 'Each has a beginning of her own to remember.'],
  },
  'WIT-OAS-3': {
    kind: 'fold',
    title: 'The space at the end',
    brief:
      'Fold Jaddah’s line under the one Mum hid. When your eighth page is ready, Mum will let you open the last fold.',
    rows: [
      ['هَاتِي لِي حِكَايَةً طَوِيلَةً.', 'Bring me a long story.'],
      ['وَاتْرُكِي لِي مَكَانًا فِي آخِرِهَا.', 'And leave room for me at the end of it.'],
    ],
    end: [
      'مَكَانُكِ يَا أُمِّي مَعِي فِي كُلِّ صَفْحَةٍ.',
      'Mum, your place is with me on every page.',
    ],
    inside: [
      'وَضَعْتُ لَكِ فِي هَذِهِ الطَّيَّةِ حَبَّةَ قَمْحٍ. أَنْتِ الَّتِي جَعَلْتِ مِنَ الْحَبَّةِ سُنْبُلَةً.',
      'I put one grain of wheat into this fold for you. You made it into an ear of wheat.',
    ],
  },
  'WIT-LIB-1': {
    kind: 'count',
    title: 'Either side of the red line',
    brief:
      'Count Mum’s requests to leave on the right and Huda’s on the left. Start with the two Mum remembers. Add or take away a whole set by tapping it.',
    rows: [
      [
        'طَلَبْتُ هُدَى وَسَكِينَةَ.',
        'I looked for Huda and Sakina.',
        2,
        0,
        'Mum starts with two.',
      ],
      ['أَدْخَلْتُ رَأْسِي.', 'I put my head in.', 1, 0, 'Mum’s present to Huda.'],
      [
        'أَشَرْتُ إِلَى هُدَى أَنْ تَخْرُجَ.',
        'I signalled Huda to leave.',
        0,
        1,
        'One tap of a pen.',
      ],
      [
        'رَسَمْتُ ثَمَانِيَ أَيْدٍ صَغِيرَةٍ.',
        'I drew eight little hands.',
        8,
        0,
        'One per day for Rima.',
      ],
      [
        'رَفَعَ خَمْسَةٌ رُءُوسَهُمْ.',
        'Five people lifted their heads.',
        5,
        0,
        'Those were readers looking up, nobody asked them to leave.',
      ],
    ],
    target: 4,
    end: [
      'أَحَدَ عَشَرَ خَطًّا لِأُمِّي وَخَطٌّ وَاحِدٌ لِهُدَى.',
      'Eleven marks for Mum and a single one for Huda.',
    ],
  },
  'WIT-LIB-2': {
    kind: 'match',
    title: 'Two desks, one thumb',
    brief: 'Whose answer do you have in front of you? The last question can stay open.',
    answers: [
      ['لَطِيفٌ', 'Latif'],
      ['إِلْيَاسُ', 'Ilyas'],
      ['سَكِينَةُ', 'Sakina'],
      ['لَا نَعْرِفُ', 'We don’t know'],
    ],
    rows: [
      [
        'مَنْ رَأَى جَمَلًا عَلَى ظَهْرِهِ كِتَابٌ؟',
        'Who saw a camel with a letter on its back?',
        1,
        'He has a copy.',
      ],
      [
        'مَنْ أَخْفَى رَقْمَ الصَّفْحَةِ بِيَدِهِ؟',
        'Whose hand hid the page number?',
        0,
        'The hand of the keeper.',
      ],
      ['مَنْ أَعْطَى أُمِّي قَلَمًا؟', 'Who gave Mum a pen?', 2, 'Her friend was hungry.'],
      [
        'مَنْ رَسَمَ أَوَّلَ جَمَلٍ فِي السِّجِلِّ؟',
        'Who drew the first camel in the register?',
        3,
        'A copy and an original can be different.',
      ],
    ],
    end: [
      'تَحْتَ كُلِّ جَمَلٍ مَكَانٌ لِاسْمٍ لَمْ نَكْتُبْهُ.',
      'Under each camel is a space for a name we haven’t written.',
    ],
  },
  'WIT-LIB-3': {
    kind: 'match',
    title: 'Four places on a loaf',
    brief:
      'Separate what the witnesses could feel from what they could only guess. Follow one loaf to the Library and a different one back home.',
    answers: [
      ['بَارِدٌ', 'Cold'],
      ['سَاخِنٌ', 'Hot'],
      ['لَا نَعْرِفُ', 'We don’t know'],
    ],
    rows: [
      [
        'اللُّبُّ عِنْدَ رِيمَا',
        'The soft centre in Rima’s hands',
        1,
        'What was rising from the plate?',
      ],
      [
        'أَسْفَلُ الرَّغِيفِ عِنْدَ الْعَتَبَةِ',
        'The underside at the threshold',
        0,
        'Remember the apology.',
      ],
      [
        'الطَّرَفُ الْبَعِيدُ عَنْ يَدَيْهِمَا',
        'The edge furthest from their hands',
        2,
        'Who touched that part?',
      ],
      [
        'خُبْزُ أَمَلَ عِنْدَ الظُّهْرِ',
        'Amal’s bread at noon',
        0,
        'How long had she been talking?',
      ],
    ],
    end: [
      'نُقَلِّبُ الْمِنْدِيلَ وَنَقْرَأُ الْكَلِمَتَيْنِ.',
      'Turn the napkin over and read both words.',
    ],
  },
};
