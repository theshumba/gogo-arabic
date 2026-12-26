// One clue per book. Keep the readings out of the initial bundle.
export const editions = [
  [
    'SHE-7-01|Library|On borrowing|فِي الْإِعَارَةِ وَالِاسْتِعَارَةِ|Huda|Pen|I agree with most of these essays. On the ninth I used up two pots of ink and wore a hole in the paper. Look for the little square of blue cloth.',
    5137,
    true,
    () => import('./borrow.js'),
  ],
  [
    'SHE-7-02|Library|In the margin|فِي الْهَامِشِ|Hind|House|My father sent me a book to print. By the time his cabinet had to turn a corner I’d run out of room for corrections. Start at the top of the first sheet.',
    5359,
    true,
    () => import('./margin.js'),
  ],
  [
    'SHE-7-03|Marketplace|What a thing is worth|مَا قِيمَةُ الشَّيْءِ؟|Maysun|Cloth|I sold Nadir’s mother a tree. He sold me a stretch of old cloth. Two days later a party came to buy their shade back, with three offers between them.',
    5313,
    true,
    () => import('./worth.js'),
  ],
  [
    'SHE-7-04|Marketplace|Four generations of scales|أَرْبَعَةُ أَجْيَالٍ مَعَ الْمِيزَانِ|Dunya|Bean|My great-grandfather left a brass pan, a sack incapable of holding sesame and a perfectly empty bench. I need to know which of the three I can part with.',
    5161,
    true,
    () => import('./scales.js'),
  ],
  [
    'SHE-7-05|Farmland|Water and neighbours|الْمَاءُ وَالْجِيرَانُ|Riham|Wave|I went down the valley to borrow a rule for sharing water. Can you see why I brought back four questions instead?',
    5177,
    true,
    () => import('./waters.js'),
  ],
  [
    'SHE-7-06|Farmland|A book of ordinary work|كِتَابُ الْأَعْمَالِ الْيَوْمِيَّةِ|Nisrin|Thread|Twenty-eight people let me watch their hands for one market day. Keep an eye on a grey piece of cloth that turns up in four different trades.',
    5135,
    true,
    () => import('./hands.js'),
  ],
  [
    'SHE-7-07|Camp|The guest|الضَّيْفَةُ|Amina|Cup|My father said our door was open as long as anyone needed it. He forgot there was a school on the other side of the door. Listen at the partition.',
    5160,
    true,
    () => import('./guest.js'),
  ],
  [
    'SHE-7-08|Camp|One desert, four voices|صَحْرَاءُ وَاحِدَةٌ وَأَرْبَعَةُ أَصْوَاتٍ|Maha|Sky|At the far edge of the salt flats each of us was asked who turned the caravan round. Put our four accounts beside one another before you answer.',
    5151,
    true,
    () => import('./crossing.js'),
  ],
  [
    'SHE-7-09|Mountain|If|لَوْ|Zahra|Mark|You have the little mountain print shop for one week. Before turning each pair of pages choose what you would print in my place. I’ll tell you what I did and who came knocking afterwards.',
    5124,
    true,
    () => import('./ifs.js'),
  ],
  [
    'SHE-7-10|Mountain|The winter road|طَرِيقُ الشِّتَاءِ|Latifa|Sky|Four times through this book and the first snowfall still takes me by surprise. Don’t ask why I keep going back. Walk the length of the carpet before you turn the lamp down.',
    5120,
    true,
    () => import('./winter.js'),
  ],
  [
    'SHE-7-11|Coast|What happened|مَاذَا حَدَثَ؟|Hanan|Wave|I’ve kept two reports of one evening at the harbour. Both are true. Only one will help you decide whether to go down to the pier.',
    5136,
    true,
    () => import('./report.js'),
  ],
  [
    'SHE-7-12|Coast|The other shore|الضِّفَّةُ الْأُخْرَى|Rana|Wave|My cousin and I shared a room for seven nights. By the eighth we had a plan for the next thirty years. We kept exactly one part of it.',
    5200,
    true,
    () => import('./shore.js'),
  ],
  [
    'SHE-7-13|Palace|How a rule is made|كَيْفَ تُوضَعُ الْقَاعِدَةُ؟|Sawsan|Cup|Bring a drink to the reading room. Before we finish this file I’ll need to know exactly where you put it.',
    5149,
    true,
    () => import('./rule.js'),
  ],
  [
    'SHE-7-14|Palace|The patient council|الْمَجْلِسُ الصَّبُورُ|Nabil|Thread|Four votes, twelve empty spaces and a runner long enough for the whole council to sit on. You may take my place at the slate.',
    5147,
    true,
    () => import('./council.js'),
  ],
  [
    'SHE-7-15|Oasis|The village that moved|الْقَرْيَةُ الَّتِي انْتَقَلَتْ|Shakir|Palm|When we moved the village my father gave me a whole house to carry. Even now people ask whether I ever got there with it.',
    5010,
    true,
    () => import('./moving.js'),
  ],
  [
    'SHE-7-16|Home|The book that Sakina is writing|الْكِتَابُ الَّذِي تَكْتُبُهُ سَكِينَةُ|Sakina|Thread|Your mother fell asleep on the second leaf. Put a thread wherever you find me dull. I’d like to know if she made it as far as the spoon.',
    5046,
    true,
    () => import('./sakina.js'),
  ],
  [
    'SHE-7-17|Library|The history of a mistake|تَارِيخُ خَطَإٍ|Basma|Dot|One letter took forty copyists and a great many thirsty couriers to the wrong end of town. The man who knew the way was busy selling fans.',
    5024,
    true,
    () => import('./mistake.js'),
  ],
  [
    'SHE-7-18|Camp|On not saying it|فِي السُّكُوتِ عَنِ الْكَلَامِ|Widad|Quiet|One space for one word. Leave it empty while I tell you what seven people had for dinner. There might have been fourteen of them.',
    5042,
    true,
    () => import('./silence.js'),
  ],
];
export const opening = {
  'SHE-7-01':
    'Pin the sentence about the unopened case in essay nine. Which hands did it leave out?',
  'SHE-7-02': 'Keep a note of the span everyone uses and the words the cabinet prints backwards.',
  'SHE-7-03':
    'Keep the three offers apart. Which expenses would a refund of eight dirhams leave unpaid?',
  'SHE-7-04':
    'Watch who sits at the little bench when each generation brings its own goods. Why is the bench facing away from the river?',
  'SHE-7-05':
    'Keep the passage about the empty fourth basket. You will need it at the hearing on the mill steps.',
  'SHE-7-06':
    'Pin the passage where Ahlam measures the table with her hands. Someone at closing time will need that measure.',
  'SHE-7-07':
    'Keep Hind’s question about the price of a wash beside the guest’s story of the inn. Which hours count in each?',
  'SHE-7-08':
    'Lay Maha’s drawing of the walker beside Salim’s two underlined words. Which way was the flag moving?',
  'SHE-7-09':
    'Choose whether to print Najwa’s name before you read why she missed the meeting. Keep your answer for Saturday.',
  'SHE-7-10':
    'Keep the button at the mulberry and the plate that grows cold at the door. Who has a place on the road as the snow begins?',
  'SHE-7-11':
    'Draw the harbour from Hanan’s chair. What must she lose to keep the whole clock in view?',
  'SHE-7-12':
    'Keep Salma’s first sum. Which of the girls’ assumptions will keep a family from travelling?',
  'SHE-7-13':
    'Keep Mrs Dahab’s two requests beside the subject line Sawsan writes. Whose name belongs in the register?',
  'SHE-7-14':
    'Draw Nabil’s four rows and cross out every square where a name meets itself. What do the remaining spaces mean?',
  'SHE-7-15':
    'Keep a list of stones that have two jobs. On the return journey see which jobs are still needed in the lower village.',
  'SHE-7-16':
    'Leave a blue thread where you lose interest or want Sakina to keep a line. Whose time is missing from her first account of the hour before the gate opens?',
  'SHE-7-17':
    'Keep the old fan and the two names that change places. Do forty copies mean forty people agreed on the name of the gate?',
  'SHE-7-18':
    'Keep the bill for seven meals and turn it over. Whose question has Hanan answered? Try taking Widad’s place before you put a word on the last card.',
};
