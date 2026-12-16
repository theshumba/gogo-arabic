// The end is told in Arabic from this save. No speech is attributed to Faris
// by borrowing a narrator. Only the player's earlier request has a known take.
import { ask, keep, later, line, option, question, word, miss } from './lines.js';

const requests = {
  maa: 'أُرِيدُ مَاءً مِنْ فَضْلِكِ',
  khubz: 'أُرِيدُ خُبْزًا مِنْ فَضْلِكِ',
};
const bread = {
  share: [
    'قَاسَمْتُ حَسَنًا الرَّغِيفَ.',
    'I shared the loaf with Hassan.',
    'نِصْفُ الرَّغِيفِ لِحَسَنٍ، وَنِصْفُهُ لِلْأُمِّ.',
  ],
  chase: [
    'تَبِعْتُ لَيْلَى.',
    'I followed Layla.',
    'سَبَقَتْ لَيْلَى الْخُبْزَ إِلَى آخِرِ الْقِصَّةِ.',
  ],
  home: [
    'رَجَعْتُ إِلَى الْبَيْتِ فَوْرًا.',
    'I went straight home.',
    'وَصَلَ الرَّغِيفُ إِلَى الْبَيْتِ دَافِئًا.',
  ],
};
const whatNext = (f) => (f.loafShared ? 'share' : f.loafLayla ? 'chase' : 'home');
export function asHeKnewIt(f) {
  if (!f.farisDated) return f;
  const story = { ...f };
  for (const event of [
    'sawLoaf',
    'openedKnot',
    'reservedLoaf',
    'guidedSami',
    'camelFiled',
    'jarStory',
  ])
    story[event] = !!f['then_' + event];
  return story;
}
export const writtenAccount = (f) => memory(asHeKnewIt(f));
const memory = (f) => [
  ['فِي ذَلِكَ الصَّبَاحِ كَانَتِ السَّلَّةُ فَارِغَةً.', 'That morning the basket was empty.'],
  ...(f.sawLoaf
    ? [
        [
          'أَمَّا تَحْتَ الْقُمَاشِ فَكَانَ هُنَاكَ رَغِيفٌ.',
          'But there was a loaf under the cloth.',
        ],
      ]
    : []),
  ...(f.openedKnot
    ? [
        [
          'وَفِي بِطَانَةِ السَّلَّةِ سَبْعُ صَفَحَاتٍ.',
          'And seven pages in the lining of the basket.',
        ],
      ]
    : []),
  f.cup
    ? [
        'أَوَّلُ مَا سَمِعَتْهُ فَاطِمَةُ طَلَبُ مَاءٍ. ثُمَّ جَاءَ طَلَبُ الْخُبْزِ.',
        'Fatima heard a request for water first. Then came a request for bread.',
      ]
    : [
        'سَمِعَتْ فَاطِمَةُ طَلَبًا وَاحِدًا. أُرِيدُ خُبْزًا.',
        'Fatima heard one request. I would like some bread.',
      ],
  ...(f.reservedLoaf
    ? [
        [
          'وَبَقِيَ فِي الْمَخْبَزِ رَغِيفٌ لِخَدِيجَةَ.',
          'Another loaf stayed at the bakery for Khadija.',
        ],
      ]
    : []),
  [
    bread[whatNext(f)][2],
    f.loafShared
      ? 'Half a loaf for Hassan and half for Mum.'
      : f.loafLayla
        ? 'Layla got to the end of the story before the bread did.'
        : 'The loaf reached the house warm.',
  ],
  ...(f.guidedSami
    ? [
        [
          'ثُمَّ وَجَدَ سَامِي الطَّرِيقَ بِكَلِمَةٍ وَاحِدَةٍ.',
          'Later Sami found the way with a single word.',
        ],
      ]
    : []),
  ...(f.camelFiled
    ? [
        [
          'وَاتَّضَحَ أَنَّ الْكِتَابَ قَدْ تَأَخَّرَ وَلَمْ يَضِعْ.',
          'And it turned out that the book was late, not lost.',
        ],
      ]
    : []),
  ...(f.jarStory
    ? [
        [
          'وَفِي بَيْتٍ عِنْدَ الْبَحْرِ ظَهَرَ النِّصْفُ الْآخَرُ مِنَ الْقُمَاشِ.',
          'In a house by the sea, the other half of the cloth came to light.',
        ],
      ]
    : []),
];
export const farisLines = (f) => writtenAccount(f).map(([ar]) => ar);
export const endings = [
  ['farisBasket', 'السَّلَّةُ الْفَارِغَةُ', 'The empty basket'],
  ['farisDoor', 'أَوَّلُ بَابٍ', 'The first door'],
  ['farisRoad', 'الطَّرِيقُ إِلَى الْبَيْتِ', 'The road home'],
];

function closeAccount(f) {
  const title = endings.find(([key]) => f[key]);
  if (title)
    return [
      line('Rashida', title[2], title[1]),
      line(null, 'Under the title there is a tiny space. Just wide enough for one more day.'),
    ];
  return [
    line(
      'Rashida',
      'I have read about roads all my life. You went down one. The first line belongs to you.'
    ),
    ask('Rashida', 'What title do you want at the foot of your page?', [
      ...endings.map(([key, ar, en]) =>
        word(key, ar, () => [
          line('Rashida', en, ar),
          keep(key),
          line(
            null,
            'The pen leaves a small bead of ink. Faris waits for it to dry before he puts his cap back on.'
          ),
        ])
      ),
      later('Leave space to write it later'),
    ]),
  ];
}

