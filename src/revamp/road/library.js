// LIB-CAT, adapted from RETURN 03. The evidence has to come from a
// conversation in the hall or from the back of the slip, on separate visits
// if the player chooses. This never confers a district or word mastery.
import { ask, keep, later, line, miss, option, question, word } from './lines.js';

const register = 'أَيْنَ الْكِتَابُ فِي هٰذَا السِّجِلِّ؟';
const home = 'الْكِتَابُ فِي الْبَيْتِ.';
const other = 'الْكِتَابُ فِي الْمَكْتَبَةِ.';
const camel = 'جَمَلٌ';
const sentences = 'جُمَلٌ';
const reverse =
  'لَا أَسْتَطِيعُ أَنْ أَقْرَأَ بَعْدُ. أُحِبُّ الصُّورَةَ الَّتِي عَلَى الْغِلَافِ.';
export const topBook = (f) =>
  f.camelFiled
    ? 'A fresh slip sticks out of the book with the camel on it. Huda has crossed out “lost”.'
    : f.camelProved
      ? 'It has been here all along. The bent corner on the lending slip fits a tear on the top book. Huda will want to know.'
      : null;
const notice = () =>
  line(
    null,
    'Dima puts the slip in your bag. Nadim is by the lectern and Basil is at the other end of the Catalogue hall.'
  );
const showReverse = (f) => [
  line(
    'On the back of the slip',
    'The letters tilt a little further downhill with every word.',
    reverse
  ),
  question(
    'Dima',
    'lib.reverse',
    'What did the borrower like?',
    [
      word('cover', 'الصُّورَةَ', () => [
        keep('camelRead'),
        line('Dima', 'They liked the picture. Someone else filled in the slip for them.'),
        ...markCard({ ...f, camelRead: true }),
      ]),
      miss('price', 'الثَّمَنَ', 'That would be the price. The child says nothing about paying.'),
      miss('lessons', 'الدُّرُوسَ', 'Lessons? Look for the thing on the cover.'),
      option('back', 'Look at the slip again', () => showReverse(f)),
    ],
    undefined,
    'The child cannot read yet. The last two words mean “on the cover”.'
  ),
];
function proof(f) {
  if (!f.camelRead && !f.camelBasil)
    return [
      line('Nadim', 'What’s the evidence?', 'مَا الدَّلِيلُ؟'),
      ask('Dima', 'A mark by itself won’t do. Where can we check?', [
        option('reverse', 'Turn the slip over', () => showReverse(f)),
        option('visit', 'Go and ask Basil', () => [notice()]),
      ]),
    ];
  const explain = (source) => [
    keep(source),
    keep('camelProved'),
    line('Nadim', 'How long has he been saying that?', 'مُنْذُ مَتَى وَهُوَ يَقُولُ ذَلِكَ؟'),
    line('Dima', 'Every morning.', 'كُلَّ صَبَاحٍ.'),
    line(
      null,
      'Nadim lines up the edges of his forty pages against the desk. They make a very thick bookmark.'
    ),
    ask(
      'Nadim',
      'Could we do this together? I’ll read and we’ll both listen.',
      [
        option('together', 'Deal', () => [
          keep('camelPartners'),
          line('Nadim', 'Bring me a hard page. I’ll bring you whatever Basil has to say tomorrow.'),
          line('Dima', 'Huda keeps the register by the entrance. Tell her we have the title.'),
        ]),
        option('apart', 'Just the title today', () => [
          line(null, 'Nadim lifts his lectern. A little closer to Basil, he decides.'),
          line('Dima', 'Huda keeps the register by the entrance. Take her the slip.'),
        ]),
      ],
      'هَلْ نَتَعَاوَنُ؟ أَنَا أَقْرَأُ وَنَحْنُ نَسْتَمِعُ مَعًا.'
    ),
  ];
  return [
    question('Nadim', 'lib.evidence', 'Which line explains the mark?', [
      ...(f.camelBasil
        ? [word('basil', 'كَانَ عَلَى الْغِلَافِ جَمَلٌ.', () => explain('camelByVoice'))]
        : []),
      ...(f.camelRead
        ? [
            word('borrower', 'لَا أَقْرَأُ بَعْدُ، وَلَكِنِّي أُحِبُّ الصُّورَةَ.', () =>
              explain('camelByPaper')
            ),
          ]
        : []),
      miss(
        'notes',
        'كَتَبْتُ أَرْبَعِينَ صَفْحَةً.',
        'His forty pages tell us how long he worked. They cannot tell us what was on the cover.'
      ),
      miss(
        'binding',
        'الْوَرَقُ جَافٌّ الْآنَ.',
        'Dry paper lets Rafiq bind a book. It tells us nothing about the title.'
      ),
      later('Keep the slip'),
    ]),
  ];
}

function markCard(f) {
  return [
    question(
      'Dima',
      'lib.mark',
      'Same three letters. Which vowels belong on the title card?',
      [
        word('camel', camel, () => proof(f)),
        miss(
          'sentences',
          sentences,
          'Dima tries the grammar drawer. From the far end Basil starts again. Listen for the short a at the start.',
          undefined,
          'camelAmended'
        ),
        later('Carry the card for now'),
      ],
      undefined,
      'The first syllable can be ja or ju. Choose the whole word. The short stroke gives a, the little curl gives u.'
    ),
  ];
}

