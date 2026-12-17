const titles = [
  'STO-LIB-1',
  'STO-LIB-2',
  'STO-LIB-3',
  'STO-LIB-4',
  'STO-LIB-5',
  'STO-LIB-6',
  'MAS-LIB',
];
export function taskFor(id, n, route, stage) {
  const i = titles.indexOf(id);
  if (i === 0 && n === 4) {
    const items = [
      ['لَا', 'Don’t'],
      ['أَنَا', 'I'],
      ['تَأْتِي', 'come'],
      ['أُمِّي', 'Mum'],
      ['بِخَيْرٍ', 'well'],
    ];
    const order = [3, 1, 4, 0, 2];
    return {
      title: 'Leave the paper here and carry the five words over the step.',
      items,
      next: order[stage],
      note: stage + ' of 5 · Start with the person he’s writing to.',
      prompt: stage
        ? [0, 1].map((k) =>
            order
              .slice(0, stage)
              .map((j) => items[j][k])
              .join(' ')
          )
        : undefined,
      ready: stage === 5,
      miss: 'Mazin unfolds his hand and counts on his fingers. His mother first, then two words about himself. The warning takes the last two.',
    };
  }
  if (i === 1 && n === 4) {
    const items = [
      ['الْمَاءُ فِي الْبِئْرِ.', 'The water in the well.'],
      ['الْبَيْتُ فِي آخِرِ الطَّرِيقِ.', 'The house at the end of the road.'],
      ['الْجَمَلُ يَشْرَبُ الْمَاءَ.', 'The camel drinks water.'],
      ['الْبِئْرُ قُرْبَ الْبَيْتِ.', 'The well near the house.'],
    ];
    return {
      title:
        'Sew the loose leaves. The last word joins the next first word, even if its final vowel changes.',
      prompt: [
        ['رَفَعَ رَأْسَهُ الْجَمَلُ.', 'The camel raised its head.'],
        items[2],
        items[0],
        items[3],
      ][stage],
      note: stage + 5 + ' of 9 leaves sewn. The thin slip stays loose.',
      items,
      next: [2, 0, 3, 1][stage],
      ready: stage === 4,
      miss: 'Rafiq’s camel drinks the well and the well walks home. Unpick the last stitch.',
    };
  }
  if (i === 2 && n === 6) {
    return {
      marks: true,
      title: 'Put one mark over the first letter. Use the matching slip, then show Dima why.',
      items: [
        ['جُ', ''],
        ['جَ', ''],
      ],
      next: 1,
      ready: stage === 1,
      miss: 'Dima tries grammar. Basil goes right back to the cover and asks you to try again.',
    };
  }
  if (i === 3 && n === 4) {
    return {
      title: 'Read the order with different dots. Stop at the word that makes sense.',
      items: [
        ['خُبْزٌ', 'Bread'],
        ['حِبْرٌ', 'Ink'],
        ['خَبَرٌ', 'News'],
      ],
      next: 0,
      ready: stage === 1,
      echo: [
        null,
        [
          'وَصَلَ الْحِبْرُ. شُكْرًا لَكُمْ. تَعَشَّيْنَا تَمْرًا.',
          'The ink arrived. Thank you. We had dates for supper.',
        ],
        [
          'وَصَلَ الْخَبَرُ. وَمَتَى يَصِلُ الْعَشَاءُ؟',
          'The news arrived. When will supper come?',
        ],
      ],
      miss: 'Think of the four people on the roof. Which one would they want still warm?',
    };
  }
  if (i === 4 && n === 6) {
    const sky = [
      ['الشَّفَقُ', 'Twilight'],
      ['ظَلَامٌ', 'Darkness'],
      ['ضَوْءُ الْفَجْرِ', 'Dawn light'],
      ['فَرَاغٌ', 'A gap'],
    ];
    const later = route[4] === '1';
    const target = later ? [0, 3, 1, 2] : [0, 1, 3, 2];
    return {
      title: 'Lay out four observations. Leave a blank for the hour of sleep.',
      items: sky,
      next: target[stage],
      ready: stage === 4,
      note:
        (later ? 'You missed the first watch. ' : 'Lamis slept through the second watch. ') +
        target
          .slice(0, stage)
          .map((j) => sky[j][1])
          .join(' · '),
      miss: 'Check the watch record. Mark the hour nobody observed, even if it spoils the page.',
    };
  }
  if (i === 5 && n === 6) {
    return {
      title: 'File each report according to its source.',
      items: [
        ['رَأَيْتُ', 'I saw'],
        ['سَمِعْتُ', 'I heard'],
        ['لَا نَدْرِي', 'We don’t know'],
      ],
      prompt: [
        [
          'وَقَفْتُ عِنْدَ الْبَابِ وَعَدَدْتُ ثَلَاثَةَ جِمَالٍ.',
          'I stood at the door and counted three camels.',
        ],
        [
          'ثَلَاثُونَ جَمَلًا. لَا اسْمَ عَلَى الْوَرَقَةِ.',
          'Thirty camels. No name on the sheet.',
        ],
        ['أَخْبَرَنِي الْخَبَّازُ عَنِ السَّيْلِ.', 'The baker told me about the flood.'],
      ][stage],
      next: [0, 2, 1][stage],
      ready: stage === 3,
      note: stage + ' of 3 filed',
      miss: 'Who was there? Separate an eyewitness, a second-hand report and an unsigned number.',
    };
  }
  if (i === 5 && n === 9 && route[8] === '2') {
    const items = [
      ['إِلَى رَأْسِي.', 'Up to my head.'],
      ['إِلَى رُكْبَتِي.', 'Up to my knee.'],
      ['لَا أَعْرِفُ.', 'I don’t know.'],
    ];
    return {
      title: 'Latif has his ruler ready. Point high or low on the wall, or put down the ruler.',
      items,
      choose: true,
      next: 0,
      ready: stage > 0,
      note:
        stage === 3
          ? 'Latif has put the ruler away.'
          : stage
            ? 'A blue line for your guess. Would you sign beneath it?'
            : 'Latif can rub a line out.',
    };
  }
  if (i === 6 && n === 8) {
    const options = [
      ['خُبْزٌ', 'Bread'],
      ['حِبْرٌ', 'Ink'],
      ['خَبَرٌ', 'News'],
    ];
    return {
      title: 'Set one thing beside each line.',
      items: options,
      prompt: [
        [
          'لَمْ يَبْقَ لِي … وَالصَّفْحَةُ لَمْ تَتِمَّ.',
          'I have no … left and the page is unfinished.',
        ],
        ['وَجَاءَتْنِي بِشَيْءٍ مِنَ … وَهُوَ سَاخِنٌ.', 'She brought me some … while it was hot.'],
        ['لَا … مِنَ الْبَيْتِ.', 'No … from home.'],
      ][stage],
      note: stage + ' of 3 meanings restored',
      next: [1, 0, 2][stage],
      ready: stage === 3,
      echo: [
        [
          [
            'لَمْ يَبْقَ لِي خُبْزٌ وَالصَّفْحَةُ لَمْ تَتِمَّ.',
            'I have no bread left and the page is unfinished.',
          ],
          null,
          [
            'لَمْ يَبْقَ لِي خَبَرٌ وَالصَّفْحَةُ لَمْ تَتِمَّ.',
            'I have no news left and the page is unfinished.',
          ],
        ],
        [
          null,
          [
            'وَجَاءَتْنِي بِشَيْءٍ مِنَ الْحِبْرِ وَهُوَ سَاخِنٌ.',
            'She brought me some ink while it was hot.',
          ],
          [
            'وَجَاءَتْنِي بِشَيْءٍ مِنَ الْخَبَرِ وَهُوَ سَاخِنٌ.',
            'She brought me some news while it was hot.',
          ],
        ],
        [
          ['لَا خُبْزَ مِنَ الْبَيْتِ.', 'No bread from home.'],
          ['لَا حِبْرَ مِنَ الْبَيْتِ.', 'No ink from home.'],
          null,
        ],
      ][stage],
      miss: 'Ilyas holds the place with his finger. Try reading the line with another set of dots.',
    };
  }
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0)
    s.x =
      n === 0 || n === 3 || n === 4 || n > 10 ? 160 : n < 3 ? 94 : n === 8 || n === 9 ? 205 : 237;
  if (i === 1) {
    s.n = n < 4 ? 0 : n > 4 ? 4 : stage;
    s.x = n === 4 ? [121, 148, 175, 202, 229][stage] : n > 5 ? 229 : 139;
  }
  if (i === 2) {
    s.n = n >= 7 ? 3 : n === 6 ? 2 : 1;
    s.x =
      n === 4
        ? route[3] === '0'
          ? 251
          : 100
        : n === 5
          ? 75
          : n === 7 && route[6] === '0'
            ? 240
            : n === 9
              ? [75, 156, 282][route[8]]
              : 160;
  }
  if (i === 3) {
    s.n = n < 4 ? -1 : n === 4 ? stage - 1 : n === 5 ? 1 : 2;
    s.x =
      n === 3 && route[0] === '1'
        ? 91
        : n === 5
          ? 64
          : n === 7
            ? 254
            : n === 9 && route[8] === '0'
              ? 160
              : 201;
  }
  if (i === 4) {
    s.gap = route[4] === '1' ? 1 : 2;
    s.seen = n < 4 ? 1 : n === 4 ? 1 : n === 5 ? 3 : n === 6 ? stage : 4;
    s.x = n === 6 ? 61 + 65 * Math.min(3, stage) : n > 6 ? (route[8] === '1' ? 132 : 193) : 158;
  }
  if (i === 5) {
    s.n = n === 9 && route[8] === '2' ? [0, 5, 2, 0][stage] : 0;
    s.x =
      n === 6 && stage
        ? [46, 254, 150][stage - 1]
        : n <= 2
          ? route[0] === '1'
            ? 254
            : 46
          : n === 8
            ? 205
            : 160;
    s.boxes = n < 6 ? 0 : n === 6 ? stage : 3;
  }
  if (i === 6) {
    s.used = [1, 0, 2].slice(0, n < 8 ? 0 : n === 8 ? stage : 3);
    s.x = n === 8 ? [161, 206, 116, 161][stage] : n === 3 ? 209 : n === 7 ? 112 : 161;
  }
  return s;
}
export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 3) return [64, 160, 256].map((x) => rect(x, 112, 74, 61));
    if (i === 5 && n === 9) return [rect(160, 22, 115, 36), rect(160, 56, 115, 32)];
    if (i === 5) return [46, 150, 254].map((x) => rect(x, 154, 77, 62));
    if (i === 6) return [rect(75, 134, 68, 56), rect(247, 134, 68, 56), rect(160, 161, 68, 56)];
    return [];
  }
  if (i === 0 && n === 0) return [rect(74, 91, 134, 148), rect(246, 91, 134, 148)];
  if (i === 2 && n === 3) return [rect(268, 86, 70, 68), rect(84, 61, 57, 68)];
  if (i === 2 && n === 6) return [rect(268, 86, 70, 68), rect(160, 106, 73, 58)];
  if (i === 3 && n === 6) return [rect(256, 112, 73, 61), rect(64, 112, 73, 61)];
  if (i === 5 && n === 6) return [rect(150, 154, 77, 62), rect(46, 154, 77, 62)];
  return [];
}
export function interpret(id, n, route, index, a) {
  const i = titles.indexOf(id);
  if (i === 0 && n === 6 && !index && route[5] !== '0')
    return {
      ...a,
      effect:
        route[5] === '1'
          ? 'Rima brings him a glass and sends the other readers back to their tables. This time he wants to say it himself.'
          : 'Adil puts the seal back in his pocket. He says he can stay for one more line.',
    };
  if (i === 1 && n === 10 && index === 1 && route[9] === '1')
    return {
      ...a,
      effect:
        'Farid rubs his thumb over the mark and turns the book for you. The last letter of his name trails off into a pool of ink.',
    };
  if (i === 2 && n === 9 && index === 0 && route[8] === '1')
    return {
      ...a,
      effect:
        'He leaves the forty pages in their wrapper, but brings his stand to the window. Nobody else hears Basil ask him to read the book aloud.',
    };
  if (i === 2 && n === 11 && index === 0)
    return {
      ...a,
      effect:
        route[9] === '0'
          ? 'Nadim lifts a hand. He heard Basil say “I told them.” So did you.'
          : 'Basil calls “I told them.” Nadim leans forward and you repeat it once for him.',
    };
  if (i === 3 && n === 5 && index === 0 && route[3] === '2')
    return {
      ...a,
      effect:
        'One ink bottle in the basket. No bread. Yusra runs back for the chalk while Hamid catches the departing baker.',
    };
  if (i === 4 && n === 9 && index === 0 && route[8] === '1')
    return {
      ...a,
      effect:
        'Hani ties the signed sheet to the empty card. Lamis checks the string. Both go to the Archives.',
    };
  if (i === 5 && n === 9 && index === 0 && route[8] === '2')
    return {
      ...a,
      effect:
        'You tell him you were in the groves. He rubs out the blue line on the wall and moves your report to the box in the middle.',
    };
  if (i === 6 && n === 12 && index === 0 && route[11] === '0')
    return {
      ...a,
      effect:
        'Ilyas shifts the pen you left beside the word for ink. Its point falls exactly where the missing dot would be.',
    };
  return a;
}
