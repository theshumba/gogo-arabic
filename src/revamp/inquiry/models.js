import { matching } from './tableArt.js';
// Read the same facts off the picture or off its description.
// These demonstrations are ungraded. Store no action or time for them.
const both = (ar, en) => ({ ar, en });
const items = {
  'INQ-09': [
    {
      title: 'Nobody has asked yet',
      clue: both(
        'عَرَبَتَانِ لِلْقَمْحِ عَنِ الْيَسَارِ وَأَرْبَعُ حَصَيَاتٍ لِلْمِلْحِ عَنِ الْيَمِينِ.',
        'Two carts for wheat on the left. Four pebbles for salt on the right.'
      ),
      action:
        'How did Zaynab set out the two halves of the bargain before anyone had chosen a measure?',
      moves: ['Empty carts', 'Counting stones', 'Tied sacks'],
      captions: [
        'Two wheat carts face four empty carts.',
        'Two wheat carts face four smooth pebbles.',
        'Two wheat carts face four tied sacks of salt.',
      ],
      start: 2,
      answer: 1,
      retry:
        'The children still disagree about what to load. Give them something that could mean either a sack or a cart.',
      found: both(
        'تُبَيِّنُ الْحَصَيَاتُ الْعَدَدَ وَلَا نَعْرِفُ بَعْدُ مَا تَعْنِي كُلُّ حَصَاةٍ.',
        'We know the number from the stones. We still don’t know what one stone stands for.'
      ),
    },
    {
      title: 'The mark in the wax',
      clue: both(
        'رُفِعَ الْخَاتَمُ وَبَقِيَ فِي شَمْعِ الْوَرَقَةِ أَثَرُهُ وَفِي وَسَطِهِ نُقْطَةٌ.',
        'The stamp was lifted. In the wax on the sheet it left a mark with a dot in its centre.'
      ),
      action: 'Show the moment when the chair could point out the dot on the paper.',
      moves: ['Lifted', 'Pressing', 'Before the stamp'],
      captions: [
        'The stamp is beside the sheet. Its diamond and dot are in the wax on the paper.',
        'The stamp is on the wax. You cannot see the mark underneath.',
        'A piece of smooth wax and the stamp both lie on the board.',
      ],
      start: 1,
      answer: 0,
      retry:
        'Look for the impression left behind. The mark on the stamp itself could have been there for years.',
      found: both(
        'هٰذِهِ عَلَامَةُ الْمَجْلِسِ. أَمَّا السَّائِقُ فَكَانَ يَرْسُمُ عَجَلَةً.',
        'This is the council’s mark. The driver drew a wheel.'
      ),
    },
    {
      title: 'An hour before the market',
      clue: both(
        'أَخَذَ سُهَيْلٌ أَرْبَعَةَ أَكْيَاسٍ فِي عَرَبَةٍ وَاحِدَةٍ وَتَرَكَ ثَلَاثَ عَرَبَاتٍ فَارِغَةً.',
        'Suhayl took four sacks in one cart, leaving three empty carts.'
      ),
      action: 'Arrange the loads as he saw them immediately before leaving.',
      moves: ['Spread out', 'All full', 'Side by side'],
      captions: [
        'One sack in each of four carts.',
        'Every cart has four sacks.',
        'The first cart has four sacks. The other three are empty.',
      ],
      start: 0,
      answer: 2,
      retry:
        'There are two different arrangements of four sacks. Which one can a single driver take away in his own cart?',
      found: both(
        'عَرَفْنَا مَا خَرَجَ مَعَ سُهَيْلٍ. وَلَمْ نَعْرِفْ مَا خَرَجَ بَعْدَهُ.',
        'We know what went out with Suhayl. We don’t know what went out after him.'
      ),
    },
    {
      title: 'Two halves or two receipts?',
      clue: both(
        'وَضَعَتِ الْكَاتِبَةُ النِّصْفَيْنِ مَعًا وَمَدَّتْ كُلَّ خَطٍّ مِنْ وَرَقَةٍ إِلَى أُخْتِهَا.',
        'The clerk brought the two halves together and drew each line across from one paper to the other.'
      ),
      action: 'Match the carrier’s slip on the right to the page on the left.',
      moves: ['Three above', 'Two above', 'One above'],
      captions: [
        'Book from top to bottom, one, two, three. Slip, three, two, one.',
        'Book, one, two, three. Slip, two, three, one.',
        'Book, one, two, three. Slip, one, two, three.',
      ],
      start: 1,
      answer: 2,
      retry:
        'All three edges have steps. Count the short marks beside the top step and check the bottom too.',
      found: both(
        'نِصْفَانِ لِوَرَقَةٍ وَاحِدَةٍ وَخَبَرٌ وَاحِدٌ عَنْ رِحْلَةٍ وَاحِدَةٍ.',
        'Two halves of a single slip, one report of one trip.'
      ),
    },
    {
      title: 'The knot in the string',
      clue: both(
        'فِي عَرَبَةِ السُّوقِ أَرْبَعَةُ مَوَاضِعَ. وَتَزِيدُ عَلَيْهَا عَرَبَةُ السَّهْلِ بِمَوْضِعَيْنِ.',
        'The market cart has four spaces. The cart from the plain has two more.'
      ),
      action: 'Place the market cart on the left, the farm cart on the right.',
      moves: ['Two short beds', 'Longer on right', 'Longer on left'],
      captions: [
        'Four sacks on the left, four on the right.',
        'Four on the left, six on the right.',
        'Six on the left, four on the right.',
      ],
      start: 2,
      answer: 1,
      retry:
        'The two carts take the same size of sack. Only the one from the plain can take the extra pair.',
      found: both(
        'عَرَفْنَا مَا تَسَعُهُ كُلُّ عَرَبَةٍ وَلَمْ نَسْأَلْ بَعْدُ أَيَّتَهُمَا أَرَادَا.',
        'We know the capacity of each cart. We haven’t yet asked which one the two meant.'
      ),
    },
    {
      title: 'The pockets in the book',
      clue: both(
        'أَثْبَتْنَا وُصُولَ أَرْبَعَةِ أَكْيَاسٍ مِنْ سِتَّةَ عَشَرَ. لِكُلِّ حُمُولَةٍ جَيْبٌ.',
        'We have evidence of the arrival of four sacks out of sixteen. One pocket per load.'
      ),
      action: 'Put a ribbon and seal on each delivery you can prove.',
      moves: ['One ribbon', 'Four ribbons', 'Three ribbons'],
      captions: [
        'One group of four sacks is sealed. Three are open.',
        'All four groups have receipts.',
        'Three groups are sealed. One is open.',
      ],
      start: 2,
      answer: 0,
      retry: 'The ribbon goes on a confirmed delivery. Which groups still need a receipt?',
      found: both(
        'لَا نَعْلَمُ بَعْدُ أَوَصَلَ الْبَاقِي أَمْ لَمْ يَصِلْ.',
        'We don’t yet know whether the rest arrived.'
      ),
    },
  ],
  'INQ-08': [
    {
      title: 'Leave a window',
      clue: both(
        'اِطْوِ الزَّوَايَا الْأَرْبَعَ وَدَعْ فِي الْوَسَطِ فَتْحَةً صَغِيرَةً لِلزَّيْتِ.',
        'Fold all four corners. Leave a small opening in the middle for the oil.'
      ),
      action: 'Try the folds on Sanaa’s board. How does the bread look when she is done?',
      moves: ['Two ends', 'A small square', 'All the way'],
      captions: [
        'Two sides are open. A large patch of beans is visible.',
        'Four folds leave a small square of beans showing.',
        'All the corners meet. The beans are completely covered.',
      ],
      start: 2,
      answer: 1,
      retry: 'A few beans need to peep through the bread. Fold both pairs of corners.',
      found: both(
        'أَرْبَعُ طَيَّاتٍ وَفَتْحَةٌ كَأَنَّهَا شُبَّاكٌ.',
        'Four folds and an opening like a window.'
      ),
    },
    {
      title: 'A lid for Ruqayya',
      clue: both(
        'أَرْبَعُونَ ضَيْفًا حَوْلَ خَمْسِ صَوَانٍ مُتَسَاوِيَةٍ. لِكُلِّ ضَيْفٍ طَبَقٌ وَاحِدٌ.',
        'Forty guests, divided evenly between five trays. One plate for each guest.'
      ),
      action: 'Leave Ruqayya’s own plate on the pot. Set out the rest.',
      moves: ['Three pairs', 'Five pairs', 'Four pairs'],
      captions: [
        'Six plates on each of five trays.',
        'Ten plates on each of five trays.',
        'Eight plates on each of five trays.',
      ],
      start: 0,
      answer: 2,
      retry:
        'The extra plate covers the pot. Count only the forty guests and give each the same place on a tray.',
      found: both(
        'لِكُلِّ صِينِيَّةٍ ثَمَانِيَةُ أَطْبَاقٍ. وَطَبَقُ رُقَيَّةَ تَاسِعٌ إِنْ جَلَسَتْ مَعَنَا.',
        'Each tray holds eight plates. Ruqayya’s makes a ninth at our table if she joins us.'
      ),
    },
    {
      title: 'Enough for the road',
      clue: both(
        'لِكُلِّ مِلْعَقَتَيْنِ مِنَ الْفُولِ مِلْعَقَةٌ مِنْ صَلْصَةِ اللَّيْمُونِ.',
        'One spoon of lime dressing for every two of beans.'
      ),
      action: 'Fill all six spoons as Bashir would for a traveller.',
      moves: ['Four and two', 'Two and four', 'Three and three'],
      captions: [
        'Four spoons of beans and two of dressing.',
        'Two spoons of beans and four of dressing.',
        'The same number of spoons for both ingredients.',
      ],
      start: 2,
      answer: 0,
      retry: 'The grocer fills every third spoon with the dressing. Try saying the order twice.',
      found: both(
        'أَرْبَعُ مَلَاعِقَ لِلْفُولِ وَاثْنَتَانِ لِلصَّلْصَةِ.',
        'Four spoons for the beans and two for the dressing.'
      ),
    },
    {
      title: 'Where the ink overlaps',
      clue: both(
        'وَجَدْنَا تَحْتَ الْمِدَادِ الْأَحْمَرِ أَثَرًا مِنَ الْأَزْرَقِ.',
        'Under the red ink we found a trace of blue.'
      ),
      action: 'Rebuild the marks on the bill. Which was stamped first?',
      moves: ['Mountains first', 'Sail first', 'Side by side'],
      captions: [
        'The blue circle hides the edge of the red square.',
        'The red square covers the right edge of the blue circle.',
        'A crease separates the two marks.',
      ],
      start: 0,
      answer: 1,
      retry:
        'The mark that covers the other went on last. Find a place where the circle disappears below the square.',
      found: both(
        'بَدَأَتْ رِحْلَةُ الْوَرَقَةِ عِنْدَ الْمِينَاءِ.',
        'This paper started its journey at the harbour.'
      ),
    },
    {
      title: 'Shade at the well',
      clue: both(
        'الْبِئْرُ عَنْ يَسَارِ الدَّكَّةِ وَالْخَيْمَةُ عَنْ يَمِينِهَا. لَا تَسُدَّ الْبَابَ.',
        'The well is to the left of the stall and the tent to its right. Keep the entrance clear.'
      ),
      action: 'Set the bread in its old place at Camp.',
      moves: ['By the door', 'Beside the water', 'On open sand'],
      captions: [
        'The blue awning is directly in front of the tent.',
        'The bench blocks the way to the well.',
        'The well is on the left and the tent on the right. Both are clear.',
      ],
      start: 1,
      answer: 2,
      retry: 'A camel needs the water. A pair of porters need the door. Leave space for both.',
      found: both(
        'هُنَا كَانَتْ هِنْدٌ تَبِيعُ الْخُبْزَ تَحْتَ الْمِظَلَّةِ الزَّرْقَاءِ.',
        'Here Hind sold bread under the blue awning.'
      ),
    },
    {
      title: 'A route for the fold',
      clue: both(
        'مِنَ السَّاحِلِ إِلَى الْجَبَلِ، ثُمَّ لَعَلَّهَا بَلَغَتِ الْمُخَيَّمَ قَبْلَ السُّوقِ. وَمِنَ السُّوقِ إِلَى الْوَاحَةِ.',
        'Coast to Mountain. Perhaps the fold reached Camp before the market. From market to Oasis.'
      ),
      action: 'Read the little arrows from left to right. Which route fits the five accounts?',
      moves: ['Start with the sail', 'Start with the palm', 'Tent before pass'],
      captions: [
        'Coast, Mountain, Camp, Marketplace, Oasis.',
        'Oasis, Marketplace, Camp, Mountain, Coast.',
        'Coast, Camp, Mountain, Oasis, Marketplace.',
      ],
      start: 1,
      answer: 0,
      retry: 'Follow the fold from the harbour oven. The palm for the Oasis comes last.',
      found: both(
        'بَيْنَ الْجَبَلِ وَالْمُخَيَّمِ سُؤَالٌ مَا زِلْنَا نَنْتَظِرُ جَوَابَهُ.',
        'Between Mountain and Camp a question is still waiting for an answer.'
      ),
    },
  ],
  'INQ-07': [
    {
      title: 'The back of the disc',
      clue: both(
        'خُطُوطٌ مَائِلَةٌ تَقْطَعُ الْمَجْرَى مِنْ حَافَةٍ إِلَى أُخْرَى.',
        'Slanting lines cross the groove from one edge to the other.'
      ),
      action: 'Press something into fresh clay. Which mark looks like Salma’s?',
      moves: ['A reed mat', 'A thumb', 'Twisted wool'],
      captions: [
        'Four long grooves run side by side.',
        'A round hollow with curved lines.',
        'Short diagonal lines cross a deep groove.',
      ],
      start: 1,
      answer: 2,
      retry: 'The lines cross one long groove. Look at the direction of the twist in the cord.',
      found: both(
        'تَرَكَ الْخَيْطُ أَثَرَ فَتْلِهِ فِي الطِّينِ.',
        'The cord has left its twist in the clay.'
      ),
    },
    {
      title: 'In front of the upright',
      clue: both(
        'تَرَكْنَا مِنَ الْخَيْطِ قَدْرَ إِصْبَعٍ أَمَامَ عَمُودِ الْمِيزَانِ.',
        'We left a finger’s length of cord in front of the upright of the scale.'
      ),
      action: 'Slide one of the loose stones towards you. Find the end the sweeper left.',
      moves: ['One mark', 'Two marks', 'Three marks'],
      captions: [
        'A few lengths of straw under the left stone.',
        'A bit of blue and white wool below the middle stone.',
        'A brass ring beside the right foot of the scale.',
      ],
      start: 2,
      answer: 1,
      retry: 'The upright is the single post with two bands. Which stone is at its foot?',
      found: both(
        'هٰذَا طَرَفُ الْخَيْطِ الْأَزْرَقِ وَالْأَبْيَضِ.',
        'Here is the blue and white end.'
      ),
    },
    {
      title: 'The second weighing',
      clue: both(
        'ارْتَفَعَتْ ذَاتُ النُّقْطَةِ وَهَبَطَتِ الْمَرْبُوطَةُ.',
        'The dotted one went up and the one with the band went down.'
      ),
      action: 'Set the beam as Iman saw it after the sweeper went out.',
      moves: ['Level', 'Right down', 'Left down'],
      captions: [
        'The dotted weight on the left and the banded one on the right sit level.',
        'The dotted weight is higher than the one in the blue band.',
        'The dotted weight hangs below the banded one.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Look for the band around the neck. The loose blue cloth in the other pan balances the cloth in that band.',
      found: both(
        'فِي الْمَرَّةِ الثَّانِيَةِ كَانَتْ إِحْدَى الصَّنْجَتَيْنِ مِنَ الدُّرْجِ.',
        'The second time, one weight came from the drawer.'
      ),
    },
    {
      title: 'A place in the lid',
      clue: both(
        'مَرَّ كُلُّ مِسْمَارٍ فِي ثَقْبٍ، وَبَقِيَتِ السُّنْبُلَةُ إِلَى الْيَسَارِ.',
        'Each tack went through a hole. The ear of wheat stayed on the left.'
      ),
      action: 'Slide the paper under the two tacks.',
      moves: ['Centre', 'To the right', 'To the left'],
      captions: [
        'Both holes disappear under the tacks.',
        'A dark hole shows to the right of each tack.',
        'A dark hole shows to the left of each tack.',
      ],
      start: 1,
      answer: 0,
      retry: 'Neither of the dark holes should show beside a tack.',
      found: both(
        'تَطَابَقَ الْمَوْضِعَانِ وَلَا نَعْرِفُ مَنْ ثَبَّتَ الْوَرَقَةَ.',
        'Both positions fit. We still do not know who fixed it there.'
      ),
    },
    {
      title: 'The fourth leaf',
      clue: both(
        'سَاقٌ وَاحِدَةٌ وَحَبَّتَانِ مُتَقَابِلَتَانِ عِنْدَ الطَّرَفِ.',
        'One stalk and two grains opposite each other at the tip.'
      ),
      action: 'Bring the half from the cord to Salma’s half. Let the tooth find its hollow.',
      moves: ['A little high', 'A little low', 'Edge to edge'],
      captions: [
        'The piece from the cord stands above the piece on the left.',
        'The tip of the ear on the right is one grain too low.',
        'A continuous stalk runs down the middle of the disc.',
      ],
      start: 0,
      answer: 2,
      retry: 'Line up the very top of the two halves and follow the broken edge all the way down.',
      found: both(
        'صَارَتِ الْوَرَقَةُ الرَّابِعَةُ حَبَّةَ قَمْحٍ.',
        'The fourth leaf has turned into a grain of wheat.'
      ),
    },
    {
      title: 'The keeper’s cord',
      clue: both(
        'تُحْفَظُ ذَوَاتُ النُّقَطِ جَمِيعًا وَتَعُودُ الْمَرْبُوطَةُ إِلَى الدُّرْجِ.',
        'All the ones with dots go into safekeeping. The banded one goes back in the drawer.'
      ),
      action: 'Loop the cord round the pieces the keeper must set aside.',
      moves: ['Upper row', 'Lower row', 'Both rows'],
      captions: [
        'Two marked weights above the others are tied together.',
        'The cord encloses the two lower weights.',
        'The cord encloses all four dotted weights. The banded one sits apart.',
      ],
      start: 1,
      answer: 2,
      retry: 'The girl filled all four rows on her page. Each stands for one weight.',
      found: both(
        'خَرَجَتِ الْأَرْبَعُ مِنَ الْبَيْعِ وَبَقِيَتْ وَاحِدَةٌ لِلْوَزْنِ.',
        'Four are out of use. One can go back to work.'
      ),
    },
  ],
  'INQ-06': [
    {
      title: 'How many winters?',
      clue: both(
        'بَيْنَ أَوَّلِ شِتَاءٍ وَآخِرِ شِتَاءٍ أَرْبَعُونَ سَنَةً. نَحْتَاجُ إِلَى بِطَاقَةٍ لِكُلِّ شِتَاءٍ.',
        'Forty years separate the first winter from the last. We need one card for every winter.'
      ),
      action: 'Dima has four bundles of ten. How many loose cards go beside them?',
      moves: ['None', 'One more', 'Two more'],
      captions: [
        'Forty cards. The tray on the right is empty.',
        'Forty cards in bundles and one red card on its own.',
        'Forty cards in bundles and two loose cards.',
      ],
      start: 2,
      answer: 1,
      retry:
        'Try a shorter span. If one year separates last winter from this one you still need two cards.',
      found: both(
        'إِحْدَى وَأَرْبَعُونَ بِطَاقَةً وَبَيْنَ الْأُولَى وَالْأَخِيرَةِ أَرْبَعُونَ سَنَةً.',
        'Forty-one cards with forty years between the first and the last.'
      ),
    },
    {
      title: 'The tail Basil remembers',
      clue: both(
        'طَرَفَا الذَّنَبِ لَا يَلْتَقِيَانِ فِي الْبِطَاقَةِ الَّتِي أَرَتْنِي مَيْمُونَةُ.',
        'On the card Maymuna showed me the two tips of the tail do not meet.'
      ),
      action: 'Find the blue impression that matches the red one on the left.',
      moves: ['First card', 'Second card', 'Third card'],
      captions: [
        'An open tail with no line between the two tips.',
        'A closed tail. A small fin rises from the back.',
        'A closed triangular tail with a plain back.',
      ],
      start: 2,
      answer: 0,
      retry: 'Ignore the colour. Look at the far right of each mark.',
      found: both(
        'ذَنَبٌ مَفْتُوحٌ فِي الْحَمْرَاءِ وَمِثْلُهُ فِي الزَّرْقَاءِ.',
        'Both the red and blue marks have open tails.'
      ),
    },
    {
      title: 'Before sunrise',
      clue: both(
        'أَنْتَظِرُكَ عِنْدَ الدَّرَجَاتِ الثَّلَاثِ تَحْتَ الْمِصْبَاحَيْنِ.',
        'I’ll wait by the three steps under the pair of lamps.'
      ),
      action: 'Bring the ferry to Suhayl. Read the lights as well as the steps.',
      moves: ['Left landing', 'Middle landing', 'Right landing'],
      captions: [
        'Two steps and two lamps.',
        'Three steps and one lamp.',
        'Three steps and two lamps.',
      ],
      start: 0,
      answer: 2,
      retry:
        'One landing has the right lights and another the right steps. You need both together.',
      found: both(
        'هُنَا يَنْزِلُ سُهَيْلٌ بِالْكُتُبِ عِنْدَ الْفُرْنِ.',
        'Here Suhayl takes the books ashore by the oven.'
      ),
    },
    {
      title: 'Two inks',
      clue: both(
        'أَرَى الْخَطَّ الْأَحْمَرَ يَنْقَطِعُ مَرَّتَيْنِ حَيْثُ يَمُرُّ بِالسَّمَكَةِ.',
        'I see the red stroke break off twice as it passes through the fish.'
      ),
      action: 'Lay the two marks over one another the way Dima saw them under the lens.',
      moves: ['Blue on top', 'Red on top', 'Apart'],
      captions: [
        'The blue outline runs unbroken through the red stroke.',
        'The red stroke runs unbroken through the blue outline.',
        'The two red strokes stop well short of the fish.',
      ],
      start: 1,
      answer: 0,
      retry: 'At each crossing can you follow the blue line without lifting a finger?',
      found: both(
        'هٰذَا مَا نَرَاهُ. فَأَمَّا تَارِيخُ الطَّبْعِ فَلَا نَعْرِفُهُ بَعْدُ.',
        'That is what we can see. We still don’t know the date it was stamped.'
      ),
    },
    {
      title: 'Under the impression',
      clue: both(
        'يَقَعُ آخِرُ الذَّنَبِ فَوْقَ الْحُفْرَةِ الْيُمْنَى. ضَعُوا الْوَرَقَةَ الْمَطْوِيَّةَ تَحْتَهُ.',
        'The end of the tail lies over the right hollow. Put the folded paper underneath it.'
      ),
      action: 'Slide Basil’s paper along the underside of the stamp to print a closed tail.',
      moves: ['Left hollow', 'Middle hollow', 'Right hollow'],
      captions: [
        'The paper sits under the left end. An open tail on the slip.',
        'The middle hollow is filled. The tail is still open.',
        'The paper supports the end of the tail. A line now joins its two tips.',
      ],
      start: 0,
      answer: 2,
      retry:
        'The little blue block at the right edge of the stamp leaves the last line on the card.',
      found: both(
        'خَاتَمٌ وَاحِدٌ يُعْطِينَا صُورَتَيْنِ مُخْتَلِفَتَيْنِ.',
        'A single stamp gives us two different impressions.'
      ),
    },
    {
      title: 'The outward round',
      clue: both(
        'نَبْدَأُ بِالْفُرْنِ ثُمَّ نَمُرُّ بِدَارِ الصَّبَّاغِ ثُمَّ نَنْتَهِي إِلَى الْقَوَارِبِ.',
        'Start at the oven, pass the dyer’s house and finish at the boats.'
      ),
      action: 'Follow the arrows from right to left. Which of these is Suhayl’s outward route?',
      moves: ['First route', 'Second route', 'Third route'],
      captions: [
        'From the boats to the oven, then to the dye pot.',
        'From the oven to the dye pot, then to the boats.',
        'From the dye pot to the oven, then to the boats.',
      ],
      start: 2,
      answer: 1,
      retry: 'Find the bread first. The dye pot should come between bread and a white sail.',
      found: both(
        'لِلسَّلَّةِ رِحْلَةٌ أُخْرَى تَعُودُ فِيهَا إِلَى الْفُرْنِ.',
        'The basket has a second journey back to the oven.'
      ),
    },
  ],
  'INQ-05': [
    {
      title: 'Salim’s line',
      clue: both(
        'أُرِيدُ أَوَّلَ حَرْفٍ مِنِ اسْمِ مُعَلِّمَتِي تَسْنِيمَ وَحْدَهُ.',
        'I want the first letter of my teacher Tasnim’s name, on its own.'
      ),
      action: 'Move the glass. Leave his chalk line in place.',
      moves: ['Three above', 'One below', 'Two above'],
      captions: [
        'Three dots sit above the line. None are left in the tray.',
        'One dot sits under the line and two are in the tray.',
        'Two dots sit above the line. One remains in the tray.',
      ],
      start: 1,
      answer: 2,
      retry: 'Wafa has given both brothers a seat. Their sister is still on the shore.',
      found: both(
        'نُقْطَتَانِ فَوْقَ الْخَطِّ. هٰذِهِ تَاءٌ.',
        'Two dots above the line. That is a tā.'
      ),
    },
    {
      title: 'In the cupboard',
      clue: both(
        'فِي أَعْلَى الصَّحْنِ ثُلْمَةٌ عَنِ الْيَمِينِ وَفِي أَسْفَلِهِ مِشْبَكَانِ.',
        'The dish has a notch at the top right and two staples near the bottom.'
      ),
      action: 'Which dish could Ghaliya pick out with her eyes closed?',
      moves: ['Bottom right', 'Top left', 'Top right'],
      captions: [
        'The notch is on the lower right and there is one repair on the lower left.',
        'Two staples at the bottom. A piece is missing from the upper left.',
        'A piece is missing from the upper right. There are two staples below.',
      ],
      start: 0,
      answer: 2,
      retry: 'Both repairs and the chip must match the drawing on the left.',
      found: both(
        'أَجِدُ الثُّلْمَةَ بِإِبْهَامِي قَبْلَ أَنْ أَرَى الصَّحْنَ.',
        'My thumb finds the notch before I see the dish.'
      ),
    },
    {
      title: 'The little hill',
      clue: both(
        'يَنْبَغِي أَنْ تَبْقَى النُّقْطَةُ حَيْثُ أَضَعُهَا حَتَّى أُحَرِّكَهَا بِيَدِي.',
        'I want my dot to stay where I put it until I move it by hand.'
      ),
      action: 'Use the same sloping board for all three. Choose the piece that stayed at the top.',
      moves: ['Glass button', 'Date stone', 'Bead'],
      captions: [
        'The flat back rests against the wood at the high end on the left.',
        'The tip of the date stone catches in a scratch midway down.',
        'A trail in the dust leads to the round bead at the low end.',
      ],
      start: 2,
      answer: 0,
      retry: 'Look at the underside. What touches the wood along its whole length?',
      found: both(
        'لِلْقِطْعَةِ الزَّرْقَاءِ ظَهْرٌ مُسَطَّحٌ يُثَبِّتُهَا عَلَى الْخَشَبِ.',
        'The blue piece has a flat back to hold it steady on the wood.'
      ),
    },
    {
      title: 'An order from Naila',
      clue: both(
        'سِتُّ قِطَعٍ عَلَى قَدْرِ هٰذِهِ الدَّوَائِرِ مِنْ غَيْرِ ثُقُوبٍ.',
        'Six pieces the size of these circles. No holes.'
      ),
      action: 'Which order belongs to the school?',
      moves: ['First box', 'Second box', 'Third box'],
      captions: [
        'Five smooth pieces and one empty hollow.',
        'Six smooth pieces. The glass is solid all the way across.',
        'Six blue pieces pierced for thread.',
      ],
      start: 2,
      answer: 1,
      retry: 'Naila had no intention of sewing these on a shirt.',
      found: both(
        'كُلُّ دَائِرَةٍ فِي الرِّسَالَةِ تَقَابِلُهَا قِطْعَةٌ فِي الصُّنْدُوقِ.',
        'Each circle in the letter has a piece to match it in the box.'
      ),
    },
    {
      title: 'A cupboard without a door',
      clue: both(
        'أُرِيدُ أَنْ أَرَى الْحُفَرَ السِّتَّ مِنْ غَيْرِ أَنْ أُحَرِّكَ الْحَجَرَ.',
        'I want to see all six hollows without moving the stone.'
      ),
      action: 'Slide the little board underneath the stone. Leave every hollow within reach.',
      moves: ['Right leg', 'Between', 'Left leg'],
      captions: [
        'The right leg hides the middle pair.',
        'The board clears both legs. Two rows of three show.',
        'Two hollows are behind the left leg.',
      ],
      start: 0,
      answer: 1,
      retry: 'The board is narrow enough to slide into the gap between the supports.',
      found: both(
        'يَتَّسِعُ مَا بَيْنَ الرِّجْلَيْنِ لِلَّوْحِ كُلِّهِ.',
        'The gap between the supports takes the whole board.'
      ),
    },
    {
      title: 'A name we don’t know',
      clue: both(
        'نَبْدَأُ مِنَ الْيَمِينِ بِحَلْقَةٍ فَارِغَةٍ ثُمَّ نُعَلِّقُ الْأَشْرِطَةَ الثَّلَاثَةَ.',
        'Start on the right with an empty ring and hang the three ribbons after it.'
      ),
      action: 'Which display leaves room for an earlier name?',
      moves: ['Four ribbons', 'Leave the right', 'Leave the left'],
      captions: [
        'A ribbon on each of the four rings.',
        'Three occupied rings. The one on the far right is empty.',
        'Three occupied rings. The empty ring is on the far left.',
      ],
      start: 2,
      answer: 1,
      retry: 'Where would you begin to read a line of Arabic?',
      found: both(
        'يَبْقَى مَكَانٌ لِاسْمٍ آخَرَ إِنْ عَرَفْنَاهُ يَوْمًا.',
        'There is room for another name if we ever find it.'
      ),
    },
  ],
  'INQ-04': [
    {
      title: 'Two sides to one leaf',
      clue: both(
        'الْأُولَى عَلَى وَجْهِ الْوَرَقَةِ. قَلَبَتْهَا لِينٌ إِلَى الْيَمِينِ.',
        'Page one is on the front. Leen has turned the leaf to the right.'
      ),
      action: 'What number faces the three on the left?',
      moves: ['One', 'Two', 'Four'],
      captions: [
        'Three on the left. One on the right, still showing the front.',
        'Three on the left faces two on the back of Leen’s leaf.',
        'Three on the left faces four on the right.',
      ],
      start: 2,
      answer: 1,
      retry: 'Turn the first leaf over. What is on the back of page one?',
      found: both(
        'وَرَقَةٌ وَاحِدَةٌ تَحْمِلُ الصَّفْحَتَيْنِ الْأُولَى وَالثَّانِيَةَ.',
        'The missing first leaf carries pages one and two.'
      ),
    },
    {
      title: 'A circle at tea time',
      clue: both(
        'بَقِيَ عِنْدَ بَاسِمٍ نِصْفُ الْحَلْقَةِ وَعِنْدَ رِيمَا نِصْفُهَا الْآخَرُ.',
        'Basim has one half of the ring. Rima has the other.'
      ),
      action: 'Move the mark on Rima’s bill until both ends meet the lower half.',
      moves: ['Middle', 'Left', 'Right'],
      captions: [
        'The two halves join in a single circle with a fine line on one side.',
        'The upper half sits left of the lower half. Only the two ends in the middle come close.',
        'The upper half sits right of the lower half. There is a gap on either side.',
      ],
      start: 1,
      answer: 0,
      retry:
        'Match the ends by the flowers. The short diagonal line came from the crack in the cup.',
      found: both(
        'يَجْتَمِعُ النِّصْفَانِ تَحْتَ قَاعِ الْفِنْجَانِ.',
        'The two halves meet under the base of the cup.'
      ),
    },
    {
      title: 'A knock from the inn',
      clue: both(
        'دَقَّةٌ وَاحِدَةٌ ثُمَّ سُكُوتٌ قَلِيلٌ ثُمَّ دَقَّتَانِ مُتَقَارِبَتَانِ.',
        'One knock, a little silence and two knocks close together.'
      ),
      action: 'Read from left to right along the strip of wood. Leave a space for the silence.',
      moves: ['Two then one', 'Even spaces', 'One then two'],
      captions: [
        'Two circles sit close together on the left. The last stands well apart.',
        'All three circles are evenly spaced along the wood.',
        'A long gap follows the first circle. The last two are close.',
      ],
      start: 0,
      answer: 2,
      retry: 'One knock was enough to bring the girls to the stairs before the other two came.',
      found: both(
        'هٰكَذَا عَرَفَتْ رُبَى مَنْ يَقِفُ وَرَاءَ الْبَابِ.',
        'This is how Ruba knew who was at the door.'
      ),
    },
    {
      title: 'The binder’s paper',
      clue: both(
        'أُرِيدُ قِطْعَةً تَبْلُغُ الْحَافَّتَيْنِ وَيَقَعُ ثَقْبَاهَا عَلَى الزِّرَّيْنِ.',
        'I want a pattern that comes to the edges with its holes over the buttons.'
      ),
      action: 'Choose a pattern for the blue pocket. The two raised lines mark its width.',
      moves: ['Narrow', 'Wide', 'Middle size'],
      captions: [
        'There is space along each edge. The holes are closer than the buttons on the left.',
        'The paper sticks out past both lines. Its holes lie too far apart.',
        'Both edges and the two holes match the measurements on the left.',
      ],
      start: 1,
      answer: 2,
      retry: 'Use both edges. A pattern of the right height can still be too narrow or too wide.',
      found: both(
        'وَافَقَتِ الْقِطْعَةُ جَيْبَ الْكِتَابِ وَقَدْ تَصْلُحُ لِجَيْبٍ آخَرَ.',
        'The pattern fits this book. It might also fit another.'
      ),
    },
    {
      title: 'From above',
      clue: both(
        'إِذَا رَأَيْتَ طَائِرَتَكَ مِنْ فَوْقُ فَانْزِلْ إِلَيَّ.',
        'When you see your kite from above, come down to me.'
      ),
      action: 'Move Leen’s frame to the red parasol the boy might recognise.',
      moves: ['By the gate', 'In the middle', 'By the fruit'],
      captions: [
        'A plain red parasol is near the two columns of the gate.',
        'The red cloth inside the frame has a blue patch like a little paper kite.',
        'A red parasol with eight straight ribs stands beside the oranges. No patch.',
      ],
      start: 2,
      answer: 1,
      retry:
        'His mother mended the red cloth with a little piece of sky that rain could never spoil.',
      found: both(
        'تَصْلُحُ الْهَاءُ لِلْمِظَلَّةِ وَتَصْلُحُ لِلرُّقْعَةِ الَّتِي عَلَيْهَا.',
        'The hā could refer to the parasol or to the patch on it.'
      ),
    },
    {
      title: 'On the way out',
      clue: both(
        'لِهِنْدٍ جَيْبُ الْكِتَابِ وَلِلْقُرَّاءِ دُرْجُ بَاسِمٍ.',
        'The book pocket is for Hind. Basim’s drawer is for the readers.'
      ),
      action: 'Tuck the picture and the two written beginnings away for the night.',
      moves: ['Picture inside', 'Pages inside', 'All inside'],
      captions: [
        'The picture is in the blue pocket. The two written slips are in the wooden drawer.',
        'The written slips are tucked into the book. The picture sits in the drawer.',
        'All three are together in the book and the drawer is empty.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Keep the author’s own work with the story she wrote. The other beginnings can be borrowed separately.',
      found: both(
        'لِكُلِّ بِدَايَةٍ اسْمُ صَاحِبِهَا وَمَكَانٌ فِي الدُّكَّانِ.',
        'Every beginning has a name and a place in the shop.'
      ),
    },
  ],
  'INQ-03': [
    {
      title: 'Little tails in the morning',
      clue: both(
        'أَمَامَنَا الشَّمَالُ وَعَنْ يَمِينِنَا الشَّمْسُ الطَّالِعَةُ. أَيْنَ تَلْتَقِي الْخُطُوطُ؟',
        'North is in front of us, the rising sun on our right. Where do the cuts meet?'
      ),
      action: 'Turn the red arrow to match all three stones.',
      moves: ['North', 'West', 'East'],
      captions: [
        'The arrow points up the road. The three stone points face right.',
        'The red arrow points away from the rising sun. All three cuts point towards it.',
        'The arrow and all three points face the sun on the right.',
      ],
      start: 0,
      answer: 2,
      retry: 'Follow each straight cut to the tip where it meets two shorter ones.',
      found: both(
        'تَتَّجِهُ الْعَلَامَاتُ الثَّلَاثُ شَرْقًا نَحْوَ الرَّمْلِ.',
        'All three marks point east into the sand.'
      ),
    },
    {
      title: 'A delivery before breakfast',
      clue: both(
        'عَصًا عَلَى كَتِفِي وَجَرَّةٌ عِنْدَ كُلِّ طَرَفٍ.',
        'A pole on my shoulder and a jar at either end.'
      ),
      action: 'Move the jars to the tracks of the person who carried them.',
      moves: ['Cart ruts', 'Sandals', 'Hooves'],
      captions: [
        'Two unbroken lines run side by side between the jars.',
        'Small heels and broad toes alternate, a little left and a little right.',
        'The jars sit at either end of two rows of curved hoofprints.',
      ],
      start: 2,
      answer: 1,
      retry: 'Safiya went on foot from the well to the tent. Put the jars beside the footprints.',
      found: both(
        'مَشَتْ صَفِيَّةُ وَحْدَهَا وَتَرَكَتْ خَطًّا وَاحِدًا مِنَ الْآثَارِ.',
        'Safiya walked alone and left a single trail.'
      ),
    },
    {
      title: 'The load on the cart',
      clue: both(
        'عَلَّقَ رَشِيدٌ الْمِصْبَاحَ عِنْدَ الْبَابِ وَنَحْنُ نَشُدُّ اللَّفَّاتِ.',
        'Rashid hung the lamp by the door while we tied the rolls down.'
      ),
      action: 'Which picture shows the trip Suhayb remembers?',
      moves: ['Morning', 'Midday', 'Sunset'],
      captions: [
        'Sun low on the right. A path of matting reaches a water jar.',
        'Sun overhead. An empty cart waits beside a jar near the tent.',
        'Sun low on the left. The lamp shines at the tent. Three rolls sit on the cart.',
      ],
      start: 1,
      answer: 2,
      retry: 'At noon the bell rang outside Suhayb’s house. He had yet to pick up the rolls.',
      found: both(
        'تَذْكُرُ صَفِيَّةُ أَوَّلَ النَّهَارِ وَيَذْكُرُ صُهَيْبٌ آخِرَهُ.',
        'Safiya remembers the start of that day. Suhayb remembers its end.'
      ),
    },
    {
      title: 'Two green stitches',
      clue: both(
        'طُولُ الْحَصِيرِ سِتُّ أَذْرُعٍ. بَيْنَ الْعَلَامَتَيْنِ سِتَّ عَشْرَةَ ذِرَاعًا.',
        'Each mat is six cubits long. The two marks are sixteen cubits apart.'
      ),
      action: 'Lay the three lengths over one another to fit between the pegs.',
      moves: ['Edge to edge', 'Overlap by one', 'Overlap by two'],
      captions: [
        'The pieces touch at the ends. The gold line ends two marks beyond the right peg.',
        'One cubit shared at each join. The gold line reaches exactly from peg to peg.',
        'Two cubits shared at each join. The line stops two marks short.',
      ],
      start: 0,
      answer: 1,
      retry: 'There are two joins. Share the extra length equally between them.',
      found: both(
        'نَعُدُّ الْمَسَافَةَ الْمُشْتَرَكَةَ مَرَّةً وَاحِدَةً عِنْدَ كُلِّ طَرَفٍ.',
        'Count the shared length just once at each join.'
      ),
    },
    {
      title: 'Across the sand',
      clue: both(
        'عَبَرْتُ مِنْ حَجَرٍ إِلَى حَجَرٍ وَشَعَرْتُ بِارْتِفَاعَيْنِ تَحْتَ قَدَمَيَّ.',
        'I crossed from stone to stone and felt two rises under my feet.'
      ),
      action: 'Find the crossing that fits the two sockets and Safiya’s account.',
      moves: ['Three mats', 'Short runner', 'Cart road'],
      captions: [
        'A woven strip runs from one mark to the other. It rises where each pair of mats meets.',
        'The little runner ends halfway across the sand.',
        'Two wheel tracks pass on either side of the stones. Neither touches a socket.',
      ],
      start: 1,
      answer: 0,
      retry: 'Find a strip narrow enough for one walker and long enough to reach the second post.',
      found: both(
        'بَلَغَتِ الْحُصُرُ الطَّرَفَ الْآخَرَ وَهِيَ أَضْيَقُ مِنَ الْعَرَبَةِ.',
        'The mats reached the other side. They were narrower than the cart.'
      ),
    },
    {
      title: 'The Library copy',
      clue: both(
        'يَمْضِي الْمُسَافِرُ الْيَوْمَ شَمَالًا. أَيْنَ كَانَ الْمَمَرُّ الْقَدِيمُ؟',
        'A traveller today goes north. Where was the old crossing?'
      ),
      action: 'Keep the present road clear and add a note about the old path.',
      moves: ['Old path', 'Second road', 'Water stop'],
      captions: [
        'A wide north road, a broken line to the east, a small ring and three pieces of matting.',
        'Two wide roads with arrows. One runs north. The other turns east.',
        'A north road and a water jar at a pool to the east.',
      ],
      start: 2,
      answer: 0,
      retry: 'A traveller may read a wide line as an open road and a jar as a promise of water.',
      found: both(
        'هٰذَا خَبَرُ طَرِيقٍ مَضَتْ، وَالطَّرِيقُ الْمَفْتُوحَةُ أَمَامَكَ.',
        'This is the story of a road that has gone. The open road lies ahead.'
      ),
    },
  ],
  'INQ-02': [
    {
      title: 'A shadow for every strip',
      clue: both(
        'رَسَمْتُ فِي دَفْتَرِي ظِلًّا عَنْ يَمِينِ كُلِّ شَرِيطٍ.',
        'I drew a shadow on the right of each strip.'
      ),
      action: 'Where did the lamp stand when you made the drawing?',
      moves: ['Left', 'Above', 'Right'],
      captions: [
        'A thin line of light runs along the left edge. Dark bands fall to the right.',
        'With the lamp overhead there is no clear shadow to either side.',
        'The dark bands fall to the left. The right sides catch the light.',
      ],
      start: 1,
      answer: 0,
      retry: 'Find the drawing where the left edge of the clay catches the light.',
      found: both(
        'يَتَغَيَّرُ مَوْضِعُ الظِّلِّ وَيَبْقَى الشَّرِيطُ فِي مَكَانِهِ.',
        'Move the light and the shadow changes sides. The strip stays still.'
      ),
    },
    {
      title: 'A corner of red cloth',
      clue: both(
        'فِي يَدِي تَمْرَتَانِ صَحِيحَتَانِ. أَيْنَ أَتْرُكُ طَرَفَ الْقُمَاشِ؟',
        'I have two whole dates in my hand. Where do I leave the corner of the cloth?'
      ),
      action: 'Move the red corner to the right group for the fruit.',
      moves: ['By the handle', 'Middle', 'By the chip'],
      captions: [
        'The corner points to one strip beside the left handle.',
        'The red tip rests below two narrow strips side by side.',
        'There are three strips immediately above the red tip.',
      ],
      start: 2,
      answer: 1,
      retry: 'Maryam’s sister held up two dates. Put one under each strip.',
      found: both(
        'دَلَّ الشَّرِيطَانِ عَلَى التَّمْرِ الَّذِي يُبَاعُ بِنَوَاهُ.',
        'The two strips meant dates sold with their stones still in.'
      ),
    },
    {
      title: 'Across the clay',
      clue: both(
        'اِجْعَلْ عَيْنَكَ فِي مُسْتَوَى الْمَائِدَةِ. أَيُّ الْقِطَعِ تُشْبِهُ الْحَافَّةَ؟',
        'Look from the height of the table. Which sample looks like the rim?'
      ),
      action: 'On the left is the edge of the old jar. Try each way of making the strips.',
      moves: ['Cord', 'Wood', 'Rolled clay'],
      captions: [
        'On the left are three raised strips. Twisted cord leaves fine cuts in the clay on the right.',
        'Three strips stand up on the left. The wooden teeth make three square hollows on the right.',
        'On the left three strips stand up. On the right the added clay rises to the same height.',
      ],
      start: 1,
      answer: 2,
      retry: 'Look at which way the clay goes. Pressing down makes a hollow.',
      found: both(
        'اِتَّفَقَ الْعَدَدُ فِي الْقِطَعِ الثَّلَاثِ وَاخْتَلَفَ شَكْلُ الْأَثَرِ.',
        'The counts all match. The shapes tell the samples apart.'
      ),
    },
    {
      title: 'Ibrahim’s delivery',
      clue: both(
        'دَعِ الثَّالِثَةَ إِلَى جَانِبِ لَوْحِ الْكِتَابَةِ. وَلَا تَعُدْ بِهَا إِلَى السُّوقِ.',
        'Leave the third beside the writing slate. Don’t take it back to market.'
      ),
      action: 'Where does the jar with the blue stripe belong in the order?',
      moves: ['On the cart', 'By the slate', 'With the pair'],
      captions: [
        'The blue jar is on the cart ready to go back.',
        'The blue jar stands on the shelf next to a child’s slate.',
        'The blue jar stands between the two sealed jars for sale.',
      ],
      start: 0,
      answer: 1,
      retry: 'The sealed pair must be paid for. Find the place set aside for the children.',
      found: both(
        'تَصِفُ الْوَرَقَةُ جَرَّةً لِلتَّعْلِيمِ وَلَا تَذْكُرُ لَوْنَ خَطِّهَا.',
        'The order describes a teaching jar. It leaves out the colour of the stripe.'
      ),
    },
    {
      title: 'The early cart',
      clue: both(
        'لِلنَّوَى ثَلَاثَةُ أَشْرِطَةٍ وَلِلدِّبْسِ وَاحِدٌ وَلِلتَّمْرِ شَرِيطَانِ.',
        'Three strips for stones, one for syrup and two for dates.'
      ),
      action: 'The bowls stay still. Turn the jars round until each stands above its bowl.',
      moves: ['First order', 'Second order', 'Third order'],
      captions: [
        'Two above the broken stones. Three above the syrup. One above the whole dates.',
        'Three above the broken stones. One above the syrup. Two above the dates.',
        'One above the broken stones. Two above the syrup. Three above the whole dates.',
      ],
      start: 2,
      answer: 1,
      retry: 'Start with the syrup. Look for one strip above the spoon.',
      found: both(
        'اِسْتَطَاعَ الْغُلَامُ أَنْ يَقْرَأَهَا وَأَنْ يُعَلِّمَهَا لِغَيْرِهِ.',
        'The pupil read them and then taught somebody else.'
      ),
    },
    {
      title: 'Make room for two hands',
      clue: both(
        'دَعِ الْعُرْوَتَيْنِ لِلْيَدَيْنِ وَالْحَافَّةَ لِلْأَصَابِعِ.',
        'Leave both handles free for hands and the rim clear for fingers.'
      ),
      action: 'Where can Salim’s brother read the note and feel the strips at the same time?',
      moves: ['On the rim', 'On cords', 'On the mat'],
      captions: [
        'The card lies across the strips between the handles.',
        'The strips show but the two cords cross the handles.',
        'The card is on the mat to the right of the jar. Both handles and all three groups are free.',
      ],
      start: 0,
      answer: 2,
      retry: 'There must be room to grasp either handle without catching a finger on a cord.',
      found: both(
        'يَقْرَأُ أَخُو سَلِيمٍ مَا كَتَبْنَا وَيُجَرِّبُ بِيَدِهِ مَا نَصِفُهُ.',
        'Salim’s brother can read our words and try what we describe for himself.'
      ),
    },
  ],
  'HRG-48': [
    {
      title: 'Two squares',
      clue: both(
        'اِبْدَأْ مِنَ الْيَمِينِ. لِخَاتَمِ نَوْفَلٍ أَرْبَعُ زَوَايَا.',
        'Start at the right. Nawfal’s stamp has four corners.'
      ),
      action: 'Which mark differs from the other two?',
      moves: ['First', 'Second', 'Third'],
      captions: [
        'On the right the mark is square.',
        'In the middle the mark has four corners.',
        'At the left is a round blot with two little specks beside it.',
      ],
      start: 1,
      answer: 2,
      retry: 'Move the lens to find a mark without square corners.',
      found: both(
        'وَلَوْ كَانَتْ مُرَبَّعَةً لَمْ تَكُنْ إِشَارَةً مِنْ أُمِّ مَرْوَانَ.',
        'Even a square would be no substitute for a nod from Umm Marwan.'
      ),
    },
    {
      title: 'A fourth place',
      clue: both(
        'قَرِّبُوا الْمَقْعَدَ مِنَ الْقَاعَةِ وَانْقُلُوا الظِّلَّ مَعَهُ وَدَعُوا مَمَرَّ السِّلَالِ خَالِيًا.',
        'Bring the bench nearer the hall. Move the shade with it. Keep the basket path clear.'
      ),
      action: 'Where can the girls follow their letters and hear the caller?',
      moves: ['Fountain', 'Hall door', 'Garden wall'],
      captions: [
        'The shade is by the noisy fountain, a long way from the door.',
        'The shade is over the hall steps. The bench blocks the red path.',
        'The bench is halfway along by the brass rings. Its awning leaves the way clear.',
      ],
      start: 0,
      answer: 2,
      retry: 'Find the two brass rings where the bookseller tied his tent.',
      found: both(
        'وَصَلَتِ الْأَسْمَاءُ الْخَمْسَةُ وَبَقِيَ فِي الظِّلِّ مَكَانٌ.',
        'All five names carried. There is another place in the shade.'
      ),
    },
  ],
  'HRG-47': [
    {
      title: 'Ten black pebbles',
      clue: both(
        'وَضَعَ أَيُّوبُ حَصَاةً عِنْدَ كُلِّ غَرْسَةٍ سَقَاهَا وَبَقِيَ فِي كُمِّهِ سَبْعٌ.',
        'Ayub put a pebble by each tree he watered. Seven were left in his sleeve.'
      ),
      action: 'How many pots should have a stone?',
      moves: ['Seven', 'Two', 'Three'],
      captions: [
        'Seven pots have a stone. Three pebbles are left on the cloth.',
        'Two pots have a stone. Eight are left on the cloth.',
        'Three pots have a stone. Seven are left on the cloth.',
      ],
      start: 0,
      answer: 2,
      retry: 'Look at the lower row for the stones still in his sleeve.',
      found: both(
        'عَرَفْنَا أَيْنَ تَوَقَّفَ وَلَمْ نَعْرِفْ بَعْدُ لِمَاذَا.',
        'We know where he stopped. We still don’t know why.'
      ),
    },
    {
      title: 'The white thread',
      clue: both(
        'عِنْدَ الْخَيْطِ يَتَوَقَّفُ قَاعُ الْقَدَحِ وَالْمَاءُ الْآنَ تَحْتَهُ.',
        'The bottom of the cup stops at the thread. The water is below it now.'
      ),
      action: 'What could reach the water from the same place?',
      moves: ['Cup by hand', 'Long ladle', 'Short ladle'],
      captions: [
        'The bottom of the cup reaches the white thread but stays clear of the blue water.',
        'The long handle takes the bowl of the ladle well under the water.',
        'The bowl of the short ladle only touches the thread.',
      ],
      start: 0,
      answer: 1,
      retry:
        'The thread stays where it is. Find a bowl that goes below both the white and the blue lines.',
      found: both(
        'لَمْ يَسْأَلْهُ أَحَدٌ عَنِ الْقَدَحِ الْعَاشِرِ.',
        'Nobody asked him about the tenth cup.'
      ),
    },
  ],
  'HRG-46': [
    {
      title: 'A bit of sky',
      clue: both(
        'اِبْدَأْ مِنَ السَّاحَةِ وَاصْعَدْ أَرْبَعَ دَرَجَاتٍ إِلَى مَوْضِعِ يُسْرَى عِنْدَ الْفِنْجَانِ.',
        'Start in the courtyard and climb four steps to Yusra’s place by the cup.'
      ),
      action: 'Where did the listeners remember a chipped blue tile?',
      moves: ['Second step', 'Fourth step', 'Sixth step'],
      captions: [
        'The chip is two steps below the cup.',
        'The chip is on the fourth step, right under the handle of the cup.',
        'The blue tile is two steps above the cup.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Begin at the foot of the stairs. Count the top of each stone until you get to the cup.',
      found: both(
        'عَرَفُوا الْبَيْتَ وَلَمْ يَقْرَؤُوا اِسْمَ الْفَتَاةِ.',
        'They recognised the house without reading the girl’s name.'
      ),
    },
    {
      title: 'As long as you like',
      clue: both(
        'ضَعْ بِطَاقَةً قُرْبَ كُلِّ كِتَابٍ يَسْتَطِيعُ الْقَارِئُ أَنْ يَرْفَعَهَا بِيَدِهِ.',
        'Give each book a card its reader can lift by hand.'
      ),
      action: 'Where would Yusra like the three cards?',
      moves: ['Hang them up', 'In a row', 'By the books'],
      captions: [
        'The three cards hang from threads above the windowsills.',
        'Three cards lie on the floor below the middle cushion.',
        'There is a loose card beside each open book.',
      ],
      start: 1,
      answer: 2,
      retry: 'Nobody should have to get up or pull a thread.',
      found: both('مَهْلًا. كَلِمَةٌ وَاحِدَةٌ تَكْفِي.', 'Slowly. One word is enough.'),
    },
  ],
  'HRG-45': [
    {
      title: 'The new finish',
      clue: both(
        'اِنْقُلْ مَكْتَبَ فَاضِلٍ إِلَى الْعَمُودِ الْأَبْيَضِ الَّذِي يُجَاوِرُ الرَّايَةَ الصَّفْرَاءَ عِنْدَ الْمَنَارَةِ.',
        'Move Fadil’s desk to the white post beside the yellow flag by the lighthouse.'
      ),
      action: 'Where should the judge sit this year?',
      moves: ['Storehouse', 'Halfway down', 'Lighthouse'],
      captions: [
        'The desk is level with the pair of posts nearest the storehouse.',
        'The desk is halfway between the two pairs of posts.',
        'The desk is beside the second pair, under the yellow flag by the lighthouse.',
      ],
      start: 0,
      answer: 2,
      retry: 'There are two pairs of white posts. Which pair has the broad yellow flag?',
      found: both(
        'جَلَسَ فَاضِلٌ عِنْدَ خَطِّ الْبِدَايَةِ وَحْدَهُ وَمَعَهُ دَفْتَرُ النَّتَائِجِ.',
        'Fadil sat alone at the start with the book of results.'
      ),
    },
    {
      title: 'Two knots in a cotton thread',
      clue: both(
        'رَأَى الْحَكَمُ الْمَرْكَبَيْنِ عِنْدَ الْعُقْدَةِ الْأُولَى وَرَأَتْهُمَا بَسْمَةُ عِنْدَ الشَّبَكَةِ.',
        'The judge saw the boats at the first knot. Basma saw them at the net.'
      ),
      action: 'Put the pin where an observation is missing.',
      moves: ['First knot', 'Last knot', 'Net'],
      captions: [
        'The pin marks the first knot, level with the starting posts.',
        'The pin marks the second knot, level with the finishing posts.',
        'The pin reaches the net beyond both knots.',
      ],
      start: 2,
      answer: 1,
      retry:
        'If two boats could trade places after the finish, would the order at the net tell us who won?',
      found: both(
        'بَقِيَ سَطْرٌ أَبْيَضُ بَيْنَ خَبَرَيْنِ صَحِيحَيْنِ.',
        'An empty line was left between two true accounts.'
      ),
    },
  ],
  'HRG-44': [
    {
      title: 'Where the dots stop',
      clue: both(
        'اِتْبَعِ الطَّرِيقَ الَّذِي يَمُرُّ بِالْفُرْنِ وَالْعَيْنِ وَيَنْتَهِي عِنْدَ الْمَقَاعِدِ الثَّلَاثَةِ.',
        'Follow the way past the bakery and the spring to the three seats.'
      ),
      action: 'Which line belongs on the station map?',
      moves: ['Dots', 'West chimney', 'East chimney'],
      captions: [
        'The dots end beside the chair under the pear tree.',
        'The line goes round the garden and past the spring to a house with a plain chimney.',
        'The line turns by the house with the loaf, passes the spring and stops at three benches.',
      ],
      start: 1,
      answer: 2,
      retry:
        'The bakery has a loaf next to its chimney. The little garden where people wait has three seats.',
      found: both(
        'كَانَتِ النُّقَطُ رِسَالَةً إِلَى صَاحِبَةِ الْكُرْسِيِّ.',
        'The dots were a letter to the lady in the chair.'
      ),
    },
    {
      title: 'A place to say good morning',
      clue: both(
        'ضَعِ الْكُرْسِيَّيْنِ مَعًا تَحْتَ الصَّنَوْبَرِ وَدَعْ طَرِيقَ الْعَرَبَةِ خَالِيًا.',
        'Put both chairs together under the pines. Leave the way clear for the cart.'
      ),
      action: 'Where can the neighbours sit and let the apple seller through?',
      moves: ['On the bend', 'Beside the bend', 'One each side'],
      captions: [
        'Both chairs stand in the middle of the road at the bend.',
        'The chairs are together off the road under the trees. The bend is clear.',
        'One chair is on the far verge. The other is in front of the apple cart.',
      ],
      start: 2,
      answer: 1,
      retry:
        'Follow the wheels. Both seats need to be away from the road and within easy speaking distance.',
      found: both(
        'بَقِيَ الْحَائِطُ وَعَادَتْ تَحِيَّةُ الصَّبَاحِ.',
        'The wall stayed. The morning greeting came back.'
      ),
    },
  ],
  'HRG-43': [
    {
      title: 'Bashir’s window',
      clue: both(
        'اِرْفَعِ الْحَائِطَ حَتَّى تَرَى الدَّرَجَةَ الْأُولَى وَحْدَهَا عِنْدَ الْبَابِ.',
        'Raise the wall until you see only the first step at the door.'
      ),
      action: 'What can Bashir see after the summer work?',
      moves: ['Low', 'Higher', 'Up to the door'],
      captions: [
        'All six steps are in view, just as they were in the drawing.',
        'The top step shows. The other five are behind the wall.',
        'The wall hides every step and the bottom of the doorway.',
      ],
      start: 0,
      answer: 1,
      retry: 'Find the view that lets him see someone at the very top but hides the next step.',
      found: both(
        'غَابَ الْمُعَلِّمُ عَنْ عَيْنِ بَشِيرٍ وَهُوَ لَا يَزَالُ عَلَى الدَّرَجِ.',
        'The teacher was still on the steps when Bashir lost sight of him.'
      ),
    },
    {
      title: 'Razan’s lantern',
      clue: both(
        'ضَعِ الْفَانُوسَ عِنْدَ أَسْفَلِ الدَّرَجِ لِتَرَى الدَّرَجَتَيْنِ الْبَاقِيَتَيْنِ.',
        'Set the lantern at the foot of the steps so you can see the last two.'
      ),
      action: 'Where can Maysun see the edges of the steps from below?',
      moves: ['By the papers', 'At the door', 'Coffee room'],
      captions: [
        'The lantern lights the bottom steps and the paving beside two pages.',
        'The doorway is bright. The lower steps remain in shadow.',
        'The bench by the coffee room is lit across the square. The stair is dark.',
      ],
      start: 2,
      answer: 0,
      retry: 'Maysun had come to pick up two loose pages at the foot of the steps.',
      found: both(
        'نَزَلَ الْمُعَلِّمُ إِلَى السَّاحَةِ فِي ضَوْءِ فَانُوسِ رَزَانَ.',
        'The teacher came down into the square by the light of Razan’s lantern.'
      ),
    },
  ],
  'HRG-42': [
    {
      title: 'The flower and the line',
      clue: both(
        'ضَعِ الْمِسْطَرَةَ تَحْتَ الْجَرَّةِ الَّتِي تَحْمِلُ فِي مَكَانِ الشَّقِّ أَثَرًا مِنْ لَوْنِ جَرَّةٍ أُخْرَى.',
        'Put the ruler under the pot with a trace of another pot’s colour on its old seam.'
      ),
      action: 'Which pot did Rabab carry back to market?',
      moves: ['Left', 'Middle', 'Right'],
      captions: [
        'The large blue pot has a chip in the rim. Both handles are whole.',
        'The flower pot has a broad seam down from the handle with a little streak of blue on it.',
        'The narrow pot has three small diamonds around its belly. The side is smooth.',
      ],
      start: 0,
      answer: 1,
      retry: 'The chip came off one pot. Some of its colour stayed behind on another.',
      found: both(
        'بَقِيَ الطِّينُ فِي مَكَانِهِ حَيْثُ أَصْلَحَتْ سَلْمَى الْجَرَّةَ.',
        'The clay held where Salma had mended the pot.'
      ),
    },
    {
      title: 'Rabab’s shelf',
      clue: both(
        'عَلِّقِ الْوَرَقَةَ فِي مَكَانٍ يَقْرَؤُهَا فِيهِ الصِّغَارُ وَلَا تَمَسُّهَا الْمِكْنَسَةُ.',
        'Hang the card where the children can read it and the broom will miss it.'
      ),
      action: 'How much string will you use?',
      moves: ['A little', 'A handspan', 'The whole piece'],
      captions: [
        'A corner of the paper shows behind the pot. Most of the writing is hidden.',
        'The whole card hangs in view just below the lip of the shelf. There is space below it.',
        'The card touches the floor beside the broom.',
      ],
      start: 2,
      answer: 1,
      retry: 'Can you read every line without moving the pot? Leave room for the broom as well.',
      found: both(
        'ظَلَّ خَبَرُ الْجَرَّةِ ظَاهِرًا وَإِنْ خَفِيَ مَا فِي قَاعِهَا.',
        'The story of the pot stays in plain sight, even when its base is hidden.'
      ),
    },
  ],
  'HRG-41': [
    {
      title: 'The shape of the bow',
      clue: both(
        'ضَعِ الْمِشْطَ عَلَى رَسْمِ الضِّلْعِ حَتَّى تَلْمَسَ أَسْنَانُهُ الْخَطَّ كُلَّهُ.',
        'Lay the comb over the drawing of the rib so that the teeth touch the line all the way along.'
      ),
      action: 'Which impression will fit at the bow?',
      moves: ['Long left', 'Long right', 'All level'],
      captions: [
        'The long teeth cross the curve on the left. A wide gap opens on the right.',
        'The teeth reach further down on the right. Their ends follow the curve.',
        'The teeth end in a straight line. Only a few touch the high part of the curve.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Start on the left and run a finger along the drawing. The curve drops away on one side.',
      found: both(
        'كَانَ الطَّرَفُ الطَّوِيلُ عَلَى الْيَمِينِ عِنْدَ مُقَدَّمَةِ الْمَرْكَبِ.',
        'At the bow of the boat the long end was on the right.'
      ),
    },
    {
      title: 'Afra closes her eyes',
      clue: both(
        'ضَعْ عَلَى السَّيْرِ عَلَامَةً تَعْرِفُ بِهَا عَفْرَاءُ طَرَفًا مِنْ طَرَفٍ وَهِيَ مُغْمِضَةُ الْعَيْنَيْنِ.',
        'Mark the strap so that Afra can tell one end from the other with her eyes shut.'
      ),
      action: 'Which mark can she feel on her right alone?',
      moves: ['Ink', 'Two knots', 'One knot'],
      captions: [
        'A thin red line runs along the middle of the smooth strap.',
        'One raised knot at each end. The two feel exactly alike.',
        'A single raised knot on the right. The other end is smooth.',
      ],
      start: 1,
      answer: 2,
      retry:
        'Try this in the dark. If you turn the comb round, can you still tell which end you are holding?',
      found: both(
        'دَلَّتْهَا عُقْدَةٌ وَاحِدَةٌ عَلَى الطَّرَفِ الَّذِي تُرِيدُهُ.',
        'One knot told her which end she wanted.'
      ),
    },
  ],
  'HRG-40': [
    {
      title: 'From where Nuha stands',
      clue: both(
        'ضَعْ طَرَفَ الْخَشَبَةِ عَلَى رَأْسِ الْخُطَّافِ فَوْقَ النُّقْطَةِ الصَّفْرَاءِ مُبَاشَرَةً.',
        'Rest the end of the bar on the tip of the hook, right above the yellow spot.'
      ),
      action: 'Which position makes the sound but lets the gate swing open?',
      moves: ['Raise it', 'Drop it in', 'Rest it on top'],
      captions: [
        'You can see the sky between the bar and the hook.',
        'The bar is down inside the hook. Its painted lip hides a piece of the wood.',
        'The wood touches the iron just above the spot. There is a gap underneath the wood.',
      ],
      start: 1,
      answer: 2,
      retry:
        'Listen in your head. Wood has to touch iron to make that sound. The bar would hold the gate if it fell right in.',
      found: both(
        'سَمِعَتْ نُهَى صَوْتَ الْخَشَبَةِ وَلَمْ تَرَ قَعْرَ الْخُطَّافِ.',
        'Nuha heard the wood. She could not see the bottom of the hook.'
      ),
    },
    {
      title: 'The third hand',
      clue: both(
        'اِنْقُلِ الْوَتِدَ إِلَى الْعَمُودِ الْبَعِيدِ عَنِ الشَّرِيطِ وَالْخُطَّافِ مَعًا.',
        'Move the peg to the post well away from both ribbon and hook.'
      ),
      action: 'Where can Zaynab put her basket and leave Nuha a clear view?',
      moves: ['Other post', 'Below the bar', 'Near the hook'],
      captions: [
        'The basket hangs on the left post. The loop is free and the whole hook is in view.',
        'The loop is caught under the peg. The bar rests on the tip of the hook.',
        'The loop is free. The handle of the basket runs right across the catch.',
      ],
      start: 1,
      answer: 0,
      retry:
        'Look for a place where a full basket would be out of the way of both the ribbon and the new line.',
      found: both(
        'تَسْتَطِيعُ نُهَى الْآنَ أَنْ تَرَى الْخَطَّ وَهِيَ وَاقِفَةٌ عَلَى الْأَرْضِ.',
        'Nuha can see the line now with her feet on the ground.'
      ),
    },
  ],
  'HRG-39': [
    {
      title: 'The ribbon left behind',
      clue: both(
        'ضَعْ شَرِيطَ الْحَرِيرِ أَمَامَ الْعُلْبَةِ الَّتِي فِي جَانِبِهَا رُقْعَةٌ مِنْ جِلْدٍ بُنِّيٍّ.',
        'Lay the silk ribbon in front of the box with brown leather stitched onto its side.'
      ),
      action: 'Which box went to the binder’s with the paper?',
      moves: ['Left', 'Middle', 'Right'],
      captions: [
        'The ribbon lies by the red box with an unbroken side.',
        'The ribbon points to the blue box. A piece of leather is sewn onto the side.',
        'The ribbon lies at the yellow box with its brass ring and plain side.',
      ],
      start: 2,
      answer: 1,
      retry: 'Each lid has a metal ring. Only one box needed Farid’s repair.',
      found: both(
        'رَدَّ جَلَالٌ عُلْبَةَ الشَّمْعِ وَمَا فِيهَا كُلَّهُ.',
        'Jalal returned the box of wax with everything in it.'
      ),
    },
    {
      title: 'A place in the book',
      clue: both(
        'اِخْتَرْ مَا رَسَمَهُ جَلَالٌ فِي الْبُسْتَانِ لِيَكُونَ أَوَّلَ عَلَامَةٍ فِي كِتَابِ الْمَرَاكِبِ.',
        'Pick the design Jalal drew in the orchard for the very first marker in the book of boats.'
      ),
      action: 'Which seal keeps both promises?',
      moves: ['Palm', 'Sail and waves', 'Jar'],
      captions: [
        'A date palm rises from a line of earth.',
        'A little sail and two waves, one light and one dark.',
        'The round jar with a narrow neck.',
      ],
      start: 0,
      answer: 1,
      retry: 'Jalal sketched the two colours of water. Dunya wants a marker for her father’s book.',
      found: both(
        'اِخْتَارَ جَلَالٌ الْخَاتَمَ وَأَخَذَتْ دُنْيَا الْعَلَامَةَ الْأُولَى.',
        'Jalal chose the seal. Dunya received the first marker.'
      ),
    },
  ],
  'HRG-38': [
    {
      title: 'At the door',
      clue: both(
        'حِينَ فَتَحَتْ سُهَادُ الْبَابَ كَانَتْ قَدْ خَاطَتْ زِرًّا نُحَاسِيًّا مَكَانَ الرَّابِعِ.',
        'When Suhad opened the door she had already sewn a brass button in the fourth place.'
      ),
      action: 'Which coat did Asma see on her return?',
      moves: ['Brass at the bottom', 'Loose thread', 'Four wooden buttons'],
      captions: [
        'Three wooden buttons with a brass one below them.',
        'Three wooden buttons and a loose thread in the fourth place.',
        'Four matching olive-wood buttons.',
      ],
      start: 2,
      answer: 0,
      retry:
        'At the door the replacement is already on the coat. Look for a different material in the last place.',
      found: both(
        'اِخْتَلَفَ الزِّرُّ الرَّابِعُ عَنِ الثَّلَاثَةِ الَّتِي فَوْقَهُ.',
        'The fourth button was different from the three above it.'
      ),
    },
    {
      title: 'Under your fingernail',
      clue: both(
        'فِي ظَهْرِ الزِّرِّ سِينٌ بِأَسْنَانِهَا الثَّلَاثِ مِنْ غَيْرِ نُقَطٍ.',
        'On the back is a sīn with three teeth and no dots.'
      ),
      action: 'Which mark did her mother leave for Asma?',
      moves: ['A line', 'ش', 'س'],
      captions: [
        'One dark line across the wood.',
        'Three teeth and a curve, with three dots above. Two holes for thread at the top.',
        'Three teeth and a curve with no dots. The two holes at the top are for thread.',
      ],
      start: 0,
      answer: 2,
      retry:
        'Ignore the two holes for thread. Three little dots above the teeth would make a shīn.',
      found: both(
        'وَجَدَتْ أَسْمَاءُ سِينَ اسْمِهَا وَقَرَأَتْهَا بِطَرَفِ إِصْبَعِهَا.',
        'Asma found the sīn from her name and read it with her fingertip.'
      ),
    },
  ],
  'HRG-37': [
    {
      title: 'At the little bridge',
      clue: both(
        'هَيِّئْ لِعِمْرَانَ مَا أَعَارَهُ يُونُسُ. بَقِيَ الطَّوِيلَانِ ذَوَا الشَّرِيطَيْنِ الْأَزْرَقَيْنِ عِنْدَ صَاحِبِ الْقَارِبِ.',
        'Set out what Yunus lent Imran. The long oars with blue bands stayed with the owner.'
      ),
      action: 'Which oars went to the island?',
      moves: ['One of each', 'Two long', 'Two short'],
      captions: [
        'A long oar with a blue band and a short one without.',
        'Two long oars on the quay. A strip of wool is tied near each grip.',
        'Two short oars with room to spare. Neither has a band.',
      ],
      start: 1,
      answer: 2,
      retry:
        'The shelves and bench filled the stern. Leave both blue bands with Yunus and his son.',
      found: both(
        'خَرَجَ عِمْرَانُ بِالْمِجْدَافَيْنِ الْقَصِيرَيْنِ وَبَقِيَ الطَّوِيلَانِ مَعَ يُونُسَ.',
        'Imran took the two short oars across. Yunus kept the long ones.'
      ),
    },
    {
      title: 'The clipped corner',
      clue: both(
        'قَطَعَ عَامِرٌ زَاوِيَةً مِنْ وَرَقَةِ عَمَّتِهِ. ضَعْ بِجَانِبِهَا مَا أَرَادَتْ أَنْ تُبْقِيَهُ عِنْدَهَا.',
        'Amir cut a corner from his aunt’s slip. Place the thing she wanted to keep a little longer beside it.'
      ),
      action: 'What was Yunus writing about?',
      moves: ['Case of cups', 'Trunk of books', 'Borrowed boat'],
      captions: [
        'The clipped slip and Latifa’s third case with cups.',
        'The clipped slip and a chest full of books for the reading room.',
        'The clipped slip and a little model of the boat Imran borrowed.',
      ],
      start: 2,
      answer: 1,
      retry: 'Amir’s aunt was waiting for a shelf. Which of these things would she put on it?',
      found: both(
        'أَذِنَ لَهَا أَنْ تَرُدَّ صُنْدُوقَ الْكُتُبِ يَوْمَ الْخَمِيسِ.',
        'He agreed that she could return the book trunk on Thursday.'
      ),
    },
  ],
  'HRG-36': [
    {
      title: 'Grandmother’s kitchen',
      clue: both(
        'يَزِنُ الرَّغِيفُ أَرْبَعَمِائَةٍ وَتِسْعِينَ غِرَامًا. زِدْ مَعَهُ حَتَّى تُعَادِلَ نِصْفَ كِيلُوغْرَامٍ.',
        'The loaf weighs 490 grams. Put enough beside it to balance half a kilo.'
      ),
      action: 'Each little weight is five grams. How many go beside the loaf?',
      moves: ['Two', 'None', 'One'],
      captions: [
        'Two small weights beside the bread. Both pans are level.',
        'The bread alone sits well above the large weight.',
        'One small weight beside the bread. Its pan is still slightly higher.',
      ],
      start: 1,
      answer: 0,
      retry: 'Half a kilo is 500 grams. Find the gap from 490, then count in fives.',
      found: both(
        'عَادَلَ الرَّغِيفُ وَعَشَرَةُ غِرَامَاتٍ نِصْفَ كِيلُوغْرَامٍ.',
        'The loaf and ten grams together balanced half a kilo.'
      ),
    },
    {
      title: 'The next morning',
      clue: both(
        'خَفَّ رَغِيفُ الْيَوْمِ خَمْسَةَ غِرَامَاتٍ. أَعِدِ الْكِفَّتَيْنِ إِلَى مَا كَانَتَا عَلَيْهِ فِي الثَّامِنَةِ.',
        'Today’s loaf has lost five grams. Bring the pans level again as they were at eight.'
      ),
      action: 'How many little weights go beside this loaf now?',
      moves: ['Two', 'None', 'One'],
      captions: [
        'Two little weights bring the bread pan below the other.',
        'The bread pan on its own is just above the other.',
        'A single little weight has brought both pans level.',
      ],
      start: 0,
      answer: 2,
      retry: 'This time the loaf stayed on its board. One little weight is five grams.',
      found: both(
        'رَأَيْنَا مَا حَدَثَ لِرَغِيفِ الْيَوْمِ وَأَمَّا رَغِيفُ أَمْسِ فَلَمْ نَرَهُ.',
        'We saw what happened to today’s loaf. We never saw the one Muna bought yesterday.'
      ),
    },
  ],
  'HRG-35': [
    {
      title: 'The piece of blue cloth',
      clue: both(
        'اُسْتُرِ الْقَلَنْسُوَةَ وَالْكَلَامَ تَحْتَهَا مَعًا وَاتْرُكِ الْإِعْلَانَيْنِ ظَاهِرَيْنِ.',
        'Hide the cap and the words underneath it together. Leave the two notices in sight.'
      ),
      action: 'How much of the board should Bilal cover?',
      moves: ['Lower half', 'Whole middle', 'Upper half'],
      captions: [
        'A strip of sailcloth hides the words but leaves the cap in sight.',
        'A wider piece covers the picture and its caption. The notices either side are clear.',
        'The cloth hides the cap. The writing beneath it still shows.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Two things gave Nadim away, the picture and the words. The strip from the old sail is too narrow.',
      found: both(
        'بَقِيَتِ الْمَوَاعِيدُ ظَاهِرَةً لِمَنْ يَنْتَظِرُ السَّفَرَ.',
        'The travellers can still see the sailing times.'
      ),
    },
    {
      title: 'The family by the window',
      clue: both(
        'ضَعْ عَلَى اللَّوْحِ عَلَامَةَ الْقَارِبِ الَّذِي يَحْمِلُ الْأُسْرَةَ إِلَى الْعَمَّةِ. عَلَى شِرَاعِهِ مُرَبَّعٌ.',
        'Show the mark of the boat taking the family to their aunt. There is a square on its sail.'
      ),
      action: 'What will the little girl point to?',
      moves: ['Triangle', 'Circle', 'Square'],
      captions: [
        'A green triangle matches the right sail.',
        'A red circle matches the left sail.',
        'A blue square matches the middle sail.',
      ],
      start: 1,
      answer: 2,
      retry: 'Find the one with four sides. Compare the sign to the middle of the three sails.',
      found: both(
        'تَسْتَطِيعُ الصَّغِيرَةُ أَنْ تَدُلَّ أَبَاهَا عَلَى قَارِبِهِمْ.',
        'The little girl can show her father their boat.'
      ),
    },
  ],
  'HRG-34': [
    {
      title: 'The name under the cord',
      clue: both(
        'نُقْطَتَانِ فَوْقَ التَّاءِ. اِحْمِلِ الصُّنْدُوقَ إِلَى بَيْتِ التِّينِ وَدَعْهُ تَحْتَ الْكَرْمَةِ.',
        'Two dots over the tāʾ. Take the box to the House of Figs and leave it under the vine.'
      ),
      action: 'Where does the outside label send Bahij?',
      moves: ['بَيْتُ التِّينِ', 'دُكَّانُ الْوَرَقِ', 'بَيْتُ الطِّينِ'],
      captions: [
        'The box is under the vine in front of the figs on the left.',
        'The box is by the stacks of paper in the middle.',
        'The box is by the pottery jars on the right.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Look above the first letter of the fruit after ال. Two dots, with no tall upright. The vine shades the green awning.',
      found: both(
        'مَا حَسِبْنَاهُ عَصَا الطَّاءِ أَثَرُ الْخَيْطِ الْأَحْمَرِ.',
        'What looked like the upright of a ṭāʾ was a mark left by the red cord.'
      ),
    },
    {
      title: 'What goes back?',
      clue: both(
        'الصُّنْدُوقُ يُرَدُّ إِلَى بَيْتِ الطِّينِ. ضَعْ فِي كُلِّ دَائِرَةٍ طَبَقًا وَهَيِّئِ الصُّنْدُوقَ لِلْعَوْدَةِ.',
        'The box goes back to the House of Clay. Set a plate in each circle and get the box ready for the return journey.'
      ),
      action: 'How many dishes stay on the mat?',
      moves: ['Three', 'All six', 'None'],
      captions: [
        'Three dishes in one row. The other three are in the box.',
        'Both rows have green rims and white centres. The box stands empty.',
        'Six faded circles. The dishes are stacked in the box.',
      ],
      start: 2,
      answer: 1,
      retry:
        'The slip inside the box is about the box itself. Look for two rows of three green rims on the mat.',
      found: both(
        'بَقِيَتِ الْأَطْبَاقُ السِّتَّةُ وَعَادَ الصُّنْدُوقُ فَارِغًا.',
        'All six dishes stayed and the box went back empty.'
      ),
    },
  ],
  'HRG-33': [
    {
      title: 'Three in white',
      clue: both(
        'ضَعِ الْعُرْوَةَ عَنْ يَمِينِكَ وَابْحَثْ عَنْ نُقْطَتَيْنِ مُتَقَارِبَتَيْنِ مِنَ الْيَسَارِ وَثَالِثَةٍ أَبْعَدَ مِنْهُمَا.',
        'Hold the handle to your right. Look for two dots close together on the left and a third further away.'
      ),
      action: 'Which rims did the potter’s grandson paint?',
      moves: ['Pair on the right', 'Equal spaces', 'Pair on the left'],
      captions: [
        'The two nearest the handle are close together.',
        'All three dots have the same space between them.',
        'The two on the left almost touch. The third is a little way off.',
      ],
      start: 0,
      answer: 2,
      retry: 'Begin at the end furthest from the handle. The first two are almost touching.',
      found: both(
        'نَعْرِفُ أَقْدَاحَ الدَّارِ مِنْ أَثَرِ عُودٍ فِي يَدِ صَبِيٍّ.',
        'We know the house cups by the mark of a stick in a boy’s hand.'
      ),
    },
    {
      title: 'Beside the green book',
      clue: both(
        'خُذْ مِنَ الثَّمَنِ مَا دُفِعَ إِلَى لَيْلَى مَرَّةً وَاحِدَةً وَضَعِ الْبَاقِيَ فِي الطَّبَقِ.',
        'Take what Layla received off the price just once and put the balance on the tray.'
      ),
      action: 'How many dirhams can Masud count now?',
      moves: ['Nine', 'Six', 'Twelve'],
      captions: [
        'The tray holds nine dirhams beside the book.',
        'Six dirhams lie on the tray.',
        'A full dozen lie on the tray.',
      ],
      start: 1,
      answer: 0,
      retry:
        'There were twelve cups at a dirham each. Three went to Layla. Her aunt put the other three back in the purse.',
      found: both(
        'تُبَيِّنُ لَنَا السِّهَامُ كَيْفَ عَادَ إِلَى الْكِيسِ مَا خَرَجَ مِنْهُ.',
        'The arrows show how the money that went out of the purse was replaced.'
      ),
    },
  ],
  'HRG-32': [
    {
      title: 'The small darn',
      clue: both(
        'ضَعِ الْقِطْعَةَ الْأَرَقَّ بَيْنَ الْقِطْعَتَيْنِ اللَّتَيْنِ احْتَاجَتْ رَوَانُ إِلَى مَقْعَدٍ لِرَفْعِهِمَا.',
        'Put the thinner piece between the two that Rawan had to stand on a stool to lift.'
      ),
      action: 'Where did Nada remember the thin edge?',
      moves: ['In the middle', 'On the left', 'On the right'],
      captions: [
        'The middle piece is thinner and has a little darn.',
        'The little darn and the thinner edge are on the left.',
        'The little darn and the thinner edge are on the right.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Look for the little patch of mending. Leave a pair of knots on either side of that piece.',
      found: both(
        'لَا يَدُلُّ عَدَدُ الْعُقَدِ وَحْدَهُ عَلَى طُولِ الْقُمَاشِ.',
        'The number of knots alone does not tell you the length of the cloth.'
      ),
    },
    {
      title: 'Seven in a row',
      clue: both(
        'اِجْعَلِ الرَّتْقَ فَوْقَ الْمَقْعَدِ الثَّالِثِ مِنَ الْيَسَارِ بَيْنَ خَيْطَيْنِ أَصْفَرَيْنِ.',
        'Put the darn over the third bench from the left, between two yellow seams.'
      ),
      action: 'Start at the left. Where must the short piece go?',
      moves: ['First bench', 'Fifth bench', 'Third bench'],
      captions: [
        'The short piece hangs over the first bench, then two long pieces and the darker cloth.',
        'Two long pieces, then a short one at the fifth bench just before the darker cloth.',
        'One long piece, one short at the third bench, another long piece and the darker cloth at the end.',
      ],
      start: 0,
      answer: 2,
      retry: 'Leave room for the first long piece to reach the end of the second bench.',
      found: both(
        'سَتَرَتِ الْقِطَعُ الثَّلَاثُ خَمْسَةَ مَقَاعِدَ وَبَقِيَ مَقْعَدَانِ لِقُمَاشِ زَهْرَةَ.',
        'Three pieces shaded five benches. Two benches remained for Zahra’s cloth.'
      ),
    },
  ],
  'HRG-31': [
    {
      title: 'The last yellow sail',
      clue: both(
        'أَعِدْ تَرْتِيبَ الْقَوَارِبِ كَمَا تَرَكَتْهَا مَهَا حِينَ رَفَعَتْ رَأْسَهَا.',
        'Arrange the boats as Maha left them when she looked up.'
      ),
      action: 'What were the visitors looking at on the twentieth?',
      moves: ['Use the pool', 'Fill the row', 'Keep only Maha’s'],
      captions: [
        'Four boats stand in a dry basin.',
        'Seven boats in one row on the grass. The one at the right has a yellow sail.',
        'One boat on the grass with a yellow sail.',
      ],
      start: 2,
      answer: 1,
      retry:
        'Only Ruba had her boat in her hands when she arrived. There were eight children altogether.',
      found: both(
        'وَقَفَ النَّاسُ أَمَامَ الْقَوَارِبِ السَّبْعَةِ وَهُمْ يَحْسَبُونَ أَنَّ الْعَرْضَ قَدْ بَدَأَ.',
        'People stopped in front of the seven boats thinking the exhibition had begun.'
      ),
    },
    {
      title: 'The clerk needs his desk',
      clue: both(
        'اِجْعَلِ الْقَوَارِبَ فِي صَفَّيْنِ عَنْ يَمِينِ الْخَيْطِ وَاتْرُكِ الْوَرَقَةَ عَنْ يَسَارِهِ.',
        'Put two rows of boats to the right of the string. Leave the sheet to its left.'
      ),
      action: 'Can Ruba open the exhibition without moving the clerk’s things from the left?',
      moves: ['One long row', 'Two on the right', 'Two on the left'],
      captions: [
        'One long row crosses the sheet on the left and the string in the middle.',
        'Two rows of four on the right. The ink, spoon and paper remain on the left.',
        'Two rows of four on the left. The clerk has moved everything to the right.',
      ],
      start: 0,
      answer: 1,
      retry: 'Ruba needs only half. The spoon and the page have to stay where they began.',
      found: both(
        'وَجَدَ الْكَاتِبُ مَكَانًا لِلْكِتَابَةِ وَوَجَدَ الصِّغَارُ مَكَانًا لِقَوَارِبِهِمْ.',
        'There was room for the clerk to write and for the children to show their boats.'
      ),
    },
  ],
  'HRG-30': [
    {
      title: 'The name that remained',
      clue: both(
        'اِجْعَلِ الْخَيْطَ يَسْتُرُ صَنْعَةَ الرَّجُلِ وَيَتْرُكُ اسْمَهُ ظَاهِرًا.',
        'Let the cord hide the man’s trade and leave his name showing.'
      ),
      action: 'Where did the three turns sit on the wrapper?',
      moves: ['At the left end', 'At the right end', 'Across the middle'],
      captions: [
        'The cord is over the water stain. The middle and the name on the right can both be read.',
        'The name at the right is hidden. The middle shows his trade. A water mark is visible on the left.',
        'The name at the right is clear. Three turns hide the middle. Water has taken out the end on the left.',
      ],
      start: 1,
      answer: 2,
      retry:
        'Start at the right. His trade follows his name and comes before the address by the well.',
      found: both(
        'بَقِيَ اسْمُ حَسَنٍ وَحْدَهُ وَفِي الدَّرْبِ رَجُلَانِ لَهُمَا هَذَا الِاسْمُ.',
        'Only the name Hasan remained. Two men in the lane have that name.'
      ),
    },
    {
      title: 'At the end of the lane',
      clue: both(
        'اِخْتَرْ لِأَخِي سَلْمَى الْبِطَاقَةَ الَّتِي تَدُلُّ عَلَى مَا يَبِيعُهُ.',
        'Choose the card that shows what Salma’s brother sells.'
      ),
      action: 'Which card will take the letter to the right door?',
      moves: ['Open book', 'Cloth measure', 'Roll of paper'],
      captions: [
        'A book lies open. You can see the writing and the binding.',
        'A short gold measure has dark marks along one edge.',
        'A roll of plain paper has a red tie around the middle.',
      ],
      start: 0,
      answer: 2,
      retry: 'The open book goes to the man who puts on its cover. Who sells the blank sheets?',
      found: both(
        'هَذِهِ بِطَاقَةُ بَائِعِ الْوَرَقِ وَهُوَ أَخُو سَلْمَى.',
        'This is the paper seller’s card. He is Salma’s brother.'
      ),
    },
  ],
  'HRG-29': [
    {
      title: 'Before the letter',
      clue: both(
        'أَرِنِي مَا رَآهُ سُلَيْمَانُ عِنْدَ رُجُوعِهِ مِنْ زِيَارَةِ أُخْتِهِ.',
        'Show me what Sulayman saw on his way back from his sister’s.'
      ),
      action: 'What made the chair maker go to his daughter’s shop?',
      moves: ['Morning visit', 'After noon', 'At closing time'],
      captions: [
        'A tree stands inside the wall. The top row of stones is complete.',
        'The tree stands. A loose stone lies on the grass beneath a gap in the wall.',
        'A tree lies across the wall. There is a stone and there are apples on the ground.',
      ],
      start: 2,
      answer: 1,
      retry:
        'When the message left the shop there was still time to tell the orchard workers before the crash.',
      found: both(
        'سَقَطَ الْحَجَرُ قَبْلَ سُقُوطِ الشَّجَرَةِ وَكَانَتِ الرِّسَالَةُ عَنِ الْحَجَرِ.',
        'The stone fell before the tree. It was the stone the letter was about.'
      ),
    },
    {
      title: 'Before the crash',
      clue: both(
        'أَعِدِ الْعَرَبَةَ إِلَى مَا كَانَتْ عَلَيْهِ حِينَ تَرَكَتْهَا نَوَالٌ عِنْدَ الْبَابِ.',
        'Put the barrow back the way it was when Nawal left it at the gate.'
      ),
      action: 'Which repair removes only the damage the keeper offered to pay for?',
      moves: ['Leave it as found', 'Restore the handles', 'Mend the wheel'],
      captions: [
        'The wheel is split at the top. Both green grips lie on the ground.',
        'The wheel is still split. The barrow has both handles with green grips.',
        'The wheel is sound. Both handles are broken off.',
      ],
      start: 0,
      answer: 1,
      retry: 'Had Nawal been able to wheel it home, she would have taken it with her.',
      found: both(
        'كَانَتِ الْعَجَلَةُ مَشْقُوقَةً وَكَانَ الْمِقْبَضَانِ سَلِيمَيْنِ قَبْلَ سُقُوطِ الشَّجَرَةِ.',
        'The wheel was split and both handles were intact before the tree fell.'
      ),
    },
  ],
  'HRG-28': [
    {
      title: 'Years between the two ovens',
      clue: both(
        'أَرِنِي الشَّارِعَ حِينَ كَانَ سِرَاجٌ يَعُدُّ قِطَعَ الْقُمَاشِ مِنْ نَافِذَتِهِ.',
        'Show me the street when Siraj used to count the cloths from his window.'
      ),
      action: 'Which street can Siraj remember from the upstairs room?',
      moves: ['Grandfather’s street', 'Father’s street', 'Adil’s street'],
      captions: [
        'An orchard faces the bakery. A small chimney stands near the palm.',
        'Three cloths hang opposite two open shutters. The chimney is behind the cloths.',
        'A red brick chimney stands opposite the window. There is no line of washing.',
      ],
      start: 2,
      answer: 1,
      retry: 'He needs the house as well as the cloths that Zaynab used for the dough.',
      found: both(
        'سَبَقَ الْمَخْبَزُ الدَّارَ وَسَبَقَتِ الدَّارُ الْفُرْنَ الْجَدِيدَ.',
        'The bakery came before the house. The house came before the new oven.'
      ),
    },
    {
      title: 'The order from the cart',
      clue: both(
        'ضَعْ سَلَّةَ أَهْلِ سِرَاجٍ بَيْنَ سَلَّةِ حَلِيمَةَ وَسَلَّةِ صَاحِبِ الدُّكَّانِ.',
        'Put the basket for Siraj’s family between Halima’s basket and the shopkeeper’s.'
      ),
      action: 'Where does the cloth from the children’s room go?',
      moves: ['By the right post', 'By the left post', 'Between the two'],
      captions: [
        'Left to right, blue, green, red. None of the ties have been opened.',
        'Left to right, red, blue, green. All three baskets are still tied up.',
        'Left to right, green, red, blue. The red cloth lies under the middle tie.',
      ],
      start: 1,
      answer: 2,
      retry: 'The colour matched the sail in the picture above the boys’ heads.',
      found: both(
        'رَدَّ الرَّجُلُ السَّلَّةَ قَبْلَ أَنْ يَرْفَعَ عَنْهَا الْغِطَاءَ الْأَحْمَرَ.',
        'The man returned the basket before he lifted the red cover.'
      ),
    },
  ],
  'HRG-27': [
    {
      title: 'The handle in the street',
      clue: both(
        'ضَعْ سَلَّةَ رَنَا عَلَى حَافَّةِ السَّلَّةِ الَّتِي تَحْجُبُ الشَّمْسَ عَنِ الدُّكَّانِ.',
        'Put Rana’s basket on the edge of the one that shades the shop.'
      ),
      action: 'Where can two people point to the same place and mean different baskets?',
      moves: ['Left of the window', 'One inside the other', 'Under the lamp'],
      captions: [
        'The little basket is on the left end of the counter.',
        'Two small handles rise in front of the bigger basket in the window.',
        'The basket with the red stripe sits on the far right below the lamp.',
      ],
      start: 2,
      answer: 1,
      retry: 'Kamil meant people outside to see a handle sticking out over the sill.',
      found: both(
        'كَانَتْ فِي النَّافِذَةِ سَلَّتَانِ وَظَنَّتْ كُلُّ وَاحِدَةٍ مِنْهُمَا أَنَّهَا وَاحِدَةٌ.',
        'There were two baskets in the window. Each woman thought there was only one.'
      ),
    },
    {
      title: 'One row on the mat',
      clue: both(
        'أَعِدِ الْبَصَلَ الْأَحْمَرَ إِلَى الْكِفَّةِ الْيُمْنَى حَتَّى يَقِفَ لِسَانُ الْمِيزَانِ فِي الْوَسَطِ.',
        'Put the red onions back in the right pan until the needle rests in the middle.'
      ),
      action: 'How many of Anwar’s first red onions matched that row of six?',
      moves: ['Two', 'Three', 'Four'],
      captions: [
        'Two red onions. The white ones weigh the left pan down.',
        'Three red onions. The pans hang level and the needle points straight up.',
        'Four red onions. The pan on the right sinks below the white ones.',
      ],
      start: 0,
      answer: 1,
      retry: 'Add one to the pair. Look at the height of the pans before reaching for another.',
      found: both(
        'اِسْتَوَتِ الْكِفَّتَانِ بِهَذِهِ الْبَصَلَاتِ وَقَدْ يَخْتَلِفُ الْوَزْنُ إِنْ بَدَّلْنَا وَاحِدَةً مِنْهَا.',
        'The pans are level with these onions. Change one of them and the weight may be different.'
      ),
    },
  ],
  'HRG-26': [
    {
      title: 'A little time for a leaf',
      clue: both(
        'أَرِنِي مَا كَانَتْ عَلَيْهِ الْوَرَقَةُ حِينَ عَادَتْ سُمَيَّةُ تَحْمِلُ الْخَيْطَ وَقَدْ ذَهَبَ فُلْفُلٌ.',
        'Show me the leaf when Sumayya came back with the string and Filfil was already gone.'
      ),
      action: 'How far had Yumna got when Filfil left?',
      moves: ['Look in the basket', 'Bring out the half', 'Tie the two halves'],
      captions: [
        'Half a leaf sticks up inside the basket and the soil is on the ground.',
        'Both halves are on the ground beside the plant. A loose coil of string lies ready.',
        'The pot has been mended. A length of string holds it together.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Yumna was still gathering the soil. Where did Sumayya find the other half when she came to court?',
      found: both(
        'مَضَى فُلْفُلٌ قَبْلَ أَنْ تَرْبِطَا الْوَرَقَةَ وَنِصْفُهَا فِي السَّلَّةِ.',
        'Filfil had gone before they could tie the leaf. Half of it was in the basket.'
      ),
    },
    {
      title: 'The silent signal',
      clue: both(
        'عَلِّقِ الْجَرَسَ فَوْقَ الْأَسْمَاءِ لِيَعْرِفَ الصِّغَارُ أَنَّ فُلْفُلًا يَسْتَرِيحُ.',
        'Hang the bell over the names so the children know that Filfil is resting.'
      ),
      action: 'Which peg gives the children Sumayya’s signal?',
      moves: ['Above the water', 'On the gate', 'Over the board'],
      captions: [
        'The bell hangs above the water at the trough.',
        'The bell hangs at the left edge of the pasture gate.',
        'The silent bell hangs just above the seven evenings on the care board.',
      ],
      start: 0,
      answer: 2,
      retry: 'Even a day without a load has a place on the board. Where is the list of names?',
      found: both(
        'مَنْ نَظَرَ إِلَى أَسْمَاءِ الْجَارَيْنِ رَأَى الْجَرَسَ فَوْقَهَا.',
        'Anyone who looks at the neighbours’ names sees the bell above them.'
      ),
    },
  ],
  'HRG-25': [
    {
      title: 'Two bright nails',
      clue: both(
        'رُدَّ الْمَقْعَدَ الصَّغِيرَ إِلَى مَكَانِهِ بَيْنَ ظَهْرِ الْكُرْسِيِّ وَالْمَائِدَةِ.',
        'Put the bench back between the back of the chair and the table.'
      ),
      action: 'Where did Salwa put it after she washed the floor?',
      moves: ['In the doorway', 'By the ink pot', 'Behind the chair'],
      captions: [
        'The little bench sits in the pool of light in front of the door.',
        'Two nail heads shine in front of the table below the ink pot.',
        'The small seat is in the gap between the table and the back of the big chair.',
      ],
      start: 0,
      answer: 2,
      retry:
        'Nada remembered the chair facing away from the table. There was a gap about an arm’s length wide.',
      found: both(
        'عَادَ الْمَقْعَدُ ذُو الْمِسْمَارَيْنِ إِلَى الْفَسْحَةِ الَّتِي وَصَفَتْهَا نَدَى.',
        'The bench with two nails is back in the space Nada described.'
      ),
    },
    {
      title: 'A hand raised',
      clue: both(
        'تَرَكَتِ الْكَاتِبَةُ أَخْبَارَ الْمِينَاءِ وَرَفَعَ الْجَدُّ يَدَهُ فَأَغْلِقِ الْبَابَ وَادْفَعِ الْمِزْلَاجَ.',
        'The writer has finished her news of the port. Grandfather raises his hand. Close the door and slide the bolt.'
      ),
      action: 'What could Iyad see from the yard once his grandfather gave the signal?',
      moves: ['Slide it shut', 'Leave a gap', 'Open it wide'],
      captions: [
        'The bolt slides home. No light comes in under the door.',
        'Sunlight still reaches the floor through a narrow opening.',
        'The yard is in full view. Sunlight spreads across the floor.',
      ],
      start: 2,
      answer: 0,
      retry:
        'A sound told him that the family news would be private. Could the bolt slide home yet?',
      found: both(
        'أُغْلِقَ الْبَابُ وَبَقِيَتْ أَخْبَارُ الْبَيْتِ بَيْنَ الرَّجُلَيْنِ.',
        'The door is closed. The family news stays between the two men.'
      ),
    },
  ],
  'HRG-24': [
    {
      title: 'What did it refer to?',
      clue: both(
        'ضَعْ أَمَامِي مَا أَرَادَتْ لَمِيسُ أَنْ تَسْتَبْدِلَ بِهِ شَيْئًا جَدِيدًا وَحْدَهُ.',
        'Show just the thing Lamis wanted replaced.'
      ),
      action: 'When she wrote “one like it”, which object did she have in mind?',
      moves: ['Brass only', 'Both together', 'Wool only'],
      captions: [
        'A single brass key lies on the linen.',
        'The key lies beside a loop of blue wool tied to the ring.',
        'A blue woollen cord with three mends, very thin in the middle, lies on its own.',
      ],
      start: 1,
      answer: 2,
      retry: 'What did Lamis fear would break before Thursday?',
      found: both(
        'أَرَادَتْ لَمِيسُ رِبَاطًا جَدِيدًا لِلْمِفْتَاحِ الْقَدِيمِ.',
        'Lamis wanted a new cord for the old key.'
      ),
    },
    {
      title: 'Read the order back',
      clue: both(
        'قِسْ لِي مَا بَيْنَ الْعُقْدَتَيْنِ وَاتْرُكِ الطَّرَفَيْنِ خَارِجَ الْمِقْيَاسِ.',
        'Measure between the knots for me. Leave both loose ends outside the measure.'
      ),
      action: 'Where should the two red pointers go?',
      moves: ['Both loose ends', 'Knot to knot', 'Left end to knot'],
      captions: [
        'The two red pointers reach the loose ends of the cord.',
        'There is a red pointer directly under each knot, with thread sticking out on both sides.',
        'The left pointer reaches the end and the right pointer sits under the nearer knot.',
      ],
      start: 0,
      answer: 1,
      retry: 'A little wool should stick out beyond the measure on the left and on the right.',
      found: both(
        'وَقَفَ كُلُّ طَرَفٍ مِنَ الْمِقْيَاسِ عِنْدَ عُقْدَةٍ.',
        'Each end of the measure stops at a knot.'
      ),
    },
  ],
  'HRG-23': [
    {
      title: 'The innkeeper’s proof',
      clue: both(
        'صُبَّ الْمَاءَ حَتَّى يَذْهَبَ آخِرُ أَثَرٍ لِلْقَدَمِ عَنِ الْحَصِيرَةِ.',
        'Pour until the last footprint disappears from the mat.'
      ),
      action: 'Can you still tell whether the clerk walked here?',
      moves: ['Leave it dry', 'Pour halfway', 'Tip the jug'],
      captions: [
        'Seven dark footprints cross a dusty mat.',
        'A blue pool covers the left end. Three complete prints are still visible on the right.',
        'Water has reached the far end and the pattern of footprints has vanished.',
      ],
      start: 0,
      answer: 2,
      retry: 'The clerk walked all the way across. Check the dry end of the mat.',
      found: both(
        'مَشَى الْكَاتِبُ عَلَى الْحَصِيرَةِ وَمَعَ ذَلِكَ لَا نَرَى أَثَرًا لِقَدَمِهِ.',
        'The clerk walked on this mat and yet we can see no sign of his foot.'
      ),
    },
    {
      title: 'One line at midnight',
      clue: both(
        'أَرِنِي النَّافِذَتَيْنِ حِينَ يَقْرَأُ الْحَارِسَانِ مَعًا آخِرَ سَطْرٍ فِي الدَّفْتَرِ.',
        'Show me the windows while the watchmen read the last entry together.'
      ),
      action: 'Where should the light fall when one man takes over from the other?',
      moves: ['Village side', 'Both sides', 'Mountain side'],
      captions: [
        'Only the window on the left, facing the village, is lit.',
        'Two separate pools of lamplight reach the path to the crossing.',
        'Only the window on the right, facing the mountain, is lit.',
      ],
      start: 2,
      answer: 1,
      retry: 'Rafi keeps his light in place until his companion has heard who is waiting to cross.',
      found: both(
        'يَجْتَمِعُ الضَّوْءَانِ عِنْدَ الْمَمَرِّ حَتَّى يَفْرُغَ الرَّجُلَانِ مِنَ الْقِرَاءَةِ.',
        'Both lights shine at the pass until the two men finish reading.'
      ),
    },
  ],
  'HRG-22': [
    {
      title: 'A piece of blue paper',
      clue: both(
        'غَطِّ مَا كَتَبَهُ صَاحِبُ الدُّكَّانِ وَاتْرُكِ الْمِقَصَّ وَالْخَيْطَ ظَاهِرَيْنِ.',
        'Cover the shopkeeper’s writing. Keep the scissors and thread in sight.'
      ),
      action: 'What was Hamid asking you to keep private?',
      moves: ['By the stool', 'Under the table', 'On the paper stack'],
      captions: [
        'The cover hides the short leg with its red thread. The sheet of shrinking letters is in sight.',
        'The small sheet on the floor is covered. The scissors and the red thread can still be seen.',
        'The scissors disappear under the blue cover. The little sheet under the table remains in full view.',
      ],
      start: 0,
      answer: 1,
      retry: 'The practice sheet blew off the table when the shutters opened.',
      found: both(
        'اِخْتَفَتْ وَرَقَةُ التَّمْرِينِ وَبَقِيَ الْمِقَصُّ وَالْخَيْطُ ظَاهِرَيْنِ.',
        'The exercise sheet disappeared. The scissors and the thread are still visible.'
      ),
    },
    {
      title: 'The two halves of the chair',
      clue: both(
        'ضَعْ تَحْتَ الرَّسْمِ بِطَاقَةً لِكُلِّ يَوْمٍ مِنْ أَيَّامِ الْعَرْضِ.',
        'Place one card under the drawing for each day it may be shown.'
      ),
      action: 'How long did Nawal and her daughter agree to leave the picture here?',
      moves: ['Five days', 'Ten days', 'Seven days'],
      captions: [
        'Five squares of paper are hanging beneath the shared chair.',
        'Ten paper squares fill the length of the sill.',
        'Seven tabs are pinned in a single row beneath the two cushions.',
      ],
      start: 1,
      answer: 2,
      retry: 'Their agreement for the gallery lasts a week. The book is a separate question.',
      found: both(
        'تَبْقَى الصُّورَةُ فِي الرِّوَاقِ سَبْعَةَ أَيَّامٍ ثُمَّ تَعُودُ إِلَى صَاحِبَتَيْهَا.',
        'The picture stays in the gallery for seven days and then goes back to its two makers.'
      ),
    },
  ],
  'HRG-21': [
    {
      title: 'The last stroke',
      clue: both(
        'حَرِّكِ السَّاعَةَ إِلَى اللَّحْظَةِ الَّتِي تَرَكَتْ فِيهَا الْعَبَّارَةُ الرَّصِيفَ.',
        'Move the clock to the instant the ferry left the pier.'
      ),
      action: 'When was the first strip of water visible between the boat and the pier?',
      moves: ['Half past five', 'Six o’clock', 'Quarter past six'],
      captions: [
        'The long hand points down. The ferry is still tied up at the last post.',
        'The long hand points up. There is a small gap between the post and the ferry. The boat has yet to reach the lighthouse.',
        'The long hand points to the right. The green roof is now beyond the lighthouse.',
      ],
      start: 2,
      answer: 1,
      retry: 'Find a time after Idris came on board and before Ruqayya reached the salt store.',
      found: both(
        'مَعَ آخِرِ ضَرْبَةٍ مِنَ الضَّرَبَاتِ السِّتِّ ظَهَرَ الْمَاءُ بَيْنَ الْعَبَّارَةِ وَالرَّصِيفِ.',
        'Water showed between the boat and the pier on the last of the six strokes.'
      ),
    },
    {
      title: 'Two lids, one lighthouse',
      clue: both(
        'أَشِرْ إِلَى سَلَّةِ الدَّفْتَرِ مِنْ غَيْرِ أَنْ تَفْتَحَ غِطَاءَهَا.',
        'Point to the basket with the register without opening the lid.'
      ),
      action: 'Slip back the two little bands. Which handle would Zahir recognise with his thumb?',
      moves: ['Leave both bands on', 'Try the left handle', 'Try the right handle'],
      captions: [
        'Both lids have the same white lighthouse. Blue cloth wraps the middle of each handle.',
        'The pointer is under the left basket. The curve of its handle is smooth. There is a knot beneath the other handle.',
        'The pointer is under the right basket. A raised knot protrudes below its handle. The other one is smooth.',
      ],
      start: 0,
      answer: 2,
      retry: 'The mother made the covers from the same cloth. Feel for a knot beneath the handle.',
      found: both(
        'فِي السَّلَّةِ ذَاتِ الْعُقْدَةِ دَفْتَرُ اللَّيْلِ وَفِي الْأُخْرَى مِلْحٌ لِأَهْلِ الْجَزِيرَةِ.',
        'The basket with the knot holds the night book. The other holds salt for the islanders.'
      ),
    },
  ],
  'HRG-20': [
    {
      title: 'Where the thread crossed',
      clue: both(
        'أَظْهِرْ قُرْصَ النُّورِ كُلَّهُ عَلَى الْبَلَاطِ.',
        'Make the full disc of light visible on the tiles.'
      ),
      action: 'When could Amina see both edges of the disc?',
      moves: ['Cover the pinhole', 'Open the pinhole', 'Lift the curtain'],
      captions: [
        'The cloth hangs over the door. The shutter is covered too. A blue line lies across the dark tiles.',
        'The cloth is down. One beam from the shutter lands on the floor. The blue thread crosses both edges of a bright disc.',
        'Light pours through the open doorway. Part of the disc merges into the patch of daylight.',
      ],
      start: 2,
      answer: 1,
      retry: 'Look for a small patch of light with a dark floor all around it.',
      found: both(
        'وَضَحَتْ حَافَّةُ الْقُرْصِ لَمَّا أَسْدَلْنَا السِّتَارَةَ وَتَرَكْنَا الثُّقْبَ مَفْتُوحًا.',
        'The edge of the disc became clear when we lowered the curtain and left the pinhole open.'
      ),
    },
    {
      title: 'The second knock',
      clue: both(
        'ضَعِ الْحَصَاةَ حَيْثُ تَمْنَعُ اللَّوْحَيْنِ مِنَ التَّلَاقِي.',
        'Place the pebble where it will keep the boards apart.'
      ),
      action: 'Look at the narrow edges to the right. Can you take away the second tap?',
      moves: ['Left of the pair', 'Between them', 'Right of the pair'],
      captions: [
        'The pebble lies on the left. The split board leans to the right until its top touches the other board.',
        'The pebble rests between the two edges. Both boards stand upright. There is a gap at the top.',
        'The pebble sits to the right of both boards. The two top edges touch again.',
      ],
      start: 0,
      answer: 1,
      retry: 'It is the cracked board that falls against its neighbour. Keep it standing upright.',
      found: both(
        'بَقِيَ اللَّوْحُ الْمَشْقُوقُ فِي مَكَانِهِ فَلَمْ نَسْمَعْ غَيْرَ ضَرْبَةٍ وَاحِدَةٍ.',
        'The split board stayed in place. We heard only one tap.'
      ),
    },
  ],
  'HRG-19': [
    {
      title: 'Sahar’s rule',
      clue: both(
        'ضَعِ الْمِسْطَرَةَ عِنْدَ الدَّرَجَةِ الَّتِي تَزِيدُ عَلَى الْعَلَامَةِ الْحَمْرَاءِ بِعَرْضِ إِصْبَعَيْنِ.',
        'Set the rule beside the rise that goes two fingers past the red mark.'
      ),
      action: 'Each division is one finger. Which rise is higher than the other two?',
      moves: ['The first step', 'The middle step', 'The top step'],
      captions: [
        'The rule rests on the ground. Four divisions reach the first step, exactly at the red line.',
        'The foot of the rule sits on the first stone. The middle step meets the line at four.',
        'The foot of the rule sits on the middle stone. The top edge meets the sixth division.',
      ],
      start: 0,
      answer: 2,
      retry: 'Start at the foot of the rule. Count the two short blue marks above the red line.',
      found: both(
        'تَسَاوَتِ الدَّرَجَتَانِ الْأُولَى وَالثَّانِيَةُ وَزَادَتِ الثَّالِثَةُ عَلَيْهِمَا بِعَرْضِ إِصْبَعَيْنِ.',
        'The first two rises are equal. The third is two fingers higher.'
      ),
    },
    {
      title: 'The gate pass',
      clue: both(
        'حَرِّكِ الْمِقْبَضَيْنِ حَتَّى تَظْهَرَ الْوَرَقَةُ فَوْقَ الْمِسْمَارِ.',
        'Move the handles until the paper shows above the pin.'
      ),
      action:
        'Can you put the blue paper higher than the pin while the maker’s mark remains visible?',
      moves: ['Spread them wide', 'Lift the ends', 'Fold them in'],
      captions: [
        'The handles point out to the sides. Three lines of writing show level with the pin.',
        'Both ends tilt up. The square of paper sits above the pin. The copper ring and the drop are visible.',
        'The ends come in towards the painted ring. The ring and drop show. The note is underneath.',
      ],
      start: 2,
      answer: 1,
      retry: 'Look for the round gold pin on the right and the lowest line on the pass.',
      found: both(
        'ظَهَرَتِ الْوَرَقَةُ فَوْقَ الْمِسْمَارِ حِينَ رَفَعْنَا طَرَفَيِ الْمِقْبَضَيْنِ.',
        'The paper appeared above the pin when we raised the ends of the handles.'
      ),
    },
  ],
  'HRG-18': [
    {
      title: 'The little ship',
      clue: both(
        'حَرِّكْ وَرَقَةَ نُورَةَ حَتَّى تَتِمَّ الدَّائِرَةُ الْحَمْرَاءُ.',
        'Move Nura’s slip until the red circle is complete.'
      ),
      action: 'Where do the two halves belong?',
      moves: ['Up one step', 'In line', 'Down one step'],
      captions: [
        'The number on the right is high. The two pieces of the boat sit at different heights.',
        'Both numbers are level. A sail and a hull appear inside a single red circle.',
        'The half with the blue thread is low. The bottom of the hull has split in two.',
      ],
      start: 2,
      answer: 1,
      retry: 'Watch where the red lines meet, just above the sail and below the water.',
      found: both(
        'ظَهَرَ قَارِبٌ فِي وَسَطِ الْخَتْمِ وَعَلَى جَانِبَيْهِ الرَّقْمُ نَفْسُهُ.',
        'A boat appears inside the seal with the same number on either side.'
      ),
    },
    {
      title: 'The three openings',
      clue: both(
        'ضَعِ النِّصْفَ الَّذِي لَا ثُقْبَ فِيهِ مَعَ أَمْثَالِهِ.',
        'Put the half that has no hole with others like it.'
      ),
      action: 'Which opening holds the parts Mahmud keeps after each sale?',
      moves: ['To the left', 'In the middle', 'To the right'],
      captions: [
        'You are holding a single slip beneath a picture of a half with a toothed edge.',
        'The picture above the opening shows a whole sheet with the red seal in the middle.',
        'The picture shows two separate slips with a red cross through the pair.',
      ],
      start: 1,
      answer: 0,
      retry:
        'Mahmud has just sold a place. One half is on its way to the ship. Which picture matches the piece still in his hand?',
      found: both(
        'بَقِيَ نِصْفُ الْوَرَقَةِ فِي الصُّنْدُوقِ وَسَافَرَ النِّصْفُ الْآخَرُ.',
        'One half stayed in the box and the other travelled.'
      ),
    },
  ],
  'HRG-17': [
    {
      title: 'A shirt on the hill',
      clue: both(
        'اِرْفَعْ آخِرَ عُقْدَةٍ حَتَّى تَكُونَ بِحِذَاءِ الْأُولَى.',
        'Raise the last knot until it is level with the first.'
      ),
      action: 'When would Rabi ask the party to turn back?',
      moves: ['Still air', 'A little wind', 'A strong wind'],
      captions: [
        'The white cloth hangs beside the post. The fourth knot almost touches the rock.',
        'The fourth knot rises halfway towards the height of the first. The strip slopes down over the trees.',
        'The cloth stretches out above the mill. The last knot is as high as the one by the post.',
      ],
      start: 1,
      answer: 2,
      retry: 'Compare the two ends of the strip. Ignore the smoke down in the village.',
      found: both(
        'تَسْكُنُ الرِّيحُ فِي الدَّارِ وَتَشْتَدُّ عِنْدَ الْمَمَرِّ.',
        'The air is still in the yard. The wind is strong by the pass.'
      ),
    },
    {
      title: 'One last turn',
      clue: both(
        'ضَعِ الْعُودَ عَلَى النُّقْطَةِ الزَّرْقَاءِ وَاتْرُكْ لِلْحَبِّ مَكَانًا.',
        'Put the handle on the blue dot and leave room for the grain.'
      ),
      action: 'Where did the boy mean to put the handle?',
      moves: ['Left rim', 'In the middle', 'Right rim'],
      captions: [
        'The handle stands on the left of the stone. A spot of blue paint shows on the other side.',
        'The handle fills the hole in the middle. The painted spot sits to its right.',
        'The handle covers the painted spot on the right. You can still see wheat through the middle of the stone.',
      ],
      start: 0,
      answer: 2,
      retry: 'Leave the middle open. Find the little pool of blue before you move the handle.',
      found: both(
        'يَدُورُ الْحَجَرُ وَتَسْقُطُ الْحَبَّاتُ فِي الثُّقْبِ.',
        'The wheel turns and the grains fall into the hole.'
      ),
    },
  ],
  'HRG-16': [
    {
      title: 'A drawing at the window',
      clue: both(
        'ضَعِ الرَّسْمَ تَحْتَ الْمِقْلَاةِ ذَاتِ الثُّقْبَيْنِ الْمُتَقَارِبَيْنِ.',
        'Slip the drawing under the pan with the two holes close together.'
      ),
      action: 'Which pan was the present?',
      moves: ['Under the left pan', 'In between', 'Under the right pan'],
      captions: [
        'The copper comes to the edge of the circle. Two nails nearly touch on the long grip.',
        'The middle of the circle shows between the pans. A nail hole peeps out beside the smaller pan.',
        'The smaller pan sits in a larger circle. One nail is far from the other.',
      ],
      start: 1,
      answer: 0,
      retry: 'Look at the two dots on the wood. Only one pair sits close enough.',
      found: both(
        'مَالَ أَحَدُ الْمِسْمَارَيْنِ نَحْوَ الْآخَرِ.',
        'One of the nails leans towards the other.'
      ),
    },
    {
      title: 'One thumb short',
      clue: both(
        'اُتْرُكِ الثُّقْبَيْنِ فِي مَكَانَيْهِمَا وَانْقُلِ الْحُفْرَةَ إِلَى الْيَمِينِ.',
        'Leave the holes where they are and move the hollow to the right.'
      ),
      action: 'How will the new handle fit Suad’s left hand?',
      moves: ['Left edge', 'Middle', 'Right edge'],
      captions: [
        'Both hollows sit on the left, beside the long stripe of light on the wood.',
        'The fresh hollow is directly below the nails on the new handle.',
        'The thumb rests face away from each other. On the new handle the hollow meets the right edge.',
      ],
      start: 0,
      answer: 2,
      retry:
        'Suad holds her pan in the other hand. The new thumbprint goes across from the old one.',
      found: both(
        'تَرْفَعُ سُعَادُ الْمِقْلَاةَ بِيَدِهَا الْيُسْرَى.',
        'Suad lifts the pan with her left hand.'
      ),
    },
  ],
  'HRG-15': [
    {
      title: 'Two lights in a cup',
      clue: both(
        'ضَعِ الْكَأْسَ فِي مَوْضِعٍ يَتَّصِلُ بِالنَّوْلِ عَنْ طَرِيقِ الْعَمُودِ.',
        'Put the cup somewhere connected to the loom through the post.'
      ),
      action: 'Where can Harith see the two taps?',
      moves: ['Tall stool', 'Low stool', 'Shelf'],
      captions: [
        'A single level streak of light shows in the cup on the tall stool by the door.',
        'On the low stool the light makes a single line. The stool stands free on the rug.',
        'The shelf is fixed to the post beside the loom cord. The water jumps and the light divides.',
      ],
      start: 0,
      answer: 2,
      retry: 'Look for a piece of wood attached to the same post as the rope.',
      found: both(
        'تَحَرَّكَ الْمَاءُ عَلَى الرَّفِّ. فَلْنُجَرِّبْ قَاعِدَةً أُخْرَى لِلنَّوْلِ.',
        'The water moved on the shelf. Let’s try another base for the loom.'
      ),
    },
    {
      title: 'Six blankets for two carts',
      clue: both(
        'ضَعْ فِي الْعَرَبَةِ الْأُولَى غِطَاءً لِكُلِّ وَاحِدٍ مِنَ الرَّجُلَيْنِ، وَدَعِ الْبَاقِيَ لِلثَّانِيَةِ.',
        'Put one blanket for each of the two men in the first cart. Leave the rest for the second.'
      ),
      action: 'Which load crosses the bridge before sunrise?',
      moves: ['Two and four', 'Three and three', 'Four and two'],
      captions: [
        'The cart marked with one bar carries two blankets. Four stay in the cart with two bars.',
        'Three on each cart. A third blanket is balanced on the first two.',
        'Four blankets on the first cart, two on the second cart.',
      ],
      start: 1,
      answer: 0,
      retry:
        'The two men going to the mountain need one each. The other four blankets will stay in the valley.',
      found: both(
        'يَخْرُجُ غِطَاءَانِ قَبْلَ الشُّرُوقِ وَتَبْقَى أَرْبَعَةٌ فِي الْوَادِي.',
        'Two blankets leave before sunrise. Four remain in the valley.'
      ),
    },
  ],
  'HRG-14': [
    {
      title: 'Where the letter went',
      clue: both(
        'عَلِّقِ اللَّوْحَ فِي الْمَوْضِعِ الَّذِي رَأَتْهُ فِيهِ ثُرَيَّا قَبْلَ شِرَاءِ الصَّمْغِ.',
        'Hang the board where Thurayya saw it before she went to buy glue.'
      ),
      action: 'Which door received the order?',
      moves: ['Striped awning', 'Between the shops', 'Blue awning'],
      captions: [
        'The picture of the plane hangs at the left shop above the real plane.',
        'The picture hangs between the two doors. The alley runs underneath it.',
        'The sign hangs on the right over the open saw. The tool in the picture is a plane.',
      ],
      start: 1,
      answer: 2,
      retry:
        'The builder moved the board to the middle on her way back. Where was it on her way in?',
      found: both(
        'دَخَلَ الطَّلَبُ مِنْ بَابِ مَاهِرٍ وَهُوَ مَكْتُوبٌ إِلَى صَالِحٍ.',
        'The order came in through Mahir’s door, addressed to Salih.'
      ),
    },
    {
      title: 'Room for the teacher’s knees',
      clue: both(
        'حَرِّكِ الرَّكِيزَتَيْنِ مَعًا حَتَّى يَصِيرَ كُلُّ وَتِدٍ تَحْتَ ثُقْبِهِ.',
        'Move the trestles together until each peg is under its socket.'
      ),
      action: 'Slide the joined legs under the suspended board.',
      moves: ['Far left', 'One step across', 'Far right'],
      captions: [
        'Both pairs of pegs are to the left of the holes. Most of the board is on the right.',
        'Each pair of pegs is directly beneath two sockets. There is extra space at the right end.',
        'The pegs are too far right. The board projects further past the legs on the left.',
      ],
      start: 2,
      answer: 1,
      retry:
        'The top hangs still in two straps. Move the legs until the four pale tips line up with the dark notches.',
      found: both(
        'اِتَّفَقَتْ مَوَاضِعُ الْأَوْتَادِ وَالثُّقُوبِ وَبَقِيَ عَنِ الْيَمِينِ مَكَانٌ لِلْمُعَلِّمِ.',
        'The pegs match the holes. There is still room for the teacher on the right.'
      ),
    },
  ],
  'HRG-13': [
    {
      title: 'At the edge of the wax',
      clue: both(
        'ضَعِ الْمِصْبَاحَ عِنْدَ حَافَّةِ اللَّوْحِ وَانْظُرْ إِلَى الشَّمْعِ قُرْبَ الثُّقْبِ.',
        'Put the lamp at the edge of the tablet. Look at the wax by the hole.'
      ),
      action: 'Move the lamp so the marks throw a shadow.',
      moves: ['Hang it above', 'Beside the book', 'On the sill'],
      captions: [
        'The lamp hangs from its chain high above the table. The wax is bright and even.',
        'The flame is level with the wax on the left. Dark scratches lead away from a small round hole.',
        'At the far end of the sill a little pool of light falls on the pens. The wax looks smooth.',
      ],
      start: 0,
      answer: 1,
      retry:
        'You want the light to skim the surface of the tablet. The blue book lies on the same desk.',
      found: both(
        'نَرَى أَثَرَ الْعُودِ وَلَا نَعْرِفُ مَنْ أَمْسَكَ بِهِ.',
        'We can see the mark of the stick. We cannot tell who held it.'
      ),
    },
    {
      title: 'An almond for the crossing',
      clue: both(
        'سِرْ مِنْ بَابِ الْمَخْزَنِ نَحْوَ الدَّرَجِ وَضَعِ الْحَبْلَ فِي الْقَارِبِ الَّذِي بَعْدَ الْقَارِبِ ذِي الشِّرَاعِ الْأَحْمَرِ.',
        'Start at the store door and head for the steps. Put the rope in the boat after the one with the red sail.'
      ),
      action: 'Where should the cart stop for the second delivery?',
      moves: ['By the store', 'In the middle', 'By the steps'],
      captions: [
        'The cart stands by the white sail. From here the next sail is red and the last is blue.',
        'By the red sail, the store and white sail are to the left. The blue sail and the steps are on the right.',
        'The cart passes the red sail and comes to the blue sail at the foot of the steps.',
      ],
      start: 1,
      answer: 2,
      retry:
        'Read beyond the name of the colour. Picture yourself walking from the store on the left towards the steps on the right.',
      found: both(
        'وَصَلَتِ اللَّوْزَةُ مَعَ الْحَبْلِ إِلَى الْقَارِبِ الْأَخِيرِ.',
        'The almond came to the last boat along with the rope.'
      ),
    },
  ],
  'HRG-12': [
    {
      title: 'Two blue gates',
      clue: both(
        'اُخْرُجْ مِنَ الْمَدْرَسَةِ وَاعْبُرِ الْقَنْطَرَةَ ثُمَّ الْتَفِتْ عَنْ يَمِينِكَ.',
        'Leave the school, cross the bridge and look to your right.'
      ),
      action: 'Put the last jug at the gate Sawsan meant.',
      moves: ['Back from the oven', 'From school, turn right', 'From school, turn left'],
      captions: [
        'Coming from the bakery, the arrows point left across the bridge. A right turn leads up to yellow roses.',
        'Coming from the book at school, the arrows point right. Turn down to the blue gate beside a mulberry tree and white flowers.',
        'From school, cross towards the right and turn up to the oven. There is a row of loaves here.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Stand where the traveller stands. His right hand points down the picture when he is walking from the book towards the oven.',
      found: both(
        'سَقَى عَادِلٌ الْوَرْدَ سَنَةً كَامِلَةً وَهُوَ يَحْسَبُ أَنَّهُ يَسْقِي غِرَاسَ الْبَنَاتِ.',
        'For a whole year Adil watered the roses thinking they were the girls’ plants.'
      ),
    },
    {
      title: 'The three windows',
      clue: both(
        'تُفْتَحُ النَّافِذَةُ الْوُسْطَى إِلَى الْخَارِجِ فَاتْرُكُوا أَمَامَهَا مَكَانَيْنِ خَالِيَيْنِ.',
        'The middle window opens outwards. Leave the two places in front of it free.'
      ),
      action: 'Make room for the shutters and put the spare roses in Hiba’s basket.',
      moves: ['Fill every space', 'Keep the ends', 'Keep the middle'],
      captions: [
        'Four pots on every shelf. A pair of shutters on the middle shelf opens out against two pots. The basket is empty.',
        'Four on either side, one at each end of the middle shelf. Both shutters are clear. Two pots in the basket.',
        'Two pots still stand in the path of the shutters. The ends are bare. Two pots have gone into the basket.',
      ],
      start: 2,
      answer: 1,
      retry: 'It is the position of the gap that matters. The middle two places must stay clear.',
      found: both(
        'بَقِيَ عَلَى الرُّفُوفِ عَشَرَةُ أُصُصٍ وَحَمَلَتْ هِبَةُ اثْنَيْنِ إِلَى الْمَخْبَزِ.',
        'Ten pots on the shelves and two for Hiba to carry to the bakery.'
      ),
    },
  ],
  'HRG-11': [
    {
      title: 'Pomegranate Lane',
      clue: both(
        'أَمَامَ بَابِ الْمُعَلِّمَةِ دَرَجَةٌ وَاحِدَةٌ وَأَمَامَ بَابِ هَنَاءَ بِنْتِ سَلِيمٍ دَرَجَتَانِ.',
        'One step at the teacher’s door. Two at the door of Hana, Salim’s daughter.'
      ),
      action: 'Where should Jamil have left the parcel for Salim’s daughter?',
      moves: ['Left door', 'Under the awning', 'Right door'],
      captions: [
        'The parcel waits at a blue door. There is one step between the door and the street.',
        'The parcel is in front of a green gown and some cloth. The shop opens straight onto the street.',
        'Above the parcel there is a broad step, then a narrower step, then a dark red door.',
      ],
      start: 0,
      answer: 2,
      retry: 'The green gown hangs between the houses. Count the steps at each door.',
      found: both(
        'وَجَدَتْ هَنَاءُ بِنْتُ سَلِيمٍ جَارَتَهَا عَلَى الدَّرَجَةِ الثَّانِيَةِ.',
        'Hana, Salim’s daughter, found her neighbour on the second step.'
      ),
    },
    {
      title: 'The flat of the pen',
      clue: both(
        'لِلتَّمْرِ نُقْطَةٌ وَلِلَّوْزِ نُقْطَتَانِ وَلِلْبُرْتُقَالِ ثَلَاثُ نُقَطٍ.',
        'One dot for dates, two for almonds, three for orange.'
      ),
      action: 'Which paper had held the orange cake? Lift a fold with the end of the pen.',
      moves: ['First case', 'Blue line', 'Honey stain'],
      captions: [
        'The edge of the first case lies flat. A single dot shows. The next two cases still have a fold.',
        'The second paper opens out. It has a long blue pen stroke and one dot on its edge.',
        'The honey comes loose. Three dots show along the open edge of the last paper.',
      ],
      start: 1,
      answer: 2,
      retry: 'Count the dots at the edge. The pupil made the long line when he tried his pen.',
      found: both(
        'أَكَلَ الصِّبْيَانُ كَعْكَتَيْنِ بِالتَّمْرِ وَوَاحِدَةً بِالْبُرْتُقَالِ، وَبَقِيَ كَعْكُ اللَّوْزِ كُلُّهُ.',
        'The boys ate two date cakes and one orange cake. All the almond cakes were left.'
      ),
    },
  ],
  'HRG-10': [
    {
      title: 'The old drawing',
      clue: both(
        'جَلَسَتْ وَفَاءُ مُقَابِلَ الْمَطْبَخِ وَكَانَ خَالُهَا قَدْ جَلَسَ عِنْدَ بَابِهِ.',
        'Wafa sat opposite the kitchen. Her uncle had sat at its door.'
      ),
      action: 'Turn the left plan until the kitchen key and window agree with Wafa’s drawing.',
      moves: ['Leave it', 'Quarter turn', 'Half turn'],
      captions: [
        'Left sheet, key at the bottom and window on the left. Right sheet, key at the top and window on the right.',
        'The old key is on the left. Its window is at the top. Wafa’s key is at the top and her window is on the right.',
        'Both keys are at the top, both windows on the right. The ink circle falls where the well is, by the tree without fruit.',
      ],
      start: 0,
      answer: 2,
      retry: 'The two steps face each other. Align the kitchen keys first, then check the windows.',
      found: both(
        'وَقَعَتِ الدَّائِرَةُ فِي مَوْضِعِ الْبِئْرِ إِلَى جَانِبِ الشَّجَرَةِ الَّتِي لَا ثَمَرَ عَلَيْهَا.',
        'The circle fell on the well beside the tree without any fruit.'
      ),
    },
    {
      title: 'Hind’s four tokens',
      clue: both(
        'دِرْهَمَانِ عَنْ كُلِّ يَوْمٍ وَقَدْ أَخَذَ الْأَخَوَانِ ثَلَاثَةَ دَرَاهِمَ.',
        'Two dirhams for each day. The brothers have already taken three dirhams.'
      ),
      action: 'Give the brothers the rest of their pay for four days at the dry well.',
      moves: ['Give three', 'Give eight', 'Give five'],
      captions: [
        'The wood shows three ink dots and three new coins. Two empty spaces on the fourth piece. Three empty spaces by the fish.',
        'Three ink dots and five coins together fill the wood. Three more coins sit beside the fish.',
        'The four wooden pieces are full. Three ink dots, then five coins. No coins beside the fish.',
      ],
      start: 1,
      answer: 2,
      retry: 'Ink means already paid. The three fish only count if the brothers found water.',
      found: both(
        'ثَلَاثَةٌ وَخَمْسَةٌ تِلْكَ ثَمَانِيَةُ دَرَاهِمَ عَنْ أَرْبَعَةِ أَيَّامٍ.',
        'Three and five make eight dirhams for four days.'
      ),
    },
  ],
  'HRG-09': [
    {
      title: 'Two brown boxes',
      clue: both(
        'مَا ظَنَّهُ خَلَفٌ بَكَرَةً ثَالِثَةً كَانَ عُقْدَةً فِي حَبْلٍ.',
        'What Khalaf thought was a third reel was a knot in a cord.'
      ),
      action: 'Find the box where Khalaf put the letter.',
      moves: ['First door', 'By the oven', 'End of the lane'],
      captions: [
        'Two reels of blue thread and a blue knot hang over the door. The scissors on the brown box are closed.',
        'Two loaves hang above a hot oven. There is no box here.',
        'Three reels of blue thread hang above the door. The scissors on the brown box are open.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Khalaf was saying “two loaves and two reels” all the way down the lane. How many real reels can you see?',
      found: both(
        'وَضَعَ خَلَفٌ الرِّسَالَةَ فِي صُنْدُوقِ أَسْمَاءَ عِنْدَ الْبَابِ الْأَوَّلِ.',
        'Khalaf put the letter in Asma’s box at the first door.'
      ),
    },
    {
      title: 'Six flowers',
      clue: both(
        'فِي طَرَفِ الْخَيْطِ عُقْدَةٌ صَغِيرَةٌ عِنْدَ أَوَّلِ زَهْرَةٍ.',
        'There is a little knot in the end of the thread by the first flower.'
      ),
      action: 'Try a thread on the sample. Lift the whole band away for washing.',
      moves: ['Between flowers', 'Under the band', 'At the last stem'],
      captions: [
        'The long blue thread draws the six flowers together. The cotton stays attached.',
        'The yellow thread slips out of its six holes. The flowers lift away together, leaving plain cotton.',
        'The green stem draws straight under the last flower. The thread under all six is still in place.',
      ],
      start: 0,
      answer: 1,
      retry: 'Look for long stitches running in and out of the dress, underneath the flowers.',
      found: both(
        'اِنْفَصَلَ الشَّرِيطُ عَنِ الثَّوْبِ وَبَقِيَتِ الْأَزْهَارُ السِّتَّةُ فِي مَكَانِهَا.',
        'The band came away from the dress and all six flowers stayed in place.'
      ),
    },
  ],
  'HRG-08': [
    {
      title: 'Sun on the dial',
      clue: both(
        'لِلطَّرَفِ الْقَصِيرِ حَلَقَاتٌ خَاصَّةٌ بِهِ.',
        'The short end has its own set of rings.'
      ),
      action: 'Make the shadow visible while keeping all four benches covered.',
      moves: ['Full roof', 'Roll past pillar', 'Stop at pillar'],
      captions: [
        'The four stacks of paper sit in shade. So does the whole dial. No line of shadow marks the hour.',
        'Two stacks remain covered. Two are sunlit. The upright casts a shadow across the dial.',
        'The cloth ends at the pillar. All four stacks are in shade. A narrow shadow cuts across the sunlit dial.',
      ],
      start: 0,
      answer: 2,
      retry:
        'The last pillar stands between the fourth bench and the dial. What happens if you only move the short piece?',
      found: both(
        'بَقِيَ الْوَرَقُ فِي الظِّلِّ وَعَادَ ضَوْءُ الشَّمْسِ إِلَى الْمِزْوَلَةِ.',
        'The paper stayed in shade and sunshine returned to the dial.'
      ),
    },
    {
      title: 'An empty inkpot',
      clue: both(
        'لِلْكَأْسِ عُرْوَةٌ عَنِ الْيَمِينِ وَقَاعُهَا نَاقِصٌ.',
        'The cup has a handle on the right and a piece missing from the base.'
      ),
      action: 'Turn the page towards the light until you can see the fourth stamp.',
      moves: ['By the gap', 'Under the window', 'Shutters closed'],
      captions: [
        'Light falls across the paper from one side. A shallow cup mark appears after the boat. Its handle is on the right, with a gap in the base below it.',
        'Light falls from above. Mint, key, boat. The book has space for ten names in each of four groups.',
        'Dark bars fall across the book. There are traces of blue ink in three places.',
      ],
      start: 1,
      answer: 0,
      retry: 'Let the edge of the impression cast a shadow. Look for light coming from one side.',
      found: both(
        'مَسَّ الْخَاتَمُ الْوَرَقَةَ. فَمَنْ رَأَى الْعَشَرَةَ مَعًا؟',
        'The stamp touched the page. Who saw all ten people together?'
      ),
    },
  ],
  'HRG-07': [
    {
      title: 'A sliver of yellow',
      clue: both(
        'لَمْ أَرَ مِنَ الصُّرَّةِ الصَّفْرَاءِ إِلَّا طَرَفَ الْقُمَاشِ.',
        'All I saw of the yellow parcel was a corner of the cloth.'
      ),
      action: 'Where could Faraj see a second parcel without seeing the name on it?',
      moves: ['Stand still', 'Lean left', 'By the milk'],
      captions: [
        'A blue parcel with a round ticket rests beside the milk. Only the brass pan is visible to the right.',
        'Three bright stitches peep out from behind the scale pan. A single ticket shows on the blue cloth.',
        'Two round tickets are visible. The names match. A line of yellow stitches runs under one of them.',
      ],
      start: 0,
      answer: 1,
      retry: 'One ticket must be visible. Can you see a little bit of the other cloth as well?',
      found: both(
        'ظَهَرَ طَرَفُ الْقُمَاشِ وَبَقِيَ الِاسْمُ خَلْفَ كِفَّةِ الْمِيزَانِ.',
        'The edge appeared. The name stayed behind the pan.'
      ),
    },
    {
      title: 'A lamp and a sheaf',
      clue: both(
        'رَسَمْتُ بَابَ الْحَظِيرَةِ عَنْ يَسَارِ حُزْمَةِ التِّبْنِ.',
        'I drew the pen gate to the left of the sheaf of straw.'
      ),
      action: 'Place Hisham’s cut so each parcel gets a whole drawing.',
      moves: ['Left mark', 'Middle mark', 'Right mark'],
      captions: [
        'The cut crosses the three boards to the right of the little red lamp.',
        'The cut runs between the far gatepost and the ends of the straw. One picture is on each side.',
        'The cut runs through the right half of the sheaf. Its green binding is on the left with the gate.',
      ],
      start: 2,
      answer: 1,
      retry:
        'Keep all three boards with the lamp. Keep both ends of the straw with the green band.',
      found: both(
        'لِكُلِّ صُرَّةٍ صُورَةٌ. لَنْ يَحْتَاجَ فَرَجٌ إِلَى مَعْرِفَةِ الْأَلْوَانِ.',
        'One picture apiece. Faraj will no longer need to know the colour code.'
      ),
    },
  ],
  'HRG-06': [
    {
      title: 'The coins for the bread',
      clue: both(
        'أَخْفَيْتُ الدِّرْهَمَيْنِ تَحْتَ طَرَفِ مِنْدِيلِي.',
        'I hid the two dirhams under a corner of my handkerchief.'
      ),
      action: 'Where can you still see both coins after the noise?',
      moves: ['By the wheel', 'On the door', 'In the basket'],
      captions: [
        'A pair of tracks and three pale stones lie in the dust beside the wheel.',
        'A single metal ring hangs inside the door. There is a little scratch on one side.',
        'One corner of a white handkerchief lifts. Two silver coins lie under it, touching at the edges.',
      ],
      start: 0,
      answer: 2,
      retry: 'Yusra never heard a coin roll. Try looking higher on the cart.',
      found: both(
        'بَقِيَ الدِّرْهَمَانِ فِي السَّلَّةِ. فَمَا الَّذِي رَنَّ؟',
        'Both coins stayed in the basket. What made the ringing sound?'
      ),
    },
    {
      title: 'The tip of the crescent',
      clue: both(
        'يَلْتَقِي أَثَرَانِ لَامِعَانِ ثُمَّ تَبْتَعِدُ الْحَلْقَةُ.',
        'Two bright marks meet. Then the ring moves away.'
      ),
      action: 'Move the door slowly. Find the moment when two pieces of brass touch.',
      moves: ['Just opening', 'Halfway', 'Fully open'],
      captions: [
        'The ring catches the very tip of the brass crescent. Two lines of polished metal meet.',
        'A narrow strip of wood shows between the ring and the crescent on the new shelf.',
        'The ring falls against the door, well clear of the shelf. The second sound is a soft knock.',
      ],
      start: 2,
      answer: 0,
      retry:
        'Look at the curved piece on the shelf. At which angle can the ring reach as far as its tip?',
      found: both(
        'عَرَفْنَا مَصْدَرَ الصَّوْتِ. وَلَمْ نَعْرِفْ بَعْدُ مَا أَخَافَ فَرِيدَةَ.',
        'We know where the sound came from. We still don’t know what frightened Farida.'
      ),
    },
  ],
  'HRG-05': [
    {
      title: 'The book and the open box',
      clue: both(
        'خَرَجَ الصِّغَارُ مِنْ مَدْرَسَتِهِمْ وَبَدَأَ دَرْسُ النِّجَارَةِ.',
        'The children left school and the carpentry lesson began.'
      ),
      action: 'Find the hour when the two classes changed over. The open box marks the workshop.',
      moves: ['Morning', 'Midday', 'Late afternoon'],
      captions: [
        'The shadow points right. The books are open. The long table stands empty at the workshop.',
        'The sun is high. The shadow is shortest and a wooden box stands on the long table.',
        'The shadow points left. The workshop is empty and the table has come across the lane.',
      ],
      start: 0,
      answer: 1,
      retry:
        'Bashir’s pupils need the table to study their first box. Has it reached the other side yet?',
      found: both(
        'تَغَيَّرَ مَوْعِدُ دَرْسِ النِّجَارَةِ مُنْذُ الرَّبِيعِ.',
        'The time of the carpentry lesson changed in spring.'
      ),
    },
    {
      title: 'Rafi’s little captain',
      clue: both(
        'تَوَقَّفَ الْمَرْكَبُ عِنْدَ أَوَّلِ قَرْيَةٍ بَعْدَ الْجَبَلِ.',
        'The boat stopped at the first village after the mountain.'
      ),
      action: 'Show the reader where Rafi wants the boat to wait as each village is named.',
      moves: ['First village', 'By the mountain', 'At sea'],
      captions: [
        'The boat has turned the first bend in the river, just below the first few houses.',
        'The boat is at the foot of the mountain. All the villages lie ahead.',
        'The boat has crossed the mended strip and reached open water.',
      ],
      start: 2,
      answer: 0,
      retry: 'Move back along the blue thread. At the mountains the journey has only just begun.',
      found: both(
        'تَسِيرُ السَّفِينَةُ عَلَى قَدْرِ مَا يَقْرَأُ الْوَلَدُ.',
        'The boat moves at the pace of the child’s reading.'
      ),
    },
  ],
  'INQ-01': [
    {
      title: 'Buthayna’s little brush',
      clue: both(
        'تَحْتَ التُّرَابِ خَطٌّ أَبْيَضُ يَدُورُ حَوْلَ زَاوِيَةٍ.',
        'Under the dust a white line turns a corner.'
      ),
      action: 'Use Salim’s stone to find what Buthayna saw.',
      moves: ['By the trunk', 'Roll the stone', 'Sweep the dust'],
      captions: [
        'Salim’s marked stone rests at the foot of the fifth tree.',
        'It rolls into a hollow between two red stones. The brush is just above it.',
        'A corner of blue tile shows above the pebble. A white line turns along both edges.',
      ],
      start: 0,
      answer: 2,
      retry: 'Follow the stone, then try the brush in the little hollow.',
      found: both(
        'بَانَتْ زَاوِيَةُ بَلَاطَةٍ زَرْقَاءَ بَيْنَ حَجَرَيْنِ أَحْمَرَيْنِ.',
        'The corner of a blue tile appeared between two red stones.'
      ),
    },
    {
      title: 'Two loops and a row of pegs',
      clue: both(
        'عِنْدَ كُلِّ وَتِدٍ عُقْدَةٌ إِلَّا الْأَوَّلَ وَالْأَخِيرَ.',
        'There is a knot at every peg except the first and last.'
      ),
      action: 'Keep the end loops where they are. Set the knots to match Safiyya’s account.',
      moves: ['Six knots', 'Seven knots', 'Eight knots'],
      captions: [
        'Two loops and six red threads. The nearest knots fall just short of the middle peg.',
        'The seven red threads sit against seven blue pegs. The end pegs each have a loop.',
        'Eight red threads. The middle peg stands in a gap between the two central knots.',
      ],
      start: 2,
      answer: 1,
      retry: 'Count the two loops as well as the knots. Nine pegs in all.',
      found: both(
        'بَيْنَ الْعُرْوَتَيْنِ سَبْعُ عُقَدٍ وَثَمَانِي مَسَافَاتٍ.',
        'Between the loops are seven knots and eight gaps.'
      ),
    },
    {
      title: 'Khalaf’s nine beans',
      clue: both(
        'كَانَ الْخَامِسُ أَبْعَدَ الثَّلَاثَةِ عَنِ الدَّرَجِ.',
        'The fifth was the farthest of the three from the steps.'
      ),
      action: 'Move three beans as Khalaf saw his father move the pegs.',
      moves: ['In a row', 'Middle farther', 'Sides farther'],
      captions: [
        'All nine beans lie along the straight dotted line.',
        'Four and six move a little towards you. Five moves twice as far.',
        'Four and six move towards you twice as far as five.',
      ],
      start: 0,
      answer: 1,
      retry:
        'The wooden steps are at the top. Look for one bean closer to you than all the others.',
      found: both(
        'بَقِيَتْ سِتَّةُ أَوْتَادٍ فِي مَوَاضِعِهَا الْأُولَى.',
        'Six pegs stayed where Maryam had put them.'
      ),
    },
    {
      title: 'Under the brass weights',
      clue: both(
        'خَلْفَ الْوَرَقَةِ نِصْفُ دَائِرَةٍ وَثَلَاثَةُ خُطُوطٍ.',
        'On the back of the sheet there is a half circle and three lines.'
      ),
      action: 'Hold the farm record flat so that Huda can see Maryam’s whole sketch.',
      moves: ['Front', 'Turn it over', 'Open the fold'],
      captions: [
        'The sealed receipt. Nine offshoots and the marks from counting them.',
        'Two ends of an ink line. The turned-up edge covers the rest.',
        'Three small strokes inside a half circle. Below them two pairs of tracks pass each other.',
      ],
      start: 0,
      answer: 2,
      retry: 'Look underneath. Huda needs to see the whole curved line, including the lowest part.',
      found: both(
        'طَلَبَتْ مَرْيَمُ مَمَرًّا يَسَعُ شَخْصَيْنِ.',
        'Maryam asked for a passage wide enough for two people.'
      ),
    },
    {
      title: 'The place that takes two',
      clue: both(
        'مَرَرْنَا دُونَ أَنْ يَنْزِلَ أَحَدُنَا فِي الْحَوْضِ.',
        'We passed without either of us stepping down into the basin.'
      ),
      action: 'Find the way through that Mazin described.',
      moves: ['Two walkers', 'Husna’s cart', 'Stretch a rope'],
      captions: [
        'Two sets of tracks pass between the steps and the fifth trunk, going opposite ways.',
        'The top wheel has gone over the edge. The other is pressed against the tree.',
        'With the straight rope across the path, the second walker has stopped to let the first pass.',
      ],
      start: 1,
      answer: 0,
      retry: 'Two wheels need more width. The rope cuts off part of the walking space.',
      found: both(
        'الْمَمَرُّ يَسَعُنَا مُشَاةً وَلَا يَسَعُ الْعَرَبَةَ.',
        'We can pass each other here on foot. The cart will not fit.'
      ),
    },
    {
      title: 'A name under the bend',
      clue: both(
        'لَمْ يَرَ أَحَدٌ مِنَ الشُّهُودِ غَرْسَ النَّخْلِ.',
        'None of the witnesses saw the palms being planted.'
      ),
      action: 'Omar has one space for the person who planted the row. What can you put there?',
      moves: ['Maryam’s rope', 'The receipt', 'Leave it empty'],
      captions: [
        'Maryam’s rope identifies the person who laid out the first straight row.',
        'Sulayman’s receipt shows that he took delivery of nine young palms.',
        'The space for the planter stays empty. There is room for a name if a witness comes forward.',
      ],
      start: 1,
      answer: 2,
      retry:
        'Marking a place and taking delivery both happen before planting. Look again at what the witnesses saw.',
      found: both(
        'نَعْرِفُ مَنْ وَضَعَ الْأَوْتَادَ وَنَجْهَلُ مَنْ غَرَسَ النَّخْلَ.',
        'We know who set out the pegs. We still do not know who planted the palms.'
      ),
    },
  ],
  'HRG-01': [
    {
      title: 'Sahar’s view from the well',
      clue: both(
        'لَمْ أَرَ مَا وَضَعَ الشَّيْخُ عَلَى الْأَرْضِ.',
        'I did not see what the old man put on the ground.'
      ),
      action: 'Move the cart to fit her words.',
      moves: ['By the rug', 'In the lane', 'By the shop'],
      captions: [
        'The cart is near the rug. You can see into the shelter.',
        'The bowl and the water dish are both visible.',
        'The cart hides the ground beside the shop.',
      ],
      start: 0,
      answer: 2,
      retry: 'Can you still see the bowl on the shop side?',
      found: both(
        'رَأَتْ سَحَرُ الْعَرَبَةَ وَلَمْ تَرَ مَا وَرَاءَهَا.',
        'Sahar saw the cart. She could not see what was behind it.'
      ),
    },
    {
      title: 'One mark on yesterday’s row',
      clue: both(
        'بَقِيَ مَكَانُ خَطِّ الطَّعَامِ خَالِيًا.',
        'The place for the food mark stayed blank.'
      ),
      action: 'Rebuild yesterday’s row between the two arrows.',
      moves: ['Large circle', 'Both circles', 'Small circle'],
      captions: [
        'One mark in the column for the big water dish.',
        'Two marks, one for water and one for food.',
        'One mark in the column for the little food bowl.',
      ],
      start: 1,
      answer: 0,
      retry: 'He remembered to mark the big bowl. The other space was empty.',
      found: both(
        'لَا نَعْرِفُ مَا نَسِيَهُ الشَّيْخُ.',
        'We still do not know what the old man forgot.'
      ),
    },
  ],
  'HRG-02': [
    {
      title: 'A shadow that moves',
      clue: both('وَقَعَ نِصْفُ الْإِصِّيصِ فِي الظِّلِّ.', 'Half the pot lay in shadow.'),
      action: 'Change the light until you see Nada’s first view of the mint.',
      moves: ['Over the palms', 'Over the shop', 'Above the eaves'],
      captions: [
        'The line crosses the drop in the middle of the pot.',
        'The shadow moves a finger away from the string.',
        'Two fingers fit between the drop and the shadow.',
      ],
      start: 2,
      answer: 0,
      retry: 'The old drop of yellow was half in the light. Look at the rim.',
      found: both(
        'تَحَرَّكَ الظِّلُّ وَبَقِيَ الْخَيْطُ مَكَانَهُ.',
        'The shadow moved. The string kept its place.'
      ),
    },
    {
      title: 'Nine holes, one piece of wood',
      clue: both(
        'رَأَيْتُ وَرَاءَ كُلِّ ثَقْبٍ ثَقْبًا فِي الْجِدَارِ.',
        'A hole in the wall appeared behind each opening.'
      ),
      action: 'Slide the board. A dark opening means two holes line up.',
      moves: ['Left', 'Middle', 'Right'],
      captions: [0, 1, 2].map((i) => matching(i) + ' of the 3 openings look dark.'),
      start: 0,
      answer: 1,
      retry: 'Check the bottom opening too. You need all three at once.',
      found: both(
        'طَابَقَتِ الثُّقُوبُ بَعْضُهَا بَعْضًا وَظَلَّ جُزْءٌ مِنَ اللَّوْنِ الْأَزْرَقِ ظَاهِرًا.',
        'The holes line up. Some blue still shows.'
      ),
    },
  ],
  'HRG-04': [
    {
      title: 'What Harun could not see',
      clue: both(
        'لَمَّا ارْتَفَعَتِ السَّلَّةُ سَقَطَتْ مِنْهَا حَبَّتَانِ.',
        'When the basket came up, two beans fell out.'
      ),
      action: 'Find the moment that explains why Lubna needed a leaf.',
      moves: ['Set it down', 'Lift the handle', 'Mend the gap'],
      captions: [
        'Six beans stay in the basket. The loose strip sits against the mat.',
        'The strip hangs down. Four beans stay inside. Two drop through the bottom.',
        'The green thread holds the strip in place. All six beans stay inside as you lift.',
      ],
      start: 0,
      answer: 1,
      retry: 'Before Widad uses the green thread, try holding the basket in the air.',
      found: both(
        'تُغَطِّي الْوَرَقَةُ ثَقْبًا لَا يَكَادُ يَظْهَرُ وَالسَّلَّةُ عَلَى الْأَرْضِ.',
        'The leaf covers a hole that almost disappears when the basket is down.'
      ),
    },
    {
      title: 'The blue stripe',
      clue: both(
        'أَبْقَى الطَّرَفَ الْقَرِيبَ مِنَ السَّلَّةِ مُنْخَفِضًا.',
        'He kept the edge nearest the basket low.'
      ),
      action: 'Tilt the old curtain so the wool rolls into the basket.',
      moves: ['Lift by the tree', 'Hold it flat', 'Lift by the basket'],
      captions: [
        'The tree end rises. The wool runs down the stripe and into the basket on the right.',
        'The cloth is level. Three balls of wool rest in the middle.',
        'The balls roll towards the wall by the tree. The basket stays empty.',
      ],
      start: 1,
      answer: 0,
      retry: 'The basket is on the right. Raise the end farthest from it.',
      found: both(
        'تَسْتَطِيعُ لُبْنَى أَنْ تَفُكَّ الْحَلْقَتَيْنِ مِنْ نَافِذَتِهَا.',
        'Lubna can unhook the two rings from her window.'
      ),
    },
  ],
  'HRG-03': [
    {
      title: 'The mark on the spoon',
      clue: both(
        'يَنْزِلُ الْخَلِيطُ مِنَ الْمِلْعَقَةِ كَأَنَّهُ شَرِيطٌ وَاحِدٌ.',
        'The mixture falls from the spoon like a single ribbon.'
      ),
      action: 'Find the spoon Rim would have put a red dot beside.',
      moves: ['Less water', 'A little more', 'Most water'],
      captions: [
        'The mixture sticks to the spoon.',
        'A single broad thread falls into the bowl.',
        'Separate drops splash into the bowl.',
      ],
      start: 2,
      answer: 1,
      retry: 'Look for one continuous strand between the spoon and the bowl.',
      found: both(
        'الْآنَ نَعْرِفُ مَتَى نَكُفُّ عَنْ إِضَافَةِ الْمَاءِ.',
        'Now we can tell when to stop adding water.'
      ),
    },
    {
      title: 'The printer’s frame',
      clue: both(
        'كَانَ عَلَى الْوَرَقَةِ اسْمَانِ، أَحَدُهُمَا فِي الْأَعْلَى وَالْآخَرُ فِي الْأَسْفَلِ.',
        'There were two names on the page, one above and one below.'
      ),
      action: 'Set the page between the rails. Keep Rim’s round red mark and Zayd’s green one.',
      moves: ['Higher', 'Lower', 'In the middle'],
      captions: [
        'Rim’s name has gone behind the upper rail. Only Zayd’s green seal shows.',
        'You can see Rim’s red seal. Zayd’s is under the lower rail.',
        'Both seals and the pan fit between the rails.',
      ],
      start: 0,
      answer: 2,
      retry: 'Each coloured seal belongs with a name. Check both edges.',
      found: both(
        'فِي الْبِطَاقَةِ مَكَانٌ لِلِاسْمَيْنِ وَالْمِقْلَاةِ مَعًا.',
        'The card has room for both names and the pan.'
      ),
    },
  ],
};
export const exhibit = (id, n) => items[id]?.[n];
