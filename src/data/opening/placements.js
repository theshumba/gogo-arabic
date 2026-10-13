import {storyConnectionPlacements,storyConnectionRows} from '../oasis/campaignCompleteStoryConnectionPlaces.js';
import {focusJourneysCompletePlacements} from '../oasis/focusJourneysCompletePreviewPlaces.js';
import {postStoryPlacementInputs,POST_STORY_ASSETS,postStoryDestination} from '../oasis/postStoryCompletePreviewPlaces.js';
import {postStoryProjectMap,projectSeaOfInkMap} from '../oasis/postStoryCompletePreviewState.js';
import{projectPalaceScholarMap}from'../oasis/palaceScholarProjection.js';
const COASTAL_PLAYER_INTEGRATION_WORD_ART=Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_WORD_ART_ALL).filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].some(p=>id.startsWith(p))));
const COASTAL_PLAYER_INTEGRATION_ART=Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_ART_ALL).filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar","palaceEnding"].some(p=>id.startsWith(p))));
const COASTAL_PLAYER_INTEGRATION_CAST=COASTAL_PLAYER_INTEGRATION_CAST_ALL.filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar","palaceEnding"].some(p=>id.startsWith(p)));
const COASTAL_PLAYER_INTEGRATION_IDS=Object.fromEntries(Object.entries(COASTAL_PLAYER_INTEGRATION_IDS_ALL).filter(([id])=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar","palaceEnding"].some(p=>id.startsWith(p))));
import {COASTAL_PLAYER_INTEGRATION_IDS as COASTAL_PLAYER_INTEGRATION_IDS_ALL,COASTAL_PLAYER_INTEGRATION_CAST as COASTAL_PLAYER_INTEGRATION_CAST_ALL,COASTAL_PLAYER_INTEGRATION_ART as COASTAL_PLAYER_INTEGRATION_ART_ALL} from '../oasis/coastalPlayerIntegrationRegistry.js';
import {COASTAL_PLAYER_INTEGRATION_WORD_ART as COASTAL_PLAYER_INTEGRATION_WORD_ART_ALL} from '../oasis/coastalPlayerIntegrationWords.js';
import {coastalPlayerIntegrationSpaces} from '../oasis/coastalPlayerIntegrationSpaces.js';
import {coastalPlayerIntegrationProjectMap} from '../oasis/coastalPlayerIntegrationProjection.js';
import {COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_CAST} from '../oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_ART} from '../oasis/coastalBoatyardArt.js';
import {COASTAL_BOATYARD_WORD_ART} from '../oasis/coastalBoatyardTeaching.js';
import {coastalBoatyardConnectedPlayerSpaces} from '../oasis/coastalBoatyardPlayerActivities.js';
import {coastalBoatyardCradleSupport} from '../oasis/coastalBoatyardProjection.js';
import {projectCoastalBoatyardMap} from '../oasis/coastalBoatyardRegisteredProjection.js';
import {COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_CAST,COASTAL_ARRIVAL_NAMES} from '../oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_ART} from '../oasis/coastalArrivalArt.js';
import {COASTAL_ARRIVAL_WORD_ART} from '../oasis/coastalArrivalTeaching.js';
import {coastalArrivalConnectedInitialSpaces} from '../oasis/coastalArrivalConnection.js';
import {projectCoastalArrivalMap} from '../oasis/coastalArrivalProjection.js';
import {MOUNTAIN_SCHOLAR_IDS,MOUNTAIN_SCHOLAR_SPACES,MOUNTAIN_SCHOLAR_ART,MOUNTAIN_SCHOLAR_CAST,MOUNTAIN_SCHOLAR_ENTRY} from '../oasis/mountainScholarPlaces.js';
import {projectMountainScholarMap} from '../oasis/mountainScholarProjection.js';
import {projectMountainPassMap} from '../oasis/mountainPassProjection.js';
import {MOUNTAIN_PASS_IDS,MOUNTAIN_PASS_SPACES,MOUNTAIN_PASS_ART,MOUNTAIN_PASS_CAST} from '../oasis/mountainPassPlaces.js';
import {MOUNTAIN_PASS_WORD_ART} from '../oasis/mountainPassTeaching.js';
import {projectMountainShelterMap} from '../oasis/mountainShelterProjection.js';
import {MOUNTAIN_SHELTER_IDS,MOUNTAIN_SHELTER_SPACES,MOUNTAIN_SHELTER_ART,MOUNTAIN_SHELTER_CAST} from '../oasis/mountainShelterPlaces.js';
import {projectMountainWeatherMap} from '../oasis/mountainWeatherProjection.js';
import {MOUNTAIN_WEATHER_IDS,MOUNTAIN_WEATHER_SPACES,MOUNTAIN_WEATHER_ART,MOUNTAIN_WEATHER_CAST} from '../oasis/mountainWeatherPlaces.js';
import {projectMountainHearthMap} from '../oasis/mountainHearthProjection.js';
import {MOUNTAIN_HEARTH_IDS,MOUNTAIN_HEARTH_SPACES,MOUNTAIN_HEARTH_ART,MOUNTAIN_HEARTH_CAST} from '../oasis/mountainHearthPlaces.js';
import {projectMountainHealerMap} from '../oasis/mountainHealerProjection.js';
import {MOUNTAIN_HEALER_IDS,MOUNTAIN_HEALER_SPACES,MOUNTAIN_HEALER_ART,MOUNTAIN_HEALER_CAST} from '../oasis/mountainHealerPlaces.js';
import {projectMountainArrivalStoryMap} from '../oasis/mountainArrivalProjection.js';
import {MOUNTAIN_ARRIVAL_IDS,MOUNTAIN_ARRIVAL_SPACES,MOUNTAIN_ARRIVAL_ART,MOUNTAIN_ARRIVAL_CAST} from '../oasis/mountainArrivalPlaces.js';
import {projectBedouinDepartureStoryMap} from '../oasis/bedouinDepartureProjection.js';
import {BEDOUIN_DEPARTURE_IDS,BEDOUIN_DEPARTURE_SPACES,BEDOUIN_DEPARTURE_ART,BEDOUIN_DEPARTURE_CAST} from '../oasis/bedouinDeparturePlaces.js';
import {projectBedouinStarsMap} from '../oasis/bedouinStarsProjection.js';
import {BEDOUIN_STARS_IDS,BEDOUIN_STARS_SPACES,BEDOUIN_STARS_ART,BEDOUIN_STARS_CAST} from '../oasis/bedouinStarsPlaces.js';
import {projectBedouinStoriesMap} from '../oasis/bedouinStoriesProjection.js';
import {BEDOUIN_STORIES_IDS,BEDOUIN_STORIES_SPACES,BEDOUIN_STORIES_ART,BEDOUIN_STORIES_CAST} from '../oasis/bedouinStoriesPlaces.js';
import {projectBedouinWeaversMap} from '../oasis/bedouinWeaversProjection.js';
import {BEDOUIN_WEAVERS_IDS,BEDOUIN_WEAVERS_SPACES,BEDOUIN_WEAVERS_ART,BEDOUIN_WEAVERS_CAST} from '../oasis/bedouinWeaversPlaces.js';
import {projectBedouinHerdsMap} from '../oasis/bedouinHerdsProjection.js';
import {BEDOUIN_HERDS_IDS,BEDOUIN_HERDS_SPACES,BEDOUIN_HERDS_ART,BEDOUIN_HERDS_CAST} from '../oasis/bedouinHerdsPlaces.js';
import {projectBedouinWelcomeMap} from '../oasis/bedouinWelcomeProjection.js';
import {BEDOUIN_WELCOME_IDS,BEDOUIN_WELCOME_SPACES,BEDOUIN_WELCOME_ART,BEDOUIN_WELCOME_CAST} from '../oasis/bedouinWelcomePlaces.js';
import {harvestWorkerPositions} from '../oasis/harvestWork.js';
import {HARVEST_SPACES,HARVEST_IDS,HARVEST_ART,HARVEST_CAST,HARVEST_WORKER_GRIPS,HARVEST_WORKER_STATIONS} from '../oasis/harvestPlaces.js';
import {freshHarvest,harvestStock,harvestCargo} from '../oasis/harvest.js';
import {farmWorkshopsMakerPositions} from '../oasis/farmWorkshopsWork.js';
import {FARM_WORKSHOPS_SPACES,FARM_WORKSHOPS_IDS,FARM_WORKSHOPS_ART,FARM_WORKSHOPS_CAST,FARM_WORKSHOPS_GRIPS,FARM_WORKSHOPS_MAKER_STATIONS} from '../oasis/farmWorkshopsPlaces.js';
import {freshFarmWorkshops,farmWorkshopsStock,farmWorkshopsOutput,farmWorkshopsCargo} from '../oasis/farmWorkshops.js';
import {nativeObjectSolid} from '../oasis/nativePlaceTools.js';
import {animalCareKeeperPositions} from '../oasis/animalCareWork.js';
import {ANIMAL_CARE_SPACES,ANIMAL_CARE_IDS,ANIMAL_CARE_ART,ANIMAL_CARE_CAST,ANIMAL_CARE_GRIPS,ANIMAL_CARE_KIT_GRIPS,ANIMAL_CARE_WORKER_STATIONS} from '../oasis/animalCarePlaces.js';
import {freshAnimalCare,animalCareSupply,animalCareCargo} from '../oasis/animalCare.js';
import {ORCHARD_SPACES,ORCHARD_IDS,ORCHARD_ART,ORCHARD_CAST} from '../oasis/orchardPlaces.js';
import {freshOrchard,orchardAvailable,orchardPacked} from '../oasis/orchard.js';
import {CANAL_SPACES,CANAL_IDS,CANAL_ART,CANAL_CAST} from '../oasis/canalJunctionPlaces.js';
import {freshFarmVillage,farmVillageEmptyBaskets,farmVillageSeedStock,farmVillageOutput} from '../oasis/farmVillage.js';
import {FARM_VILLAGE_SPACES,FARM_VILLAGE_IDS,FARM_VILLAGE_ART} from '../oasis/farmVillagePlaces.js';
import {MARKET_SCHOLAR_ART,MARKET_SCHOLAR_OBJECTS,MARKET_SCHOLAR_PEOPLE} from '../oasis/marketScholarPlaces.js';
import {COUNCIL_SPACES,COUNCIL_IDS,COUNCIL_ART,COUNCIL_DELIVERY_OBJECTS} from '../oasis/councilPlaces.js';
import {freshCouncil,councilAvailable,councilCargo,councilAgreement} from '../oasis/council.js';
import {EVENING_SPACES,EVENING_IDS,EVENING_ART,EVENING_SEATS} from '../oasis/eveningPlaces.js';
import {freshEvening,EVENING_GROUPS} from '../oasis/evening.js';
import {freshExchange} from '../oasis/exchange.js';
import {EXCHANGE_SPACES,EXCHANGE_IDS,EXCHANGE_ART} from '../oasis/exchangePlaces.js';
import {freshMakers} from '../oasis/makers.js';
import {MAKERS_SPACES,MAKERS_IDS,MAKERS_ART} from '../oasis/makersPlaces.js';
import {freshProvisions} from '../oasis/provisions.js';
import {PROVISIONS_SPACES,PROVISIONS_IDS,PROVISIONS_ART} from '../oasis/provisionsPlaces.js';
import {freshMarketArrival} from '../oasis/marketArrival.js';
import {MARKET_ARRIVAL_SPACES,MARKET_ARRIVAL_IDS,MARKET_ARRIVAL_ART} from '../oasis/marketArrivalPlaces.js';
import {ARCHIVES_SPACES,ARCHIVES_IDS,ARCHIVES_ART} from '../oasis/archivesPlaces.js';
import {freshArchives} from '../oasis/archives.js';
import {OBSERVATORY_SPACES,OBSERVATORY_IDS,OBSERVATORY_ART} from '../oasis/observatoryPlaces.js';
import {freshObservatory} from '../oasis/observatory.js';
import {SCRIPT_SPACES,SCRIPT_IDS,SCRIPT_ART} from '../oasis/scriptSchoolPlaces.js';
import {freshScriptSchool} from '../oasis/scriptSchool.js';
import {CATALOGUE_REQUESTS,catalogueRequest,freshCatalogue} from '../oasis/catalogue.js';
import { CATALOGUE_SPACES,CATALOGUE_IDS,CATALOGUE_ART } from '../oasis/cataloguePlaces.js';
import { BINDERS_SPACES,BINDERS_IDS,BINDERS_ART } from '../oasis/bindersPlaces.js';
import { LIBRARY_VISITORS } from '../oasis/libraryEntrance.js';
import { LIBRARY_ARRIVAL_SPACES, LIBRARY_ARRIVAL_IDS, LIBRARY_ART } from '../oasis/libraryArrivalPlaces.js';
import { CARAVAN_SPACES,CARAVAN_MAP_IDS,CARAVAN_ART } from '../oasis/caravanPlaces.js';
import { SCHOLARS_SPACES, SCHOLARS_MAP_IDS, SCHOLARS_ART } from '../oasis/scholarsPlaces.js';
import { IS_DEMO } from '../../services/playMode.js';
import { freshSouk } from '../oasis/souk.js';
import { freshMarket,marketPrice } from '../oasis/soukMarket.js';
import { SPACES, PEOPLE } from '../../../experiments/five/shared/data.js';
import atlas from '../../../experiments/five/v1-pixel/assets/atlas.json' with { type: 'json' };
import { OASIS_SPACES, OASIS_MAP_IDS } from '../oasis/places.js';
import { VILLAGE_SPACES, VILLAGE_MAP_IDS } from '../oasis/villagePlaces.js';
import { freshVillageLife } from '../oasis/villageLife.js';
import { householdBreadServed } from '../oasis/life.js';
import { SOUK_SPACES, SOUK_MAP_IDS, SOUK_ART } from '../oasis/soukPlaces.js';
import { SPRING_SPACES, SPRING_MAP_IDS, SPRING_ART } from '../oasis/springPlaces.js';
import { freshSpring } from '../oasis/spring.js';
import { GROVE_SPACES, GROVE_MAP_IDS } from '../oasis/grovePlaces.js';
import { freshOasisJourney } from '../oasis/journey.js';
import { ROAD_SPACES, ROAD_MAP_IDS } from '../oasis/roadPlaces.js';

// Stable planned map IDs. The compact opening remains part of Palm Village, not four districts.
const mapIds = { ...COASTAL_PLAYER_INTEGRATION_IDS,
  ...COASTAL_BOATYARD_IDS,
  ...COASTAL_ARRIVAL_IDS,
  ...MOUNTAIN_SCHOLAR_IDS,
  ...MOUNTAIN_PASS_IDS, ...MOUNTAIN_SHELTER_IDS,
  ...MOUNTAIN_WEATHER_IDS,
  ...MOUNTAIN_HEARTH_IDS,
  ...MOUNTAIN_HEALER_IDS,
  ...MOUNTAIN_ARRIVAL_IDS,
  ...BEDOUIN_STORIES_IDS,
  ...BEDOUIN_STARS_IDS,
  ...BEDOUIN_DEPARTURE_IDS,
  ...BEDOUIN_WEAVERS_IDS,
  ...BEDOUIN_HERDS_IDS,
  ...BEDOUIN_WELCOME_IDS,
  ...HARVEST_IDS,
  ...FARM_WORKSHOPS_IDS,
  ...ANIMAL_CARE_IDS,
  ...ORCHARD_IDS,
  ...CANAL_IDS,
  ...FARM_VILLAGE_IDS,
  ...OASIS_MAP_IDS,
  ...VILLAGE_MAP_IDS,
  ...ROAD_MAP_IDS,
  ...GROVE_MAP_IDS,
  ...SPRING_MAP_IDS,
  ...SOUK_MAP_IDS,
  ...SCHOLARS_MAP_IDS,
  ...CARAVAN_MAP_IDS,
  ...LIBRARY_ARRIVAL_IDS,
  ...BINDERS_IDS,
  ...CATALOGUE_IDS, ...SCRIPT_IDS, ...OBSERVATORY_IDS, ...ARCHIVES_IDS, ...MARKET_ARRIVAL_IDS, ...PROVISIONS_IDS, ...MAKERS_IDS, ...EXCHANGE_IDS, ...EVENING_IDS, ...COUNCIL_IDS,
  bedroom: 'oasis_village:palm_village:home-bedroom',
  downstairs: 'oasis_village:palm_village:home-downstairs',
  village: 'oasis_village:palm_village:village-square',
  bakery: 'oasis_village:palm_village:fatima-bakery',
};
export const OPENING_PALETTE = {
  sand: '#e4a066', sandDetail: '#d38f58', path: '#ecb47f', pathEdge: '#dca06a',
  boundaryGround: '#c98652', void: '#16121c', wallEdge: '#b0704a', ledgeTop: '#b0704a', ledgeSide: '#784830',
  woodInk: '#2c1815', woodTop: '#d9a46e', woodLight: '#f0c48e', woodSide: '#8a5236', woodGrain: '#6e3f2a',
  clothShadeGround: '#c78c58', mat: '#a64232', matTrim: '#d4a843', stepTrim: '#c88c60',
  water: '#00d1e0', waterLight: '#74edf2', channelRim: '#f3ddb2', channelInk: '#493025',
  waterDeep: '#00b8c7', channelStone: '#c48454', channelEdge: '#f0be8a', channelShade: '#875945',
  ringGold: '#d4a843', ringLight: '#f7d69b', dateInk: '#493025', dateSkin: '#8a5236',
  pastureGrass:'#739b57',pastureGrassLight:'#9abd70',pastureGrassShade:'#527749',
  orchardLeafDeep:'#2d563b',orchardLeafMid:'#527e46',orchardLeafHighlight:'#a0b970',
  soil: '#975c3b', furrow: '#75472f', leaf: '#477947', leafLight: '#86a95d', dough: '#f7d69b',
  clothRed: '#b9403b', clothBlue: '#426ca8', clothGreen: '#4d8752', clothYellow: '#e7c253', clothWhite: '#f5edd8', clothBlack: '#2e2932', moonLight: '#f5edd8', nightSky: '#26334c',
  animalTan:'#d6a069', animalLight:'#f0c48e', animalBelly:'#f5edd8', animalShade:'#a9714c', animalLine:'#493025', animalHorn:'#6e523c',
};
export const OPENING_PLACE_IDS = Object.keys(mapIds);
const castKeys = {  yasmin:'maryam', omar:'yusuf', khadija:'khadija', zahra:'zahra', maryam:'maryam_weaver', soukbaker:'bilal', souksmith:'abbas', soukspicer:'ibrahim', soukkeeper:'rashid', ibrahim:'ibrahim_librarian', samira:'samira_teacher', sami:'sami_student', captainrashid:'rashid_captain', suhayb:'suhayb_caravan', amina:'amina_caravan', safiya:'safiya_traveller', nabilmaster:'nabil_master', hudaregistrar:'huda_registrar', basimbookseller:'basim_bookseller', rimahost:'rima_host', adilcourier:'adil_courier', leenreader:'leen_reader', mazinwriter:'mazin_writer', rubavisitor:'ruba_visitor', rafiqapprentice:'rafiq_apprentice', faridbinder:'farid_binder', nasmapaper:'nasma_paper', munadryer:'muna_dryer', salwabinder:'salwa_binder',dimacataloguer:'dima_cataloguer',basilindexer:'basil_indexer',hanacopyist:'hana_copyist',nadimreader:'nadim_reader',saharreader:'sahar_reader',amirreader:'amir_reader',tasnimteacher:'tasnim_teacher',salimlearner:'salim_learner',wafalearner:'wafa_learner',yusravowels:'yusra_vowels',najwawriter:'najwa_writer',haniobserver:'hani_observer',munirreader:'munir_reader',sawsanscribe:'sawsan_scribe',ridamaker:'rida_maker',ferialreader:'ferial_reader',latifkeeper:'latif_keeper',hishamreader:'hisham_reader',faraharchivist:'farah_archivist',abirconservator:'abir_conservator',ilyasscholar:'ilyas_scholar',nadacourier:'nada_courier',qasimdispatcher:'qasim_dispatcher',imanweigher:'iman_weigher',nawalscribe:'nawal_scribe',salmatrader:'salma_trader',usamahost:'usama_host',kamaltrader:'kamal_trader',ramiprovisioner:'rami_provisioner',suhabaker:'suha_baker',bashirgrocer:'bashir_grocer',harungrainkeeper:'harun_grainkeeper',sanaacook:'sanaa_cook',duhaplanner:'duha_planner',nabilrepairkeeper:'nabil_repairkeeper',lutficardkeeper:'lutfi_cardkeeper',salmapotter:'salma_potter',idrismetalworker:'idris_metalworker',hudamender:'huda_mender',rimasamplekeeper:'rima_samplekeeper',firasaccountkeeper:'firas_accountkeeper',mahirauditor:'mahir_auditor',halacashier:'hala_cashier',adnanseller:'adnan_seller',zainabcardkeeper:'zainab_cardkeeper',masudaccountant:'masud_accountant',safwanhost:'evening_safwanhost',maysunhost:'evening_maysunhost',razanhost:'evening_razanhost',khawlaguest:'evening_khawlaguest',walidguest:'evening_walidguest',othmanguest:'evening_othmanguest',fawziguest:'evening_fawziguest',sundusguest:'evening_sundusguest',hindguest:'evening_hindguest',nashitguest:'evening_nashitguest',sabircouncil:'council_sabircouncil',fadilabuyer:'council_fadilabuyer',basirabuyer:'council_basirabuyer',mazharcarrier:'council_mazharcarrier',rimscribe:'council_rimscribe',suhaylwarehouse:'council_suhaylwarehouse',tahirmarketscholar:'tahir_market_scholar',naimfarmer:'farm_naim',hajarfieldkeeper:'farm_hajar',rahmahouseholder:'farm_rahma',samahcook:'farm_samah',zubayrtoolkeeper:'farm_zubayr',ashrafneighbour:'farm_ashraf' };
Object.assign(castKeys,Object.fromEntries(CANAL_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(ORCHARD_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(ANIMAL_CARE_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(FARM_WORKSHOPS_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(HARVEST_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_WELCOME_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_HERDS_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_WEAVERS_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_STORIES_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_STARS_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(BEDOUIN_DEPARTURE_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_ARRIVAL_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_HEALER_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_HEARTH_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_WEATHER_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_SHELTER_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(MOUNTAIN_SCHOLAR_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,,key])=>[id,key])));
Object.assign(castKeys,Object.fromEntries(COASTAL_PLAYER_INTEGRATION_CAST.map(([id,,key])=>[id,key])));
const peopleRows = [...atlas.people.rows, ...Object.keys(castKeys)];
const people = { ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_SCHOLAR_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,name])=>[id,{name,look:id}])),  ...Object.fromEntries(MOUNTAIN_SHELTER_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_WEATHER_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_HEARTH_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_HEALER_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(MOUNTAIN_ARRIVAL_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_DEPARTURE_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_STARS_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_STORIES_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_WEAVERS_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_HERDS_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(BEDOUIN_WELCOME_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(HARVEST_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(FARM_WORKSHOPS_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(ANIMAL_CARE_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(ORCHARD_CAST.map(([id,name])=>[id,{name,look:id}])), ...Object.fromEntries(CANAL_CAST.map(([id,name])=>[id,{name,look:id}])), ...PEOPLE, ...Object.fromEntries([['naimfarmer','Naim'],['hajarfieldkeeper','Hajar'],['rahmahouseholder','Rahma'],['samahcook','Samah'],['zubayrtoolkeeper','Zubayr'],['ashrafneighbour','Ashraf'],['tahirmarketscholar','Tahir'],['sabircouncil','Sabir'],['fadilabuyer','Fadila'],['basirabuyer','Basira'],['mazharcarrier','Mazhar'],['rimscribe','Rim'],['suhaylwarehouse','Suhayl'],['safwanhost', 'Safwan'],['maysunhost', 'Maysun'],['razanhost', 'Razan'],['khawlaguest', 'Khawla'],['walidguest', 'Walid'],['othmanguest', 'Othman'],['fawziguest', 'Fawzi'],['sundusguest', 'Sundus'],['hindguest', 'Hind'],['nashitguest', 'Nashit'],['firasaccountkeeper','Firas'],['mahirauditor','Mahir'],['halacashier','Hala'],['adnanseller','Adnan'],['zainabcardkeeper','Zainab'],['masudaccountant','Masud'],['nabilrepairkeeper','Nabil'],['lutficardkeeper','Lutfi'],['salmapotter','Salma'],['idrismetalworker','Idris'],['hudamender','Huda'],['rimasamplekeeper','Rima'],['ramiprovisioner','Rami'],['suhabaker','Suha'],['bashirgrocer','Bashir'],['harungrainkeeper','Harun'],['sanaacook','Sanaa'],['duhaplanner','Duha'],['qasimdispatcher','Qasim'],['imanweigher','Iman'],['nawalscribe','Nawal'],['salmatrader','Salma'],['usamahost','Usama'],['kamaltrader','Kamal'],['latifkeeper','Latif'],['hishamreader','Hisham'],['faraharchivist','Farah'],['abirconservator','Abir'],['ilyasscholar','Ilyas'],['nadacourier','Nada'],['haniobserver','Hani'],['munirreader','Munir'],['sawsanscribe','Sawsan'],['ridamaker','Rida'],['ferialreader','Ferial'],['tasnimteacher','Tasnim'],['salimlearner','Salim'],['wafalearner','Wafa'],['yusravowels','Yusra'],['najwawriter','Najwa'],['dimacataloguer','Dima'],['basilindexer','Basil'],['hanacopyist','Hana'],['nadimreader','Nadim'],['saharreader','Sahar'],['amirreader','Amir'],['rafiqapprentice','Rafiq'],['faridbinder','Farid'],['nasmapaper','Nasma'],['munadryer','Muna'],['salwabinder','Salwa'],['basimbookseller','Basim'],['rimahost','Rima'],['adilcourier','Adil'],['leenreader','Leen'],['mazinwriter','Mazin'],['rubavisitor','Ruba'],['nabilmaster','Nabil'],['hudaregistrar','Huda'],['captainrashid','Captain Rashid'],['suhayb','Suhayb'],['amina','Amina'],['safiya','Safiya'],['ibrahim','Ibrahim'],['samira','Samira'],['sami','Sami'],['zahra','Zahra'],['maryam','Maryam'],['soukbaker','Bilal'],['souksmith','Abbas'],['soukspicer','Yasir'],['soukkeeper','Rashid']].map(([id,name]) => [id,{name,look:id}])), khadija: { name: 'Khadija', look: 'khadija' }, yasmin: { name: 'Yasmin', look: 'yasmin' }, omar: { name: 'Omar', look: 'omar' } };
const directions = { down: 0, left: 1, right: 2, up: 3 };
export const BREAD_GRIPS = Object.fromEntries(Object.keys(directions).map((direction) => [direction,
  [0, 1, 2, 3].map((frame) => ({ x: direction === 'left' ? -1 : direction === 'right' ? 7 : direction === 'up' ? 4 : 3, y: direction === 'up' ? 12 : 14, layer: direction === 'up' ? 'behind' : 'front', frame }))
]));
export const WATER_GRIPS = Object.fromEntries(Object.keys(directions).map((direction) => [direction,
  [0, 1, 2, 3].map((frame) => ({ x: direction === 'left' ? 0 : direction === 'right' ? 9 : 5, y: direction === 'up' ? 11 : 13, layer: direction === 'up' ? 'behind' : 'front', frame }))
]));
export const HONEY_GRIPS=Object.fromEntries(Object.entries(WATER_GRIPS).map(([dir,frames]) => [dir,frames.map((grip) => ({...grip,x:grip.x-3,y:grip.y-2}))]));
export const ORDER_GRIPS = Object.fromEntries(Object.entries(BREAD_GRIPS).map(([direction, frames]) => [direction, frames.map((grip) => ({ ...grip, x: grip.x - 2, y: grip.y - 2 }))]));

export const FARM_PRODUCE_GRIPS=Object.fromEntries(Object.keys(directions).map(direction=>[direction,[0,1,2,3].map(frame=>({x:direction==='left'?-7:direction==='right'?9:direction==='up'?-6:1,y:direction==='up'?9:12,layer:direction==='up'?'behind':'front',frame}))]));
export const HARVEST_GRIPS = Object.fromEntries(Object.keys(directions).map((direction) => [direction, [0,1,2,3].map((frame) => ({ x: direction === 'left' ? -7 : direction === 'right' ? 8 : direction === 'up' ? -6 : 2, y: direction === 'up' ? 8 : 9, layer: direction === 'up' ? 'behind' : 'front', frame }))]));

function random(seed) { let value = seed >>> 0; return () => ((value = (value * 1664525 + 1013904223) >>> 0) / 4294967296); }
// Optional construction inputs compile through the production rules without registering a place.
export function buildOpeningPlacements(extra = {}) {
  const placedCast = {...castKeys, ...Object.fromEntries((extra.cast || []).map(([id,,key]) => [id,key]))};
  const placedRows = [...peopleRows, ...(extra.cast || []).map(([id]) => id).filter(id=>!peopleRows.includes(id))];
  const placedPeople = {...people, ...Object.fromEntries((extra.cast || []).map(([id,name]) => [id,{name,look:id}]))};
  const assets = { ...COASTAL_PLAYER_INTEGRATION_ART,...COASTAL_PLAYER_INTEGRATION_WORD_ART, ...COASTAL_BOATYARD_ART, ...COASTAL_BOATYARD_WORD_ART, ...COASTAL_ARRIVAL_ART, ...COASTAL_ARRIVAL_WORD_ART, ...MOUNTAIN_SCHOLAR_ART, ...MOUNTAIN_PASS_ART, ...MOUNTAIN_PASS_WORD_ART, ...MOUNTAIN_SHELTER_ART, ...MOUNTAIN_WEATHER_ART, ...MOUNTAIN_HEARTH_ART, ...MOUNTAIN_HEALER_ART, ...MOUNTAIN_ARRIVAL_ART, ...BEDOUIN_DEPARTURE_ART, ...BEDOUIN_STARS_ART, ...BEDOUIN_STORIES_ART, ...BEDOUIN_WEAVERS_ART, ...BEDOUIN_HERDS_ART, ...BEDOUIN_WELCOME_ART, ...HARVEST_ART, ...FARM_WORKSHOPS_ART, ...ANIMAL_CARE_ART, ...ORCHARD_ART, ...CANAL_ART, ...FARM_VILLAGE_ART, ...atlas, ...SPRING_ART, ...SOUK_ART, ...SCHOLARS_ART, ...CARAVAN_ART, ...LIBRARY_ART, ...BINDERS_ART, ...CATALOGUE_ART, ...SCRIPT_ART, ...OBSERVATORY_ART, ...ARCHIVES_ART, ...MARKET_ARRIVAL_ART, ...PROVISIONS_ART, ...MAKERS_ART, ...EXCHANGE_ART, ...EVENING_ART, ...COUNCIL_ART, ...MARKET_SCHOLAR_ART, seedling: { w: 12, h: 14 }, ring: { w: 9, h: 7 }, journal: { w: 12, h: 10 }, 'date-basket': { w: 16, h: 16 }, sand: { w: 16, h: 16 }, ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`quantity-${i + 1}`, { w: 48, h: 32 }])),  straw: { w: 16, h: 16 }, people: { ...atlas.people, h: peopleRows.length * 24, rows: peopleRows }, counter: { w: 144, h: 18 }, 'stairs-up': { w: 16, h: 16 }, 'stairs-down': { w: 16, h: 16 }, doormat: { w: 32, h: 6 }, sluice: { w: 16, h: 16 }, 'sluice-open': { w: 16, h: 16 }, 'carried-water': { w: 8, h: 9 }, 'bread-order': { w: 14, h: 12 }, dough: { w: 12, h: 8 }, 'oven-cold': { w: 32, h: 48 } };
  Object.assign(assets, extra.assets || {});
  assets.people = {...assets.people, h: placedRows.length * 24, rows: placedRows};
  const maps = {};
  const spaces = {
    ...MOUNTAIN_PASS_SPACES, ...MOUNTAIN_SHELTER_SPACES, ...MOUNTAIN_WEATHER_SPACES,
    ...MOUNTAIN_HEARTH_SPACES,
    ...MOUNTAIN_HEALER_SPACES,
    ...MOUNTAIN_ARRIVAL_SPACES,
    ...BEDOUIN_DEPARTURE_SPACES,
    ...BEDOUIN_STORIES_SPACES,
    ...BEDOUIN_STARS_SPACES,
    ...BEDOUIN_WEAVERS_SPACES,
    ...BEDOUIN_HERDS_SPACES,
    ...BEDOUIN_WELCOME_SPACES,
    ...HARVEST_SPACES,
    ...FARM_WORKSHOPS_SPACES,
    ...ANIMAL_CARE_SPACES,
    ...ORCHARD_SPACES,
    ...CANAL_SPACES,
    ...FARM_VILLAGE_SPACES,
    ...SPACES,
    ...OASIS_SPACES,
    ...VILLAGE_SPACES,
    ...ROAD_SPACES,
    ...GROVE_SPACES,
    ...SPRING_SPACES,
    ...SOUK_SPACES,
    ...SCHOLARS_SPACES,
    ...CARAVAN_SPACES,
    ...LIBRARY_ARRIVAL_SPACES,
    ...BINDERS_SPACES,
    ...CATALOGUE_SPACES, ...SCRIPT_SPACES, ...OBSERVATORY_SPACES, ...ARCHIVES_SPACES, ...MARKET_ARRIVAL_SPACES, ...PROVISIONS_SPACES, ...EXCHANGE_SPACES, ...MAKERS_SPACES, ...EVENING_SPACES, ...COUNCIL_SPACES,
    contractroom:{...COUNCIL_SPACES.contractroom,objects:[...COUNCIL_SPACES.contractroom.objects,...MARKET_SCHOLAR_OBJECTS],people:[...COUNCIL_SPACES.contractroom.people,...MARKET_SCHOLAR_PEOPLE]},
    fruitpath:{...ORCHARD_SPACES.fruitpath,boundaryOpenings:[...ORCHARD_SPACES.fruitpath.boundaryOpenings,{x:67,y:33,w:9,h:8}],ground:ORCHARD_SPACES.fruitpath.ground.map((row,y)=>y>=34&&y<=38?row.slice(0,61)+'p'.repeat(15):row),objects:[...ORCHARD_SPACES.fruitpath.objects,{id:'animal-care-arrival-path',kind:'exit',x:71,y:36,solid:false,requires:['orchardPassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Animal care',pageGateMessage:'Collect the third manuscript page before following the keeper’s path.',gateMessage:'Pass Salih’s Orchard word trial before following the keeper’s path.',warp:{to:'keepersyard',x:7,y:30,dir:'right'}}]},
    channelroute:{...CANAL_SPACES.channelroute,boundaryOpenings:[...CANAL_SPACES.channelroute.boundaryOpenings,{x:59,y:24,w:9,h:9}],ground:CANAL_SPACES.channelroute.ground.map((row,y)=>y>=25&&y<=31?row.slice(0,55)+'p'.repeat(13):row),objects:[...CANAL_SPACES.channelroute.objects,{id:'orchard-arrival-path',kind:'exit',x:65,y:27,solid:false,requires:['canalPassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Orchard',pageGateMessage:'Collect the third manuscript page before taking the orchard road.',gateMessage:'Pass Hamid’s Canal Junction word trial before following the road to Orchard.',warp:{to:'orchardgate',x:7,y:29,dir:'right'}}]},
    fieldlane:{...FARM_VILLAGE_SPACES.fieldlane,boundaryOpenings:[...FARM_VILLAGE_SPACES.fieldlane.boundaryOpenings,{x:59,y:25,w:9,h:9}],ground:FARM_VILLAGE_SPACES.fieldlane.ground.map((row,y)=>y>=27&&y<=32?row.slice(0,42)+'p'.repeat(26):row),objects:[...FARM_VILLAGE_SPACES.fieldlane.objects,{id:'canal-arrival-path',kind:'exit',x:64,y:29,solid:false,requires:['farmVillagePassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Canal Junction',pageGateMessage:'Collect the third manuscript page from Tahir’s folio before taking this canal road.',gateMessage:'Pass Naim’s Farm Village word trial before following Field Lane to Canal Junction.',warp:{to:'canaljunction',x:7,y:34,dir:'right'}}]},
    farmlandroad:{...COUNCIL_SPACES.farmlandroad,boundaryOpenings:[...COUNCIL_SPACES.farmlandroad.boundaryOpenings,{x:57,y:25,w:9,h:9}],ground:COUNCIL_SPACES.farmlandroad.ground.map((row,y)=>y>=27&&y<=32?row.slice(0,50)+'p'.repeat(16):row),objects:[...COUNCIL_SPACES.farmlandroad.objects,{id:'farm-village-arrival-path',kind:'exit',x:62,y:29,solid:false,requires:['marketMasterPassed'],requiresMasterPage:'desert_marketplace',gateLabel:'Farm Village',pageGateMessage:'Collect the third manuscript page from Tahir’s folio before taking this Farm Village road.',gateMessage:'Pass Tahir’s Marketplace scholar challenge and collect the third manuscript page before continuing to Farm Village.',warp:{to:'farmsquare',x:7,y:30,dir:'right'}}]},
    inncourt:{...EVENING_SPACES.inncourt,boundaryOpenings:[...EVENING_SPACES.inncourt.boundaryOpenings,{x:59,y:25,w:9,h:9}],ground:EVENING_SPACES.inncourt.ground.map((row,y)=>y>=27&&y<=32?row.slice(0,53)+'p'.repeat(15):row),objects:[...EVENING_SPACES.inncourt.objects,...COUNCIL_DELIVERY_OBJECTS.inncourt,{id:'evening-council-path',kind:'exit',x:62,y:29,solid:false,requires:['eveningPassed'],gateLabel:'Trade Council',gateMessage:'Finish Safwan’s Evening Market word trial before joining the Trade Council.',warp:{to:'councilcourt',x:7,y:30,dir:'right'}}]},
    provisionkitchen:{...PROVISIONS_SPACES.provisionkitchen,objects:[...PROVISIONS_SPACES.provisionkitchen.objects,...COUNCIL_DELIVERY_OBJECTS.provisionkitchen]},
    ledgerlane:{...EXCHANGE_SPACES.ledgerlane,boundaryOpenings:[...EXCHANGE_SPACES.ledgerlane.boundaryOpenings,{x:57,y:25,w:9,h:9}],ground:EXCHANGE_SPACES.ledgerlane.ground.map((row,y)=>y>=27&&y<=32?row.slice(0,52)+'p'.repeat(14):row),objects:[...EXCHANGE_SPACES.ledgerlane.objects,{id:'exchange-evening-path',kind:'exit',x:62,y:29,solid:false,requires:['exchangePassed'],gateLabel:'The Evening Market',gateMessage:'Finish Firas’s Exchange word trial before following Lantern Lane.',warp:{to:'eveningsquare',x:7,y:30,dir:'right'}}]},
    scholarscourtyard:{...SCHOLARS_SPACES.scholarscourtyard,boundaryOpenings:[...SCHOLARS_SPACES.scholarscourtyard.boundaryOpenings,{x:57,y:27,w:7,h:5}],ground:SCHOLARS_SPACES.scholarscourtyard.ground.map((row,y)=>y>=28&&y<=30?row.slice(0,50)+"=".repeat(14):row),objects:[...SCHOLARS_SPACES.scholarscourtyard.objects,{id:"caravan-path",kind:"exit",x:61,y:29,solid:false,requires:["scholarsPassed"],gateLabel:"The Caravan Road",gateMessage:"Finish Ibrahim’s Quarter word trial before following Rashid’s road.",warp:{to:"dunewest",x:31,y:35,dir:"up"}}]},
    souksquare:{...SOUK_SPACES.souksquare,objects:[...SOUK_SPACES.souksquare.objects,{id:'town-market-table',kind:'table',x:17,y:18,w:2},{id:'town-record:market',kind:'on-surface',asset:'scholars-paper',x:17,y:18,on:'town-market-table',offset:8,activity:'scholars-record-site',record:'market'},{id:"scholars-path",kind:"exit",x:30,y:33,solid:false,requires:["soukPassed"],gateLabel:"The Scholars’ lane",gateMessage:"Finish Hassan’s Souk word trial, then follow this lane to the Scholars’ courtyard.",warp:{to:"scholarscourtyard",x:5,y:29,dir:"right"}}]},
    datefarm: { ...GROVE_SPACES.datefarm, boundaryOpenings:[...GROVE_SPACES.datefarm.boundaryOpenings,{x:17,y:0,w:5,h:6}], ground:GROVE_SPACES.datefarm.ground.map((row,y) => y<6 ? row.slice(0,18)+'==='+row.slice(21) : row),objects:[...GROVE_SPACES.datefarm.objects,{id:'souk-path',kind:'exit',x:19,y:3,solid:false,requires:['grovesPassed','springPassed'],warp:{to:'souksquare',x:5,y:30,dir:'right'}}] },
    reedbanks: { ...SPRING_SPACES.reedbanks, boundaryOpenings:[...SPRING_SPACES.reedbanks.boundaryOpenings,{x:12,y:25,w:5,h:5}],ground:SPRING_SPACES.reedbanks.ground.map((row,y) => y>=23 ? row.slice(0,13)+'==='+row.slice(16) : row),objects:[...SPRING_SPACES.reedbanks.objects,{id:'souk-path',kind:'exit',x:14,y:24,solid:false,requires:['grovesPassed','springPassed'],warp:{to:'souksquare',x:54,y:30,dir:'left'}}] },
    grovechannel: { ...OASIS_SPACES.grovechannel, boundaryOpenings: [...OASIS_SPACES.grovechannel.boundaryOpenings, { x: 51, y: 14, w: 5, h: 5 }], ground: OASIS_SPACES.grovechannel.ground.map((row, y) => y >= 16 && y <= 18 ? row.slice(0, 36) + "=".repeat(20) : row), objects: [...OASIS_SPACES.grovechannel.objects, { id: "spring-path", kind: "exit", x: 54, y: 17, solid: false, gate: "roadOpen", warp: { to: "springpool", x: 4, y: 24, dir: "right" } }] },
    groveentry: { ...OASIS_SPACES.groveentry, objects: [...OASIS_SPACES.groveentry.objects.map((item) => ['supply-shelf', 'supply-sack'].includes(item.id) ? { ...item, x: 25 } : item.id === 'farm-hut' ? { ...item, doors: [{ x: 23, y: 15, to: 'farmerhut', ax: 6, ay: 7, dir: 'up' }] } : item.id === 'farm-store' ? { ...item, doors: [{ x: 37, y: 17, to: 'datestore', ax: 8, ay: 8, dir: 'up' }] } : item), { id: 'farm-path', kind: 'exit', x: 31, y: 6, solid: false, warp: { to: 'datefarm', x: 19, y: 22, dir: 'up' } }] },
    backlanes: { ...OASIS_SPACES.backlanes, objects: [
      ...OASIS_SPACES.backlanes.objects.map((item) => item.id === 'groves-path' ? { ...item, warp: { to: 'northroad', x: 12, y: 26, dir: 'up' } } : item.id === 'yard-palm:0' ? { ...item, x: 2, y: 11 } : item.id === 'yard-palm:1' ? { ...item, x: 10, y: 2 } : item),
      { id: 'noor-house', kind: 'house-home', x: 5, y: 4, w: 4, h: 4, word: 'bayt', look: 'Noor prepares her stall goods in this room.', doors: [{ x: 5, y: 7, to: 'noorhome', ax: 5, ay: 8, dir: 'up', gate: 'delivered', gateLabel: "Noor's room" }] },
      { id: 'salma-house', kind: 'house-home', x: 23, y: 2, w: 4, h: 4, word: 'bayt', look: 'Jaddah keeps a table ready for visitors.', doors: [{ x: 23, y: 5, to: 'salmahome', ax: 6, ay: 8, dir: 'up', gate: 'delivered', gateLabel: "Jaddah's home" }] },
    ] },
    downstairs: { ...SPACES.downstairs, objects: [
      ...SPACES.downstairs.objects.map((object) => ['waterjar', 'sack'].includes(object.id) ? { ...object, on: 'water-stand' } : object),
      { id: 'water-stand', kind: 'storage-shelf', x: 10, y: 2, w: 2, look: 'Water and grain kept together on the kitchen shelf.' },
    ] },
    village: { ...SPACES.village, boundaryOpenings: [{ x: 10, y: 0, w: 4, h: 3 }, { x: 20, y: 9, w: 4, h: 3 }, { x: 10, y: 16, w: 4, h: 3 }],
      ground: SPACES.village.ground.map((row, y) => y === 10 || y === 11 ? row.slice(0, 20) + '====' : y >= 16 ? row.slice(0, 11) + '==' + row.slice(13) : row),
      objects: [...SPACES.village.objects.map((object) => object.exit ? { ...object, gate: 'roadOpen', warp: { to: 'northroad', x: 12, y: 26, dir: 'up' } } : object.id === 'palm2' ? { ...object, y: 14 } : object),
        {id:'town-record:well',kind:'signpost',x:8,y:12,word:'bir',activity:'scholars-record-site',record:'well'},
        { id: 'workyard-path', kind: 'exit', x: 22, y: 10, solid: false, gate: 'delivered', warp: { to: 'backlanes', x: 3, y: 15, dir: 'right' } },
        { id: 'pond-path', kind: 'exit', x: 11, y: 16, solid: false, gate: 'delivered', gateLabel: 'The pond path', warp: { to: 'pondedge', x: 11, y: 10, dir: 'right' } }],
      people: SPACES.village.people.map((person) => person.id === 'noor' ? { ...person, x: 10, y: 5, dir: 'left' } : person) },
  };
  Object.assign(spaces, MOUNTAIN_SCHOLAR_SPACES, coastalArrivalConnectedInitialSpaces(), coastalBoatyardConnectedPlayerSpaces(), coastalPlayerIntegrationSpaces({}, {includeEnding:true,registered:["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"]}), extra.spaces || {});
  if(!spaces.passlanding.objects.some(o=>o.id===MOUNTAIN_SCHOLAR_ENTRY.id))spaces.passlanding={...spaces.passlanding,objects:[...spaces.passlanding.objects,MOUNTAIN_SCHOLAR_ENTRY]};
  spaces.ridgeentry={...spaces.ridgeentry,objects:[...spaces.ridgeentry.objects]};
  if(!spaces.ridgeentry.objects.some(o=>o.id==='ridge-healer-court-path'))spaces.ridgeentry.objects.push({id:'ridge-healer-court-path',kind:'exit',x:53,y:19,solid:false,requires:['mountainArrivalPassed','campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Healer’s Court',gateMessage:'Pass Mahir’s Arrival trial before following this path to the waiting court.',pageGateMessage:'Collect the fifth manuscript page before visiting the waiting court.',warp:{to:'healercourt',x:41,y:51,dir:'up'}});
  spaces.healercourt={...spaces.healercourt,objects:[...spaces.healercourt.objects]};
  spaces.weatherridge={...spaces.weatherridge,objects:[...spaces.weatherridge.objects]};
  if(!spaces.sheltercourt.objects.some(o=>o.id==='shelter-court-pass-path'))spaces.sheltercourt={...spaces.sheltercourt,boundaryOpenings:[...spaces.sheltercourt.boundaryOpenings,{x:95,y:40,w:9,h:12}],ground:spaces.sheltercourt.ground.map((row,y)=>y>=43&&y<=47?row.slice(0,92)+'='.repeat(12):y>=35&&y<=46?row.slice(0,92)+'='.repeat(5)+row.slice(97):row),objects:[...spaces.sheltercourt.objects,{id:'shelter-court-pass-path',kind:'exit',x:99,y:45,solid:false,requires:['mountainShelterPassed','mountainWeatherPassed','mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Pass Departure',gateMessage:'Pass Basim’s Shelter word trial before taking the lower eastern path to Pass Departure.',pageGateMessage:'Collect the fifth manuscript page before visiting Pass Departure.',warp:{to:'passcourt',x:6,y:32,dir:'right'}}]};
  if(!spaces.weatherridge.objects.some(o=>o.id==='weather-ridge-shelter-path'))spaces.weatherridge.objects.push({id:'weather-ridge-shelter-path',kind:'exit',x:99,y:35,solid:false,requires:['mountainWeatherPassed','mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Shelter Workshop',gateMessage:'Pass Nadir’s Weather word trial before taking the lower eastern path to Shelter Workshop.',pageGateMessage:'Collect the fifth manuscript page before visiting Shelter Workshop.',warp:{to:'sheltercourt',x:6,y:32,dir:'right'}});
  spaces.hearthterrace={...spaces.hearthterrace,ground:spaces.hearthterrace.ground.map((row,y)=>y>=26&&y<=30?row.slice(0,63)+'='.repeat(row.length-63):row)};
  if(!spaces.hearthterrace.objects.some(o=>o.id==='hearth-terrace-weather-path'))spaces.hearthterrace.objects.push({id:'hearth-terrace-weather-path',kind:'exit',x:75,y:28,solid:false,requires:['mountainHearthPassed','mountainHealerPassed','mountainArrivalPassed','campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Weather Ridge',gateMessage:'Pass Nayla’s Hearth word trial before comparing the ridge observations.',pageGateMessage:'Collect the fifth manuscript page before visiting Weather Ridge.',warp:{to:'weatherridge',x:6,y:32,dir:'right'}});
  if(!spaces.healercourt.objects.some(o=>o.id==='healer-court-hearth-path'))spaces.healercourt.objects.push({id:'healer-court-hearth-path',kind:'exit',x:75,y:36,solid:false,requires:['mountainHealerPassed','mountainArrivalPassed','campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Hearth Lane',gateMessage:'Pass Anwar’s Court word trial before visiting the shared kitchen.',pageGateMessage:'Collect the fifth manuscript page before visiting Hearth Lane.',warp:{to:'hearthlane',x:43,y:53,dir:'up'}});
  // Campaign roads remain present when original district construction inputs are reused.
  if(!spaces.storycircle.objects.some(o=>o.id==='camp-stars-arrival-path'))spaces.storycircle={...spaces.storycircle,objects:[...spaces.storycircle.objects,{id:'camp-stars-arrival-path',kind:'exit',x:65,y:29,solid:false,requires:['campStoriesPassed'],requiresMasterPage:'farmland',gateLabel:'Stars',pageGateMessage:'Collect the fourth manuscript page before taking this ridge path.',gateMessage:'Pass Husam’s Stories word trial before taking the ridge path to Stars.',warp:{to:'watchground',x:7,y:28,dir:'right'}}]};
  if(!spaces.watchground.objects.some(o=>o.id==='camp-departure-arrival-path'))spaces.watchground={...spaces.watchground,objects:[...spaces.watchground.objects,{id:'camp-departure-arrival-path',kind:'exit',x:65,y:28,solid:false,requires:['campStarsPassed'],requiresMasterPage:'farmland',gateLabel:'Departure',pageGateMessage:'Collect the fourth manuscript page before entering Departure.',gateMessage:'Pass Nafisa’s Stars trial before following the shared loading road.',warp:{to:'departurecircle',x:7,y:29,dir:'right'}}]};
  spaces.mountainroad={...spaces.mountainroad,objects:spaces.mountainroad.objects.map(o=>o.id==='departure-road-end'?{...o,look:'The cliff frames the ridge path into Mountain Arrival.'}:o)};
  if(!spaces.mountainroad.objects.some(o=>o.id==='camp-mountain-arrival-path'))spaces.mountainroad.objects.push({id:'camp-mountain-arrival-path',kind:'exit',x:60,y:27,solid:false,requires:['campMasterPassed'],requiresMasterPage:'bedouin_camp',gateLabel:'Mountain Arrival',pageGateMessage:'Collect the fifth manuscript page from Sufyan before taking the Mountain road.',gateMessage:'Pass Sufyan’s Camp scholar challenge before taking the Mountain road.',warp:{to:'ridgeentry',x:7,y:29,dir:'right'}});
  for (const [id, definition] of Object.entries(spaces)) {
    const map = { id, mapId: (extra.ids?.[id] || mapIds[id]), districtId: definition.districtId || 'oasis_village:palm_village', name: definition.name, width: definition.w, height: definition.h,
      squarePx: 16, floor: definition.floor || 'sand', interior: definition.interior, ground: definition.ground,
      sprites: [], collision: [], interactions: [], supports: [], people: [], start: definition.start || { x: id === 'village' ? 3 : 6, y: id === 'village' ? 8 : 6, dir: 'down' },
      workplaces: definition.workplaces || null,
      review: { composition: COASTAL_BOATYARD_IDS[id] ? 'original-native-supported-dry-hull-finite-repairs-and-retained-cloth-correction; pending-owner-review' : COASTAL_ARRIVAL_IDS[id] ? 'original-native-two-supported-crates-retained-manifest-correction-and-physical-returns; pending-owner-review' : MOUNTAIN_SCHOLAR_SPACES[id] ? 'original-native-supported-six-regional-accounts-and-folio; pending-owner-review' : MOUNTAIN_PASS_SPACES[id] ? 'original-native-raised-route-board-three-supported-rehearsal-checks-retained-retelling-and-one-guide-book; pending-owner-review' : MOUNTAIN_SHELTER_SPACES[id] ? 'original-native-repair-frame-supported-finite-inputs-separate-quiet-and-dry-bays-retained-assignment; pending-owner-review' : MOUNTAIN_WEATHER_SPACES[id] ? 'original-native-weather-mast-two-stations-supported-instruments-retained-records-covered-route-note-relay; pending-owner-review' : MOUNTAIN_ARRIVAL_SPACES[id] ? 'original-native-ridge-stair-lodge-rest-body-weather-scenes; inspected-unreviewed-references; pending-owner-review' : BEDOUIN_STARS_SPACES[id] ? 'original-native-ridge-landmark-bays-supported-fictional-sky-and-separate-guide-return; inspected-unreviewed-CrossCode-work-edges; pending-owner-review' : BEDOUIN_WELCOME_SPACES[id] ? 'native-supported-cloth-welcome-centre-and-saved-single-guest; inspected-Sonnet-Caravan-and-unreviewed-camp-references; pending-owner-review' : HARVEST_SPACES[id] ? 'native-ready-stock-dry-carrier-aisles-and-separate-supported-reserve-preparation-serving; inspected-unreviewed-Roots-of-Pacha-Necesse-Travellers-Rest; pending-owner-review' : FARM_WORKSHOPS_SPACES[id] ? 'native-supported-input-production-output-surfaces-and-turning-mill-landmark; inspected-unreviewed-Travellers-Rest-work-aisles; pending-owner-review' : ANIMAL_CARE_SPACES[id] ? 'native-fenced-pasture-and-supported-keeper-response-centre; existing-Kenmi-cuts-and-unreviewed-Miniland-Necesse-work-edges; pending-owner-review' : ORCHARD_SPACES[id] ? 'native-conserved-four-batch-sorting-centre-and-supported-basket-benches; inspected-Sonnet-groves-and-unreviewed-Travellers-Rest-Necesse-work-rows; pending-owner-review' : CANAL_SPACES[id] ? 'native-single-source-two-branch-centre-with-dry-controls-and-retained-basins; inspected-Sonnet-groves-bridges-and-fresh-Opus-Spring; pending-owner-review' : COUNCIL_SPACES[id] ? 'native-supported-agreement-and-finite-stock-cart-centres; inspected-Sonnet-Souk-service-aisles; pending-owner-review' : EVENING_SPACES[id] ? 'native-supported-lantern-notice-centre-and-actual-room-seats; inspected-Sonnet-Souk-service-aisles; pending-owner-review' : EXCHANGE_SPACES[id] ? 'native-supported-order-bill-payment-centre; inspected-Sonnet-Souk-working-edges; pending-owner-review' : MAKERS_SPACES[id] ? 'native-supported-input-work-output-benches; inspected-Sonnet-Souk-working-edges; pending-owner-review' : PROVISIONS_SPACES[id] ? 'derived-from-approved-Sonnet-working-Souk-and-inspected-supported-kitchen; native-stock-plan-centre; pending-owner-review' : MARKET_ARRIVAL_SPACES[id] ? 'derived-from-approved-Sonnet-working-Souk-and-Caravan-cart; native-supported-sorting-and-scales; pending-owner-review' : ARCHIVES_SPACES[id] ? 'native-return-cabinet-and-supported-dated-sources; new-placements-await-owner-review' : OBSERVATORY_SPACES[id] ? 'native-parapet-roof-and-supported-recorded-view-displays; new-placements-await-owner-review' : SCRIPT_SPACES[id] ? 'derived-from-approved-Sonnet-kuttab-and-inspected-courtyard-work-edges; new-placements-await-owner-review' : CATALOGUE_SPACES[id] ? 'derived-from-native-school-side-desks-and-clear-central-aisle; new-placements-await-owner-review' : BINDERS_SPACES[id] ? 'derived-from-native-bakery-working-centre-and-school-side-desks; new-placements-await-owner-review' : LIBRARY_ARRIVAL_SPACES[id] ? 'derived-from-native-supported-school-desks-and-Caravan-gateway; new-placements-await-owner-review' : CARAVAN_SPACES[id] ? 'derived-from-approved-Sonnet-Caravan; new-placements-await-owner-review' : SCHOLARS_SPACES[id] ? 'derived-from-approved-fresh-Opus-courtyard-and-Sonnet-kuttab; new-placements-await-owner-review' : SOUK_SPACES[id] ? 'derived-from-approved-Sonnet-Souk; new-placements-await-owner-review' : SPRING_SPACES[id] ? 'derived-from-approved-fresh-Opus-Spring-and-cave; new-placements-await-owner-review' : GROVE_SPACES[id] ? 'derived-from-approved-Sonnet-groves; new-placements-await-owner-review' : ROAD_SPACES[id] ? 'derived-from-approved-Sonnet-first-road; new-placements-await-owner-review' : VILLAGE_SPACES[id] ? 'derived-from-approved-Sonnet-interior-and-village; new-placements-await-owner-review' : OASIS_SPACES[id] ? 'derived-from-approved-Sonnet-grove; new-placements-await-owner-review' : 'derived-from-approved-opening; routine-corrections-inspected', language: 'pending-native-review', audio: BEDOUIN_STARS_SPACES[id] ? 'generated-Majed-development-clips; native-recordings-and-review-pending' : BEDOUIN_WELCOME_SPACES[id] ? 'generated-Majed-development-clips; native-review-pending' : HARVEST_SPACES[id] ? 'generated-Majed-development-clips; native-recordings-and-review-pending' : 'existing-generated-Majed-clips; native-recordings-pending' } };
    map.variants = id === 'village' ? { roadOpen: [{ id: 'camel', x: 14, y: 2 }, { id: 'tariq', x: 10, y: 2, dir: 'right' }] }
      : id === 'downstairs' ? { delivered: [{ addSprite: { id: 'delivered-bread', objectId: 'table-bread', asset: 'bread', x: 84, y: 61, width: assets.bread.w, height: assets.bread.h, depth: 81, frames: 1, supportId: 'table' } }] } : {};
    const place = (object, asset, x, y, depth, extra = {}) => {
      if (!assets[asset]) throw new Error(`Missing opening art: ${asset}`);
      const frames = extra.frames || 1;
      map.sprites.push({ id: `${object.id}:${map.sprites.length-(object.id==='boundary'&&((id==='coastalBoatyardLaunch'&&definition.objects.some(o=>o.id==='coastalBoatyard-coastalTravel-passage'))||(id==='coastalTravelHome'&&definition.objects.some(o=>o.id==='coastalTravel-coastalIslets-passage'))||(id==='coastalIsletsPath'&&definition.objects.some(o=>o.id==='coastalIslets-coastalDeliveries-passage'))||(id==='coastalDeliveriesLane'&&definition.objects.some(o=>o.id==='coastalDeliveries-coastalVoyage-passage'))||(id==='coastalVoyageCouncil'&&definition.objects.some(o=>o.id==='coastalScholar-door-frame')))?1:0)}`, objectId: object.id, asset, x, y, width: assets[asset].w / frames, height: assets[asset].h, depth, frames, ...extra });
    };
    const bottom = (object, asset) => {
      const width = (object.w || 1) * 16, base = (object.y + (object.h || 1)) * 16;
      place(object, asset, object.x * 16 + Math.round((width - assets[asset].w) / 2), base - assets[asset].h, base);
    };
    for (const object of definition.objects) {
      const X = object.x * 16, Y = object.y * 16, base = Y + (object.h || 1) * 16, width = (object.w || 1) * 16;
      map.interactions.push({ ...object, bounds: { x: object.x, y: object.y, width: object.w || 1, height: object.h || 1 } });
      if (nativeObjectSolid(object)) map.collision.push({ id: object.id, x: object.x, y: object.y, width: object.w || 1, height: object.h || 1 });
      if (object.doors) for (const door of object.doors) map.interactions.push({ id: `${object.id}:door:${door.x}`, kind: 'door', word: 'bab', ...door, warp: door.to ? { to: door.to, x: door.ax, y: door.ay, dir: door.dir } : null, bounds: { x: door.x, y: door.y, width: 1, height: 1 } });
      switch (object.kind) {
        case 'native-art': bottom(object, object.asset); if((CARAVAN_SPACES[id]||ANIMAL_CARE_SPACES[id]||definition.nativeGroundLayers)&&object.ground)map.sprites.at(-1).depth=0; if (object.frames) { const p = map.sprites.at(-1); p.x = X; p.frames = object.frames; p.width = assets[object.asset].w / object.frames; p.animated = Boolean(object.animated); p.frameMs = object.frameMs || 240; } break;
        case 'window': place(object, 'window', X - 8, 2, 0); break;
        case 'mumsign': place(object, 'mumsign', X - 7, 9, 0); break;
        case 'rug': place(object, `rug-${object.colour}`, X + Math.round((width - assets[`rug-${object.colour}`].w) / 2), Y, 0); break;
        case 'stairs-down': case 'stairs-up': place(object, object.kind, X, Y, 0); break;
        case 'doormat': place(object, 'doormat', X - 8, Y + 9, 0); break;
        case 'flowers': place(object, object.x % 2 ? 'flower' : 'flower2', X, Y, 0); break;
        case 'pond': break; // Nine-sliced in the shared ground layer.
        case 'exit': case 'sand-patch': break;
        case 'channel': case 'garden': case 'bridge': case 'ledge': case 'fence-horizontal': case 'fence-vertical': break; // Rasterised from these same bounds.
        case 'sluice': bottom(object, 'sluice'); break;
        case 'bookshelf': case 'lamp': case 'plant': case 'bed': case 'wardrobe': case 'well': case 'signpost': case 'palm': case 'palm-small': case 'rock': bottom(object, object.kind); break;
        case 'table': bottom(object, 'table'); map.supports.push({ id: object.id, kind: 'table', x: X, y: base - assets.table.h, width, height: 8 }); break;
        case 'on-surface': {
          const support = map.supports.find((item) => item.id === object.on);
          if (!support) throw new Error(`Missing support for ${object.id}`);
          const art = assets[object.asset];
          place(object, object.asset, support.x + (object.offset || 0), support.y + 6 - art.h, base + 1, { supportId: object.on }); break;
        }
        case 'stall': bottom(object, object.asset || 'stall-orange'); map.supports.push({ id: object.id, kind: 'stall', x: X, y: base - 21, width, height: 8 }); break;
        case 'raisins': place(object, 'raisins', X + Math.round((width - assets.raisins.w) / 2), base - 21, base + 1, { supportId: object.on }); break;
        case 'dates': place(object, 'dates', X + 2, Y - 5, base + 1, { supportId: object.on }); break;
        case 'jars': {
          place(object, 'dresser', X, base - assets.dresser.h, base);
          map.supports.push({ id: `${object.id}:dresser`, kind: 'shelf', x: X, y: base - 16, width: 32, height: 8 });
          place(object, 'jar', X + 4, base - 25, base + 1, { supportId: `${object.id}:dresser` });
          place(object, 'pot', X + 16, base - 25, base + 1, { supportId: `${object.id}:dresser` }); break;
        }
        case 'storage-shelf': bottom(object, 'dresser'); map.supports.push({ id: object.id, kind: 'shelf', x: X, y: base - 16, width, height: 8 }); break;
        case 'waterjar': if (object.on) place(object, 'jar', X + 2, base - 25, base + 1, { supportId: object.on }); else bottom(object, 'jar'); break;
        case 'sacks': for (let index = 0; index < (object.w || 1); index++) place(object, 'sack', X + index * 16, base - (object.on ? 25 : 16) - index % 2, object.on ? base + 1 : base, { ...(object.on ? { supportId: object.on } : {}) }); break;
        case 'counter': place(object, 'counter', X, base - 18, base); map.supports.push({ id: object.id, kind: 'counter', x: X, y: base - 18, width, height: 8 }); break;
        case 'bread': for (const [dx, dy] of [[-2, 0], [6, 1], [14, 0]]) place(object, 'bread', X + dx, base - 25 + dy, base + 1, { supportId: object.on }); break;
        case 'breadrack': place(object, 'rack', X, base - 32, base); for (const [dx, dy] of [[1, 6], [7, 6], [3, 14], [8, 14]]) place(object, 'bread', X + dx - 2, base - 32 + dy, base + 1, { supportId: object.id }); map.supports.push({ id: object.id, kind: 'rack', x: X, y: base - 32, width: 16, height: 24 }); break;
        case 'oven': case 'oven-out': place(object, id === 'backlanes' ? 'oven-cold' : 'oven', X + Math.round((width - 32) / 2), base - 48, base, { frames: id === 'backlanes' ? 1 : 16 }); break;
        case 'house-home': place(object, 'house-blue', X - 12, Y - 12, base); break;
        case 'house-neighbour': place(object, 'house-tall', X - 8, Y - 12, base); break;
        case 'house-bakery': place(object, 'house-arch', X - 4, Y - 12, base); break;
        case 'jars-out': place(object, 'jar', X - 2, base - 16, base); place(object, 'pot', X + 6, base - 15, base); break;
        case 'camel': place(object, 'camel-rest', X + Math.round((width - 48) / 2), base - 30, base); break;
        default: throw new Error(`Unplaced opening object: ${object.kind}`);
      }
    }
    if (!definition.interior && definition.boundaryStyle!=='parapet') {
      const rng = random(19);
      const palms=definition.boundaryStyle!=='rocks';
      const fence = (asset, x, base) => place({ id: 'boundary' }, asset, x, base - assets[asset].h, base, { boundary: true });
      const clear = (x, y) => (definition.boundaryOpenings || [{ x: 10, y: 0, w: 4, h: 3 }]).some((opening) => x + 2 >= opening.x && x <= opening.x + opening.w && y + 2 >= opening.y && y <= opening.y + opening.h);
      for (let x = -1; x < definition.w + 1; x += 2) { if (clear(x, 0)) continue; fence(palms ? (rng() < 0.75 ? 'palm' : 'acacia') : 'caravan-border-rock', x * 16 - 16 + Math.floor(rng() * 6), 30); if(palms)fence('palm-small', x * 16 + 8, 18); }
      for (let y = 3; y < definition.h - 2; y += 2) { if (!clear(0, y)) fence(palms ? (rng() < 0.7 ? 'palm' : 'palm-small') : 'caravan-border-rock', -10 + Math.floor(rng() * 6), y * 16 + 14); if (!clear(definition.w - 2, y)) fence(palms ? (rng() < 0.7 ? 'palm' : 'palm-small') : 'caravan-border-rock', (definition.w - 2) * 16 - 6 + Math.floor(rng() * 6), y * 16 + 14); }
      for (let x = 0; x < definition.w; x += 2) { if (clear(x, definition.h - 2)) continue; const value = rng(); fence(palms ? (value < 0.5 ? 'palm' : value < 0.75 ? 'palm-small' : 'rock-big') : 'caravan-border-rock', x * 16 - 8 + Math.floor(rng() * 8), (definition.h - 1) * 16 + 6); }
    }
    for (const person of definition.people) map.people.push({ ...person, name: placedPeople[person.id].name, look: placedPeople[person.id].look, frame: placedRows.indexOf(placedPeople[person.id].look) * 16 + directions[person.dir] * 4, width: 16, height: 24, xPx: person.x * 16, yPx: person.y * 16 - 8, depth: person.y * 16 + 16 });
    // Opening the eastern Hearth trail preserves every other boundary pixel and ID.
    if(id==='hearthterrace')map.sprites=map.sprites.filter(p=>!(p.boundary&&p.x>=(definition.w-3)*16&&((p.y+p.height-14)/16)+2>=23&&((p.y+p.height-14)/16)<=35));
    maps[id] = map;
  }
  maps.village.interactions.find((item) => item.id === 'neighbour:door:3').locked = null;
  Object.assign(maps.village.interactions.find((item) => item.id === 'neighbour:door:3'), { gate: 'delivered', gateLabel: "Hassan's home", warp: { to: 'hassanhome', x: 6, y: 8, dir: 'up' } });
  Object.assign(maps.groveentry.interactions.find((item) => item.id === 'village-road'), { warp: { to: 'northroad', x: 12, y: 4, dir: 'down' } });
  for(const [id,map]of Object.entries(maps))if(COASTAL_BOATYARD_IDS[id])maps[id]=coastalBoatyardCradleSupport(map);
  return { version: 1, source: ['src/data/oasis/mountainScholarPlaces.js','src/data/oasis/mountainPassPlaces.js','src/data/oasis/mountainPassTeaching.js','src/data/oasis/mountainShelterPlaces.js','src/data/oasis/mountainWeatherPlaces.js','src/data/oasis/mountainHearthPlaces.js','src/data/oasis/mountainHealerPlaces.js','src/data/oasis/mountainArrivalPlaces.js','src/data/oasis/bedouinDeparturePlaces.js','src/data/oasis/bedouinStarsPlaces.js','src/data/oasis/bedouinStoriesPlaces.js','src/data/oasis/bedouinWeaversPlaces.js','src/data/oasis/bedouinHerdsPlaces.js','src/data/oasis/bedouinWelcomePlaces.js','src/data/oasis/harvestPlaces.js','src/data/oasis/farmWorkshopsPlaces.js','src/data/oasis/animalCarePlaces.js','src/data/oasis/orchardPlaces.js','src/data/oasis/canalJunctionPlaces.js','experiments/five/shared/data.js', 'src/data/oasis/places.js', 'src/data/oasis/villagePlaces.js', 'src/data/oasis/roadPlaces.js', 'src/data/oasis/grovePlaces.js', 'src/data/oasis/springPlaces.js', 'src/data/oasis/soukPlaces.js','src/data/oasis/scholarsPlaces.js','src/data/oasis/caravanPlaces.js','src/data/oasis/libraryArrivalPlaces.js','src/data/oasis/bindersPlaces.js','src/data/oasis/cataloguePlaces.js','src/data/oasis/scriptSchoolPlaces.js','src/data/oasis/observatoryPlaces.js','src/data/oasis/archivesPlaces.js','src/data/oasis/marketArrivalPlaces.js','src/data/oasis/provisionsPlaces.js','src/data/oasis/makersPlaces.js','src/data/oasis/exchangePlaces.js','src/data/oasis/eveningPlaces.js','src/data/oasis/councilPlaces.js','src/data/oasis/farmVillagePlaces.js'], palette: OPENING_PALETTE, assets, maps, breadGrips: BREAD_GRIPS, waterGrips: WATER_GRIPS, honeyGrips: HONEY_GRIPS, orderGrips: ORDER_GRIPS, farmProduceGrips:FARM_PRODUCE_GRIPS,orchardBasketGrips:FARM_PRODUCE_GRIPS,harvestWorkerGrips:HARVEST_WORKER_GRIPS,farmWorkshopsGrips:FARM_WORKSHOPS_GRIPS,animalCareGrips:ANIMAL_CARE_GRIPS,animalCareKitGrips:ANIMAL_CARE_KIT_GRIPS, harvestGrips: HARVEST_GRIPS, castKeys: placedCast, peopleRows: placedRows };
}
const FOCUS_JOURNEYS_PARENT_PLACEMENTS = buildOpeningPlacements(postStoryPlacementInputs(coastalPlayerIntegrationSpaces({}, {includeEnding:true,registered:["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"]})));
export const FOCUS_JOURNEYS_COMPLETE_PLACEMENTS=focusJourneysCompletePlacements(FOCUS_JOURNEYS_PARENT_PLACEMENTS,buildOpeningPlacements,openingBlocked);
export const OPENING_PLACEMENTS=storyConnectionPlacements({...FOCUS_JOURNEYS_COMPLETE_PLACEMENTS.candidate,peopleRows:storyConnectionRows(FOCUS_JOURNEYS_COMPLETE_PLACEMENTS.candidate.peopleRows)});

export function getOpeningMap(id, facts = {}, life = null, village = freshVillageLife(), journey = freshOasisJourney()) {
  const post=postStoryDestination(id);if(post){const map=OPENING_PLACEMENTS.maps[id];return post.key==='seaOfInk'?projectSeaOfInkMap(map,journey.seaOfInk):post.key==='gardenOfHarmony'?structuredClone(map):postStoryProjectMap(map,journey);}
  const source = OPENING_PLACEMENTS.maps[id];
  if (!source) return null;
  if(id==="palaceScholarRoom")return projectPalaceScholarMap(source,{passed:facts.royalMasterPassed===true,collected:Boolean(journey.palaceScholar?.pageReceipt)});
  if(COASTAL_PLAYER_INTEGRATION_IDS[id]||id==='coastalBoatyardLaunch')return coastalPlayerIntegrationProjectMap(source,journey,buildOpeningPlacements,{demo:IS_DEMO,registered:["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"]});
  if(COASTAL_BOATYARD_IDS[id])return projectCoastalBoatyardMap(source,journey.coastalBoatyard||freshOasisJourney().coastalBoatyard);
  if(COASTAL_ARRIVAL_IDS[id])return projectCoastalArrivalMap(source,journey.coastalArrival||freshOasisJourney().coastalArrival);
  if(MOUNTAIN_SCHOLAR_IDS[id])return projectMountainScholarMap(source,facts,journey.campaign);
  if(MOUNTAIN_PASS_IDS[id])return projectMountainPassMap(source,journey.mountainPass?.work||freshOasisJourney().mountainPass.work,OPENING_PLACEMENTS.maps);
  if(MOUNTAIN_SHELTER_IDS[id])return projectMountainShelterMap(source,journey.mountainShelter?.work||freshOasisJourney().mountainShelter.work,OPENING_PLACEMENTS.maps);
  if(MOUNTAIN_WEATHER_IDS[id])return projectMountainWeatherMap(source,journey.mountainWeather?.work||freshOasisJourney().mountainWeather.work,OPENING_PLACEMENTS.maps);
  if(MOUNTAIN_HEARTH_IDS[id])return projectMountainHearthMap(source,journey.mountainHearth?.work||freshOasisJourney().mountainHearth.work,OPENING_PLACEMENTS.maps);
  if(MOUNTAIN_HEALER_IDS[id])return projectMountainHealerMap(source,journey.mountainHealer?.work||freshOasisJourney().mountainHealer.work,OPENING_PLACEMENTS.maps);
  if(MOUNTAIN_ARRIVAL_IDS[id])return projectMountainArrivalStoryMap(source,journey.mountainArrival||freshOasisJourney().mountainArrival,OPENING_PLACEMENTS.maps);
  if(BEDOUIN_DEPARTURE_IDS[id]){const map=projectBedouinDepartureStoryMap(source,journey.campDeparture||freshOasisJourney().campDeparture,OPENING_PLACEMENTS.maps);if(journey.campaign?.pages.includes('bedouin_camp'))map.sprites=map.sprites.map(s=>s.objectId==='departure-master-folio-card'?{...s,asset:'camp-departure-folio-page'}:s);return map;}
  if(BEDOUIN_STARS_IDS[id])return projectBedouinStarsMap(source,journey.campStars?.work||freshOasisJourney().campStars.work,OPENING_PLACEMENTS.maps,journey.campStars?.personal);
  if(BEDOUIN_STORIES_IDS[id])return projectBedouinStoriesMap(source,journey.campStories?.work||freshOasisJourney().campStories.work,OPENING_PLACEMENTS.maps,journey.campStories?.personal);
  if(BEDOUIN_WEAVERS_IDS[id])return projectBedouinWeaversMap(source,journey.campWeavers?.work||freshOasisJourney().campWeavers.work,OPENING_PLACEMENTS.maps);
  if(BEDOUIN_HERDS_IDS[id])return projectBedouinHerdsMap(source,journey.campHerds||freshOasisJourney().campHerds,OPENING_PLACEMENTS.maps);
  if(BEDOUIN_WELCOME_IDS[id])return projectBedouinWelcomeMap(source,journey.campWelcome||freshOasisJourney().campWelcome,OPENING_PLACEMENTS.maps);
  const map = structuredClone(source);
  for (const [fact, shifts] of Object.entries(source.variants)) {
    if (!facts[fact]) continue;
    for (const shift of shifts) {
      if (shift.addSprite) { map.sprites.push(structuredClone(shift.addSprite)); continue; }
      const person = map.people.find((entry) => entry.id === shift.id);
      if (person) {
        person.x = shift.x; person.y = shift.y; person.dir = shift.dir || person.dir;
        person.xPx = person.x * 16; person.yPx = person.y * 16 - 8; person.depth = (person.y + 1) * 16;
        person.frame = peopleRows.indexOf(person.look) * 16 + directions[person.dir] * 4;
        continue;
      }
      const object = map.interactions.find((entry) => entry.id === shift.id);
      const dx = shift.x - object.x, dy = shift.y - object.y;
      object.x = shift.x; object.y = shift.y; object.bounds.x = shift.x; object.bounds.y = shift.y;
      for (const entry of map.collision.filter((item) => item.id === shift.id)) { entry.x += dx; entry.y += dy; }
      for (const sprite of map.sprites.filter((item) => item.objectId === shift.id)) { sprite.x += dx * 16; sprite.y += dy * 16; sprite.depth += dy * 16; }
    }
  }
  const groves = journey.groves || freshOasisJourney().groves;
  const spring = journey.spring || freshSpring();
  const souk = journey.souk || freshSouk();
  if (id === 'salmahome' && village.host.complete) {
    const jaddah = map.people.find((person) => person.id === 'jaddah'); if (jaddah) jaddah.activity = 'grove-request';
  }
  const town = life?.town;
  const hour = town ? Math.floor((town.minute % 1440) / 60) : 6;
  const open = hour >= 6 && hour < 20;
  if (id === 'village') map.people = map.people.filter((person) => !(facts.delivered && ['jaddah', 'layla'].includes(person.id)) && !(person.id === 'noor' && (hour < 6 || hour >= 18)));
  if (id === 'village' && village.stock.complete) {
    const noor = map.people.find((person) => person.id === 'noor');
    if (noor) noor.activity = 'stock-memory';
  }
  if (id === 'groveentry') map.people = map.people.filter((person) => person.id !== 'jaddah');
  if (id === 'noorhome' && hour >= 6 && hour < 18) map.people = [];
  if (id === 'hassanhome' && open) map.people = [];
  if (id === 'backlanes' && !open) map.people = map.people.filter((person) => person.id !== 'hassan');
  const remove = (...ids) => { map.sprites = map.sprites.filter((item) => !ids.includes(item.objectId)); };
  const move = (objectId, supportId, offset) => {
    const support = map.supports.find((item) => item.id === supportId), sprite = map.sprites.find((item) => item.objectId === objectId);
    Object.assign(sprite, { x: support.x + offset, y: support.y + 6 - sprite.height, supportId, depth: (Math.floor(support.y / 16) + 2) * 16 + 1 });
    const item = map.interactions.find((entry) => entry.id === objectId), furniture = map.interactions.find((entry) => entry.id === supportId);
    Object.assign(item, { x: furniture.x, y: furniture.y, on: supportId, bounds: { x: furniture.x, y: furniture.y, width: furniture.w || 1, height: furniture.h || 1 } });
  };
  if (id === 'springpool' && spring.supply !== 'delivered') remove('spring-delivered-jar');
  if (id === 'reedbanks' && ['carrying','delivered'].includes(spring.supply)) remove('spring-water-jar');
  if (id === 'reedbanks') map.groundState = ['opened','returned'].includes(spring.route?.phase) ? 'wet' : 'dry';
  if (id === 'cavepool' && ['opened','returned'].includes(spring.route?.phase)) map.sprites.find((s) => s.objectId === 'route-outlet:cave').asset = 'spring-outlet-blue-open';
  if (id === 'pondedge' && !village.pond.complete) remove('picnic-rug', 'picnic-dates');
  if (id === 'salmahome' && village.host.waterServed) move('water-jar', 'visitors-table', 14);
  if (id === 'noorhome') {
    if (village.stock.placed.includes('jarra')) move('stock-jar', 'jar-shelf', 1);
    if (village.stock.placed.includes('zabib')) move('stock-raisins', 'raisin-shelf', 10);
  }
  if (id === 'hassanhome' && !householdBreadServed(town, life?.deliveryMinute ?? null)) remove('bread-one', 'bread-two', 'bread-three');
  if (souk.introduced && ['backlanes','hassanhome','village'].includes(id)) map.people = map.people.filter((person) => person.id !== 'hassan');
  if (id === 'producelane' && ['carrying','placed'].includes(souk.phase)) remove('honey-left','honey-right');
  if(CARAVAN_SPACES[id]) {
    for(const marker of journey.caravan?.checked||[]) {const sprite=map.sprites.find(p=>p.objectId===`route-marker:${marker}`);if(sprite)sprite.asset='caravan-marker-checked';}
    if(id==='dunewest'&&journey.caravan?.phase==='reported')map.sprites.find(p=>p.objectId==='route-board').asset='caravan-route-ready';
    if(id==='dunewest'&&journey.caravan?.departure?.phase!=='idle'){const d=journey.caravan?.departure,board=map.sprites.find(p=>p.objectId==='departure-plan');if(d&&board)board.asset=d.reports.length===3?'caravan-plan-complete':`caravan-plan-${['water','rope','tent'][d.round]}`;}
  }
  if(HARVEST_SPACES[id]){
    const harvest=journey.harvest||freshHarvest(),stock=harvestStock(harvest);
    const projected={
      'harvest-ready-stock':'ready-stock-'+stock.atField,
      'harvest-field-counter':'field-counter-'+stock.fieldCounter,
      'harvest-barn-counter':'barn-counter-'+stock.barnCounter,
      'harvest-reserve-shelf':'reserve-'+stock.barnReserve,
      'harvest-meal-counter':'meal-counter-'+stock.mealCounter,
      'harvest-kitchen-preparation':'preparation-'+(stock.preparedAtKitchen?'ready':stock.rawAtKitchen?harvest.prepareProgress?'working':'raw':'empty'),
      'harvest-serving-table':'serving-'+stock.sharedMeal,
      'harvest-plan-table':'plan-'+(harvest.reported?'done':harvest.assigned?'assigned':'open'),
      'harvest-family-cards':harvest.readings.includes('cooperation-action')?'family-action':'family-noun',
      'harvest-personal-card':'card-'+(harvest.personal||'gather'),
      'harvest-scholar-folio':facts.farmlandMasterPassed||journey.campaign?.pages.includes('farmland')?'folio-page':'folio-empty',
    };
    for(const sprite of map.sprites)if(projected[sprite.objectId])sprite.asset='farm-harvest-'+projected[sprite.objectId];
    map.harvestCargo=harvestCargo(harvest);
    for(const [role,t]of Object.entries(HARVEST_WORKER_STATIONS)){
      const position=harvestWorkerPositions(harvest)[role],person=Object.values(OPENING_PLACEMENTS.maps).flatMap(m=>m.people).find(p=>p.id===t.person);
      map.people=map.people.filter(p=>p.id!==t.person);
      if(position.map!==id)continue;
      const projected={...person,...position,xPx:position.x*16,yPx:position.y*16-8,depth:(position.y+1)*16,frame:peopleRows.indexOf(person.look)*16+directions[position.dir]*4};
      map.people.push(projected);
      if(role==='carrier'&&map.harvestCargo){
        const asset='farm-harvest-held-produce-'+map.harvestCargo.quantity,grip=HARVEST_WORKER_GRIPS[position.dir][0];
        map.sprites.push({id:'harvest-worker-cargo',objectId:'harvest-worker-cargo',asset,x:projected.xPx+grip.x,y:projected.yPx+grip.y,width:16,height:12,depth:projected.depth+(grip.layer==='front'?1:-1),frames:1,carrierId:t.person});
      }
    }
  }
  if(FARM_WORKSHOPS_SPACES[id]){
    const work=journey.farmWorkshops||freshFarmWorkshops();
    for(const sprite of map.sprites){
      if(sprite.objectId==='farm-workshops-wheat-stock')sprite.asset='farm-workshops-wheat-stock-'+farmWorkshopsStock(work,'mill').atSource;
      if(sprite.objectId==='farm-workshops-plank-rack')sprite.asset='farm-workshops-plank-rack-'+farmWorkshopsStock(work,'joinery').atSource;
      for(const caseId of ['mill','joinery'])if(sprite.objectId==='farm-workshops-'+caseId+'-station'){
        const stage=work.outputCollected.includes(caseId)?'collected':farmWorkshopsOutput(work,caseId)?'output':work.placed.includes(caseId)?work.progress[caseId]?'working-'+work.progress[caseId]:'input':'empty';
        sprite.asset='farm-workshops-'+caseId+'-station-'+stage;
      }
      if(sprite.objectId==='farm-workshops-flour-receiving-table')sprite.asset='farm-workshops-flour-delivery-'+(work.delivered.includes('mill')?1:0);
      if(sprite.objectId==='farm-workshops-tray-receiving-table')sprite.asset='farm-workshops-tray-delivery-'+(work.delivered.includes('joinery')?1:0);
      if(sprite.objectId==='farm-workshops-plan-board')sprite.asset='farm-workshops-plan-'+(work.reported?'done':work.reports.includes('mill')?'mill':'open');
      if(sprite.objectId==='farm-workshops-personal-card')sprite.asset='farm-workshops-card-'+(work.personal==='joinery'?'joinery':'mill');
    }
    for(const [caseId,t]of Object.entries(FARM_WORKSHOPS_MAKER_STATIONS)){
      const person=map.people.find(n=>n.id===t.person),position=farmWorkshopsMakerPositions(work)[caseId];
      if(person){Object.assign(person,position);person.xPx=position.x*16;person.yPx=position.y*16-8;person.depth=(position.y+1)*16;person.frame=peopleRows.indexOf(person.look)*16+directions[position.dir]*4;}
    }
    map.farmWorkshopsCargo=farmWorkshopsCargo(work);
  }
  if(ANIMAL_CARE_SPACES[id]){
    const care=journey.animalCare||freshAnimalCare(),cargo=animalCareCargo(care);
    for(const sprite of map.sprites){
      if(sprite.objectId==='animal-care-trough')sprite.asset='animal-care-trough-'+(care.worked.includes('water')?'full':'low');
      if(sprite.objectId==='animal-care-stable-gate')sprite.asset='animal-care-gate-'+(care.worked.includes('gate')?'repaired':'broken');
      if(sprite.objectId==='animal-care-water-store')sprite.asset='animal-care-water-store-'+animalCareSupply(care,'water');
      if(sprite.objectId==='animal-care-repair-bench')sprite.asset='animal-care-tool-bench-'+animalCareSupply(care,'gate');
      if(sprite.objectId==='animal-care-plan-board')sprite.asset='animal-care-plan-'+(care.reported?'done':care.reports.includes('water')?'water':'open');
      if(sprite.objectId==='animal-care-personal-card')sprite.asset='animal-care-card-'+(care.personal==='repair'?'repair':'care');
    }
    // Saved actual squares drive people, cargo, stills and collision. Legacy construction positions remain projections.
    for(const [caseId,stations]of Object.entries(ANIMAL_CARE_WORKER_STATIONS)){
      const position=animalCareKeeperPositions(care)[caseId];
      const person=Object.values(OPENING_PLACEMENTS.maps).flatMap(m=>m.people).find(p=>p.id===stations.person);
      map.people=map.people.filter(p=>p.id!==stations.person);
      if(position.map!==id)continue;
      const projected={...person,...position,xPx:position.x*16,yPx:position.y*16-8,depth:(position.y+1)*16,frame:peopleRows.indexOf(person.look)*16+directions[position.dir]*4};
      map.people.push(projected);
      if(cargo?.id===caseId){
        const asset='animal-care-held-'+(caseId==='water'?'water':'kit'),grip=(caseId==='water'?ANIMAL_CARE_GRIPS:ANIMAL_CARE_KIT_GRIPS)[position.dir][0];
        map.sprites.push({id:'animal-care-cargo:'+caseId,objectId:'animal-care-cargo:'+caseId,asset,x:projected.xPx+grip.x,y:projected.yPx+grip.y,width:OPENING_PLACEMENTS.assets[asset].w,height:OPENING_PLACEMENTS.assets[asset].h,depth:projected.depth+(grip.layer==='front'?1:-1),frames:1,carrierId:stations.person});
      }
    }
  }
  if(ORCHARD_SPACES[id]){
    const orchard=journey.orchard||freshOrchard(),packed=orchardPacked(orchard);
    for(const sprite of map.sprites){
      if(sprite.objectId.startsWith('orchard-lot:')){const lot=sprite.objectId.split(':')[1];sprite.asset='orchard-stock-'+lot+'-'+orchardAvailable(orchard,lot);}
      if(sprite.objectId==='orchard-packing-bench')sprite.asset='orchard-packing-'+(packed?(packed.id==='store'?'apples':'grapes'):'empty');
      if(sprite.objectId==='orchard-store-receiving')sprite.asset='orchard-receiving-'+(orchard.delivered.includes('store')?'apples':'empty');
      if(sprite.objectId==='orchard-kitchen-receiving')sprite.asset='orchard-receiving-'+(orchard.delivered.includes('kitchen')?'grapes':'empty');
      if(sprite.objectId==='orchard-plan-board')sprite.asset='orchard-plan-'+(orchard.reported?'done':orchard.delivered.includes('store')?'store':'open');
      if(sprite.objectId==='orchard-personal-card')sprite.asset='orchard-card-'+(orchard.personal==='grapes'?'grapes':'apples');
    }
  }
  if(CANAL_SPACES[id]){
    const water=journey.water||{},delivered=water.delivered||[];
    for(const sprite of map.sprites){
      const interaction=source.interactions.find(p=>p.id===sprite.objectId);
      if(interaction?.waterBranch&&interaction.waterBranch!=='junction'){
        const wet=interaction.waterBranch==='source'||water.open===interaction.waterBranch;
        const shape=interaction.waterPipe?'pipe-h':interaction.asset.includes('flow-h')?'flow-h':'flow-v';
        sprite.asset=`canal-${shape}-${wet?'wet':'dry'}`;sprite.frames=wet?3:1;sprite.animated=wet;sprite.frameMs=240;sprite.width=16;
      }
      if(sprite.objectId==='canal-junction-node')sprite.asset='canal-junction-'+(water.open||'none');
      if(sprite.objectId==='canal-selector')sprite.asset='canal-selector-'+(water.direction||'none');
      if(sprite.objectId==='canal-left-control')sprite.asset='canal-gate-'+(water.open==='left'?'open':'closed');
      if(sprite.objectId==='canal-right-control')sprite.asset='canal-gate-'+(water.open==='right'?'open':'closed');
      if(sprite.objectId==='canal-garden-basin')sprite.asset='canal-basin-'+(delivered.includes('garden')?'full':'empty');
      if(sprite.objectId==='canal-store-basin')sprite.asset='canal-basin-'+(delivered.includes('store')?'full':'empty');
      if(sprite.objectId==='canal-plan-board')sprite.asset='canal-plan-'+(water.reported?'done':delivered.includes('garden')?'garden':'open');
      if(sprite.objectId==='canal-home-route-card')sprite.asset='canal-card-'+(water.personal==='right'?'right':'left');
    }
  }
  if(FARM_VILLAGE_SPACES[id]){
    const s=journey.farmVillage||freshFarmVillage();
    for(const sprite of map.sprites){
      if(sprite.objectId==='farm-village-routine-plan')sprite.asset='farm-village-routine-'+(s.prepared?'done':s.confirmed.includes('grower')?'grower':'open');
      if(sprite.objectId==='farm-village-basket-basin')sprite.asset=s.washed?'farm-village-wash-clean-'+farmVillageEmptyBaskets(s):'farm-village-wash-dirty';
      if(sprite.objectId==='farm-village-seed-supply')sprite.asset='farm-village-seed-store-'+farmVillageSeedStock(s);
      if(sprite.objectId==='farm-village-field-output')sprite.asset='farm-village-produce-'+farmVillageOutput(s);
      if(sprite.objectId==='farm-village-kitchen-preparation')sprite.asset=s.prepared?'farm-village-empty-baskets-2':'farm-village-produce-'+(s.stocked?2:0);
      if(sprite.objectId==='farm-village-kitchen-table')sprite.asset='farm-village-meal-'+(s.prepared?'ready':'empty');
      if(sprite.objectId==='farm-village-personal-card')sprite.asset='farm-village-card-'+(s.personal==='evening'?'blue':'green');
      if(sprite.objectId.startsWith('farm-village-seed-bed:'))sprite.asset='farm-village-bed-'+(s.sown.includes(sprite.objectId.split(':')[1])?'sown':'empty');
      if(sprite.objectId.startsWith('farm-village-mature-bed:'))sprite.asset='farm-village-bed-'+(s.harvested.includes(sprite.objectId.split(':')[1])?'picked':'mature');
    }
  }
  const council=journey.council||freshCouncil();
  if(COUNCIL_SPACES[id]||id==='provisionkitchen'||id==='inncourt'){
    const active=councilAgreement(council),done=council.agreements.filter(a=>a.sent===({kitchen:4,court:2})[a.id]).length;
    for(const sprite of map.sprites){
      if(sprite.objectId==='market-master-folio'&&(facts.marketMasterPassed||journey.campaign?.pages.includes('desert_marketplace')))sprite.asset='market-scholar-folio-open';
      if(sprite.objectId==='council-main-plan')sprite.asset=done===2?'council-plan-done':done?'council-plan-first':'council-plan-open';
      if(sprite.objectId==='council-actual-stock')sprite.asset='council-stock-'+councilAvailable(council);
      if(sprite.objectId==='council-road-cart')sprite.asset=council.phase==='sending'?'council-cart-loaded':'council-cart-bay';
      if(sprite.objectId==='council-loading-cart')sprite.asset=council.phase==='sending'?'council-cart-bay':'council-cart-empty';
      if(sprite.objectId==='council-written-record')sprite.asset=active?.recorded||done===2?'council-document-filed':active?.confirmed.length===2?'council-document-both':active?.confirmed.length===1?'council-document-buyer':'council-document-open';
      if(sprite.objectId==='council-personal-note')sprite.asset=council.personal==='blue'?'council-marker-blue':'council-marker-green';
      if(sprite.objectId==='council-kitchen-delivery')sprite.asset='council-kitchen-'+(council.agreements.find(a=>a.id==='kitchen')?.sent||0);
      if(sprite.objectId==='council-court-delivery')sprite.asset='council-court-'+(council.agreements.find(a=>a.id==='court')?.sent||0);
    }
  }
  if(EVENING_SPACES[id]){
    const s=journey.evening||freshEvening();
    for(const sprite of map.sprites){
      if(sprite.objectId==='evening-plan-board')sprite.asset=s.reserved.length===2?'evening-plan-done':s.reserved.length?'evening-plan-quiet':'evening-plan-open';
      if(sprite.objectId==='evening-room-board:storyroom')sprite.asset=s.reserved.some(r=>r.room==='storyroom')?'evening-story-two':'evening-story-four';
      if(sprite.objectId==='evening-room-board:inncourt')sprite.asset=s.reserved.some(r=>r.room==='inncourt')?'evening-court-zero':'evening-court-four';
      if(sprite.objectId==='evening-personal-note')sprite.asset=s.personal==='blue'?'evening-marker-blue':'evening-marker-green';
      if(sprite.objectId.startsWith('evening-seat:')){const [,room,index]=sprite.objectId.split(':');const claimed=room==='coffeeroom'?1:s.reserved.filter(r=>r.room===room).reduce((n,r)=>n+EVENING_GROUPS.find(g=>g.id===r.id).count,0);sprite.asset=Number(index)<claimed?'evening-seat-claimed':'evening-seat-free';}
    }
    for(const g of EVENING_GROUPS)if(s.invited.includes(g.id)){
      map.people=map.people.filter(p=>!g.members.includes(p.id));
      if(id===g.room)for(const [i,p]of OPENING_PLACEMENTS.maps.inncourt.people.filter(p=>g.members.includes(p.id)).entries()){const [x,y]=EVENING_SEATS[g.room][i];map.people.push({...p,x,y:y+1,dir:'down',activity:'evening-guest',xPx:x*16,yPx:(y+1)*16-8,depth:(y+2)*16,frame:peopleRows.indexOf(p.look)*16});}
    }
  }
  if(map.districtId==='desert_marketplace:exchange'){
    const s=journey.exchange||freshExchange();
    for(const sprite of map.sprites){
      if(sprite.objectId==='exchange-copied-bill')sprite.asset=s.corrected?'exchange-bill-correct':'exchange-bill-wrong';
      if(sprite.objectId==='exchange-payment-tray')sprite.asset=s.paid?'exchange-money-paid':'exchange-money-waiting';
      if(sprite.objectId==='exchange-main-ledger')sprite.asset=s.phase==='reported'?'exchange-ledger-filed':'exchange-ledger-open';
      if(sprite.objectId==='exchange-personal-marker')sprite.asset=s.personal==='blue'?'exchange-marker-blue':'exchange-marker-green';
    }
  }
  if(MAKERS_SPACES[id]) {
    const s=journey.makers||freshMakers();
    for(const sprite of map.sprites){
      if(sprite.objectId==='makers-repair-queue')sprite.asset='makers-queue-'+(['ready','reported'].includes(s.phase)?'done':s.confirmed.length===3?'agreed':'broken');
      for(const job of ['pottery','metal','textiles'])if(sprite.objectId==='makers-'+job+'-bench'){
        const phase=s.jobs[job].phase;sprite.asset='makers-'+job+'-'+(phase==='idle'?'broken':phase);
        sprite.frames=phase==='working'?2:1;sprite.animated=phase==='working';sprite.frameMs=400;sprite.width=80;
      }
      if(sprite.objectId==='makers-personal-sample')sprite.asset=s.personal==='qumash'?'makers-sample-cloth':'makers-sample-clay';
    }
  }
  if(PROVISIONS_SPACES[id]) {
    const s=journey.provisions||freshProvisions();
    for(const sprite of map.sprites){
      if(sprite.objectId==='provision-plan-board')sprite.asset=s.phase==='stocked'?'provision-plan-stocked':s.confirmed.length===2?'provision-plan-ready':s.confirmed.length===1?'provision-plan-lentils':'provision-plan-request';
      if(sprite.objectId==='provision-grain-stock'&&s.reserved.includes('lentils'))sprite.asset='provision-stock-grain-reserved';
      if(sprite.objectId==='provision-grocer-stock'&&s.reserved.includes('potatoes'))sprite.asset='provision-stock-grocer-reserved';
      if(sprite.objectId==='provision-kitchen-pantry'&&s.phase==='stocked')sprite.asset='provision-pantry-stocked';
      if(sprite.objectId==='provision-personal-list'&&s.personal)sprite.asset=s.personal==='adas'?'provision-list-lentils':'provision-list-potatoes';
    }
  }
  if(MARKET_ARRIVAL_SPACES[id]) {
    const s=journey.marketArrival||freshMarketArrival();
    for(const sprite of map.sprites){
      if(sprite.objectId==='market-sorting-bench')sprite.asset=s.phase==='dispatched'?'market-sort-dispatched':s.sorted.length===2?'market-sort-ready':s.sorted.length===1?'market-sort-three':'market-sort-mixed';
      if(sprite.objectId==='market-scale-bench')sprite.asset=s.balanced?'market-scales-balanced':s.loaded?'market-scales-loaded':'market-scales-empty';
      if(sprite.objectId==='market-order-book'&&['ready','dispatched'].includes(s.phase))sprite.asset='market-receipt-ready';
      if(sprite.objectId==='market-usama-rack'&&s.phase==='dispatched')sprite.asset='market-rack-three';
      if(sprite.objectId==='market-kamal-rack'&&s.phase==='dispatched')sprite.asset='market-rack-five';
      if(sprite.objectId==='market-personal-mark'&&s.mark)sprite.asset='market-mark-'+s.mark;
    }
  }
  if(ARCHIVES_SPACES[id]) {
    const s=journey.archives||freshArchives();
    for(const sprite of map.sprites){
      if(sprite.objectId==='archive-restoration-bench')sprite.asset=s.restored?'archives-bench-restored':s.uncovered?'archives-bench-open':'archives-bench-covered';
      if(sprite.objectId==='archive-source:house'&&s.restored)sprite.asset='archives-source-house-restored';
      if(sprite.objectId==='archive-timeline')sprite.asset=s.ordered.length===2?'archives-timeline-ready':s.ordered.length===1?'archives-timeline-house':'archives-timeline-empty';
      if(sprite.objectId==='archive-return-cabinet'&&s.phase==='filed')sprite.asset='archives-cabinet-filed';
      if(sprite.objectId==='library-master-folio'&&(facts.libraryMasterPassed||journey.campaign?.pages.includes('ancient_library')))sprite.asset='archives-folio-open';
      if(sprite.objectId==='archive-personal-stamp'&&s.stamp)sprite.asset='archives-stamp-'+s.stamp;
    }
  }
  if(OBSERVATORY_SPACES[id]) {
    const s=journey.observatory||freshObservatory();
    for(const sprite of map.sprites) {
      if(sprite.objectId==='observation-comparison-frame')sprite.asset=s.aligned?'observatory-frame-aligned':s.uncovered?'observatory-frame-open':'observatory-frame-covered';
      if(sprite.objectId==='observatory-display'&&s.phase==='reported')sprite.asset='observatory-display-ready';
      for(const id of ['star','cloud','lamp'])if(sprite.objectId==='observation-record:'+id&&s.checked.includes(id))sprite.asset='observatory-record-'+id;
      if(sprite.objectId==='observer-personal-drawing'&&s.personal)sprite.asset='observatory-personal-'+s.personal;
    }
  }
  if(SCRIPT_SPACES[id]) {
    const s=journey.scriptSchool||freshScriptSchool();
    for(const sprite of map.sprites){
      if(sprite.objectId==='school-lesson-board'&&s.phase==='reported'||sprite.objectId==='garden-board-frame'&&s.installed.includes('garden')||sprite.objectId==='class-lesson-board'&&s.installed.includes('class'))sprite.asset='script-lesson-board-ready';
      for(const [object,site] of [['pen','class'],['notebook','class'],['card','garden'],['board','garden']])if(sprite.objectId==='script-'+object+'-object'&&s.installed.includes(site))sprite.asset='script-'+object+'-note';
      if(sprite.objectId==='script-practice-card'&&s.practice)sprite.asset='script-practice-'+s.practice;
    }
  }
  if(CATALOGUE_SPACES[id]) {
    const c=journey.catalogue||freshCatalogue(),request=catalogueRequest(c),asset=request?'catalogue-'+request.id:'catalogue-empty-stand';
    for(const sprite of map.sprites){
      if(['catalogue-near-book','catalogue-far-book'].includes(sprite.objectId))sprite.asset=asset;
      if(sprite.objectId==='catalogue-index-cabinet'&&c.phase==='reported')sprite.asset='catalogue-cabinet-ready';
      if(sprite.objectId.startsWith('reader-book:')&&c.phase==='reported')sprite.asset='catalogue-'+CATALOGUE_REQUESTS.find(r=>r.word===sprite.objectId.split(':')[1]).id;
      if(sprite.objectId==='home-reading-list'&&c.reading)sprite.asset='catalogue-list-'+CATALOGUE_REQUESTS.find(r=>r.word===c.reading).id;
    }
  }
  if(BINDERS_SPACES[id]&&journey.binders) {
    const b=journey.binders,asset=b.phase==='reported'?'binder-reported-book':b.phase==='ready'?'binder-bound-book':['drying','binding'].includes(b.phase)?'binder-ordered-book':'binder-loose-book';
    for(const sprite of map.sprites){
      if(['yard-book','binding-book','paper-folios:0'].includes(sprite.objectId))sprite.asset=asset;
      if(sprite.objectId==='drying-rack'&&['binding','ready','reported'].includes(b.phase))sprite.asset='binder-rack-dry';
      if(sprite.objectId==='blotting-pages'&&['binding','ready','reported'].includes(b.phase))sprite.asset='binder-dry';
      if(sprite.objectId==='bookmark-paper'&&b.bookmark){const asset={safha:'binder-page',ghilaf:'binder-cover',hibr:'binder-ink'}[b.bookmark],size=BINDERS_ART[asset];sprite.y-=size.h-sprite.height;sprite.width=size.w;sprite.height=size.h;sprite.asset=asset;}
    }
  }
  if(LIBRARY_ARRIVAL_SPACES[id]) {
    const entrance=journey.libraryEntrance;
    map.people=map.people.filter(person=>{const v=LIBRARY_VISITORS.find(v=>v.id===person.id);return !v||(entrance?.assigned.includes(v.id)?id===v.map:id==='librarycourt');});
    if(id==='librarycourt'){const board=map.sprites.find(p=>p.objectId==='visitor-register');if(board&&entrance)board.asset=entrance.phase==='reported'?'library-visitor-board-done':entrance.visited.length===3?'library-visitor-board-ready':'library-visitor-board';}
  }
  if(id==='libraryborder') {const folio=map.sprites.find(p=>p.objectId==='master-folio');if(folio)folio.asset=journey.campaign?.pages.includes('oasis_village')?'scholars-folio-empty':facts.oasisMasterPassed?'scholars-folio-page':'scholars-folio-closed';}
  if(id==='librarycourt'&&journey.campaign?.arrivals.includes('ancient_library'))map.sprites.find(p=>p.objectId==='welcome-register').asset='scholars-folio-registered';
  if (id === 'ibrahimlibrary') {
    for(const label of journey.scholars?.labels||[])map.sprites.find((p) => p.objectId===`catalogue-label:${label}`).asset=`scholars-label-${label}`;
  }
  if(id==='village'&&!IS_DEMO&&!facts.soukPassed) {
    remove('town-record:well');map.interactions=map.interactions.filter((p) => p.id!=='town-record:well');map.collision=map.collision.filter((p) => p.id!=='town-record:well');
  }
  if(id==='writingroom') {
    const records=journey.scholars?.townRecords;
    if(!records||records.turn<4)remove(...['well','market','school'].map((r) => `record-page:${r}`));
    for(const record of records?.confirmed||[])map.sprites.find((p) => p.objectId===`record-page:${record}`).asset=`scholars-record-${record}`;
  }
  if (id === 'spiceshop') {
    const market=souk.market||freshMarket();
    for(const good of market.confirmed) {
      const sprite=map.sprites.find((item) => item.objectId===`market-card:${good}`);
      if(sprite)sprite.asset=`souk-price-${marketPrice(market,good)}`;
    }
  }
  if (id === 'weaverworkshop') { if (!souk.key) remove('thread-spool'); if (souk.weave<3 || souk.clothPlaced) remove('finished-cloth'); }
  if (id === 'smithworkshop' && souk.key) remove('smith-key');
  if (id === 'soukbakery' && (souk.bake!=='ready' || souk.breadPlaced)) remove('meal-loaf');
  if (id === 'soukyard') {
    const support=map.supports.find((s) => s.id==='meal-table');
    const put=(asset,dx,dy=0) => map.sprites.push({id:`meal:${asset}:${dx}`,objectId:`meal:${asset}`,supportId:support.id,asset,x:support.x+dx,y:support.y+6-OPENING_PLACEMENTS.assets[asset].h+dy,width:OPENING_PLACEMENTS.assets[asset].w,height:OPENING_PLACEMENTS.assets[asset].h,depth:224+(asset==='souk-cloth'?0:1),frames:1});
    if(souk.clothPlaced)put('souk-cloth',2);
    if(souk.honeyPlaced) { put('souk-honey',3,-3);put('souk-honey',16,-3); }
    if(souk.breadPlaced)put('bread',24,2);
  }
  if (id === 'groveshelter' && groves.ring !== 'missing') remove('lost-ring');
  if (id === 'datestore' && !groves.harvest.delivered) remove('finished-basket');
  if (id === 'datefarm') {
    if (groves.harvest.carried || groves.harvest.delivered) remove('order-basket');
    map.groundState = groves.watered ? 'wet' : 'dry';
    map.people = map.people.filter(() => Boolean(town?.channelRepaired));
    if (groves.watered) { const gate = map.sprites.find((item) => item.objectId === 'watering-gate'); gate.asset = 'sluice-open'; }
  }
  if (id === 'salmahome' && groves.ring === 'returned') {
    const support = map.supports.find((item) => item.id === 'visitors-table');
    map.sprites.push({ id: 'returned-ring', objectId: 'returned-ring', asset: 'ring', x: support.x + 5, y: support.y - 1, width: 9, height: 7, depth: support.y + 32, frames: 1, supportId: support.id });
  }
  if (town) {
    // These named residents have one current working place, rather than a second stationary copy.
    if (id === 'village') map.people = map.people.filter((person) => person.id !== 'hassan' && !(facts.roadOpen && person.id === 'jaddah'));
    if (id === 'backlanes' && town.deliveries) map.people = map.people.filter((person) => person.id !== 'omar');
    if (id === 'grovechannel' && (!town.deliveries || town.channelRepaired)) map.people = map.people.filter((person) => person.id !== 'omar');
    if (id === 'backlanes') {
      for (const person of map.people) {
        const position = life.workers?.[person.id];
        if (!position) continue;
        Object.assign(person, position, { xPx: position.x * 16, yPx: position.y * 16 - 8, depth: (position.y + 1) * 16, frame: peopleRows.indexOf(person.look) * 16 + directions[position.dir] * 4 });
      }
      const oven = map.sprites.find((sprite) => sprite.objectId === 'oven');
      if (town.phase === 'baking') Object.assign(oven, { asset: 'oven', frames: 16, animate: true });
      if (!town.stock.flour) map.sprites = map.sprites.filter((sprite) => sprite.objectId !== 'flour');
      const supported = (asset, objectId, supportId, offset = 0) => {
        const support = map.supports.find((item) => item.id === supportId);
        map.sprites.push({ id: `${objectId}:${offset}`, objectId, supportId, asset, x: support.x + 1 + offset * 10, y: support.y - 5, width: OPENING_PLACEMENTS.assets[asset].w, height: OPENING_PLACEMENTS.assets[asset].h, depth: (Math.floor(support.y / 16) + 2) * 16 + 1, frames: 1 });
      };
      if (town.phase === 'mixing') supported('dough', 'working-dough', 'worktable', 1);
      for (let index = 0; index < Math.min(3, town.stock.bread); index++) supported('bread', 'finished-bread', 'bread-counter', index);
      if (town.lastDeliveryDay === Math.floor(town.minute / 1440) && !householdBreadServed(town, life?.deliveryMinute ?? null)) for (let index = 0; index < 3; index++) supported('bread', 'delivered-order', 'stall', index);
    }
    if (['backlanes', 'grovechannel'].includes(id)) map.groundState = town.channelRepaired ? 'wet' : 'dry';
    if (id === 'grovechannel' && town.channelRepaired) map.sprites.find((sprite) => sprite.objectId === 'sluice').asset = 'sluice-open';
  }
  return map;
}

export function openingBlocked(map, x, y, includePeople = true) {
  if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= map.width || y >= map.height || ['#', 'B', '~'].includes(map.ground[y][x])) return true;
  if (map.interactions.some((object) => object.kind === 'door' && object.warp && object.x === x && object.y === y)) return false;
  if (map.collision.some((object) => x >= object.x && y >= object.y && x < object.x + object.width && y < object.y + object.height)) return true;
  return includePeople && map.people.some((person) => person.x === x && person.y === y);
}
