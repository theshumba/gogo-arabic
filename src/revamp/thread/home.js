import { knot } from './knot.js';
export const home = [
  knot(
    'HOME-1',
    'Who came along?',
    'message',
    [
      'downstairs/umm/Mum',
      'Mum tucks the cloth under the handle. As you reach the door she asks for something else. The basket has no room for it.',
      'مَنْ قَابَلْتَ فِي الطَّرِيقِ؟|Who did you meet on the road?|Where did you leave the basket?|Who will take the road tomorrow?',
    ],
    [
      'Bring her the names',
      'She counts on her fingers to see how many people there can be between this door and the bakery.',
      'Mum tries to put everyone at the table. By the third name she has to fetch a bench. You have a question for her now.',
    ],
    [
      'Bring her one small thing to show',
      'She makes a little space on the shelf between the large spoon and the flour jar.',
      'You put a single crumb in the space she made. It takes you until the kettle boils to explain how it got there.',
    ],
    [
      'The kettle goes on and the kitchen carries on without you.',
      'Your own door is always open. Even after a year she will say good morning.',
    ],
    [
      'downstairs/umm/Mum',
      (f) =>
        f.loafShared
          ? 'Mum has noticed the torn edge. She wants to know who got up early enough to share your breakfast.'
          : f.loafLayla
            ? 'Mum has heard the ending already. She wants the rest of Layla’s account.'
            : 'The loaf is on the table. Mum folds the cloth and waits for you to remember her other errand.',
      'لَقِيتُ فَاطِمَةَ عِنْدَ الْفُرْنِ|I met Fatima at the oven.|I met Fatima at the well.|I left the bread with Fatima.',
    ],
    { needs: 'errand', after: 'delivered', destination: 'Bring the bread back to Mum.' }
  ),
  knot(
    'HOME-2',
    'One evening',
    'bound-book',
    [
      'downstairs/umm/Mum',
      'Sakina’s knot is on the table between you. Mum has told you how she got home in time. When you try to write it, she asks where you heard it.',
      'هَذِهِ قِصَّتِي كَمَا أَذْكُرُهَا|This is my story as I remember it.|This is her story as I remember it.|This is the story as everyone tells it.',
    ],
    [
      'Keep Mum’s account in her own words',
      'She draws a little line in the margin wherever you have made her sound too certain.',
      'Fadil’s date differs by a day. You keep it in the margin. Mum’s page keeps the evening exactly where she put it.',
    ],
    [
      'Put the two witnesses side by side',
      'Mum cuts a sheet in half. You leave the other half for the person who was waiting at the harbour.',
      'Fadil fills in the right half. The halves disagree by a day. At the bottom Mum has stitched them together with room for one more line.',
    ],
    [
      'Mum tells Khadija at the door instead. One familiar phrase comes up through the floor.',
      'Pull your chair up at the kitchen table in the evening.',
    ],
    [
      'record-room/fadil',
      'Fadil gets out the book with the wheat on it. He finds the day in his own hand and the evening in Mum’s.',
      'اِخْتَلَفْنَا فِي التَّارِيخِ|We disagreed about the date.|We agreed about the date.|We forgot the place.',
    ],
    { needs: 'heardMumRoad' }
  ),
  knot(
    'HOME-4',
    'The big spoon',
    'wool-bag',
    [
      'downstairs/umm/Mum',
      'A visitor sits just inside the door with a large bag on her knees. She has come a long way to see Mazin. She asks where Mum keeps the big spoon.',
      'سَأَبْقَى ثَلَاثَةَ أَيَّامٍ|I will stay three days.|I arrived three days ago.|I will stay a week.',
    ],
    [
      'Clear the corner by the window',
      'Mazin’s mother moves the spoon on the first day and starts sewing on the second.',
      'Mazin brings you the quilt. One corner is plain. When you unfold it the big spoon falls out.',
    ],
    [
      'Make room beside the kitchen table',
      'On the first morning there is room for a visitor. On the second there is room for a visitor and six yards of cloth.',
      'The quilt arrives folded round your chair cushion. Its last corner is quite plain. Mazin says it is waiting for your mark.',
    ],
    [
      'She stays with Khadija. You meet her at the well with a very large spoon.',
      'Offer a corner in the kitchen. She still has two days of sewing to do.',
    ],
    [
      'courier-desk/mazin-in/Mazin',
      'Mazin has a soft parcel from home. His mother has written one instruction on the wrapping.',
      'تَرَكْتُ زَاوِيَةً فَارِغَةً|I left one corner empty.|I stitched all four corners.|I left the room empty.',
    ],
    { needs: 'libraryMasterPassed' }
  ),
  knot(
    'HOME-3',
    'The last knot',
    'pages',
    [
      'manuscript-hall/sakina',
      'Sakina knots a fresh length of thread around the handle. All the other knots are yours to undo on the way home.',
      'سَنَمُرُّ بِهَذِهِ الْأَمَاكِنِ مَرَّةً أُخْرَى|We will pass these places again.|We will never pass these places again.|We will stay here another day.',
    ],
    [
      'Stop at every knot',
      'You put the handle over your arm. There are seven stops between this hall and the kitchen.',
      'One knot remains. Mum knows the hand that tied it. For the first time all morning she does not ask you a single question.',
    ],
    [
      'Send word on the homeward cart',
      'The driver carries a request to each stop. Tie your news to the handle and send it on.',
      'The basket is waiting on the table with seven little notes and just one knot. Mum slides a nail under the thread. “Still too tight.”',
    ],
    [
      'The cart takes the shortest road. The knots stay as they are.',
      'Any gate will do. Begin again with the coast.',
    ],
    [
      'downstairs/umm/Mum',
      'The kitchen smells of bread again. You are the one with a question this time.',
      'كَيْفَ بَدَأَتْ رِحْلَتُكِ؟|How did your journey begin?|How did your journey end?|Where did my journey begin?',
    ],
    { needs: 'boundManuscript' }
  ),
];
