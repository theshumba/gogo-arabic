// The later worlds, in story order, for the tap-only world play-through (scripts/revamp/play-world.mjs).
// Each errand is [trial, teacher's place, teacher, [[talk|look, place, person or thing], ...]], the same
// lists the story tests use. `ready` names the store action each district's teacher dispatches.
export const OASIS_AND_LIBRARY = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster',
  'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster'];

export const READY = {
  libraryEntrance: 'rememberLibraryEntrance', binders: 'rememberBinders', catalogue: 'rememberCatalogue', script: 'rememberScriptSchool', observatory: 'rememberObservatory', archives: 'rememberArchives',
  marketArrival: 'rememberMarketArrival', provisions: 'rememberProvisions', makers: 'rememberMakers', exchange: 'rememberExchange', evening: 'rememberEvening', council: 'rememberCouncil',
  farmVillage: 'rememberFarmVillage', canal: 'rememberCanal', orchard: 'rememberOrchard', animalCare: 'rememberAnimalCare', farmWorkshops: 'rememberFarmWorkshops', harvest: 'rememberHarvest',
  campWelcome: 'rememberBedouinWelcome', campHerds: 'rememberBedouinHerds', campWeavers: 'rememberBedouinWeavers', campStories: 'rememberBedouinStories', campStars: 'rememberBedouinStars', campDeparture: 'rememberBedouinDeparture',
  mountainArrival: 'rememberMountainArrival', mountainHealer: 'rememberMountainHealer', mountainHearth: 'rememberMountainHearth', mountainWeather: 'rememberMountainWeather', mountainShelter: 'rememberMountainShelter', mountainPass: 'rememberMountainPass',
  coastalArrival: 'rememberCoastalArrival', coastalBoatyard: 'rememberCoastalBoatyard',
};
// Districts whose ready action takes the district as its payload.
export const READY_WITH_PAYLOAD = ['coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage', 'palaceArrival', 'palaceChancery', 'palaceGallery', 'palaceGardens', 'palaceCouncil', 'palaceAudience'];

