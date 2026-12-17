// Sand, wool and the unsigned last line. Only the route and current
// task stage are stored. Optional fire subjects are real completed visits.
const rooms = [
  'STO-CMP-1',
  'STO-CMP-2',
  'STO-CMP-3',
  'STO-CMP-4',
  'STO-CMP-5',
  'STO-CMP-6',
  'MAS-CMP',
];
export const fireside = ['', 'STO-LIB-3', 'STO-MKT-1', 'MAS-FRM'];
const skins = [
  [
    ['بَابٌ', 'Door'],
    ['سَلَّةٌ', 'Basket'],
    ['رَغِيفٌ', 'Loaf'],
  ],
  [
    ['كِتَابٌ', 'Book'],
    ['جَمَلٌ', 'Camel'],
    ['بَيْتِي', 'My house'],
  ],
  [
    ['جَرَّةٌ', 'Jar'],
    ['خَمِيرَةٌ', 'Leaven'],
    ['قُبَّعَةٌ', 'Hat'],
  ],
  [
    ['طَاحُونَةٌ', 'Mill'],
    ['عَنْزَةٌ', 'Goat'],
    ['كُمٌّ', 'Sleeve'],
  ],
];
function chain(stage, title, items, order, prompts, note, miss) {
  return {
    title,
    items,
    next: order[stage],
    ready: order.length === stage,
    prompt: prompts[stage],
    note,
    miss,
  };
}
export function taskFor(id, n, route, stage) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 6) {
    const choices = [
      ['الْأَبْيَضُ', 'White'],
      ['الْأَحْمَرُ', 'Red'],
      ['الْأَزْرَقُ', 'Blue'],
    ];
    return chain(
      stage,
      'Set two cups where Sahm asks. Keep the third one on the tray.',
      choices,
      [0, 1, 2],
      [
        ['لِأَبِي الْفِنْجَانُ الْأَبْيَضُ.', 'White for Father.'],
        ['وَلِي الْأَحْمَرُ.', 'Red for me.'],
        ['أَيُّهَا لَا نَمَسُّهُ؟', 'Which one shall we leave untouched?'],
      ],
      stage + ' of 3 cups',
      'White for his father. Red for Sahm. One cup stays where it is.'
    );
  }
  if (i === 1 && n === 4)
    return chain(
      stage,
      'Draw the mark. Follow Rafi’s words.',
      [
        ['الْقَاعِدَةُ', 'Base'],
        ['الْخَطُّ الْقَصِيرُ', 'Short line'],
        ['الْجَانِبُ الْأَيْمَنُ', 'Right side'],
        ['الْجَانِبُ الْأَيْسَرُ', 'Left side'],
      ],
      [3, 2, 0, 1],
      [
        ['اِصْعَدِي مِنَ الْيَسَارِ.', 'Up from the left.'],
        ['اِنْزِلِي فِي الْيَمِينِ.', 'Down on the right.'],
        ['صِلِي بَيْنَ الطَّرَفَيْنِ.', 'Join the ends.'],
        ['وَالْآنَ خَطٌّ تَحْتَهُ.', 'Now a line below it.'],
      ],
      stage + ' of 4 strokes in sand',
      'Two sloping sides and a base, one line underneath. Left side first.'
    );
  if (i === 1 && n === 6) {
    const six = route[5] === '1',
      limit = six ? 6 : 5;
    return {
      title: six
        ? 'Wipe the six marks. Count the triangles.'
        : 'Wipe the first five. The last belongs to the other herder.',
      items: ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth']
        .slice(0, limit)
        .map((k) => ['', k]),
      mask: true,
      markOff: 'Wipe',
      markOn: 'Restore mud',
      note: stage.toString(2).split('1').length - 1 + ' of ' + limit + ' marks visible',
      ready: stage === (1 << limit) - 1,
    };
  }
  if (i === 2 && n === 8)
    return chain(
      stage,
      'Tie the strip to the wall. Pass the spools to Haniya.',
      [
        ['أَحْمَرُ', 'Red'],
        ['أَزْرَقُ', 'Blue'],
        ['أَبْيَضُ', 'White'],
      ],
      [1, 0, 2],
      [
        ['لَوْنُ الْمَاءِ', 'The colour of water'],
        ['لَوْنُ التُّرَابِ بَعْدَ الْمَطَرِ', 'The earth after rain'],
        ['الْخَيْطُ الْأَخِيرُ', 'The last thread'],
      ],
      stage + ' of 3 spools',
      'Think of the water first, then the wet earth. Leave white for the final tie.'
    );
  if (i === 3 && n === 4) {
    const row = skins[route[3]];
    return {
      ...chain(
        stage,
        route[1] === '1'
          ? 'Three words are enough. Give the boy each one as he asks.'
          : 'A child takes up your three words. Help him with their order.',
        [row[2], row[0], row[1]],
        [1, 2, 0],
        [
          [
            ['مِنْ أَيْنَ خَرَجْتِ؟', 'Where did you step out?'],
            ['فِي أَيِّ شَيْءٍ؟', 'In what?'],
            ['مَاذَا حَمَلْتِ؟', 'What did you carry?'],
          ],
          [
            ['مَاذَا قَرَأْتِ؟', 'What did you read?'],
            ['مَاذَا رَأَيْتِ عَلَى الْغِلَافِ؟', 'What was on the cover?'],
            ['أَيْنَ تَضَعِينَهُ؟', 'Where will you keep it?'],
          ],
          [
            ['مَا الَّذِي وَزَنْتِهِ؟', 'What did you weigh?'],
            ['مَا الَّذِي يَرْتَفِعُ؟', 'What rises?'],
            ['مَاذَا رَفَعَ عَادِلٌ؟', 'What did Adil lift?'],
          ],
          [
            ['أَيُّ بِنَاءٍ رَأَيْتِ؟', 'Which building?'],
            ['مَنْ أَكَلَتْ؟', 'Who took a bite?'],
            ['مَاذَا أَكَلَتْ؟', 'What did she eat?'],
          ],
        ][route[3]],
        stage + ' of 3 words on the rug',
        'Husam feeds the fire while you think. ' + row.map((w) => w[1]).join(' · ')
      ),
      instead: ['هَلْ أَسْأَلُكِ ثَلَاثَةَ أَسْئِلَةٍ؟', 'May I ask you three questions?'],
    };
  }
  if (i === 3 && n === 9)
    return chain(
      stage,
      'Each person asks for a joining word. Every question keeps the fire going.',
      [
        ['لِأَنَّ', 'Because'],
        ['فَجْأَةً', 'Suddenly'],
        ['أَوَّلًا', 'First'],
        ['ثُمَّ', 'Then'],
      ],
      [2, 3, 0, 1],
      [
        ['سَهْمٌ يَسْأَلُ عَنِ الْبِدَايَةِ.', 'Sahm asks for the start.'],
        ['وَمَاذَا حَدَثَ بَعْدَ ذَلِكَ؟', 'And what happened next?'],
        ['لِمَاذَا؟', 'Why?'],
        ['بِلَا مُقَدِّمَاتٍ!', 'Without warning!'],
      ],
      stage + ' of 4 questions. No hurry.',
      'First, then, because, suddenly. Burhan’s writing the lot down.'
    );
  if (i === 4 && n === 3)
    return chain(
      stage,
      'Walk up to the ridge. Read Lamis’s marks as you go.',
      [
        ['الْغَرْبُ', 'West'],
        ['الْجَنُوبُ', 'South'],
        ['الشَّمَالُ', 'North'],
        ['الشَّرْقُ', 'East'],
      ],
      [2, 1, 0],
      [
        ['أَيْنَ التَّلُّ؟', 'Where’s the hill?'],
        ['وَأَيْنَ الْمَاءُ؟', 'Where’s the water?'],
        ['وَأَيْنَ تَغِيبُ الشَّمْسُ؟', 'Where does the sun go down?'],
      ],
      stage + ' of 3 directions',
      'Up the hill to the north. The water is south of the tent. The sun sets in the west.'
    );
  if (i === 4 && n === 8)
    return chain(
      stage,
      'Trace the two charts against the light. Name what you see.',
      [
        ['الْوَادِي', 'Valley'],
        ['الْمَاءُ', 'Water'],
        ['التَّلُّ', 'Hill'],
      ],
      [2, 0, 1],
      [
        ['فِي أَعْلَى الْخَرِيطَةِ', 'At the top'],
        ['عَلَى أَحَدِ الْجَانِبَيْنِ', 'To one side'],
        ['فِي الْجَنُوبِ', 'To the south'],
      ],
      stage + ' of 3 features traced',
      'Hill at the top, valley to one side, a little pool below.'
    );
  if (i === 5 && n === 4) {
    const time = route[0] === '0';
    const items = [
      ['تَغَيَّرَ الْمَوْعِدُ', 'The time changed'],
      ['تَغَيَّرَتِ الْوِجْهَةُ', 'The destination changed'],
      ['وَلَمْ يَتَغَيَّرِ الْمَوْعِدُ', 'And the time did not'],
      ['وَلَمْ تَتَغَيَّرِ الْوِجْهَةُ', 'And the destination did not'],
    ];
    return {
      ...chain(
        stage,
        'Repeat just your message for three travellers. Each takes one roll.',
        items,
        time ? [0, 3, 0, 3, 0, 3] : [1, 2, 1, 2, 1, 2],
        [
          ['مُرَادٌ، مَا الَّذِي تَغَيَّرَ؟', 'Murad asks what changed.'],
          ['وَمَاذَا بَقِيَ؟', 'And what stayed?'],
          ['عَزِيزَةُ، أَعِيدِي أَوَّلَهَا.', 'Aziza asks for the first half.'],
          ['وَآخِرَهَا.', 'And the last.'],
          ['نُهَى، مِنَ الْبِدَايَةِ.', 'Nuha asks you to start again.'],
          ['إِلَى النِّهَايَةِ.', 'Right to the end.'],
        ],
        Math.floor(stage / 2) +
          ' rolls ready · ' +
          (time ? 'For those leaving tonight.' : 'For those expecting the Coast.'),
        'Read your letter again. Start with what changed.'
      ),
      cover: true,
      ask: 'Remember the voice',
      dismiss: 'Hide the voice',
    };
  }
  if (i === 6 && n === 10)
    return chain(
      stage,
      'Walk Sufyan’s finger through the sand house.',
      [
        ['النَّافِذَةُ', 'Window'],
        ['الْمَطْبَخُ', 'Kitchen'],
        ['الدَّرَجُ', 'Stairs'],
        ['الْبَابُ', 'Door'],
      ],
      [3, 1, 2, 0],
      [
        ['مَاذَا أَفْتَحُ أَوَّلًا؟', 'What do I open first?'],
        ['مَا الَّذِي خَلْفَهُ؟', 'What’s behind it?'],
        ['كَيْفَ أَصْعَدُ؟', 'How do I go up?'],
        ['مِنْ أَيْنَ أَنْظُرُ إِلَى الطَّرِيقِ؟', 'Where can I look out at the road?'],
      ],
      stage + ' of 4 stops',
      'Through the door, past the kitchen, up the stairs, over to the window.'
    );
  if (i === 6 && n === 14)
    return chain(
      stage,
      'Describe home one morning sound at a time.',
      [
        ['حَدِيثٌ', 'Voices'],
        ['دَجَاجٌ', 'Hens'],
        ['مِزْلَاجٌ', 'Latch'],
      ],
      [1, 2, 0],
      [
        ['فِي السَّاحَةِ', 'In the yard'],
        ['فِي الْبَابِ', 'At the door'],
        ['تَحْتَ قَدَمَيْكِ', 'Under your feet'],
      ],
      stage + ' of 3 sounds remembered',
      'Hens outside. A click at the door. Talk in the kitchen.'
    );
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (!i) {
    s.late = n > 6;
    s.lit = route[4] === '2';
    s.spilt = route[4] === '1' && n <= 6;
    s.x =
      n === 5
        ? route[4] === '2'
          ? 96
          : 165
        : n === 6 && stage
          ? [194, 227, 260][stage - 1]
          : n === 3 || n === 9
            ? 259
            : n >= 10
              ? route[9] === '0'
                ? 216
                : 122
              : 166;
  }
  if (i === 1) {
    s.lines = n < 4 ? 0 : n === 4 ? stage : 4;
    s.mask = n < 6 ? 0 : n === 6 ? stage : 63;
    s.x =
      n === 1
        ? 63
        : n === 6
          ? 40 + 48 * Math.min(5, Math.max(0, stage.toString(2).length - 1))
          : 212;
  }
  if (i === 2) {
    s.style = Number(route[3] ?? 0);
    s.day = Number(route[4] ?? 0);
    s.red = route[5] === '1';
    s.woven = n <= 3 ? 0 : n === 4 ? 1 : n === 5 ? 2 : n < 8 ? 3 : 4;
    s.x = n === 8 && stage ? [160, 107, 213][stage - 1] : n < 7 ? 193 : 143;
  }
  if (i === 3) {
    s.fuel =
      n < 3
        ? n
        : n === 3
          ? 2
          : n === 4
            ? 2 + stage
            : n < 9
              ? 5
              : n === 9
                ? Math.min(8, 5 + stage)
                : 0;
    const bits = [
      ['Letter', 'Cloth roll', 'Loaf'],
      ['Book', 'Letter', 'Scroll'],
      ['Honey jar', 'Loaf', 'Teacup'],
      ['Spice box', 'Thread', 'Cloth roll'],
    ];
    s.items = (bits[route[3]] ?? []).slice(0, n === 4 ? stage : 3);
    s.rain = n === 10 || n === 11;
    s.after = n >= 12 && !(n >= 13 && route[12] === '1');
    if (n >= 13 && !s.after) s.fuel = 7;
    s.x = n === 10 || n === 11 ? 223 : n === 6 ? 124 : 160;
  }
  if (i === 4) {
    s.east = route[6] === '1';
    s.n = n < 3 ? 0 : n === 3 ? stage : n === 5 ? 1 : n === 6 ? 1 : 3;
    s.compare = n === 8 && stage > 0;
    s.peg = false;
    s.x = n === 9 || n === 10 ? 221 : n === 4 ? 100 : 160;
  }
  if (i === 5) {
    s.east = n <= 9;
    s.packed = n < 4 ? 0 : n === 4 ? Math.floor(stage / 2) : 3;
    s.gift = route[8] === undefined ? undefined : Number(route[8]);
    s.empty = n >= 11;
    s.late = route[10] === '1';
    s.x = n === 8 ? 212 : n === 5 ? 210 : n >= 10 && s.late ? 106 : 150;
  }
  if (i === 6) {
    s.parts = n <= 1 ? 0 : n < 4 ? 1 : n <= 5 ? 2 : n === 6 ? 3 : n < 10 ? 4 : n < 15 ? 5 : 6;
    s.stove = route[6] === '1' && route[7] !== '0';
    s.room = route[15] === '0';
    s.x = n === 10 && stage ? [139, 185, 112, 160][stage - 1] : 160;
  }
  return s;
}
export function targets(s, action, rect) {
  const { i, at: n } = s;
  if (action && !action.ready) {
    if (i === 0) return [194, 227, 260].map((x) => rect(x, 133, 33, 53));
    if (i === 1 && n === 6) return action.items.map((_, k) => rect(40 + 48 * k, 124, 48, 55));
    if (i === 2) return [107, 160, 213].map((x) => rect(x, 163, 51, 50));
    if (i === 4 && n === 3)
      return [
        rect(183, 98, 40, 50),
        rect(241, 132, 72, 47),
        rect(241, 65, 72, 48),
        rect(291, 98, 39, 50),
      ];
    if (i === 4 && n === 8) {
      const x = s.compare ? 160 : 241;
      return [
        rect(x + (s.east ? 33 : -33), 100, 43, 50),
        rect(x, 132, 49, 42),
        rect(x, 66, 71, 43),
      ];
    }
    if (i === 6 && n === 10)
      return [
        rect(159, 80, 65, 46),
        rect(188, 132, 51, 58),
        rect(107, 123, 39, 50),
        rect(143, 134, 33, 52),
      ];
    return [];
  }
  if (i === 1 && n === 1) return [rect(53, 71, 84, 58)];
  if (i === 3 && n === 11) return [rect(159, 113, 75, 62)];
  if (i === 4 && n === 6) return [rect(207, 99, 64, 75), rect(272, 99, 63, 75)];
  if (i === 5 && n === 10) return [rect(250, 101, 57, 55), rect(147, 166, 71, 50)];
  if (i === 6 && n === 6) return [rect(153, 78, 93, 48), rect(184, 130, 65, 52)];
  return [];
}
export function interpret(id, n, route, index, answer) {
  const i = rooms.indexOf(id);
  if (!answer.ok) return answer;
  if (i === 0 && n === 10 && route[4] === '1')
    return {
      ...answer,
      effect:
        'Rania answers before you can. She takes the cloth and wipes up the coffee herself. Sahm gives her the pot.',
    };
  if (i === 0 && n === 10 && route[4] === '2')
    return {
      ...answer,
      effect:
        'Rania picks up the lamp. “Would you like me to read you the sixth line?” Sahm sets the coffee down.',
    };
  if (i === 1 && n === 11 && route[5] === '1')
    return {
      ...answer,
      effect:
        'The keeper copies it while Anis returns the sixth camel. For the next week a set of hoofprints follows you from the well.',
    };
  if (i === 2 && n === 10 && route[4] === '2')
    return {
      ...answer,
      effect:
        'Munim traces three patterns in front of you. At the knot he falls silent and moves his hand to the next stripe.',
    };
  if (i === 2 && n === 11 && route[4] === '1')
    return {
      ...answer,
      effect:
        'Haniya leaves a little of the edge unstitched. “If you ever want to add another day.”',
    };
  if (i === 3 && n === 8 && route[6] === '1' && index === 1)
    return {
      ...answer,
      effect:
        'You get as far as the second object before it all falls. Arwa laughs. Burhan writes both versions in his longer book.',
    };
  if (i === 3 && n === 12)
    return {
      ...answer,
      effect: index
        ? 'That evening the little boy finds four dry sticks beneath his rug. You gather at the next fire.'
        : 'The first jar fills. A hand reaches over to turn the water off. You finish your story by the well.',
    };
  if (i === 4 && n === 11 && route[6] === '1')
    return {
      ...answer,
      effect:
        'Your drawing still shows the eastern valley. Lamis pins the words that say west over the fold, to reach Mariam first.',
    };
  if (i === 5 && n === 11 && route[5] === '1')
    return {
      ...answer,
      effect:
        'Hafsa has praised the flat bag to every person in the caravan. You copy the whole message on Murad’s sheet.',
    };
  if (i === 6 && n === 16 && route[6] === '1' && route[7] === '1')
    return {
      ...answer,
      effect:
        'Sufyan tucks away the drawing with the bed on top of the stove. “I know a line with room for another guest.”',
    };
  return answer;
}
