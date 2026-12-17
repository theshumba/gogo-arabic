// CST-JAR. Keep the carrier selected at the scales. Each letter changes the
// question at the quay. This episode never checks off the distinct knot.
import { carriesSeaAnswer, loadJournal } from '../thread/journal.js';
import { ask, keep, later, line, miss, option, question, word } from './lines.js';

export const carriers = [
  {
    who: 'Mazhar',
    ar: 'مَظْهَرٌ',
    clue: 'طَوَيْتُ الْوَرَقَةَ وَكَتَبْتُ عَلَى يَدِي كَلِمَةً وَاحِدَةً.',
    arrival:
      'The driver takes his hat off. A word has rubbed off the palm of his hand and left a mark inside the brim.',
    ask: 'Which instruction did he copy onto his hand?',
    right: 'كُلَّ صَبَاحٍ',
    help: 'There was a little flour for each new day.',
    slips: [
      ['غَدًا صَبَاحًا', 'Tomorrow morning only? He packed a whole string of bags.'],
      ['كُلَّ مَسَاءٍ', 'Evenings? He did it before the road grew hot.'],
    ],
    memory: 'حَمَلَ مَظْهَرٌ الْجَرَّةَ وَأَطْعَمَ الْخَمِيرَةَ كُلَّ صَبَاحٍ.',
    answer: 'Every morning. One of the little bags is still full. It is for tomorrow.',
    proof: 'فِي الْقُبَّعَةِ كَلِمَةٌ وَاحِدَةٌ. كُلَّ.',
    object: 'hat',
  },
  {
    who: 'Rida',
    ar: 'رِضَا',
    clue: 'فِي كُلِّ بَيْتٍ أَخَذُوا مِلْعَقَةً وَوَضَعُوا مِلْعَقَتَيْنِ.',
    arrival:
      'An empty chair, a small spoon and a wooden bucket. The handle bears the shape of a curling vine. Just the sort Rida makes.',
    ask: 'Why did the jar have to be emptied into a bucket?',
    right: 'زَادَتِ الْخَمِيرَةُ',
    help: 'Each kitchen took a spoonful and put back two.',
    slips: [
      ['نَفِدَتِ الْخَمِيرَةُ', 'If it had run out, the last kitchen could not have taken any.'],
      ['اِنْكَسَرَتِ الْجَرَّةُ', 'The jar itself is whole, under the table.'],
    ],
    memory: 'مَرَّتِ الْجَرَّةُ بِبُيُوتٍ كَثِيرَةٍ. وَفِي كُلِّ بَيْتٍ زَادَتِ الْخَمِيرَةُ.',
    answer:
      'A spoonful out, two back in. I sent my boy round with a pot. He came back asking for a bigger one.',
    proof: 'بَقِيَتْ لَنَا مِلْعَقَةٌ فِي كُلِّ بَيْتٍ.',
    object: 'spoon',
  },
  {
    who: 'Munawar',
    ar: 'مُنَوَّرٌ',
    clue: 'ذَهَبَ الْبَصَلُ مَعَ الْمَاءِ. بَقِيَ الدَّقِيقُ جَافًّا.',
    arrival:
      'There is a man in the yard wrapped in a blanket. A wet onion sticks out of a pocket. A dry bag of flour lies in a cradle made for the jar.',
    ask: 'Which part of the cargo did he keep dry?',
    right: 'الدَّقِيقَ',
    help: 'Listen for the thing described as dry.',
    slips: [
      ['الْبَصَلَ', 'He has only one onion left. It is dripping.'],
      ['الْبَطَّانِيَّةَ', 'Lubaba handed him that blanket on the quay.'],
    ],
    memory: 'وَصَلَ مُنَوَّرٌ مُبْتَلًّا، وَبَقِيَ الدَّقِيقُ جَافًّا.',
    answer: 'He held the cradle above his head. We could see the edge of it from the shore.',
    proof: 'وَجَدْنَا فِي الزَّوْرَقِ بَصَلَةً وَاحِدَةً.',
    object: 'onion',
  },
  {
    who: 'Sanaa',
    ar: 'سَنَاءُ',
    clue: 'كَانَتِ الْبِطَاقَةُ عَلَى كِيسِ الْمِلْحِ، وَكَانَ الْكُوبُ فِي دَاخِلِهِ.',
    arrival:
      'The slip from Sanaa’s kitchen says “Bread?” Lubaba has tied it back around the sack exactly as it came.',
    ask: 'Where did Sanaa’s note end up?',
    right: 'عَلَى كِيسِ الْمِلْحِ',
    help: 'The little cup travelled inside. The note stayed on the outside.',
    slips: [
      ['فِي الْكُوبِ', 'The cup was inside the sack. The card was visible.'],
      [
        'عَلَى كِيسِ الدَّقِيقِ',
        'The sack was full of salt. Look for the word with the final ḥ sound.',
      ],
    ],
    memory: 'وَصَلَ كُوبٌ صَغِيرٌ مَعَ الْمِلْحِ. كَانَتْ عَلَى الْكِيسِ بِطَاقَةٌ.',
    answer:
      'Here is the little cup they set aside when Sanaa baked. The person carrying it will be very glad to have it back.',
    proof: 'قَرَأْتُ عَلَى الْبِطَاقَةِ كَلِمَةً وَاحِدَةً. خُبْزٌ؟',
    object: 'label',
  },
];

