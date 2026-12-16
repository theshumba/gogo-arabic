import { investigation } from '../paper.js';
export const key = investigation(
  {
    id: 'two-doors',
    source: 'CAS-OAS-03',
    title: 'One key, two storehouses',
    subject: 'مِفْتَاحٌ وَاحِدٌ',
    scene: 'key',
    person: 'Husna',
    place: 'souk',
    object: 'key',
    brief:
      'Husna turns a key and finds twenty sacks of barley. There should be dates on the other side of this door. She closes it at once.',
    decision: 'How will the two storekeepers tell the keys apart?',
    options: [
      [
        'Have the smith mark them',
        'A palm on one, an ear of barley on the other. Kamal rubs the marks with a soft rag until they shine.',
        'There is a little palm in the metal. You can feel it in the dark.',
      ],
      [
        'Weave two different loops',
        'Husna ties one knot in the date loop. Sahl ties two in his. They swap keys and say the names of the stores without looking.',
        'The thick loop has two knots. Both have been worn smooth by the storekeeper’s thumb.',
      ],
    ],
    extra: 'The smith has put an earlier receipt in your pocket. Follow it back to the first pair.',
  },
  `
A|The south door|Husna
Husna|فَتَحْتُ الْبَابَ الْجَنُوبِيَّ بِمِفْتَاحِي.|I opened the south door with my key.
Sahl|الْبَابُ الْجَنُوبِيُّ لِمَخْزَنِ الشَّعِيرِ. وَالتَّمْرُ فِي الشَّمَالِ.|The south door is for the barley store. The dates are in the north.
What did the key actually open?
مَخْزَنَ الشَّعِيرِ|The barley store.
مَخْزَنَ التَّمْرِ|The date store.
بَابَ الْبَيْتِ|The door of the house.
التَّمْرُ فِي الْمَخْزَنِ الشَّمَالِيِّ.|The dates are in the northern storehouse.
Husna leaves the sacks where they are and sends for Sahl. Neither wants to go in alone.

B|The map on the lintel|Sahl
An old map|هُنَا كَانَ مَخْزَنُ التَّمْرِ.|The date store used to be here.
The new ledger|نَقَلْنَا التَّمْرَ إِلَى الشَّمَالِ قَبْلَ شَهْرٍ.|We moved the dates north a month ago.
How old is the change?
شَهْرٌ وَاحِدٌ|One month.
سَنَةٌ كَامِلَةٌ|A whole year.
يَوْمَانِ فَقَطْ|Only two days.
نَقَلْنَا التَّمْرَ قَبْلَ شَهْرٍ.|We moved the dates a month ago.
A corner of the paper curls up. The line under it also says to return both keys to the smith.

C|The empty workbench|Kamal
A card at the smithy|أَنَا فِي السُّوقِ حَتَّى الْعَصْرِ.|I am at the market until late afternoon.
Sahl|اِسْأَلِي كَمَالًا هَلْ صَنَعَ مِفْتَاحَيْنِ جَدِيدَيْنِ.|Ask Kamal whether he made two new keys.
What must the runner bring back?
خَبَرُ الْمِفْتَاحَيْنِ|News of the two keys.
ثَمَنُ الشَّعِيرِ|The price of barley.
خَرِيطَةُ السُّوقِ|A map of the market.
هَلْ صَنَعْتَ مِفْتَاحَيْنِ جَدِيدَيْنِ؟|Did you make two new keys? Ask Kamal directly.
A bundle arrives tied up in red cloth. Sahl makes a small noise. The bundle is still sealed.

D|An unopened parcel|The two keepers
Sahl|وَضَعْتُ الرُّزْمَةَ عَلَى الرَّفِّ وَنَسِيتُهَا.|I put the parcel on the shelf and forgot it.
Husna|لَا بَأْسَ. لِنَفْتَحْهَا مَعًا.|It’s all right. Let’s open it together.
What does Husna offer to do?
أَنْ تَفْتَحَهَا مَعَهُ|To open it with him.
أَنْ تَرُدَّهَا إِلَى كَمَالٍ|To return it to Kamal.
أَنْ تَتْرُكَهَا عَلَى الرَّفِّ|To leave it on the shelf.
لِنَفْتَحِ الرُّزْمَةَ مَعًا.|Let us open the parcel together.
Two new keys fall out, wrapped separately. An olive leaf is tucked beside the second one.

G|A cart in the lane|The driver
The driver|سَأَضَعُ التَّمْرَ عِنْدَ هَذَا الْبَابِ الْجَنُوبِيِّ.|I will put the dates by this south door.
Husna|الْبَابُ الْآخَرُ مَفْتُوحٌ الْآنَ.|The other door is open now.
What is the quickest useful direction?
إِلَى الشَّمَالِ!|To the north!
إِلَى الْجَنُوبِ!|To the south!
إِلَى الْغَرْبِ!|To the west!
ضَعِ التَّمْرَ عِنْدَ الْبَابِ الشَّمَالِيِّ.|Put the dates by the north door.
The wheel misses the step by a finger. Husna leans against the jamb and laughs.

H|Two correct labels|Husna
Husna|مِفْتَاحِي الْقَدِيمُ يَفْتَحُ الْبَابَ الْقَدِيمَ.|My old key opens the old door.
Sahl|وَمِفْتَاحُكِ الْجَدِيدُ يَفْتَحُ بَابَ مَخْزَنِ التَّمْرِ الْآنَ.|And your new key opens the door of the date store now.
How can both be right?
تَغَيَّرَ مَكَانُ التَّمْرِ.|The dates changed places.
تَغَيَّرَ لَوْنُ التَّمْرِ.|The dates changed colour.
تَغَيَّرَ اسْمُ حُسْنَى.|Husna’s name changed.
الْمِفْتَاحُ الْقَدِيمُ لِلْبَابِ الْقَدِيمِ.|The old key is for the old door.
Each key fits one door. The contents of the rooms changed. The promise engraved on the old tag did not.

J|The bell at the north store|The carriers
Yesterday’s order|خُذُوا الْمَفَاتِيحَ إِلَى الْحَدَّادِ.|Take the keys to the smith.
Kamal|أَعْطَيْتُ كُلَّ وَاحِدٍ مِنْهُمَا مِفْتَاحَهُ. لَا تَأْتُوا الْيَوْمَ.|I gave each of them their key. Do not come today.
Who still needs a visit?
لَا أَحَدَ.|Nobody.
الْحَدَّادُ فَقَطْ.|Just the smith.
السَّائِقُ وَالْحَدَّادُ.|The driver and the smith.
لَا تَأْخُذُوا الْمَفَاتِيحَ إِلَى الْحَدَّادِ.|Do not take the keys to the smith.
Husna locks up. Sahl walks with her to the bend, where both of them stop and go back to make sure.

F|The olive leaf|Kamal
Kamal|أَخْبَرَنِي سَهْلٌ أَنَّ أَبَاهُ وَضَعَ الْوَرَقَةَ هُنَا.|Sahl told me his father put the leaf here.
Sahl’s father|وَضَعْتُ وَرَقَةَ زَيْتُونٍ مَعَ الْمِفْتَاحِ لِأَتَذَكَّرَ الشَّجَرَةَ.|I put an olive leaf with the key to remember the tree.
Sahl|كَانَتِ الشَّجَرَةُ أَمَامَ الْبَابِ الْجَنُوبِيِّ.|The tree stood in front of the south door.
Whose memory explains the leaf?
ذِكْرَى أَبِي سَهْلٍ|Sahl’s father’s memory.
ذِكْرَى الْحَدَّادِ|The smith’s memory.
ذِكْرَى السَّائِقِ|The driver’s memory.
كَانَتْ شَجَرَةُ الزَّيْتُونِ أَمَامَ الْبَابِ.|The olive tree stood in front of the door.
A ring of pale roots is still visible in the threshold stone. A leaf used to be all the label anyone needed.
`
);
