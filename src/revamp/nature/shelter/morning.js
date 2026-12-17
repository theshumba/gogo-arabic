// A letter for each home and season. The object by the door gives a clue.
// The child can come back and reread a page after the weather changes.
import { recordOf } from './habits.js';
import { loft } from './beds.js';
const notes = [
  [
    [
      'The missing reed',
      'أَخَذَتِ الْبَطَّةُ عُودًا مِنَ الْقَصَبِ وَمَشَتْ بِهِ نَحْوَ الْبَابِ. مَرَّتْ بِالْمَاءِ وَلَمْ تَقِفْ حَتَّى بَلَغَتِ الْعُشَّ.',
      'A duck carried a reed to the door. She went past the water and didn’t stop until she reached the nest.',
      'Where did she stop?',
      'عِنْدَ الْعُشِّ|عِنْدَ الْبَابِ|عِنْدَ الْمَاءِ',
      'In the bottom of the nest, one green reed stands out against the old straw.',
    ],
    [
      'A second sky',
      'فِي الصَّبَاحِ رَأَيْنَا سَحَابَةً بَيْضَاءَ تَحْتَ قَدَمَيِ الْبَطَّةِ. مَا إِنْ دَخَلَتِ الْحَوْضَ حَتَّى تَفَرَّقَتِ السَّحَابَةُ.',
      'A white cloud appeared under the duck’s feet in the morning. As soon as she stepped into the pool it broke apart.',
      'What caught the reflection?',
      'الْمَاءُ|الْقَصَبُ|الرَّمْلُ',
      'The surface goes still. A tiny white corner of the cloud finds its way back.',
    ],
    [
      'The yellow boat',
      'سَقَطَتْ وَرَقَةٌ صَفْرَاءُ فِي الْمَاءِ. دَفَعَهَا الْفَرْخُ بِمِنْقَارِهِ حَتَّى بَلَغَتْ طَرَفَ الْحَوْضِ الْآخَرَ.',
      'A yellow leaf fell into the water. The duckling nudged it with its bill until it reached the other end of the pool.',
      'What did the duckling use?',
      'مِنْقَارَهُ|جَنَاحَهُ|قَدَمَهُ',
      'The leaf lodges in a crack by the overflow. You lift it out and lay it flat in the book.',
    ],
    [
      'Two paths',
      'فِي الطِّينِ آثَارٌ كَبِيرَةٌ تَخْرُجُ مِنَ الْبَيْتِ وَآثَارٌ صَغِيرَةٌ تَعُودُ إِلَيْهِ. زَالَتِ الْآثَارُ الصَّغِيرَةُ حِينَ نَزَلَ الْمَطَرُ.',
      'Big tracks led out of the house. Small ones led back in. Rain erased the small ones.',
      'Which marks remain?',
      'الْكَبِيرَةُ|الصَّغِيرَةُ|كِلْتَاهُمَا',
      'The first print is still clear enough to draw. There is a line of water between its toes.',
    ],
  ],
  [
    [
      'The empty hook',
      'أَخَذَتْ مَرْيَمُ الْفُرْشَاةَ عَنِ الْخُطَّافِ وَمَشَّطَتْ ذَنَبَ الْفَرَسِ. نَسِيَتِ الْفُرْشَاةَ فَوْقَ الصُّنْدُوقِ وَعَلَّقَتْ مِفْتَاحَهُ مَكَانَهَا.',
      'Maryam took the brush off its hook and groomed the mare’s tail. She left the brush on the chest and hung its key in its place.',
      'What is on the hook now?',
      'الْمِفْتَاحُ|الْفُرْشَاةُ|الصُّنْدُوقُ',
      'Now you can reach the spare brush inside the chest. The two handles fit neatly across the lid.',
    ],
    [
      'Chart of shade',
      'رَسَمَ الصَّبِيُّ خَطًّا عِنْدَ طَرَفِ الظِّلِّ قَبْلَ الظُّهْرِ. وَحِينَ عَادَ بَعْدَ سَاعَةٍ كَانَ الْمُهْرُ فِي الظِّلِّ وَالْخَطُّ فِي الشَّمْسِ.',
      'The boy marked the edge of the shade before noon. An hour later the foal was in the shade and the line was in the sun.',
      'What was still in shade when he returned?',
      'الْمُهْرُ|الْخَطُّ|الصَّبِيُّ',
      'He draws a second line. A strip of sunshine lies between the two.',
    ],
    [
      'The far shoe',
      'وَجَدْنَا حَدْوَةً عِنْدَ الْجِسْرِ. نَظَرَ الْحَدَّادُ إِلَيْهَا وَسَأَلَنَا عَنِ الْجِسْرِ. قُلْنَا لَهُ إِنَّهُ الْجِسْرُ الَّذِي وَرَاءَ الطَّاحُونَةِ.',
      'We found a horseshoe by a bridge. When the smith asked which bridge, we told him it was the one behind the mill.',
      'Which bridge does the smith need?',
      'الَّذِي وَرَاءَ الطَّاحُونَةِ|الَّذِي أَمَامَ الطَّاحُونَةِ|الَّذِي عِنْدَ الْخَانِ',
      'The smith recognises an old nail head. He knows which rider to ask.',
    ],
    [
      'The dry side',
      'دَخَلَتْ قَطَرَاتُ الْمَاءِ مِنَ النَّافِذَةِ فَأَصَابَتْ طَرَفَ الْبِسَاطِ. رَفَعْنَا الْبِسَاطَ وَفَرَشْنَا لِلْفَرَسِ تِبْنًا جَافًّا.',
      'Drops from the window wet the edge of the rug. We lifted it and spread dry straw for the mare.',
      'What went down after the rug came up?',
      'التِّبْنُ|الْمَاءُ|الْبِسَاطُ',
      'A tiny wet triangle is all you can see on the rolled rug by morning.',
    ],
  ],
  [
    [
      'Wool in the hedge',
      'وَجَدَتْ سَلْمَى خَيْطًا أَبْيَضَ عَلَى شَوْكَةٍ عِنْدَ السِّيَاجِ. رَأَتْ مِثْلَهُ فِي صُوفِ النَّعْجَةِ فَعَرَفَتْ مِنْ أَيْنَ جَاءَ.',
      'Salma found a white strand on a thorn in the hedge. A matching strand in the ewe’s fleece told her where it came from.',
      'Where did the strand come from?',
      'مِنَ الصُّوفِ|مِنَ الْقُطْنِ|مِنَ الْكِتَّانِ',
      'Salma winds the little strand round the tip of a spindle. It barely goes round twice.',
    ],
    [
      'A quiet bell',
      'سَكَنَ صَوْتُ الْجَرَسِ عِنْدَ الظَّهِيرَةِ. لَمْ يَضِعِ الْجَرَسُ وَلَكِنَّ النَّعْجَةَ وَقَفَتْ تَحْتَ شَجَرَةٍ فَلَمْ تَتَحَرَّكْ.',
      'At noon the bell went quiet. It wasn’t lost. The ewe was standing still under a tree.',
      'What made the bell fall silent?',
      'سُكُونُ النَّعْجَةِ|ضَيَاعُ الْجَرَسِ|هُبُوبُ الرِّيحِ',
      'A leaf brushes the bell. From here the sound is as small as a pin dropping.',
    ],
    [
      'The mended gate',
      'كَانَ بَيْنَ اللَّوْحَيْنِ فُرْجَةٌ يَمُرُّ مِنْهَا الْحَمَلُ الصَّغِيرُ. ثَبَّتْنَا لَوْحًا ثَالِثًا بَيْنَهُمَا فَسُدَّتِ الْفُرْجَةُ.',
      'A gap between two boards let a little lamb through. We fixed a third board between them and closed it.',
      'What filled the gap?',
      'لَوْحٌ ثَالِثٌ|حَبْلٌ قَصِيرٌ|حَجَرٌ كَبِيرٌ',
      'The little hoofprints behind the gate now stop where the new wood starts.',
    ],
    [
      'A woven square',
      'نَسَجَتْ جَدَّتِي مِنْ صُوفِ الْغَنَمِ مُرَبَّعًا صَغِيرًا. أَرَدْتُ أَنْ أُعَلِّقَهُ فَقَالَتْ إِنَّهُ جَيْبٌ لِمِعْطَفِي.',
      'Grandmother wove a little square of wool. I wanted to hang it up. She said it was a pocket for my coat.',
      'What is the square for?',
      'لِلْمِعْطَفِ|لِلْبَابِ|لِلنَّافِذَةِ',
      'A paper with the names of all the sheep fits inside it.',
    ],
  ],
  [
    [
      'A feather in a bottle',
      'أَخَذَ الْكَاتِبُ رِيشَةً وَجَدَهَا عَلَى ضَفَّةِ الْبِرْكَةِ. بَرَى طَرَفَهَا وَغَمَسَهُ فِي الْحِبْرِ وَكَتَبَ اسْمَ الْإِوَزَّةِ.',
      'A clerk picked up a feather by the pond. He cut a point, dipped it into the ink and wrote the goose’s name.',
      'What did he write with?',
      'بِالرِّيشَةِ|بِإِصْبَعِهِ|بِالْقَصَبَةِ',
      'The first letter holds a little pool of ink where he stopped to think.',
    ],
    [
      'Round the long way',
      'مَشَتِ الْإِوَزَّةُ حَوْلَ الْبِرْكَةِ مَرَّتَيْنِ. وَفِي الْمَرَّةِ الثَّالِثَةِ سَبَحَتْ إِلَى الضَّفَّةِ الْأُخْرَى.',
      'The goose walked round the pond twice. On the third trip she swam to the other side.',
      'When did she swim?',
      'فِي الْمَرَّةِ الثَّالِثَةِ|فِي الْمَرَّةِ الثَّانِيَةِ|فِي الْمَرَّةِ الْأُولَى',
      'A pencil line crosses two rings on the page. The small map is complete.',
    ],
    [
      'The warning',
      'لَمَّا تَحَرَّكَ الْبَابُ صَاحَتِ الْإِوَزَّةُ. خَرَجَ الْحَارِسُ فَلَمْ يَجِدْ أَحَدًا وَرَأَى غُصْنًا تَدْفَعُهُ الرِّيحُ نَحْوَ الْبَابِ.',
      'A goose called out when the door moved. The guard found nobody outside. A branch was blowing against it.',
      'What was pushing at the door?',
      'غُصْنٌ|حَارِسٌ|زَائِرٌ',
      'The guard ties the branch back. He leaves a loop big enough for the spring growth.',
    ],
    [
      'White against white',
      'كَادَ بَيَاضُ الثَّلْجِ يُخْفِي الْإِوَزَّةَ عَنْ عَيْنِي. ثُمَّ لَمَحْتُ مِنْقَارَهَا الْبُرْتُقَالِيَّ عِنْدَ صَخْرَةٍ سَوْدَاءَ.',
      'The goose all but vanished against the white snow. Then I caught sight of her orange bill by a black rock.',
      'What drew the eye to the goose?',
      'الْمِنْقَارُ|الْجَنَاحُ|الذَّيْلُ',
      'An orange pencil lies across this page. It is the shortest in the box.',
    ],
  ],
  [
    [
      'Two baskets',
      'وَضَعَ الْحَمَّالُ تَمْرًا فِي إِحْدَى السَّلَّتَيْنِ وَقُمَاشًا فِي الْأُخْرَى. وَزَنَهُمَا قَبْلَ أَنْ يَقْتَرِبَ مِنَ الْجَمَلِ.',
      'A porter put dates in one basket and cloth in the other. He weighed both before approaching the camel.',
      'When did he weigh the baskets?',
      'قَبْلَ أَنْ يَقْتَرِبَ|بَعْدَ أَنْ يَصِلَ|حِينَ عَادَ',
      'A folded scrap of cloth goes into the lighter basket. The beam comes to rest.',
    ],
    [
      'The moving tent',
      'رَبَطْنَا طَرَفَ الْقُمَاشِ بِالْوَتَدِ. لَمَّا انْتَقَلَ الظِّلُّ نَزَعْنَا الْوَتَدَ وَثَبَّتْنَاهُ فِي مَكَانٍ آخَرَ.',
      'We tied the corner of the cloth to a peg. When the shade moved we pulled up the peg and set it in a new place.',
      'What did they move by hand?',
      'الْوَتَدَ|الْجَمَلَ|الشَّمْسَ',
      'By evening the pegs have traced a shallow arc across the sand.',
    ],
    [
      'Three knots',
      'عَقَدَ الدَّلِيلُ فِي الْحَبْلِ عُقْدَةً عِنْدَ كُلِّ بِئْرٍ مَرَرْنَا بِهَا. وَجَدْتُ فِيهِ ثَلَاثَ عُقَدٍ عِنْدَمَا أَنَخْنَا الْجِمَالَ.',
      'Our guide tied a knot for every well we passed. When the camels knelt down I found three knots.',
      'How many wells did they pass?',
      'ثَلَاثَ آبَارٍ|بِئْرَيْنِ|أَرْبَعَ آبَارٍ',
      'A dark patch on the last knot comes from the blue dye on the bucket rope.',
    ],
    [
      'A patch of sun',
      'طَلَعَتِ الشَّمْسُ مِنْ وَرَاءِ التَّلِّ فَوَقَفَ الْجَمَلُ فِي ضَوْئِهَا. بَقِيَ طَرَفُ الْحَوْضِ فِي الظِّلِّ حَتَّى الضُّحَى.',
      'The sun rose behind the hill and the camel stood in the light. The end of the trough stayed in shade until midmorning.',
      'Which part stayed in shade?',
      'طَرَفُ الْحَوْضِ|ظَهْرُ الْجَمَلِ|رَأْسُ الْجَمَلِ',
      'Water dripping from the lip leaves a dark circle just outside the sunlight.',
    ],
  ],
  [
    [
      'The first path',
      'خَرَجَ الْعِجْلُ مِنَ الْحَظِيرَةِ وَتَبِعَ أُمَّهُ حَتَّى بَلَغَ مَعَهَا الْمَرْعَى. عِنْدَ الْعَوْدَةِ سَبَقَهَا إِلَى الْبَابِ.',
      'The calf followed its mother from the shed to the meadow. On the way back it reached the gate first.',
      'Who reached the gate first on the way home?',
      'الْعِجْلُ|الْأُمُّ|الرَّاعِي',
      'Two narrow hoofprints lead the wider pair into the yard.',
    ],
    [
      'Before the sun',
      'حَمَلَتْ رَيْحَانَةُ الْحَلِيبَ إِلَى الْمَطْبَخِ قَبْلَ أَنْ تَبْلُغَ الشَّمْسُ نَافِذَتَهُ. حِينَ وَصَلْتُ كَانَ الْإِنَاءُ فَارِغًا وَالْخُبْزُ فِي التَّنُّورِ.',
      'Rayhana took the milk to the kitchen before the sun reached its window. When I got there the jug was empty and the bread was in the oven.',
      'Where was the bread?',
      'فِي التَّنُّورِ|عِنْدَ النَّافِذَةِ|فِي الْإِنَاءِ',
      'The shape of the jug shows in the flour on the table.',
    ],
    [
      'A line on the wall',
      'رَسَمْنَا خَطًّا عَلَى جِدَارِ الْمَخْزَنِ عِنْدَ أَعْلَى حُزْمَةٍ مِنَ الدَّرِيسِ. كُلَّمَا أَخَذْنَا حُزْمَةً بَدَا الْخَطُّ أَعْلَى مِمَّا كَانَ.',
      'We drew a line on the wall beside the highest bundle of hay. Every time we took a bundle, the line seemed higher.',
      'What was growing smaller?',
      'عَدَدُ الْحُزَمِ|طُولُ الْجِدَارِ|عَرْضُ الْخَطِّ',
      'A little ladder of old marks runs down the wall. You add the date beside today’s.',
    ],
    [
      'The warm cloth',
      'جَفَّفْنَا الْعِجْلَ بِقِطْعَةِ قُمَاشٍ بَعْدَ الْمَطَرِ. وَنَشَرْنَاهَا عَلَى الْحَبْلِ فَسَقَطَتْ قَطَرَاتٌ مِنْ طَرَفَيْهَا.',
      'We dried the calf with a cloth after the rain. We hung it on the line and drops fell from both corners.',
      'What did they hang on the line?',
      'قِطْعَةَ الْقُمَاشِ|حُزْمَةَ التِّبْنِ|سَلَّةَ الطَّعَامِ',
      'The two damp spots on the floor nearly meet.',
    ],
  ],
  [
    [
      'Under one wing',
      'عَدَدْنَا خَمْسَةَ أَفْرَاخٍ قُرْبَ الْعُشِّ. رَفَعَتِ الدَّجَاجَةُ جَنَاحَهَا الْأَيْمَنَ فَخَرَجَ مِنْ تَحْتِهِ فَرْخٌ سَادِسٌ.',
      'We counted five chicks by the nest. The hen lifted her right wing and a sixth chick came out.',
      'Where was the sixth chick?',
      'تَحْتَ الْجَنَاحِ|وَرَاءَ الْعُشِّ|تَحْتَ الْبَابِ',
      'The last tiny print sits on top of the first five.',
    ],
    [
      'Sand in the sun',
      'حَفَرَتِ الدَّجَاجَةُ حُفْرَةً صَغِيرَةً فِي الرَّمْلِ. وَحِينَ نَفَضَتْ جَنَاحَيْهَا وَقَعَ بَعْضُ الرَّمْلِ فِي حِذَائِي.',
      'A hen made a hollow in the sand. When she shook out her wings, some of it landed in my shoe.',
      'What did I shake out of my shoe?',
      'الرَّمْلَ|الْحَبَّ|الرِّيشَ',
      'A thin trail of sand leads all the way to the kitchen door.',
    ],
    [
      'The trail to the sack',
      'تَبِعْنَا حَبَّاتِ الْقَمْحِ مِنَ الْمِعْلَفِ إِلَى الْمَخْزَنِ. فِي أَسْفَلِ الْكِيسِ ثُقْبٌ صَغِيرٌ لَمْ نَرَهُ أَمْسِ.',
      'We followed grains of wheat from the feeder to the store. There was a small hole in the bottom of the sack. We missed it yesterday.',
      'Where is the hole?',
      'فِي أَسْفَلِ الْكِيسِ|فِي بَابِ الْمَخْزَنِ|فِي أَعْلَى الْمِعْلَفِ',
      'The keeper stitches the hole with a short length of blue thread.',
    ],
    [
      'The highest rail',
      'وَقَفَتْ دَجَاجَتَانِ عَلَى الْخَشَبَةِ السُّفْلَى. وَحِينَ فَتَحْنَا الْبَابَ قَفَزَتْ إِحْدَاهُمَا إِلَى الْخَشَبَةِ الْعُلْيَا.',
      'Two hens stood on the lower rail. When we opened the door one jumped up to the higher rail.',
      'How many remained on the lower rail?',
      'وَاحِدَةٌ|اِثْنَتَانِ|ثَلَاثٌ',
      'Two little pairs of feet line up, one just above the other.',
    ],
  ],
];
export const tales = notes.map((s, k) =>
  s.map(([title, ar, en, question, options, after], index) => {
    const answers = options.split('|');
    const id = k * 4 + index;
    const shift = 1 + ((id * 11 + Math.floor(id / 3)) % 3);
    const choices = answers.slice(shift).concat(answers.slice(0, shift));
    return { title, ar, en, question, after, choices, answer: choices.indexOf(answers[0]) };
  })
);
export function bookOf(p, kind) {
  const stamp = loft(p, kind);
  return tales[kind].map((story, i) => {
    const witness = p.herd.find((a) => !!(recordOf(p, a).seasons & (1 << i)));
    const available = !!witness;
    const kept = available && !!(stamp.pages & (1 << i));
    return { ...story, available, kept, witness: witness?.id };
  });
}
export function keepTale(p, kind, season, answer) {
  if (!Number.isInteger(kind) || !tales[kind] || !Number.isInteger(season) || !tales[kind][season])
    return p;
  const page = bookOf(p, kind)[season];
  if (!page.available || page.kept || page.answer !== answer) return p;
  const entry = loft(p, kind);
  return { ...p, loft: { ...entry, pages: entry.pages | (1 << season) } };
}
