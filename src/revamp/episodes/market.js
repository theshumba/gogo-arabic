const rooms = [
  'STO-MKT-1',
  'STO-MKT-2',
  'STO-MKT-3',
  'STO-MKT-4',
  'STO-MKT-5',
  'STO-MKT-6',
  'MAS-MKT',
];
export function taskFor(id, n, route, stage) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 6) {
    const prompts = [
      ['وَالْمِلْعَقَةُ؟', 'And the spoon?'],
      ['وَالشَّمْسُ؟', 'And the sun?'],
      ['وَالْغِطَاءُ؟', 'And the cover?'],
    ];
    return {
      instead: [
        'قُولِي لَهُ مَا يَفْعَلُ بِالْجَرَّةِ وَاسْمَعِي مَا يَرُدُّ عَلَيْكِ.',
        'Give him the instructions. Check what he says back.',
      ],
      title: 'Follow Adil’s gestures. Give all three instructions.',
      items: [
        ['ضَعْهَا فِي الظِّلِّ.', 'Keep it in the shade.'],
        ['لَا تُحْكِمْ إِغْلَاقَهَا.', 'Don’t shut it tight.'],
        ['أَطْعِمْهَا كُلَّ صَبَاحٍ.', 'Feed it every morning.'],
      ],
      next: [
        [2, 0, 1],
        [0, 1, 2],
        [1, 2, 0],
      ][route[5]][stage],
      ready: stage === 3,
      prompt:
        prompts[
          [
            [0, 1, 2],
            [1, 2, 0],
            [2, 0, 1],
          ][route[5]][stage]
        ],
      note: stage + ' of 3 carried to ' + ['Mazhar', 'Rida', 'Munawar'][route[5]],
      miss: 'Adil acts it out. A spoon to his hat for feeding. Then his shadow over the jar, the hat loose on top.',
    };
  }
  if (i === 1 && n === 4) {
    const j = route[3] === '0' ? 1 : 2;
    const items = [
      ['أَبَدًا', 'Never'],
      ['فُولًا', 'Beans'],
      ['الْيَوْمَ', 'Today'],
      ['نُرِيدُ', 'We want'],
      ['عَدَسًا', 'Lentils'],
    ];
    const order = [3, 1, 2];
    const held = order.slice(0, stage);
    return {
      instead: ['تَذَكَّرِي مَا قَالَهُ بَشِيرٌ.', 'Recall Bashir’s message.'],
      title: 'Ten steps for each word you remember. Then decide what you’ll tell Harun.',
      items,
      prompt: held.length
        ? [held.map((k) => items[k][0]).join(' '), held.map((k) => items[k][1]).join(' ')]
        : j === 2
          ? ['نُرِيدُ فُولًا الْيَوْمَ.', 'We need beans today.']
          : undefined,
      next: order[stage],
      ready: stage === 3,
      note: stage * 10 + ' of 30 steps across the square',
      miss: 'Bashir points to the beans and shouts, “We want beans today.”',
    };
  }
  if (i === 2 && n === 4) {
    const items = [
      ['مِسْمَارٌ', 'Nail'],
      ['مِقْبَضٌ', 'Handle'],
      ['طِينٍ', 'Clay'],
      ['مِنْ', 'Of'],
      ['حَدِيدٍ', 'Iron'],
    ];
    return {
      instead: [
        'ضَرْبَةٌ ثُمَّ كَلِمَةٌ. أَيَّ كَلِمَةٍ سَمِعْتِ؟',
        'A hammer blow, a word. What did you catch?',
      ],
      title: 'Catch each word in the pause.',
      ask: 'Raise a finger',
      dismiss: 'Let him carry on',
      items,
      next: [1, 3, 2][stage],
      ready: stage === 3,
      note: stage + ' of 3 words between the blows',
      prompt: [items[1], items[3], items[2]][stage],
      cover: true,
      miss: 'You raise a finger. Idris puts the hammer down and repeats the request.',
    };
  }
  if (i === 2 && n === 5)
    return {
      title: 'Take what each maker asked for to the right bench.',
      items: [
        ['سَلْمَى', 'Salma'],
        ['إِدْرِيسُ', 'Idris'],
        ['هُدَى', 'Huda'],
      ],
      prompt: [
        ['مِسْمَارٌ مِنْ حَدِيدٍ', 'An iron nail'],
        ['مِقْبَضٌ مِنْ طِينٍ', 'A clay handle'],
        ['رُقْعَةُ قُمَاشٍ', 'A cloth patch'],
      ][stage],
      next: [2, 1, 0][stage],
      ready: stage === 3,
      note: stage + ' of 3 requests delivered',
      miss: 'Who asked for it? Huda hangs thread. Idris has a lid. Salma has wet clay.',
    };
  if (i === 3 && n === 3) {
    const held = stage.toString(2).split('1').length - 1;
    return {
      title: 'Take one coin out of each purse. Touch it again to put the coin back.',
      mask: true,
      items: ['First', 'Second', 'Third', 'Fourth'].map((label) => ['', label]),
      ready: held === 4,
      note: held + ' on the paper. ' + (20 - held) + ' left with Salma.',
    };
  }

  if (i === 4 && n === 4) {
    const lines = [
      ['أَكْبَرُ إِذَا أَطْعَمْتِنِي.', 'I grow when you feed me.'],
      ['وَأَمُوتُ إِذَا أَغْلَقْتِ بَابِي.', 'I die when you close my door.'],
      ['أَنَامُ فِي جَرَّةٍ.', 'I sleep in a jar.'],
    ];
    return {
      title: 'Wait for the last line before pointing.',
      items: [
        ['الْمِصْبَاحُ', 'Lamp'],
        ['الْخَمِيرَةُ', 'Leaven'],
        ['الْإِبْرِيقُ', 'Jug'],
        ['أَنْتَظِرُ', 'Wait'],
      ],
      prompt: lines[stage],
      instead: ['مَنْ أَنَا؟', 'Who am I?'],
      next: [3, 3, 1][stage],
      ready: stage === 3,
      note: stage === 3 ? 'How will you give the answer?' : 'Line ' + (stage + 1) + ' of three',
      miss:
        stage < 2
          ? 'Razan holds up a hand. There’s another line.'
          : 'A lamp needs feeding too. Which of these sleeps in a jar?',
    };
  }
  if (i === 5 && n === 6) {
    const late = route[4] === '2';
    const load = [
      ['عَرَبَةٌ', 'Cart'],
      ['كِيسٌ', 'Sack'],
    ];
    const flip = stage === 0 || stage === 3;
    return {
      title: 'Replace each pebble. What does Suhayl have on the road?',
      items: flip ? load : [load[1], load[0]],
      next: Number(late === flip),
      ready: stage === 4,
      note: stage + ' of 4 loads',
      prompt:
        stage < 4
          ? [
              ['الْحَصَاةُ الْأُولَى', 'The first stone'],
              ['الْحَصَاةُ الثَّانِيَةُ', 'The second'],
              ['الْحَصَاةُ الثَّالِثَةُ', 'The third'],
              ['الْحَصَاةُ الْأَخِيرَةُ', 'The last'],
            ][stage]
          : undefined,
      miss: late
        ? 'The wax is set. What did Suhayl put on his only cart?'
        : 'Rim asked in time. What does Suhayl need three more of?',
    };
  }
  if (i === 6 && n === 10) {
    const items = [
      ['الْآنَ', 'Now'],
      ['سَاخِنٌ', 'Hot'],
      ['وَاحِدٌ', 'One'],
      ['رَغِيفٌ', 'Loaf'],
      ['فُتَاتٌ', 'Crumbs'],
      ['غَدًا', 'Tomorrow'],
    ];
    const order = [3, 2, 1, 0];
    return {
      title: 'Give the clerk four words.',
      items,
      next: order[stage],
      ready: stage === 4,
      prompt: stage
        ? [0, 1].map((k) =>
            order
              .slice(0, stage)
              .map((j) => items[j][k])
              .join(' ')
          )
        : undefined,
      note:
        stage +
        ' of 4 · ' +
        [
          'Name the thing.',
          'How many?',
          'What’s it like?',
          'When?',
          'The clerk tries all four in one breath.',
        ][stage],
      echo: [
        ['هَلْ نَبْدَأُ بِالْوَقْتِ؟', 'Do we start with the time?'],
        null,
        null,
        null,
        ['لِي فِي كُمِّي الْآخَرِ شَيْءٌ مِنْهُ.', 'I still have some in my other sleeve.'],
        ['أَقْرَأُ فَصْلًا آخَرَ إِذَنْ.', 'Time to read another chapter then.'],
      ],
      miss: 'Try the four again. You can look back at the agreement.',
    };
  }
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0) {
    s.gone = n >= 7;
    s.driver = s.gone && route[6] === '0' ? Number(route[5]) : null;
    s.spilt = route[1] === '2' && n < 5;
    s.lift = n <= 1 ? 2 : n < 5 ? 6 : 4;
    s.x = n === 6 ? [80, 146, 237][route[5]] : n >= 7 ? 211 : 147;
  }
  if (i === 1) {
    s.steps = n < 4 ? 0 : n === 4 ? 10 * stage : 30;
    s.x = n < 4 ? 79 : n === 4 ? 70 + stage * 60 : n < 8 ? 234 : n === 8 ? 89 : 160;
    s.meet = route[4] === '2' || route[9] === '0';
  }
  if (i === 2) {
    s.x =
      n === 5 && stage
        ? [265, 160, 55][stage - 1]
        : [160, 56, 264, 250, 160, 56, 164, 246, 123, 236, 56, 154, 154][n];
    s.high = n !== 4 || stage === 0;
    s.repaired = [2, 1, 0].slice(0, n < 5 ? 0 : n === 5 ? stage : 3);
    s.clay = route[3] === '1' || route[10] === '0';
  }
  if (i === 3) {
    s.placed = n < 3 ? 0 : n === 3 ? stage : 15;
    s.x = n >= 6 && route[5] === '0' ? 231 : n < 6 ? 159 : 111;
  }

  if (i === 4) {
    s.gone = n >= 9;
    s.x =
      n === 0 || n === 1
        ? 101
        : n === 5 || n === 6
          ? route[4] === '1'
            ? 183
            : 96
          : n > 6 && n < 9 && route[5] === '1'
            ? 248
            : route[4] === '1'
              ? 189
              : 100;
  }
  if (i === 5) {
    s.n = n < 6 ? 0 : n === 6 ? stage : 4;
    s.carts = route[4] !== '2';
    s.seal = route[4] === '2' || n >= 7;
    s.x = n === 5 && route[4] === '1' ? 99 : n === 6 ? 97 + 43 * Math.min(stage, 3) : 160;
  }
  if (i === 6) {
    s.complete = route[0] === '1' || n > 14;
    s.hi = !s.complete && n >= 4 && n <= 5;
    s.x =
      n === 0
        ? 154
        : n === 1
          ? 106
          : n === 2 || n === 3
            ? 160
            : n === 5
              ? 216
              : n >= 14 && route[7] === '0'
                ? 155
                : 178;
  }
  return s;
}

