// The three stones and the counters on the sill are separate from
// dialogue. Stage is checked by the archive for this turn only.
const rooms = [
  'STO-FRM-1',
  'STO-FRM-2',
  'STO-FRM-3',
  'STO-FRM-4',
  'STO-FRM-5',
  'STO-FRM-6',
  'MAS-FRM',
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
  if (i === 0 && n === 6)
    return chain(
      stage,
      'Three carrots for Samah. Tap the first bed three times.',
      [
        ['الْحَوْضُ الْأَوَّلُ', 'First bed'],
        ['الْحَوْضُ الثَّانِي', 'Second bed'],
      ],
      [0, 0, 0],
      [
        ['جَزَرَةٌ وَاحِدَةٌ', 'One carrot'],
        ['جَزَرَتَانِ', 'Two carrots'],
        ['ثَلَاثُ جَزَرَاتٍ', 'Three carrots'],
      ],
      stage + ' of 3 in the basket',
      'The children will be here tomorrow for the bed on your right.'
    );
  if (i === 1 && n === 6)
    return chain(
      stage,
      'Three stones on the wall. Lay the rule in order.',
      [
        ['الْحَقْلُ', 'Field'],
        ['الْحَجَرُ', 'Stone'],
        ['الْبُسْتَانُ', 'Garden'],
      ],
      [2, 1, 0],
      [
        ['مَاذَا نَسْقِي أَوَّلًا؟', 'What gets water first?'],
        ['مَاذَا يَلْمَسُ الْمَاءُ؟', 'What does the water touch?'],
        ['وَبَعْدَ ذَلِكَ؟', 'And then?'],
      ],
      stage + ' of 3 stones on the wall',
      'Garden first. Watch the water, then see to the field.'
    );
  if (i === 1 && n === 7)
    return chain(
      stage,
      'Turn the wheel together. Count up from one.',
      [
        ['ثَلَاثَةٌ', 'Three'],
        ['وَاحِدٌ', 'One'],
        ['عَشَرَةٌ', 'Ten'],
        ['اِثْنَانِ', 'Two'],
      ],
      [1, 3, 0],
      [
        ['هَلْ نَبْدَأُ؟', 'Shall we start?'],
        ['وَاحِدٌ، ثُمَّ...', 'One, then…'],
        ['اِثْنَانِ، ثُمَّ...', 'Two, then…'],
      ],
      [
        'Hanan and Shafi take hold.',
        'One spoke turns.',
        'The left gate lifts.',
        'A stream reaches the fields.',
      ][stage],
      'Shafi stops to get his breath. One, two, three.'
    );
  if (i === 2 && n === 5)
    return chain(
      stage,
      'Match each guest with a jar. Point to the jar or choose below.',
      [
        ['كُمَّثْرَى', 'Pear'],
        ['رُمَّانٌ', 'Pomegranate'],
        ['تُفَّاحٌ', 'Apple'],
      ],
      [2, 0, 1],
      [
        ['أُحِبُّ الْفَاكِهَةَ الصُّلْبَةَ.', 'I like firm fruit.'],
        ['أُرِيدُ شَيْئًا حُلْوًا لَيِّنًا.', 'I’d like something sweet and soft.'],
        ['مَاذَا عِنْدَكِ مِنَ الْحَامِضِ؟', 'What have you got that’s sour?'],
      ],
      stage + ' of 3 guests served',
      'Remember the pear on the left, pomegranate in the middle and apple on the right.'
    );
  if (i === 3 && n === 4)
    return chain(
      stage,
      'Take Dawud round the yard. Tap each thing he needs to see.',
      [
        ['الْحَوْضُ', 'Trough'],
        ['الْبَابُ', 'Gate'],
        ['الْأَثَرُ', 'Track'],
      ],
      [0, 1, 2],
      [
        ['مِنْ أَيْنَ يَخْرُجُ الْمَاءُ؟', 'Where does the water escape?'],
        ['وَمِنْ أَيْنَ خَرَجَتِ الشَّاةُ؟', 'Which way did the sheep get out?'],
        ['وَمِنْ أَيْنَ مَرَّتِ الْبَقَرَةُ الْأَخِيرَةُ؟', 'Which way did the last cow go?'],
      ],
      stage + ' of 3 things reported',
      'Water low on the left. A loose gate in the middle and tracks on the ground.'
    );
  if (i === 4 && n === 5) {
    const tool = [
      ['ذِرَاعِي', 'My arm'],
      ['ذِرَاعُ عِمْرَانَ', 'Imran’s arm'],
      ['الرَّغِيفُ', 'Loaf'],
      ['الْخَيْطُ', 'String'],
    ][route[3]];
    return chain(
      stage,
      'Compare each board with the thread by the oven.',
      [
        ['أَقْصَرُ', 'Shorter'],
        ['أَطْوَلُ', 'Longer'],
        ['مِثْلُهُ', 'Same length'],
      ],
      [1, 0, 2],
      [
        [
          'عَلَى الْخَشَبَةِ الْأُولَى أَرْبَعُ زِيَادَاتٍ.',
          'Four notches over on the first board.',
        ],
        ['يَنْقُصُ الثَّانِيَةَ شِبْرٌ.', 'The second is a span short.'],
        ['يَلْتَقِي الطَّرَفَانِ هُنَا.', 'Both ends meet here.'],
      ],
      tool[1] + ' · ' + stage + ' of 3 boards checked',
      'If it runs past both marks choose longer. Misses one mark? Shorter.'
    );
  }
  if (i === 5 && n === 7) {
    const at = route[1] === '0';
    return chain(
      stage,
      at
        ? 'Call from the cart. Which team goes to which door?'
        : 'Under the tree. Where is each leader taking a team?',
      [
        ['الْحَظِيرَةُ', 'Barn'],
        ['الْمَطْبَخُ', 'Kitchen'],
        ['مَكْتَبَةُ الْبُذُورِ', 'Seed library'],
      ],
      at ? [0, 1, 2] : [2, 0, 1],
      at
        ? [
            ['حَنَانُ أَوَّلًا.', 'Hanan first.'],
            ['ثُمَّ شَافِي.', 'Then Shafi.'],
            ['نُوحٌ أَخِيرًا.', 'Nuh last.'],
          ]
        : [
            ['نُوحٌ مَعَ قَمْحِ السَّنَةِ الْقَادِمَةِ.', 'Nuh with next year’s wheat.'],
            ['حَنَانُ فِي الطَّرِيقِ الطَّوِيلِ.', 'Hanan on the long road.'],
            ['شَافِي عَلَى اللَّوْحِ.', 'Shafi on the plank.'],
          ],
      stage + ' of 3 leaders ready',
      'Barn on the left for Hanan, kitchen in the middle for Shafi. Nuh will go to the right.'
    );
  }
  if (i === 5 && n === 9) {
    const lost = route[7] === '1';
    return chain(
      stage,
      lost
        ? 'Move two shares. Who will take each one and who stays?'
        : 'What did the kitchen want in each basket?',
      lost
        ? [
            ['شَافِي', 'Shafi'],
            ['نُوحٌ', 'Nuh'],
            ['حَنَانُ', 'Hanan'],
          ]
        : [
            ['الْبَصَلُ', 'Onions'],
            ['الْقَمْحُ', 'Wheat'],
            ['الْكَيْلُ', 'Measure'],
          ],
      lost ? [1, 0, 2] : [1, 2, 0],
      lost
        ? [
            ['لِمَكْتَبَةِ الْبُذُورِ', 'For the seed library'],
            ['لِلْمَطْبَخِ', 'For the kitchen'],
            ['مَنْ يَبْقَى؟', 'Who stays?'],
          ]
        : [
            ['السَّلَّةُ الْأُولَى', 'First basket'],
            ['الثَّانِيَةُ', 'Second'],
            ['الثَّالِثَةُ', 'Third'],
          ],
      lost ? stage + ' of 3 leaders called.' : stage + ' of 3 baskets packed.',
      lost
        ? 'Hanan has her share. Nuh kept back next year’s wheat.'
        : 'Read the kitchen slip again. The third basket stayed empty so the cook could put something in it.'
    );
  }
  if (i === 6 && n === 8) {
    const written = route[1] === '1';
    const items = [
      ['ثَلَاثَةٌ', 'Three'],
      ['اِثْنَانِ', 'Two'],
      ['أَرْبَعَةٌ', 'Four'],
      ['وَاحِدٌ', 'One'],
    ];
    const sequence = [3, 1, 0, 2];
    return chain(
      stage,
      written
        ? 'Slide one word at a time under the door. Count from one to four.'
        : 'Call the steps to Nuh from one to four.',
      items,
      sequence,
      [['اِبْدَئِي الْآنَ.', 'Begin now.'], ...sequence.map((x) => items[x])],
      'On the sill · ' + stage + ' of 10 steps',
      'Move a pebble for each step. You can stop after four.'
    );
  }
}
// Only past choices determine the planting. Never record a drawing,
// draft sentence or separate state beside the existing numeric route.
export function planting(route) {
  const step = route[7] === '1' ? 2 : 1;
  const distance = route[12] === '1' ? 9 : 10;
  const path = [];
  for (let k = 1; k <= distance; k++) {
    if (k % step) continue;
    const x = route[4] === '1' ? 272 - 21 * k : 41 + 21 * k;
    const bend = k === 5 || k === 6 ? [0, -8, 8][route[9]] : 0;
    path.push([x, bend ?? 0]);
  }
  return path;
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0) {
    s.sacks = route[0] === undefined ? null : route[0] === '1';
    s.x = n === 6 ? 85 : n === 7 ? 229 : n === 8 ? 255 : n === 9 ? 102 : 159;
    s.picked = n < 6 ? 0 : n === 6 ? stage : 3;
  }
  if (i === 1) {
    s.run = n > 7 || (n === 7 && stage === 3);
    s.fed = n < 8 || route[10] === '0';
    s.cloud = n >= 4 && route[3] === '1';
    s.placed = n < 6 ? 0 : n === 6 ? stage : 3;
    s.x = n === 9 || n === 10 ? 181 : n === 6 ? 125 + Math.min(2, stage) * 33 : 158;
    s.wheel = n === 7 ? stage : 0;
  }
  if (i === 2) {
    s.long = route[6] === '1';
    s.n = n < 3 ? 0 : n === 3 ? 1 : n <= 6 ? 2 : 3;
    s.x = n === 3 ? 69 : n === 4 ? 251 : n === 5 && stage ? [251, 69, 160][stage - 1] : 160;
  }
  if (i === 3) {
    s.closed = n > 4;
    s.groups = route[9] === '0';
    s.x = n === 4 && stage ? [97, 144, 233][stage - 1] : n === 3 ? 229 : 148;
  }
  if (i === 4) {
    s.long = route[6] === '1';
    s.finish = n >= 8;
    s.x = n === 1 || n === 4 || n === 10 ? 198 : n === 7 || n === 8 ? 121 : 153;
    s.size = n === 5 ? [88, 39, 60, 60][stage] : n > 5 && !s.long ? 60 : 88;
  }
  if (i === 5) {
    s.ended = n > 7;
    s.loads = [0, 0, 0];
    if (n === 7)
      for (const j of (route[1] === '0' ? [0, 1, 2] : [2, 0, 1]).slice(0, stage)) s.loads[j] = 1;
    if (s.ended)
      s.loads =
        route[7] === '1' && n <= 9
          ? [
              [3, 0, 0],
              [2, 0, 1],
              [1, 1, 1],
            ][n === 8 ? 0 : Math.min(stage, 2)]
          : [1, 1, 1];
    s.x = (n >= 12 && route[11] === '1') || (n < 12 && route[1] === '1') ? 71 : 160;
  }
  if (i === 6) {
    s.closed = n < 14;
    s.grown = false;
    s.count =
      n < 8
        ? 0
        : n === 8
          ? stage
          : n <= 10
            ? 4
            : n === 11
              ? 6
              : n === 12
                ? 8
                : route[12] === '1'
                  ? 9
                  : 10;
    s.row = planting(route);
    s.worker = route[4] === '1' ? 35 : 269;
  }
  return s;
}
export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 0) return [49, 271].map((x) => rect(x, 140, 65, 76));
    if (i === 2) return [69, 160, 251].map((x) => rect(x, 119, 81, 70));
    if (i === 3) return [rect(47, 140, 70, 65), rect(150, 83, 120, 44), rect(214, 133, 72, 52)];
    if (i === 5 && n === 7) return [48, 160, 272].map((x) => rect(x, 82, 83, 125));
    return [];
  }
  if (i === 1 && n === 3)
    return [
      rect(268, 101, 48, 42),
      rect(84, 73, 46, 49),
      rect(270, 44, 50, 47),
      rect(213, 119, 43, 47),
    ];
  if (i === 1 && n === 9) return [rect(212, 168, 51, 48)];
  if (i === 2 && n === 3) return [rect(69, 119, 81, 70), rect(251, 119, 81, 70)];
  if (i === 2 && n === 5) return [rect(160, 119, 81, 70), rect(69, 119, 81, 70)];
  if (i === 4 && n === 0) return [rect(201, 94, 45, 44), rect(73, 64, 101, 79)];
  if (i === 5 && n === 1) return [rect(160, 166, 91, 49), rect(41, 159, 72, 66)];
  return [];
}
export function interpret(id, n, route, index, answer) {
  if (!answer.ok) return answer;
  const i = rooms.indexOf(id);
  if (i === 0 && n === 10 && route[4] === '2')
    return {
      ...answer,
      effect:
        answer.effect +
        ' There’s a hoe by the gate with your name on it. Your shift ends at the next bell.',
    };
  if (i === 0 && n === 10 && route[4] === '1')
    return {
      ...answer,
      effect:
        'When you turn the sheet over the witness’s name is still there. Naim slips the agreement into a dry box.',
    };
  if (i === 1 && n === 11 && route[3] === '1')
    return {
      ...answer,
      effect:
        'The sun disappears. This time Hanan watches the foot of the stone instead of waiting for the shadow to return.',
    };
  if (i === 2 && n === 11 && route[6] === '2')
    return {
      ...answer,
      effect:
        'The tired traveller sends back the lid. Someone scratched the word for sour into the wood.',
    };
  if (i === 3 && n === 8 && route[1] === '1')
    return {
      ...answer,
      effect:
        'You cross out the guess in the morning book. Yahya adds a tiny mark beside the ninth notch for her new calf.',
    };
  if (i === 4 && n === 9 && route[6] === '1')
    return {
      ...answer,
      effect:
        'The next loaf is folded twice. Imran writes the word for “whose” beside the long mark.',
    };
  if (i === 5 && n === 11 && route[7] === '1')
    return {
      ...answer,
      effect:
        answer.effect +
        ' You cut the onion very thin. Even Fathi asks for the names to be called out again.',
    };
  if (i === 6 && n === 13) {
    const seeds = planting(route).length;
    return {
      ...answer,
      effect:
        'The bar lifts. ' +
        seeds +
        ' little hollows remain. ' +
        ['A straight row.', 'A bend towards the mill.', 'A bend towards your window.'][route[9]],
    };
  }
  return answer;
}