function nadim(f) {
  if (f.camelProved) {
    if (!f.camelPartners)
      return [
        line(
          'Nadim',
          f.camelFiled
            ? 'I’ve lent Basil the first twenty pages. He says they need a picture.'
            : 'Take Dima’s slip to Huda in the Library court.'
        ),
      ];
    return [
      ask('Nadim', 'Do you have a moment to listen for me?', [
        option('tomorrow', 'What did Basil say today?', () => [
          line('Basil', undefined, 'أَعَدْتُ الْكِتَابَ وَلَمْ أُعِدِ الْخَرِيطَةَ.'),
          question('Nadim', 'lib.reply', 'What has he still got?', [
            word('map', 'الْخَرِيطَةَ', () => [
              keep('camelListened'),
              line('Nadim', 'He returned the book. I’ll keep a place here for the map.'),
              line(null, 'Nadim draws a long rectangle on his desk in chalk.'),
            ]),
            miss('book', 'الْكِتَابَ', 'He returned the book. Listen for the second half.'),
            miss('slip', 'الْبِطَاقَةَ', 'That would be the slip. It is here on the desk.'),
          ]),
        ]),
        option('read', 'Read the slip to me', () => [
          line('Nadim', 'I cannot read yet. I like the picture on the cover.', reverse),
          line('Nadim', 'It took me three years to read that last bit properly.'),
        ]),
        later(),
      ]),
    ];
  }
  const next = { ...f, camelSlip: true };
  return [
    ...(!f.camelSlip
      ? [
          keep('camelSlip'),
          line(
            null,
            'Nadim is standing over a stack of forty pages. He looks straight at your hands. No paper?'
          ),
          line(
            'Nadim',
            'A lost grammar called Sentences. Three years, and all I have to show for it is this torn lending slip.'
          ),
          line(
            'Basil',
            'From the far end of the hall, a voice.',
            'جَمَلٌ! كَانَ عَلَى الْغِلَافِ جَمَلٌ!'
          ),
          line('Nadim', 'Yes, thank you, Basil. Now, about those sentences…'),
        ]
      : [line('Nadim', 'Did you find anything to put on paper?')]),
    ask('Dima', 'The name has three letters. The first two vowel marks have worn away.', [
      option('mark', 'Mark the title', () => markCard(next)),
      option('reverse', 'Turn the slip over', () => showReverse(next)),
      option('visit', 'Go and ask Basil', () => [notice()]),
      later('Keep it for later'),
    ]),
  ];
}

function basil(f) {
  return [
    line(null, 'At this end of the hall Basil speaks very quietly.'),
    line('Basil', 'A camel.', 'جَمَلٌ', 'jamal'),
    line('Basil', 'Sentences.', 'جُمَلٌ'),
    line('Basil', 'This is what I saw on the cover.', camel, 'jamal'),
    keep('camelBasil'),
    ask('Basil', 'Will he hear me if I come over?', [
      option('repeat', 'Once more, please', () => basil(f)),
      option('agree', 'I’ll give him the card', () => [
        line('Basil', 'Back to Nadim, then. Tell him I say good morning too.'),
      ]),
    ]),
  ];
}
function huda(f) {
  if (!f.camelShelf)
    return [
      line('Huda', 'We have the name. Now where is the book?'),
      line(
        null,
        'There is a drawing on the back. A small bed, a shelf beside it and a striped awning outside the window.'
      ),
      keep('camelWaiting'),
      line('Huda', 'Take the slip home. Try the books beside your bed.'),
    ];
  return [
    line('Huda', 'The title is clear now. I need a place to write beside it.'),
    line('Huda', undefined, register, 'lib-register'),
    question('Huda', 'lib.place', 'Where did you see the book?', [
      word(
        'house',
        home,
        () => [
          line('Huda', 'Whose house?', 'بَيْتُ مَنْ؟'),
          question('Huda', 'lib.whose', 'Tell Huda whose house it is.', [
            word('mine', 'بَيْتِي', () => [
              line('You', 'My house.', 'بَيْتِي', 'bayti'),
              keep('camelFiled'),
              line(null, 'Huda sets her pen carefully across the open book.'),
              line('Basil', 'From the far end of the hall.', 'قُلْتُ لَهُمْ!'),
              line(
                'Huda',
                'Then it isn’t lost. It’s just late.',
                'إِذَنْ، لَمْ يَضِعِ الْكِتَابُ. تَأَخَّرَ فَقَطْ.'
              ),
            ]),
            miss('his', 'بَيْتُهُ', 'That makes it his house. Look at the last letter.'),
            miss('her', 'بَيْتُهَا', 'Her house? You were the one who woke up there.'),
          ]),
        ],
        'lib-home'
      ),
      miss('hall', other, 'That’s the Library. Think of the pile by your bed.', 'lib-hall'),
      later('Leave the slip with Huda'),
    ]),
  ];
}
export function libraryScene(place, id, f) {
  if (place === 'catalogue-hall') {
    if (id === 'reader-a' && (f.given_a || f.cataloguePassed)) return nadim(f);
    if (id === 'basil' && f.camelSlip && !f.camelProved) return basil(f);
  }
  if (place === 'library-court' && id === 'huda' && f.camelProved && !f.camelFiled) return huda(f);
  return null;
}
