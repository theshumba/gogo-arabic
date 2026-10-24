// The eight worlds in story order, each world's districts and the places inside each district.
// World names are the approved mockup's (docs/mockups/index.html, World 1 to 8), written with full
// harakat like the place labels. A district is named after its main place (its label and Arabic label
// in scripts/revamp/places), except Palm Village (PHRASES.village in experiments/five/shared/data.js)
// and the Library entrance, whose main court carries the world's own name, so it has no Arabic here.
// Facts are the ones the store sets (src/store/slices/openingSlice.js, src/data/oasis/districtTrials.js);
// the atlas test checks every one of them against NATIVE_TRIALS.

const d = (id, fact, en, ar, places) => ({ id, fact, en, ar, places });

export const WORLDS = [
  {
    id: 'oasis', en: 'Oasis Village', ar: 'قَرْيَةُ الْوَاحَةِ', readyFact: null,
    master: { trial: 'oasisMaster', fact: 'oasisMasterPassed', who: 'Nabil', whoAr: 'نَبِيل' },
    districts: [
      d('village', 'roadOpen', 'Palm Village', 'قَرْيَةُ النَّخِيلِ', ['bedroom', 'downstairs', 'bakery', 'village-corner', 'north-road']),
      d('groves', 'grovesPassed', 'The palm groves', 'بَسَاتِينُ النَّخِيلِ', ['palm-groves', 'omar-hut', 'date-store']),
      d('spring', 'springPassed', 'The Spring', 'الْعَيْنُ', ['spring', 'spring-cave']),
      d('souk', 'soukPassed', 'The Souk', 'السُّوقُ', ['souk', 'souk-bakery', 'spice-shop', 'travellers-inn', 'weaver-room', 'smith-workshop']),
      d('scholars', 'scholarsPassed', "The Scholars' Quarter", 'حَيُّ الْعُلَمَاءِ', ['scholars', 'kuttab', 'library']),
      d('caravan', 'caravanPassed', 'The Caravan Road', 'طَرِيقُ الْقَوَافِلِ', ['caravan-road', 'traveller-tent', 'fort-cellar']),
    ],
  },
  {
    id: 'library', en: 'Ancient Library', ar: 'الْمَكْتَبَةُ الْقَدِيمَةُ', readyFact: 'libraryEntranceReady',
    master: { trial: 'libraryMaster', fact: 'libraryMasterPassed', who: 'Ilyas', whoAr: 'إِلْيَاس' },
    districts: [
      d('libraryEntrance', 'libraryEntrancePassed', 'The Library entrance', null, ['library-court', 'library-welcome', 'bookstall', 'tea-room', 'courier-desk']),
      d('binders', 'bindersPassed', "The binders' yard", 'سَاحَةُ الْمُجَلِّدِينَ', ['binders-yard', 'paper-store', 'binding-workshop', 'drying-room']),
      d('catalogue', 'cataloguePassed', 'The Catalogue hall', 'قَاعَةُ الْفِهْرِسِ', ['catalogue-hall']),
      d('script', 'scriptPassed', 'The Script School', 'مَدْرَسَةُ الْخَطِّ', ['script-court', 'script-class', 'letter-workshop', 'vowel-room']),
      d('observatory', 'observatoryPassed', 'The Observatory', 'الْمَرْصَدُ', ['observatory-court', 'observatory-roof', 'observation-records', 'instrument-workshop']),
      d('archives', 'archivesPassed', 'The Archives', 'دَارُ الْمَحْفُوظَاتِ', ['archive-gate', 'archive-hall']),
    ],
  },
  {
    id: 'market', en: 'Desert Marketplace', ar: 'سُوقُ الصَّحْرَاءِ', readyFact: 'marketArrivalReady',
    master: { trial: 'marketMaster', fact: 'marketMasterPassed', who: 'Tahir', whoAr: 'طَاهِر' },
    districts: [
      d('marketArrival', 'marketArrivalPassed', 'The Caravan arrival yard', 'سَاحَةُ وُصُولِ الْقَوَافِلِ', ['market-arrival', 'weigh-house', 'order-desk']),
      d('provisions', 'provisionsPassed', 'The Produce square', 'سَاحَةُ الْمُؤَنِ', ['provision-square', 'grocer', 'grain-store', 'shared-kitchen']),
      d('makers', 'makersPassed', "The Makers' Court", 'سَاحَةُ الصُّنَّاعِ', ['makers-court', 'pottery', 'metalwork', 'textile-room']),
      d('exchange', 'exchangePassed', 'The Exchange Plaza', 'سَاحَةُ الصَّرْفِ', ['exchange-plaza', 'shared-counter', 'account-room', 'exchange-house']),
      d('evening', 'eveningPassed', 'The Evening Square', 'سَاحَةُ الْمَسَاءِ', ['evening-square', 'coffee-room', 'story-room']),
      d('council', 'councilPassed', 'The Council court', 'سَاحَةُ الْمَجْلِسِ', ['council-court', 'council-room', 'contract-room', 'warehouse']),
    ],
  },
  {
    id: 'farm', en: 'Farmland', ar: 'الْحُقُولُ', readyFact: 'farmVillageReady',
    master: { trial: 'farmlandMaster', fact: 'farmlandMasterPassed', who: 'Akram', whoAr: 'أَكْرَم' },
    districts: [
      d('farmVillage', 'farmVillagePassed', 'The Farm Square', 'سَاحَةُ الْمَزْرَعَةِ', ['farm-square', 'farm-kitchen', 'tool-shed']),
      d('canal', 'canalPassed', 'The Canal Junction', 'مُلْتَقَى الْقَنَوَاتِ', ['canal-junction', 'sluice-house']),
      d('orchard', 'orchardPassed', 'The orchard', 'الْبُسْتَانُ', ['sorting-yard', 'preserving-kitchen']),
      d('animalCare', 'animalCarePassed', "The keeper's yard", 'سَاحَةُ الرَّاعِي', ['keepers-yard']),
      d('farmWorkshops', 'farmWorkshopsPassed', 'The Workshop court', 'سَاحَةُ الْوَرَشِ', ['workshop-court', 'joinery']),
      d('harvest', 'harvestPassed', 'The Harvest green', 'سَاحَةُ الْحَصَادِ', ['harvest-green', 'harvest-kitchen', 'seed-library']),
    ],
  },
  {
    id: 'camp', en: 'Bedouin Camp', ar: 'مُخَيَّمُ الْبَدْوِ', readyFact: 'campWelcomeReady',
    master: { trial: 'campMaster', fact: 'campMasterPassed', who: 'Sufyan', whoAr: 'سُفْيَان' },
    districts: [
      d('campWelcome', 'campWelcomePassed', 'Tent Lane', 'دَرْبُ الْخِيَامِ', ['camp-arrival', 'host-tent', 'maker-tent']),
      d('campHerds', 'campHerdsPassed', 'The Herd gate', 'بَوَّابَةُ الْقَطِيعِ', ['herd-gate', 'supply-tent']),
      d('campWeavers', 'campWeaversPassed', 'The Weavers court', 'سَاحَةُ النَّسَّاجِينَ', ['weavers-court', 'loom-tent', 'dye-tent']),
      d('campStories', 'campStoriesPassed', 'The Story circle', 'حَلْقَةُ الْحِكَايَاتِ', ['story-circle', 'record-tent']),
      d('campStars', 'campStarsPassed', 'The Watch ground', 'مَرْصَدُ التَّلِّ', ['watch-ground', 'chart-tent']),
      d('campDeparture', 'campDeparturePassed', 'The Departure circle', 'حَلْقَةُ الرَّحِيلِ', ['departure-circle', 'council-tent', 'store-tent']),
    ],
  },
  {
    id: 'mountain', en: 'Mountain Village', ar: 'قَرْيَةُ الْجَبَلِ', readyFact: 'mountainArrivalReady',
    master: { trial: 'mountainMaster', fact: 'mountainMasterPassed', who: 'Adila', whoAr: 'عَادِلَة' },
    districts: [
      d('mountainArrival', 'mountainArrivalPassed', 'The Arrival bend', 'مُنْعَطَفُ الْوُصُولِ', ['mountain-arrival', 'rest-house']),
      d('mountainHealer', 'mountainHealerPassed', "The Healer's court", 'سَاحَةُ الطَّبِيبِ', ['healer-court', 'clinic']),
      d('mountainHearth', 'mountainHearthPassed', 'Hearth Lane', 'دَرْبُ الْمَوْقِدِ', ['hearth-lane', 'hearth-kitchen']),
      d('mountainWeather', 'mountainWeatherPassed', 'The Weather station', 'مَحَطَّةُ الطَّقْسِ', ['weather-station', 'weather-hut']),
      d('mountainShelter', 'mountainShelterPassed', 'The Shelter yard', 'سَاحَةُ الْمَلَاجِئِ', ['shelter-yard', 'shelter-workshop']),
      d('mountainPass', 'mountainPassPassed', 'The Pass gate', 'بَوَّابَةُ الْمَمَرِّ', ['pass-gate', 'scholar-house']),
    ],
  },
  {
    id: 'coast', en: 'Coastal Port', ar: 'الْمِينَاءُ', readyFact: 'coastalArrivalReady',
    master: { trial: 'coastalMaster', fact: 'coastalMasterPassed', who: 'Maryam', whoAr: 'مَرْيَم' },
    districts: [
      d('coastalArrival', 'coastalArrivalPassed', 'The Arrival quay', 'رَصِيفُ الْوُصُولِ', ['harbour-quay', 'quay-store', 'record-room']),
      d('coastalBoatyard', 'coastalBoatyardPassed', 'The Boatyard', 'حَوْضُ السُّفُنِ', ['boatyard', 'timber-shop', 'sail-loft']),
      d('coastalTravel', 'coastalTravelPassed', 'The Travel office lane', 'دَرْبُ مَكْتَبِ السَّفَرِ', ['travel-lane', 'travel-office', 'logbook-room', 'hind-home']),
      d('coastalIslets', 'coastalIsletsPassed', 'The Islets', 'الْجُزُرُ', ['islets', 'fisher-house']),
      d('coastalDeliveries', 'coastalDeliveriesPassed', 'The Delivery quay', 'رَصِيفُ التَّوْصِيلِ', ['delivery-quay', 'cargo-store', 'repair-shed', 'dispatch-office', 'hani-home']),
      d('coastalVoyage', 'coastalVoyagePassed', 'The Departure quay', 'رَصِيفُ الْمُغَادَرَةِ', ['departure-quay', 'departure-office', 'coastal-scholar-room']),
    ],
  },
  {
    id: 'palace', en: 'Royal Palace', ar: 'الْقَصْرُ الْمَلَكِيُّ', readyFact: 'palaceArrivalReady',
    master: { trial: 'palaceMaster', fact: 'royalMasterPassed', who: 'Rashida', whoAr: 'رَشِيدَة' },
    districts: [
      d('palace_arrival', 'palaceArrivalPassed', 'The Petition court', 'سَاحَةُ الْعَرَائِضِ', ['palace-gate', 'petition-register', 'library-office', 'garden-office']),
      d('palace_chancery', 'palaceChanceryPassed', 'The Chancery court', 'سَاحَةُ الدِّيوَانِ', ['chancery-court', 'address-desk', 'writing-room', 'collation-room']),
      d('palace_gallery', 'palaceGalleryPassed', 'The Reading gallery', 'رِوَاقُ الْقِرَاءَةِ', ['gallery-court', 'endings-room', 'comparison-room', 'amendment-room']),
      d('palace_gardens', 'palaceGardensPassed', 'The Palace gardens', 'حَدَائِقُ الْقَصْرِ', ['palace-gardens', 'keeper-room', 'seed-room']),
      d('palace_council', 'palaceCouncilPassed', 'The Consultation court', 'سَاحَةُ الشُّورَى', ['consultation-court', 'small-council', 'waiting-room']),
      d('palace_audience', 'palaceAudiencePassed', 'The Royal court', 'سَاحَةُ الْمَجْلِسِ الْمَلَكِيِّ', ['audience-court', 'audience-hall', 'manuscript-room', 'teachers-room', 'palace-scholar-room', 'manuscript-hall']),
    ],
  },
];

const BY_PLACE = new Map(WORLDS.flatMap((world) => world.districts.flatMap((district) => district.places.map((place) => [place, { world, district }]))));

export const worldById = (id) => WORLDS.find((w) => w.id === id) || null;
export const worldOf = (placeId) => BY_PLACE.get(placeId)?.world || null;
export const districtOf = (placeId) => BY_PLACE.get(placeId)?.district || null;

// A world is reached when its first district's Ready fact or the previous master's Passed fact is set,
// or the player is standing in it. The Oasis, where everyone starts, is always reached.
export function isReached(world, opening, placeId) {
  const facts = opening?.facts || {};
  const i = WORLDS.indexOf(world);
  if (i <= 0) return i === 0;
  return Boolean((world.readyFact && facts[world.readyFact]) || facts[WORLDS[i - 1].master.fact] || worldOf(placeId) === world);
}

export const reachedWorlds = (opening, placeId) => WORLDS.filter((w) => isReached(w, opening, placeId));

export const districtDone = (opening, district) => Boolean(opening?.facts?.[district.fact]);
export const masterDone = (opening, world) => Boolean(opening?.facts?.[world.master.fact]);
