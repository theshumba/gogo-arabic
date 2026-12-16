// Some decisions travel through several hands. These scenes have no timers.
// Each intervening reader is an actual person at a reachable address.
import { encounter } from './knot.js';
function stop(at, scene, text, after) {
  return { ...encounter([at, scene, text]), after };
}
export const middle = {
  'OAS-1': [
    stop(
      'village-corner/sami',
      (f) =>
        f.guidedSami
          ? 'Sami balances a sandal on the edge of the well. He is giving the directions now.'
          : 'Sami is watching the cloth at the well, determined to work it out for himself.',
      'الْبِئْرُ خَلْفِي|The well is behind me.|The well is behind you.|The well is in front of me.',
      'roadOpen'
    ),
  ],
  'OAS-5': [
    stop(
      'tea-room/rima',
      'Layla waits in the tea room. “The girl in the quiet room, the one who never looks up. What’s she like?” Rima puts a book beside a cup.',
      'تَقْرَأُ لِينُ بِصَوْتٍ خَافِتٍ|Leen reads in a low voice.|Leen cannot read.|Leen likes to listen.'
    ),
  ],
  'OAS-7': [
    stop(
      'archive-hall/latif-in/Latif',
      'Latif has filed an account of a flood with the weather reports. He wants to know what you saw at the time.',
      'كُنْتُ فِي بُسْتَانِ النَّخِيلِ|I was in the palm grove.|I was in the square.|I saw the date harvest.'
    ),
    stop(
      'evening-square/safwan',
      'The market account has acquired a boat and a rescued baker. Safwan asks if you have heard the story before.',
      'هَذِهِ أَوَّلُ مَرَّةٍ أَسْمَعُ فِيهَا هَذَا|This is the first time I have heard this.|I was the first to hear it.|This is the first time I have told this.'
    ),
    stop(
      'story-circle/arwa',
      'Someone’s uncle has crossed the square by boat in the latest telling. Arwa points to a dry patch by the fire.',
      'عَمِّي حَكَى لِي ذَلِكَ|My uncle told me that.|I told my uncle that.|My uncle saw that.'
    ),
  ],
  'LIB-1': [
    stop(
      'downstairs/umm/Mum',
      'Mum checks the slip against the picture on the cover. “You used to make me read this every evening.”',
      'أَعْرِفُ الصُّورَةَ وَلَا أَعْرِفُ الْعُنْوَانَ|I know the picture but not the title.|I know the title but not the picture.|I know the name of the writer.'
    ),
  ],
  'LIB-4': [
    stop(
      'observation-records/hani-in/Hani',
      'The same hand has copied three dates and one very uncertain hour. Hani asks which line belongs to you.',
      'هَذَا مَا رَأَيْتُهُ بِنَفْسِي|This is what I saw myself.|This is what I was told.|This is what I hoped to see.'
    ),
  ],
  'MKT-1': [
    stop(
      'council-court/mazhar',
      'Mazhar wants one instruction everyone can repeat before the cart sets out. Three lids are on the table. How should the jar travel?',
      'تَحْتَ قِطْعَةٍ مِنَ الْقُمَاشِ|Under a piece of cloth.|Inside a sealed sack.|On top of a piece of cloth.'
    ),
  ],
  'MKT-5': [
    stop(
      'tool-shed/zubayr',
      'A long green thread comes out of the cuff. Zubayr recognises the colour and reaches for his old work book.',
      'مَنْ وَعَدَنِي بِهَذَا؟|Who promised me this?|Whom did I promise this to?|Who lent me this?'
    ),
  ],
  'FRM-1': [
    stop(
      'sorting-yard/husam',
      'Husam has been standing by the last row without speaking. Now he holds out a twig with three dry leaves.',
      'وَمَتَى نَسْقِي الْأَشْجَارَ؟|And when do we water the trees?|And how many trees do we plant?|And who planted the trees?'
    ),
  ],
  'MTN-1': [
    stop(
      'shelter-yard/rana',
      'Rana is still putting on her second boot. She needs to know where to turn first.',
      'الطَّرِيقُ الْيَوْمَ بِجَانِبِ الْجُرْفِ|Today the road runs beside the cliff.|Today the road runs over the stones.|Today the road ends at the cliff.'
    ),
    stop(
      'shelter-yard/samir',
      'Samir knows those stones. He crossed them yesterday. What has changed?',
      'الْحِجَارَةُ تَحْتَ الْمَاءِ|The stones are under water.|The stones are above the water.|The water is behind the stones.'
    ),
    stop(
      'weather-station/husam',
      'Husam the visitor is nodding before you have finished the first sentence. You turn the little model towards him.',
      'مَاذَا فَهِمْتَ مِنَ الرِّسَالَةِ؟|What did you understand from the message?|Did you understand the message?|Who gave you the message?'
    ),
  ],
  'CST-1': [
    stop(
      'downstairs/umm/Mum',
      'Mum pushes her cup away and takes out the oldest sheet. The entry from the register is in a corner.',
      'وَصَلْتُ فِي الْوَقْتِ الْمُنَاسِبِ|I arrived in time.|I arrived a day late.|I waited a long time.',
      'heardMumRoad'
    ),
  ],
  'PAL-1': [
    stop(
      'downstairs/umm/Mum',
      'A notice has arrived from Abeer. The first circle has opened. A new name has been added at the bottom.',
      'تَبْدَأُ الْحَلْقَةُ الثَّانِيَةُ غَدًا|The second circle begins tomorrow.|The second circle ends tomorrow.|The first circle begins today.',
      'heardMumRoad'
    ),
  ],
  'HOME-3': [
    stop(
      'record-room/fadil',
      'At the coast the gangway has been pulled in. Someone has left a ticket with four dates crossed out.',
      'غَادَرَتِ السَّفِينَةُ الْمِينَاءَ|The ship left the harbour.|The ship entered the harbour.|The ship waited outside the harbour.'
    ),
    stop(
      'rest-house/zayna',
      'On the mountain an old bench is covered with spoons. Zayna moves two of them and makes room for you.',
      'هُنَا مَكَانٌ لِشَخْصَيْنِ|There is room here for two.|Two people have just left.|Here are two empty bowls.'
    ),
    stop(
      'camp-arrival/sahm',
      'The camp is a little further down the road. There is a line of small stones where the host’s tent stood.',
      'تَدُلُّ الْحِجَارَةُ عَلَى الطَّرِيقِ|The stones show the way.|The stones block the way.|The stones fell from the wall.'
    ),
    stop(
      'sorting-yard/dalia',
      'The orchards have changed colour. Dalia has hung a clean cloth on the wall for the first day of the next season.',
      'بَدَأَ مَوْسِمُ الْقِطَافِ|The picking season has begun.|The picking season has ended.|It is time to sow.'
    ),
    stop(
      'evening-square/safwan',
      'Someone has mended the cart seat. Safwan has chalked the new departure time beneath the old one.',
      'تَخْرُجُ الْعَرَبَةُ بَعْدَ الْغُرُوبِ|The cart leaves after sunset.|The cart leaves before sunset.|The cart arrives after sunset.'
    ),
    stop(
      'library-court/huda',
      'Huda opens the next register. The first line is waiting for a name. There is a camel on the cover.',
      'مَنْ سَيَسْتَعِيرُ الْكِتَابَ؟|Who will borrow the book?|Who has returned the book?|Who will write the book?'
    ),
    stop(
      'village-corner/sami',
      'The washing line is higher than you remember. A traveller has stopped by the well. Sami is explaining the way.',
      'الْبَيْتُ خَلْفَ هَذَا الْبَابِ|The house is behind this door.|The house is opposite this door.|The door is behind the house.'
    ),
  ],
};
