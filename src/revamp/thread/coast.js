import { knot } from './knot.js';
export const coast = [
  knot(
    'CST-1',
    'The open line',
    'notes',
    [
      'record-room/fadil',
      'Two travellers arrived on the same day. A crescent closes the first entry. The line with the ear of wheat records an arrival and nothing else.',
      'مَتَى عَادَتْ إِلَى بَيْتِهَا؟|When did she return home?|When did she leave home?|When did he return home?',
    ],
    [
      'Ask Mum in her own kitchen',
      'Fadil keeps the space for her answer. He puts the pen beside the book. Ask Mum if she would like to talk about the letter by the sea.',
      'You write down the one evening Mum had with her mother. Fadil closes the entry with an ear of wheat. The ink runs into the old ink.',
    ],
    [
      'Take a rubbing of the mark',
      'An ear of wheat comes away in charcoal. Fadil cuts a small pocket for the rubbing inside the register.',
      'You put Mum’s answer in the pocket. The rubbing fits exactly over the old mark. Fadil dates the answer today.',
    ],
    [
      'Fadil rules a line across the gap and leaves the pen beside it.',
      'Ask him to turn back one leaf. He will open the line again.',
    ],
    [
      'record-room/fadil',
      'Fadil turns to the entry without looking up the date. He puts the pen in your hand this time. There’s room for just one sentence.',
      'كَانَ لِي مَسَاءٌ وَاحِدٌ مَعَهَا|I had one evening with her.|I waited for her one evening.|I had one morning with her.',
    ],
    { after: 'heardMumRoad', destination: 'Hear Mum’s road in the kitchen, then return to Fadil.' }
  ),
  knot(
    'CST-2',
    'The ticket with five dates',
    'packet',
    [
      'departure-quay/zaki',
      'Zaki says he knows this crossing better than the captain. He never lets go of the post. His next words are barely audible over the water.',
      'أَخَافُ مِنَ الْبَحْرِ|I am afraid of the sea.|I am afraid for the crew.|I miss the sea.',
    ],
    [
      'Say only that he needs more time',
      'Safiya looks up at the pennant pointing straight out to sea. “No wind today,” she says.',
      'The ship is gone. On the gangway is a ticket with five dates, four crossed out. A corner has been torn off at boarding.',
    ],
    [
      'Sit with him until the ramp is quiet',
      'The two of you count ropes. He lets go of the post to point out the last one.',
      'The ship has sailed. The captain has hung a short line of knotted rope on the post, one knot for each crossing they made together.',
    ],
    [
      'He complains until the morning he goes aboard by himself.',
      'Stand beside the post and ask about the first crossing.',
    ],
    [
      'departure-quay/safiya',
      'Back at the quay you find a folded sailing list, signed by Captain Safiya. One line is written in larger letters.',
      'حَفِظْنَا لَهُ مَكَانًا|We kept a place for him.|He kept a place for us.|We gave his place away.',
    ],
    { after: 'boundManuscript' }
  ),
  knot(
    'CST-3',
    'Two true roads',
    'pages',
    [
      'coastal-scholar-room/maryam',
      'Maryam puts your things on Layla’s mat and hers on yours. You have to tell the other person’s journey well enough for them to recognise it.',
      'كَانَ الْمَوْعِدُ فِي الصَّبَاحِ|The appointment used to be in the morning.|The appointment is now in the morning.|The appointment was always in the evening.',
    ],
    [
      'Start with what Layla heard',
      'She heard the first time for the meeting. The new time was written on a board by the road. She nods at the difference.',
      'The court keeps both accounts. The new notice has a reader beside it. Layla gets to announce the change herself.',
    ],
    [
      'Start with what you read',
      'Layla stops you at “everybody knew”. Maryam strikes out two words and you start that sentence again.',
      'The court keeps the crossed-out line beside the new one. The first reader points to it when someone says everybody has been told.',
    ],
    [
      'You tell your own road until Layla stops interrupting. Maryam swaps the mats again.',
      'Ask Layla for the last thing she heard. Start there.',
    ],
    [
      'audience-court/sumayya',
      'Sumayya has found two different meeting times in two accounts. She puts a finger on a very small word.',
      'أَمَّا الْآنَ فَالْمَوْعِدُ فِي الْمَسَاءِ|Now the appointment is in the evening.|Now the appointment is in the morning.|The appointment has been cancelled.',
    ]
  ),
  knot(
    'CST-4',
    'The dry lining',
    'wool-bag',
    [
      'repair-shed/suhaila',
      (f) =>
        f.openedKnot
          ? 'The wrapping tore on a nail. You know exactly what Mum sewed inside the lining. Suhaila waits for your instructions.'
          : 'The wrapping tore on a nail. There is a dry rustle under the stitching. Suhaila asks how much you know about the lining.',
      'الْغِلَافُ مُمَزَّقٌ وَالْوَرَقُ جَافٌّ|The cover is torn and the paper is dry.|The cover is dry and the paper is torn.|Both the paper and cover are wet.',
    ],
    [
      'Tell her only what you know',
      'Suhaila folds waxed cloth round the basket. She writes your exact words in the repair book.',
      'Sakina reads the note first. She writes a letter of thanks addressed to Suhaila at the repair shed and wraps it in the same cloth.',
    ],
    [
      'Ask her to record what she can feel',
      'She presses her palms against the lining. “Paper. Dry.” She adds her own name below it.',
      'Sakina copies the three little entries into the margin. Suhaila’s name is the first one you recognise.',
    ],
    [
      'Suhaila writes “lining, paper, dry” and folds the cloth over it.',
      'Ask what she knows for certain before she closes the book.',
    ],
    [
      'manuscript-hall/sakina',
      'A strip of waxed cloth has kept the salt off the pages. Sakina asks you to read the small note tucked in the fold.',
      'حَفِظَتْ سُهَيْلَةُ الْأَوْرَاقَ|Suhaila kept the papers safe.|Suhaila wrote the papers.|Suhaila received the papers.',
    ],
    { after: 'boundManuscript' }
  ),
  knot(
    'CST-5',
    'The empty first line',
    'note',
    [
      'boatyard/yasir',
      'Yasir has sharpened his pen four times. He took the boat out last night and brought it back with a cracked plank. The repair book is open.',
      'كُسِرَ الْقَارِبُ|The boat was broken.|I broke the boat.|Yasir repaired the boat.',
    ],
    [
      'Write down what happened to the boat',
      '“By a whale?” asks Yunus. Yasir holds out his hand for the pen.',
      'The gallery has a sentence about a fall into a fountain. You leave room for the person who fell to give an account, just as Yasir did.',
    ],
    [
      'Give Yasir the pen',
      'He writes his name first. Marwan reads it aloud and sets a second stool beside the repair bench.',
      'Kinda asks whose name goes first in the fountain story. You ask who was actually there. One of the copies goes back to the writer.',
    ],
    [
      'Marwan writes the short version. Yasir supplies his name anyway.',
      'Go to Yasir’s table when the ink is dry. He has kept the first draft.',
    ],
    [
      'gallery-court/husayn',
      'Husayn holds up a copy of the account. A change of vowels has put someone into the sentence.',
      'كَسَرَ يَاسِرٌ الْقَارِبَ|Yasir broke the boat.|The boat was broken.|Yasir fixed the boat.',
    ]
  ),
];
