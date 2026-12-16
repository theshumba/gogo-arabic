import { matching } from './tableArt.js';
// Read the same facts off the picture or off its description.
// These demonstrations are ungraded. Store no action or time for them.
const both = (ar, en) => ({ ar, en });
const items = {
  'HRG-01': [
    {
      title: 'Sahar’s view from the well',
      clue: both(
        'لَمْ أَرَ مَا وَضَعَ الشَّيْخُ عَلَى الْأَرْضِ.',
        'I did not see what the old man put on the ground.'
      ),
      action: 'Move the cart to fit her words.',
      moves: ['By the rug', 'In the lane', 'By the shop'],
      captions: [
        'The cart is near the rug. You can see into the shelter.',
        'The bowl and the water dish are both visible.',
        'The cart hides the ground beside the shop.',
      ],
      start: 0,
      answer: 2,
      retry: 'Can you still see the bowl on the shop side?',
      found: both(
        'رَأَتْ سَحَرُ الْعَرَبَةَ وَلَمْ تَرَ مَا وَرَاءَهَا.',
        'Sahar saw the cart. She could not see what was behind it.'
      ),
    },
    {
      title: 'One mark on yesterday’s row',
      clue: both(
        'بَقِيَ مَكَانُ خَطِّ الطَّعَامِ خَالِيًا.',
        'The place for the food mark stayed blank.'
      ),
      action: 'Rebuild yesterday’s row between the two arrows.',
      moves: ['Large circle', 'Both circles', 'Small circle'],
      captions: [
        'One mark in the column for the big water dish.',
        'Two marks, one for water and one for food.',
        'One mark in the column for the little food bowl.',
      ],
      start: 1,
      answer: 0,
      retry: 'He remembered to mark the big bowl. The other space was empty.',
      found: both(
        'لَا نَعْرِفُ مَا نَسِيَهُ الشَّيْخُ.',
        'We still do not know what the old man forgot.'
      ),
    },
  ],
  'HRG-02': [
    {
      title: 'A shadow that moves',
      clue: both('وَقَعَ نِصْفُ الْإِصِّيصِ فِي الظِّلِّ.', 'Half the pot lay in shadow.'),
      action: 'Change the light until you see Nada’s first view of the mint.',
      moves: ['Over the palms', 'Over the shop', 'Above the eaves'],
      captions: [
        'The line crosses the drop in the middle of the pot.',
        'The shadow moves a finger away from the string.',
        'Two fingers fit between the drop and the shadow.',
      ],
      start: 2,
      answer: 0,
      retry: 'The old drop of yellow was half in the light. Look at the rim.',
      found: both(
        'تَحَرَّكَ الظِّلُّ وَبَقِيَ الْخَيْطُ مَكَانَهُ.',
        'The shadow moved. The string kept its place.'
      ),
    },
    {
      title: 'Nine holes, one piece of wood',
      clue: both(
        'رَأَيْتُ وَرَاءَ كُلِّ ثَقْبٍ ثَقْبًا فِي الْجِدَارِ.',
        'A hole in the wall appeared behind each opening.'
      ),
      action: 'Slide the board. A dark opening means two holes line up.',
      moves: ['Left', 'Middle', 'Right'],
      captions: [0, 1, 2].map((i) => matching(i) + ' of the 3 openings look dark.'),
      start: 0,
      answer: 1,
      retry: 'Check the bottom opening too. You need all three at once.',
      found: both(
        'طَابَقَتِ الثُّقُوبُ بَعْضُهَا بَعْضًا وَظَلَّ جُزْءٌ مِنَ اللَّوْنِ الْأَزْرَقِ ظَاهِرًا.',
        'The holes line up. Some blue still shows.'
      ),
    },
  ],
  'HRG-03': [
    {
      title: 'The mark on the spoon',
      clue: both(
        'يَنْزِلُ الْخَلِيطُ مِنَ الْمِلْعَقَةِ كَأَنَّهُ شَرِيطٌ وَاحِدٌ.',
        'The mixture falls from the spoon like a single ribbon.'
      ),
      action: 'Find the spoon Rim would have put a red dot beside.',
      moves: ['Less water', 'A little more', 'Most water'],
      captions: [
        'The mixture sticks to the spoon.',
        'A single broad thread falls into the bowl.',
        'Separate drops splash into the bowl.',
      ],
      start: 2,
      answer: 1,
      retry: 'Look for one continuous strand between the spoon and the bowl.',
      found: both(
        'الْآنَ نَعْرِفُ مَتَى نَكُفُّ عَنْ إِضَافَةِ الْمَاءِ.',
        'Now we can tell when to stop adding water.'
      ),
    },
    {
      title: 'The printer’s frame',
      clue: both(
        'كَانَ عَلَى الْوَرَقَةِ اسْمَانِ، أَحَدُهُمَا فِي الْأَعْلَى وَالْآخَرُ فِي الْأَسْفَلِ.',
        'There were two names on the page, one above and one below.'
      ),
      action: 'Set the page between the rails. Keep Rim’s round red mark and Zayd’s green one.',
      moves: ['Higher', 'Lower', 'In the middle'],
      captions: [
        'Rim’s name has gone behind the upper rail. Only Zayd’s green seal shows.',
        'You can see Rim’s red seal. Zayd’s is under the lower rail.',
        'Both seals and the pan fit between the rails.',
      ],
      start: 0,
      answer: 2,
      retry: 'Each coloured seal belongs with a name. Check both edges.',
      found: both(
        'فِي الْبِطَاقَةِ مَكَانٌ لِلِاسْمَيْنِ وَالْمِقْلَاةِ مَعًا.',
        'The card has room for both names and the pan.'
      ),
    },
  ],
};
export const exhibit = (id, n) => items[id]?.[n];
