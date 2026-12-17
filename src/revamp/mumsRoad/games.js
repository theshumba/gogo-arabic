// Optional, replayable kitchen activities. No timers, microphone, score or new save.
// The feedback is part of each scene, including recoverable outcomes.
import { libraryGames } from './games/library.js';
import { marketplaceGames } from './games/marketplace.js';
import { farmlandGames } from './games/farmland.js';
import { campGames } from './games/camp.js';
import { mountainGames } from './games/mountain.js';
import { coastGames } from './games/coast.js';
import { palaceGames } from './games/palace.js';
export const games = {
  ...palaceGames,
  ...coastGames,
  ...mountainGames,
  ...campGames,
  ...farmlandGames,
  ...marketplaceGames,
  ...libraryGames,
  'MUM-OAS-1': {
    title: 'Set the step for Khadija',
    intro:
      'Khadija is coming tomorrow with both hands full. Use the two seats, two cups and the low step. Mum is carrying the basket while you try the arrangement.',
    kind: 'arrange',
    pieces: [
      [
        ['مَقْعَدُ السَّلَّةِ', 'Basket stool'],
        ['فِي الْمَطْبَخِ', 'In the kitchen'],
        ['عِنْدَ الْعَتَبَةِ', 'At the threshold'],
        ['أَمَامَ الْبَابِ', 'In front of the door'],
      ],
      [
        ['مَقْعَدُ خَدِيجَةَ', 'Khadija’s chair'],
        ['فِي الطَّرِيقِ', 'In the lane'],
        ['بَيْنَ الْبَابِ وَالْعَتَبَةِ', 'Between door and step'],
        ['عِنْدَ الْمَائِدَةِ', 'By the table'],
      ],
      [
        ['كَأْسَانِ', 'Two cups'],
        ['عَلَى الْمَائِدَةِ', 'On the table'],
        ['عَلَى الْمَقْعَدِ', 'On the seat'],
        ['عَلَى الْعَتَبَةِ', 'On the threshold'],
      ],
    ],
    initial: [0, 1, 2],
    target: [1, 2, 0],
    feedback: [
      [
        'Mum can’t put down the basket outside.',
        'The basket slides straight off her shoulder onto the stool.',
        'The door can’t open over the stool.',
      ],
      [
        'No seat for tea indoors.',
        'Mum bumps into the chair on her way inside.',
        'The chair is pulled up to the table.',
      ],
      [
        'Both cups are in reach.',
        'Mum lifts the cups before taking a seat.',
        'There’s only room for the stool on that step.',
      ],
    ],
    challenge: 'Try carrying the basket',
    ending: [
      'أَمْكَنَنِي أَنْ أَضَعَ سَلَّتِي وَأَجْلِسَ مَعَكِ.',
      'I could set down my basket and sit with you.',
    ],
  },
  'MUM-OAS-2': {
    title: 'Pass the water across',
    intro:
      'Face Mum across the table. Take Sakina’s part first. Move the jar to your left. Now take Mum’s place and set the sack on her right. Both should be on one bank. Leave the shady stone on the other.',
    kind: 'arrange',
    pieces: [
      [
        ['جَرَّتِي', 'My jar'],
        ['عَنْ يَمِينِي', 'On my right'],
        ['عَنْ يَسَارِي', 'On my left'],
      ],
      [
        ['كِيسُ أُمِّي', 'Mum’s sack'],
        ['عَنْ يَمِينِهَا', 'On her right'],
        ['عَنْ يَسَارِهَا', 'On her left'],
      ],
      [
        ['الْحَجَرُ فِي الظِّلِّ', 'The shady stone'],
        ['عَنْ يَسَارِي', 'On my left'],
        ['عَنْ يَمِينِي', 'On my right'],
      ],
    ],
    initial: [0, 1, 0],
    target: [1, 0, 1],
    feedback: [
      [
        'The jar is beside your right elbow. Try Sakina’s other arm.',
        'Your left hand can reach the jar.',
      ],
      [
        'Your hands meet across the water.',
        'Stand where Mum stood. Which hand took her flour sack?',
      ],
      [
        'The stone is needed on the opposite bank.',
        'There’s a separate spot for the jar tomorrow.',
      ],
    ],
    challenge: 'Reach for both things',
    ending: [
      'هَلْ تُحِبِّينَ أَنْ أَضَعَ جَرَّتَكِ فِي الظِّلِّ؟',
      'May I put your jar in the shade?',
    ],
  },
  'MUM-OAS-3': {
    title: 'Trace a name without letters',
    intro:
      'Find two marks in the right places. Mum will open the notebook so you can draw your own sign. Your picture stays on the open sheet unless you download it.',
    kind: 'arrange',
    pieces: [
      [
        ['هِلَالُ سَكِينَةَ', 'Sakina’s moon'],
        ['فِي أَعْلَى الصَّخْرَةِ', 'High on the rock'],
        ['فِي الْبِرْكَةِ', 'In the pool'],
        ['عَلَى الْبَابِ', 'On the door'],
      ],
      [
        ['كِيسُ أُمِّي', 'Mum’s sack'],
        ['عِنْدَ النَّافِذَةِ', 'By the window'],
        ['فَوْقَ الْحِذَاءِ', 'Over the shoe'],
        ['تَحْتَ الْهِلَالِ', 'Beneath the moon'],
      ],
      [
        ['الْخَطُّ الْعَمِيقُ', 'The deeper line'],
        ['حَوْلَ الْكِيسِ', 'Around the sack'],
        ['فِي حَبَّاتِ الْقَمْحِ', 'In the grains of wheat'],
        ['حَوْلَ الْعُقْدَةِ', 'Around the knot'],
      ],
    ],
    initial: [1, 0, 2],
    target: [0, 2, 1],
    feedback: [
      [
        'The moon is above the waterline.',
        'Could she touch it while standing?',
        'The door is already marked with a shoe.',
      ],
      [
        'Leave room for the ladder.',
        'That spot belongs to the traveller who mended shoes.',
        'There’s a dry ledge here.',
      ],
      [
        'The sack stayed faint.',
        'An ear of wheat is still visible on the wet rock.',
        'Mum never went over the knot a second time.',
      ],
    ],
    challenge: 'Let the water rise',
    ending: [
      'إِذَا رَحَلْتِ غَدًا فَبِأَيِّ عَلَامَةٍ أَعْرِفُ أَنَّكِ مَرَرْتِ مِنْ هُنَا؟',
      'If you leave tomorrow, what mark will tell me you passed this way?',
    ],
    draw: true,
  },
  'MUM-OAS-4': {
    title: 'Fill the top line',
    intro:
      'Mum has given you four sentences to keep. Put her mother’s words in the margin, your own morning below them and the parting request at the top. Build each Arabic sentence or type it.',
    kind: 'letter',
    positions: [
      'First margin · the kitchen',
      'Second margin · the well',
      'Your morning · the doorway',
      'The top line · the gate',
    ],
    ending: [
      'هَذِهِ كَلِمَاتُهَا كَمَا أَذْكُرُهَا الْآنَ.',
      'Those are her words as I remember them now.',
    ],
  },
  'MUM-OAS-5': {
    title: 'Take the camel’s part',
    intro:
      'Read a cue. Echo it using the words below. Pause wherever you like. The story stays silent.',
    kind: 'echo',
    pieces: [
      ['طَقْ', 'Click'],
      ['فُو', 'Puff'],
      ['غَا', 'Bellow'],
      ['صَفِيرٌ', 'Whistle'],
      ['سُكُوتٌ', 'Quiet'],
    ],
    rounds: [
      [
        ['يَأْكُلُ عِنْدَ الْبَوَّابَةِ.', 'He eats at the gate.'],
        [0, 0],
      ],
      [
        [
          'يَرْتَفِعُ الْكُمُّ مَرَّتَيْنِ وَيَهْبِطُ بَيْنَهُمَا.',
          'The sleeve rises twice, settling between breaths.',
        ],
        [1, 4, 1],
      ],
      [
        ['تَقْتَرِبُ أُمِّي مِنْ كِيسِهَا.', 'Mum comes near her sack.'],
        [2, 2, 2],
      ],
      [
        [
          'تَنَامُ الْقَافِلَةُ وَيَصْفِرُ صَاحِبُنَا مَعَ كُلِّ نَفَسٍ.',
          'The caravan sleeps. Our friend whistles with each breath.',
        ],
        [3, 4, 3, 4],
      ],
      [
        [
          'تَفْتَحُ أُمِّي فَمَهَا وَتَأْكُلُ أَنْتَ بِهُدُوءٍ.',
          'Mum opens her mouth. You eat quietly.',
        ],
        [4, 0, 0],
      ],
    ],
    ending: [
      'لَنْ أَحْمِلَ عَنْكَ الْمَطْبَخَ كُلَّهُ وَلَكِنِّي سَآخُذُ الْإِبْرِيقَ.',
      'I can’t carry your whole kitchen but I’ll take the jug.',
    ],
  },
  'MUM-OAS-6': {
    title: 'Let the fourth stone rest',
    intro:
      'Take turns at the cup. Four pebbles, three taps, one quiet hand. See if you can let the house fall asleep without a fourth sound.',
    kind: 'echo',
    pieces: [
      ['مِفْتَاحٌ', 'Key'],
      ['غِطَاءٌ', 'Lid'],
      ['حَصَاةٌ', 'Pebble'],
      ['كَفٌّ', 'Palm'],
      ['سُكُوتٌ', 'Quiet'],
    ],
    rounds: [
      [
        [
          'أُمِّي فِي الْخَيْمَةِ، وَسَكِينَةُ عِنْدَ طَرَفِ الصَّفِّ.',
          'Two taps from Mum in the tent. Sakina makes the third.',
        ],
        [0, 0, 1, 4],
      ],
      [
        [
          'أُمِّي صَغِيرَةٌ تَسْمَعُ أُمَّهَا تَخْتَارُ حَبَّاتِ الْعَدَسِ.',
          'As a child Mum hears three stones. Then sleep.',
        ],
        [2, 2, 2, 4],
      ],
      [
        [
          'أَمُدُّ يَدِي مِنْ تَحْتِ الْغِطَاءِ كَمَا كُنْتُ أَفْعَلُ.',
          'After the third tap, I reach out from under the covers as I used to.',
        ],
        [2, 2, 2, 3],
      ],
      [
        [
          'أَضَعُ الْحَصَاةَ فِي كَفِّ أُمِّي وَأَنْتَظِرُ قَلِيلًا.',
          'Tonight I leave the last pebble in Mum’s hand, then wait.',
        ],
        [3, 4],
      ],
    ],
    ending: [
      'يَدُكِ دَافِئَةٌ يَا أَمَلُ. هَلْ نَتْرُكُ بَقِيَّةَ الْعَدَسِ لِلصَّبَاحِ؟',
      'Your hand is warm, Amal. Shall we leave the rest of the lentils until morning?',
    ],
  },
};
export function checkLayout(game, positions) {
  return game.target.map((correct, i) => ({
    ok: positions[i] === correct,
    feedback: game.feedback[i][positions[i]],
  }));
}
export function listen(game, at, row) {
  const answer = game.rounds[at][1];
  const miss = answer.findIndex((k, i) => k !== row[i]);
  if (miss !== -1) return miss;
  return row.length === answer.length ? -1 : answer.length;
}
