// A strip of low tide, a register and two women's recollections.
// Only story decisions are kept. Rehearsals can try a different carrier.
const rooms = [
  'STO-CST-1',
  'STO-CST-2',
  'STO-CST-3',
  'STO-CST-4',
  'STO-CST-5',
  'STO-CST-6',
  'MAS-CST',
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
const arrivals = [
  ['رَنَا', 'Rana'],
  ['سَمِيرٌ', 'Samir'],
  ['حُسَامٌ', 'Husam'],
];
const times = [
  ['الصَّبَاحُ', 'Morning'],
  ['الْمَسَاءُ', 'Evening'],
];

export function taskFor(id, n, route, stage) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 8)
    return chain(
      stage,
      'Read down Fadil’s pages. Leave what isn’t known blank.',
      [
        ['الْقَمَرُ', 'Moon'],
        ['السُّنْبُلَةُ', 'Wheat'],
        ['فَرَاغٌ', 'A space'],
      ],
      [0, 1, 2],
      [
        ['عَلَامَةُ الَّتِي غَادَرَتِ الرَّصِيفَ.', 'Mark of the woman seen leaving.'],
        [
          'عَلَامَةُ الَّتِي لَا نَعْرِفُ مَتَى رَحَلَتْ.',
          'Mark of the one whose departure time we don’t know.',
        ],
        ['مَاذَا نَتْرُكُ فِي مَكَانِ السَّاعَةِ؟', 'What do we leave where the time would go?'],
      ],
      ['Follow the ink.', 'One line closes.', 'One remains open.', 'A space for a later visit.'][
        stage
      ],
      'Follow the words about evening. Which mark did Fadil see at the quay?'
    );
  if (i === 0 && n === 10)
    return {
      ...chain(
        stage,
        'Tie Nadia’s three knots in the order on Ruba’s sheet.',
        arrivals,
        [0, 1, 2],
        [
          ['الَّتِي أَرَادَتْ مَكَانَ الْمُنْعَطَفِ.', 'The one who wanted just the turn.'],
          ['الَّذِي أَرَادَ السَّبَبَ.', 'The one who wanted a reason.'],
          ['الَّذِي جَاءَ وَفِي يَدِهِ وَصْفَةٌ.', 'The one who came with a recipe.'],
        ],
        'Knots · ' + stage + '/3',
        'Rana, then Samir, then the person with the bowl.'
      ),
      cover: true,
    };
  if (i === 1 && n === 4)
    return chain(
      stage,
      'Keep the three letters. Match the account to its ending.',
      [
        ['كَسَرَ', 'He broke'],
        ['كُسِرَ', 'Was broken'],
        ['اِنْكَسَرَ', 'Broke'],
      ],
      [0, 2, 1],
      [
        ['هُوَ فَعَلَ ذَلِكَ.', 'He did that.'],
        [
          'حَدَثَ ذَلِكَ لِلَّوْحِ. اِبْدَئِي بِالْأَلِفِ.',
          'It happened to the plank. Start with alif.',
        ],
        ['لَا نُسَمِّي أَحَدًا. اِبْدَئِي بِالْكَافِ.', 'We name no one. Start with kāf.'],
      ],
      'Read the marks closely · ' + stage + '/3',
      'Watch the vowel above kāf and the one below sīn. One form starts with an extra pair of letters.'
    );
  if (i === 1 && n === 8)
    return {
      title: 'Bring the two edges of the sail together.',
      items: [1, 2, 3, 4].map((j) => ['', 'Seam ' + j]),
      ready: stage === 15,
      mask: true,
      markOff: 'Join',
      markOn: 'Unpick',
      note: 'Marks joined · ' + (stage.toString(2).split('1').length - 1) + '/4',
    };
  if (i === 2 && n === 3)
    return chain(
      stage,
      'Cross out the old time. Keep both sheets.',
      times,
      [0, 1],
      [
        ['مَتَى كَانَ الْمَوْعِدُ؟', 'When was the meeting meant to be?'],
        ['وَمَتَى أَصْبَحَ؟', 'And now when is it?'],
      ],
      ['Two notices', 'Crossed out. Keep the other time.', 'The place stays the same.'][stage],
      'Find the sun for morning and the moon for evening.'
    );
  if (i === 2 && n === 9)
    return {
      ...chain(
        stage,
        'Pass on the change from the junction.',
        [['كَانَ', 'Was'], ['أَصْبَحَ', 'Became'], ...times],
        [0, 2, 1, 3],
        [
          [
            'الْفِعْلُ الَّذِي يَصِفُ الْمَوْعِدَ الْقَدِيمَ.',
            'The verb describing the old appointment.',
          ],
          ['وَقْتُهُ الْقَدِيمُ.', 'Its old time.'],
          ['فِعْلٌ يَدُلُّ عَلَى التَّغْيِيرِ.', 'The verb of change.'],
          ['الْوَقْتُ الْجَدِيدُ.', 'The new time.'],
        ],
        'Luay’s announcement · ' + stage + '/4',
        'Was, morning. Became, evening. Let the crossing-out help.'
      ),
      cover: true,
    };
  if (i === 3 && n === 5)
    return chain(
      stage,
      'Point to the person described, even when the name is the same.',
      [
        ['لَيْلَى الصَّيَّادَةُ', 'Layla the fisher'],
        ['لَيْلَى الْمُسَافِرَةُ', 'Layla the traveller'],
        ['مَيْسٌ', 'Mays'],
      ],
      [0, 2, 1],
      [
        ['الَّتِي قَرَأَتِ الرِّسَالَةَ مَرَّتَيْنِ.', 'The one who read the letter twice.'],
        ['الَّتِي تَقِفُ عِنْدَ الْعَلَمِ.', 'The one who stands by the flag.'],
        ['الَّتِي تَحْكِي بِسُرْعَةٍ.', 'The one who tells stories quickly.'],
      ],
      'House · flag · rock. Three people on the sand.',
      'The palm stands by the fisher’s house. Look at the rock for your friend.'
    );
  if (i === 3 && n === 9)
    return chain(
      stage,
      'Follow Layla’s letters in the wet sand.',
      [
        ['ل', 'Lām'],
        ['ي', 'Yāʾ'],
      ],
      [0, 1],
      [
        ['أَوَّلُ الِاسْمِ.', 'The start of the name.'],
        ['حَرْفٌ تَحْتَهُ نُقْطَتَانِ.', 'Two dots underneath the next letter.'],
      ],
      'Notice which way the stroke faces.',
      'Try the first two sounds of Layla’s name.'
    );
  if (i === 4 && n === 3)
    return chain(
      stage,
      'Return Suhaila’s three records to the right places.',
      [
        ['السَّلَّةُ', 'Basket'],
        ['الْغِلَافُ', 'Wrapper'],
        ['الْبِطَانَةُ', 'Lining'],
      ],
      [1, 2, 0],
      [
        ['مَا الَّذِي تَمَزَّقَ؟', 'What tore?'],
        ['أَيْنَ وَجَدَتِ الْوَرَقَ؟', 'Where did she find the paper?'],
        ['مَاذَا حَمَلْتِ إِلَى الدَّارِ؟', 'What did you carry to the house?'],
      ],
      'The wrapping book · ' + stage + '/3',
      'The outer wrapper tore. Think of the sound she heard under the lining.'
    );
  if (i === 4 && n === 8)
    return {
      ...chain(
        stage,
        'Put Nisrin’s three phrases in order before Lubaba uncovers the jar.',
        [
          ['فِي الظِّلِّ', 'In the shade'],
          ['غِطَاءٌ غَيْرُ مُحْكَمٍ', 'A loose lid'],
          ['كُلَّ صَبَاحٍ', 'Every morning'],
        ],
        [2, 0, 1],
        [
          ['مَتَى؟', 'When?'],
          ['أَيْنَ؟', 'Where?'],
          ['كَيْفَ نَتْرُكُ الْغِطَاءَ؟', 'How do we leave the lid?'],
        ],
        ['A label under the seal.', 'The spoon is ready.', 'One hand on the lid.', 'She opens it.'][
          stage
        ],
        'Begin with the timing. Where was it kept? How was it covered?'
      ),
      cover: true,
    };
  if (i === 5 && n === 6)
    return chain(
      stage,
      'Read what the seven dates actually say.',
      [
        ['حَدَثَ', 'Happened'],
        ['نِيَّةٌ', 'A plan'],
      ],
      [0, 1, 0],
      [
        ['اِشْتَرَيْتُ تَذْكِرَةً.', 'I bought a ticket.'],
        ['سَأُبْحِرُ فِي السَّفِينَةِ.', 'I shall sail on the ship.'],
        ['بَقِيتُ عِنْدَ الرَّصِيفِ.', 'I stayed on the quay.'],
      ],
      'Mark the log · ' + stage + '/3',
      'Listen for the small extra sound that points forward. Read which trip he did make.'
    );
  if (i === 5 && n === 8)
    return chain(
      stage,
      'Show which craft belongs in each line of Safiya’s log.',
      [
        ['السَّفِينَةُ', 'Ship'],
        ['الْقَارِبُ', 'Little boat'],
      ],
      [0, 1],
      [
        ['لَمْ تُبْحِرْ.', 'She didn’t sail.'],
        ['مَرْبُوطٌ بِحَبْلَيْنِ.', 'It’s tied up with two ropes.'],
      ],
      'Look for the tall sail and the little seats.',
      'The captain sat in the smaller one to read.'
    );
  if (i === 6 && n === 3)
    return chain(
      stage,
      'Place the first three things on Maryam’s rug.',
      [
        ['قَلَمٌ', 'Pen'],
        ['كِتَابٌ', 'Book'],
        ['بِطَاقَةٌ', 'Card'],
      ],
      [1, 2, 0],
      [
        ['مَاذَا حَمَلَتْ فِي الْوَاحَةِ؟', 'What did she carry in the Oasis?'],
        ['مَاذَا تَرَكَتْ دُونَ اسْمٍ؟', 'What did she leave unsigned?'],
        ['مَا هِيَ الْجَائِزَةُ الَّتِي لَمْ تَأْخُذْهَا؟', 'What prize did she leave behind?'],
      ],
      'Objects on the rug · ' + stage + '/7',
      'Book at school, blank card at the Library, prize at the shop.'
    );
  if (i === 6 && n === 7)
    return chain(
      stage,
      'Follow Layla through two more places.',
      [
        ['خَيْطٌ', 'Thread'],
        ['كُوبٌ', 'Cup'],
      ],
      [1, 0],
      [
        ['مَاذَا كَانَ مَعَهَا عِنْدَ الْحُقُولِ؟', 'What did she have at the fields?'],
        ['مَاذَا أَخَذَتْ مِنَ الْخَيْمَةِ؟', 'What did she take from the tent?'],
      ],
      'Objects on the rug · ' + (stage + 3) + '/7',
      'What could have spilled into her sleeve?'
    );
  if (i === 6 && n === 12)
    return chain(
      stage,
      'Lay down the last two pictures in order.',
      [
        ['جَرَّةٌ', 'Jar'],
        ['دَوَاةٌ', 'Ink pot'],
      ],
      [1, 0],
      [
        [
          'مَاذَا اِسْتَعْمَلْتِ لِكِتَابَةِ الرِّسَالَةِ؟',
          'What did you use to write the letter?',
        ],
        ['مَاذَا وَصَلَ إِلَى الْبَحْرِ؟', 'What came to the sea?'],
      ],
      'Objects on the rug · ' + (stage + 5) + '/7',
      'The letter from the mountain came before the meal at Hani’s.'
    );
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0) {
    s.knots = n < 10 ? 0 : n === 10 ? stage : 3;
    s.glow = n < 8 ? 0 : n < 10 ? 1 : route[9] === '1' ? 2 : 1;
    s.x = n < 2 ? 122 : n === 5 ? 92 : n === 6 ? 247 : 163;
  }
  if (i === 1) {
    s.timber = n > 6;
    s.mask = n < 8 ? 0 : n === 8 ? stage : 15;
    s.seams = s.mask.toString(2).split('1').length - 1;
    s.signed = n > 10 || (n >= 6 && route[5] === '1');
    s.x = n === 6 && route[5] === '3' ? 121 : n >= 10 ? 216 : 160;
  }
  if (i === 2) {
    s.late = n >= 8;
    s.cross = n > 3 || (n === 3 && stage > 0);
    s.far = n > 4 && route[4] === '0';
    s.x = n < 5 ? 156 : n === 5 ? (s.far ? 215 : 108) : 121;
  }
  if (i === 3) {
    s.high = n === 4 && route[3] === '2';
    s.shown = n > 3 && !s.high;
    s.x = 157;
  }
  if (i === 4) {
    s.open = n > 2 && n < 5;
    s.jar = [0, 2, 3, 4, 1][route[5]] ?? 0;
    s.covered = n < 8 || (n === 8 && stage < 3);
    s.fill = n >= 9;
    s.x = n === 5 ? 118 : n >= 10 ? 198 : 157;
  }
  if (i === 5) {
    s.late = n > 10;
    s.aboard = n >= 9;
    s.days = n < 5 ? 2 : n < 10 ? 4 : 5;
    s.x = n === 3 ? 86 : n === 7 ? 72 : 99;
  }
  if (i === 6) {
    s.back = n < 4;
    s.items =
      n < 3
        ? 0
        : n === 3
          ? stage
          : n < 7
            ? 3
            : n === 7
              ? stage + 3
              : n < 12
                ? 5
                : n === 12
                  ? stage + 5
                  : 7;
    s.write = n > 14;
  }
  return s;
}
export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 0 && n === 10) return arrivals.map((_, j) => rect(86 + 57 * j, 84, 48, 48));
    if (i === 2 && n === 3) return [rect(116, 72, 52, 57), rect(196, 72, 52, 57)];
    if (i === 3 && n === 5) return [rect(53, 62), rect(161, 82), rect(243, 80)];
    if (i === 5 && n === 8) return [rect(217, 56, 95, 70), rect(222, 143, 96, 54)];
    return [];
  }
  if (i === 0 && n === 6) return [];
  if (i === 1 && n === 1) return [rect(101, 84, 58, 48), rect(161, 41, 60, 46)];
  if (i === 4 && n === 3) return [rect(159, 113, 116, 49)];
  if (i === 5 && n === 9) return [rect(225, 138, 85, 54), rect(219, 54, 88, 59)];
  return [];
}

