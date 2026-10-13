import {freshGardenOfHarmony} from '../../data/oasis/gardenOfHarmonyState.js';
const coastalPlayerIntegrationDistrict=id=>{const d=coastalPlayerIntegrationDistrict_ALL(id);return d&&["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id)?d:null;};
import {current as coastalPlayerIntegrationDraftCurrent} from '@reduxjs/toolkit';
import {coastalPlayerIntegrationDistrict as coastalPlayerIntegrationDistrict_ALL} from '../../data/oasis/coastalPlayerIntegrationRegistry.js';
import {IS_DEMO} from '../../services/playMode.js';
import { createSlice } from '@reduxjs/toolkit';
import { OPENING_PLACE_IDS } from '../../data/opening/placements.js';
const freshOpening = () => ({ map: 'bedroom', position: { x: 7, y: 3, dir: 'down' }, facts: {} });
export const DEMO_OPENING_DEFAULT = freshOpening();

const demoSlice = createSlice({
  name: 'demo',
  initialState: { gardenOfHarmony:freshGardenOfHarmony('demo'), version: 1, initialized: false, profile: 'beginner', completedChecks: {}, opening: freshOpening() },
  reducers: {
    initializeDemo(state) { state.initialized = true; },
    setDemoProfile(state, action) {
      if (['beginner', 'letters', 'reader'].includes(action.payload)) state.profile = action.payload;
    },
    completeDemoCheck(state, action) {
      const id = action.payload;
      if (typeof id === 'string' && !state.completedChecks[id]) {
        state.completedChecks[id] = { completedAt: Date.now(), evidence: 'demo-only' };
      }
    },
    setDemoOpeningPosition(state, action) {
      const { map, position } = action.payload;
      if (!OPENING_PLACE_IDS.includes(map) || !Number.isInteger(position?.x) || !Number.isInteger(position?.y) || !['up', 'down', 'left', 'right'].includes(position.dir)) return;
      state.opening ??= freshOpening();
      state.opening.map = map;
      state.opening.position = position;
    },
    setDemoOpeningFact(state, action) {
      if(['campDeparturePassed','campMasterPassed','mountainArrivalPassed','mountainHealerPassed','mountainHearthPassed','mountainWeatherPassed','mountainShelterPassed','mountainPassPassed','mountainMasterPassed','coastalArrivalReady','coastalArrivalPassed','coastalBoatyardReady','coastalBoatyardPassed','coastalTravelReady','coastalTravelPassed','coastalIsletsReady','coastalIsletsPassed','coastalDeliveriesReady','coastalDeliveriesPassed','coastalVoyageReady','coastalVoyagePassed','coastalMasterPassed'].includes(action.payload)&&!IS_DEMO)return;
      if (!['errand', 'bread', 'delivered', 'roadOpen', 'grovesPassed', 'springPassed', 'soukPassed','scholarsPassed','caravanPassed','oasisMasterPassed','libraryEntrancePassed','bindersPassed','cataloguePassed','scriptPassed','observatoryPassed','archivesPassed','libraryMasterPassed','marketArrivalPassed','provisionsPassed','makersPassed','exchangePassed','eveningPassed','councilPassed','marketMasterPassed','farmVillagePassed','canalPassed','orchardPassed','animalCarePassed','farmWorkshopsPassed','harvestPassed','farmlandMasterPassed','campWelcomePassed','campHerdsPassed','campWeaversPassed','campStoriesPassed','campStarsPassed','campDeparturePassed','campMasterPassed','mountainArrivalPassed','mountainHealerPassed','mountainHearthPassed','mountainWeatherPassed','mountainShelterPassed','mountainPassPassed','mountainMasterPassed','coastalArrivalReady','coastalArrivalPassed','coastalBoatyardReady','coastalBoatyardPassed','coastalTravelReady','coastalTravelPassed','coastalIsletsReady','coastalIsletsPassed','coastalDeliveriesReady','coastalDeliveriesPassed','coastalVoyageReady','coastalVoyagePassed','coastalMasterPassed'].includes(action.payload)) return;
      state.opening ??= freshOpening();
      state.opening.facts ??= {};
      state.opening.facts[action.payload] = true;
    },
    resetDemoMountainScholarChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainMaster:')||key.startsWith('mountainScholar:')||key==='campaign:mountain-page')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.mountainMasterPassed;},
    resetDemoOpening(state) {
      state.opening = freshOpening();
      state.completedChecks = Object.fromEntries(Object.entries(state.completedChecks).filter(([id]) => !id.startsWith('opening:')));
    },
    resetDemoOasisChecks(state) {
      state.completedChecks = Object.fromEntries(Object.entries(state.completedChecks).filter(([id]) => !id.startsWith('oasis:')));
    },
    resetDemoMountainArrivalChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainArrival:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainArrivalReady','mountainArrivalPassed'])delete state.opening.facts[key];},
    resetDemoPalaceEndingRegistrationChecks(state){if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('palaceEnding:'))delete state.completedChecks[key];},
    resetDemoCoastalPlayerIntegrationChecks(state,{payload}){if(!IS_DEMO)return;const d=coastalPlayerIntegrationDistrict(payload);if(!d)return;const result=d.demoReset({demo:coastalPlayerIntegrationDraftCurrent(state)});state.opening=result.opening;for(const key of Object.keys(state.completedChecks))if(key.startsWith(d.id+':'))delete state.completedChecks[key];},
    resetDemoCoastalBoatyardChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('coastalBoatyard:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['coastalBoatyardReady','coastalBoatyardPassed'])delete state.opening.facts[key];},
    resetDemoCoastalArrivalChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('coastalArrival:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['coastalArrivalReady','coastalArrivalPassed'])delete state.opening.facts[key];},
    resetDemoMountainPassChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainPass:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainPassReady','mountainPassPassed'])delete state.opening.facts[key];},
    resetDemoMountainShelterChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainShelter:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainShelterReady','mountainShelterPassed'])delete state.opening.facts[key];},
    resetDemoMountainWeatherChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainWeather:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainWeatherReady','mountainWeatherPassed'])delete state.opening.facts[key];},
    resetDemoMountainHearthChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainHearth:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainHearthReady','mountainHearthPassed','mountainWeatherPassed'])delete state.opening.facts[key];},
    resetDemoMountainHealerChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('mountainHealer:'))delete state.completedChecks[key];if(state.opening?.facts)for(const key of ['mountainHealerReady','mountainHealerPassed'])delete state.opening.facts[key];},
    resetDemoBedouinDepartureChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('campDeparture:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campDeparturePassed;},
    resetDemoBedouinStarsChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('campStars:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campStarsPassed;},
    resetDemoBedouinStoriesChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('campStories:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campStoriesPassed;},
    resetDemoBedouinWeaversChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('campWeavers:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campWeaversPassed;},
    resetDemoBedouinHerdsChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('campHerds:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campHerdsPassed;},
    resetDemoBedouinWelcomeChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('campWelcome:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campWelcomePassed;},
    resetDemoHarvestChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('harvest:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.harvestPassed;},
    resetDemoBedouinScholarChecks(state) {if(!IS_DEMO)return;for(const key of Object.keys(state.completedChecks))if(key.startsWith('campMaster:')||key==='campaign:bedouin-page')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.campMasterPassed;},
    resetDemoFarmlandScholarChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('farmlandMaster:')||key==='campaign:farmland-page')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.farmlandMasterPassed;},
    resetDemoFarmWorkshopsChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('farmWorkshops:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.farmWorkshopsPassed;},
    resetDemoAnimalCareChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('animalCare:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.animalCarePassed;},
    resetDemoOrchardChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('orchard:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.orchardPassed;},
    resetDemoCanalChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('canal:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.canalPassed;},
    resetDemoFarmVillageChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('farmVillage:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.farmVillagePassed;},
    resetDemoCouncilChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('council:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.councilPassed;},
    resetDemoEveningChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('evening:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.eveningPassed;},
    resetDemoExchangeChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('exchange:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.exchangePassed;},
    resetDemoMakersChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('makers:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.makersPassed;},
    resetDemoProvisionsChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('provision:')||key.startsWith('provisions:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.provisionsPassed;},
    resetDemoMarketArrivalChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('market:')||key.startsWith('marketArrival:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.marketArrivalPassed;},
    resetDemoArchivesChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('archives:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.archivesPassed;},
    resetDemoMarketScholarChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('marketMaster:')||key==='campaign:market-page')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.marketMasterPassed;},
    resetDemoLibraryScholarChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('libraryMaster:')||key.startsWith('campaign:library-page'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.libraryMasterPassed;},
    resetDemoObservatoryChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('observatory:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.observatoryPassed;},
    resetDemoScriptChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('script:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.scriptPassed;},
    resetDemoCatalogueChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('catalogue:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.cataloguePassed;},
    resetDemoBindersChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('binders:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.bindersPassed;},
    resetDemoLibraryEntranceChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('library:')||key.startsWith('libraryEntrance:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.libraryEntrancePassed;},
    resetDemoFirstScholarChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('oasisMaster:')||key==='campaign:oasis-page'||key==='campaign:library-arrival')delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.oasisMasterPassed;},
    resetDemoDepartureChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('caravan:departure:'))delete state.completedChecks[key];},
    resetDemoCaravanChecks(state) {for(const key of Object.keys(state.completedChecks))if(key.startsWith('caravan:'))delete state.completedChecks[key];if(state.opening?.facts)delete state.opening.facts.caravanPassed;},
    resetDemoScholarsChecks(state) { for(const key of Object.keys(state.completedChecks))if(key.startsWith('scholars:'))delete state.completedChecks[key]; if(state.opening?.facts)delete state.opening.facts.scholarsPassed; },
    resetDemoSoukChecks(state) { for(const key of Object.keys(state.completedChecks)) if(key.startsWith('souk:')) delete state.completedChecks[key]; if(state.opening?.facts) delete state.opening.facts.soukPassed; },
    resetDemoSpringChecks(state) { for (const key of Object.keys(state.completedChecks)) if (key.startsWith('spring:')) delete state.completedChecks[key]; if (state.opening?.facts) delete state.opening.facts.springPassed; },
    resetDemoGrovesChecks(state) {
      for (const key of Object.keys(state.completedChecks)) if (key.startsWith('groves:')) delete state.completedChecks[key];
      if (state.opening?.facts) delete state.opening.facts.grovesPassed;
    },
    resetDemoRoadChecks(state) {
      for (const key of Object.keys(state.completedChecks)) if (key.startsWith('road:')) delete state.completedChecks[key];
    },
    resetDemoVillageChecks(state) {
      state.completedChecks = Object.fromEntries(Object.entries(state.completedChecks).filter(([id]) => !id.startsWith('village:')));
    },
  },
});
export const { initializeDemo, setDemoProfile, completeDemoCheck, setDemoOpeningPosition, setDemoOpeningFact, resetDemoOpening, resetDemoOasisChecks, resetDemoVillageChecks, resetDemoRoadChecks, resetDemoGrovesChecks, resetDemoSpringChecks, resetDemoSoukChecks, resetDemoScholarsChecks, resetDemoCaravanChecks, resetDemoDepartureChecks, resetDemoFirstScholarChecks } = demoSlice.actions;
export default demoSlice.reducer;

export const {resetDemoLibraryEntranceChecks}=demoSlice.actions;

export const {resetDemoBindersChecks}=demoSlice.actions;

export const {resetDemoCatalogueChecks}=demoSlice.actions;

export const {resetDemoScriptChecks}=demoSlice.actions;

export const {resetDemoObservatoryChecks}=demoSlice.actions;

export const {resetDemoArchivesChecks,resetDemoLibraryScholarChecks}=demoSlice.actions;

export const {resetDemoMarketArrivalChecks}=demoSlice.actions;

export const {resetDemoProvisionsChecks}=demoSlice.actions;

export const {resetDemoMakersChecks}=demoSlice.actions;

export const {resetDemoExchangeChecks}=demoSlice.actions;

export const {resetDemoEveningChecks}=demoSlice.actions;

export const {resetDemoCouncilChecks}=demoSlice.actions;

export const {resetDemoMarketScholarChecks}=demoSlice.actions;

export const {resetDemoFarmVillageChecks}=demoSlice.actions;

export const {resetDemoCanalChecks}=demoSlice.actions;

export const {resetDemoOrchardChecks}=demoSlice.actions;

export const {resetDemoAnimalCareChecks}=demoSlice.actions;

export const {resetDemoFarmWorkshopsChecks}=demoSlice.actions;

export const {resetDemoHarvestChecks}=demoSlice.actions;
export const {resetDemoFarmlandScholarChecks}=demoSlice.actions;

export const {resetDemoBedouinWelcomeChecks}=demoSlice.actions;

export const {resetDemoBedouinHerdsChecks}=demoSlice.actions;

export const {resetDemoBedouinWeaversChecks}=demoSlice.actions;

export const {resetDemoBedouinStoriesChecks}=demoSlice.actions;

export const {resetDemoBedouinStarsChecks}=demoSlice.actions;

export const {resetDemoBedouinDepartureChecks}=demoSlice.actions;

export const {resetDemoBedouinScholarChecks}=demoSlice.actions;
export const {resetDemoMountainArrivalChecks}=demoSlice.actions;
export const {resetDemoCoastalPlayerIntegrationChecks,resetDemoCoastalBoatyardChecks,resetDemoCoastalArrivalChecks,resetDemoMountainPassChecks,resetDemoMountainShelterChecks,resetDemoMountainWeatherChecks,resetDemoMountainHearthChecks,resetDemoMountainHealerChecks}=demoSlice.actions;

export const {resetDemoPalaceEndingRegistrationChecks}=demoSlice.actions;
