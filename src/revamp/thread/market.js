import { knot } from './knot.js';
export const market = [
  knot(
    'MKT-1',
    'A jar that breathes',
    'crate',
    [
      'weigh-house/iman',
      'The parcel weighs exactly what it weighed this morning. Its cover has risen two fingers higher. Khadija has addressed the jar of bread leaven to Lubaba by the sea.',
      'قَلِيلٌ مِنَ الدَّقِيقِ كُلَّ صَبَاحٍ|A little flour every morning.|A little flour tomorrow morning.|A little water every evening.',
    ],
    [
      'Take the cart with Mazhar',
      '“Tomorrow morning,” he repeats. You circle every morning and he copies it onto his hand.',
      'Lubaba holds up the string of tiny flour bags Mazhar made, one for every dawn. A cup of leaven goes back in your basket.',
    ],
    [
      'Trust Rida, the handle maker',
      'He offers a spoonful to anyone who looks hungry. You find him a spoon half the size.',
      'Half the shore is baking from your jar. Lubaba collects a spoonful from each neighbour to send on to the cold oven.',
    ],
    [
      'Sanaa bakes for forty guests. What is left travels with the salt, labelled “Bread?”',
      'Look on Qasim’s shelf. He saved a little in a covered cup.',
    ],
    [
      'hani-home/lubaba',
      'A small cloth hat rises and falls on the kitchen shelf. Lubaba asks you to read the travelling instructions before she opens the jar.',
      'يُحْفَظُ فِي الظِّلِّ وَلَا يُغْلَقُ بِإِحْكَامٍ|Keep it in shade and leave the cover loose.|Keep it in shade and seal it tightly.|Keep it in the sun and leave it uncovered.',
    ],
    {
      extra: [
        'Ask Munawar to repeat it',
        'He says yes. You wait. Finally he recites every word and shows you the shadiest spot on the boat.',
        'The jar arrives in a little wooden cradle. The boat leaked but the flour stayed dry. Lubaba pours a little into your cup.',
      ],
    }
  ),
  knot(
    'MKT-2',
    'Four of what?',
    'price-card',
    [
      'contract-room/rim',
      'Rim presses a thumb over a gap in the contract. The grain has already been measured. The other half of the bargain is still open.',
      'عَرَبَتَانِ مِنَ الْحُبُوبِ|Two cartloads of grain.|Two sacks of grain.|Four cartloads of grain.',
    ],
    [
      'Ask Naim which measure he meant',
      'The messenger returns out of breath. Rim fits one more word into the gap.',
      'Naim comes out with four drivers and a line of empty carts. Each driver knows exactly how much salt to collect.',
    ],
    [
      'Write four sacks of salt',
      'One cart leaves with four sacks. The driver ties them down with room to spare.',
      'Naim was waiting for four carts. The driver sets one sack on each. The joke gets everyone talking again and Rim sends an amended order.',
    ],
    [
      'Fadila signs. By the time you arrive the two drivers are measuring the yard.',
      'Bring the original to Naim at the square. He will mark the missing word.',
    ],
    [
      'farm-square/naim',
      'Naim lays his copy beside yours. His thumb covers the number. The word after it decides everything.',
      'أَرْبَعُ عَرَبَاتٍ مِنَ الْمِلْحِ|Four cartloads of salt.|Four sacks of salt.|Four cartloads of grain.',
    ]
  ),
  knot(
    'MKT-3',
    'A twist of paper',
    'packet',
    [
      'market-arrival/kamaltrader/Kamal the trader',
      'Adnan has checked the bill twice. Kamal paid twenty for four jars. The price was sixteen. People are beginning to listen.',
      'بَقِيَتْ أَرْبَعَةُ دَرَاهِمَ|Four dirhams remain.|Four jars remain.|The total is four dirhams.',
    ],
    [
      'Slip the change under his bill',
      'Kamal puts a paper twist into his sleeve. On the way out he buys you coffee that costs more than the change.',
      'At the quay Kamal steps forward before you have said a word. He will vouch for you. The second cup is already poured.',
    ],
    [
      'Ask for a recount at the counter',
      'Kamal announces that he never overpays. He gives the coins away in full view of the yard.',
      'Kamal vouches for you in four very short words. Only later does a twist of paper arrive. Inside is a receipt for two coffees.',
    ],
    [
      'Adnan sends a note after him. Everyone reads it on the way.',
      'The weigh house has a quiet bench. Bring both receipts.',
    ],
    [
      'harbour-quay/amin',
      'Amin asks if anyone here knows you. A familiar voice answers from a stack of crates.',
      'أَنَا أَعْرِفُ هَذَا الْخَطَّ|I know this handwriting.|I know this road.|I wrote this myself.',
    ],
    { needs: 'exchangePassed' }
  ),
  knot(
    'MKT-4',
    'The last seat',
    'tray',
    [
      'evening-square/safwan',
      'One place remains on the evening cart. A traveller called Kamal is walking in circles to keep his feet warm.',
      'بَقِيَ مَقْعَدٌ وَاحِدٌ|One seat is left.|One person has left.|One cart is left.',
    ],
    [
      'Give the seat to Kamal',
      'He wraps both feet in a blanket before the cart has even moved.',
      'Kamal reached the bend before the rain. He has kept a dry place for you, blanket and all.',
    ],
    [
      'Keep your seat and send back the blanket',
      'Kamal shoulders the blanket. Every time the path crosses the road, you see it in a different place.',
      'He comes up on foot with the blanket over his pack. He found a shorter path. The blanket reaches the bend before your cart.',
    ],
    [
      'Neither of you takes the place. The empty seat creaks all the way up the mountain.',
      'Wait at the bend below the rest house. There is room for both on the bench.',
    ],
    [
      'mountain-arrival/kamal',
      'The wheels stop just below the bend. Kamal holds out a corner of the blanket.',
      'وَصَلْتُ قَبْلَ الْمَطَرِ|I arrived before the rain.|I arrived after the rain.|The rain arrived before me.',
    ]
  ),
  knot(
    'MKT-5',
    'A coat with debts',
    'wool-bag',
    [
      'evening-square/walid',
      'Walid hands you a borrowed coat. Someone has sewn a list inside the cuff. Every time you put it on, a stranger asks for something.',
      'وَعَدْتُ النَّجَّارَ بِمِنْشَارٍ|I promised the carpenter a saw.|The carpenter promised me a saw.|I lent the carpenter a saw.',
    ],
    [
      'Carry a saw to Zubayr',
      'Zubayr tries it on a scrap and hands you a stool to sit on while he works.',
      'Hilal comes back to the tool shed with you. He owes Zubayr a day’s work. This time he rolls up his own sleeves.',
    ],
    [
      'Find out who wore the coat',
      'Zubayr sketches a long coat with one short sleeve. It is a good likeness of the coat.',
      'At the audience court you recognise the uneven cuffs. Hilal asks you to stand beside him when he explains the delay to Zubayr.',
    ],
    [
      'Adil takes the coat away. Three helpful people bring it back.',
      'Empty the pockets. There is a receipt from the tool shed.',
    ],
    [
      'audience-court/hilal',
      'Hilal pulls his sleeve over a line of green stitches. The same thread runs through the list.',
      'كَانَ الْمِعْطَفُ لِي|The coat was mine.|I made the coat.|The coat was yours.',
    ]
  ),
  knot(
    'MKT-6',
    'A nail of clay',
    'ring',
    [
      'pottery/salma',
      'Salma has made one perfect nail out of clay. Even she cannot think of a use for it.',
      'هَذَا مِسْمَارٌ مِنْ طِينٍ|This is a nail made of clay.|This is an iron nail.|This is a pot made of clay.',
    ],
    [
      'Keep it in the soft wool',
      'It survives the first mile. By the second you have forgotten about it.',
      'The clay nail holds down Siham’s chart without making a hole. A palace clerk spends an hour deciding whether it belongs under tools or pottery.',
    ],
    [
      'Ask Idris for an iron one',
      'Idris likes the idea so much that he asks to keep the clay model.',
      'Siham will not put a hole in her chart. She uses a stone. The iron nail holds up a row of cups in the tent instead.',
    ],
    [
      'The nail sits on Salma’s shelf and a sparrow drops straw beside it.',
      'Ask Salma about the oddest thing she ever made.',
    ],
    [
      'chart-tent/siham',
      'A corner of Siham’s chart flaps against a pole. She catches the edge with her foot.',
      'لَا أُرِيدُ ثُقْبًا فِي الْوَرَقِ|I do not want a hole in the paper.|I need a hole in the paper.|I do not want paper on the floor.',
    ]
  ),
  knot(
    'MKT-7',
    'Two doors',
    'beans',
    [
      'grocer/bashir',
      'Bashir wants Harun’s beans for the pot. Harun has the beans and wants Bashir’s pot. Neither will cross the square first.',
      'الْقِدْرُ عِنْدَ الْبَقَّالِ|The pot is with the grocer.|The grocer is looking for a pot.|The beans are with the grocer.',
    ],
    [
      'Carry both messages word for word',
      'They meet in the middle. The whole square learns what each calls the other.',
      'There are still two shops. A path wide enough for a laden pot has worn through the grass between them.',
    ],
    [
      'Invite both of them to Sanaa’s kitchen',
      'The beans reach the pot. By the time they are soft, both men are talking over each other.',
      'The broken signboard is back up. One half over each door, with a single price for a bowl of beans.',
    ],
    [
      'Sanaa carries both messages. By the time she is finished the square is very quiet.',
      'Sit on the step between the two doors. They both come to put you right.',
    ],
    [
      'grain-store/harun',
      'Harun has covered the old sign with a cloth. You can still read the lower line.',
      'بَابَانِ لِدُكَّانٍ وَاحِدٍ|Two doors for one shop.|One door for two shops.|Two doors for two shops.',
    ],
    { after: 'provisionsPassed' }
  ),
];
