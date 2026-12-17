import { visitors } from './home/visitors.js';
import { postscript } from './palace/postscript.js';
import { returns } from './coast/returns.js';
import { hills } from './mountain/hills.js';
import { echoes } from './camp/echoes.js';
import { visits } from './farm/visits.js';
import { rounds } from './market/rounds.js';
import { links } from './library/links.js';
// Pairs can be completed in either order. The first two rows remember the
// first person's ending in the second story. The other two travel back.
import { storyId } from '../log.js';
const meetings = `1|13
قَاسَ عُمَرُ طُولَ الْمَقْعَدِ. كَانَ يَسَعُ الْجَارَيْنِ اللَّذَيْنِ حَمَلَا فِرَاشَهُ.|Omar measured the bench. It would fit the two neighbours who had carried his bed.
وَضَعَ عُمَرُ كُوبَهُ عَلَى الْجِدَارِ. قَالَ: «سَنَعْرِفُ إِذَا أَمْطَرَتِ السَّمَاءُ.»|Omar put his cup on the wall. “We’ll know if it rains.”
تَرَكَ عُمَرُ عَلَى الْمَقْعَدِ مَكَانًا لِلضَّيْفِ. جَلَسَ فِيهِ صَاحِبُ الدَّلْوِ.|Omar kept a place on the bench for a guest. The man with the bucket took it.
وَجَدَ عُمَرُ دَفْتَرَهُ عِنْدَ جَارِهِ. فِي الصَّفْحَةِ الْأَخِيرَةِ رَسْمُ سَحَابَةٍ.|Omar found his notebook next door. On its last page someone had drawn a cloud.

2|6
وَصَلَتْ قِطْعَةُ الْقُمَاشِ الَّتِي وَعَدَ بِهَا سَامِي. صَارَتْ طَرَفًا لِسِتَارَةِ الْجَدَّةِ.|The scrap Sami promised arrived. It became the new hem of Grandmother’s curtain.
سَمِعَتْ زَهْرَاءُ صِيَاحًا خَافِتًا وَضَحِكَتْ: «أَعْرِفُ أَنَّهُ سَامِي هَذِهِ الْمَرَّةَ.»|Zahra heard a quiet crow and laughed. “I know it’s Sami this time.”
رَأَى سَامِي كُمَّ زَهْرَاءَ الْمَطْوِيَّ فَرَفَعَ سِتَارَتَهُ قَلِيلًا عَنِ الْأَرْضِ.|Sami saw Zahra’s rolled-up sleeve and lifted his curtain a little off the ground.
عِنْدَ الْفَجْرِ طَرَقَ سَامِي بَابَ الْجَدَّةِ. كَانَ يَحْمِلُ رَغِيفًا لِلْفَطُورِ.|At dawn Sami knocked on Grandmother’s door. He had brought her a loaf for breakfast.

3|14
رَسَمَ إِبْرَاهِيمُ فِي دَفْتَرِهِ بُقْعَةَ الظِّلِّ الَّتِي رَسَمَتْهَا خَدِيجَةُ لِلضِّفْدَعِ.|Ibrahim copied Khadija’s little patch of frog shade into his notebook.
وَضَعَ إِبْرَاهِيمُ يَدَهُ عَلَى التُّرَابِ كَمَا فَعَلَتْ خَدِيجَةُ. وَانْتَظَرَ.|Ibrahim rested his hand on the earth as Khadija had done. He waited.
جَاءَ إِبْرَاهِيمُ بَعْدَ أَنْ نَامَتِ الْجَدَّةُ. وَجَدَ خَدِيجَةَ عِنْدَ الصَّخْرَةِ.|Ibrahim came after Grandmother had fallen asleep. He found Khadija by the rock.
أَشَارَتْ خَدِيجَةُ إِلَى خَانَةِ الْعَدَدِ الْفَارِغَةِ وَقَالَتْ: «أَحْسَنْتَ.»|Khadija pointed to the empty box for the count. “Well done.”

4|16
صَارَتْ حَصَاةُ سَامِي ذَاتُ الْخُطُوطِ الْبَيْضَاءِ دَلِيلَ الْقَافِلَةِ فِي الرَّمْلِ.|Sami’s pebble with its white bands became the caravan guide in the sand.
كَوَّنَ سَامِي مِنْ حَصَيَاتِهِ كَلِمَةَ «نَجْمٌ» وَتَرَكَ مَكَانًا لِلنُّقْطَتَيْنِ.|Sami spelt “star” with his pebbles, leaving room for the two dots.
نَقَلَ سَامِي نِقَاطَ صُهَيْبٍ الْأَرْبَعَ إِلَى حَجَرٍ مُسَطَّحٍ.|Sami copied Suhayb’s four dots onto a flat stone.
بَسَطَ سَامِي كَفَّهُ. وَضَعَ حَصَاةً عَلَى كُلِّ إِصْبَعٍ إِلَّا الْإِبْهَامَ.|Sami opened his hand and put a pebble on each finger except the thumb.

5|18
خَاطَتْ مَرْيَمُ زَهْرَةً صَغِيرَةً لِكُلِّ جَارَةٍ مِنْ بَقِيَّةِ الثَّوْبِ.|Maryam made each neighbour a little flower out of the wedding scraps.
مَالَتْ مَرْيَمُ بِالْقُمَاشِ فَظَهَرَ ظِلُّ الْخَيْطِ الْأَحْمَرِ عَلَى الْأَبْيَضِ.|Maryam tilted the cloth. The red thread cast a shadow on the white.
أَخْرَجَتْ مَرْيَمُ بَكَرَةَ الْخَيْطِ الْأَحْمَرِ وَأَضَافَتْ زَهْرَةً إِلَى الْقِطْعَةِ.|Maryam brought out the reel of red thread and added a flower to the cutting.
أَمْسَكَتِ الْجَارَتَانِ طَرَفَيِ الْخَيْطِ. تَعَلَّمَتَا مِنْ مَرْيَمَ غُرْزَةً جَدِيدَةً.|The neighbours took the two loose ends. Maryam taught them a new stitch.

7|24
وَجَدَتْ لَيْلَى نَوَاتَيِ التَّمْرِ عِنْدَ الْخَيْمَةِ وَأَضَافَتْ إِلَيْهِمَا نَوَاةً ثَالِثَةً.|Layla found the two date stones at the tent and added a third.
نَظَرَتْ لَيْلَى إِلَى النَّخْلَةِ الْبَعِيدَةِ وَقَالَتْ: «تَمْرَةٌ تُسَافِرُ أَبْعَدَ مِنَ الْفَرَسِ!»|Layla looked at the distant palm. “A date that travels further than the mare!”
قَاسَتْ صَفِيَّةُ ظِلَّيْنِ عِنْدَ الْخَيْمَةِ. كَانَا أَطْوَلَ مِنْ رِحْلَةِ الْفَرَسِ.|Safiya measured the two shadows at the tent. They were longer than the mare’s journey.
فَتَحَتْ صَفِيَّةُ دَفْتَرَ لَيْلَى عِنْدَ نَوَاةِ التَّمْرِ. كَتَبَتْ: «خُطْوَةٌ وَاحِدَةٌ.»|Safiya opened Layla’s notebook at the date stone and wrote “One step”.

8|21
قَرَأَتْ نُورٌ لِلَيْلَى مَا كَتَبَتْهُ عَنْ لَيْلَةِ وِلَادَتِهَا. قَرَأَتِ الْحِكَايَتَيْنِ مَعًا.|Noor read Layla what she had written about the night she was born. She read both stories.
رَسَمَتْ لَيْلَى رِيشَةً بَيْنَ مِصْبَاحِ نُورٍ وَشَمْسِهَا. قَالَتْ: «هَذِهِ لِلرِّيحِ.»|Layla drew a feather between Noor’s lamp and her sun. “That’s for the wind.”
قَالَتْ لَيْلَى الْجُمْلَةَ الْأُولَى. تَابَعَتْ نُورٌ الْقِرَاءَةَ مِنْ حَيْثُ وَقَفَتْ.|Layla spoke the first sentence. Noor picked up where she left off.
كَتَبَتْ نُورٌ كَلِمَةَ «الرِّيحِ» عَلَى وَرَقَةِ النَّخْلِ.|Noor wrote the word “wind” on the palm leaf.

9|17
سَأَلَ حَسَنٌ: «مَا أُجْرَةُ حَمْلِ ثَمَانِي قُدُورٍ مِنَ الْحَسَاءِ؟» فَضَحِكَتْ حُسْنَى.|“What’s the charge for carrying eight pots of soup?” Hassan asked. Husna laughed.
رَأَتْ حُسْنَى الْقَمَرَ فِي الْحَسَاءِ. حَمَلَتِ الْقِدْرَ بِبُطْءٍ عِنْدَ الْمُنْعَطَفِ.|Husna saw the moon in the soup. She carried the pot slowly round the bend.
وَضَعَ حَسَنٌ الْأَوْعِيَةَ الثَّمَانِيَةَ تَحْتَ السَّمَاءِ. «ثَمَانِيَةُ أَقْمَارٍ بِلَا ثَمَنٍ!»|Hassan set the eight bowls out under the sky. “Eight moons for free!”
حَمَلَ حَسَنٌ الْقِدْرَيْنِ إِلَى الْأُخْتَيْنِ وَلَمْ يَطْلُبْ دِرْهَمًا.|Hassan carried both pots to the sisters without asking for a dirham.

10|19
مَرَّ الْأَبُ بِالدَّرَجَةِ فَوَجَدَ الْبَنَّاءَ عِنْدَهَا. طَلَبَ مِنْهُ أَنْ يَنْتَظِرَ حَتَّى يَسْتَيْقِظَ الطِّفْلُ.|The father found the builder at the step. He asked him to wait until the baby woke up.
رَأَى الْأَبُ زُجَاجَةَ الزَّيْتِ عِنْدَ النَّافِذَةِ. وَضَعَ إِلَى جَانِبِهَا قَلَمًا.|The father noticed the bottle of oil at the window. He laid a pencil beside it.
فِي ضَوْءِ الْمِصْبَاحِ رَأَتْ يَاسَمِينُ قَلَمًا آخَرَ خَلْفَ أُذُنِ الْأَبِ.|In the lamplight Yasmin noticed another pencil behind the father’s ear.
قَرَأَتْ يَاسَمِينُ وَرَقَةَ الْأَبِ وَمَرَّتْ تَحْتَ النَّافِذَةِ بِهُدُوءٍ.|Yasmin read the father’s note and passed quietly under the window.

11|20
وَجَدَتْ رَشِيدَةُ الْقِطَّ نَائِمًا فِي الْمَكَانِ الْفَارِغِ عَلَى الرَّفِّ.|Rashida found the cat asleep in the gap on her shelf.
تَرَكَ الْقِطُّ أَثَرَ قَدَمِهِ حَيْثُ أَرَادَتْ رَشِيدَةُ أَنْ تَرْسُمَ قَطْرَةً.|The cat left a paw print where Rashida meant to draw a raindrop.
وَجَدَتْ رَشِيدَةُ وَرَقَةَ نَعْنَاعٍ فِي طَبَقِ الْمَاءِ الْجَدِيدِ.|Rashida found a mint leaf floating in the new water dish.
فَتَحَتْ رَشِيدَةُ سِجِلَّ الضُّيُوفِ. وَجَدَتْ فِيهِ سِتَّةَ أَسْمَاءٍ وَأَثَرَ قَدَمٍ وَاحِدَةٍ.|Rashida opened the guest register. Six names and a single paw print.

12|15
رَسَمَ عَادِلٌ عَلَامَةَ الْمِلْحِ عَلَى خَرِيطَتِهِ عِنْدَ الْبَحْرِ، كَمَا فَعَلَتْ سُهَى بِوِعَائِهَا.|Adil put a salt mark beside the sea on his map, just like Suha’s mark on her bowl.
قَالَ عَادِلٌ: «إِذَا اجْتَمَعَتِ الْخَبَّازَتَانِ تَرَكْنَا لِلْبَحْرِ مِلْحَهُ.»|“If the two bakers work together,” Adil said, “we can leave the sea its salt.”
رَأَتْ سُهَى رَسْمَ الْمَوْجَةِ عَلَى وَرَقَةِ عَادِلٍ فَصَنَعَتْ رَغِيفًا مِثْلَهَا.|Suha saw the drawing of a wave on Adil’s route sheet and made a loaf in its shape.
أَرْسَلَتْ سُهَى رَغِيفًا صَغِيرًا مَعَ رِسَالَةِ عَادِلٍ إِلَى صَفِيَّةَ. بِلَا مِلْحٍ.|Suha sent a little loaf with Adil’s letter to Safiya. No salt.

22|23
وَضَعَتْ حُسْنَى الْإِبْرِيقَ تَحْتَ خُطَّافِ الْمِكْنَسَةِ بَعِيدًا عَنِ الْجِرَارِ.|Husna put the jug under the broom hook, well away from the jars.
كَتَبَتْ حُسْنَى خَلْفَ رِسَالَةِ الشُّكْرِ: «عَشْرُ جِرَارٍ وَإِبْرِيقٌ.»|On the back of the thank-you note Husna wrote “Ten jars and one jug”.
وَفِي الصَّبَاحِ وَجَدَتْ حُسْنَى شَرِيطًا مِثْلَ شَرِيطِ الْإِبْرِيقِ عَلَى مِقْبَضِ الْمِكْنَسَةِ.|In the morning Husna found a ribbon just like the jug’s on the handle of the broom.
وَضَعَتْ حُسْنَى قِطْعَةَ قُمَاشٍ تَحْتَ الْمِكْنَسَةِ أَيْضًا. سَكَتَ الْمَخْزَنُ كُلُّهُ.|Husna slipped a piece of cloth under the broom as well. The whole store fell quiet.`;

function paired(meetings, world) {
  return Object.fromEntries(
    meetings.split('\n\n').flatMap((group) => {
      const [header, ...lines] = group.split('\n');
      const [a, b] = header.split('|').map((n) => storyId(Number(n), world));
      const cards = lines.map((text) => {
        const [ar, en] = text.split('|');
        return { ar, en };
      });
      return [
        [a, { sibling: b, news: cards.slice(2) }],
        [b, { sibling: a, news: cards.slice(0, 2) }],
      ];
    })
  );
}
export const neighbours = {
  ...paired(meetings, 'OAS'),
  ...paired(links, 'LIB'),
  ...paired(rounds, 'MKT'),
  ...paired(visits, 'FRM'),
  ...paired(echoes, 'CMP'),
  ...paired(hills, 'MTN'),
  ...paired(returns, 'CST'),
  ...paired(postscript, 'PAL'),
  ...paired(visitors, 'HOM'),
};
