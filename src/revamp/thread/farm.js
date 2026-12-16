import { knot } from './knot.js';
export const farm = [
  knot(
    'FRM-1',
    'The white stone',
    'water-bag',
    [
      'canal-junction/hanan',
      'Hanan and Shafi agree that the garden goes first. Neither can tell Husam when first ends. A white stone sticks out of the basin.',
      'حَتَّى يَلْمَسَ الْمَاءُ الْحَجَرَ|Until the water touches the stone.|Until the water covers the stone.|Until the water leaves the stone.',
    ],
    [
      'Use the first touch of water',
      'Hanan repeats “covers”. You show her the thin wet line at the foot of the stone. She calls for Shafi.',
      'Water reaches the far beds as Husam finishes the sentence. The palace gardeners set a white stone in each channel.',
    ],
    [
      'Use the shadow on the second step',
      'It works beautifully until a cloud settles over the garden. Hamid closes both gates.',
      'Husam tells the court how long they waited for the sun. The gardeners keep your step and carve a line into it for cloudy mornings.',
    ],
    [
      'Both gates stay shut. The last row of Husam’s orchard goes dry.',
      'Lubna has the key to the sluice house. Let Husam show you the water line.',
    ],
    [
      'palace-gardens/naima',
      'Husam has walked all the way to the gardens with one sentence. Naima asks you to read the last four words back to her.',
      'ثُمَّ يَأْتِي دَوْرُ الْحُقُولِ|Then it is the fields’ turn.|First it is the fields’ turn.|Then it is the garden’s turn.',
    ]
  ),
  knot(
    'FRM-2',
    'The row you planted',
    'beans',
    [
      'workshop-court/nuh',
      'Akram has given Nuh a bag of beans. Nuh will plant wherever you tell him. The old wall bends halfway across the plot.',
      'يَبْدَأُ الصَّفُّ عِنْدَ الْجِدَارِ|The row begins by the wall.|The row ends by the wall.|The row begins behind the house.',
    ],
    [
      'Stretch a string between two pegs',
      'Nuh follows the string. At the bend he has to step away from the wall.',
      'The row has come up straight. In the little triangle at the bend Nuh has planted coriander. He saves the first bunch for you.',
    ],
    [
      'Follow the old wall',
      'Nuh plants a neat curve. Akram wants to know how you will describe it in the register.',
      'There is a green elbow in the field. The children have given it your name and use it to give directions to the mill.',
    ],
    [
      'Akram plants the row himself. It is perfectly straight.',
      'Go to the seed library. There is a second bag under his chair.',
    ],
    [
      'seed-library/akram',
      'Homeward carts are going past the open door. Akram calls you back to the plot to see what came up.',
      'نَبَتَتِ الْبُذُورُ كُلُّهَا|Every seed sprouted.|Half the seeds sprouted.|The seeds are still in the bag.',
    ],
    { needs: 'harvestPassed', after: 'boundManuscript' }
  ),
  knot(
    'FRM-3',
    'The label on the lid',
    'portion',
    [
      'sorting-yard/dalia',
      'Two kinds of fruit have been packed in identical jars. One lot needs cooking. Dalia has room for a single line on each lid.',
      'هَذَا التِّينُ جَاهِزٌ لِلْأَكْلِ|These figs are ready to eat.|These figs need cooking.|These dates are ready to eat.',
    ],
    [
      'Put the name and use on each lid',
      'Asma sets the jars in two rows and seals them under your words.',
      'Fawzi opens the figs for the walkers while the other pot warms. He saves the lid to show the next person who helps in the kitchen.',
    ],
    [
      'Mark the jars with a sun and a pot',
      'Asma copies your pictures onto the lids. You add a key to the bottom of the crate.',
      'Fawzi empties the entire crate to find the key. After supper he nails it above the shelf so nobody has to do that twice.',
    ],
    [
      'Dalia writes “fruit” on every jar. Asma sighs and packs a pan.',
      'Bring a cloth to the sorting bench. The ink is still wet.',
    ],
    [
      'hearth-lane/fawzi',
      'Everyone has come in out of the cold at once. Fawzi can spare a pan for just one jar. This instruction is under the lid.',
      'يُطْبَخُ قَبْلَ الْأَكْلِ|Cook it before eating.|Eat it while it is cold.|Leave it until tomorrow.',
    ]
  ),
  knot(
    'FRM-4',
    'One hand too long',
    'tray',
    [
      'joinery/imran',
      'The oven is at Samah’s house and the workshop is here. Imran holds his hand up beside yours. They are different sizes.',
      'طُولُ الصِّينِيَّةِ ثَلَاثَةُ أَشْبَارٍ|The tray is three handspans long.|The tray is two handspans long.|The tray is three handspans wide.',
    ],
    [
      'Take a string the length of the opening',
      'Imran marks both ends in charcoal. The tray clears the door with space for a cloth at each side.',
      'At the mountain kitchen a new tray has arrived. The charcoal marks are still there. The loaves come out the same colour at both ends.',
    ],
    [
      'Use Imran’s hand for the measure',
      'The tray sticks out by a hand. Samah turns it halfway through and puts the price up.',
      'The longest loaf on Hearth Lane takes two people to carry. It sells out before breakfast. Imran has a new order for six trays.',
    ],
    [
      'Nuh describes the oven. He includes the chimney in his measurements.',
      'Go to the joinery with a piece of string. Imran has left the boards uncut.',
    ],
    [
      'hearth-kitchen/harun',
      'Harun lays a loaf across the bench. He is copying Samah’s instructions into the kitchen book.',
      'يُقْلَبُ الرَّغِيفُ مَرَّةً وَاحِدَةً|Turn the loaf once.|Turn the loaf twice.|Bake one loaf at a time.',
    ]
  ),
  knot(
    'FRM-5',
    'The seat by the lamp',
    'note',
    [
      'harvest-green/munawar',
      'Everyone looks to you to rule on Munawar’s word. He waits by the lamp. You have never heard the word before.',
      'مَا مَعْنَى هَذِهِ الْكَلِمَةِ؟|What does this word mean?|Who wrote this word?|How many words are there?',
    ],
    [
      'Ask him to show you',
      'Munawar leaves the circle and returns carrying the little board he sits on in his boat. The lamp goes round without you.',
      'Razan places the board beside the lamp. You give Munawar’s name before explaining its use. The next quiet player gets a long time to speak.',
    ],
    [
      'Let the word stand',
      'Dalia whispers what it is. Munawar comes back with his whole boat the following morning.',
      'Razan clears a place at the door. This time Munawar describes the board himself. Three people ask if they can borrow it.',
    ],
    [
      'Somebody else rules it out. Munawar folds his hands again.',
      'Take a cushion by the door or ask to see his boat.',
    ],
    [
      'story-room/razan',
      'On the journey back Razan opens her door. Someone has left an empty space in the list of accepted words.',
      'سَمِعْتُهَا مِنْ صَاحِبِ الْقَارِبِ|I heard it from the boatman.|I said it to the boatman.|I read it on the boat.',
    ],
    { after: 'campMasterPassed' }
  ),
];