export function jarAtDoor(f, storage) {
  if (f.jarUnwrapped) return carriers.findIndex((c) => f['jarVia' + c.who]);
  const r = loadJournal(storage).records['MKT-1'];
  if (r?.left) return 3;
  return r?.step >= 2 ? r.pick : -1;
}

function cloth(f, explained) {
  const tell = (meaning, ar) => line('Lubaba', explained ? meaning : undefined, ar);
  return [
    tell(
      'We had one piece of cloth. We cut it in two.',
      'كَانَتْ لَنَا قِطْعَةُ قُمَاشٍ وَاحِدَةٌ. قَسَمْنَاهَا نِصْفَيْنِ.'
    ),
    line(
      null,
      'She puts a thumb on one red square and another on the square in your basket. The threads line up.'
    ),
    tell(
      'She stood here when a letter came for her.',
      'كَانَتْ وَاقِفَةً هُنَا حِينَ جَاءَتْهَا رِسَالَةٌ.'
    ),
    tell(
      'Her friend held out a hand to read it to her as usual.',
      'مَدَّتْ صَدِيقَتُهَا يَدَهَا لِتَقْرَأَهَا لَهَا كَالْعَادَةِ.'
    ),
    tell(
      'But she said, “This time I’ll read it myself.”',
      'لَكِنَّهَا قَالَتْ هَذِهِ الْمَرَّةَ أَقْرَؤُهَا بِنَفْسِي.'
    ),
    line(null, 'Through the open door, you can see the sea.'),
    tell(
      'She folded up the cloth and went home. Did she get there in time?',
      'طَوَتِ الْقُمَاشَ وَرَجَعَتْ إِلَى بَيْتِهَا. هَلْ وَصَلَتْ فِي الْوَقْتِ الْمُنَاسِبِ؟'
    ),
    keep('jarStory'),
    ...(f.heardMumRoad && !f.answerReady
      ? [
          line(
            null,
            'Her thumb rests on a fold in the cloth. Ask Mum about the sea at home. Find The letter under Coast on Mum’s road.'
          ),
        ]
      : []),
    ask(null, 'Lubaba looks at the knot on the basket and waits.', [
      ...(f.answerReady
        ? [option('time', 'Tell her what Mum remembered', () => tellLubaba(f))]
        : []),
      option('mother', 'One word', () => [
        line('You', undefined, 'أُمِّي.'),
        keep('jarMother'),
        line(null, 'Lubaba puts both hands over yours. A little flour comes off on your fingers.'),
      ]),
      option('quiet', 'Leave it unsaid', () => [
        line(null, 'Lubaba sets your cup down beside hers.'),
      ]),
      ...(!explained
        ? [option('read', 'Ask for the meaning, line by line', () => cloth(f, true))]
        : []),
    ]),
  ];
}
function tellLubaba(f) {
  if (!f.answerReady) return [];
  return [
    question('Lubaba', 'jar.answer', 'How much time did she have with her mother?', [
      word('night', 'مَسَاءً وَاحِدًا', () => [
        line('You', 'She got there in time.', 'وَصَلَتْ فِي الْوَقْتِ الْمُنَاسِبِ.'),
        keep('jarAnswered'),
        line('Lubaba', 'One evening. I’m glad.', 'مَسَاءٌ وَاحِدٌ. سَرَّنِي ذَلِكَ.'),
        line(
          null,
          'Lubaba takes the seat facing the window. She presses a circle into the flour with the bottom of her cup.'
        ),
        line('Lubaba', 'I sit here when my son is late.', 'أَجْلِسُ هُنَا إِذَا تَأَخَّرَ ابْنِي.'),
        line(null, 'From where she sits she can see straight down the road.'),
      ]),
      miss('winter', 'شِتَاءً كَامِلًا', 'That was the season she learned to read.'),
      miss('week', 'أُسْبُوعًا', 'A week? Mum remembered a single sunset.'),
    ]),
  ];
}