export function interpret(id, n, route, index, answer) {
  if (!answer.ok) return answer;
  const i = rooms.indexOf(id);
  if (i === 0 && n === 11 && route[5] === '2')
    return {
      ...answer,
      effect: answer.effect + ' Below the three names he writes “Somebody came to tell me.”',
    };
  if (i === 1 && n === 11 && route[5] === '3')
    return {
      ...answer,
      effect:
        '“You’ve already done your part.” Yasir gives you the last cup of water and writes on the same line as your correction.',
    };
  if (i === 2 && n === 9 && route[4] === '0')
    return {
      ...answer,
      effect: answer.effect + ' On the other side of the rock Layla turns towards you and nods.',
    };
  if (i === 3 && n === 11 && route[3] === '2')
    return {
      ...answer,
      effect:
        answer.effect +
        ' She turns over your sheet of paper to show you the tide mark from this afternoon.',
    };
  if (i === 4 && n === 12 && route[1] === '1')
    return {
      ...answer,
      effect:
        answer.effect +
        ' He leaves the description of the papers under the fold where Suhaila hid it.',
    };
  if (i === 5 && n === 9 && route[3] === '0')
    return {
      ...answer,
      effect:
        '“You didn’t tell her. Thank you.” On the other side of the book Safiya writes the date.',
    };
  if (i === 6 && n === 16 && route[15] === '2')
    return {
      ...answer,
      effect:
        'Maryam holds the sheet out flat and leaves space under the two letters. Layla has made one column longer than the other.',
    };
  return answer;
}
// The district route and the original thread are two different tellings.
// Give priority to a committed retelling. Once Lubaba has the answer,
// later visits to the market cannot change what reached that table.
export function carrier(records, journal) {
  const retold = records['STO-MKT-1']?.route ?? '';
  if (retold[6] === '1') return 3;
  if (retold[6] === '0') return Number(retold[5]);
  const first = journal?.records?.['MKT-1'];
  if (first?.left) return 3;
  return first?.step && Number.isInteger(first.pick) && first.pick >= 0 && first.pick < 3
    ? first.pick
    : null;
}
export function shoreView(s, n, p, journey, practice) {
  const { records } = s,
    { route, id, answers } = p;
  if (id === rooms[0]) {
    const old = records['STO-MTN-6']?.route;
    const nod = old?.[7] === '1';
    const late = nod && n >= 4;
    return { ...p, tide: { late, here: n >= 4 || !nod } };
  }
  if (id === rooms[4]) {
    const name = route[5] != null ? Number(route[5]) : practice ? null : carrier(records, journey);
    const jar = name === null ? undefined : [0, 2, 3, 4, 1][name];
    if (n === 5 && name !== null) {
      const clue = [
        'Under the cover is a string of little flour bags.',
        'Several kitchens replaced what they borrowed.',
        'The boat is here. Someone has lost his hat.',
        'There’s a sack of salt and news of forty guests.',
        'Just one empty flour bag for all those mornings.',
      ][name];
      return {
        ...p,
        tide: { jar },
        hint: clue,
        answers: answers.map((a, i) =>
          i === name
            ? a
            : { ...a, ok: false, effect: clue + ' Read the name from the market again.' }
        ),
      };
    }
    return { ...p, tide: { jar } };
  }
  if (id === rooms[6])
    return { ...p, tide: { back: n <= 3 && records['STO-OAS-5']?.route[4] === '2' } };
  return p;
}
