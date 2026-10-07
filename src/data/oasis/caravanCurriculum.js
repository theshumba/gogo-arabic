import { DEPARTURE_LINES } from './caravanDeparture.js';
const review='pending-native-review';
const word=(ar,tr,en,icon,source)=>({ar,tr,en,icon,source,review});
const local=(id)=>`src/data/vocabulary.json#${id}; authored fully vowelled nominative teaching form`;
export const CARAVAN_WORDS={
  hisan:word('حِصَانٌ','ḥiṣān','horse','caravan-horse',local('horse_1')),
  habl:word('حَبْلٌ','ḥabl','rope','caravan-rope',local('weak_1.exampleSentence')),
  shams:word('شَمْسٌ','shams','sun','caravan-sun',local('sun_w14')),
  rih:word('رِيحٌ','rīḥ','wind','caravan-wind',local('wind_w26')),
  matar:word('مَطَرٌ','maṭar','rain','caravan-rain',local('rain_w25')),
  sahab:word('سَحَابٌ','saḥāb','clouds','caravan-cloud','authored collective noun; qualified/native review pending'),
  shamal:word('شَمَالٌ','shamāl','north','caravan-north',local('north_1')),
  janub:word('جَنُوبٌ','janūb','south','caravan-south',local('south_1')),
  sharq:word('شَرْقٌ','sharq','east','caravan-east',local('east_1')),
  gharb:word('غَرْبٌ','gharb','west','caravan-west',local('west_1')),
  khayma:word('خَيْمَةٌ','khayma','tent','caravan-tent','authored noun; qualified/native review pending'),
  hisn:word('حِصْنٌ','ḥiṣn','fort','caravan-fort-gate','authored noun; qualified/native review pending'),
  rihla:word('رِحْلَةٌ','riḥla','journey','caravan-journey',local('bismillah.exampleSentence')),
  musafir:word('مُسَافِرٌ','musāfir','traveller','caravan-traveller','authored noun; qualified/native review pending'),
  jiha:word('جِهَةٌ','jiha','direction','caravan-compass','authored noun; qualified/native review pending'),
  harr:word('حَارٌّ','ḥārr','hot','caravan-hot',local('sand_w17.exampleSentence')),
};
export const CARAVAN_STUDY={
  dunewest:{title:'Words for the caravan road',words:['tariq','raml','khayma','rihla','musafir']},
  duneeast:{title:'Weather on the dunes',words:['shams','rih','matar','sahab','harr']},
  camelcamp:{title:'Animals and their supplies',words:['jamal','hisan','tibn','maa','habl']},
  fortruins:{title:'The old fort words',words:['hisn','bab','sakhra','zill']},
  libraryborder:{title:'Directions beside the standing stones',words:['shamal','janub','sharq','gharb','jiha']},
  travellertent:{title:'The traveller’s supplies',words:['musafir','khayma','habl','maa']},
  caravantent:{title:'Reading the route compass',words:['jiha','shamal','janub','sharq','gharb']},
  fortcellar:{title:'The cellar return',words:['bab','janub','hisn','zill']},
};
export const CARAVAN_DISTRICT={words:[...new Set(Object.values(CARAVAN_STUDY).flatMap(s=>s.words))],strong:0.97};
export const CARAVAN_CLUES={
  camp:{ar:'الْخَيْمَةُ فِي الْغَرْبِ.',en:'The tent is in the west.',source:'authored fusha location sentence; qualified/native review pending',review},
  fort:{ar:'الْحِصْنُ فِي الشَّمَالِ.',en:'The fort is in the north.',source:'authored fusha location sentence; qualified/native review pending',review},
  return:{ar:'الْبَابُ فِي الْجَنُوبِ.',en:'The door is in the south.',source:'authored fusha location sentence; qualified/native review pending',review},
};
export const CARAVAN_AUDIO={...CARAVAN_WORDS,...DEPARTURE_LINES,...Object.fromEntries(Object.entries(CARAVAN_CLUES).map(([id,line])=>[`caravanClue${id}`,line]))};
