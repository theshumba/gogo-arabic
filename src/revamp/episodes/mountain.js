// Educational models. The warnings, routes and reports belong to these
// fictional rooms. No deadlines. The travellers always have shelter.
const rooms = [
  'STO-MTN-1',
  'STO-MTN-2',
  'STO-MTN-3',
  'STO-MTN-4',
  'STO-MTN-5',
  'STO-MTN-6',
  'MAS-MTN',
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
const pole = [
  ['نَعَمْ', 'Yes'],
  ['رُبَّمَا', 'Perhaps'],
  ['لَا', 'No'],
];
const visitors = [
  ['رَنَا', 'Rana'],
  ['سَمِيرٌ', 'Samir'],
  ['حُسَامٌ', 'Husam'],
];
const model = [
  ['الْمَحَطَّةُ الْأُولَى', 'First station'],
  ['طَرِيقُ الْجَرْفِ', 'Cliff road'],
  ['الْمَحَطَّةُ الثَّانِيَةُ', 'Second station'],
];
export function taskFor(id, n, route, stage) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 5)
    return chain(
      stage,
      'Offer each in turn. Kamal will tell you which one he wants.',
      [
        ['عَصًا', 'Stick'],
        ['قِطْعَةُ قُمَاشٍ', 'Rolled cloth'],
        ['مَاءٌ', 'Water'],
      ],
      [2, 0, 1],
      [
        ['قَرِّبِي الْمَاءَ أَوَّلًا.', 'Offer the water first.'],
        [
          'شَرِبْتُ. أَمَّا الْعَصَا فَهَلْ هِيَ طَوِيلَةٌ؟',
          'I’ve had a drink. Is the stick long?',
        ],
        [
          'ضَعِيهَا. هَاتِي الْقُمَاشَ لِأَلُفَّ بِهِ حَقِيبَتِي.',
          'Put it down. Hand me the cloth to wrap my bag in.',
        ],
      ],
      [
        'Start with the jug.',
        'He sets the jug down.',
        'He shakes his head.',
        '“Thank you. What I need is your arm, Mahir.”',
      ][stage],
      'Listen for the next thing Kamal mentions. He wants to carry the bag himself.'
    );
  if (i === 1 && n === 4)
    return chain(
      stage,
      'Point to the source of each report. Window, Muna or Badr?',
      [
        ['رُقَيَّةُ', 'Ruqayya'],
        ['مُنَى', 'Muna'],
        ['بَدْرٌ', 'Badr'],
      ],
      [0, 1, 2],
      [
        ['مَنْ قَالَ إِنَّهُ أَفْضَلُ بِلِسَانِهِ؟', 'Who spoke of feeling better?'],
        ['مَنْ ذَكَرَ الْأَيَّامَ الثَّلَاثَةَ؟', 'Who mentioned three days?'],
        ['مَنْ كَانَ يَمْشِي ذَهَابًا وَإِيَابًا؟', 'Who was walking up and down?'],
      ],
      'Keep the two voices separate · ' + stage + '/3',
      'Recall the voice at the window. The woman beside the steps spoke next. The blue robe belongs to Badr.'
    );
  if (i === 2 && n === 3)
    return chain(
      stage,
      'Fawzi faces you. Show him which hand holds each word.',
      [
        ['يَدُهُ الْيُمْنَى', 'His right hand'],
        ['يَدُهُ الْيُسْرَى', 'His left hand'],
      ],
      [1, 0, 0, 1],
      [
        ['عَمَلٌ', 'Work'],
        ['أَمَلٌ', 'Hope'],
        ['أَمَلٌ كَبِيرٌ', 'Great hope'],
        ['عَمَلٌ قَلِيلٌ', 'A little work'],
      ],
      'Watch the first letter · ' + stage + '/4',
      'His right hand holds hope, beginning with alif and hamza. His left holds work, beginning with ʿayn.'
    );
  if (i === 2 && n === 8)
    return {
      title: 'Give five children a plate, then set one for Salwa.',
      items: [1, 2, 3, 4, 5].map((j) => ['', 'Child ' + j]).concat([['سَلْوَى', 'Salwa']]),
      ready: stage === 63,
      mask: true,
      markOn: 'Take back',
      markOff: 'Fill',
      note: 'Plates filled · ' + (stage.toString(2).split('1').length - 1) + '/6',
    };
  if (i === 3 && n === 4)
    return chain(
      stage,
      'Try Nadir’s signals. Your report comes next.',
      pole,
      [0, 2, 1],
      [
        ['أَنَا مُتَأَكِّدٌ أَنَّهَا سَتَهُبُّ.', 'I’m sure it will blow.'],
        ['أَنَا مُتَأَكِّدٌ أَنَّهَا لَنْ تَهُبَّ.', 'I’m sure it won’t blow.'],
        ['لَا أَعْرِفُ إِنْ كَانَتْ سَتَهُبُّ.', 'I don’t know if it’ll blow.'],
      ],
      'First · middle · last. Only a rehearsal.',
      'Look for the word for “won’t”, or the speaker telling you how certain he is.'
    );
  if (i === 3 && n === 8)
    return chain(
      stage,
      'Sort the evidence before the next watch.',
      [
        ['الدَّفْتَرُ', 'The book'],
        ['الْمُشَاهَدَةُ', 'Observation'],
        ['التَّوَقُّعُ', 'Forecast'],
      ],
      [1, 2, 0],
      [
        ['رَأَيْتُ السَّمَاءَ صَافِيَةً صَبَاحًا.', 'I saw a clear sky this morning.'],
        ['قَدْ تَهُبُّ عَاصِفَةٌ اللَّيْلَةَ.', 'There may be a storm tonight.'],
        ['هَبَّتْ عَاصِفَةٌ قَبْلَ عَامٍ.', 'There was a storm a year ago.'],
      ],
      [
        'What did Husam see?',
        'A possibility for tonight',
        'Where was this recorded?',
        'Three reports, three different sources',
      ][stage],
      'The book has previous years. A witness saw the sky. A forecast is about what might happen.'
    );
  if (i === 4 && n === 5)
    return chain(
      stage,
      'Choose the direction first. Watch who is speaking.',
      [
        ['دُخُولٌ', 'Entry'],
        ['خُرُوجٌ', 'Exit'],
      ],
      [1, 0, 0],
      [
        ['أَنَا فِي الدَّاخِلِ وَأُرِيدُ أَنْ أَخْرُجَ.', 'I’m inside and I want to go out.'],
        ['أَنَا فِي الْخَارِجِ وَأُرِيدُ أَنْ أَدْخُلَ.', 'I’m outside and I want to come in.'],
        ['أَنَا لَيْلَى. مَا زِلْتُ خَارِجَ الْبَابِ.', 'I’m Layla. I’m still outside the door.'],
      ],
      'At the curtain · ' + stage + '/3',
      'The verb beginning with the same sound hides a clue. What does Layla want to do?'
    );
  if (i === 4 && n === 8)
    return chain(
      stage,
      'Read from the right. Bring three marks together for Layla.',
      [
        ['ت', 'Tāʾ'],
        ['ب', 'Bāʾ'],
        ['ي', 'Yāʾ'],
      ],
      [1, 2, 0],
      [
        ['نُقْطَةٌ وَاحِدَةٌ تَحْتَ الْحَرْفِ.', 'One dot underneath.'],
        ['نُقْطَتَانِ تَحْتَ الْحَرْفِ.', 'Two dots underneath.'],
        ['نُقْطَتَانِ فَوْقَ الْحَرْفِ.', 'Two dots on top.'],
      ],
      'Letters joined · ' + stage + '/3',
      'The finished word means house. Count the dots and notice which side they’re on.'
    );
  if (i === 5 && n === 3)
    return chain(
      stage,
      'Make the model match Mariam’s account.',
      [
        ['الْإِبْرِيقُ', 'Jug'],
        ['الْحِجَارَةُ', 'Stones'],
        ['الْخَيْطُ', 'Thread'],
      ],
      [0, 1, 2],
      [
        ['خُذِي الْإِبْرِيقَ.', 'Take the jug.'],
        ['صُبِّي الْمَاءَ عَلَى الْحِجَارَةِ.', 'Pour over the stones.'],
        ['مُدِّي الْخَيْطَ بَيْنَ الْعُودَيْنِ.', 'Stretch thread between the sticks.'],
      ],
      ['The little pass', 'A jug of water', 'The stones disappear', 'A thread for the rope'][stage],
      'Find the jug at the left edge of the model. Where should the water go?'
    );
  if (i === 5 && n === 8)
    return chain(
      stage,
      'Trace Husam’s route with the lowered thread.',
      model,
      [0, 1, 2],
      [
        ['اِبْدَئِي مِنَ الْمَحَطَّةِ الْأُولَى.', 'Start at the first station.'],
        ['خُذِي طَرِيقَ الْجَرْفِ.', 'Take the cliff road.'],
        ['تَوَقَّفِي عِنْدَ الْمَحَطَّةِ الثَّانِيَةِ.', 'Stop at the second station.'],
      ],
      'Leave a mark for Husam · ' + stage + '/3',
      'Start at the left pile of stones and follow the markers. The thread is down.'
    );
  if (i === 5 && n === 11)
    return chain(
      stage,
      'Set three names in Ruba’s first column.',
      visitors,
      [0, 1, 2],
      [
        ['مَنْ أَرَادَ أَنْ يَعْرِفَ أَيْنَ يَنْعَطِفُ؟', 'Who wanted to know where to turn?'],
        ['مَنْ أَرَادَ مَعْرِفَةَ السَّبَبِ؟', 'Who wanted to know the reason?'],
        ['مَنْ قَالَ لَا حَاجَةَ إِلَى أَنْ تُعِيدِي؟', 'Who said there’s no need to repeat it?'],
      ],
      'Who set off? · ' + stage + '/3',
      'One boot. One reason. One nod. In that order.'
    );
  if (i === 5 && n === 12)
    return chain(
      stage,
      'The evening call. Count each voice. Leave a gap where it goes quiet.',
      [
        ['صَوْتٌ', 'A voice'],
        ['صَمْتٌ', 'Silence'],
      ],
      [0, 0, 1],
      [
        ['وَصَلْتُ قَبْلَ الْمَسَاءِ.', 'I arrived before evening.'],
        ['وَأَنَا أَيْضًا هُنَا.', 'And I’m here too.'],
        ['وَلَا كَلِمَةٌ بَعْدَ ذَلِكَ.', 'And after that, not a word.'],
      ],
      ['Listen for replies', 'One call', 'Two calls', 'Then a long gap'][stage],
      'The third line describes what happened after they called.'
    );
  if (i === 6 && n === 5)
    return chain(
      stage,
      'Find each clue on Adila’s drawing.',
      [
        ['الصَّخْرَةُ', 'The rock'],
        ['الْمَاءُ', 'The water'],
        ['الْجِدَارُ', 'The wall'],
      ],
      [0, 2, 1],
      [
        ['خَلْفَ شَيْءٍ يُشْبِهُ جَمَلًا.', 'Behind something like a camel.'],
        ['عَلَى يَسَارِنَا شَيْءٌ مِنْ حَجَرٍ.', 'Something made of stone on our left.'],
        ['وَفِي الْجَانِبِ الْآخَرِ شَيْءٌ يَجْرِي.', 'And something running on the other side.'],
      ],
      'Trace the travellers’ account · ' + stage + '/3',
      'Find the shape below the left shelf, the wall in the middle and the blue running water.'
    );
  if (i === 6 && n === 10)
    return {
      ...chain(
        stage,
        'Give the directions in order from their side.',
        [
          ['تَوَقَّفُوا', 'Stop'],
          ['تَابِعُوا', 'Go on'],
          ['اِنْعَطِفُوا يَسَارًا', 'Turn left'],
          ['اِنْعَطِفُوا يَمِينًا', 'Turn right'],
        ],
        [0, 1, 2, 1, 0],
        [
          ['الْمَاءُ عَنْ يَمِينِنَا.', 'Water on our right.'],
          [
            'سَمِعْتِ أَصْوَاتَنَا جَمِيعًا. نَسِيرُ إِلَى الْجِدَارِ؟',
            'You’ve heard all of us. Shall we go on to the wall?',
          ],
          ['اِنْتَهَى الْجِدَارُ.', 'The wall ends here.'],
          ['سَمِعْنَا عَادِلَةَ تَقُولُ تَعَالَوْا.', 'We heard Adila call us to come.'],
          ['هَا هُوَ الْبَابُ. نَنْتَظِرُ هُنَا؟', 'Here’s the door. Shall we wait here?'],
        ],
        [
          'Wait by the water.',
          'Tell them to go on.',
          'Read the line about the wall.',
          'They can hear Adila.',
          'One at a time.',
          'Three people at the step.',
        ][stage],
        '“There’s that same rock again.” Adila keeps your last good mark. Read the sketch and try again.'
      ),
      cover: true,
    };
}