export const WORLDS = {
  market: {
    trials: ['marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster'],
    enter: ['archive-gate', 'market-arrival'],
    places: ['market-arrival', 'weigh-house', 'order-desk', 'provision-square', 'grocer', 'grain-store', 'shared-kitchen', 'makers-court', 'pottery', 'metalwork', 'textile-room',
      'exchange-plaza', 'shared-counter', 'account-room', 'exchange-house', 'evening-square', 'coffee-room', 'story-room', 'council-court', 'council-room', 'contract-room', 'warehouse'],
    errands: [
      ['marketArrival', 'market-arrival', 'qasim', [['talk', 'weigh-house', 'iman'], ['talk', 'order-desk', 'nawal'], ['talk', 'market-arrival', 'usama']]],
      ['provisions', 'provision-square', 'rami', [['talk', 'grocer', 'bashir'], ['talk', 'grain-store', 'harun'], ['talk', 'shared-kitchen', 'sanaa']]],
      ['makers', 'makers-court', 'nabil', [['talk', 'pottery', 'salma'], ['talk', 'metalwork', 'idris'], ['talk', 'textile-room', 'huda']]],
      ['exchange', 'exchange-plaza', 'firas', [['talk', 'shared-counter', 'hala'], ['talk', 'account-room', 'mahir'], ['talk', 'exchange-house', 'adnan']]],
      ['evening', 'evening-square', 'safwan', [['talk', 'coffee-room', 'maysun'], ['talk', 'story-room', 'razan'], ['talk', 'evening-square', 'walid']]],
      ['council', 'council-court', 'sabir', [['talk', 'council-room', 'fadila'], ['talk', 'contract-room', 'rim'], ['talk', 'warehouse', 'suhayl']]],
    ],
    master: ['contract-room', 'tahir'],
  },
  farm: {
    trials: ['farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'farmlandMaster'],
    enter: ['council-court', 'farm-square'],
    places: ['farm-square', 'farm-kitchen', 'tool-shed', 'canal-junction', 'sluice-house', 'sorting-yard', 'preserving-kitchen', 'keepers-yard', 'workshop-court', 'joinery', 'harvest-green', 'harvest-kitchen', 'seed-library'],
    errands: [
      ['farmVillage', 'farm-square', 'naim', [['talk', 'farm-square', 'hajar'], ['talk', 'tool-shed', 'zubayr'], ['talk', 'farm-kitchen', 'samah']]],
      ['canal', 'canal-junction', 'hamid', [['talk', 'sluice-house', 'lubna'], ['talk', 'sluice-house', 'lubna'], ['talk', 'canal-junction', 'hanan']]],
      ['orchard', 'sorting-yard', 'salih', [['talk', 'sorting-yard', 'dalia'], ['talk', 'sorting-yard', 'fouad'], ['talk', 'preserving-kitchen', 'asma']]],
      ['animalCare', 'keepers-yard', 'yahya', [['look', 'keepers-yard', 'trough'], ['look', 'keepers-yard', 'pasture gate'], ['talk', 'keepers-yard', 'dawud']]],
      ['farmWorkshops', 'workshop-court', 'sadiq', [['talk', 'workshop-court', 'marwan'], ['talk', 'joinery', 'imran'], ['talk', 'workshop-court', 'sadiq2']]],
      ['harvest', 'harvest-green', 'fathi', [['talk', 'harvest-green', 'bushra'], ['talk', 'harvest-green', 'hamza'], ['talk', 'harvest-kitchen', 'maimuna']]],
    ],
    master: ['seed-library', 'akram'],
  },
  camp: {
    trials: ['campWelcome', 'campHerds', 'campWeavers', 'campStories', 'campStars', 'campDeparture', 'campMaster'],
    enter: ['harvest-green', 'camp-arrival'],
    places: ['camp-arrival', 'host-tent', 'maker-tent', 'herd-gate', 'supply-tent', 'weavers-court', 'loom-tent', 'dye-tent', 'story-circle', 'record-tent', 'watch-ground', 'chart-tent', 'departure-circle', 'council-tent', 'store-tent'],
    errands: [
      ['campWelcome', 'camp-arrival', 'sahm', [['talk', 'camp-arrival', 'rania'], ['talk', 'maker-tent', 'qudama'], ['talk', 'camp-arrival', 'rania2']]],
      ['campHerds', 'herd-gate', 'rafi', [['talk', 'herd-gate', 'sahla'], ['talk', 'supply-tent', 'anis'], ['look', 'herd-gate', 'triangle group']]],
      ['campWeavers', 'weavers-court', 'munim', [['talk', 'loom-tent', 'haniya'], ['talk', 'dye-tent', 'sundus'], ['look', 'weavers-court', 'finished cloth']]],
      ['campStories', 'story-circle', 'husam', [['talk', 'story-circle', 'yusra'], ['talk', 'story-circle', 'arwa'], ['talk', 'record-tent', 'burhan']]],
      ['campStars', 'watch-ground', 'nafisa', [['look', 'watch-ground', 'first stop'], ['look', 'watch-ground', 'second stop'], ['look', 'watch-ground', 'third stop'], ['talk', 'chart-tent', 'siham']]],
      ['campDeparture', 'departure-circle', 'aziza', [['look', 'departure-circle', 'bundles'], ['talk', 'departure-circle', 'murad'], ['talk', 'council-tent', 'nuha'], ['talk', 'departure-circle', 'hafsa']]],
    ],
    master: ['council-tent', 'sufyan'],
  },
  mountain: {
    trials: ['mountainArrival', 'mountainHealer', 'mountainHearth', 'mountainWeather', 'mountainShelter', 'mountainPass', 'mountainMaster'],
    enter: ['departure-circle', 'mountain-arrival'],
    places: ['mountain-arrival', 'rest-house', 'healer-court', 'clinic', 'hearth-lane', 'hearth-kitchen', 'weather-station', 'weather-hut', 'shelter-yard', 'shelter-workshop', 'pass-gate', 'scholar-house'],
    errands: [
      ['mountainArrival', 'mountain-arrival', 'mahir', [['talk', 'mountain-arrival', 'kamal'], ['look', 'mountain-arrival', 'the last bend'], ['look', 'mountain-arrival', 'weather post'], ['talk', 'rest-house', 'zayna']]],
      ['mountainHealer', 'healer-court', 'anwar', [['talk', 'clinic', 'siham'], ['talk', 'healer-court', 'badr'], ['talk', 'clinic', 'ruqayya'], ['talk', 'clinic', 'muna']]],
      ['mountainHearth', 'hearth-lane', 'nayla', [['talk', 'hearth-lane', 'salwa'], ['talk', 'hearth-lane', 'fawzi'], ['talk', 'hearth-kitchen', 'harun'], ['talk', 'hearth-lane', 'lubna']]],
      ['mountainWeather', 'weather-station', 'nadir', [['talk', 'weather-hut', 'widad'], ['talk', 'weather-station', 'husam'], ['look', 'weather-station', 'upper station'], ['talk', 'weather-station', 'bushra']]],
      ['mountainShelter', 'shelter-yard', 'basim', [['talk', 'shelter-yard', 'samir'], ['talk', 'shelter-yard', 'rana'], ['talk', 'shelter-workshop', 'imad'], ['talk', 'shelter-yard', 'rahat']]],
      ['mountainPass', 'pass-gate', 'nabil', [['talk', 'pass-gate', 'sawsan'], ['look', 'pass-gate', 'first station'], ['look', 'pass-gate', 'the crossing'], ['talk', 'pass-gate', 'mariam']]],
    ],
    master: ['scholar-house', 'adila'],
  },
  coast: {
    trials: ['coastalArrival', 'coastalBoatyard', 'coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage', 'coastalMaster'],
    enter: ['pass-gate', 'harbour-quay'],
    places: ['harbour-quay', 'quay-store', 'record-room', 'boatyard', 'timber-shop', 'sail-loft', 'travel-lane', 'travel-office', 'logbook-room', 'hind-home',
      'islets', 'fisher-house', 'delivery-quay', 'cargo-store', 'repair-shed', 'dispatch-office', 'hani-home', 'departure-quay', 'departure-office', 'coastal-scholar-room'],
    errands: [
      ['coastalArrival', 'harbour-quay', 'amin', [['talk', 'harbour-quay', 'adil'], ['talk', 'quay-store', 'basma'], ['talk', 'harbour-quay', 'salwa'], ['talk', 'record-room', 'fadil'], ['talk', 'harbour-quay', 'huda']]],
      ['coastalBoatyard', 'boatyard', 'marwan', [['talk', 'boatyard', 'ruqayya'], ['talk', 'timber-shop', 'bilal'], ['talk', 'sail-loft', 'dana'], ['talk', 'boatyard', 'yasir']]],
      ['coastalTravel', 'travel-lane', 'bashir', [['talk', 'travel-office', 'nawal'], ['talk', 'travel-lane', 'samir'], ['talk', 'logbook-room', 'luay'], ['talk', 'hind-home', 'hind']]],
      ['coastalIslets', 'islets', 'qasim', [['talk', 'islets', 'mays'], ['talk', 'islets', 'rafiq'], ['look', 'islets', 'the landmark'], ['talk', 'islets', 'nadia']]],
      ['coastalDeliveries', 'delivery-quay', 'hani', [['talk', 'delivery-quay', 'alya'], ['talk', 'delivery-quay', 'taha'], ['talk', 'repair-shed', 'suhaila'], ['talk', 'dispatch-office', 'nisrin']]],
      ['coastalVoyage', 'departure-quay', 'safiya', [['talk', 'departure-quay', 'zaki'], ['talk', 'departure-office', 'amira'], ['talk', 'departure-quay', 'bassam'], ['look', 'departure-quay', 'the palace road marker']]],
    ],
    master: ['coastal-scholar-room', 'maryam'],
  },
  palace: {
    trials: ['palace_arrival', 'palace_chancery', 'palace_gallery', 'palace_gardens', 'palace_council', 'palace_audience', 'palaceMaster'],
    enter: ['departure-quay', 'palace-gate'],
    places: ['palace-gate', 'petition-register', 'library-office', 'garden-office', 'chancery-court', 'address-desk', 'writing-room', 'collation-room',
      'gallery-court', 'endings-room', 'comparison-room', 'amendment-room', 'palace-gardens', 'keeper-room', 'seed-room',
      'consultation-court', 'small-council', 'waiting-room', 'audience-court', 'audience-hall', 'manuscript-room', 'teachers-room', 'palace-scholar-room', 'manuscript-hall'],
    errands: [
      ['palace_arrival', 'palace-gate', 'shakir', [['talk', 'palace-gate', 'mundhir'], ['talk', 'palace-gate', 'lina'], ['talk', 'petition-register', 'ruwayda'], ['talk', 'library-office', 'saleh'], ['talk', 'garden-office', 'hiba']], 'palaceArrival'],
      ['palace_chancery', 'chancery-court', 'maha', [['talk', 'address-desk', 'raif'], ['talk', 'writing-room', 'jumana'], ['talk', 'collation-room', 'talal'], ['talk', 'chancery-court', 'marwa']], 'palaceChancery'],
      ['palace_gallery', 'gallery-court', 'husayn', [['talk', 'endings-room', 'rasha'], ['talk', 'comparison-room', 'anas'], ['talk', 'amendment-room', 'thurayya'], ['talk', 'gallery-court', 'rawan']], 'palaceGallery'],
      ['palace_gardens', 'palace-gardens', 'naima', [['talk', 'keeper-room', 'hazim'], ['talk', 'seed-room', 'nashwa'], ['look', 'palace-gardens', 'the water channels'], ['talk', 'palace-gardens', 'zuhair']], 'palaceGardens'],
      ['palace_council', 'consultation-court', 'nizar', [['talk', 'small-council', 'sadiqa'], ['talk', 'consultation-court', 'afaf'], ['look', 'consultation-court', 'the session notice'], ['talk', 'waiting-room', 'abeer']], 'palaceCouncil'],
      ['palace_audience', 'audience-court', 'rafid', [['talk', 'audience-hall', 'zakiyya'], ['talk', 'manuscript-room', 'ghassan'], ['talk', 'teachers-room', 'afnan'], ['talk', 'audience-court', 'hilal']], 'palaceAudience'],
    ],
    master: ['palace-scholar-room', 'rashida'],
    ending: ['manuscript-hall', 'sakina', /Eight pages/],
  },
};