export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 2 && n === 5) return [55, 160, 265].map((x) => rect(x, 102, 89, 75));
    if (i === 4) return [54, 100, 142].map((x) => rect(x, 106, 42, 56));
    if (i === 3) return [103, 136, 169, 202].map((x) => rect(x, 112, 33, 56));
  }
  if (i === 0 && n === 5)
    return [rect(45, 138, 65, 68), rect(160, 167, 56, 48), rect(270, 138, 70, 68)];
  if (i === 1 && n === 0) return [rect(65, 63, 111, 104), rect(255, 63, 111, 104)];
  if (i === 2 && n === 1) return [rect(265, 98, 88, 73), rect(160, 98, 88, 73)];
  if (i === 2 && n === 3) return [rect(160, 98, 88, 73), rect(55, 98, 88, 73)];

  if (i === 4 && n === 5)
    return [rect(213, 139, 41, 49), rect(262, 119, 55, 62), rect(100, 85, 139, 106)];
  if (i === 6 && n === 12) return [rect(160, 110, 57, 60), rect(100, 110, 57, 60)];
  if (i === 6 && n === 14) return [rect(220, 110, 57, 60)];
  return [];
}
export function interpret(id, n, route, index, answer) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 11 && index === 0 && route[6] === '1')
    return {
      ...answer,
      effect:
        'Sanaa has baked with it and fed her forty. A jar of what’s left travels between sacks of salt. Adil marks it “Bread?”',
    };
  if (i === 0 && n === 11 && index === 0 && route[5] === '2')
    return {
      ...answer,
      effect:
        'Munawar repeats the address, looks at the empty space for the house, then sails with the jar in the shadow of his mast.',
    };
  if (i === 1 && n === 8 && index === 0 && route[7] === '0')
    return {
      ...answer,
      effect:
        'Bashir starts explaining. Then he spots Harun’s handwriting on the little packet of lentils. He runs a finger under the line, twice.',
    };
  if (i === 1 && n === 11 && index === 0 && route[9] === '0')
    return {
      ...answer,
      effect:
        'Two hands reach for the sack at once. Harun says he hasn’t yet spent his half of the price of the old sign. Bashir has kept his half too.',
    };
  if (i === 2 && n === 10 && !index && route[3] === '1')
    return {
      ...answer,
      effect:
        'She gives you the first nail, a little bent where the wet clay came away from her bench. You fold clean cloth round it for the Camp.',
    };

  if (i === 2 && n === 11 && index === 0 && route[8] === '2')
    return {
      ...answer,
      effect:
        'Nabil works through supper. He has all three repairs but the last plate is empty. Huda sends a loaf over with a note tied round it.',
    };
  if (i === 3 && n === 9 && route[5] === '3')
    return {
      ...answer,
      effect:
        'Adnan counts Kamal’s coins again at the door. Kamal takes them back. Coffee comes to the table after that, a little cold.',
    };
  if (i === 4 && n === 10 && route[5] === '1')
    return {
      ...answer,
      effect:
        'You give Razan your answer from the step. The traveller watches you settle into the seat you kept.',
    };
  if (i === 6 && route[0] === '1' && n === 4 && index === 0)
    return {
      ...answer,
      effect:
        'Tahir tells the lad about you. You remembered the word for “now” right at the beginning.',
    };
  return answer;
}