export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0) {
    s.tried = n < 5 ? 0 : n === 5 ? stage : 3;
    s.home = n > 8 || (n >= 7 && route[6] === '1');
    s.x = s.home ? 215 : n === 5 ? [163, 265, 189, 230][stage] : n === 1 ? 98 : n === 4 ? 120 : 154;
  }
  if (i === 1) {
    s.sit = n > 6 || (n === 6 && route[5] === '2');
    s.hurry = n === 6 && route[5] === '1';
    s.x = s.hurry ? 139 : s.sit ? 209 : n === 4 ? [128, 158, 86, 118][stage] : 154;
  }
  if (i === 2) {
    s.wood = n < 5 ? 5 : route[4] === '1' ? 13 : 7;
    s.food = n < 8 ? 0 : n === 8 ? stage : 63;
    s.x = n === 3 ? [160, 190, 132, 132, 190][stage] : n === 5 ? 113 : 162;
  }
  if (i === 3) {
    s.late = n >= 7;
    s.replies = n < 6 ? 0 : route[5] === '0' ? 5 : route[5] === '1' ? 2 : 1;
    s.pull = n === 4 ? [-1, 0, 2, 1][stage] : n >= 6 ? (route[5] === '0' ? 0 : 1) : -1;
    s.x = n === 8 ? [161, 221, 159, 93][stage] : 161;
  }
  if (i === 4) {
    s.open = n === 6 || (n >= 2 && n < 6 && route[1] === '0');
    s.inside = n >= 7;
    s.warm = !s.open || route[1] !== '0';
    s.x = n < 2 ? 149 : n === 3 && route[1] === '1' ? 202 : n >= 7 ? 116 : 160;
  }
  if (i === 5) {
    s.flood = n > 3 || (n === 3 && stage > 1);
    s.high = n < 3 || (n === 3 && stage === 3) || n >= 9;
    s.path = n < 3 ? 0 : n < 8 ? 1 : n === 8 ? [1, 2, 5, 6][stage] : 8;
    s.left = n < 6 ? 0 : n === 6 ? 1 : n === 7 ? 2 : n === 8 && route[7] !== '1' ? 2 : 3;
    s.x = n === 5 ? 104 : n === 7 ? 212 : n === 8 ? [73, 83, 135, 186][stage] : 160;
  }
  if (i === 6) {
    s.step = n < 5 ? -1 : n === 5 && stage === 0 ? -1 : n < 10 ? 0 : n === 10 ? stage : 5;
    s.lights = n < 5 ? 0 : n < 10 ? 1 : n === 10 ? stage : 5;
    s.arrived = n < 12 ? 0 : n === 12 ? 1 : n === 13 ? 2 : 3;
    s.x = route[1] === '1' ? 243 : 226;
  }
  return s;
}
export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 0) return [rect(199, 153, 36, 52), rect(236, 153, 36, 52), rect(276, 153, 42, 52)];
    if (i === 1) return [rect(162, 55, 69, 56), rect(95, 99), rect(106, 149)];
    if (i === 2 && n === 8)
      return Array.from({ length: 6 }, (_, j) => rect(47 + j * 43, 122, 42, 47));
    if (i === 3 && n === 4) return pole.map((_, j) => rect(118 + j * 42, 106, 40, 75));
    if (i === 3 && n === 8)
      return [rect(41, 143, 55, 50), rect(259, 147, 63, 57), rect(159, 111, 82, 67)];
    if (i === 5 && n === 3) return [rect(76, 79), rect(134, 91), rect(195, 80)];
    if (i === 5 && n === 8) return [rect(76, 119), rect(135, 116), rect(194, 98)];
    if (i === 6 && n === 5)
      return [rect(55, 149, 45, 49), rect(103, 119, 44, 68), rect(150, 108, 43, 68)];
    return [];
  }
  if (i === 0 && n === 1) return [rect(251, 47, 68, 57)];
  if (i === 0 && n === 9) return [rect(138, 101, 66, 47)];
  if (i === 1 && n === 0) return [rect(104, 148), rect(220, 98)];
  if (i === 2 && n === 4) return [rect(122, 69), rect(250, 66, 55, 48)];
  if (i === 3 && n === 5) return [rect(119, 101, 40, 67), rect(160, 101, 40, 67), rect(43, 149)];
  if (i === 4 && n === 1) return [rect(158, 62, 67, 67), rect(236, 136), rect(74, 136)];
  if (i === 4 && n === 6) return [rect(209, 150)];
  if (i === 5 && n === 3) return [rect(133, 93)];
  if (i === 5 && n === 8) return [rect(193, 99), rect(76, 114)];
  if (i === 6 && n === 14) return [rect(55, 147)];
  return [];
}
export function interpret(id, n, route, index, answer) {
  if (!answer.ok) return answer;
  const i = rooms.indexOf(id);
  if (i === 0 && n === 10)
    return {
      ...answer,
      effect:
        [
          'He gives the greeting he’s practised all morning. The last word comes out in a voice nobody recognises.',
          'You’ve told Latifa. She makes it halfway down the path before he gets a word out.',
          'They both move a step forward. Both stop. Then she asks, “Who’s going to move first?”',
        ][route[6]] +
        ' ' +
        answer.effect,
    };
  if (i === 1 && n === 9 && route[5] === '1')
    return {
      ...answer,
      effect: answer.effect + ' The marks of Badr’s two feet dry long before the mark of his hand.',
    };
  if (i === 2 && n === 10 && route[1] === '1')
    return {
      ...answer,
      effect:
        'Fawzi counts the extra plates you asked for. “We should have set one more for your mother.”',
    };
  if (i === 3 && n === 11 && route[5] === '0')
    return {
      ...answer,
      effect:
        'You call down to say you’ll be bringing the book. Nobody gets up. Grandmother calls back, “How certain are you?”',
    };
  if (i === 4 && n === 11 && route[3] === '1')
    return {
      ...answer,
      effect:
        answer.effect +
        ' She draws a hook and a dot beside the lamp so you’ll know where to look next time.',
    };
  if (i === 5 && n === 12 && route[4] === '1')
    return {
      ...answer,
      effect:
        'Iyad can’t tell the voices apart. The words he called from the wall have come back in two different orders.',
    };
  if (i === 6 && n === 15 && route[9] === '0')
    return {
      ...answer,
      effect:
        answer.effect + ' The others wait for him to repeat it before going to fetch the bread.',
    };
  return answer;
}
