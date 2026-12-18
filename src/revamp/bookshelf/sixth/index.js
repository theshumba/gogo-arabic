// One complete short edition per catalogue card.
export const editions = [
  [
    'SHE-6-01|Library|The index|الْفِهْرِسُ|Salma|Pen|I read a title aloud and a man at the window turned round. Remind me to ask him what I should write in the space for the author.',
    4088,
    true,
    () => import('./indexOfBooks.js'),
  ],
  [
    "SHE-6-02|Library|The interpreter's notebook|دَفْتَرُ الْمُتَرْجِمَةِ|Manal|Thread|I draw three short lines on every page. One each for what I heard and what I said. My daughter decided what to put on the third.",
    4863,
    true,
    () => import('./notebook.js'),
  ],
  [
    'SHE-6-03|Marketplace|The lentil merchant|تَاجِرُ الْعَدَسِ|Hilal|Bean|Somebody steals a lentil a day. By the time I find out how many lentils fit in a spoon, I may have to move to a bigger office.',
    4828,
    true,
    () => import('./oneLentil.js'),
  ],
  [
    'SHE-6-04|Marketplace|A town without a clock|بَلْدَةٌ بِلَا سَاعَةٍ|Samar|Sky|Four of us remember the day the town learnt to tell the time. I asked each one when the clock arrived. Try getting us to agree.',
    4906,
    true,
    () => import('./westFace.js'),
  ],
  [
    'SHE-6-05|Farmland|The long canal|الْقَنَاةُ الطَّوِيلَةُ|Rana|Palm|Look at the canal on that map. One river, two branches. I was paid to carry away the land that used to be there. Where would you put it?',
    4869,
    true,
    () => import('./earthCarts.js'),
  ],
  [
    'SHE-6-06|Farmland|Three sisters and a mill|ثَلَاثُ أَخَوَاتٍ وَطَاحُونَةٌ|Basim|Hay|I was told to keep count of the sacks. For one day only, the miller also wanted me to count the words.',
    4881,
    true,
    () => import('./sisters.js'),
  ],
  [
    'SHE-6-07|Camp|The camp at the end of the map|الْمُخَيَّمُ عِنْدَ طَرَفِ الْخَرِيطَةِ|Marwan|Sky|Look for my camp on your chart before you spread it open. Another party got there first.',
    4964,
    true,
    () => import('./folds.js'),
  ],
  [
    'SHE-6-08|Camp|The witness|الشَّاهِدَةُ|Hind|Quiet|They called everyone who was there to give an account. Then they sent me to find enough cups for them all.',
    4995,
    true,
    () => import('./finishLine.js'),
  ],
  [
    'SHE-6-09|Mountain|The pass|الْمَمَرُّ|Jawad|Sky|When you set out you have a travelling companion who weighs twenty kilos and has no name. You’ll recognise your own footprint by the dark patch behind it.',
    4864,
    true,
    () => import('./oneCrossing.js'),
  ],
  [
    'SHE-6-10|Mountain|A house for guests|بَيْتٌ لِلضُّيُوفِ|Dunya|House|Our new house had one room too many. Then I came along, followed by a small crowd of people I took to be my relations.',
    4840,
    true,
    () => import('./overTheRoad.js'),
  ],
  [
    'SHE-6-11|Coast|The harbour book|دَفْتَرُ الْمِينَاءِ|Ribhi|Wave|One ferry enters harbour and dozens of things leave it. Read across each opening. The port clerk has forty years of his father’s life to account for in thirty days.',
    4858,
    true,
    () => import('./theLongStep.js'),
  ],
  [
    'SHE-6-12|Coast|The lamp on the rock|مِصْبَاحُ الصَّخْرَةِ|Thurayya|Sky|Two keepers spend a hundred nights at the lamp. A schoolgirl has come to ask them a question. They’ve brought a hundred pictures of the same view, each one quite different.',
    4842,
    true,
    () => import('./aHundredMornings.js'),
  ],
  [
    'SHE-6-13|Palace|The waiting room|غُرْفَةُ الِانْتِظَارِ|Rasha|Door|Twenty people. One door. At noon the Palace wants to hear its new public reader. Each time the door opens there’s one more person who knows how the notice ought to sound.',
    4847,
    true,
    () => import('./theGreenChair.js'),
  ],
  [
    'SHE-6-14|Palace|The seal|الْخَتْمُ|Kawthar|Mark|For nine years the Palace has had a piece of bronze do the work of a verb. Now a woman has come to claim forty tables from a school that never had room for four.',
    4825,
    true,
    () => import('./aVerbOfBronze.js'),
  ],
  [
    'SHE-6-15|Oasis|The spring|الْعَيْنُ|Sumayya|Jug|The first visitor wants the water that tastes of pears. By nightfall the whole village knows its spring is famous. But what do you say to the next visitor who asks for snow?',
    4817,
    true,
    () => import('./theHourOfPears.js'),
  ],
  [
    'SHE-6-16|Home|Nine days|تِسْعَةُ أَيَّامٍ|Sakina|Loaf|Two girls, a plank and no soup. Sakina has written her own account of the winter on the mountain. Your mother doesn’t know this book exists.',
    4830,
    true,
    () => import('./aPlaceForTheSteam.js'),
  ],
  [
    'SHE-6-17|Library|The voice behind the shelves|الصَّوْتُ مِنْ وَرَاءِ الرُّفُوفِ|Maryam|Quiet|Something you heard at night through a wall has found its way into a drawer. You’ll know it by the window. I’ll tell you how to listen for the rest.',
    4837,
    true,
    () => import('./almondLane.js'),
  ],
  [
    'SHE-6-18|Marketplace|A school for forgers|مَدْرَسَةُ الْمُزَوِّرِينَ|Anas|Cloth|The first lesson is honesty. The second starts halfway down the street, under an awning nobody ordered. Twelve names say otherwise.',
    4814,
    true,
    () => import('./twelveNames.js'),
  ],
  [
    'SHE-6-19|Mountain|The teacher of echoes|مُعَلِّمَةُ الصَّدَى|Badra|Sky|One stool. One pupil. Time enough for a boy to answer before the hill does. I hadn’t counted on the hill getting there first with an answer of its own.',
    4813,
    true,
    () => import('./theSecondChair.js'),
  ],
  [
    'SHE-6-20|Palace|The court of small complaints|مَحْكَمَةُ الشَّكَاوَى الصَّغِيرَةِ|Mufid|Pen|Every week after work we put a wrong small enough to fit on a cushion in the middle of the room. Our first complainant brings a jar of air. I’m the accused.',
    5292,
    true,
    () => import('./andOthers.js'),
  ],
];
export const opening = {
  'SHE-6-01':
    'Keep a finger on the entry for 714. Which of its odd details would you need if you had to move it?',
  'SHE-6-02':
    'Pin one promise, one doubt and one number. Look for a sentence that passes through Manal’s hands twice.',
  'SHE-6-03':
    'Keep track of where each man stands at noon. Who would notice if one of them moved a pace?',
  'SHE-6-04':
    'Find a name for each shore’s morning. What event can a boatman see from the river that the driver cannot see from the road?',
  'SHE-6-05':
    'Count the journeys of the empty cart. Pin the first place where an old path disappears and the first place it turns up again.',
  'SHE-6-06':
    'Mark the moment the stones start turning and keep an eye on the window over the river. Which reply can the witness actually count?',
  'SHE-6-07':
    'Keep both parties in view at the first fold. Is the edge in the country or on the sheet?',
  'SHE-6-08':
    'Keep track of which side of the line each witness could see. Whose hands do you see when you shut your eyes?',
  'SHE-6-09':
    'Note each time you change the way you carry your load. How many different things did you promise would arrive?',
  'SHE-6-10':
    'Keep two lists, the people who have slept here and the members of the family. When does a visitor begin to appear on both lists?',
  'SHE-6-11':
    'Try reading just the two outside entries of an opening. What does the clerk have to leave out to make them balance?',
  'SHE-6-12':
    'Keep the two women’s accounts side by side. Which things on this rock belong to both of them, and which can they carry home alone?',
  'SHE-6-13':
    'Follow the green chair. When an argument starts, who’s capable of making the other person nod? Keep an ear out for a pause that might close an entire market.',
  'SHE-6-14':
    'For every object that changes hands, look for two names and a witness. Which part of a loan can nobody see when they stand in front of a table?',
  'SHE-6-15':
    'Keep a list of flavours and the order in which people ask for them. Listen for the word that changes between the roofs and the street.',
  'SHE-6-16':
    'Save two lines for a joke. Further down, leave room for the part that was only ever told to a wall. How many times does Sakina have to stop speaking before the other girl can begin?',
  'SHE-6-17':
    'Listen at the wall for a click or a scrape that could belong on either side. How can you tell when the man across the lane is speaking?',
  'SHE-6-18':
    'Keep a place at the end of each statement for whoever heard it made. On the day the awning arrives, stand still in the lane and count how many questions one person can answer at once.',
  'SHE-6-19':
    'Read each call with one eye on the words that come back. If the hill ever changes one letter, take the first seat at the kitchen table and ask who was listening.',
  'SHE-6-20':
    'Put a pin by the first person you see standing. Keep a count of the cushions and look for the little spindle whenever someone agrees to put a wrong right.',
};
