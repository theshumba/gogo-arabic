const COASTAL_PLAYER_INTEGRATION_DISTRICTS=COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL.filter(d=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id));
import {COASTAL_PLAYER_INTEGRATION_DISTRICTS as COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL} from './coastalPlayerIntegrationRegistry.js';
import {COASTAL_BOATYARD_TRIAL} from './coastalBoatyardReadiness.js';
import {COASTAL_ARRIVAL_TRIAL} from './coastalArrivalReadiness.js';
import {MOUNTAIN_SCHOLAR_TRIAL} from './mountainScholarCurriculum.js';
import {MOUNTAIN_SCHOLAR_TRIAL_MOMENT} from './mountainScholarPlaces.js';
import {MOUNTAIN_PASS_TRIAL} from './mountainPassReadiness.js';
import {MOUNTAIN_SHELTER_TRIAL} from './mountainShelterReadiness.js';
import {MOUNTAIN_WEATHER_TRIAL} from './mountainWeatherReadiness.js';
import {MOUNTAIN_HEARTH_TRIAL} from './mountainHearthReadiness.js';
import {MOUNTAIN_HEALER_TRIAL} from './mountainHealerReadiness.js';
import {MOUNTAIN_ARRIVAL_TRIAL} from './mountainArrivalReadiness.js';
import {BEDOUIN_WORLD_WORDS,BEDOUIN_WORLD_FACTS} from './bedouinWorldCurriculum.js';
import {BEDOUIN_DEPARTURE_DISTRICT} from './bedouinDepartureCurriculum.js';
import {BEDOUIN_STARS_DISTRICT} from './bedouinStarsCurriculum.js';
import {BEDOUIN_STORIES_DISTRICT} from './bedouinStoriesCurriculum.js';
import {BEDOUIN_WEAVERS_DISTRICT} from './bedouinWeaversCurriculum.js';
import {BEDOUIN_HERDS_DISTRICT} from './bedouinHerdsCurriculum.js';
import {BEDOUIN_WELCOME_DISTRICT} from './bedouinWelcomeCurriculum.js';
import {FARM_HARVEST_DISTRICT} from './harvestCurriculum.js';
import {FARMLAND_WORLD_WORDS,FARMLAND_WORLD_FACTS} from './farmlandWorldCurriculum.js';
import {FARM_WORKSHOPS_DISTRICT} from './farmWorkshopsCurriculum.js';
import {ANIMAL_CARE_DISTRICT} from './animalCareCurriculum.js';
import {ORCHARD_DISTRICT} from './orchardCurriculum.js';
import {CANAL_DISTRICT} from './canalJunctionCurriculum.js';
import {FARM_VILLAGE_DISTRICT} from './farmVillageCurriculum.js';
import {COUNCIL_DISTRICT} from './councilCurriculum.js';
import {EVENING_DISTRICT} from './eveningCurriculum.js';
import {EXCHANGE_DISTRICT} from './exchangeCurriculum.js';
import {MAKERS_DISTRICT} from './makersCurriculum.js';
import {PROVISIONS_DISTRICT} from './provisionsCurriculum.js';
import {MARKET_ARRIVAL_DISTRICT} from './marketArrivalCurriculum.js';
import {ARCHIVES_DISTRICT} from './archivesCurriculum.js';
import {MARKET_WORLD_WORDS,MARKET_WORLD_FACTS} from './marketWorldCurriculum.js';
import {LIBRARY_WORLD_WORDS,LIBRARY_WORLD_FACTS} from './libraryWorldCurriculum.js';
import {OBSERVATORY_DISTRICT} from './observatoryCurriculum.js';
import {SCRIPT_DISTRICT} from './scriptSchoolCurriculum.js';
import {CATALOGUE_DISTRICT} from './catalogueCurriculum.js';
import { BINDERS_DISTRICT } from './bindersCurriculum.js';
import { LIBRARY_ENTRANCE_DISTRICT } from './libraryEntranceCurriculum.js';
import { OASIS_MASTER_WORDS,OASIS_MASTER_FACTS } from './campaignJourney.js';
import { CARAVAN_DISTRICT } from './caravanCurriculum.js';
import { SOUK_DISTRICT } from './soukCurriculum.js';
import { DISTRICT } from '../../../experiments/five/shared/data.js';
import { GROVE_DISTRICT } from './groveCurriculum.js';
import { SPRING_DISTRICT } from './springCurriculum.js';
import { SCHOLARS_DISTRICT } from './scholarsCurriculum.js';
export const NATIVE_TRIALS = { ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>[d.trialId||d.id,d.trial])),
  coastalBoatyard:COASTAL_BOATYARD_TRIAL,
  coastalArrival:COASTAL_ARRIVAL_TRIAL,
  mountainShelter:MOUNTAIN_SHELTER_TRIAL,
  mountainPass:MOUNTAIN_PASS_TRIAL,
  mountainMaster:MOUNTAIN_SCHOLAR_TRIAL,
  mountainWeather:MOUNTAIN_WEATHER_TRIAL,
  mountainHearth:MOUNTAIN_HEARTH_TRIAL,
  mountainHealer:MOUNTAIN_HEALER_TRIAL,
  mountainArrival:MOUNTAIN_ARRIVAL_TRIAL,
  campMaster:{words:BEDOUIN_WORLD_WORDS,strong:.97,fact:'campMasterPassed',requires:BEDOUIN_WORLD_FACTS,gate:'campDeparturePassed',title:'Sufyan’s Camp scholar challenge',label:'Camp scholar',storyMessage:'Pass all six Camp district trials before meeting this world challenge.',after:'The Camp scholar challenge is passed. Collect the fifth manuscript page from Sufyan’s folio in the council tent. Return to the Camp people and their work whenever you like.'},
  campDeparture:{...BEDOUIN_DEPARTURE_DISTRICT,fact:'campDeparturePassed',requires:['campStarsPassed','campDepartureReady'],gate:'campStarsPassed',title:'Aziza’s Departure trial',label:'Departure',storyMessage:'Divide and load both bundles, inspect and report the work, carry the changed evening plan to the council, retell it to Hafsa and remember the five supported readings first.',after:'Your shared loading and changed plan are remembered. Meet Sufyan at the council-tent folio for the Camp scholar challenge, revisit the Camp people, or return to the Stars route.'},
  campStars:{...BEDOUIN_STARS_DISTRICT,fact:'campStarsPassed',requires:['campStoriesPassed','campStarsReady'],gate:'campStoriesPassed',title:'Nafisa’s Stars trial',label:'Stars',storyMessage:'Follow the three ridge stops, compare the observations, correct the chart, relay the route, report it and remember the four supported examples first.',after:'The checked route and your word work are remembered. Revisit the guide, traveller and chart table, or return to the Stories road.'},
  campStories:{...BEDOUIN_STORIES_DISTRICT,fact:'campStoriesPassed',requires:['campWeaversPassed','campStoriesReady'],gate:'campWeaversPassed',title:'Husam’s Stories trial',label:'Stories',storyMessage:'Hear both accounts of the completed cloth work, clarify their owners, correct the shared record, report it and remember the four familiar comparisons first.',after:'The checked account and your word work are remembered. Visit the witnesses again or return to the cloth route.'},
  campWeavers:{...BEDOUIN_WEAVERS_DISTRICT,fact:'campWeaversPassed',requires:['campHerdsPassed','campWeaversReady'],gate:'campHerdsPassed',title:'Munim’s Weavers trial',label:'Weavers',storyMessage:'Clarify the material, design and supplies, agree with the dyer and weaver, inspect and report the finished cloth, then remember the five familiar sample comparisons first.',after:'The finished cloth and your word work are remembered. Follow the eastern road to the story circle, or return to the makers, supported samples and Herds.'},
  campHerds:{...BEDOUIN_HERDS_DISTRICT,fact:'campHerdsPassed',requires:['campWelcomePassed','campHerdsReady'],gate:'campWelcomePassed',title:'Rafi’s Herds trial',label:'Herds',storyMessage:'Clarify the chosen group’s shape and position, agree the supplies and guide, follow its actual arrival, inspect and report it, then compare the four familiar examples first.',after:'The chosen group and your word work are remembered. From the herd gate, follow the lower eastern path to the Weavers court, or revisit the guide, marked bays and group still waiting at home.'},
  campWelcome:{...BEDOUIN_WELCOME_DISTRICT,fact:'campWelcomePassed',requires:['farmlandMasterPassed','campWelcomeReady'],gate:'farmlandMasterPassed',title:'Sahm’s welcome trial',label:'Camp welcome',storyMessage:'Describe and invite the guest, find the maker, let him secure the shade, report the guest’s arrival and compare the four familiar examples first.',after:'The Camp welcome and your word work are remembered. Follow Tent Lane east to the herd gate, revisit the readers and shade, or return to Farmland.'},
  farmlandMaster:{words:FARMLAND_WORLD_WORDS,strong:.97,fact:'farmlandMasterPassed',requires:FARMLAND_WORLD_FACTS,gate:'harvestPassed',title:'Akram’s Farmland scholar challenge',label:'Farmland scholar',storyMessage:'Pass all six Farmland district trials before meeting this world challenge.',after:'The Farmland scholar challenge is passed. Collect the fourth manuscript page from Akram’s folio in the Seed library. Return to the Farmland people and their work whenever you like.'},
  harvest:{...FARM_HARVEST_DISTRICT,fact:'harvestPassed',requires:['farmWorkshopsPassed','harvestReady'],gate:'farmWorkshopsPassed',title:'Fathi’s Harvest trial',label:'Harvest',storyMessage:'Inspect the six supported places, agree the shared plan and assign all three roles, gather and carry the three portions, keep one in the barn, prepare and serve two, check and report the meal, then study the four cooperation and sequence examples.',after:'The shared meal, barn reserve and your word work are remembered. Return to the team, library or camp road.'},
  farmWorkshops:{...FARM_WORKSHOPS_DISTRICT,fact:'farmWorkshopsPassed',requires:['animalCarePassed','farmWorkshopsReady'],gate:'animalCarePassed',title:'Sadiq’s Farm Workshops trial',label:'Farm Workshops',storyMessage:'Inspect all six stock, work and receiving places, agree both orders, reserve and carry their inputs, collect and deliver the two produced items, report and study the four supported before-and-after examples.',after:'Both delivered orders and your word work are remembered. Revisit the miller, joiner, seed store or apprentice’s home.'},
  animalCare:{...ANIMAL_CARE_DISTRICT,fact:'animalCarePassed',requires:['orchardPassed','animalCareReady'],gate:'orchardPassed',title:'Yahya’s Animal care trial',label:'Animal care',storyMessage:'Observe all six places, agree both keeper responses, collect matching supplies, check and report the changed trough and gate, then study the four supported word-family comparisons.',after:'Both checked keeper responses and your word work are remembered. Return to the pasture, stable or keeper’s home.'},
  orchard:{...ORCHARD_DISTRICT,fact:'orchardPassed',requires:['canalPassed','orchardReady'],gate:'canalPassed',title:'Salih’s Orchard trial',label:'Orchard',storyMessage:'Inspect the four fruit lots and both receiving benches, agree and deliver both sorted batches, report them to Salih, then study the four supported comparison examples first.',after:'Both fruit requests and your word work are remembered. Revisit the sorting yard, receiving benches and fruit path, or return to Canal Junction.'},
  canal:{...CANAL_DISTRICT,fact:'canalPassed',requires:['farmVillagePassed','canalReady'],gate:'farmVillagePassed',title:'Hamid’s Canal Junction trial',label:'Canal Junction',storyMessage:'Inspect the source, controls and basins, agree both routes, carry out their ordered controls, observe and report both basins, then study Lubna’s four supported instruction examples first.',after:'Hamid remembers both water routes and your word work. Return to the controls and receiving basins, or follow the village path back to Field Lane.'},
  farmVillage:{...FARM_VILLAGE_DISTRICT,fact:'farmVillagePassed',requires:['marketMasterPassed','farmVillageReady'],gate:'marketMasterPassed',title:'Naim’s Farm Village trial',label:'Farm Village',storyMessage:'Inspect both kinds of bed, agree and carry out both routines, prepare the kitchen meal, report and study the four supported verb examples first.',after:'Naim remembers the village routine and your word work. Return to the fields, kitchen and neighbours whenever you like.'},
  marketMaster:{words:MARKET_WORLD_WORDS,strong:.97,fact:'marketMasterPassed',requires:MARKET_WORLD_FACTS,gate:'councilPassed',title:'Tahir’s Marketplace scholar challenge',label:'Marketplace scholar',storyMessage:'Pass all six Marketplace district trials before meeting this world challenge.',after:'The Marketplace scholar challenge is passed. Collect the third manuscript page from Tahir’s folio in the Contract room. Return to the Marketplace people and their work whenever you like.'},
  council:{...COUNCIL_DISTRICT,fact:'councilPassed',requires:['eveningPassed','councilReady'],gate:'eveningPassed',title:'Sabir’s Trade Council trial',label:'Trade Council',storyMessage:'Inspect the actual stock and cart, negotiate and confirm both agreements, record and dispatch the goods, report and compare four supported examples first.',after:'Both delivery agreements are remembered. Revisit the warehouse and recipients, or return to Evening Market.'},
  evening:{...EVENING_DISTRICT,fact:'eveningPassed',requires:['exchangePassed','eveningReady'],gate:'exchangePassed',title:'Safwan’s Evening Market trial',label:'Evening Market',storyMessage:'Inspect the alternatives, confirm and reserve rooms, invite both groups, report and compare four supported examples first.',after:'The two meetings are remembered. Revisit the guests or return to the Exchange.'},
  exchange:{...EXCHANGE_DISTRICT,fact:'exchangePassed',requires:['makersPassed','exchangeReady'],gate:'makersPassed',title:'Firas’s Exchange trial',label:'Exchange',storyMessage:'Compare the order and bill, explain and correct the amount, pay and return the change, then compare the four verb examples first.',after:'The corrected receipt is remembered. Revisit the traders or return to Craft Streets.'},
  makers:{...MAKERS_DISTRICT,fact:'makersPassed',requires:['provisionsPassed','makersReady'],gate:'provisionsPassed',title:'Nabil’s Craft Streets trial',label:'Craft Streets',storyMessage:'Inspect the defects, specify the repairs, choose supplies and return the finished pieces, then compare the four examples first.',after:'Nabil remembers the three repairs. Revisit the makers or return to the Provision Lanes.'},
  provisions:{...PROVISIONS_DISTRICT,fact:'provisionsPassed',requires:['marketArrivalPassed','provisionsReady'],gate:'marketArrivalPassed',title:'Rami’s Provision Lanes trial',label:'Provision Lanes',storyMessage:'Inspect the stock, agree on alternatives, reserve the quantities and restock the kitchen, then compare the four labels first.',after:'Rami remembers the kitchen plan. Revisit the shops and pantry, or return to the Caravan Market.'},
  marketArrival:{...MARKET_ARRIVAL_DISTRICT,fact:'marketArrivalPassed',requires:['libraryMasterPassed','marketArrivalReady'],gate:'libraryMasterPassed',title:'Qasim’s Caravan Market trial',label:'Caravan Market',storyMessage:'Check the scales, confirm and dispatch both requests, then study Nawal’s four labels first.',after:'Qasim remembers the two checked consignments. Return to the customers and their racks, or take the western road to the Library.'},
  archives:{...ARCHIVES_DISTRICT,fact:'archivesPassed',requires:['observatoryPassed','archivesReady'],gate:'observatoryPassed',title:'Latif’s Archives trial',label:'Archives',storyMessage:'Restore the date edge, read and file both accounts, then study the four short records first.',after:'Latif remembers the filed account. Meet Ilyas at the folio in the scholar study for the Library challenge.'},
  libraryMaster:{words:LIBRARY_WORLD_WORDS,strong:.97,fact:'libraryMasterPassed',requires:LIBRARY_WORLD_FACTS,gate:'archivesPassed',title:'Ilyas’s Library scholar challenge',label:'Library scholar',storyMessage:'Pass all six Library district trials before meeting this world challenge.',after:'The Library scholar challenge is passed. Collect the second manuscript page from Ilyas’s folio. Return to the Library people and their work whenever you like.'},
  observatory:{...OBSERVATORY_DISTRICT,fact:'observatoryPassed',requires:['scriptPassed','observatoryReady'],gate:'scriptPassed',title:'Hani’s Observatory trial',label:'Observatory',storyMessage:'Compare the recorded views, publish the checked observations and study the four hamza examples first.',after:'Hani remembers your careful observations. Revisit the roof drawings, record desks or lodging whenever you like. Follow the eastern court road to the Archives.'},
  script:{...SCRIPT_DISTRICT,fact:'scriptPassed',requires:['cataloguePassed','scriptReady'],gate:'cataloguePassed',title:'Tasnim’s Script School trial',label:'Script School',storyMessage:'Prepare the four notes, put them in the class and garden, and study the four agreement examples first.',after:'Tasnim remembers your Script School work. Return to the learners and your practice card whenever you like. The eastern school path leads to the Observatory.'},
  catalogue:{...CATALOGUE_DISTRICT,fact:'cataloguePassed',requires:['bindersPassed','catalogueReady'],gate:'bindersPassed',title:'Dima’s Catalogue trial',label:'Catalogue',storyMessage:'Find the three requested copies, correct their cards, bring them to the readers and study the four this/that examples first.',after:'Dima remembers your Catalogue work. Return to the readers, the index cards or your reading list whenever you like. The eastern door leads to Script School.'},
  binders:{...BINDERS_DISTRICT,fact:'bindersPassed',requires:['libraryEntrancePassed','bindersReady'],gate:'libraryEntrancePassed',title:'Farid’s Binders’ Lane trial',label:'Binders',storyMessage:'Finish the practice book, report to Rafiq and study the three mark comparisons first.',after:'Farid remembers your book and word work. You can revisit the press, compare the page marks or change your bookmark at Salwa’s home. The northeastern yard path now leads to the Catalogue hall.'},
  libraryEntrance:{...LIBRARY_ENTRANCE_DISTRICT,fact:'libraryEntrancePassed',requires:['oasisMasterPassed','libraryEntranceReady'],gate:'oasisMasterPassed',title:'Huda’s Library entrance trial',label:'Library entrance',storyMessage:'Register your arrival, help the three visitors and study the joined-word board first.',after:'The entrance trial is complete. Huda remembers the visitors and your word work. Return to their rooms whenever you like. The western court path now leads to the binders’ yard.'},
  oasisMaster:{words:OASIS_MASTER_WORDS,strong:0.97,fact:'oasisMasterPassed',requires:OASIS_MASTER_FACTS,gate:'caravanPassed',title:'Nabil’s Oasis scholar challenge',label:'Oasis scholar',storyMessage:'Pass all six district trials before meeting this world challenge.',after:'The Oasis scholar challenge is passed. Collect the first manuscript page from Nabil’s folio beside the standing stones, then follow the northern path to the Library entrance court.'},
  caravan:{...CARAVAN_DISTRICT,fact:'caravanPassed',requires:['scholarsPassed','caravanSurveyed'],gate:'roadOpen',title:'Captain Rashid’s Caravan Road trial',label:'Caravan',storyMessage:'Report the three checked route markers to Rashid before starting this trial.',after:'The Caravan Road word trial is complete. Rashid remembers it. Meet Nabil beside the northern standing stones for the Oasis scholar challenge.'},
  scholars:{...SCHOLARS_DISTRICT,fact:'scholarsPassed',requires:['soukPassed'],gate:'roadOpen',title:'Ibrahim’s Scholars’ Quarter trial',label:'Quarter',after:'The Quarter word trial is complete. Ibrahim remembers it. Follow the eastern courtyard lane to Captain Rashid’s road. Return to Samira’s letter board, the catalogue and the town records whenever you wish.'},
  souk:{...SOUK_DISTRICT,fact:'soukPassed',requires:['grovesPassed','springPassed'],gate:'roadOpen',title:'Hassan’s Souk trial',label:'Souk',after:'The Souk trial is complete. Return to the traders and the shared meal. Follow the southern fountain lane to the Scholars’ courtyard. Samira’s school is left of the dome; Ibrahim’s library is on the right.'},
  village: { ...DISTRICT, fact: 'roadOpen', gate: 'delivered' },
  groves: { ...GROVE_DISTRICT, fact: 'grovesPassed', gate: 'roadOpen', title: 'Omar’s Groves trial', label: 'Groves', after: 'The Groves trial is complete. Follow the water channel east to the Spring. You can visit the Groves and Spring in either order, and return to your work and visits.' },
  spring: { ...SPRING_DISTRICT, fact: 'springPassed', gate: 'roadOpen', title: 'Khadija’s Spring trial', label: 'Spring', after: 'The Spring trial is complete. Khadija remembers it. Return to the Groves and your earlier visits whenever you wish. Finish both the Groves and Spring trials, then follow the farm’s northern lane or the reed banks’ southern lane to the Souk.' },
};

