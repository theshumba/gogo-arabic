import { investigation } from '../paper.js';
export const soap = investigation(
  {
    id: 'date-soap',
    source: 'CAS-OAS-04',
    title: 'Soap that smells of dates',
    subject: 'صَابُونٌ',
    scene: 'soap',
    person: 'Rashida',
    place: 'souk',
    object: "the spicer's stall",
    brief:
      'One customer has walked back across the market for six more bars of soap. Another wants to give hers back. Both point to the same little shelf.',
    decision: 'How should Rashida mark the two kinds?',
    options: [
      [
        'Press a palm leaf into the scented bar',
        'Rashida lifts the leaf and sees each fine vein in the soap. The fresh bars dry in the shade.',
        'A delicate leaf marks the soap with a scent. The mark survives the first wash.',
      ],
      [
        'Keep two baskets, one on each side',
        'Hassan gives her a small basket with a high handle for the plain bars. She puts the other by the dates.',
        'A child too short to read the labels reaches straight for the basket with the high handle.',
      ],
    ],
    extra:
      'There is a small slip under the last bar. The woman who wanted her money back has written to the stall.',
  },
  `
A|The two customers|Rashida
Amina|أَعْجَبَتْنِي رَائِحَةُ التَّمْرِ فِي هَذَا الصَّابُونِ.|I liked the smell of dates in this soap.
Samira|اشْتَرَيْتُهُ لِأَنِّي ظَنَنْتُ أَنَّهُ بِلَا رَائِحَةٍ.|I bought it because I thought it was unscented.
Which customer expected the plain bar?
سَمِيرَةُ|Samira.
آمِنَةُ|Amina.
رَشِيدَةُ|Rashida.
ظَنَّتْ سَمِيرَةُ أَنَّ الصَّابُونَ بِلَا رَائِحَةٍ.|Samira thought the soap was unscented.
Samira produces her receipt. The paper still smells faintly sweet.

D|An awkward return|Samira
Samira|فَتَحْتُ الْغِلَافَ قَبْلَ أَنْ أَقْرَأَ مَا عَلَيْهِ.|I opened the wrapper before I read what was on it.
Rashida|لَهَا أَنْ تَخْتَارَ قِطْعَةً أُخْرَى أَوْ تَسْتَرِدَّ ثَمَنَهَا.|She can choose another bar or have her money back.
What can you offer her?
قِطْعَةً أُخْرَى أَوْ ثَمَنَهَا|Another bar or its price.
غِلَافًا جَدِيدًا فَقَطْ|Only a new wrapper.
نِصْفَ الثَّمَنِ فَقَطْ|Only half the price.
لَكِ أَنْ تَخْتَارِي قِطْعَةً أُخْرَى.|You may choose another bar.
Samira goes quietly round to the back of the stall to compare the two kinds.

E|Six of them|Amina
Amina|أُرِيدُ سِتَّ قِطَعٍ، لَا سِتَّ عُلَبٍ.|I want six bars, not six boxes.
The wrapper|فِي كُلِّ عُلْبَةٍ قِطْعَتَانِ.|Each box contains two bars.
How many full boxes will do?
ثَلَاثُ عُلَبٍ|Three boxes.
سِتُّ عُلَبٍ|Six boxes.
عُلْبَتَانِ|Two boxes.
فِي ثَلَاثِ عُلَبٍ سِتُّ قِطَعٍ.|There are six bars in three boxes. Start with the boxes.
Rashida sets out three boxes. They all have a small brown patch on the underside.

F|The date seller|Hassan
Amina|سَمِعْتُ أَنَّ التَّمْرَ دَخَلَ فِي صُنْعِ الصَّابُونِ.|I heard that dates were used to make the soap.
The maker|صَنَعْتُهُ مِنْ زَيْتِ الزَّيْتُونِ فَقَطْ.|I made it from olive oil alone.
Hassan|رَأَيْتُ الْعُلَبَ فِي صُنْدُوقِ التَّمْرِ.|I saw the boxes in the date crate.
What did Hassan actually see?
عُلَبًا فِي صُنْدُوقٍ|Boxes inside a crate.
تَمْرًا فِي الزَّيْتِ|Dates in the oil.
زَيْتًا فِي الصُّنْدُوقِ|Oil in the crate.
رَأَى حَسَنٌ الْعُلَبَ فِي صُنْدُوقِ التَّمْرِ.|Hassan saw the boxes in the date crate.
Rashida fetches the wooden crate. A dark line on its floor matches the marks on the boxes.

G|A second delivery|The porter
The porter|وَصَلَتْ عُلَبٌ جَدِيدَةٌ. سَأَضَعُهَا مَعَ التَّمْرِ.|New boxes have arrived. I will put them with the dates.
Rashida|أُرِيدُ أَنْ تَبْقَى هَذِهِ الْعُلَبُ بِلَا رَائِحَةٍ.|I want these boxes to stay unscented.
What should the porter hear first?
أَبْعِدْهَا عَنِ التَّمْرِ!|Keep them away from the dates!
اِفْتَحْ صُنْدُوقَ التَّمْرِ!|Open the date crate!
ضَعْهَا فَوْقَ التَّمْرِ!|Put them on top of the dates!
ضَعِ الْعُلَبَ عَلَى الرَّفِّ الْآخَرِ.|Put the boxes on the other shelf.
The porter moves his elbow just in time. One box is still in his hand.

H|The two labels|Rashida
The maker|لَمْ أُضِفْ إِلَى الصَّابُونِ شَيْئًا.|I added nothing to the soap.
Samira|لَكِنَّ رَائِحَةَ التَّمْرِ ظَاهِرَةٌ عَلَى الْغِلَافِ.|But the smell of dates is clear on the wrapper.
Which part can carry the scent even if the maker added nothing?
الْغِلَافُ|The wrapper.
الرَّفُّ الْفَارِغُ|The empty shelf.
قَائِمَةُ الْأَسْعَارِ|The price list.
لِلْغِلَافِ رَائِحَةُ التَّمْرِ.|The wrapper has the smell of dates.
Amina holds the bare bar to her nose, then the empty wrapping. “I think I might have bought the paper.”

I|A small drawer|Amina
Rashida|لِمَاذَا تَحْتَاجِينَ إِلَى سِتِّ قِطَعٍ؟|Why do you need six bars?
Amina|أُحِبُّ أَنْ تَكُونَ لِثِيَابِي هَذِهِ الرَّائِحَةُ. عِنْدِي سِتَّةُ أَدْرَاجٍ.|I like my clothes to have this smell. I have six drawers.
What does she really want?
رَائِحَةً طَيِّبَةً لِلثِّيَابِ|A pleasant smell for the clothes.
سِتَّةَ أَدْرَاجٍ جَدِيدَةً|Six new drawers.
ثِيَابًا جَدِيدَةً|New clothes.
تُرِيدُ آمِنَةُ رَائِحَةً طَيِّبَةً لِثِيَابِهَا.|Amina wants a pleasant smell for her clothes.
Rashida wraps six small pieces of cloth in the old paper. Amina asks to have the bars as well.

J|A second visit|The keeper of the till
Samira’s slip|أَخَذْتُ قِطْعَةً أُخْرَى مَكَانَ الْأُولَى.|I took another bar in place of the first.
A note beside the coins|رُدُّوا إِلَى سَمِيرَةَ ثَمَنَ الصَّابُونِ.|Return the price of the soap to Samira.
Which instruction needs crossing out?
رَدُّ الثَّمَنِ|Refunding the price.
فَتْحُ الدُّكَّانِ|Opening the shop.
وَزْنُ التَّمْرِ|Weighing the dates.
أَخَذَتْ سَمِيرَةُ قِطْعَةً أُخْرَى.|Samira took another bar.
The keeper closes the till. On the back of the slip Samira has traced the outline of a date leaf.
`
);