function recite(f, translate = false) {
  return [
    ...writtenAccount(f).map(([ar, en]) => line('Faris', translate ? en : undefined, ar)),
    line(
      null,
      'He is looking at Rashida. You have never heard the story from this side of the room.'
    ),
    ask('Rashida', 'He has stopped with his finger on the next line.', [
      option('finish', 'Let him finish', () => [
        line('Faris', 'That is how the journey began.', 'هَكَذَا بَدَأَتِ الرِّحْلَةُ.'),
        keep('farisRecited'),
        ...closeAccount(f),
      ]),
      option('again', 'Read it again in Arabic', () => recite(f)),
      option('translate', 'Read with the meanings', () => [keep('farisHelp'), ...recite(f, true)]),
      later('Come back to Rashida'),
    ]),
  ];
}
function account(f) {
  return [
    line(
      null,
      'At the window that evening, Faris holds his cap in both hands. He begins without looking at you.'
    ),
    ...recite(f),
  ];
}
function continueAtGate(f, fromHall) {
  const next = whatNext(f);
  const choices = Object.entries(bread).map(([key, [ar, en]]) =>
    key === next
      ? word(key, ar, () => [
          line('Faris', 'I’ll take that to Rashida. She’s waiting by the window.'),
          keep('toldFaris'),
          ...(fromHall ? account(f) : []),
        ])
      : miss(
          key,
          ar,
          'That says “' + en + '” Think of the path you took after you left the oven.',
          undefined,
          'farisCorrection'
        )
  );
  return [
    line(
      null,
      'A cart pulls up. Faris nods to the driver. When he turns back, he starts in the middle of the wrong story.'
    ),
    line('Faris', 'And the basket ate the bread?', 'وَأَكَلَتِ السَّلَّةُ الْخُبْزَ؟'),
    question(
      'Faris',
      'last.loaf',
      'What did you do with it?',
      choices,
      'وَمَاذَا حَدَثَ لِلرَّغِيفِ؟',
      bread[next][1]
    ),
  ];
}
function counter(f, fromHall) {
  const first = f.cup ? 'maa' : 'khubz',
    other = f.cup ? 'khubz' : 'maa';
  return [
    question(
      'Faris',
      'last.counter',
      'What were the first words Fatima heard at her counter?',
      [
        word(
          first,
          requests[first],
          () => [
            {
              kind: 'page',
              page: { who: 'You', voiceSpeaker: 'Player', ar: requests[first], sound: first },
            },
            ...continueAtGate(f, fromHall),
          ],
          first
        ),
        miss(
          other,
          requests[other],
          f.cup ? 'She brought out a cup before the loaf.' : 'You came home without a cup.',
          other,
          'farisCorrection'
        ),
      ],
      'مَاذَا سَمِعَتْ فَاطِمَةُ أَوَّلًا؟'
    ),
  ];
}

export function threeQuestions(f, fromHall) {
  const knew = f.sawLoaf;
  return [
    line('Faris', 'People tell me where they are going all day. No one tells me how they set out.'),
    question(
      'Faris',
      'last.basket',
      knew
        ? 'What did you find under the cloth?'
        : 'What did you know about breakfast when you set out?',
      [
        knew
          ? word('loaf', 'كَانَ تَحْتَهُ رَغِيفٌ.', () => counter(f, fromHall))
          : word('empty', 'كَانَتِ السَّلَّةُ فَارِغَةً.', () => counter(f, fromHall)),
        miss(
          'oven',
          'لَمْ يَكُنْ عِنْدَنَا فُرْنٌ.',
          'No oven? It was still warm when you went downstairs.',
          undefined,
          'farisCorrection'
        ),
        miss(
          'house',
          'لَمْ يَكُنْ فِي الْبَيْتِ طَعَامٌ.',
          'No food in the house? Think of the dates on the table.',
          undefined,
          'farisCorrection'
        ),
        later('Leave this part for later'),
      ],
      'أَلَمْ يَكُنْ فِي الْبَيْتِ خُبْزٌ؟',
      knew
        ? 'You lifted the cloth before you left.'
        : 'You knew about the basket. The rest was a guess.'
    ),
  ];
}
export function letHimTell(f, fromHall) {
  return [
    keep('toldFaris'),
    ...(fromHall
      ? account(f)
      : [line('Faris', 'Find Rashida by the window in the scholar’s room. I’ll bring the note.')]),
  ];
}
export function courtScene(place, id, f) {
  if (!f.royalMasterPassed || !f.toldFaris) return null;
  if (place === 'palace-scholar-room' && id === 'rashida')
    return [
      ask(
        'Rashida',
        f.farisRecited
          ? 'Faris has left his copy here.'
          : 'A guard has asked to see me. Will you stay?',
        [
          option('listen', f.farisRecited ? 'Read his account' : 'Wait by the window', () =>
            account(f)
          ),
          ...(f.farisRecited ? [option('title', 'Look at the title', () => closeAccount(f))] : []),
          later('Another time'),
        ]
      ),
      line(
        'Rashida',
        f.boundManuscript
          ? 'Take your book out on the road. There’s still room in the margins.'
          : 'Sakina is waiting in the manuscript hall.'
      ),
    ];
  return null;
}
