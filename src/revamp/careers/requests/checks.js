import { weavingStops } from './weaving.js';
import { growerStops } from './grower.js';
import { coastStops } from './coast.js';
import { joinersStops } from './joiners.js';
import { bindersStops } from './binders.js';
import { guidesStops } from './guides.js';
import { oasisTrailStops } from './oasisTrail.js';
import { libraryTrailStops } from './libraryTrail.js';
import { marketTrailStops } from './marketTrail.js';
import { farmTrailStops } from './farmTrail.js';
import { campTrailStops } from './campTrail.js';
import { mountainTrailStops } from './mountainTrail.js';
import { coastTrailStops } from './coastTrail.js';
import { palaceTrailStops } from './palaceTrail.js';
import { oasisCouncilStops } from './oasisCouncil.js';
import { libraryCouncilStops } from './libraryCouncil.js';
import { marketCouncilStops } from './marketCouncil.js';
import { farmCouncilStops } from './farmCouncil.js';
import { campCouncilStops } from './campCouncil.js';
import { mountainCouncilStops } from './mountainCouncil.js';
import { coastCouncilStops } from './coastCouncil.js';
import { palaceCouncilStops } from './palaceCouncil.js';
import { line } from './form.js';

// Secondary documents encountered on the way to the writing desk. Sign
// strings use only the established word book. Newly written text is a draft.
export const checks = {
  ...palaceCouncilStops,
  ...coastCouncilStops,
  ...mountainCouncilStops,
  ...campCouncilStops,
  ...farmCouncilStops,
  ...marketCouncilStops,
  ...libraryCouncilStops,
  ...oasisCouncilStops,
  ...palaceTrailStops,
  ...coastTrailStops,
  ...mountainTrailStops,
  ...campTrailStops,
  ...farmTrailStops,
  ...marketTrailStops,
  ...libraryTrailStops,
  ...oasisTrailStops,
  ...guidesStops,
  ...bindersStops,
  ...joinersStops,
  ...coastStops,
  ...growerStops,
  ...weavingStops,
  'WRK-POT-2': {
    station: 1,
    title: 'From Samir’s seat',
    prompt: 'Face the garden, then choose the side where his hand will be.',
    speech: line(
      'أَرَى الْحَدِيقَةَ أَمَامِي. أَيْنَ أَضَعُ يَدِي الْيُسْرَى؟',
      'Arā l-ḥadīqata amāmī. Ayna aḍaʿu yadī l-yusrā?',
      'I can see the garden in front of me. Where do I put my left hand?'
    ),
    options: ['yamin', 'yasar'],
    sequence: [1],
    outcome: 'The handle goes to the left of the garden facing Samir.',
  },
  'WRK-POT-6': {
    station: 4,
    title: 'Two recipients',
    prompt: 'Read the recipients in order, Huda’s card first.',
    speech: line(
      'كَتَبْتُ أَنَا لِمُعَلِّمِي، وَكَتَبَ أَخِي لِخَالَتِي.',
      'Katabtu anā li-muʿallimī, wa-kataba akhī li-khālatī.',
      'I wrote to my teacher and my brother wrote to my maternal aunt.'
    ),
    options: [
      line('إِلَى خَالَتِي.', 'Ilā khālatī.', 'To my maternal aunt.'),
      line('إِلَى عَمَّتِي.', 'Ilā ʿammatī.', 'To my paternal aunt.'),
      line('إِلَى مُعَلِّمِي.', 'Ilā muʿallimī.', 'To my teacher.'),
    ],
    sequence: [2, 0],
    outcome: 'Huda wrote to her teacher. Her brother wrote to their mother’s sister.',
  },
  'WRK-POT-7': {
    station: 2,
    title: 'Letter by letter',
    prompt:
      'Place the three letters of her name in reading order. Begin with the one that has a dot.',
    speech: line(
      'اسْمُهَا نُورٌ. أَيَّ حَرْفٍ نَضَعُ أَوَّلًا؟',
      'Ismuhā Nūr. Ayya ḥarfin naḍaʿu awwalan?',
      'Her name is Nur. Which letter do we put first?'
    ),
    options: [
      line('رَاءٌ', 'Rāʾ', 'rāʾ'),
      line('نُونٌ', 'Nūn', 'nūn'),
      line('وَاوٌ', 'Wāw', 'wāw'),
    ],
    sequence: [1, 2, 0],
    outcome: 'Nūn comes first. The dot is above it, then wāw and rāʾ follow.',
  },
  'WRK-BAK-3': {
    station: 1,
    title: 'One order or two?',
    prompt: 'Read the line on the back of the ticket. Which count belongs in the order book?',
    speech: line(
      'نَدْعُو عَشَرَةَ أَشْخَاصٍ إِلَى كُلِّ مَائِدَةٍ مِنَ الْمَوَائِدِ الْأَرْبَعِ.',
      'Nadʿū ʿasharata ashkhāṣin ilā kulli māʾidatin mina l-mawāʾidi l-arbaʿ.',
      'We’re inviting ten people to each of the four tables.'
    ),
    options: [
      line('أَرْبَعَةُ ضُيُوفٍ.', 'Arbaʿatu ḍuyūf.', 'Four guests.'),
      line('أَرْبَعُونَ ضَيْفًا.', 'Arbaʿūna ḍayfan.', 'Forty guests.'),
      line(
        'أَرْبَعَةٌ وَأَرْبَعُونَ ضَيْفًا.',
        'Arbaʿatun wa-arbaʿūna ḍayfan.',
        'Forty-four guests.'
      ),
    ],
    sequence: [1],
    outcome: 'Ten guests per table, four tables. Both orders were for the same forty people.',
  },
  'WRK-BAK-5': {
    station: 4,
    title: 'The missing words',
    prompt: 'Put together the order Nabil heard. Start with his number.',
    speech: line(
      'أَذْكُرُ أَنَّهُ قَالَ ثَلَاثَةً، وَلَا أَذْكُرُ الْبَاقِيَ.',
      'Adhkuru annahu qāla thalāthatan, wa-lā adhkuru l-bāqī.',
      'I remember he said three. I forget the rest.'
    ),
    options: [
      line('أَرْغِفَةٍ', 'Arghifatin', 'loaves'),
      line('لِلْمَطْحَنَةِ', 'li-l-maṭḥana', 'for the mill'),
      line('ثَلَاثَةُ', 'Thalāthatu', 'Three'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Number, loaves, destination. This basket goes to the mill.',
  },
  'WRK-BAK-6': {
    station: 1,
    title: 'The two hooks',
    prompt: 'Label the hooks from left to right. Leave out both family names.',
    speech: line(
      'الْكِيسُ الْأَوَّلُ لِلتَّاسِعَةِ، وَالثَّانِي بَعْدَهُ بِسَاعَةٍ.',
      'Al-kīsu l-awwalu li-t-tāsiʿa, wa-th-thānī baʿdahu bi-sāʿa.',
      'The first bag is for nine. The second one is an hour later.'
    ),
    options: [
      line('السَّاعَةُ الْعَاشِرَةُ', 'As-sāʿatu l-ʿāshira', 'Ten o’clock'),
      line('السَّاعَةُ الثَّامِنَةُ', 'As-sāʿatu th-thāmina', 'Eight o’clock'),
      line('السَّاعَةُ التَّاسِعَةُ', 'As-sāʿatu t-tāsiʿa', 'Nine o’clock'),
    ],
    sequence: [2, 0],
    outcome: 'Nine, then ten. Both bags have a time on them.',
  },
  'JOU-OAS-1': {
    route: [1, 6, 7],
    station: 1,
    title: 'The way back',
    prompt: 'Mark each place in the order Hassan names it.',
    speech: line(
      'سَنَنْزِلُ مِنَ التَّلِّ وَنَمُرُّ بِالْبِئْرِ ثُمَّ نَعُودُ إِلَى الْبَيْتِ.',
      'Sananzilu mina t-talli wa-namurru bi-l-biʾri thumma naʿūdu ila l-bayt.',
      'We’ll come down from the hill, pass the well and then return to the house.'
    ),
    options: ['bayt', 'tall', 'bir'],
    sequence: [1, 2, 0],
    outcome: 'The hill comes first. The well is the last stop before home.',
  },
  'JOU-LIB-5': {
    route: [3, 6, 1],
    station: 3,
    title: 'Retrace the path',
    prompt: 'Follow the directions in the margin in reverse.',
    speech: line(
      'نَحْنُ فِي الْحَدِيقَةِ. كَيْفَ نَعُودُ مِنْ حَيْثُ أَتَيْنَا؟',
      'Naḥnu fi l-ḥadīqa. Kayfa naʿūdu min ḥaythu ataynā?',
      'We’re in the garden. How do we get back the way we came?'
    ),
    options: ['bir', 'hadiqa', 'bab'],
    sequence: [1, 0, 2],
    outcome: 'The way home starts in the garden and finishes at the door.',
  },
  'PET-OAS-3': {
    station: 7,
    title: 'The council copy',
    prompt: 'Choose the line that accounts for every adult on the list.',
    speech: line(
      'كَمْ بَالِغًا وَقَّعَ الطَّلَبَ؟',
      'Kam bālighan waqqaʿa ṭ-ṭalab?',
      'How many adults signed the request?'
    ),
    options: [
      line('أَحَدَ عَشَرَ بَالِغًا.', 'Aḥada ʿashara bālighan.', 'Eleven adults.'),
      line('أَرْبَعُونَ بَالِغًا.', 'Arbaʿūna bālighan.', 'Forty adults.'),
      line(
        'تِسْعَةٌ وَعِشْرُونَ بَالِغًا.',
        'Tisʿatun wa-ʿishrūna bālighan.',
        'Twenty-nine adults.'
      ),
    ],
    sequence: [2],
    outcome:
      'Everyone stays on the list. Eleven of the forty are children, so there are twenty-nine adults.',
  },
  'SCR-OAS-08': {
    station: 1,
    title: 'The address',
    prompt: 'Pick a greeting that works without a name.',
    speech: line(
      'لَا أَعْرِفُ مَنْ يَسْكُنُ هُنَاكَ الْآنَ.',
      'Lā aʿrifu man yaskunu hunāka l-ān.',
      'I don’t know who lives there now.'
    ),
    options: [
      line('إِلَى سُكَّانِ الْبَيْتِ.', 'Ilā sukkāni l-bayt.', 'To the residents of the house.'),
      line('إِلَى عَمِّي الْعَزِيزِ.', 'Ilā ʿammī l-ʿazīz.', 'To my dear uncle.'),
      line('إِلَى صَدِيقِي الْقَدِيمِ.', 'Ilā ṣadīqī l-qadīm.', 'To my old friend.'),
    ],
    sequence: [0],
    outcome: 'The residents can read the request without deciding whose name should be on it.',
  },
};