// Restoring a trial reopens its own teacher, without granting another district's pass.
export const NATIVE_TRIAL_MOMENTS = { palaceMaster:{id:"palaceScholarRashida",activity:"palace-scholar",map:"palaceScholarRoom",trial:true}, palace_audience:{id:"palaceAudienceRafid",activity:"palace-audience-assessor",map:"palaceAudienceHomeward",trial:true}, palace_council:{id:"palaceCouncilAbeer",activity:"palace-council-assessor",map:"palaceCouncilWaiting",trial:true}, palace_gardens:{id:"palaceGardensMaysa",activity:"palace-gardens-assessor",map:"palaceGardensShelter",trial:true}, palace_gallery:{id:"palaceGallerySuhail",activity:"palace-gallery-assessor",map:"palaceGalleryProof",trial:true}, palace_chancery:{id:"palaceChanceryTalal",activity:"palace-chancery-assessor",map:"palaceChanceryCollation",trial:true}, palace_arrival:{id:"palaceArrivalSami",activity:"palace-arrival-assessor",map:"palaceArrivalAudit",trial:true}, coastalTravel:{id:'coastalTravelBashir',activity:'coastal-travel-trial',map:'coastalTravelCharts',trial:true},coastalIslets:{id:'coastalIsletsQasim',activity:'coastal-islets-trial',map:'coastalIsletsCabin',trial:true},coastalDeliveries:{id:'coastalDeliveriesHani',activity:'coastal-deliveries-trial',map:'coastalDeliveriesHome',trial:true},coastalVoyage:{id:'coastalVoyageSafiya',activity:'coastal-voyage-trial',map:'coastalVoyageCabin',trial:true},coastalMaster:{id:'coastalScholarMaryam',activity:'coastal-scholar',map:'coastalScholarRoom',trial:true},
  coastalBoatyard:{id:'coastalBoatyardMarwan',activity:'coastal-boatyard-trial',map:'coastalBoatyardLaunch',trial:true},
  mountainShelter:{id:'shelterbasimcoordinator',activity:'shelter-trial',map:'sheltercourt',trial:true},
  mountainPass:{id:'passnabilcoordinator',activity:'pass-trial',map:'passcourt',trial:true},
  mountainMaster:MOUNTAIN_SCHOLAR_TRIAL_MOMENT,
  mountainWeather:{id:'weathernadircoordinator',activity:'weather-trial',map:'weatherridge',trial:true},
  mountainHearth:{id:'hearthnaylaorganiser',activity:'hearth-trial',map:'hearthlane',trial:true},
  mountainHealer:{id:'courtanwarhealer',activity:'healer-trial',map:'healerreception',trial:true},
  mountainArrival:{id:'ridgemahirteacher',activity:'ridge-arrival-trial',map:'ridgeguidehouse',trial:true},
  campMaster:{id:'departure-master-folio-card',activity:'camp-master',map:'counciltent',trial:true},
  campDeparture:{id:'azizacoordinator',activity:'camp-departure-plan',map:'departurecircle',trial:true},
  campStars:{id:'nafisasurveyor',activity:'camp-stars-plan',map:'watchground',trial:true},
  campStories:{id:'husamcirclehost',activity:'camp-stories-plan',map:'storycircle',trial:true},
  campWeavers:{id:'munimcoordinator',activity:'camp-weavers-plan',map:'weaverscourt',trial:true},
  campHerds:{id:'rafiherdkeeper',activity:'camp-herds-plan',map:'herdgate',trial:true},
  campWelcome:{id:'sahmhost',activity:'camp-welcome-host',map:'hosttent',trial:true},
  farmlandMaster:{id:'harvest-scholar-folio',activity:'farmland-scholar',map:'seedlibrary',trial:true},
  harvest:{id:'fathicoordinator',activity:'harvest-role',role:'coordinator',map:'harvestgreen',trial:true},
  farmWorkshops:{id:'sadiqcoordinator',activity:'farm-workshops-plan',map:'workshopcourt',trial:true},
  animalCare:{id:'yahyaheadkeeper',activity:'animal-care-plan',map:'keepersyard',trial:true},
  orchard:{id:'salihsorter',activity:'orchard-plan',map:'sortingyard',trial:true},
  canal:{id:'hamidcaretaker',activity:'canal-plan',map:'canaljunction',trial:true},
  farmVillage:{id:'naimfarmer',activity:'farm-village-plan',map:'farmsquare',trial:true},
  marketMaster:{id:'market-master-folio',activity:'market-scholar',map:'contractroom',trial:true},
  council:{id:'sabircouncil',activity:'council-plan',map:'councilcourt',trial:true},
  evening:{id:'safwanhost',activity:'evening-plan',map:'eveningsquare',trial:true},
  exchange:{id:'firasaccountkeeper',activity:'exchange-plan',map:'exchangeplaza',trial:true},
  makers:{id:'nabilrepairkeeper',activity:'makers-plan',map:'makerscourt',trial:true},
  provisions:{id:'ramiprovisioner',activity:'provision-plan',map:'provisionsquare',trial:true},
  marketArrival:{id:'qasimdispatcher',activity:'market-dispatcher',map:'marketarrival',trial:true},
  archives:{id:'latifkeeper',activity:'archives-keeper',map:'archivegate',trial:true},
  libraryMaster:{id:'library-master-folio',activity:'archives-scholar',map:'archivestudy',trial:true},
  observatory:{id:'haniobserver',activity:'observatory-master',map:'observatorycourt',trial:true},
  script:{id:'tasnimteacher',activity:'script-master',map:'scriptcourt',trial:true},
  catalogue:{id:'dimacataloguer',activity:'catalogue-master',map:'cataloguehall',trial:true},
  binders:{id:'faridbinder',activity:'binders-master',map:'bindingworkshop',trial:true},
  libraryEntrance:{id:'hudaregistrar',activity:'library-register',map:'librarycourt',trial:true},
  oasisMaster:{id:'nabilmaster',activity:'campaign-master',map:'libraryborder',trial:true},
  village:{id:'tariq',map:'village'},
  groves:{id:'omar',activity:'grove-farmer',map:'datefarm',trial:true},
  spring:{id:'khadija',activity:'spring-healer',map:'springpool',trial:true},
  souk:{id:'hassan',activity:'souk-trader',map:'souksquare',trial:true},
  caravan:{id:'captainrashid',activity:'caravan-captain',map:'dunewest',trial:true},
  scholars:{id:'ibrahim',activity:'scholars-librarian',map:'ibrahimlibrary',trial:true},
};