function unwrap(c, f) {
  return [
    line(
      null,
      'Lubaba lifts the lid. A single bubble finds the surface. The woman at the table leans down to meet it.'
    ),
    line('Lubaba', 'One warm night. That will do.', 'لَيْلَةٌ دَافِئَةٌ وَاحِدَةٌ تَكْفِي.'),
    line(
      null,
      'She fills a cup and covers it with a corner of the cloth. She tucks it under twice. Mum does that every morning.'
    ),
    keep('jarVia' + c.who),
    keep('jarUnwrapped'),
    ask(
      'Lubaba',
      'The cup is for your mother.',
      [
        option('cloth', 'Ask about the cloth', () => cloth(f, false)),
        option('later', 'Wrap it carefully', () => [
          line('Lubaba', 'If you are ever this way again, sit with me.'),
        ]),
      ],
      'هَذَا الْكُوبُ لِلْأُمِّ.'
    ),
    line(null, 'The little cup fits into the empty corner of your basket.'),
  ];
}
function missingPiece(c, f) {
  return [
    line(
      'Lubaba',
      'Where did the driver spend the last night?',
      'أَيْنَ قَضَى السَّائِقُ اللَّيْلَةَ الْأَخِيرَةَ؟'
    ),
    question(
      'Lubaba',
      'jar.gap.' + c.object,
      'The last night is missing from the record. Tell her only what you know.',
      [
        word('unsure', 'لَا أَدْرِي.', () => [
          line(null, 'A small boy who has been waiting by the door can finally tell his part.'),
          line(
            'Hani',
            'At our house. He was asleep by the time we came in.',
            'فِي بَيْتِنَا. كَانَ نَائِمًا حِينَ دَخَلْنَا.'
          ),
          line('Hani', 'And the package was already here.', 'وَكَانَ الطَّرْدُ هُنَا قَبْلَنَا.'),
          line('Lubaba', undefined, c.memory),
          ...unwrap(c, f),
        ]),
        miss('inn', 'فِي الْخَانِ.', 'The inn is on this road, but nobody signed the register.'),
        miss('camp', 'فِي الْمُخَيَّمِ.', 'The tents you passed were empty.'),
      ],
      undefined,
      'You can answer “I do not know”. Look for a short reply that begins with lā.'
    ),
  ];
}
function report(c, f) {
  return [
    line(
      'Lubaba',
      'Where did the jar go? What happened on the road?',
      'أَيْنَ ذَهَبَتِ الْجَرَّةُ وَمَاذَا حَدَثَ فِي الطَّرِيقِ؟'
    ),
    question(
      'Lubaba',
      'jar.name.' + c.object,
      'Whose name was on the first note?',
      [
        ...carriers.map((x) =>
          x === c
            ? word(x.who, x.ar, () => [
                line('The note', undefined, c.clue),
                question(
                  'Lubaba',
                  'jar.cargo.' + c.object,
                  c.ask,
                  [
                    word('fact', c.right, () => [
                      line('Lubaba', c.answer, c.proof),
                      ...missingPiece(c, f),
                    ]),
                    ...c.slips.map(([ar, en], i) =>
                      miss('other' + i, ar, en, undefined, 'jarRepaired')
                    ),
                    option('again', 'Check the note again', () => report(c, f)),
                  ],
                  undefined,
                  c.help
                ),
              ])
            : miss(
                x.who,
                x.ar,
                'That reads ' + x.who + '. The note stayed with the ' + c.object + '.',
                undefined,
                'jarRepaired'
              )
        ),
      ],
      undefined,
      'Follow the journey from the market. The name was ' + c.who + '.'
    ),
  ];
}
export function coastScene(place, id, facts, storage) {
  if (place !== 'hani-home' || id !== 'lubaba' || !facts.mountainMasterPassed) return null;
  const f = { ...facts, answerReady: carriesSeaAnswer(facts, storage) };
  const c = carriers[jarAtDoor(f, storage)];
  if (!c)
    return [
      line(
        'Lubaba',
        'My son Hani has carried packets on this quay since he was twelve. Not one has ever been lost.'
      ),
      line(
        null,
        'She looks up at every sound of wheels. There is a jar to ask about at Iman’s scales in the Marketplace. Look in Promises for A jar that breathes.'
      ),
    ];
  if (f.jarUnwrapped)
    return [
      line(
        null,
        'A bowl has left a pale ring on the red checks. Lubaba pats the stool beside her.'
      ),
      ...(f.jarStory && f.heardMumRoad && !f.answerReady
        ? [
            line(
              null,
              'She leaves the place beside her empty. You can ask Mum about The letter on the Coast from Mum’s road.'
            ),
          ]
        : []),
      ask('Lubaba', 'Will you sit for a moment?', [
        ...(f.jarStory && f.answerReady && !f.jarAnswered
          ? [option('time', 'Answer her old question', () => tellLubaba(f))]
          : []),
        option('cloth', f.jarStory ? 'Tell me again' : 'Why two pieces of cloth?', () =>
          cloth(f, false)
        ),
        option('road', 'Read the note', () => [
          line(c.who, undefined, c.clue),
          line('Lubaba', undefined, c.memory),
        ]),
        later(),
      ]),
      line(null, 'She folds the cloth into a small square and puts it away.'),
    ];
  return [
    line('Lubaba', 'Here comes the basket.', 'هَا قَدْ وَصَلَتِ السَّلَّةُ.'),
    line(null, c.arrival),
    ask('Lubaba', 'There’s a loose end in this story.', [
      option('report', 'Tell her what happened', () => report(c, f)),
      option('paper', 'Check the delivery note', () => [
        line('The note', c.who, c.clue),
        ...report(c, f),
      ]),
      later('Leave it covered'),
    ]),
    line(null, 'The window looks out over the quay.'),
  ];
}
export function cupForMum(f) {
  if (!f.jarUnwrapped || f.jarHome) return [];
  return [
    line(
      null,
      'Mum unties the narrow strip of red cloth around the cup from the Coast. She opens a drawer.'
    ),
    line('Mum', 'I kept my half.', 'اِحْتَفَظْتُ بِنِصْفِي.'),
    line(
      null,
      'She lays the two pieces together across the table. One red square is still missing. It is here, round the handle of the basket.'
    ),
    keep('jarHome'),
    line(
      'Mum',
      f.jarMother ? 'So she knows who you are.' : 'Did she say anything when she gave you this?'
    ),
  ];
}
